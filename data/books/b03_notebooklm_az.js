/* FILE: data/books/b03_notebooklm_az.js | SACH #3: THUC CHIEN NOTEBOOKLM A-Z (NB01 -> NB04, 16 QUIZ) */
window.HV_BOOKS_PRELOAD = window.HV_BOOKS_PRELOAD || [];
window.HV_BOOKS_PRELOAD.push({
  "id": "B03_NLM",
  "icon": "🎙️",
  "title": "Thực Chiến NotebookLM A–Z (Làm Web & Tự Học)",
  "shortTitle": "NotebookLM A–Z",
  "sub": "4 Bài cầm tay chỉ việc 0% code: RAG 0 ảo giác, dựng Web ôn bài 3 bước & Tự động hóa Drive/VAM",
  "color": "#9333ea",
  "softBg": "#faf5ff",
  "badgeCls": "b-pur",
  "sourceType": "custom",
  "chapters": [
    {
      "id": "CH1",
      "code": "NB-C1",
      "title": "Chuyên Đề NotebookLM: Từ RAG 0 Ảo Giác Đến Website Học Liệu Tự Động",
      "sub": "Cầm tay chỉ việc 0% code cho người tự học Vibe Code & giáo viên Tiếng Anh xây Web ôn bài chính xác 100% theo nguồn.",
      "gate": "Tạo được 1 Sổ Notebook chuẩn nguồn, xuất gói JSON không bịa và dựng thành công 1 Web ôn bài chạy thật trên điện thoại 2GB RAM.",
      "items": [
        {
          "id": "NB01",
          "num": 1,
          "pdf": "Chuyên đề NotebookLM · Bài 01",
          "title": "Hiểu Thấu NotebookLM & 5 Vũ Khí Tự Học Đỉnh Cao (RAG 0 Ảo Giác)",
          "goal": "Phân biệt rõ NotebookLM với Chatbot thường, làm chủ 5 công cụ Studio (Audio Overview tương tác, Mind Map, Study Guide, Flashcard/Quiz, Sync Google Docs) & tổ chức Sổ theo 8 Mảng.",
          "topics": [
            "M02",
            "M07"
          ],
          "relatedCore": [
            "U0.3.1",
            "U5.1.1"
          ],
          "apps": [
            "VAM",
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "terms": [
            "Google 3-Floor AI Stack",
            "RAG, Embeddings & Vector DB",
            "Knowledge Cutoff & Hallucination"
          ]
        },
        {
          "id": "NB02",
          "num": 2,
          "pdf": "Chuyên đề NotebookLM · Bài 02",
          "title": "Quy Trình 3 Bước Cầm Tay: Biến Tài Liệu NotebookLM Thành Website Ôn Bài Chạy Thật",
          "goal": "Nắm đúng bản chất (NotebookLM không host web mà là lõi RAG 0 ảo giác) + thực hành dây chuyền 3 mắt xích NotebookLM → Gemini Canvas / Antigravity → Vercel (0% code).",
          "topics": [
            "M02",
            "M05",
            "M08"
          ],
          "relatedCore": [
            "U4A.1",
            "U5.2.2"
          ],
          "apps": [
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "terms": [
            "Static Hosting vs Serverless",
            "6-Part Prompt & Few-Shot",
            "UI vs UX & Design System"
          ]
        },
        {
          "id": "NB03",
          "num": 3,
          "pdf": "Chuyên đề NotebookLM · Bài 03",
          "title": "Tự Động Hóa 2 Chiều: Học Viện ↔ Google Drive Docs ↔ NotebookLM ↔ VAM Pro",
          "goal": "Thiết lập cầu nối 1-click cập nhật nguồn Google Docs sang NotebookLM (không xóa/up lại PDF thủ công) và khuôn lệnh ép NotebookLM xuất JSON nạp ngược vào Học Viện / S16.",
          "topics": [
            "M02",
            "M04",
            "M07"
          ],
          "relatedCore": [
            "U5.1.1",
            "U0.3.2"
          ],
          "apps": [
            "VAM",
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "terms": [
            "Single Source of Truth (SSOT)",
            "Context Engineering & Memory Layers",
            "Deterministic vs Probabilistic"
          ]
        },
        {
          "id": "NB04",
          "num": 4,
          "pdf": "Chuyên đề NotebookLM · Bài 04",
          "title": "Thực Chiến NotebookLM Cho Dạy Học Tiếng Anh (L6–L9 / TS10) & 5 Cạm Bẫy Cần Tránh",
          "goal": "Ứng dụng tạo Podcast ôn ngữ pháp/từ vựng nghe trên đường, sinh bộ câu hỏi bẫy TS10 bám sát SGK Global Success 100% và né sạch 5 lỗi sai khi nạp nguồn PDF scan.",
          "topics": [
            "M08",
            "M02"
          ],
          "relatedCore": [
            "U4B.3",
            "U0.3.2"
          ],
          "apps": [
            "S16",
            "ELT",
            "VAM"
          ],
          "terms": [
            "Golden Dataset & AI Evals",
            "Knowledge Cutoff & Hallucination",
            "PII & Access Control"
          ]
        }
      ]
    }
  ],
  "units": {
    "NB01": {
      "id": "NB01",
      "mantra": "NotebookLM là hệ thống RAG 0đ xịn nhất của Google — chỉ nói dựa trên tài liệu BẠN nạp, có trích dẫn [1][2] tận dòng!",
      "tldr": [
        "Chatbot thường (Gemini/ChatGPT) trả lời bằng trí nhớ rộng khắp Internet nên dễ bịa (Hallucination); NotebookLM (Gemini Notebook) đóng khung 100% trong đúng nguồn bạn nạp vào — có nút số [1][2] bấm nhảy tới đúng đoạn gốc.",
        "Khai thác trọn 5 vũ khí trong bảng Studio của NotebookLM: Audio Overview (Podcast 2 MC tiếng Việt có chế độ 'Join' nhảy vào hỏi trực tiếp!), Mind Map bấm bung từng nhánh, Study Guide, FAQ/Briefing Doc và nút Sync làm mới nguồn Google Docs chỉ 1 chạm.",
        "Quy hoạch Sổ Notebook khoa học (0 biến thành bãi rác 50 nguồn tạp nham): 1 Sổ = 1 Mảng chuyên sâu (khớp đúng 8 Mảng M01..M08 của Học Viện hoặc từng khối lớp L6–L9)."
      ],
      "sections": [
        {
          "heading": "1. Vì sao NotebookLM là 'Báu vật' cho người Non-Tech & Giáo viên?",
          "body": "Ở Bài K33 bạn biết muốn tự dựng 1 hệ thống RAG (Chunking + Embeddings + Vector DB + Rerank) phải viết khá nhiều code và nuôi server. Google đã xây sẵn toàn bộ hệ thống RAG đó MIỄN PHÍ trong **NotebookLM** (`notebooklm.google.com`)!\n\n• Nạp được tối đa 50 nguồn/sổ (gói Pro tới 300 nguồn/sổ): PDF sách, Google Docs, Google Slides, link Website, link YouTube (tự đọc phụ đề!), file âm thanh MP3, hoặc văn bản dán trực tiếp.\n• **Cơ chế Grounded (Bám nguồn 100%):** Nếu bạn nạp đúng 3 file giáo án Lớp 9 rồi hỏi điều không có trong đó, NotebookLM nói thẳng *'Các nguồn hiện tại không đề cập'* thay vì tự chém gió!"
        },
        {
          "heading": "2. Năm Vũ Khí Studio Ít Người Khai Thác Hết Trên NotebookLM",
          "body": "1. **🎙️ Audio Overview (Podcast 2 MC + Chế độ Tương tác):** Biến 1 cuốn sách khó hay 20 trang tài liệu Vibe Code thành tập Podcast 10–15 phút 2 người trò chuyện siêu tự nhiên bằng tiếng Việt để nghe khi chạy xe máy hoặc nghỉ mắt! Nhớ bấm nút **Customize** dặn trước: *'Giải thích kiểu bình dân cho người không biết code, tập trung vào ví dụ thực tế và lỗi hay gặp!'*.\n2. **🗺️ Mind Map tương tác:** Vẽ tức thì sơ đồ cây toàn bộ cuốn sách — bấm vào bất kỳ nhánh nào, NotebookLM tự đặt câu hỏi đào sâu đúng nhánh đó!\n3. **📝 Study Guide & Briefing Doc:** Tự xuất bảng thuật ngữ, câu hỏi ôn tập và tóm tắt cốt lõi trong 10 giây.\n4. **☑️ Chọn lọc nguồn cục bộ (Source Checkboxes):** Trong 1 sổ có 20 file, bạn có thể bỏ tick 18 file, **chỉ tick đúng 2 file** để ép NotebookLM so sánh trực tiếp 2 cuốn sách đó với nhau!\n5. **🔄 Đồng bộ Google Docs 1 chạm:** Nếu nạp nguồn dạng **Google Docs** (thay vì upload PDF chết), mỗi lần bạn sửa file Google Docs trên Drive chỉ cần mở nguồn đó trong NotebookLM bấm **Click to sync with Google Drive** là cập nhật ngay!"
        },
        {
          "heading": "3. Quy Hoạch Sổ Notebook Chống Loãng (Đúng Chuẩn 8 Mảng Của Học Viện)",
          "body": "❌ **Sai lầm hay gặp:** Tạo duy nhất 1 sổ tên *'Tất cả tài liệu'* rồi nhồi chung 50 PDF (vừa Vibe Code, vừa Tiếng Anh Lớp 6, vừa sách Nuôi dạy con) -> khi hỏi, các nguồn đá nhau làm câu trả lời loãng!\n✅ **Quy hoạch chuẩn:** Chia sổ gọn theo đúng 2 thế giới:\n- Nhóm Công nghệ: Tạo sổ theo từng Mảng nóng bạn đang học (VD: `HV-M04 AI Agents & MCP`, `HV-M06 Bảo mật & Debug`).\n- Nhóm Giảng dạy: `TA-L6 Global Success`, `TA-L9 & Ôn Thi TS10` (mỗi sổ chỉ chứa đúng SGK, ma trận đề Sở và bộ chú giải chuẩn của khối đó!)."
        }
      ],
      "geminiBridge": "• Trên hệ của bạn: **Học Viện + VAM Pro** là nơi lưu trữ & quản trị cấu trúc, còn **NotebookLM** là Gia sư Âm thanh & Phòng Đọc Sâu 0 ảo giác!\n• Quy trình dùng ngay hôm nay: Vào Tab 5 (Học Viện) bấm **`📓 Xuất NotebookLM (Drive)`** → nạp file đó vào 1 Sổ NotebookLM → bấm **Audio Overview (Customize tiếng Việt)** để nghe ôn lại toàn bộ 76 Thuật ngữ Kép khi rảnh!",
      "fomoNote": "Không cần mua bất kỳ app tóm tắt PDF/YouTube trả phí nào bên ngoài — gói Google AI Pro đã mở hạn mức cực cao cho NotebookLM (tới 300 nguồn/sổ & nhiều lượt Audio Overview mỗi ngày).",
      "prompts": [
        {
          "title": "Prompt Customize Audio Overview Cho NotebookLM (Giọng Dễ Hiểu Thực Chiến)",
          "tier": "A",
          "body": "Hãy tạo cuộc trò chuyện bằng tiếng Việt tự nhiên, giải thích cho người không có nền tảng lập trình (non-tech). Tập trung vào: (1) 3 nguyên lý cốt lõi dễ nhớ nhất bằng ví von đời thường; (2) 3 sai lầm chết người hay gặp và cách tránh; (3) Kết thúc bằng 3 hành động cụ thể làm được ngay hôm nay. Không đọc lý thuyết khô khan."
        },
        {
          "title": "So Sánh 2 Nguồn Đang Tick Trong NotebookLM (Giống · Khác · Nên Chọn Gì)",
          "tier": "A",
          "body": "Chỉ dựa trên đúng các nguồn tôi đang tích chọn, hãy lập bảng so sánh 3 cột (Giống nhau / Khác nhau / Điểm bổ sung giá trị nhất của từng nguồn). Mọi ý đều ghi rõ số trích dẫn [1][2] để tôi kiểm chứng nguồn gốc."
        }
      ],
      "improves": [
        {
          "title": "Thiết lập bộ Sổ NotebookLM chuẩn theo Mảng (`HV-VibeCode` & `TA-L6..L9`) kết nối nguồn Google Docs",
          "apps": [
            "VAM",
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Tách rõ từng Sổ NotebookLM theo đúng chủ đề, ưu tiên nạp nguồn qua Google Docs để bấm Sync 1 chạm thay vì upload lại file rời mỗi khi cập nhật ghi chú.",
          "fileHint": "notebooklm.google.com & Drive/XUAT_NOTEBOOKLM/",
          "noGo": "Không trộn chung tài liệu công nghệ với giáo án lớp học hay tài liệu gia đình vào cùng 1 Sổ NotebookLM.",
          "testCheck": "Tạo 1 Sổ `HV-Solo-Architect`, nạp file xuất từ Học Viện và tạo thành công 1 Mind Map + 1 Audio Overview tiếng Việt.",
          "lockRule": "1 Sổ NotebookLM = 1 chủ đề/khối lớp duy nhất; ưu tiên nguồn Google Docs để đồng bộ 1 chạm."
        }
      ],
      "quiz": [
        {
          "q": "Điểm khác biệt quan trọng nhất giúp **NotebookLM** ít bịa thông tin (Hallucination) hơn hẳn khung chat AI thông thường là gì?",
          "options": [
            "A. Nó chỉ trả lời dựa trên đúng tập nguồn tài liệu bạn đã nạp vào sổ (Grounded RAG) và gắn số trích dẫn `[1][2]` trỏ tận đoạn gốc để bạn tự kiểm chứng",
            "B. Nó dùng mạng Internet nhanh hơn",
            "C. Nó tự viết lại sách mới",
            "D. Nó không cho phép đặt câu hỏi dài"
          ],
          "ans": 0,
          "explain": "Cơ chế Grounded RAG khóa AI trong ranh giới tài liệu thật bạn cung cấp — biến nó thành gia sư đáng tin cậy nhất!"
        },
        {
          "q": "Trong 1 Sổ NotebookLM đang chứa 15 cuốn sách, làm thế nào để bạn ép nó CHỈ so sánh đúng 2 cuốn A và B mà không bị 13 cuốn kia làm nhiễu?",
          "options": [
            "A. Xóa vĩnh viễn 13 cuốn kia đi",
            "B. Bỏ tích ở cột Nguồn (Sources) bên trái, CHỈ để dấu tích xanh ở đúng 2 cuốn A và B rồi mới đặt câu hỏi so sánh!",
            "C. Tạo tài khoản Google mới",
            "D. Không có cách nào"
          ],
          "ans": 1,
          "explain": "Bộ checkbox chọn nguồn cục bộ cực kỳ lợi hại cho việc đối chiếu sắc nét 2–3 tài liệu trong cùng một Sổ!"
        },
        {
          "q": "Vì sao khi kết nối dữ liệu từ Học Viện sang NotebookLM, ta nên ưu tiên xuất thành **Google Docs** trên Drive thay vì upload file `.txt`/`.pdf` tĩnh từ máy tính?",
          "options": [
            "A. Vì nguồn Google Docs có nút **Sync (Làm mới)** 1 chạm ngay trong NotebookLM — mỗi khi bạn cập nhật ghi chú mới vào Google Docs, bấm Sync là NotebookLM cập nhật theo không cần xóa đi up lại!",
            "B. Vì NotebookLM không đọc được file `.txt`",
            "C. Vì file PDF nặng hơn 100GB",
            "D. Vì Google Docs có màu đẹp hơn"
          ],
          "ans": 0,
          "explain": "Đó là cầu nối tự động hóa sạch sẽ nhất giữa Google Drive của Học Viện và NotebookLM!"
        },
        {
          "q": "Muốn bản Podcast **Audio Overview** của NotebookLM nói bằng tiếng Việt dễ hiểu, tập trung vào ví von thực chiến thay vì đọc lan man, bạn phải bấm nút nào trước khi tạo?",
          "options": [
            "A. Bấm Generate thẳng không chỉnh gì",
            "B. Bấm nút **Customize** và dán lời dặn rõ ngôn ngữ tiếng Việt, đối tượng người nghe và 3 trọng tâm cần nhấn mạnh",
            "C. Tắt loa máy tính",
            "D. Đổi tên file PDF sang tiếng Anh"
          ],
          "ans": 1,
          "explain": "Nút Customize giúp bạn 'đạo diễn' trực tiếp 2 MC của NotebookLM nói đúng trọng tâm bạn muốn học!"
        }
      ]
    },
    "NB02": {
      "id": "NB02",
      "mantra": "NotebookLM lo ĐÚNG KIẾN THỨC (0 bịa) → Gemini Canvas / Antigravity lo GIAO DIỆN WEB → Vercel / Học Viện lo LÊN SÓNG 24/7!",
      "tldr": [
        "Sự thật kỹ thuật rõ ràng: NotebookLM KHÔNG tự host website công khai có tên miền riêng, mà đóng vai trò 'Nhà máy chưng cất dữ liệu sạch 0 ảo giác' (Mắt xích 1).",
        "Quy trình cầm tay chỉ việc **3 Bước A–Z (0% code)** để biến bất kỳ bộ PDF/Giáo án nào thành **Website Ôn Bài Tương Tác** (Flashcard lật thẻ, Quiz chấm điểm, Bảng tóm tắt, Đẹp trên điện thoại 2GB RAM): Bước 1 Ép NotebookLM xuất gói Dữ liệu chuẩn → Bước 2 Dán sang Gemini Canvas (ra web trong 30 giây!) hoặc Antigravity (bản Production) → Bước 3 Đẩy lên Vercel hoặc nạp thẳng vào Học Viện / S16.",
        "Tránh bẫy 'hàng chục web rời rạc khó quản lý': bài ôn nhỏ lẻ gửi học sinh dùng nhanh -> Gemini Canvas / Vercel 1 file; tri thức học lâu dài của bạn -> nạp thẳng làm 1 bài/chuyên đề bên trong chính Học Viện!"
      ],
      "sections": [
        {
          "heading": "1. Dây Chuyền 3 Mắt Xích Tạo Website Học Liệu Từ NotebookLM (0% Code, 0% Ảo Giác)",
          "body": "Tại sao nhiều người dán thẳng PDF vào ChatGPT/Gemini bảo 'làm web ôn bài' lại hay bị AI **bịa đáp án sai** hoặc **bỏ sót 50% bài**? Vì AI phải vừa đọc file dài vừa lo viết code HTML/CSS nên bị quá tải Context!\nGiải pháp tách 2 não cực chuẩn:\n• **Mắt xích 1 — NotebookLM (Chốt 100% Dữ Liệu Sạch):** Nạp đúng 1–5 file nguồn (VD: 1 Unit SGK Tiếng Anh hoặc 1 cuốn sách ngắn) → Dán Prompt Khóa Cấu Trúc bên dưới ép NotebookLM xuất ra **1 gói nội dung sạch 100% bám nguồn** (Tóm tắt + Bảng so sánh + 15 Flashcards + 10 câu Quiz kèm giải thích có trích dẫn).\n• **Mắt xích 2 — Đúc Giao Diện Web (2 đường chọn theo nhu cầu):**\n  - **Đường Nhanh 30 Giây (Gemini Canvas):** Mở Gemini App -> bật chế độ **Canvas** -> dán gói dữ liệu từ NotebookLM + dán Prompt Đúc Web 1 File bên dưới -> 30 giây sau xem và bấm thử trực tiếp web Flashcard/Quiz ngay cạnh màn hình -> bấm tải file `.html`!\n  - **Đường Bền Vững Production (Google Antigravity):** Mở thư mục khuôn đúc trên `C:\\Dev\\` -> đưa gói dữ liệu cho Antigravity -> đúc chuẩn Mobile 2GB RAM, lưu tiến độ LocalStorage/Drive, có Git & QA Gate!\n• **Mắt xích 3 — Lên Sóng Chia Sẻ Link:** Đẩy lên Vercel (hoặc Netlify kéo-thả 10 giây) để lấy link gửi Zalo — HOẶC nạp thẳng vào Học Viện / S16 để gom chung 1 mối!"
        },
        {
          "heading": "2. Cầm Tay Chỉ Việc 5 Bước Thực Hành Ngay Hôm Nay (Mất 10 Phút)",
          "body": "1. **Bước 1 (2 phút):** Mở `notebooklm.google.com` → Tạo sổ mới → Nạp 1 file PDF bài học bạn muốn biến thành web ôn bài.\n2. **Bước 2 (2 phút):** Copy **Prompt 1 (Ép NotebookLM xuất gói học liệu chuẩn)** bên dưới dán vào NotebookLM → Chờ 15 giây → Soát lướt 100% đáp án & trích dẫn `[1][2]` thấy chuẩn xác → Bấm Copy toàn bộ câu trả lời.\n3. **Bước 3 (2 phút):** Mở `gemini.google.com` → Chọn nút **Canvas** dưới khung nhập → Dán **Prompt 2 (Đúc Web Ôn Bài 1 File Mobile 2GB RAM)** kèm dữ liệu vừa copy ở Bước 2.\n4. **Bước 4 (2 phút):** Bấm thử ngay trên khung Preview bên phải: lật Flashcard, bấm làm thử Quiz xem có tính đúng điểm & hiện giải thích không; thu nhỏ khung kiểm tra trên màn hình điện thoại.\n5. **Bước 5 (2 phút):** Bấm xuất/tải file `index.html` → Kéo thả lên Netlify Drop (`app.netlify.com/drop`) hoặc đẩy GitHub/Vercel là có ngay đường link thật gửi cho học sinh ôn bài trong 10 giây!"
        },
        {
          "heading": "3. Khi Nào Tạo Web Rời vs Khi Nào Nạp Thẳng Vào Học Viện / S16?",
          "body": "• **Tạo Web 1 File qua Gemini Canvas:** Tuyệt vời cho **phiếu ôn tập chuyên đề nhanh** gửi tặng đồng nghiệp/học sinh (VD: *'Web 5 phút ôn Phát âm đuôi -ed/-s'*), không cần đăng nhập, xem xong là xong.\n• **Nạp vào S16 Trả Bài:** Mọi bài luyện tập có chấm điểm, cộng Vàng, theo dõi 4 khối L6–L9 và báo phụ huynh PHẢI đưa về S16 (tránh phát tán học sinh sang 20 link khác nhau!).\n• **Nạp vào Học Viện Solo Architect:** Mọi kiến thức tự học công nghệ/Vibe Code/AI của riêng bạn PHẢI gom về Học Viện qua nút `📥 Nạp Bài` để đồng bộ Drive & so sánh trong 24 Cụm A–Z!"
        }
      ],
      "geminiBridge": "• Cả 3 mắt xích (**NotebookLM → Gemini Canvas / Antigravity → Vercel**) đều nằm trọn trong **1 gói Google AI Pro** duy nhất của bạn — chi phí phát sinh đúng **0 đồng**!\n• Đặc biệt: Khi dùng Gemini Canvas để đúc Web Ôn Bài cho học sinh, LUÔN kẹp 3 câu khóa từ `GEMINI.md` của bạn: *'100% file HTML đơn giản nhẹ 2GB RAM, 0 `backdrop-filter`, chỉ xưng thầy/bạn cấm gọi bé!'*.",
      "fomoNote": "Đừng tin quảng cáo 'NotebookLM tự bấm 1 nút ra App SaaS kiếm tiền' — hãy hiểu đúng dây chuyền 3 mắt xích (NotebookLM khóa sự thật + Canvas/Antigravity đúc vỏ + Vercel/S16 vận hành) để làm chủ 100% không bị hụt hẫng!",
      "prompts": [
        {
          "title": "Prompt 1 (Dán Vào NotebookLM): Xuất Gói Dữ Liệu Học Liệu Sạch 0 Ảo Giác",
          "tier": "A",
          "body": "Chỉ dựa trên 100% các nguồn tôi đang tích chọn (tuyệt đối không tự bịa kiến thức ngoài nguồn), hãy tổng hợp gói dữ liệu để tôi dựng Web Ôn Bài gồm đúng 4 phần:\n1. Tóm tắt cốt lõi (5 gạch đầu dòng dễ hiểu kèm trích dẫn [1][2]).\n2. Bảng hệ thống hóa / so sánh các điểm dễ nhầm lẫn.\n3. 12 thẻ Flashcard (Mặt trước: Câu hỏi/Thuật ngữ | Mặt sau: Đáp án ngắn + Ví dụ thật trong nguồn).\n4. 10 câu Trắc nghiệm 4 lựa chọn A/B/C/D (đánh dấu rõ Đáp án đúng + 1 câu Giải thích vì sao đúng và bẫy ở đâu)."
        },
        {
          "title": "Prompt 2 (Dán Vào Gemini Canvas): Đúc Thành Website Ôn Bài Tương Tác 1 File Nhẹ 2GB RAM",
          "tier": "S",
          "body": "Hãy dùng Dữ Liệu Chuẩn Nguồn bên dưới để dựng 1 Website Ôn Bài tương tác hoàn chỉnh trong DUY NHẤT 1 file `index.html` (HTML/CSS/JS thuần, không dùng thư viện nặng, 0 `backdrop-filter`, tối ưu điện thoại 2GB RAM, 100% tiếng Việt, xưng 'thầy/bạn' cấm gọi 'bé'):\n- 3 Tab gọn gàng: (1) Tóm tắt & Bảng dễ nhớ · (2) Lật thẻ Flashcard (có nút Đã nhớ / Học lại) · (3) Làm Quiz chấm điểm tức thì (tô Xanh/Đỏ + hiện Giải thích).\n- Giao diện độ tương phản cao, nút bấm ngón cái to rõ trên màn 360px, lưu tiến độ tạm bằng localStorage.\n\n[DÁN GÓI DỮ LIỆU TỪ NOTEBOOKLM VÀO ĐÂY]"
        }
      ],
      "improves": [
        {
          "title": "Đóng gói sẵn Dây chuyền 3 mắt xích `NotebookLM → Gemini Canvas → Link Ôn Bài` cho các chuyên đề ôn thi nhanh",
          "apps": [
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Biến bất kỳ bộ PDF giáo án hay chương sách nào thành Website Flashcard + Quiz tương tác 0 ảo giác chỉ trong 10 phút không cần gõ 1 dòng code, luôn bám chặt tiêu chuẩn nhẹ 2GB RAM và xưng hô 'thầy/bạn'.",
          "fileHint": "Kho Lệnh Tab 3B & Học Viện NB02",
          "noGo": "Không quên soát nhanh đáp án trước khi phát cho học sinh; không dùng hiệu ứng mờ nặng làm lag điện thoại yếu.",
          "testCheck": "Thực hành trọn 5 bước trên 1 bài PDF nhỏ -> ra 1 file `index.html` chạy mượt trên điện thoại 360px với 100% đáp án khớp tài liệu gốc.",
          "lockRule": "Luôn dùng NotebookLM làm nguồn chốt sự thật trước khi đưa sang Gemini Canvas/Antigravity dựng Web học liệu."
        }
      ],
      "quiz": [
        {
          "q": "Trong dây chuyền 3 mắt xích biến tài liệu thành Website Ôn Bài (`NotebookLM → Gemini Canvas / Antigravity → Vercel`), vai trò cốt lõi của **NotebookLM** là gì?",
          "options": [
            "A. Làm máy chủ hosting chạy tên miền `.com`",
            "B. Đóng vai trò lõi RAG 0 ảo giác: trích xuất tóm tắt, Flashcard, Quiz bám 100% tài liệu gốc có trích dẫn trước khi chuyển sang bước dựng giao diện Web",
            "C. Thay thế hoàn toàn Google Drive",
            "D. Vẽ ảnh hoạt hình 3D"
          ],
          "ans": 1,
          "explain": "Tách khâu 'Chốt kiến thức đúng' (NotebookLM) khỏi khâu 'Vẽ giao diện đẹp' (Gemini Canvas/Antigravity) giúp đầu ra vừa chuẩn xác vừa đẹp mượt!"
        },
        {
          "q": "Vì sao khi dùng Gemini Canvas đúc Web Ôn Bài 1 file cho học sinh lớp 6–9, ta nên kẹp thêm yêu cầu 'HTML/CSS/JS thuần, 0 `backdrop-filter`, nút bấm to 360px'?",
          "options": [
            "A. Để trang web mở tức thì <1 giây trên điện thoại học sinh 2GB RAM mạng 4G yếu mà không bị giật lag hay vỡ nút",
            "B. Vì Gemini Canvas không biết viết CSS",
            "C. Để ẩn bớt câu hỏi",
            "D. Vì iPhone không mở được web"
          ],
          "ans": 0,
          "explain": "Luôn giữ kỷ luật phần cứng 2GB RAM của học sinh ngay cả khi tạo web nhanh bằng Gemini Canvas!"
        },
        {
          "q": "Khi nào bạn nên tạo 1 trang web 1 file nhanh bằng Gemini Canvas, và khi nào nên đưa bài học vào thẳng **S16 Trả Bài**?",
          "options": [
            "A. Mọi bài học hằng tuần đều tạo 50 link web rời rạc cho học sinh tự lưu",
            "B. Web 1 file Canvas dùng cho phiếu ôn nhanh tặng thêm/demo không cần đăng nhập; còn bài tập chính thức cần chấm điểm, cộng Vàng, theo dõi 4 khối & báo phụ huynh PHẢI đưa vào S16!",
            "C. Xóa bỏ S16 chuyển hết sang Canvas",
            "D. Không dùng cái nào cả"
          ],
          "ans": 1,
          "explain": "Giữ S16 làm trung tâm học tập chính (SSOT), dùng Canvas như vũ khí bổ trợ nhanh khi cần!"
        },
        {
          "q": "Bước nào trong 5 bước thực hành `NB02` đảm bảo 100% học sinh không học nhầm đáp án sai?",
          "options": [
            "A. Bỏ qua không đọc, copy thẳng sang Canvas",
            "B. Bước 2: Sau khi NotebookLM xuất bộ Quiz + trích dẫn `[1][2]`, thầy soát lướt nhanh 60 giây xác nhận 10/10 đáp án chuẩn nguồn rồi mới dán sang đúc Web!",
            "C. Tắt hiển thị giải thích trên Web",
            "D. Đổi màu nền tối"
          ],
          "ans": 1,
          "explain": "Human-in-the-loop 60 giây trên dữ liệu đã gắn trích dẫn là bước chốt chất lượng sư phạm không thể thay thế!"
        }
      ]
    },
    "NB03": {
      "id": "NB03",
      "mantra": "Khép vòng 2 chiều: Học Viện xuất Google Docs → NotebookLM Sync 1 chạm; NotebookLM xuất JSON chuẩn → Nạp ngược vào Học Viện trong 5 giây!",
      "tldr": [
        "Giải quyết nỗi khổ 'học ở 1 nơi, ghi chú ở 1 nơi, NotebookLM lạc hậu bản cũ': thiết lập vòng lặp tự động hóa 2 chiều giữa **Học Viện ↔ Google Drive ↔ NotebookLM ↔ VAM Pro**.",
        "Chiều đi (Học Viện → NotebookLM): Dùng nút Xuất NotebookLM theo từng Mảng (`M01..M08`) hoặc từng Cuốn Sách (tự lưu thẳng Google Docs trên Drive ở `V3-C`) -> mở NotebookLM bấm **Sync** 1 chạm là Podcast & Gia sư cập nhật đủ cả Sổ tay Cụm + Prompt bạn mới tinh chỉnh!",
        "Chiều về (NotebookLM → Học Viện): Cài sẵn **Khuôn Lệnh Ép NotebookLM Xuất Chuẩn JSON Unit** -> dán vào nút **`📥 Nạp Bài`** trên Tab 1 của Học Viện -> tự động có thêm bài học mới hoàn chỉnh kèm 4 câu Quiz mà 0 cần động 1 dòng code!"
      ],
      "sections": [
        {
          "heading": "1. Sơ Đồ Vòng Lặp Tri Thức 2 Chiều (Không Copy-Paste Thủ Công Nhiều Lần)",
          "body": "Thay vì quản lý 4 hòn đảo rời rạc:\n• **VAM Pro** (Bể lọc thô 4.660 bài FB/YT) ──► Lọc theo `#Tag` / `⭐ Ghim` đẩy nguồn sạch vào Google Drive.\n• **NotebookLM** (Phòng nghiền ngẫm & Audio) ──► Nạp Google Docs từ Drive + PDF gốc → bạn vừa nghe Podcast vừa đặt câu hỏi đào sâu.\n• **Chiều Về (NotebookLM → Học Viện):** Khi chắt lọc được 1 chuyên đề cực hay từ 3–5 tài liệu trong NotebookLM, bạn dán **Prompt Xuất JSON Chuẩn Học Viện** bên dưới → nhận 1 khối JSON sạch → mở Học Viện bấm **`📥 Nạp Bài`** dán vào là xong!\n• **Chiều Đi (Học Viện → Drive → NotebookLM):** Sau 1 tuần bạn học, ghi thêm Sổ tay Cụm (`Cluster Notes`) và chỉnh sửa Prompt trong Học Viện -> bấm nút **`📓 Xuất NotebookLM`** → Google Docs trên Drive tự cập nhật → vào NotebookLM bấm **Sync** 1 cái là Gia sư thuộc nằm lòng cả ghi chú mới của bạn!"
        },
        {
          "heading": "2. Quy Trình Cầm Tay Nạp Ngược 1 Bài Từ NotebookLM Vào Học Viện (60 Giây)",
          "body": "1. Trong Sổ NotebookLM (đã tích đúng 1–3 nguồn sách/PDF bạn muốn biến thành bài học), dán **Prompt 1 bên dưới** (đã khóa đúng tên trường JSON của Học Viện: `id`, `tldr`, `eli6`, `flow`, `prompts`, `improves`, `quiz`).\n2. NotebookLM trả về 1 khối JSON sạch bám sát 100% tài liệu gốc.\n3. Copy khối JSON đó → Mở **Học Viện** → Tab 1 bấm nút **`📥 Nạp Bài`** → Dán vào → Bấm **`📥 Nạp Ngay`**!\n4. Bài học mới lập tức hiện lên đầy đủ khung Tóm tắt 30s, Giải thích 6 tuổi, Sơ đồ 4 bước, Lệnh AI, Thẻ Improve lưu Kho Gom và 4 câu Quiz tương tác!"
        },
        {
          "heading": "3. Mẹo Quản Lý Nguồn Google Drive Không Bao Giờ Trùng Lặp",
          "body": "• **1 File Google Doc Cố Định = 1 Mảng (`M01..M08`):** Không tạo ra `M01_v1`, `M01_v2`, `M01_v3` rời rạc! Backend GAS của Học Viện ghi đè cập nhật thẳng vào đúng ID file Google Doc đó -> NotebookLM giữ nguyên 1 nguồn duy nhất, chỉ cần bấm nút Sync là tự hút bản mới nhất!\n• **Đặt tên rõ theo tiền tố:** `NLM_M04_AI_AGENTS.gdoc`, `NLM_BOOK_KHOA36.gdoc` giúp bạn nhìn trong thư mục `XUAT_NOTEBOOKLM/` nhận ra ngay trong 1 giây."
        }
      ],
      "geminiBridge": "• Sự kết hợp **Học Viện (Bộ Khung & Ghi Chú Cấu Trúc)** + **Google Drive (Kho Nguồn SSOT)** + **NotebookLM (Podcast & Hỏi Đáp Đa Nguồn)** tạo thành một vòng lặp khép kín hoàn toàn miễn phí trên đúng 1 tài khoản Google!\n• Ở bản `V3-C` kế tiếp, nút **`📓 Xuất NotebookLM`** sẽ được nâng cấp xuất riêng theo từng Mảng `M01..M08` và tự tạo file Google Docs sống để bạn bấm Sync 1 chạm.",
      "fomoNote": "Một lợi ích lớn của cầu nối này: bạn hoàn toàn KHÔNG cần cài thêm Notion, Obsidian hay dịch vụ đồng bộ trung gian trả phí (Zapier/Make) — Google Apps Script + Drive + NotebookLM đã nối thông tự nhiên với nhau!",
      "prompts": [
        {
          "title": "Prompt Ép NotebookLM Xuất 1 Khối JSON Nạp Thẳng Vào Nút `📥 Nạp Bài` Của Học Viện",
          "tier": "A",
          "body": "Chỉ dựa trên các nguồn tôi đang tích chọn, hãy tổng hợp chủ đề [TEN_CHU_DE] thành DUY NHẤT 1 khối JSON hợp lệ (100% tiếng Việt, không thêm lời bình ngoài JSON) theo đúng cấu trúc sau để tôi nạp thẳng vào ứng dụng Học Viện:\n{\n  \"id\": \"CUSTOM_01\",\n  \"mantra\": \"1 câu khẩu quyết đắt giá nhất\",\n  \"tldr\": [\"Ý chính 1\", \"Ý chính 2\", \"Ý chính 3\"],\n  \"eli6\": \"Giải thích bản chất bằng ví von kiểu bé 6 tuổi + giữ nguyên thuật ngữ gốc tiếng Anh\",\n  \"flow\": [\"Bước 1\", \"Bước 2\", \"Bước 3\", \"Bước 4\"],\n  \"prompts\": [{\"title\": \"Tên lệnh mẫu\", \"tier\": \"S+\", \"body\": \"Nội dung lệnh áp dụng ngay\"}],\n  \"improves\": [{\"title\": \"Điểm áp dụng ngay\", \"apps\": [\"NEW_APP\"], \"impact\": \"P1\", \"detail\": \"Mô tả cụ thể\", \"lockRule\": \"1 câu luật khóa cứng\"}],\n  \"quiz\": [{\"q\": \"Câu hỏi tình huống thật?\", \"options\": [\"A...\", \"B...\", \"C...\", \"D...\"], \"ans\": 0, \"explain\": \"Giải thích ngắn gọn chuẩn nguồn\"}]\n}"
        }
      ],
      "improves": [
        {
          "title": "Dùng duy nhất 1 ID Google Doc cố định cho mỗi Mảng trong `XUAT_NOTEBOOKLM/` để Sync 1 chạm",
          "apps": [
            "VAM",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Áp dụng nguyên tắc SSOT cho cầu nối Học Viện ↔ NotebookLM: cập nhật nội dung vào đúng file Google Doc cũ thay vì đẻ file mới mỗi ngày, giúp giữ nguyên Sổ NotebookLM và chỉ cần bấm Sync.",
          "fileHint": "Drive/01_KIEN_THUC/XUAT_NOTEBOOKLM/ & V3-C GAS",
          "noGo": "Không tạo trùng nhiều file `v1`, `v2`, `v3` cùng 1 mảng khiến NotebookLM đọc phải dữ liệu cũ mâu thuẫn bản mới.",
          "testCheck": "Thử cập nhật 1 ghi chú trong Học Viện -> xuất Google Doc -> vào NotebookLM bấm Sync -> hỏi lại thấy NotebookLM đọc đúng ghi chú mới!",
          "lockRule": "Mọi nguồn xuất sang NotebookLM dùng 1 file Google Doc cố định theo Mảng/Sách để đồng bộ 1 chạm."
        }
      ],
      "quiz": [
        {
          "q": "Vì sao khi thiết kế luồng xuất dữ liệu từ Học Viện sang thư mục `XUAT_NOTEBOOKLM/` trên Drive, ta nên ghi đè cập nhật vào **ĐÚNG 1 file Google Doc cố định** thay vì mỗi hôm tạo 1 file mới kèm ngày tháng?",
          "options": [
            "A. Để giữ nguyên liên kết nguồn trong NotebookLM — bạn chỉ cần bấm 1 nút Sync là toàn bộ ghi chú mới tự cập nhật, không bị trùng dữ liệu cũ và không phải xóa tay!",
            "B. Vì Google Drive chỉ cho tạo 1 file",
            "C. Vì tên file có ngày tháng bị lỗi",
            "D. Cho khó sao lưu"
          ],
          "ans": 0,
          "explain": "1 nguồn Google Doc cố định (SSOT) là bí quyết tự động hóa sạch nhất khi kết hợp GAS với NotebookLM!"
        },
        {
          "q": "Để đưa nhanh 1 chủ đề chưng cất từ NotebookLM quay ngược về đọc & làm Quiz ngay trong Học Viện (không cần viết code), bạn dùng nút nào trên Tab 1?",
          "options": [
            "A. Nút xóa toàn bộ dữ liệu",
            "B. Copy khối JSON theo khuôn chuẩn từ NotebookLM rồi dán vào nút **`📥 Nạp Bài`** (Nạp Unit Nhanh) trên Tab 1!",
            "C. Phải gửi email cho GitHub",
            "D. Phải cài lại Windows"
          ],
          "ans": 1,
          "explain": "Vòng lặp 2 chiều giúp bạn vừa xuất tri thức ra nghe Podcast, vừa nạp tinh hoa mới quay về App tức thì!"
        },
        {
          "q": "Trong hệ sinh thái 4 công cụ (**VAM Pro · Google Drive · NotebookLM · Học Viện**), vai trò của **VAM Pro** trong chuỗi tự động hóa tri thức là gì?",
          "options": [
            "A. Thay thế hoàn toàn Google Apps Script",
            "B. Bể thu hoạch & lọc sơ bộ ban đầu (phân loại hàng ngàn video YouTube & bài Facebook theo Lĩnh vực, `#Tag` và `⭐ Ghim`) để chỉ đẩy tinh hoa sạch vào Drive/NotebookLM/Học Viện!",
            "C. Làm trang bán hàng SePay",
            "D. Chỉnh sửa video TikTok"
          ],
          "ans": 1,
          "explain": "Đúng người đúng việc: VAM lọc thô số lượng lớn → Drive giữ nguồn SSOT → NotebookLM đào sâu/Podcast → Học Viện hệ thống hóa & biến thành Quy trình hành động!"
        },
        {
          "q": "Nếu khối JSON mà NotebookLM sinh ra lỡ có thêm dòng chữ chào hỏi `'Dưới đây là JSON của bạn:'` ở đầu, chuyện gì xảy ra khi dán vào nút `📥 Nạp Bài`?",
          "options": [
            "A. Máy tự bỏ qua mọi chữ thừa",
            "B. `JSON.parse()` sẽ báo lỗi cú pháp — bạn chỉ cần copy đúng từ dấu `{` mở đầu đến dấu `}` kết thúc (hoặc dặn kỹ trong prompt: 'Chỉ xuất duy nhất JSON, không lời bình')!",
            "C. Web bị sập vĩnh viễn",
            "D. Dữ liệu Drive bị xóa"
          ],
          "ans": 1,
          "explain": "Luôn copy trọn khối từ `{` đến `}` và giữ prompt yêu cầu không kèm chữ giải thích thừa ngoài JSON!"
        }
      ]
    },
    "NB04": {
      "id": "NB04",
      "mantra": "NotebookLM giúp thầy nhân bản chất lượng dạy Tiếng Anh chuẩn SGK 100% — nhưng tuyệt đối tránh nạp PDF scan ảnh rỗng chữ & PII học sinh!",
      "tldr": [
        "3 ứng dụng 'ăn tiền' nhất của NotebookLM cho công việc dạy Tiếng Anh (Lớp 6–9 Global Success & Ôn thi TS10): (1) Nạp đúng SGK + Ma trận đề Sở → sinh bộ câu hỏi bẫy Phát âm/Trọng âm/Word Form bám sát 100% không lệch chương trình; (2) Tạo Audio Podcast song ngữ Việt-Anh ôn bài 5 phút cho học sinh nghe trước khi đi ngủ; (3) Tra cứu nhanh toàn bộ từ vựng/ngữ pháp xuyên suốt 4 năm THCS.",
        "Quy trình kết hợp NotebookLM + **Quy chuẩn Plain Text `=>` dán sạch MS Word** của `BAIGIAIDENROI.COM`: chốt kiến thức chuẩn từ NotebookLM rồi lọc sạch dấu `**/*` trước khi dán Word.",
        "Nhận diện và né sạch **5 cạm bẫy kinh điển của NotebookLM**: (1) Nạp PDF chụp ảnh scan chưa OCR (NotebookLM đọc ra 0 chữ hoặc sót bảng biểu!); (2) Nạp nguồn rác/sai kiến thức -> RAG nhân bản cái sai; (3) Quên bảo vệ PII học sinh; (4) Tin tuyệt đối Audio Overview mà không nghe duyệt lại phát âm IPA; (5) Nhồi quá nhiều file trái chủ đề vào 1 Sổ."
      ],
      "sections": [
        {
          "heading": "1. Ba Ứng Dụng Thực Chiến Cho Lớp Học Tiếng Anh L6–L9 & TS10",
          "body": "1. **🎯 Sinh Đề Bẫy Bám Sát 100% SGK Global Success & Đề Sở:** Tạo 1 sổ riêng `TA-TS10-2027` nạp: (a) Danh sách từ vựng Unit 1–12 Lớp 9; (b) 10 đề thi TS10 các năm trước; (c) File ghi chú các lỗi học sinh hay sai. Yêu cầu NotebookLM tạo câu hỏi ngữ pháp/từ vựng/viết lại câu có giải thích bẫy — **100% từ vựng nằm đúng phạm vi học sinh đã học**, không bịa từ bậc C1/C2 quá sức!\n2. **🎧 Tạo Podcast Ôn Bài 5 Phút Nghe Trên Đường:** Dùng Audio Overview (Customize: *'Giọng vui vẻ gần gũi, tóm tắt 5 điểm ngữ pháp trọng tâm Unit 7 Lớp 9 và nhắc 3 lỗi hay mất điểm trong bài kiểm tra 15 phút, đọc chậm rõ từng ví dụ tiếng Anh'*) -> tải file `.wav/.mp3` gửi nhóm lớp cho học sinh nghe trước ngày thi!\n3. **📚 Kho Tra Cứu Xuyên Suốt 4 Năm L6–L9:** Nạp bảng ngữ pháp cả 4 khối vào 1 sổ `TA-THCS-MASTER` -> chỉ cần hỏi *'Câu điều kiện loại 1 & 2 xuất hiện ở chính xác Unit nào của Lớp 6, 7, 8, 9?'* -> trả ra bảng đối chiếu có trích dẫn trong 5 giây!"
        },
        {
          "heading": "2. Năm Cạm Bẫy Kinh Điển Khi Dùng NotebookLM (Và Cách Phòng Tránh)",
          "body": "1. **Bẫy #1 — Nạp PDF Scan chụp bằng điện thoại chưa OCR:** Sách chụp bằng CamScanner dạng ảnh thuần nếu chưa chạy OCR (như `S16 ocr_studio` hoặc bản PDF có lớp chữ) sẽ khiến NotebookLM đọc sót toàn bộ câu có gạch chân `<u>` hoặc bỏ qua bảng biểu! -> **Luôn chạy qua bộ OCR giữ chữ/gạch chân trước khi nạp.**\n2. **Bẫy #2 — Rác đầu vào = Rác đầu ra (Garbage In, Garbage Out):** NotebookLM trung thành tuyệt đối với nguồn bạn nạp — nếu bạn nạp 1 đề trên mạng có đáp án sai, nó sẽ bảo vệ đáp án sai đó cực kỳ tự tin! -> Chỉ nạp nguồn đã kiểm duyệt.\n3. **Bẫy #3 — Bỏ quên quyền riêng tư (PII):** KHÔNG nạp file Excel chứa họ tên đầy đủ + số điện thoại phụ huynh + điểm thật của cả lớp vào Sổ NotebookLM dùng chung!\n4. **Bẫy #4 — Gửi thẳng Audio Overview cho học sinh chưa nghe duyệt:** Giọng AI đôi khi đọc nhầm trọng âm hoặc phiên âm 1–2 từ tiếng Anh hiếm -> Luôn nghe tua nhanh 1 lần trước khi gửi lớp.\n5. **Bẫy #5 — Quên hậu xử lý Plain Text khi dán MS Word:** Câu trả lời từ NotebookLM luôn có dấu `**in đậm**` và số trích dẫn `[1]` -> Khi soạn phiếu phát cho học sinh `BAIGIAIDENROI.COM`, nhớ dán qua bộ lọc Plain Text sạch (`=>`, 0 `**`, bỏ `[1]`)!"
        }
      ],
      "geminiBridge": "• Kết hợp hoàn hảo **3 công cụ của chính bạn**: `S16 ocr_studio` (quét sạch sách giấy CamScanner giữ thẻ `<u>`) ──► `NotebookLM` (chốt kiến thức chuẩn SGK & tạo Podcast ôn bài) ──► `ELT Studio / S16` (biến thành phiếu Word Plain Text chuẩn `BAIGIAIDENROI.COM` và bài tập gamification cho 4 khối)!",
      "fomoNote": "Một lưu ý cực thực tế cho giáo viên: Học sinh rất thích nghe Podcast ôn bài 3–5 phút trước khi thi, nhưng ĐỪNG tạo tập dài 25 phút — luôn dặn rõ trong Customize giữ thời lượng ngắn gọn súc tích dưới 5–7 phút!",
      "prompts": [
        {
          "title": "Sinh Phiếu Ôn Tập Tiếng Anh Chuẩn Nguồn SGK (Sẵn Cho Bộ Lọc Plain Text Word)",
          "tier": "A",
          "body": "Chỉ dựa trên từ vựng và ngữ pháp trong các nguồn SGK tôi đang tích chọn, hãy soạn 10 câu hỏi trắc nghiệm ôn tập (gồm Phát âm, Trọng âm, Ngữ pháp, Chọn từ) theo đúng trình độ học sinh THCS.\nYêu cầu định dạng cực gọn: KHÔNG dùng emoji, dùng mũi tên `=>` cho phần giải thích ngắn gọn (xưng 'thầy/bạn', không gọi 'bé'), cuối mỗi câu chỉ rõ nguồn [1][2] để tôi kiểm chứng nhanh."
        },
        {
          "title": "Kịch Bản Customize Podcast Ôn Bài 5 Phút Cho Học Sinh Lớp 9",
          "tier": "A",
          "body": "Tạo tập Audio ngắn gọn khoảng 5 phút bằng tiếng Việt kết hợp đọc rõ ví dụ tiếng Anh cho học sinh Lớp 9 chuẩn bị kiểm tra. Tập trung vào 3 cấu trúc quan trọng nhất trong nguồn và chỉ rõ 3 cái bẫy hay làm học sinh mất điểm oan. Giọng vui vẻ, tích cực, dễ nhớ."
        }
      ],
      "improves": [
        {
          "title": "Áp dụng quy trình 3 bước `CamScanner -> OCR Studio giữ <u> -> NotebookLM` cho kho sách giáo khoa & đề TS10",
          "apps": [
            "S16",
            "ELT",
            "VAM"
          ],
          "impact": "P1",
          "detail": "Đảm bảo 100% sách giấy/đề chụp nạp vào NotebookLM đều đã qua OCR sạch (không bị mù chữ hay mất gạch chân `<u>`), giữ tuyệt đối chuẩn kiến thức SGK và 0 lộ PII học sinh.",
          "fileHint": "S16/ocr_studio/ & NotebookLM TA-L6..L9",
          "noGo": "Không nạp danh sách họ tên + SĐT phụ huynh vào NotebookLM; không phát Audio Overview cho lớp khi chưa nghe duyệt phát âm.",
          "testCheck": "Thử nạp 1 Unit SGK đã OCR sạch vào NotebookLM -> sinh 10 câu ôn tập đạt 100% đúng phạm vi từ vựng Unit đó.",
          "lockRule": "Sách chụp phải qua OCR trước khi nạp NotebookLM; luôn duyệt nguồn đầu vào & nghe kiểm duyệt trước khi phát học sinh."
        }
      ],
      "quiz": [
        {
          "q": "Bạn chụp 10 trang đề thi Phát âm (có gạch chân dưới chữ cái) bằng CamScanner trên điện thoại rồi tải thẳng file PDF ảnh đó lên NotebookLM. Rủi ro lớn nhất là gì?",
          "options": [
            "A. NotebookLM không đọc được tốt ảnh scan hoặc mất sạch dấu gạch chân `<u>`, dẫn tới câu trả lời bị sót câu hoặc sai chữ gạch chân — phải chạy qua `ocr_studio` xuất văn bản sạch giữ `<u>` trước khi nạp!",
            "B. File ảnh làm NotebookLM đổi sang tiếng Trung",
            "C. Máy tính bị hết pin",
            "D. Không có rủi ro gì"
          ],
          "ans": 0,
          "explain": "Chuẩn bị nguồn đầu vào sạch chữ (đặc biệt thẻ `<u>` của câu Phát âm!) là yếu tố số 1 quyết định chất lượng của NotebookLM!"
        },
        {
          "q": "Điều gì xảy ra nếu bạn vô tình nạp 1 file đề tải trên mạng (có sẵn 2 đáp án sai) vào Sổ NotebookLM cùng với SGK chuẩn?",
          "options": [
            "A. NotebookLM tự động xóa file sai đó",
            "B. Vì NotebookLM tin tuyệt đối vào nguồn bạn cung cấp, nó có thể trích dẫn chính đáp án sai kia với giọng điệu cực kỳ tự tin — luôn lọc nguồn chuẩn trước khi nạp!",
            "C. NotebookLM tự ngắt kết nối mạng",
            "D. Không ảnh hưởng gì"
          ],
          "ans": 1,
          "explain": "Garbage In = Garbage Out: sức mạnh bám nguồn của RAG cũng đồng nghĩa chất lượng phụ thuộc 100% vào độ sạch của tài liệu nạp vào!"
        },
        {
          "q": "Trước khi gửi file Podcast **Audio Overview** do NotebookLM tạo về Unit 7 Lớp 9 vào nhóm Zalo cho học sinh nghe ôn thi, 2 việc thầy nên làm là gì?",
          "options": [
            "A. Gửi thẳng luôn cho nóng",
            "B. Giữ thời lượng gọn (5–7 phút dễ nghe hết) và nghe tua nhanh kiểm duyệt 1 lần để chắc chắn AI không đọc sai trọng âm/phát âm từ tiếng Anh nào!",
            "C. Bắt học sinh tự tạo lại",
            "D. Gửi kèm bảng điểm cả lớp"
          ],
          "ans": 1,
          "explain": "Nghe duyệt nhanh 1 lần đảm bảo 100% chuẩn sư phạm trước khi tới tai hàng trăm học sinh!"
        },
        {
          "q": "Tài liệu nào dưới đây **KHÔNG NÊN** nạp vào Sổ NotebookLM dùng để soạn đề và ôn bài?",
          "options": [
            "A. Sách giáo khoa & danh sách từ vựng chuẩn Global Success",
            "B. File Excel chứa đầy đủ họ tên, số điện thoại phụ huynh và bảng điểm riêng tư (PII) của học sinh cả lớp!",
            "C. Bộ đề thi TS10 công khai các năm trước",
            "D. Ghi chú các lỗi ngữ pháp học sinh hay nhầm (đã ẩn tên học sinh)"
          ],
          "ans": 1,
          "explain": "Luôn tuân thủ nguyên tắc bảo vệ PII: chỉ nạp kiến thức chuyên môn & lỗi mẫu đã ẩn danh!"
        }
      ]
    }
  }
});
