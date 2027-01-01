# FILE: pc_book_bridge/doc_triage_ocr.py | PHAN LUONG 3 LAN (PDF/DOCX/RAPIDOCR/PNG) + CHECKPOINT (v3.2.5)
import json
import logging
import re
from collections import Counter
from pathlib import Path
from typing import Callable, Dict, List, Optional, Tuple

import pypdf
import pdfplumber

try:
    import fitz  # PyMuPDF
except Exception:
    fitz = None

from pc_book_bridge import doc_extractors, ocr_engine

LOG = logging.getLogger("hv_bridge.triage")

RE_TITLE = re.compile(
    r"^(?:Chapter\s+\d+\s*[-—:]|Lesson\s+\d+\s*[-—:]|Part\s+[IVX0-9]+\s*[-—:]|"
    r"Chương\s+\d+\s*[-—:]|Bài\s+\d+\s*[-—:]|Appendix\s+[A-Z]\s*[-—:]|"
    r"Foreword\s*[-—:]|Epilogue\s*[-—:])",
    re.IGNORECASE,
)


def analyze_text_quality(text: str) -> Dict:
    s = (text or "").strip()
    if len(s) < 60:
        return {"len": len(s), "kind": "IMAGE_OR_EMPTY", "puaPct": 0.0, "singlePct": 0.0, "symPct": 0.0}
    chars = [c for c in s if not c.isspace()]
    nc = len(chars) or 1
    pua = sum(1 for c in chars if (0xE000 <= ord(c) <= 0xF8FF) or ord(c) >= 0xF0000 or c == "\ufffd")
    sym = sum(1 for c in chars if c in '!"#$%&\'()*+/<=>?@[\\]^_`{|}~')
    toks = s.split()
    single = sum(1 for t in toks if len(t) == 1 and t.isalpha())
    pua_pct = round(pua * 100.0 / nc, 1)
    sym_pct = round(sym * 100.0 / nc, 1)
    single_pct = round(single * 100.0 / (len(toks) or 1), 1)
    kind = "CLEAN"
    if pua_pct > 2.0 or single_pct > 35.0:
        kind = "BROKEN_PUA"
    elif sym_pct > 20.0:
        kind = "BROKEN_CMAP"
    return {"len": len(s), "kind": kind, "puaPct": pua_pct, "singlePct": single_pct, "symPct": sym_pct}


def compute_max_gap(boxes: List[Tuple[float, float, float, float]], page_h: float) -> float:
    if not boxes or not page_h:
        return 100.0
    ys = sorted((b[1], b[3]) for b in boxes)
    merged: List[List[float]] = []
    for a, b in ys:
        if merged and a <= merged[-1][1] + 5.0:
            merged[-1][1] = max(merged[-1][1], b)
        else:
            merged.append([a, b])
    gaps = [merged[i + 1][0] - merged[i][1] for i in range(len(merged) - 1)]
    gaps.extend([merged[0][0], float(page_h) - merged[-1][1]])
    return round(max(gaps) * 100.0 / float(page_h), 1)


def clean_doc_pages(pages: List[Dict]) -> None:
    first_cnt, last_cnt = Counter(), Counter()
    n = len(pages) or 1
    for p in pages:
        lns = p.get("lines") or []
        if lns:
            first_cnt[re.sub(r"\d+", "#", lns[0]["text"])] += 1
            last_cnt[re.sub(r"\d+", "#", lns[-1]["text"])] += 1
    for p in pages:
        arr = list(p.get("lines") or [])
        if len(arr) > 2 and first_cnt[re.sub(r"\d+", "#", arr[0]["text"])] / n >= 0.4:
            arr.pop(0)
        if len(arr) > 2 and last_cnt[re.sub(r"\d+", "#", arr[-1]["text"])] / n >= 0.4:
            arr.pop()
        p["cleanLines"] = arr
        p["cleanText"] = doc_extractors.normalize_clean_text("\n".join(x["text"] for x in arr))


def compute_slop_radar(pages: List[Dict]) -> Dict:
    full = "\n".join(p["cleanText"] for p in pages if p["kind"] in ("CLEAN", "OCR_OK"))
    words = re.findall(r"[A-Za-zÀ-ỹ0-9_./:-]+", full)
    tech_hits = len(re.findall(
        r"(`[^`]+`|/[a-z]+/[a-z]+|\.(?:tsx?|jsx?|py|md|env|json|sql|bat)\b|"
        r"\b(?:npm|npx|git|pip|SQL|HTTP\s?\d{3}|WCAG|Playwright|Zod|Pydantic|RLS|"
        r"process\.env|SELECT|INSERT|CREATE TABLE|AGENTS\.md|GEMINI\.md|Zustand|Supabase|Vercel|API)\b)",
        full,
    ))
    tech_density = round(tech_hits * 10000.0 / len(words), 1) if words else 0.0
    low_w = re.findall(r"[a-z]+", full.lower())[:12000]
    c5: Counter = Counter()
    rep = 0
    for i in range(max(0, len(low_w) - 5)):
        k = " ".join(low_w[i:i + 5])
        c5[k] += 1
        if c5[k] >= 3:
            rep += 1
    rep_pct = round(rep * 100.0 / max(1, len(low_w) - 5), 2)
    risk = "high" if (len(words) >= 2500 and tech_density < 3.0) else ("med" if (len(words) >= 2500 and tech_density < 8.0) else "low")
    return {"wordCount": len(words), "techHits": tech_hits, "techDensity": tech_density, "rep5gPct": rep_pct, "slopRisk": risk}


def _detect_heading(page: Dict, body_med: float) -> str:
    for i, ln in enumerate(page.get("cleanLines") or []):
        txt = ln["text"]
        if len(txt) > 95:
            continue
        if RE_TITLE.match(txt):
            return txt
        if i <= 2 and ln.get("fs", 11.0) >= body_med * 1.18 and len(txt) >= 8 and not txt.endswith((".", "?", "!")):
            if re.match(r"^(Chapter|Lesson|Part|Chương|Bài|Appendix|Foreword|Epilogue|Closing)\b", txt, re.I):
                return txt
    return ""


def build_smart_batches(pages: List[Dict], book_id: str, max_chars: int = 18500) -> List[Dict]:
    meds = sorted(p.get("medFs", 11.0) for p in pages)
    body_med = meds[len(meds) // 2] if meds else 11.0
    batches: List[Dict] = []
    cur: Optional[Dict] = None

    def flush():
        nonlocal cur
        if not cur or not cur["pages"]:
            return
        idx = len(batches) + 1
        cur.update({"index": idx, "token": f"{book_id}_M{idx:02d}", "pageStart": cur["pages"][0], "pageEnd": cur["pages"][-1],
                    "status": "todo", "rawJson": "", "parsed": None, "audit": None})
        batches.append(cur)
        cur = None

    for p in pages:
        if p["pageNo"] == 1 and p["kind"] == "IMAGE_OR_EMPTY":
            continue
        heading = _detect_heading(p, body_med)
        tag = f"TRANG {p['pageNo']}"
        if p.get("hasDiagram"):
            tag += " · CÓ SƠ ĐỒ"
        if p["kind"] == "OCR_OK":
            tag += " · OCR OFFLINE"
        elif p["kind"] != "CLEAN":
            tag += f" · CẦN VISION ({p['kind']})"
        body = p["cleanText"] if p["kind"] in ("CLEAN", "OCR_OK") else "[Trang ảnh/vỡ font — đã xuất PNG để kéo thả Vision Gemini Pro]"
        chunk = f"\n--- [{tag}] ---\n{body}"
        if cur is not None and ((len(cur["text"]) + len(chunk) > max_chars and len(cur["pages"]) >= 2) or (len(cur["visionPages"]) >= 8) or (len(cur["pages"]) >= 18) or (heading and len(cur["text"]) >= max_chars * 0.45)):
            flush()
        if cur is None:
            cur = {"heading": heading or f"Mẻ trang {p['pageNo']}", "pages": [], "diagramPages": [], "visionPages": [], "text": ""}
        if heading and not cur["pages"]:
            cur["heading"] = heading
        cur["pages"].append(p["pageNo"])
        if p.get("hasDiagram"):
            cur["diagramPages"].append(p["pageNo"])
        if p["kind"] not in ("CLEAN", "OCR_OK"):
            cur["visionPages"].append(p["pageNo"])
        cur["text"] += chunk
    flush()
    return batches


def _load_ckpt(ckpt_path: Path) -> Dict[int, Dict]:
    done: Dict[int, Dict] = {}
    if not ckpt_path.exists():
        return done
    for ln in ckpt_path.read_text(encoding="utf-8", errors="replace").splitlines():
        if ln.strip():
            try:
                rec = json.loads(ln)
                done[int(rec["pageNo"])] = rec
            except Exception:
                pass
    return done


def _append_ckpt(ckpt_path: Path, rec: Dict) -> None:
    ckpt_path.parent.mkdir(parents=True, exist_ok=True)
    with open(ckpt_path, "a", encoding="utf-8") as f:
        f.write(json.dumps(rec, ensure_ascii=False) + "\n")


def process_document_job(
    file_path: Path,
    job_id: str,
    book_id: str,
    title: str,
    max_chars: int,
    enable_ocr: bool,
    state_dir: Path,
    png_dir: Path,
    progress_cb: Optional[Callable[[int, int, str], None]] = None,
) -> Dict:
    ext = file_path.suffix.lower()
    png_dir.mkdir(parents=True, exist_ok=True)
    ckpt_path = state_dir / f"{job_id}.jsonl"

    if ext == ".docx":
        if progress_cb:
            progress_cb(1, 1, "Đang đọc sạch file Word (.docx)...")
        pages = doc_extractors.extract_docx_pages(file_path)
    else:
        reader = pypdf.PdfReader(str(file_path))
        if reader.is_encrypted:
            raise RuntimeError("File PDF đang khóa mật khẩu / DRM!")
        total = len(reader.pages)
        cached = _load_ckpt(ckpt_path)
        pages = []
        fitz_doc = fitz.open(str(file_path)) if fitz is not None else None
        plumb_doc = None if fitz_doc is not None else pdfplumber.open(str(file_path))
        try:
            for idx in range(total):
                pno = idx + 1
                if pno in cached:
                    pages.append(cached[pno])
                    if progress_cb:
                        progress_cb(pno, total, f"Resume trang {pno}/{total} từ Checkpoint...")
                    continue
                if progress_cb:
                    progress_cb(pno, total, f"Đang phân tích trang {pno}/{total}...")
                lines, boxes, pw, ph, med_fs = doc_extractors.extract_pdf_page_info(idx, fitz_doc, plumb_doc)
                q = analyze_text_quality("\n".join(x["text"] for x in lines))
                max_gap = compute_max_gap(boxes, ph)
                nt_ink, has_diag, exported_png = 0.0, False, False

                if q["kind"] != "CLEAN" or max_gap >= 18.0:
                    pil_low = ocr_engine.render_pdf_page_pil(str(file_path), idx, scale=0.4, fitz_doc=fitz_doc)
                    if pil_low is not None:
                        nt_ink = ocr_engine.measure_residual_ink_pil(pil_low, boxes, pw, ph)
                        has_diag = (nt_ink >= 0.75 and max_gap >= 22.0) or (q["kind"] == "IMAGE_OR_EMPTY" and nt_ink >= 1.0)

                final_kind, final_lines = q["kind"], lines
                if final_kind != "CLEAN" and enable_ocr:
                    pil_hi = ocr_engine.render_pdf_page_pil(str(file_path), idx, scale=1.6, fitz_doc=fitz_doc)
                    if pil_hi is not None:
                        ocr_txt, ocr_score = ocr_engine.ocr_pil_offline(pil_hi)
                        if ocr_score >= 0.62 and len(ocr_txt) >= 80:
                            final_kind = "OCR_OK"
                            final_lines = [{"text": ln.strip(), "fs": 11.0} for ln in ocr_txt.splitlines() if ln.strip()]
                        else:
                            ocr_engine.save_pil_png(pil_hi, str(png_dir / f"p{pno}.png"))
                            exported_png = True
                if (has_diag or final_kind not in ("CLEAN", "OCR_OK")) and not exported_png:
                    pil_diag = ocr_engine.render_pdf_page_pil(str(file_path), idx, scale=1.5, fitz_doc=fitz_doc)
                    if pil_diag is not None:
                        ocr_engine.save_pil_png(pil_diag, str(png_dir / f"p{pno}.png"))
                        exported_png = True

                rec = {"pageNo": pno, "lines": final_lines, "medFs": med_fs, "kind": final_kind,
                       "origKind": q["kind"], "maxGap": max_gap, "nonTextInk": nt_ink, "hasDiagram": has_diag, "hasPng": exported_png}
                _append_ckpt(ckpt_path, rec)
                pages.append(rec)
        finally:
            if fitz_doc is not None:
                fitz_doc.close()
            if plumb_doc is not None:
                plumb_doc.close()
        clean_doc_pages(pages)

    slop = compute_slop_radar(pages)
    batches = build_smart_batches(pages, book_id, max_chars=max_chars)
    report = {
        "totalPages": len(pages),
        "cleanPages": sum(1 for p in pages if p["kind"] == "CLEAN"),
        "ocrOkPages": [p["pageNo"] for p in pages if p["kind"] == "OCR_OK"],
        "puaPages": [p["pageNo"] for p in pages if p["kind"] == "BROKEN_PUA"],
        "cmapPages": [p["pageNo"] for p in pages if p["kind"] == "BROKEN_CMAP"],
        "emptyImgPages": [p["pageNo"] for p in pages if p["kind"] == "IMAGE_OR_EMPTY"],
        "diagramPages": [p["pageNo"] for p in pages if p.get("hasDiagram") and p["kind"] in ("CLEAN", "OCR_OK")],
        "pngPages": [p["pageNo"] for p in pages if p.get("hasPng")],
        "slop": slop,
    }
    compact_pages = [
        {"pageNo": p["pageNo"], "kind": p["kind"], "hasDiagram": p.get("hasDiagram", False),
         "medFs": p.get("medFs", 11.0), "cleanText": p.get("cleanText", ""), "cleanLines": (p.get("cleanLines") or [])[:4]}
        for p in pages
    ]
    return {
        "id": f"PRJ_{book_id}_{job_id[-6:]}", "bridgeJobId": job_id, "bookId": book_id,
        "title": title or file_path.stem, "shortTitle": (title or file_path.stem)[:14],
        "icon": "📘" if ext == ".docx" else "📗", "color": "#059669", "pubYear": 2026,
        "trustTier": "S", "includeInMaster": True, "fileName": file_path.name,
        "totalPages": len(pages), "triageReport": report, "compactPages": compact_pages,
        "batches": batches, "mergedAt": 0,
    }
