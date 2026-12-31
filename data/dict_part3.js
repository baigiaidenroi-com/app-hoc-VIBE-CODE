/* FILE: data/dict_part3.js | TU DIEN KEP PHAN 3 (NHOM E - 7 THUAT NGU SCALE-UP) */
window.HV_DATA.dict = window.HV_DATA.dict.concat([
  {
    "id": "T38",
    "group": "E",
    "name": "Strangler Fig Pattern",
    "vn": "Chiến thuật Thay Ruột Dần Dần",
    "eli6": "Nhà đang ở bị hỏng đường ống nước nhưng cả nhà vẫn phải tắm rửa mỗi ngày nên CẤM đập sập cả căn nhà xây lại. Ta lắp ống mới chạy song song, sửa xong từng phòng một (xong bếp mới tới phòng tắm) rồi mới tháo ống cũ.",
    "plain": "Kỹ thuật đại tu các siêu Monolith đang chạy thật bằng cách bọc bộ kiểm thử bên ngoài rồi tách thay dần từng phân hệ nhỏ (<=420 dòng) mà không làm gián đoạn người dùng.",
    "apps": [
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Cách duy nhất an toàn để chia nhỏ Code.gs 22.653 dòng của MedFlow và Mã.js 9.200 dòng của ELT Studio mà vẫn dùng hằng ngày không sập.",
    "promptCmd": "Áp dụng Strangler Fig Pattern lập lộ trình tách dần Monolith ra từng module <=420 dòng (bắt đầu từ Auth -> KeyHub -> Router), bọc bộ test hồi quy trước mỗi chặng và giữ người dùng chạy bình thường."
  },
  {
    "id": "T39",
    "group": "E",
    "name": "Shared Core & Starter Blueprint",
    "vn": "Bộ Khuôn Bánh Dùng Chung",
    "eli6": "Mở 4 tiệm bánh mà mỗi tiệm tự nặn 1 kiểu khuôn, tự mua 1 kiểu lò khác nhau thì hễ đổi công thức là bạn phải chạy đi sửa cả 4 tiệm. Đúc sẵn 1 bộ khuôn chuẩn xịn dùng chung — mở tiệm thứ 5, 6 chỉ việc đổ bột vào là bánh ngon ngay mẻ đầu!",
    "plain": "Gom các thành phần lặp lại (Deployer, KeyHub, Logger, QA Gate, Hiến pháp) về 1 bộ lõi dùng chung và đóng gói bộ khung khởi tạo chuẩn để đẻ app mới vững ngay từ v1.00.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Hiện 4 App đang nhân bản 4 kiểu script Deploy, Audit và KeyHub khác nhau — xây Shared Core giúp giảm 70% công sức bảo trì khi Google đổi model.",
    "promptCmd": "Thiết kế theo chuẩn Shared Core & Starter Blueprint: kế thừa bộ khung chung (Git main/staging, PROJECT_SIGNATURE, QA Gate, Fail-Closed Auth, Logger chuẩn) thay vì viết lại từ đầu."
  },
  {
    "id": "T40",
    "group": "E",
    "name": "Relational DB (Supabase / Postgres)",
    "vn": "Kho dữ liệu chuyên nghiệp thay cho sổ Excel",
    "eli6": "Quán nhỏ 50 khách thì ghi sổ tay (Google Sheets) rất tiện và miễn phí. Nhưng khi quán đông lên 1.000 khách gọi món cùng lúc, lật sổ tay sẽ tắc nghẽn — lúc đó cần chuyển sang hệ thống máy tính tiền chuyên nghiệp (Supabase/Postgres) tra cứu trong chớp mắt.",
    "plain": "Cơ sở dữ liệu quan hệ thực thụ thay cho Google Sheets khi hệ thống vượt ngưỡng vài trăm đến 1.000 người dùng đồng thời, hỗ trợ truy vấn tức thì và không bị kẹt khóa hàng đợi.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "S16 và VAM hiện chạy rất tốt trên Google Sheets cho quy mô cá nhân/4 khối lớp; khi Scale-Up >500–1.000 người dùng chỉ cần thay tầng Backend sang Supabase mà giữ nguyên Mặt tiền Web.",
    "promptCmd": "Giữ ranh giới API sạch giữa Frontend và tầng lưu trữ (Adapter Pattern) để hiện tại chạy 0đ trên Google Sheets, sau này Scale-Up lên Supabase/Postgres chỉ cần thay đúng lớp Backend."
  },
  {
    "id": "T41",
    "group": "E",
    "name": "Object Storage (Cloudflare R2 / S3)",
    "vn": "Nhà kho chứa ảnh, PDF, video tốc độ siêu thanh",
    "eli6": "Google Drive giống tủ đồ cá nhân miễn phí nhưng hay bị giới hạn số lượt khách tới xem và hết hạn thẻ sau 7 ngày. Object Storage (như Cloudflare R2 — 10GB miễn phí, 0đ băng thông) giống nhà kho chuyên nghiệp cho hàng nghìn người tải ảnh/PDF cùng lúc không bao giờ nghẽn.",
    "plain": "Dịch vụ lưu trữ file nhị phân (ảnh WebP, PDF, Audio, ảnh viết phạt) tốc độ toàn cầu, khắc phục giới hạn 15GB và lỗi hết hạn OAuth Token của Google Drive khi mở rộng.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "MedFlow phải xử lý cảnh báo hết hạn OAuth Drive sau 7 ngày; S16 lưu 395 ảnh WebP và ảnh viết phạt học sinh nộp hằng tuần — rất hợp chuyển sang R2 khi Scale-Up.",
    "promptCmd": "Thiết kế tầng lưu trữ file đính kèm (ảnh/PDF/audio) tách rời link URL để hiện tại lưu trên Google Drive, khi vượt ngưỡng dung lượng/tải có thể chuyển sang Cloudflare R2 không sửa giao diện."
  },
  {
    "id": "T42",
    "group": "E",
    "name": "Message Queue & Worker Scaling",
    "vn": "Máy bấm số thứ tự chia việc cho nhiều công nhân",
    "eli6": "Phòng khám đông bệnh nhân mà ai cũng chen vào 1 cửa sẽ kẹt cứng (như sách PDF 300 trang chặn luôn bài viết ngắn). Máy bấm số thứ tự (Message Queue) phân riêng luồng nhanh/chậm để nhiều bác sĩ (Workers) cùng khám song song không ai phải chờ oan.",
    "plain": "Hệ thống hàng đợi phân phối tác vụ bất đồng bộ cho nhiều Worker chạy song song, có cơ chế chống chết đói hàng chờ (anti-starvation) và tự thử lại khi lỗi.",
    "apps": [
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "VAM đã tách 3 làn Worker độc lập (VIDEO/BOOK/FORUM) và MedFlow dùng kỹ thuật xen kẽ TOPIC-INTERLEAVE để sách PDF dài không khóa kẹt hàng chờ Viết Bài.",
    "promptCmd": "Thiết kế hàng đợi tác vụ nền tách riêng làn việc nặng (PDF/Video) và làn việc nhanh (Text/Topic) có cơ chế chống chết đói hàng chờ và lưu checkpoint từng mẻ."
  },
  {
    "id": "T43",
    "group": "E",
    "name": "Multi-Tenant & RBAC",
    "vn": "Tòa chung cư nhiều căn hộ khóa riêng",
    "eli6": "Thay vì xây 50 căn nhà giống hệt nhau cho 50 giáo viên, bạn xây 1 tòa chung cư (Multi-Tenant): mỗi thầy cô có 1 căn hộ tách biệt (teacher_id), và trong mỗi căn hộ lại phân quyền rõ ai là Chủ nhà (Admin), ai là Khách (Học sinh/Phụ huynh) gọi là RBAC.",
    "plain": "Kiến trúc cho phép 1 hệ thống phần mềm phục vụ nhiều tổ chức/giáo viên độc lập trên cùng hạ tầng với phân quyền theo vai trò (Role-Based Access Control) cách ly dữ liệu tuyệt đối.",
    "apps": [
      "S16",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "MedFlow đã có bảng 8_TaiKhoan_Users tách Drive từng người; S16 đã có Master Brain -> Fleet Map nên sau này dễ mở rộng cho nhiều giáo viên tiếng Anh thuê dùng (SaaS).",
    "promptCmd": "Thiết kế dữ liệu sẵn cột tenantId/ownerId và phân quyền RBAC (Admin / Teacher / Student / Parent) ngay từ lớp Schema để sẵn sàng mở rộng Multi-Tenant khi thương mại hóa."
  },
  {
    "id": "T44",
    "group": "E",
    "name": "Observability & Telemetry",
    "vn": "Bảng đồng hồ đo nhịp tim toàn hệ thống",
    "eli6": "Lái xe đường dài mà không có đồng hồ báo xăng, báo nhiệt độ máy thì xe chết giữa đường mới biết. Observability là bảng đồng hồ báo trước lỗi, tốc độ phản hồi và tình trạng 18 API Key để bạn xử lý trước khi học sinh kịp nhắn tin báo hỏng.",
    "plain": "Hệ thống giám sát sức khỏe chủ động (Health Check, thu thập lỗi tự động, cảnh báo hết hạn Token/Quota) giúp 1 người vận hành mượt 4–10 app cùng lúc.",
    "apps": [
      "S16",
      "MEDFLOW",
      "VAM",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 có 08E_Error_Telemetry.gs tự tổng hợp báo lỗi 1h sáng; MedFlow có thanh pin 18 Key LIVE 25px — cần gom thành 1 trang Health Monitor chung cho cả 4 app.",
    "promptCmd": "Tích hợp cổng Health Check (?action=ping) và hộp đen Error Telemetry tự ghi lỗi kèm mã phiên bản (đã che bí mật) để giám sát chủ động sức khỏe ứng dụng."
  }
]);
