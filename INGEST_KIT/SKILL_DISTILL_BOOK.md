# SKILL: DISTILL BOOK TO ATOMIC CARDS & COURSE (MULTI-ACC GEMINI PRO CONTRACT)
- **Mục tiêu:** Đảm bảo 5–10 tài khoản Gemini Pro / Antigravity chạy các chương khác nhau đều xuất ra 100% cùng 1 khuôn dữ liệu chuẩn.
- **Đầu vào bắt buộc:** Đọc `INGEST_KIT/SCHEMA_CONTRACT.json`, `INGEST_KIT/taxonomy_24_clusters.json`, và file tiến độ `ingest_progress.json` (nếu có).
- **Quy tắc bất khả xâm phạm:**
  1. Cấm tóm tắt thành văn xuôi chung chung. Mọi kiến thức phải là Atomic Card đủ 17 trường theo `SCHEMA_CONTRACT.json`.
  2. Mọi lệnh CLI, tham số, mã lỗi, con số, công thức, IPA, prompt mẫu PHẢI nằm nguyên văn trong `verbatim_hard_facts[]`.
  3. Gắn `source_refs[]` khớp chính xác `BOOK::<TenSach>::Ch<X>::P<Y>`.
  4. Chạy `python INGEST_KIT/validate_raw_pack.py <file_json>` sau mỗi chương — chỉ ghi tiến độ vào `ingest_progress.json` khi đạt `0` lỗi!
