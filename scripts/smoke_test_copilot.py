#!/usr/bin/env python3
"""Post-deploy smoke test for the Copilot Cloud Function (/health and POST /chat)."""

import json
import sys
import urllib.request


def run_smoke_test(fn_uri: str) -> None:
    base = fn_uri.strip().rstrip("/")
    with urllib.request.urlopen(f"{base}/health", timeout=15) as resp:
        health = json.loads(resp.read().decode("utf-8"))
        if resp.status != 200 or not health.get("has_gemini_key"):
            raise RuntimeError(f"Health check failed: {health}")
        print(f"✓ /health passed: {health}")

    req = urllib.request.Request(
        f"{base}/chat",
        data=json.dumps({
            "prompt": "What do we need to provide to deploy this for our company?",
            "context": {"page": "overview"},
            "history": [],
        }).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        body = json.loads(resp.read().decode("utf-8"))
        if resp.status != 200 or not body.get("answer"):
            raise RuntimeError(f"Chat smoke test failed: {body}")
        print(f"✓ POST /chat passed (model={body.get('model_used')}, suggestions={body.get('suggestions')})")


if __name__ == "__main__":
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        raise SystemExit("Usage: python3 scripts/smoke_test_copilot.py <function_uri>")
    run_smoke_test(sys.argv[1])
