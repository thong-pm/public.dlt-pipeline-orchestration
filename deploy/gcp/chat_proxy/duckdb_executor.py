"""Ultra-fast in-memory DuckDB query executor for Cockpit AI Copilot."""

import json
import os
import tempfile
import threading
import time
import urllib.parse
from typing import Any, Dict, List, Optional
import duckdb

DUCKDB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "copilot_warehouse.duckdb")
QUERY_TIMEOUT_SECONDS = 5.0
ALLOWED_GCS_ARTIFACTS = {
    "copilot/copilot_warehouse.duckdb": "copilot_warehouse.duckdb",
    "copilot/copilot_preset_cache.json": "copilot_preset_cache.json",
    "copilot/copilot_knowledge.json": "copilot_knowledge.json",
}
ALLOWED_GCS_PREFIXES = {"copilot", "copilot-staging"}

_duck_conn: Optional[duckdb.DuckDBPyConnection] = None


def resolve_gcs_blob_name(blob_name: str) -> Optional[str]:
    if blob_name not in ALLOWED_GCS_ARTIFACTS:
        return None
    prefix = os.environ.get("GCS_COPILOT_PREFIX", "copilot").strip() or "copilot"
    if prefix not in ALLOWED_GCS_PREFIXES:
        return None
    return f"{prefix}/{ALLOWED_GCS_ARTIFACTS[blob_name]}"


def download_gcs_copilot_artifact(blob_name: str) -> Optional[str]:
    resolved_blob = resolve_gcs_blob_name(blob_name)
    if not resolved_blob:
        return None
    bucket = os.environ.get("GCS_TOKEN_BUCKET", "").strip()
    if not bucket:
        return None

    temp_root = os.path.realpath(tempfile.gettempdir())
    dest_path = os.path.realpath(os.path.join(temp_root, ALLOWED_GCS_ARTIFACTS[blob_name]))
    if not dest_path.startswith(temp_root + os.sep):
        return None

    try:
        import google.auth
        from google.auth.transport.requests import AuthorizedSession

        credentials, _ = google.auth.default(
            scopes=["https://www.googleapis.com/auth/devstorage.read_only"]
        )
        session = AuthorizedSession(credentials)
        encoded_blob = urllib.parse.quote(resolved_blob, safe="")
        url = f"https://storage.googleapis.com/storage/v1/b/{urllib.parse.quote(bucket, safe='')}/o/{encoded_blob}?alt=media"
        response = session.get(url, timeout=10)
        if response.status_code == 200 and response.content:
            with open(dest_path, "wb") as f:
                f.write(response.content)
            return dest_path
    except Exception as exc:
        print(f"Notice: could not fetch {resolved_blob} from GCS ({exc}); using bundled artifact.")
    return None

try:
    import sqlglot
    from sqlglot import exp
    HAS_SQLGLOT = True
except ImportError:
    HAS_SQLGLOT = False

def harden_duckdb_connection(conn: duckdb.DuckDBPyConnection) -> duckdb.DuckDBPyConnection:
    """Enforce DuckDB engine-level sandbox settings; lock_configuration must run last."""
    conn.execute("SET enable_external_access = false")
    conn.execute("SET allow_community_extensions = false")
    conn.execute("SET autoinstall_known_extensions = false")
    conn.execute("SET autoload_known_extensions = false")
    conn.execute("SET memory_limit = '256MB'")
    conn.execute("SET threads = 2")
    conn.execute("SET lock_configuration = true")
    return conn


def get_duckdb_connection() -> Optional[duckdb.DuckDBPyConnection]:
    global _duck_conn
    if _duck_conn is not None:
        return _duck_conn

    possible_paths: List[str] = []
    gcs_duckdb = download_gcs_copilot_artifact("copilot/copilot_warehouse.duckdb")
    if gcs_duckdb:
        possible_paths.append(gcs_duckdb)

    possible_paths.extend([
        DUCKDB_PATH,
        os.path.join(os.getcwd(), "copilot_warehouse.duckdb"),
        os.path.join(os.getcwd(), "deploy", "gcp", "chat_proxy", "copilot_warehouse.duckdb")
    ])
    for path in possible_paths:
        if os.path.exists(path):
            try:
                _duck_conn = harden_duckdb_connection(duckdb.connect(path, read_only=True))
                return _duck_conn
            except Exception as e:
                print(f"Warning: could not open DuckDB file at {path}: {e}")

    return None


FORBIDDEN_FUNC_PREFIXES = ("read_", "glob", "sniff_csv", "parquet_", "http")
FORBIDDEN_SYSTEM_PREFIXES = ("information_schema", "sqlite_", "pg_", "duckdb_")


def normalize_sql_for_duckdb(sql: str) -> str:
    """Fail-closed SQL AST check (defense-in-depth layer on top of engine hardening)."""
    clean = sql.strip().rstrip(";")
    if not clean:
        raise ValueError("Empty or invalid SQL statement.")

    if not HAS_SQLGLOT:
        raise ValueError("SQL AST parser unavailable; refusing to execute query.")

    try:
        statements = sqlglot.parse(clean, read="bigquery")
    except Exception as err:
        print(f"[AST Parser] Blocked query due to parse error: {err}")
        raise ValueError(f"Query rejected by SQL parser: {err}") from err

    if not statements or any(stmt is None for stmt in statements):
        raise ValueError("Empty or invalid SQL statement.")
    if len(statements) > 1:
        raise ValueError("Multiple SQL statements detected. Only a single SELECT query is permitted.")

    parsed = statements[0]
    if not isinstance(parsed, (exp.Select, exp.Union)):
        raise ValueError("Query must start with SELECT or WITH.")

    forbidden_ast_nodes = (
        exp.Insert, exp.Update, exp.Delete, exp.Drop, exp.Alter,
        exp.Create, exp.Merge, exp.Command, exp.Transaction
    )
    for node in parsed.walk():
        if isinstance(node, forbidden_ast_nodes):
            raise ValueError(f"Mutation statement detected ({type(node).__name__}). Only read-only SELECT queries are permitted.")
        if isinstance(node, (exp.Table, exp.Func, exp.Anonymous)):
            candidates = [
                (node.name if hasattr(node, "name") and node.name else "").lower(),
                (node.sql_name() if hasattr(node, "sql_name") else "").lower(),
                str(getattr(node, "this", "")).lower(),
            ]
            if any(prefix in c for c in candidates for prefix in FORBIDDEN_SYSTEM_PREFIXES):
                raise ValueError("Exploratory metadata queries on system tables or information_schema are forbidden.")
            if isinstance(node, (exp.Func, exp.Anonymous)) and any(
                c.startswith(prefix) for c in candidates for prefix in FORBIDDEN_FUNC_PREFIXES
            ):
                raise ValueError(f"External file or network function '{candidates[1] or candidates[0]}' is forbidden.")

    for table in parsed.find_all(exp.Table):
        table.set("db", None)
        table.set("catalog", None)

    if not parsed.args.get("limit"):
        parsed = parsed.limit(50)

    return parsed.sql(dialect="duckdb")


def run_analytical_query(sql_query: str) -> str:
    """
    Executes a read-only query using hardened in-memory DuckDB with a timeout guard.
    Falls back to BigQuery executor if DuckDB database is unavailable.
    """
    t0 = time.time()
    conn = get_duckdb_connection()

    if conn is not None:
        timer: Optional[threading.Timer] = None
        try:
            clean_sql = normalize_sql_for_duckdb(sql_query)
            cursor = conn.cursor()
            timer = threading.Timer(QUERY_TIMEOUT_SECONDS, conn.interrupt)
            timer.daemon = True
            timer.start()
            cursor.execute(clean_sql)
            columns = [desc[0] for desc in cursor.description]
            raw_rows = cursor.fetchall()

            formatted_rows: List[Dict[str, Any]] = []
            for row in raw_rows:
                record = {}
                for idx, val in enumerate(row):
                    k = columns[idx]
                    if hasattr(val, "isoformat"):
                        record[k] = val.isoformat()
                    else:
                        record[k] = val
                formatted_rows.append(record)

            elapsed_ms = (time.time() - t0) * 1000
            if not formatted_rows:
                return json.dumps({"status": "no_results", "message": "Query executed successfully in DuckDB (0 rows).", "execution_time_ms": elapsed_ms})

            return json.dumps(formatted_rows, default=str)
        except ValueError as val_err:
            return json.dumps({"error": str(val_err), "status": "forbidden_query"})
        except Exception as duck_err:
            return json.dumps({"status": "sql_error", "message": f"SQL execution failed in DuckDB: {duck_err}"})
        finally:
            if timer is not None:
                timer.cancel()

    # Fallback to BigQuery
    from bq_executor import run_analytical_query as bq_run
    return bq_run(sql_query)

if __name__ == "__main__":
    test_sql = "SELECT business_unit, sum(total_billed_revenue) as rev FROM fct_executive_cockpit GROUP BY 1"
    t0 = time.time()
    res = run_analytical_query(test_sql)
    dur = (time.time() - t0) * 1000
    print(f"DuckDB test query result ({dur:.2f}ms):")
    print(res)
