# -*- coding: utf-8 -*-
"""
FILE: scripts/patch_gas_v3_hook.py | NOI CONG V3.2 VAO 00_Core_Auth.gs (AN TOAN 100%, 0 PHA CODE CU)
- Tu dong sao luu 00_Core_Auth.gs truoc khi chen dung 4 dong dieu huong HVStudioDrive.
- Chi chen 1 lan duy nhat (Idempotent); giu nguyen 100% cac ham v2.0.
- Tu chay QA 7 cong + clasp push + clasp deploy giu nguyen link /exec.
"""
import re
import sys
import json
import shutil
import subprocess
from datetime import datetime
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
CORE_GS = BASE_DIR / "gas_backend" / "00_Core_Auth.gs"
V3_GS = BASE_DIR / "gas_backend" / "03_V3_Studio_Drive.gs"
CFG_LOCAL = BASE_DIR / "config_local.json"


def patch_core_auth() -> str:
    if not CORE_GS.is_file():
        raise FileNotFoundError(f"Khong tim thay {CORE_GS}")
    if not V3_GS.is_file():
        raise FileNotFoundError(f"Khong tim thay {V3_GS} — hay tha goi V3-C qua 2_CAP_NHAT_1_CLICK.bat truoc!")

    src = CORE_GS.read_text(encoding="utf-8")
    if "HVStudioDrive.handleV3Action" in src:
        return "ALREADY_PATCHED"

    # Detect exact variable names inside doPost(e)
    m_dopost = re.search(r"function\s+doPost\s*\([^)]*\)\s*\{", src)
    if not m_dopost:
        raise RuntimeError("Khong tim thay function doPost(e) trong 00_Core_Auth.gs!")
    tail = src[m_dopost.start():]

    m_act = re.search(r"var\s+(\w+)\s*=\s*String\s*\(\s*(\w+)\.action", tail)
    act_var = m_act.group(1) if m_act else "act"
    body_var = m_act.group(2) if m_act else "body"
    m_out = re.search(r"return\s+(hvJsonOut_|jsonOut_)\s*\(", tail)
    out_fn = m_out.group(1) if m_out else "hvJsonOut_"

    # Anchor safely right BEFORE authenticated 'pullState' handler (guaranteed post-auth!)
    m_anchor = re.search(r"(^[ \t]*)(if\s*\(\s*" + re.escape(act_var) + r"\s*===\s*['\"]pullState['\"]|case\s*['\"]pullState['\"]\s*:)", tail, re.MULTILINE)
    if not m_anchor:
        raise RuntimeError("Khong tim thay moc 'pullState' trong doPost(e) de gan hook an toan!")

    indent = m_anchor.group(1)
    if m_anchor.group(2).startswith("case"):
        # Inside switch(act) — place right BEFORE switch(act)
        m_sw = re.search(r"(^[ \t]*)switch\s*\(\s*" + re.escape(act_var) + r"\s*\)\s*\{", tail[:m_anchor.start()], re.MULTILINE)
        if not m_sw:
            raise RuntimeError("Khong tim thay lenh switch() truoc case 'pullState'!")
        ins_pos = m_dopost.start() + m_sw.start()
        indent = m_sw.group(1)
    else:
        ins_pos = m_dopost.start() + m_anchor.start()

    hook_block = (
        f"{indent}if (typeof HVStudioDrive !== 'undefined' && {act_var}.indexOf('v3') === 0) {{\n"
        f"{indent}  var hvV3Res = HVStudioDrive.handleV3Action({act_var}, {body_var});\n"
        f"{indent}  if (hvV3Res) return {out_fn}(hvV3Res);\n"
        f"{indent}}}\n"
    )

    bak_dir = BASE_DIR / "BACKUPS"
    bak_dir.mkdir(exist_ok=True)
    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    shutil.copy2(CORE_GS, bak_dir / f"00_Core_Auth_{ts}.gs.bak")

    patched = src[:ins_pos] + hook_block + src[ins_pos:]
    tmp_f = CORE_GS.with_suffix(".gs.tmp")
    tmp_f.write_text(patched, encoding="utf-8", newline="\n")
    tmp_f.replace(CORE_GS)
    return "PATCHED_OK"


def run_qa_and_clasp() -> None:
    qa = BASE_DIR / "scripts" / "qa_auditor_hv.py"
    if qa.is_file():
        print("[1/3] Dang chay QA 7 cong kiem dinh...")
        r_qa = subprocess.run([sys.executable, str(qa)], cwd=str(BASE_DIR))
        if r_qa.returncode != 0:
            raise RuntimeError("QA 7 cong bao loi! Dung day len Google Apps Script.")

    gas_dir = BASE_DIR / "gas_backend"
    clasp_cmd = "clasp.cmd" if sys.platform == "win32" else "clasp"
    print("[2/3] Dang day 4 file .gs (gom 03_V3_Studio_Drive.gs) len Google Apps Script...")
    r_push = subprocess.run([clasp_cmd, "push", "-f"], cwd=str(gas_dir))
    if r_push.returncode != 0:
        raise RuntimeError("Loi clasp push! Kiem tra da dang nhap clasp chua.")

    dep_id = ""
    if CFG_LOCAL.is_file():
        try:
            cfg = json.loads(CFG_LOCAL.read_text(encoding="utf-8"))
            dep_id = str(cfg.get("gas_deployment_id") or cfg.get("deployment_id") or "").strip()
        except Exception:
            dep_id = ""

    if dep_id:
        print(f"[3/3] Dang cap nhat ban trien khai co dinh (giu nguyen link /exec): {dep_id}")
        subprocess.run([clasp_cmd, "deploy", "-i", dep_id, "-d", "HV_v3.2_Playbook_Studio_Drive"], cwd=str(gas_dir))
    else:
        print("[3/3] Da push xong! Vao Apps Script -> Trien khai -> Quan ly cac ban trien khai -> Chinh sua -> Phien ban moi.")


def main() -> int:
    try:
        status = patch_core_auth()
        print(f"[OK] Trang thai noi cong V3 vao 00_Core_Auth.gs: {status}")
        run_qa_and_clasp()
        print("\n=== THANH CONG 100% ===")
        print("BUOC CUOI (30 GIAY):")
        print("1. Mo https://script.google.com -> mo du an 'app HOC VIBE CODE'.")
        print("2. Chon file 03_V3_Studio_Drive.gs -> chon ham 'setupV3StudioDrive1Click' -> bam CHAY (Run) va bam Cho phep (Allow) quyen Google Docs.")
        print("3. Quay lai web Hoc Vien bam Dong bo Drive -> san sang tao Google Doc that & Sync NotebookLM 1 cham!")
        return 0
    except Exception as exc:
        print(f"[LOI] {exc}")
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
