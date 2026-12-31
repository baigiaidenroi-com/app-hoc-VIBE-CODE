/* FILE: data/ext36/c1_lessons.js | CHANG 1 FULL: K01 -> K06 (6 BAI NEN TANG AI & TOKEN) */
Object.assign(window.HV_DATA.extUnits, {
  "K01": {
    "id": "K01",
    "mantra": "LLM chỉ là cỗ máy đoán mẩu chữ tiếp theo — AI là thực tập sinh siêu tốc, bạn là trưởng nhóm chịu trách nhiệm!",
    "tldr": [
      "AI ⊃ Machine Learning ⊃ Deep Learning ⊃ Generative AI ⊃ LLM: lồng nhau như 5 con búp bê Nga Matryoshka, không phải 5 thứ tách rời.",
      "Trái tim của Gemini, ChatGPT, Claude là trò chơi 'đoán mẩu chữ tiếp theo theo xác suất' — giải thích vì sao hỏi 2 lần ra 2 kết quả khác nhau, viết rất trôi chảy ngay cả khi bịa (Hallucination) và hay đếm sai số chữ cái.",
      "Mọi model đều bị 'đóng băng' kiến thức tại Knowledge Cutoff (ví von người đi tàu viễn dương) và không tự giỏi lên qua mỗi lần bạn chat; muốn chuẩn phải bật Search / nạp tài liệu thật và luôn kiểm chứng."
    ],
    "sections": [
      {
        "heading": "1. Búp bê Nga 5 lớp (AI → ML → DL → GenAI → LLM) & Ví von dạy em bé nhận biết con mèo",
        "body": "Trước khi có ChatGPT, bạn đã dùng AI hằng ngày: Facebook/TikTok đoán gu video, Gmail đẩy thư rác vào Spam, điện thoại mở khóa Face ID, Google Maps đoán kẹt xe.\n\n5 khái niệm lớn lồng vào nhau như búp bê Nga:\n• AI (Trí tuệ nhân tạo — vỏ ngoài lớn nhất): Bất kỳ hệ thống nào làm việc 'có vẻ thông minh' (kể cả máy giặt tự chọn chế độ hay máy đánh cờ tướng chạy bằng luật viết sẵn).\n• Machine Learning (Học máy): Không ai viết luật cứng — máy tự rút quy luật từ hàng triệu ví dụ (như Gmail xem hàng triệu thư rác để tự biết lọc).\n• Deep Learning (Học sâu): Kiểu Học máy dùng mạng nơ-ron nhiều lớp (Face ID, Google Dịch, xe tự lái).\n• Generative AI (AI tạo sinh): Không chỉ nhận diện mà còn TẠO RA nội dung mới: chữ, ảnh (Midjourney), nhạc (Suno), video (Veo/Sora), code.\n• LLM (Large Language Model — con búp bê nhỏ nhất nhưng nổi nhất): Chuyên về chữ và code (vì code cũng là chữ) — chính là Gemini, Claude, ChatGPT.\n\n🧒 Ví von dạy em bé nhận biết con mèo:\n- Lập trình truyền thống: viết luật cứng '4 chân, có ria, tai nhọn, kêu meo meo = mèo' -> gặp mèo cụt tai hay chụp từ phía sau là chịu thua.\n- Machine Learning: chỉ cho bé xem 1.000 tấm ảnh rồi bảo 'đây là mèo / không phải mèo' -> bé tự nhận ra kể cả con mèo chưa gặp bao giờ!"
      },
      {
        "heading": "2. Trò chơi 'Đoán chữ tiếp theo' & Huấn luyện (Training) vs Sử dụng (Inference)",
        "body": "Mọi LLM dù thông minh tới đâu về bản chất chỉ lặp đi lặp lại ĐÚNG 1 việc: đoán mẩu chữ tiếp theo hợp lý nhất dựa trên bảng xác suất.\nVí dụ câu bỏ lửng: 'Trời Sài Gòn hôm nay nóng quá, mình đi uống ly...' -> bảng xác suất: trà đá (~30%), cà phê sữa đá (~25%), nước mía (~18%), trà sữa (~15%)... AI 'gieo xúc xắc' chọn 1 mẩu chữ, ghép vào rồi đoán tiếp — đó là lý do chữ hiện ra từng chút một và hỏi 2 lần ra 2 câu khác nhau.\n\n• Phân biệt Training (Đầu bếp học nghề nhiều năm trên hàng chục nghìn chip do Google/Anthropic/OpenAI làm) vs Inference (Nấu món khách vừa gọi trong 10 giây mỗi lần bạn bấm Gửi).\n• ⚠️ Hiểu lầm phổ biến: 'Chat nhiều thì AI học thêm và giỏi dần lên' -> SAI! Não model đã đóng băng sau khi Training; tính năng Memory thực chất chỉ là ghi chú ra giấy rồi kẹp lại vào cuộc chat sau."
      },
      {
        "heading": "3. Knowledge Cutoff (Người đi tàu viễn dương) & Hallucination (Bịa như thật)",
        "body": "• Knowledge Cutoff: Giống anh thuyền viên đi tàu viễn dương 1 năm không Internet — rất giỏi chuyên môn nhưng không biết giá vàng hôm nay hay phiên bản phần mềm mới ra tuần trước.\n  -> Cách xử lý: Bật tìm kiếm web (Search / Deep Research), dán tài liệu chính thức/PDF, hoặc dùng MCP tra tài liệu mới.\n\n• Hallucination (Ảo giác): AI tối ưu để viết nghe thật hợp lý, nên khi không biết nó vẫn tự tin bịa sách không tồn tại ('Phở và Vũ Trụ'), bịa link 404, hoặc bịa tên hàm/thư viện trong code!\n  -> 5 CÁCH GIẢM BỊA: (1) Cho phép AI nói 'Nếu không chắc hãy nói không chắc'; (2) Đòi link nguồn và tự bấm kiểm tra; (3) Đưa dữ liệu thật (file/PDF) thay vì dựa vào trí nhớ AI; (4) Với code: CHẠY THỬ ngay để lỗi lộ mặt; (5) Tin y tế/pháp lý/tài chính luôn kiểm chứng nguồn chính thống."
      },
      {
        "heading": "4. AI Giỏi Gì – Kém Gì & Tư Duy 'Thực Tập Sinh Siêu Đặc Biệt'",
        "body": "• AI làm RẤT TỐT: Viết/tóm tắt/dịch, giải thích khái niệm khó, viết/tìm lỗi code, brainstorm phương án, gom dữ liệu lộn xộn thành bảng.\n• AI làm KÉM: Tin thời sự (nếu tắt Search), đếm chữ cái / tính toán dài bằng đầu (hỏi 'Nguyễn Ngọc Ngân ngồi ngắm ngân hà' có mấy chữ n -> hay đếm sai vì AI nhìn Token, không nhìn từng chữ cái!), nhớ chuyện ở chat khác, tự đoán bối cảnh riêng của bạn.\n\n🎯 Hình dung AI như 1 Thực tập sinh siêu đặc biệt: đọc cực nhiều, viết 500 dòng code trong vài phút, nhưng sáng nào cũng quên sạch hôm qua và thỉnh thoảng nói sai mà mặt không biến sắc. Vai trò Trưởng nhóm của bạn gồm đúng 4 kỹ năng: (1) Giao việc rõ ràng; (2) Cung cấp đủ bối cảnh; (3) Chia việc nhỏ; (4) Kiểm tra kết quả."
      }
    ],
    "geminiBridge": "• Trên Hệ 3 Não của bạn: Khi cần tin mới/thư viện mới -> bật Search hoặc dùng Gemini Deep Research; khi cần học/tra cứu 0 bịa trên tài liệu riêng -> nạp vào NotebookLM (VAM -> NotebookLM).\n• Trên 4 App thật (`S16`, `ELT`, `VAM`, `MedFlow`): Vì LLM bản chất là xác suất đoán chữ nên mọi việc tính toán cứng (cộng Vàng S16, giữ thẻ `<u>`, lọc Plain Text `=>` cho BAIGIAIDENROI) PHẢI giao Code cứng, không bao giờ giao miệng cho AI!",
    "fomoNote": "Bài này hoàn toàn nền tảng, 0% FOMO — mọi ví dụ đều áp dụng thẳng cho Gemini Pro, Antigravity và 4 App của bạn.",
    "prompts": [
      {
        "title": "Kiểm Chứng Chống Ảo Giác Khi Tra Cứu Kỹ Thuật / Thư Viện Mới",
        "tier": "S+",
        "body": "Trước khi trả lời về [TEN_THU_VIEN / API], hãy kiểm tra xem kiến thức của bạn có vượt quá Knowledge Cutoff không. Chỉ đưa ra hàm/cú pháp đã chắc chắn 100% có thật kèm link tài liệu kiểm chứng. Nếu không chắc bất kỳ tham số nào, hãy nói thẳng 'Tôi không chắc' thay vì đoán."
      },
      {
        "title": "Giao Việc Chuẩn 'Trưởng Nhóm -> Thực Tập Sinh AI'",
        "tier": "A",
        "body": "Bối cảnh dự án của tôi là [MO_TA_3_DONG]. Mục tiêu hôm nay chỉ làm đúng 1 việc nhỏ: [VIEC_NHO]. Hãy giải thích cách bạn hiểu yêu cầu này trong 3 gạch đầu dòng và chỉ ra điểm nào còn mơ hồ trước khi thực hiện."
      }
    ],
    "improves": [
      {
        "title": "Gắn nguyên tắc 'Cho phép AI nói không biết & bắt buộc chạy thử code' vào Hiến pháp 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng trực tiếp 5 cách giảm Hallucination từ Bài 01 để chặn tình trạng AI bịa tên model Gemini cũ (404) hoặc bịa tên hàm không tồn tại khi sửa code.",
        "fileHint": "GEMINI.md của cả 4 App",
        "noGo": "Không tin câu trả lời code chưa chạy kiểm thử cú pháp.",
        "testCheck": "Mọi bản vá phải qua QA Gate chạy thật mới được duyệt.",
        "lockRule": "Cho phép AI nói 'không chắc' khi thiếu dữ kiện; mọi code sinh ra bắt buộc kiểm chứng bằng chạy thử thực tế."
      }
    ],
    "quiz": [
      {
        "q": "Trong 5 lớp 'Búp bê Nga', Gmail tự động nhận diện và đẩy thư lừa đảo vào hộp Spam là ví dụ kinh điển của lớp nào?",
        "options": [
          "A. Generative AI",
          "B. Machine Learning (Học máy — tự rút quy luật từ hàng triệu ví dụ thư rác)",
          "C. Chỉ là LLM",
          "D. Lập trình luật cứng thủ công"
        ],
        "ans": 1,
        "explain": "Machine Learning tự học quy luật phân loại từ hàng triệu email người dùng đánh dấu spam, không cần tạo ra nội dung mới như Generative AI."
      },
      {
        "q": "Tại sao hỏi AI cùng 1 câu (ví dụ 'Đếm số chữ n trong câu tiếng Việt') thường bị sai, và hỏi 2 lần lại ra 2 câu trả lời khác nhau?",
        "options": [
          "A. Vì AI bị hỏng mạng",
          "B. Vì LLM 'gieo xúc xắc' chọn mẩu chữ (Token) theo xác suất chứ không nhìn từng chữ cái riêng lẻ như mắt người",
          "C. Vì máy tính hết RAM",
          "D. Vì AI lười đếm"
        ],
        "ans": 1,
        "explain": "Hiểu nguyên lý xác suất trên Token giải thích cả việc đa dạng câu trả lời lẫn việc đếm chữ cái kém — muốn đếm chuẩn 100%, hãy bảo AI viết code đếm!"
      },
      {
        "q": "Khẳng định: 'Mình càng chat nhiều với Gemini/ChatGPT thì bộ não gốc của mô hình càng tự học thêm và thông minh hơn' là Đúng hay Sai?",
        "options": [
          "A. Đúng 100%",
          "B. Sai — bộ não model đã đóng băng sau giai đoạn Training; tính năng Memory chỉ là ghi chú lại để kẹp vào cuộc chat sau",
          "C. Chỉ đúng vào ban đêm",
          "D. Chỉ đúng khi dùng điện thoại"
        ],
        "ans": 1,
        "explain": "Mô hình không tự thay đổi trọng số từ cuộc chat của bạn; muốn AI nhớ quy chuẩn dự án, phải lưu vào file (`GEMINI.md`, `CODE_MAP.md`)!"
      },
      {
        "q": "Trong lập trình Vibe Code, lợi thế lớn nhất giúp ta bắt quả tang lỗi Hallucination (AI bịa tên hàm/thư viện) nhanh hơn so với viết văn là gì?",
        "options": [
          "A. Code dài hơn văn",
          "B. Code có thể CHẠY THỬ ngay — hễ AI bịa tên hàm hay tham số là trình biên dịch/QA Gate báo lỗi đỏ lộ mặt ngay lập tức!",
          "C. AI không bao giờ bịa khi viết code",
          "D. Code có màu đẹp hơn"
        ],
        "ans": 1,
        "explain": "Chạy thử và chạy kiểm định tự động (QA Gate / Unit Test) là máy phát hiện nói dối chính xác 100% đối với code AI!"
      }
    ]
  },
  "K02": {
    "id": "K02",
    "mantra": "Token là đồng hồ tính tiền của AI — mỗi tin nhắn mới AI phải đọc lại TỪ ĐẦU, tiếng Việt tốn gấp 1.5–3x tiếng Anh!",
    "tldr": [
      "AI không đọc từng chữ cái mà cắt chữ thành các mảnh LEGO gọi là Token (1 token ≈ 4 ký tự ≈ 3/4 từ tiếng Anh; 1.000 token ≈ 1,5 trang A4).",
      "Cùng 1 ý nghĩa, tiếng Việt có dấu bị cắt vụn hơn nên thường tốn gấp 1,5–3 lần số Token so với tiếng Anh — chiến lược khôn ngoan: chat bằng tiếng Việt, nhưng tên biến/file/comment code nên dùng tiếng Anh.",
      "Ba loại Token (Input · Output · Thinking): Output & Thinking đắt gấp 4–5 lần Input; nhưng bí mật lớn nhất là MỖI LƯỢT CHAT AI đọc lại TOÀN BỘ lịch sử từ đầu nên buổi vibe code dài 2 tiếng có thể đốt hàng triệu Input Token!"
    ],
    "sections": [
      {
        "heading": "1. Token = Mảnh LEGO của ngôn ngữ & Quy đổi nhanh",
        "body": "Trước khi vào não AI, văn bản đi qua bộ cắt (Tokenizer) thành các mảnh nhỏ gọi là Token:\n• Từ tiếng Anh phổ biến (`hello`, `love`) = 1 mảnh LEGO nguyên; từ hiếm (`unbelievably`) cắt thành `un` + `bel` + `iev` + `ably`.\n• Quy đổi nhanh cho tiếng Anh:\n  - 1 token ≈ 4 ký tự ≈ 3/4 một từ.\n  - 100 token ≈ 75 từ (1 đoạn văn ngắn).\n  - 1.000 token ≈ 750 từ (1,5 trang A4).\n  - 100.000 token ≈ 1 cuốn sách mỏng."
      },
      {
        "heading": "2. Vì sao tiếng Việt 'đắt' hơn tiếng Anh 1,5–3 lần — và nên làm gì?",
        "body": "Tokenizer chủ yếu huấn luyện trên dữ liệu tiếng Anh nên tiếng Việt có dấu (`ă, ơ, ư, ệ, ỗ...`) bị cắt vụn thành nhiều mảnh hơn:\n• `'Please create a login page with email and password.'` ≈ 11 token.\n• `'Hãy tạo trang đăng nhập bằng email và mật khẩu.'` ≈ 15–25 token.\n\n✅ Cân bằng thông minh (KHÔNG cần bỏ tiếng Việt!):\n1. Chat, trao đổi ý tưởng, giải thích lỗi: dùng tiếng Việt thoải mái cho rõ ý.\n2. File hướng dẫn nạp đi nạp lại mọi phiên (`GEMINI.md`, prompt hệ thống chạy 1000 lần): viết thật ngắn gọn hoặc dùng thuật ngữ tiếng Anh chuẩn cho đỡ tốn.\n3. Tên biến, tên file, comment trong code: LUÔN dùng tiếng Anh vừa tiết kiệm vừa chuẩn ngành."
      },
      {
        "heading": "3. Ba loại Token & Bí mật 'Đọc lại toàn bộ từ đầu'",
        "body": "Giống đi ăn nhà hàng:\n• Input Token (Ghi order): Toàn bộ câu hỏi + lịch sử chat + file đính kèm + hướng dẫn hệ thống.\n• Output Token (Bếp nấu món): Câu trả lời/code AI viết ra — thường ĐẮT GẤP 4–5 LẦN Input!\n• Thinking Token (Nháp của model suy luận): Phần AI tự nháp bên trong — cũng TÍNH TIỀN NHƯ OUTPUT!\n\n🔑 BÍ MẬT CỰC QUAN TRỌNG: AI không có trí nhớ giữa các tin nhắn. Mỗi lần bấm Gửi, hệ thống gửi lại TOÀN BỘ lịch sử từ Lượt 1:\n- Lượt 1: 500 input token -> Lượt 5: 7.000 token -> Lượt 20: 40.000+ token!\n- Với Agent lập trình đọc nhiều file 500 dòng + chạy log, một buổi vibe code 2 tiếng dễ dàng ngốn 3.000.000 input token!"
      },
      {
        "heading": "4. Công thức tính tiền như tính tiền điện & Công cụ soi Token",
        "body": "🧮 Công thức: `Chi phí = (Input × Giá Input + Output × Giá Output) ÷ 1.000.000`\nVí dụ minh họa ở mức giá trung bình ($3/1M input, $15/1M output):\n• Viết 1 bài Facebook (2K in / 1K out) ≈ 500đ (rẻ hơn trà đá).\n• Tóm tắt 1 file PDF 30 trang (25K in / 2K out) ≈ 2.600đ.\n• Chatbot CSKH 1.000 khách/ngày (3M in / 500K out) ≈ 410.000đ/ngày.\n• 1 buổi vibe code 2 tiếng bằng API Agent (3M in / 150K out) ≈ 280.000đ -> Đây là lý do vibe code hằng ngày PHẢI dùng gói thuê bao tháng (Subscription) thay vì trả tiền API lẻ!\n\n🔧 Công cụ soi Token trực quan: `platform.openai.com/tokenizer` (dán chữ xem tô màu từng mảnh), trang Usage của Google AI Studio, lệnh `/context` & `/cost`."
      }
    ],
    "geminiBridge": "• Giải mã trực tiếp bài toán của 4 App: Mỗi lần ELT gửi 36K ký tự OCR + prompt 900 từ cho AI, phần lớn hạn mức TPM bị đốt ở Input Token (nhất là tiếng Việt). Tách prompt gọn 25% (như bạn đã làm ở `L0-123` V9.9!) và chỉ gửi đúng phần cần thiết giúp vừa nhanh gấp đôi vừa tránh lỗi 429/413!\n• Khi dùng Google AI Pro + Antigravity: nhờ trả phí Buffet cố định nên bạn không lo hóa đơn 280k/buổi, nhưng quản lý Token vẫn cực kỳ cần thiết để KHÔNG chạm giới hạn lượt (usage limit) giữa buổi!",
    "fomoNote": "Biết tính Token giúp bạn không bao giờ bị sốc hóa đơn khi sau này làm chatbot trả phí API hay mở rộng S16/ELT lên quy mô lớn.",
    "prompts": [
      {
        "title": "Tối Ưu Hóa & Cắt Giảm 30% Token Cho Prompt Tiếng Việt Chạy Hàng Loạt",
        "tier": "A",
        "body": "Hãy kiểm toán đoạn prompt hệ thống đang chạy lặp lại hàng trăm lần trong [ELT/VAM/S16] dưới đây:\n[DAN_PROMPT]\n1. Chỉ ra những câu lặp ý hoặc lời năn nỉ thừa đang tốn nhiều Token tiếng Việt.\n2. Viết lại phiên bản siêu gọn giảm >=30% số Token mà giữ 100% ràng buộc kỹ thuật cốt lõi (có thể giữ nguyên từ khóa kỹ thuật tiếng Anh cho gọn)."
      }
    ],
    "improves": [
      {
        "title": "Rà soát độ dài Prompt & lịch sử ngữ cảnh gửi API trong `ELT`, `VAM` và `MedFlow` để chống chạm trần TPM",
        "apps": [
          "ELT",
          "VAM",
          "MEDFLOW",
          "S16"
        ],
        "impact": "P1",
        "detail": "Áp dụng kinh tế học Token từ Bài 02: cắt bỏ câu lặp thừa trong System Prompt gửi đi mỗi lượt API và tuyệt đối không gửi toàn bộ lịch sử chat dài khi chỉ cần xử lý 1 trang OCR/1 video.",
        "fileHint": "ELT/v91_meta_prompt_engine.js, VAM/cloud_worker/, MedFlow/api/ai-proxy.js",
        "noGo": "Không cắt mất các quy tắc định dạng cứng hay ví dụ mẫu Few-shot quan trọng.",
        "testCheck": "Số ký tự/token prompt giảm >=20%, chất lượng trên Golden Dataset giữ nguyên 100%.",
        "lockRule": "Tên file/biến/hàm luôn viết tiếng Anh; prompt gọi API hàng loạt phải tinh gọn không lặp từ thừa."
      }
    ],
    "quiz": [
      {
        "q": "Cùng một nội dung như nhau, tại sao tiếng Việt thường tốn gấp 1,5 đến 3 lần số Token so với tiếng Anh?",
        "options": [
          "A. Vì hãng AI cố tình tính đắt cho Việt Nam",
          "B. Vì bộ cắt Tokenizer huấn luyện chủ yếu trên tiếng Anh, nên chữ tiếng Việt có dấu bị cắt vụn thành nhiều mảnh Token hơn",
          "C. Vì tiếng Việt dài hơn tiếng Anh gấp 10 lần",
          "D. Vì font chữ Windows bị lỗi"
        ],
        "ans": 1,
        "explain": "Hiểu cơ chế Tokenizer giúp ta tối ưu thông minh: chat ý tưởng bằng tiếng Việt cho rõ, còn tên biến/file và cấu trúc code giữ bằng tiếng Anh!"
      },
      {
        "q": "Giữa 3 loại Token (Input, Output, Thinking), loại nào thường có đơn giá ĐẮT GẤP 4–5 LẦN và cần kiểm soát kỹ?",
        "options": [
          "A. Input Token",
          "B. Output Token và Thinking Token (phần suy nghĩ nháp bên trong cũng tính giá như Output!)",
          "C. Cả 3 bằng giá nhau",
          "D. Thinking Token luôn miễn phí"
        ],
        "ans": 1,
        "explain": "'Viết' và 'suy luận nháp' tốn sức tính toán gấp nhiều lần 'đọc' — vì vậy chỉ bật Thinking tối đa cho việc khó (kiến trúc, debug), không bật cho việc đơn giản!"
      },
      {
        "q": "Vì sao khi bạn chat tới Lượt thứ 20 trong cùng 1 cuộc trò chuyện dài, chi phí (hoặc tốc độ tụt hạn mức) ở Lượt 20 lại nặng hơn Lượt 1 tới hàng chục lần?",
        "options": [
          "A. Vì càng về khuya giá AI càng tăng",
          "B. Vì AI không có trí nhớ thật — mỗi lần bấm Gửi, hệ thống phải gửi lại TOÀN BỘ lịch sử từ Lượt 1 đến Lượt 20 làm Input Token",
          "C. Vì mạng Internet chậm dần",
          "D. Vì trình duyệt tự nhân đôi tin nhắn"
        ],
        "ans": 1,
        "explain": "Đây chính là lý do sống còn phải cắt phiên / dọn bàn (Bài 03) sau mỗi nhiệm vụ nhỏ!"
      },
      {
        "q": "Vì sao người làm Vibe Code 2–4 tiếng/ngày nên dùng gói thuê bao tháng (Google AI Pro / Subscription) thay vì trả tiền theo API lẻ?",
        "options": [
          "A. Vì 1 buổi vibe code 2 tiếng bằng Agent đọc nhiều file có thể ngốn hàng triệu Input Token (~280.000đ/buổi nếu trả API), trong khi gói Buffet tháng cố định chi phí không lo cháy túi",
          "B. Vì API không viết được code",
          "C. Vì gói tháng không cần Internet",
          "D. Vì API không chạy trên Windows"
        ],
        "ans": 0,
        "explain": "Dùng Buffet (Subscription) cho chính mình ngồi code, còn dùng API (hoặc Free-Tier xoay 18 Key) cho phần mềm tự động phục vụ người khác!"
      }
    ]
  },
  "K03": {
    "id": "K03",
    "mantra": "Mặt bàn đầy 50% là dọn bàn ngay (Compact/Bàn giao ra file) — giữ phần đầu ổn định để ăn Prompt Caching rẻ gấp 10 lần!",
    "tldr": [
      "Context Window là mặt bàn làm việc cố định của AI (chứa 5 thứ: Hệ thống + Mô tả Công cụ/MCP + File ghi nhớ + Lịch sử/File đã đọc + Câu trả lời). Chất lượng AI giảm mạnh TỪ TRƯỚC KHI đầy 100%.",
      "Thuộc 3 nút dọn bàn: Compact (viết biên bản 1 trang giữ ý chính để làm tiếp), Clear (quét sạch bàn chuyển việc mới, vẫn giữ `GEMINI.md`), Phiên mới + Mẹo Bàn Giao Ca (`docs/progress.md`).",
      "Hiểu Prompt Caching ('Như mọi khi nhé chị!' — phần đầu không đổi được tính rẻ tới 1/10 & nhanh hơn) và áp dụng trọn 10 thói quen vàng tiết kiệm Token khi Vibe Code."
    ],
    "sections": [
      {
        "heading": "1. Mặt bàn Context Window & Câu chuyện '9h sáng Xanh Mint → 11h30 Nút Tím'",
        "body": "Context Window (200K–1M token) giống chiếc bàn làm việc cố định. Thứ gì không đặt trên bàn, AI không biết! Khi bàn chất đầy 60 lượt sửa lỗi và hàng chục file, thông tin đặt lúc 9h sáng ('màu xanh mint, 100% tiếng Việt') bị chìm nghỉm ở giữa -> tới 11h30 AI tạo ra trang 'Shopping Cart' nút màu tím!\n\n⚠️ 4 Dấu hiệu AI đang quá tải ngữ cảnh:\n1. Quên sạch các quy tắc bạn dặn ở đầu phiên.\n2. Sửa lại đúng lỗi đã vá hoặc làm hỏng tính năng đang chạy ngon.\n3. Đi vòng tròn lặp lại đúng 1 cách giải sai.\n4. Trả lời chậm rõ rệt hoặc báo sắp đầy ngữ cảnh."
      },
      {
        "heading": "2. Ba nút 'Dọn bàn' & Mẹo Bàn Giao Ca (`docs/progress.md`)",
        "body": "• Compact (`/compact` trên Claude/Codex, `/compress` trên Gemini CLI): Giống viết biên bản cuộc họp 1 trang thay cho file ghi âm 3 tiếng. Lưu ý: LUÔN chỉ rõ cần giữ gì (VD: 'giữ lại quyết định giao diện và danh sách lỗi chưa sửa'), đừng đợi Auto-compact vì lúc đó AI đã lú rồi!\n• Clear (`/clear`): Quét sạch bàn để làm việc mới không liên quan — file nội quy gốc (`GEMINI.md`/`AGENTS.md`) vẫn tự nạp lại.\n• Phiên mới + Mẹo Bàn Giao Ca: Trước khi dọn bàn giữa dự án dài, bảo AI ghi 3 mục vào `docs/progress.md` (Đã làm xong gì / Các quyết định cốt lõi / Lỗi tồn đọng & bước tiếp). Sang phiên mới chỉ cần nói: 'Đọc `docs/progress.md` và làm tiếp!'"
      },
      {
        "heading": "3. Prompt Caching ('Như mọi khi nhé chị!')",
        "body": "Vì mỗi tin nhắn đều gửi lại phần đầu giống hệt lượt trước (System prompt + `GEMINI.md` + lịch sử cũ), các hãng AI lưu tạm phần lặp lại (Prompt Caching) giúp tính giá rẻ tới ~1/10 và phản hồi nhanh hơn hẳn!\n⚠️ Cạm bẫy làm 'vỡ Cache': Nếu giữa phiên bạn liên tục sửa file `GEMINI.md` hoặc bật/tắt công cụ MCP lung tung -> phần đầu thay đổi -> Cache bị vỡ và phải tính lại toàn bộ từ đầu!"
      },
      {
        "heading": "4. Trọn bộ 10 Thói Quen Vàng Tiết Kiệm Token & Giữ AI Luôn Tỉnh Táo",
        "body": "1. Một phiên — Một nhiệm vụ (xong lỗi đăng nhập -> commit -> Clear/Phiên mới).\n2. Chỉ đích danh file (`@js/state_sync.js`) thay vì bắt Agent lục tung cả dự án.\n3. Không dán cả 2.000 dòng log terminal — chỉ dán 20–30 dòng quanh chữ `Error`.\n4. Chọn Model vừa đủ (không thuê kiến trúc sư trưởng đi sơn lại cánh cửa).\n5. Lên kế hoạch (Plan mode) 5 phút rẻ hơn để AI code sai 30 phút.\n6. Một prompt rõ ràng ngay từ đầu rẻ hơn 5 vòng sửa lắt nhắt.\n7. Tắt bớt các công cụ / MCP không dùng (mỗi MCP bật lên đều chiếm sẵn chỗ trên mặt bàn!).\n8. Giữ file hướng dẫn (`GEMINI.md`/`AGENTS.md`) ngắn gọn ~50–80 dòng.\n9. Sai thì quay lại (Rewind / `git revert`) — ĐỪNG cãi nhau 15 lượt chất đầy mặt bàn bằng lời xin lỗi của AI!\n10. Giữ file code gọn gàng (<=420 dòng) — 1 file 3.000 dòng mỗi lần đọc là đốt hàng nghìn token dù chỉ sửa 1 dòng!\n\n👉 Quy tắc ngón tay cái: Bình xăng ngữ cảnh quá ~50% mà việc còn dài -> chủ động Compact hoặc Bàn giao ra file rồi mở phiên mới!"
      }
    ],
    "geminiBridge": "• Trên Gemini Pro Chat & Google Antigravity: Mỗi khi làm xong 1 cụm 3–5 lỗi (hoặc thấy AI bắt đầu quên luật), hãy dùng ngay lệnh `PRM-26` (Compact <250 từ) trong Kho Lệnh hoặc lưu vào `PROGRESS_LOG.md`, sau đó mở phiên sạch mới.\n• Giải thích vì sao kỷ luật `<=420 dòng/file` trên S16, VAM và Học Viện lại lợi hại: vừa chống AI quên, vừa tiết kiệm gấp 5 lần Token mỗi lần Antigravity mở file đọc!",
    "fomoNote": "Bài này giải quyết trực tiếp 90% cảm giác 'AI lúc đầu thông minh, lúc sau ngơ ngơ' mà mọi Vibe Coder hay gặp.",
    "prompts": [
      {
        "title": "Mẹo Bàn Giao Ca Ra File `docs/progress.md` Trước Khi Dọn Bàn",
        "tier": "A",
        "body": "Trước khi tôi dọn sạch phiên này (Clear / Phiên mới), hãy cập nhật thật ngắn gọn vào file `docs/progress.md` đúng 3 mục:\n1. Những gì đã hoàn thành và đã kiểm chứng Pass hôm nay.\n2. Các quyết định kiến trúc/giao diện cố định cấm thay đổi.\n3. Lỗi còn tồn đọng và ĐÚNG 1 bước tiếp theo cần làm khi mở phiên mới."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng kỷ luật 'Bàn giao ca `docs/progress.md` + Không cãi nhau >2 lượt' cho mọi phiên Antigravity",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng 10 thói quen vàng Bài 03: khi bình xăng ngữ cảnh đạt ~50% hoặc AI đi vòng tròn 2 lượt, lập tức Rewind/Revert và bàn giao sạch sang phiên mới thay vì tranh luận làm bẩn Context.",
        "fileHint": "docs/progress.md & GEMINI.md",
        "noGo": "Không sửa file GEMINI.md hay bật tắt MCP liên tục giữa chừng làm vỡ Prompt Cache.",
        "testCheck": "Phiên làm việc giữ mượt dưới 15 lượt, 0 hiện tượng AI quên luật đầu buổi.",
        "lockRule": "1 phiên = 1 nhiệm vụ; chỉ đích danh file; AI sai 2 vòng thì Revert + viết lại Spec thay vì cãi nhau."
      }
    ],
    "quiz": [
      {
        "q": "Bạn vừa sửa xong lỗi đăng nhập (đã commit Git) và muốn chuyển sang làm trang Báo Cáo mới không liên quan. Nên chọn thao tác nào?",
        "options": [
          "A. Tiếp tục chat nối dài ngay bên dưới",
          "B. Dùng Clear (hoặc mở Phiên mới) để quét sạch mặt bàn, giữ lại file nội quy GEMINI.md cho nhiệm vụ mới",
          "C. Dán thêm 2.000 dòng log vào",
          "D. Cài lại máy tính"
        ],
        "ans": 1,
        "explain": "Chuyển sang việc mới hoàn toàn thì Clear/Phiên mới là tối ưu nhất — bàn sạch 100%, không phải cõng theo lịch sử đăng nhập cũ!"
      },
      {
        "q": "Vì sao việc liên tục sửa file `GEMINI.md` hoặc bật/tắt các công cụ MCP giữa một phiên dài có thể làm chậm và tốn Token hơn?",
        "options": [
          "A. Vì nó làm vỡ Prompt Caching (phần đầu ngữ cảnh bị thay đổi nên hệ thống không tái sử dụng được bộ nhớ đệm rẻ 1/10)",
          "B. Vì máy tính hết pin",
          "C. Vì GitHub không cho sửa file",
          "D. Vì chữ bị đổi màu"
        ],
        "ans": 0,
        "explain": "Prompt Caching hoạt động theo tiền tố (prefix): giữ phần đầu ổn định giúp hưởng tốc độ nhanh và giá rẻ gấp nhiều lần!"
      },
      {
        "q": "Khi AI sửa sai 2 lần liên tiếp và bắt đầu đi vòng tròn, thói quen chuẩn kỹ sư (Thói quen #9) là gì?",
        "options": [
          "A. Cãi nhau với AI thêm 15 lượt cho đến khi nó nhận lỗi",
          "B. Quay ngược về mốc trước khi sai (Rewind / `git revert`), dọn ngữ cảnh và viết lại yêu cầu rõ ràng/cụ thể hơn",
          "C. Xóa cả dự án",
          "D. Bỏ qua không kiểm tra nữa"
        ],
        "ans": 1,
        "explain": "Cãi nhau 15 lượt chỉ chất đầy mặt bàn bằng lời xin lỗi của AI, càng khiến AI lú hơn! Quay lại mốc sạch và sửa đề bài nhanh hơn gấp 5 lần."
      },
      {
        "q": "Vì sao tắt các MCP Server không dùng đến lại là 1 trong 10 thói quen tiết kiệm Token?",
        "options": [
          "A. Vì mỗi MCP bật lên đều nạp sẵn toàn bộ phần mô tả công cụ vào mặt bàn Context Window ở MỌI lượt chat, kể cả khi bạn không gọi nó!",
          "B. Vì MCP làm hỏng màn hình",
          "C. Vì MCP chỉ chạy trên điện thoại",
          "D. Không có lý do gì"
        ],
        "ans": 0,
        "explain": "Nhớ sơ đồ Mặt bàn Context: phần Công cụ/MCP nằm ngay đầu bàn — càng bật ít và đúng trọng tâm, bàn làm việc càng rộng và AI càng thông minh!"
      }
    ]
  },
  "K04": {
    "id": "K04",
    "mantra": "Không có Model 'tốt nhất', chỉ có Model 'hợp nhất' — Model lớn vẽ Kế hoạch, Model vừa thi công, Model nhỏ chạy hàng loạt!",
    "tldr": [
      "Phân biệt rạch ròi 4 lớp như thị trường ô tô: Provider (Hãng: Google, Anthropic, OpenAI) · Dòng model (Pro/Flash, Opus/Sonnet/Haiku) · Phiên bản (đời xe) · Ứng dụng (Gemini App, Antigravity, ChatGPT).",
      "Phân tầng 3 nhân sự: Chuyên gia cấp cao (Pro/Opus — kiến trúc, debug khó) · Nhân viên chính (Sonnet/Flash chuẩn — code hằng ngày) · Trợ lý nhanh nhẹn (Flash-Lite/Haiku/Mini — phân loại, tóm tắt hàng nghìn lượt).",
      "Hiểu đúng Model suy luận ('Giải toán có nháp' — đừng bật cho việc vặt), sức mạnh Đa phương thức (chụp ảnh lỗi/vẽ giấy -> web), giới hạn Local Model trên laptop 12GB RAM, và chiến lược 'Đổi model giữa chừng'."
    ],
    "sections": [
      {
        "heading": "1. Hãng xe (Provider) – Dòng xe (Model) – Đời xe (Version) & 4 Nhóm lớn",
        "body": "Đừng nhầm ứng dụng với model: 'ChatGPT' là ứng dụng (đại lý), còn 'GPT' là model; 'Antigravity' là xưởng IDE, bên trong chạy các model Gemini.\n4 nhóm nhà cung cấp lớn:\n• Google (Gemini Flash · Pro · Flash-Lite): Ngữ cảnh cực dài (tới hàng triệu token), đa phương thức mạnh (ảnh, PDF, video), gắn liền hệ sinh thái Google & Antigravity.\n• Anthropic (Claude Haiku · Sonnet · Opus): Nổi tiếng về lập trình dài hơi, viết văn tự nhiên và làm agent (Claude Code).\n• OpenAI (GPT tiêu chuẩn · mini · suy luận): Hệ sinh thái lớn, tạo ảnh, giọng nói, Codex.\n• Model mở Open-Weight (Llama, Qwen, DeepSeek, Gemma): Miễn phí/rẻ (chạy siêu nhanh qua Groq hoặc tải chạy Local trên máy riêng)."
      },
      {
        "heading": "2. Đội ngũ 3 cấp & Model Suy Luận ('Giải toán có nháp')",
        "body": "• 🧠 Chuyên gia cấp cao (Gemini Pro / Opus / GPT cao nhất): Chậm hơn nhưng sắc nhất -> giao vẽ kiến trúc, lập `SPEC.md`, gỡ lỗi khó.\n• 💼 Nhân viên chính (Gemini Flash chuẩn / Sonnet): Cân bằng tốc độ và chất lượng -> code tính năng hằng ngày.\n• ⚡ Trợ lý nhanh nhẹn (Gemini Flash-Lite / Gemma / Haiku / Mini): Rất nhanh & hạn mức RPD khủng -> phân loại, dịch, OCR hàng loạt.\n\n📝 Model Suy Luận (Reasoning / Thinking): Cho AI 'giấy nháp' nghĩ từng bước trước khi nói.\n- NÊN BẬT: Gỡ lỗi 'ma' lúc có lúc không, thiết kế kiến trúc, phân tích logic nhiều bước.\n- KHÔNG CẦN: Dịch 1 câu, sửa chính tả, đổi màu nút (vừa chậm vừa đốt Thinking Token đắt như Output!).\n\n🎯 Chiến lược 'Đổi model giữa chừng': Dùng Model lớn lập Kế hoạch (`Plan`) thật chặt -> đổi sang Model vừa/nhanh để thi công theo đúng kế hoạch đó!"
      },
      {
        "heading": "3. Siêu năng lực Đa phương thức (Multimodal) & Sự thật về Local Model",
        "body": "5 việc Đa phương thức cực thực chiến cho người non-tech:\n1. Chụp màn hình lỗi gửi thẳng cho AI (thay vì cố mô tả bằng lời).\n2. Vẽ phác giao diện ra tờ giấy A4, chụp ảnh -> bảo AI dựng thành trang web.\n3. Chụp hóa đơn/bảng điểm/đề giấy -> AI chuyển thành bảng Excel/JSON.\n4. Gửi ảnh 1 website bạn thích -> 'làm giao diện theo đúng phong cách này'.\n5. Tải PDF tài liệu/hợp đồng dài -> hỏi đáp, tóm tắt.\n\n💻 Sự thật về Local Model (Ollama / LM Studio): Chạy offline riêng tư 100%, 0 tốn phí token — NHƯNG cần máy có RAM lớn và GPU mạnh (VRAM 8–24GB). Trên laptop **i5-8250U / 12GB RAM / MX130 2GB VRAM**, model chạy nổi tại máy sẽ rất yếu, KHÔNG phù hợp làm agent code chính (chỉ nên dùng RapidOCR ONNX nhẹ cho offline fallback!)."
      },
      {
        "heading": "4. Đừng tin bảng xếp hạng (Benchmark) tuyệt đối — Hãy tự tổ chức 'Cuộc thi 3 Model'",
        "body": "Mỗi tháng lại có bảng điểm tuyên bố 'Model X đè bẹp Model Y'. Nhưng benchmark đo trên đề thi chuẩn hóa tiếng Anh, không đo trên đề Tiếng Anh Global Success hay giao diện tiếng Việt của bạn!\nCách chuẩn kỹ sư: Lấy đúng 1 tác vụ thật của bạn gửi cho 2–3 model -> tự chấm 1–5 điểm theo: Đúng yêu cầu, Tiếng Việt tự nhiên, Chạy tốt trên điện thoại 2GB RAM."
      }
    ],
    "geminiBridge": "• Bảng phân cấp 3 nhân sự của Bài 04 ánh xạ 1:1 với **Bảng Model Tier (`S+ → S → A → B → C`)** đã xây sẵn trong Học Viện của bạn!\n• Đặc biệt trên 4 App (`ELT`, `VAM`, `MedFlow`, `S16`): Nhờ tính năng Đa phương thức vượt trội của Gemini Vision + Gemma/Flash-Lite RPD cao, bạn mới xây được đường ống OCR giữ thẻ `<u>` và chụp vở viết phạt học sinh chi phí 0đ!",
    "fomoNote": "Tuyệt đối tránh FOMO cài Ollama chạy LLM 7B/14B nặng trên laptop 12GB RAM / MX130 2GB VRAM — máy sẽ giật cứng mà chất lượng code kém xa Gemini Pro/Flash trên Cloud!",
    "prompts": [
      {
        "title": "Tổ Chức 'Cuộc Thi Model' Chấm Điểm Trên Chính Tác Vụ Thực Tế Của Bạn",
        "tier": "S+",
        "body": "Tôi muốn chọn đúng model tối ưu (tốc độ / hạn mức RPD / chất lượng tiếng Việt) cho tác vụ [MO_TA_TAC_VU] trên [S16/ELT/VAM/MEDFLOW]. Hãy lập cho tôi 1 bộ đề test gồm 3 ca thật (1 dễ, 1 trung bình, 1 ca biên khó) kèm bảng chấm điểm 5 tiêu chí để tôi chạy thử so sánh giữa Gemini Pro, Flash, Flash-Lite và Groq."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng chiến lược 'Đổi Model Giữa Chừng' (Tier S+ vẽ Plan -> Tier S/A thi công) để tiết kiệm hạn mức Pro",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Không dùng Model suy luận nặng (Thinking) cho các tác vụ nhỏ như sửa chữ, đổi CSS hay phân loại — dành trọn hạn mức S+ cho vẽ Spec, Review P0 và Debug khó.",
        "fileHint": "Cài đặt Bảng Model Tier trong Học Viện & quy trình dùng Antigravity",
        "noGo": "Không dùng model quá yếu (Tier B/C) để vẽ kiến trúc hay kiểm toán bảo mật P0.",
        "testCheck": "Áp dụng đúng Tier theo bảng: S+ (Spec/Audit), S (Diff Code), B/C (Batch OCR/Worker).",
        "lockRule": "Phân tầng Model theo độ khó tác vụ; không bật Thinking tối đa cho việc đơn giản."
      }
    ],
    "quiz": [
      {
        "q": "Trên laptop i5-8250U / 12GB RAM / card MX130 2GB VRAM của bạn, vì sao KHÔNG nên nghe mạng cài Ollama chạy LLM Local làm trợ lý code chính?",
        "options": [
          "A. Vì Windows cấm Ollama",
          "B. Vì phần cứng chỉ đủ chạy model siêu nhỏ yếu hơn rất nhiều so với Gemini Pro/Flash trên Cloud, lại làm tràn RAM/nóng máy",
          "C. Vì Ollama mất phí 100 USD/tháng",
          "D. Vì Local model không đọc được chữ tiếng Anh"
        ],
        "ans": 1,
        "explain": "Local model chỉ thực sự hợp khi có máy GPU mạnh (VRAM >=12–24GB) hoặc xử lý dữ liệu tuyệt mật; trên máy 12GB RAM dùng Cloud AI + RapidOCR ONNX nhẹ là tối ưu nhất!"
      },
      {
        "q": "Chiến lược 'Đổi model giữa chừng' giúp vừa đảm bảo chất lượng cao nhất vừa tiết kiệm hạn mức là gì?",
        "options": [
          "A. Đổi model ngẫu nhiên mỗi phút",
          "B. Dùng Model lớn / Thinking (Tier S+) để phân tích & lập Kế hoạch (Plan) thật chặt -> rồi chuyển sang Model tầm trung nhanh hơn để thi công từng phần theo đúng Plan đó",
          "C. Dùng model nhỏ nhất vẽ kiến trúc, model lớn nhất sửa chính tả",
          "D. Chỉ dùng đúng 1 model cho tất cả mọi việc"
        ],
        "ans": 1,
        "explain": "Kế hoạch sai thì code bao nhiêu cũng đổ sông; chốt Plan bằng chuyên gia cấp cao rồi giao nhân viên nhanh nhẹn thực thi là công thức tối ưu nhất!"
      },
      {
        "q": "Khi muốn sửa 1 lỗi hiển thị giao diện bị vỡ trên điện thoại, cách tận dụng năng lực Đa phương thức (Multimodal) nhanh nhất là gì?",
        "options": [
          "A. Ngồi gõ 2 trang văn tả lại cái nút đang lệch sang trái bao nhiêu milimet",
          "B. Chụp 1 tấm ảnh màn hình chỗ bị vỡ, khoanh tròn bằng bút đỏ rồi gửi thẳng kèm câu mô tả ngắn cho AI",
          "C. Ghi âm 10 phút",
          "D. Gửi file bảng tính Excel"
        ],
        "ans": 1,
        "explain": "Một tấm ảnh chụp màn hình khoanh đỏ bằng 1.000 chữ mô tả — đặc biệt mạnh trên Gemini Multimodal!"
      },
      {
        "q": "Tại sao không nên tin tuyệt đối vào các bảng xếp hạng (Benchmark) lan truyền trên mạng xã hội khi chọn Model?",
        "options": [
          "A. Vì benchmark chỉ đo trên bộ đề thi chung (chủ yếu tiếng Anh), không phản ánh đúng độ tự nhiên tiếng Việt hay bài toán đặc thù của riêng bạn — tự test trên việc thật mới chuẩn",
          "B. Vì mọi model đều giống hệt nhau",
          "C. Vì các hãng không công bố benchmark",
          "D. Vì benchmark chỉ dùng cho máy tính bảng"
        ],
        "ans": 0,
        "explain": "Luôn tự tổ chức 'Cuộc thi 3 model' trên chính đề Tiếng Anh / file code thật của mình!"
      }
    ]
  },
  "K05": {
    "id": "K05",
    "mantra": "API Key là mã PIN thẻ ATM gắn ví tiền — cất trong `.env` / PropertiesService, lỡ lộ là KHÓA (Revoke) trong 30 giây!",
    "tldr": [
      "Phân biệt rạch ròi Ăn Buffet (Subscription cố định tháng cho cá nhân ngồi chat/vibe code) vs Gọi món (API Pay-as-you-go cho phần mềm phục vụ người khác) — mua gói Pro KHÔNG kèm tiền API và ngược lại.",
      "Quy tắc vàng 4 bước bảo vệ Key (`.env` + `.gitignore` + đọc `process.env` trong code + `.env.example`) và đặt tên Key có ý nghĩa theo từng dự án/môi trường (`s16-dev`, `s16-prod`).",
      "Thuộc lòng 3 bước cấp cứu khi lỡ lộ Key (Revoke ngay trên trang quản lý — xóa khỏi code là CHƯA ĐỦ vì còn trong lịch sử Git!), hiểu Rate Limit/Quota (429) và 5 chiếc 'phanh' chi tiêu."
    ],
    "sections": [
      {
        "heading": "1. Buffet (Subscription) vs Gọi món (API) & 3 Nhân Vật Điển Hình",
        "body": "• Subscription = Ăn Buffet (Google AI Pro, Claude Pro, ChatGPT Plus): Trả cố định mỗi tháng (~20$), có giới hạn theo khung giờ/tuần -> Dành cho CHÍNH BẠN ngồi chat, nghiên cứu, vibe code không lo cháy túi.\n• API = Gọi món tính từng đĩa: Trả theo từng token (hoặc Free-Tier có giới hạn) -> BẮT BUỘC dùng khi phần mềm của bạn gọi AI phục vụ học sinh/khách hàng.\n⚠️ ĐỪNG NHẦM: Gói Pro/Plus cá nhân và tài khoản API Console là HAI VÍ TIỀN TÁCH BIỆT hoàn toàn!"
      },
      {
        "heading": "2. Bài học 'Mất tiền thật' & Quy tắc vàng 4 bước bảo vệ Key",
        "body": "Rất nhiều người mới vibe code để AI dán thẳng API key vào code rồi đẩy lên GitHub công khai — chỉ 2 phút sau, các bot quét tự động trên Internet tìm thấy và đốt sạch hàng trăm đến hàng nghìn USD trong một đêm!\n\n🛡️ Quy tắc vàng 4 bước:\n1. Cất mọi key vào file `.env` (hoặc `PropertiesService` trên GAS / Environment Variables trên Vercel / file ngoài repo).\n2. Ghi `.env`, `.env.local`, `*secret*` vào `.gitignore` NGAY từ đầu.\n3. Trong code chỉ đọc tên biến (`process.env.GEMINI_API_KEY`), 0 bao giờ dán chữ `AIza...` hay `ghp_...` thật.\n4. Tạo file `.env.example` (chỉ ghi tên biến mẫu `GEMINI_API_KEY=your-key`) để đẩy lên GitHub cho dễ nhớ.\n\n🚨 Lỡ làm lộ Key? Làm ngay 3 bước trong 60 giây:\n1. Vào trang quản lý bấm **Revoke / Delete** key cũ NGAY LẬP TỨC (chỉ xóa dòng đó trong code là CHƯA ĐỦ vì lịch sử Git vẫn còn lưu!).\n2. Tạo key mới thay vào `.env` / Hosting.\n3. Soi trang Usage / Billing kiểm tra lưu lượng bất thường."
      },
      {
        "heading": "3. Rate Limit, Quota (Cây ATM) & 5 Chiếc 'Phanh' Chi Tiêu",
        "body": "Như cây ATM có hạn mức rút mỗi lần và mỗi ngày dù bạn còn tiền:\n• Rate Limit: Tối đa bao nhiêu yêu cầu/phút (RPM) hoặc token/phút (TPM).\n• Quota: Hạn mức tổng theo ngày (RPD) hoặc số tiền nạp -> Vượt là gặp lỗi `429 Too Many Requests`.\n\n🛑 5 Chiếc phanh an toàn khi bạn bật API trả phí sau này:\n1. Chỉ nạp trước (Prepaid) 1 số tiền nhỏ chấp nhận được (VD: 10 USD).\n2. Đặt giới hạn trần chi tiêu theo tháng (Spend Limit).\n3. Bật email cảnh báo ở mốc 50% và 80%.\n4. Tắt tính năng tự động nạp tiền (Auto-reload).\n5. Đặt tên key riêng từng dự án (`s16-prod`, `elt-dev`) để soi Usage hằng tuần biết app nào ngốn nhiều nhất và khóa riêng được khi sự cố."
      }
    ],
    "geminiBridge": "• Bạn đang áp dụng mô hình cực tối ưu: Google AI Pro (Buffet) cho Antigravity/Gemini Chat + Google AI Studio Free-Tier (18 Gmail độc lập) cho 4 App.\n• CẢNH BÁO TỪ X-RAY: Ở ELT Deployer, `git_pat_token` đang nằm trần trong `config_deploy.json` (và 2 lỗ hổng P0 MedFlow có thể lộ 18 Key) — hãy áp dụng ngay quy tắc đặt tên key riêng theo dự án, cất ngoài repo (như Học Viện lưu ở `%USERPROFILE%\\.hoc_vien_4app_secrets.json`) và Revoke ngay bất kỳ token nào nghi ngờ từng lộ!",
    "fomoNote": "Nhắc lại quy tắc của AI Studio Free-Tier (Bài 05 & 10): ở gói miễn phí, Google có thể dùng dữ liệu gửi API để cải thiện sản phẩm — KHÔNG gửi hồ sơ nhạy cảm/bí mật cá nhân của học sinh hay bệnh nhân qua Free-Tier key!",
    "prompts": [
      {
        "title": "Tạo Bộ File Bảo Mật Bí Mật Chuẩn 4 Bước (`.env`, `.env.example`, `.gitignore`)",
        "tier": "A",
        "body": "Kiểm tra dự án [S16/VAM/MEDFLOW/ELT/APP_MOI]: (1) Quét toàn bộ code đảm bảo 0 chuỗi `AIza`, `gsk_`, `ghp_`, `sk-` nằm trần; (2) Tạo `.env.example` liệt kê đầy đủ tên biến môi trường cần thiết kèm chú thích tiếng Việt; (3) Cập nhật `.gitignore` chặn tuyệt đối `.env*` và mọi file chứa bí mật."
      }
    ],
    "improves": [
      {
        "title": "Đặt tên chuẩn & tách riêng Key/Token theo từng App (tránh 1 Key hỏng kéo sập cả 4 App)",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Áp dụng mẹo Bài 05: đặt tên từng Key/PAT theo dự án (`s16-prod`, `elt-deploy`, `hoc-vien-api`) để khi có sự cố chỉ cần Revoke đúng 1 key đó mà không ảnh hưởng 3 app còn lại.",
        "fileHint": "Google AI Studio / GitHub Tokens & Két Key GAS",
        "noGo": "Không dán key thật vào khung chat, Zalo hay ảnh chụp màn hình.",
        "testCheck": "Mỗi dự án có ghi rõ tên key/biến trong `.env.example` và `0` key thật trong kho Git.",
        "lockRule": "100% bí mật nằm ngoài kho Git; lỡ lộ phải Revoke ngay trên trang hãng trước khi sửa code."
      }
    ],
    "quiz": [
      {
        "q": "Nếu bạn lỡ tay đẩy một file có chứa `GEMINI_API_KEY` thật lên GitHub công khai, hành động ĐẦU TIÊN bắt buộc làm ngay là gì?",
        "options": [
          "A. Xóa dòng key đó trong code rồi đẩy lại là an toàn 100%",
          "B. Vào ngay Google AI Studio bấm XÓA/KHÓA (Revoke) key đó ngay lập tức — vì dù xóa trong code thì lịch sử Git cũ vẫn còn lưu key đó!",
          "C. Đổi tên file là xong",
          "D. Tắt máy đi ngủ"
        ],
        "ans": 1,
        "explain": "Bot trên mạng quét từng commit mới trên GitHub chỉ trong vài giây và lịch sử Git lưu lại bản cũ -> Revoke key cũ và tạo key mới là cách duy nhất an toàn 100%!"
      },
      {
        "q": "Bạn đã mua gói Google AI Pro (hoặc Claude Pro) 20$/tháng. Bạn có thể dùng gói đó để chạy 1 dịch vụ chatbot tự động phục vụ 1.000 khách hàng bên ngoài không?",
        "options": [
          "A. Được thoải mái",
          "B. Không — gói thuê bao cá nhân (Subscription) chỉ dành cho chính bạn làm việc trực tiếp; chạy dịch vụ cho người khác bắt buộc dùng API (và hai bên tính tiền tách biệt)",
          "C. Chỉ được chạy vào cuối tuần",
          "D. Phải cài thêm Photoshop"
        ],
        "ans": 1,
        "explain": "Hiểu rõ ranh giới Buffet (Subscription) vs Gọi món (API) giúp bạn thiết kế đúng mô hình kỹ thuật và không vi phạm điều khoản hãng."
      },
      {
        "q": "Tại sao nên tạo file `.env.example` (chỉ chứa tên biến trống, không có key thật) và đẩy lên GitHub cùng dự án?",
        "options": [
          "A. Để mọi người hoặc chính bạn 6 tháng sau đổi laptop biết chính xác dự án cần khai báo những biến môi trường nào mà không làm lộ bí mật thật",
          "B. Để chạy code nhanh hơn",
          "C. Vì Git bắt buộc phải có",
          "D. Để lưu mật khẩu phụ"
        ],
        "ans": 0,
        "explain": "`.env` bị `.gitignore` chặn tuyệt đối ở máy cục bộ, còn `.env.example` là tờ danh mục nhắc tên các biến cần điền!"
      },
      {
        "q": "Khi nào bạn nên dùng 5 chiếc 'phanh' chi tiêu (Prepaid 10$, tắt Auto-reload, đặt Spend Limit, bật cảnh báo 50%/80%)?",
        "options": [
          "A. Ngay khi bạn bắt đầu nạp thẻ/bật thanh toán API trả theo mức dùng (Pay-as-you-go), đặc biệt lúc mới chạy Agent hoặc mở app cho nhiều người dùng",
          "B. Không bao giờ cần vì AI tự dừng",
          "C. Chỉ khi mất điện",
          "D. Chỉ dùng cho Google Docs"
        ],
        "ans": 0,
        "explain": "Một vòng lặp lỗi trên API không đặt Spend Limit có thể đốt sạch thẻ tín dụng trong 1 đêm — luôn lắp phanh trước khi nhấn ga!"
      }
    ]
  },
  "K06": {
    "id": "K06",
    "mantra": "AI không đọc được suy nghĩ của bạn — Giao việc theo Công thức 6 thành phần + Ví dụ mẫu (Few-shot) + Bắt AI hỏi lại trước khi làm!",
    "tldr": [
      "Prompt mơ hồ ('làm bánh sinh nhật đẹp') sẽ ép AI đoán theo kiểu 'trung bình nhàm chán'. Công thức 6 thành phần giúp bạn đặt hàng sắc nét ngay lượt 1: ① Vai trò · ② Bối cảnh · ③ Nhiệm vụ · ④ Ràng buộc · ⑤ Định dạng · ⑥ Ví dụ mẫu (Few-shot).",
      "Thuộc 3 kỹ thuật tăng uy lực gấp 5 lần cho người non-tech: (1) Few-shot (đưa 2–3 mẫu chuẩn để AI bắt đúng gu), (2) Cho AI phỏng vấn hỏi lại từng câu trước khi làm, (3) Chia nhỏ từng bước + 'Suy nghĩ từng bước'.",
      "Sở hữu 2 khuôn mẫu Prompt vàng cho Vibe Coder (Đặt hàng xây tính năng & Kể bệnh báo lỗi cho bác sĩ) và tránh sạch 7 lỗi prompt phổ biến (đặc biệt lỗi toàn câu phủ định và lỗi cãi nhau với AI)."
    ],
    "sections": [
      {
        "heading": "1. Công thức 6 thành phần (Chuyện đặt bánh sinh nhật)",
        "body": "Thay vì nói 'làm cho anh cái bánh sinh nhật', hãy đưa đủ 6 thành phần (việc nhỏ chỉ cần mục ③, việc quan trọng nên đủ cả 6):\n① Vai trò: AI đóng vai ai? (VD: 'Chuyên gia giảng dạy Tiếng Anh THCS theo chương trình Global Success').\n② Bối cảnh: Cho ai, ở đâu, mục đích gì? (VD: 'Học sinh Lớp 9 ôn thi TS10 TP.HCM 2027, xem trên điện thoại 2GB RAM').\n③ Nhiệm vụ: Làm chính xác việc gì?\n④ Ràng buộc: Điều BẮT BUỘC và điều TRÁNH (VD: dưới 80 từ, xưng 'thầy/bạn', không dùng 'bé').\n⑤ Định dạng: Bảng 3 cột / Plain Text chỉ dùng `=>` / JSON...\n⑥ Ví dụ mẫu (Few-shot): Đưa 1–3 mẫu bạn cực ưng để AI bắt đúng 'gu' ngay phát đầu!"
      },
      {
        "heading": "2. Ba kỹ thuật đinh cho người Non-Tech",
        "body": "• Kỹ thuật 1 — Few-shot (Cho ví dụ mẫu): Đưa 2–3 cặp Đầu vào -> Đầu ra mẫu (như phân loại bình luận KHEN / CHÊ / HỎI). Nhanh và chuẩn hơn 100 dòng mô tả lý thuyết!\n• Kỹ thuật 2 — Cho AI phỏng vấn ngược (Ask-Before-Act): Khi chính bạn cũng chưa rõ hết yêu cầu, hãy nói: *'Trước khi làm, hãy hỏi mình tối đa 7 câu để hiểu rõ yêu cầu. Hỏi từng câu một.'* -> Tránh 80% cảnh làm xong không đúng ý.\n• Kỹ thuật 3 — Chia nhỏ từng bước: Cấm nhồi 'làm app bán hàng có đăng nhập, giỏ hàng, kho, báo cáo, email' trong 1 tin nhắn! Đi từng nhịp: Lập kế hoạch -> Làm trang A (kiểm tra) -> Thêm tính năng B (kiểm tra)."
      },
      {
        "heading": "3. Hai Khuôn Mẫu Vàng Cho Vibe Coder (Xây Tính Năng & Báo Lỗi)",
        "body": "📋 Khuôn 1 — Đặt hàng xây tính năng (5 phần):\n- `## Mục tiêu`: Làm gì, cho ai, giải quyết nỗi đau gì?\n- `## Tính năng cần có`: Gạch đầu dòng cụ thể người dùng làm được A, B.\n- `## Giao diện / Dữ liệu`: Màn hình có gì, vào gì ra gì?\n- `## Thế nào là 'xong'`: Điều kiện kiểm tra cụ thể (VD: thêm 5 mục, F5 vẫn còn).\n- `## Ràng buộc`: Công nghệ, tiếng Việt, điều CẤM làm.\n\n🩺 Khuôn 2 — Báo lỗi 'Kể bệnh cho bác sĩ' (5 phần):\n- `## Mình đã làm gì`: Vào trang X, bấm nút Y.\n- `## Mong đợi`: Chuyển sang màn hình Z.\n- `## Thực tế`: Trang trắng / Console báo đỏ (dán 15–20 dòng lỗi + ảnh chụp).\n- `## Đã thử`: F5, đổi trình duyệt vẫn bị.\n- `## Yêu cầu`: Tìm nguyên nhân gốc và giải thích cho mình TRƯỚC KHI sửa."
      },
      {
        "heading": "4. Tránh 7 Lỗi Prompt Phổ Biến & Bí Kíp Nhờ AI Viết Prompt",
        "body": "1. Mơ hồ ('làm đẹp hơn' -> phải nói rõ màu `#2F6FD6`, tăng khoảng cách thẻ).\n2. Nhồi 10 tính năng vào 1 tin nhắn.\n3. Thiếu bối cảnh (không nói bán cho ai, chạy trên máy gì).\n4. Toàn câu phủ định ('đừng dài, đừng khô khan, đừng dùng tiếng Anh' -> ĐỔI sang khẳng định: 'viết dưới 100 chữ, giọng vui vẻ, 100% tiếng Việt'!).\n5. Nhận code xong đẩy lên luôn không bấm thử.\n6. Cãi nhau với AI ('Sai rồi! Làm lại!' -> phải chỉ rõ sai ở đâu hoặc Rewind).\n7. Nhồi 30 trang tài liệu cho câu hỏi 1 dòng.\n\n✨ Bí kíp Meta-Prompting: Bí cách viết prompt? Hãy nói: *'Tôi muốn nhờ AI làm việc [X]. Hãy giúp tôi viết lại thành 1 prompt chuẩn 6 thành phần rõ ràng nhất!'*"
      }
    ],
    "geminiBridge": "• Đặc biệt chú ý **Lỗi #4 (Toàn câu phủ định)** — chính ELT Studio của bạn từng gặp lỗi kinh điển `L0-99` và `L0-119`: viết câu cấm âm tính chứa chữ `L` hay cụm `open eyeballs` lại vô tình MỒI AI vẽ sai! Đổi sang mô tả dương tính rõ ràng giúp chất lượng tăng vọt ngay!\n• Bạn đã có sẵn **Khuôn 1 (Xây tính năng)** và **Khuôn 2 (Kể bệnh)** ngay trong **Kho Vũ Khí Lệnh AI (Tab 3B — `PRM-25`, `PRM-36`)** của Học Viện!",
    "fomoNote": "Kỹ năng viết Prompt rõ ràng dùng được cho MỌI hãng AI từ nay tới 10 năm sau, không phụ thuộc bất kỳ công cụ cụ thể nào.",
    "prompts": [
      {
        "title": "Khuôn Đặt Hàng Xây Tính Năng 5 Mục (Chuẩn Bài 06)",
        "tier": "S+",
        "body": "## Mục tiêu\nLàm tính năng [TEN_TINH_NANG] cho [DOI_TUONG] trên dự án [TEN_APP].\n## Tính năng cần có\n- Người dùng làm được: [A]\n- Người dùng làm được: [B]\n## Giao diện / Dữ liệu\n[MO_TA_MAN_HINH_VA_DU_LIEU]\n## Thế nào là 'xong'\n[DIEU_KIEN_KIEM_TRA_CU_THE]\n## Ràng buộc\n100% tiếng Việt, mượt trên điện thoại 2GB RAM, file <=420 dòng, không chạm vùng cấm trong GEMINI.md.\nTrước khi viết code, hãy lập kế hoạch và hỏi tôi tối đa 5 câu nếu còn điểm mơ hồ."
      },
      {
        "title": "Khuôn Báo Lỗi 'Kể Bệnh Cho Bác Sĩ' 5 Mục",
        "tier": "S+",
        "body": "## Mình đã làm gì\nTrên [TEN_APP], mình vào [MAN_HINH] và bấm [NUT].\n## Mong đợi\n[KET_QUA_DUNG]\n## Thực tế\n[MO_TA_LOI_KEM_15_DONG_CONSOLE_NETWORK]\n## Đã thử\n[DA_THU_F5_HOAC_TAB_AN_DANH]\n## Yêu cầu\nTìm nguyên nhân gốc và giải thích bằng tiếng Việt bình dân cho mình TRƯỚC KHI sửa code."
      }
    ],
    "improves": [
      {
        "title": "Chuyển toàn bộ prompt phủ định rườm rà sang mô tả dương tính + kẹp 2 mẫu Few-shot chuẩn",
        "apps": [
          "ELT",
          "S16",
          "VAM",
          "MEDFLOW",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng công thức 6 thành phần & Few-shot từ Bài 06 cho các prompt sinh học liệu Tiếng Anh, giúp AI bắt đúng giọng 'thầy/bạn' và đúng định dạng ngay lượt đầu.",
        "fileHint": "Các prompt sinh học liệu trên ELT / S16 & Kho Lệnh Tab 3B",
        "noGo": "Không nhồi câu phủ định chứa chính từ khóa cấm (tránh hiệu ứng mồi ngược như lỗi L0-119 trên ELT).",
        "testCheck": "Chạy thử 3 mẫu học liệu thấy AI bám chuẩn 100% ngay phát đầu không phải sửa vòng 2.",
        "lockRule": "Viết ràng buộc bằng câu khẳng định cụ thể + kèm ít nhất 2 mẫu Few-shot chuẩn."
      }
    ],
    "quiz": [
      {
        "q": "Trong 7 lỗi prompt phổ biến, vì sao câu `'Đừng viết dài, đừng khô khan, đừng dùng từ chuyên ngành khó hiểu'` lại kém hiệu quả hơn câu `'Viết dưới 100 chữ, giọng vui vẻ gần gũi, giải thích kiểu bé 6 tuổi'`?",
        "options": [
          "A. Vì câu sau ngắn hơn",
          "B. Vì AI xử lý câu KHẲNG ĐỊNH cụ thể tốt hơn hẳn câu phủ định (câu phủ định còn hay vô tình 'mồi' AI nhớ tới chính thứ ta cấm!)",
          "C. Vì AI không hiểu chữ 'đừng'",
          "D. Không có khác biệt nào"
        ],
        "ans": 1,
        "explain": "Chính ELT Studio từng dính lỗi `L0-99` và `L0-119` vì câu cấm âm tính — luôn ưu tiên mô tả dương tính cụ thể cái bạn MUỐN!"
      },
      {
        "q": "Khi bạn nảy ra 1 ý tưởng app mới nhưng chính mình cũng chưa rõ hết chi tiết cần có, kỹ thuật Prompt nào hiệu quả nhất?",
        "options": [
          "A. Nhắm mắt bảo AI 'làm luôn đi'",
          "B. Kỹ thuật 'Cho AI hỏi lại' (Ask-Before-Act): bảo AI phỏng vấn mình tối đa 5–7 câu, hỏi từng câu một trước khi lập kế hoạch",
          "C. Dán 50 trang tài liệu không liên quan",
          "D. Yêu cầu AI viết 10 tính năng cùng lúc"
        ],
        "ans": 1,
        "explain": "Để AI phỏng vấn ngược giúp bạn phát hiện sớm các ca biên và nhu cầu ẩn mà ban đầu chưa nghĩ tới!"
      },
      {
        "q": "Trong Khuôn Báo Lỗi 'Kể bệnh cho bác sĩ', mục nào giúp AI không sửa ẩu theo kiểu đoán mò?",
        "options": [
          "A. Chỉ gửi dòng 'Lỗi rồi sửa đi'",
          "B. Ghi rõ Đã làm gì / Mong đợi / Thực tế (kèm 15–20 dòng lỗi) + câu chốt 'Tìm nguyên nhân gốc và giải thích cho mình TRƯỚC KHI sửa'",
          "C. Gửi 3.000 dòng log từ sáng tới tối",
          "D. Không mô tả mong đợi"
        ],
        "ans": 1,
        "explain": "Bắt AI giải thích nguyên nhân gốc trước khi chạm vào code giúp bạn chặn ngay mọi bản vá băng keo che triệu chứng!"
      },
      {
        "q": "Kỹ thuật **Few-shot** trong Công thức 6 thành phần nghĩa là gì?",
        "options": [
          "A. Chỉ được chat tối đa 3 lượt",
          "B. Đưa sẵn 2–3 ví dụ mẫu (đầu vào -> đầu ra đúng gu của bạn) ngay trong prompt để AI bắt chước chuẩn xác 100%",
          "C. Chụp vài tấm ảnh nền",
          "D. Dùng model nhỏ nhất"
        ],
        "ans": 1,
        "explain": "1 ví dụ mẫu chuẩn giá trị hơn cả đoạn văn dài giải thích về phong cách và định dạng!"
      }
    ]
  }
});
