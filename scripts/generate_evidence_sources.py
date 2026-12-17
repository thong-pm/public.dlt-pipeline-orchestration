import argparse
import os
from pathlib import Path
from typing import Dict

import tomlkit

PROJECT_ROOT = Path(__file__).resolve().parent.parent
ANALYTICS_DIR = PROJECT_ROOT / "evidence_dashboard" / "sources" / "analytics"

ANALYTICS_TABLES = (
    "dim_customers",
    "dim_products",
    "dim_projects",
    "fct_executive_cockpit",
    "fct_pipeline",
    "fct_revenue",
    "seed_dim_business_units",
    "seed_dim_regions",
)


def _load_secrets() -> Dict:
    secrets_path = PROJECT_ROOT / ".dlt" / "secrets.toml"
    if not secrets_path.exists():
        return {}
    with open(secrets_path, "r", encoding="utf-8") as f:
        return tomlkit.load(f)


def generate_sources(target: str, project_id: str = "") -> Path:
    if target not in ("local", "dev", "prod"):
        raise ValueError(f"Unsupported target '{target}'. Expected local, dev, or prod.")

    ANALYTICS_DIR.mkdir(parents=True, exist_ok=True)
    secrets = _load_secrets()

    if target == "local":
        pg = secrets.get("destination", {}).get("postgres", {}).get("credentials", {})
        host = pg.get("host", "localhost")
        port = pg.get("port", 5432)
        db = pg.get("database", "wsltest_db")
        user = pg.get("username", "wsltest")
        connection_yaml = (
            "name: analytics\n"
            "type: postgres\n"
            "options:\n"
            f"  host: {host}\n"
            f"  port: {port}\n"
            f"  database: {db}\n"
            f"  user: {user}\n"
            "  ssl: false\n"
        )
        schema = "dbt_prod"
    else:
        resolved_project = (
            project_id.strip()
            or os.environ.get("GCP_PROJECT_ID", "").strip()
            or str(secrets.get("gcp", {}).get("project_id", ""))
        )
        if not resolved_project:
            raise ValueError("GCP_PROJECT_ID is required for BigQuery Evidence sources.")
        schema = "dbt_dev" if target == "dev" else "dbt_prod"
        connection_yaml = (
            "name: analytics\n"
            "type: bigquery\n"
            "options:\n"
            "  authenticator: gcloud-cli\n"
            f"  project_id: {resolved_project}\n"
            f"  dataset: {schema}\n"
        )

    (ANALYTICS_DIR / "connection.yaml").write_text(connection_yaml, encoding="utf-8")

    expected_sql = {f"{table}.sql" for table in ANALYTICS_TABLES}
    for existing in ANALYTICS_DIR.glob("*.sql"):
        if existing.name not in expected_sql:
            existing.unlink()

    for table in ANALYTICS_TABLES:
        (ANALYTICS_DIR / f"{table}.sql").write_text(
            f"select * from {schema}.{table}\n",
            encoding="utf-8",
        )

    return ANALYTICS_DIR


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate environment-specific Evidence analytics sources.")
    parser.add_argument("--target", choices=("local", "dev", "prod"), required=True)
    parser.add_argument("--project-id", default="", help="Override GCP project ID for BigQuery targets.")
    args = parser.parse_args()

    out_dir = generate_sources(target=args.target, project_id=args.project_id)
    print(f"Generated Evidence sources for target '{args.target}' in {out_dir}")


if __name__ == "__main__":
    main()
