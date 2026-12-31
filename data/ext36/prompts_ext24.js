/* FILE: data/ext36/prompts_ext24.js | 24 LENH AI MOI TU KHOA 36 BAI (PRM-25 -> PRM-48) */
window.HV_DATA.prompts = window.HV_DATA.prompts.concat([
  {
    "id": "PRM-25",
    "source": "ext36",
    "refFile": "Bài 06",
    "title": "Viết Prompt Chuẩn 6 Thành Phần + Few-Shot + Bắt AI Hỏi Lại",
    "stage": "A",
    "tier": "S+",
    "impact": "P1",
    "terms": [
      "6-Part Prompt & Few-Shot",
      "Ask-Before-Act Prompting"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "VAI TRÒ: Kỹ sư Prompt thực chiến.\nBỐI CẢNH: Dự án {{APP}} (người dùng non-tech, ưu tiên rõ ràng, thực dụng).\nNHIỆM VỤ: Biến yêu cầu thô sau của tôi thành 1 Prompt chuẩn 6 thành phần (Vai trò / Bối cảnh / Nhiệm vụ / Định dạng đầu ra / Ràng buộc cấm / 2 ví dụ mẫu Few-shot): [YEU_CAU_THO].\nQUY TẮC: Trước khi viết, hãy hỏi lại tôi tối đa 3 câu nếu còn điểm mơ hồ."
  },
  {
    "id": "PRM-26",
    "source": "ext36",
    "refFile": "Bài 03",
    "title": "Dọn Bàn Làm Việc (`Compact`) Khi Bình Xăng Ngữ Cảnh Đạt 70%",
    "stage": "C",
    "tier": "A",
    "impact": "P1",
    "terms": [
      "Context Window & Compact / Clear"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Phiên làm việc trên {{APP}} sắp đầy Context Window. Hãy thực hiện Compact nén gọn toàn bộ phiên thành đúng 1 bản bàn giao <250 từ gồm 5 mục: (1) Mục tiêu hiện tại; (2) Đã hoàn thành & Test đã Pass; (3) Danh sách file vừa sửa; (4) Việc dở dang tiếp theo; (5) Các luật/vùng cấm tuyệt đối không được quên."
  },
  {
    "id": "PRM-27",
    "source": "ext36",
    "refFile": "Bài 02",
    "title": "Ước Lượng Chi Phí Token & Tối Ưu Hóa Prompt Tiếng Việt",
    "stage": "A",
    "tier": "A",
    "impact": "P1",
    "terms": [
      "Token & Tokenization",
      "Subscription vs Pay-as-you-go API"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Phân tích đoạn prompt/dữ liệu gửi API của {{APP}}: (1) Ước lượng số Token đầu vào/đầu ra (tính riêng độ phình tiếng Việt); (2) Chỉ ra những đoạn lặp thừa đang đốt Token vô ích; (3) Đề xuất phiên bản gọn hơn 30% Token mà vẫn giữ nguyên 100% độ chính xác và tính toán chi phí/hạn mức RPD cho 1.000 lượt chạy."
  },
  {
    "id": "PRM-28",
    "source": "ext36",
    "refFile": "Bài 10",
    "title": "Lập Kế Hoạch Tận Dụng Trọn 3 Tầng Google AI Pro (0 FOMO)",
    "stage": "A",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Google 3-Floor AI Stack",
      "4 AI Tool Categories"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Tôi đang dùng gói Google AI Pro + 18 Free-Tier AI Studio Keys + Laptop 12GB RAM. Hãy lập lộ trình thực hiện dự án {{APP}} tận dụng trọn vẹn 3 tầng Google (Tầng 1: Gemini Pro / Deep Research / NotebookLM; Tầng 2: AI Studio test model & key; Tầng 3: Google Antigravity + `GEMINI.md`) mà không cần mua thêm công cụ ngoài."
  },
  {
    "id": "PRM-29",
    "source": "ext36",
    "refFile": "Bài 09",
    "title": "Đồng Bộ Bộ Đôi `GEMINI.md` + `AGENTS.md` Chuẩn Mở Dùng Chung",
    "stage": "B",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "AGENTS.md Standard",
      "Context Engineering & Memory Layers"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Rà soát `GEMINI.md` của {{APP}} (<80 dòng) và tạo kèm file chuẩn mở `AGENTS.md` ở thư mục gốc đồng bộ 100% quy tắc (cấu trúc dự án, lệnh chạy test, trần <=420 dòng/file, Vùng Cấm Đụng, Fail-Closed Auth) để bất kỳ công cụ AI nào mở kho lên đều tuân thủ đồng nhất."
  },
  {
    "id": "PRM-30",
    "source": "ext36",
    "refFile": "Bài 14",
    "title": "Đóng Gói Quy Trình Lặp Thành 1 Agent Skill (`SKILL.md`)",
    "stage": "B",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Agent Skill (SKILL.md)"
    ],
    "apps": [
      "S16",
      "ELT",
      "VAM",
      "NEW_APP"
    ],
    "body": "Đóng gói quy trình [MO_TA_QUY_TRINH] của {{APP}} thành 1 Agent Skill chuẩn theo nguyên tắc Progressive Disclosure:\n1. File `SKILL.md` siêu gọn (<120 dòng) gồm: mô tả điều kiện kích hoạt (trigger), quy trình từng bước và tiêu chí Đậu/Trượt.\n2. Tách bảng tra cứu dài sang thư mục `references/` (chỉ đọc khi cần).\n3. Tách bước kiểm định cứng sang `scripts/`."
  },
  {
    "id": "PRM-31",
    "source": "ext36",
    "refFile": "Bài 15",
    "title": "Thiết Lập Pre-commit Hook Chặn Lỗi & Lộ Key Ngay Cửa Commit",
    "stage": "B",
    "tier": "S",
    "impact": "P0",
    "terms": [
      "Hooks & Pre-commit Guard",
      "Testing Pyramid & CI/CD"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Cài đặt một Pre-commit Hook gọn nhẹ cho kho Git của {{APP}} (chạy nhanh <3 giây trên Windows): trước mỗi lần commit tự động kiểm tra (1) 0 lộ API Key/Token; (2) Cú pháp JSON/JS/Python sạch; (3) Không file code logic nào vượt 420 dòng; (4) Không để file `.gs` ở thư mục gốc Web. Trượt bất kỳ chốt nào thì hủy commit và báo lỗi tiếng Việt rõ ràng."
  },
  {
    "id": "PRM-32",
    "source": "ext36",
    "refFile": "Bài 19",
    "title": "Chốt Bản Đặt Hàng PRD 1 Trang & Chia 7 Bước Vibe Code",
    "stage": "A",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "PRD (Product Requirements Doc)"
    ],
    "apps": [
      "NEW_APP",
      "S16",
      "ELT"
    ],
    "body": "Tôi muốn xây mới {{APP}} giải quyết vấn đề [NOI_DAU_THAT]. CẤM CODE NGAY.\nHãy giúp tôi đi qua Bước 1 & Bước 2 của Quy trình 7 bước:\n1. Phản biện thẳng 3 điểm yếu nhất trong ý tưởng này.\n2. Viết 1 bản PRD đúng 1 trang gồm: Đối tượng dùng / 3 tính năng cốt lõi v1.0 / Danh sách CỐ TÌNH KHÔNG LÀM ở v1.0 / Tiêu chí thành công.\n3. Chia thành các Phase nhỏ (mỗi Phase kiểm thử được ngay)."
  },
  {
    "id": "PRM-33",
    "source": "ext36",
    "refFile": "Bài 20",
    "title": "Bắt Bệnh UI/UX Theo 5 Nguyên Tắc & Khóa Bộ Design System",
    "stage": "C",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "UI vs UX & Design System",
      "Tailwind CSS & shadcn/ui"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Kiểm tra giao diện hiện tại của {{APP}} theo 5 nguyên tắc UI/UX thực chiến: (1) Phân cấp thị giác (mắt nhìn đâu đầu tiên?); (2) Khoảng thở & mật độ chữ trên điện thoại 360px; (3) Độ tương phản dễ đọc; (4) Vùng bấm ngón cái >=44px; (5) Thống nhất Design System (cấm AI tự chế màu/bo góc lạ). Đề xuất 3 chỉnh sửa ít dòng nhất nhưng đẹp và dễ dùng nhất."
  },
  {
    "id": "PRM-34",
    "source": "ext36",
    "refFile": "Bài 21",
    "title": "Dựng Landing Page Chuyển Đổi Chuẩn SEO Cho Thương Hiệu",
    "stage": "C",
    "tier": "S",
    "impact": "SCALE",
    "terms": [
      "Landing Page & SEO Basics"
    ],
    "apps": [
      "NEW_APP",
      "S16"
    ],
    "body": "Thiết kế Landing Page 1 trang cực nhẹ (<150KB, tải <1 giây trên 4G) cho {{APP}} (hoặc `BAIGIAIDENROI.COM`) gồm 5 phần rõ ràng: Hero + Nỗi đau phụ huynh/học sinh + Giải pháp + Minh chứng thật + Nút hành động duy nhất. Tích hợp đủ thẻ meta SEO, Open Graph chia sẻ Zalo/Facebook hiện ảnh đẹp và tối ưu 100% cho điện thoại."
  },
  {
    "id": "PRM-35",
    "source": "ext36",
    "refFile": "Bài 22",
    "title": "Thiết Kế Web App Next.js + Supabase + RLS Cho Bước Nhảy Scale-Up",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Next.js & Full-Stack Web App",
      "Row Level Security (RLS) & Input Validation"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "body": "Lập bản thiết kế nâng cấp {{APP}} lên kiến trúc Full-Stack Next.js (App Router) + Supabase (Postgres + Auth + Storage):\n1. Sơ đồ các bảng dữ liệu chuẩn hóa có cột `tenant_id` / `user_id`.\n2. Toàn bộ câu lệnh bật Row Level Security (RLS) chặn tuyệt đối đọc chéo dữ liệu người khác.\n3. Phân tách rõ phần chạy ở Server vs Client để 0 lộ Service Role Key."
  },
  {
    "id": "PRM-36",
    "source": "ext36",
    "refFile": "Bài 23",
    "title": "Khám Bệnh 5 Bước Bác Sĩ Trên Đủ 4 Camera An Ninh",
    "stage": "E",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "5-Step Debug & 4 Cameras"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "body": "Thực hiện Quy trình Debug 5 Bước của Bác sĩ cho lỗi trên {{APP}} dựa vào dữ liệu 4 Camera:\n- Camera 1 (Console): [DAN]\n- Camera 2 (Network HTTP + Response): [DAN]\n- Camera 3 (Server/GAS Log): [DAN]\n- Camera 4 (Dữ liệu Sheets/Drive thực tế): [DAN]\nCẤM đoán mò! Chỉ rõ Nguyên nhân gốc (Root Cause), giải thích vì sao xảy ra và đề xuất bản vá tại 1 nơi duy nhất."
  },
  {
    "id": "PRM-37",
    "source": "ext36",
    "refFile": "Bài 24",
    "title": "Kiểm Toán Bảo Mật Chuyên Sâu: 5 Cách Lộ Key, RLS & Validate Đầu Vào",
    "stage": "D",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Row Level Security (RLS) & Input Validation"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Quét bảo mật sâu cho {{APP}} theo 3 lớp: (1) Kiểm tra 5 con đường lộ Key phổ biến (hardcode, lịch sử Git, log in ra màn hình, gửi nhầm về Frontend, file backup lộ trên Vercel); (2) Kiểm tra mọi điểm nối `innerHTML` có `escapeHtml` chống XSS chưa; (3) Kiểm tra mọi đầu vào POST đều có xác thực kiểu & độ dài phía Server."
  },
  {
    "id": "PRM-38",
    "source": "ext36",
    "refFile": "Bài 25",
    "title": "Tái Cấu Trúc Thư Mục Feature-Based & Bọc Schema Zod Chống Lệch JSON",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Feature-Based & Type-Safety (Zod)"
    ],
    "apps": [
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Đề xuất cấu trúc thư mục AI-Friendly (gom theo tính năng Feature-Based, mỗi file <=420 dòng) cho {{APP}} và định nghĩa các gói kiểm định dữ liệu đầu vào/đầu ra bằng Zod (hoặc JSON Schema validator tương đương) để chặn 100% lỗi lệch tên trường JSON giữa Frontend và Backend."
  },
  {
    "id": "PRM-39",
    "source": "ext36",
    "refFile": "Bài 26",
    "title": "Chẻ Spec Thành Plan Nhiều Phase Kèm Biên Bản Nghiệm Thu (Acceptance Criteria)",
    "stage": "A",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Spec-Driven Development (SDD)",
      "PRD (Product Requirements Doc)"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Từ bản Spec này của {{APP}}: [DAN_SPEC], hãy tách bạch:\n1. Plan nhiều Phase (mỗi Phase nhỏ gọn thi công trọn trong 1 phiên <15 lượt, chạy độc lập được).\n2. Biên bản nghiệm thu (Acceptance Criteria) dạng Đạt/Trượt nhị phân cho từng Phase.\n3. Bảng Rủi ro & Đường lùi Rollback nếu Phase đó gặp sự cố."
  },
  {
    "id": "PRM-40",
    "source": "ext36",
    "refFile": "Bài 27",
    "title": "Viết Bộ Unit Test Tự Động (Vitest / Pytest) Theo Kim Tự Tháp Test",
    "stage": "D",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "Testing Pyramid & CI/CD"
    ],
    "apps": [
      "S16",
      "VAM",
      "ELT",
      "NEW_APP"
    ],
    "body": "Viết bộ Unit Test chạy trong <3 giây (dùng Pytest cho Python hoặc Vitest/Node cho JS) kiểm chứng 100% logic cốt lõi của {{APP}} gồm: (1) Các ca bình thường (Happy Path); (2) Các ca biên rỗng/sai định dạng/trùng lặp (Edge Cases); (3) Các ca bảo mật (sai PIN/thiếu Secret bị chặn). In rõ báo cáo PASS/FAIL."
  },
  {
    "id": "PRM-41",
    "source": "ext36",
    "refFile": "Bài 28",
    "title": "Dựng Dây Chuyền GitHub Actions CI Tự Động Kiểm Tra Mỗi Lần Đẩy Code",
    "stage": "D",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "Testing Pyramid & CI/CD",
      "Hooks & Pre-commit Guard"
    ],
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Viết 1 file workflow `.github/workflows/ci_gate.yml` siêu gọn (chạy <1 phút, miễn phí 0đ trên GitHub Actions) tự kích hoạt khi push nhánh `staging` hoặc tạo Pull Request vào `main` của {{APP}}: tự chạy kiểm tra cú pháp, QA 7 cổng (0 lộ key, <=420 dòng) và chạy bộ Unit Test -> đỏ là chặn không cho gộp `main`."
  },
  {
    "id": "PRM-42",
    "source": "ext36",
    "refFile": "Bài 29",
    "title": "Điều Phối Multi-Agent Song Song Có Khóa Quyền Sở Hữu File",
    "stage": "C",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "Multi-Agent & File Ownership",
      "Subagent"
    ],
    "apps": [
      "S16",
      "VAM",
      "NEW_APP"
    ],
    "body": "Tôi muốn tăng tốc thi công đợt nâng cấp này cho {{APP}} bằng 2 Agent chạy song song trên Antigravity. Hãy lập Bảng Phân Chia Quyền Sở Hữu File (File Ownership Matrix):\n- Agent A chỉ được chạm đúng các file: [...]\n- Agent B chỉ được chạm đúng các file: [...]\n- Xác nhận 0% file giao nhau + liệt kê Hợp đồng giao tiếp (tên hàm/JSON chung) chốt trước khi 2 Agent cùng chạy."
  },
  {
    "id": "PRM-43",
    "source": "ext36",
    "refFile": "Bài 30",
    "title": "Nâng Cấp Gọi LLM API: Streaming Mượt + Structured JSON Output",
    "stage": "C",
    "tier": "S",
    "impact": "P1",
    "terms": [
      "Agent Loop & Tool Use",
      "Provider vs Model & Reasoning Model"
    ],
    "apps": [
      "MEDFLOW",
      "ELT",
      "VAM",
      "NEW_APP"
    ],
    "body": "Nâng cấp tầng gọi Gemini API trong {{APP}}: (1) Bật chế độ Structured Output (`responseMimeType: 'application/json'` + `responseSchema`) cho các tác vụ cần JSON chính xác 100% không bao giờ vỡ ngoặc; (2) Hỗ trợ Streaming cho các tác vụ sinh văn bản dài để người dùng thấy chữ hiện ngay sau 1 giây thay vì nhìn màn hình quay vòng tròn 30 giây."
  },
  {
    "id": "PRM-44",
    "source": "ext36",
    "refFile": "Bài 31",
    "title": "Tự Xây MCP Server Nhẹ Bằng FastMCP (Python) Kết Nối Dữ Liệu Riêng",
    "stage": "F",
    "tier": "S",
    "impact": "SCALE",
    "terms": [
      "MCP Host / Client / Server"
    ],
    "apps": [
      "VAM",
      "ELT",
      "NEW_APP"
    ],
    "body": "Viết 1 MCP Server siêu nhẹ (`<=150` dòng) bằng FastMCP (Python) chạy trong `.venv` trên laptop Windows 12GB RAM để nối Antigravity với [KHO_DE_TS10 / THU_MUC_TAI_LIEU / GOOGLE_SHEETS] của {{APP}}:\n- Chỉ phơi bày đúng 2 Tools an toàn (tìm kiếm & đọc chi tiết).\n- Có phân quyền rõ, không cho xóa dữ liệu gốc.\n- Kèm đoạn JSON cấu hình dán thẳng vào Antigravity."
  },
  {
    "id": "PRM-45",
    "source": "ext36",
    "refFile": "Bài 32",
    "title": "Viết Bộ Eval Chấm Điểm Chất Lượng Cho Chính Agent Skill (`SKILL.md`)",
    "stage": "D",
    "tier": "S+",
    "impact": "P1",
    "terms": [
      "Agent Skill (SKILL.md)"
    ],
    "apps": [
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "body": "Tạo bộ kiểm định (Skill Evals) gồm 5 ca thử nghiệm (3 ca chuẩn + 2 ca gài bẫy) để đo xem Agent có thực sự kích hoạt đúng `SKILL.md` của {{APP}} và làm đúng 100% các bước bắt buộc hay không. Xuất bảng tiêu chí chấm Đậu/Trượt rõ ràng."
  },
  {
    "id": "PRM-46",
    "source": "ext36",
    "refFile": "Bài 33",
    "title": "Thiết Kế Đường Ống RAG (Chunking + Gemini Embeddings + Supabase pgvector)",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "RAG, Embeddings & Vector DB"
    ],
    "apps": [
      "VAM",
      "ELT",
      "S16",
      "NEW_APP"
    ],
    "body": "Thiết kế kiến trúc RAG thực chiến cho kho tài liệu lớn (>1.000 bài/trang) của {{APP}}:\n1. Chiến lược cắt đoạn (Chunking theo tiêu đề + overlap 15% không cắt đứt câu hỏi/đáp án).\n2. Tạo vector bằng Gemini Embeddings lưu vào Supabase `pgvector`.\n3. Truy xuất Top-5 đoạn sát nhất + bắt buộc AI trích dẫn đúng nguồn (cấm bịa ngoài tài liệu)."
  },
  {
    "id": "PRM-47",
    "source": "ext36",
    "refFile": "Bài 34",
    "title": "Thiết Kế Guardrails & Chốt Quyết Định: Workflow Cứng Hay Agent Tự Chủ?",
    "stage": "A",
    "tier": "S+",
    "impact": "P0",
    "terms": [
      "Agent Loop & Tool Use",
      "Deterministic vs Probabilistic"
    ],
    "apps": [
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "body": "Đánh giá quy trình [MO_TA_LUONG_AI] trong {{APP}}: (1) Nên làm bằng Workflow xác định (nhanh, rẻ, dễ kiểm soát) hay AI Agent tự chủ (chỉ dùng khi đường đi không đoán trước được)? (2) Nếu dùng Agent, hãy thiết kế đủ 4 lớp Guardrails: giới hạn số vòng lặp tối đa (`max_steps <= 5`), trần chi phí/Token, phê duyệt con người trước hành động ghi/xóa, và log dấu vết từng bước."
  },
  {
    "id": "PRM-48",
    "source": "ext36",
    "refFile": "Bài 36",
    "title": "Tích Hợp Thanh Toán Tự Động SePay + VietQR (Webhook Xác Thực & Idempotency)",
    "stage": "F",
    "tier": "S+",
    "impact": "SCALE",
    "terms": [
      "SePay / VietQR & Payment Webhook"
    ],
    "apps": [
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "body": "Thiết kế luồng thu tiền chuyển khoản tự động 24/7 tại Việt Nam bằng SePay + VietQR cho sản phẩm EdTech {{APP}}:\n1. Sinh mã đơn hàng duy nhất (VD: `BGDR2027xxxx`) và ảnh mã VietQR điền sẵn số tiền + nội dung.\n2. Viết endpoint nhận Webhook từ SePay: bắt buộc xác thực API Key/Authorization header (Fail-Closed), kiểm tra khớp số tiền, kiểm tra Idempotency bằng `sepay_tx_id` chống cộng đúp, và tự động mở khóa gói dịch vụ trong 5 giây."
  }
]);
