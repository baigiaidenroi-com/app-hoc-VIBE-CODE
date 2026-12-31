/* FILE: data/ext36/c5_part2.js | CHANG 5 PHAN 2: K30 -> K34 (LLM API, MCP SERVER, SKILLS/HOOKS, RAG, AGENT PRODUCTION) */
Object.assign(window.HV_DATA.extUnits, {
  "K30": {
    "id": "K30",
    "mantra": "Bọc LLM API sau 1 module `llm.py` duy nhất — Nắm 6 vũ khí (Streaming · Tool Use · Structured Output · Vision · Prompt Caching · Batch) và bắt lỗi cụ thể (sửa code vs retry)!",
    "tldr": [
      "Mở 'nắp capo' tự gọi LLM API ('Bếp trung tâm') qua SDK chính thức của 3 hãng: **Google (`google-genai`)**, **Claude (`anthropic`)**, **OpenAI (`openai`)** — cùng 1 tư duy (gửi `model + system + messages`, nhận `content + usage`) và mẹo bọc sau 1 file `llm.py` duy nhất để mai sau đổi hãng chỉ sửa 1 chỗ!",
      "Làm chủ **6 vũ khí lập trình AI**: ① **Streaming** (xem bóng đá trực tiếp — bắt buộc cho chat/văn bản dài kẻo timeout & người dùng tưởng treo); ② **Tool Use** (vòng lặp 4 bước nhân viên tổng đài gọi kho, gom mọi `tool_result` vào 1 message); ③ **Structured Output** ('phiếu in sẵn ngân hàng' ép JSON chuẩn 100% bằng Pydantic/JSON Schema); ④ **Vision** (ảnh hóa đơn -> JSON); ⑤ **Prompt Caching** ('pha sẵn cốt cà phê', cấm chèn `datetime.now()` vào đầu làm vỡ cache!); ⑥ **Batch API** (tiệm giặt ủi — giảm ~50% giá cho việc không gấp!).",
      "Vận hành app thật không sập: phân loại rạch ròi mã lỗi **không retry** (`400`, `401/403`, `404` -> sửa code/key!) vs **retry có Exponential Backoff** (`429`, `5xx/529`), luôn kiểm tra `stop_reason` (`max_tokens`, `tool_use`, `refusal`) và đặt timeout."
    ],
    "sections": [
      {
        "heading": "1. Ba 'Bếp Trung Tâm' (Gemini · Claude · OpenAI) & Mẹo Bọc Module `llm.py`",
        "body": "App của bạn không cần tự huấn luyện AI — chỉ gửi phiếu đặt hàng (`model`, `max_tokens`, `system`, `messages`) sang bếp trung tâm và nhận về câu trả lời + hóa đơn Token (`usage`). Nhớ: API KHÔNG tự nhớ — muốn chat nhiều lượt phải tự gửi lại lịch sử `messages`!\n• **Google Gemini (`google-genai`):** Mạnh đa phương tiện, ngữ cảnh cực dài, Flash/Lite siêu rẻ & có Free-Tier.\n• **Claude (`anthropic` — Messages API):** Mạnh code, tool use, văn bản dài.\n• **OpenAI (`openai` — Responses API):** Hệ sinh thái rộng.\n• ✅ **Mẹo kiến trúc vàng:** Đừng rải lệnh gọi SDK khắp 20 file! Hãy bọc vào duy nhất 1 module `llm.py` với vài hàm gọn (`ask()`, `extract_json()`) — mai sau đổi model, đổi hãng, thêm xoay 18 Key hay ghi log chỉ sửa đúng 1 nơi!"
      },
      {
        "heading": "2. Bốn Vũ Khí Năng Lực: Streaming · Tool Use · Structured Output · Vision",
        "body": "• **Streaming (Xem bóng đá trực tiếp):** Hiện từng mẩu chữ ngay giây đầu tiên qua Server-Sent Events (SSE) — bắt buộc cho màn hình chat và câu trả lời dài để người dùng không tưởng app treo và tránh HTTP Timeout!\n• **Tool Use (Nhân viên tổng đài nhờ kho tra đơn):** Model KHÔNG tự chạy code — nó trả về yêu cầu `tool_use`, code của bạn chạy hàm thật rồi gửi lại `tool_result` (nhớ 3 lỗi hay gặp: giữ nguyên block `tool_use` trước đó, gom mọi `tool_result` song song vào 1 message `user`, và báo `is_error: true` rõ nếu tool lỗi!).\n• **Structured Output ('Phiếu in sẵn ngân hàng'):** Truyền Schema (Pydantic / JSON Schema) để API ép đầu ra khớp khuôn 100% — hết vĩnh viễn cảnh `JSON.parse()` bị vỡ vì AI thêm chữ giải thích thừa!\n• **Vision + Structured Output:** Gửi ảnh chụp hóa đơn/đề thi/vở phạt -> ra thẳng JSON sạch ghi vào Google Sheets/Supabase!"
      },
      {
        "heading": "3. Hai 'Nút Tiết Kiệm Khủng' (Prompt Caching · Batch API) & Xử Lý Lỗi Production",
        "body": "• **Prompt Caching ('Pha sẵn bình cốt cà phê'):** Phần tài liệu/hướng dẫn dài lặp lại để phía TRƯỚC điểm cắt cache; phần câu hỏi khách để SAU. **⚠️ Bẫy vỡ cache:** Chèn giờ hiện tại `{datetime.now()}` vào đầu System Prompt hay đổi thứ tự tool là thay đổi 1 byte tiền tố -> `cache_read_tokens = 0`!\n• **Batch API ('Tiệm giặt ủi' — rẻ hơn ~50%):** Không lấy ngay mà hẹn vài giờ sau — cực đỉnh để xử lý hàng nghìn từ vựng, mô tả sản phẩm hay dịch cả kho đề!\n• **Xử lý lỗi chuẩn Production (Shipper giờ cao điểm):**\n  - `400` (request sai), `401/403` (sai key), `404` (sai tên model) ==> **KHÔNG retry**, phải sửa code/key!\n  - `429` (rate limit), `5xx / 529` (quá tải) ==> **Retry có Exponential Backoff** (`1s → 2s → 4s`) hoặc xoay Key/Model dự phòng!\n  - Luôn kiểm tra `stop_reason` (`max_tokens` = câu trả lời bị cắt ngang!) và đặt `timeout`."
      }
    ],
    "geminiBridge": "• **Nâng cấp ngay cho 4 App (`ELT`, `VAM`, `MedFlow`, `S16 ocr_studio`) dùng `Gemini API`:**\n  1. **Structured Output (`responseMimeType: 'application/json'` + `responseSchema`):** Áp dụng ngay cho `ocr_studio` (S16) và `ELT` để JSON câu hỏi TS10/từ vựng không bao giờ vỡ ngoặc!\n  2. **Gemini Context Caching & Batch API:** Khi cần soạn hàng loạt 500 từ vựng/poster cho `BAIGIAIDENROI.COM` không gấp, Gemini Batch API tiết kiệm 50% chi phí!\n  3. **Mẹo tránh vỡ Prompt Cache:** Đừng bao giờ chèn `new Date()` / timestamp hiện tại vào đầu System Prompt trong `ELT` hay `VAM`!",
    "fomoNote": "Tuyệt đối ghi nhớ chốt bảo mật cuối Bài 30: Mọi lời gọi LLM API (kèm API Key) CHỈ chạy ở phía Server (GAS / Vercel Proxy / Python Local), 0 bao giờ gọi trực tiếp từ code trình duyệt!",
    "prompts": [
      {
        "title": "Tạo Module Bọc `llm_gateway` Chuẩn Đủ Structured Output + Retry Phân Loại Lỗi",
        "tier": "S",
        "body": "Viết 1 module bọc gọi Gemini API gọn sạch (`<=150` dòng, [Python / JS]) cho [TEN_APP] theo chuẩn Bài 30:\n1. Hỗ trợ `ask_text()`, `ask_stream()` và `extract_json(schema)` (ép Structured Output JSON 100%).\n2. Giữ tiền tố System Prompt ổn định (không chèn timestamp vào đầu để ăn Prompt Caching).\n3. Bắt lỗi phân loại rõ: không retry `400/401/404`, chỉ retry Exponential Backoff / xoay Key cho `429/5xx`, đặt `timeout=60s` và kiểm tra `stop_reason == max_tokens`."
      }
    ],
    "improves": [
      {
        "title": "Nâng cấp tầng gọi Gemini API của `S16 ocr_studio` & `ELT` lên Structured JSON Output + Cấm chèn giờ vào đầu System Prompt",
        "apps": [
          "S16",
          "ELT",
          "VAM",
          "MEDFLOW"
        ],
        "impact": "P1",
        "detail": "Triệt tiêu hoàn toàn lỗi AI trả JSON lẫn chữ giải thích làm văng parser, đồng thời giữ tiền tố System Prompt bất biến để tận dụng Prompt Caching tăng tốc & giảm Token.",
        "fileHint": "S16/ocr_studio/modules/stage3_ocr_hybrid.py & ELT/gas_backend/Mã.js",
        "noGo": "Không retry mù quáng các lỗi `400`/`401`/`404`; không bỏ kiểm tra `stop_reason == max_tokens` (tránh cắt cụt đề thi âm thầm).",
        "testCheck": "Gửi 10 ca trích xuất JSON (kể cả đề khó) -> 10/10 parse JSON thành công 0 lỗi; thử key sai báo lỗi thân thiện không retry vô ích.",
        "lockRule": "Bọc toàn bộ lời gọi LLM sau 1 module duy nhất; ép Structured Output cho mọi dữ liệu cấu trúc; phân loại lỗi sửa-code vs retry."
      }
    ],
    "quiz": [
      {
        "q": "Bạn bật Prompt Caching cho tài liệu chính sách dài 20 trang, nhưng khi xem log thấy `cache_read_input_tokens` lúc nào cũng bằng `0`! Thủ phạm kinh điển nhất là gì?",
        "options": [
          "A. Bạn lỡ chèn chuỗi động như `Hôm nay là {datetime.now()}` vào ĐẦU System Prompt (trước điểm cắt cache), làm thay đổi tiền tố mỗi giây nên Cache bị vỡ 100%!",
          "B. Do tài liệu dài quá 1 trang",
          "C. Do mạng Wi-Fi mạnh quá",
          "D. Do không dùng Streaming"
        ],
        "ans": 0,
        "explain": "Prompt Cache khớp theo tiền tố tuyệt đối từng byte — mọi nội dung tĩnh để lên đầu, mọi thứ thay đổi (ngày giờ, câu hỏi khách) đẩy xuống cuối sau điểm cắt!"
      },
      {
        "q": "Trong xử lý lỗi gọi LLM API, cặp mã lỗi nào **TUYỆT ĐỐI KHÔNG NÊN RETRY** (thử lại chỉ vô ích) và cặp mã lỗi nào **NÊN RETRY CÓ EXPONENTIAL BACKOFF**?",
        "options": [
          "A. Không retry `400` (sai cú pháp), `401/403` (sai key), `404` (sai model) -> phải sửa code/key! Chỉ retry có thời gian chờ tăng dần cho `429` (rate limit) và `5xx/529` (server quá tải)",
          "B. Cứ thấy lỗi nào cũng retry 20 lần liên tiếp",
          "C. Không bao giờ retry lỗi 429",
          "D. Chỉ retry lỗi 401 sai API key"
        ],
        "ans": 0,
        "explain": "Nhập sai địa chỉ (400/404) hay sai chìa khóa (401) thì bấm gọi lại 100 lần vẫn lỗi — chỉ đợi thử lại khi shipper giờ cao điểm (429/529)!"
      },
      {
        "q": "Bạn cần tạo mô tả/phiếu từ vựng cho 3.000 từ tiếng Anh chuẩn bị cho học kỳ sau (không cần lấy ngay trong 5 giây). Cách gọi API nào kinh tế nhất?",
        "options": [
          "A. Gọi Streaming bằng Model đắt nhất từng từ một",
          "B. Dùng **Batch API** (giống tiệm giặt ủi hẹn lấy sau -> giá rẻ hơn ~50%) kết hợp Model nhỏ nhanh (Flash-Lite / Haiku) và gắn `custom_id` để khớp kết quả trả về!",
          "C. Copy-paste tay 3.000 lần vào khung chat",
          "D. Mở 100 tab trình duyệt cùng lúc"
        ],
        "ans": 1,
        "explain": "Batch API + Model nhỏ là đòn bẩy tiết kiệm cực khủng cho mọi tác vụ xử lý lô không cần tức thì!"
      },
      {
        "q": "Khi câu trả lời của LLM đột ngột bị đứt nửa chừng giữa câu, tham số nào trong phản hồi API cho bạn biết nguyên nhân chính xác là do chạm trần độ dài?",
        "options": [
          "A. `stop_reason == \"max_tokens\"` (cần tăng `max_tokens` hoặc chia nhỏ yêu cầu)",
          "B. `status == 200`",
          "C. `temperature == 0`",
          "D. `cache_read == 0`"
        ],
        "ans": 0,
        "explain": "Luôn kiểm tra `stop_reason` trong code thật để phát hiện ngay khi bài bị cắt ngang (`max_tokens`) hay bị từ chối (`refusal`)!"
      }
    ]
  },
  "K31": {
    "id": "K31",
    "mantra": "Tự viết MCP Server cực nhanh bằng FastMCP (Python) — Với `stdio` TUYỆT ĐỐI CẤM `print()`/`console.log()` ra `stdout`, và luôn test bằng MCP Inspector trước!",
    "tldr": [
      "Khi nào tự viết MCP Server: chỉ dùng trong 1 app thì gọi Tool Use trực tiếp (Bài 30) là đủ; khi muốn viết **1 'ổ cắm USB-C' duy nhất** để Antigravity, Claude, Codex, Cursor cùng cắm vào đọc dữ liệu riêng của bạn -> hãy tự xây MCP Server!",
      "Hai cách viết nhanh nhất: TypeScript (`@modelcontextprotocol/server` v2 + Zod) hoặc siêu gọn với **Python FastMCP** (`@mcp.tool`, `@mcp.resource` — chỉ ~25 dòng code là chạy!). **Cảnh báo kinh điển với `stdio`:** `stdout` là đường dây chở tin nhắn JSON -> 1 dòng `print()`/`console.log()` lạc vào sẽ làm hỏng kết nối ngay (phải log ra `stderr` hoặc file!).",
      "Chọn đúng Transport (**`stdio`** = điện thoại nội bộ trên máy bạn vs **`Streamable HTTP`** = tổng đài mạng cho nhiều người — thay thế SSE cũ, BẮT BUỘC xác thực OAuth/Token), test độc lập bằng **MCP Inspector** và thiết kế Tool 'dễ hiểu cho nhân viên mới AI' (ít mà trọn việc, kết quả phân trang gọn, lỗi kèm hướng dẫn sửa, gắn `readOnlyHint`/`destructiveHint`)."
    ],
    "sections": [
      {
        "heading": "1. Tự Làm 'Ổ Cắm Chuẩn' Với Python FastMCP (Chỉ 25 Dòng!) & Bẫy `stdout` Kinh Điển",
        "body": "Với Python **FastMCP** (`pip install fastmcp` / `uv add fastmcp`), bạn chỉ cần viết hàm Python bình thường có type hint + docstring, gắn `@mcp.tool` hoặc `@mcp.resource(\"kho://...\")` là tự động sinh Schema hoàn chỉnh!\n• **⚠️ LỖI KINH ĐIỂN VỚI `stdio` (`print` / `console.log`):** Khi chạy cục bộ qua `stdio`, luồng `stdout` là dây cáp truyền gói tin giao thức MCP. Chỉ cần 1 dòng `print(\"dang chay...\")` hay `console.log(\"debug\")` chen vào là Client báo lỗi `JSON parse error` không kết nối được! **Mọi log BẮT BUỘC ghi ra `stderr` (`console.error` / `logging` ra file)!**\n• **Test trước bằng MCP Inspector (`npx @modelcontextprotocol/inspector`):** Mở giao diện web test từng Tool độc lập trước khi cắm vào Agent -> tách bạch rõ 'Server mình viết lỗi' hay 'Agent hiểu nhầm mô tả Tool'!"
      },
      {
        "heading": "2. `stdio` vs `Streamable HTTP` & 5 Nguyên Tắc Thiết Kế Tool 'AI Nhìn Là Hiểu Ngay'",
        "body": "• **`stdio` (Điện thoại bàn nội bộ):** Agent tự khởi chạy trên máy bạn, siêu nhanh, dùng biến môi trường máy bạn -> Hợp cho công cụ cá nhân (đọc kho đề TS10, đọc file Local).\n• **`Streamable HTTP` (Tổng đài công ty — thay cho chuẩn SSE cũ):** Chạy trên mạng cho nhiều người/thiết bị -> BẮT BUỘC có xác thực (OAuth hoặc Bearer Token).\n\n✨ **5 Nguyên tắc thiết kế Tool tốt cho AI:**\n1. Mô tả nói rõ **làm gì · khi nào dùng · khi nào KHÔNG dùng** và định dạng tham số (VD: `'Tra tồn kho 1 mã dạng BT-xxx; KHÔNG dùng để tìm theo tên'`).\n2. **Ít Tool, mỗi Tool trọn 1 tác vụ** (hơn 4 Tool CRUD vụn vặt).\n3. **Kết quả trả về gọn, có tham số `gioi_han=10`/phân trang** (cấm đổ cả bảng 3.000 dòng làm nổ Context Window!).\n4. **Báo lỗi có hướng dẫn sửa (`ToolError`):** Thay `'Error 500'` bằng `'Không tìm thấy \"ấm tử sa\", hãy thử từ khóa ngắn hơn như \"ấm\"'` để Agent tự biết cách gọi lại đúng!\n5. Tách Tool đọc vs Tool ghi/xóa và gắn gợi ý (`readOnlyHint`, `destructiveHint`) để Host biết hỏi xác nhận."
      },
      {
        "heading": "3. Bảo Mật Nằm Ở Server (Không Trông Vào 'AI Sẽ Ngoan')",
        "body": "Agent có thể bị Prompt Injection lừa gọi Tool sai ý -> 6 lớp khiên bắt buộc đặt ngay trong MCP Server: (1) Bí mật đọc từ biến môi trường, không bao giờ trả ngược trong kết quả Tool; (2) Bắt buộc OAuth/Bearer Token cho Remote HTTP; (3) Phân quyền theo từng User / RLS; (4) DB user chỉ cấp đặc quyền tối thiểu (`read-only` cho server tra cứu); (5) Validate đầu vào bằng Zod/Pydantic + truy vấn tham số hóa chống SQL Injection; (6) Rate limit + giới hạn dung lượng trả về + ghi Log ai gọi gì lúc nào."
      }
    ],
    "geminiBridge": "• **Ứng dụng siêu thực tế cho chính bạn với FastMCP (Python) + Google Antigravity:**\n  - Bạn có thể viết đúng 1 file Python `fastmcp_elt_vault.py` (~80 dòng, chạy siêu nhẹ trong `.venv` máy 12GB RAM) phơi bày 2 Tool **chỉ-đọc**: `tim_de_ts10(tu_khoa, gioi_han=5)` và `doc_muc_bug_ledger(ma_loi)` -> cắm vào Antigravity là Agent tra cứu thẳng kho đề Tiếng Anh & sổ 123 lỗi ELT trong 1 giây mà không phải mở đọc cả đống file nặng!",
    "fomoNote": "Nhớ đúng ranh giới Bài 31: Chỉ cần 1 tính năng gọi hàm trong nội bộ 1 App -> dùng Tool Use (Bài 30) cho gọn, KHÔNG cần vẽ vời dựng MCP Server thừa! Chỉ dựng MCP Server khi muốn nhiều Agent/IDE cùng cắm vào nguồn dữ liệu chung.",
    "prompts": [
      {
        "title": "Viết MCP Server Cá Nhân Siêu Nhẹ Bằng Python FastMCP (Chỉ-Đọc, 0 `print` Ra `stdout`)",
        "tier": "S",
        "body": "Viết 1 MCP Server gọn nhẹ (`<=120` dòng) bằng Python `fastmcp` (transport `stdio`) chạy trong `.venv` Windows để Antigravity tra cứu [KHO_DE_TS10 / BUG_LEDGER / KHO_VAM] của tôi:\n1. Tạo đúng 2 Tool chỉ-đọc (`tim_kiem` có `gioi_han=10` & `xem_chi_tiet`) với docstring ghi rõ khi nào dùng / không dùng và `ToolError` có gợi ý sửa nếu không tìm thấy.\n2. Tạo 1 Resource `vault://quy-chuan` đọc file quy chuẩn.\n3. TUYỆT ĐỐI KHÔNG dùng `print()` ra `stdout` (mọi log ghi qua `RotatingFileHandler` ra file hoặc `stderr`).\n4. Kèm hướng dẫn test bằng `npx @modelcontextprotocol/inspector` và đoạn cấu hình cắm vào Antigravity."
      }
    ],
    "improves": [
      {
        "title": "Xây 1 FastMCP Server chỉ-đọc nhẹ RAM (`vault_mcp.py`) cho phép Antigravity tra nhanh Kho Đề & Sổ Lỗi 4 App",
        "apps": [
          "VAM",
          "ELT",
          "S16",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Tận dụng sức mạnh Python FastMCP Bài 31 để viết 1 lần 'ổ cắm USB-C' chỉ-đọc siêu gọn (<=120 dòng) phục vụ tra cứu kho đề TS10, `BUG_LEDGER.md` và ghi chú VAM ngay trong Antigravity mà không đốt Token đọc cả file lớn.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\mcp_vault\\server.py",
        "noGo": "Cấm dùng `print()` ra `stdout` ở transport `stdio`; cấm cấp Tool xóa/ghi đè dữ liệu gốc.",
        "testCheck": "Chạy `npx @modelcontextprotocol/inspector` gọi thử đủ 2 Tool + 1 ca nhập sai trả gợi ý `ToolError` rõ ràng.",
        "lockRule": "Mọi MCP Server tự viết bắt buộc test qua MCP Inspector, giới hạn số dòng trả về, log ra file/`stderr` và mặc định quyền chỉ-đọc."
      }
    ],
    "quiz": [
      {
        "q": "Bạn vừa tự viết một MCP Server chạy qua `stdio`, nhưng khi cắm vào Agent thì báo lỗi `JSON parse error` khó hiểu. Mở code ra thấy có dòng `print('Server da nhan lenh!')` (hoặc `console.log`). Nguyên nhân là gì?",
        "options": [
          "A. Với transport `stdio`, luồng `stdout` là đường dây truyền gói tin JSON giao thức MCP — in chữ debug bằng `print`/`console.log` ra `stdout` làm hỏng cấu trúc gói tin! Phải ghi log ra `stderr` hoặc file!",
          "B. Do câu tiếng Việt không có dấu",
          "C. Do Python không hỗ trợ MCP",
          "D. Do mạng Internet bị chậm"
        ],
        "ans": 0,
        "explain": "Đây là lỗi số 1 của mọi người mới viết MCP Server `stdio` — nhớ luôn dùng `stderr` hoặc `logging` ra file!"
      },
      {
        "q": "Công cụ nào giúp bạn mở giao diện web bấm gọi thử từng Tool của MCP Server vừa viết để biết lỗi do **Server** hay do **Agent hiểu sai mô tả**?",
        "options": [
          "A. Microsoft Paint",
          "B. **MCP Inspector** (`npx @modelcontextprotocol/inspector`)",
          "C. Windows Calculator",
          "D. File `.gitignore`"
        ],
        "ans": 1,
        "explain": "Test bằng MCP Inspector trước khi cắm vào Agent giúp tiết kiệm 80% thời gian debug!"
      },
      {
        "q": "Khi nào bạn nên dùng transport **`Streamable HTTP`** (thay cho `stdio`) và bắt buộc phải bổ sung lớp gì?",
        "options": [
          "A. Khi triển khai Server từ xa trên mạng cho nhiều người/nhiều máy/web app dùng chung — và BẮT BUỘC phải bật xác thực (OAuth hoặc Bearer Token) + phân quyền chặt!",
          "B. Khi chạy 1 mình trên máy cá nhân không cần mạng",
          "C. Khi muốn bỏ qua bảo mật",
          "D. Không bao giờ nên dùng HTTP"
        ],
        "ans": 0,
        "explain": "Nội bộ 1 máy dùng `stdio` cho siêu gọn; mở ra mạng cho nhiều thiết bị dùng `Streamable HTTP` kèm lớp khóa xác thực!"
      },
      {
        "q": "Tại sao khi thiết kế Tool tìm kiếm cho MCP Server, bạn BẮT BUỘC nên đặt tham số `gioi_han=10` (phân trang) thay vì trả về toàn bộ 3.000 dòng sản phẩm?",
        "options": [
          "A. Vì mỗi ký tự Tool trả về đều đổ thẳng vào Context Window của Agent — trả 3.000 dòng sẽ làm đầy mặt bàn, đốt sạch Token và làm AI bị lú!",
          "B. Vì JSON không chứa được quá 10 dòng",
          "C. Vì Python không đọc được 3.000 dòng",
          "D. Cho khó tìm hơn"
        ],
        "ans": 0,
        "explain": "Thiết kế Tool trả dữ liệu vừa đủ + báo lỗi có hướng dẫn sửa giúp Agent hoạt động chính xác gấp nhiều lần!"
      }
    ]
  },
  "K32": {
    "id": "K32",
    "mantra": "Cần 'chắc chắn 100%' dùng Hook; việc tính toán chính xác đẩy sang `scripts/` bên trong Skill; đo chất lượng bằng Eval (có vs không có Skill) chứ không bằng cảm giác!",
    "tldr": [
      "Bức tranh 'Nhượng quyền quán phở': **Skill** (sổ công thức 3 tầng mở dần: `SKILL.md` <500L + `scripts/` tính toán cứng + `references/` + `assets/` khuôn mẫu) · **Hook** (cảm biến nhiệt độ 90°C chắc chắn 100% nhận JSON qua `stdin`, trả `exit 2` để chặn!) · **MCP** (nhà cung cấp nguyên liệu) · **Subagent** (nhân viên chuyên trách) · **Plugin** (thùng nhượng quyền đóng gói tất cả, có phiên bản Semver).",
      "Mẹo cực đỉnh cho Hook `PostToolUse`: Thay vì chạy Prettier format cả dự án (chậm & sửa lan), đọc `tool_input.file_path` từ JSON `stdin` bằng script Node nhỏ để **CHỈ format đúng 1 file vừa sửa** trong 0.1 giây!",
      "Đo chất lượng Skill bằng **Eval thực chứng** (nấu 2 nồi cho khách nếm mù: có Skill vs Baseline không Skill) trên **3 tiêu chí**: ① Kích hoạt đúng (Positive cases) · ② KHÔNG kích hoạt nhầm (Negative cases — cực hay bị quên!) · ③ Kết quả tốt hơn & xử lý đúng file lỗi!"
    ],
    "sections": [
      {
        "heading": "1. Giải Phẫu Skill 'Hàng Xịn' 4 Thư Mục & Luật Đẩy Việc Cứng Sang `scripts/`",
        "body": "Một Skill nâng cao (VD: `bao-cao-doanh-thu/`) tách rõ 4 tầng để vừa mạnh vừa siêu tiết kiệm Token:\n• `SKILL.md` (<500 dòng): Điều hướng quy trình + `description` sắc bén (nói rõ làm gì + đầu vào + cụm từ hay nói + **khi nào KHÔNG dùng**, VD: `'Không dùng cho báo cáo tồn kho'`).\n• `scripts/tong_hop.py`: **Việc cần chính xác 100% (cộng tiền 3.000 dòng CSV, đếm từ, lọc Plain Text `=>`) ĐẨY HẾT SANG SCRIPT!** Đặc biệt: script chỉ được chạy chứ không cần nạp code vào Context -> vừa đúng 100% vừa 0 tốn Token!\n• `references/dinh-nghia-chi-so.md`: Tài liệu chuyên sâu chỉ đọc khi cần.\n• `assets/mau-bao-cao.md`: Khuôn mẫu để điền kết quả.\n• Thêm `disable-model-invocation: true` cho Skill nhạy cảm (deploy/đăng bài) để AI không tự ý kích hoạt!"
      },
      {
        "heading": "2. Hooks Nâng Cao (`stdin` JSON · `exit 2` Chặn Cứng · Format Đúng 1 File Vừa Sửa)",
        "body": "Hook là cảm biến siêu thị (AI không thể bỏ qua được!). Mọi Hook nhận dữ liệu JSON qua `stdin` (`tool_name`, `tool_input.file_path`) và có 2 mã thoát vàng:\n• `exit 0`: Cho qua êm đẹp.\n• `exit 2`: **CHẶN NGAY** hành động ở `PreToolUse` (VD: chặn sửa `.env`, cấm `git push --force`) và gửi lời nhắn ở `stderr` cho AI đọc hiểu lý do!\n• **Mẹo tăng tốc `PostToolUse`:** Script `format.mjs` đọc đúng `tool_input.file_path` từ `stdin` rồi chỉ format duy nhất file vừa sửa (dùng Node API để chạy mượt trên cả Windows lẫn macOS không lỗi dấu cách!) — dự án 1.000 file vẫn chạy tức thì!\n• **Test Hook cực dễ:** Bơm thẳng JSON mẫu qua `echo '{\"tool_input\":{\"file_path\":\".env\"}}' | node chan-env.mjs` kiểm tra đúng mã thoát `2`!"
      },
      {
        "heading": "3. Skill Evals (Đo Bằng Số Không Bằng Cảm Giác) & Đóng Gói Plugin Semver",
        "body": "• **Eval Skill theo 3 tiêu chí (bắt đầu gọn 5–10 case):** (1) Câu khớp -> phải kích hoạt đúng; (2) Câu gần nghĩa nhưng khác việc ('tồn kho' vs 'doanh thu') -> **KHÔNG được nhảy vào nhầm**; (3) Câu dữ liệu lỗi (thiếu cột) -> phải báo đúng cột thiếu không bịa số! Chạy so sánh **Có Skill vs Baseline Không Skill**, sửa `description`/quy trình rồi đo lại — đặc biệt chạy lại mỗi khi hãng ra Model đời mới!\n• **Đóng gói Plugin (`plugin.json` + `marketplace.json`):** Gom Skills + Agents + Hooks + `.mcp.json` + `evals/` vào 1 thùng nhượng quyền đánh số phiên bản **Semver (`MAJOR.MINOR.PATCH`)** + ghi `CHANGELOG`, chạy validate & eval trong CI trước khi phát hành. Nhớ tắt plugin không dùng vì mỗi skill bật lên đều chiếm chút Context!"
      }
    ],
    "geminiBridge": "• **Cực kỳ khớp với triết lý của Học Viện & Hệ sinh thái 4 App của bạn:**\n  - Kỹ thuật **'Skill có `scripts/` cho việc cứng + `assets/` khuôn mẫu'** chính là công thức hoàn hảo cho bộ công cụ soạn giảng `BAIGIAIDENROI.COM`: `SKILL.md` điều phối sư phạm + `scripts/plain_text_guard.py` (ép 100% `=>`, 0 `**`, 0 từ `'bé'`) + `assets/mau-phieu-global-success.txt`!\n  - Đừng quên bước **Eval 5 case (3 đúng + 1 không liên quan + 1 dữ liệu bẩn)** mỗi khi bạn tạo hay sửa bất kỳ Skill/Workflow nào cho Google Antigravity — đặc biệt khi Google nâng cấp đời Gemini mới!",
    "fomoNote": "Một nguyên tắc quản trị gọn nhẹ cho Solo Builder: Bạn chưa cần tự lập 'Chợ Marketplace' công khai nếu chỉ làm cho riêng mình — chỉ cần lưu bộ Skill/Workflow sạch trong `C:\\Dev\\_SHARED_TOOLKIT\\` và kiểm chứng bằng Eval 5–10 case là đủ đẳng cấp chuyên nghiệp!",
    "prompts": [
      {
        "title": "Thiết Kế Skill 4 Tầng Có `scripts/` Cứng & Bộ Eval 5 Case (3 Đúng + 1 Bẫy + 1 Lỗi)",
        "tier": "S+",
        "body": "Giúp tôi nâng cấp quy trình [SOAN_DE_TS10 / BAO_CAO_DIEM_S16 / VA_LOI_4_APP] thành 1 Skill 'hàng xịn' chuẩn Bài 32:\n1. Thiết kế cấu trúc 4 ngăn: `SKILL.md` (`description` nêu rõ CẢ khi nào dùng VÀ khi nào KHÔNG dùng), `scripts/` (đẩy mọi phép cộng/đếm/lọc định dạng sang Python cứng), `references/`, `assets/`.\n2. Viết bộ Eval 5 case (3 case nên kích hoạt, 1 case gần nghĩa KHÔNG được kích hoạt nhầm, 1 case đầu vào thiếu/lỗi) kèm bảng chấm đối chiếu Có Skill vs Không Skill."
      }
    ],
    "improves": [
      {
        "title": "Bổ sung bộ Eval 5 case (có case bẫy không kích hoạt) & tách `scripts/` tính toán cứng cho các Skill tủ",
        "apps": [
          "S16",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng Bài 32: chấm điểm thực chứng chất lượng Skill/Workflow mỗi lần chỉnh sửa hoặc đổi đời Gemini mới, và đảm bảo mọi phép tính/lọc chữ chạy bằng Python cứng thay vì để AI 'nhẩm'.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\skills\\ & evals/",
        "noGo": "Không để Hook `PostToolUse` quét chậm toàn bộ dự án gây lag mỗi lần Agent sửa 1 file; luôn xử lý đúng 1 file vừa sửa.",
        "testCheck": "Chạy đủ 5 case Eval (kể cả case không kích hoạt & case dữ liệu lỗi) đạt 5/5 Pass.",
        "lockRule": "Mọi Skill/Workflow quan trọng phải có `description` nêu rõ 'khi nào KHÔNG dùng', đẩy tính toán sang `scripts/` và có >=5 case Eval."
      }
    ],
    "quiz": [
      {
        "q": "Trong một Agent Skill nâng cao (như 'Báo cáo doanh thu từ 3.000 dòng CSV' hay 'Xuất phiếu Plain Text MS Word'), công việc nào PHẢI đẩy sang file Python trong thư mục `scripts/` thay vì để AI tự làm?",
        "options": [
          "A. Cộng tổng 3.000 dòng tiền, đếm số lượng chính xác, tẩy sạch markdown `**/*` sang `=>` — mọi việc đòi hỏi độ chính xác 100% mang tính cơ học (Deterministic)!",
          "B. Viết 3 dòng nhận xét gợi ý kinh doanh sáng tạo",
          "C. Giải thích ngữ pháp cho học sinh",
          "D. Tóm tắt ý chính của câu chuyện"
        ],
        "ans": 0,
        "explain": "Để Code làm việc chính xác 100% (vừa đúng tuyệt đối vừa tiết kiệm Token), để AI làm phần phân tích và diễn đạt sáng tạo!"
      },
      {
        "q": "Trong Hook `PostToolUse` tự động định dạng code, vì sao cách viết đọc `tool_input.file_path` từ `stdin` để chỉ format ĐÚNG 1 file vừa sửa lại vượt trội hơn việc chạy `prettier --write .` cho cả dự án?",
        "options": [
          "A. Vì chạy tức thì 0.1 giây kể cả khi dự án có 1.000 file và không vô tình sửa lan sang những file cũ bạn chưa muốn đụng!",
          "B. Vì Prettier không chạy được dấu chấm `.`",
          "C. Vì Windows không cho format 2 file",
          "D. Cho code dài hơn"
        ],
        "ans": 0,
        "explain": "Hook chậm sẽ biến mọi thao tác của Agent thành cực hình — giữ Hook siêu nhanh và đúng phạm vi 1 file là chuẩn kỹ sư!"
      },
      {
        "q": "Trong bộ **Eval chấm chất lượng Skill**, vì sao BẮT BUỘC phải có ít nhất 1–2 ca **'Không nên kích hoạt' (Negative cases)** (VD: hỏi về tồn kho khi Skill là báo cáo doanh thu)?",
        "options": [
          "A. Để kiểm chứng xem `description` có bị viết quá rộng khiến Skill nhảy xổ vào làm hỏng những câu hỏi không liên quan hay không!",
          "B. Để bộ Eval dài hơn cho đẹp",
          "C. Để AI bị lỗi chơi",
          "D. Không cần ca này, chỉ cần test ca đúng"
        ],
        "ans": 0,
        "explain": "Một Skill hay kích hoạt nhầm gây phiền và đốt Token còn tệ hơn không có Skill — luôn test cả 2 chiều kích hoạt đúng & không kích hoạt nhầm!"
      },
      {
        "q": "Khi một Hook `PreToolUse` phát hiện Agent đang định chạy lệnh cấm (như sửa `.env` hoặc `git push --force`), Hook báo chặn hành động bằng cách nào?",
        "options": [
          "A. Trả mã thoát `exit 0`",
          "B. Trả mã thoát **`exit 2`** (đồng thời in lý do từ chối ra `stderr` để Harness chặn thao tác và báo cho AI biết lý do!)",
          "C. Khởi động lại máy tính",
          "D. Xóa luôn file đó"
        ],
        "ans": 1,
        "explain": "Nhớ đúng quy ước: `exit 0` = cho qua, `exit 2` = chặn cứng kèm lý do phản hồi ngược cho AI!"
      }
    ]
  },
  "K33": {
    "id": "K33",
    "mantra": "Tài liệu nhỏ <30 trang cứ nhét Prompt + Caching (đừng RAG hóa quá sớm!) — Khi lên RAG: Chunk theo tiêu đề, Hybrid Search + Rerank, phân quyền NGAY trong câu SQL!",
    "tldr": [
      "**RAG ('Thi được mang tài liệu + có Thủ thư giỏi')** = Thủ thư (`Retrieval` tìm đúng 5 đoạn liên quan trong 500 trang) + Sinh viên (`LLM` chỉ đọc 5 đoạn đó viết câu trả lời kèm trích nguồn). **Nguyên tắc chống FOMO:** Sổ tay <30 trang cứ đưa thẳng vào System Prompt + Prompt Caching — chỉ làm RAG khi có hàng trăm/nghìn tài liệu cập nhật thường xuyên!",
      "Hiểu **Embeddings** ('tọa độ GPS của ý nghĩa' đo bằng Cosine Similarity — hỏi 'bánh bị móp' tìm ra 'hàng lỗi vận chuyển' dù không trùng 1 từ khóa!), nhưng phải kết hợp **Hybrid Search (Vector + Từ khóa)** để không trượt mã số/tên riêng (`KM-2026`, `Điều 12.3`) + vòng chung khảo **Reranking** chọn Top-5 từ Top-20!",
      "Bốn chốt sống còn khi xây RAG: ① **Chunking theo cấu trúc `##`** có gắn tiêu đề mục & metadata (`nguon`, `phong_ban`); ② Dùng ngay **`pgvector` trên Supabase** (index HNSW) nếu đã có Postgres; ③ **Đo riêng 2 khâu** bằng Golden Set (`Recall@k` cho Thủ thư vs `Faithfulness` & từ chối câu ngoài tài liệu cho Sinh viên); ④ **Phân quyền NGAY tại câu truy vấn DB** (đừng dặn AI giấu bảng lương sau khi đã nhét bảng lương vào prompt!)."
    ],
    "sections": [
      {
        "heading": "1. Khi Nào Cần RAG (Và Khi Nào ĐỪNG RAG Hóa Quá Sớm) + Bản Đồ GPS Embeddings",
        "body": "• **Nhét thẳng vào Prompt + Caching:** Sổ tay 20–30 trang ít đổi -> rẻ, nhanh, đơn giản nhất (thử cách này TRƯỚC!).\n• **RAG:** Hàng trăm–hàng nghìn tài liệu, hay cập nhật, cần trích nguồn chính xác & phân quyền theo người hỏi.\n• **Fine-tune:** CHỈ dùng để dạy giọng văn/định dạng đặc thù — KHÔNG phù hợp để nạp kiến thức mới hay cập nhật thường xuyên!\n\n🗺️ **Embeddings ('Bản đồ GPS của ý nghĩa'):** Biến mỗi đoạn chữ thành dãy số (vector). Đoạn cùng nghĩa nằm gần nhau (đo bằng Cosine Similarity), nên hỏi `'bánh bị móp có đổi được không?'` vẫn tìm trúng đoạn `'hàng lỗi do vận chuyển'`! **Lưu ý bắt buộc:** Tài liệu lúc nạp và câu hỏi lúc tra PHẢI dùng **cùng 1 model Embedding** hỗ trợ tốt tiếng Việt (Gemini Embeddings / Voyage / OpenAI)."
      },
      {
        "heading": "2. Pipeline RAG 2 Luồng: Chunking Theo Thớ · `pgvector` · Hybrid Search & Rerank",
        "body": "• **Chunking ('Thái thịt bò nấu phở'):** Quá to = loãng chủ đề, tốn Token; quá nhỏ = cụt ngữ cảnh (`'đổi trong 7 ngày'` — đổi cái gì?). Ưu tiên **cắt theo cấu trúc tiêu đề (`##`)**, mục dài mới cắt thêm có chồng lấn (`overlap` 10–20%), và **LUÔN gắn tiêu đề mục vào đầu mỗi chunk** kèm metadata (`nguon`, `cap_nhat`, `phong_ban`) để khi file đổi thì xóa chunk cũ nạp lại (tránh trả lời theo tài liệu cũ!).\n• **Vector DB:** Đang dùng Supabase/Postgres -> bật ngay extension **`pgvector`** + index **HNSW** là đủ mạnh cho đa số dự án vừa & nhỏ (không phải nuôi thêm DB ngoài như Qdrant/Pinecone!).\n• **Hybrid Search (Vector + Từ khóa BM25/Full-Text):** Vector giỏi hiểu nghĩa nhưng hay trượt mã đơn `KM-2026` hay tên riêng -> ghép cả hai cho độ chuẩn cao nhất!\n• **Reranking ('Vòng sơ loại & Chung khảo'):** Vector search chấm nhanh lấy Top-20 -> Reranker chấm kỹ giữ **Top-5 đoạn sát nhất** -> bọc thẻ `<doc id=\"1\">` đưa vào LLM trả lời kèm trích nguồn `[1]` và câu chốt *'Không có trong tài liệu thì nói thẳng chưa đề cập!'*."
      },
      {
        "heading": "3. Đo Lường 2 Khâu Bằng Golden Set & Bảo Mật RAG (Phân Quyền Ở DB + Chống Injection)",
        "body": "Chatbot RAG nói trôi chảy ≠ trả lời đúng! Tạo **Golden Set** (30–50 câu hỏi thật, bắt buộc có **câu bẫy nằm ngoài tài liệu**) đo tách bạch 2 khâu:\n- **Khâu Thủ thư (`Retrieval` — đo tự động 0 tốn LLM):** `Hit rate / Recall@k` (đoạn chứa đáp án có lọt vào Top-5 không?). Thấp -> sửa Chunking, thêm tiêu đề, bật Hybrid Search!\n- **Khâu Sinh viên (`Generation`):** Đúng đáp án (`Correctness`), trung thực không bịa (`Faithfulness`), từ chối đúng câu bẫy ngoài tài liệu. Thêm nút 👍/👎 cho người dùng — mỗi câu 👎 lại bổ sung ngay vào Golden Set!\n\n🛡️ **Bảo mật RAG sống còn:** (1) **Phân quyền NGAY trong câu SQL `WHERE phong_ban = ...` / RLS** TRƯỚC khi đưa vào prompt (nếu đã lỡ nhét bảng lương vào prompt rồi mới dặn AI đừng nói là coi như ĐÃ LỘ!); (2) Bọc tài liệu trong thẻ `<doc>` dặn AI coi đó là dữ liệu, không phải mệnh lệnh (chống Prompt Injection nằm trong tài liệu người ngoài gửi lên!)."
      }
    ],
    "geminiBridge": "• **Áp dụng thực chiến 2 giai đoạn cho Kho Tri Thức VAM & Học Liệu Tiếng Anh của bạn:**\n  - **Giai đoạn hiện tại (0đ siêu tiện):** **NotebookLM (Gemini Notebook)** chính là một hệ thống RAG hoàn chỉnh có sẵn trích nguồn `[1][2]` do Google xây miễn phí cho bạn — cứ lọc sạch tài liệu từ **VAM Vault** & **Học Viện** (nút `📓 Xuất NotebookLM`) nạp sang đó là dùng ngay không cần tốn 1 dòng code hạ tầng!\n  - **Giai đoạn Scale-Up VAM / Kho Đề TS10 (khi vượt >1.000 tài liệu hoặc muốn nhúng chatbot hỏi đáp trực tiếp vào trang web cho học sinh):** Dùng đúng công thức Bài 33 bằng **Gemini Embeddings (`text-embedding-004`) + Supabase `pgvector` + Hybrid Search + lọc quyền theo Khối Lớp (`L6/L7/L8/L9`) ngay trong SQL**!",
    "fomoNote": "Khắc cốt ghi tâm quy tắc Bài 33: Đừng RAG hóa quá sớm! Với tài liệu <30 trang (như quy chế 1 lớp học hay 1 cuốn sổ tay nhỏ), nhét thẳng vào Prompt + Caching hoặc dùng sẵn NotebookLM ngon hơn, rẻ hơn và ít lỗi hơn tự dựng pipeline Vector DB!",
    "prompts": [
      {
        "title": "Thiết Kế Pipeline RAG Chuẩn (`Chunking ##` + `pgvector` + Hybrid Search + Golden Set)",
        "tier": "S+",
        "body": "Thiết kế kiến trúc RAG hoàn chỉnh cho kho tài liệu [VAM / KHO_DE_TIENG_ANH / NOI_BO] dùng **Gemini Embeddings + Supabase `pgvector`**:\n1. Hàm `chunk_markdown()` cắt theo tiêu đề `##` + overlap 15%, gắn sẵn tiêu đề mục & metadata (`nguon`, `khoi_lop/quyen_xem`) và cơ chế xóa chunk cũ theo `nguon` khi re-index chống trùng.\n2. Câu lệnh SQL kết hợp Hybrid Search (`pgvector` HNSW + Full-Text Search) có **lọc phân quyền ngay trong `WHERE`**.\n3. System Prompt bọc `<doc>` bắt buộc trích nguồn `[1]` và từ chối trung thực câu ngoài tài liệu + Mẫu 15 câu Golden Set (gồm 3 câu bẫy) để đo `Recall@5`."
      }
    ],
    "improves": [
      {
        "title": "Dùng NotebookLM cho RAG 0đ hiện tại & lưu bản vẽ `Gemini Embeddings + Supabase pgvector` cho Scale-Up VAM/S16",
        "apps": [
          "VAM",
          "S16",
          "ELT",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Áp dụng đúng Bài 33: không tự dựng Vector DB khi quy mô nhỏ, nhưng chuẩn bị sẵn thiết kế Chunking theo `##`, Hybrid Search, Rerank, Golden Set và lọc phân quyền SQL cho ngày nhúng Chatbot hỏi đáp trực tiếp vào web.",
        "fileHint": "docs/rag_supabase_blueprint.md & tính năng xuất NotebookLM của Học Viện/VAM",
        "noGo": "Cấm lọc quyền bảo mật bằng cách nhắc miệng trong System Prompt sau khi đã nhét tài liệu nhạy cảm vào Context.",
        "testCheck": "Khi xây thử RAG -> chạy Golden Set >=15 câu (có 3 câu ngoài tài liệu) đo riêng `Recall@5` và tỷ lệ từ chối đúng câu bẫy.",
        "lockRule": "Tài liệu <30 trang dùng Prompt+Caching/NotebookLM; RAG thật bắt buộc phân quyền tại câu truy vấn DB, bọc thẻ `<doc>` và đo bằng Golden Set."
      }
    ],
    "quiz": [
      {
        "q": "Một nhân viên phục vụ hỏi chatbot RAG nội bộ về 'bảng lương của giám đốc'. Đâu là vị trí BẮT BUỘC phải chặn quyền xem tài liệu đó?",
        "options": [
          "A. Chặn NGAY TẠI câu truy vấn Database (`WHERE phong_ban = ...` / RLS) trước khi lấy đoạn tài liệu ra khỏi Vector DB — vì hễ bảng lương đã lọt vào Prompt rồi thì dù dặn AI đừng nói vẫn có thể bị lừa lộ ra!",
          "B. Cứ đưa cả bảng lương vào prompt rồi dặn AI 'nhớ giữ bí mật nhé'",
          "C. Ẩn câu trả lời bằng CSS",
          "D. Chỉ cần ghi chú trong README"
        ],
        "ans": 0,
        "explain": "Nguyên tắc thép của bảo mật RAG: dữ liệu người hỏi không có quyền xem TUYỆT ĐỐI KHÔNG ĐƯỢC LỌT VÀO PROMPT!"
      },
      {
        "q": "Vì sao trong hệ thống RAG thực tế, kết hợp **Hybrid Search (Vector Embedding + Tìm kiếm từ khóa)** lại chính xác hơn chỉ dùng mỗi Vector Embedding?",
        "options": [
          "A. Vì Vector rất giỏi hiểu ngữ nghĩa ('bánh móp' -> 'hàng lỗi vận chuyển'), nhưng hay bị trượt với mã số cụ thể hay tên riêng ('mã KM-2026', 'Điều 12.3', 'L0-123') — tìm từ khóa bù hoàn hảo điểm yếu đó!",
          "B. Vì Vector không đọc được tiếng Việt",
          "C. Cho hệ thống chạy chậm hơn",
          "D. Vì Postgres không hỗ trợ Vector"
        ],
        "ans": 0,
        "explain": "Hybrid Search + Rerank (sơ loại Top-20 -> chung khảo Top-5) là công thức chuẩn công nghiệp cho RAG độ chính xác cao!"
      },
      {
        "q": "Khi chatbot RAG trả lời sai 1 câu hỏi của khách, làm sao biết lỗi do **'Thủ thư' (`Retrieval`)** hay do **'Sinh viên' (`Generation`)**?",
        "options": [
          "A. Đo tách bạch 2 khâu: kiểm tra xem đoạn chứa đáp án chuẩn có lọt vào Top-5 trả về từ Vector DB không (`Recall@5`). Không lọt -> lỗi Thủ thư (sửa Chunking/Search); đã lọt mà AI vẫn trả lời sai -> lỗi Sinh viên (siết Prompt/Rerank)!",
          "B. Đoán đại rồi sửa lại toàn bộ code",
          "C. Thay ngay model đắt tiền nhất mà không kiểm tra",
          "D. Xóa bớt tài liệu đi"
        ],
        "ans": 0,
        "explain": "Không đo tách 2 khâu thì bạn sẽ tốn tiền đổi model xịn hơn trong khi lỗi thực chất nằm ở việc Chunking cắt đứt mất câu trả lời!"
      },
      {
        "q": "Bạn có 1 cuốn sổ tay hướng dẫn nội quy lớp học dài 15 trang, mỗi học kỳ mới cập nhật 1 lần. Giải pháp nào hợp lý nhất theo Bài 33?",
        "options": [
          "A. Tự dựng ngay cụm Qdrant + Kubernetes + đường ống Embedding phức tạp",
          "B. Đưa thẳng 15 trang vào System Prompt kết hợp Prompt Caching (hoặc nạp vào NotebookLM miễn phí) — đơn giản, rẻ, chính xác 100%, ĐỪNG RAG hóa quá sớm!",
          "C. Huấn luyện Fine-tune lại 1 LLM từ đầu",
          "D. Không dùng AI nữa"
        ],
        "ans": 1,
        "explain": "Đúng tinh thần YAGNI: luôn bắt đầu bằng giải pháp đơn giản nhất đáp ứng đủ bài toán!"
      }
    ]
  },
  "K34": {
    "id": "K34",
    "mantra": "Đừng dùng dao mổ trâu giết gà: 1 API call → Workflow cứng → mới tới Agent! Ra Production bắt buộc đủ 4 trụ (Tools · Memory · Guardrails · Observability Hộp Đen) + 10 chốt an toàn!",
    "tldr": [
      "Câu hỏi quan trọng nhất Bài 34 (**Workflow vs Agent**): Nhân viên làm theo Checklist cố định (**Workflow** — code điều khiển từng bước, AI chỉ xử lý từng khâu) giải quyết tới 80–90% bài toán thật! Chỉ lên **Agent tự chủ** (Quản lý ca tự lập kế hoạch & chọn tool) khi đạt đủ 4 điều kiện (phức tạp khó rẽ nhánh trước · đáng chi phí/độ trễ · model làm tốt · sai sửa được).",
      "Giải phẫu **Agent Production** gồm Model + 4 thành phần sống còn: **Tools** (MCP/RAG) · **Memory** (ngắn hạn / dài hạn / trạng thái) · **Guardrails** ('Thẻ công ty có hạn mức': đặc quyền tối thiểu, lọc đầu vào/ra, Human-in-the-loop duyệt xóa/hoàn tiền, `max_turns` & ngân sách!) · **Observability** ('Hộp đen máy bay' ghi log `trace_id`, từng bước gọi tool, `ms`, `usage`, che PII!).",
      "So sánh 3 bộ SDK phổ biến (**Claude Agent SDK**, **OpenAI Agents SDK**, **Google ADK** — rất mạnh về Multi-Agent & Workflow Agent của hệ Google!), nắm **6 đòn bẩy tối ưu chi phí/độ trễ** (Prompt Caching #1 -> Gọn context -> Chỉnh Effort -> **Model Routing** như phòng khám phân luồng -> Batch -> Streaming) và **Checklist 10 điều phải có trước khi mở cửa**!"
    ],
    "sections": [
      {
        "heading": "1. Workflow ('Checklist Mở Cửa') vs Agent ('Quản Lý Ca') & 3 Bộ Agent SDK",
        "body": "• **Thang leo độ phức tạp (CHỈ lên bậc khi bậc dưới không đủ):** `1 lần gọi API` → `Workflow nhiều bước do Code điều khiển` → `AI Agent tự chủ`!\n  - Tóm tắt đánh giá sản phẩm mỗi tối hay phân loại 5 nhóm email -> **Workflow** (nhanh, rẻ, dễ kiểm soát 100%).\n  - Tự điều tra & sửa lỗi CI khó rồi mở PR -> **Agent** (vì không thể viết sẵn mọi nhánh tình huống).\n\n• **3 bộ Agent SDK hàng đầu (cùng 1 tư duy vòng lặp, khác hệ sinh thái):**\n  1. **Google ADK (`google-adk`):** Rất mạnh về hệ nhiều Agent, Workflow Agent (tuần tự/song song/lặp), giao thức A2A, chạy thử giao diện ngay bằng lệnh `adk web` và tối ưu cho Gemini!\n  2. **Claude Agent SDK (`claude-agent-sdk`):** Chính là bộ đồ nghề Claude Code dưới dạng thư viện (có sẵn file, bash, MCP, hooks, `max_turns`, trả sẵn `total_cost_usd`).\n  3. **OpenAI Agents SDK (`openai-agents`):** Gọn nhẹ, mạnh về `handoffs` chuyển việc giữa các Agent, Guardrails và Tracing tích hợp."
      },
      {
        "heading": "2. Guardrails ('Thẻ Công Ty Có Hạn Mức') & Hộp Đen Observability + Evals",
        "body": "• **5 lớp Guardrails bắt buộc cho Agent:** (1) Đặc quyền tối thiểu (`allowed_tools` chỉ-đọc, DB read-only); (2) Kiểm tra đầu vào (lọc secret, giới hạn độ dài); (3) Kiểm tra đầu ra (Structured Output, cấm lộ SĐT/PII người khác); (4) **Human-in-the-loop** (hoàn tiền, xóa dữ liệu, gửi tin hàng loạt -> Agent soạn, NGƯỜI bấm duyệt!); (5) Giới hạn cứng (`max_turns`, timeout, trần ngân sách/ngày).\n• **Observability ('Hộp đen máy bay'):** Khi Agent trả lời sai lúc 2 giờ sáng, mở log JSON Lines theo **`trace_id`** thấy ngay từng giây: bước mấy, gọi Tool gì, tham số gì, mất mấy `ms`, tốn bao nhiêu Token (nhớ **che/mask SĐT & email** trong log!).\n• **Agent Evals ('Thi thử trước khi ra trận'):** 20–50 nhiệm vụ thật (có cả ca phải từ chối/hỏi lại) -> chấm bằng Code cứng + Giám khảo LLM + Người kiểm định kỳ. **Tính chi phí theo NHIỆM VỤ HOÀN THÀNH**, không theo 1 request lẻ (request rẻ mà phải làm lại 3 lần thì hóa đắt!)."
      },
      {
        "heading": "3. Phân Luồng Phòng Khám (Model Routing), 6 Đòn Bẩy Chi Phí & Checklist 10 Điều Mở Cửa",
        "body": "• **Model Routing:** Y tá phân luồng trước — ca nhẹ (phân loại/trích xuất) giao Flash-Lite/Haiku; ca thường giao Flash/Sonnet; ca khó (kiến trúc/debug) mới chuyển Giáo sư Pro/Opus!\n• **Thứ tự 6 đòn bẩy tối ưu chi phí & độ trễ:** (1) **Prompt Caching** (dễ & miễn phí nhất — làm đầu tiên!); (2) Gọn Context (kết quả tool ngắn, xóa log cũ); (3) Chỉnh mức suy luận `effort/thinking` thấp cho việc dễ; (4) Model Routing; (5) Batch API cho việc không gấp; (6) Streaming + gọi Tool độc lập song song.\n\n🛡️ **Checklist 10 Điều Phải Có Trước Khi Public:** Key chỉ ở Server · Tool đặc quyền tối thiểu + người duyệt thao tác nguy hiểm · Giới hạn vòng lặp/timeout/ngân sách · Retry/Backoff + câu dự phòng thân thiện · Rate Limit phía bạn chống 1 người spam đốt sạch ví · Có bộ Eval + điểm chuẩn · Log `trace_id` + cảnh báo chi phí/ngày · Che PII trong log · Nút phản hồi 👍/👎 · **Tách cấu hình Prompt/Model khỏi code để Rollback trong 2 phút!**"
      }
    ],
    "geminiBridge": "• **Nhìn lại 4 App hiện tại của bạn qua lăng kính Bài 34 — cực kỳ chuẩn hướng!**\n  - `S16 ocr_studio`, `VAM 3 làn Worker`, `MedFlow` và `ELT` đều đang thiết kế theo **Workflow xác định** (code cứng điều khiển từng Stage 1→5, AI chỉ làm từng bước cụ thể) — đúng 100% lời khuyên *'Đừng dùng dao mổ trâu giết gà'*!\n  - Sau này khi bạn muốn tự xây một **Trợ lý AI Agent thật chạy Production** trên hệ Google (ví dụ Trợ lý chăm sóc học sinh/giáo viên tự động tra kho bài giảng + báo cáo tiến độ), hãy chọn ngay **Google ADK (`google-adk` + `adk web`)** kết hợp Checklist 10 điều an toàn và Model Routing (Flash-Lite -> Flash -> Pro)!",
    "fomoNote": "Một sự thật tỉnh táo nhất Chặng 5: 85% sản phẩm AI thành công ngoài đời là **Workflow** (code cứng dẫn đường, AI làm từng bước) chứ KHÔNG phải Agent tự chủ hoàn toàn — đừng chạy theo mốt 'Agent hóa mọi thứ' làm app vừa chậm, vừa đắt, vừa khó kiểm soát!",
    "prompts": [
      {
        "title": "Thẩm Định 'Workflow vs Agent' & Lập Checklist 10 Chốt Production (Với Google ADK / API)",
        "tier": "S+",
        "body": "Tôi định xây tính năng tự động hóa AI: [MO_TA_TINH_NANG] cho [TEN_APP].\n1. Đánh giá qua 4 câu hỏi Bài 34 (Độ phức tạp · Giá trị · Khả thi · Chi phí khi sai): nên làm **Workflow cố định** hay **AI Agent tự chủ** (dùng Google ADK)?\n2. Thiết kế đủ 4 lớp **Guardrails** (đặc quyền tối thiểu, lọc đầu vào/ra, Human-in-the-loop cho thao tác không hoàn tác được, trần `max_turns` & ngân sách).\n3. Đề xuất định dạng log hộp đen `trace_id` (đã che PII) và thứ tự 3 đòn bẩy tối ưu chi phí hiệu quả nhất."
      }
    ],
    "improves": [
      {
        "title": "Gắn mã `trace_id` + đo chi phí/nhiệm vụ hoàn thành & tách cấu hình Prompt/Model khỏi code để Rollback 2 phút",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Áp dụng Observability và Checklist 10 điều Bài 34: giúp truy vết trọn vẹn 1 phiên xử lý (từ lúc bấm nút tới khi ghi xong Sheets/Drive) khi lỗi xảy ra lúc nửa đêm, đồng thời dễ dàng đổi Model/Prompt không cần sửa code lõi.",
        "fileHint": "scripts/logger_hv.py, S16/ocr_studio/ & cấu hình Model Tier của 4 App",
        "noGo": "Không ghi SĐT, email hay API Key thô vào file log `trace_id`; không bỏ qua bước duyệt người dùng cho thao tác xóa/gửi tin hàng loạt.",
        "testCheck": "Chạy 1 luồng xử lý mẫu -> đọc file log JSON Lines thấy đủ `trace_id`, từng bước, thời gian `ms`, `usage` và đã che sạch PII.",
        "lockRule": "Ưu tiên Workflow trước Agent; mọi hệ thống AI Production bắt buộc có Guardrails, `trace_id` hộp đen che PII và đường lùi Rollback cấu hình."
      }
    ],
    "quiz": [
      {
        "q": "Cho 3 tính năng: (a) Tóm tắt nhận xét học sinh mỗi tối thứ Sáu theo mẫu sẵn; (b) Phân loại 500 câu hỏi ngữ pháp vào 5 chuyên đề; (c) Tự điều tra nguyên nhân lỗi CI phức tạp nhiều file rồi sửa và mở Pull Request. Tính năng nào THẬT SỰ cần **AI Agent tự chủ**?",
        "options": [
          "A. Cả 3 đều phải làm Agent tự chủ",
          "B. Chỉ (c) cần Agent vì đường đi không đoán trước được; còn (a) và (b) làm bằng **Workflow xác định** (hoặc Batch API) sẽ nhanh hơn, rẻ hơn và ổn định hơn gấp nhiều lần!",
          "C. Chỉ (a) cần Agent",
          "D. Không cái nào dùng được AI"
        ],
        "ans": 1,
        "explain": "Quy tắc 'đừng dùng dao mổ trâu giết gà': 1 API call → Workflow → mới tới Agent!"
      },
      {
        "q": "Vì sao trong Bài 34 lại khuyên **tính chi phí theo NHIỆM VỤ HOÀN THÀNH** thay vì chỉ nhìn đơn giá của từng request lẻ?",
        "options": [
          "A. Vì 1 model rẻ tiền đơn giá thấp nhưng làm sai khiến Agent phải lặp lại 4–5 vòng (hoặc người phải sửa tay) thì tổng chi phí cuối cùng còn ĐẮT hơn dùng model mạnh làm trúng ngay 1 lượt!",
          "B. Vì các hãng không công bố giá theo token",
          "C. Cho dễ làm tròn số",
          "D. Vì model lớn luôn miễn phí"
        ],
        "ans": 0,
        "explain": "Đo tổng `chi phí / nhiệm vụ thành công` kết hợp tỷ lệ Pass trên Eval mới phản ánh đúng hiệu quả kinh tế thật!"
      },
      {
        "q": "Trong 6 đòn bẩy tối ưu chi phí & độ trễ khi vận hành AI Production, đòn bẩy nào được xếp số 1 ('dễ & gần như miễn phí — nên làm đầu tiên')?",
        "options": [
          "A. Tự mua máy chủ GPU đào tạo lại LLM",
          "B. **Prompt Caching** (giữ phần tiền tố System Prompt & tài liệu ổn định để hưởng tốc độ nhanh hơn và giá rẻ hơn nhiều) kết hợp làm gọn kết quả Tool!",
          "C. Cắt bớt tính năng bảo mật",
          "D. Tắt hẳn logging"
        ],
        "ans": 1,
        "explain": "Prompt Caching + gọn Context giảm mạnh cả chi phí lẫn độ trễ mà KHÔNG hề làm giảm chất lượng thông minh của Model!"
      },
      {
        "q": "Trong hệ sinh thái Google, bộ thư viện chính thức nào được giới thiệu ở Bài 34 để dựng hệ thống Multi-Agent & Workflow Agent (có sẵn giao diện thử nghiệm `adk web`)?",
        "options": [
          "A. **Google ADK (`google-adk` — Agent Development Kit)**",
          "B. Microsoft Excel",
          "C. Photoshop SDK",
          "D. Windows Paint"
        ],
        "ans": 0,
        "explain": "Google ADK là bộ khung chuẩn của Google cho các hệ thống Workflow/Multi-Agent chạy tối ưu với dòng model Gemini!"
      }
    ]
  }
});
