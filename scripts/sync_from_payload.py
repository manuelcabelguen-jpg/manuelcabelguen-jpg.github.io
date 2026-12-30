#!/usr/bin/env python3
"""
CARTOGRAFFECT : Phase 4 Payload Synchronization & Go/No-Go Validator (schema 2.0, v3.x).

Single Source of Truth: data/site-payload.json exported from CARTOGRAFFECT commit ca62e90.
Usage:
    python scripts/sync_from_payload.py --check
    python scripts/sync_from_payload.py --apply
"""
from __future__ import annotations

import argparse
import hashlib
import html as html_lib
import json
import re
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
PAYLOAD_PATH = ROOT / "data" / "site-payload.json"
COMPENDIUM_JS_PATH = ROOT / "js" / "compendium_payload.js"
CITATION_PATH = ROOT / "CITATION.cff"
MODEL_JS_PATH = ROOT / "cartograffect_model.js"
THEORY_JS_PATH = ROOT / "cartograffect_theory.js"

HTML_FILES = [
    "index.html",
    "syntheses.html",
    "article.html",
    "scholar_drive.html",
    "moteur-predictif.html",
    "noyau-affectif.html",
    "matrice-affective.html",
    "taxonomie-affective.html",
    "mentions-legales.html",
    "voyage.html",
    "emotions.html",
    "maintenance.html",
    "404.html",
]

SCAN_EXTENSIONS = {".html", ".js", ".md", ".cff", ".txt", ".json", ".yml", ".yaml", ".py"}
SKIP_DIRS = {".git", "node_modules", "__pycache__"}
SKIP_FILES = {"CHANGELOG.md"}

# Built via concatenation so this script itself never matches banned literals.
RED_LIST_PATTERNS: list[tuple[str, str]] = [
    ("reg_symbol", r"CARTOGRAFFECT(?:" + chr(174) + r"|&" + r"reg;)"),
    ("trademark_claim", r"Marque d[e\u00e9]pos[e\u00e9]" + r"e|Registered Trade" + r"mark"),
    ("nc_clause_in_js_or_active", r"CC[- ]?BY[- ]?" + r"NC[- ]?SA"),
    ("tail_cdn", r"cdn\.tailwind" + r"css\.com"),
    ("maintenance_guard", r"maintenance_" + r"guard\.js"),
    ("algorithme_36", r"#?algorithme-" + r"36\b"),
    ("friston_cabelguen", r"Friston\s*(?:&amp;|&)\s*" + r"Cabelguen"),
    ("regle_90s", r"r[e\u00e8]gle\s+des\s+" + r"90\s*s"),
    ("synthese_definitive", r"Synth[e\u00e8]se\s+D[e\u00e9]" + r"finitive"),
    ("clivages_historiques", r"clivages\s+" + r"historiques"),
    ("theoremes_constructifs", r"th[e\u00e9]or[e\u00e8]mes\s+" + r"constructifs"),
    ("martin_lof", r"Martin[- ]L[o\u00f6]" + r"f"),
    ("intuition_claim", r"\bintuition" + r"niste\b"),
    ("socle_certifie", r"Socle\s+Scientifique\s+Certifi" + r"[e\u00e9]"),
    ("grid_9502", r"\b95" + r"02\b|0\.95" + r"02|0\.87" + r"62|91[,.]" + r"3\s*%"),
    ("patient_clinical", r"votre\s+" + r"patient"),
    ("aussi_rigoureuses", r"aussi\s+rigoureuses\s+que\s+la\s+g[e\u00e9]om" + r"[e\u00e9]trie"),
    ("equilibre_naturel", r"loi\s+d['\u2019][e\u00e9]quilibre\s+" + r"naturel"),
    ("loi_universelle", r"Loi\s+universelle\s+de\s+conservation\s+" + r"attentionnelle"),
    ("flou_arbitraire", r"sans\s+le\s+moindre\s+flou\s+" + r"arbitraire"),
    ("premiere_carte", r"premi[e\u00e8]re\s+carte\s+interactive\s+de\s+l['\u2019]esprit\s+" + r"pr[e\u00e9]dictif"),
    ("revolution_claim", r"\bLa\s+r[e\u00e9]vo" + r"lution\s+de\s+l['\u2019]esprit\s+pr[e\u00e9]dictif|\bR[e\u00e9]vo" + r"lution\s+conceptuelle\b"),
    ("bad_pdf_meta", r"citation_pdf_url[^>\n]*article\." + r"html"),
    ("bad_antagonist_formula", r"-sgn\(X\)" + r"Y\b"),
    ("y_pos_detente_action", r"D[e\u00e9]tente\s*/\s*" + r"Action"),
    ("deprecated_198_positions", r"\b19" + r"8\s+positions\b"),
    ("p1_concurrentes_clause", r"ressources\s+" + r"concurrentes"),
    ("fabricated_p3_p5", r"hyst[e\u00e9]r[e\u00e9]sis\s+de\s+veille\s*\(P3\)|wake\s+hysteresis\s*\(P3\)"),
]

ORIGINES_INDEX_START_RE = re.compile(r'<section\b[^>]*\bid="palier-1-experience"')
ORIGINES_INDEX_END_RE = re.compile(r'<section\b[^>]*\bid="palier-8-cartograffect"')

# Built via concatenation where needed so this script never triggers check_red_list().
ORIGINES_FORBIDDEN_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("proprietary_brand", re.compile(r"\bCARTO" + r"GRAFFECT\b", re.IGNORECASE)),
    ("couronne", re.compile(r"\bcouronnes?\b", re.IGNORECASE)),
    ("operateur_z", re.compile(r"\bop[e\u00e9]rateur\s+Z\b", re.IGNORECASE)),
    ("axe_xyz", re.compile(r"\b[Aa][Xx][Ee][Ss]?\s+[XYZ]\b")),
    ("z_notation", re.compile(r"(?<![A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff0-9_])Z\s*(?:=|\u2208|\\in|\u2265|\u2264|>|<)")),
    ("signed_xyz_marker", re.compile(r"\([+\-\u2212\u00b1]?[XYZ](?:\s*,\s*[+\-\u2212\u00b1]?[XYZ]){0,2}\)")),
    ("numeric_coords", re.compile(r"\([+\-\u2212]?\d{1,2}\s*,\s*[+\-\u2212]?\d{1,2}(?:\s*,\s*[+\-\u2212]?\d{1,2})?\)")),
    ("standalone_xyz", re.compile(r"(?<![A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff0-9_])[XYZ](?![A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff0-9_])")),
    ("point_de_veille", re.compile(r"\bPoint\s+de\s+Veille\b", re.IGNORECASE)),
    ("l1_norm", re.compile(r"(?<![A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff0-9_])L(?:1|\u2081|_1)(?![A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff0-9_])")),
    ("bijection", re.compile(r"\bbijection\b", re.IGNORECASE)),
    ("canal_autonome", re.compile(r"\bcanal\s+autonome\b", re.IGNORECASE)),
    ("internal_taxonomy", re.compile(r"\b(?:Lexicon176|Tableau\s+1b|Option\s+1A|Option\s+2a|Option\s+3b|Base\s+86|Voie\s+[AB])\b")),
    ("state_counts", re.compile(r"\b(?:11|86|176|198|246)\s+(?:[e\u00e9]tats?|ancres?|entr[e\u00e9]es?|positions?)\b", re.IGNORECASE)),
]

_JS_REGEX_PREV_CHARS = set("=(,[:!&|?;{}~^%+-*")
_JS_REGEX_PREV_KEYWORDS = {
    "return", "case", "in", "of", "typeof", "void", "delete", "throw", "new", "yield", "await"
}

# Aliases mapping data-payload attribute keys to schema 2.0 paths
SHORT_ALIASES = {
    "version": "release.version",
    "tag": "release.tag",
    "date": "release.date",
    "manuscript_version": "strate_0_core.manuscript_version",
    "zenodo_code_doi": "identifiers.zenodo_code_doi",
    "zenodo_article_doi": "identifiers.zenodo_article_doi",
    "osf_url": "identifiers.osf_url",
    "cipo_registration": "identifiers.cipo_registration",
    "github_repo_url": "identifiers.github_repo_url",
    "github_release_url": "identifiers.github_release_url",
    "reference_prover": "strate_0_core.reference_prover",
    "prover_version": "strate_0_core.prover_version",
    "normative_modules_count": "strate_0_core.normative_modules_count",
    "lean_modules_count": "strate_0_core.normative_modules_count",
    "strate_0_core.lean_modules_count": "strate_0_core.normative_modules_count",
    "theorems_substantial": "strate_0_core.theorems_substantial",
    "theorems_verified": "strate_0_core.theorems_substantial",
    "strate_0_core.theorems_verified": "strate_0_core.theorems_substantial",
    "exported_declarations": "strate_0_core.exported_declarations",
    "auxiliary_lemmas": "strate_0_core.auxiliary_lemmas",
    "pillar_theorems_count": "strate_0_core.pillar_theorems_count",
    "sorry_count": "strate_0_core.sorry_count",
    "canonical_ext_theorems": "strate_0_core.canonical_extension.theorems_own",
    "canonical_ext_aux": "strate_0_core.canonical_extension.auxiliary_lemmas",
    "canonical_ext_declarations": "strate_0_core.canonical_extension.exported_declarations",
    "python_unit_tests_count": "strate_0_core.python_unit_tests_count",
    "canonical_states_count": "strate_0_core.canonical_states_count",
    "canonical_discretization": "strate_0_core.canonical_discretization",
    "continuous_depth_range": "strate_0_core.continuous_depth_range",
    "states_count": "exploratory_annexes.lexicon_176.states_count",
    "strate_0_core.states_count": "exploratory_annexes.lexicon_176.states_count",
    "predictions_count": "strate_0_core.predictions_count",
    "author_affiliation": "strate_0_core.author_affiliation",
    "spdx_expression": "licenses.spdx_expression",
    "code_license": "licenses.code_license",
    "code_spdx": "licenses.code_spdx",
    "docs_and_data_spdx": "licenses.docs_and_data_spdx",
    "theory_license": "licenses.docs_and_taxonomy_license",
}


def get_by_path(obj: dict[str, Any], dot_path: str) -> Any:
    cur: Any = obj
    for part in dot_path.split("."):
        if not isinstance(cur, dict) or part not in cur:
            return None
        cur = cur[part]
    return cur


def resolve_payload_value(key: str, payload: dict[str, Any]) -> Any:
    if key == "version_label":
        v = get_by_path(payload, "release.version")
        return f"Version {v}" if v is not None else None
    if key == "manuscript_tag":
        mv = get_by_path(payload, "strate_0_core.manuscript_version")
        return f"v{mv}" if mv is not None else None
    if key in ("provers_count", "strate_0_core.provers_count"):
        return 1 if get_by_path(payload, "strate_0_core.reference_prover") else None
    if key == "archived_provers_count":
        arr = get_by_path(payload, "strate_0_core.legacy_v2_1_archived_provers")
        return len(arr) if isinstance(arr, list) else None
    mapped = SHORT_ALIASES.get(key, key)
    val = get_by_path(payload, mapped)
    if val is None and mapped != key:
        val = get_by_path(payload, key)
    return val


def validate_payload_schema(payload: dict[str, Any]) -> list[str]:
    errors: list[str] = []
    if payload.get("schema_version") != "2.0":
        errors.append(f"schema_version must be '2.0', got {payload.get('schema_version')!r}")
    rel = payload.get("release", {})
    rel_ver = str(rel.get("version", ""))
    if not re.fullmatch(r"3\.\d+\.\d+", rel_ver):
        errors.append(f"release.version must match '3.x.y' (^3\\.\\d+\\.\\d+$), got {rel.get('version')!r}")
    core = payload.get("strate_0_core", {})
    checks = {
        "normative_modules_count": 8,
        "theorems_substantial": 148,
        "exported_declarations": 169,
        "pillar_theorems_count": 8,
        "sorry_count": 0,
        "native_decide_count": 0,
        "python_unit_tests_count": 11,
        "predictions_count": 5,
    }
    for field, expected in checks.items():
        if core.get(field) != expected:
            errors.append(f"strate_0_core.{field}: expected {expected!r}, got {core.get(field)!r}")
    ext = core.get("canonical_extension", {})
    if ext.get("theorems_own") != 16 or ext.get("auxiliary_lemmas") != 5 or ext.get("exported_declarations") != 21:
        errors.append(f"strate_0_core.canonical_extension mismatch: {ext!r}")
    lic = payload.get("licenses", {})
    if lic.get("spdx_expression") != "AGPL-3.0-or-later AND CC-BY-4.0":
        errors.append(f"licenses.spdx_expression mismatch: {lic.get('spdx_expression')!r}")
    if lic.get("non_commercial_clauses_in_code") is not False:
        errors.append("licenses.non_commercial_clauses_in_code must be False")
    return errors


def build_sanitized_fallback(payload: dict[str, Any]) -> dict[str, Any]:
    copy = json.loads(json.dumps(payload, ensure_ascii=False))
    if isinstance(copy.get("release"), dict):
        copy["release"]["changelog_highlights"] = []
    return copy


def sync_compendium_js(payload: dict[str, Any], apply_changes: bool) -> list[str]:
    issues: list[str] = []
    if not COMPENDIUM_JS_PATH.exists():
        return [f"Missing {COMPENDIUM_JS_PATH}"]
    content = COMPENDIUM_JS_PATH.read_text(encoding="utf-8")
    begin_marker = "// BEGIN_PAYLOAD_FALLBACK"
    end_marker = "// END_PAYLOAD_FALLBACK"
    if begin_marker not in content or end_marker not in content:
        return ["compendium_payload.js missing BEGIN/END_PAYLOAD_FALLBACK markers"]

    fallback_obj = build_sanitized_fallback(payload)
    json_str = json.dumps(fallback_obj, indent=2, ensure_ascii=False)
    indented = "\n".join("  " + line if line else "" for line in json_str.splitlines())
    replacement_block = f"{begin_marker}\n  const FALLBACK_PAYLOAD = {indented.lstrip()};\n  {end_marker}"

    pattern = re.compile(re.escape(begin_marker) + r".*?" + re.escape(end_marker), re.DOTALL)
    new_content = pattern.sub(lambda _: replacement_block, content, count=1)
    if new_content != content:
        if apply_changes:
            COMPENDIUM_JS_PATH.write_text(new_content, encoding="utf-8")
        else:
            issues.append("js/compendium_payload.js FALLBACK_PAYLOAD out of sync with data/site-payload.json")
    return issues


def sync_citation_cff(payload: dict[str, Any], apply_changes: bool) -> list[str]:
    issues: list[str] = []
    if not CITATION_PATH.exists():
        return ["Missing CITATION.cff"]
    content = CITATION_PATH.read_text(encoding="utf-8")
    rel = payload["release"]
    ids = payload["identifiers"]
    expected_lines = [
        f"version: {rel['version']}",
        f'date-released: "{rel["date"]}"',
        f'doi: "{ids["zenodo_article_doi"]}"',
        "  - AGPL-3.0-or-later",
        "  - CC-BY-4.0",
    ]
    updated = content
    updated = re.sub(r"^version:\s*.*$", f"version: {rel['version']}", updated, flags=re.MULTILINE)
    updated = re.sub(r"^date-released:\s*.*$", f'date-released: "{rel["date"]}"', updated, flags=re.MULTILINE)
    updated = re.sub(r'^doi:\s*".*"$', f'doi: "{ids["zenodo_article_doi"]}"', updated, flags=re.MULTILINE)
    if updated != content:
        if apply_changes:
            CITATION_PATH.write_text(updated, encoding="utf-8")
            content = updated
        else:
            issues.append("CITATION.cff metadata fields out of sync with payload")
    for line in expected_lines:
        if line not in content:
            issues.append(f"CITATION.cff missing expected line: {line}")
    return issues


def sync_and_check_html_payload_spans(payload: dict[str, Any], apply_changes: bool) -> list[str]:
    issues: list[str] = []
    span_re = re.compile(
        r'(<(?P<tag>[a-zA-Z0-9]+)\b[^>]*\bdata-payload="(?P<key>[^"]+)"[^>]*>)(?P<inner>[^<]*)(</(?P=tag)>)'
    )
    for rel_path in HTML_FILES:
        path = ROOT / rel_path
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        changed = False

        def _repl(match: re.Match[str]) -> str:
            nonlocal changed
            key = match.group("key")
            val = resolve_payload_value(key, payload)
            if val is None:
                issues.append(f"{rel_path}: unresolved data-payload key {key!r}")
                return match.group(0)
            expected = str(val)
            current = html_lib.unescape(match.group("inner")).strip()
            if current != expected:
                if apply_changes:
                    changed = True
                    return f"{match.group(1)}{html_lib.escape(expected, quote=False)}{match.group(5)}"
                issues.append(f"{rel_path}: [data-payload={key!r}] has {current!r}, expected {expected!r}")
            return match.group(0)

        new_text = span_re.sub(_repl, text)
        if apply_changes and changed and new_text != text:
            path.write_text(new_text, encoding="utf-8")
    return issues


def check_red_list() -> list[str]:
    issues: list[str] = []
    compiled = [(name, re.compile(pat, re.IGNORECASE)) for name, pat in RED_LIST_PATTERNS]
    for path in sorted(ROOT.rglob("*")):
        if not path.is_file():
            continue
        rel = path.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in rel.parts):
            continue
        if path.name in SKIP_FILES or path.suffix.lower() not in SCAN_EXTENSIONS:
            continue
        # data/site-payload.json intentionally retains changelog history verbatim from upstream repo
        if rel.as_posix() == "data/site-payload.json":
            continue
        text = path.read_text(encoding="utf-8", errors="replace")
        for line_no, line in enumerate(text.splitlines(), 1):
            for name, regex in compiled:
                if regex.search(line):
                    # Markdown/CITATION only banned for active NC in .js; check NC globally except git history notes
                    issues.append(f"REDLIST[{name}] {rel.as_posix()}:{line_no}: {line.strip()[:120]}")
    return issues


def check_js_model_and_theory() -> list[str]:
    issues: list[str] = []
    if MODEL_JS_PATH.exists():
        mtxt = MODEL_JS_PATH.read_text(encoding="utf-8")
        # Extract data entry tuples: name & coordinates & group
        entries = re.findall(r'"?x"?:\s*(-?\d+),\s*"?y"?:\s*(-?\d+),\s*"?z"?:\s*(\d+)[^}]*?"?group"?:\s*"([^"]+)"', mtxt)
        if len(entries) != 176:
            issues.append(f"cartograffect_model.js: expected 176 coordinate entries with group, found {len(entries)}")
        for xs, ys, zs, grp in entries:
            x, y, z = int(xs), int(ys), int(zs)
            if x * y != 0 and ("Joie" in grp or "Tristesse" in grp or "Peur" in grp or "Courage" in grp):
                issues.append(f"cartograffect_model.js: Option 1A violation on ({x},{y},{z}) assigned to {grp!r}")
    else:
        issues.append("Missing cartograffect_model.js")

    if THEORY_JS_PATH.exists():
        ttxt = THEORY_JS_PATH.read_text(encoding="utf-8")
        if "(-X, -Y, Z)" not in ttxt and "xy === 0" not in ttxt.lower() and "x * y === 0" not in ttxt:
            issues.append("cartograffect_theory.js: missing piecewise antagonist check")
    else:
        issues.append("Missing cartograffect_theory.js")
    return issues


def check_required_markers() -> list[str]:
    issues: list[str] = []
    for name in ["index.html", "voyage.html", "scholar_drive.html", "article.html", "mentions-legales.html"]:
        p = ROOT / name
        if not p.exists():
            issues.append(f"Missing {name}")
            continue
        txt = p.read_text(encoding="utf-8")
        if "styles.min.css" not in txt:
            issues.append(f"{name}: missing static assets/styles.min.css link")
        if "FR | EN (UI only)" not in txt and name in ("index.html", "voyage.html", "scholar_drive.html", "article.html", "mentions-legales.html"):
            issues.append(f"{name}: language selector must clearly say 'FR | EN (UI only)'")
    for name in ["voyage.html", "scholar_drive.html"]:
        txt = (ROOT / name).read_text(encoding="utf-8")
        if "statut-epistemique" not in txt:
            issues.append(f"{name}: missing V1/V2/V3 epistemic status box (#statut-epistemique)")
    return issues


def check_internal_links() -> list[str]:
    issues: list[str] = []
    ref_re = re.compile(r'(?:href|src)="([^"]+)"')
    ids_cache: dict[str, set[str]] = {}
    for rel_path in HTML_FILES:
        p = ROOT / rel_path
        if p.exists():
            ids_cache[rel_path] = set(re.findall(r'\bid="([^"]+)"', p.read_text(encoding="utf-8")))
    for rel_path in HTML_FILES:
        p = ROOT / rel_path
        if not p.exists():
            continue
        txt = p.read_text(encoding="utf-8")
        for m in ref_re.finditer(txt):
            target = m.group(1)
            if target.startswith(("http://", "https://", "mailto:", "tel:", "data:", "javascript:")):
                continue
            if target.startswith("#"):
                anc = target[1:]
                if anc and anc not in ids_cache.get(rel_path, set()):
                    issues.append(f"{rel_path}: broken local anchor #{anc}")
                continue
            path_part, _, anc = target.partition("#")
            path_part = path_part.split("?", 1)[0].lstrip("/")
            if not path_part:
                continue
            resolved = ROOT / path_part
            if not resolved.exists():
                issues.append(f"{rel_path}: missing local target {target!r}")
                continue
            if anc and path_part in ids_cache and anc not in ids_cache[path_part]:
                issues.append(f"{rel_path}: broken cross-page anchor {target!r}")
    return issues


def _strip_preserve_newlines(pattern: str, text: str, flags: int = 0) -> str:
    return re.sub(pattern, lambda m: "\n" * m.group(0).count("\n") + " ", text, flags=flags)


def _is_apa_author_initial(text: str, match: re.Match[str]) -> bool:
    if match.end() < len(text) and text[match.end()] == ".":
        prefix = text[max(0, match.start() - 6):match.start()]
        if re.search(r"(?:,\s+|[A-Z]\.\s+)$", prefix):
            return True
    return False


def _scan_origines_html_fragment(raw_html: str, rel_label: str, base_line: int) -> list[str]:
    issues: list[str] = []
    cleaned = _strip_preserve_newlines(r"<!--.*?-->", raw_html, flags=re.DOTALL)
    cleaned = _strip_preserve_newlines(
        r"<(script|style)\b[^>]*>.*?</\1>", cleaned, flags=re.DOTALL | re.IGNORECASE
    )

    attr_re = re.compile(r'\b(aria-label|alt|title)\s*=\s*(?:"([^"]*)"|\'([^\']*)\')', re.IGNORECASE)
    for m in attr_re.finditer(cleaned):
        val = html_lib.unescape(m.group(2) if m.group(2) is not None else m.group(3))
        line_no = base_line + cleaned[:m.start()].count("\n")
        for pname, preg in ORIGINES_FORBIDDEN_PATTERNS:
            for pm in preg.finditer(val):
                if pname == "standalone_xyz" and _is_apa_author_initial(val, pm):
                    continue
                issues.append(
                    f"ORIGINES[{pname}] {rel_label}:{line_no} ({m.group(1)}): "
                    f"{pm.group(0)!r} in {val.strip()[:100]!r}"
                )

    visible = html_lib.unescape(_strip_preserve_newlines(r"<[^>]+>", cleaned))
    for offset, line in enumerate(visible.splitlines()):
        if not line.strip():
            continue
        line_no = base_line + offset
        for pname, preg in ORIGINES_FORBIDDEN_PATTERNS:
            for pm in preg.finditer(line):
                if pname == "standalone_xyz" and _is_apa_author_initial(line, pm):
                    continue
                issues.append(
                    f"ORIGINES[{pname}] {rel_label}:{line_no}: "
                    f"{pm.group(0)!r} in {line.strip()[:100]!r}"
                )
    return issues


def _can_start_js_regex(js_text: str, idx: int) -> bool:
    j = idx - 1
    while j >= 0 and js_text[j] in " \t\r\n":
        j -= 1
    if j < 0:
        return True
    if js_text[j] in _JS_REGEX_PREV_CHARS:
        return True
    k = j
    while k >= 0 and (js_text[k].isalnum() or js_text[k] in "_$"):
        k -= 1
    return js_text[k + 1:j + 1] in _JS_REGEX_PREV_KEYWORDS


def _skip_js_regex_literal(js_text: str, i: int) -> int | None:
    n = len(js_text)
    j = i + 1
    in_class = False
    while j < n:
        c = js_text[j]
        if c == "\n":
            return None
        if c == "\\" and j + 1 < n and js_text[j + 1] != "\n":
            j += 2
            continue
        if c == "[":
            in_class = True
        elif c == "]":
            in_class = False
        elif c == "/" and not in_class:
            j += 1
            while j < n and js_text[j].isalpha():
                j += 1
            return j
        j += 1
    return None


def _extract_js_string_segments(js_text: str) -> list[tuple[int, str]]:
    segments: list[tuple[int, str]] = []
    n = len(js_text)
    i = 0
    line = 1
    while i < n:
        ch = js_text[i]
        nxt = js_text[i + 1] if i + 1 < n else ""
        if ch == "/" and nxt == "/":
            nl = js_text.find("\n", i)
            if nl == -1:
                break
            i = nl + 1
            line += 1
            continue
        if ch == "/" and nxt == "*":
            end = js_text.find("*/", i + 2)
            if end == -1:
                break
            line += js_text[i:end + 2].count("\n")
            i = end + 2
            continue
        if ch == "/" and _can_start_js_regex(js_text, i):
            after = _skip_js_regex_literal(js_text, i)
            if after is not None:
                i = after
                continue
        if ch in ("'", '"'):
            quote = ch
            start_line = line
            i += 1
            buf: list[str] = []
            while i < n:
                c = js_text[i]
                if c == "\\" and i + 1 < n:
                    buf.append(js_text[i + 1])
                    if js_text[i + 1] == "\n":
                        line += 1
                    i += 2
                    continue
                if c == quote:
                    i += 1
                    break
                if c == "\n":
                    line += 1
                buf.append(c)
                i += 1
            segments.append((start_line, "".join(buf)))
            continue
        if ch == "`":
            start_line = line
            i += 1
            buf = []
            while i < n:
                c = js_text[i]
                if c == "\\" and i + 1 < n:
                    buf.append(js_text[i + 1])
                    if js_text[i + 1] == "\n":
                        line += 1
                    i += 2
                    continue
                if c == "`":
                    i += 1
                    break
                if c == "$" and i + 1 < n and js_text[i + 1] == "{":
                    if buf:
                        segments.append((start_line, "".join(buf)))
                        buf = []
                    i += 2
                    depth = 1
                    expr_start = i
                    expr_line = line
                    while i < n and depth > 0:
                        ec = js_text[i]
                        enxt = js_text[i + 1] if i + 1 < n else ""
                        if ec == "/" and enxt == "/":
                            nl = js_text.find("\n", i)
                            i = n if nl == -1 else nl + 1
                            if nl != -1:
                                line += 1
                            continue
                        if ec == "/" and enxt == "*":
                            end = js_text.find("*/", i + 2)
                            if end == -1:
                                i = n
                                break
                            line += js_text[i:end + 2].count("\n")
                            i = end + 2
                            continue
                        if ec == "/" and _can_start_js_regex(js_text, i):
                            after = _skip_js_regex_literal(js_text, i)
                            if after is not None:
                                i = after
                                continue
                        if ec in ("'", '"'):
                            q = ec
                            i += 1
                            while i < n:
                                if js_text[i] == "\\" and i + 1 < n:
                                    if js_text[i + 1] == "\n":
                                        line += 1
                                    i += 2
                                    continue
                                if js_text[i] == q:
                                    i += 1
                                    break
                                if js_text[i] == "\n":
                                    line += 1
                                i += 1
                            continue
                        if ec == "`":
                            i += 1
                            td = 0
                            while i < n:
                                tc = js_text[i]
                                if tc == "\\" and i + 1 < n:
                                    if js_text[i + 1] == "\n":
                                        line += 1
                                    i += 2
                                    continue
                                if tc == "$" and i + 1 < n and js_text[i + 1] == "{":
                                    td += 1
                                    i += 2
                                    continue
                                if tc == "}" and td > 0:
                                    td -= 1
                                    i += 1
                                    continue
                                if tc == "`" and td == 0:
                                    i += 1
                                    break
                                if tc == "\n":
                                    line += 1
                                i += 1
                            continue
                        if ec == "{":
                            depth += 1
                        elif ec == "}":
                            depth -= 1
                            if depth == 0:
                                inner = js_text[expr_start:i]
                                for s_l, s_txt in _extract_js_string_segments(inner):
                                    segments.append((expr_line + s_l - 1, s_txt))
                                i += 1
                                break
                        elif ec == "\n":
                            line += 1
                        i += 1
                    start_line = line
                    continue
                if c == "\n":
                    line += 1
                buf.append(c)
                i += 1
            if buf:
                segments.append((start_line, "".join(buf)))
            continue
        if ch == "\n":
            line += 1
        i += 1
    return segments


def check_origines_pretheoretical_decoupling(
    index_text: str | None = None,
    origines_files: dict[str, str] | None = None,
) -> list[str]:
    issues: list[str] = []

    if index_text is None:
        idx_path = ROOT / "index.html"
        if not idx_path.exists():
            issues.append("ORIGINES[missing] index.html not found")
            index_text = ""
        else:
            index_text = idx_path.read_text(encoding="utf-8")

    if index_text:
        m_start = ORIGINES_INDEX_START_RE.search(index_text)
        m_end = ORIGINES_INDEX_END_RE.search(index_text)
        if not m_start or not m_end or m_end.start() <= m_start.start():
            issues.append(
                "ORIGINES[boundary] index.html missing or inverted boundaries "
                '(#palier-1-experience .. #palier-8-cartograffect)'
            )
        else:
            base_line = index_text[:m_start.start()].count("\n") + 1
            issues.extend(
                _scan_origines_html_fragment(
                    index_text[m_start.start():m_end.start()],
                    "index.html[Paliers 1-7]",
                    base_line,
                )
            )

    if origines_files is None:
        origines_dir = ROOT / "js" / "origines"
        if not origines_dir.is_dir():
            issues.append("ORIGINES[missing] js/origines directory not found")
            return issues
        js_paths = sorted(origines_dir.glob("*.js"))
        if not js_paths:
            issues.append("ORIGINES[missing] no .js files found in js/origines")
            return issues
        origines_files = {
            p.relative_to(ROOT).as_posix(): p.read_text(encoding="utf-8")
            for p in js_paths
        }

    for rel_label, js_text in sorted(origines_files.items()):
        for seg_line, seg_txt in _extract_js_string_segments(js_text):
            issues.extend(_scan_origines_html_fragment(seg_txt, rel_label, seg_line))

    return issues


PDF_3A_SHA256 = "0d649bc8a803a5045ff232a5c03d1f3df89ec4faf6b2b3658a4767c6f1017204"


def check_pdf_3a_integrity() -> list[str]:
    pdf_path = ROOT / "assets" / "Cartograffect_v3.0.0_preprint.pdf"
    if not pdf_path.exists():
        return ["PDF_3A[missing] assets/Cartograffect_v3.0.0_preprint.pdf not found"]
    digest = hashlib.sha256(pdf_path.read_bytes()).hexdigest().lower()
    if digest != PDF_3A_SHA256:
        return [f"PDF_3A[hash] expected {PDF_3A_SHA256}, got {digest}"]
    return []


def check_active_journeys_unplugged_from_lexicon176() -> list[str]:
    issues: list[str] = []
    banned_script = "cartograffect_" + "model.js"
    banned_global = "Cartograffect" + "Model"
    for rel_path in ("voyage.html", "voyage.js", "article.html"):
        p = ROOT / rel_path
        if not p.exists():
            continue
        txt = p.read_text(encoding="utf-8")
        if banned_script in txt:
            issues.append(f"LEXICON176_PLUGGED {rel_path}: still references {banned_script}")
        if banned_global in txt:
            issues.append(f"LEXICON176_PLUGGED {rel_path}: still references {banned_global}")
    return issues


def check_no_todos() -> list[str]:
    issues: list[str] = []
    marker_re = re.compile(r"\bTO" + r"DO\b|\bFIX" + r"ME\b", re.IGNORECASE)
    targets = [ROOT / h for h in HTML_FILES] + sorted((ROOT / "js").rglob("*.js"))
    for p in targets:
        if not p.exists():
            continue
        rel = p.relative_to(ROOT).as_posix()
        txt = p.read_text(encoding="utf-8", errors="replace")
        for line_no, line in enumerate(txt.splitlines(), 1):
            if marker_re.search(line):
                issues.append(f"MARKER {rel}:{line_no}: {line.strip()[:120]}")
    return issues


def check_svg_invariants() -> list[str]:
    issues: list[str] = []
    diag = ROOT / "assets" / "diagrams"

    rolls_p = diag / "planche-couronne-rolls.svg"
    if rolls_p.exists():
        txt = rolls_p.read_text(encoding="utf-8")
        # Decode numeric HTML entities for semantic checks
        dec = html_lib.unescape(txt)
        for req in ("Q1 (+X, +Y)", "Q2 (−X, +Y)", "Q3 (−X, −Y)", "Q4 (+X, −Y)", "Rew+", "Rew−", "Pun+", "Pun−"):
            if req not in dec:
                issues.append(f"SVG[rolls] missing {req!r}")
        for bad in ("Q4 (−X, −Y)", "Q3 (+X, −Y)"):
            if bad in dec:
                issues.append(f"SVG[rolls] inverted quadrant {bad!r}")
        # Verify pairing inside outer badge blocks
        expected_pairs = [
            ("Q2 (−X, +Y)", "Rew−"),
            ("Q1 (+X, +Y)", "Rew+"),
            ("Q3 (−X, −Y)", "Pun+"),
            ("Q4 (+X, −Y)", "Pun−"),
        ]
        for qlabel, rlabel in expected_pairs:
            pos = dec.find(qlabel)
            if pos != -1:
                window = dec[max(0, pos - 220):pos + 20]
                if rlabel not in window:
                    issues.append(f"SVG[rolls] {qlabel} not paired with {rlabel}")
    else:
        issues.append("SVG[missing] planche-couronne-rolls.svg")

    xy_p = diag / "deux-leviers-xy.svg"
    if xy_p.exists():
        dec = html_lib.unescape(xy_p.read_text(encoding="utf-8"))
        for req in ("Q3 (−X, −Y)", "Q4 (+X, −Y)"):
            if req not in dec:
                issues.append(f"SVG[deux-leviers-xy] missing {req!r}")
        for bad in ("Q4 (−X, −Y)", "Q3 (+X, −Y)"):
            if bad in dec:
                issues.append(f"SVG[deux-leviers-xy] inverted quadrant {bad!r}")
    else:
        issues.append("SVG[missing] deux-leviers-xy.svg")

    bous_p = diag / "boussole-interieure.svg"
    if bous_p.exists():
        dec = html_lib.unescape(bous_p.read_text(encoding="utf-8"))
        if 'fill="#1f6f54"' in dec:
            if ">Q4<" not in dec or ">Q3<" in dec:
                issues.append("SVG[boussole-interieure] Calme (#1f6f54) legend must be Q4, not Q3")
    else:
        issues.append("SVG[missing] boussole-interieure.svg")
    return issues


def check_bibliography_parity() -> list[str]:
    issues: list[str] = []
    cs_path = ROOT / "corpus_system.js"
    if not cs_path.exists():
        return ["BIBLIO[missing] corpus_system.js"]
    cs_ids = re.findall(r'"id":\s*"([^"]+)"', cs_path.read_text(encoding="utf-8"))
    n_corpus = len(cs_ids)
    for fname in ("article.html", "scholar_drive.html"):
        p = ROOT / fname
        if not p.exists():
            issues.append(f"BIBLIO[missing] {fname}")
            continue
        txt = p.read_text(encoding="utf-8")
        cards = re.findall(r'class="corpus-card[^"]*"\s+data-domain="([^"]+)"', txt)
        if len(cards) != n_corpus:
            issues.append(f"BIBLIO[count] {fname}: {len(cards)} corpus-card(s) != {n_corpus} in corpus_system.js")
        badge_m = re.search(r'id="corpusCountBadge"[^>]*>\s*(\d+)\s*r', txt)
        if not badge_m or int(badge_m.group(1)) != n_corpus:
            issues.append(f"BIBLIO[badge] {fname}: corpusCountBadge mismatch vs {n_corpus}")

    od_path = ROOT / "js" / "origines" / "originesData.js"
    voy_path = ROOT / "voyage.html"
    if od_path.exists() and voy_path.exists():
        n_refs = len(re.findall(r"^\s+key:\s*'", od_path.read_text(encoding="utf-8"), re.MULTILINE))
        vtxt = html_lib.unescape(voy_path.read_text(encoding="utf-8"))
        m = re.search(r"(\d+)\s+r[e\u00e9]f[e\u00e9]rences\s+APA\s*7", vtxt)
        if not m or int(m.group(1)) != n_refs:
            found = m.group(1) if m else "missing"
            issues.append(f"BIBLIO[origines] voyage.html announces {found} APA 7 refs, originesData.js has {n_refs}")
    return issues


def check_manuscript_vs_compendium_semver() -> list[str]:
    issues: list[str] = []
    bad_re = re.compile(r"(?:L'Article|Manuscrit|Publication de R[e\u00e9]f[e\u00e9]rence|<span>Article</span>)[^\n]{0,60}data-payload=\"tag\"", re.IGNORECASE)
    for rel_path in HTML_FILES:
        p = ROOT / rel_path
        if not p.exists():
            continue
        lines = p.read_text(encoding="utf-8").splitlines()
        for i, line in enumerate(lines, 1):
            if bad_re.search(line):
                issues.append(f"SEMVER {rel_path}:{i}: Article/Manuscrit must use data-payload='manuscript_tag', not 'tag'")
    return issues


def check_tableau1b_and_option2a() -> list[str]:
    issues: list[str] = []
    tb_path = ROOT / "js" / "tableau1b_data.js"
    if not tb_path.exists():
        return ["TABLEAU1B[missing] js/tableau1b_data.js"]
    tb_txt = tb_path.read_text(encoding="utf-8")

    # Parse CENTRES
    centres_m = re.search(r"const CENTRES = \[(.*?)\];", tb_txt, re.DOTALL)
    centres = re.findall(r"z:\s*(\d+),\s*x:\s*0,\s*y:\s*0,\s*label:\s*'([^']+)'", centres_m.group(1)) if centres_m else []
    if len(centres) != 6:
        issues.append(f"TABLEAU1B[centres] expected 6, got {len(centres)}")

    # Parse RAW_PAIRS and RAW_PAIRS_B_EXTRA
    pair_re = re.compile(r"\[\s*(\d+)\s*,\s*-?\d+\s*,\s*\d+\s*,\s*-?\d+\s*,\s*\d+\s*,\s*'([^']+)'\s*,\s*'([^']+)'\s*,\s*'([A-Z0-9_]+)'")
    pairs_a_m = re.search(r"const RAW_PAIRS = \[(.*?)\];", tb_txt, re.DOTALL)
    pairs_b_m = re.search(r"const RAW_PAIRS_B_EXTRA = \[(.*?)\];", tb_txt, re.DOTALL)
    pairs_a = pair_re.findall(pairs_a_m.group(1)) if pairs_a_m else []
    pairs_b = pair_re.findall(pairs_b_m.group(1)) if pairs_b_m else []
    all_pairs = pairs_a + pairs_b

    canon_pairs = [p for p in all_pairs if p[3] == "CANON86"]
    if len(canon_pairs) != 40:
        issues.append(f"TABLEAU1B[canon86] expected 40 CANON86 pairs (86 total), got {len(canon_pairs)}")
    if len(all_pairs) != 120:
        issues.append(f"TABLEAU1B[total] expected 120 pairs (246 total), got {len(all_pairs)}")

    label_z: dict[str, int] = {}
    all_labels: list[str] = []
    for zs, lbl in centres:
        all_labels.append(lbl)
        label_z[lbl.lower()] = int(zs)
    for zs, lt, rt, _kind in all_pairs:
        all_labels.extend([lt, rt])
        label_z[lt.lower()] = int(zs)
        label_z[rt.lower()] = int(zs)

    lower_labels = [l.lower() for l in all_labels]
    dups = len(lower_labels) - len(set(lower_labels))
    if dups != 0:
        issues.append(f"TABLEAU1B[dups] found {dups} duplicate label(s)")
    if "crispation" not in label_z:
        issues.append("TABLEAU1B[1A] missing 'Crispation'")
    if "rage" in label_z:
        issues.append("TABLEAU1B[1A] deprecated label 'Rage' still present")

    # Option 2a check on CLINICAL_TRAJECTORIES in js/taxonomy_unified_explorer.js
    exp_path = ROOT / "js" / "taxonomy_unified_explorer.js"
    if exp_path.exists():
        exp_txt = exp_path.read_text(encoding="utf-8")
        traj_m = re.search(r"const CLINICAL_TRAJECTORIES = \{(.*?)\n        \};", exp_txt, re.DOTALL)
        if not traj_m:
            issues.append("OPTION2A[parse] CLINICAL_TRAJECTORIES not found in js/taxonomy_unified_explorer.js")
        else:
            step_re = re.compile(r"\{\s*label:\s*'([^']+)',\s*from:\s*(null|'([^']+)')")
            for lbl, _fr_raw, fr_lbl in step_re.findall(traj_m.group(1)):
                if lbl.lower() not in label_z:
                    issues.append(f"OPTION2A[label] unknown label {lbl!r} in CLINICAL_TRAJECTORIES")
                    continue
                if fr_lbl:
                    if fr_lbl.lower() not in label_z:
                        issues.append(f"OPTION2A[from] unknown from-label {fr_lbl!r} in CLINICAL_TRAJECTORIES")
                        continue
                    dz = abs(label_z[lbl.lower()] - label_z[fr_lbl.lower()])
                    if dz > 1:
                        issues.append(f"OPTION2A[jump] {fr_lbl}(Z={label_z[fr_lbl.lower()]}) -> {lbl}(Z={label_z[lbl.lower()]}) has |ΔZ|={dz} > 1")
    else:
        issues.append("OPTION2A[missing] js/taxonomy_unified_explorer.js")
    return issues


def main() -> int:
    parser = argparse.ArgumentParser(description="CARTOGRAFFECT Phase 4 Payload Sync & Validator")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--check", action="store_true", help="Read-only check across website repo")
    group.add_argument("--apply", action="store_true", help="Synchronize JS fallback, CITATION.cff and HTML counters")
    args = parser.parse_args()

    if not PAYLOAD_PATH.exists():
        print(f"ERROR: Missing {PAYLOAD_PATH}", file=sys.stderr)
        return 1
    payload = json.loads(PAYLOAD_PATH.read_text(encoding="utf-8"))

    errors = validate_payload_schema(payload)
    errors.extend(sync_compendium_js(payload, apply_changes=args.apply))
    errors.extend(sync_citation_cff(payload, apply_changes=args.apply))
    errors.extend(sync_and_check_html_payload_spans(payload, apply_changes=args.apply))

    if args.check:
        errors.extend(check_red_list())
        errors.extend(check_js_model_and_theory())
        errors.extend(check_required_markers())
        errors.extend(check_internal_links())
        errors.extend(check_origines_pretheoretical_decoupling())
        errors.extend(check_pdf_3a_integrity())
        errors.extend(check_active_journeys_unplugged_from_lexicon176())
        errors.extend(check_no_todos())
        errors.extend(check_svg_invariants())
        errors.extend(check_bibliography_parity())
        errors.extend(check_manuscript_vs_compendium_semver())
        errors.extend(check_tableau1b_and_option2a())

    if errors:
        print(f"SYNC {'APPLY' if args.apply else 'CHECK'} FAILED ({len(errors)} issue(s)):")
        for err in errors[:80]:
            print(" -", err)
        if len(errors) > 80:
            print(f" ... and {len(errors) - 80} more issues.")
        return 1

    print(
        f"SYNC {'APPLY' if args.apply else 'CHECK'} OK : "
        f"schema={payload['schema_version']}, version={payload['release']['version']}, "
        f"lean_modules={payload['strate_0_core']['normative_modules_count']}, "
        f"theorems={payload['strate_0_core']['theorems_substantial']}/{payload['strate_0_core']['exported_declarations']} "
        f"(pillars={payload['strate_0_core']['pillar_theorems_count']}), "
        f"ext={payload['strate_0_core']['canonical_extension']['theorems_own']}+{payload['strate_0_core']['canonical_extension']['auxiliary_lemmas']}={payload['strate_0_core']['canonical_extension']['exported_declarations']}, "
        f"tests={payload['strate_0_core']['python_unit_tests_count']}, predictions={payload['strate_0_core']['predictions_count']}."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
