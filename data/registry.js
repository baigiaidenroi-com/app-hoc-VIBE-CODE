/* FILE: data/registry.js | KHUNG 6 TANG / 26 UNITS + SOP VIBE CODE A-Z (v1.3.0) */
window.HV_REGISTRY = {
  tiers: [
    {
      id: 'T0', title: 'Tầng 0: Lý Thuyết Bình Dân Bám Sát 4 App Thật',
      sub: 'Hiểu xuyên thấu 4 App trước khi chạm phím — giải thích kiểu 6 tuổi + đúng thuật ngữ.',
      gate: 'Trả lời đúng >= 8/10 tình huống thực chiến trên 4 App thật.',
      units: [
        { id: 'U0.1.1', title: 'Bản đồ 4 Tầng Hạ tầng & Phần cứng (12GB Laptop vs 2GB Học sinh)', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['Frontend vs Backend', 'Local vs Cloud', 'Static Hosting vs Serverless', 'API Proxy / Gateway', 'Cloud Worker & Cron'], goal: 'Nhìn 1 ý tưởng app biết ngay đặt từng phần vào tầng nào.' },
        { id: 'U0.1.2', title: 'Monolith vs Chia Ngăn & Đọc Hộp Đen Lỗi trong 60 Giây', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['Monolith vs Modular', 'Single Source of Truth (SSOT)', 'Structured Logging & Stack Trace'], goal: 'Đọc đúng tên file + số dòng gây lỗi trước khi hỏi AI.' },
        { id: 'U0.2.1', title: 'Bảo mật Sinh tồn: Fail-Closed Auth, Secrets, CORS & PII', apps: ['MEDFLOW', 'ELT', 'S16'], terms: ['Secrets (.env) & .gitignore', 'Fail-Closed Auth & Server Trust', 'CORS & CSP', 'PII & Access Control'], goal: 'Bắt thóp 4 lỗ hổng P0 AI cực hay viết ra.' },
        { id: 'U0.2.2', title: 'Toàn vẹn Dữ liệu Sheets, Cấm Báo Xanh Giả & Máy 2GB RAM', apps: ['S16', 'VAM', 'ELT'], terms: ['Staging vs Production', 'Schema (COL_MAP) & Safe Migration', 'Race Condition & LockService', 'Idempotency', '5 UI States & Honest Error', 'Cache-Busting'], goal: 'Hiểu bệnh ngầm khi 30 học sinh cùng bấm nộp bài lúc mạng yếu.' },
        { id: 'U0.3.1', title: 'Bản chất Git, Diff, Rollback & Hệ Điều Hành 3 Não', apps: ['S16', 'VAM', 'ELT'], terms: ['Git Repo, Branch & Diff', 'Rollback / Revert', 'MCP & Workflows'], goal: 'Phân biệt rạch ròi khi nào dùng Gemini Pro, Antigravity hay VAM/NotebookLM.' },
        { id: 'U0.3.2', title: 'Vòng Lặp 5 Nhịp: Spec SDD, Code Cứng vs AI & Chống Lách Luật', apps: ['S16', 'ELT', 'NEW_APP'], terms: ['Spec-Driven Development (SDD)', 'Workspace Rules (GEMINI.md)', 'Context Rot & Token Budget', 'Deterministic vs Probabilistic', 'Golden Dataset & AI Evals'], goal: 'Nắm kỷ luật khóa luật chống tái diễn để không bao giờ ăn may.' }
      ]
    },
    {
      id: 'T1', title: 'Tầng 1: Lưới An Toàn — Vệ Sinh Kho, Gỡ Trộn Code & Git Thật',
      sub: 'Dựng lá chắn an toàn trước khi sửa bất kỳ app thật nào.',
      gate: '4/4 App sạch rác/token trần, soan-bai-2027 hết file S16, làm được Git Rollback 30s.',
      units: [
        { id: 'U1.1.1', title: 'Quy hoạch Thư mục C:\\Dev\\ Ngoài OneDrive & Sao lưu 3-2-1', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['File Path & OneDrive Sync Lock', '3-2-1 Backup Strategy'], goal: 'Đưa toàn bộ dự án thoát bẫy Downloads/OneDrive và có bản sao lưu lạnh.' },
        { id: 'U1.1.2', title: 'Cấp cứu soan-bai-2027: Gỡ ~90 File S16 & 28 File Code_gs_* Lộ Thiên', apps: ['ELT'], terms: ['Single Source of Truth (SSOT)', 'Secrets (.env) & .gitignore'], goal: 'Làm sạch repo ELT giảm 85% rác lịch sử và chặn trùng doGet/doPost.' },
        { id: 'U1.2.1', title: 'Gắn Git Thật (main/staging), Xóa Token Trần & Rollback 30 Giây', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['Git Repo, Branch & Diff', 'Rollback / Revert', 'Staging vs Production'], goal: 'Có nút Save Game thật cho 100% dự án.' },
        { id: 'U1.2.2', title: 'Khóa Chữ Ký Dự Án (Project ID Guard) Cho Bộ Deploy Dự Phòng', apps: ['VAM', 'ELT'], terms: ['Zero-Recurrence Rule Lock', 'Single Source of Truth (SSOT)'], goal: 'Chặn đứng 100% tai nạn thả nhầm ZIP và lỗi quên thư mục vam_video_engine.' }
      ]
    },
    {
      id: 'T2', title: 'Tầng 2: Chỉ Huy AI Khép Kín — Google Antigravity & Vòng 5 Nhịp',
      sub: 'Chuyển giao mượt sang điều khiển Google Antigravity trên laptop 12GB RAM.',
      gate: 'Hoàn thành 2 bản vá thật qua Plan -> Soi Diff -> Verify -> Khóa Sổ Lỗi.',
      units: [
        { id: 'U2.1.1', title: 'Cài Đặt Google Antigravity Từ Số 0 & Tối Ưu RAM 12GB', apps: ['S16', 'VAM'], terms: ['DOM Budget, Asset & RAM Leak', 'Workspace Rules (GEMINI.md)'], goal: 'Mở thẳng kho code trong Antigravity mà máy vẫn mát mượt.' },
        { id: 'U2.1.2', title: 'Viết Hiến Pháp GEMINI.md Chống AI Lách Luật (!important / Gọi "bé")', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['Workspace Rules (GEMINI.md)', 'Zero-Recurrence Rule Lock'], goal: 'AI tự tuân thủ 100% quy chuẩn riêng không cần nhắc lại mỗi phiên.' },
        { id: 'U2.2.1', title: 'Soạn Bản Vẽ SPEC.md 1 Trang Trên Gemini Pro & Chống Context Rot', apps: ['S16', 'ELT'], terms: ['Spec-Driven Development (SDD)', 'Context Rot & Token Budget'], goal: 'Chốt phạm vi file được sửa & vùng cấm đụng trước khi viết 1 dòng code.' },
        { id: 'U2.2.2', title: 'Thực Chiến Vòng Plan -> Soi Diff -> Verify -> Ghi BUG_LEDGER', apps: ['S16', 'VAM'], terms: ['Plan - Diff - Verify', 'Git Repo, Branch & Diff'], goal: 'Sửa lỗi thật không qua ZIP, soi từng dòng đỏ/xanh trước khi bấm duyệt.' }
      ]
    },
    {
      id: 'T3', title: 'Tầng 3: Trị Bệnh P0 Bảo Mật, Soi Mạng F12 & Toàn Vẹn Sheets',
      sub: 'Diệt sạch lỗ hổng nghiêm trọng và tự kiểm chứng độc lập bằng mắt thường.',
      gate: '0 lỗ hổng P0 trên 4 App; tự soi F12 Network khoanh lỗi trong 60 giây.',
      units: [
        { id: 'U3.1.1', title: 'Vá Dứt Điểm 2 Lỗ Hổng P0 MedFlow (Fail-Closed Auth & Worker Secret)', apps: ['MEDFLOW'], terms: ['Fail-Closed Auth & Server Trust', 'API Proxy / Gateway', 'CORS & CSP'], goal: 'Khóa kín 18 API Key và GitHub Token khỏi truy cập trái phép.' },
        { id: 'U3.1.2', title: 'Cầm Tay Soi F12 DevTools (Network/Sources) & Bảo Vệ Dữ Liệu PII', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT'], terms: ['DevTools Network & HTTP Codes', 'PII & Access Control'], goal: 'Tự kiểm tra 0 lộ key và 0 lộ điểm chéo sau mỗi lần deploy.' },
        { id: 'U3.2.1', title: 'Chuẩn Hóa Cột COL_MAP & Di Dời Bảng Sheets An Toàn (Safe Migration)', apps: ['S16', 'VAM'], terms: ['Schema (COL_MAP) & Safe Migration', 'Staging vs Production'], goal: 'Thêm cột mới vào bảng điểm L6-L9 không bao giờ lệch tên/điểm.' },
        { id: 'U3.2.2', title: 'Test Rút Wi-Fi Cấm Báo Xanh Giả, Chống Bấm Đúp & Tự Động Sao Lưu 3-2-1', apps: ['S16', 'ELT'], terms: ['5 UI States & Honest Error', 'Idempotency', 'Race Condition & LockService', '3-2-1 Backup Strategy'], goal: 'Bảo đảm mất mạng không mất dữ liệu và không hiện đèn xanh giả.' }
      ]
    },
    {
      id: 'T4', title: 'Tầng 4: Chuyên Sâu Song Song — Web 2GB RAM (4A) & Python/AI (4B)',
      sub: 'Tối ưu sâu theo 2 nhánh Web/PWA/GAS và Python/Cloud Worker/Evals.',
      gate: 'S16 đạt >=8.5/10 (0 FAIL POV); Pipeline Python có venv, logging & Golden Dataset.',
      units: [
        { id: 'U4A.1', title: '[4A] Chữa Bệnh HTML Nặng (1.2-3.2MB), Nén Ảnh & Cache-Busting PWA', apps: ['S16', 'VAM', 'ELT'], terms: ['DOM Budget, Asset & RAM Leak', 'Cache-Busting', 'PWA & Service Worker'], goal: 'Máy học sinh 2GB RAM tải nhanh, cập nhật bản mới không kẹt cache.' },
        { id: 'U4A.2', title: '[4A] Dứt Điểm Xung Đột CSS (!important S16) & Trần localStorage VAM', apps: ['S16', 'VAM'], terms: ['Single Source of Truth (SSOT)', 'DOM Budget, Asset & RAM Leak'], goal: 'Thống nhất 1 nguồn chân lý giao diện và chống đầy bộ nhớ trình duyệt.' },
        { id: 'U4A.3', title: '[4A] Đọc Báo Cáo Robot POV & Đóng Sạch 5 Ca FAIL Của S16', apps: ['S16'], terms: ['Regression Testing & Robot E2E', 'Race Condition & LockService'], goal: 'Chạy 4_TEST_NGAM_A_Z.bat đạt 0 FAIL và Ledger lệch 0V.' },
        { id: 'U4B.1', title: '[4B] Hộp Đồ Nghề venv, Hộp Đen logging & Khuôn .bat Không Chết Ngầm', apps: ['S16', 'VAM', 'ELT'], terms: ['venv & requirements.txt', 'Structured Logging & Stack Trace', 'Process Isolation & Cookie Lock'], goal: 'Thay print() bằng log chuẩn và giữ tiến trình Windows ổn định.' },
        { id: 'U4B.2', title: '[4B] Xoay Vòng 18 Key, Dự Phòng Offline & Tối Ưu Hạn Mức GitHub Actions', apps: ['S16', 'VAM', 'MEDFLOW'], terms: ['Key Rotation, Rate Limit 429 & Fallback', 'Cloud Worker & Cron'], goal: 'Ngắt Wi-Fi giữa lúc OCR vẫn xong qua RapidOCR; giảm 70% phút Cron thừa.' },
        { id: 'U4B.3', title: '[4B] Xây Bộ Đề Chuẩn Vàng (Golden Dataset) & Tự Chấm AI Evals', apps: ['S16', 'ELT', 'NEW_APP'], terms: ['Golden Dataset & AI Evals', 'Deterministic vs Probabilistic'], goal: 'Tự đo % chính xác thẻ <u> và 100% Plain Text => dán sạch MS Word.' }
      ]
    },
    {
      id: 'T5', title: 'Tầng 5: Shared Core, Phẫu Thuật Monolith, Scale-Up & Đẻ App Mới',
      sub: 'Hợp nhất lõi dùng chung, nâng cấp quy mô và xây App #5, #6... chuẩn 8.5/10 ngay ngày đầu.',
      gate: 'Hoàn thiện Shared Toolkit + tách chặng 1 Monolith + xuất xưởng App/Phân hệ mới >=8.5/10.',
      units: [
        { id: 'U5.1.1', title: 'Xây Bộ Lõi Dùng Chung (_SHARED_TOOLKIT) + Antigravity Workflows & MCP Nhẹ', apps: ['S16', 'VAM', 'MEDFLOW', 'ELT', 'NEW_APP'], terms: ['Shared Core & Starter Blueprint', 'MCP & Workflows'], goal: 'Chấm dứt nhân bản Deployer/KeyHub/Audit ở 4 nơi khác nhau.' },
        { id: 'U5.1.2', title: 'Phẫu Thuật Monolith Không Gián Đoạn (Strangler Fig Pattern)', apps: ['MEDFLOW', 'ELT'], terms: ['Strangler Fig Pattern', 'Monolith vs Modular', 'Regression Testing & Robot E2E'], goal: 'Tách dần Code.gs 22.653 dòng / Mã.js 9.200 dòng mà người dùng vẫn chạy êm.' },
        { id: 'U5.2.1', title: 'Bản Đồ Scale-Up: Ngưỡng Lên Supabase, Cloudflare R2, Queue & Multi-Tenant', apps: ['S16', 'VAM', 'MEDFLOW', 'NEW_APP'], terms: ['Relational DB (Supabase / Postgres)', 'Object Storage (Cloudflare R2 / S3)', 'Message Queue & Worker Scaling', 'Multi-Tenant & RBAC'], goal: 'Biết chính xác mốc nào cần rời Sheets/Drive mà giữ nguyên 100% Mặt tiền.' },
        { id: 'U5.2.2', title: 'Đóng Gói 2 Khuôn Đúc App Mới (Starter Blueprint) & Dự Án Tốt Nghiệp', apps: ['NEW_APP'], terms: ['Shared Core & Starter Blueprint', 'Spec-Driven Development (SDD)', 'Observability & Telemetry'], goal: 'Xây mới 1 sản phẩm đạt >=8.5/10 ngay từ phiên bản v1.00, không ăn may.' }
      ]
    }
  ],

  sopStages: [
    {
      code: 'A', name: 'GĐ A — Ý Tưởng → Bản Vẽ Kiến Trúc (Idea → Spec)', tier: 'S+', tool: 'Gemini Pro Chat',
      think: 'Chốt bài toán thật là gì? Chia việc vào 4 tầng nào (Mặt tiền / Proxy / Hậu trường / Worker)? Phần nào bắt buộc làm bằng Code cứng (tính điểm, định dạng `=>`, thẻ `<u>`), phần nào mới giao AI?',
      prepare: 'Ghi rõ ràng buộc máy yếu (Laptop 12GB RAM, Mobile 2GB RAM), danh sách ca lỗi biên (mất Wi-Fi, bấm đúp, dữ liệu rỗng) và vùng cấm sửa.',
      gate: 'Có file SPEC.md 1–2 trang rõ Đầu vào / Đầu ra / File được chạm / Tiêu chí Đậu-Trượt.',
      prompt: 'VAI TRÒ: Principal AI Systems Architect. CẤM CODE NGAY.\nDỰ ÁN: [TEN_APP] | Ràng buộc: Mobile 2GB RAM, Laptop 12GB RAM, tách file <=420 dòng.\nYÊU CẦU: Tôi muốn làm tính năng [MO_TA_Y_TUONG]. Hãy giúp tôi:\n1. Phân tách rõ Việc Cứng (Code) vs Việc Mềm (AI).\n2. Chỉ ra 5 rủi ro ngầm (bảo mật Fail-Closed, mất mạng, Race Condition, kẹt cache).\n3. Xuất bản vẽ SPEC.md ngắn gọn 1 trang kèm danh sách đúng các file được phép sửa và Vùng Cấm Đụng.'
    },
    {
      code: 'B', name: 'GĐ B — Dựng Móng & Khóa Luật (Foundation & Rules)', tier: 'S', tool: 'Google Antigravity + Khuôn Đúc',
      think: 'Kho code đã nằm ngoài OneDrive chưa? Có 2 nhánh main/staging chưa? Bí mật/Token đã tách khỏi thư mục code chưa?',
      prepare: 'Khởi tạo .git, .gitignore thép, PROJECT_SIGNATURE.json và Hiến pháp GEMINI.md khóa phong cách/xưng hô/trần dòng.',
      gate: '0 token nằm trong code, chạy QA Gate đạt 100%, có link Staging Preview tách rời Production.',
      prompt: 'Đọc GEMINI.md và SPEC.md trước tiên. Hãy dựng bộ khung ban đầu cho [TEN_APP] theo đúng cấu trúc mô-đun <=420 dòng/file, tách sạch secrets ra ngoài repo, có .gitignore chuẩn và Auth Fail-Closed 100%. Trình bày Kế hoạch (Plan) các file sẽ tạo để tôi duyệt trước khi viết.'
    },
    {
      code: 'C', name: 'GĐ C — Thi Công Từng Mảnh (Iterative Diff Build)', tier: 'S', tool: 'Google Antigravity',
      think: 'Chỉ làm từng lô nhỏ 3–5 mục liên quan để tránh Context Rot. Tuyệt đối không bấm Accept All theo cảm tính.',
      prepare: 'Chỉ nạp đúng 2–4 file liên quan + file SPEC.md. Nếu phiên làm việc vượt 15 lượt -> xuất Handoff <300 từ mở phiên mới.',
      gate: 'Soi git diff thấy chỉ đúng các file trong Spec thay đổi; 0 dấu hiệu AI lách luật (!important, getRange số cột cứng).',
      prompt: 'Thực thi ĐÚNG Đợt [SO_DOT] trong SPEC.md. Quy tắc thép:\n1. Trình bày Plan chi tiết sẽ sửa hàm nào ở file nào.\n2. Chỉ sửa phẫu thuật (Diff), KHÔNG viết lại file dài, KHÔNG chạm vào Vùng Cấm Đụng.\n3. Không dùng alert/confirm/hiệu ứng mờ nặng, mọi nhánh catch đều báo lỗi trung thực (cấm báo xanh giả).'
    },
    {
      code: 'D', name: 'GĐ D — Double-Check 3 Lớp & Lên Sóng (3-Layer QA → Prod)', tier: 'A', tool: 'QA Tự Động + Bạn Tự Bấm 5 Phút',
      think: 'Chạy được trên demo chưa chắc sống được lúc 30 học sinh dùng thật. Phải kiểm đủ 3 lớp độc lập.',
      prepare: 'Lớp 1: Chạy QA Gate + Golden Dataset. Lớp 2: F12 Console (0 đỏ), F12 Sources (0 lộ AIza/gsk_/ghp_), F12 Network. Lớp 3: Rút Wi-Fi bấm Lưu + giả lập 3G chậm / CPU 4x.',
      gate: 'Đạt 100% 3 lớp trên staging + đã có bản Backup 3-2-1 rồi mới gộp sang main.',
      prompt: 'VAI TRÒ: Giám khảo Kiểm toán Độc lập (khắt khe, cấm khen xã giao). Đọc bản git diff sau và kiểm tra 5 chốt:\n1. Có lỗ hổng Fail-Open Auth, lộ Key hay XSS innerHTML không?\n2. Có nhánh catch nào báo xanh giả hoặc nuốt bản sửa khi inFlight không?\n3. Có vi phạm luật trong GEMINI.md hay vượt trần 420 dòng không?\n4. Liệt kê đúng 5 thao tác tôi cần tự bấm trên trình duyệt & điện thoại để nghiệm thu trong 5 phút.'
    },
    {
      code: 'E', name: 'GĐ E — Hậu Kỳ Vận Hành, Vá Lỗi & Khóa Chống Lặp', tier: 'S+', tool: 'Gemini Pro (Soi Gốc) -> Antigravity (Vá)',
      think: 'Khi gặp lỗi: KHÔNG chụp màn hình mơ hồ. Tự đọc 3 dòng cuối Stack Trace hoặc F12 Network xem lỗi ở tầng nào.',
      prepare: 'Lập Phiếu Lỗi 3 dòng (File + Dòng + Triệu chứng thật). Vá xong PHẢI ghi vào BUG_LEDGER.md + thêm luật vào GEMINI.md + thêm 1 ca test tái hiện.',
      gate: 'Ca lỗi tái hiện bị chặn 100%, số lỗi cũ lặp lại = 0, luôn có nút Rollback 30 giây.',
      prompt: 'ĐÂY LÀ LỖI THẬT TRÊN [TEN_APP]: [DAN_3_DONG_LOI].\nYêu cầu vá tận gốc theo 4 chốt Zero-Recurrence:\n1. Tìm đúng nguyên nhân gốc tại 1 nơi duy nhất (SSOT), cấm vá if lẻ chắp vá.\n2. Vá phẫu thuật bằng Diff trên nhánh staging.\n3. Viết thêm 1 ca test tự động tái hiện đúng lỗi này.\n4. Cập nhật 1 dòng vào BUG_LEDGER.md và 1 dòng luật cấm tái phạm vào GEMINI.md.'
    },
    {
      code: 'F', name: 'GĐ F — Đại Tu Monolith & Scale-Up Quy Mô', tier: 'S+', tool: 'Gemini Pro + Antigravity',
      think: 'Cấm đập nhà đang ở xây lại 1 lần. Chỉ lên Supabase/R2/Multi-Tenant khi chạm đúng ngưỡng tải thật.',
      prepare: 'Áp dụng Strangler Fig Pattern: bọc bộ test hồi quy trước -> tách từng phòng nhỏ <=420 dòng -> gom công cụ trùng sang _SHARED_TOOLKIT.',
      gate: 'Điểm Pháp y >= 7.5–9/10; người dùng hiện tại không gián đoạn; giữ nguyên 100% Mặt tiền khi đổi Hậu trường.',
      prompt: 'Áp dụng Strangler Fig Pattern để lập lộ trình tách dần Monolith [TEN_FILE_MONOLITH] của [TEN_APP] thành các module <=420 dòng mà KHÔNG làm gián đoạn người dùng đang chạy.\nChia thành 4 chặng an toàn (bắt đầu từ Auth & KeyHub), nêu rõ bộ test hồi quy cần bọc trước mỗi chặng và cách Rollback tức thì nếu có sự cố.'
    }
  ]
};
