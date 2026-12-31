/* FILE: data/ext36/dict_ext32.js | 32 THUAT NGU KEP MOI TU KHOA 36 BAI (T45 -> T76) */
window.HV_DATA.dict = window.HV_DATA.dict.concat([
  {
    "id": "T45",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 01",
    "name": "AI vs ML vs DL vs GenAI vs LLM",
    "vn": "Búp bê Nga 5 lớp của Trí tuệ Nhân tạo",
    "eli6": "Như 5 con búp bê Nga lồng vào nhau: ngoài cùng to nhất là AI (máy biết làm việc thông minh), bên trong là Machine Learning (máy tự học từ dữ liệu), nhỏ hơn là Deep Learning (mạng thần kinh nhiều lớp), trong nữa là Generative AI (biết tạo ra chữ/ảnh/nhạc mới), và lõi trong cùng là LLM — bộ não chuyên đoán chữ tiếp theo đứng sau Gemini, ChatGPT, Claude.",
    "plain": "Hệ phân cấp công nghệ AI giúp bạn hiểu bản chất LLM không 'biết sự thật' như sách giáo khoa mà dự đoán từ kế tiếp dựa trên xác suất thống kê.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Hiểu nguyên lý 'đoán chữ tiếp theo' lý giải ngay vì sao không bao giờ được tin AI tự cộng Vàng trên S16 hay tự giữ 100% định dạng Plain Text => trên ELT mà phải bọc bằng Code cứng!",
    "promptCmd": "Hãy giải thích tác vụ này nên dùng phần suy luận ngôn ngữ của LLM ở bước nào và phần tính toán/lọc quy tắc cứng ở bước nào để tránh sai sót do xác suất đoán chữ."
  },
  {
    "id": "T46",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 01",
    "name": "Knowledge Cutoff & Hallucination",
    "vn": "Mốc ngày khóa sổ kiến thức & Bệnh AI tự bịa cho trôi chảy",
    "eli6": "AI giống người đi thi bị nhốt trong phòng từ cuối năm 2025: chuyện xảy ra sau ngày đó nó KHÔNG BIẾT (Knowledge Cutoff). Tệ hơn, vì quen thói phải trả lời thật trơn tru, khi không biết nó rất hay bịa ra tên thư viện, tên hàm hoặc số liệu nghe y như thật (Hallucination — Ảo giác)!",
    "plain": "Giới hạn thời gian dữ liệu huấn luyện của model và hiện tượng AI tự sáng tạo thông tin sai lệch nhưng trình bày cực kỳ tự tin.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Chính vì Hallucination mà khi sửa code, AI hay bịa tên model Gemini đã khai tử (404) hoặc bịa tên hàm không tồn tại — luôn phải nối Search/NotebookLM hoặc chạy QA Gate kiểm chứng thật.",
    "promptCmd": "TUYỆT ĐỐI KHÔNG ĐOÁN HOẶC BỊA (No Hallucination): nếu thông tin/API vượt quá Knowledge Cutoff hoặc không có trong file đính kèm, hãy nói thẳng 'Tôi không chắc' thay vì tự sáng tạo tên hàm/model."
  },
  {
    "id": "T47",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 02",
    "name": "Token & Tokenization",
    "vn": "Những mảnh LEGO chữ cái (và vì sao tiếng Việt 'đắt' hơn)",
    "eli6": "AI không đọc từng chữ như người mà bẻ văn bản ra từng mảnh LEGO nhỏ gọi là Token. Một từ tiếng Anh dài như 'international' chỉ tốn 1 mảnh LEGO, nhưng 1 chữ tiếng Việt có dấu như 'nghiệp' có thể bị bẻ thành 2–3 mảnh -> cùng 1 độ dài bài, tiếng Việt tốn gấp ~2 lần Token so với tiếng Anh!",
    "plain": "Đơn vị tính sức chứa và chi phí của LLM (~1 Token ≈ 3–4 ký tự tiếng Anh, nhưng tiếng Việt tốn nhiều Token hơn đáng kể).",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Giải thích vì sao ném nguyên file `Code.gs` 22.653 dòng của MedFlow hay prompt tiếng Việt 900 từ ở ELT lại nhanh chạm trần TPM/Context và tốn gấp nhiều lần hạn mức miễn phí.",
    "promptCmd": "Hãy tinh gọn prompt hệ thống này giảm 30% số Token (giữ 100% luật cốt lõi, bỏ câu nhắc lặp thừa và dùng cấu trúc ngắn gọn súc tích)."
  },
  {
    "id": "T48",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 03",
    "name": "Context Window & Compact / Clear",
    "vn": "Mặt bàn làm việc của AI & 3 nút dọn bàn",
    "eli6": "Context Window là cái mặt bàn làm việc của AI: bạn cứ bày thêm file, lịch sử chat cũ lên bàn mãi thì bàn đầy cứng, AI sẽ 'lú' và quên tờ giấy đặt từ đầu buổi. Có 3 nút dọn bàn: Compact (ép gọn lịch sử cũ thành tóm tắt 1 trang), Clear (quét sạch bàn giữ nguyên phòng), và Phiên mới (sang bàn mới tinh).",
    "plain": "Tổng dung lượng Token tối đa AI nhìn thấy trong 1 lượt (bao gồm System Prompt, lịch sử chat, file đính kèm và câu trả lời) cùng kỹ thuật nén/làm mới ngữ cảnh.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Áp dụng ngay trên Gemini Pro & Antigravity: cứ xong 1 cụm 3–5 lỗi (bình xăng ngữ cảnh ~60–70%) là bấm Compact/xuất Handoff <300 từ rồi mở phiên mới để AI luôn minh mẫn!",
    "promptCmd": "Hãy thực hiện Compact phiên làm việc này thành bản tóm tắt chuẩn <300 từ (Đã xong / File vừa sửa / Bước tiếp / Luật cấm quên) để tôi dọn sạch Context Window sang phiên mới."
  },
  {
    "id": "T49",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 04",
    "name": "Provider vs Model & Reasoning Model",
    "vn": "Hãng xe, Đời xe & Dòng xe 'Nghĩ kỹ trước khi chạy'",
    "eli6": "Provider là hãng xe (Google, Anthropic, OpenAI, Groq); Model là dòng xe & đời xe (Gemini Pro, Flash, Flash-Lite). Riêng Reasoning Model (Model suy luận/Thinking) giống chuyên gia ngồi nháp kỹ ra giấy trước khi trả lời — chậm hơn ~30–90 giây nhưng giải bài toán kiến trúc, vá lỗi khó sắc bén hơn hẳn dòng xe chạy nhanh!",
    "plain": "Phân biệt nhà cung cấp, dòng model tối ưu tốc độ/giá rẻ (Flash/Lite) với dòng suy luận sâu (Pro/Thinking) để chọn đúng Tier cho từng việc.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Khớp 100% với Bảng Model Tier (`S+ → C`) trong Học Viện: dùng Reasoning/Pro (`S+`) để vẽ Spec & kiểm toán P0 MedFlow, còn OCR hàng loạt trên ELT/VAM dùng Flash-Lite/Gemma (`B`) cho siêu nhanh 500–14.4K RPD!",
    "promptCmd": "Phân chia luồng AI cho app này theo đúng tầng Model: bước nào cần Reasoning Model (Tier S+) suy luận sâu, bước nào đẩy xuống Flash-Lite/Gemma (Tier B) tiết kiệm hạn mức RPD."
  },
  {
    "id": "T50",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 05",
    "name": "Subscription vs Pay-as-you-go API",
    "vn": "Ăn Buffet trọn gói vs Gọi món tính tiền từng đĩa",
    "eli6": "Subscription (gói Google AI Pro hàng tháng) giống ăn Buffet trả 1 cục ăn thả ga trong khung chat/Antigravity; còn API Key giống vào nhà hàng gọi món — app của bạn gọi bao nhiêu Token tính tiền (hoặc trừ hạn mức miễn phí) từng đĩa bấy nhiêu.",
    "plain": "Hai mô hình sử dụng AI khác nhau: gói thuê bao cố định dùng cho con người tương tác trực tiếp vs API dùng để nhúng vào phần mềm tự động hóa.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Chiến lược 0đ cực thông minh của bạn: dùng Buffet Google AI Pro (Gemini + Antigravity) để thiết kế & code app, còn bên trong 4 App chạy tự động thì xoay dàn 18 Free-Tier API Key Gemini + Groq!",
    "promptCmd": "Thiết kế kiến trúc tối ưu chi phí kết hợp: tác vụ thiết kế/code làm trên gói Subscription Google AI Pro + Antigravity, tác vụ tự động trong app dùng API Free-Tier xoay vòng Key có giới hạn trần."
  },
  {
    "id": "T51",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 06",
    "name": "6-Part Prompt & Few-Shot",
    "vn": "Công thức đặt bánh 6 món & Cho xem ảnh mẫu trước",
    "eli6": "Đặt bánh sinh nhật mà chỉ nói 'làm cái bánh đẹp' thì tiệm làm sai bét! Công thức 6 thành phần gồm: Vai trò + Bối cảnh + Nhiệm vụ cụ thể + Định dạng đầu ra + Ràng buộc cấm + Ví dụ mẫu (Few-shot). Riêng Few-shot (đưa 2–3 mẫu đúng trước) giúp AI hiểu gu của bạn nhanh hơn 100 lời giải thích!",
    "plain": "Cấu trúc chuẩn 6 thành phần giúp prompt sắc bén không mơ hồ, kết hợp kỹ thuật Few-shot (cung cấp 2–3 cặp đầu vào/đầu ra mẫu).",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Áp dụng cực mạnh cho ELT & BAIGIAIDENROI: đưa sẵn 2 mẫu câu Phân tích phát âm chuẩn Plain Text `=>` vào prompt (Few-shot) thì AI ra đúng khuôn ngay lượt 1!",
    "promptCmd": "Hãy viết lại yêu cầu của tôi thành 1 Prompt chuẩn 6 thành phần (Vai trò / Bối cảnh / Nhiệm vụ / Định dạng / Ràng buộc cấm / 2 ví dụ mẫu Few-shot) để AI thực thi chính xác 100%."
  },
  {
    "id": "T52",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 06",
    "name": "Ask-Before-Act Prompting",
    "vn": "Chiêu bắt AI hỏi ngược lại trước khi đụng tay làm",
    "eli6": "Thợ xây giỏi trước khi đập tường sẽ hỏi chủ nhà 5 câu cho rõ kẻo xây xong phải đập đi! Chỉ cần thêm 1 câu thần chú cuối prompt: 'Trước khi làm, hãy hỏi lại tôi tối đa 5 câu để làm rõ mọi điểm còn mơ hồ' là bạn tránh được 80% cảnh AI tự đoán bậy.",
    "plain": "Kỹ thuật yêu cầu AI đặt câu hỏi làm rõ yêu cầu, ca biên và giả định trước khi bắt đầu thiết kế hoặc viết code.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Rất hợp dùng ở GĐ A (Ý tưởng -> Spec) trên Gemini Pro Chat mỗi khi bạn nảy ý tưởng mới cho App #5 hoặc nâng cấp tính năng lớn cho S16.",
    "promptCmd": "CẤM LÀM NGAY. Trước khi lập kế hoạch hay viết code cho yêu cầu trên, hãy đặt cho tôi tối đa 5 câu hỏi quan trọng nhất để làm rõ mọi điểm mơ hồ và các ca ngoại lệ."
  },
  {
    "id": "T53",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 07",
    "name": "4 AI Tool Categories",
    "vn": "Bản đồ 4 khu chợ công cụ AI (khỏi lạc đường)",
    "eli6": "Cả trăm công cụ AI ngoài kia thực ra chỉ gói gọn trong ĐÚNG 4 ngăn: (1) Chatbot để nghĩ & hỏi đáp (Gemini, ChatGPT, Claude); (2) AI IDE trình soạn code có AI ngồi cạnh (Antigravity, Cursor); (3) Agent CLI đội thợ chạy trong cửa sổ lệnh (Gemini CLI, Claude Code, Codex); (4) App Builder kéo-thả tạo bản mẫu nhanh (Lovable, Bolt, v0).",
    "plain": "Khung phân loại 4 nhóm công cụ giúp bạn nhận diện nhanh bản chất mọi công cụ mới xuất hiện trên mạng mà không bị hoa mắt FOMO.",
    "apps": [
      "NEW_APP"
    ],
    "evidence": "Trong 4 nhóm đó, Hệ 3 Não của bạn đã bao trọn những món xịn nhất: Gemini Pro (Chatbot) + Google Antigravity (AI IDE + Agent) + Gemini CLI (khi cần chạy lệnh nhanh) với đúng 1 gói Google AI Pro!",
    "promptCmd": "Phân loại công cụ AI mới [TEN_CONG_CU] vào 4 nhóm (Chatbot / AI IDE / Agent CLI / App Builder) và đánh giá xem nó có bị trùng lặp với bộ Gemini Pro + Antigravity của tôi không."
  },
  {
    "id": "T54",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 08",
    "name": "Agentic CLI vs AI IDE",
    "vn": "Thợ gõ lệnh tốc độ cao vs Xưởng có màn hình trực quan",
    "eli6": "AI IDE (như Google Antigravity) giống xưởng có bảng vẽ, nút bấm và màn hình chia đôi soi Diff xanh/đỏ trực quan — cực dễ cho người non-tech; còn Agentic CLI (như Claude Code, Gemini CLI) là đội thợ chạy thẳng trong màn hình đen Terminal cực nhẹ RAM và tự động hóa hàng loạt rất nhanh.",
    "plain": "So sánh hai cách điều khiển AI thi công trực tiếp trên kho code cục bộ: qua giao diện trực quan (IDE) vs qua dòng lệnh (CLI).",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Bạn nên dùng Antigravity (AI IDE) làm xưởng chính để nhìn Diff bằng mắt thường cho an toàn, và chỉ dùng Gemini CLI khi cần chạy tác vụ tự động nhẹ RAM trên laptop 12GB.",
    "promptCmd": "Tác vụ này nên thực hiện trên Google Antigravity (AI IDE để tôi soi Diff trực quan) hay chạy lệnh tự động gọn qua Gemini CLI trên laptop 12GB RAM?"
  },
  {
    "id": "T55",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 09",
    "name": "AGENTS.md Standard",
    "vn": "Sổ tay bàn giao dùng chung cho MỌI hãng AI",
    "eli6": "Claude thích đọc file `CLAUDE.md`, Google thích đọc `GEMINI.md`, còn OpenAI/Codex và nhiều công cụ khác đều cùng thống nhất đọc chuẩn chung `AGENTS.md`. Đặt 1 cuốn sổ chung (hoặc cho `GEMINI.md` dẫn về `AGENTS.md`) giúp mai sau đổi bất kỳ công cụ AI nào cũng hiểu ngay nhà bạn!",
    "plain": "Quy ước tệp hướng dẫn ngữ cảnh tiêu chuẩn mở đặt ở gốc repo để nhiều hệ sinh thái AI Agent khác nhau có thể đọc hiểu chung một bộ quy tắc.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Bạn giữ `GEMINI.md` là Hiến pháp chính cho hệ Google Antigravity, và có thể tạo 1 file ngắn `AGENTS.md` trỏ sang `GEMINI.md` để chuẩn hóa xuyên công cụ.",
    "promptCmd": "Tạo file `AGENTS.md` chuẩn mở ngắn gọn ở thư mục gốc đồng bộ 1:1 với `GEMINI.md` để bất kỳ AI Agent nào (Antigravity, Codex, Claude) mở kho lên đều tuân thủ cùng 1 bộ luật."
  },
  {
    "id": "T56",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 10",
    "name": "Google 3-Floor AI Stack",
    "vn": "Trung tâm thương mại 3 tầng của Google AI Pro",
    "eli6": "Hệ sinh thái Google AI Pro bạn đang có giống 1 trung tâm thương mại 3 tầng hoàn chỉnh: Tầng 1 (Thư viện & Quán cà phê): Gemini App, Deep Research & NotebookLM để đọc, nghiên cứu sâu; Tầng 2 (Phòng thí nghiệm): Google AI Studio để thử model mới & lấy API Key; Tầng 3 (Xưởng sản xuất): Google Antigravity & Gemini CLI để thi công ra sản phẩm thật!",
    "plain": "Bản đồ tận dụng trọn vẹn 100% sức mạnh gói Google AI Pro mà không cần mua thêm thuê bao chồng chéo.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Khớp tuyệt đối với Hệ 3 Não của bạn: Tầng 1 (Gemini Pro + NotebookLM/VAM) -> Tầng 2 (18 Key AI Studio) -> Tầng 3 (Antigravity thi công trên `C:\\Dev\\`).",
    "promptCmd": "Lập kế hoạch thực hiện tính năng [TEN] đi đúng 3 tầng Google: Tầng 1 (Deep Research / Gemini Pro chốt ý) -> Tầng 2 (AI Studio test API/Model) -> Tầng 3 (Antigravity build & QA)."
  },
  {
    "id": "T57",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 11",
    "name": "Cross-Tool Review Workflow",
    "vn": "Quy trình 2 Đầu Bếp: Người nấu không tự chấm điểm",
    "eli6": "Đầu bếp vừa xào xong món ăn thường thấy món mình ngon (dễ bỏ sót mặn nhạt). Nếu bạn cho 1 người chuyên vẽ thực đơn + 1 đội chuyên nấu (Antigravity) + 1 giám khảo độc lập nếm thử bản `git diff` (Gemini Pro Chat phiên mới hoặc AI khác) thì lỗi ẩn lộ ra sạch sành sanh!",
    "plain": "Quy trình phối hợp nhiều công cụ hoặc nhiều phiên độc lập theo 3 vai: Nghiên cứu/Thiết kế → Thi công Diff → Kiểm toán chéo độc lập.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Đúng tinh thần Cẩm Nang Audit bạn đã lưu trong `soan-bai-2027` — nhưng nay nâng cấp không cần nén cả ZIP lớn, chỉ cần xuất đúng bản `git diff` vài chục dòng cho Giám khảo soi!",
    "promptCmd": "Đóng vai Giám khảo Kiểm toán Độc lập (tách khỏi phiên vừa code). Đọc duy nhất bản `git diff` này và soi 3 lỗi chí mạng: bảo mật Fail-Closed, lỗi hồi quy tính năng cũ và vi phạm `GEMINI.md`."
  },
  {
    "id": "T58",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 12",
    "name": "Agent Loop & Tool Use",
    "vn": "Vòng lặp 5 bước tự làm việc & Tay cầm công cụ của Agent",
    "eli6": "Chatbot giống nhân viên tổng đài chỉ biết nói miệng; còn AI Agent là nhân viên có đủ tay chân (Tool Use: biết mở file, gõ lệnh, chạy test, đọc báo cáo lỗi) và tự chạy vòng lặp 5 bước: Hiểu đề → Lập kế hoạch → Hành động → Quan sát kết quả → Tự sửa nếu lỗi cho tới khi xong việc!",
    "plain": "Cơ chế cốt lõi biến LLM từ hộp chat thụ động thành tác nhân tự chủ có khả năng gọi công cụ bên ngoài và tự kiểm định kết quả qua nhiều vòng.",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Khi bạn giao việc trong Google Antigravity, Agent dùng chính vòng lặp 5 bước này để sửa file, chạy `qa_auditor_hv.py`, thấy báo đỏ dòng nào thì tự quay lại sửa rồi chạy tiếp tới khi xanh!",
    "promptCmd": "Hãy chạy theo vòng lặp Agent: Lập kế hoạch -> Thực thi Diff -> Tự chạy script kiểm định (Tool Use) -> Quan sát log lỗi nếu có và sửa dứt điểm trước khi báo cáo tôi."
  },
  {
    "id": "T59",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 13",
    "name": "MCP Host / Client / Server",
    "vn": "3 mảnh ghép của ổ cắm USB-C (Máy chủ, Dây nối, Thiết bị)",
    "eli6": "Để cắm máy in vào laptop bằng dây USB-C cần 3 thứ: MCP Host là bản thân ứng dụng AI bạn đang mở (Antigravity); MCP Client là cổng tiếp nhận nằm bên trong Host; và MCP Server là 'thiết bị cắm vào' (ví dụ 1 server nhỏ biết đọc Google Sheets hoặc GitHub) cung cấp đúng 3 món: Tools (nút hành động), Resources (tài liệu đọc), Prompts (lệnh mẫu).",
    "plain": "Kiến trúc chuẩn của Model Context Protocol giúp viết 1 bộ kết nối dữ liệu duy nhất nhưng cắm dùng được cho mọi AI Host hỗ trợ MCP.",
    "apps": [
      "NEW_APP",
      "VAM",
      "ELT"
    ],
    "evidence": "Hiểu rõ 3 mảnh này giúp bạn tự tin kiểm soát bảo mật (chỉ cấp quyền Đọc `Resources` thay vì quyền Xóa bừa ở `Tools`) và chỉ bật 1–2 MCP Server thật nhẹ trên máy 12GB RAM.",
    "promptCmd": "Thiết kế MCP Server tối giản chỉ phơi bày đúng các Tools cần thiết (ưu tiên quyền chỉ-đọc Resources, yêu cầu xác nhận trước mọi Tool có tính ghi/xóa) để cắm nhẹ vào Antigravity."
  },
  {
    "id": "T60",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 14",
    "name": "Agent Skill (SKILL.md)",
    "vn": "Cuốn sổ nghề đóng gói sẵn dạy AI 1 lần dùng cả đời",
    "eli6": "Prompt lẻ giống việc dặn miệng hôm nay nấu phở ra sao; còn Agent Skill là một hộp bí kíp chuyên nghiệp gồm cuốn công thức `SKILL.md` + dụng cụ (scripts) + ảnh mẫu (references). Bạn chỉ cần soạn 1 lần hộp bí kíp 'Soạn đề TS10 chuẩn BAIGIAIDENROI' — lần sau AI chỉ cần mở hộp đó là làm chuẩn từng milimet!",
    "plain": "Gói quy trình chuẩn hóa theo cấu trúc thư mục (`SKILL.md` + scripts + tài liệu tham chiếu) giúp AI tự động kích hoạt đúng quy trình chuyên môn khi gặp đúng bài toán.",
    "apps": [
      "S16",
      "ELT",
      "VAM",
      "NEW_APP"
    ],
    "evidence": "Khác biệt rõ: `GEMINI.md` là nội quy chung toàn công trường; `MCP` là dây cắm lấy dữ liệu ngoài; còn `SKILL.md` là bí kíp nghề chuyên sâu cho từng công việc lặp lại!",
    "promptCmd": "Hãy đóng gói quy trình lặp lại [TEN_QUY_TRINH] của tôi thành 1 thư mục Agent Skill hoàn chỉnh gồm file `SKILL.md` ngắn gọn (có trigger rõ ràng), 1 script kiểm tra cứng và thư mục `references/`."
  },
  {
    "id": "T61",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 15",
    "name": "Hooks & Pre-commit Guard",
    "vn": "Cảm biến khóa cửa tự động — KHÔNG tin vào trí nhớ của AI",
    "eli6": "Dặn AI 'nhớ kiểm tra lỗi chính tả trước khi nộp nhé' thì 10 lần AI sẽ quên 1 lần. Hooks giống chiếc cửa cảm biến tự động ở siêu thị: hễ AI vừa bấm lưu file hoặc chuẩn bị `git commit` (Pre-commit Hook), hệ thống TỰ ĐỘNG chạy script kiểm tra cú pháp, quét lộ API Key, kiểm tra <=420 dòng — trượt là khóa cửa không cho đi qua!",
    "plain": "Các kịch bản tự động kích hoạt tại những sự kiện cố định (trước/sau khi sửa file, trước khi commit) để ép tuân thủ luật cứng 100% độc lập với trí nhớ AI.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Cổng `qa_auditor_hv.py` trong Học Viện chính là một dạng Hook chặn cửa trước khi đẩy Git — bạn có thể gắn thẳng vào `.git/hooks/pre-commit` để Antigravity không bao giờ commit lỗi được!",
    "promptCmd": "Thiết lập Pre-commit Hook siêu nhẹ tự động chạy `qa_auditor` kiểm tra 0 lộ API Key, cân bằng ngoặc và trần <=420 dòng trước mỗi lần `git commit` (trượt là chặn ngay)."
  },
  {
    "id": "T62",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 15",
    "name": "Subagent",
    "vn": "Thuê thợ phụ làm việc trong phòng riêng cho khỏi bẩn bàn chính",
    "eli6": "Bạn đang họp bàn chiến lược ở phòng chính, bỗng cần tìm 1 số liệu trong 50 file code cũ. Nếu tự bê cả 50 file vào phòng chính thì bàn sẽ đầy rác (tràn Context Window)! Subagent là cậu thợ phụ chạy sang phòng riêng đọc 50 file đó, rồi chỉ mang đúng 5 dòng báo cáo sạch quay về nộp cho bạn!",
    "plain": "Tác nhân con chạy trong một Context Window tách biệt để làm nhiệm vụ chuyên trách (tra cứu code, chạy test, review bảo mật) và chỉ trả kết quả tóm tắt về luồng chính.",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Áp dụng khi làm việc với các kho lớn như S16 (372 file) hay MedFlow (22.653 dòng): cho Subagent đi tìm/kiểm tra bảo mật ở ngữ cảnh riêng để phiên thi công chính luôn nhẹ và sắc.",
    "promptCmd": "Hãy dùng tư duy Subagent tách biệt: thực hiện rà soát toàn bộ kho [TEN_APP] cho nhiệm vụ [TIM_KIEM/AUDIT] ở ngữ cảnh riêng và chỉ trả về bảng tóm tắt dưới 20 dòng gồm File + Dòng + Phát hiện chính."
  },
  {
    "id": "T63",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 16",
    "name": "Context Engineering & Memory Layers",
    "vn": "Kỹ thuật Bàn Giao Ca & Bộ nhớ nhiều tầng",
    "eli6": "Nhiều người cứ đi săn 'câu prompt phép thuật' mà quên mất: đưa cho kỹ sư giỏi 1 bàn hồ sơ đầy đủ, gọn gàng (Context Engineering) quan trọng hơn gấp 10 lần 1 câu khẩu lệnh hay! Bộ nhớ chia nhiều tầng: Trí nhớ ngắn hạn (phiên chat hiện tại), Trí nhớ dự án (`GEMINI.md`, `CODE_MAP.md`, `BUG_LEDGER.md`), và Kho ký ức dài hạn (`VAM/NotebookLM`).",
    "plain": "Nghệ thuật chọn lọc, cấu trúc hóa và nạp ĐÚNG thông tin cần thiết (không thiếu, không thừa) vào Context Window của AI tại từng thời điểm.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Bộ 4 hồ sơ quản trị (`GEMINI.md`, `SPEC.md`, `CODE_MAP.md`, `BUG_LEDGER.md`) trong Học Viện và ELT chính là tinh hoa của Context Engineering!",
    "promptCmd": "Áp dụng Context Engineering tối thiểu cho tác vụ này: chỉ ra đúng 3 file cốt lõi nhất cần nạp (và các file cần bỏ qua) để hoàn thành công việc với ít Token nhất và độ chính xác cao nhất."
  },
  {
    "id": "T64",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 17",
    "name": "Terminal & CLI Basics",
    "vn": "Cửa sổ gõ lệnh thần tốc (chỉ cần biết đúng 10 lệnh)",
    "eli6": "Cửa sổ đen Terminal trông 'ngầu' và đáng sợ vậy thôi, nhưng thực chất nó chỉ giống việc nhắn tin trực tiếp cho máy tính thay vì bấm chuột qua 5 lớp thư mục! Bạn chỉ cần hiểu đúng vài chữ quen mặt (`cd` đi vào phòng, `dir`/`ls` xem trong phòng có gì, `git status` xem sổ lưu, `python` chạy bếp Python, `node` chạy bếp JS) là làm chủ 95% mọi tình huống.",
    "plain": "Giao diện dòng lệnh (Command Line Interface) giúp điều khiển trực tiếp Git, Python, Node.js, Clasp nhanh và chính xác, đồng thời đọc được lỗi gốc rõ ràng.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Trong Học Viện, 4 file `.bat` đã bọc sẵn các lệnh Terminal cho bạn bấm 1-click, còn khi dùng Antigravity bạn chỉ cần hiểu ý nghĩa dòng lệnh trước khi bấm cho phép Agent chạy!",
    "promptCmd": "Giải thích từng lệnh Terminal bạn sắp chạy bằng 1 câu tiếng Việt bình dân (lệnh này đọc hay sửa/xóa gì?) trước khi thực thi trên máy Windows của tôi."
  },
  {
    "id": "T65",
    "group": "B",
    "source": "ext36",
    "refFile": "Bài 19",
    "name": "PRD (Product Requirements Doc)",
    "vn": "Tờ đơn đặt hàng 1 trang trước khi xây nhà",
    "eli6": "Trước khi nói chuyện kỹ thuật (`SPEC.md`), bạn cần 1 tờ đơn đặt hàng bằng tiếng đời thường (PRD 1 trang): Ai sẽ dùng app này? Họ đang gặp nỗi đau gì? 3 tính năng bắt buộc phải có là gì? Những thứ gì CỐ TÌNH KHÔNG LÀM ở phiên bản 1? Có tờ PRD này thì cả bạn lẫn AI không bao giờ đi lạc đường!",
    "plain": "Tài liệu đặc tả yêu cầu sản phẩm 1 trang tập trung vào người dùng, bài toán, phạm vi MVP (v1) và tiêu chí thành công — là bước đệm ngay trước `SPEC.md` kỹ thuật.",
    "apps": [
      "NEW_APP",
      "S16",
      "ELT"
    ],
    "evidence": "Rất hữu ích mỗi khi bạn nảy ý tưởng App #5 cho `BAIGIAIDENROI.COM`: chốt PRD 1 trang trên Gemini Pro mất 10 phút giúp cắt sạch 50% tính năng thừa trước khi code!",
    "promptCmd": "Giúp tôi viết 1 bản PRD dài tối đa 1 trang cho ý tưởng [MO_TA_APP]: (1) Đối tượng & Nỗi đau thật; (2) 3 tính năng cốt lõi v1.0; (3) Danh sách CỐ TÌNH KHÔNG LÀM ở v1.0 (chống phình); (4) Thước đo thành công."
  },
  {
    "id": "T66",
    "group": "D",
    "source": "ext36",
    "refFile": "Bài 20",
    "name": "UI vs UX & Design System",
    "vn": "Cái Đẹp vs Cái Dễ Bấm & Bộ Nhận Diện Khóa Cứng",
    "eli6": "UI là cái đẹp bên ngoài (màu sắc, nút bóng bẩy); UX là sự dễ dùng (học sinh cầm điện thoại 1 tay có bấm trúng nút Nộp bài không hay bị khuất sau bàn phím?). Còn Design System là bảng quy định cứng đúng 3 màu chủ đạo, 2 cỡ chữ, 1 kiểu bo góc để AI không tự ý vẽ trang 1 màu xanh, trang 2 màu hồng lộn xộn!",
    "plain": "Phân biệt thẩm mỹ bề mặt (UI) với trải nghiệm thao tác (UX) và bộ quy tắc thành phần đồng nhất (Design System) ngăn AI tạo giao diện 'rác AI' chắp vá.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 có bản sắc Neo-Brutalism rất rõ (Vibe Hoàng Cung), Học Viện dùng 2 hệ màu tách biệt (Vàng/Xanh Lõi vs Xanh Ngọc Khóa 36 Bài) — đó chính là tư duy Design System!",
    "promptCmd": "Soi UI/UX cho màn hình này theo 5 tiêu chí (Phân cấp thị giác / Khoảng thở / Độ tương phản / Thao tác 1 ngón cái trên Mobile 360px / Đồng bộ Design System) và chỉ ra 3 điểm cần chỉnh gọn nhất."
  },
  {
    "id": "T67",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 20",
    "name": "Tailwind CSS & shadcn/ui",
    "vn": "Bộ gạch lát chuẩn & Tủ linh kiện nút bấm xịn cho AI",
    "eli6": "Khi xây Web App hiện đại (Next.js / React) cho App #5 hoặc Scale-Up, Tailwind CSS là bộ nhãn dán nhanh cho giao diện (`p-4`, `rounded-xl`), còn shadcn/ui là kho linh kiện nút bấm, hộp thoại, bảng biểu siêu đẹp mà AI cực kỳ thuộc lòng — giúp AI vẽ giao diện xịn ngay lượt đầu mà không bị vỡ khung!",
    "plain": "Bộ đôi công cụ giao diện chuẩn công nghiệp mà các mô hình AI hiểu sâu nhất khi xây dựng các ứng dụng web hiện đại quy mô vừa và lớn.",
    "apps": [
      "NEW_APP"
    ],
    "evidence": "Với 4 App cũ (HTML/CSS thuần nhẹ 2GB RAM) ta giữ nguyên CSS thuần cho nhẹ; còn khi bạn muốn làm Landing Page bán hàng hoặc Web App SaaS mới (Next.js + Supabase), chọn Tailwind + shadcn/ui là chân ái!",
    "promptCmd": "Khi xây App mới bằng Next.js, hãy dùng Tailwind CSS + bộ linh kiện chuẩn shadcn/ui theo đúng bảng màu Design System đã chốt, tối ưu mượt trên màn hình di động 360px."
  },
  {
    "id": "T68",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 21",
    "name": "Landing Page & SEO Basics",
    "vn": "Mặt tiền cửa hàng hút khách & Biển hiệu cho Google tìm thấy",
    "eli6": "Landing Page là trang giới thiệu mặt tiền cửa hàng (chỉ có 1 mục tiêu duy nhất: giải thích rõ bạn bán/dạy gì và mời phụ huynh/học sinh bấm 1 nút hành động!). SEO cơ bản là gắn đủ tiêu đề, mô tả, ảnh chia sẻ Zalo/Facebook (`og:image`) và tốc độ tải nhanh để Google xếp trang bạn lên đầu!",
    "plain": "Trang đích tập trung chuyển đổi người xem kèm các thẻ siêu dữ liệu (Title, Description, Open Graph) và hiệu năng tải tối ưu tìm kiếm.",
    "apps": [
      "NEW_APP",
      "S16"
    ],
    "evidence": "Bạn có thể áp dụng ngay để xây trang mặt tiền chính thức cho thương hiệu `BAIGIAIDENROI.COM` giới thiệu lớp học Tiếng Anh, kho poster manga và cổng vào S16!",
    "promptCmd": "Thiết kế Landing Page cho thương hiệu [BAIGIAIDENROI.COM] gồm đúng 5 khối rõ ràng (Hero + Nỗi đau + Giải pháp + Minh chứng thật + Nút hành động), đầy đủ thẻ SEO/OpenGraph chia sẻ Zalo đẹp và tải <1 giây trên 4G."
  },
  {
    "id": "T69",
    "group": "A",
    "source": "ext36",
    "refFile": "Bài 22",
    "name": "Next.js & Full-Stack Web App",
    "vn": "Ngôi nhà 2 tầng đúc liền (Mặt tiền + Hậu trường chung 1 bộ khung)",
    "eli6": "Với quy mô nhỏ, bạn tách Vercel HTML + Google Apps Script cho miễn phí 0đ. Khi xây sản phẩm thương mại lớn hơn (như SaaS cho 50 giáo viên), Next.js ghép chung Mặt tiền React và Hậu trường API vào cùng 1 bộ khung hiện đại, nối thẳng tới kho dữ liệu Supabase siêu nhanh!",
    "plain": "Framework Full-Stack phổ biến nhất chạy mượt trên Vercel, tích hợp sẵn định tuyến trang, API bảo mật phía máy chủ và kết nối trực tiếp cơ sở dữ liệu chuyên nghiệp.",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Đây chính là 'chiếc xe nâng cấp' cho giai đoạn Scale-Up (Unit `U5.2.1`) khi S16 hoặc ELT Studio vượt ngưỡng của Google Sheets & Apps Script!",
    "promptCmd": "Phác thảo cấu trúc thư mục Next.js (App Router) + Supabase cho sản phẩm thương mại [TEN_APP], tách rõ Client Components, Server Actions và bảo mật hoàn toàn khóa bí mật phía Server."
  },
  {
    "id": "T70",
    "group": "D",
    "source": "ext36",
    "refFile": "Bài 23",
    "name": "5-Step Debug & 4 Cameras",
    "vn": "5 bước khám bệnh của Bác sĩ & 4 Camera an ninh bắt lỗi",
    "eli6": "Đừng chữa lỗi kiểu 'thử đổi đại dòng này xem sao'! Bác sĩ giỏi đi đúng 5 bước: (1) Tái hiện được lỗi → (2) Xem 4 Camera an ninh (Console trình duyệt, Network gói tin, Log máy chủ GAS/Vercel, Bảng dữ liệu Sheets/DB) → (3) Khoanh nguyên nhân gốc → (4) Vá đúng gốc 1 chỗ → (5) Kiểm chứng không tái phát.",
    "plain": "Phương pháp gỡ lỗi khoa học dựa trên bằng chứng từ 4 nguồn quan sát độc lập thay vì đoán mò hay vá chắp vá triệu chứng.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Nâng cấp trực tiếp cho kỹ năng soi F12 ở Unit `U3.1.2` — đủ 4 Camera này thì không một lỗi ngầm nào trên 4 App có thể trốn thoát!",
    "promptCmd": "Áp dụng Quy trình Debug 5 bước trên bằng chứng từ 4 Camera tôi vừa thu thập ([Console / Network / Server Log / DB]). Chỉ ra Nguyên nhân gốc (Root Cause) và cấm vá chắp vá triệu chứng."
  },
  {
    "id": "T71",
    "group": "C",
    "source": "ext36",
    "refFile": "Bài 24",
    "name": "Row Level Security (RLS) & Input Validation",
    "vn": "Ổ khóa cấp từng dòng dữ liệu & Cổng soi hành lý đầu vào",
    "eli6": "RLS (Row Level Security) trên Supabase là ổ khóa gắn trực tiếp vào TỪNG DÒNG dữ liệu — dù lập trình viên có lỡ viết code quên lọc WHERE, chính kho dữ liệu vẫn tự chặn không cho phụ huynh A đọc dòng của học sinh B! Còn Input Validation là máy soi hành lý ở sân bay: mọi dữ liệu người dùng nhập vào đều bị soi sạch ở Server để chặn mã độc XSS/tiêm lệnh.",
    "plain": "Hai tuyến phòng thủ bảo mật cốt lõi: phân quyền ép buộc ở tầng cơ sở dữ liệu (RLS) và kiểm định chặt chẽ mọi dữ liệu đầu vào phía máy chủ.",
    "apps": [
      "S16",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Khi Scale-Up S16 lên Supabase, bật RLS 100% cho mọi bảng là điều luật sống còn; còn hiện tại trên 4 App GAS phải luôn thoát chuỗi HTML (`escapeHtml`) chặn XSS như `L0-06` ở ELT!",
    "promptCmd": "Kiểm toán bảo mật dữ liệu: (1) Viết chính sách Row Level Security (RLS) chặt theo `auth.uid()`/`tenant_id` cho mọi bảng Supabase; (2) Bọc Input Validation (Zod/Server check) và `escapeHtml` chặn 100% XSS."
  },
  {
    "id": "T72",
    "group": "D",
    "source": "ext36",
    "refFile": "Bài 25",
    "name": "Feature-Based & Type-Safety (Zod)",
    "vn": "Gom đồ theo từng phòng & Khuôn kiểm dáng chặn sai ngay cửa",
    "eli6": "Thay vì nhét 100 file vào 1 thư mục `js/` rối mù, Feature-Based gom mọi thứ của tính năng PvP vào 1 ngăn `features/pvp/` để AI tìm thấy trong 1 giây! Còn Type-Safety (TypeScript Strict + Zod) là cái khuôn đúc đặt ngay cửa: nếu hàm đang chờ `số tiền (Number)` mà có chỗ gửi nhầm `chữ 'năm trăm'` thì máy báo đỏ chặn ngay trước khi app kịp chạy!",
    "plain": "Tổ chức mã nguồn theo cụm tính năng kết hợp kiểm tra kiểu dữ liệu nghiêm ngặt (lúc biên dịch bằng TypeScript và lúc chạy thật bằng Zod).",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Giúp AI giảm tới 70% lỗi ngớ ngẩn kiểu `undefined is not a function` hoặc sai tên trường JSON khi bạn xây App mới hoặc tách dần Monolith.",
    "promptCmd": "Tổ chức cấu trúc thư mục theo Feature-Based (mỗi tính năng 1 thư mục nhỏ gọn, <=420 dòng/file) và dùng Zod schema kiểm định chặt mọi gói JSON gửi giữa Frontend và Backend."
  },
  {
    "id": "T73",
    "group": "D",
    "source": "ext36",
    "refFile": "Bài 27",
    "name": "Testing Pyramid & CI/CD",
    "vn": "Kim tự tháp 3 tầng kiểm thử & Dây chuyền kiểm tra tự động",
    "eli6": "Đừng bắt Robot mở trình duyệt Chrome nặng nề để test mấy phép cộng điểm đơn giản! Kim tự tháp Test chia tỷ lệ vàng: 70% Unit Test (chạy Vitest/Pytest siêu nhanh 1 giây kiểm hàm tính điểm/lọc chữ), 20% Integration Test (kiểm API nối DB), và 10% E2E (Robot Playwright bấm như học sinh thật). Gắn cả tháp đó lên GitHub Actions CI để hễ đẩy code là máy tự chấm bài!",
    "plain": "Chiến lược phân tầng kiểm thử tối ưu tốc độ-chi phí kết hợp dây chuyền tích hợp & triển khai tự động (Continuous Integration / Delivery).",
    "apps": [
      "S16",
      "VAM",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 đang đi rất đúng hướng này với 3 tầng (Tầng 0 Python 5 giây -> Tầng 1 API -> Tầng 2 Playwright Headless); thêm GitHub Actions CI sẽ tự động hóa 100% mỗi lần push!",
    "promptCmd": "Xây bộ kiểm thử theo Kim tự tháp Test (70% Unit test bằng Pytest/Vitest cho logic tính điểm & lọc chữ, 20% API test, 10% E2E) và gắn workflow GitHub Actions CI tự chạy mỗi khi đẩy nhánh staging."
  },
  {
    "id": "T74",
    "group": "E",
    "source": "ext36",
    "refFile": "Bài 29",
    "name": "Multi-Agent & File Ownership",
    "vn": "Tổng thầu chia nhiều tổ thợ — Cấm 2 tổ đục chung 1 bức tường",
    "eli6": "Muốn sửa nhà nhanh gấp đôi, bạn thuê Tổ A sơn phòng ngủ (File A) và Tổ B lát gạch nhà bếp (File B) chạy song song (Multi-Agent). Luật sống còn là File Ownership (Quyền sở hữu file): tuyệt đối CẤM giao 2 tổ cùng sửa chung 1 file trong cùng 1 lúc kẻo đánh nhau đè nát code!",
    "plain": "Kỹ thuật điều phối nhiều AI Agent làm việc đồng thời trên các mô-đun độc lập (kèm Git worktree hoặc chia ranh giới file rạch ròi) để tăng tốc mà không gây xung đột merge.",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Khi dự án của bạn đã tách Modular gọn gàng (như Học Viện hay S16), bạn hoàn toàn có thể giao 1 Agent sửa CSS/UI trong `css/` song song 1 Agent viết bài test trong `tests/` mà 0 xung đột!",
    "promptCmd": "Chia đợt thi công này thành 2 luồng Multi-Agent độc lập có File Ownership rạch ròi (Luồng 1 chỉ sở hữu các file [...], Luồng 2 chỉ sở hữu các file [...], 0 file giao nhau)."
  },
  {
    "id": "T75",
    "group": "E",
    "source": "ext36",
    "refFile": "Bài 33",
    "name": "RAG, Embeddings & Vector DB",
    "vn": "Cho AI thi 'mở sách' bằng tọa độ GPS của ý nghĩa",
    "eli6": "Khi kho sách Tiếng Anh hoặc kho ghi chú VAM phình lên 5.000 trang, bạn KHÔNG thể nhét hết vào 1 lượt chat! RAG cho AI 'thi được mang tài liệu': máy cắt sách thành từng miếng vừa ăn (Chunking), biến mỗi miếng thành 'tọa độ GPS của ý nghĩa' (Embeddings) cất vào Vector DB. Khi bạn hỏi, máy tìm đúng 5 đoạn sát nghĩa nhất đưa cho AI đọc rồi mới trả lời -> 0 ảo giác, siêu rẻ Token!",
    "plain": "Kiến trúc truy xuất tăng cường (Retrieval-Augmented Generation) tìm kiếm theo ngữ nghĩa để cấp đúng đoạn dữ liệu liên quan cho LLM trả lời chính xác trên kho tài liệu khổng lồ.",
    "apps": [
      "VAM",
      "ELT",
      "S16",
      "NEW_APP"
    ],
    "evidence": "Hiện tại NotebookLM đã làm sẵn RAG miễn phí cực ngon cho bạn; sau này khi muốn tự nhúng tìm kiếm ngữ nghĩa trực tiếp vào VAM Cloud Pro (Ý tưởng Scale-Up), bạn dùng ngay Supabase `pgvector` + Gemini Embeddings!",
    "promptCmd": "Thiết kế đường ống RAG gọn nhẹ (Chunking có overlap + Gemini Embeddings + Supabase pgvector) để tra cứu chính xác trên kho tài liệu lớn mà không nhét quá tải Context Window."
  },
  {
    "id": "T76",
    "group": "E",
    "source": "ext36",
    "refFile": "Bài 36",
    "name": "SePay / VietQR & Payment Webhook",
    "vn": "Quầy thu ngân chuyển khoản tự động 24/7 tại Việt Nam",
    "eli6": "Nếu sau này bạn bán tài khoản S16, khóa ôn TS10 hay bộ công cụ ELT cho giáo viên/phụ huynh Việt Nam: VietQR hiện mã QR chuyển khoản có sẵn nội dung mã đơn; SePay canh tin nhắn biến động số dư ngân hàng 24/7 rồi lập tức bắn 1 tín hiệu (Webhook có xác thực chữ ký!) về máy chủ của bạn để tự động mở khóa VIP trong 5 giây ngay cả lúc 2 giờ sáng bạn đang ngủ! (Còn bán ra nước ngoài thì dùng Stripe / Polar).",
    "plain": "Cơ chế tích hợp cổng thanh toán tự động (SePay/VietQR nội địa hoặc Stripe/Polar quốc tế) dùng Webhook đã xác thực chữ ký và Idempotency để tự động kích hoạt dịch vụ.",
    "apps": [
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Mảnh ghép cuối cùng biến các sản phẩm EdTech tâm huyết của `BAIGIAIDENROI.COM` thành hệ thống kinh doanh tự động hóa hoàn toàn mà không cần ngồi soi từng ảnh chụp chuyển khoản Zalo!",
    "promptCmd": "Thiết kế luồng thanh toán tự động bằng SePay + VietQR cho sản phẩm [TEN_SAN_PHAM]: tạo mã đơn duy nhất, endpoint nhận Webhook có xác thực API Key/chữ ký, kiểm tra Idempotency chống cộng đúp và tự động nâng cấp tài khoản."
  }
]);
