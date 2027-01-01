# BẢN ĐỒ MÃ NGUỒN (CODE MAP) — V3.4.0 (UX/UI PRO: FULL-WIDTH PC · CHỮ >=16PX · MOBILE 360PX CLEAN · 60-30-10)
- **GĐ V3.4.0 — ✨ Đại Tu Giao Diện UX/UI Toàn Diện (PC Full-Width & Mobile 360px Không Tràn):**
  - `css/v3_responsive.css` (mới, <=260 dòng, 0 `backdrop-filter`): Mở rộng `.shell` full chiều rộng PC (`max-width: none`), lưới `.ls-grid` 2–3 cột & `.cards-grid-2` 2 cột, bỏ cắt cụt `.acc-sub`, nâng hệ chữ gốc `--fs-base: 16px` (`line-height: 1.62`, sàn `>=13px` cho mọi badge/nút), phân tầng 60-30-10 (`.zone-command`, `.studio-dock`, `.focus-bar`, `.zone-main`), chuẩn `.ls-id-pill` độ tương phản cao cho cả Sáng & Dark Mode.
  - `index.html` & `sw.js`: Làm sạch `.topbar` Mobile (Thương hiệu + Sync + 3 nút thiết yếu), gom 4 Xưởng (`🏆 Quy Trình A–Z`, `🏭 Đúc Sách`, `⚡ Ôn Quiz`, `🔬 Thẩm Định`) vào Thanh Công Cụ Nhanh `#hvStudioDock` (`min-height: 44px`), đồng bộ 100% cache `v3.4.0`.
  - **0 chạm `gas_backend/*.gs` và `js/state_sync.js`** (giữ nguyên link `/exec`, PIN SHA-256 & `STATE_MASTER_LIVE.json` < 400KB).

# BẢN ĐỒ MÃ NGUỒN (CODE MAP) — V3.3.0 (GĐ V3-D · TÍCH LŨY FULL V3-B + V3-C-A + V3-C-B + V3-D)
- **GĐ V3-D — 🏆 Xưởng Đúc 2 Bộ Quy Trình Master Full A–Z, Xuất NotebookLM/Word, Toàn Kho Offline & `INGEST_KIT/`:**
  - `js/playbook_compiler.js` (`326` dòng): Đúc tức thì `0.1s` ra **DOC 1 (Vibe Code A–Z)** & **DOC 2 (Antigravity A–Z)** đủ 8 Pha `P1..P8` (3 Stack Profiles, 3 Cấp Kiểm Chứng, bản Gọn / Đầy đủ, công tắc chọn sách); xuất **Markdown `.md`**, **Plain Text `=>` sạch MS Word**, **File `.doc` mở Word / Google Docs**, **Gói Tinh Luyện 2 nửa (`P1–P4` / `P5–P8`)** cho Gemini Pro; xuất gói sạch cho **NotebookLM** theo 8 Mảng hoặc từng Cuốn Sách.
  - `js/views_playbook.js` (`227` dòng): Giao diện Playbook Studio trực quan + lưu lịch sử phiên bản Master trong IndexedDB (0 nâng `DB_VER` tránh `onblocked`) + nút **`💾 Toàn Kho Offline` / `⬆️ Phục Hồi Toàn Kho`**.
  - `INGEST_KIT/`: Bộ hợp đồng Đợt 2 chờ Google Antigravity (`PYRAMID_COMPILER_V1.1_PATCHED.md`, `taxonomy_24_clusters.json` 24 Cụm × 96 Nhánh con, `SCHEMA_CONTRACT.json`, `SKILL_DISTILL_BOOK.md`, `SKILL_DISTILL_VAM.md`, `validate_raw_pack.py`).
  - `scripts/qa_v3_crossref.py`: Cổng 8 kiểm toán độc lập (trần `<=420` dòng, JS/PY syntax, PWA `index.html ↔ sw.js`, Cross-Ref 24 Cụm ↔ `INGEST_KIT`, Event wiring & Chống hạ cấp phiên bản).
- **Tích lũy đầy đủ V3-B + V3-C-A + V3-C-B:** 24 Cụm A–Z, 24 Bảng 3 Dải, Sổ Tay Cụm, Ôn Quiz 5 Câu, Xưởng Prompt `✏️`, Cuốn #3 `🎙️ NotebookLM A–Z`, Book Studio Web `PDF.js` & PC Local Bridge `127.0.0.1:8770` (RapidOCR + `.docx`).
- **0 chạm `gas_backend/` và `js/state_sync.js` (an toàn tuyệt đối, không làm hỏng PIN hay Drive hiện hành).**
