import sys
import unittest
from pathlib import Path
from unittest.mock import patch

import duckdb

CHAT_PROXY_DIR = Path(__file__).resolve().parent.parent / "deploy" / "gcp" / "chat_proxy"
if str(CHAT_PROXY_DIR) not in sys.path:
    sys.path.insert(0, str(CHAT_PROXY_DIR))

import duckdb_executor  # noqa: E402


class TestDuckdbEngineHardening(unittest.TestCase):
    """Tests security enforcement directly at the DuckDB engine layer (bypassing the parser)."""

    def setUp(self):
        self.conn = duckdb_executor.harden_duckdb_connection(duckdb.connect(":memory:"))

    def tearDown(self):
        self.conn.close()

    def test_engine_blocks_external_file_reads_even_without_parser(self):
        attacks = [
            "SELECT * FROM read_csv('/etc/passwd')",
            "SELECT * FROM read_text('/etc/hostname')",
            "SELECT * FROM glob('/etc/*')",
        ]
        for sql in attacks:
            with self.subTest(sql=sql):
                with self.assertRaises(duckdb.Error):
                    self.conn.execute(sql)

    def test_engine_locks_configuration_against_re_enabling(self):
        with self.assertRaises(duckdb.Error):
            self.conn.execute("SET enable_external_access = true")

    def test_engine_allows_normal_in_memory_select(self):
        row = self.conn.execute("SELECT 42 AS answer").fetchone()
        self.assertEqual(row, (42,))


class TestCopilotSqlGuardrails(unittest.TestCase):
    def test_blocks_mutation_statements(self):
        mutations = [
            "DROP TABLE fct_revenue",
            "DELETE FROM fct_revenue WHERE 1=1",
            "INSERT INTO fct_revenue VALUES (1)",
            "UPDATE fct_revenue SET revenue_amount = 0",
            "ALTER TABLE fct_revenue ADD COLUMN x INT",
            "CREATE TABLE evil (id INT)",
            "WITH cte AS (SELECT 1) DELETE FROM fct_revenue",
        ]
        for sql in mutations:
            with self.subTest(sql=sql):
                with self.assertRaises(ValueError):
                    duckdb_executor.normalize_sql_for_duckdb(sql)

    def test_blocks_multi_statement_injection(self):
        with self.assertRaises(ValueError):
            duckdb_executor.normalize_sql_for_duckdb("SELECT 1; DROP TABLE fct_revenue")

    def test_blocks_metadata_and_external_file_functions(self):
        queries = [
            "SELECT * FROM information_schema.tables",
            "SELECT * FROM duckdb_tables()",
            "SELECT * FROM sqlite_master",
            "PRAGMA table_info('fct_revenue')",
            "SELECT * FROM read_text('/etc/hostname')",
            "SELECT * FROM read_csv('/etc/passwd')",
            "SELECT * FROM glob('/etc/*')",
        ]
        for sql in queries:
            with self.subTest(sql=sql):
                with self.assertRaises(ValueError):
                    duckdb_executor.normalize_sql_for_duckdb(sql)

    def test_fails_closed_on_unparseable_sql(self):
        with self.assertRaises(ValueError):
            duckdb_executor.normalize_sql_for_duckdb("SELECT ((( FROM")

    def test_strips_bigquery_prefixes_and_adds_default_limit(self):
        raw_sql = "SELECT business_unit, SUM(total_billed_revenue) AS rev FROM `gcp-proj.dbt_prod.fct_executive_cockpit` GROUP BY 1"
        normalized = duckdb_executor.normalize_sql_for_duckdb(raw_sql)
        self.assertNotIn("gcp-proj", normalized)
        self.assertNotIn("dbt_prod", normalized)
        self.assertIn("fct_executive_cockpit", normalized)
        self.assertIn("LIMIT 50", normalized.upper())

    def test_preserves_explicit_limit(self):
        raw_sql = "SELECT * FROM dbt_dev.fct_revenue LIMIT 10"
        normalized = duckdb_executor.normalize_sql_for_duckdb(raw_sql)
        self.assertIn("LIMIT 10", normalized.upper())
        self.assertNotIn("LIMIT 50", normalized.upper())


class TestCopilotGcsAllowList(unittest.TestCase):
    def test_rejects_unlisted_and_traversal_blob_names(self):
        with patch.dict("os.environ", {"GCS_TOKEN_BUCKET": "dummy-bucket"}):
            self.assertIsNone(duckdb_executor.download_gcs_copilot_artifact(".dlt/secrets.toml"))
            self.assertIsNone(duckdb_executor.download_gcs_copilot_artifact("../secrets.toml"))
            self.assertIsNone(duckdb_executor.download_gcs_copilot_artifact("copilot/other.db"))
            self.assertIn("copilot/copilot_knowledge.json", duckdb_executor.ALLOWED_GCS_ARTIFACTS)

    def test_returns_none_without_bucket_env(self):
        with patch.dict("os.environ", {}, clear=True):
            self.assertIsNone(
                duckdb_executor.download_gcs_copilot_artifact("copilot/copilot_warehouse.duckdb")
            )

    def test_resolves_allowed_staging_and_prod_prefixes(self):
        with patch.dict("os.environ", {"GCS_COPILOT_PREFIX": "copilot-staging"}):
            self.assertEqual(
                duckdb_executor.resolve_gcs_blob_name("copilot/copilot_knowledge.json"),
                "copilot-staging/copilot_knowledge.json",
            )
        with patch.dict("os.environ", {"GCS_COPILOT_PREFIX": "copilot"}):
            self.assertEqual(
                duckdb_executor.resolve_gcs_blob_name("copilot/copilot_warehouse.duckdb"),
                "copilot/copilot_warehouse.duckdb",
            )

    def test_rejects_invalid_gcs_copilot_prefix(self):
        for bad_prefix in ["../etc", "copilot/../../bad", "evil-prefix"]:
            with self.subTest(prefix=bad_prefix):
                with patch.dict("os.environ", {"GCS_COPILOT_PREFIX": bad_prefix, "GCS_TOKEN_BUCKET": "dummy"}):
                    self.assertIsNone(
                        duckdb_executor.download_gcs_copilot_artifact("copilot/copilot_knowledge.json")
                    )


if __name__ == "__main__":
    unittest.main()
