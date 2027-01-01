# FILE: pc_book_bridge/doc_extractors.py | DOC SACH .DOCX VA PDF 2 COT (PYMUPDF / PDFPLUMBER) (v3.2.5)
import re
import unicodedata
from pathlib import Path
from typing import Dict, List, Tuple

try:
    import docx as python_docx
except Exception:
    python_docx = None


def normalize_clean_text(raw: str) -> str:
    s = unicodedata.normalize("NFKC", raw or "")
    s = s.replace("\u00A0", " ")
    s = re.sub(r"([A-Za-z0-9])!\s+([A-Z])", r"\1 -> \2", s)
    return s.strip()


def extract_docx_pages(file_path: Path) -> List[Dict]:
    if python_docx is None:
        raise RuntimeError("Thiếu thư viện python-docx! Hãy chạy mục [2] cài đặt .venv trong 4_MO_BRIDGE_DUC_SACH.bat.")
    doc = python_docx.Document(str(file_path))
    blocks: List[Dict] = []
    for para in doc.paragraphs:
        t = (para.text or "").strip()
        if not t:
            continue
        style_nm = (para.style.name if para.style else "") or ""
        fs = 16.0 if "Heading 1" in style_nm else (13.5 if "Heading" in style_nm else 11.0)
        blocks.append({"text": t, "fs": fs})
    for tbl in doc.tables:
        rows_txt = []
        for row in tbl.rows:
            cells = [" ".join((c.text or "").split()) for c in row.cells]
            if any(cells):
                rows_txt.append(" | ".join(cells))
        if rows_txt:
            blocks.append({"text": "\n".join(rows_txt), "fs": 11.0})

    pages: List[Dict] = []
    cur_lines: List[Dict] = []
    cur_len = 0

    def push_pg():
        if not cur_lines:
            return
        pages.append({
            "pageNo": len(pages) + 1, "lines": list(cur_lines), "medFs": 11.0,
            "kind": "CLEAN", "hasDiagram": False, "hasPng": False, "maxGap": 0.0, "nonTextInk": 0.0,
            "cleanLines": list(cur_lines), "cleanText": normalize_clean_text("\n".join(x["text"] for x in cur_lines)),
        })

    for blk in blocks:
        if cur_lines and (cur_len + len(blk["text"]) > 2800 or (blk["fs"] >= 15.0 and cur_len > 900)):
            push_pg()
            cur_lines, cur_len = [], 0
        cur_lines.append(blk)
        cur_len += len(blk["text"])
    push_pg()
    return pages


def extract_pdf_page_info(
    page_idx: int,
    fitz_doc=None,
    plumb_doc=None,
) -> Tuple[List[Dict], List[Tuple[float, float, float, float]], float, float, float]:
    lines: List[Dict] = []
    boxes: List[Tuple[float, float, float, float]] = []
    sizes: List[float] = []

    if fitz_doc is not None:
        pg = fitz_doc[page_idx]
        pw, ph = float(pg.rect.width), float(pg.rect.height)
        d = pg.get_text("dict")
        raw_blocks = [b for b in d.get("blocks", []) if b.get("type") == 0]
        mid_x = pw * 0.5
        left_b = [b for b in raw_blocks if b["bbox"][2] < mid_x + 15]
        right_b = [b for b in raw_blocks if b["bbox"][0] > mid_x - 15]
        if len(left_b) >= 3 and len(right_b) >= 3 and (len(left_b) + len(right_b)) >= len(raw_blocks) * 0.75:
            ordered = sorted(left_b, key=lambda b: b["bbox"][1]) + sorted(right_b, key=lambda b: b["bbox"][1])
        else:
            ordered = sorted(raw_blocks, key=lambda b: (round(b["bbox"][1] / 8), b["bbox"][0]))
        for b in ordered:
            for ln in b.get("lines", []):
                spans = ln.get("spans", [])
                txt = re.sub(r"\s+", " ", " ".join(sp.get("text", "") for sp in spans)).strip()
                if not txt:
                    continue
                fs = max((float(sp.get("size", 11.0)) for sp in spans), default=11.0)
                x0, y0, x1, y1 = ln["bbox"]
                lines.append({"text": txt, "fs": round(fs, 1)})
                boxes.append((x0, y0, x1, y1))
                sizes.append(fs)
        med = sorted(sizes)[len(sizes) // 2] if sizes else 11.0
        return lines, boxes, pw, ph, med

    pg = plumb_doc.pages[page_idx]
    pw, ph = float(pg.width), float(pg.height)
    words = pg.extract_words(extra_attrs=["size"]) or []
    rows: List[Dict] = []
    for wd in words:
        fs = float(wd.get("size") or 11.0)
        sizes.append(fs)
        boxes.append((float(wd["x0"]), float(wd["top"]), float(wd["x1"]), float(wd["bottom"])))
        hit = next((r for r in rows if abs(r["y"] - float(wd["top"])) <= max(3.5, fs * 0.45)), None)
        if not hit:
            hit = {"y": float(wd["top"]), "fs": fs, "parts": []}
            rows.append(hit)
        hit["fs"] = max(hit["fs"], fs)
        hit["parts"].append((float(wd["x0"]), wd["text"]))
    rows.sort(key=lambda r: r["y"])
    for r in rows:
        r["parts"].sort(key=lambda p: p[0])
        txt = re.sub(r"\s+", " ", " ".join(p[1] for p in r["parts"])).strip()
        if txt:
            lines.append({"text": txt, "fs": round(r["fs"], 1)})
    med = sorted(sizes)[len(sizes) // 2] if sizes else 11.0
    return lines, boxes, pw, ph, med
