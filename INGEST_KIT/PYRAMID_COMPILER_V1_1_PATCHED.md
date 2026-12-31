# PYRAMID KNOWLEDGE COMPILER V1.1 (BẢN ĐÃ VÁ 5 BẪY — DÀNH CHO ĐỢT 2 TRÊN ANTIGRAVITY)

## 5 Bản Vá Kỹ Thuật Đã Khóa Cứng Trên Bản Gốc V1.0
1. **Cô lập tuyệt đối ngoài Web Repo:** Toàn bộ nhà máy đặt tại `C:\Dev\hoc-vien-4-app\_PYRAMID_FACTORY\` (chặn trong `.gitignore`) để Repo Vercel/GitHub mãi `< 1 MB`. Thành phẩm JSON đẩy lên Drive `04_THU_VIEN_SACH_VA_KHOA_HOC/00_DATA_JSON_CHUAN_HOA/` cho App tải lười qua IndexedDB LRU!
2. **Micro-Chunk cho Groq Free (`2.500–3.200` token/chunk, overlap 300 chữ):** Tránh đụng trần TPM 6K–12K của 8 key Groq (`200 OK`), giãn cách 2–3 giây và lưu SQLite WAL Checkpoint sau từng chunk.
3. **Gỡ trùng 2 lớp cho sách đa ngôn ngữ (Anh / Việt / Trung):** Tầng 0 chạy TF-IDF cùng ngôn ngữ cho hàng ngàn bài FB tiếng Việt VAM; Tầng 1 ép chuẩn hóa tiếng Việt + `canonical_slug` tiếng Anh không dấu -> Tầng 2 (`validate_raw_pack.py`) gom trùng xuyên ngôn ngữ trên tập Atomic Cards.
4. **Hậu kiểm Anchor-Token (`>=95%`) không báo giả:** So khớp trên Anchor-Tokens (lệnh CLI, cờ `--...`, mã lỗi, IPA `/.../`, con số, tên hàm) thay vì so chuỗi thô dễ báo lỗi oan vì khoảng trắng.
5. **Xuất song song 2 đầu ra từ 1 kho Atomic Cards (`0.1s`):**
   - `BK_<book_id>.json` => Đẩy lên Kệ Sách Học Viện thành **Khóa Học Riêng** của từng cuốn sách.
   - `CLUSTER_<01..24>.json` => Đổ vào **Khung Thống Nhất 24 Cụm A–Z** để so sánh đa sách!

## Cách Khởi Động Đợt 2 Khi Bạn Đã Học Xong 68 Bài Hiện Tại
1. Mở thư mục `C:\Dev\hoc-vien-4-app\` trong **Google Antigravity** (xoay vòng các tài khoản Gemini Pro khi cần cho Tầng 3).
2. Giao lệnh cho Antigravity đọc `INGEST_KIT/PYRAMID_COMPILER_V1_1_PATCHED.md` + `INGEST_KIT/taxonomy_24_clusters.json` + `INGEST_KIT/SCHEMA_CONTRACT.json`.
3. Luôn chạy **Phase 1 Pilot** trước trên đúng **1 chương sách PDF + 50 bài FB VAM**, chạy kiểm chứng qua `python INGEST_KIT/validate_raw_pack.py` đạt `0` lỗi rồi mới mở rộng toàn kho!
