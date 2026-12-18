import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import utils.preflight as preflight  # noqa: E402


class TestPreflightSourceScoping(unittest.TestCase):
    def _sample_secrets(self):
        return {
            "sources": {
                "hubspot": {"api_key": "hs-key"},
                "xero": {
                    "client_id": "x-id",
                    "client_secret": "x-sec",
                    "refresh_token": "x-ref-1",
                    "access_token": "x-acc-1",
                },
                "procore": {
                    "sandbox": {
                        "client_id": "p-id",
                        "client_secret": "p-sec",
                        "refresh_token": "p-ref-1",
                        "access_token": "p-acc-1",
                    }
                },
                "shopify": {
                    "stores": {
                        "main": {"shop_url": "https://example.myshopify.com", "access_token": "sh-tok"}
                    }
                },
            }
        }

    def _sample_config(self):
        return {"sources": {"procore": {"environment": "sandbox"}}}

    def test_check_all_scoped_to_xero_never_touches_procore_or_shopify(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            dlt_dir = Path(tmpdir) / ".dlt"
            dlt_dir.mkdir()
            (dlt_dir / "secrets.toml").write_text(
                '[sources.xero]\nclient_id = "x-id"\nclient_secret = "x-sec"\n'
                'refresh_token = "x-ref-1"\naccess_token = "x-acc-1"\n'
                '[sources.procore.sandbox]\nclient_id = "p-id"\nclient_secret = "p-sec"\n'
                'refresh_token = "p-ref-1"\naccess_token = "p-acc-1"\n',
                encoding="utf-8",
            )

            post_urls = []

            def fake_post(url, **kwargs):
                post_urls.append(url)
                resp = MagicMock()
                resp.status_code = 200
                resp.json.return_value = {"access_token": "x-acc-2", "refresh_token": "x-ref-2"}
                return resp

            def fake_get(url, **kwargs):
                resp = MagicMock()
                resp.status_code = 200
                resp.json.return_value = []
                return resp

            orig_cwd = os.getcwd()
            try:
                os.chdir(tmpdir)
                with patch.object(preflight, "_load_secrets", return_value=self._sample_secrets()), patch.object(
                    preflight, "_load_config", return_value=self._sample_config()
                ), patch("requests.post", side_effect=fake_post), patch("requests.get", side_effect=fake_get):
                    status = preflight._check_all(sources=["xero"])
            finally:
                os.chdir(orig_cwd)

            self.assertEqual(status, {"xero": False})
            self.assertEqual(post_urls, ["https://identity.xero.com/connect/token"])

    def test_run_preflight_noninteractive_does_not_double_refresh_on_failure(self):
        calls = []

        def fake_check_all(sources=None):
            calls.append(sources)
            return {"xero": False}

        with patch.object(preflight, "_check_all", side_effect=fake_check_all), patch(
            "builtins.input", side_effect=EOFError
        ):
            status = preflight.run_preflight(sources=["xero"])

        self.assertEqual(status, {"xero": False})
        self.assertEqual(calls, [["xero"]])


class TestDagsterOAuthPersistence(unittest.TestCase):
    def test_xero_skipped_after_preflight_still_uploads_rotated_secrets(self):
        import orchestration.definitions as defs_mod

        fake_context = MagicMock()
        orig_cwd = os.getcwd()
        with tempfile.TemporaryDirectory() as tmpdir:
            dlt_dir = Path(tmpdir) / ".dlt"
            dlt_dir.mkdir()
            (dlt_dir / "config.toml").write_text("[pipeline]\nfull_refresh = false\n", encoding="utf-8")
            (dlt_dir / "secrets.toml").write_text("[sources.xero]\nrefresh_token = 'r2'\n", encoding="utf-8")

            try:
                with patch.object(defs_mod, "PROJECT_ROOT", Path(tmpdir)), patch.object(
                    defs_mod, "download_secrets"
                ) as mock_dl, patch.object(
                    defs_mod, "run_preflight", return_value={"xero": False}
                ) as mock_pf, patch.object(
                    defs_mod, "upload_secrets"
                ) as mock_ul:
                    results = list(defs_mod._execute_dlt_source("xero", defs_mod.XERO_SPECS, fake_context))
            finally:
                os.chdir(orig_cwd)

            mock_dl.assert_called_once()
            mock_pf.assert_called_once_with(sources=["xero"])
            mock_ul.assert_called_once()
            self.assertEqual(len(results), len(defs_mod.XERO_SPECS))
            status_val = results[0].metadata["status"]
            self.assertEqual(getattr(status_val, "value", status_val), "skipped_auth_expired")

    def test_hubspot_skipped_does_not_upload_secrets(self):
        import orchestration.definitions as defs_mod

        fake_context = MagicMock()
        orig_cwd = os.getcwd()
        with tempfile.TemporaryDirectory() as tmpdir:
            dlt_dir = Path(tmpdir) / ".dlt"
            dlt_dir.mkdir()
            (dlt_dir / "config.toml").write_text("[pipeline]\nfull_refresh = false\n", encoding="utf-8")
            (dlt_dir / "secrets.toml").write_text("[sources.hubspot]\napi_key = ''\n", encoding="utf-8")

            try:
                with patch.object(defs_mod, "PROJECT_ROOT", Path(tmpdir)), patch.object(
                    defs_mod, "download_secrets"
                ), patch.object(
                    defs_mod, "run_preflight", return_value={"hubspot": False}
                ), patch.object(
                    defs_mod, "upload_secrets"
                ) as mock_ul:
                    results = list(defs_mod._execute_dlt_source("hubspot", defs_mod.HUBSPOT_SPECS, fake_context))
            finally:
                os.chdir(orig_cwd)

            mock_ul.assert_not_called()
            status_val = results[0].metadata["status"]
            self.assertEqual(getattr(status_val, "value", status_val), "skipped_auth_expired")


if __name__ == "__main__":
    unittest.main()

