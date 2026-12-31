/* FILE: data/ext36/c4_part2.js | CHANG 4 PHAN 2: K21 -> K24 (LANDING PAGE, WEB APP DB, DEBUG 5 BUOC, BAO MAT) */
Object.assign(window.HV_DATA.extUnits, {
  "K21": {
    "id": "K21",
    "mantra": "Landing Page = Mặt tiền 1 thông điệp + 1 hành động chính; Vercel = Kiosk trung tâm thương mại; DNS = Sổ địa chỉ (cấm xóa nhầm bản ghi Email MX/TXT)!",
    "tldr": [
      "Hành trình 6 bước đưa 1 Landing Page từ máy tính lên Internet có tên miền riêng: ① Brief + Nội dung/Ảnh thật (`docs/brief.md`, cấm để Lorem ipsum) → ② Build từng phần với AI (chọn công nghệ đơn giản nhất: HTML thuần / Astro / Next.js) → ③ Chạy `localhost` & Kiểm tra Checklist 5 mục → ④ Push GitHub → ⑤ Deploy 0đ (Vercel / Netlify / Cloudflare Pages) → ⑥ Gắn Tên miền & DNS.",
      "Hiểu bản chất **DNS** (sổ địa chỉ: bản ghi `A` trỏ tới IP, bản ghi `CNAME` trỏ tới tên miền khác; HTTPS/ổ khóa tự cấp miễn phí) và **3 lỗi DNS chết người** (chép IP từ blog cũ/AI thay vì dashboard thật, xóa nhầm bản ghi Email `MX/TXT`, quên gia hạn tên miền).",
      "Hiểu bức tranh **Nhánh nâng cao VPS** (thuê nhà mặt phố tự lo khóa cửa/điện nước vs thuê Kiosk Vercel): biết khi nào MỚI cần VPS (bot chạy 24/7, database riêng) và 5 lớp bảo vệ bắt buộc của VPS (`SSH key`, tắt `root`/mật khẩu, `ufw` chỉ mở cổng `22/80/443`, Caddy/Nginx HTTPS, `fail2ban` + Backup)."
    ],
    "sections": [
      {
        "heading": "1. Mặt tiền cửa hàng 5–10 giây & Chọn đúng công nghệ không làm phức tạp hóa",
        "body": "Khách lướt qua Landing Page chỉ trong 5–10 giây -> chỉ được có **1 thông điệp chính** và **1 hành động chính** (VD: 'Đặt bánh qua Zalo' hoặc 'Đăng ký học thử Tiếng Anh').\n• Chuẩn bị `docs/brief.md` + **nội dung/ảnh thật trước** (nén ảnh <300KB; thiếu ảnh thật là AI nhồi ảnh giả & chữ Lorem ipsum trông rất giả!).\n• Chọn công nghệ gọn nhất đủ dùng:\n  - **HTML + CSS thuần:** 1 trang ít cập nhật — nhẹ nhất, nhanh nhất, chạy đâu cũng được.\n  - **Astro:** Website giới thiệu / blog nhiều trang cần tốc độ siêu nhanh & SEO.\n  - **Next.js:** Khi chắc chắn sau này sẽ gắn Đăng nhập + Database (Bài 22)."
      },
      {
        "heading": "2. Chạy Local ('Phòng tập'), Checklist 5 Mục Trước Khi Lên Sóng & 3 Nền Tảng Hosting 0đ",
        "body": "• `localhost` nghĩa là 'chính máy tính này' — người khác KHÔNG mở được link `http://localhost:3000` của bạn cho tới khi Deploy!\n• **Checklist 5 chốt trước khi Deploy:** (1) Nội dung thật 100%, 0 Lorem ipsum, đúng SĐT/giá; (2) Điện thoại 375px không tràn ngang, nút to dễ bấm ngón cái; (3) Bấm thử 100% link Zalo/FB/Maps; (4) Ảnh nén WebP/JPG nhẹ tải nhanh 4G; (5) Đủ thẻ SEO (`title`, `meta description`, `Open Graph` để gửi link Zalo/FB hiện ảnh bìa đẹp, `favicon`).\n• **Thuê Kiosk trung tâm thương mại (0đ):** **Vercel** (mạnh nhất cho Next.js & có Preview Deployment cho từng nhánh), **Netlify** (dễ kéo-thả trang tĩnh), **Cloudflare Pages** (mạng toàn cầu mạnh, gom chung quản lý tên miền)."
      },
      {
        "heading": "3. DNS ('Sổ Địa Chỉ Nhà'), HTTPS Tự Động & 3 Lỗi Hay Gặp Khi Gắn Tên Miền",
        "body": "• Tên miền (`baigiaidenroi.com`) = tên nhà dễ nhớ; IP = tọa độ GPS; **DNS** = cuốn sổ địa chỉ dịch tên nhà ra tọa độ.\n• Bản ghi **`A`**: trỏ tên miền gốc sang địa chỉ IP; bản ghi **`CNAME`**: trỏ `www` sang 1 tên miền khác. Chứng chỉ ổ khóa **HTTPS/SSL** được Vercel/Cloudflare cấp tự động miễn phí!\n\n⚠️ **3 Lỗi DNS chết người cần tránh:**\n1. Chép địa chỉ IP từ blog cũ hoặc từ trí nhớ của AI -> **LUÔN copy đúng từng con số đang hiện trên Dashboard thật của Vercel**!\n2. Xóa nhầm bản ghi **`MX` / `TXT`** khi dọn DNS -> làm chết toàn bộ email tên miền!\n3. Quên gia hạn tên miền -> web biến mất sau 1 năm (luôn bật Auto-Renew!)."
      },
      {
        "heading": "4. Nhánh Nâng Cao (Hiểu Bản Chất Để Không Bị Dọa): Khi Nào Dùng VPS Tự Quản?",
        "body": "Vercel giống thuê Kiosk trong TTTM (điện nước bảo vệ có người lo, nhưng theo nội quy giới hạn thời gian chạy). **VPS** (Ubuntu Linux thuê theo tháng) giống tự thuê nguyên căn nhà mặt phố: chạy được bot Zalo/Telegram 24/7, chạy database riêng, gom nhiều dự án nhỏ (hoặc cài Coolify/Dokploy cho cảm giác giống Vercel).\n🛡️ Nhưng tự thuê nhà mặt phố thì BẠN phải tự lo 6 lớp khóa cửa: (1) Đăng nhập bằng **SSH Key (`ed25519`)**, cấm mật khẩu; (2) Tạo user thường + `sudo`, tắt đăng nhập `root`; (3) Bật tường lửa **`ufw` CHỈ mở đúng 3 cổng `22` (SSH), `80` (HTTP), `443` (HTTPS)** (nhớ mở cổng 22 TRƯỚC khi bật ufw kẻo tự khóa mình ở ngoài!); (4) Dùng **Caddy/Nginx** làm lễ tân HTTPS; (5) Cài `fail2ban` chặn dò mật khẩu + cập nhật bảo mật + Sao lưu có test khôi phục; (6) **Học/test xong không dùng phải bấm Destroy (hủy) VPS** kẻo vẫn bị trừ tiền hàng tháng!"
      }
    ],
    "geminiBridge": "• Bạn đã làm chủ cực tốt **Vercel + GitHub + tên miền `BAIGIAIDENROI.COM`**! Hãy áp dụng ngay Checklist SEO + Open Graph của Bài 21 để mỗi lần bạn gửi link `S16`, `Học Viện` hay trang chủ `BAIGIAIDENROI.COM` vào nhóm Zalo phụ huynh là hiện ngay tấm ảnh bìa & tiêu đề cực chuyên nghiệp!\n• Với hiện tại, **CHƯA CẦN thuê VPS** (vì Vercel + GAS + GitHub Actions miễn phí 0đ đã cân hết 4 App của bạn) — nhưng nắm vững 6 lớp bảo vệ VPS giúp bạn hiểu ngay bản chất khi tương lai muốn tự chạy bot Zalo/Telegram 24/7!",
    "fomoNote": "Đừng nghe lời rủ thuê VPS khi chỉ làm Landing Page hay Web App nhỏ — Vercel lo sẵn HTTPS, CDN toàn cầu, Preview nhánh `staging` và 0 công sức trực bảo mật máy chủ 24/7!",
    "prompts": [
      {
        "title": "Review Checklist 5 Mục + SEO/OpenGraph Trước Khi Lên Sóng Landing Page",
        "tier": "S",
        "body": "Đóng vai khách hàng khó tính & chuyên gia web, kiểm tra trang [TEN_APP / BAIGIAIDENROI.COM] theo đúng 5 chốt Bài 21:\n1. Nội dung thật 100% (0 Lorem ipsum, đúng SĐT/giá/chính tả).\n2. Mobile 375px (0 tràn ngang, nút hành động chính nổi bật dễ bấm).\n3. Mọi đường link (Zalo, FB, điều hướng) hoạt động đúng.\n4. Tốc độ & ảnh nén WebP/JPG nhẹ 4G.\n5. Đầy đủ thẻ `<title>`, `meta description`, `og:title`, `og:description`, `og:image` (đẹp khi gửi link Zalo/FB) và `favicon`.\nChỉ báo cáo theo mức độ nghiêm trọng, CHƯA sửa code."
      }
    ],
    "improves": [
      {
        "title": "Bổ sung đủ thẻ SEO, Open Graph (`og:image`) & Favicon chuẩn cho link gửi Zalo phụ huynh",
        "apps": [
          "S16",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng mục 4 Bài 21: khi thầy gửi đường link trang học tập S16 hay trang giới thiệu `BAIGIAIDENROI.COM` lên nhóm Zalo phụ huynh, khung xem trước hiện đẹp mắt, có ảnh bìa và mô tả rõ ràng tăng độ uy tín.",
        "fileHint": "S16/index.html & Landing Page BAIGIAIDENROI.COM",
        "noGo": "Không dùng ảnh `og:image` nặng >300KB; không xóa bản ghi MX/TXT khi gắn tên miền `baigiaidenroi.com` lên Vercel.",
        "testCheck": "Gửi thử link vào Cloud của tôi trên Zalo -> hiện đúng ảnh bìa, tiêu đề và mô tả sắc nét.",
        "lockRule": "Mọi trang web công khai bắt buộc đủ 4 thẻ SEO/OpenGraph (`title`, `description`, `og:image`, `favicon`)."
      }
    ],
    "quiz": [
      {
        "q": "Bạn vừa cho AI chạy thử web ở `http://localhost:3000` trên laptop thấy rất đẹp, liền copy link đó gửi qua Zalo cho bạn xem — nhưng bạn bảo không mở được. Vì sao?",
        "options": [
          "A. Vì Zalo bị lỗi",
          "B. Vì `localhost` là 'phòng tập tại chính máy tính của bạn' — muốn người khác mở được phải Deploy lên Hosting công khai (như Vercel)",
          "C. Vì thiếu dấu `https`",
          "D. Vì điện thoại bạn đó hết pin"
        ],
        "ans": 1,
        "explain": "Localhost chỉ chạy nội bộ trong máy bạn; đẩy GitHub -> Vercel tự Deploy mới tạo ra đường link công khai cho cả thế giới truy cập!"
      },
      {
        "q": "Khi cấu hình DNS gắn tên miền riêng (`baigiaidenroi.com`) vào Vercel, 2 lỗi nguy hiểm nhất cần tránh là gì?",
        "options": [
          "A. Lấy giá trị IP cũ từ trí nhớ AI/blog cũ thay vì copy từ Dashboard Vercel, và xóa nhầm bản ghi Email (`MX`, `TXT`) làm hỏng hộp thư tên miền!",
          "B. Bật gia hạn tự động tên miền",
          "C. Bật HTTPS miễn phí",
          "D. Dùng bản ghi CNAME cho `www`"
        ],
        "ans": 0,
        "explain": "Luôn lấy đúng giá trị trên Dashboard chính chủ và tuyệt đối không đụng vào bản ghi `MX`/`TXT` của email!"
      },
      {
        "q": "Khi nào bạn THẬT SỰ mới nên cân nhắc thuê **VPS tự quản** thay vì dùng Hosting có quản lý như Vercel?",
        "options": [
          "A. Khi mới làm 1 trang giới thiệu tĩnh 1 trang",
          "B. Khi cần chạy thứ mà Vercel không hỗ trợ hoặc đắt: tiến trình bot Zalo/Telegram chạy liên tục 24/7, tự dựng Database riêng hoặc gom nhiều dịch vụ nền đặc thù",
          "C. Vì thích tự đi sửa lỗi bảo mật Linux lúc 2h sáng",
          "D. Vì Vercel không có HTTPS"
        ],
        "ans": 1,
        "explain": "Dùng Vercel cho 90% dự án web để tiết kiệm công sức vận hành; chỉ lên VPS khi thật sự chạm giới hạn nền tảng!"
      },
      {
        "q": "Trên VPS Ubuntu, trước khi chạy lệnh `sudo ufw enable` (bật tường lửa), thao tác SỐNG CÒN nào phải chạy TRƯỚC để không tự khóa nhốt chính mình ở ngoài máy chủ?",
        "options": [
          "A. Tắt máy chủ",
          "B. Chạy `sudo ufw allow OpenSSH` (mở sẵn cổng 22 SSH trước) cùng cổng 80 và 443!",
          "C. Xóa hết SSH Key",
          "D. Xóa user thường"
        ],
        "ans": 1,
        "explain": "Nếu bật tường lửa trước khi cho phép cổng 22 SSH, cửa điều khiển từ xa sẽ đóng sập ngay lập tức và bạn bị nhốt ngoài VPS!"
      }
    ]
  },
  "K22": {
    "id": "K22",
    "mantra": "Chốt mô hình dữ liệu trước khi code — `NEXT_PUBLIC_` là CÔNG KHAI, `secret_key` chỉ ở Server, và KHÔNG bật RLS = phơi sổ sách giữa chợ!",
    "tldr": [
      "Bước nhảy từ 'tờ rơi' (Landing Page) sang 'cửa hàng có sổ sách' (**Web App Full-Stack CRUD**: Create · Read · Update · Delete) bằng bộ đôi chuẩn vàng **Next.js (App Router + TypeScript) + Supabase (Postgres + Auth + Storage + RLS)**.",
      "Thuộc lòng 2 loại chìa khóa của Supabase: **Publishable key** (`NEXT_PUBLIC_` — chìa cổng chung cư được nằm ở trình duyệt vì đã có bảo vệ RLS canh từng phòng) vs **Secret key / `service_role`** (chìa két sắt ban quản lý bỏ qua mọi RLS — CẤM ĐỂ Ở TRÌNH DUYỆT!).",
      "Nắm trọn quy trình dựng Web App chuyên nghiệp: chốt bảng dữ liệu bằng câu hỏi 'người bán hàng' -> bật **RLS** cho từng dòng `user_id` -> cấu hình **OAuth Google / Better Auth** (băm mật khẩu bằng `argon2id/bcrypt/scrypt`, session lưu **cookie `httpOnly`** chứ không để `localStorage`!) -> **Storage bucket `private` + Signed URL** cho ảnh nhạy cảm (biên nhận/ảnh học sinh) -> Deploy Vercel (nhớ cập nhật **Redirect URL**!)."
    ],
    "sections": [
      {
        "heading": "1. Web App Full-Stack (CRUD) & Bộ Đôi Chuẩn Vàng Next.js + Supabase",
        "body": "Mọi app quản lý (Sổ Đơn Mây, quản lý học sinh S16 Scale-Up, VAM Pro) đều xoay quanh 4 động tác **CRUD**: Create (thêm mới) · Read (xem/lọc) · Update (sửa trạng thái) · Delete (xóa có xác nhận).\n• **Vì sao chọn Supabase (Postgres) cho bước Scale-Up?** Dữ liệu dạng bảng hàng-cột giống hệt Excel/Google Sheets nên người non-tech cực dễ hình dung, AI viết SQL siêu chuẩn, và gom sẵn 3 món: Database + Auth (đăng nhập) + Storage (chứa file/ảnh)!\n• **Bước 0 sống còn (Hỏi bằng câu hỏi 'người bán hàng'):** Trước khi gõ code, chốt rõ bảng dữ liệu: *Tiền lưu số nguyên VNĐ (`bigint`, `check >= 0`) hay thập phân? Có cần thêm nhân viên/giáo viên khác dùng chung sau này không? Cột nào bắt buộc?*"
      },
      {
        "heading": "2. Chìa Cổng (`Publishable`) vs Chìa Két Sắt (`Secret`) & Ổ Khóa Từng Ngăn (RLS)",
        "body": "• **Biến môi trường `NEXT_PUBLIC_...` = CÔNG KHAI 100%!** Mọi biến mang tiền tố này đều được đóng gói gửi xuống trình duyệt -> CHỈ dùng cho `SUPABASE_URL` và `PUBLISHABLE_KEY` ('chìa cổng chung cư').\n• **`SECRET_KEY` (`service_role`) = Chìa két sắt ban quản lý** (bỏ qua mọi ổ khóa RLS!) -> CHỈ nằm ở máy chủ Backend; hễ thấy AI viết `NEXT_PUBLIC_SUPABASE_SECRET_KEY` là **DỪNG NGAY LẬP TỨC**!\n• **Row Level Security (RLS — Tủ gửi đồ siêu thị):** Bắt buộc chạy `alter table ... enable row level security;` + đủ 4 policy (`SELECT`, `INSERT`, `UPDATE` có cả `using` lẫn `with check` chống sửa chuyển đơn sang tên người khác, và `DELETE`). Quên bật RLS = để sổ sách giữa chợ ai có Publishable key cũng đọc/xóa sạch!"
      },
      {
        "heading": "3. Đăng Nhập (OAuth / Better Auth) & Lưu Ảnh Nhạy Cảm (Bucket Private + Signed URL)",
        "body": "• **Social Login (Google/Facebook/Apple):** Cấu hình trên Dashboard (Client ID + Client Secret chỉ giữ ở máy chủ!) + khai báo chính xác **Redirect / Callback URL** (nhớ cập nhật thêm tên miền thật sau khi deploy Vercel — quên bước này là đăng nhập trên máy chạy ngon nhưng lên Vercel bị lỗi!).\n• **Chuẩn bảo mật khi tự quản đăng nhập (dùng thư viện chuẩn như **Better Auth**, KHÔNG tự chế từ đầu):** Băm mật khẩu bằng thuật toán chậm chuyên dụng (`argon2id`, `bcrypt`, `scrypt` — cấm MD5/SHA-256 trần), xác minh email, giới hạn số lần thử (rate limit), lưu phiên bằng **cookie `httpOnly + Secure + SameSite`** (JavaScript không đọc trộm được khi dính XSS!).\n• **Upload ảnh nhạy cảm (biên nhận chuyển khoản, ảnh vở phạt học sinh):** Để trong **Bucket `private`** (giới hạn loại file ảnh + dung lượng) và chỉ xem bằng **Signed URL** (đường link tạm có thời hạn tự hết hạn)!"
      },
      {
        "heading": "4. Nhánh Nâng Cao: Tự Dựng PostgreSQL Trên VPS (Cất Két Ở Nhà vs Gửi Ngân Hàng)",
        "body": "Supabase giống gửi tiền ngân hàng (có sẵn bảo vệ, camera, sao lưu). Tự dựng PostgreSQL trên VPS bằng Docker Compose giống cất két sắt ở nhà — chỉ dành cho kỹ sư muốn tự chủ toàn phần và bắt buộc tuân thủ 4 chốt thép:\n1. Cổng DB chỉ mở nội bộ `127.0.0.1:5432:5432` (CẤM mở `5432:5432` ra cả Internet!).\n2. Xem dữ liệu từ máy tính qua đường hầm **SSH tunnel**.\n3. Dùng ORM (`Drizzle` / `Prisma`) quản lý Migration, không sửa tay DB.\n4. Bật lịch `cron` chạy `pg_dump` sao lưu ra nơi khác VPS và **đã test khôi phục thử ít nhất 1 lần**!"
      }
    ],
    "geminiBridge": "• Bài 22 chính là **Bản thiết kế hoàn chỉnh cho chặng Scale-Up (`U5.2.1`)** của hệ sinh thái của bạn!\n  - Hiện tại với quy mô 1 giáo viên (4 khối L6–L9 ~150–300 HS), **S16 / VAM / ELT / Học Viện** chạy cực mượt và 0đ trên **Vercel + GAS + Sheets/Drive**.\n  - Khi bạn muốn mở rộng **S16** thành nền tảng cho 20–50 giáo viên thuê dùng (hoặc đẩy **VAM** lên kho >10.000 bài tìm kiếm tức thì), bạn đã có trọn bộ bản vẽ **Next.js + Supabase + RLS + Bucket Private (Signed URL)** ngay trong tay mà không bị bỡ ngỡ!",
    "fomoNote": "Một lưu ý cực kỳ giá trị từ Bài 22: Đừng vội chuyển ngay 4 App đang chạy êm sang Next.js + VPS khi chưa chạm ngưỡng tải — hãy giữ bài này làm khuôn mẫu chuẩn khi bạn bắt đầu xây **App Thương Mại SaaS mới** hoặc lúc S16 vượt >500–1.000 học sinh!",
    "prompts": [
      {
        "title": "Thiết Kế `supabase/schema.sql` Chuẩn Kèm Đủ 4 Policy RLS & Ràng Buộc Check",
        "tier": "S+",
        "body": "Dựa trên bản PRD của [TEN_APP], hãy viết file `supabase/schema.sql` hoàn chỉnh cho PostgreSQL / Supabase:\n1. Định nghĩa bảng dữ liệu chuẩn (tiền VNĐ dùng `bigint check >= 0`, số lượng `check > 0`, khóa ngoại `user_id`/`tenant_id` rõ ràng).\n2. Bật `enable row level security` cho 100% bảng và viết đủ 4 policy (`SELECT`, `INSERT`, `UPDATE` có đủ cả `using` và `with check`, `DELETE`) cách ly tuyệt đối theo người dùng.\n3. Giải thích ý nghĩa từng dòng SQL bằng tiếng Việt bình dân để tôi kiểm duyệt trước khi dán vào SQL Editor."
      },
      {
        "title": "Cấu Hình Storage Bucket `private` & Signed URL Chống Lộ Ảnh Nhạy Cảm",
        "tier": "S",
        "body": "Thiết lập tính năng upload ảnh nhạy cảm (ảnh bài phạt học sinh / biên nhận chuyển khoản) trên Supabase Storage: tạo bucket `private`, giới hạn chỉ nhận `image/jpeg, image/png, image/webp` dưới `5MB`, bật RLS Storage theo thư mục `user_id/...`, và chỉ hiển thị ảnh qua **Signed URL** có hạn dùng 10 phút."
      }
    ],
    "improves": [
      {
        "title": "Chuẩn bị sẵn bản vẽ Scale-Up `Next.js + Supabase + RLS + Bucket Private` cho lộ trình mở rộng S16 / VAM",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Lưu trữ khuôn mẫu thiết kế Web App Full-Stack chuẩn (CRUD, RLS 4 policy, OAuth Redirect URL, Signed URL cho ảnh nhạy cảm) để sẵn sàng kích hoạt ngay khi S16/VAM vượt ngưỡng Google Sheets.",
        "fileHint": "docs/scale_up_supabase_blueprint.md",
        "noGo": "Cấm đặt tiền tố `NEXT_PUBLIC_` cho bất kỳ Secret Key nào; cấm để bảng thiếu RLS hay bucket ảnh riêng tư ở chế độ public.",
        "testCheck": "Khi triển khai bản thử nghiệm Supabase -> bắt buộc test bằng 2 tài khoản A & B xác nhận B không đọc/sửa/xóa được 1 dòng nào của A.",
        "lockRule": "Mọi ứng dụng Supabase bắt buộc bật RLS 100% bảng, test chéo 2 tài khoản và dùng Bucket `private` + Signed URL cho file riêng tư."
      }
    ],
    "quiz": [
      {
        "q": "Trong dự án Next.js + Supabase, vì sao nhìn thấy AI viết biến `NEXT_PUBLIC_SUPABASE_SECRET_KEY` là bạn phải BÁO ĐỘNG ĐỎ dừng ngay lập tức?",
        "options": [
          "A. Vì tên biến hơi dài",
          "B. Vì mọi biến có tiền tố `NEXT_PUBLIC_` đều bị đóng gói công khai gửi xuống trình duyệt, trong khi `SECRET_KEY` (`service_role`) bỏ qua mọi ổ khóa RLS — đưa ra trình duyệt là trao chìa két sắt cho cả Internet!",
          "C. Vì Vercel không nhận dấu gạch dưới",
          "D. Vì làm web chạy chậm 1 giây"
        ],
        "ans": 1,
        "explain": "Chỉ `URL` và `PUBLISHABLE_KEY` (chìa cổng có bảo vệ RLS) mới được mang tiền tố `NEXT_PUBLIC_`!"
      },
      {
        "q": "App Next.js + Supabase chạy đăng nhập Google cực ngon trên `localhost:3000`, nhưng vừa deploy lên Vercel bấm Đăng nhập lại báo lỗi! Nguyên nhân hay gặp nhất là gì?",
        "options": [
          "A. Quên thêm biến môi trường lên Vercel rồi redeploy, hoặc quên khai báo thêm tên miền Vercel thật vào danh sách **Redirect / Callback URL** trên Supabase & Google Cloud Console",
          "B. Do chuột hết pin",
          "C. Do Vercel không hỗ trợ Google Login",
          "D. Do mạng Wi-Fi ở nhà quá nhanh"
        ],
        "ans": 0,
        "explain": "Checklist 3 bước sau khi Deploy: (1) Nạp biến môi trường trên Vercel -> (2) Redeploy -> (3) Cập nhật tên miền thật vào Redirect URLs!"
      },
      {
        "q": "Vì sao ảnh chụp biên nhận chuyển khoản hoặc ảnh vở phạt học sinh phải lưu trong Storage **Bucket `private`** (xem qua Signed URL) thay vì Bucket `public`?",
        "options": [
          "A. Vì Bucket `public` tạo ra link ai đoán ra hoặc copy gửi đi cũng mở xem được vĩnh viễn; còn `private` + Signed URL chỉ cấp quyền xem tạm thời có hạn cho đúng người có quyền!",
          "B. Vì Bucket `public` không lưu được ảnh PNG",
          "C. Vì Bucket `private` làm ảnh nét hơn",
          "D. Vì Supabase bắt buộc mọi ảnh phải là private"
        ],
        "ans": 0,
        "explain": "Ảnh chứa thông tin cá nhân/tài chính (PII) luôn đặt ở `private` kèm giới hạn loại file & dung lượng!"
      },
      {
        "q": "Khi tự dựng PostgreSQL trên VPS bằng Docker Compose, vì sao phải khai báo cổng `\"127.0.0.1:5432:5432\"` thay vì `\"5432:5432\"`?",
        "options": [
          "A. Để chỉ cho phép kết nối nội bộ từ chính máy chủ VPS đó (hoặc qua SSH tunnel), tuyệt đối KHÔNG mở cổng 5432 phơi thẳng database ra cả Internet!",
          "B. Vì 127.0.0.1 chạy nhanh gấp đôi",
          "C. Vì Docker không hiểu số 5432 đứng 1 mình",
          "D. Cho khó nhớ hơn"
        ],
        "ans": 0,
        "explain": "Phơi cổng database 5432 thẳng ra Internet là mời gọi hàng nghìn bot quét tự động dò mật khẩu mỗi ngày!"
      }
    ]
  },
  "K23": {
    "id": "K23",
    "mantra": "Debug 5 bước như Bác sĩ + Soi đủ 4 Camera An Ninh — Chữa viên ngói vỡ (Root Cause), cấm để AI 'đặt xô hứng nước'!",
    "tldr": [
      "Lỗi là chuyện hằng ngày của mọi kỹ sư — khác biệt nằm ở **Quy trình Debug 5 Bước của Bác sĩ**: ① Quan sát → ② Tái hiện → ③ Khoanh vùng bằng **4 Camera An Ninh** (`Console` · `Network` · `Terminal Local` · `Log Vercel/GAS/Supabase`) → ④ Tìm Nguyên nhân gốc có bằng chứng → ⑤ Sửa, kiểm chứng & Commit.",
      "Đọc thông báo lỗi như 'phiếu xét nghiệm' gồm 4 phần (Loại lỗi · Nội dung · Vị trí `file:dòng` · Stack Trace) và biết bắt quả tang **5 chiêu AI hay 'đặt xô hứng nước' (vá triệu chứng)** như thêm `?.` / `|| []`, bọc `try/catch` nuốt lỗi, tắt RLS, xóa bài test đỏ hay thêm `setTimeout`!",
      "Sở hữu **7 Chiến thuật Thoát Kẹt** khi rơi vào vòng lặp 'sửa mãi không xong' (như ví dụ chị Hoa đăng nhập nhầm Gmail cá nhân khiến trang đơn hàng trống trơn — soi 4 Camera 3 phút là ra ngay!)."
    ],
    "sections": [
      {
        "heading": "1. Đọc 'Phiếu Xét Nghiệm' Lỗi & 4 Camera An Ninh Bắt Đúng Nơi Hỏng",
        "body": "Ví dụ lỗi kinh điển: `TypeError: Cannot read properties of undefined (reading 'map') at OrderList (src/components/order-list.tsx:12:23)`.\n• **Loại lỗi (`TypeError`):** Sai loại dữ liệu (định rót nước vào cái cốc chưa tồn tại).\n• **Nội dung (`reading 'map'`):** Định duyệt danh sách đơn nhưng danh sách đang rỗng `undefined`.\n• **Vị trí (`order-list.tsx:12:23`):** Tọa độ hiện trường chính xác tới từng dòng!\n• **Stack Trace:** Dòng trên cùng mang tên file của bạn luôn quan trọng nhất.\n\n📹 **4 Camera An Ninh (Không đoán mò — mở đúng Camera!):**\n1. **Camera `Console` (`F12`):** Lỗi chữ đỏ của giao diện.\n2. **Camera `Network` (`F12`):** Gói tin gửi/nhận, mã HTTP (`200`, `401/403`, `404`, `500`) và nội dung trả về (`[]` rỗng hay báo lỗi).\n3. **Camera `Terminal`:** Lỗi chạy local / lỗi biên dịch / `Module not found` (rất hay gặp do sai chữ HOA/thường trên Linux Vercel!).\n4. **Camera `Log Hosting / Dịch vụ`:** Vercel Build Logs, GAS Executions Log, Supabase Logs.\n\n📌 Ca thực tế chị Hoa: Trang `/orders` trống trơn, Console 0 lỗi -> Soi Network thấy `200` trả về `[]` -> Soi DB thấy 20 đơn vẫn còn -> Kết luận trong 3 phút: chị Hoa bấm nhầm sang Gmail khác bị RLS lọc! -> Cách chữa gốc: hiển thị rõ email đang đăng nhập + gợi ý rõ khi danh sách trống."
      },
      {
        "heading": "2. Bắt Quả Tang 5 Chiêu AI Hay 'Đặt Xô Hứng Nước' (Vá Triệu Chứng)",
        "body": "Mái nhà dột: đặt xô hứng nước là vá triệu chứng; leo lên thay viên ngói vỡ mới là sửa nguyên nhân gốc (Root Cause)! AI rất thích 'đặt xô' cho lỗi biến mất nhanh khỏi màn hình — cảnh giác 5 chiêu sau:\n1. **Thêm `?.` hoặc `|| []` để hết lỗi `undefined`** -> Che giấu việc dữ liệu không tải được do sai tên cột hoặc sai quyền!\n2. **Bọc `try/catch` rồi bỏ qua (nuốt lỗi)** -> Lỗi vẫn xảy ra âm thầm nhưng bạn không thấy nữa.\n3. **Tắt RLS / nới Auth 'cho chạy được đã'** -> Mở toang dữ liệu cho cả Internet!\n4. **Xóa hoặc vô hiệu hóa bài test đang báo đỏ** -> Giấu bệnh thay vì chữa bệnh.\n5. **Chèn `setTimeout` chờ vài giây cầu may** -> Che giấu lỗi thứ tự tải bất đồng bộ (Race Condition).\n\n🎯 **Câu hỏi '5 Lần Vì Sao' & 'Gắn Camera Tạm':** Luôn hỏi AI *'Cách sửa này trị nguyên nhân gốc hay chỉ che triệu chứng? Có chỗ nào khác bị cùng nguyên nhân không?'*; nếu chưa rõ gốc, bảo AI gắn vài dòng `console.log` tạm (đánh dấu để xóa sau) chạy lấy bằng chứng thật!"
      },
      {
        "heading": "3. Bảy Chiến Thuật Thoát Vòng Lặp 'Sửa Mãi Không Xong'",
        "body": "Dấu hiệu mắc kẹt: AI sửa 1 lỗi tới lần thứ 3 không xong, quay lại cách cũ từng thất bại, sửa A vỡ B, bạn bắt đầu gõ CHỮ IN HOA và `!!!` -> **DỪNG NGAY và dùng 7 chiến thuật thoát kẹt:**\n1. **Quay về điểm an toàn:** `git restore .` / `/rewind` — cấm sửa chồng lên đống đổ nát!\n2. **Phiên mới, đầu óc mới:** Lưu tóm tắt lỗi + những gì đã thử vào `docs/debug-notes.md` -> `/clear` bắt đầu lại sạch ngữ cảnh.\n3. **Bắt phân tích, CẤM sửa:** Bật Plan mode, đòi 2–3 giả thuyết kèm cách kiểm chứng trước.\n4. **Đổi sang Model mạnh nhất (`Tier S+` Thinking):** Dành riêng chuyên gia cấp cao cho ca khó.\n5. **Thu nhỏ vấn đề:** Tách ra trang thử chỉ có đúng 1 chức năng lỗi xem có hết không.\n6. **Lấy ý kiến 'Mắt thứ hai':** Đưa tóm tắt cho 1 AI khác soi.\n7. **Tra nguồn chính thức (Docs / GitHub Issues):** Rất nhiều lỗi do thư viện mới đổi cú pháp vượt Knowledge Cutoff! *(Và đừng quên pha 1 ly cà phê nghỉ 10 phút rồi đọc chậm lại dòng lỗi đầu tiên!)*"
      }
    ],
    "geminiBridge": "• Trên 4 App của bạn, **4 Camera An Ninh** tương ứng chính xác là:\n  1. `F12 Console` (lỗi JS trình duyệt).\n  2. `F12 Network -> Fetch/XHR` (soi gói gửi sang `/exec` hoặc `/api/ai-proxy`).\n  3. `Apps Script -> Các lần thực thi (Executions)` + `Vercel Logs` + `logs/hoc_vien_ops.log`.\n  4. `Google Sheets / Google Drive` (nhìn trực tiếp dữ liệu thật xem đã ghi đúng dòng chưa).\n• Đặc biệt nhắc lại **Chiêu #2 AI hay dùng (`try/catch` nuốt lỗi)**: đó chính là nguyên nhân gốc của lỗi `P0-01` báo xanh giả ở ELT và lỗi `Fail-Open` ở `MedFlow/api/ai-proxy.js` dòng 342!",
    "fomoNote": "Một mẹo nhỏ cực hữu ích: Sau mỗi lần gỡ xong 1 ca lỗi khó, ghi ngay 3 dòng vào `BUG_LEDGER.md` (Sổ Bệnh Án) — bạn đã có sẵn hệ thống này trên ELT, Học Viện và S16!",
    "prompts": [
      {
        "title": "Bản 'Kể Bệnh' Chuẩn Đủ 4 Camera — Bắt AI Đưa 3 Giả Thuyết Trước Khi Sửa",
        "tier": "S+",
        "body": "## Bối cảnh\nDự án: [S16/VAM/MEDFLOW/ELT] | Môi trường: [Local / Staging / Vercel Live] | Thay đổi gần nhất: [MO_TA]\n## Các bước tái hiện\n1. ...\n2. ...\n## Mong đợi vs Thực tế\n- Mong đợi: ...\n- Thực tế: ... (kèm ảnh chụp)\n## Bằng chứng từ 4 Camera\n- Camera 1 (Console): [...]\n- Camera 2 (Network Status + Response): [...]\n- Camera 3 (GAS/Vercel/Terminal Log): [...]\n- Camera 4 (Dữ liệu thật trên Sheets/Drive): [...]\n## Yêu cầu\nCẤM SỬA CODE NGAY. Hãy đưa ra 2–3 giả thuyết nguyên nhân gốc kèm cách kiểm chứng từng giả thuyết để tôi xác nhận viên ngói vỡ thật sự trước!"
      },
      {
        "title": "Thoát Kẹt 3 Vòng: Ghi `docs/debug-notes.md` Để Mở Phiên Sạch Mới",
        "tier": "A",
        "body": "Chúng ta đang bị kẹt vòng lặp sửa lỗi trên [TEN_APP]. Hãy DỪNG sửa code ngay và tóm tắt ngắn gọn vào `docs/debug-notes.md`: (1) Triệu chứng & cách tái hiện; (2) 3 cách đã thử và lý do thất bại; (3) Manh mối thật từ log. Sau đó tôi sẽ `git restore` và mở phiên mới (Tier S+) để trị dứt điểm."
      }
    ],
    "improves": [
      {
        "title": "Cấm tuyệt đối 5 chiêu 'vá triệu chứng' (`try/catch` rỗng, xóa test, `setTimeout` cầu may, tắt Auth) trong `GEMINI.md`",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P0",
        "detail": "Khóa cứng bài học từ Bài 23 vào Hiến pháp cả 4 App: bắt buộc AI giải thích nguyên nhân gốc trước khi sửa và cấm mọi kiểu 'đặt xô hứng nước' làm lỗi ẩn đi nguy hiểm hơn.",
        "fileHint": "GEMINI.md của cả 4 App",
        "noGo": "Không cho AI sửa tiếp lần thứ 4 trong cùng 1 phiên kẹt mà không `git restore` / mở phiên sạch.",
        "testCheck": "Khi gặp lỗi thật, chạy đủ mẫu 4 Camera -> AI đưa đúng giả thuyết gốc trước khi áp Diff.",
        "lockRule": "Cấm vá triệu chứng (nuốt lỗi `catch`, tắt bảo mật/RLS, xóa test, chèn `setTimeout` bừa); luôn tìm Root Cause qua 4 Camera."
      }
    ],
    "quiz": [
      {
        "q": "Trang web của bạn hiện danh sách trống trơn nhưng thẻ `Console` không có 1 dòng chữ đỏ nào. Bạn nên mở Camera nào tiếp theo để khoanh vùng nhanh nhất?",
        "options": [
          "A. Khởi động lại máy tính",
          "B. Mở Camera `Network` (`F12`) xem yêu cầu lấy dữ liệu trả về mã HTTP bao nhiêu và dữ liệu là `[]` hay lỗi, rồi đối chiếu Camera `Database/Sheets` xem dữ liệu gốc còn đó không",
          "C. Đổi phông chữ to lên",
          "D. Xóa hết code viết lại"
        ],
        "ans": 1,
        "explain": "Soi `Network` + `Database/Sheets` mất đúng 2 phút là phân biệt được ngay lỗi mất dữ liệu hay lỗi lọc quyền/sai tài khoản đăng nhập!"
      },
      {
        "q": "Khi AI sửa 1 lỗi bằng cách bọc đoạn code lỗi trong `try { ... } catch (e) {}` (bỏ trống không báo lỗi) hoặc tắt tạm bước kiểm tra quyền 'cho chạy được đã', hành vi đó gọi là gì?",
        "options": [
          "A. Tối ưu hiệu năng xuất sắc",
          "B. Vá triệu chứng ('đặt xô hứng nước') cực kỳ nguy hiểm vì lỗi gốc vẫn còn đó hoặc làm hở toang bảo mật!",
          "C. Refactor sạch đẹp",
          "D. Cài đặt Cache-Busting"
        ],
        "ans": 1,
        "explain": "Luôn hỏi câu '5 lần Vì sao' để bắt AI chữa đúng viên ngói vỡ chứ không được giấu lỗi xuống dưới thảm!"
      },
      {
        "q": "Trong thông báo lỗi `TypeError: Cannot read properties of undefined (reading 'map') at OrderList (src/components/order-list.tsx:12:23)`, cụm `order-list.tsx:12:23` cho bạn biết điều gì?",
        "options": [
          "A. Giờ xảy ra lỗi là 12 giờ 23 phút",
          "B. Tọa độ chính xác nơi xảy ra lỗi: file `order-list.tsx`, dòng số 12, ký tự số 23",
          "C. Số tiền đơn hàng là 12.230đ",
          "D. Mã phiên bản của Windows"
        ],
        "ans": 1,
        "explain": "Đọc được đúng `file:dòng` giúp bạn chỉ thẳng tọa độ cho Antigravity sửa trúng đích ngay lập tức!"
      },
      {
        "q": "Khi AI đã sửa 1 lỗi tới lần thứ 3 mà lỗi vẫn y nguyên (thậm chí sinh thêm lỗi chỗ khác), việc NÊN làm nhất theo 7 chiến thuật thoát kẹt là gì?",
        "options": [
          "A. Nhắn tiếp 10 lần 'vẫn lỗi sửa ngay đi!!!'",
          "B. Quay về điểm Commit an toàn (`git restore`), lưu tóm tắt vào `docs/debug-notes.md`, mở phiên mới sạch Context + chuyển sang Model suy luận mạnh hơn (`Tier S+`) và bắt phân tích giả thuyết CẤM sửa ngay",
          "C. Xóa bài test đi cho xanh",
          "D. Bỏ qua luôn lỗi đó"
        ],
        "ans": 1,
        "explain": "Ngữ cảnh cũ chứa đầy các lần sửa sai sẽ kéo AI tiếp tục sai — dọn bàn sạch + đổi sang góc nhìn mới là cách thoát kẹt thần tốc nhất!"
      }
    ]
  },
  "K24": {
    "id": "K24",
    "mantra": "AI ưu tiên 'chạy được' — LẮP KHÓA CỬA là việc của bạn! Thuộc 5 cách lộ Key, 5 bẫy RLS, OWASP Top 10:2025 & Checklist trước khi Public!",
    "tldr": [
      "Ví von 'Nhà mới xây xong nhưng quên lắp khóa cửa sau': AI không cố ý làm mất an toàn, nhưng nếu bạn không yêu cầu bảo mật thì AI chỉ lo cho chạy được trước!",
      "Nắm chắc **5 cách lộ API Key phổ biến** (hardcode · đặt tiền tố `NEXT_PUBLIC_`/`VITE_` · commit `.env` · dán vào chat/Zalo/ảnh chụp · `console.log(process.env)` lúc debug), **5 cái bẫy RLS** (đặc biệt bẫy `using (true)` AI hay lén viết cho chạy được!), và nguyên tắc **Xác thực đầu vào ở Máy chủ** ('bảo vệ cổng kho', cấm tin giá/quyền gửi từ trình duyệt).",
      "Hiểu trọn bộ **OWASP Top 10:2025** bằng 10 ví von đời thường cực dễ nhớ (A01 thẻ phòng 201 mở phòng 305 → A10 cây ATM bị lỗi lại nhả tiền!) + Checklist Bảo Mật 8 nhóm trước khi công khai sản phẩm."
    ],
    "sections": [
      {
        "heading": "1. Năm Cách Lộ Bí Mật Phổ Biến & 5 Cái Bẫy Row Level Security (RLS)",
        "body": "🔓 **5 cách lộ Key hay gặp nhất:** (1) Dán cứng (hardcode) vào code; (2) Đặt tiền tố công khai `NEXT_PUBLIC_` / `VITE_` cho key mật; (3) Quên `.gitignore` commit `.env` lên GitHub; (4) Chụp ảnh màn hình / dán vào khung chat / Zalo; (5) In ra log khi debug (`console.log(process.env)`). Nhớ: Lỡ lộ -> **Revoke ngay trên trang hãng** (xóa trên GitHub không xóa được lịch sử commit!).\n\n🪤 **5 Cái bẫy RLS biến ổ khóa thành vô dụng:**\n1. Tạo bảng mới nhưng quên bật RLS -> mở toang cho ai có publishable key.\n2. **Bẫy `using (true)`:** Bạn giục 'sửa cho chạy được đi', AI lén viết `using (true)` = có ổ khóa nhưng chìa nào cũng mở được!\n3. Bật RLS mà quên viết policy -> trang trống trơn (đừng tắt RLS để sửa!).\n4. Policy `UPDATE` thiếu `with check` -> kẻ xấu sửa đơn mình chuyển sang tên người khác.\n5. Lôi `secret_key` ra trình duyệt để 'khỏi bị RLS chặn' -> thảm họa lộ toàn bộ dữ liệu!"
      },
      {
        "heading": "2. Xác Thực Đầu Vào Phía Máy Chủ ('Bảo Vệ Cổng Kho')",
        "body": "Kiểm tra ở form trình duyệt chỉ là tấm biển 'Chỉ nhận hàng dưới 30kg' nhắc người tử tế — kẻ xấu mở F12 gửi thẳng lệnh POST vòng qua form là lọt ngay! Mọi thứ sau PHẢI chặn ở **Máy chủ / Database**:\n• Số lượng âm (`-5`) hoặc tổng tiền âm → Chặn bằng `check` DB + Zod phía Server.\n• **Giá tiền, điểm số, quyền hạn, `user_id`:** Máy chủ TỰ tra từ Database tính toán — KHÔNG BAO GIỜ tin con số gửi từ trình duyệt!\n• Chống XSS (`<script>...</script>`): Không đổ thẳng chuỗi người dùng nhập vào `innerHTML` thô (phải `escapeHtml`).\n• Upload file (`hoadon.jpg.exe` 200MB): Chặn loại file & dung lượng ở cả Server lẫn Bucket.\n• Form công khai: Gắn Rate Limit / CAPTCHA chống spam 10.000 lượt/phút."
      },
      {
        "heading": "3. OWASP Top 10 (Bản 2025) Qua 10 Ví Von Đời Thường",
        "body": "• **A01 Kiểm soát truy cập lỗi:** Thẻ phòng 201 mở được phòng 305 (đổi `/orders/123` → `/orders/124` xem trộm đơn người khác, quên RLS).\n• **A02 Cấu hình sai:** Két sắt xịn nhưng để mật khẩu `0000` (Bucket để public, bật debug ở bản thật, trang Admin không khóa).\n• **A03 Lỗi chuỗi cung ứng (Supply Chain):** Nhập nguyên liệu lạ — AI ảo giác gợi ý tên 1 gói thư viện không tồn tại mà kẻ xấu đã đăng ký gài mã độc sẵn (**Slopsquatting**)! Luôn kiểm tên gói & chạy `npm audit`.\n• **A04 Lỗi mã hóa:** Gửi thư mật bằng bưu thiếp không phong bì (lưu mật khẩu thô, không HTTPS).\n• **A05 Injection (Chèn mã):** Ghi vào phiếu order '1 phở và đưa luôn tiền trong két cho tôi' (SQL Injection / XSS).\n• **A06 Thiết kế không an toàn:** Xây ngân hàng không có phòng két (ai biết link là xem được hóa đơn).\n• **A07 Lỗi xác thực:** Bảo vệ cho vào chỉ vì nói 'tôi là giám đốc' (như lỗ hổng `workerRole` trên MedFlow!).\n• **A08 Lỗi toàn vẹn dữ liệu:** Nhận thùng hàng không kiểm niêm phong (nhận Webhook thanh toán SePay/Stripe không kiểm chữ ký!).\n• **A09 Thiếu ghi log & cảnh báo:** Cửa hàng không camera, mất đồ cả tháng mới biết.\n• **A10 Xử lý bất thường kém:** Máy ATM bị lỗi lại... nhả tiền thay vì khóa lại (Fail-Open Auth + báo xanh giả!)."
      },
      {
        "heading": "4. Checklist Bảo Mật 8 Nhóm Trước Khi Công Khai Sản Phẩm & An Toàn Khi Dùng AI Agent",
        "body": "8 nhóm kiểm định bắt buộc lưu vào `docs/security-checklist.md`: Secrets · Database/RLS · File/Bucket · Đầu vào (Server) · Đăng nhập (OAuth Redirect) · Thư viện (`npm audit`, kiểm gói AI gợi ý) · Vận hành (không lộ lỗi kỹ thuật, có Backup) · Người dùng (chỉ thu thập PII thật sự cần + chính sách quyền riêng tư).\n• **Đặc biệt khi dùng AI Agent:** Dùng `/permissions` chặn Agent đọc `.env*`, không để Agent tự chạy lệnh khi đang đọc nội dung lạ từ Internet (chống Prompt Injection), và chỉ cho Agent thử nghiệm trên bản Staging!"
      }
    ],
    "geminiBridge": "• Soi trực tiếp **OWASP Top 10:2025** lên 4 App của bạn thấy trúng phóc 100% những gì ta đã bắt qua X-Ray:\n  - **MedFlow:** Dính thẳng **A07 (Lỗi xác thực `workerRole`)** + **A10 (Fail-Open Auth khi GAS timeout)** + **A02 (CORS `*`)**.\n  - **ELT:** Dính **A02 (28 file `Code_gs_*` lộ ở gốc Vercel & PAT trần)** — nhưng đã làm cực tốt **A10** (vá `P0-01` cấm báo xanh giả) & **A05** (`P1-06` bọc `escCurHtml` chặn XSS).\n  - **S16:** Làm gương xuất sắc cho **A01/A06** (Server tự tính Vàng/điểm, PIN phụ huynh SHA-256) và **A09** (`08E_Error_Telemetry.gs`).\n• Một mối nguy mới cực hay từ **A03 (Supply Chain)**: Hễ Antigravity đòi `npm install` hay `pip install` 1 thư viện lạ, LUÔN hỏi lại: *'Gói này có thật và phổ biến không? Có giải pháp tích hợp sẵn không cần cài thêm không?'*",
    "fomoNote": "Một nguyên tắc pháp lý & đạo đức quan trọng tại Việt Nam (Bài 24): Khi app của bạn lưu tên, SĐT phụ huynh, điểm số học sinh hay hồ sơ người dùng, CHỈ thu thập đúng thông tin thật sự cần và bảo vệ cẩn thận bằng kiểm tra 2 tài khoản độc lập trước khi công khai!",
    "prompts": [
      {
        "title": "Kiểm Toán Bảo Mật Toàn Diện Theo OWASP Top 10:2025 (CHỈ BÁO CÁO — KHÔNG SỬA)",
        "tier": "S+",
        "body": "Đóng vai chuyên gia bảo mật (Red Team) đang tìm cách tấn công app [S16/VAM/MEDFLOW/ELT/APP_MOI].\nDựa trên OWASP Top 10:2025 (A01 -> A10) và 5 cách lộ Key, hãy rà soát toàn bộ mã nguồn, cấu hình biến môi trường, cổng API và phân quyền:\n- Với mỗi lỗ hổng, ghi rõ: Mức độ (P0/P1/P2) | Mã OWASP | File:Dòng | Kịch bản kẻ xấu khai thác thực tế | Cách vá tận gốc.\n- TUYỆT ĐỐI KHÔNG sửa code, KHÔNG in giá trị của bất kỳ bí mật nào."
      },
      {
        "title": "Kiểm Chứng An Toàn Gói Thư Viện Trước Khi Cài (Chống A03 Slopsquatting)",
        "tier": "A",
        "body": "Agent vừa đề xuất cài thư viện `[TEN_GOI]` cho [TEN_APP]. Hãy kiểm tra giúp tôi: (1) Gói này có đúng tên chính chủ, uy tín và còn được bảo trì không? (2) Có kéo theo gói nặng làm tốn RAM 12GB không? (3) Có cách dùng sẵn thư viện chuẩn của Python/JS/Browser mà không cần cài thêm gói ngoài này không?"
      }
    ],
    "improves": [
      {
        "title": "Lưu `docs/security-checklist.md` 8 nhóm theo OWASP Top 10:2025 & test 'đóng vai kẻ xấu 2 tài khoản' trước khi Public",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P0",
        "detail": "Áp dụng trọn bộ Checklist 8 nhóm và bài test thực chiến Bài 24 (dùng tài khoản B thử mở dữ liệu A, thử nhập số âm và `<script>alert(1)</script>`, kiểm `F12 Sources` 0 lộ Key) trước mọi bản Public.",
        "fileHint": "docs/security-checklist.md",
        "noGo": "Cấm tin kiểm tra ở form trình duyệt mà bỏ qua kiểm tra ở Server; cấm để AI cài gói thư viện lạ không kiểm nguồn.",
        "testCheck": "Đi qua đủ 8 nhóm Checklist & test 2 tài khoản A/B đạt 100% không đọc/sửa chéo được dữ liệu.",
        "lockRule": "100% tính toán giá/điểm/quyền thực hiện phía Server; mọi bản phát hành Public phải vượt qua Checklist OWASP Top 10."
      }
    ],
    "quiz": [
      {
        "q": "Trong **OWASP Top 10:2025**, lỗi `Fail-Open Auth` (khi mạng/máy chủ lỗi lại cho qua thay vì khóa lại — như máy ATM bị lỗi lại nhả tiền!) thuộc nhóm nào?",
        "options": [
          "A. A04 Lỗi mã hóa",
          "B. A10 Xử lý tình huống bất thường kém (Mishandling of Exceptional Conditions — phải luôn Fail-Closed và báo lỗi trung thực!)",
          "C. A02 Cấu hình màu sắc",
          "D. A09 Thiếu ảnh nền"
        ],
        "ans": 1,
        "explain": "A10 chính là bài học vàng của cả MedFlow (`verifyCallerAuth` Fail-Open) lẫn ELT (`P0-01` báo xanh giả)!"
      },
      {
        "q": "Vì sao khi form trên trình duyệt ĐÃ kiểm tra 'số lượng > 0' và 'tổng tiền = đơn giá × số lượng', bạn VẪN BẮT BUỘC phải kiểm tra và tự tính lại ở phía Máy chủ (Backend)?",
        "options": [
          "A. Vì người dùng cố tình có thể mở F12 sửa giá thành 1.000đ hoặc gửi yêu cầu POST thẳng lên API bỏ qua hoàn toàn form trình duyệt!",
          "B. Vì trình duyệt không biết làm phép nhân",
          "C. Cho code dài hơn",
          "D. Vì Vercel yêu cầu thế"
        ],
        "ans": 0,
        "explain": "Kiểm tra ở trình duyệt chỉ để tiện cho người tử tế (UX); bảo vệ cổng kho ở Máy chủ (Server Trust) mới thật sự chặn được gian lận!"
      },
      {
        "q": "Nguy cơ **A03 (Supply Chain / Slopsquatting)** đặc thù khi Vibe Code với AI là gì?",
        "options": [
          "A. AI ảo giác gợi ý cài tên 1 gói thư viện không có thật (hoặc sai 1 chữ cái) mà kẻ xấu đã cố tình đăng ký gài mã độc sẵn đúng tên đó — khi bạn bấm cài là dính virus!",
          "B. AI viết thiếu dấu chấm phẩy",
          "C. Mất điện giữa chừng",
          "D. Hết dung lượng Google Drive"
        ],
        "ans": 0,
        "explain": "Luôn hỏi lại nguồn gốc & độ uy tín của mọi thư viện AI đề xuất cài mới, ưu tiên dùng sẵn thư viện chuẩn không cần cài thêm!"
      },
      {
        "q": "Bạn thấy bảng dữ liệu Supabase báo trống sau khi bật RLS, AI liền đề xuất thêm policy `using (true)` 'cho chạy được đã'. Bạn nên phản hồi thế nào?",
        "options": [
          "A. Đồng ý ngay cho nhanh xong việc",
          "B. TỪ CHỐI NGAY! Policy `using (true)` làm ổ khóa RLS trở nên vô dụng (ai cũng mở được dữ liệu người khác) — bắt AI viết đúng policy kiểm tra `(select auth.uid()) = user_id`!",
          "C. Tắt luôn RLS cho nhẹ",
          "D. Chuyển `secret_key` ra trình duyệt"
        ],
        "ans": 1,
        "explain": "Đây là bẫy số 1 của các app vibe code dùng Supabase — cấm tuyệt đối `using (true)` trên dữ liệu riêng tư!"
      }
    ]
  }
});
