# -*- coding: utf-8 -*-
"""
TRINH CAI DAT 1-CLICK LAN DAU - HOC VIEN SOLO ARCHITECT (v2.0.0 ALL-IN-ONE)
- Tu kiem tra Git / Node / Clasp
- Luu bi mat (GitHub Token) TAI THU MUC NGOAI DU AN: %USERPROFILE%\.hoc_vien_4app_secrets.json
- Khoi tao Git cuc bo (nhanh main + staging) + Chay QA Gate 7 Cong + Tu day len GitHub ngay lan dau!
- Ket noi Apps Script (clasp) & khoa co dinh Deployment ID (/exec khong bao gio doi)
"""
import os
import sys
import json
import subprocess
import webbrowser
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR / "scripts"))
from logger_hv import get_hv_logger, inject_windows_paths, scrub_text
from qa_auditor_hv import run_qa_audit

LOG = get_hv_logger(BASE_DIR, "hv_setup")
LOCAL_CFG_PATH = BASE_DIR / "config_local.json"
SECRETS_PATH = Path.home() / ".hoc_vien_4app_secrets.json"

LINKS = {
    "github_new": "https://github.com/new",
    "github_pat": "https://github.com/settings/tokens/new?scopes=repo&description=HOC_VIEN_SOLO_ARCHITECT_1CLICK",
    "gas_api_on": "https://script.google.com/home/usersettings",
    "gas_home": "https://script.google.com/home/projects",
    "vercel_new": "https://vercel.com/new",
}

def run_cmd(cmd, cwd=None, timeout=180, secrets=None, extra_env=None):
    inject_windows_paths()
    env = os.environ.copy()
    if extra_env:
        env.update(extra_env)
    try:
        res = subprocess.run(
            cmd, cwd=str(cwd) if cwd else None, shell=True, env=env,
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=timeout
        )
        return res.returncode, scrub_text(res.stdout.strip(), secrets), scrub_text(res.stderr.strip(), secrets)
    except subprocess.TimeoutExpired:
        return 124, "", "Lệnh chạy quá thời gian chờ."
    except Exception as e:
        return 1, "", scrub_text(str(e), secrets)

def load_json_safe(p: Path) -> dict:
    if p.is_file():
        try:
            return json.loads(p.read_text(encoding="utf-8"))
        except Exception:
            pass
    return {}

def save_json_safe(p: Path, data: dict) -> None:
    p.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

def prompt_val(label: str, default_val: str = "", hint_link: str = "") -> str:
    if hint_link:
        print(f"  Link mở nhanh: {hint_link}")
    tag = f" [Đang có: {default_val} -> Enter để giữ]" if default_val else " [Nhập hoặc Enter để bỏ qua]"
    ans = input(f"{label}{tag}\n  > ").strip()
    return ans if ans else default_val

def normalize_gh_url(url: str) -> str:
    u = str(url or "").strip().rstrip("/")
    if u and "/" in u and not u.startswith("http"):
        u = "https://github.com/" + u.lstrip("/")
    if u.startswith("https://github.com/") and not u.endswith(".git"):
        u += ".git"
    return u

def check_tools() -> dict:
    LOG.info("=== BƯỚC 1/5: KIỂM TRA CÔNG CỤ NỀN (GIT / NODE / CLASP) ===")
    inject_windows_paths()
    st = {}
    for tool in ("git", "node", "npm", "clasp"):
        rc, out, _ = run_cmd(f"{tool} --version", timeout=20)
        st[tool] = (rc == 0)
        ver = out.splitlines()[0] if (rc == 0 and out) else "CHƯA CÀI"
        LOG.info(f"  [{'OK' if st[tool] else 'THIEU'}] {tool.upper()}: {ver}")
    if not st["clasp"] and st["npm"]:
        LOG.info("  -> Đang tự động cài @google/clasp...")
        rc, _, err = run_cmd("npm install -g @google/clasp", timeout=180)
        inject_windows_paths()
        rc2, out2, _ = run_cmd("clasp --version", timeout=20)
        st["clasp"] = (rc2 == 0)
        if st["clasp"]:
            LOG.info(f"  [OK] Đã cài xong CLASP: {out2.splitlines()[0]}")
        else:
            LOG.warning(f"  Không cài được clasp: {err}")
    return st

def pick_clasp_script(current_id: str) -> str:
    rc, out, _ = run_cmd("clasp list", timeout=30)
    if rc != 0 or not out:
        return "__CREATE_NEW__" if not current_id else current_id
    items = []
    for ln in out.splitlines():
        if "https://script.google.com/d/" in ln:
            parts = ln.split(" - ")
            title = parts[0].strip()
            sid = parts[-1].split("/d/")[1].split("/")[0].strip()
            items.append((title, sid))
    if not items:
        return "__CREATE_NEW__" if not current_id else current_id
    print("\n  Danh sách dự án Google Apps Script trong tài khoản của bạn:")
    for i, (t, sid) in enumerate(items[:20], 1):
        print(f"    {i}. {t}  ({sid})")
    p = input(f"  Gõ 'NEW' để tạo dự án mới tinh, chọn số (1-{min(20, len(items))}), hoặc Enter giữ [{current_id or 'NEW'}]: ").strip()
    if p.upper() == "NEW" or (not p and not current_id):
        return "__CREATE_NEW__"
    if p.isdigit() and 1 <= int(p) <= min(20, len(items)):
        return items[int(p) - 1][1]
    return p if p else current_id

def pick_clasp_deployment(gas_dir: Path, current_dep: str) -> str:
    rc, out, _ = run_cmd("clasp deployments", cwd=gas_dir, timeout=30)
    if rc != 0 or not out:
        return current_dep
    deps = []
    for ln in out.splitlines():
        s = ln.strip()
        if s.startswith("- "):
            toks = s[2:].split()
            if toks and toks[0].startswith("AKfy"):
                deps.append((toks[0], s[2:]))
    if not deps:
        return current_dep
    print("\n  Danh sách Deployment ID hiện có:")
    for i, (_, desc) in enumerate(deps, 1):
        print(f"    {i}. {desc}")
    p = input(f"  Chọn số (1-{len(deps)}) khóa cố định /exec, hoặc Enter giữ [{current_dep}]: ").strip()
    if p.isdigit() and 1 <= int(p) <= len(deps):
        return deps[int(p) - 1][0]
    return p if p else current_dep

def setup_and_push_git(cfg: dict, token: str) -> None:
    LOG.info("=== BƯỚC 3/5: KHỞI TẠO GIT THẬT (MAIN + STAGING) & ĐẨY BẢN V2.0 LÊN GITHUB ===")
    branch = cfg.get("git_branch", "main")
    remote = cfg.get("git_remote_url", "")
    if not (BASE_DIR / ".git").is_dir():
        run_cmd("git init", cwd=BASE_DIR)
        run_cmd(f"git branch -M {branch}", cwd=BASE_DIR)
    rc_u, u_out, _ = run_cmd("git config user.name", cwd=BASE_DIR)
    if rc_u != 0 or not u_out:
        run_cmd('git config user.name "Mr. Tien Solo Architect"', cwd=BASE_DIR)
    rc_e, e_out, _ = run_cmd("git config user.email", cwd=BASE_DIR)
    if rc_e != 0 or not e_out:
        run_cmd('git config user.email "baigiaidenroi@local.dev"', cwd=BASE_DIR)
    if remote:
        rc_r, _, _ = run_cmd("git remote get-url origin", cwd=BASE_DIR)
        if rc_r == 0:
            run_cmd(f'git remote set-url origin "{remote}"', cwd=BASE_DIR)
        else:
            run_cmd(f'git remote add origin "{remote}"', cwd=BASE_DIR)

    errs, _, _ = run_qa_audit(BASE_DIR)
    if errs:
        LOG.error(f"  QA Gate phát hiện {len(errs)} lỗi -> dừng push để bảo vệ repo!")
        for e in errs:
            LOG.error("   - " + e)
        return

    run_cmd("git add -A", cwd=BASE_DIR)
    _, st_out, _ = run_cmd("git status --porcelain", cwd=BASE_DIR)
    if st_out.strip():
        run_cmd('git commit -m "Khoi tao Hoc Vien Solo Architect v2.0.0 Full 28 Units"', cwd=BASE_DIR)
    run_cmd("git branch -f staging", cwd=BASE_DIR)

    if remote and token:
        LOG.info(f"  -> Đang đẩy toàn bộ mã nguồn v2.0.0 lên GitHub ({branch} & staging)...")
        target = remote.replace("https://", f"https://x-access-token:{token}@", 1) if remote.startswith("https://") else remote
        env_ex = {"GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never"}
        rc_p, pout, perr = run_cmd(f'git -c credential.helper= -c core.askPass= push -u "{target}" {branch}', cwd=BASE_DIR, secrets=[token], extra_env=env_ex)
        if rc_p == 0:
            LOG.info(f"  [OK] Đã đẩy thành công lên GitHub nhánh '{branch}'!")
            run_cmd(f'git -c credential.helper= -c core.askPass= push "{target}" staging', cwd=BASE_DIR, secrets=[token], extra_env=env_ex)
        else:
            LOG.warning(f"  Chưa đẩy được lên GitHub ({perr or pout}). Hãy kiểm tra đã bấm Create Repository trên GitHub chưa rồi chạy lại 2_CAP_NHAT_1_CLICK.bat!")

def main():
    st = check_tools()
    cfg = load_json_safe(LOCAL_CFG_PATH)
    sec = load_json_safe(SECRETS_PATH)

    print("\n=== BƯỚC 2/5: KẾT NỐI GITHUB & VERCEL (TOKEN CẤT KÍN NGOÀI THƯ MỤC CODE) ===")
    cfg.setdefault("project_id", "HOC_VIEN_SOLO_ARCHITECT")
    cfg["git_remote_url"] = normalize_gh_url(prompt_val(
        "1. Link Repo GitHub mới của Học Viện (tạo repo trống trước tại link trên, VD: baigiaidenroi-com/hoc-vien-4-app)",
        cfg.get("git_remote_url", "https://github.com/baigiaidenroi-com/hoc-vien-4-app.git"),
        LINKS["github_new"]
    ))
    cfg["git_branch"] = prompt_val("2. Nhánh Git chính", cfg.get("git_branch", "main"))
    cfg["vercel_live_url"] = prompt_val("3. Link Web Vercel (Enter bỏ qua nếu chưa nối Vercel)", cfg.get("vercel_live_url", ""), LINKS["vercel_new"])

    has_tok = bool(sec.get("git_pat_token"))
    tok_hint = "ĐÃ LƯU KÍN (Enter để giữ nguyên)" if has_tok else ""
    if not has_tok:
        op = input("  Mở trang tạo GitHub Token (quyền repo) trên trình duyệt? (Y/N) [N]: ").strip().lower()
        if op == "y":
            try:
                webbrowser.open(LINKS["github_pat"])
            except Exception:
                pass
    new_tok = prompt_val("4. GitHub PAT Token (ghp_... — cất kín tại thư mục User, 0 nằm trong code)", tok_hint)
    if new_tok and new_tok != tok_hint:
        sec["git_pat_token"] = new_tok.strip()
        save_json_safe(SECRETS_PATH, sec)
        LOG.info(f"  [BAO MAT] Đã cất kín GitHub Token tại: {SECRETS_PATH}")

    if st.get("git"):
        setup_and_push_git(cfg, sec.get("git_pat_token", ""))

    print("\n=== BƯỚC 4/5: KẾT NỐI GOOGLE APPS SCRIPT (CLASP) ===")
    gas_dir = BASE_DIR / "gas_backend"
    gas_dir.mkdir(exist_ok=True)
    cfg["enable_gas_deploy"] = True

    if st.get("clasp"):
        op_api = input(f"  Cần bật Google Apps Script API 1 lần ({LINKS['gas_api_on']}). Mở trình duyệt? (Y/N) [N]: ").strip().lower()
        if op_api == "y":
            try:
                webbrowser.open(LINKS["gas_api_on"])
            except Exception:
                pass
            input("  Bật ON xong nhấn Enter để tiếp tục...")

        lc, _, _ = run_cmd("clasp list", timeout=20)
        if lc != 0:
            LOG.info("  Đang mở trình duyệt đăng nhập Google Clasp (chỉ 1 lần)...")
            subprocess.run("clasp login", shell=True)

        picked_id = pick_clasp_script(cfg.get("gas_script_id", ""))
        if picked_id == "__CREATE_NEW__":
            LOG.info("  Đang tự tạo dự án Google Apps Script mới tên 'HOC_VIEN_SOLO_ARCHITECT_API'...")
            cc, cout, cerr = run_cmd('clasp create --type standalone --title "HOC_VIEN_SOLO_ARCHITECT_API"', cwd=gas_dir, timeout=60)
            clasp_f = gas_dir / ".clasp.json"
            if cc == 0 and clasp_f.is_file():
                picked_id = load_json_safe(clasp_f).get("scriptId", "")
                LOG.info(f"  [OK] Đã tạo mới Script ID: {picked_id}")
            else:
                LOG.error(f"  Không tạo được dự án Apps Script: {cerr or cout}")
                picked_id = ""
        cfg["gas_script_id"] = picked_id

        if cfg.get("gas_script_id"):
            save_json_safe(gas_dir / ".clasp.json", {"scriptId": cfg["gas_script_id"], "rootDir": str(gas_dir)})
            LOG.info("  -> Đang đẩy 3 file Backend (.gs) lên Google Apps Script...")
            pc, pout, perr = run_cmd("clasp push --force", cwd=gas_dir, timeout=90)
            if pc == 0:
                LOG.info("  [OK] Đã đẩy 3 file .gs thành công!")
                dep_id = pick_clasp_deployment(gas_dir, cfg.get("gas_deployment_id", ""))
                if not dep_id:
                    LOG.info("  -> Tạo bản triển khai Web App đầu tiên...")
                    dc, dout, derr = run_cmd('clasp deploy -d "HV_v2.0_Full_Init"', cwd=gas_dir, timeout=60)
                    if dc == 0:
                        for tok in dout.split():
                            if tok.startswith("AKfy"):
                                dep_id = tok.strip()
                                break
                        LOG.info(f"  [OK] Đã tạo Deployment ID cố định: {dep_id}")
                cfg["gas_deployment_id"] = dep_id
                if dep_id:
                    cfg["gas_exec_url"] = f"https://script.google.com/macros/s/{dep_id}/exec"
                    LOG.info(f"  [LINK /exec CO DINH] {cfg['gas_exec_url']}")
            else:
                LOG.error(f"  Lỗi clasp push: {perr or pout}")

    save_json_safe(LOCAL_CFG_PATH, cfg)
    (BASE_DIR / "_00_DROP_ZIP_HERE").mkdir(exist_ok=True)
    (BASE_DIR / "ARCHIVE_ZIPS").mkdir(exist_ok=True)
    (BASE_DIR / "BACKUPS").mkdir(exist_ok=True)

    print("\n=== BƯỚC 5/5: HOÀN TẤT CÀI ĐẶT ALL-IN-ONE V2.0.0 ===")
    LOG.info(f"Cấu hình đã lưu sạch tại: {LOCAL_CFG_PATH} (0 bí mật!)")
    print("\n3 THAO TÁC CUỐI (60 GIÂY) ĐỂ LÊN SÓNG PC + ĐIỆN THOẠI:")
    print("  1. Mở https://script.google.com -> mở dự án 'HOC_VIEN_SOLO_ARCHITECT_API' -> chọn hàm 'setupHocVien1Click' -> bấm Run (cấp quyền để tự mọc cây thư mục Drive 00_HOC_VIEN_SOLO_ARCHITECT).")
    print("  2. Bấm Triển khai -> Quản lý các bản triển khai -> kiểm tra quyền truy cập là 'Bất kỳ ai' -> Copy link /exec.")
    print("  3. Vào https://vercel.com/new -> Import repo 'hoc-vien-4-app' -> bấm Deploy -> Mở web -> bấm biểu tượng ⚙️ dán link /exec & đặt Mã PIN!")

if __name__ == "__main__":
    try:
        main()
        sys.exit(0)
    except KeyboardInterrupt:
        LOG.info("Người dùng đã hủy cài đặt.")
        sys.exit(1)
    except Exception as e:
        LOG.exception(f"Lỗi không mong muốn: {e}")
        sys.exit(1)
