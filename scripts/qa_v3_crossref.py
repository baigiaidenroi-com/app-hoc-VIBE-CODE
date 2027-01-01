# FILE: scripts/qa_v3_crossref.py | CONG 8 DOC LAP: 420L + JS/PY + PWA SYNC + 24 CLUSTERS + MONOTONIC VER
import json
import py_compile
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def parse_ver(v: str):
    nums = [int(x) for x in re.findall(r"\d+", str(v or "0"))]
    return tuple((nums + [0, 0, 0])[:3])


def check_js_balanced(rel: str, code: str) -> None:
    i, n, line = 0, len(code), 1
    stack = []
    pairs = {")": "(", "}": "{", "]": "["}
    in_str = None
    in_lc = in_bc = False
    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ""
        if ch == "\n":
            line += 1
            in_lc = False
            if in_str in ("'", '"'):
                raise AssertionError(f"{rel}:{line} Unterminated string")
            i += 1
            continue
        if in_lc:
            i += 1
            continue
        if in_bc:
            if ch == "*" and nxt == "/":
                in_bc = False
                i += 2
            else:
                i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_lc = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_bc = True
            i += 2
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            i += 1
            continue
        if ch == "/":
            j = i - 1
            while j >= 0 and code[j] in " \t":
                j -= 1
            if (code[j] if j >= 0 else "") in ("(", "=", ",", ":", ";", "!", "&", "|", "?", "[", "{", "\n", ""):
                i += 1
                in_cls = False
                while i < n and code[i] != "\n":
                    if code[i] == "\\":
                        i += 2
                        continue
                    if code[i] == "[":
                        in_cls = True
                    elif code[i] == "]":
                        in_cls = False
                    elif code[i] == "/" and not in_cls:
                        i += 1
                        while i < n and code[i].isalpha():
                            i += 1
                        break
                    i += 1
                continue
        if ch in "({[":
            stack.append((ch, line))
        elif ch in ")}]":
            if not stack or stack[-1][0] != pairs[ch]:
                raise AssertionError(f"{rel}:{line} Mismatched '{ch}'")
            stack.pop()
        i += 1
    if in_str or in_bc or stack:
        raise AssertionError(f"{rel}: Unclosed token/bracket at EOF")


def run_audit(base_dir: Path = ROOT) -> int:
    errors = []

    # 1. Version consistency across PROJECT_SIGNATURE, version.json, index.html, sw.js
    sig = json.loads((base_dir / "PROJECT_SIGNATURE.json").read_text(encoding="utf-8"))
    ver_j = json.loads((base_dir / "version.json").read_text(encoding="utf-8"))
    html = (base_dir / "index.html").read_text(encoding="utf-8")
    sw = (base_dir / "sw.js").read_text(encoding="utf-8")
    v = sig["version"]
    if ver_j.get("version") != v or f"version: '{v}'" not in html or f"v{v}" not in sw:
        errors.append(f"Version mismatch across signature/version/html/sw ({v})")
    if parse_ver(v) < (3, 3, 0):
        errors.append(f"Version downgrade blocked: {v} < 3.3.0")

    # 2. Line budget <= 420 + Security + Syntax on V3 code dirs
    for dname in ("css", "js", "pc_book_bridge", "INGEST_KIT", "scripts"):
        d = base_dir / dname
        if not d.exists():
            continue
        for fp in sorted(d.rglob("*")):
            if not fp.is_file() or "__pycache__" in fp.parts:
                continue
            rel = str(fp.relative_to(base_dir)).replace("\\", "/")
            txt = fp.read_text(encoding="utf-8", errors="replace")
            lns = len(txt.splitlines())
            if fp.suffix in {".js", ".css", ".py"} and lns > 420:
                errors.append(f"Line budget >420: {rel} ({lns}L)")
            if "[" + "cite:" in txt or "AIza" + "Sy" in txt:
                errors.append(f"Forbidden token/secret in {rel}")
            if fp.suffix == ".css" and "backdrop-filter" in txt.lower():
                errors.append(f"Forbidden backdrop-filter in {rel}")
            if fp.suffix == ".js":
                try:
                    check_js_balanced(rel, txt)
                except AssertionError as ae:
                    errors.append(str(ae))
                if re.search(r"\b(?:alert|confirm|prompt)\s*\(", txt):
                    errors.append(f"Blocking popup in {rel}")
                if "onclick=" in txt.lower():
                    errors.append(f"Inline onclick in {rel}")
            if fp.suffix == ".py":
                try:
                    py_compile.compile(str(fp), doraise=True)
                except Exception as exc:
                    errors.append(f"Python syntax error {rel}: {exc}")

    # 3. PWA sync: index.html <-> sw.js
    html_assets = set(re.findall(r'(?:src|href)="(\./[^"?]+(?:\?v=[^"]+)?)"', html))
    sw_assets = set(re.findall(r"'(\./[^']+)'", sw))
    missing_sw = sorted(a for a in html_assets if a not in sw_assets)
    if missing_sw:
        errors.append(f"Assets in index.html missing from sw.js: {missing_sw}")

    # 4. Cross-Ref 8 Pillars <-> 24 Clusters <-> 24 Matrices <-> INGEST_KIT taxonomy
    cat_t = (base_dir / "data/catalog_books.js").read_text(encoding="utf-8")
    mc_t = (base_dir / "data/master_curriculum.js").read_text(encoding="utf-8")
    mx_t = (base_dir / "data/master_matrix_24.js").read_text(encoding="utf-8")
    tax = json.loads((base_dir / "INGEST_KIT/taxonomy_24_clusters.json").read_text(encoding="utf-8"))
    topics = json.loads(re.search(r"window\.HV_TOPICS = (\[[\s\S]*?\]);", cat_t).group(1))
    clusters = json.loads(re.search(r"window\.HV_CLUSTERS = (\[[\s\S]*?\]);", mc_t).group(1))
    cmap = json.loads(re.search(r"window\.HV_CLUSTER_MAP = (\{[\s\S]*?\});", mc_t).group(1))
    matrix = json.loads(re.search(r"window\.HV_CLUSTER_MATRIX = (\{[\s\S]*?\});", mx_t).group(1))
    valid_cl = {c["id"] for c in clusters}
    if len(topics) != 8 or len(clusters) != 24 or len(matrix) != 24 or len(tax["clusters"]) != 24:
        errors.append("Taxonomy counts mismatch (expected 8/24/24/24)")
    for uid, cm in cmap.items():
        if cm["primary"] not in valid_cl:
            errors.append(f"Invalid cluster {cm['primary']} on {uid}")
    tax_ids = {c["cluster_id"] for c in tax["clusters"]}
    if tax_ids != valid_cl:
        errors.append("INGEST_KIT/taxonomy_24_clusters.json out of sync with master_curriculum.js")

    # 5. Event wiring audit
    emitted_a, handled_a, emitted_c, handled_c = set(), set(), set(), set()
    for fp in list((base_dir / "js").glob("*.js")) + [base_dir / "index.html"]:
        t = fp.read_text(encoding="utf-8")
        emitted_a.update(re.findall(r'data-act="([^"]+)"', t))
        handled_a.update(re.findall(r"act === '([^']+)'", t))
        emitted_c.update(re.findall(r'data-chg="([^"]+)"', t))
        handled_c.update(re.findall(r"k === '([^']+)'", t))
    ignore_a = {"revertOverlay", "' + actName + '"}
    orphan_a = sorted(a for a in emitted_a if a not in handled_a and a not in ignore_a)
    orphan_c = sorted(c for c in emitted_c if c not in handled_c)
    if orphan_a:
        errors.append(f"Unhandled data-act: {orphan_a}")
    if orphan_c:
        errors.append(f"Unhandled data-chg: {orphan_c}")

    if errors:
        sys.stdout.write("[QA_V3_CROSSREF] FAIL:\n" + "\n".join("  - " + e for e in errors) + "\n")
        return 1
    sys.stdout.write(f"[QA_V3_CROSSREF] PASS 100% — v{v} | 8 Pillars | 24 Clusters | HTML({len(html_assets)})<->SW({len(sw_assets)}) | 0 errors!\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(run_audit())
