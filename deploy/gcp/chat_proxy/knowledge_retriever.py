"""Local Markdown & private GCS knowledge retriever for pre-sales, onboarding, security, and solution inquiries."""

import json
import os
import re
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple

try:
    from duckdb_executor import download_gcs_copilot_artifact
except Exception:
    download_gcs_copilot_artifact = None

KNOWLEDGE_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "knowledge")
LOCAL_BUNDLE_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "copilot_knowledge.json")

TOPIC_FILE_MAP: Dict[str, str] = {
    "offer": "01_offer_and_promise.md",
    "promise": "01_offer_and_promise.md",
    "overview": "01_offer_and_promise.md",
    "requirements": "02_client_requirements.md",
    "onboarding": "02_client_requirements.md",
    "provide": "02_client_requirements.md",
    "integrations": "03_integrations_and_freshness.md",
    "connectors": "03_integrations_and_freshness.md",
    "freshness": "03_integrations_and_freshness.md",
    "security": "04_security_and_ai_guardrails.md",
    "privacy": "04_security_and_ai_guardrails.md",
    "guardrails": "04_security_and_ai_guardrails.md",
    "pricing": "05_pricing_and_timeline.md",
    "cost": "05_pricing_and_timeline.md",
    "timeline": "05_pricing_and_timeline.md",
    "tradeoffs": "06_tradeoffs_and_contact.md",
    "ownership": "06_tradeoffs_and_contact.md",
    "contact": "06_tradeoffs_and_contact.md",
}

SYNONYM_GROUPS: List[Tuple[str, ...]] = [
    ("cost", "price", "pricing", "quote", "budget", "fee", "expensive", "retainer", "cheap", "dollar"),
    ("timeline", "long", "weeks", "duration", "schedule", "fast", "delivery"),
    ("provide", "need", "require", "requirements", "onboarding", "kickoff", "start", "access", "api"),
    ("integrate", "integration", "integrations", "connector", "connectors", "salesforce", "quickbooks", "netsuite", "stripe", "wrike", "jira", "sheets", "erp", "csv", "postgres", "hubspot", "xero", "procore", "shopify"),
    ("security", "secure", "privacy", "private", "train", "training", "sso", "rbac", "role", "permission", "permissions", "leak", "readonly", "read-only", "sandbox", "hallucinate", "hallucination", "trust", "reconcile", "reconciliation"),
    ("powerbi", "tableau", "looker", "fivetran", "ownership", "lock-in", "lockin", "handover", "maintain", "maintenance", "compare", "comparison", "why"),
    ("contact", "author", "email", "website", "reach", "hire", "book", "call", "thong"),
    ("promise", "offer", "what", "demo", "live", "included", "deliverable", "deliverables", "outcome"),
]

_TOKEN_RE = re.compile(r"[a-z0-9]+")


@dataclass(frozen=True)
class KnowledgeSection:
    filename: str
    doc_title: str
    section_title: str
    content: str
    tokens: frozenset


_DOCS_CACHE: Optional[Dict[str, str]] = None
_SECTIONS_CACHE: Optional[List[KnowledgeSection]] = None


def _tokenize(text: str) -> List[str]:
    return _TOKEN_RE.findall(text.lower())


def _expand_tokens(tokens: List[str]) -> set:
    expanded = set(tokens)
    for tok in tokens:
        for group in SYNONYM_GROUPS:
            if tok in group:
                expanded.update(group)
    return expanded


def _index_markdown_map(raw_files: Dict[str, str]) -> Tuple[Dict[str, str], List[KnowledgeSection]]:
    docs: Dict[str, str] = {}
    sections: List[KnowledgeSection] = []

    for fname in sorted(raw_files.keys()):
        raw = (raw_files[fname] or "").strip()
        if not raw:
            continue
        docs[fname] = raw

        lines = raw.splitlines()
        doc_title = fname
        for line in lines:
            if line.startswith("# "):
                doc_title = line[2:].strip()
                break

        current_heading = doc_title
        current_lines: List[str] = []
        for line in lines:
            if line.startswith("## "):
                if current_lines:
                    body = "\n".join(current_lines).strip()
                    if body:
                        toks = frozenset(_tokenize(f"{doc_title} {current_heading} {body}"))
                        sections.append(KnowledgeSection(fname, doc_title, current_heading, body, toks))
                current_heading = line[3:].strip()
                current_lines = [line]
            else:
                current_lines.append(line)

        if current_lines:
            body = "\n".join(current_lines).strip()
            if body:
                toks = frozenset(_tokenize(f"{doc_title} {current_heading} {body}"))
                sections.append(KnowledgeSection(fname, doc_title, current_heading, body, toks))

    return docs, sections


def _load_bundle_json(bundle_path: str) -> Dict[str, str]:
    if not bundle_path or not os.path.exists(bundle_path):
        return {}
    try:
        with open(bundle_path, "r", encoding="utf-8") as f:
            payload = json.load(f)
        files = payload.get("files", {})
        if isinstance(files, dict):
            return {str(k): str(v) for k, v in files.items() if str(k).endswith(".md") and str(v).strip()}
    except Exception:
        pass
    return {}


def load_knowledge_base(
    knowledge_dir: Optional[str] = None,
    force_reload: bool = False,
) -> Tuple[Dict[str, str], List[KnowledgeSection]]:
    """Load and index knowledge files (GCS bundle first in prod, local Markdown directory fallback)."""
    global _DOCS_CACHE, _SECTIONS_CACHE
    effective_dir = knowledge_dir or KNOWLEDGE_DIR
    if (
        not force_reload
        and _DOCS_CACHE is not None
        and _SECTIONS_CACHE is not None
        and effective_dir == KNOWLEDGE_DIR
    ):
        return _DOCS_CACHE, _SECTIONS_CACHE

    raw_files: Dict[str, str] = {}

    # 1. Primary in cloud prod: private GCS bundle (copilot/copilot_knowledge.json)
    if effective_dir == KNOWLEDGE_DIR and callable(download_gcs_copilot_artifact):
        gcs_bundle = download_gcs_copilot_artifact("copilot/copilot_knowledge.json")
        if gcs_bundle:
            raw_files = _load_bundle_json(gcs_bundle)

    # 2. Local gitignored Markdown directory (local development & authoring)
    if not raw_files and os.path.isdir(effective_dir):
        for fname in sorted(os.listdir(effective_dir)):
            if not fname.endswith(".md"):
                continue
            fpath = os.path.join(effective_dir, fname)
            if not os.path.isfile(fpath):
                continue
            with open(fpath, "r", encoding="utf-8") as f:
                raw = f.read().strip()
            if raw:
                raw_files[fname] = raw

    # 3. Local JSON bundle fallback if present
    if not raw_files and effective_dir == KNOWLEDGE_DIR:
        raw_files = _load_bundle_json(LOCAL_BUNDLE_FILE)

    docs, sections = _index_markdown_map(raw_files)

    if effective_dir == KNOWLEDGE_DIR:
        _DOCS_CACHE = docs
        _SECTIONS_CACHE = sections

    return docs, sections


def get_quick_answer(filename: str, section_title: str = "quick answer") -> Optional[str]:
    """Return a scannable section body for a private knowledge file if present."""
    _, sections = load_knowledge_base()
    target = section_title.strip().lower()
    for sec in sections:
        if sec.filename == filename and sec.section_title.lower() == target:
            lines = sec.content.splitlines()
            if lines and lines[0].startswith("## "):
                return "\n".join(lines[1:]).strip()
            return sec.content.strip()
    return None


def lookup_solution_docs(topic: str = "all", query: str = "") -> str:
    """
    Retrieve solution, onboarding, integration, security, pricing, timeline, and contact documentation.
    Use this tool whenever a visitor or prospective client asks about deploying this dashboard/pipeline
    for their company, supported software integrations, what clients need to provide, data security/AI guardrails,
    pricing/cost structure, implementation timeline, build-vs-buy trade-offs, or how to contact the author.

    Args:
        topic: One of 'offer', 'requirements', 'integrations', 'security', 'pricing', 'timeline', 'tradeoffs', 'contact', or 'all'.
        query: The user's specific question or keywords for targeted retrieval.
    """
    docs, sections = load_knowledge_base()
    if not docs:
        return "Solution documentation is currently unavailable. Please contact Thong Pham at thong@tpm-data.com."

    clean_topic = (topic or "all").strip().lower()
    clean_query = (query or "").strip()

    if clean_topic in TOPIC_FILE_MAP and not clean_query:
        target_file = TOPIC_FILE_MAP[clean_topic]
        if target_file in docs:
            return docs[target_file]

    combined_search = f"{clean_topic if clean_topic != 'all' else ''} {clean_query}".strip()
    raw_tokens = _tokenize(combined_search)
    expanded_tokens = _expand_tokens(raw_tokens)

    scored: List[Tuple[float, KnowledgeSection]] = []
    target_file_hint = TOPIC_FILE_MAP.get(clean_topic)

    for sec in sections:
        score = 0.0
        if target_file_hint and sec.filename == target_file_hint:
            score += 2.5

        heading_tokens = set(_tokenize(f"{sec.doc_title} {sec.section_title}"))
        for tok in raw_tokens:
            if tok in heading_tokens:
                score += 3.0
            elif tok in sec.tokens:
                score += 1.5

        for tok in expanded_tokens:
            if tok in sec.tokens:
                score += 0.5

        if score > 0:
            scored.append((score, sec))

    scored.sort(key=lambda item: item[0], reverse=True)

    # Return only the top 2 highest-scoring sections when a specific query is given,
    # keeping model context focused and preventing long recaps.
    if scored:
        top_sections = scored[:2]
        formatted = []
        seen_keys = set()
        for _, sec in top_sections:
            key = (sec.filename, sec.section_title)
            if key in seen_keys:
                continue
            seen_keys.add(key)
            formatted.append(f"## {sec.doc_title}: {sec.section_title}\n{sec.content}")
        return "\n\n---\n\n".join(formatted)

    if target_file_hint and target_file_hint in docs:
        return docs[target_file_hint]

    fallback_parts = []
    for fname in ("01_offer_and_promise.md", "06_tradeoffs_and_contact.md"):
        if fname in docs:
            fallback_parts.append(docs[fname])
    return "\n\n---\n\n".join(fallback_parts)

