# FILE: pc_book_bridge/bridge_server.py | SERVER CUC BO 127.0.0.1:8770 + PNA + TOKEN + BACKGROUND JOBS (v3.2.5)
import argparse
import json
import logging
import os
import re
import secrets
import sys
import tempfile
import threading
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from logging.handlers import RotatingFileHandler
from pathlib import Path
from typing import Dict

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from pc_book_bridge import doc_triage_ocr, ocr_engine

HOST = "127.0.0.1"
PORT = 8770
DEFAULT_WEB_URL = "https://app-hoc-vibe-code.vercel.app/"
INPUT_DIR = (ROOT_DIR / "_01_SACH_CHO_DUC").resolve()
BRIDGE_DIR = (ROOT_DIR / "pc_book_bridge").resolve()
STATE_DIR = BRIDGE_DIR / "state"
OUTPUT_DIR = BRIDGE_DIR / "output"
LOG_DIR = BRIDGE_DIR / "logs"
SESSION_FILE = Path(tempfile.gettempdir()) / "hv_bridge_session.json"

SESSION_TOKEN = secrets.token_urlsafe(24)
JOBS_LOCK = threading.Lock()
JOBS: Dict[str, Dict] = {}


def setup_logging() -> logging.Logger:
    LOG_DIR.mkdir(parents=True, exist_ok=True)
    logger = logging.getLogger("hv_bridge")
    logger.setLevel(logging.INFO)
    if not logger.handlers:
        fh = RotatingFileHandler(LOG_DIR / "bridge.log", maxBytes=1_000_000, backupCount=3, encoding="utf-8")
        fh.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
        ch = logging.StreamHandler(sys.stdout)
        ch.setFormatter(logging.Formatter("[%(levelname)s] %(message)s"))
        logger.addHandler(fh)
        logger.addHandler(ch)
    return logger


LOG = setup_logging()


def is_allowed_origin(origin: str) -> bool:
    if not origin:
        return True
    o = origin.strip().lower()
    if o.startswith("http://127.0.0.1") or o.startswith("http://localhost"):
        return True
    if re.match(r"^https://[a-z0-9-]+\.vercel\.app$", o):
        return True
    if re.match(r"^https://[a-z0-9-]+\.github\.io$", o):
        return True
    return False


def safe_input_file(file_name: str) -> Path:
    if not file_name or "/" in file_name or "\\" in file_name or ".." in file_name:
        raise ValueError("Tên file không hợp lệ!")
    candidate = (INPUT_DIR / file_name).resolve()
    try:
        inside = candidate.is_relative_to(INPUT_DIR)
    except AttributeError:
        inside = str(candidate).startswith(str(INPUT_DIR) + os.sep)
    if not inside or not candidate.is_file():
        raise ValueError("Không tìm thấy file trong thư mục an toàn _01_SACH_CHO_DUC!")
    if candidate.suffix.lower() not in (".pdf", ".docx"):
        raise ValueError("Chỉ hỗ trợ file .pdf hoặc .docx!")
    return candidate


def list_input_files():
    INPUT_DIR.mkdir(parents=True, exist_ok=True)
    out = []
    for fp in sorted(INPUT_DIR.iterdir(), key=lambda p: p.stat().st_mtime if p.is_file() else 0, reverse=True):
        if fp.is_file() and fp.suffix.lower() in (".pdf", ".docx"):
            st = fp.stat()
            out.append({
                "name": fp.name, "ext": fp.suffix.lower().lstrip("."),
                "sizeKb": round(st.st_size / 1024.0, 1),
                "mtime": int(st.st_mtime * 1000),
            })
    return out


def _run_job_thread(job_id: str, file_path: Path, book_id: str, title: str, max_chars: int, enable_ocr: bool) -> None:
    png_dir = OUTPUT_DIR / job_id / "png"

    def on_prog(cur_p: int, tot_p: int, msg: str):
        with JOBS_LOCK:
            if job_id in JOBS:
                JOBS[job_id]["current"] = cur_p
                JOBS[job_id]["total"] = tot_p
                JOBS[job_id]["message"] = msg

    try:
        payload = doc_triage_ocr.process_document_job(
            file_path=file_path, job_id=job_id, book_id=book_id, title=title,
            max_chars=max_chars, enable_ocr=enable_ocr,
            state_dir=STATE_DIR, png_dir=png_dir, progress_cb=on_prog,
        )
        with JOBS_LOCK:
            JOBS[job_id]["status"] = "done"
            JOBS[job_id]["message"] = f"Hoàn tất {payload['totalPages']} trang -> {len(payload['batches'])} mẻ!"
            JOBS[job_id]["project"] = payload
        LOG.info("Job %s completed: %s (%d batches)", job_id, file_path.name, len(payload["batches"]))
    except Exception as exc:
        LOG.exception("Job %s failed", job_id)
        with JOBS_LOCK:
            JOBS[job_id]["status"] = "error"
            JOBS[job_id]["error"] = str(exc)
            JOBS[job_id]["message"] = f"Lỗi: {exc}"


class BridgeHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        LOG.info("%s - %s", self.address_string(), fmt % args)

    def _send_cors(self):
        origin = self.headers.get("Origin", "")
        if origin and is_allowed_origin(origin):
            self.send_header("Access-Control-Allow-Origin", origin)
        else:
            self.send_header("Access-Control-Allow-Origin", DEFAULT_WEB_URL.rstrip("/"))
        self.send_header("Vary", "Origin")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-HV-Bridge-Token")

    def _send_json(self, code: int, data: Dict):
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self._send_cors()
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _check_auth(self) -> bool:
        origin = self.headers.get("Origin", "")
        if origin and not is_allowed_origin(origin):
            self._send_json(403, {"ok": False, "error": "Origin không được phép."})
            return False
        tok = (self.headers.get("X-HV-Bridge-Token") or "").strip()
        if not tok or not secrets.compare_digest(tok, SESSION_TOKEN):
            self._send_json(401, {"ok": False, "error": "Thiếu hoặc sai mã phiên PC Bridge. Hãy mở lại qua 4_MO_BRIDGE_DUC_SACH.bat!"})
            return False
        return True

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/health":
            caps = ocr_engine.get_capabilities()
            self._send_json(200, {
                "ok": True, "version": "3.2.5", "host": HOST, "port": PORT,
                "pythonVer": f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro}",
                "caps": caps, "inputDir": str(INPUT_DIR),
            })
            return

        if not self._check_auth():
            return

        if path == "/api/files":
            self._send_json(200, {"ok": True, "inputDir": str(INPUT_DIR), "files": list_input_files()})
            return

        if path == "/api/jobs":
            with JOBS_LOCK:
                brief = [
                    {k: v for k, v in j.items() if k != "project"}
                    for j in sorted(JOBS.values(), key=lambda x: x["createdAt"], reverse=True)[:15]
                ]
            self._send_json(200, {"ok": True, "jobs": brief})
            return

        m_job = re.match(r"^/api/jobs/([A-Za-z0-9_-]+)$", path)
        if m_job:
            jid = m_job.group(1)
            with JOBS_LOCK:
                job = JOBS.get(jid)
            if not job:
                self._send_json(404, {"ok": False, "error": "Không tìm thấy Job " + jid})
                return
            self._send_json(200, {"ok": True, "job": job})
            return

        m_png = re.match(r"^/api/jobs/([A-Za-z0-9_-]+)/png/(\d+)$", path)
        if m_png:
            jid, pno = m_png.group(1), int(m_png.group(2))
            png_path = (OUTPUT_DIR / jid / "png" / f"p{pno}.png").resolve()
            if not png_path.is_file():
                self._send_json(404, {"ok": False, "error": f"Không có ảnh PNG trang {pno}."})
                return
            raw = png_path.read_bytes()
            self.send_response(200)
            self._send_cors()
            self.send_header("Content-Type", "image/png")
            self.send_header("Content-Length", str(len(raw)))
            self.end_headers()
            self.wfile.write(raw)
            return

        self._send_json(404, {"ok": False, "error": "Endpoint không tồn tại."})

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        if not self._check_auth():
            return
        try:
            length = int(self.headers.get("Content-Length") or 0)
            body = json.loads(self.rfile.read(min(length, 200_000)).decode("utf-8") or "{}")
        except Exception:
            self._send_json(400, {"ok": False, "error": "JSON gửi lên không hợp lệ."})
            return

        if path == "/api/jobs/start":
            try:
                fp = safe_input_file(str(body.get("fileName") or ""))
            except ValueError as ve:
                self._send_json(400, {"ok": False, "error": str(ve)})
                return
            book_id = re.sub(r"[^A-Z0-9]", "", str(body.get("bookId") or "B04").upper()) or "B04"
            title = str(body.get("title") or fp.stem).strip() or fp.stem
            max_chars = max(8000, min(26000, int(body.get("maxChars") or 18500)))
            enable_ocr = bool(body.get("enableOcr", True))
            jid = f"JOB_{book_id}_{int(time.time())}"
            with JOBS_LOCK:
                JOBS[jid] = {
                    "jobId": jid, "fileName": fp.name, "bookId": book_id, "title": title,
                    "status": "running", "current": 0, "total": 1,
                    "message": "Đang khởi động xử lý nền...", "createdAt": int(time.time() * 1000),
                }
            th = threading.Thread(target=_run_job_thread, args=(jid, fp, book_id, title, max_chars, enable_ocr), daemon=True)
            th.start()
            self._send_json(200, {"ok": True, "jobId": jid})
            return

        if path == "/api/open-folder":
            which = str(body.get("which") or "input")
            jid = re.sub(r"[^A-Za-z0-9_-]", "", str(body.get("jobId") or ""))
            target = (OUTPUT_DIR / jid / "png") if (which == "png" and jid) else INPUT_DIR
            target.mkdir(parents=True, exist_ok=True)
            try:
                if hasattr(os, "startfile"):
                    os.startfile(str(target))
            except Exception as exc:
                LOG.warning("Cannot open explorer: %s", exc)
            self._send_json(200, {"ok": True, "path": str(target)})
            return

        self._send_json(404, {"ok": False, "error": "Endpoint POST không tồn tại."})


def write_session_file(web_url: str) -> None:
    try:
        SESSION_FILE.write_text(json.dumps({
            "host": HOST, "port": PORT, "token": SESSION_TOKEN, "webUrl": web_url, "pid": os.getpid()
        }), encoding="utf-8")
    except Exception as exc:
        LOG.warning("Could not write temp session file: %s", exc)


def main():
    parser = argparse.ArgumentParser(description="Hoc Vien PC Local Book Bridge (127.0.0.1:8770)")
    parser.add_argument("--web-url", default=DEFAULT_WEB_URL)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()

    INPUT_DIR.mkdir(parents=True, exist_ok=True)
    STATE_DIR.mkdir(parents=True, exist_ok=True)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    server = ThreadingHTTPServer((HOST, PORT), BridgeHandler)
    write_session_file(args.web_url)
    base = args.web_url.rstrip("/")
    launch_url = f"{base}/?bridge_token={SESSION_TOKEN}#studio"
    LOG.info("HV PC Book Bridge LIVE at http://%s:%d | Input: %s", HOST, PORT, INPUT_DIR)
    LOG.info("Capabilities: %s", ocr_engine.get_capabilities())
    if not args.no_browser:
        threading.Timer(0.8, lambda: webbrowser.open(launch_url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        LOG.info("Shutting down HV PC Book Bridge...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
