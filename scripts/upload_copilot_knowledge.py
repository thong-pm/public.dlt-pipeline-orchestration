#!/usr/bin/env python3
"""
Packs private local Markdown files from deploy/gcp/chat_proxy/knowledge/ into
copilot_knowledge.json, uploads to GCS_TOKEN_BUCKET (copilot/copilot_knowledge.json),
and hot-reloads running local / prod AI proxy instances via /cache/warm.
"""

import argparse
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from utils.secret_manager import get_bucket_name, upload_file_to_gcs  # noqa: E402

KNOWLEDGE_DIR = PROJECT_ROOT / "deploy" / "gcp" / "chat_proxy" / "knowledge"
BUNDLE_PATH = PROJECT_ROOT / "deploy" / "gcp" / "chat_proxy" / "copilot_knowledge.json"
CARD_COMPONENT = PROJECT_ROOT / "evidence_dashboard" / "components" / "CockpitDiagnosticAiCard.svelte"


def _load_env_and_credentials() -> None:
    env_file = PROJECT_ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                if k.strip() not in os.environ:
                    os.environ[k.strip()] = v.strip()

    creds_file = PROJECT_ROOT / "gcp-credentials.json"
    if creds_file.exists() and not os.environ.get("GOOGLE_APPLICATION_CREDENTIALS"):
        os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = str(creds_file)


def _post_cache_warm(url: str, label: str) -> None:
    try:
        req = urllib.request.Request(
            url,
            data=b"{}",
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=10) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            print(f"🔄 {label} hot-reloaded ({resp.status}): {body}")
    except Exception as exc:
        print(f"Notice: could not hot-reload {label} at {url} ({exc}).")


def _resolve_warm_url(target_env: str) -> str:
    if not CARD_COMPONENT.exists():
        return ""
    const_name = "CLOUD_FUNCTION_STAGING" if target_env == "staging" else "CLOUD_FUNCTION_DEFAULT"
    text = CARD_COMPONENT.read_text(encoding="utf-8")
    m = re.search(rf"const\s+{const_name}\s*=\s*'([^']+)'", text)
    if not m:
        return ""
    chat_url = m.group(1).strip()
    base = re.sub(r"/chat$", "", chat_url)
    return f"{base}/cache/warm"


def build_knowledge_bundle(knowledge_dir: Path = KNOWLEDGE_DIR, out_file: Path = BUNDLE_PATH) -> int:
    if not knowledge_dir.is_dir():
        raise FileNotFoundError(f"Private knowledge directory not found: {knowledge_dir}")

    files = {}
    for p in sorted(knowledge_dir.iterdir()):
        if p.is_file() and p.suffix == ".md":
            content = p.read_text(encoding="utf-8").strip()
            if content:
                files[p.name] = content

    if not files:
        raise ValueError(f"No .md files found in {knowledge_dir}")

    payload = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "files": files,
    }
    out_file.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return len(files)


def main() -> int:
    parser = argparse.ArgumentParser(description="Upload private Copilot knowledge base to GCS.")
    parser.add_argument(
        "--env",
        choices=["staging", "prod"],
        default="staging",
        help="Target GCS prefix and Cloud Function environment (default: staging).",
    )
    parser.add_argument("--no-reload", action="store_true", help="Skip calling /cache/warm on deployed Cloud Function.")
    args = parser.parse_args()

    _load_env_and_credentials()
    count = build_knowledge_bundle()
    print(f"✓ Packed {count} private Markdown files into {BUNDLE_PATH}")

    bucket = get_bucket_name()
    if not bucket:
        print("❌ Error: GCS_TOKEN_BUCKET not set (in env or .dlt/secrets.toml).", file=sys.stderr)
        return 1

    prefix = "copilot-staging" if args.env == "staging" else "copilot"
    blob_name = f"{prefix}/copilot_knowledge.json"
    ok = upload_file_to_gcs(str(BUNDLE_PATH), blob_name)
    if not ok:
        print(f"❌ Error: Failed to upload {blob_name} to GCS.", file=sys.stderr)
        return 1

    _post_cache_warm("http://127.0.0.1:8090/cache/warm", "local AI proxy")
    if not args.no_reload:
        warm_url = _resolve_warm_url(args.env)
        if warm_url:
            _post_cache_warm(warm_url, f"{args.env} Cloud Function")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
