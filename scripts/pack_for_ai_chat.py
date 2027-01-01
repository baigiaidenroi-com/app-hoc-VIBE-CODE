# FILE: scripts/pack_for_ai_chat.py | GOM FULL CODE SACH + CHE BI MAT + COPY SUPER PROMPT CHAT MOI (v3.3.1)
import json
import os
import re
import subprocess
import sys
import time
import zipfile
from pathlib import Path
from typing import List, Tuple

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "GUI_AI_CHAT_MOI"

SKIP_DIRS = {
    ".git", "ARCHIVE_ZIPS", "BACKUPS", "_00_DROP_ZIP_HERE", "_01_SACH_CHO_DUC",
    "GUI_AI_CHAT_MOI", "logs", "__pycache__", ".venv", "venv", "node_modules",
    "dist", "build", ".pov_engine", "_PYRAMID_FACTORY",
}
SKIP_REL_PREFIXES = (
    "pc_book_bridge/logs/", "pc_book_bridge/state/", "pc_book_bridge/output/",
    "pc_book_bridge/.venv/",
)
BLOCKED_NAMES = {
    "config_deploy.json", ".env", ".env.local", ".env.production",
    "keys.txt", "keys_vault.json", ".hv_gh_config.json",
}
BLOCKED_EXTS = {".zip", ".rar", ".7z", ".pdf", ".docx", ".doc", ".exe", ".dll", ".pyd", ".pyc", ".pem", ".key", ".db", ".sqlite"}
TEXT_EXTS = {".html", ".css", ".js", ".cjs", ".mjs", ".gs", ".json", ".py", ".bat", ".ps1", ".md", ".txt", ".svg", ".yml", ".yaml", ".gitignore"}
MAX_SINGLE_FILE_BYTES = 1_500_000

SECRET_PATTERNS = [
    (re.compile(r"AIza" + r"Sy[0-9A-Za-z_-]{20,}"), "[REDACTED_GEMINI_KEY]"),
    (re.compile(r"gsk_" + r"[0-9A-Za-z]{20,}"), "[REDACTED_GROQ_KEY]"),
    (re.compile(r"(?:ghp_|github_pat_)" + r"[0-9A-Za-z_]{20,}"), "[REDACTED_GITHUB_TOKEN]"),
    (re.compile(r"sk-[0-9A-Za-z_-]{20,}"), "[REDACTED_API_KEY]"),
    (re.compile(r"AKfycb" + r"[0-9A-Za-z_-]{25,}"), "[REDACTED_GAS_DEPLOY_ID]"),
]


def scrub_text(text: str) -> Tuple[str, int]:
    hits = 0
    out = text
    for pat, repl in SECRET_PATTERNS:
        out, n = pat.subn(repl, out)
        hits += n
    return out, hits


def read_app_version() -> Tuple[str, str]:
    ver, stage = "3.3.1", ""
    for fn in ("version.json", "PROJECT_SIGNATURE.json"):
        p = ROOT / fn
        if p.is_file():
            try:
                j = json.loads(p.read_text(encoding="utf-8"))
                ver = str(j.get("version") or ver)
                stage = str(j.get("stage") or stage)
                break
            except Exception:
                pass
    return ver, stage


def is_blocked_file(rel: str, fp: Path) -> str:
    low_name = fp.name.lower()
    if low_name in BLOCKED_NAMES or low_name.startswith(".env"):
        return "BLOCKED_SECRET_FILE"
    if any(k in low_name for k in ("secret", "credential", "cookie", "token")) and fp.suffix.lower() in (".json", ".txt", ".env"):
        return "BLOCKED_SECRET_NAME"
    if fp.suffix.lower() in BLOCKED_EXTS:
        return "SKIPPED_BINARY_OR_ARCHIVE"
    if any(rel.startswith(pref) for pref in SKIP_REL_PREFIXES):
        return "SKIPPED_RUNTIME_DIR"
    sz = fp.stat().st_size
    if sz > MAX_SINGLE_FILE_BYTES:
        return f"SKIPPED_TOO_LARGE ({round(sz / 1024)} KB)"
    return ""


def collect_files() -> Tuple[List[Tuple[str, Path]], List[str]]:
    included: List[Tuple[str, Path]] = []
    skipped: List[str] = []
    for cur_root, dirs, files in os.walk(ROOT):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith(".venv"))
        for fn in sorted(files):
            fp = Path(cur_root) / fn
            rel = str(fp.relative_to(ROOT)).replace("\\", "/")
            reason = is_blocked_file(rel, fp)
            if reason:
                skipped.append(f"{rel} -> {reason}")
                continue
            included.append((rel, fp))
    return included, skipped


def build_super_prompt(zip_name: str, ver: str, total_files: int, total_lines: int, redacted_cnt: int, has_gas: bool, has_sync: bool) -> str:
    return f"""[LỆNH KÍCH HOẠT BẮT BUỘC — BƯỚC 0 PHẢI CHẠY PYTHON ĐỌC FULL FILE ZIP ĐÍNH KÈM TRƯỚC KHI TRẢ LỜI]
1. TUYỆT ĐỐI KHÔNG đoán mò hay bịa nội dung mã nguồn.
2. NGAY LẬP TỨC chạy Python (`zipfile`) đọc và liệt kê TOÀN BỘ cây thư mục trong file `{zip_name}` đính kèm (đã đóng gói {total_files} tệp, ~{total_lines} dòng, có `gas_backend/`: {has_gas}, có `js/state_sync.js`: {has_sync}, đã tự che {redacted_cnt} chuỗi bí mật), sau đó đọc đầy đủ nội dung thật của:
   - `00_MANIFEST_FOR_AI.txt`, `PROJECT_SIGNATURE.json`, `version.json`, `CODE_MAP.md`, `GEMINI.md`
   - `index.html`, `sw.js`, `vercel.json`
   - `css/app.css`, `css/v3_studio.css`
   - Các tệp JS lõi: `js/app_shell.js`, `js/state_sync.js`, `js/state_v3_guard.js`, `js/books_engine.js`, `js/views_roadmap.js`, `js/views_unified.js`, `js/views_learn.js`, `js/views_ext36.js`, `js/views_book_studio.js`, `js/views_playbook.js`, `js/modals_ui.js`, `js/pc_bridge_client.js`, `js/prompt_workshop.js`, `js/quiz_arena.js`.
3. Báo cáo ngắn bằng số liệu đo thật từ Python (tổng số tệp, phiên bản v{ver}, số dòng từng tệp CSS/JS) trước khi đề xuất phương án hoặc viết code.

================================================================================
BỐI CẢNH BÀN GIAO 100% — DỰ ÁN "HỌC VIỆN SOLO AI SYSTEMS ARCHITECT" (v{ver})
================================================================================
- Người dùng: Giáo viên Tiếng Anh THCS (TP.HCM), solo vibe coder (không chuyên code), dùng Laptop Windows i5-8250U / 12GB RAM + Điện thoại RAM yếu 2GB.
- Tính năng hiện có đủ 100%: 3 Bộ Sách (68 bài Full / 272 Quiz gồm Lõi 4 App 28 bài + Khóa 36 Bài + Cuốn #3 Thực Chiến NotebookLM A-Z Lazy-Load), 8 Trụ (M01..M08) -> 24 Cụm A-Z + 24 Bảng So Sánh 3 Dải + Sổ Tay Cụm, Tiêu Điểm 3 Bài, Ôn Quiz 5 Câu, Xưởng Sửa Prompt SSOT, Xưởng Đúc Sách Lai 2 Chế Độ (Web PDF.js + PC Local Bridge 127.0.0.1:8770 RapidOCR/.DOCX), Xưởng Đúc 2 Bộ Quy Trình Master A-Z (Vibe Code + Antigravity), Xuất NotebookLM/Word, Toàn Kho Offline & INGEST_KIT/.
- Quy trình deploy 1-Click của người dùng: Thả file `.zip` mới vào `_00_DROP_ZIP_HERE\\` -> nhấp đúp `2_CAP_NHAT_1_CLICK.bat`.

================================================================================
RÀO CHẮN KỸ THUẬT BẤT KHẢ XÂM PHẠM (ZERO-BREAKAGE LOCK)
================================================================================
1. Mọi tệp `.js`, `.css`, `.py`, `.gs` BẮT BUỘC <= 420 dòng/tệp (tách thêm `css/v3_responsive.css` nếu cần và khai báo ĐỦ trong cả `index.html` lẫn `sw.js`).
2. Chuẩn Mobile 2GB RAM & Bảo mật: 0 `backdrop-filter`, 0 `onclick=`, 0 `alert/confirm/prompt`, 100% nội dung động thoát HTML qua `esc()`, giữ kiến trúc Plugin `HVApp.registerModule`.
3. KHÔNG XÓA tính năng hay dữ liệu cũ; KHÔNG đụng `gas_backend/*.gs` trừ khi cần (luôn giữ nguyên link `/exec` & `STATE_MASTER_LIVE.json` < 400KB).
4. Trước khi xuất ZIP bàn giao: BẮT BUỘC chạy `python scripts/qa_v3_crossref.py` PASS 100% (trần 420L, cú pháp JS/PY, `index.html <-> sw.js` 100% khớp, 0 sự kiện mồ côi, phiên bản mới > v{ver}).

================================================================================
NHIỆM VỤ ĐẦU TIÊN — ĐÓNG VAI CHUYÊN GIA UX/UI ĐẠI TU GIAO DIỆN (v3.4.0)
================================================================================
Giải quyết dứt điểm 4 lỗi UX/UI thực tế trên bản v{ver}:
1. PC KHÔNG FULL MÀN HÌNH: Mở rộng `.shell` bung trọn chiều rộng PC (100% width thoáng đẹp, lưới 2-3 cột thông minh; bỏ cắt cụt `.acc-sub {{ max-width: 560px }}`).
2. CHỮ QUÁ BÉ: Nâng cỡ chữ gốc lên `16px` (`--fs-base: 16px`), tuyệt đối không dùng chữ dưới `13px` cho nội dung đọc / nút bấm (`card-title: 18px`, `ls-title: 15.5px`, `ls-goal / sub-txt: 14px`, `btn: 14px`, `prompt-pre: 14px`, `line-height: 1.62`).
3. MOBILE (360px-390px) BỊ CHỒNG CHÉO & TRÀN CHỮ:
   - Làm sạch `.topbar` Mobile: chỉ giữ Thương hiệu + Sync + 3 nút thiết yếu, KHÔNG nhồi 10 icon đè nhau trên 1 hàng 52px.
   - Gom các Xưởng (`🏆 Quy Trình A-Z`, `🏭 Đúc Sách`, `⚡ Ôn Quiz`, `🔬 Thẩm Định`) vào Thanh Công Cụ Nhanh phân vùng rõ ràng, dễ chạm (`min-height: 44px`).
   - Cho phép nút dài, tiêu đề bài, `.ls-top`, `.acc-head`, `.uni-cl-head` xuống dòng tự nhiên (`white-space: normal; overflow-wrap: anywhere;`), chống tràn ngang tuyệt đối (`overflow-x: clip`).
4. PHÂN VÙNG SECTION KHOA HỌC & TINH GỌN (60-30-10 Tonal Separation): Tách rõ Khu Điều Hành/Tiến Độ, Khu Tiêu Điểm 3 Bài, Khu Nội Dung Chính, màu định danh từng Sách hài hòa cả Sáng & Dark Mode.

=> Hãy chạy Python đọc FULL ZIP ngay, phân tích nhanh các điểm gãy thực tế rồi code xuất luôn gói **`HV_V3.4_UX_UI_PRO_FULLWIDTH_MOBILE.zip`** (tích lũy đủ v{ver} + vượt qua 100% QA) để tôi thả `_00_DROP_ZIP_HERE\\` bấm `2_CAP_NHAT_1_CLICK.bat` dùng ngay!
"""


def copy_clipboard_windows(txt_path: Path) -> bool:
    if os.name != "nt":
        return False
    try:
        ps = f"Set-Clipboard -Value ([System.IO.File]::ReadAllText('{str(txt_path)}', [System.Text.Encoding]::UTF8))"
        r = subprocess.run(["powershell", "-NoProfile", "-Command", ps], capture_output=True, text=True, timeout=10)
        return r.returncode == 0
    except Exception:
        return False


def prune_old_zips(keep: int = 3) -> None:
    zips = sorted(OUT_DIR.glob("HV_FULL_CODE_*.zip"), key=lambda p: p.stat().st_mtime, reverse=True)
    for old in zips[keep:]:
        try:
            old.unlink()
        except Exception:
            pass


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    ver, stage = read_app_version()
    stamp = time.strftime("%Y%m%d_%H%M%S")
    zip_name = f"HV_FULL_CODE_v{ver}_{stamp}.zip"
    zip_path = OUT_DIR / zip_name
    prompt_path = OUT_DIR / "00_SUPER_PROMPT_CHAT_MOI.txt"

    included, skipped = collect_files()
    manifest_lines = [
        f"# MANIFEST BAN GIAO FULL CODE - HOC VIEN SOLO ARCHITECT (v{ver})",
        f"- Thoi diem dong goi: {time.strftime('%Y-%m-%d %H:%M:%S')}",
        f"- Stage: {stage}",
        f"- Tong so tep dong goi: {len(included)} | Bo qua/Chan bao mat: {len(skipped)}",
        "",
        "## DANH SACH TEP MA NGUON:",
    ]
    total_lines = 0
    total_redacted = 0
    has_gas = any(r.startswith("gas_backend/") for r, _ in included)
    has_sync = any(r == "js/state_sync.js" for r, _ in included)

    tmp_zip = zip_path.with_suffix(".zip.tmp")
    with zipfile.ZipFile(tmp_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        for rel, fp in included:
            ext = fp.suffix.lower()
            if ext in TEXT_EXTS or fp.name in (".gitignore",):
                raw = fp.read_text(encoding="utf-8", errors="replace")
                clean, n_red = scrub_text(raw)
                total_redacted += n_red
                lns = len(clean.splitlines())
                total_lines += lns
                zf.writestr(rel, clean.encode("utf-8"))
                note = f" [REDACTED:{n_red}]" if n_red else ""
                manifest_lines.append(f"  - {rel} ({lns} lines | {len(clean.encode('utf-8'))} B){note}")
            else:
                zf.write(fp, arcname=rel)
                manifest_lines.append(f"  - {rel} (binary | {fp.stat().st_size} B)")
        if skipped:
            manifest_lines.extend(["", "## TEP DA CHAN BAO MAT / BO QUA RAC:"])
            manifest_lines.extend("  - " + s for s in skipped)
        zf.writestr("00_MANIFEST_FOR_AI.txt", ("\n".join(manifest_lines) + "\n").encode("utf-8"))

    os.replace(tmp_zip, zip_path)
    prune_old_zips(keep=3)

    sp_txt = build_super_prompt(zip_name, ver, len(included), total_lines, total_redacted, has_gas, has_sync)
    prompt_path.write_text(sp_txt, encoding="utf-8", newline="\r\n")
    copied = copy_clipboard_windows(prompt_path)

    sys.stdout.write("=" * 74 + "\n")
    sys.stdout.write(f"  [OK] DA DONG GOI FULL CODE SACH 100%: GUI_AI_CHAT_MOI\\{zip_name}\n")
    sys.stdout.write(f"  - Tong tep : {len(included)} tep (~{total_lines} dong) | Kich thuoc: {round(zip_path.stat().st_size / 1024, 1)} KB\n")
    sys.stdout.write(f"  - Bao mat  : Da chan {len(skipped)} file rac/bi mat | Tu che {total_redacted} chuoi key/ID\n")
    sys.stdout.write(f"  - Prompt   : GUI_AI_CHAT_MOI\\00_SUPER_PROMPT_CHAT_MOI.txt\n")
    sys.stdout.write(f"  - Clipboard: {'DA TU DONG COPY SAN (Chi viec Ctrl+V sang chat moi!)' if copied else 'Mo 00_SUPER_PROMPT_CHAT_MOI.txt de copy'}\n")
    sys.stdout.write("=" * 74 + "\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
