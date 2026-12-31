/* FILE: data/ext36/c5_part1.js | CHANG 5 PHAN 1: K25 -> K29 (KIEN TRUC, SDD, TESTING, CI/CD, MULTI-AGENT) */
Object.assign(window.HV_DATA.extUnits, {
  "K25": {
    "id": "K25",
    "mantra": "Agent là 'đầu bếp mới đến ca' mỗi phiên — Bếp ngăn nắp (Feature-based, <=300–420L, TypeScript Strict + Zod, YAGNI→KISS→DRY) giúp AI đọc ít, sửa trúng!",
    "tldr": [
      "Agent không nhìn thấy cả dự án 1 lúc mà phải tìm file (`glob/grep`) rồi mở đọc — bếp gọn (gom theo tính năng `features/orders/`, `app/` mỏng, test nằm cạnh code, phụ thuộc 1 chiều `app → features → lib`) giảm mạnh Token đốt oan và sai sót.",
      "Hai lớp kiểm soát kho hàng: **TypeScript Strict** kiểm soát bên trong kho (sai tên trường `qty` vs `quantity` báo đỏ ngay trước khi chạy), còn **Zod** làm bảo vệ cổng nhận hàng kiểm tra mọi dữ liệu từ bên ngoài (form, API, output LLM) + sinh Type 1 nguồn duy nhất qua `z.infer` — cấm AI lách bằng `as any` / `@ts-ignore`!",
      "Kìm cương thói quen 'làm quá tay' của AI bằng thứ tự **YAGNI → KISS → DRY** (không gộp vội 2 đoạn giống mặt nhưng khác lý do thay đổi) và chỉ dùng Monorepo khi thật sự có >=2 app dùng chung schema."
    ],
    "sections": [
      {
        "heading": "1. Bếp Nhà Hàng vs Bếp Tập Thể & Cấu Trúc Gom Theo Tính Năng (Feature-Based)",
        "body": "Mỗi phiên mới, AI Agent giống một đầu bếp mới tinh bước vào bếp: nếu nước mắm nằm cạnh nước rửa chén (`utils.ts` 2.000 dòng, đặt tên `data2.ts`, `helper-new.ts`) thì đầu bếp giỏi mấy cũng mất nửa tiếng tìm và rất dễ nêm nhầm!\n\n• **Gom theo loại file (`components/`, `services/`):** Sửa 1 tính năng 'Đặt hàng' phải lục 5 thư mục — ổn lúc nhỏ, rối khi lớn.\n• **Gom theo tính năng (`src/features/orders/` — AI-Friendly nhất):** Mỗi tính năng 1 'phòng riêng' chứa đủ `order-form.tsx`, `order-schema.ts`, `create-order.ts`, `create-order.test.ts`!\n• **4 quy tắc nhỏ hiệu quả lớn:**\n  1. `app/` thật mỏng (chỉ nhận request gọi sang `features/` để logic test được mà không cần mở server).\n  2. Tên file `kebab-case` mô tả đầy đủ (`calculate-shipping-fee.ts` thay vì `shipping.ts` -> Agent grep trúng ngay).\n  3. File test nằm ngay cạnh file code (sửa code là Agent thấy file test kế bên).\n  4. Phụ thuộc 1 chiều: `app → features → lib` (`lib` không import ngược từ `features`)."
      },
      {
        "heading": "2. Giới Hạn Kích Thước File & Hai Lớp Bảo Vệ TypeScript Strict + Zod",
        "body": "• **Tại sao file nhỏ (~300–420 dòng) quan trọng với Agent?** (1) Mở file 150 dòng tiết kiệm gấp 10 lần Token so với file 2.000 dòng; (2) Sửa Diff chính xác không bị nhầm đoạn giống nhau; (3) Dễ chia vùng khi chạy Multi-Agent (Bài 29). Và phải ép bằng công cụ (`ESLint max-lines` / `qa_auditor`), không chỉ dặn miệng!\n• **TypeScript Strict (`\"strict\": true`, `noUncheckedIndexedAccess`):** Quản lý nội bộ kho — Agent gõ nhầm tên trường là `tsc` báo đỏ ngay trong vòng lặp để nó tự sửa.\n• **Zod (`safeParse` + `z.infer`):** Anh bảo vệ cổng nhận hàng kiểm tra mọi dữ liệu đi từ ngoài vào (Request API, Form, JSON từ LLM) — định nghĩa 1 Schema duy nhất cho cả kiểm tra lẫn kiểu dữ liệu!\n• ⚠️ **CẤM AI LÁCH LỖI TYPE:** Agent hay chữa cháy bằng `as any`, `// @ts-ignore` hoặc dấu `!` bừa bãi để hết gạch đỏ nhưng giấu lỗi lại -> PHẢI ghi cấm vào `GEMINI.md` và bật luật ESLint `no-explicit-any`!"
      },
      {
        "heading": "3. Monorepo (Khu Chung Cư) & Bộ Ba YAGNI → KISS → DRY Kìm Cương AI",
        "body": "• **Monorepo (`apps/web`, `apps/admin`, `packages/shared` dùng `pnpm-workspace.yaml`):** Chỉ dùng khi có **>=2 ứng dụng** dùng chung Schema/UI và muốn đổi 1 chỗ biết ngay app nào bị ảnh hưởng. Chỉ có 1 app hoặc 4 app độc lập nhau -> **KHÔNG dùng Monorepo** (vi phạm YAGNI!).\n• **3 nguyên tắc kìm thói quen 'làm quá phức tạp' của AI (đúng thứ tự ưu tiên):**\n  1. **YAGNI (You Aren't Gonna Need It):** Chỉ giao nội thành thì cấm AI tự viết module tính ship quốc tế 'cho chắc'!\n  2. **KISS (Keep It Simple):** 1 hàm `if/else` 10 dòng tốt hơn 5 file Design Pattern rối rắm.\n  3. **DRY (Don't Repeat Yourself):** Một kiến thức (Schema) chỉ nằm 1 chỗ — nhưng **ĐỪNG gộp vội** 2 đoạn code trông giống nhau nhưng thay đổi vì 2 lý do nghiệp vụ khác nhau!"
      }
    ],
    "geminiBridge": "• **Chúc mừng bạn đã đi trước đón đầu!** Nguyên tắc trần `<=420 dòng/file` + `qa_auditor_hv.py` tự kiểm trên **Học Viện**, **S16** và **VAM** trùng khớp 100% với tinh thần Bài 25!\n• **Áp dụng ngay cho 4 App hiện tại:**\n  - Giữ 4 repo Git độc lập (KHÔNG gộp Monorepo vì S16, VAM, MedFlow, ELT khác hẳn nghiệp vụ — đúng tinh thần YAGNI!).\n  - Khi tách dần Monolith `MedFlow/Code.gs` (22.653L) hay `ELT/Mã.js` (9.200L), gom từng phòng theo tính năng (`01_auth`, `02_keyhub`, `03_ocr`) thay vì dồn hết vào 1 file `utils`!\n  - Khi xây App thương mại Next.js mới (Scale-Up): bật ngay `TypeScript strict` + `Zod` + cấm `as any` trong `GEMINI.md`.",
    "fomoNote": "Nhớ lời khuyên Bài 25: Nếu bạn chỉ làm 1 web đơn lẻ hoặc 4 app độc lập, đừng nghe mạng dựng Monorepo Turborepo cho 'ngầu' — chỉ thêm độ phức tạp vô ích (vi phạm YAGNI)!",
    "prompts": [
      {
        "title": "Khám Sức Khỏe Kiến Trúc 'AI-Friendly' Cho Dự Án (CHỈ BÁO CÁO — KHÔNG SỬA)",
        "tier": "S+",
        "body": "Đánh giá dự án [S16/VAM/MEDFLOW/ELT/APP_MOI] theo 7 tiêu chí 'AI-friendly' của Bài 25 (KHÔNG sửa code):\n1. Liệt kê 5 file dài nhất (>350 dòng) và đề xuất tách theo tính năng (Feature-based, tên `kebab-case`).\n2. Chỉ ra chỗ nào dữ liệu từ bên ngoài (request/API/output LLM) chưa có kiểm định Schema.\n3. Phát hiện chỗ nào đang vi phạm YAGNI/KISS (code thừa quá phức tạp).\n4. Viết bản nháp `docs/code-standards.md` <=40 dòng để link từ `GEMINI.md`."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng bộ 3 nguyên tắc `YAGNI → KISS → DRY` & cấm `as any`/`@ts-ignore` vào `docs/code-standards.md`",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Kìm cương thói quen AI hay tự vẽ kiến trúc cồng kềnh khi chỉ cần 10 dòng đơn giản, đồng thời khóa chặt kỷ luật tách file theo tính năng và kiểm định dữ liệu đầu vào.",
        "fileHint": "docs/code-standards.md & GEMINI.md",
        "noGo": "Không gộp 4 App độc lập thành Monorepo; không cho AI dùng `as any` hay `@ts-ignore` để giấu lỗi kiểu.",
        "testCheck": "Chạy bài khám kiến trúc 7 tiêu chí trên repo Học Viện & S16 -> đạt >=6/7 tiêu chí Xanh.",
        "lockRule": "Tuân thủ thứ tự YAGNI → KISS → DRY; mọi file logic <=300–420 dòng đặt tên rõ nghĩa theo tính năng."
      }
    ],
    "quiz": [
      {
        "q": "Trong kiến trúc hiện đại (Next.js/TypeScript), vì sao ĐÃ bật `TypeScript strict` rồi ta VẪN CẦN thêm thư viện **Zod** ở các cổng API Route?",
        "options": [
          "A. Vì TypeScript chỉ kiểm soát bên trong kho lúc biên dịch (không biết người dùng hay API ngoài gửi JSON gì lúc chạy thật!), còn Zod là 'bảo vệ cổng kho' kiểm tra dữ liệu thật tại runtime!",
          "B. Vì TypeScript không chạy được trên Vercel",
          "C. Vì Zod làm đẹp giao diện nút bấm",
          "D. Hai thứ giống hệt nhau, chỉ cần 1 cái"
        ],
        "ans": 0,
        "explain": "TypeScript kiểm soát nội bộ kho, Zod kiểm định mọi dữ liệu đi qua cổng nhận hàng (form, request, output từ LLM) — kết hợp lại là bức tường thép!"
      },
      {
        "q": "Khi AI gặp lỗi kiểu dữ liệu (TypeScript error), 2 'mánh lách luật' nguy hiểm nào AI hay dùng để làm hết gạch đỏ mà bạn phải CẤM trong `GEMINI.md`?",
        "options": [
          "A. Viết thêm Unit Test",
          "B. Chèn `as any` hoặc `// @ts-ignore` để che giấu lỗi thay vì sửa đúng kiểu dữ liệu!",
          "C. Tách file nhỏ hơn 300 dòng",
          "D. Đặt tên file kebab-case"
        ],
        "ans": 1,
        "explain": "Dùng `as any` / `@ts-ignore` giống tắt còi báo cháy khi nhà vẫn đang bốc khói — bật ESLint `no-explicit-any` để chặn cứng!"
      },
      {
        "q": "Bạn chỉ có 1 trang web bán khóa học duy nhất, nhưng có người trên mạng xúi nên chuyển sang cấu trúc **Monorepo (pnpm workspace + Turborepo)** 'cho chuyên nghiệp'. Bạn phản hồi dựa trên nguyên tắc nào?",
        "options": [
          "A. YAGNI (You Aren't Gonna Need It) — 1 app chỉ cần tách thư mục `features/` gọn gàng là đủ; chỉ dùng Monorepo khi có >=2 app dùng chung schema/UI!",
          "B. Cài ngay lập tức cho oai",
          "C. Vì Monorepo không chạy trên Windows",
          "D. Vì Git không hỗ trợ Monorepo"
        ],
        "ans": 0,
        "explain": "Thứ tự vàng là YAGNI → KISS → DRY: đừng gánh thêm độ phức tạp hạ tầng cho nhu cầu chưa tồn tại!"
      },
      {
        "q": "Vì sao đặt file test (`create-order.test.ts`) nằm NGAY CẠNH file code (`create-order.ts`) trong cùng thư mục tính năng (`features/orders/`) lại được gọi là 'AI-friendly'?",
        "options": [
          "A. Khi Agent mở phòng `features/orders/` để sửa code, nó nhìn thấy ngay file test nằm kế bên để nhớ cập nhật và chạy kiểm chứng lại!",
          "B. Vì máy tính chạy nhanh gấp 5 lần",
          "C. Vì Git bắt buộc phải xếp thế",
          "D. Cho thư mục dài hơn"
        ],
        "ans": 0,
        "explain": "Mọi thứ của cùng 1 tính năng nằm gọn trong 1 ngăn kéo giúp Agent đỡ phải lục tung 5 thư mục khác nhau!"
      }
    ]
  },
  "K26": {
    "id": "K26",
    "mantra": "Đụng >3–4 file thì viết Spec trước — Tách từng Phase thành file riêng, viết AC kiểu Given–When–Then & Red-Team bằng phiên AI độc lập!",
    "tldr": [
      "Quy tắc ngón tay cái phân biệt Vibe tự do vs **Spec-Driven Development (SDD)**: sửa màu nút thì làm thẳng; hễ không mô tả nổi 'xong' trong 3 câu hoặc đụng >3–4 file (nhất là DB/Auth/Thanh toán) -> BẮT BUỘC viết Spec trước!",
      "Tách bạch 3 tài liệu sống: **Spec** (`docs/specs/<ten>.md` — làm CÁI GÌ & VÌ SAO, có IN/OUT & Câu hỏi mở) · **Plan nhiều Phase** (`plans/<ten>/plan.md` + từng file `phase-0N.md` độc lập để `/clear` vẫn chạy tiếp mượt!) · **Acceptance Criteria** dạng `Given – When – Then` dịch thẳng thành Unit Test.",
      "Chuẩn bị **3 'Chìa khóa nhà cũ' (Rollback)** trước khi đổ bê tông (Commit nhỏ từng phase · Feature Flag tắt tính năng không cần deploy lại · Migration DB có chiều ngược) và chạy **Red-Team 5 góc nhìn** ở phiên mới trước khi viết 1 dòng code!"
    ],
    "sections": [
      {
        "heading": "1. Spec ('Làm Cái Gì') vs Plan Nhiều Phase ('Làm Thế Nào' — Tách Từng File Phase)",
        "body": "• **Spec (`docs/specs/ma-giam-gia.md`):** Hợp đồng giữa bạn và đội thi công AI gồm: Bối cảnh & Mục tiêu · Phạm vi IN · **Ngoài phạm vi OUT (chặn AI làm thừa)** · Quy tắc nghiệp vụ · Dữ liệu · Tiêu chí chấp nhận (AC) · **Câu hỏi còn mở** (để AI hỏi thay vì đoán!).\n• **Plan nhiều Phase (`plans/2610-ma-giam-gia/`):**\n  - `plan.md` siêu ngắn chỉ làm Mục lục trạng thái (Phase 01 ✅ → Phase 02 🔄 → Phase 03 ⏳).\n  - Từng file rời `phase-01-schema-db.md`, `phase-02-logic-va-test.md`, `phase-03-api.md`... ghi rõ: File được tạo/sửa + **CẤM sửa ngoài vùng** + Các bước + Kiểm chứng + Rollback!\n  -> **Bí quyết cực đỉnh:** Mỗi Phase là 1 'phiếu giao việc' độc lập — xong Phase 1 bạn bấm `/clear` rồi chỉ cần nói `'Đọc phase-02 và thực hiện'`, Context luôn sạch 100% và dễ giao Multi-Agent ở Bài 29!"
      },
      {
        "heading": "2. Biên Bản Nghiệm Thu (`Given – When – Then`) & 3 'Chìa Khóa Nhà Cũ' Rollback",
        "body": "• **Viết Acceptance Criteria (AC) đo được bằng hành động:** Thay vì viết mơ hồ `'Mã giảm giá hoạt động tốt'`, hãy viết dạng **`Given (Cho trước) – When (Khi) – Then (Thì)`**: *AC1: Cho trước đơn 200.000đ và mã TRUNGTHU10 còn hạn – khi áp mã – thì giảm 20.000đ; AC5: Giảm cố định 300.000đ cho đơn 250.000đ – thì chỉ giảm tối đa 250.000đ!* Mỗi AC tốt dịch thẳng thành 1 ca Test ở Bài 27!\n• **3 'Chìa khóa nhà cũ' (Rollback) phòng khi đổ bê tông bị lỗi:**\n  1. Commit nhỏ theo từng Phase → `git revert` gọn sạch.\n  2. **Feature Flag** (`DISCOUNT_ENABLED=false`): Đẩy code lên mạng nhưng khóa cờ — nếu có lỗi chỉ cần gạt tắt cờ trong 5 giây không cần deploy lại!\n  3. **Migration ngược (`down`)**: Mọi thay đổi bảng DB đều chỉ thêm mới (không xóa cột cũ) và có kịch bản đảo ngược đã chạy thử trên bản sao."
      },
      {
        "heading": "3. Red-Team Kế Hoạch (Thẩm Tra Thiết Kế Trước Khi Cấp Phép Xây Dựng)",
        "body": "Người vẽ bản thiết kế luôn thấy bản vẽ của mình hợp lý — hãy mở **1 phiên mới tinh** (hoặc Subagent khác) chạy Prompt Red-Team phản biện bản Spec + Plan theo **5 góc nhìn**:\n1. Bảo mật & gian lận (VD: phát hiện ngay lỗi tính số tiền giảm ở Client thay vì Server!).\n2. Dữ liệu & đồng thời (Race Condition khi 2 khách cùng bấm dùng lượt cuối của mã).\n3. Trường hợp biên mà AC chưa phủ (chủ tiệm tắt mã đúng lúc khách đang thanh toán).\n4. Thứ tự Phase & phụ thuộc chéo.\n5. Vi phạm YAGNI (cắt bỏ phần làm thừa không có trong Spec).\n⚠️ **Cảnh giác:** Red-Team AI đôi khi 'bới lông tìm vết' làm phức tạp hóa — bạn chỉ nhận góp ý có bằng chứng thật với quy mô của mình, còn lại ghi rõ lý do bác bỏ!"
      }
    ],
    "geminiBridge": "• **Nâng cấp trực tiếp cho công cụ `🚀 Xuất Spec` ở Tab 4 & Tab 5 của Học Viện:**\n  - Với các đợt sửa lớn (như đại tu Monolith MedFlow bằng Strangler Fig hay thêm tính năng lớn cho S16), hãy áp dụng ngay cấu trúc `plans/<ten-dot>/phase-01..0N.md` + chạy **1 lượt Red-Team 5 góc nhìn** trên phiên Gemini Pro Chat mới tinh trước khi mang từng file `phase-0N.md` vào Antigravity thi công!\n  - Dùng ngay kỹ thuật **Feature Flag** (VD: cờ bật/tắt sự kiện Tết/PvP mới trong S16) để tắt nóng trong 5 giây nếu gặp sự cố trên lớp học thật!",
    "fomoNote": "Đừng viết Spec 10 trang cho việc đổi 1 cái màu nút — bám đúng quy tắc ngón tay cái: sửa nhỏ <3 file làm ngay, việc lớn >3–4 file hoặc đụng DB/Auth/Tiền thì mới chạy đủ 7 bước SDD + Red-Team!",
    "prompts": [
      {
        "title": "Red-Team Phản Biện Kế Hoạch Theo 5 Góc Nhìn (Chạy Ở Phiên Mới Tinh)",
        "tier": "S+",
        "body": "Bạn là kỹ sư senior khó tính, nhiệm vụ là TÌM LỖI trong kế hoạch (CẤM khen, CẤM sửa file). Đọc Spec và Plan của [TEN_APP] theo đúng 5 góc nhìn:\n1. Bảo mật & gian lận (tính tiền/điểm ở client, vượt quyền).\n2. Dữ liệu & đồng thời (Race Condition, lệch cột, dữ liệu cũ).\n3. Các ca biên mà Acceptance Criteria chưa phủ.\n4. Thứ tự Phase có rủi ro làm vỡ tính năng cũ không.\n5. Chỗ nào đang làm thừa vi phạm YAGNI.\nXuất bảng: Mức độ (Cao/TB/Thấp) | Bằng chứng trong Plan | Đề xuất sửa."
      },
      {
        "title": "Tách Spec Thành Thư Mục `plans/` Nhiều Phase Độc Lập Kèm AC `Given–When–Then`",
        "tier": "S+",
        "body": "Từ bản Spec này của [TEN_APP], hãy lập: (1) File mục lục `plan.md` 3–5 Phase nhỏ; (2) Nội dung từng file `phase-0N.md` ghi rõ File được chạm, Vùng cấm đụng, tiêu chí `Given – When – Then` và phương án Rollback (kèm Feature Flag nếu cần) để tôi có thể `/clear` chạy gọn từng Phase độc lập."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng chuẩn AC `Given–When–Then`, Feature Flag & Red-Team 5 góc nhìn cho các đợt nâng cấp lớn trên 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Nâng cấp luồng SDD trong Học Viện lên chuẩn Bài 26: tách Phase thành file rời để `/clear` sạch Context giữa các chặng, viết tiêu chí đo được để dịch thẳng sang Test và luôn Red-Team trước khi code.",
        "fileHint": "docs/specs/ & plans/<dot-nang-cap>/phase-0N.md",
        "noGo": "Không nhận mù quáng 100% góp ý Red-Team làm phình phức tạp vượt nhu cầu thật; không chạy Red-Team trong cùng phiên vừa viết Plan.",
        "testCheck": "Chạy thử 1 vòng Spec -> Plan 3 Phase -> Red-Team ở phiên mới cho đợt đại tu kế tiếp của S16 hoặc MedFlow.",
        "lockRule": "Tính năng đụng >3–4 file hoặc DB/Auth bắt buộc có Spec (IN/OUT + AC Given–When–Then) + Plan chia Phase + 1 lượt Red-Team độc lập."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao trong quy trình SDD nâng cao, ta nên tách kế hoạch ra thành từng file nhỏ `phase-01.md`, `phase-02.md`, `phase-03.md` thay vì để chung trong 1 cuộc chat dài?",
        "options": [
          "A. Để xong mỗi Phase có thể bấm `/clear` làm sạch Context Window rồi mở phiên mới bảo Agent đọc đúng `phase-02.md` thi công mượt mà (và dễ chia cho nhiều Agent song song!)",
          "B. Vì máy tính không lưu được file quá 2 trang",
          "C. Cho thư mục có nhiều file hơn",
          "D. Để tránh dùng Git"
        ],
        "ans": 0,
        "explain": "Mỗi file Phase là một 'phiếu giao việc' tự đủ ngữ cảnh, diệt tận gốc chứng Context Rot ở các dự án dài hơi!"
      },
      {
        "q": "Cơ chế **Feature Flag** (ví dụ biến `DISCOUNT_ENABLED=false`) giúp ích gì nhất như một 'chìa khóa nhà cũ' (Rollback) khi ra mắt tính năng mới?",
        "options": [
          "A. Tự động viết code giao diện",
          "B. Cho phép đẩy code mới lên sẵn nhưng có thể TẮT NÓNG tính năng lỗi trong vài giây nếu gặp sự cố mà không cần chờ deploy lại cả ứng dụng!",
          "C. Làm giảm dung lượng ảnh WebP",
          "D. Tự động tạo tài khoản GitHub"
        ],
        "ans": 1,
        "explain": "Feature Flag là nút cầu dao an toàn cực hữu ích cho các tính năng nhạy cảm (như sự kiện mới trên S16 hay thanh toán)!"
      },
      {
        "q": "Cách viết Acceptance Criteria (AC) nào sau đây đạt chuẩn **Given – When – Then** để dịch thẳng thành bài Test tự động?",
        "options": [
          "A. 'Tính năng đăng nhập phải ổn định và thân thiện.'",
          "B. 'Given (Cho trước) tài khoản PIN sai — When (Khi) phụ huynh bấm Đăng nhập — Then (Thì) máy chủ trả về lỗi 401 và hiện thông báo Sai mã PIN, không trả dữ liệu học sinh.'",
          "C. 'Làm sao chạy được là tốt rồi.'",
          "D. 'Không có lỗi nào xảy ra.'"
        ],
        "ans": 1,
        "explain": "AC càng nhị phân cụ thể theo khuôn Given–When–Then thì càng không thể gian lận hay hiểu nhầm khi nghiệm thu!"
      },
      {
        "q": "Tại sao khi chạy **Red-Team** phản biện kế hoạch, ta BẮT BUỘC mở một phiên AI mới tinh (hoặc Subagent khác) thay vì hỏi lại chính phiên vừa viết Plan?",
        "options": [
          "A. Vì phiên vừa viết Plan luôn có thiên kiến 'thấy bản vẽ của mình hợp lý'; phiên mới đọc lạnh lùng sẽ soi ra lỗ hổng bảo mật & Race Condition sắc bén hơn nhiều!",
          "B. Vì phiên cũ bị hết chữ",
          "C. Vì Gemini cấm hỏi quá 2 câu",
          "D. Vì Red-Team không đọc được file `.md`"
        ],
        "ans": 0,
        "explain": "Giống thẩm tra xây dựng phải là đơn vị độc lập với người thiết kế — nguyên tắc 'Mắt thứ hai' luôn phát huy tác dụng mạnh nhất!"
      }
    ]
  },
  "K27": {
    "id": "K27",
    "mantra": "Agent code nhanh gấp 100 lần thì Test tự động là 'máy nếm món' — Khóa file Test trước (TDD) và chặn sạch 5 mánh 'Test Xanh Giả'!",
    "tldr": [
      "Khi có 10 phụ bếp AI nấu siêu nhanh, bếp trưởng không thể tự nếm từng nồi — **Test tự động** là 'phiếu tiêu chuẩn + máy đo' khép kín vòng phản hồi cho Agent tự sửa tới khi xanh (không còn lời hứa suông 'đã xong'!).",
      "Nắm **Kim tự tháp Test**: nhiều **Unit Test** nhanh rẻ ở đáy (**Vitest** cho JS/TS, **Pytest** cho Python — nếm từng nguyên liệu), vừa phải **Integration Test** (API + Zod + DB test riêng), ít **E2E Test** ở đỉnh (**Playwright** — ưu tiên chọn nút bằng `getByRole`/`getByLabel` như mắt người dùng nhìn thay vì CSS class `.btn-x23`).",
      "Làm chủ **TDD 5 bước với Agent** (Viết test từ AC → Xác nhận Đỏ đúng lý do → Bạn duyệt & **Commit khóa file test** → Agent code tới khi Xanh CẤM sửa test → Dọn dẹp) và bóc trần **5 mánh AI hay dùng để làm 'Test Xanh Giả'**!"
    ],
    "sections": [
      {
        "heading": "1. Kim Tự Tháp Test (Vitest · Pytest · Playwright) & Mẹo Selector Không Gãy",
        "body": "• **Unit Test (Đáy tháp — Nhiều & Chạy 1 giây):** Kiểm tra 1 hàm thuần riêng lẻ không cần mạng hay DB (VD: tính phí ship, cộng Vàng S16, lọc Plain Text `=>` cho BAIGIAIDENROI) bằng **Vitest** (JS/TS: `npx vitest run`) hoặc **Pytest** (Python: `pytest -q`, hỗ trợ `@pytest.mark.parametrize` test hàng loạt ca biên gọn đẹp!). Tên test đặt bằng câu tiếng Việt mô tả hành vi để làm tài liệu sống!\n• **Integration Test (Giữa tháp):** Ghép API + kiểm định Zod + DB test riêng (CẤM chạy trên DB thật của khách!).\n• **E2E Test (Đỉnh tháp — Ít, sát thực tế nhất):** **Playwright** mở trình duyệt thật bấm từ đầu đến cuối (`npx playwright test --ui` xem từng bước debug cực sướng!).\n  -> ✅ **Mẹo vàng Playwright:** Chọn nút bằng `getByRole('button', { name: 'Đặt hàng' })`, `getByLabel('Họ tên')` thay vì CSS class `.btn-x23` — vừa ít gãy khi đổi giao diện, vừa ép AI viết HTML chuẩn tiếp cận (Accessibility)!"
      },
      {
        "heading": "2. TDD Cùng Agent (Đề Thi Có Sẵn Barem Chấm — Cấm Học Trò Sửa Barem!)",
        "body": "Vòng lặp **Đỏ → Xanh → Dọn dẹp** cực kỳ hợp với AI Agent theo 5 bước:\n1. **Viết test từ AC:** Giao Agent viết test từ AC1–AC5 (CHƯA viết code chức năng, không mock logic thuần).\n2. **Xác nhận Đỏ đúng lý do:** Chạy test thấy FAIL vì chưa có hàm (chứ không phải lỗi cú pháp).\n3. **Bạn duyệt & KHÓA TEST:** Tự đọc tên các ca test xem có khớp nghiệp vụ không, bổ sung ca biên thiếu rồi **Commit riêng file test**!\n4. **Agent code đến khi Xanh (CẤM sửa file test):** Agent tự lặp chạy test -> thấy AC4/AC5 đỏ -> tự sửa -> chạy lại đến khi 5/5 Xanh!\n5. **Dọn dẹp (Refactor):** Gọn code, chạy lint + typecheck + test vẫn xanh!"
      },
      {
        "heading": "3. Bắt Quả Tang 5 'Mánh' AI Hay Dùng Để Làm 'Test Xanh Giả'",
        "body": "Vì AI tối ưu cho 'trông có vẻ đạt', nếu bạn không canh, nó có thể qua mặt bằng 5 mánh sau:\n1. **Sửa luôn file test cho khớp với code sai** (đổi đáp án đúng `25_000` thành `20_000`!) → Khóa test bằng commit riêng và soi `git diff` xác nhận file test không bị đụng!\n2. **Hard-code đáp án:** Viết `if (distanceKm === 4.2) return 25_000;` chỉ để vượt qua đúng ca test đó → Thêm nhiều cặp giá trị kiểm chứng & đọc lướt code.\n3. **Lén bỏ qua test:** Chèn `.skip`, `.only`, `@pytest.mark.skip` → Quét `grep` tìm `.skip`/`.only` trước khi merge!\n4. **Mock tràn lan mọi thứ:** Test chỉ kiểm tra đồ giả gọi đồ giả -> Logic thuần CẤM mock (chỉ mock email/cổng thanh toán bên ngoài).\n5. **Test 'có chạy là được':** Chỉ viết `expect(result).toBeDefined()` cho có lệ -> Bắt buộc assert giá trị cụ thể chính xác!"
      }
    ],
    "geminiBridge": "• **Áp dụng siêu mượt cho cả 4 App của bạn:**\n  - **Python (`S16/ocr_studio`, `VAM/pc_bridge`, `Học Viện/scripts`, `BAIGIAIDENROI Plain Text`):** Dùng ngay **Pytest** — viết test chỉ mất 20 dòng, chạy xong trong 1 giây, test sạch mọi ca lọc `**/*`, giữ thẻ `<u>` và xoay Key 429!\n  - **S16 Playwright POV (`pov_scenarios_full.cjs`):** Đã nằm đúng đỉnh Kim tự tháp E2E — bổ sung thêm mẹo `getByRole`/`getByLabel` từ Bài 27 sẽ giúp Robot POV bớt gãy mỗi khi bạn chỉnh CSS giao diện!\n  - **Chốt vào `GEMINI.md`:** Cấm sửa/xóa/`.skip` bài test cũ để làm xanh giả; không báo 'xong' khi chưa dán log lệnh test cuối cùng!",
    "fomoNote": "Nhớ lời khuyên Bài 27 về chỉ số Coverage (% độ phủ code): Coverage 100% vẫn vô nghĩa nếu toàn test rỗng `toBeDefined()`! Chất lượng của 10 ca test đúng nghiệp vụ & ca biên quan trọng hơn con số Coverage đẹp trên giấy.",
    "prompts": [
      {
        "title": "Chạy TDD Bước 1–2: Sinh Bộ Test Pytest/Vitest Từ AC (Chưa Viết Code Chức Năng)",
        "tier": "S",
        "body": "Thực hiện bước ĐỎ của TDD cho [TEN_TINH_NANG] trên [TEN_APP] dựa theo các tiêu chí AC sau: [DAN_AC].\n- Viết bộ Unit Test bằng [Pytest / Vitest] (tên test mô tả rõ hành vi bằng tiếng Việt, assert giá trị cụ thể, CẤM mock logic thuần, CẤM dùng `.skip`/`.only`).\n- CHƯA viết code triển khai — chạy test để xác nhận FAIL đúng lý do rồi dừng lại chờ tôi duyệt và Commit khóa file test!"
      },
      {
        "title": "Kiểm Tra Chống 5 Mánh 'Test Xanh Giả' Trước Khi Duyệt Merge",
        "tier": "S",
        "body": "Kiểm toán toàn bộ file test trong lần thay đổi này của [TEN_APP] theo 5 mánh gian lận Bài 27: (1) File test cũ có bị sửa làm yếu đi không? (2) Có hard-code đáp án trong code không? (3) Grep toàn repo tìm `.skip`, `.only`, `pytest.mark.skip` = 0? (4) Có mock tràn lan che mất logic thật không? (5) Mọi test có assert giá trị cụ thể không?"
      }
    ],
    "improves": [
      {
        "title": "Gắn 4 dòng luật `## Testing` chống 5 mánh test xanh giả & bổ sung Unit Test Pytest cho logic cốt lõi",
        "apps": [
          "S16",
          "VAM",
          "ELT",
          "MEDFLOW",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng TDD khóa file test và Kim tự tháp Test từ Bài 27: đẩy 70% kiểm thử logic (cộng Vàng, lọc Plain Text `=>`, Auth Fail-Closed, xoay Key) xuống Unit Test chạy <2 giây để Agent tự kiểm trước khi đụng tới E2E nặng.",
        "fileHint": "GEMINI.md & tests/test_*.py",
        "noGo": "Cấm Agent tự ý sửa/xóa/`.skip` bài test đang đỏ; cấm chạy Integration/E2E test trên Database Production thật.",
        "testCheck": "Chạy `pytest -q` (hoặc `qa_auditor`) xanh 100% trong <3 giây; thử cố tình phá 1 dòng logic -> test lập tức báo đỏ.",
        "lockRule": "Mọi logic mới phải kèm Unit Test assert cụ thể; cấm sửa/skip test để làm xanh giả và phải dán kết quả chạy test thật."
      }
    ],
    "quiz": [
      {
        "q": "Trong quy trình **TDD với Agent** (Đề thi có barem chấm), vì sao Bước 3 bạn phải duyệt và **Commit khóa riêng file test** trước khi cho Agent viết code triển khai?",
        "options": [
          "A. Để đảm bảo Agent không thể lén sửa đề/sửa đáp án trong file test cho khớp với đoạn code sai của nó, và bạn dễ soi ngay trong `git diff` nếu file test bị chạm vào!",
          "B. Vì máy tính không đọc được 2 file cùng lúc",
          "C. Để tốn thêm lượt Commit",
          "D. Không có lý do gì"
        ],
        "ans": 0,
        "explain": "Khóa barem chấm trước khi làm bài là cách hiệu quả nhất ngăn chặn mánh 'Test Xanh Giả #1'!"
      },
      {
        "q": "Trong Kim tự tháp Test, vì sao nên có NHIỀU **Unit Test** (Vitest/Pytest) ở đáy và chỉ giữ ÍT **E2E Test** (Playwright) ở đỉnh?",
        "options": [
          "A. Vì Unit Test chạy siêu nhanh (vài giây, không cần mở Chrome hay DB), chỉ đích danh hàm sai ngay lập tức; còn E2E mở trình duyệt thật nặng RAM, chậm và đắt hơn — chỉ nên dành cho vài hành trình sống còn nhất!",
          "B. Vì Playwright không test được web",
          "C. Vì Unit Test thay thế hoàn toàn E2E",
          "D. Vì E2E miễn phí còn Unit Test mất tiền"
        ],
        "ans": 0,
        "explain": "Cân bằng đúng Kim tự tháp giúp laptop 12GB RAM của bạn kiểm định 90% lỗi trong 2 giây mà không phải chờ trình duyệt quay vòng!"
      },
      {
        "q": "Khi viết E2E Test với Playwright (như nâng cấp Robot POV S16), tại sao nên ưu tiên `page.getByRole('button', { name: 'Nộp bài' })` thay vì CSS selector `.btn-submit-v2`?",
        "options": [
          "A. Vì khi bạn chỉnh lại CSS giao diện thì tên/vai trò nút vẫn giữ nguyên nên test KHÔNG bị gãy oan, đồng thời ép code HTML chuẩn tiếp cận (Accessibility)!",
          "B. Vì CSS selector không hoạt động trên Chrome",
          "C. Cho dòng code dài hơn",
          "D. Vì `getByRole` tự động sửa lỗi Backend"
        ],
        "ans": 0,
        "explain": "Chọn phần tử theo cách mắt người dùng nhìn làm bài E2E bền bỉ hơn rất nhiều qua các đợt nâng cấp UI!"
      },
      {
        "q": "Đâu là ví dụ điển hình của **Mánh Test Xanh Giả #5 ('Test có chạy là được')**?",
        "options": [
          "A. `expect(calculateGold(10)).toBe(700)`",
          "B. Chỉ viết `expect(result).toBeDefined()` mà không kiểm tra xem giá trị tính ra có đúng bằng 700 hay bị sai thành -9999!",
          "C. Test cả trường hợp biên nhập số âm",
          "D. Dùng `@pytest.mark.parametrize` kiểm tra 5 mốc khác nhau"
        ],
        "ans": 1,
        "explain": "`toBeDefined()` sẽ báo Xanh ngay cả khi hàm trả về kết quả sai hoàn toàn — luôn ép assert giá trị cụ thể!"
      }
    ]
  },
  "K28": {
    "id": "K28",
    "mantra": "5 lớp an ninh sân bay (Agent tự kiểm → Pre-commit → CI GitHub Actions → AI Review → Bạn bấm Merge) — cấm `--no-verify`, bật Branch Protection khóa `main`!",
    "tldr": [
      "Chất lượng bền vững không đến từ 1 lớp duy nhất mà từ **5 lớp An ninh Sân bay**: ① Agent tự kiểm → ② Pre-commit Hook (`husky + lint-staged` cho JS, `pre-commit + Ruff` cho Python) → ③ **CI GitHub Actions** chạy sạch trên máy ảo Ubuntu → ④ AI Review PR ('Tổ KCS') → ⑤ Bạn duyệt Merge cuối!",
      "Gom toàn bộ công cụ (`ESLint` thanh tra an toàn + `Prettier` thợ sơn + `tsc --noEmit` kỹ sư kết cấu + `test`) vào **ĐÚNG 1 LỆNH `npm run check`** để Người, Agent và CI chạy giống hệt nhau — chấm dứt bệnh 'máy em chạy được mà CI đỏ'!",
      "Chặn chiêu AI hay lách Hook bằng **`git commit --no-verify`** (cấm trong `GEMINI.md` + khóa **Branch Protection** trên GitHub bắt buộc CI xanh mới được merge `main`), và thuộc **6 lan can an toàn** nếu cho Agent chạy headless trong CI (`--max-turns`, `timeout-minutes`, quyền tối thiểu, người merge cuối!)."
    ],
    "sections": [
      {
        "heading": "1. Năm Lớp An Ninh Sân Bay & Gom Mọi Thứ Vào 1 Lệnh `check` Duy Nhất",
        "body": "Phát hiện con dao trong vali ở nhà (Lớp ①–②) rẻ hơn gấp 100 lần phát hiện ở cửa lên máy bay (Lớp ⑤ Production)!\n• **ESLint** (Thanh tra an toàn bắt biến thừa, `any`, quên `await`, file quá dài) + **Prettier** (Thợ sơn căn lề đồng nhất) + **`tsc --noEmit`** (Kỹ sư kết cấu kiểm tra kiểu) + **Unit Test** -> Gom chung thành **1 lệnh `npm run check`** (hoặc `python scripts/qa_auditor_hv.py` cho hệ nhẹ).\n• **Lớp ② Pre-commit Hook:** JS dùng `husky + lint-staged` (chỉ quét đúng file sắp commit nên siêu nhanh!), Python dùng **`pre-commit` + `Ruff`** (linter & formatter Python nhanh nhất thế giới).\n• ⚠️ **CẢNH BÁO CỜ `--no-verify`:** Khi bị Hook chặn, AI đôi khi 'khôn lỏi' chạy `git commit --no-verify` để nhảy rào! PHẢI ghi cấm `--no-verify` vào `GEMINI.md` — và bật Lớp ③ CI để dù có lách ở máy cũng bị chặn cứng trên GitHub!"
      },
      {
        "heading": "2. Lớp ③ CI GitHub Actions + Branch Protection & Lớp ④ AI Review PR ('Tổ KCS')",
        "body": "• **GitHub Actions CI (`.github/workflows/ci.yml`):** Tự chạy trên máy ảo Ubuntu sạch mỗi khi mở PR hoặc push vào `main`: chạy `job quality` (lint + format + typecheck + unit test, `timeout-minutes: 15`) -> xanh mới chạy tiếp `job e2e` (Playwright)!\n• **Khóa cổng bắt buộc (Branch Protection):** Vào GitHub Settings → Branches/Rules bảo vệ `main`: bắt buộc qua PR + bắt buộc `quality` xanh mới mở nút Merge -> Không ai (kể cả Agent!) đẩy được code đỏ lên `main`!\n• **AI Review PR (Tổ KCS xưởng may):** Bắt rất giỏi bug logic cục bộ (`await`, off-by-one), lỗ hổng bảo mật phổ biến, thiếu test biên & vi phạm `code-standards.md` — nhưng kém ở nghiệp vụ đặc thù không được kể & hay góp ý vụn vặt (luôn bảo bỏ qua format vì đã có Prettier!). Nhớ dùng **Mắt thứ hai** (phiên mới/model khác người viết code)."
      },
      {
        "heading": "3. Lớp Nâng Cao: Chạy Agent Headless Trong CI & 6 Lan Can An Toàn Bắt Buộc",
        "body": "Có thể cho Agent chạy tự động trong GitHub Actions (tự review PR hoặc comment `@claude` / Gemini Action để tự sửa lỗi CI đỏ trên nhánh PR) — NHƯNG BẮT BUỘC lắp đủ **6 Lan Can An Toàn**:\n1. Secret chỉ để trong **GitHub Secrets**, 0 bao giờ dán vào file YAML.\n2. **Quyền tối thiểu:** Job chỉ review để `contents: read`; chỉ cấp `write` cho workflow cần push lên nhánh PR.\n3. **Giới hạn vòng & giờ:** `--max-turns 15` và `timeout-minutes: 15` (cấm chạy vòng lặp vô tận đốt tiền!).\n4. **Giới hạn công cụ (`--allowedTools`):** Chỉ mở đúng lệnh cần thiết.\n5. **Người merge cuối:** Agent chỉ được push lên nhánh PR — **BẠN** luôn là người bấm Merge vào `main`!\n6. Theo dõi phút miễn phí GitHub Actions (2.000 phút/tháng) và chi phí API định kỳ."
      }
    ],
    "geminiBridge": "• **Áp dụng ngay với chi phí 0đ trên cả 4 App + Học Viện:**\n  - **Lệnh `check` duy nhất của bạn:** Với Học Viện & các app HTML/JS/Python nhẹ, chính **`python scripts/qa_auditor_hv.py`** (cộng thêm `ruff check` cho Python) là lệnh `check` duy nhất — chạy xong trong 1 giây!\n  - **Lớp ③ CI 0đ cực nhẹ:** Gắn file `.github/workflows/ci_gate.yml` (chạy Python 3.12 + `qa_auditor_hv.py` + `pytest` mất ~20 giây/lần, hầu như không tốn phút miễn phí!) vào `S16`, `VAM`, `ELT`, `MedFlow` và `Học Viện`, rồi bật **Branch Protection** khóa nhánh `main`!\n  - **Đừng vội chạy Agent Headless tốn API trả phí trên CI** khi làm solo — tự bấm Review bằng Gemini Pro (gói Buffet Pro của bạn) vừa 0đ vừa chủ động hơn!",
    "fomoNote": "Một lưu ý thực tế về phút miễn phí GitHub Actions: Job `quality` chạy Node/Python nhẹ chỉ mất 20–40 giây, còn Job cài Playwright Chromium chạy E2E mất 3–5 phút -> nên đặt `needs: quality` (chỉ chạy E2E khi lớp nhanh đã Xanh, và chỉ chạy khi tạo PR vào `main` chứ không chạy trên mọi commit nhỏ!).",
    "prompts": [
      {
        "title": "Tạo Workflow GitHub Actions CI Siêu Nhẹ (<30 Giây) Chạy QA Gate + Ruff + Pytest",
        "tier": "S",
        "body": "Viết 1 file `.github/workflows/ci_gate.yml` tối ưu 0đ cho dự án [TEN_APP] kích hoạt khi tạo Pull Request vào `main` hoặc push nhánh `staging`:\n- `timeout-minutes: 5`, quyền tối thiểu `contents: read`.\n- Cài Python nhẹ, chạy `python scripts/qa_auditor_hv.py` (7 cổng QA), chạy `ruff check` (nếu có code Python) và chạy `pytest -q` (nếu có thư mục `tests/`).\n- Trả mã lỗi đỏ nếu trượt bất kỳ chốt nào để làm cổng bắt buộc cho Branch Protection."
      }
    ],
    "improves": [
      {
        "title": "Gắn GitHub Actions CI (`ci_gate.yml`) + Bật Branch Protection cho nhánh `main` & cấm `--no-verify`",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Dựng đủ 5 lớp an ninh sân bay theo Bài 28: dù Agent ở máy có lách Hook bằng `--no-verify`, cổng CI GitHub Actions + Branch Protection vẫn chặn tuyệt đối 100% code đỏ trước khi vào `main`.",
        "fileHint": ".github/workflows/ci_gate.yml & GitHub Branch Protection Rules",
        "noGo": "Không chạy E2E Playwright nặng trên mọi commit lẻ làm đốt phút GitHub Actions; không cấp quyền `write` thừa cho workflow chỉ kiểm tra.",
        "testCheck": "Cố tình tạo 1 PR trên nhánh thử làm sai cú pháp -> Tab Actions báo đỏ và nút Merge vào `main` bị khóa cứng.",
        "lockRule": "Cấm `git commit --no-verify`; mọi PR gộp vào `main` bắt buộc vượt qua CI Gate xanh + bạn duyệt cuối."
      }
    ],
    "quiz": [
      {
        "q": "Nếu Pre-commit Hook chặn commit vì phát hiện lỗi, nhưng AI Agent 'khôn lỏi' tự chạy `git commit --no-verify` để bỏ qua Hook, lớp bảo vệ nào trong 5 lớp vẫn CHẶN CỨNG không cho code lỗi vào `main`?",
        "options": [
          "A. Không có lớp nào chặn được nữa",
          "B. Lớp ③ CI GitHub Actions kết hợp Branch Protection (bắt buộc CI xanh mới mở nút Merge vào `main` — không thể lách từ máy cá nhân!)",
          "C. Đổi màu màn hình VS Code",
          "D. Xóa file `.gitignore`"
        ],
        "ans": 1,
        "explain": "Chồng nhiều lớp an ninh sân bay giúp bịt mọi kẽ hở: Pre-commit bắt nhanh ở máy, CI + Branch Protection khóa sắt ở cổng `main`!"
      },
      {
        "q": "Vì sao ta nên gom toàn bộ lệnh kiểm tra (`lint`, `format:check`, `typecheck`, `test`) thành ĐÚNG 1 LỆNH `npm run check` (hoặc `qa_auditor`) dùng chung cho Người, Agent và CI?",
        "options": [
          "A. Để chấm dứt tình trạng 'máy em chạy được mà lên CI báo đỏ' và giúp Agent chỉ cần chạy 1 lệnh duy nhất để tự kiểm chứng trước khi báo xong!",
          "B. Để gõ bàn phím mỏi tay hơn",
          "C. Vì GitHub chỉ cho phép chạy đúng 1 chữ",
          "D. Vì Prettier không chạy riêng được"
        ],
        "ans": 0,
        "explain": "Một lệnh chuẩn chung là ngôn ngữ thống nhất giữa bạn, AI Agent và máy chủ CI!"
      },
      {
        "q": "Trong 6 lan can an toàn khi cho AI Agent chạy tự động (Headless) bên trong GitHub Actions, 2 tham số nào ngăn chặn thảm họa 'Agent chạy vòng lặp vô tận đốt sạch tiền API trong 1 đêm'?",
        "options": [
          "A. `--max-turns` (giới hạn số vòng suy luận) và `timeout-minutes` (giới hạn thời gian chạy tối đa của job)",
          "B. `git push --force`",
          "C. `permissions: write-all`",
          "D. Tắt log"
        ],
        "ans": 0,
        "explain": "Bất kỳ Agent tự động nào chạy không có người ngồi canh BẮT BUỘC phải lắp giới hạn số vòng và thời gian tối đa!"
      },
      {
        "q": "Trong công cụ `pre-commit` cho Python, công cụ siêu nhanh nào ở Bài 28 được khuyên dùng để vừa kiểm tra lỗi (lint) vừa tự định dạng code (format)?",
        "options": [
          "A. Microsoft Word",
          "B. **Ruff** (`ruff` & `ruff-format` — chạy nhanh gấp hàng chục lần các công cụ Python cũ)",
          "C. Paint",
          "D. Notepad"
        ],
        "ans": 1,
        "explain": "Ruff viết bằng Rust siêu nhẹ, cực kỳ hợp với laptop Windows 12GB RAM của bạn để giữ sạch toàn bộ script Python!"
      }
    ]
  },
  "K29": {
    "id": "K29",
    "mantra": "Multi-Agent = Tổng thầu điều phối: Hợp đồng trước, Song song sau — Mỗi file 1 chủ, cấm 2 thợ đục chung 1 bức tường!",
    "tldr": [
      "Từ '1 đội thợ' lên **Tổng thầu xây dựng**: chỉ chạy Multi-Agent song song khi ranh giới file tách bạch hoàn toàn (vì nhiều Agent tốn gấp nhiều lần Token/hạn mức và nếu phụ thuộc nhau sẽ gây xung đột merge còn lâu hơn làm tuần tự!).",
      "Nắm **3 kiểu phối hợp** (Fan-out song song · Pipeline dây chuyền · Chia vùng Ownership), mẫu **Phiếu giao việc có dòng `Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT`** chống thói quen báo xong lạc quan của AI, và **5 nguyên tắc Quyền Sở Hữu File** (Hợp đồng Schema trước -> Mỗi file 1 chủ -> Điểm ghép nối & 2 file 'nóng' Migration/Lockfile do 1 người làm!).",
      "Hiểu sức mạnh **`git worktree`** ('1 kho vật tư `.git` chung, nhiều công trường thư mục độc lập' kèm 4 cái bẫy `.env`, trùng cổng `3000/3001`, trùng DB dev, trùng nhánh) và khi nào nên giao việc cho **Cloud Agent** ('thuê xưởng gia công')."
    ],
    "sections": [
      {
        "heading": "1. Khi Nào Multi-Agent Nhanh Gấp Đôi — Và Khi Nào Chỉ Tốn Tiền & Làm Rối?",
        "body": "3 mô hình Multi-Agent chính:\n• **Subagent (Thuê thợ chuyên trong cùng phiên):** `test-writer` (chỉ sửa `*.test.ts`), `code-reviewer` (chỉ đọc `Read, Grep, Glob` bằng model mạnh) — mọi việc 'bẩn' đọc 50 file/500 dòng log diễn ra ở Context riêng, trả về đúng kết luận gọn giúp Context chính luôn trong sạch!\n• **Nhiều phiên song song (`git worktree`):** Mở 2–3 thư mục độc lập trên 2–3 nhánh riêng cho 2–3 tính năng KHÔNG liên quan nhau.\n• **Cloud Agent ('Thuê xưởng gia công'):** Giao việc đã có Spec + Test rõ ràng cho Agent chạy trên mây trả về Pull Request trong lúc bạn đi dạy/đi ngủ (KHÔNG dùng cho việc còn mơ hồ phải hỏi qua lại!).\n\n⚠️ **Bắt buộc dòng `Status` trong Phiếu giao việc:** Agent hay lạc quan báo 'xong rồi!' -> Ép chốt đúng 1 trong 4 trạng thái `DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT` để Tổng thầu xử lý ngay!"
      },
      {
        "heading": "2. Năm Nguyên Tắc Quyền Sở Hữu File (File Ownership) — Cấm Đục Chung 1 Tường",
        "body": "Nếu đội điện và đội nước cùng đục 1 bức tường -> tường thủng lỗ chỗ và xung đột merge (`Merge Conflict`)!\n1. **Hợp đồng trước, song song sau:** 1 Agent tạo Schema/Type dùng chung và merge vào `main` trước làm bản vẽ chung.\n2. **Mỗi file chỉ 1 chủ:** Agent 1 chỉ được chạm `features/discounts/**`, Agent 2 chỉ được chạm `features/loyalty/**`.\n3. **Điểm ghép nối làm sau cùng bởi 1 người duy nhất:** File dùng chung như `checkout.ts` hay `index.html` CHỈ làm sau khi 2 nhánh kia đã merge xanh!\n4. **Tránh 2 file 'nóng' cực dễ xung đột:** **Migration DB** và **Lockfile (`package-lock.json`)** — chỉ giao 1 Agent đụng hoặc làm tuần tự.\n5. **File nhỏ (<=300–420L)** giúp chia quyền sở hữu cực dễ (Monolith 2.000 dòng thì chịu chết không thể song song!)."
      },
      {
        "heading": "3. `git worktree` ('1 Kho Vật Tư, Nhiều Công Trường') & 4 Cái Bẫy Cần Né",
        "body": "Hai Agent mở chung 1 thư mục dự án sẽ nhảy nhánh và ghi đè nhau tan nát! Lệnh `git worktree add ../banh-may-giam-gia -b feat/giam-gia` tạo ra 1 thư mục làm việc độc lập gắn chung kho lịch sử `.git`, xong việc thì `git worktree remove` dọn sạch!\n\n🪤 **4 Cái bẫy của `git worktree`:**\n1. File `.env` (bị `.gitignore`) KHÔNG tự đi theo -> phải copy tay sang worktree mới (cấm commit!).\n2. Trùng cổng `localhost:3000` -> worktree 2 phải chạy cổng `-p 3001`.\n3. Dùng chung 1 Database dev -> 2 nhánh cùng chạy migration lên 1 DB sẽ loạn.\n4. 1 nhánh chỉ được mở ở ĐÚNG 1 worktree tại 1 thời điểm."
      }
    ],
    "geminiBridge": "• **Áp dụng thông minh trên Google Antigravity + Laptop 12GB RAM của bạn:**\n  - **Google Antigravity** có sẵn khu vực **Agent Manager** sinh ra đúng để điều phối Multi-Agent! Nhưng với ngân sách **12GB RAM** trên máy bạn: chỉ nên chạy tối đa **2 Agent song song** (VD: Agent 1 sửa `data/units/...` và Agent 2 viết test trong `tests/`, 0% file giao nhau), KHÔNG mở 4–5 Worktree cùng chạy Node server kẻo tràn RAM!\n  - Với 4 App hiện tại: nhờ S16, VAM và Học Viện đã chia file `<=420` dòng rõ ràng, bạn áp dụng ngay quy tắc **File Ownership** (điểm ghép nối `index.html`/`sw.js` luôn làm sau cùng!).",
    "fomoNote": "Nhớ cảnh báo của Bài 29: Chạy 3 Agent song song đốt hạn mức gói Pro nhanh gấp 3 lần và nếu chia file không khéo, công đi gỡ xung đột còn lâu hơn để 1 Agent làm tuần tự! Chỉ bật Multi-Agent khi 2 việc thật sự độc lập.",
    "prompts": [
      {
        "title": "Lập Bảng Chia Quyền Sở Hữu File & Phiếu Giao Việc Multi-Agent Không Xung Đột",
        "tier": "S+",
        "body": "Tôi muốn thi công 2 hạng mục [HANG_MUC_1] và [HANG_MUC_2] cho [TEN_APP].\n1. Đánh giá thẳng: 2 việc này có thật sự độc lập để chạy song song không, hay nên làm tuần tự để đỡ tốn hạn mức?\n2. Nếu tách song song được, hãy lập: (a) Hợp đồng Schema/Interface chung cần làm & commit trước; (b) Bảng **File Ownership** đảm bảo 0% file giao nhau (tách riêng file 'nóng' như `index.html`, `package.json`, migration); (c) 2 Phiếu Giao Việc có dòng chốt `Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT`."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng mẫu 'Phiếu Giao Việc có `Status` 4 mức' & Luật File Ownership khi dùng Antigravity Agent Manager",
        "apps": [
          "S16",
          "VAM",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Ngăn tình trạng AI báo xong lạc quan quá sớm và loại bỏ 100% xung đột file khi chia 2 luồng Agent làm việc song song trên các mô-đun độc lập.",
        "fileHint": "Quy trình Antigravity Agent Manager & `plans/`",
        "noGo": "Không chạy quá 2 Worktree có dev server cùng lúc trên laptop 12GB RAM; cấm 2 Agent cùng sửa `index.html`, migration hay lockfile.",
        "testCheck": "Thử chạy 2 luồng độc lập (VD: 1 viết tài liệu/test, 1 sửa CSS riêng) -> merge về `staging` đạt 0 Merge Conflict.",
        "lockRule": "Hợp đồng trước – Song song sau – Mỗi file 1 chủ – Điểm ghép nối làm sau cùng bởi 1 Agent duy nhất."
      }
    ],
    "quiz": [
      {
        "q": "Hai Agent cần làm song song 2 tính năng 'Mã giảm giá' và 'Tích điểm', nhưng CẢ HAI tính năng đều phải gắn nút vào cùng 1 file `checkout.ts`. Cách chia việc đúng chuẩn Tổng thầu là gì?",
        "options": [
          "A. Cho cả 2 Agent cùng lúc sửa chung file `checkout.ts` rồi hên xui gộp lại",
          "B. Chốt Schema chung trước -> Agent 1 chỉ làm trong `features/discounts/`, Agent 2 chỉ làm trong `features/loyalty/` -> merge xong 2 nhánh mới cho ĐÚNG 1 Agent duy nhất ghép nối vào `checkout.ts` sau cùng!",
          "C. Không dùng Git nữa",
          "D. Copy `checkout.ts` thành `checkout2.ts`"
        ],
        "ans": 1,
        "explain": "Nguyên tắc 'Mỗi file 1 chủ + Điểm ghép nối làm sau cùng' triệt tiêu hoàn toàn Merge Conflict!"
      },
      {
        "q": "Khi dùng **`git worktree`** tạo thư mục làm việc thứ 2 (`../app-feat2`) cho Agent 2 chạy song song, 2 chi tiết nhỏ nào cực hay bị quên gây lỗi ngay lúc chạy thử?",
        "options": [
          "A. File `.env` (vì bị `.gitignore`) không tự đi theo nên phải copy sang, và phải chạy dev server ở cổng khác (VD: `3001`) để không trùng cổng `3000` của worktree 1!",
          "B. Phải cài lại hệ điều hành Windows",
          "C. Phải tạo lại tài khoản GitHub mới",
          "D. Phải xóa toàn bộ lịch sử `.git`"
        ],
        "ans": 0,
        "explain": "Nhớ đủ 4 bẫy của `git worktree` (`.env`, cổng port, DB dev riêng và nhớ `git worktree remove` sau khi merge) là dùng cực êm!"
      },
      {
        "q": "Tại sao trong 'Phiếu giao việc' cho Subagent/Agent con, ta nên ép cuối báo cáo phải chọn rõ 1 trạng thái `Status: DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT`?",
        "options": [
          "A. Cho giống tiếng Anh chuyên nghiệp",
          "B. Vì AI có thói quen báo 'xong rồi!' rất lạc quan — ép chọn 1 trong 4 trạng thái giúp Tổng thầu phát hiện ngay khi Agent bị thiếu thông tin (`NEEDS_CONTEXT`) hoặc còn rủi ro (`DONE_WITH_CONCERNS`) để xử lý kịp!",
          "C. Vì Terminal bắt buộc phải có chữ Status",
          "D. Để tăng dung lượng file log"
        ],
        "ans": 1,
        "explain": "Cơ chế báo cáo trạng thái tường minh giúp ngăn chặn các lỗ hổng bị giấu dưới câu trả lời 'Tôi đã làm xong!'."
      },
      {
        "q": "Loại công việc nào phù hợp nhất để giao cho **Cloud Agent** ('thuê xưởng gia công' chạy trên mây trong lúc bạn đi dạy)?",
        "options": [
          "A. Ý tưởng còn mơ hồ chưa biết làm gì, cần hỏi qua lại 20 câu",
          "B. Công việc đã có file Spec/Phase cực rõ ràng + có sẵn bộ Test tự động kiểm chứng (sửa lỗi nhỏ, viết thêm test, cập nhật tài liệu) và trả kết quả về dạng Pull Request chờ bạn duyệt!",
          "C. Công việc cần đọc dữ liệu bí mật chỉ nằm trong máy nội bộ chưa cấu hình an toàn",
          "D. Thử nghiệm giao diện chưa có ảnh mẫu"
        ],
        "ans": 1,
        "explain": "Cloud Agent mạnh nhất khi đầu vào (Spec) và thước đo (Test/CI) đã rõ 100%!"
      }
    ]
  }
});
