# -*- coding: utf-8 -*-
"""
BO CAP NHAT 1-CLICK CHUAN KY SU - HOC VIEN SOLO ARCHITECT (v1.0)
Mien nhiem 7 loi cu:
  1. Khoa chu ky PROJECT_SIGNATURE.json (chan 100% tha nham ZIP app khac)
  2. Token luu ngoai thu muc du an (%USERPROFILE%\.hoc_vien_4app_secrets.json)
  3. Clean-Room Sync de quy (khong bao gio sot thu muc con)
  4. QA Gate 7 chot tu dong truoc khi push (truot la DUNG AN TOAN)
  5. Backup nen ZIP gon (giu 10 ban, 0 phinh 144MB)
  6. SHA-256 skip clasp push khi chi cap nhat bai hoc trong data/
  7. Chay tren loi Git that (main / staging) san sang len Antigravity
"""
import os
import sys
import json
import shutil
import hashlib
import zipfile
import datetime
import subprocess
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR / "scripts"))
from logger_hv import get_hv_logger, inject_windows_paths, scrub_text
from qa_auditor_hv import run_qa_audit, EXPECTED_PROJECT_ID

LOG = get_hv_logger(BASE_DIR, "hv_deploy")
LOCAL_CFG_PATH = BASE_DIR / "config_local.json"
SECRETS_PATH = Path.home() / ".hoc_vien_4app_secrets.json"
DROP_DIR = BASE_DIR / "_00_DROP_ZIP_HERE"
ARCHIVE_DIR = BASE_DIR / "ARCHIVE_ZIPS"
BACKUP_DIR = BASE_DIR / "BACKUPS"
GAS_DIR = BASE_DIR / "gas_backend"
GAS_SHA_FILE = BASE_DIR / ".hv_last_gas_sha.txt"

SKIP_BACKUP_DIRS = {".git", "BACKUPS", "ARCHIVE_ZIPS", "_00_DROP_ZIP_HERE", "_GOI_AUDIT", "logs", "__pycache__", "node_modules", ".venv", "venv"}
PROTECTED_LOCAL_FILES = {"config_local.json", ".hv_last_gas_sha.txt", "gas_backend/.clasp.json"}

def load_json_safe(p: Path) -> dict:
    if p.is_file():
        try:
            return json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {}

def run_cmd(cmd, cwd=None, timeout=180, secrets=None, extra_env=None):
    inject_windows_paths()
    env = os.environ.copy()
    if extra_env:
        env.update(extra_env)
    res = subprocess.run(
        cmd, cwd=str(cwd) if cwd else None, shell=True, env=env,
        capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=timeout
    )
    return res.returncode, scrub_text(res.stdout.strip(), secrets), scrub_text(res.stderr.strip(), secrets)

def find_latest_zip():
    DROP_DIR.mkdir(exist_ok=True)
    zips = sorted([p for p in DROP_DIR.glob("*.zip") if p.is_file()], key=lambda x: x.stat().st_mtime, reverse=True)
    return zips[0] if zips else None

def detect_zip_prefix(names) -> str:
    clean = [n.replace("\\", "/").lstrip("/") for n in names if not n.endswith("/")]
    for n in clean:
        if n == "PROJECT_SIGNATURE.json":
            return ""
        if n.endswith("/PROJECT_SIGNATURE.json"):
            return n[:-len("PROJECT_SIGNATURE.json")]
    return "__MISSING_SIGNATURE__"

def validate_zip_signature(zip_path: Path):
    """CHOT CHAN SO 1: Chan 100% file ZIP khong phai cua HOC_VIEN_SOLO_ARCHITECT."""
    with zipfile.ZipFile(zip_path, "r") as zf:
        if zf.testzip() is not None:
            return False, "", "File ZIP bị hỏng dữ liệu (CRC error)."
        prefix = detect_zip_prefix(zf.namelist())
        if prefix == "__MISSING_SIGNATURE__":
            return False, "", (
                f"TỪ CHỐI GIẢI NÉN! File '{zip_path.name}' KHÔNG có PROJECT_SIGNATURE.json. "
                "Có thể bạn thả nhầm file ZIP của S16, VAM, MedFlow hoặc ELT!"
            )
        raw_sig = zf.read(prefix + "PROJECT_SIGNATURE.json").decode("utf-8", errors="ignore")
        sig = json.loads(raw_sig)
        pid = sig.get("project_id", "")
        if pid != EXPECTED_PROJECT_ID:
            return False, "", f"TỪ CHỐI GIẢI NÉN! Sai chữ ký dự án: '{pid}' != '{EXPECTED_PROJECT_ID}'!"
        return True, prefix, f"Khớp chữ ký {pid} (v{sig.get('version', '?')} - {sig.get('stage', '')})"

def create_compact_backup() -> Path:
    BACKUP_DIR.mkdir(exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
    bpath = BACKUP_DIR / f"backup_{stamp}.zip"
    count = 0
    with zipfile.ZipFile(bpath, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(BASE_DIR):
            dirs[:] = [d for d in dirs if d not in SKIP_BACKUP_DIRS]
            for fn in files:
                fp = Path(root) / fn
                rel = str(fp.relative_to(BASE_DIR)).replace("\\", "/")
                if fp.suffix.lower() in {".zip", ".log"}:
                    continue
                zf.write(fp, arcname=rel)
                count += 1
    snaps = sorted(BACKUP_DIR.glob("backup_*.zip"))
    while len(snaps) > 10:
        snaps.pop(0).unlink(missing_ok=True)
    LOG.info(f"[1/6 BACKUP] Đã sao lưu nén gọn: {bpath.name} ({count} file, {bpath.stat().st_size // 1024} KB)")
    return bpath

def extract_zip_cleanroom(zip_path: Path, prefix: str) -> dict:
    stats = {"updated": 0, "skipped_same": 0, "protected": 0}
    with zipfile.ZipFile(zip_path, "r") as zf:
        for info in zf.infolist():
            if info.is_dir():
                continue
            raw_name = info.filename.replace("\\", "/").lstrip("/")
            if prefix and not raw_name.startswith(prefix):
                continue
            rel = raw_name[len(prefix):] if prefix else raw_name
            if not rel or ".." in rel.split("/"):
                continue
            if rel in PROTECTED_LOCAL_FILES or rel.startswith(".git/"):
                stats["protected"] += 1
                continue
            data = zf.read(info)
            dest = BASE_DIR / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            if dest.is_file() and dest.read_bytes() == data:
                stats["skipped_same"] += 1
                continue
            dest.write_bytes(data)
            stats["updated"] += 1
    LOG.info(f"[2/6 UNZIP] Cập nhật: {stats['updated']} file | Giữ nguyên: {stats['skipped_same']} | Bảo vệ config: {stats['protected']}")
    return stats

def compute_gas_sha() -> str:
    h = hashlib.sha256()
    if not GAS_DIR.is_dir():
        return ""
    for fp in sorted(GAS_DIR.rglob("*")):
        if fp.is_file() and fp.suffix.lower() in {".gs", ".json"} and fp.name != ".clasp.json":
            rel = str(fp.relative_to(GAS_DIR)).replace("\\", "/")
            h.update(rel.encode("utf-8"))
            h.update(fp.read_bytes())
    return h.hexdigest()

def deploy_git_vercel(cfg: dict, token: str, msg: str) -> bool:
    branch = cfg.get("git_branch", "main")
    remote = cfg.get("git_remote_url", "")
    if not (BASE_DIR / ".git").is_dir():
        LOG.warning("[4/6 GIT] Chưa khởi tạo .git. Hãy chạy 1_CAI_DAT_LAN_DAU.bat trước.")
        return False
    run_cmd("git add -A", cwd=BASE_DIR)
    _, st_out, _ = run_cmd("git status --porcelain", cwd=BASE_DIR)
    if st_out.strip():
        rc_c, c_out, c_err = run_cmd(f'git commit -m "{msg}"', cwd=BASE_DIR)
        if rc_c != 0 and "nothing to commit" not in (c_out + c_err).lower():
            raise RuntimeError(f"Lỗi git commit: {c_err or c_out}")
    else:
        LOG.info("[4/6 GIT] Không có thay đổi mới cần commit.")

    if not remote:
        LOG.info("[4/6 GIT] Chưa cấu hình git_remote_url -> bỏ qua push.")
        return True
    if token and remote.startswith("https://") and "@" not in remote:
        target = remote.replace("https://", f"https://x-access-token:{token}@", 1)
        cmd = f'git -c credential.helper= -c core.askPass= push "{target}" {branch}'
        env_ex = {"GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never"}
    else:
        cmd = f"git push origin {branch}"
        env_ex = None

    rc_p, p_out, p_err = run_cmd(cmd, cwd=BASE_DIR, secrets=[token], extra_env=env_ex)
    if rc_p != 0:
        raise RuntimeError(f"Lỗi đẩy GitHub: {p_err or p_out}")
    LOG.info(f"[4/6 GIT+VERCEL] Đẩy thành công lên nhánh '{branch}'! Vercel sẽ tự cập nhật sau ~30 giây.")
    return True

def deploy_gas_smart(cfg: dict, note: str, force: bool = False) -> bool:
    if not cfg.get("enable_gas_deploy") or not cfg.get("gas_script_id"):
        LOG.info("[5/6 GAS] Chưa cấu hình gas_script_id -> bỏ qua đẩy Apps Script.")
        return True
    cur_sha = compute_gas_sha()
    old_sha = GAS_SHA_FILE.read_text(encoding="utf-8").strip() if GAS_SHA_FILE.is_file() else ""
    if not force and cur_sha and cur_sha == old_sha:
        LOG.info("[5/6 GAS] 3 file Backend không đổi (khớp SHA-256) -> Bỏ qua clasp push (tiết kiệm ~20s)!")
        return True

    (GAS_DIR / ".clasp.json").write_text(
        json.dumps({"scriptId": cfg["gas_script_id"], "rootDir": str(GAS_DIR)}, indent=2), encoding="utf-8"
    )
    LOG.info("[5/6 GAS] Phát hiện thay đổi Backend -> Đang chạy clasp push --force...")
    rc, out, err = run_cmd("clasp push --force", cwd=GAS_DIR, timeout=90)
    if rc != 0:
        raise RuntimeError(f"Lỗi clasp push: {err or out}")
    dep_id = cfg.get("gas_deployment_id", "").strip()
    if dep_id:
        dc, dout, derr = run_cmd(f'clasp deploy -i "{dep_id}" -d "{note}"', cwd=GAS_DIR, timeout=60)
        if dc != 0:
            raise RuntimeError(f"Lỗi clasp deploy: {derr or dout}")
        LOG.info("[5/6 GAS] Đã cập nhật đúng Deployment ID cố định (giữ nguyên link /exec)!")
    GAS_SHA_FILE.write_text(cur_sha, encoding="utf-8")
    return True

def health_check(label: str, url: str) -> None:
    if not url:
        return
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "HV-HealthCheck/1.0"})
        with urllib.request.urlopen(req, timeout=12) as resp:
            LOG.info(f"[6/6 HEALTH] {label}: HTTP {resp.status} OK")
    except Exception as e:
        LOG.warning(f"[6/6 HEALTH] {label}: Chưa phản hồi ngay ({e})")

def restore_from_zip(bzip: Path) -> int:
    count = 0
    with zipfile.ZipFile(bzip, "r") as zf:
        for info in zf.infolist():
            if info.is_dir():
                continue
            rel = info.filename.replace("\\", "/").lstrip("/")
            if rel in PROTECTED_LOCAL_FILES or ".." in rel.split("/"):
                continue
            dest = BASE_DIR / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(zf.read(info))
            count += 1
    return count

def cmd_deploy() -> int:
    cfg = load_json_safe(LOCAL_CFG_PATH)
    sec = load_json_safe(SECRETS_PATH)
    zip_path = find_latest_zip()

    if zip_path:
        ok_sig, prefix, sig_msg = validate_zip_signature(zip_path)
        if not ok_sig:
            LOG.error(sig_msg)
            return 2
        LOG.info(f"[CHU KY OK] {sig_msg}")
        backup_zip = create_compact_backup()
        extract_zip_cleanroom(zip_path, prefix)
    else:
        LOG.info("Không có ZIP mới trong _00_DROP_ZIP_HERE -> Kiểm định & đồng bộ mã nguồn hiện tại.")
        backup_zip = create_compact_backup()

    errors, warnings, counts = run_qa_audit(BASE_DIR)
    for w in warnings:
        LOG.warning(w)
    if errors:
        LOG.error(f"[3/6 QA GATE THAT BAI] Phát hiện {len(errors)} lỗi -> TỰ ĐỘNG HOÀN NGUYÊN TỪ {backup_zip.name}!")
        for e in errors:
            LOG.error("  - " + e)
        restore_from_zip(backup_zip)
        return 3
    LOG.info(f"[3/6 QA PASS] 7/7 chốt kiểm định ĐẠT ({counts['js_gs']} JS/GS, {counts['py']} PY, {counts['json']} JSON).")

    stamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    label = f"Update {zip_path.name} ({stamp})" if zip_path else f"Sync {stamp}"
    deploy_git_vercel(cfg, sec.get("git_pat_token", ""), label)
    deploy_gas_smart(cfg, label, force=False)

    if zip_path:
        ARCHIVE_DIR.mkdir(exist_ok=True)
        dst = ARCHIVE_DIR / f"{datetime.datetime.now().strftime('%Y%m%d_%H%M%S')}_{zip_path.name}"
        shutil.move(str(zip_path), str(dst))
        LOG.info(f"[LUU TRU] Đã chuyển ZIP sang ARCHIVE_ZIPS/{dst.name}")

    health_check("Vercel Web App", cfg.get("vercel_live_url", ""))
    gas_u = cfg.get("gas_exec_url", "")
    if gas_u:
        health_check("Apps Script /exec", gas_u + ("&action=ping" if "?" in gas_u else "?action=ping"))
    LOG.info("=== HOÀN TẤT CẬP NHẬT 1-CLICK 100% ===")
    return 0

def cmd_rollback() -> int:
    snaps = sorted(BACKUP_DIR.glob("backup_*.zip"))
    if not snaps:
        LOG.error("Chưa có bản sao lưu nào trong BACKUPS/.")
        return 1
    latest = snaps[-1]
    cnt = restore_from_zip(latest)
    LOG.info(f"[ROLLBACK] Đã khôi phục {cnt} file từ {latest.name}.")
    cfg = load_json_safe(LOCAL_CFG_PATH)
    sec = load_json_safe(SECRETS_PATH)
    stamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    deploy_git_vercel(cfg, sec.get("git_pat_token", ""), f"Rollback to {latest.name} ({stamp})")
    deploy_gas_smart(cfg, f"Rollback {latest.name}", force=True)
    return 0

def cmd_pack_audit() -> int:
    out_dir = BASE_DIR / "_GOI_AUDIT"
    out_dir.mkdir(exist_ok=True)
    stamp = datetime.datetime.now().strftime("%Y%m%d_%H%M")
    out_zip = out_dir / f"HOC_VIEN_AUDIT_SACH_{stamp}.zip"
    count = 0
    with zipfile.ZipFile(out_zip, "w", zipfile.ZIP_DEFLATED) as zf:
        for root, dirs, files in os.walk(BASE_DIR):
            dirs[:] = [d for d in dirs if d not in SKIP_BACKUP_DIRS]
            for fn in sorted(files):
                fp = Path(root) / fn
                rel = str(fp.relative_to(BASE_DIR)).replace("\\", "/")
                if rel in PROTECTED_LOCAL_FILES or fp.suffix.lower() not in {".html", ".css", ".js", ".gs", ".py", ".bat", ".json", ".md", ".txt"}:
                    continue
                clean = scrub_text(fp.read_text(encoding="utf-8", errors="ignore"))
                zf.writestr(rel, clean.encode("utf-8"))
                count += 1
    LOG.info(f"[AUDIT PACK] Đã xuất gói sạch ({count} file, 0 bí mật) tại: {out_zip}")
    return 0

if __name__ == "__main__":
    mode = sys.argv[1].lower() if len(sys.argv) > 1 else "deploy"
    try:
        if mode == "deploy":
            rc = cmd_deploy()
        elif mode == "rollback":
            rc = cmd_rollback()
        elif mode == "pack_audit":
            rc = cmd_pack_audit()
        else:
            LOG.error("Lệnh không hợp lệ. Dùng: deploy | rollback | pack_audit")
            rc = 1
        sys.exit(rc)
    except Exception as exc:
        LOG.exception(f"Dừng an toàn do lỗi: {exc}")
        sys.exit(1)
