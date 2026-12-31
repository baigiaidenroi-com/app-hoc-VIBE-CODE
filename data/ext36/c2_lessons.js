/* FILE: data/ext36/c2_lessons.js | CHANG 2 FULL: K07 -> K11 (5 BAI HE SINH THAI CONG CU AI) */
Object.assign(window.HV_DATA.extUnits, {
  "K07": {
    "id": "K07",
    "mantra": "Gặp công cụ AI mới cứ xếp vào 4 nhóm (Chatbot · AI IDE · Agent CLI · App Builder) — chọn ít, dùng sâu, kỹ năng hơn công cụ!",
    "tldr": [
      "Hàng trăm cái tên công cụ AI ngoài kia chỉ gói gọn trong đúng 4 nhóm: ① Chatbot (nghĩ/nghiên cứu) · ② AI IDE (xưởng nhìn code/Diff) · ③ Agent CLI (đội thợ Terminal tự chủ cao) · ④ App Builder (lắp ghép demo 15 phút).",
      "3 mức tự chủ như học lái xe: Mức 1 Gợi ý (thầy chỉ đường) -> Mức 2 Sửa file (xe có phanh phụ duyệt Diff) -> Mức 3 Agent (gọi Grab nhưng vẫn phải nhìn bản đồ + có Git Save Game!).",
      "Chốt công cụ theo đúng 3 câu hỏi (Mình là ai / Làm gì / Ngân sách) và né sạch 5 cái bẫy FOMO (Hội chứng đồ chơi mới, Mua cả rổ gói, Ở mãi trong App Builder, Copy-dán vô tận, Tin quảng cáo không tự thử)."
    ],
    "sections": [
      {
        "heading": "1. Bản đồ 4 Nhóm Công Cụ AI (Ví dụ chị Lan bán bánh tráng trộn)",
        "body": "• ① Chatbot (Gemini, Claude, ChatGPT): 'Người bạn thông thái qua tin nhắn' — không cần cài đặt, giỏi nghiên cứu/brainstorm/viết PRD, nhưng không nhìn thấy thư mục dự án (copy-dán nhiều file rất dễ rối).\n• ② AI IDE (Google Antigravity, Cursor, Windsurf): 'Xưởng mộc có thợ phụ AI' — nhìn toàn bộ dự án, soi từng thay đổi Diff xanh/đỏ trực quan, rất hợp người muốn vừa làm vừa kiểm soát.\n• ③ Agent CLI (Antigravity CLI `agy`, Claude Code, Codex): 'Đội thi công trong Terminal' — tự chủ cao nhất, làm việc nhiều bước, dễ gắn Skills/MCP/Hooks tự động hóa (90% thời gian bạn vẫn chỉ gõ tiếng Việt!).\n• ④ App Builder (Lovable, Bolt, v0): 'Nhà lắp ghép chìa khóa trao tay' — 15 phút ra ngay bản demo gửi khách xem, nhưng càng làm sâu càng khó tùy biến, bị khóa nền tảng và đốt credit nhanh khi sửa đi sửa lại."
      },
      {
        "heading": "2. Thang 3 Mức Tự Chủ & 3 Nguyên Tắc An Toàn Với Agent",
        "body": "🚗 Ví von Học Lái Xe:\n- Mức 1 (Gợi ý): Thầy chỉ đường, bạn tự cầm lái (chậm, copy-dán dễ sót).\n- Mức 2 (Sửa file): Xe có phanh phụ — AI sửa trực tiếp, bạn duyệt từng Diff (rất an toàn cho dự án đang chạy thật!).\n- Mức 3 (Agent): Gọi Grab — nói điểm đến, tài xế tự chạy nhiều bước (nhanh nhất nhưng vẫn phải mở bản đồ theo dõi!).\n\n🛡️ 3 Nguyên tắc an toàn bắt buộc trước khi bật Mức 3 Agent:\n1. Chỉ mở Agent trong thư mục dự án riêng (`C:\\Dev\\<app>`), CẤM mở ở ổ C:\\ hay thư mục chung.\n2. Đọc kỹ trước khi bấm cho phép lệnh Terminal lạ.\n3. Luôn có Git để 'Save Game' (hỏng thì quay lại trong 30 giây!)."
      },
      {
        "heading": "3. Chọn Công Cụ Theo 3 Câu Hỏi & Né Sạch 5 Cái Bẫy FOMO",
        "body": "Chọn theo 3 câu hỏi: (1) Mình là ai? (Non-tech -> Chatbot + AI IDE/Desktop Agent); (2) Làm gì? (Demo nhanh -> App Builder; Dự án thật lâu dài -> AI IDE/Agent CLI + Git); (3) Ngân sách? (0đ dùng bản Free/AI Studio/Antigravity cá nhân; ~20$/tháng chọn 1 gói chính).\n\n🚫 5 Cái bẫy cần tránh tuyệt đối:\n1. Hội chứng 'đồ chơi mới': Tuần nào cũng đổi công cụ -> Chọn 1 bộ chính dùng ít nhất 1 tháng!\n2. Mua cả rổ gói (4–5 gói trả phí nhưng mỗi gói dùng vài lần).\n3. Ở mãi trong App Builder: Demo khách duyệt xong PHẢI xuất code ra GitHub chuyển sang AI IDE/Agent làm thật.\n4. Copy-dán vô tận bằng Chatbot cho dự án >3 file.\n5. Tin lời quảng cáo không tự thử trên việc thật của mình.\n\n💡 Đầu bếp giỏi nấu ngon dù dùng chảo hãng nào — kỹ năng giao việc, chia nhỏ, kiểm tra kết quả ở lại mãi mãi!"
      }
    ],
    "geminiBridge": "• Đối chiếu ngay với Hệ 3 Não của bạn: Bạn KHÔNG cần mua thêm Cursor, Lovable, Bolt hay Claude Code! Gói Google AI Pro đã phủ trọn: Nhóm 1 (Gemini Pro + NotebookLM), Nhóm 2 (Google Antigravity IDE), Nhóm 3 (Antigravity CLI `agy`), và Nhóm 4 (AI Studio dựng app mẫu nhanh)!",
    "fomoNote": "Bài 07 chính là 'vắc-xin chống FOMO' mạnh nhất: hễ lướt Facebook thấy ai khoe công cụ mới, hãy xếp nó vào 1 trong 4 nhóm xem nó có bị trùng với bộ Google AI Pro của mình không trước khi tốn 1 phút cài thử!",
    "prompts": [
      {
        "title": "Thẩm Định Một Công Cụ AI Mới Xem Có Bị Trùng Lặp / FOMO Không",
        "tier": "S+",
        "body": "Tôi vừa thấy trên mạng giới thiệu công cụ [TEN_CONG_CU]. Tôi hiện có laptop 12GB RAM, dùng gói Google AI Pro (Gemini Pro + NotebookLM + AI Studio + Antigravity) và làm 4 App Web/GAS/Python. Hãy xếp công cụ này vào 4 nhóm (Chatbot / AI IDE / Agent CLI / App Builder) và trả lời thẳng: nó làm được gì mà bộ Google của tôi KHÔNG làm được? Nên bỏ qua hay thử?"
      }
    ],
    "improves": [
      {
        "title": "Chốt nguyên tắc 'Chấm dứt Copy-Dán / ZIP-Drop cho dự án >3 file' — chuyển sang AI IDE (Antigravity)",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Áp dụng Bẫy #4 trong Bài 07: các dự án có hàng chục đến hàng trăm file bắt buộc làm việc bằng công cụ nhìn thấy cả kho (Google Antigravity trên Git thật) ở Mức tự chủ 2–3 có duyệt Diff.",
        "fileHint": "Quy trình làm việc tại C:\\Dev\\",
        "noGo": "Không mua thêm gói trả phí trùng chức năng khi chưa dùng hết sức mạnh Google AI Pro.",
        "testCheck": "Thực hiện trơn tru việc sửa trực tiếp trên Antigravity thay vì copy-dán qua khung chat.",
        "lockRule": "Dự án >3 file bắt buộc dùng AI IDE/Agent trên kho Git có duyệt Diff; không mua công cụ trùng nhóm."
      }
    ],
    "quiz": [
      {
        "q": "Nhóm công cụ nào (trong 4 nhóm) phù hợp nhất để làm 1 bản demo trong 15 phút gửi người khác xem ý tưởng, NHƯNG không nên ở mãi trong đó khi dự án lớn dần?",
        "options": [
          "A. Agent CLI",
          "B. App Builder (Lovable, Bolt, v0 — rất nhanh ra demo nhưng càng về sau càng khó tùy biến sâu và tốn credit)",
          "C. Git",
          "D. Google Sheets"
        ],
        "ans": 1,
        "explain": "Dùng App Builder (hoặc AI Studio/Canvas) để kiểm chứng ý tưởng siêu nhanh, chốt xong xuất code ra GitHub chuyển sang Antigravity làm bản Production!"
      },
      {
        "q": "Ở Mức tự chủ 2 ('Xe có phanh phụ'), vai trò của bạn khi làm việc với AI là gì?",
        "options": [
          "A. Tự gõ từng dòng code",
          "B. AI tự sửa trực tiếp file trong dự án, còn bạn xem từng khối khác biệt (Diff) và bấm Chấp nhận hoặc Từ chối (đạp phanh bất cứ lúc nào)",
          "C. Tắt màn hình đi ngủ để AI muốn xóa gì thì xóa",
          "D. Chỉ hỏi đáp lý thuyết"
        ],
        "ans": 1,
        "explain": "Mức 2 kết hợp với Plan Mode là điểm ngọt an toàn nhất cho người non-tech khi sửa các app đang có học sinh dùng thật!"
      },
      {
        "q": "Bẫy 'Copy-dán vô tận' xảy ra khi bạn cố làm điều gì?",
        "options": [
          "A. Dùng khung Chatbot thuần (không nhìn thấy thư mục dự án) để phát triển dự án lớn hàng chục file",
          "B. Dùng Google Antigravity",
          "C. Dùng Git Commit",
          "D. Dùng NotebookLM"
        ],
        "ans": 0,
        "explain": "Quá 2–3 file mà cứ copy-dán qua lại bằng chat rất dễ sót dòng, lệch phiên bản và mất hàng giờ!"
      },
      {
        "q": "Ba nguyên tắc an toàn tối thiểu trước khi cho AI Agent chạy ở Mức tự chủ 3 là gì?",
        "options": [
          "A. Mở ở ổ C:\\ gốc, cấp mọi quyền, không cần Git",
          "B. Chỉ mở đúng thư mục dự án riêng + đọc kỹ trước khi duyệt lệnh lạ + luôn có Git Save Game để quay lại",
          "C. Tắt Windows Defender toàn máy",
          "D. Chỉ dùng lúc không có Internet"
        ],
        "ans": 1,
        "explain": "Giữ đúng 3 rào chắn này giúp bạn tận dụng tốc độ của Agent mà vẫn an toàn tuyệt đối cho dữ liệu trên máy tính."
      }
    ]
  },
  "K08": {
    "id": "K08",
    "mantra": "Học trọn triết lý xuất sắc của Claude Code (Projects · Artifacts · Plan Mode · `CLAUDE.md` · Rewind) rồi áp 1:1 sang Google Antigravity — 0 cần mua thêm!",
    "tldr": [
      "Hiểu 2 vũ khí mạnh nhất của Claude.ai: Projects ('tủ hồ sơ' gom tài liệu + hướng dẫn riêng cho từng dự án) và Artifacts (khung xem trước bản phác thảo HTML/sơ đồ ngay bên cạnh).",
      "Giải phẫu đầy đủ Claude Code (Terminal / VS Code / Desktop / Web), 4 ký hiệu tốc độ (`/`, `@`, `!`, `Esc`), bộ Slash Commands (`/init`, `/clear`, `/compact`, `/context`, `/model`, `/rewind`) và file 'giấy dán tủ lạnh' `CLAUDE.md`.",
      "Nắm bộ phanh an toàn `Shift+Tab` (Manual / Accept edits / Plan / Auto), Plan mode ('xem bản vẽ trước khi đập tường') và giới hạn của Rewind (không thay thế được Git!)."
    ],
    "sections": [
      {
        "heading": "1. Claude.ai: Projects ('Tủ hồ sơ') & Artifacts ('Bản nháp bên cạnh')",
        "body": "• Projects: Gom các cuộc chat cùng 1 dự án (VD: 'Tiệm bánh Mẹ Hoa') kèm tài liệu chung (bảng giá, giọng văn chuẩn) và hướng dẫn riêng -> mọi chat mới trong Project tự biết bối cảnh không cần dán lại.\n• Artifacts: Khung hiển thị sản phẩm hoàn chỉnh ngay cạnh chat (trang web HTML, sơ đồ, tài liệu) để bạn xem, bấm thử, góp ý vài vòng cho ưng bố cục trước khi đưa vào làm dự án thật."
      },
      {
        "heading": "2. Claude Code & 4 Ký Hiệu Tốc Độ + Bộ Lệnh Slash Cốt Lõi",
        "body": "Claude Code có 4 mặt tiền (Terminal CLI, Extension VS Code, App Desktop cho non-tech, bản Web nối GitHub). Lưu ý bảo mật cài đặt: chỉ dán lệnh `irm ... | iex` / `curl ... | bash` từ trang CHÍNH THỨC (kẻ xấu hay giả mạo lệnh cài để chạy mã độc!).\n\n• 4 ký hiệu đặc biệt đáng học hỏi: `/` (gọi lệnh điều khiển) · `@` (trỏ đích danh file `@index.html` tiết kiệm Token) · `!` (chạy nhanh 1 lệnh shell) · `Esc` (phanh khẩn cấp dừng AI ngay khi thấy đi sai hướng!).\n• Các lệnh Slash tinh túy: `/init` (tự quét dự án tạo file nội quy đầu tiên), `/clear`, `/compact`, `/context` (soi bình xăng), `/model` (đổi model giữa phiên), `/permissions` (khóa quyền), `/rewind` (quay lại mốc trước)."
      },
      {
        "heading": "3. `CLAUDE.md` ('Tờ giấy dán tủ lạnh') & Bộ Phanh An Toàn",
        "body": "• `CLAUDE.md` đặt ở gốc dự án giống tờ giấy dán tủ lạnh dặn người giúp việc ('Bé Na dị ứng tôm, không giặt máy áo len') — ngắn, rõ, gồm: Dự án, Công nghệ, Quy ước, Điều KHÔNG được làm.\n• 4 chế độ quyền (`Shift+Tab`): **Manual** (hỏi mọi thao tác sửa/chạy — hợp người mới) · **Accept edits** (tự sửa file, lệnh shell vẫn hỏi) · **Plan** (chỉ đọc & vẽ kế hoạch, CẤM sửa code cho tới khi bạn duyệt!) · **Auto** (chỉ dùng khi đã có Git).\n• ⚠️ Cảnh báo quan trọng về Rewind (`Esc Esc`): Checkpoint/Rewind chỉ khôi phục file AI tự sửa, KHÔNG hoàn tác được lệnh shell đã cài thư viện, xóa file hay ghi vào database -> **Rewind KHÔNG BAO GIỜ thay thế được Git!**"
      }
    ],
    "geminiBridge": "🔄 BẢNG QUY ĐỔI 1:1 TỪ CLAUDE SANG HỆ GOOGLE CỦA BẠN (HỌC ĐỦ TINH HOA, TIẾT KIỆM 100% CHI PHÍ):\n• Claude Projects  ==>  **Gemini Gems** & **NotebookLM (Gemini Notebook)**.\n• Claude Artifacts ==>  **Gemini Canvas** (xem trước HTML/tài liệu ngay bên cạnh) & **Antigravity Artifacts**.\n• `CLAUDE.md`      ==>  **`GEMINI.md`** (và **`AGENTS.md`** dùng chung).\n• Claude Code CLI  ==>  **Google Antigravity IDE** & **Antigravity CLI (`agy`)**.\n• Plan mode & `@file` ==> Dùng y hệt trong Antigravity (chế độ Planning Mode + gõ `@ten_file` chỉ đúng file cần sửa!).\n• Rewind           ==>  Dùng **Git Revert** + nút **`3_KHOI_PHUC_BACKUP.bat`** an toàn hơn cả Rewind!",
    "fomoNote": "Bạn học Bài 08 để hiểu 100% ngôn ngữ của giới Vibe Coder quốc tế (khi xem video/bài viết họ nhắc `/compact`, `CLAUDE.md`, `Plan mode`, `Artifacts` là bạn hiểu ngay!) — KHÔNG cần tốn thêm 20–100$/tháng mua Claude khi đã có Google AI Pro + Antigravity!",
    "prompts": [
      {
        "title": "Tự Khởi Tạo 'Tờ Giấy Dán Tủ Lạnh' (`GEMINI.md`) Theo Chuẩn `/init`",
        "tier": "S",
        "body": "Hãy làm đúng công việc của lệnh `/init`: đọc cấu trúc thư mục dự án hiện tại của tôi và soạn 1 file `GEMINI.md` ngắn gọn (<65 dòng) theo 4 mục 'tờ giấy dán tủ lạnh': (1) Dự án & Đối tượng dùng; (2) Công nghệ & Lệnh chạy/test; (3) Quy ước cứng (xưng hô, tiếng Việt, <=420 dòng); (4) Danh sách KHÔNG ĐƯỢC LÀM."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng thói quen gõ `@ten_file` + bật chế độ Plan Mode mặc định trên Google Antigravity",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Học trọn 2 thói quen vàng từ Bài 08 áp thẳng vào Antigravity: luôn mở Plan Mode trước mọi việc sửa >1 file và trỏ đích danh `@file` thay vì để Agent đi dò toàn bộ thư mục.",
        "fileHint": "Quy trình làm việc trên Google Antigravity",
        "noGo": "Không chạy lệnh `curl | bash` hay `irm | iex` copy từ comment/video không rõ nguồn gốc.",
        "testCheck": "Thử bật Plan Mode trên Antigravity -> Agent nộp bản kế hoạch chờ duyệt trước khi chạm 1 dòng code.",
        "lockRule": "Việc lớn hơn 1 file bắt buộc qua Plan Mode; luôn trỏ đích danh file bằng `@` và commit Git trước khi làm."
      }
    ],
    "quiz": [
      {
        "q": "Trong hệ Google AI Pro bạn đang dùng, 2 công cụ nào đóng vai trò tương đương 1:1 với `Projects` và `Artifacts` của Claude.ai?",
        "options": [
          "A. Google Maps và YouTube",
          "B. Gemini Gems / NotebookLM (tương đương Projects giữ tài liệu & hướng dẫn) và Gemini Canvas / Antigravity Artifacts (xem trước bản nháp trực quan)",
          "C. Google Calendar và Contacts",
          "D. Microsoft Word và Paint"
        ],
        "ans": 1,
        "explain": "Hiểu bản chất công cụ giúp bạn quy đổi 100% bí kíp từ hệ này sang hệ khác mà không phải mua trùng thuê bao!"
      },
      {
        "q": "Vì sao tính năng Checkpoint / Rewind (`Esc Esc`) của các công cụ AI Agent KHÔNG THỂ thay thế hoàn toàn cho Git?",
        "options": [
          "A. Vì Rewind chỉ theo dõi được file do AI trực tiếp sửa trong phiên, không hoàn tác được các lệnh shell đã chạy (xóa file bằng lệnh, cài gói, ghi database) và không có lịch sử lâu dài như Git",
          "B. Vì Rewind tốn tiền",
          "C. Vì Rewind chỉ chạy trên macOS",
          "D. Vì Rewind xóa hết ảnh"
        ],
        "ans": 0,
        "explain": "Rewind là nút Ctrl+Z nhanh trong phiên, còn Git + Backup là két sắt lịch sử thật sự cho dự án lâu dài!"
      },
      {
        "q": "Khi cài đặt bất kỳ công cụ AI CLI nào bằng lệnh `irm ... | iex` (PowerShell) hoặc `curl ... | bash`, nguyên tắc bảo mật SỐ 1 cần nhớ là gì?",
        "options": [
          "A. Copy lệnh từ bất kỳ bình luận Facebook nào",
          "B. CHỈ copy lệnh từ trang tài liệu CHÍNH THỨC của hãng (vì lệnh này tải và chạy code ngay lập tức trên máy tính của bạn)",
          "C. Chạy với quyền Administrator càng nhiều càng tốt",
          "D. Tắt phần mềm diệt virus trước khi dán lệnh lạ"
        ],
        "ans": 1,
        "explain": "Kẻ xấu cực hay giả mạo hướng dẫn cài tool AI hot để gài mã độc đánh cắp cookie và ví tiền — luôn kiểm tra đúng tên miền chính thức!"
      },
      {
        "q": "File `CLAUDE.md` (tương đương `GEMINI.md`) được ví như vật gì trong nhà để nhắc ta cách viết đúng?",
        "options": [
          "A. Cuốn tiểu thuyết 500 trang",
          "B. Tờ giấy dán tủ lạnh cho người giúp việc — ngắn gọn, rõ ràng, chỉ ghi những quy ước & điều cấm quan trọng nhất",
          "C. Cuốn nhật ký kể chuyện hôm qua làm gì",
          "D. Danh sách mật khẩu ngân hàng"
        ],
        "ans": 1,
        "explain": "Ngắn, rõ, đọc 30 giây hiểu ngay toàn bộ luật chơi của dự án — đó mới là file hướng dẫn chuẩn!"
      }
    ]
  },
  "K09": {
    "id": "K09",
    "mantra": "`AGENTS.md` là tấm nội quy công trường dùng chung mọi hãng AI — và luôn nhờ 'Mắt thứ hai' Review chéo CHỈ ĐỌC KHÔNG SỬA!",
    "tldr": [
      "Nắm 2 tính năng mạnh của ChatGPT: GPTs ('nhân viên chuyên trách' đóng gói tài liệu + chia sẻ được cho nhân viên khác) và Canvas (bôi đen sửa đúng 1 đoạn mà không viết lại cả bài).",
      "Hiểu 3 cửa của Codex (CLI tại máy · Extension IDE · Codex Cloud chạy trên máy chủ OpenAI trả về Pull Request — ví von Thợ đến nhà vs Gửi xe ra tiệm) và chuẩn mở `AGENTS.md` dùng chung cho mọi hãng AI.",
      "Thành thạo kỹ thuật 'Mắt thứ hai' (Code Review chéo): dùng 1 phiên/mô hình độc lập ở chế độ CHỈ ĐỌC KHÔNG SỬA để soi theo 4 thứ tự ưu tiên (Lỗi chạy sai -> Mobile 375px -> Bảo mật -> Tiếp cận), đồng thời luôn tự kiểm chứng lại góp ý của Reviewer!"
    ],
    "sections": [
      {
        "heading": "1. ChatGPT (GPTs · Canvas) & 3 Cửa Của Codex (Thợ đến nhà vs Gửi xe ra tiệm)",
        "body": "• GPTs: Đóng gói hướng dẫn + tài liệu (VD: bảng size, chính sách đổi trả 7 ngày) thành trợ lý chuyên trách và gửi link cho người khác dùng như 1 mini-app.\n• Canvas: Khung soạn thảo chung cạnh chat — bôi đen 1 đoạn bảo 'viết gọn lại' hoặc 'sửa hàm này', AI sửa đúng chỗ không viết lại cả bài.\n• Codex của OpenAI có 3 cửa: (1) Codex CLI trên Terminal máy bạn; (2) Extension trong VS Code; (3) Codex Cloud chạy trên máy chủ OpenAI nối GitHub (giống gửi xe ra tiệm, làm xong nộp lại bản Pull Request cho bạn duyệt — giao việc từ điện thoại được!)."
      },
      {
        "heading": "2. `AGENTS.md` — 'Nội quy công trường' theo chuẩn mở dùng chung",
        "body": "Thay vì viết 3 cuốn sổ khác nhau cho 3 đội thợ (điện, nước, sơn), chủ nhà dán đúng 1 tấm nội quy chuẩn mở **`AGENTS.md`** ngay cổng công trường — cả Codex, Antigravity, Cursor và nhiều công cụ khác đều tự đọc được!\nCấu trúc 4 phần tinh gọn của `AGENTS.md`: (1) Tổng quan 2 dòng; (2) Cấu trúc file chính; (3) Quy ước (tiếng Việt, mobile-first 375px); (4) **Mục riêng 'Khi review code'** ghi rõ ưu tiên soi lỗi logic, mobile và bảo mật, cấm góp ý lan man về sở thích màu sắc!"
      },
      {
        "heading": "3. Kỹ thuật 'Mắt Thứ Hai' (Cross-AI Code Review) & Cảnh báo Reviewer cũng có thể sai",
        "body": "Tự soát bài mình viết ta hay bỏ sót lỗi vì não tự sửa trong đầu; AI vừa viết code cũng 'tin' code của chính nó! Nhờ 1 phiên/model độc lập đóng vai **Senior khó tính (CHỈ ĐỌC, KHÔNG SỬA FILE)** soi theo 4 thứ tự ưu tiên:\n1. Lỗi chạy sai / hỏng logic / form không kiểm tra dữ liệu.\n2. Hiển thị trên điện thoại 375px (tràn ngang, chữ bé, nút khó bấm).\n3. Bảo mật (lộ Key, lộ số điện thoại/PII, Fail-Open).\n4. Khả năng tiếp cận (ảnh có alt, độ tương phản).\n\n⚠️ CẢNH BÁO VÀNG: AI Reviewer đôi khi vẫn báo động giả hoặc đề xuất sửa quá tay! Trước mỗi góp ý, hãy hỏi lại: *'Vì sao đây là lỗi? Cho tôi bước tái hiện cụ thể!'* — bạn luôn là người quyết định cuối cùng."
      }
    ],
    "geminiBridge": "• Quy đổi sang hệ của bạn: **Google Antigravity đọc được CẢ `GEMINI.md` lẫn `AGENTS.md`**! Bạn chỉ cần giữ 1 chuẩn nguồn chân lý duy nhất (đặt nội dung chính ở `AGENTS.md` hoặc `GEMINI.md`, file kia chỉ trỏ về).\n• Áp dụng kỹ thuật 'Mắt thứ hai' với chi phí 0đ thêm: Cho **Antigravity** thi công Diff -> Copy đúng bản `git diff` dán sang 1 phiên **Gemini Pro Chat mới tinh** (hoặc ChatGPT Free) chạy Prompt Review Chỉ-Đọc theo 4 thứ tự ưu tiên -> bắt lỗi cực sắc mà không cần mua thêm gói Codex!",
    "fomoNote": "Không cần mua thêm gói ChatGPT Plus/Codex nếu đã có Google AI Pro — bạn hoàn toàn áp dụng được 100% chuẩn `AGENTS.md` và kỹ thuật Review chéo 'Mắt thứ hai' ngay hôm nay!",
    "prompts": [
      {
        "title": "Prompt Review Chéo 'Mắt Thứ Hai' (CHỈ ĐỌC — KHÔNG SỬA FILE, Chuẩn Bài 09)",
        "tier": "S+",
        "body": "Hãy review bản thay đổi (`git diff`) / dự án này như một senior developer khó tính. CHỈ ĐỌC, TUYỆT ĐỐI KHÔNG SỬA FILE.\nKiểm tra theo đúng 4 thứ tự ưu tiên:\n1. Lỗi chạy sai logic, mất hàm cũ hoặc hỏng nút bấm.\n2. Hiển thị trên điện thoại bề rộng 360px–375px (tràn ngang, nút nhỏ, nặng máy 2GB RAM).\n3. Bảo mật: lộ Key/Token, Fail-Open Auth, lộ PII học sinh/người dùng.\n4. Vi phạm quy chuẩn trong `GEMINI.md` / `AGENTS.md`.\nTrả về bảng 4 cột: Mức độ (P0/P1/P2) | File:Dòng | Vấn đề & Cách tái hiện | Cách sửa đề xuất.\nKhông góp ý cảm tính về sở thích cá nhân."
      }
    ],
    "improves": [
      {
        "title": "Thêm mục `## Khi review code` & tạo `AGENTS.md` chuẩn mở đồng bộ `GEMINI.md` trên 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Học từ Bài 09: bổ sung ngay mục tiêu chí Review cố định vào file hướng dẫn dự án để mọi phiên kiểm toán chéo tập trung 100% vào lỗi thật, Mobile 360px và Bảo mật thay vì góp ý lan man.",
        "fileHint": "AGENTS.md & GEMINI.md ở thư mục gốc các dự án",
        "noGo": "Không viết 2 nội dung dài khác nhau ở `AGENTS.md` và `GEMINI.md` gây lệch SSOT.",
        "testCheck": "Chạy Prompt Review Mắt thứ hai trên 1 bản `git diff` thật -> ra bảng 4 cột sắc nét không lan man.",
        "lockRule": "Mọi đợt thay đổi lớn phải qua 1 lượt Review chéo 'CHỈ ĐỌC — KHÔNG SỬA' trước khi gộp `main`."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao nên yêu cầu AI đóng vai 'Mắt thứ hai' ở chế độ **CHỈ ĐỌC, KHÔNG SỬA FILE** khi review code?",
        "options": [
          "A. Để tránh AI tự ý sửa lung tung dựa trên các góp ý cảm tính hoặc báo động giả trước khi bạn kịp kiểm chứng xem lỗi đó có thật không",
          "B. Vì AI không biết sửa file",
          "C. Cho mất thêm thời gian",
          "D. Vì Git cấm sửa file"
        ],
        "ans": 0,
        "explain": "Tách bạch bước Soi lỗi (Read-Only) khỏi bước Sửa lỗi giúp bạn làm chủ 100% quyết định cái nào đáng sửa, cái nào là báo động giả!"
      },
      {
        "q": "Khi AI Reviewer báo 1 'lỗi nghiêm trọng' mà bạn thấy hơi nghi ngờ, câu hỏi chuẩn kỹ sư nên hỏi lại AI là gì?",
        "options": [
          "A. 'Sửa ngay lập tức đi!'",
          "B. 'Vì sao đây là lỗi thật? Hãy chỉ rõ các bước tái hiện lỗi đó trên trình duyệt!'",
          "C. 'Xóa luôn file đó đi'",
          "D. Không hỏi gì thêm"
        ],
        "ans": 1,
        "explain": "Reviewer cũng có thể ảo giác — đòi bước tái hiện cụ thể sẽ lọc sạch 100% cảnh báo giả!"
      },
      {
        "q": "Ưu điểm lớn nhất của chuẩn file `AGENTS.md` so với việc chỉ dùng tên file độc quyền của 1 hãng là gì?",
        "options": [
          "A. Nó là quy ước mở được nhiều công cụ AI Agent (Codex, Antigravity, Cursor...) cùng tự động đọc hiểu, viết 1 lần dùng xuyên suốt nhiều công cụ",
          "B. Nó tự động tăng dung lượng RAM",
          "C. Nó không cần chữ tiếng Việt",
          "D. Nó tự động thiết kế logo"
        ],
        "ans": 0,
        "explain": "Đặt 1 nguồn chân lý chung ở `AGENTS.md` / `GEMINI.md` giúp dự án của bạn không bao giờ bị khóa chặt vào 1 công cụ duy nhất!"
      },
      {
        "q": "Mục tiêu của việc thêm phần `## Khi review code` ngay trong file nội quy dự án là gì?",
        "options": [
          "A. Cho file dài hơn",
          "B. Định hướng Reviewer tập trung đúng các rủi ro sống còn (lỗi logic, mobile 360px, bảo mật) và cấm mất thời gian tranh luận về sở thích màu/font",
          "C. Để tắt tính năng review",
          "D. Để đổi mật khẩu GitHub"
        ],
        "ans": 1,
        "explain": "Có tiêu chí chấm rõ ràng thì bài review ngắn gọn, sắc bén và tiết kiệm tối đa Token!"
      }
    ]
  },
  "K10": {
    "id": "K10",
    "mantra": "Khu phức hợp 3 tầng Google AI Pro: Tầng 1 Nghiên cứu (Gemini/NotebookLM) → Tầng 2 Thử nghiệm (AI Studio) → Tầng 3 Xưởng Agent-first (Antigravity + `agy`)!",
    "tldr": [
      "BÀI ĐINH DÀNH RIÊNG CHO HỆ SINH THÁI GOOGLE CỦA BẠN: Nắm trọn 'Trung tâm thương mại 3 tầng Google' để khai thác 100% gói Google AI Pro.",
      "Cập nhật cực quan trọng năm 2026: Từ 18/06/2026 Google chuyển tài khoản cá nhân từ `gemini` CLI sang **Antigravity CLI (`agy`)** (vẫn đọc `GEMINI.md` và `AGENTS.md`), còn `gemini` CLI dùng cho API key / doanh nghiệp.",
      "Làm chủ **Antigravity — IDE 'Agent-first'** (từ Thợ cả thành Quản lý công trình): Editor + Agent Manager + **Artifacts** (nộp kế hoạch/ảnh chụp để bạn comment trực tiếp) + **Trình duyệt tích hợp** (bí kíp: bắt Agent tự mở web bấm thử đúng/sai và chụp màn hình nộp bằng chứng!)."
    ],
    "sections": [
      {
        "heading": "1. Bản đồ 'Trung tâm thương mại 3 tầng' Google AI Pro",
        "body": "• 🏢 Tầng 1 — Thư viện & Quán cà phê (Đọc, hỏi, nghiên cứu): **Gemini App** (chat, Canvas, đa phương thức), **Deep Research** (thuê sinh viên đi khảo sát hàng trăm trang web lập báo cáo có nguồn — nhớ tự bấm kiểm 3–5 số liệu quan trọng nhất vì báo cáo dài ≠ đúng 100%!), và **Gemini Notebook (NotebookLM)** (gia sư CHỈ đọc tài liệu bạn nạp vào kèm trích dẫn chuẩn xác & tóm tắt âm thanh podcast).\n• 🧪 Tầng 2 — Phòng thí nghiệm (**Google AI Studio**): Thử model Gemini mới nhất, chỉnh tham số/System Prompt, lấy API Key Free-Tier, dựng nhanh app mẫu và copy code mẫu.\n• 🏭 Tầng 3 — Xưởng sản xuất (**Google Antigravity IDE** & **Antigravity CLI `agy`**): Nơi các đội Agent làm ra sản phẩm thật ngay trên kho code cục bộ, đọc tự động `GEMINI.md` & `AGENTS.md`."
      },
      {
        "heading": "2. Cập nhật quan trọng 2026: `gemini` CLI vs Antigravity CLI (`agy`)",
        "body": "• Trước đây Google có `gemini` CLI (mã nguồn mở). Từ 18/06/2026, với tài khoản cá nhân (Free, Google AI Pro, Ultra), Google chuyển sang **Antigravity CLI (lệnh `agy`)**; còn `gemini` CLI vẫn chạy bình thường khi xác thực bằng API Key hoặc giấy phép doanh nghiệp.\n• Cả hai đều đọc `GEMINI.md` và `AGENTS.md` — nên mọi file Hiến pháp chúng ta đã xây cho Học Viện và 4 App đều tương thích hoàn toàn 100%!"
      },
      {
        "heading": "3. Google Antigravity — IDE 'Agent-First' (Từ Thợ Cả Thành Quản Lý Công Trình)",
        "body": "Ở AI IDE cũ, bạn là thợ cả gõ code có AI ngồi cạnh phụ giúp. Ở **Antigravity**, bạn ngồi 'phòng điều phối' giao việc và nghiệm thu qua 4 khu vực:\n1. **Editor**: Trình soạn code quen thuộc họ VS Code để xem/soi Diff trực quan.\n2. **Agent Manager**: Phòng điều phối tạo và theo dõi nhiều agent làm việc.\n3. **Artifacts**: Sản phẩm trung gian Agent nộp lên (danh sách việc, kế hoạch thực hiện, ảnh chụp/video kiểm chứng) — bạn có thể **comment góp ý trực tiếp lên Artifact** như góp ý Google Docs trước khi cho làm tiếp!\n4. **Trình duyệt tích hợp**: Bí kíp 'ăn tiền' nhất của Antigravity — cuối lệnh giao việc, hãy luôn thêm câu: *'Sau khi làm xong, hãy tự mở trang trong trình duyệt, thử cả ca đúng lẫn ca sai và chụp màn hình kết quả nộp cho tôi xem!'*"
      },
      {
        "heading": "4. Cảnh báo an toàn khi dùng Antigravity & Trình duyệt tích hợp",
        "body": "• Ở giai đoạn đầu, luôn để chế độ Agent **hỏi trước khi chạy lệnh Terminal**.\n• Chỉ mở đúng 1 thư mục dự án riêng (`C:\\Dev\\<app>` — giữ RAM 12GB mát mượt!).\n• **KHÔNG** cho trình duyệt tự động của Agent đăng nhập vào tài khoản ngân hàng, Gmail chính hay tài khoản quan trọng.\n• Chỉ chạy nhiều Agent song song khi chắc chắn 2 việc KHÔNG chạm vào cùng 1 file (học kỹ ở Bài 29)."
      }
    ],
    "geminiBridge": "• Đây chính là 'sách giáo khoa chính hãng' cho bộ công cụ bạn đang cầm trong tay! Áp dụng ngay bí kíp **Artifacts + Trình duyệt tích hợp của Antigravity** vào việc nghiệm thu giao diện Mobile 360px cho **S16**, **VAM**, **Học Viện** và **ELT Studio** — Agent tự mở web, tự bấm thử, chụp ảnh màn hình nộp cho bạn duyệt!",
    "fomoNote": "Một lưu ý bảo mật nhắc lại từ Bài 10: Khi dùng Google AI Studio ở hạn mức Free-Tier, không đưa dữ liệu cá nhân thật của học sinh/phụ huynh hay bệnh nhân vào thử nghiệm.",
    "prompts": [
      {
        "title": "Lệnh Giao Việc Chuẩn Antigravity Kèm Yêu Cầu Tự Mở Trình Duyệt Chụp Bằng Chứng",
        "tier": "S",
        "body": "Đọc `GEMINI.md` trước. Trên nhánh `staging` của [TEN_APP], hãy thực hiện yêu cầu: [MO_TA_TINH_NANG].\n1. Nộp Kế hoạch (Plan Artifact) chờ tôi comment duyệt trước khi sửa code.\n2. Thi công Diff gọn trong phạm vi file đã duyệt (<=420 dòng/file).\n3. Sau khi sửa xong, hãy tự mở trang trên trình duyệt tích hợp ở cả chế độ PC và Mobile (360px), thử 1 ca nhập đúng + 1 ca nhập sai/lỗi, rồi chụp màn hình kết quả nộp vào Artifact cho tôi nghiệm thu!"
      },
      {
        "title": "Prompt Nghiên Cứu Thị Trường / Công Nghệ Bằng Gemini Deep Research Có Nguồn",
        "tier": "S+",
        "body": "Hãy chạy Deep Research về [CHU_DE_EDTECH / CONG_NGHE_MOI] tại thị trường Việt Nam:\n1. Các giải pháp hiện có: tính năng, giá, điểm yếu lớn nhất từ phản hồi người dùng.\n2. 3 cơ hội khác biệt phù hợp cho mô hình giáo viên solo.\nTrình bày báo cáo có mục lục, MỌI con số bắt buộc đính kèm link nguồn kiểm chứng; chỗ nào thiếu dữ liệu Việt Nam hãy ghi rõ là thiếu, không suy đoán."
      }
    ],
    "improves": [
      {
        "title": "Tận dụng tính năng Trình Duyệt Tích Hợp + Artifact Review của Antigravity để nghiệm thu UI 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng bí kíp Bài 10: bắt buộc Antigravity tự mở web trên trình duyệt tích hợp, test cả ca đúng lẫn ca sai ở chiều rộng 360px rồi nộp ảnh chụp Artifact trước khi bạn gộp nhánh.",
        "fileHint": "Quy trình Antigravity & GEMINI.md",
        "noGo": "Không cho trình duyệt tích hợp của Agent đăng nhập Gmail chính hay tài khoản ngân hàng.",
        "testCheck": "Chạy thử 1 tác vụ nhỏ trên Antigravity -> nhận đủ Plan Artifact + ảnh chụp test đúng/sai trên trình duyệt.",
        "lockRule": "Mọi thay đổi UI trên Antigravity bắt buộc kèm bằng chứng ảnh chụp kiểm thử PC + Mobile 360px."
      }
    ],
    "quiz": [
      {
        "q": "Trong bản đồ 'Trung tâm thương mại 3 tầng Google', mỗi tầng làm đúng việc gì?",
        "options": [
          "A. Tầng 1 (Gemini App/Deep Research/NotebookLM): Nghiên cứu & Học tài liệu · Tầng 2 (AI Studio): Thử model & lấy API Key · Tầng 3 (Antigravity IDE / `agy`): Xưởng Agent thi công ra sản phẩm thật",
          "B. Cả 3 tầng đều chỉ để chat vui",
          "C. Chỉ có Tầng 1 dùng được cho người Việt",
          "D. Tầng 3 chỉ để xem phim YouTube"
        ],
        "ans": 0,
        "explain": "Hiểu rõ 3 tầng giúp bạn khai thác 100% giá trị gói Google AI Pro mà không bao giờ dùng sai công cụ!"
      },
      {
        "q": "Tính năng 'ăn tiền' nào trong **Google Antigravity** giúp người không biết code nghiệm thu kết quả cực nhàn trước khi bấm duyệt?",
        "options": [
          "A. Artifacts (bản kế hoạch & báo cáo trung gian cho bạn comment trực tiếp) + Trình duyệt tích hợp (Agent tự mở web bấm thử ca đúng/sai và chụp màn hình nộp bằng chứng)",
          "B. Tính năng tự xóa ổ C",
          "C. Tính năng tắt Wi-Fi",
          "D. Tính năng đổi hình nền Windows"
        ],
        "ans": 0,
        "explain": "Bạn không cần đọc hiểu hết 100% dòng code — chỉ cần duyệt kế hoạch trên Artifact và xem ảnh/video bằng chứng Agent tự bấm thử trên trình duyệt!"
      },
      {
        "q": "Theo cập nhật năm 2026 trong Bài 10, người dùng tài khoản cá nhân Google AI Pro muốn chạy Agent trong Terminal sẽ dùng lệnh mới nào thay cho `gemini`?",
        "options": [
          "A. `antigravity-cli` — lệnh ngắn `agy` (vẫn đọc hoàn toàn `GEMINI.md` và `AGENTS.md`)",
          "B. `word.exe`",
          "C. `format c:`",
          "D. Không còn bản CLI nào nữa"
        ],
        "ans": 0,
        "explain": "Từ 06/2026 Google chuyển tài khoản cá nhân sang Antigravity CLI (`agy`), còn `gemini` CLI giữ cho API Key & doanh nghiệp."
      },
      {
        "q": "Nguyên tắc an toàn BẮT BUỘC khi cho Agent dùng Trình duyệt tích hợp trong Antigravity là gì?",
        "options": [
          "A. Đăng nhập sẵn tài khoản ngân hàng cho tiện test thanh toán",
          "B. KHÔNG cho trình duyệt của Agent đăng nhập tài khoản quan trọng (ngân hàng, email chính), chỉ test trên link Staging/Local và bật chế độ hỏi trước khi chạy lệnh lạ",
          "C. Mở cùng lúc 10 Agent sửa chung 1 file `index.html`",
          "D. Tắt hoàn toàn Git"
        ],
        "ans": 1,
        "explain": "Cách ly phiên trình duyệt của Agent khỏi tài khoản cá nhân quan trọng bảo vệ an toàn tuyệt đối cho bạn!"
      }
    ]
  },
  "K11": {
    "id": "K11",
    "mantra": "Bàn giao giữa các AI bằng FILE trong `docs/` (không bằng trí nhớ!) — và chỉ dùng 1 Công Thức Gốc `AGENTS.md` / `GEMINI.md`!",
    "tldr": [
      "Không có công cụ AI 'tốt nhất', chỉ có đội hình bóng đá hợp nhất (nhưng người mới PHẢI thành thạo 1 công cụ chính vài tuần trước khi kết hợp nhiều công cụ kẻo rối và tốn tiền!).",
      "Nắm dây chuyền 3 trạm chuẩn công nghiệp: Trạm ① Nghiên cứu (`docs/research.md`) → Trạm ② Lập kế hoạch & Thi công (`docs/plan.md` + code) → Trạm ③ Review chéo (`docs/review.md` — như ví dụ Shop Mỹ Phẩm Hạnh bắt được lỗi lộ đơn hàng PII!).",
      "Chốt 2 nguyên tắc vàng quản trị: (1) Bàn giao giữa các trạm BẰNG FILE (như sổ giao ca bệnh viện); (2) Chuẩn hóa 1 file hướng dẫn gốc duy nhất (SSOT), các file phụ chỉ trỏ về để tránh mỗi AI làm một kiểu."
    ],
    "sections": [
      {
        "heading": "1. Tư duy 'Đội hình bóng đá' & Cuộc thi nấu ăn tự chấm 5 tiêu chí",
        "body": "Ba lý do dài hạn để không bỏ hết trứng vào 1 giỏ: (1) Mỗi hãng có thế mạnh riêng; (2) Có 'Mắt thứ hai' với điểm mù khác nhau để review chéo; (3) Dự phòng khi 1 hãng chạm hạn mức hoặc sự cố 503.\n⚠️ Cảnh báo quan trọng: Chưa vững 1 công cụ chính thì ĐỪNG mua thêm công cụ thứ 2 — hãy luyện chắc Google Antigravity + Gemini Pro trước!\n\n🍳 Bảng tự chấm 'Cuộc thi nấu ăn' (1–5 điểm) trên chính việc thật của bạn:\n1. Đúng yêu cầu & đạt tiêu chí 'Thế nào là xong'?\n2. Chất lượng (0 lỗi, đẹp trên mobile 360px, code gọn <=420L)?\n3. Giao tiếp (có hỏi lại khi thiếu thông tin, giải thích dễ hiểu)?\n4. Tốc độ (mấy vòng sửa thì xong)?\n5. Chi phí / phần trăm hạn mức tiêu tốn?"
      },
      {
        "heading": "2. Dây chuyền 3 Trạm & Bài học 'Bàn giao bằng FILE, không bằng trí nhớ'",
        "body": "• Trạm ① Nghiên cứu (Gemini Deep Research + NotebookLM) ==> Xuất `docs/research.md` (<=15–30 dòng chắt lọc).\n• Trạm ② Lập kế hoạch & Thi công (Antigravity Plan Mode đọc `@docs/research.md`) ==> Xuất `docs/plan.md` + Code trên nhánh `staging`.\n• Trạm ③ Review Chéo (Phiên mới độc lập / Mắt thứ hai đọc `docs/plan.md` + `git diff`) ==> Xuất `docs/review.md` -> Quay lại Trạm ② sửa lỗi nghiêm trọng!\n\n📌 Ví dụ thật trong bài (Shop Mỹ Phẩm Hạnh): Trạm ② làm xong trang tra cứu đơn hàng chạy mượt. Trạm ③ Review phát hiện ngay lỗ hổng PII nghiêm trọng: *ai biết mã đơn cũng xem trộm được đơn người khác vì quên kiểm tra khớp số điện thoại!* Nhờ bàn giao bằng file `docs/review.md`, Trạm ② vá gọn trong 2 phút."
      },
      {
        "heading": "3. Chuẩn hóa 1 Công Thức Gốc (Tránh 'Mỗi Chi Nhánh Một Vị Phở') & Quản lý Chi phí",
        "body": "Cấu trúc chuẩn 1 nguồn chân lý duy nhất (SSOT):\n• `AGENTS.md` (hoặc `GEMINI.md` làm gốc): Chứa toàn bộ nội dung chính (Dự án 2 câu / Công nghệ & cấu trúc / Lệnh chạy & test / Quy ước / Điều cấm). KHÔNG nhồi lịch sử dài dòng, KHÔNG dán tài liệu dài (để trong `docs/` rồi trỏ đường dẫn), KHÔNG chứa API key/mật khẩu, KHÔNG viết câu chung chung 'code cho tốt'.\n• File riêng cho từng công cụ (nếu dùng thêm): chỉ 1 dòng `@AGENTS.md` + tối đa 3 dòng riêng.\n\n💰 Chiến lược chi phí thông minh: 1 gói trả phí chính (Google AI Pro của bạn!), các công cụ phụ dùng bản Free để review chéo; cuối mỗi tháng soi xem cái nào ít dùng thì hủy thẳng tay!"
      }
    ],
    "geminiBridge": "• Dây chuyền 3 Trạm khớp 100% với đội hình **1 Gói Google AI Pro** của bạn:\n  - **Trạm ①:** Gemini Deep Research + VAM/NotebookLM → lưu `docs/research.md`.\n  - **Trạm ②:** Google Antigravity (Plan Mode + Diff) → lưu `docs/plan.md` + sửa code trên `staging`.\n  - **Trạm ③:** Phiên Gemini Pro Chat mới tinh (hoặc ChatGPT Free) soi `git diff` → xuất `docs/review.md` → đưa lại Antigravity vá!",
    "fomoNote": "Bài 11 khẳng định chính xác quyết định chống FOMO của bạn: 1 gói trả phí chính (Google AI Pro) + bản miễn phí hãng khác để review chéo là đội hình mạnh và kinh tế nhất cho Solo Builder!",
    "prompts": [
      {
        "title": "Chạy Trạm ③ Review Chéo Từ File `docs/plan.md` & Xuất `docs/review.md`",
        "tier": "S+",
        "body": "Đóng vai Giám khảo Trạm ③ (CHỈ ĐỌC, KHÔNG SỬA CODE).\nHãy đọc kế hoạch trong `docs/plan.md` và đối chiếu với bản `git diff` vừa thi công của [TEN_APP]:\n1. Code đã làm ĐỦ và ĐÚNG 100% tiêu chí nghiệm thu trong `docs/plan.md` chưa?\n2. Có lỗi bảo mật (lộ PII, Fail-Open, lộ Key) hoặc lỗi hiển thị Mobile 360px nào không?\n3. Xuất báo cáo gọn vào `docs/review.md` xếp theo mức P0 -> P1 -> P2 để tôi đưa lại Trạm ② sửa dứt điểm."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng thư mục bàn giao `docs/{research,plan,review}.md` cho mọi tính năng lớn trên 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Bàn giao giữa Gemini Pro Chat (Nghiên cứu/Review) và Antigravity (Thi công) bằng 3 file Markdown ngắn trong `docs/` thay vì kể miệng dài dòng trong chat.",
        "fileHint": "docs/research.md, docs/plan.md, docs/review.md",
        "noGo": "Không nhồi nội dung 3 file `docs/` vào `GEMINI.md` (chỉ trỏ đường dẫn để giữ `GEMINI.md` <80 dòng).",
        "testCheck": "Chạy trọn 1 vòng 3 trạm cho 1 tính năng nhỏ trên `staging`, thấy tốc độ và độ chính xác tăng rõ rệt.",
        "lockRule": "Mọi bàn giao giữa các phiên/công cụ AI đều lưu thành file ngắn trong `docs/`, không bàn giao bằng trí nhớ."
      }
    ],
    "quiz": [
      {
        "q": "Trong Dây chuyền 3 Trạm (Nghiên cứu → Kế hoạch & Code → Review), vì sao thông tin giữa các trạm PHẢI truyền qua các file trong `docs/` (`research.md`, `plan.md`, `review.md`)?",
        "options": [
          "A. Vì các phiên/công cụ AI không chia sẻ trí nhớ với nhau — bàn giao bằng file giống sổ giao ca bệnh viện, đầy đủ, chính xác và không bị tam sao thất bản",
          "B. Vì file chữ `.md` đẹp hơn khung chat",
          "C. Vì Windows bắt buộc phải có thư mục `docs/`",
          "D. Để làm tăng dung lượng ổ cứng"
        ],
        "ans": 0,
        "explain": "Bàn giao bằng file ngắn giúp bất kỳ phiên chat hay Agent nào mở lên cũng nắm đúng 100% bối cảnh trong 2 giây!"
      },
      {
        "q": "Điều nào **KHÔNG NÊN** đưa vào file hướng dẫn gốc `AGENTS.md` / `GEMINI.md`?",
        "options": [
          "A. Mô tả dự án 2–3 câu & cấu trúc thư mục chính",
          "B. Nhật ký dài dòng 'hôm qua sửa gì', nguyên 20 trang tài liệu dài, API key/mật khẩu và câu sáo rỗng 'hãy code thật tốt'",
          "C. Lệnh chạy test & quy ước định dạng",
          "D. Danh sách Vùng Cấm Đụng"
        ],
        "ans": 1,
        "explain": "File hướng dẫn gốc được nạp vào MỌI phiên — nhồi lịch sử dài hay tài liệu lớn sẽ đốt sạch Token và làm AI loãng chú ý!"
      },
      {
        "q": "Với người mới bắt đầu Vibe Code hoặc muốn giữ chi phí tối ưu nhất, lời khuyên vàng ở Bài 11 về việc mua gói công cụ là gì?",
        "options": [
          "A. Mua ngay cả 3 gói Claude Max + ChatGPT Pro + Google Ultra cùng lúc",
          "B. Thành thạo 1 công cụ/gói chính trước (như Google AI Pro + Antigravity), tận dụng bản miễn phí hãng khác để Review chéo; chỉ nâng cấp thêm khi thật sự chạm hạn mức thường xuyên",
          "C. Đổi sang công cụ mới mỗi tuần",
          "D. Không dùng công cụ nào cả"
        ],
        "ans": 1,
        "explain": "1 gói chính thật sâu + review chéo thông minh vừa tiết kiệm tiền vừa làm chủ công nghệ vững chắc!"
      },
      {
        "q": "Trong ví dụ 'Shop Mỹ Phẩm Hạnh' ở Bài 11, Trạm ③ Review chéo đã phát hiện ra lỗi nghiêm trọng nào mà Trạm ② (người vừa viết code) bỏ sót?",
        "options": [
          "A. Sai màu chữ tiêu đề",
          "B. Lỗi lộ thông tin khách hàng (PII): ai biết mã đơn cũng xem được đơn của người khác vì quên kiểm tra khớp thêm số điện thoại!",
          "C. Thiếu nhạc nền",
          "D. Nút bấm hơi nhỏ 1px"
        ],
        "ans": 1,
        "explain": "Mắt thứ hai ở chế độ Review độc lập cực kỳ nhạy trong việc bắt các lỗ hổng bảo mật/PII mà người vừa viết code dễ bị 'điểm mù'!"
      }
    ]
  }
});
