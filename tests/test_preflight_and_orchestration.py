import ast
import os
import shutil
import stat
import subprocess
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


class TestCloudEntrypointProjectIdAndExitCode(unittest.TestCase):
    def _run_cloud_with_stubs(self, env_overrides, python_exit_code=0):
        repo_root = Path(__file__).resolve().parent.parent
        with tempfile.TemporaryDirectory() as tmpdir:
            tmp_path = Path(tmpdir)
            shutil.copy2(repo_root / "pipeline.sh", tmp_path / "pipeline.sh")
            (tmp_path / "dbt_transform").mkdir()
            bin_dir = tmp_path / "bin"
            bin_dir.mkdir()

            seen_file = tmp_path / "seen.txt"
            python_stub = bin_dir / "python"
            python_stub.write_text(
                "#!/usr/bin/env python3\n"
                "import os, sys\n"
                "args = sys.argv[1:]\n"
                "seen = os.environ.get('STUB_SEEN_FILE')\n"
                "if seen:\n"
                "    with open(seen, 'a', encoding='utf-8') as f:\n"
                "        f.write(f\"{args}|{os.environ.get('GCP_PROJECT_ID', '')}\\n\")\n"
                "if args and args[0] == '-c' and 'resolve_job_def' in args[1]:\n"
                f"    sys.exit({python_exit_code})\n"
                "sys.exit(0)\n",
                encoding="utf-8",
            )
            python_stub.chmod(python_stub.stat().st_mode | stat.S_IXUSR)

            dbt_stub = bin_dir / "dbt"
            dbt_stub.write_text("#!/bin/sh\nexit 0\n", encoding="utf-8")
            dbt_stub.chmod(dbt_stub.stat().st_mode | stat.S_IXUSR)

            env = {
                "PATH": f"{bin_dir}:{os.environ.get('PATH', '')}",
                "HOME": tmpdir,
                "STUB_SEEN_FILE": str(seen_file),
            }
            env.update(env_overrides)
            proc = subprocess.run(
                ["bash", str(tmp_path / "pipeline.sh"), "cloud"],
                cwd=tmp_path,
                env=env,
                capture_output=True,
                text=True,
            )
            seen = seen_file.read_text(encoding="utf-8") if seen_file.exists() else ""
            return proc, seen

    def test_cloud_preserves_gcp_project_id_without_secrets_toml(self):
        proc, seen = self._run_cloud_with_stubs(
            {"PIPELINE__DESTINATION": "bigquery", "GCP_PROJECT_ID": "demo-project-123"},
            python_exit_code=0,
        )
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        self.assertIn("Target GCP project: demo-project-123", proc.stdout)
        self.assertIn("|demo-project-123", seen)

    def test_cloud_fails_fast_when_gcp_project_id_missing_for_bigquery(self):
        proc, seen = self._run_cloud_with_stubs(
            {"PIPELINE__DESTINATION": "bigquery", "GCP_PROJECT_ID": ""},
            python_exit_code=0,
        )
        self.assertNotEqual(proc.returncode, 0)
        self.assertIn("GCP_PROJECT_ID is required", proc.stderr)
        self.assertNotIn("resolve_job_def", seen)

    def test_cloud_preserves_nonzero_exit_code_when_dagster_fails_through_tee(self):
        proc, seen = self._run_cloud_with_stubs(
            {"PIPELINE__DESTINATION": "bigquery", "GCP_PROJECT_ID": "demo-project-123"},
            python_exit_code=2,
        )
        self.assertEqual(proc.returncode, 2, proc.stdout + proc.stderr)
        self.assertIn("--dlt-code", seen)
        self.assertIn("'2'", seen)

    def test_resolve_gcp_project_id_ignores_blank_env_and_uses_secrets_fallback(self):
        import orchestration.definitions as defs_mod

        with tempfile.TemporaryDirectory() as tmpdir:
            dlt_dir = Path(tmpdir) / ".dlt"
            dlt_dir.mkdir()
            (dlt_dir / "secrets.toml").write_text(
                '[gcp]\nproject_id = "demo-project-456"\n', encoding="utf-8"
            )
            with patch.object(defs_mod, "PROJECT_ROOT", Path(tmpdir)), patch.dict(
                "os.environ", {"GCP_PROJECT_ID": ""}, clear=False
            ):
                self.assertEqual(defs_mod._resolve_gcp_project_id(), "demo-project-456")

            with patch.object(defs_mod, "PROJECT_ROOT", Path(tmpdir)), patch.dict(
                "os.environ", {"GCP_PROJECT_ID": "demo-project-123"}, clear=False
            ):
                self.assertEqual(defs_mod._resolve_gcp_project_id(), "demo-project-123")


class TestDltSourceWriteDispositions(unittest.TestCase):
    def test_shopify_rest_config_sets_merge_incremental_and_primary_key_id(self):
        from sources.shopify.source import _build_rest_config

        cfg = _build_rest_config("https://example.myshopify.com", "tok", ["products", "orders"])
        defaults = cfg.get("resource_defaults", {})
        self.assertEqual(defaults.get("write_disposition"), "merge")
        self.assertEqual(defaults.get("primary_key"), "id")
        for res in cfg.get("resources", []):
            inc = res["endpoint"]["incremental"]
            self.assertEqual(inc["cursor_path"], "updated_at")
            self.assertEqual(inc["start_param"], "updated_at_min")

    def test_all_dlt_resources_declare_explicit_non_append_write_disposition(self):
        repo_root = Path(__file__).resolve().parent.parent
        source_files = [
            repo_root / "sources" / "procore" / "source.py",
            repo_root / "sources" / "xero" / "source.py",
            repo_root / "sources" / "hubspot" / "__init__.py",
        ]
        found_resources = 0
        for path in source_files:
            source_text = path.read_text(encoding="utf-8-sig")
            tree = ast.parse(source_text, filename=str(path))
            for fn in [n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)]:
                fn_src = ast.unparse(fn)
                for node in ast.walk(fn):
                    if not isinstance(node, ast.Call):
                        continue
                    func = node.func
                    is_dlt_resource = (
                        isinstance(func, ast.Attribute)
                        and isinstance(func.value, ast.Name)
                        and func.value.id == "dlt"
                        and func.attr == "resource"
                    )
                    if not is_dlt_resource:
                        continue
                    found_resources += 1
                    kw = {k.arg: k.value for k in node.keywords if k.arg}
                    self.assertIn(
                        "write_disposition",
                        kw,
                        f"{path.name}:{node.lineno} missing explicit write_disposition (defaults to append)",
                    )
                    wd_node = kw["write_disposition"]
                    if isinstance(wd_node, ast.Constant):
                        self.assertIn(
                            wd_node.value,
                            ("replace", "merge", "append"),
                            f"{path.name}:{node.lineno} uses unknown write_disposition={wd_node.value!r}",
                        )
                        if wd_node.value == "merge":
                            self.assertTrue(
                                "primary_key" in kw or "merge_key" in kw,
                                f"{path.name}:{node.lineno} uses merge without primary_key/merge_key",
                            )
                        elif wd_node.value == "append":
                            # Only HubSpot's immutable history/analytics event streams use explicit append.
                            self.assertEqual(
                                path.parent.name,
                                "hubspot",
                                f"{path.name}:{node.lineno} uses append on non-event source",
                            )
        self.assertGreaterEqual(found_resources, 15)


if __name__ == "__main__":
    unittest.main()

