# BẢN ĐỒ MÃ NGUỒN (CODE MAP) — V3.2.0 (HOÀN TẤT ĐỢT 1: XƯỞNG ĐÚC MASTER A–Z + GOOGLE DOCS + DRIVE 8 MẢNG + INGEST_KIT)
- **Xưởng Đúc Quy Trình & NotebookLM (`js/playbook_compiler.js` + `js/book_cache_idb.js`):**
  - Đúc tức thì `0.1s` (0 lỗi 429) ra **DOC 1 (Vibe Code A–Z)** & **DOC 2 (Antigravity A–Z)** đủ 8 Pha `P1..P8` (Markdown / Plain Text `=>` Word / Gói Tinh Luyện Gemini Pro / **Google Doc thật**).
  - Trạm xuất & đồng bộ 1 Google Doc cố định theo từng Mảng `M01..M08` hoặc từng Cuốn Sách cho **NotebookLM Sync 1 chạm**.
  - Bộ đệm `IndexedDB LRU` (trần 30 sách nhẹ 2GB RAM) sẵn tải sách động từ Drive.
- **Backend Google Drive & Docs V3 (`gas_backend/03_V3_Studio_Drive.gs` + `4_NOI_CONG_DRIVE_V3.bat`):**
  - Giữ nguyên 100% `00..02.gs` cũ, chỉ mở rộng cây thư mục `00_KHUNG_THONG_NHAT_8_MANG/M01..M08`, `04_THU_VIEN_SACH...`, `05_CAU_NOI_TINH_HOA_VAM`, `06_QUY_TRINH_MASTER_DA_DUC`.
  - Chạy `4_NOI_CONG_DRIVE_V3.bat` 1 lần để gắn 4 dòng hook an toàn vào `00_Core_Auth.gs` & tự `clasp push` giữ nguyên `/exec`.
- **Bộ Nền Móng Đợt 2 (`INGEST_KIT/`):** `PYRAMID_COMPILER_V1_1_PATCHED.md`, `taxonomy_24_clusters.json` (24 Cụm × 120 Nhánh con), `SCHEMA_CONTRACT.json`, `validate_raw_pack.py`.
