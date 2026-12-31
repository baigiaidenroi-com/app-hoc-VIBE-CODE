/* FILE: data/ext36/c6_lessons.js | CHANG 6 FULL: K35 & K36 (CAPSTONE 4 TUAN & KIEM TIEN SEPAY/VIETQR/POLAR) */
Object.assign(window.HV_DATA.extUnits, {
  "K35": {
    "id": "K35",
    "mantra": "Capstone = Chạy thật + Vấn đề thật + Người dùng thật + Bạn giải thích được — Deploy ngay từ Tuần 1 và Đóng băng tính năng (Feature Freeze) từ đầu Tuần 4!",
    "tldr": [
      "Món 'ra nghề' của đầu bếp: tiêu chí số 1 không phải 'nhiều tính năng' mà là có đường link chạy thật, có ít nhất 3–5 người ngoài bạn dùng thử, và BẠN giải thích được dữ liệu lưu ở đâu, bảo mật thế nào.",
      "Chọn bài toán vừa miếng trong 4 tuần bằng 4 câu hỏi (Ai đang khổ? Họ xoay xở thủ công thế nào? Bản nhỏ nhất 3–5 tính năng là gì? 1 con số đo thành công?), nói chuyện 10 phút với người dùng thật trước khi code, rồi chốt PRD 1 trang có mục 'KHÔNG làm'.",
      "Bám sát Timeline 4 tuần (Deploy bản trắng ngay từ Tuần 1 để lộ sớm lỗi biến môi trường/OAuth! Tuần 4 Đóng băng tính năng — Feature Freeze chỉ sửa lỗi & quay video dự phòng Demo Day 5 phút!)."
    ],
    "sections": [
      {
        "heading": "1. Chọn Bài Toán 'Đủ Đau, Đủ Nhỏ' Trong 4 Tuần & Hỏi Người Dùng Thật Trước Khi Code",
        "body": "Sai lầm phổ biến nhất là chọn ý tưởng quá to ('làm Shopee Việt Nam' hay 'quản lý toàn diện F&B 6 phân hệ') -> 4 tuần chỉ làm dở dang 6 thứ không thứ nào dùng được!\n\n🎯 4 Câu hỏi chọn đề tài chuẩn:\n1. Ai đang khổ? (1 nhóm cụ thể — tốt nhất là chính bạn hoặc người quen: giáo viên dạy thêm, chủ shop online, phòng trọ 4 bạn).\n2. Họ đang xoay xở thế nào? (Sổ tay, Excel, nhắn Zalo rời rạc -> càng thủ công cơ hội càng lớn!).\n3. Bản nhỏ nhất (MVP) xong trong 4 tuần: 1 nhóm người dùng · 1 nỗi đau chính · 3–5 tính năng cốt lõi (còn lại đẩy sang 'phiên bản 2' trong `docs/roadmap.md`).\n4. 1 con số đo thành công: VD: '2 phòng trọ thật dùng liên tục 2 tuần', 'ghi 1 khoản chi dưới 15 giây trên điện thoại'.\n\n✅ Mười phút nói chuyện với 3–5 người dùng thật đáng giá hơn 10 giờ code theo trí tưởng tượng! Sau đó dùng Prompt 'Nhà đầu tư khó tính' (cấm khen!) để vắt gọn lại thành PRD 1 trang có mục `4. KHÔNG làm ở bản này` chống phình phạm vi (Scope Creep)."
      },
      {
        "heading": "2. Timeline 4 Tuần, Quy Tắc 'Deploy Từ Tuần 1' & 'Đóng Băng Tính Năng Tuần 4'",
        "body": "• Tuần 0 (2–3 ngày): Hỏi 3–5 người dùng thật -> AI phản biện -> chốt bài toán.\n• Tuần 1: Chốt PRD 1 trang + AI lập `docs/plan.md` (4–6 Phase) + dựng Repo GitHub + `GEMINI.md`/`AGENTS.md` + DEPLOY NGAY BẢN TRẮNG! (Cấm để Deploy tới tuần cuối kẻo tới ngày chót mới vỡ lẽ thiếu biến môi trường, sai Redirect URL hay quên bật RLS!)\n• Tuần 2: Build 2–3 Phase cốt lõi nhất (mỗi Phase 1 vòng Build → Test → Commit).\n• Tuần 3: Hoàn thiện phần còn lại -> User Testing (ngồi cạnh 2–3 người thật dùng thử mà KHÔNG giải thích gì — chỗ nào họ khựng lại hỏi 'bấm đâu?' chính là chỗ phải sửa UX!) -> chạy lại Checklist bảo mật Bài 24.\n• Tuần 4 — QUY TẮC ĐÓNG BĂNG TÍNH NĂNG (Feature Freeze): Cấm thêm tính năng mới dù AI làm được trong 5 phút! Tính năng mới luôn đẻ lỗi mới ngay lúc Demo -> chỉ sửa bug, viết `README.md`, quay video dự phòng 2–3 phút và tập thuyết trình."
      },
      {
        "heading": "3. Làm Nhóm Không 'Cháy Bếp', Kịch Bản Demo Day 5 Phút & Checklist Nộp Bài 10 Mục",
        "body": "• Nếu làm nhóm 2–4 người (Bếp nhà hàng giờ cao điểm): Chia 4 vai (Product Owner giữ PRD · Builder chính điều phối Agent/Merge · Designer/UX · Tester/Growth). 3 luật nhóm sống còn: (1) Dùng chung 1 `AGENTS.md`/`GEMINI.md`; (2) Cấm đẩy thẳng `main` — mỗi người 1 branch + vùng file riêng, gộp qua Pull Request; (3) Họp nhanh 15 phút 2 lần/tuần ('Đã làm / Sẽ làm / Đang vướng').\n\n🎤 Kịch bản Demo Day 5 phút ăn điểm (Tối đa 3–5 slide, KHÔNG đọc slide 20 trang!):\n- 30 giây: Kể câu chuyện nỗi đau thật.\n- 2,5 phút: Demo trực tiếp 1 luồng chính từ đầu tới cuối trên link thật đã đăng nhập sẵn (KHÔNG đi tour mọi nút; luôn có video 2 phút dự phòng phòng mạng hội trường chậm!).\n- 1 phút: Kết quả đo được từ người dùng thật.\n- 1 phút: Cách phối hợp AI & bài học lớn nhất.\n- Hỏi đáp: Ghi nhận hết góp ý không cãi tại chỗ, hỏi thêm 'Anh chị sẽ trả tiền cho tính năng nào?', rồi nhờ AI phân loại thành 3 nhóm (`Lỗi sửa ngay` / `Cải tiến UX` / `Ý tưởng v2`).\n\n📋 Checklist 10 mục ra nghề: Link live PC+Mobile (kèm tài khoản demo) · Repo có lịch sử commit qua nhiều tuần & 0 secrets · `README.md` · `docs/{prd,plan}.md` + `GEMINI.md` · Bằng chứng >=3 người thật dùng · Checklist bảo mật Bài 24 · Video demo 2–3 phút · Slide <=5 trang · Nhật ký AI (3–5 prompt ngon nhất + 1–2 lần gỡ lỗi AI làm sai) · Tự giải thích được dữ liệu lưu ở đâu & bảo vệ thế nào!"
      }
    ],
    "geminiBridge": "• Áp dụng ngay cho Dự án Tốt nghiệp Level 5 (`U5.2.2`) hoặc đợt nâng cấp lớn tiếp theo cho thương hiệu `BAIGIAIDENROI.COM`:\n  - Trong bảng gợi ý ý tưởng Việt Nam của Bài 35 có ngay đúng mảng của bạn (Quản lý lớp dạy thêm / Hệ thống S16 / Công cụ soạn giảng Tiếng Anh)!\n  - Áp dụng 2 kỷ luật thép mà trước đây nhiều người hay dính: (1) Deploy bản khung lên Vercel ngay ngày đầu tiên (giống cách Học Viện dựng GĐ 1 lên sóng trước rồi mới bồi nội dung) và (2) Đóng băng tính năng (Feature Freeze) trước khi phát link cho học sinh/phụ huynh dùng thật!",
    "fomoNote": "Tuyệt đối chống bệnh Scope Creep ('tiện tay thêm tí cho xịn'): bất kỳ ý tưởng hay nào nảy ra trong Tuần 2–4 đều bấm nút `+ Ghi Nhanh` cất vào Tab 4 Kho Gom của Học Viện cho phiên bản `v2`, KHÔNG nhét vào bản đang chuẩn bị ra mắt!",
    "prompts": [
      {
        "title": "Phản Biện 'Nhà Đầu Tư Khó Tính' & Chốt Đề Tài Capstone 4 Tuần",
        "tier": "S+",
        "body": "Tôi dự định xây sản phẩm mới (hoặc phiên bản nâng cấp thương mại): [MO_TA_2_3_CAU]. Đối tượng dùng: [AI]. Thời gian: 4 tuần (Solo Builder dùng Google AI Pro + Antigravity).\nĐóng vai nhà đầu tư khó tính (CẤM khen xã giao): (1) Chỉ ra 3 lý do ý tưởng này có thể thất bại; (2) Vắt gọn lại phiên bản MVP NHỎ NHẤT xong trong 4 tuần (tối đa 5 tính năng + danh sách KHÔNG làm); (3) Gợi ý đúng 1 con số đo thành công thật."
      },
      {
        "title": "Phân Loại Toàn Bộ Phản Hồi Người Dùng Thật Thành Kế Hoạch 5 Giờ Tuần Tới",
        "tier": "A",
        "body": "Đây là toàn bộ góp ý tôi thu được sau khi cho học sinh / giáo viên / khách hàng dùng thử [TEN_APP]: [DAN_GHI_CHU].\nHãy gom thành 3 nhóm: (1) Lỗi cần sửa ngay; (2) Cải tiến trải nghiệm UX; (3) Ý tưởng tính năng cho v2 — sắp xếp theo tần suất được nhắc nhiều nhất và chọn ra ĐÚNG 3 việc đáng làm nhất nếu tôi chỉ có 5 giờ tuần tới."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng kỷ luật 'Deploy Ngày Đầu + User Testing Không Giải Thích + Feature Freeze 3 Ngày Trước Ra Mắt'",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng trọn bộ kỷ luật Capstone Bài 35 cho mọi bản phát hành lớn (đặc biệt trước đợt thi HK2 / ôn TS10 của S16): luôn cho 3 học sinh/đồng nghiệp bấm thử không gợi ý và đóng băng tính năng ít nhất 2–3 ngày trước giờ G.",
        "fileHint": "docs/roadmap.md & Checklist ra mắt sản phẩm",
        "noGo": "Cấm thêm tính năng mới sát giờ phát hành dù AI hứa làm trong 5 phút.",
        "testCheck": "Ngồi cạnh quan sát 2–3 người thật dùng thử -> ghi nhận & sửa xong các điểm họ khựng lại trước khi đóng băng.",
        "lockRule": "Deploy bản khung từ Tuần 1; trước ngày ra mắt chính thức bắt buộc có giai đoạn Feature Freeze chỉ sửa bug."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao Bài 35 đặc biệt nhấn mạnh phải Deploy bản khung trắng lên Vercel ngay từ Tuần 1, tuyệt đối KHÔNG để tới Tuần 4 mới Deploy?",
        "options": [
          "A. Để phát hiện và gỡ sớm các lỗi hạ tầng thật (thiếu biến môi trường, sai Redirect URL đăng nhập Google, lệch tên file hoa/thường trên Linux, quên bật RLS) thay vì vỡ trận sát giờ ra mắt!",
          "B. Vì Vercel chỉ cho tạo dự án vào Thứ Hai",
          "C. Để tốn thêm thời gian",
          "D. Vì không deploy thì không viết được HTML"
        ],
        "ans": 0,
        "explain": "Deploy sớm từ ngày đầu biến khâu phát hành thành thói quen nhẹ nhàng sau mỗi Phase, loại bỏ 100% cú sốc giờ chót!"
      },
      {
        "q": "Quy tắc Feature Freeze (Đóng băng tính năng) ở Tuần 4 có nghĩa là gì?",
        "options": [
          "A. Khóa không cho ai mở trang web nữa",
          "B. Ngừng hoàn toàn việc thêm tính năng mới (dù AI làm được trong 5 phút!), CHỈ sửa lỗi đang có, hoàn thiện tài liệu và chuẩn bị Demo — mọi ý tưởng mới ghi sang `roadmap.md` cho v2!",
          "C. Xóa bớt một nửa số tính năng đã làm",
          "D. Không dùng Git trong Tuần 4"
        ],
        "ans": 1,
        "explain": "Tính năng thêm vội sát giờ G là thủ phạm số 1 làm sập màn hình ngay lúc đang Demo hoặc lúc học sinh vào làm bài!"
      },
      {
        "q": "Cách làm User Testing hiệu quả nhất ở Tuần 3 để phát hiện lỗi trải nghiệm UX thật sự là gì?",
        "options": [
          "A. Tự mình bấm đi bấm lại vì mình hiểu app nhất",
          "B. Đưa điện thoại/link cho 2–3 người dùng thật tự bấm thử trong khi bạn ngồi cạnh KHÔNG giải thích hay nhắc bài — chỗ nào họ khựng lại hỏi 'bấm ở đâu?' chính là chỗ phải sửa!",
          "C. Gửi bảng câu hỏi 50 dòng hỏi 'App có đẹp không?'",
          "D. Nhờ AI tự khen giao diện"
        ],
        "ans": 1,
        "explain": "Người làm app luôn bị 'lời nguyền kiến thức' (biết sẵn nút nằm đâu) — chỉ có quan sát người lạ tự bấm mới lộ rõ mọi điểm nghẽn UX!"
      },
      {
        "q": "Khi trình bày Demo Day (5 phút), 2 sự chuẩn bị nào giúp buổi Demo không bao giờ bị 'chết đứng' giữa chừng?",
        "options": [
          "A. Chuẩn bị slide 25 trang chữ dày đặc",
          "B. Đăng nhập sẵn tài khoản mẫu để Demo mượt đúng 1 luồng chính trong 2,5 phút + quay sẵn 1 video demo 2 phút dự phòng phòng khi mạng hội trường gặp sự cố!",
          "C. Bấm mở thử toàn bộ 30 nút trên trang",
          "D. Đăng ký tài khoản mới từ đầu ngay trên sân khấu"
        ],
        "ans": 1,
        "explain": "Demo tập trung 1 luồng giá trị nhất + có sẵn video dự phòng là bí quyết chuyên nghiệp của mọi Founder!"
      }
    ]
  },
  "K36": {
    "id": "K36",
    "mantra": "Khách Việt dùng SePay + VietQR, bán toàn cầu dùng Polar/Stripe — CHỈ tin Webhook đã xác minh (cấm tin trang 'Cảm ơn' trên trình duyệt) & đặt giá vượt xa chi phí Token AI!",
    "tldr": [
      "Chọn đúng 'quầy thu ngân': SePay + VietQR (khách Việt quét QR chuyển khoản tự điền sẵn số tiền + mã đơn `DH1023`, tiền về thẳng ngân hàng, SePay bắn Webhook mở khóa gói trong 5 giây) · Polar (Merchant of Record bán ra toàn cầu cho builder cá nhân, họ đứng tên lo hộ thuế quốc tế!) · Stripe (quốc tế khi có pháp nhân nước ngoài).",
      "Thuộc lòng 6 Nguyên tắc bảo mật vàng khi nhận tiền online (ví von 'Ảnh chụp màn hình chuyển khoản giả vs Mở app ngân hàng kiểm tra'): ① CHỈ tin Webhook, cấm tin trình duyệt `/success` · ② Xác minh khóa API/Chữ ký · ③ So khớp đúng số tiền & mã đơn · ④ Idempotent chống cộng trùng khi Webhook gửi lại · ⑤ Khóa bí mật chỉ ở biến môi trường Server · ⑥ Test Sandbox + ghi log (và CẤM để AI tạm tắt xác minh Webhook!).",
      "Thiết kế 4 mô hình kiếm tiền (Trả 1 lần · Subscription · Freemium · Credit — luôn tính trần chi phí Token AI + giới hạn sử dụng!), đo Phễu 5 bước Analytics (`Truy cập → Đăng ký → Kích hoạt → Giữ chân → Trả tiền`), SEO/Email (SPF/DKIM/Zalo OA), kế hoạch Launch 4 tuần và nhịp vận hành Ngày/Tuần/Tháng!"
    ],
    "sections": [
      {
        "heading": "1. Chọn Đúng Cổng Thanh Toán (SePay/VietQR · Polar · Stripe) & Luồng 7 Bước SePay",
        "body": "• SePay + VietQR (Chân ái cho khách Việt Nam): App tạo đơn `DH1023` → hiện ảnh QR động `https://qr.sepay.vn/img?acc=...&bank=...&amount=199000&des=DH1023` → khách quét bằng bất kỳ app ngân hàng nào (tự điền sẵn số tiền & nội dung `DH1023`) → tiền vào thẳng tài khoản ngân hàng của bạn → SePay phát hiện giao dịch TIỀN VÀO (`transferType === 'in'`) bắn Webhook kèm header `Authorization: Apikey <KEY>` tới server của bạn → server khớp mã đơn + khớp số tiền + kiểm tra chưa `paid` (lưu `tx.id` chống trùng) → tự động mở khóa tài khoản VIP trong 5 giây!\n• Polar (Bán sản phẩm số/SaaS ra thế giới cho cá nhân): Đóng vai Merchant of Record (MoR) — giống gửi hàng lên sàn bán hộ: họ đứng tên xuất hóa đơn & nộp thuế VAT/Sales Tax từng nước giúp bạn (phí cao hơn chút nhưng cực nhàn cho Solo Builder Việt Nam vì Việt Nam chưa đăng ký Stripe trực tiếp được!).\n• Stripe: Cổng thanh toán thẻ quốc tế linh hoạt nhất khi bạn có pháp nhân ở quốc gia Stripe hỗ trợ (nhớ xác minh Webhook bằng `stripe.webhooks.constructEvent()` trên raw body!)."
      },
      {
        "heading": "2. Sáu Nguyên Tắc Bảo Mật Sống Còn Khi Nhận Tiền (Webhook vs Trình Duyệt)",
        "body": "Khách gửi ảnh chụp 'em chuyển rồi' có thể chỉnh sửa Photoshop — chỉ khi mở app ngân hàng thấy tiền nổ mới giao hàng! Trên web, trang `/success` ở trình duyệt là ảnh chụp, còn Webhook đã xác minh trên Server mới là app ngân hàng!\n1. CHỈ tin Webhook, cấm tin trình duyệt: Ai cũng có thể tự gõ URL `/success`!\n2. Bắt buộc xác minh người gửi: Kiểm tra `Authorization: Apikey` (SePay) hoặc chữ ký mật mã (Polar/Stripe) — thiếu bước này kẻ xấu tự bắn POST giả mạo kích hoạt VIP miễn phí!\n3. So khớp CHÍNH XÁC số tiền & mã đơn: Khách chuyển `1.000đ` ghi nội dung đơn `199.000đ` tuyệt đối KHÔNG được mở gói!\n4. Idempotent (Chống cộng đúp): Nhà cung cấp có thể gửi lại 1 Webhook 2–3 lần nếu mạng chập chờn -> lưu `tx.id`, thấy đơn đã `paid` là bỏ qua an toàn.\n5. Khóa bí mật 100% ở biến môi trường Server (cấm lộ Frontend/GitHub).\n6. Test ở Sandbox + Ghi log đầy đủ mọi Webhook để tra soát khi khách khiếu nại.\n\n⚠️ CẢNH BÁO ĐỎ: Khi tích hợp Webhook bị lỗi, AI rất hay xúi 'tạm bỏ qua kiểm tra chữ ký cho chạy được đã' -> TUYỆT ĐỐI CẤM ĐỒNG Ý! Luôn nhờ 1 Agent khác review riêng mã thanh toán!"
      },
      {
        "heading": "3. Bốn Mô Hình Kiếm Tiền & 3 Nguyên Tắc Đặt Giá Không Lỗ Tiền Token AI",
        "body": "4 mô hình phổ biến: Trả 1 lần (bộ tài liệu, template, khóa quay sẵn) · Subscription (thuê bao tháng/năm — ưu đãi gói năm tặng ~2 tháng giữ chân & thu tiền mặt trước) · Freemium (miễn phí bản cơ bản, trả tiền mở tính năng nâng cao) · Theo lượt / Credit (rất hợp cho app AI tạo ảnh/chấm bài nặng Token!).\n\n💰 3 Nguyên tắc đặt giá sống còn cho AI Builder:\n1. CẤM bán gói 'AI Không Giới Hạn' giá rẻ cố định! Phải tính chi phí Token tối đa nếu 1 khách xài kịch trần -> giá gói phải cao hơn nhiều lần chi phí đó và luôn đặt giới hạn lượt dùng/ngày hoặc tháng!\n2. Gói năm rẻ hơn gói tháng ~15–20%.\n3. Hỏi giá trực tiếp từ người dùng thật ('Nếu app giúp thầy/chị tiết kiệm 5 giờ soạn đề mỗi tuần, thầy/chị sẵn lòng trả bao nhiêu/tháng?').\n(Lưu ý pháp lý: khi thu tiền thật đều đặn, nhớ làm trang Điều khoản sử dụng, Chính sách bảo mật và tìm hiểu nghĩa vụ thuế hộ kinh doanh/cá nhân tại Việt Nam!)"
      },
      {
        "heading": "4. Phễu Analytics 5 Bước, SEO/Email/Zalo OA, Kế Hoạch Launch & Nhịp Vận Hành",
        "body": "• Đo 1 Phễu Analytics tinh gọn (PostHog / Umami / Plausible / GA — không gửi PII): `Truy cập` → `Đăng ký` → `Kích hoạt` (thấy rõ giá trị, VD: tạo xong 1 bộ đề / làm xong 3 bài!) → `Giữ chân (Retention sau 2 tuần)` → `Trả tiền (MRR)`.\n• SEO & Chăm khách: Tiêu đề/mô tả dùng đúng từ khóa người Việt gõ thật (kèm Sitemap + Search Console + bài hướng dẫn hữu ích kéo khách tự nhiên); Email giao dịch qua Resend/Postmark có xác thực tên miền SPF/DKIM khỏi rơi vào Spam — và tại Việt Nam kết hợp Zalo OA cực hiệu quả!\n• Launch (Ngày khai trương 3 chặng): 2 tuần trước (Landing Page gom danh sách + kể hành trình Build in Public + mời 10–20 người test sớm) → Ngày Launch (đăng đồng loạt Group Facebook đúng nghề kể câu chuyện thật không spam, Video TikTok/Reels 30–60s 'trước vs sau', trực trả lời cả ngày) → 2 tuần sau (sửa lỗi nhanh, báo công khai đã sửa theo góp ý của khách X, xin đánh giá thật).\n• Nhịp vận hành sau ra mắt: Hằng ngày (hỗ trợ khách, kiểm log lỗi & đối chiếu thanh toán — nếu khách đã trả tiền mà chưa mở gói thì MỞ TAY NGAY + XIN LỖI trước khi tìm bug!) · Hằng tuần (chạy lệnh `/weekly-review` cho AI đọc phễu + lỗi đề xuất 1–3 việc ship tiếp) · Hằng tháng (so Doanh thu vs Chi phí API/Hosting, kiểm Backup & chạy lại Checklist bảo mật!)."
      }
    ],
    "geminiBridge": "• Mở cánh cửa thương mại hóa thực tế cho toàn bộ hệ sinh thái `BAIGIAIDENROI.COM` của bạn:\n  - Khi bạn muốn mở rộng S16 Trả Bài, ELT Studio hay Bộ Kho Ôn Thi TS10 / Poster Manga bán cho giáo viên Tiếng Anh & phụ huynh toàn quốc: SePay + VietQR kết hợp Next.js + Supabase (hoặc cổng GAS Webhook bảo mật) là mảnh ghép hoàn hảo — phụ huynh/đồng nghiệp quét QR 24/7 tự động mở khóa gói trong 5 giây mà bạn không phải ngồi dò ảnh chuyển khoản Zalo!\n  - Kết hợp thêm 3 Nguyên tắc đặt giá có trần lượt AI (hoặc mô hình khách tự nhập API Key BYOK như ELT/Học Viện) giúp biên lợi nhuận gần như 100% không bao giờ sợ lỗ Token!",
    "fomoNote": "Nhớ lời khuyên chân thành cuối Bài 36: Đừng vội gắn cổng thanh toán phức tạp khi chưa có ít nhất 5–10 người thật khen app hữu ích! Hãy hoàn thiện sản phẩm lõi + xác nhận giá trị bằng người dùng thật (Bài 35) trước, sau đó cắm SePay + VietQR vào chỉ mất 1–2 buổi cuối tuần!",
    "prompts": [
      {
        "title": "Tích Hợp Thanh Toán Tự Động SePay + VietQR Chuẩn 6 Nguyên Tắc Bảo Mật",
        "tier": "S+",
        "body": "Tôi muốn tích hợp thanh toán chuyển khoản tự động SePay + VietQR cho sản phẩm EdTech [S16 / ELT / BAIGIAIDENROI].\nTrước khi code, hãy lập kế hoạch theo đúng 6 nguyên tắc bảo mật Bài 36:\n1. Bảng `orders` (`id`, `user_id`, `plan`, `amount`, `code` dạng `BGDR1023`, `status`: pending/paid, `sepay_tx_id` unique).\n2. Trang thanh toán hiển thị ảnh mã VietQR động điền sẵn số tiền & nội dung `code`, tự cập nhật khi đơn chuyển sang `paid`.\n3. API route nhận Webhook SePay (Fail-Closed 100%): xác thực header `Authorization: Apikey <SEPAY_WEBHOOK_KEY>`, chỉ nhận `transferType === 'in'`, khớp đúng `code` và `transferAmount === order.amount`, chống xử lý trùng (Idempotent) bằng `sepay_tx_id`, và ghi log đối soát.\n4. Viết 2 ca test chứng minh: Webhook giả mạo (sai API Key / chuyển thiếu tiền) bị chặn 100% và gửi trùng Webhook 2 lần chỉ kích hoạt đúng 1 lần."
      },
      {
        "title": "Lập Bảng Giá 3 Gói Không Lỗ Token AI + Phễu Analytics & Kế Hoạch Launch 4 Tuần",
        "tier": "S+",
        "body": "Dựa trên bản PRD của [TEN_SAN_PHAM], hãy giúp tôi xây `docs/monetization-and-launch.md` gồm 3 phần:\n1. Bảng giá tối đa 3 gói (Miễn phí / Pro tháng / Pro năm) kèm dự toán chi phí Token AI tối đa trên mỗi khách Pro và giới hạn sử dụng an toàn.\n2. Phễu 5 chỉ số Analytics (đặt tên sự kiện `snake_case`, 0 gửi PII) với định nghĩa 'Kích hoạt' thật sắc nét.\n3. Kế hoạch Launch 4 tuần cho thị trường Việt Nam: 3 nhóm cộng đồng giáo viên/phụ huynh, 1 bài kể chuyện chân thành không spam và 3 kịch bản video ngắn 30–60 giây 'Trước vs Sau'."
      }
    ],
    "improves": [
      {
        "title": "Lưu Bản Thiết Kế Thương Mại Hóa `SePay + VietQR` (6 Chốt Bảo Mật) & Bảng Giá Có Trần AI Cho `BAIGIAIDENROI.COM`",
        "apps": [
          "S16",
          "ELT",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Hoàn thiện mảnh ghép cuối cùng biến các công cụ EdTech tâm huyết thành hệ thống thu phí tự động 24/7 tại Việt Nam, an toàn tuyệt đối trước giả mạo thanh toán và không bao giờ lỗ Token AI.",
        "fileHint": "docs/sepay_vietqr_architecture.md & docs/launch-plan.md",
        "noGo": "Cấm tin trạng thái thanh toán gửi từ trình duyệt `/success`; cấm tắt xác minh Webhook; cấm bán gói AI không giới hạn giá cố định.",
        "testCheck": "Trên môi trường Sandbox: thử gọi Webhook thiếu Key -> bị chặn 401; chuyển thiếu tiền -> không mở gói; gửi trùng Webhook 2 lần -> chỉ kích hoạt 1 lần.",
        "lockRule": "100% mở khóa gói trả phí chỉ chạy qua Webhook đã xác minh chữ ký/API Key + khớp số tiền + Idempotent."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao trong tích hợp thanh toán online (SePay / Polar / Stripe), bạn TUYỆT ĐỐI KHÔNG được mở khóa gói Pro chỉ vì thấy trình duyệt khách vừa mở tới đường dẫn `/thank-you` hay `/success`?",
        "options": [
          "A. Vì bất kỳ ai cũng có thể tự gõ thẳng đường dẫn `/success` lên thanh địa chỉ (hoặc sửa request trình duyệt) mà chưa hề trả 1 đồng nào — CHỈ ĐƯỢC tin Webhook đã xác minh chữ ký/API Key gửi trực tiếp từ máy chủ cổng thanh toán về Server của bạn!",
          "B. Vì trang `/success` tải chậm hơn 2 giây",
          "C. Vì trình duyệt không hiển thị được tiếng Việt",
          "D. Vì VietQR không có trang cảm ơn"
        ],
        "ans": 0,
        "explain": "Trang cảm ơn trên trình duyệt chỉ giống tấm ảnh chụp màn hình dễ làm giả — Webhook đã xác minh trên Server mới chính là mở app ngân hàng kiểm tra tiền nổ thật!"
      },
      {
        "q": "Trong luồng thanh toán SePay + VietQR, vì sao bắt buộc phải kiểm tra cả 3 chốt: `transferType === 'in'`, so khớp `transferAmount === order.amount`, và lưu mã `tx.id` chống xử lý trùng (Idempotent)?",
        "options": [
          "A. Để chặn tiền RA bị nhầm thành tiền VÀO, chặn khách cố tình chuyển `1.000đ` cho đơn `199.000đ`, và tránh cộng đúp nhiều tháng VIP nếu SePay gửi lặp lại cùng 1 Webhook khi mạng chập chờn!",
          "B. Chỉ để code nhìn dài và chuyên nghiệp hơn",
          "C. Vì ngân hàng bắt buộc phải viết đủ 3 dòng",
          "D. Không cần kiểm tra số tiền vì QR đã điền sẵn"
        ],
        "ans": 0,
        "explain": "Khách hoàn toàn có thể quét QR rồi sửa lại số tiền trên app ngân hàng xuống 1.000đ trước khi bấm chuyển — luôn so khớp chính xác số tiền ở Server!"
      },
      {
        "q": "Rủi ro tài chính chết người nào xảy ra nếu bạn xây 1 app gọi API AI trả phí nhưng lại bán gói 'Pro 99.000đ/tháng — Dùng AI KHÔNG GIỚI HẠN'?",
        "options": [
          "A. Khách sẽ dùng quá ít",
          "B. Chỉ cần vài người dùng nặng (hoặc viết script spam) đốt hết 1–2 triệu tiền Token AI trong 1 tháng là bạn bị LỖ NẶNG trên chính khách hàng trả tiền của mình! Bắt buộc tính chi phí AI/khách và đặt giới hạn lượt dùng rõ ràng (hoặc BYOK)!",
          "C. Không có rủi ro nào vì API miễn phí mãi mãi",
          "D. Chỉ bị chậm màn hình"
        ],
        "ans": 1,
        "explain": "Khác với phần mềm truyền thống chi phí biên bằng 0, mỗi lượt gọi LLM API đều tốn tiền thật — mọi gói Pro AI phải có giới hạn sử dụng hợp lý!"
      },
      {
        "q": "Khi có khách thật đã chuyển khoản thành công nhưng do sự cố kỹ thuật mà hệ thống chưa tự mở gói Pro cho họ, phản xạ chuẩn nhất của một Builder chuyên nghiệp là gì?",
        "options": [
          "A. Kệ họ chờ 3 ngày tới khi nào mình tìm và sửa xong bug code mới mở",
          "B. Kiểm tra xác nhận tiền đã vào ngân hàng -> MỞ GÓI THỦ CÔNG NGAY LẬP TỨC + nhắn lời xin lỗi chân thành, sau đó mới bình tĩnh mở log Webhook điều tra sửa lỗi gốc!",
          "C. Chặn tin nhắn của khách",
          "D. Xóa luôn bảng đơn hàng"
        ],
        "ans": 1,
        "explain": "Một lời xin lỗi nhanh và xử lý mở tay ngay giữ trọn niềm tin của khách; im lặng trước lỗi tiền bạc sẽ giết chết uy tín cả sản phẩm!"
      }
    ]
  }
});
