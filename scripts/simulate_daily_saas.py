import argparse
import csv
import datetime
import hashlib
import json
import os
import sys
import time
from pathlib import Path
from typing import Any, Dict, List, Optional

import requests
import tomlkit

PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from sources.procore.source import ProcoreTokenManager  # noqa: E402
from utils.retry import retrying_get, retrying_post  # noqa: E402

SEED_MAPPING_PATH = PROJECT_ROOT / "dbt_transform" / "seeds" / "seed_project_mapping.csv"

HUBSPOT_PIPELINES = {
    "Commercial Construction": "827725916",
    "Residential Joinery": "827989914",
    "Fitouts & Retail": "827725917",
}

HUBSPOT_STAGE_PROGRESSION = [
    "appointmentscheduled",
    "qualifiedtobuy",
    "presentationscheduled",
    "decisionmakerbought-in",
    "contractsent",
]


def _load_secrets() -> Dict[str, Any]:
    with open(PROJECT_ROOT / ".dlt" / "secrets.toml", "r", encoding="utf-8") as f:
        return tomlkit.load(f)


def _load_project_mappings() -> List[Dict[str, str]]:
    with open(SEED_MAPPING_PATH, "r", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def _deterministic_index(seed_key: str, modulo: int) -> int:
    digest = hashlib.sha256(seed_key.encode("utf-8")).hexdigest()
    return int(digest[:8], 16) % modulo


def _build_hubspot_deal_payload(mapping_row: Dict[str, str], run_date: str) -> Dict[str, Any]:
    client_name = mapping_row["client_name"]
    bu = mapping_row["business_unit"]
    pipeline_id = HUBSPOT_PIPELINES.get(bu, "827725916")
    amount = 25000 + (_deterministic_index(f"hb-amt-{run_date}", 16) * 5000)
    return {
        "properties": {
            "dealname": f"{client_name} - {bu} [SIM-{run_date}]",
            "amount": str(amount),
            "hs_forecast_amount": str(round(amount * 0.25, 2)),
            "dealstage": "appointmentscheduled",
            "pipeline": pipeline_id,
            "closedate": f"{run_date}T00:00:00.000Z",
        }
    }


def _simulate_hubspot(
    secrets: Dict[str, Any],
    mappings: List[Dict[str, str]],
    run_date: str,
    dry_run: bool,
) -> Dict[str, Any]:
    api_key = secrets.get("sources", {}).get("hubspot", {}).get("api_key", "")
    if not api_key or api_key == "<configure_me>":
        return {"status": "skipped_missing_auth"}

    row = mappings[_deterministic_index(f"hb-client-{run_date}", len(mappings))]
    payload = _build_hubspot_deal_payload(row, run_date)
    sim_tag = f"SIM-{run_date}"

    if dry_run:
        return {"status": "dry_run", "create_deal": payload}

    headers = {"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"}

    search_res = retrying_post(
        "https://api.hubapi.com/crm/v3/objects/deals/search",
        headers=headers,
        json={
            "filterGroups": [{"filters": [{"propertyName": "dealname", "operator": "CONTAINS_TOKEN", "value": sim_tag}]}],
            "limit": 1,
        },
        timeout=15,
    )
    existing = search_res.json().get("results", [])
    created_id: Optional[str] = None
    if existing:
        created_id = existing[0].get("id")
        create_status = "already_exists"
    else:
        create_res = retrying_post(
            "https://api.hubapi.com/crm/v3/objects/deals",
            headers=headers,
            json=payload,
            timeout=15,
        )
        created_id = create_res.json().get("id")
        create_status = "created"

    # Advance one existing open [SIM-] deal so funnel stages evolve daily
    advanced_id: Optional[str] = None
    if create_status == "created":
        open_search = retrying_post(
            "https://api.hubapi.com/crm/v3/objects/deals/search",
            headers=headers,
            json={
                "filterGroups": [{"filters": [
                    {"propertyName": "dealname", "operator": "CONTAINS_TOKEN", "value": "SIM-"},
                    {"propertyName": "dealstage", "operator": "NOT_IN", "values": ["closedwon", "closedlost"]},
                ]}],
                "properties": ["dealname", "dealstage"],
                "limit": 10,
            },
            timeout=15,
        )
        for deal in open_search.json().get("results", []):
            if sim_tag in deal.get("properties", {}).get("dealname", ""):
                continue
            stage = deal.get("properties", {}).get("dealstage")
            if stage in HUBSPOT_STAGE_PROGRESSION:
                idx = HUBSPOT_STAGE_PROGRESSION.index(stage)
                if idx + 1 < len(HUBSPOT_STAGE_PROGRESSION):
                    next_stage = HUBSPOT_STAGE_PROGRESSION[idx + 1]
                else:
                    next_stage = "closedwon" if _deterministic_index(f"hb-win-{run_date}", 4) != 0 else "closedlost"
                patch_res = requests.patch(
                    f"https://api.hubapi.com/crm/v3/objects/deals/{deal['id']}",
                    headers=headers,
                    json={"properties": {"dealstage": next_stage}},
                    timeout=15,
                )
                patch_res.raise_for_status()
                advanced_id = deal["id"]
                break

    return {"status": create_status, "created_deal_id": created_id, "advanced_deal_id": advanced_id}


def _simulate_shopify(secrets: Dict[str, Any], run_date: str, dry_run: bool) -> Dict[str, Any]:
    sh = secrets.get("sources", {}).get("shopify", {})
    stores = sh.get("stores", {})
    if not stores:
        return {"status": "skipped_missing_auth"}

    first_store = next(iter(stores.values()))
    shop = str(first_store.get("shop_url", "")).replace("https://", "").replace("http://", "").strip("/")
    token = first_store.get("access_token", "")
    if not shop or not token or token == "<configure_me>":
        return {"status": "skipped_missing_auth"}

    if dry_run:
        return {
            "status": "dry_run",
            "order": {"test": True, "financial_status": "paid", "tags": f"SIM-{run_date}"},
        }

    headers = {"X-Shopify-Access-Token": token, "Content-Type": "application/json"}
    scopes_res = retrying_get(f"https://{shop}/admin/oauth/access_scopes.json", headers=headers, timeout=15)
    scopes = {sc.get("handle") for sc in scopes_res.json().get("access_scopes", [])}
    if "write_orders" not in scopes:
        return {"status": "skipped_missing_scope", "required_scope": "write_orders"}

    sim_tag = f"SIM-{run_date}"
    orders_res = retrying_get(
        f"https://{shop}/admin/api/2024-01/orders.json?status=any&limit=20",
        headers=headers,
        timeout=15,
    )
    for order in orders_res.json().get("orders", []):
        if sim_tag in (order.get("tags") or ""):
            return {"status": "already_exists", "order_id": order.get("id")}

    prod_res = retrying_get(f"https://{shop}/admin/api/2024-01/products.json?limit=10", headers=headers, timeout=15)
    variants = [
        v["id"]
        for p in prod_res.json().get("products", [])
        for v in p.get("variants", [])
        if v.get("id")
    ]
    if not variants:
        return {"status": "skipped_no_variants"}

    variant_id = variants[_deterministic_index(f"sh-var-{run_date}", len(variants))]
    order_payload = {
        "order": {
            "line_items": [{"variant_id": variant_id, "quantity": 1}],
            "financial_status": "paid",
            "test": True,
            "tags": sim_tag,
        }
    }
    create_res = retrying_post(
        f"https://{shop}/admin/api/2024-01/orders.json",
        headers=headers,
        json=order_payload,
        timeout=15,
    )
    return {"status": "created", "order_id": create_res.json().get("order", {}).get("id")}


def _simulate_procore(
    mappings: List[Dict[str, str]],
    run_date: str,
    dry_run: bool,
) -> Dict[str, Any]:
    dt = datetime.date.fromisoformat(run_date)
    if dt.weekday() not in (0, 3):
        return {"status": "skipped_non_project_day"}

    row = mappings[_deterministic_index(f"pc-client-{run_date}", len(mappings))]
    proj_num = f"SIM-{run_date.replace('-', '')}"
    payload = {
        "project": {
            "name": f"{row['client_name']} - Field Delivery [{proj_num}]",
            "project_number": proj_num,
            "active": True,
        }
    }
    if dry_run:
        return {"status": "dry_run", "project": payload}

    token = ProcoreTokenManager().get_access_token()
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json"}
    comps = retrying_get("https://sandbox.procore.com/rest/v1.0/companies", headers=headers, timeout=15).json()
    if not comps:
        return {"status": "skipped_no_company"}

    company_id = comps[0]["id"]
    existing = retrying_get(
        f"https://sandbox.procore.com/rest/v1.0/projects?company_id={company_id}",
        headers=headers,
        timeout=15,
    ).json()
    for p in existing:
        if p.get("project_number") == proj_num:
            return {"status": "already_exists", "project_id": p.get("id")}

    create_res = retrying_post(
        f"https://sandbox.procore.com/rest/v1.0/projects?company_id={company_id}",
        headers=headers,
        json=payload,
        timeout=15,
    )
    return {"status": "created", "project_id": create_res.json().get("id")}


def run_daily_simulation(
    run_date: Optional[str] = None,
    dry_run: bool = False,
    wait_seconds: int = 15,
) -> Dict[str, Any]:
    target_date = run_date or datetime.date.today().isoformat()
    secrets = _load_secrets()
    mappings = _load_project_mappings()

    summary: Dict[str, Any] = {
        "run_date": target_date,
        "dry_run": dry_run,
        "xero": {"status": "skipped_demo_reset_policy"},
    }

    for name, fn in (
        ("hubspot", lambda: _simulate_hubspot(secrets, mappings, target_date, dry_run)),
        ("shopify", lambda: _simulate_shopify(secrets, target_date, dry_run)),
        ("procore", lambda: _simulate_procore(mappings, target_date, dry_run)),
    ):
        try:
            summary[name] = fn()
        except Exception as exc:
            summary[name] = {"status": "failed_isolated", "error": str(exc)}

    any_created = any(
        isinstance(summary.get(k), dict) and summary[k].get("status") == "created"
        for k in ("hubspot", "shopify", "procore")
    )
    if not dry_run and any_created and wait_seconds > 0:
        time.sleep(wait_seconds)

    return summary


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate daily idempotent SaaS activity for HubSpot, Shopify, and Procore.")
    parser.add_argument("--date", default=None, help="Target date in YYYY-MM-DD (defaults to today).")
    parser.add_argument("--dry-run", action="store_true", help="Print payloads without calling external write APIs.")
    parser.add_argument("--wait-seconds", type=int, default=15, help="Seconds to wait after writes before dlt pull.")
    args = parser.parse_args()

    result = run_daily_simulation(run_date=args.date, dry_run=args.dry_run, wait_seconds=args.wait_seconds)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
