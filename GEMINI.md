# HIẾN PHÁP DỰ ÁN — HỌC VIỆN SOLO AI SYSTEMS ARCHITECT (`HOC_VIEN_SOLO_ARCHITECT`)
> Đọc đầu tiên trong mọi phiên làm việc với Gemini Pro hoặc Google Antigravity. Mọi vi phạm sẽ bị `scripts/qa_auditor_hv.py` chặn tự động trước khi đẩy code.

## 1. Nguyên Tắc Kỹ Thuật Bắt Buộc
1. **Chữ ký dự án duy nhất:** Luôn giữ nguyên `PROJECT_SIGNATURE.json` với `project_id = "HOC_VIEN_SOLO_ARCHITECT"`. Cấm trộn file từ S16, VAM, MedFlow hoặc ELT.
2. **Ngân sách dòng cứng (`<= 420` dòng/file):** Mọi tệp trong `css/`, `js/`, `gas_backend/`, `scripts/` không vượt quá 420 dòng. Cấm gộp thành Monolith.
3. **Bảo mật Fail-Closed 100%:**
   - Cấm hardcode bất kỳ API Key (`AIza...`, `gsk_...`, `ghp_...`) hay Token nào trong mã nguồn hoặc file cấu hình trong thư mục dự án.
   - Token GitHub lưu tách biệt tại `%USERPROFILE%\.hoc_vien_4app_secrets.json`.
   - Mọi nhánh `catch` xác thực trên `gas_backend/` bắt buộc trả `{ ok: false, authRequired: true }` — tuyệt đối không Fail-Open.
4. **Hạ tầng sạch 0đ:** Web PWA tĩnh (Vercel, tối ưu điện thoại 2GB RAM, 0 `backdrop-filter`, 0 `alert/confirm/prompt`) kết nối Google Apps Script (`gas_backend/`) + Google Drive (`00_HOC_VIEN_SOLO_ARCHITECT/`).
5. **Trung thực đồng bộ (OWASP A10):** Lưu 0ms cục bộ + hàng đợi gộp 1.5s đẩy Drive có kiểm tra `rev` và `LockService`. Mất mạng bắt buộc hiện đèn Đỏ trung thực, cấm báo xanh giả.
6. **Cô lập tuyệt đối từng App:** Khi xuất Super-Prompt cho App X (`S16`, `VAM`, `MedFlow`, `ELT`, `App Mới`), chỉ lấy dữ liệu thuộc App X, kiểm tra chống lẫn ngữ cảnh và lưu thẳng vào đúng thư mục App X trên Drive.

## 2. Chuẩn Sư Phạm Nội Dung
- **Công thức Kép 2 Lớp:** 100% giữ nguyên thuật ngữ kỹ thuật chuẩn (để người học quen mặt chữ và ra lệnh AI), kèm giải thích bình dân kiểu bé 6 tuổi + ví von đời thường + dẫn chứng đúng 4 App thật + câu lệnh AI có chọn Model Tier (`S+ -> C`).
- **Bảo toàn Lớp Phủ Cá Nhân:** Dữ liệu nâng cấp/thẩm định của người học nằm riêng trên Drive (`STATE_MASTER_LIVE.json`); update bản mới tuyệt đối không ghi đè mất dữ liệu người dùng.
