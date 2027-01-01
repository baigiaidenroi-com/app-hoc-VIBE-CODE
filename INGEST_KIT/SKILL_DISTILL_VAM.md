# SKILL: DISTILL VAM PRO FB/YOUTUBE POSTS BY #TAG ROUTER (MICRO-KNOWLEDGE)
- **Mục tiêu:** Biến hàng nghìn bài Facebook / YouTube đã phân loại sẵn trên VAM Pro thành thẻ **Tri Thức Vi Mô (`HACK_FIX`, `ANTI_PATTERN`, `TOOL_CMD`)** đổ đúng ngăn vào `24` Cụm A–Z (KHÔNG biến 1.000 post thành 1.000 cuốn sách).
- **Bộ định tuyến Lĩnh vực & `#Tag` từ VAM Pro:**
  - Chỉ lọc Lĩnh vực `Vibe Code & AI` và `Tiếng Anh & Sư Phạm` (bỏ qua Nuôi Dạy Con, Y Khoa Lâm Sàng).
  - Ưu tiên bài đã `⭐ Ghim` và các `#Tag`: `#Lập Trình AI`, `#Claude Code`, `#Tự Động Hóa`, `#AI`, `#Mã Nguồn Mở`, `#Tiếng Anh & Phát Âm`.
- **Quy trình 3 bước:**
  1. Python gỡ trùng toàn kho (SHA-256 + TF-IDF > 0.75), cộng dồn `evidence_count` và gom từng lô 15–20 bài cùng `#Tag`.
  2. Model Pro / Antigravity bóc thành Atomic Cards đủ 17 trường (`source_kind: "FB_POST"`, `freshness_date: "YYYY-MM"`, `source_refs: ["FB::<PostID>::<YYYY-MM-DD>"]`).
  3. Chạy `python INGEST_KIT/validate_raw_pack.py <file_json>` đạt 100% PASS rồi đẩy vào đúng Nhánh con `sub_topic` của `taxonomy_24_clusters.json`.
