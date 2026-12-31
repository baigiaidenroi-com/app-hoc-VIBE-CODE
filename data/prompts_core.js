/* FILE: data/prompts_core.js | 24 LENH AI CHUAN KY SU (GD A-F, TIER S+ -> C) */
window.HV_DATA.prompts = window.HV_DATA.prompts.concat([
  {
    "id": "PRM-01",
    "title": "Chốt Bản Vẽ SPEC 1 Trang (Cấm Code Trước)",
    "stage": "A",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Spec-Driven Development (SDD)",
      "Deterministic vs Probabilistic"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "VAI TRÒ: Principal AI Systems Architect. CẤM VIẾT CODE Ở LƯỢT NÀY.\nDỰ ÁN: {{APP}} | Ràng buộc: Laptop 12GB RAM, Mobile 2GB RAM, mọi file <=420 dòng.\nNHIỆM VỤ: Phân tích yêu cầu [GHI_YEU_CAU] -> (1) Tách rõ Việc Cứng (Code) vs Việc Mềm (AI); (2) Chỉ ra 5 rủi ro ngầm (mất mạng, bấm đúp, lộ quyền, kẹt cache); (3) Xuất SPEC.md 1 trang gồm đúng danh sách file được chạm, Vùng Cấm Đụng và Tiêu chí Đậu/Trượt."
  },
  {
    "id": "PRM-02",
    "title": "Phân Tầng Hạ Tầng 4 Lớp Cho Ý Tưởng App Mới",
    "stage": "A",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Frontend vs Backend",
      "Local vs Cloud",
      "Static Hosting vs Serverless",
      "Cloud Worker & Cron"
    ],
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "body": "Tôi muốn xây mới {{APP}} với mục tiêu [MO_TA_NGAN]. Hãy thiết kế Bản đồ Kiến trúc 4 tầng 0đ (Mặt tiền Vercel / API Proxy / Hậu trường GAS-Sheets / Worker Python hoặc GitHub Actions) phù hợp laptop 12GB RAM và điện thoại 2GB RAM. Giải thích rõ vì sao đặt từng phần ở tầng đó."
  },
  {
    "id": "PRM-03",
    "title": "Phản Biện Gắt Ý Tưởng & Cắt Bỏ Tính Năng FOMO Thừa",
    "stage": "A",
    "tier": "S+",
    "impact": "P1",
    "terms": [
      "Context Rot & Token Budget",
      "Monolith vs Modular"
    ],
    "apps": [
      "NEW_APP",
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Đóng vai Kiến trúc sư Phản biện Khắt khe (CẤM khen xã giao). Đọc danh sách tính năng dự kiến cho {{APP}}: [DAN_Y_TUONG]. Hãy phân loại thẳng vào 3 giỏ: (1) Bắt buộc làm lõi MVP; (2) Để dành Giai đoạn 2; (3) Cắt bỏ vì gây phình Monolith / nặng RAM / ít giá trị thực tế."
  },
  {
    "id": "PRM-04",
    "title": "Thiết Kế Khung Dữ Liệu Schema (COL_MAP) Chống Lệch Cột",
    "stage": "A",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Schema (COL_MAP) & Safe Migration",
      "Single Source of Truth (SSOT)"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Thiết kế Schema bảng Google Sheets cho {{APP}} dùng bảng ánh xạ hằng COL_MAP theo tên tiêu đề cột (cấm đọc bằng số cột cứng trong getRange). Xác định rõ Khóa chính (ID), cột thời gian GMT+7, cơ chế chống trùng lặp (Idempotency) và quy tắc thêm cột mới ở cuối bảng (Safe Migration)."
  },
  {
    "id": "PRM-05",
    "title": "Soạn Hiến Pháp Dự Án GEMINI.md Chống AI Lách Luật",
    "stage": "B",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Workspace Rules (GEMINI.md)",
      "Zero-Recurrence Rule Lock"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Hãy soạn file GEMINI.md (Hiến pháp dự án) ngắn gọn dưới 60 dòng đặt tại thư mục gốc {{APP}}, khóa cứng: (1) Trần <=420 dòng/file; (2) Vùng Cấm Đụng (cấm lách luật bằng !important, giữ nguyên style & xưng hô); (3) Bảo mật Fail-Closed & 0 lộ key; (4) Chuẩn 5 UI States & cấm báo xanh giả."
  },
  {
    "id": "PRM-06",
    "title": "Khởi Tạo Bộ Khung Sạch Theo Khuôn Đúc (Starter Blueprint)",
    "stage": "B",
    "tier": "S",
    "impact": "SCALE",
    "terms": [
      "Shared Core & Starter Blueprint",
      "Secrets (.env) & .gitignore",
      "Git Repo, Branch & Diff"
    ],
    "apps": [
      "NEW_APP"
    ],
    "body": "Đọc GEMINI.md và SPEC.md. Hãy dựng bộ khung khởi tạo sạch cho {{APP}} nằm ngoài OneDrive, gồm: PROJECT_SIGNATURE.json, .gitignore thép (chặn .env/token/venv/log/zip), cấu trúc tách mô-đun css/js/data/gas_backend <=420 dòng/file, vercel.json đủ Security Headers và nhánh staging. Trình bày Plan cây thư mục để tôi duyệt trước."
  },
  {
    "id": "PRM-07",
    "title": "Tách Sạch Môi Trường Staging & Production",
    "stage": "B",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Staging vs Production",
      "3-2-1 Backup Strategy"
    ],
    "apps": [
      "VAM",
      "MEDFLOW",
      "ELT",
      "S16"
    ],
    "body": "Lập kế hoạch tách hoàn toàn Staging vs Production cho {{APP}} (nhánh Git staging + Vercel Preview URL + bản sao Google Sheets/Drive thử nghiệm), đảm bảo mọi thao tác thử nghiệm trên Staging có 0% khả năng chạm vào dữ liệu thật Production."
  },
  {
    "id": "PRM-08",
    "title": "Dọn Rác Kho Ô Nhiễm & Xóa Bí Mật Trần Khỏi Repo",
    "stage": "B",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Secrets (.env) & .gitignore",
      "Single Source of Truth (SSOT)"
    ],
    "apps": [
      "ELT",
      "S16",
      "VAM",
      "MEDFLOW"
    ],
    "body": "Kiểm kê và lập Plan dọn sạch kho {{APP}}: (1) Liệt kê 100% file thừa/bản sao cũ/file trộn nhầm từ app khác cần gỡ bỏ (nhưng sao lưu lạnh trước); (2) Di dời toàn bộ Token/Key ra ngoài thư mục dự án; (3) Cập nhật .gitignore để vĩnh viễn không đẩy rác lên Vercel/GitHub."
  },
  {
    "id": "PRM-09",
    "title": "Thi Công Phẫu Thuật Theo Vòng Plan -> Soi Diff -> Verify",
    "stage": "C",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Plan - Diff - Verify",
      "Monolith vs Modular"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Thực thi ĐÚNG Đợt [SO_DOT] trong SPEC.md trên nhánh staging của {{APP}}.\nQuy tắc bắt buộc:\n1. Trình bày Plan chi tiết sửa hàm nào ở file nào.\n2. Chỉ áp dụng Diff phẫu thuật (KHÔNG viết lại cả file dài), giữ mọi file <=420 dòng.\n3. Cấm chạm Vùng Cấm Đụng trong GEMINI.md."
  },
  {
    "id": "PRM-10",
    "title": "Xây Đủ 5 Trạng Thái UI & Cấm Báo Xanh Giả (OWASP A10)",
    "stage": "C",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "5 UI States & Honest Error",
      "Idempotency"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Nâng cấp luồng lưu/đồng bộ trên {{APP}} đạt chuẩn 5 UI States + Honest Error: (1) Khóa nút chống bấm đúp (Idempotency) + hàng đợi gộp 1 khe không nuốt bản sửa khi inFlight; (2) Mọi nhánh catch và !res.ok bắt buộc hiện cảnh báo Đỏ/Cam kèm nút Thử lại, cấm tuyệt đối báo xanh giả."
  },
  {
    "id": "PRM-11",
    "title": "Bọc Khóa LockService & Kiểm Tra rev Chống Ghi Đè Chéo",
    "stage": "C",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Race Condition & LockService",
      "Idempotency"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Rà soát toàn bộ hàm ghi dữ liệu trong Backend của {{APP}}: bọc mọi thao tác ghi Google Sheets/Drive trong LockService.getScriptLock() (có finally releaseLock), kiểm tra mã txId chống trùng lặp và kiểm tra số phiên bản rev để PC và Điện thoại không ghi đè mất dữ liệu của nhau."
  },
  {
    "id": "PRM-12",
    "title": "Xuất Bản Bàn Giao Ngữ Cảnh <300 Từ Chống Context Rot",
    "stage": "C",
    "tier": "A",
    "impact": "P1",
    "terms": [
      "Context Rot & Token Budget"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Phiên làm việc trên {{APP}} đã đủ dài. Hãy xuất 1 bản Handoff Brief dưới 300 từ gồm đúng 4 mục: (1) Đã hoàn thành & Pass test gì; (2) Các file vừa đổi kèm tóm tắt 1 dòng; (3) Việc dở dang tiếp theo; (4) Các ràng buộc cấm quên — để tôi mở phiên chat mới sạch ngữ cảnh."
  },
  {
    "id": "PRM-13",
    "title": "Kiểm Toán Bảo Mật P0 (Fail-Closed, CORS, Lộ Key & PII)",
    "stage": "D",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Fail-Closed Auth & Server Trust",
      "CORS & CSP",
      "PII & Access Control"
    ],
    "apps": [
      "MEDFLOW",
      "S16",
      "VAM",
      "ELT"
    ],
    "body": "VAI TRÒ: Kiểm toán viên Bảo mật Độc lập (cấm sửa code ngay). Soi toàn bộ mã nguồn {{APP}} theo 5 chốt P0:\n1. Mọi nhánh catch xác thực có Fail-Closed (trả ok:false) không?\n2. Mọi endpoint Worker/Proxy có đòi mật mã thật không?\n3. CORS có đang mở dấu * không?\n4. Có API Key/Token/Sheet ID nhạy cảm nào lộ ra Frontend không?\n5. Có API nào trả thừa PII của người dùng khác không?"
  },
  {
    "id": "PRM-14",
    "title": "Kiểm Định Độc Lập Bản git diff Trước Khi Gộp Main",
    "stage": "D",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Git Repo, Branch & Diff",
      "Regression Testing & Robot E2E"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Đọc bản git diff sau của {{APP}} và phản biện thẳng thắn: (1) Có dòng nào AI lách luật GEMINI.md (dùng !important đè gốc, gọi sai xưng hô, vượt 420 dòng) không? (2) Có nguy cơ gây lỗi dây chuyền sang tính năng cũ không? (3) Chốt 5 thao tác tôi cần tự bấm trong 5 phút trên Chrome PC & Điện thoại."
  },
  {
    "id": "PRM-15",
    "title": "Kiểm Toán Hiệu Năng Điện Thoại 2GB RAM & Phá Cache PWA",
    "stage": "D",
    "tier": "A",
    "impact": "P1",
    "terms": [
      "DOM Budget, Asset & RAM Leak",
      "Cache-Busting",
      "PWA & Service Worker"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Soi tối ưu di động 2GB RAM cho {{APP}}: (1) Liệt kê file HTML/JS/ảnh nặng bất thường cần tách lười hoặc nén WebP <80KB; (2) Kiểm tra rò rỉ createObjectURL, setInterval chạy khi ẩn tab, lạm dụng localStorage; (3) Kiểm tra vercel.json + sw.js đảm bảo cập nhật bản mới không kẹt cache và không ép tải lại tài nguyên nặng vô ích."
  },
  {
    "id": "PRM-16",
    "title": "Xây Bộ Đề Chuẩn Vàng (Golden Dataset) & Script AI Evals",
    "stage": "D",
    "tier": "A",
    "impact": "P1",
    "terms": [
      "Golden Dataset & AI Evals",
      "Deterministic vs Probabilistic"
    ],
    "apps": [
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "body": "Viết script kiểm định tự động (AI Evals) chạy trên bộ Golden Dataset của {{APP}} để chấm điểm % Pass/Fail khách quan cho các tiêu chí cứng (giữ 100% thẻ gạch chân <u>, xuất 100% Plain Text dùng => không sót **/*, 0 mất câu hỏi). In bảng báo cáo rõ ca nào Trượt và lý do."
  },
  {
    "id": "PRM-17",
    "title": "Chẩn Đoán Nguyên Nhân Gốc Từ Stack Trace & F12 Network",
    "stage": "E",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Structured Logging & Stack Trace",
      "DevTools Network & HTTP Codes"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "KHÔNG VÁ BĂNG KEO CHE TRIỆU CHỨNG. Đây là dữ liệu lỗi thật trên {{APP}} (3 dòng Stack Trace / mã HTTP F12 Network): [DAN_LOI]. Hãy truy đúng nguyên nhân gốc (Root Cause), chỉ rõ lỗi ở tầng Frontend / Proxy / Backend / Worker và đề xuất phương án vá tại 1 chỗ duy nhất (SSOT)."
  },
  {
    "id": "PRM-18",
    "title": "Vá Lỗi Phẫu Thuật + Khóa Chống Tái Diễn (4 Chốt Thép)",
    "stage": "E",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Zero-Recurrence Rule Lock",
      "Single Source of Truth (SSOT)",
      "Plan - Diff - Verify"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Vá lỗi [MA_LOI] trên {{APP}} theo đủ 4 chốt Zero-Recurrence:\n1. Vá đúng gốc tại trung tâm dùng chung (SSOT), trình bày Diff trước.\n2. Thêm 1 bài test tự động tái hiện đúng lỗi vừa chụp.\n3. Ghi nguyên nhân + cách phòng vào BUG_LEDGER.md.\n4. Thêm 1 dòng luật cấm tái phạm vào GEMINI.md."
  },
  {
    "id": "PRM-19",
    "title": "Nâng Cấp Python Local: venv + Rotating Logging + .bat Chuẩn",
    "stage": "E",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "venv & requirements.txt",
      "Structured Logging & Stack Trace",
      "Process Isolation & Cookie Lock"
    ],
    "apps": [
      "S16",
      "VAM",
      "ELT"
    ],
    "body": "Chuẩn hóa công cụ Python cục bộ của {{APP}} trên laptop Windows 12GB RAM: (1) Đóng gói requirements.txt nhẹ (0 PyTorch bloat); (2) Thay print() bằng RotatingFileHandler (2MB, tự che API Key); (3) Chuẩn hóa file .bat (CRLF, UTF-8, bắt đúng Exit Code, không tắt đột ngột khi lỗi, dùng Edge cookie nếu cần)."
  },
  {
    "id": "PRM-20",
    "title": "Tối Ưu Xoay 18 Key (Model-First) & Dự Phòng Offline 429/503",
    "stage": "E",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "Key Rotation, Rate Limit 429 & Fallback"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Kiểm tra và nâng cấp AI Router của {{APP}}: đảm bảo xoay hết dàn Key sống trên đúng Model chọn (Model-First), tự tách cooldown 429-RPM (65s) vs 429-RPD, bỏ qua nhanh 503 sau 2 lần gặp và tự hạ cấp êm xuống tầng dự phòng (Groq hoặc RapidOCR CPU ONNX offline) khi mất mạng."
  },
  {
    "id": "PRM-21",
    "title": "Phẫu Thuật Monolith Bằng Strangler Fig Pattern (4 Chặng)",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Strangler Fig Pattern",
      "Monolith vs Modular",
      "Regression Testing & Robot E2E"
    ],
    "apps": [
      "MEDFLOW",
      "ELT"
    ],
    "body": "Áp dụng Strangler Fig Pattern lập lộ trình tách dần Monolith [TEN_FILE] của {{APP}} thành các module <=420 dòng mà KHÔNG làm gián đoạn người dùng đang chạy.\nChia đúng 4 chặng (Chặng 1: Auth & Secrets -> Chặng 2: KeyHub -> Chặng 3: Router -> Chặng 4: Nghiệp vụ), ghi rõ test hồi quy bọc ngoài từng chặng và cách Rollback 30s."
  },
  {
    "id": "PRM-22",
    "title": "Tối Ưu GitHub Actions Worker Tiết Kiệm 70% Phút Miễn Phí",
    "stage": "F",
    "tier": "B",
    "impact": "P1",
    "terms": [
      "Cloud Worker & Cron",
      "Message Queue & Worker Scaling"
    ],
    "apps": [
      "MEDFLOW",
      "VAM"
    ],
    "body": "Rà soát các file .github/workflows/*.yml của {{APP}}: loại bỏ lịch Cron chạy dày đặc (như */10 đốt 144 lượt/ngày), chuyển sang đánh thức tức thì bằng repository_dispatch khi người dùng thêm việc + Cron dự phòng 6 tiếng/lần, và bảo đảm tách làn chống chết đói hàng chờ."
  },
  {
    "id": "PRM-23",
    "title": "Xây Đường Ống Hậu Xử Lý Nhanh / Phân Loại Rác (Tier B/C)",
    "stage": "F",
    "tier": "B",
    "impact": "SCALE",
    "terms": [
      "Deterministic vs Probabilistic",
      "Key Rotation, Rate Limit 429 & Fallback"
    ],
    "apps": [
      "VAM",
      "MEDFLOW",
      "S16"
    ],
    "body": "Thiết kế tác vụ chạy khối lượng lớn (gắn Tag, lọc tin rác, phân loại bài học, bóc băng STT) cho {{APP}} sử dụng nhóm Model Tier B (Flash-Lite 500 RPD / Gemma 14.4K RPD) và dự phòng Tier C (Groq Llama/Whisper) để không đụng vào quỹ hạn mức Elite Tier S+."
  },
  {
    "id": "PRM-24",
    "title": "Lập Lộ Trình Scale-Up Lên Supabase + Cloudflare R2 + Multi-Tenant",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Relational DB (Supabase / Postgres)",
      "Object Storage (Cloudflare R2 / S3)",
      "Multi-Tenant & RBAC",
      "Observability & Telemetry"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Giả sử {{APP}} tăng gấp 20 lần người dùng (vượt 1.000 người hoặc mở cho 50 giáo viên dùng chung). Hãy vẽ bản đồ Scale-Up giữ nguyên 100% Mặt tiền Frontend: (1) Thiết kế bảng Supabase Postgres + RLS theo tenantId; (2) Chuyển ảnh/PDF sang Cloudflare R2; (3) Kịch bản di dời dữ liệu không mất 1 dòng nào từ Google Sheets/Drive."
  }
]);
