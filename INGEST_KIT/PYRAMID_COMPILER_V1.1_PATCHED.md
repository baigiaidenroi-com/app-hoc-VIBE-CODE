# PYRAMID KNOWLEDGE COMPILER V1.1 (PATCHED FOR HOC VIEN SOLO ARCHITECT — PHASE 2)
> Bản nâng cấp V1.1 từ `MASTER_SPEC_PYRAMID_COMPILER_V1.txt`, đã vá trọn 5 bẫy kỹ thuật thực địa trước khi giao Google Antigravity thi công ở Đợt 2 (100+ Sách PDF + 1.000+ Post FB VAM).

## 5 Bản Vá Bắt Buộc So Với V1.0
1. **Cô Lập Thư Mục Nhà Máy:** Đặt toàn bộ mã nguồn nhà máy trong `C:\Dev\hoc-vien-4-app\_PYRAMID_FACTORY\` (thêm vào `.gitignore`), KHÔNG đặt đè vào gốc Web Repo Vercel (`< 1 MB`).
2. **Micro-Chunk Chống 413/429 TPM Groq Free:** Tầng 0 bắt buộc cắt mỗi chương sách thành micro-chunk `2.500–3.200` token (chồng lấn 300 chữ) trước khi xoay vòng 8 Key Groq (`200 OK`), nghỉ `2–3s`/lượt + SQLite WAL Checkpoint.
3. **Gỡ Trùng 2 Lớp Xuyên Ngôn Ngữ (Anh – Việt – Trung):**
   - Tầng 0: SHA-256 + TF-IDF Cosine `> 0.75` cùng ngôn ngữ (rất mạnh cho 1.788+ post FB tiếng Việt từ VAM).
   - Tầng 1: Chuẩn hóa 100% đầu ra sang Tiếng Việt + `canonical_slug` tiếng Anh không dấu.
   - Tầng 2 (`validate_raw_pack.py`): Gỡ trùng cấp Thẻ xuyên ngôn ngữ theo `(cluster_id, sub_topic, canonical_slug)`.
4. **Cảm Biến PDF Scribd Thực Chiến (6 Chốt Đã Test 436 Trang):**
   - Bắt `pua_pct > 2%` và `single_char_token_pct > 35%` (chặn sách vỡ font Skia/PUA như *Practical Vibe Coding With AI.pdf*).
   - Dùng **Text-Masked Residual-Ink (`>= 0.75% && maxGap >= 22%`)** bắt sơ đồ kiến trúc (chống ảnh nền 100% của Scribd).
   - Chạy `unicodedata.normalize("NFKC")` tách ligature `ﬁ/ﬂ` và phục hồi mũi tên `!\xa0` -> `->`.
   - Lọc bảng giả `2x1` và bật Slop Radar 0-AI (`Tech Density < 3.0`) loại sách rác ngay từ Tầng 0.
5. **Đầu Ra Kép Từ Cùng 1 Kho Thẻ (`assemble_master.py` 0.1s):**
   - Luồng Vĩ Mô: Gom theo `(book_id, chapter)` xuất **`BK_<id>.json`** nạp thẳng lên **`📚 Kệ Sách`** (100 sách = 100 khóa học riêng).
   - Luồng Hội Tụ: Gom theo `(cluster_id, sub_topic)` xuất **`CLUSTER_01..24.json`** & `.MD`/`.DOCX` đổ vào **`🧬 24 Cụm A–Z`**.

## Câu Lệnh Khởi Động Cho Google Antigravity (Đợt 2)
> "Đọc kỹ `INGEST_KIT/PYRAMID_COMPILER_V1.1_PATCHED.md`, `INGEST_KIT/taxonomy_24_clusters.json`, `INGEST_KIT/SCHEMA_CONTRACT.json` và `INGEST_KIT/validate_raw_pack.py`. Thi công toàn bộ trong `_PYRAMID_FACTORY\` (<= 420 dòng/tệp, UTF-8 Windows, CRLF `.bat`, SQLite WAL). Trước tiên chỉ chạy Pilot Phase 1 trên 1 chương sách + 50 bài FB VAM và xuất báo cáo kiểm chứng."
