# -*- coding: utf-8 -*-
"""
Logger chuan cho Hoc Vien Solo Architect:
- Dung RotatingFileHandler (toi da 2MB/file, giu 3 ban -> 0 phinh o cung)
- Tu dong che sach moi token/API key truoc khi ghi log hoac in ra man hinh
"""
import os
import re
import logging
from pathlib import Path
from logging.handlers import RotatingFileHandler

SECRET_MASK_PATTERNS = [
    (re.compile(r"AIza[0-9A-Za-z\-_]{25,}"), "[REDACTED_GEMINI_KEY]"),
    (re.compile(r"gsk_[0-9A-Za-z]{20,}"), "[REDACTED_GROQ_KEY]"),
    (re.compile(r"(?:gh[pousr]|github_pat)_[A-Za-z0-9_]{20,}"), "[REDACTED_GH_TOKEN]"),
    (re.compile(r"x-access-token:[^@\s]+@"), "x-access-token:***TOKEN***@"),
    (re.compile(r"https://[^@\s:]+@github\.com"), "https://***TOKEN***@github.com"),
]

def scrub_text(text: str, extra_secrets=None) -> str:
    s = str(text or "")
    for pat, repl in SECRET_MASK_PATTERNS:
        s = pat.sub(repl, s)
    if extra_secrets:
        for sec in extra_secrets:
            if sec and len(str(sec).strip()) >= 8:
                s = s.replace(str(sec).strip(), "***SECRET***")
    return s

def inject_windows_paths() -> None:
    candidates = [
        r"C:\Program Files\Git\cmd",
        r"C:\Program Files\Git\bin",
        r"C:\Program Files (x86)\Git\cmd",
        os.path.expandvars(r"%LOCALAPPDATA%\Programs\Git\cmd"),
        r"C:\Program Files\nodejs",
        os.path.expandvars(r"%APPDATA%\npm"),
    ]
    cur = os.environ.get("PATH", "")
    parts = [p for p in cur.split(os.pathsep) if p]
    lows = {p.lower() for p in parts}
    changed = False
    for c in candidates:
        if c and os.path.isdir(c) and c.lower() not in lows:
            parts.insert(0, c)
            lows.add(c.lower())
            changed = True
    if changed:
        os.environ["PATH"] = os.pathsep.join(parts)

def get_hv_logger(base_dir: Path, name: str = "hv_ops") -> logging.Logger:
    logger = logging.getLogger(name)
    if logger.handlers:
        return logger
    logger.setLevel(logging.INFO)
    log_dir = base_dir / "logs"
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = log_dir / "hoc_vien_ops.log"

    fmt = logging.Formatter("[%(asctime)s] [%(levelname)s] %(message)s", "%Y-%m-%d %H:%M:%S")
    fh = RotatingFileHandler(str(log_file), maxBytes=2 * 1024 * 1024, backupCount=3, encoding="utf-8")
    fh.setFormatter(fmt)

    sh = logging.StreamHandler()
    sh.setFormatter(logging.Formatter("[%(levelname)s] %(message)s"))

    logger.addHandler(fh)
    logger.addHandler(sh)
    return logger
