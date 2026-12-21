import json
import os
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

CHAT_PROXY_DIR = Path(__file__).resolve().parent.parent / "deploy" / "gcp" / "chat_proxy"
if str(CHAT_PROXY_DIR) not in sys.path:
    sys.path.insert(0, str(CHAT_PROXY_DIR))

import knowledge_retriever  # noqa: E402
import main  # noqa: E402
import semantic_catalog  # noqa: E402


SAMPLE_DOCS = {
    "01_offer_and_promise.md": (
        "# Solution Overview & Concrete Promise\n\n"
        "## One-Sentence Promise\n"
        "In 3 to 6 weeks, I (Thong Pham, independent data engineer) connect your CRM, accounting, and operations software into one warehouse.\n"
    ),
    "02_client_requirements.md": (
        "# Client Onboarding Requirements\n\n"
        "## Read-Only Access to Source Systems\n"
        "Provide read-only API keys, a 60-minute KPI scoping session, and one historical report.\n"
    ),
    "03_integrations_and_freshness.md": (
        "# Supported Integrations\n\n"
        "## Proven Reference Connectors\n"
        "HubSpot CRM, Xero Accounting, QuickBooks Online, NetSuite, and Procore.\n"
    ),
    "04_security_and_ai_guardrails.md": (
        "# Security, Data Privacy & AI Guardrails\n\n"
        "## LLM Privacy & AST Validation\n"
        "Paid API endpoints are not used to train public foundation models. Queries pass AST Validation.\n"
    ),
    "05_pricing_and_timeline.md": (
        "# Pricing Structure & Timeline\n\n"
        "## What Drives the Implementation Quote\n"
        "Pilot MVP takes 2 to 3 weeks; Full Build takes 4 to 6 weeks.\n"
    ),
    "06_tradeoffs_and_contact.md": (
        "# Trade-Offs & Contact\n\n"
        "## Honest Comparison\n"
        "Compare vs Power BI or Fivetran. Contact thong@tpm-data.com.\n"
    ),
}


class TestKnowledgeRetriever(unittest.TestCase):
    def test_all_knowledge_files_load_and_have_no_forbidden_buzzwords(self):
        if not os.path.isdir(knowledge_retriever.KNOWLEDGE_DIR):
            self.skipTest("Private knowledge directory not present (gitignored in CI).")
        docs, sections = knowledge_retriever.load_knowledge_base(
            knowledge_dir=knowledge_retriever.KNOWLEDGE_DIR,
            force_reload=True,
        )
        self.assertGreaterEqual(len(docs), 6)
        self.assertGreaterEqual(len(sections), 10)

        forbidden = [
            "production-ready",
            "enterprise-grade",
            "zero-latency",
            "seamless",
            "cutting-edge",
            "game-changing",
            "guarantee duplicate-free",
            "battle-tested",
            "ground truth",
            "deterministic",
            "golden record",
            "single source of truth",
            "canonical",
            "audit-proof",
            "observability",
            "resilience",
            "self-healing",
            "tpm data",
            "principal",
        ]
        for fname, content in docs.items():
            lowered = content.lower()
            for term in forbidden:
                with self.subTest(file=fname, term=term):
                    self.assertNotIn(term, lowered)

    def test_loads_private_gcs_json_bundle_first_when_available(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            bundle_path = Path(tmpdir) / "copilot_knowledge.json"
            bundle_path.write_text(
                json.dumps({"updated_at": "2026-12-18T00:00:00Z", "files": SAMPLE_DOCS}),
                encoding="utf-8",
            )
            with patch.object(knowledge_retriever, "download_gcs_copilot_artifact", return_value=str(bundle_path)):
                docs, sections = knowledge_retriever.load_knowledge_base(force_reload=True)
                self.assertEqual(len(docs), 6)
                self.assertGreaterEqual(len(sections), 6)

                cases = [
                    ("offer", "One-Sentence Promise"),
                    ("requirements", "Read-Only Access to Source Systems"),
                    ("integrations", "HubSpot CRM"),
                    ("security", "AST Validation"),
                    ("pricing", "What Drives the Implementation Quote"),
                    ("timeline", "2 to 3 weeks"),
                    ("tradeoffs", "Power BI"),
                    ("contact", "thong@tpm-data.com"),
                ]
                for topic, expected in cases:
                    with self.subTest(topic=topic):
                        self.assertIn(expected, knowledge_retriever.lookup_solution_docs(topic=topic))

                queries = [
                    ("How much does this cost?", "What Drives the Implementation Quote"),
                    ("Do you support NetSuite or QuickBooks?", "QuickBooks Online"),
                    ("Will Gemini train on our invoices?", "not used to train public foundation models"),
                    ("What do we need to provide to get started?", "60-minute KPI scoping session"),
                    ("Why use this instead of Power BI?", "Power BI"),
                ]
                for q, expected in queries:
                    with self.subTest(query=q):
                        self.assertIn(expected, knowledge_retriever.lookup_solution_docs(topic="all", query=q))

        knowledge_retriever._DOCS_CACHE = None
        knowledge_retriever._SECTIONS_CACHE = None

    def test_directory_loading_works_with_self_contained_markdown_dir(self):
        with tempfile.TemporaryDirectory() as tmpdir:
            for fname, text in SAMPLE_DOCS.items():
                (Path(tmpdir) / fname).write_text(text, encoding="utf-8")
            docs, sections = knowledge_retriever.load_knowledge_base(knowledge_dir=tmpdir, force_reload=True)
            self.assertEqual(len(docs), 6)
            self.assertGreaterEqual(len(sections), 6)


class TestChatProxyDualToolWiring(unittest.TestCase):
    def test_system_instruction_defines_both_lanes(self):
        self.assertIn("execute_analytical_query", semantic_catalog.SYSTEM_INSTRUCTION)
        self.assertIn("lookup_solution_docs", semantic_catalog.SYSTEM_INSTRUCTION)
        self.assertIn("I do not have sufficient data in the data warehouse", semantic_catalog.SYSTEM_INSTRUCTION)

    def test_capabilities_fast_path_mentions_solution_inquiries(self):
        res = main.get_preset_fast_path("what can you do?", has_history=False)
        self.assertIsNotNone(res)
        self.assertIn("Solution & Deployment Inquiries", res)
        suggestions = main.get_preset_suggestions("what can you do?", has_history=False)
        self.assertEqual(len(suggestions), 2)

    def test_parse_follow_ups_extracts_and_strips_suggestions(self):
        raw = (
            "Yes, QuickBooks Online is supported.\n\n"
            "[FOLLOW_UPS: What do I need to provide? | How long does setup take?]"
        )
        clean, suggestions = main.parse_follow_ups(raw)
        self.assertEqual(clean, "Yes, QuickBooks Online is supported.")
        self.assertEqual(suggestions, ["What do I need to provide?", "How long does setup take?"])

        # Truncated footer should also be stripped cleanly
        trunc = "Short answer here.\n[FOLLOW_UPS: Partial cut"
        clean2, suggestions2 = main.parse_follow_ups(trunc)
        self.assertEqual(clean2, "Short answer here.")
        self.assertEqual(suggestions2, [])

    def test_reload_copilot_caches_clears_response_cache(self):
        main.RESPONSE_CACHE["test::overview::All::All::ytd"] = (9999999999.0, {"answer": "stale"})
        with patch.object(main, "load_preset_cache_from_disk"), patch.object(
            main, "load_knowledge_base", return_value=({"01_offer.md": "ok"}, [])
        ):
            counts = main.reload_copilot_caches()
        self.assertEqual(counts["knowledge_docs_loaded"], 1)
        self.assertEqual(len(main.RESPONSE_CACHE), 0)

    def test_process_chat_query_registers_both_tools_and_parses_follow_ups(self):
        fake_response = MagicMock()
        fake_response.text = (
            "You need read-only API access, a 60-minute scoping session, and one reference report.\n"
            "[FOLLOW_UPS: How is data kept private? | How is pricing structured?]"
        )

        fake_chat = MagicMock()
        fake_chat.send_message.return_value = fake_response

        fake_client = MagicMock()
        fake_client.chats.create.return_value = fake_chat

        main.RESPONSE_CACHE.clear()
        with patch.object(main, "get_gemini_client", return_value=fake_client):
            status, body = main.process_chat_query(
                prompt="What do we need to provide to deploy this?",
                context={"page": "overview"},
                client_ip="127.0.0.99",
                history=[],
            )

        self.assertEqual(status, 200)
        self.assertEqual(
            body["answer"],
            "You need read-only API access, a 60-minute scoping session, and one reference report.",
        )
        self.assertEqual(body["suggestions"], ["How is data kept private?", "How is pricing structured?"])
        create_kwargs = fake_client.chats.create.call_args.kwargs
        cfg = create_kwargs["config"]
        self.assertEqual(cfg.max_output_tokens, 400)
        self.assertIn(main.execute_analytical_query, cfg.tools)
        self.assertIn(main.lookup_solution_docs, cfg.tools)

    def test_preset_fast_path_returns_suggestions(self):
        status, body = main.process_chat_query(
            prompt="How can I contact the author of this dashboard?",
            context={"page": "overview"},
            client_ip="127.0.0.98",
            history=[],
        )
        self.assertEqual(status, 200)
        self.assertEqual(body["model_used"], "preset-cache")
        self.assertEqual(body["suggestions"], ["What do I need to provide?", "How is pricing structured?"])

    def test_preset_fast_path_does_not_burn_daily_quota(self):
        ip = "127.0.0.97"
        status, body = main.process_chat_query(
            prompt="How can I contact the author of this dashboard?",
            context={"page": "overview"},
            client_ip=ip,
            history=[],
        )
        self.assertEqual(status, 200)
        self.assertEqual(body["session_remaining"], 40)

    def test_health_readiness_requires_gemini_api_key(self):
        with patch.dict("os.environ", {"GEMINI_API_KEY": ""}, clear=False):
            code, body = main.get_readiness_status()
            self.assertEqual(code, 503)
            self.assertFalse(body["has_gemini_key"])
        with patch.dict("os.environ", {"GEMINI_API_KEY": "test-key"}, clear=False):
            code, body = main.get_readiness_status()
            self.assertEqual(code, 200)
            self.assertTrue(body["has_gemini_key"])

    def test_buyer_faq_button_uses_quick_answer_preset_cache(self):
        fixture_docs = {
            "01_offer_and_promise.md": "# Offer\n\n## Technical Details\n- **Stack:** Python, SQL.\n",
            "02_client_requirements.md": "# Onboarding\n\n## Quick Answer\n- **Access:** Read-only API keys.\n",
            "03_integrations_and_freshness.md": (
                "# Integrations\n\n## Quick Answer\n- **APIs:** HubSpot and Xero.\n\n"
                "## Messy Data\n- **Mapping:** Explicit lookup tables.\n"
            ),
            "04_security_and_ai_guardrails.md": (
                "# Security\n\n## Quick Answer\n- **Isolation:** Own cloud project.\n\n"
                "## Access Control\n- **SSO:** Company SSO in front.\n"
            ),
            "05_pricing_and_timeline.md": (
                "# Pricing\n\n## Quick Answer\n- **Prototype:** Paid pilot first.\n\n"
                "## Optional Retainer\n- **Support:** Optional monthly updates.\n"
            ),
        }
        prompts = [
            "What do we need to provide to deploy this for our company?",
            "How much does this cost and how long does implementation take?",
            "What does the optional retainer cover?",
            "How is our company data kept private and prevented from AI hallucinations?",
            "How does access control work?",
            "What tools do you integrate with?",
            "What if our data or spreadsheets are messy?",
            "Show technical details",
        ]
        with tempfile.TemporaryDirectory() as tmpdir:
            for fname, text in fixture_docs.items():
                (Path(tmpdir) / fname).write_text(text, encoding="utf-8")
            try:
                with patch.object(knowledge_retriever, "KNOWLEDGE_DIR", tmpdir), \
                     patch.object(knowledge_retriever, "LOCAL_BUNDLE_FILE", ""), \
                     patch.object(knowledge_retriever, "download_gcs_copilot_artifact", return_value=None), \
                     patch.object(main, "get_gemini_client", side_effect=AssertionError("Gemini must not be called for cached FAQ")):
                    knowledge_retriever.load_knowledge_base(knowledge_dir=tmpdir, force_reload=True)
                    for idx, q in enumerate(prompts):
                        with self.subTest(prompt=q):
                            status, body = main.process_chat_query(
                                prompt=q,
                                context={"page": "overview"},
                                client_ip=f"127.0.0.{80 + idx}",
                                history=[],
                            )
                            self.assertEqual(status, 200)
                            self.assertEqual(body["model_used"], "preset-cache")
                            self.assertIn("- **", body["answer"])
                            self.assertEqual(body["session_remaining"], 40)
                            self.assertEqual(len(body["suggestions"]), 2)
                            self.assertNotIn(" we ", f" {body['answer'].lower()} ")
            finally:
                knowledge_retriever._DOCS_CACHE = None
                knowledge_retriever._SECTIONS_CACHE = None

    def test_every_buyer_faq_suggestion_chip_hits_preset_cache(self):
        fixture_docs = {
            "01_offer_and_promise.md": "# Offer\n\n## Technical Details\n- **Stack:** Python, SQL.\n",
            "02_client_requirements.md": "# Onboarding\n\n## Quick Answer\n- **Access:** Read-only API keys.\n",
            "03_integrations_and_freshness.md": (
                "# Integrations\n\n## Quick Answer\n- **APIs:** HubSpot and Xero.\n\n"
                "## Messy Data\n- **Mapping:** Explicit lookup tables.\n"
            ),
            "04_security_and_ai_guardrails.md": (
                "# Security\n\n## Quick Answer\n- **Isolation:** Own cloud project.\n\n"
                "## Access Control\n- **SSO:** Company SSO in front.\n"
            ),
            "05_pricing_and_timeline.md": (
                "# Pricing\n\n## Quick Answer\n- **Prototype:** Paid pilot first.\n\n"
                "## Optional Retainer\n- **Support:** Optional monthly updates.\n"
            ),
            "06_tradeoffs_and_contact.md": "# Contact\n\n## Quick Answer\n- **Email:** thong@tpm-data.com\n",
        }
        faq_keys = [
            "greeting",
            "author",
            "capabilities",
            "deploy_this",
            "pricing_timeline",
            "retainer",
            "data_security",
            "access_control",
            "integrations",
            "messy_data",
            "technical_details",
        ]
        with tempfile.TemporaryDirectory() as tmpdir:
            for fname, text in fixture_docs.items():
                (Path(tmpdir) / fname).write_text(text, encoding="utf-8")
            try:
                with patch.object(knowledge_retriever, "KNOWLEDGE_DIR", tmpdir), \
                     patch.object(knowledge_retriever, "LOCAL_BUNDLE_FILE", ""), \
                     patch.object(knowledge_retriever, "download_gcs_copilot_artifact", return_value=None):
                    knowledge_retriever.load_knowledge_base(force_reload=True)
                    for key in faq_keys:
                        for chip in main.PRESET_SUGGESTIONS[key]:
                            if chip == "Show top revenue drivers":
                                continue
                            with self.subTest(key=key, chip=chip):
                                self.assertIsNotNone(main.get_preset_fast_path(chip))
            finally:
                knowledge_retriever._DOCS_CACHE = None
                knowledge_retriever._SECTIONS_CACHE = None


if __name__ == "__main__":
    unittest.main()
