# FILE: pc_book_bridge/ocr_engine.py | OPENCV CLEAN + RAPIDOCR OFFLINE CPU + RESIDUAL-INK (v3.2.5)
import io
import logging
import re
from typing import Dict, List, Optional, Tuple

import numpy as np
from PIL import Image

try:
    import cv2
except Exception:
    cv2 = None

try:
    import fitz  # PyMuPDF
except Exception:
    fitz = None

try:
    import pypdfium2
except Exception:
    pypdfium2 = None

LOG = logging.getLogger("hv_bridge.ocr")
_RAPID_INSTANCE = None
_RAPID_CHECKED = False


def get_capabilities() -> Dict[str, bool]:
    has_docx = False
    try:
        import docx  # noqa: F401
        has_docx = True
    except Exception:
        pass
    has_rapid = _get_rapidocr() is not None
    return {
        "hasFitz": fitz is not None,
        "hasPdfium": pypdfium2 is not None,
        "hasDocx": has_docx,
        "hasCv2": cv2 is not None,
        "hasRapidOcr": has_rapid,
    }


def _get_rapidocr():
    global _RAPID_INSTANCE, _RAPID_CHECKED
    if _RAPID_CHECKED:
        return _RAPID_INSTANCE
    _RAPID_CHECKED = True
    try:
        from rapidocr_onnxruntime import RapidOCR
        _RAPID_INSTANCE = RapidOCR()
        LOG.info("RapidOCR ONNX initialized successfully (CPU offline mode).")
    except Exception as exc:
        LOG.warning("RapidOCR unavailable (will fallback to Lane 3 PNG export): %s", exc)
        _RAPID_INSTANCE = None
    return _RAPID_INSTANCE


def ensure_safe_pil(img: Image.Image, max_side: int = 2200) -> Image.Image:
    w, h = img.size
    if max(w, h) <= max_side:
        return img
    ratio = max_side / float(max(w, h))
    return img.resize((max(1, int(w * ratio)), max(1, int(h * ratio))), Image.LANCZOS)


def _remove_phone_shadows(gray: np.ndarray) -> np.ndarray:
    if cv2 is None:
        return gray
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31))
    bg = cv2.morphologyEx(gray, cv2.MORPH_CLOSE, k)
    bg = cv2.medianBlur(bg, 21)
    diff = 255 - cv2.absdiff(gray, bg)
    return cv2.normalize(diff, None, 0, 255, cv2.NORM_MINMAX)


def _estimate_skew_angle(gray: np.ndarray) -> float:
    if cv2 is None:
        return 0.0
    _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    coords = np.column_stack(np.where(thresh > 0))
    if len(coords) < 200:
        return 0.0
    # S16 v3.37 Windows fix: force float32 for OpenCV minAreaRect
    pts = coords[:, ::-1].astype(np.float32)
    angle = cv2.minAreaRect(pts)[-1]
    if angle < -45.0:
        angle = -(90.0 + angle)
    else:
        angle = -angle
    return float(angle) if abs(angle) <= 12.0 else 0.0


def clean_scan_pil(pil_img: Image.Image) -> Image.Image:
    img = ensure_safe_pil(pil_img.convert("RGB"), max_side=2100)
    if cv2 is None:
        return img
    arr = np.array(img)
    gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
    # Only apply heavy shadow removal when page looks unevenly lit / photo scan
    std_bg = float(np.std(gray))
    if std_bg > 38.0 and float(np.median(gray)) < 235.0:
        gray = _remove_phone_shadows(gray)
    angle = _estimate_skew_angle(gray)
    if abs(angle) >= 0.6:
        h, w = gray.shape[:2]
        mat = cv2.getRotationMatrix2D((w / 2.0, h / 2.0), angle, 1.0)
        gray = cv2.warpAffine(gray, mat, (w, h), flags=cv2.INTER_CUBIC, borderValue=255)
    return Image.fromarray(gray).convert("RGB")


def render_pdf_page_pil(pdf_path: str, page_index: int, scale: float = 1.5, fitz_doc=None) -> Optional[Image.Image]:
    if fitz_doc is not None:
        pg = fitz_doc[page_index]
        pix = pg.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        return ensure_safe_pil(img)
    if fitz is not None:
        doc = fitz.open(pdf_path)
        try:
            pg = doc[page_index]
            pix = pg.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            return ensure_safe_pil(Image.frombytes("RGB", [pix.width, pix.height], pix.samples))
        finally:
            doc.close()
    if pypdfium2 is not None:
        doc = pypdfium2.PdfDocument(pdf_path)
        try:
            pg = doc[page_index]
            bmp = pg.render(scale=scale)
            img = bmp.to_pil().convert("RGB")
            bmp.close()
            pg.close()
            return ensure_safe_pil(img)
        finally:
            doc.close()
    return None


def measure_residual_ink_pil(
    pil_img: Image.Image,
    word_boxes: List[Tuple[float, float, float, float]],
    page_w: float,
    page_h: float,
) -> float:
    gray = np.array(pil_img.convert("L"))
    h, w = gray.shape[:2]
    if h == 0 or w == 0:
        return 0.0
    bg = int(np.median(gray))
    ink = np.abs(gray.astype(np.int16) - bg) > 25
    sx = w / float(page_w or 1.0)
    sy = h / float(page_h or 1.0)
    for (x0, top, x1, bottom) in word_boxes:
        ix0 = max(0, int(x0 * sx) - 3)
        ix1 = min(w, int(x1 * sx) + 3)
        iy0 = max(0, int(top * sy) - 3)
        iy1 = min(h, int(bottom * sy) + 3)
        ink[iy0:iy1, ix0:ix1] = False
    return round(float(ink.sum()) * 100.0 / float(h * w), 2)


def _sort_ocr_reading_order(items: List[Tuple[List, str, float]]) -> str:
    if not items:
        return ""
    rows = []
    for box, txt, score in items:
        if not txt or score < 0.35:
            continue
        xs = [p[0] for p in box]
        ys = [p[1] for p in box]
        rows.append((min(ys), min(xs), max(ys) - min(ys), txt.strip()))
    rows.sort(key=lambda r: r[0])
    lines: List[List[Tuple[float, str]]] = []
    line_ys: List[Tuple[float, float]] = []
    for y, x, h, txt in rows:
        placed = False
        for idx, (ly, lh) in enumerate(line_ys):
            if abs(y - ly) <= max(10.0, lh * 0.6):
                lines[idx].append((x, txt))
                placed = True
                break
        if not placed:
            line_ys.append((y, h))
            lines.append([(x, txt)])
    out_lines = []
    for ln in lines:
        ln.sort(key=lambda p: p[0])
        out_lines.append(" ".join(p[1] for p in ln))
    return "\n".join(out_lines).strip()


def score_ocr_quality(text: str) -> float:
    s = (text or "").strip()
    if len(s) < 60:
        return 0.0
    words = re.findall(r"[A-Za-zÀ-ỹ0-9]{2,}", s)
    if len(words) < 12:
        return 0.2
    good_chars = sum(1 for c in s if c.isalnum() or c.isspace() or c in ".,;:?!-()[]'\"/_")
    ratio = good_chars / float(len(s) or 1)
    return round(min(1.0, ratio * (0.65 + 0.35 * min(1.0, len(words) / 80.0))), 2)


def ocr_pil_offline(pil_img: Image.Image) -> Tuple[str, float]:
    engine = _get_rapidocr()
    if engine is None:
        return "", 0.0
    cleaned = clean_scan_pil(pil_img)
    arr = np.array(cleaned)
    result, _ = engine(arr)
    if not result:
        return "", 0.0
    text = _sort_ocr_reading_order(result)
    return text, score_ocr_quality(text)


def save_pil_png(pil_img: Image.Image, out_path: str) -> str:
    img = ensure_safe_pil(pil_img.convert("RGB"), max_side=1500)
    buf = io.BytesIO()
    img.save(buf, format="PNG", optimize=True)
    with open(out_path, "wb") as f:
        f.write(buf.getvalue())
    return out_path
