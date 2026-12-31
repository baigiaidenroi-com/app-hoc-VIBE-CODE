# SỔ LỖI CHỐNG TÁI DIỄN (BUG LEDGER) — HỌC VIỆN SOLO ARCHITECT
| Mã | Ngày | Nguyên nhân gốc cần phòng ngừa (Kế thừa từ 4 App thật) | Chốt khóa vĩnh viễn trong App này |
| :--- | :--- | :--- | :--- |
| **PREV-01** | 31/12/2026 | Thả nhầm ZIP của app khác gây trộn chéo code (vụ `BO_V9` vào `soan-bai-2027`). | Khóa cứng `PROJECT_SIGNATURE.json` (`project_id`) trong `auto_deployer.py`. |
| **PREV-02** | 31/12/2026 | Lưu GitHub PAT Token trần trong thư mục code (`ELT/config_deploy.json`). | Tách 100% secrets ra `%USERPROFILE%\.hoc_vien_4app_secrets.json` + chặn ở QA Gate. |
| **PREV-03** | 31/12/2026 | Lỗ hổng Auth Fail-Open & Worker Secret trên `MedFlow`. | Ép Fail-Closed 100% bằng PIN SHA-256 + Session Token trong `00_Core_Auth.gs`. |
| **PREV-04** | 31/12/2026 | Bỏ sót thư mục khi liệt kê cứng file deploy (`VAM`). | Dùng quét đệ quy tự động trên toàn bộ cây thư mục chuẩn + Git thật. |
| **PREV-05** | 31/12/2026 | Nhân đôi thư mục x2 trên Drive & ghi đè chéo PC↔Mobile. | Lưu `folderIds` trong `PropertiesService` dưới `LockService` + kiểm tra số phiên bản `rev`. |
