import unittest
from unittest.mock import MagicMock, patch

from scripts import simulate_daily_saas


FAKE_SECRETS = {
    "sources": {
        "hubspot": {"api_key": "pat-fake-token"},
        "shopify": {
            "stores": {
                "store1": {"shop_url": "https://example.myshopify.com", "access_token": "shpat_fake"}
            }
        },
        "procore": {"environment": "sandbox", "sandbox": {"refresh_token": "pc_fake"}},
    }
}

FAKE_MAPPINGS = [
    {
        "client_name": "Ridgeway University",
        "project_number": "PRJ-1000",
        "business_unit_id": "1",
        "business_unit": "Commercial Construction",
        "region_id": "1",
        "region": "North America",
    }
]


class TestDailySimulator(unittest.TestCase):
    @patch("scripts.simulate_daily_saas._load_project_mappings", return_value=FAKE_MAPPINGS)
    @patch("scripts.simulate_daily_saas._load_secrets", return_value=FAKE_SECRETS)
    def test_dry_run_is_deterministic_and_skips_xero(self, _mock_sec, _mock_map):
        # 2026-12-17 is a Thursday (weekday 3 -> Procore active)
        res = simulate_daily_saas.run_daily_simulation(run_date="2026-12-17", dry_run=True, wait_seconds=0)
        self.assertEqual(res["xero"]["status"], "skipped_demo_reset_policy")
        self.assertEqual(res["hubspot"]["status"], "dry_run")
        self.assertIn("[SIM-2026-12-17]", res["hubspot"]["create_deal"]["properties"]["dealname"])
        self.assertEqual(res["shopify"]["status"], "dry_run")
        self.assertEqual(res["procore"]["status"], "dry_run")
        self.assertEqual(res["procore"]["project"]["project"]["project_number"], "SIM-20261217")

    @patch("scripts.simulate_daily_saas.retrying_post")
    def test_hubspot_skips_create_when_sim_tag_exists(self, mock_post):
        existing_resp = MagicMock()
        existing_resp.json.return_value = {"results": [{"id": "999"}]}
        open_resp = MagicMock()
        open_resp.json.return_value = {"results": []}
        mock_post.side_effect = [existing_resp, open_resp]

        res = simulate_daily_saas._simulate_hubspot(FAKE_SECRETS, FAKE_MAPPINGS, "2026-12-17", dry_run=False)
        self.assertEqual(res["status"], "already_exists")
        self.assertEqual(res["created_deal_id"], "999")
        self.assertEqual(mock_post.call_count, 1)

    @patch("scripts.simulate_daily_saas.retrying_get")
    def test_shopify_skips_gracefully_without_write_orders_scope(self, mock_get):
        scopes_resp = MagicMock()
        scopes_resp.json.return_value = {"access_scopes": [{"handle": "read_orders"}]}
        mock_get.return_value = scopes_resp

        res = simulate_daily_saas._simulate_shopify(FAKE_SECRETS, "2026-12-17", dry_run=False)
        self.assertEqual(res["status"], "skipped_missing_scope")
        self.assertEqual(res["required_scope"], "write_orders")
