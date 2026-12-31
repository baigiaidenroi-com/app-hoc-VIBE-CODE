# -*- coding: utf-8 -*-
"""
CONG QA TU DONG 7 CHOT CHAN - HOC VIEN SOLO ARCHITECT
Chay tu dong truoc moi lan Push GitHub / Deploy GAS.
Truot bat ky chot nao -> DUNG AN TOAN (exit code != 0).
"""
import os
import re
import sys
import json
import shutil
import tempfile
import py_compile
import subprocess
from pathlib import Path

EXPECTED_PROJECT_ID = "HOC_VIEN_SOLO_ARCHITECT"
MAX_LINES_STRICT = 420
LINE_CHECK_DIRS = {"css", "js", "gas_backend", "scripts"}
SKIP_DIRS = {".git", "BACKUPS", "ARCHIVE_ZIPS", "_00_DROP_ZIP_HERE", "_GOI_AUDIT", "logs", "__pycache__", "node_modules", ".venv", "venv"}

SECRET_PATTERNS = [
    ("GEMINI_KEY", re.compile(r"AIza[0-9A-Za-z\-_]{32,}")),
    ("GROQ_KEY", re.compile(r"gsk_[0-9A-Za-z]{30,}")),
    ("GITHUB_TOKEN", re.compile(r"(?:gh[pousr]|github_pat)_[A-Za-z0-9_]{25,}")),
    ("OPENAI_KEY", re.compile(r"sk-[A-Za-z0-9\-_]{30,}")),
]

def check_braces_balanced(text: str, is_js: bool = True):
    """Kiem tra can bang ngoac {} () [] co ho tro chuoi, comment & JS regex literals."""
    stack = []
    pairs = {")": "(", "]": "[", "}": "{"}
    i, n = 0, len(text)
    in_str = None
    in_line_cmt = False
    in_block_cmt = False
    in_regex = False
    in_regex_class = False
    prev_sig = ""
    line = 1
    while i < n:
        ch = text[i]
        nxt = text[i + 1] if i + 1 < n else ""
        if ch == "\n":
            line += 1
            in_line_cmt = False
            in_regex = False
            in_regex_class = False
            i += 1
            continue
        if in_line_cmt:
            i += 1
            continue
        if in_block_cmt:
            if ch == "*" and nxt == "/":
                in_block_cmt = False
                i += 2
                continue
            i += 1
            continue
        if in_str:
            if ch == "\\":
                i += 2
                continue
            if ch == in_str:
                in_str = None
                prev_sig = "s"
            i += 1
            continue
        if in_regex:
            if ch == "\\":
                i += 2
                continue
            if ch == "[":
                in_regex_class = True
            elif ch == "]":
                in_regex_class = False
            elif ch == "/" and not in_regex_class:
                in_regex = False
                prev_sig = "r"
            i += 1
            continue
        if ch == "/" and nxt == "/":
            in_line_cmt = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_cmt = True
            i += 2
            continue
        if is_js and ch == "/" and prev_sig in ("", "(", "[", "{", "=", ":", ",", ";", "!", "?", "&", "|", "\n"):
            in_regex = True
            in_regex_class = False
            i += 1
            continue
        if ch in ("'", '"', "`"):
            in_str = ch
            i += 1
            continue
        if ch in "([{":
            stack.append((ch, line))
            prev_sig = ch
        elif ch in ")]}":
            if not stack or stack[-1][0] != pairs[ch]:
                return False, f"Lệch dấu đóng '{ch}' tại dòng {line}"
            stack.pop()
            prev_sig = ch
        elif not ch.isspace():
            prev_sig = ch
        i += 1
    if stack:
        op, ln = stack[-1]
        return False, f"Thiếu dấu đóng cho '{op}' mở tại dòng {ln}"
    return True, "OK"

def check_js_or_gs_syntax(file_path: Path, raw_text: str):
    """Uu tien dung node --check (chinh xac 100%); fallback check_braces_balanced."""
    if shutil.which("node"):
        target = file_path
        tmp_path = None
        try:
            if file_path.suffix.lower() == ".gs":
                fd, tmp_name = tempfile.mkstemp(suffix=".js", prefix="hv_qa_")
                os.close(fd)
                tmp_path = Path(tmp_name)
                tmp_path.write_text(raw_text, encoding="utf-8")
                target = tmp_path
            res = subprocess.run(["node", "--check", str(target)], capture_output=True, text=True, timeout=10)
            if res.returncode == 0:
                return True, "OK"
            err_lines = (res.stderr or res.stdout).strip().splitlines()
            return False, " | ".join(err_lines[:3])[:200]
        finally:
            if tmp_path and tmp_path.exists():
                tmp_path.unlink(missing_ok=True)
    return check_braces_balanced(raw_text, is_js=True)

def run_qa_audit(base_dir: Path):
    errors = []
    warnings = []
    checked_counts = {"json": 0, "py": 0, "js_gs": 0, "css": 0}

    # GATE 1: Kiem tra chu ky du an PROJECT_SIGNATURE.json
    sig_path = base_dir / "PROJECT_SIGNATURE.json"
    if not sig_path.is_file():
        errors.append("[GATE 1] Thiếu file PROJECT_SIGNATURE.json ở thư mục gốc!")
    else:
        try:
            sig = json.loads(sig_path.read_text(encoding="utf-8"))
            if sig.get("project_id") != EXPECTED_PROJECT_ID:
                errors.append(f"[GATE 1] Sai project_id: '{sig.get('project_id')}' != '{EXPECTED_PROJECT_ID}'!")
        except Exception as e:
            errors.append(f"[GATE 1] PROJECT_SIGNATURE.json lỗi JSON: {e}")

    # GATE 2: Cam file .gs nam lo thien o thu muc goc Web
    for f in base_dir.iterdir():
        if f.is_file() and (f.suffix.lower() == ".gs" or f.name.startswith("Code_gs_")):
            errors.append(f"[GATE 2] Cấm để file Backend lộ thiên ở thư mục gốc Web: {f.name}")

    # GATE 3..7: Quet toan bo ma nguon
    for root, dirs, files in os.walk(base_dir):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        rel_root = Path(root).relative_to(base_dir)
        top_dir = rel_root.parts[0] if rel_root.parts else ""

        for fn in sorted(files):
            fp = Path(root) / fn
            rel = str(fp.relative_to(base_dir)).replace("\\", "/")
            ext = fp.suffix.lower()
            if ext not in {".py", ".js", ".gs", ".css", ".json", ".html", ".md", ".bat"}:
                continue

            raw = fp.read_text(encoding="utf-8", errors="ignore")
            lines = raw.splitlines()

            # GATE 3: Quet lo bi mat / API Key
            if rel not in {"scripts/qa_auditor_hv.py", "scripts/logger_hv.py"}:
                for sname, spat in SECRET_PATTERNS:
                    if spat.search(raw):
                        errors.append(f"[GATE 3 - BAO MAT] Phát hiện chuỗi {sname} nằm trần trong {rel}!")

            # GATE 4: Tran <= 420 dong cho cac file code logic
            if top_dir in LINE_CHECK_DIRS and ext in {".py", ".js", ".gs", ".css"}:
                if len(lines) > MAX_LINES_STRICT:
                    errors.append(f"[GATE 4 - TRAN DONG] {rel} có {len(lines)} dòng (vượt trần {MAX_LINES_STRICT})!")

            # GATE 5: Kiem tra JSON hop le
            if ext == ".json":
                checked_counts["json"] += 1
                try:
                    json.loads(raw)
                except Exception as e:
                    errors.append(f"[GATE 5 - JSON] {rel} lỗi cú pháp JSON: {e}")

            # GATE 6: Kiem tra cu phap Python
            if ext == ".py":
                checked_counts["py"] += 1
                try:
                    py_compile.compile(str(fp), doraise=True)
                except Exception as e:
                    errors.append(f"[GATE 6 - PYTHON] {rel} lỗi cú pháp: {e}")

            # GATE 7: Kiem tra cu phap JS / GAS & CSS
            if ext in {".js", ".gs"}:
                checked_counts["js_gs"] += 1
                ok_s, msg_s = check_js_or_gs_syntax(fp, raw)
                if not ok_s:
                    errors.append(f"[GATE 7 - {ext.upper()[1:]}] {rel}: {msg_s}")
            elif ext == ".css":
                checked_counts["css"] += 1
                ok_c, msg_c = check_braces_balanced(raw, is_js=False)
                if not ok_c:
                    errors.append(f"[GATE 7 - CSS] {rel}: {msg_c}")

            # Canh bao file .bat phai dung CRLF
            if ext == ".bat":
                raw_bytes = fp.read_bytes()
                if b"\n" in raw_bytes and b"\r\n" not in raw_bytes:
                    warnings.append(f"[WARN - BAT] {rel} chưa dùng chuẩn xuống dòng Windows CRLF.")

    return errors, warnings, checked_counts

def main():
    base_dir = Path(__file__).resolve().parent.parent
    errors, warnings, counts = run_qa_audit(base_dir)
    print(f"[QA AUDITOR] Đã kiểm tra: {counts['json']} JSON | {counts['py']} PY | {counts['js_gs']} JS/GS | {counts['css']} CSS")
    for w in warnings:
        print(" ", w)
    if errors:
        print(f"[QA THAT BAI] Phát hiện {len(errors)} lỗi chặn phát hành:")
        for e in errors:
            print("  -", e)
        sys.exit(1)
    print("[QA PASS 100%] Tất cả 7 cổng kiểm định đều ĐẠT!")
    sys.exit(0)

if __name__ == "__main__":
    main()
