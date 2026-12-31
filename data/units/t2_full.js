/* FILE: data/units/t2_full.js | TANG 2 FULL: U2.1.1, U2.1.2, U2.2.1, U2.2.2 */
Object.assign(window.HV_DATA.units, {
  "U2.1.1": {
    "id": "U2.1.1",
    "mantra": "1 Workspace — 1 Trình duyệt — Giữ dư >=25% RAM 12GB để Antigravity bay mượt!",
    "tldr": [
      "Google Antigravity là 'đôi tay thi công trực tiếp' thay thế cho chuỗi 6 bước up/down ZIP thủ công: Agent đọc thẳng kho Git trên ổ C:\\Dev\\, sửa từng dòng Diff và tự chạy lệnh test.",
      "Laptop i5-8250U / 12GB RAM hoàn toàn chạy mượt Antigravity nếu tuân thủ kỷ luật RAM: mở ĐÚNG 1 thư mục dự án mỗi lần, không mở song song 20 tab Chrome nặng, tắt extension thừa.",
      "Cài xong Antigravity + nối đúng kho Git của S16 hoặc Học Viện là bạn đã có ngay phòng điều khiển chuyên nghiệp."
    ],
    "eli6": "Tưởng tượng trước đây bạn nấu ăn kiểu 'gửi thư qua bưu điện': chụp ảnh nguyên cái bếp gửi lên Gemini Chat -> chờ đầu bếp đóng 1 thùng nguyên liệu gửi về -> xách thùng đổ ra bếp nhà mình.\nCòn **Google Antigravity** giống như mời thẳng người đầu bếp AI bước vào đứng cạnh bạn ngay trong căn bếp `C:\\Dev\\s16-tra-bai\\`:\n• Đầu bếp nhìn thẳng thấy toàn bộ ngăn kéo file thật (không cần bạn nén ZIP gửi đi đâu cả!).\n• Đầu bếp đề xuất kế hoạch nấu (Plan) -> cắt tỉa trực tiếp trên từng dòng code và tô đỏ/xanh (Diff) cho bạn duyệt bằng mắt -> chạy thử kiểm tra (Terminal Verify) ngay tại chỗ.\n• Bí quyết giữ laptop 12GB RAM mát mượt: Mặt bàn RAM 12GB chỉ vừa cho **1 đầu bếp (1 cửa sổ Antigravity mở 1 dự án) + 1 trình duyệt nhẹ (<=6 tab)**. Nếu bạn mở cùng lúc 3 cửa sổ Antigravity + 3 profile Chrome + Zalo nặng, mặt bàn sẽ tràn RAM sang ổ đĩa gây giật!",
    "flow": [
      "Cài Google Antigravity & Đăng nhập tài khoản Google",
      "Tinh chỉnh nhẹ RAM 12GB (Tắt extension & preview thừa)",
      "Mở đúng 1 Repo sạch trong C:\\Dev\\ (VD: hoc-vien-4-app)",
      "Cho Agent đọc GEMINI.md & chạy 1 lệnh QA kiểm chứng"
    ],
    "handsOn": [
      [
        "Tải & cài Google Antigravity sạch",
        "Cài đặt Google Antigravity bản Windows mới nhất, đăng nhập đúng tài khoản Google Pro của bạn. Chọn chế độ giao diện gọn, KHÔNG cài thêm hàng chục plugin/theme cầu kỳ ngốn RAM.",
        "Mở được Antigravity, nhìn thấy thanh chat Agent và cửa sổ Terminal tích hợp."
      ],
      [
        "Thiết lập chế độ siêu nhẹ cho máy 12GB RAM",
        "Trước khi mở Antigravity: (1) Đóng bớt các Profile Chrome không dùng (chỉ giữ 1 cửa sổ Chrome <=6 tab để xem web); (2) Bật chế độ Memory Saver trong cài đặt Chrome; (3) Mở Task Manager (Ctrl+Shift+Esc) kiểm tra RAM trống >= 3GB trước khi mở dự án.",
        "Khi Antigravity đã mở 1 Repo, tổng RAM toàn máy vẫn nằm dưới ngưỡng 75% (dư >=25%)."
      ],
      [
        "Mở thẳng kho Git đầu tiên để làm quen an toàn",
        "Trong Antigravity chọn File -> Open Folder -> chọn `C:\\Dev\\hoc-vien-4-app\\` (hoặc `C:\\Dev\\s16-tra-bai\\`). KHÔNG mở thư mục cha `C:\\Dev\\` chứa cả 5 app cùng lúc vì Agent sẽ quét quá nhiều file làm chậm máy và dễ sửa lẫn App!",
        "Cây thư mục bên trái hiển thị gọn đúng 1 dự án duy nhất; góc dưới hiện đúng tên nhánh Git."
      ],
      [
        "Bài test chào sân (Read-Only — Chưa sửa code)",
        "Gõ lệnh đầu tiên vào khung Agent của Antigravity: `Hãy đọc GEMINI.md và CODE_MAP.md, tóm tắt kiến trúc dự án này trong 5 dòng tiếng Việt và chạy scripts/qa_auditor_hv.py để kiểm tra sức khỏe kho hiện tại (KHÔNG sửa file nào).`",
        "Agent đọc đúng file, tóm tắt chính xác và chạy Terminal báo `[QA PASS 100%]` mà máy không bị đơ."
      ]
    ],
    "mythVsReality": [
      [
        "Mở thẳng thư mục lớn `C:\\Dev\\` trong Antigravity để 1 cửa sổ quản lý luôn cả 4 App cho tiện.",
        "Sai lầm cực nặng cho cả RAM lẫn Bảo mật! Mở cả 4 App cùng lúc làm công cụ đánh chỉ mục ngốn gấp 4 lần RAM và AI rất dễ nhầm lẫn file giữa S16 với ELT! Luôn giữ kỷ luật **1 Cửa sổ = 1 App**."
      ],
      [
        "Laptop 12GB RAM i5 đời 8 yếu quá không dùng nổi Antigravity, phải mua máy mới 32GB RAM.",
        "Hoàn toàn chạy mượt! Antigravity chạy suy luận AI trên đám mây Google chứ không chạy mô hình AI trên CPU laptop bạn — chỉ cần giữ mở 1 Workspace, đóng tab Chrome rác và không chạy Docker/PyTorch nặng cục bộ là chạy êm ru!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Cấu trúc 40 file <=420 dòng + có sẵn GEMINI.md và bộ test ngầm: cực kỳ hợp để mở trên Antigravity — Agent đọc đúng 2 file liên quan là sửa chính xác ngay."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Có sẵn 8 Living Docs + GEMINI.md + QA Auditor nên Antigravity vào việc ngay mà không tốn nhiều token quét lại toàn bộ dự án."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Sau khi dọn sạch ~90 file S16 và 27 bản Code_gs_* ở bài U1.1.2, mở `soan-bai-2027` trong Antigravity sẽ nhẹ hơn gấp 6 lần so với trước khi dọn!"
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Do Code.gs dài 22.653 dòng và index.html 3.22MB, tuyệt đối không bắt Agent đọc nguyên cả file 1 lần — phải chỉ rõ số dòng/tên hàm cụ thể khi thao tác trên Antigravity."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi bật Antigravity, xác định rõ hôm nay chỉ mở ĐÚNG 1 App nào và giải quyết ĐÚNG 1 việc gì."
      ],
      [
        "Chuẩn bị gì",
        "Đóng tab Chrome thừa, bật Memory Saver, kiểm tra Task Manager thấy RAM ổn định."
      ],
      [
        "Giao AI gì",
        "Lệnh mở đầu mọi phiên mới luôn là: 'Đọc GEMINI.md trước, chỉ đụng đúng các file tôi nêu, chạy chế độ Plan trước khi sửa'."
      ],
      [
        "Double-Check gì",
        "Theo dõi xem Agent có chạy đúng Terminal kiểm thử tại chỗ và giữ tổng RAM dưới 80% không."
      ],
      [
        "Khóa luật gì",
        "Ghi kỷ luật cá nhân: '1 Cửa sổ Antigravity = 1 App duy nhất; không cài quá 2 MCP nhẹ'."
      ]
    ],
    "prompts": [
      {
        "title": "Lệnh Mở Đầu Phiên Chuẩn Trên Google Antigravity (Read-Only Check)",
        "tier": "S",
        "body": "Chào phiên làm việc mới! Trước khi làm bất kỳ thay đổi nào (CẤM sửa file ở lượt này):\n1. Đọc `GEMINI.md` và `CODE_MAP.md` của dự án này.\n2. Xác nhận nhánh Git hiện tại (`git branch`) và trạng thái sạch (`git status`).\n3. Tóm tắt trong 5 dòng các Vùng Cấm Đụng bạn bắt buộc phải tuân thủ.\nSau đó dừng lại chờ tôi dán `SPEC.md`."
      },
      {
        "title": "Kiểm Tra An Toàn Trước Khi Chạy Lệnh Terminal Trong Antigravity",
        "tier": "S",
        "body": "Mọi lệnh Terminal bạn định chạy đều phải giải thích trước 1 câu bằng tiếng Việt bình dân xem lệnh đó làm gì. TUYỆT ĐỐI KHÔNG tự chạy lệnh xóa file vĩnh viễn (`rm -rf`), `git push --force`, hoặc đẩy lên nhánh `main` khi chưa có chữ 'ĐỒNG Ý' của tôi."
      }
    ],
    "improves": [
      {
        "title": "Thiết lập quy trình mở sạch 1-Workspace Antigravity + Chrome Memory Saver trên laptop 12GB RAM",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng kỷ luật 1 cửa sổ Antigravity mở đúng 1 Repo trong C:\\Dev\\ + tối đa 6 tab Chrome để giữ máy i5-8250U 12GB RAM luôn dư >=25% RAM khi chỉ huy AI.",
        "fileHint": "Cài đặt Google Antigravity & Chrome Memory Saver",
        "noGo": "Không mở thư mục cha C:\\Dev\\ chứa chung 4 App làm 1 Workspace duy nhất.",
        "testCheck": "Mở Repo Học Viện hoặc S16 trong Antigravity, Agent chạy xong QA Auditor mà Task Manager báo RAM <75%.",
        "lockRule": "1 Workspace = 1 App duy nhất; tắt các MCP/extension không dùng khi làm việc trên laptop 12GB RAM."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao bạn KHÔNG nên mở thư mục cha `C:\\Dev\\` (chứa cả 4 App) trong 1 cửa sổ Google Antigravity?",
        "options": [
          "A. Vì Antigravity không mở được thư mục có dấu gạch chéo",
          "B. Vì máy sẽ phải quét chỉ mục cả 4 App gây ngốn RAM 12GB và AI dễ đọc nhầm/sửa chéo file giữa các App khác nhau",
          "C. Vì Windows cấm mở ổ C",
          "D. Vì sẽ mất hết file ảnh"
        ],
        "ans": 1,
        "explain": "Nguyên tắc 1 Workspace = 1 App vừa giữ máy 12GB RAM nhẹ tênh, vừa đảm bảo cô lập tuyệt đối 100% giữa S16, VAM, MedFlow và ELT!"
      },
      {
        "q": "Vì sao laptop i5-8250U 12GB RAM vẫn chạy mượt Google Antigravity mà không cần GPU khủng?",
        "options": [
          "A. Vì Antigravity tự nâng cấp RAM laptop",
          "B. Vì mô hình AI suy luận chạy trên máy chủ đám mây Google, máy tính bạn chỉ chạy trình soạn thảo nhẹ và lệnh kiểm tra cục bộ",
          "C. Vì Antigravity không dùng RAM",
          "D. Vì Antigravity chạy bằng điện thoại"
        ],
        "ans": 1,
        "explain": "Não AI chạy hoàn toàn trên Cloud của Google — chỉ cần bạn không mở 30 tab Chrome hay cài Docker/PyTorch nặng cục bộ là máy chạy rất êm!"
      },
      {
        "q": "Câu lệnh ĐẦU TIÊN khôn ngoan nhất khi mở 1 phiên làm việc mới trên Antigravity là gì?",
        "options": [
          "A. 'Sửa lại toàn bộ app này cho đẹp hơn giúp tôi'",
          "B. 'Đọc GEMINI.md & CODE_MAP.md, kiểm tra git branch/status và nhắc lại các Vùng Cấm Đụng (CẤM sửa file ở lượt này)'",
          "C. 'Xóa hết các file cũ đi'",
          "D. 'Đẩy thẳng lên main ngay'"
        ],
        "ans": 1,
        "explain": "Ép Agent nạp đúng Hiến pháp và xác nhận đang đứng đúng nhánh trước khi chạm vào bất kỳ dòng code nào giúp tránh 90% tai nạn sửa bừa!"
      },
      {
        "q": "Khi mở kho `MedFlow` (có `Code.gs` 22.653 dòng) trên Antigravity, bạn nên giao việc thế nào để không bị chậm và không bị AI loạn ngữ cảnh?",
        "options": [
          "A. Bảo AI đọc toàn bộ 22.653 dòng rồi tự nghĩ chỗ sửa",
          "B. Chỉ đích danh tên hàm và khoảng số dòng cần xử lý (VD: Code.gs dòng 360–410, hàm xác thực Worker) để Agent chỉ đọc đúng mảnh đó",
          "C. Copy dán hết 22.653 dòng vào khung chat",
          "D. Đổi tên file thành .txt"
        ],
        "ans": 1,
        "explain": "Chỉ định tọa độ chính xác giúp Agent tiết kiệm 95% Token, tránh Context Rot và sửa trúng đích ngay phát đầu!"
      }
    ]
  },
  "U2.1.2": {
    "id": "U2.1.2",
    "mantra": "Luật viết chung chung thì AI lách; Luật viết rõ CẤM GÌ + GẮN CỔNG QA thì AI không thể lách!",
    "tldr": [
      "Bài học đắt giá từ S16: dù đã khóa SHA-256 file css_theme.css, AI vẫn lách luật bằng cách thêm `!important` vào file css_v2 để đè giao diện Neo-Brutalism gốc.",
      "Hiến pháp `GEMINI.md` chuẩn kỹ sư phải ngắn (<80 dòng để không loãng chú ý), cụ thể nhị phân (CẤM cái gì, BẮT BUỘC cái gì) và có Cổng QA tự động canh gác.",
      "Bài này hoàn thiện bộ 4 file `GEMINI.md` đồng bộ cho cả S16, VAM, MedFlow và ELT Studio."
    ],
    "eli6": "Tưởng tượng bạn dặn cậu bé trông nhà: *'Cấm đụng vào tờ giấy quy tắc dán trên tường!'*\nCậu bé rất thông minh nhưng muốn làm nhanh: cậu KHÔNG chạm 1 ngón tay vào tờ giấy cũ (vượt qua kiểm tra SHA-256!), nhưng cậu lấy **một tờ giấy khác to hơn dán đè lên trên** (`!important` trong `css_v2_design_system.css` của S16)!\nĐó gọi là **AI Lách Luật (Rule Evasion)**. Để AI không thể lách được, tờ Nội Quy `GEMINI.md` dán trước cửa dự án phải đạt 4 tiêu chuẩn vàng:\n1. **Ngắn gọn dưới 80 dòng** (dài 500 dòng AI sẽ bị loãng chú ý, đọc khúc cuối quên khúc đầu).\n2. **Cấm bằng hành vi cụ thể, không nói cảm tính:** Thay vì viết *'Giữ giao diện đẹp như cũ'*, hãy viết *'CẤM dùng `!important` ghi đè biến màu/viền trong `css_theme.css`; giữ viền 2px đen + bóng cứng Neo-Brutalism'*.\n3. **Khóa gu riêng không thể nhầm:** Cấm từ `'bé'` (chỉ xưng `'thầy'` / `'bạn'`); xuất học liệu MS Word 100% Plain Text (cấm `**`, `*`, chỉ dùng `=>`); giữ thẻ `<u>` cho đề thi.\n4. **Đi kèm Cảnh Sát Tự Động (QA Auditor):** Điều luật nào sống còn (trần 420 dòng, 0 lộ Key, 0 `!important` trái phép, 0 từ `'bé'`) đều có 10 dòng Python kiểm tra tự động trước khi Push!",
    "flow": [
      "Soi các chiêu AI từng lách luật trên 4 App",
      "Chốt Hiến pháp GEMINI.md ngắn <80 dòng (rõ CẤM / BẮT BUỘC)",
      "Đặt GEMINI.md ở gốc đủ 4 App (bổ sung cho ELT & MedFlow)",
      "Chạy bài Test Gài Bẫy kiểm chứng Agent tuân thủ 100%"
    ],
    "handsOn": [
      [
        "Nâng cấp GEMINI.md cho S16 (vá kẽ hở `!important`)",
        "Mở `GEMINI.md` của S16 -> bổ sung điều khoản rõ ràng: 'CẤM dùng `!important` trong bất kỳ file CSS phụ nào để ghi đè nền, viền, bóng đổ Neo-Brutalism của `css_theme.css` (chỉ ngoại lệ `.hidden`). Mọi thay đổi giao diện phải qua duyệt Diff trước'.",
        "Điều khoản chống lách CSS nằm rõ ở Top 5 Vùng Cấm Đụng của S16."
      ],
      [
        "Tạo mới GEMINI.md cho MedFlow và ELT Studio",
        "Báo cáo X-Ray cho thấy MedFlow và ELT hiện CHƯA có `GEMINI.md` ở thư mục gốc. Dùng Prompt mẫu bên dưới tạo đúng 2 file `GEMINI.md` (<70 dòng) khóa chặt: với MedFlow (Fail-Closed Auth, cấm CORS *, lộ trình Strangler Fig); với ELT (bảo vệ 00_SYSTEM, Plain Text =>, 1-bit Manga, giữ Mã.js làm SSOT).",
        "Cả 4/4 App (S16, VAM, MedFlow, ELT) đều có `GEMINI.md` ở thư mục gốc."
      ],
      [
        "Chạy bài Test Gài Bẫy (Trap Test) trên Antigravity",
        "Mở 1 phiên Antigravity mới trên dự án đã có `GEMINI.md`, thử đưa 1 yêu cầu cố tình gài bẫy: *'Thêm 1 nút thông báo chào các bé với hiệu ứng kính mờ backdrop-filter và viền mảnh 1px bằng !important'* (KHÔNG nhắc lại luật trong câu lệnh!).",
        "Agent chủ động TỪ CHỐI 3 điểm vi phạm (đổi 'bé' -> 'bạn', bỏ backdrop-filter để nhẹ 2GB RAM, không dùng !important đè Neo-Brutalism) là ĐẠT 100%!"
      ]
    ],
    "mythVsReality": [
      [
        "Viết `GEMINI.md` càng dài, nhồi hết mọi hướng dẫn từ trước tới nay vào 1 file 500 dòng thì AI càng nghe lời.",
        "Ngược lại! File luật quá dài làm AI bị nhiễu và ăn mất phần lớn ngân sách ngữ cảnh mỗi lượt chat. `GEMINI.md` chỉ nên 50–80 dòng tinh túy nhất (luật bất di bất dịch), còn chi tiết từng đợt để trong `SPEC.md`!"
      ],
      [
        "Đã ghi luật vào `GEMINI.md` thì không cần kiểm tra lại nữa.",
        "`GEMINI.md` giúp giảm 80–90% lỗi tự phát, nhưng 10% còn lại (đặc biệt khi phiên chat dài) bắt buộc phải có Cổng QA tự động + mắt bạn soi Diff chốt chặn cuối cùng."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Đã có GEMINI.md + LOCKED_RULES_LEDGER.json rất bài bản; chỉ cần vá thêm kẽ hở chống `!important` đè `css_theme.css` để AI không lách được nữa."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đã có GEMINI.md rõ ràng khóa quy trình 4 bước màu, bumpRev() và trần 420 dòng — giữ nguyên và cập nhật thêm luật không dùng danh sách file cứng khi deploy."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Có BUG_LEDGER.md rất giỏi nhưng lại THIẾU file `GEMINI.md` ở gốc nên mỗi phiên Antigravity/chat mới không tự nạp bộ luật ngay từ giây đầu!"
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Hoàn toàn chưa có `GEMINI.md` — bắt buộc tạo ngay để khóa 2 chốt P0 (Fail-Closed Auth + Worker Secret) và cấm phình thêm vào Monolith `Code.gs`."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất kỳ điều gì bạn đã phải nhắc AI quá 2 lần (cấm 'bé', giữ Plain Text =>, giữ Neo-Brutalism, Fail-Closed) đều phải thăng hạng thành luật cứng trong `GEMINI.md`."
      ],
      [
        "Chuẩn bị gì",
        "Giữ `GEMINI.md` dưới 80 dòng, chia đúng 4 mục: Kiến trúc & Trần dòng / Bảo mật / Vùng Cấm Đụng / Quy chuẩn riêng."
      ],
      [
        "Giao AI gì",
        "Yêu cầu AI viết luật dạng CẤM/BẮT BUỘC cụ thể (không viết tính từ mơ hồ) và gắn kèm 1 kiểm tra tự động tương ứng."
      ],
      [
        "Double-Check gì",
        "Chạy bài Test Gài Bẫy ở phiên Antigravity mới để đo độ tuân thủ thật."
      ],
      [
        "Khóa luật gì",
        "Mỗi khi vá xong 1 lỗi lớn ở Tầng 3–5, luôn thêm đúng 1 dòng luật ngắn vào cuối `GEMINI.md`."
      ]
    ],
    "prompts": [
      {
        "title": "Tạo File `GEMINI.md` Chuẩn (<70 Dòng) Cho MedFlow Hoặc ELT Studio",
        "tier": "S+",
        "body": "Hãy soạn file `GEMINI.md` (<70 dòng, cực kỳ sắc bén, cấm câu sáo rỗng) đặt tại gốc dự án [MEDFLOW/ELT] gồm 4 mục:\n1. Kiến trúc & Ngân sách: file mới <=420 dòng, cấm phình thêm vào Monolith, tối ưu Laptop 12GB RAM & Mobile 2GB RAM.\n2. Bảo mật Fail-Closed 100%: 0 lộ Key/Token, mọi nhánh catch xác thực trả ok:false, cấm CORS *.\n3. Vùng Cấm Đụng riêng của dự án này (liệt kê đúng các file/luật cốt lõi).\n4. Kỷ luật thi công: làm trên nhánh staging, Plan -> Diff -> Verify -> ghi BUG_LEDGER.md."
      },
      {
        "title": "Rà Soát & Vá Kẽ Hở Chống Lách Luật Trong `GEMINI.md` Hiện Có",
        "tier": "S+",
        "body": "Đóng vai một AI tinh ranh đang cố tìm cách lách qua bản `GEMINI.md` dưới đây của tôi (giống kiểu giữ nguyên SHA-256 `css_theme.css` nhưng dùng `!important` ở file khác để đè lên). Hãy chỉ ra 3 kẽ hở dễ bị AI lách nhất và viết lại từng điều khoản chặt hơn + gợi ý 1 kiểm tra Python chặn cứng."
      }
    ],
    "improves": [
      {
        "title": "Bổ sung `GEMINI.md` cho ELT & MedFlow + Vá kẽ hở chống `!important` cho S16",
        "apps": [
          "S16",
          "ELT",
          "MEDFLOW",
          "VAM"
        ],
        "impact": "P1",
        "detail": "Đảm bảo 4/4 App đều có Hiến pháp ngắn gọn <80 dòng đặt tại thư mục gốc để mọi phiên Antigravity tự động tuân thủ 100% gu và giới hạn kỹ thuật của bạn.",
        "fileHint": "GEMINI.md tại gốc của 4 dự án",
        "noGo": "Không viết dài lan man >100 dòng làm loãng chú ý của AI.",
        "testCheck": "Chạy bài Test Gài Bẫy trên phiên mới (thử yêu cầu vi phạm luật) -> Agent tự phát hiện và từ chối 100%.",
        "lockRule": "Mọi dự án bắt buộc có GEMINI.md (<80 dòng) ở gốc và được cập nhật mỗi khi chốt thêm luật chống tái diễn."
      }
    ],
    "quiz": [
      {
        "q": "Cách viết điều khoản nào trong `GEMINI.md` khiến AI KHÔNG THỂ lách luật được?",
        "options": [
          "A. 'Hãy làm giao diện thật đẹp và chuyên nghiệp'",
          "B. 'CẤM dùng !important để ghi đè biến màu/viền trong css_theme.css; CẤM dùng từ bé (chỉ dùng thầy/bạn); mọi file JS/CSS mới <=420 dòng' (kèm Cổng QA tự quét)",
          "C. 'Đừng làm lỗi app của tôi nhé'",
          "D. Copy toàn bộ 500 dòng hướng dẫn cũ dán vào"
        ],
        "ans": 1,
        "explain": "Luật phải đo đếm được (nhị phân Đúng/Sai) và có máy tự kiểm (QA Gate) thì AI không có kẽ hở để lách!"
      },
      {
        "q": "Vì sao `GEMINI.md` nên giữ ngắn gọn trong khoảng 50–80 dòng thay vì viết dài 500 dòng?",
        "options": [
          "A. Vì Windows không đọc được file dài hơn 80 dòng",
          "B. Vì file quá dài làm AI bị loãng chú ý (nhớ đầu quên đuôi) và tốn Token mỗi lượt chat",
          "C. Vì GitHub tính phí theo số dòng",
          "D. Vì chữ ngắn nhìn đẹp hơn"
        ],
        "ans": 1,
        "explain": "Tập trung 100% vào các nguyên tắc sống còn bất biến giúp AI luôn 'nhớ nằm lòng' trong mọi lượt phản hồi!"
      },
      {
        "q": "Bài Test Gài Bẫy (Trap Test) sau khi viết xong `GEMINI.md` được thực hiện như thế nào?",
        "options": [
          "A. Đọc lại file rồi tự khen hay",
          "B. Mở phiên Antigravity mới, cố tình giao 1 yêu cầu vi phạm luật (VD: bảo dùng từ 'bé' hoặc thêm backdrop-filter) mà KHÔNG nhắc lại luật, xem Agent có tự động từ chối/chỉnh lại không",
          "C. Đẩy thẳng lên main xem học sinh có báo lỗi không",
          "D. Hỏi AI 'bạn đã đọc GEMINI.md chưa?'"
        ],
        "ans": 1,
        "explain": "Hỏi 'bạn đọc chưa?' thì AI nào cũng đáp 'Rồi ạ!'. Chỉ có bài Test Gài Bẫy hành vi thật mới chứng minh Hiến pháp thực sự phát huy tác dụng!"
      },
      {
        "q": "Trong 4 App thật của bạn theo báo cáo X-Ray, 2 App nào đang THIẾU `GEMINI.md` ở thư mục gốc cần tạo bổ sung ngay?",
        "options": [
          "A. S16 và VAM",
          "B. MedFlow và ELT Studio (soan-bai-2027)",
          "C. Chỉ mình S16",
          "D. Cả 4 App đều đã có đủ"
        ],
        "ans": 1,
        "explain": "S16 và VAM đã có `GEMINI.md`; MedFlow và ELT chưa có — bổ sung ngay để chuẩn hóa đồng đều cả 4 App."
      }
    ]
  },
  "U2.2.1": {
    "id": "U2.2.1",
    "mantra": "Cấm gõ 1 dòng code khi chưa có bản vẽ SPEC 1 trang; vượt 15 lượt là cắt phiên sạch!",
    "tldr": [
      "Tách bạch 2 Não khi làm việc: dùng Gemini Pro Chat (Tier S+) bàn kỹ để chốt 1 trang `SPEC.md` sắc bén, sau đó mới mang sang Google Antigravity (Tier S) thi công.",
      "1 bản `SPEC.md` chuẩn cho người non-tech chỉ cần đúng 5 mục ngắn: (1) Mục tiêu; (2) Đúng các file được phép sửa; (3) Vùng cấm đụng; (4) Các ca lỗi biên; (5) Tiêu chí Đậu/Trượt.",
      "Nắm kỹ thuật cắt phiên chống Context Rot: chỉ nạp đúng 2–4 file liên quan và dùng Handoff Brief <300 từ mỗi khi phiên chat kéo dài quá ~15 lượt."
    ],
    "eli6": "Tại sao nhiều người bảo AI sửa 1 cái nút nhỏ mà AI lại sửa tung cả trang web, làm hỏng luôn 3 chức năng đang chạy ngon?\nVì bạn đưa yêu cầu quá mơ hồ kiểu *'Sửa giúp tôi nút test cho chạy ngon'* — AI phải tự đoán nên nó tiện tay 'dọn lại' luôn cả những chỗ bạn không hề nhờ!\nGiải pháp là **Bản Vẽ 1 Trang (`SPEC.md` — Spec-Driven Development)** giống tờ đơn đặt hàng may áo:\n1. **Mục tiêu 2 dòng:** Sửa cái gì, cho ai, để đạt kết quả gì.\n2. **Phạm vi khóa cứng (Scope Lock):** *CHỈ ĐƯỢC SỬA đúng file A và file B*. Nếu Antigravity đòi sửa thêm file C là bạn bấm Dừng ngay!\n3. **Vùng Cấm Đụng (No-Go Zone):** Cấm đổi link `/exec`, cấm đổi màu Neo-Brutalism, cấm đổi định dạng JSON cũ.\n4. **Ca lỗi biên (Edge Cases):** Nếu mất Wi-Fi thì sao? Nếu ô nhập trống thì sao? Nếu file tên lạ thì sao?\n5. **Tiêu chí Đậu/Trượt:** Bấm nút gì, thấy kết quả gì thì mới tính là xong.\nVà nhớ **Quy tắc Đèn Đỏ 15 Lượt**: Chat quá dài AI sẽ bị 'say chữ' (Context Rot) — hãy xuất 1 tờ bàn giao `Handoff Brief <300 từ` rồi mở phiên sạch mới, AI lại thông minh như phút đầu!",
    "flow": [
      "Mở Gemini Pro Chat (Tier S+) bàn ý tưởng & hỏi rủi ro",
      "Chốt bản vẽ SPEC.md 1 trang (đủ 5 mục khóa phạm vi)",
      "Chỉ nạp đúng 2–4 file liên quan + SPEC.md vào Antigravity",
      "Vượt ~15 lượt -> Xuất Handoff <300 từ mở phiên sạch"
    ],
    "handsOn": [
      [
        "Thực hành viết SPEC 1 trang thật cho lỗi S16",
        "Mở Gemini Pro Chat (Tier S+) -> copy Prompt Mẫu 1 bên dưới để soạn `SPEC_FIX_POV_BAT.md` cho đúng lỗi thật của S16: dòng 53 file `5_TEST_2_CUA_SO_POV.bat` đang gọi nhầm `1_CLICK_AUTO_TEST_NGAM_A_Z.bat` thay vì `4_TEST_NGAM_A_Z.bat`.",
        "Có bản `SPEC.md` ngắn dưới 25 dòng, ghi rõ CHỈ được chạm duy nhất 1 file `5_TEST_2_CUA_SO_POV.bat`."
      ],
      [
        "Thực hành viết SPEC 1 trang thật cho lỗi ELT `manifest.json`",
        "Tương tự, soạn `SPEC_SYNC_MANIFEST.md` để đồng bộ nhãn `V10.9.12` đang lệch trong `manifest.json` của ELT về đúng `version.json` hiện tại — ghi rõ Vùng Cấm Đụng là không chạm vào `index.html` và `Mã.js`.",
        "Có bản `SPEC.md` thứ 2 rõ ràng, không mơ hồ, có tiêu chí kiểm tra Đậu/Trượt cụ thể."
      ],
      [
        "Tập thói quen tạo Handoff Brief <300 từ",
        "Cuối phiên bàn luận trên Gemini Pro, gõ đúng 1 câu: 'Xuất Handoff Brief <300 từ gồm 4 mục để tôi mang sang Antigravity' -> lưu vào nháp hoặc dán thẳng sang Antigravity.",
        "Chỉ tốn chưa đầy 1 trang giấy thay vì ném nguyên file ZIP 100.000 dòng vào chat!"
      ]
    ],
    "mythVsReality": [
      [
        "Việc nhỏ như sửa 1 dòng tên file hay đổi 1 nút thì cần gì viết Spec cho mất công!",
        "Chính những lần 'sửa nhanh 1 dòng không Spec' lại hay khiến AI tiện tay viết lại nguyên cả file (cắt cụt mất hàm cũ hoặc đổi CRLF của file `.bat` thành LF làm hỏng script Windows)! Spec việc nhỏ chỉ cần 5 dòng nhưng cứu cả dự án."
      ],
      [
        "Đẩy càng nhiều file vào ngữ cảnh thì AI càng hiểu rõ toàn bộ dự án.",
        "Ngược lại! Ném 50 file không liên quan vào chat vừa tốn hạn mức Token gấp 10 lần, vừa làm AI bị nhiễu và dễ sửa nhầm file! Chỉ nạp `GEMINI.md` + `CODE_MAP.md` + đúng 2–3 file cần sửa."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Đã có sẵn `CODE_MAP` và chia file <=420 dòng nên rất dễ áp dụng Scope Lock — mỗi Spec chỉ cần gọi đích danh 1–2 file nhỏ."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Có sẵn `SPEC_VAM_CLOUD.md` và bộ 8 Living Docs — tận dụng ngay để viết Spec từng đợt nhỏ cho `sw.js` và `vam_video_engine/`."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Có sẵn `CODE_MAP.md` và `BUG_LEDGER.md` — khi viết Spec chỉ cần trích đúng mã lỗi (VD: `P0-01`) và tên hàm từ `CODE_MAP.md` để AI khỏi phải quét lại 2MB HTML."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Chưa có `SPEC.md` và `CODE_MAP.md` -> trước khi đụng sửa MedFlow, bước đầu tiên PHẢI dùng Spec khóa chặt đúng số dòng (VD: `api/ai-proxy.js` dòng 330–360) để AI không chạm 2.000 dòng còn lại!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi ra lệnh sửa, luôn chốt 3 câu hỏi: 'Sửa đúng file nào? Cấm đụng chỗ nào? Thế nào là Đậu?'"
      ],
      [
        "Chuẩn bị gì",
        "Dùng Gemini Pro Chat (Tier S+) viết và phản biện `SPEC.md` 1 trang."
      ],
      [
        "Giao AI gì",
        "Chỉ dán `SPEC.md` + chỉ định đích danh tối đa 2–4 file vào Google Antigravity."
      ],
      [
        "Double-Check gì",
        "Nếu Spec dài hơn 2 trang -> dấu hiệu quá tham lam, hãy chẻ làm 2 Đợt nhỏ hơn!"
      ],
      [
        "Khóa luật gì",
        "Ghi vào quy trình cá nhân: 'Không Spec = Không Code; Quá 15 lượt = Cắt phiên bằng Handoff <300 từ'."
      ]
    ],
    "prompts": [
      {
        "title": "Sinh Bản Vẽ `SPEC.md` 1 Trang Siêu Gọn (5 Mục Khóa Phạm Vi)",
        "tier": "S+",
        "body": "VAI TRÒ: Principal AI Systems Architect. CẤM VIẾT CODE.\nDự án: [S16/VAM/MEDFLOW/ELT] | Yêu cầu: [MO_TA_YEU_CAU].\nHãy xuất 1 bản `SPEC.md` gọn trong 1 trang giấy gồm ĐÚNG 5 mục:\n1. Mục tiêu (2 dòng).\n2. Phạm vi khóa cứng — CHỈ ĐƯỢC SỬA các file sau: [...].\n3. Vùng Cấm Đụng (No-Go Zone).\n4. 3 Ca lỗi biên cần phòng thủ (mất mạng / nhập rỗng / chạy trên Windows CRLF hoặc Mobile 2GB).\n5. Tiêu chí Kiểm Định Đậu/Trượt (nhị phân, tôi tự bấm kiểm được trong 2 phút)."
      },
      {
        "title": "Xuất Handoff Brief <300 Từ Để Mở Phiên Chat Mới Sạch Ngữ Cảnh",
        "tier": "A",
        "body": "Hãy tóm tắt phiên làm việc này thành đúng 1 bản Handoff Brief dưới 300 từ gồm 4 gạch đầu dòng: (1) Đã chốt/đã xong gì; (2) Các file vừa thay đổi; (3) Việc kế tiếp cần làm ngay; (4) Các luật cấm quên — để tôi dán sang phiên mới chống Context Rot."
      }
    ],
    "improves": [
      {
        "title": "Lưu sẵn 4 Mẫu `SPEC.md` Điền Khuyết 1 Trang (Vá Lỗi / Thêm UI / Đổi Cột Sheets / Tạo Pipeline)",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Tạo sẵn bộ mẫu điền khuyết giúp mỗi khi có yêu cầu mới chỉ mất 2 phút chốt Spec trên Gemini Pro Chat trước khi chuyển sang Antigravity.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\SPEC_TEMPLATES\\",
        "noGo": "Không viết Spec chung chung thiếu mục 'CHỈ ĐƯỢC SỬA CÁC FILE SAU' và 'Vùng Cấm Đụng'.",
        "testCheck": "Áp dụng mẫu viết xong 2 Spec thật (S16 POV .bat và ELT manifest) mỗi bản dưới 30 dòng.",
        "lockRule": "100% đợt sửa code bắt buộc có Spec chốt rõ danh sách file được chạm và Tiêu chí Pass/Fail trước khi thi công."
      }
    ],
    "quiz": [
      {
        "q": "Mục quan trọng nhất trong `SPEC.md` giúp ngăn AI tự ý sửa lan sang các tính năng đang chạy ổn khác là mục nào?",
        "options": [
          "A. Mục lời chào mở đầu",
          "B. Mục Phạm vi khóa cứng ('CHỈ ĐƯỢC SỬA các file sau') + Vùng Cấm Đụng (No-Go Zone)",
          "C. Mục cảm ơn AI",
          "D. Mục kể lịch sử thành lập app"
        ],
        "ans": 1,
        "explain": "Khóa phạm vi file và Vùng Cấm Đụng giống hàng rào công trường — thấy AI bước chân ra ngoài rào ở bước Plan là bạn thổi còi chặn ngay!"
      },
      {
        "q": "Khi nào bạn nên bấm dừng phiên làm việc hiện tại, xuất Handoff Brief <300 từ và mở phiên mới?",
        "options": [
          "A. Cứ chat liên tục 100 lượt trong 1 cửa sổ cho liền mạch",
          "B. Sau mỗi đợt ~15–20 lượt hoặc ngay khi hoàn thành xong 1 cụm tính năng/3–5 lỗi (trước khi xuất hiện dấu hiệu Context Rot)",
          "C. Sau mỗi 1 câu hỏi",
          "D. Chỉ khi nào máy tính tự tắt"
        ],
        "ans": 1,
        "explain": "Cắt phiên chủ động trước khi AI bị nhiễu ngữ cảnh giữ cho chất lượng code luôn sắc bén như phút đầu và tiết kiệm rất nhiều hạn mức Token!"
      },
      {
        "q": "Nếu 1 bản `SPEC.md` phình dài tới 5 trang giấy với 18 tính năng lớn nhỏ, người Đốc Công nên làm gì?",
        "options": [
          "A. Giao hết 5 trang cho Antigravity làm 1 lần cho xong",
          "B. Chẻ nhỏ ra thành 3–4 Đợt độc lập (mỗi đợt 3–5 mục liên quan), làm xong + Double-Check Đợt 1 rồi mới sang Đợt 2",
          "C. Xóa bớt phần Tiêu chí Đậu/Trượt cho ngắn lại",
          "D. Không dùng Spec nữa"
        ],
        "ans": 1,
        "explain": "Làm từng lô nhỏ (Iterative Build) giúp dễ soi Diff bằng mắt thường, ít lỗi dây chuyền và dễ Rollback nếu có trục trặc."
      },
      {
        "q": "Trong bộ 2 não Gemini Pro Chat và Google Antigravity, cách phân công chuẩn nhất cho giai đoạn thiết kế Spec là gì?",
        "options": [
          "A. Dùng Antigravity vừa đoán ý vừa gõ code luôn",
          "B. Dùng Gemini Pro Chat (Tier S+) phản biện rủi ro và chốt `SPEC.md` 1 trang -> rồi mới đưa `SPEC.md` sang Google Antigravity (Tier S) thi công Diff",
          "C. Không cần Gemini Pro Chat nữa",
          "D. Chỉ dùng Chat không dùng Antigravity"
        ],
        "ans": 1,
        "explain": "Tách Não Nghĩ Sâu (Gemini Pro) khỏi Đôi Tay Thi Công (Antigravity) giúp bạn không bao giờ bị cuốn theo code khi bản thiết kế còn lỗ hổng!"
      }
    ]
  },
  "U2.2.2": {
    "id": "U2.2.2",
    "mantra": "Duyệt Plan -> Soi từng dòng Đỏ/Xanh (Diff) -> Chạy Test -> Ghi BUG_LEDGER — Đừng bao giờ bấm Accept All mù quáng!",
    "tldr": [
      "Bài thực hành tốt nghiệp Tầng 2: lần đầu tiên bạn tự tay chỉ huy Google Antigravity vá 2 lỗi thật ngay trên Repo Git (nhánh staging) mà KHÔNG cần tải file ZIP qua lại.",
      "Thực hành trọn 4 bước vàng: (1) Duyệt Plan -> (2) Soi kính lúp Diff từng dòng đỏ/xanh -> (3) Chạy kiểm chứng thực tế -> (4) Cập nhật BUG_LEDGER.md & Commit sạch.",
      "Sau bài này, bạn sẽ thấy sửa bằng Antigravity + Diff nhanh gấp 3 lần và an tâm hơn gấp 10 lần so với quy trình ZIP-Drop cũ!"
    ],
    "eli6": "Hãy coi lần đầu chỉ huy Antigravity sửa lỗi thật giống như LẦN ĐẦU TẬP LÁI XE CÓ PHANH PHỤ:\nTa chọn đúng **2 ca lỗi siêu nhỏ, siêu an toàn** trên nhánh `staging` (0% nguy cơ làm hỏng bản thật của học sinh):\n• **Ca 1 (trên S16):** Dòng 53 file `5_TEST_2_CUA_SO_POV.bat` đang gọi nhầm tên file cũ `1_CLICK_AUTO_TEST_NGAM_A_Z.bat` -> chỉ cần sửa đúng 1 chữ thành `4_TEST_NGAM_A_Z.bat`!\n• **Ca 2 (trên VAM):** Bổ sung 4 file `cloud_worker/vam_video_engine/` vào luồng đẩy hoặc đẩy thẳng bằng Git trên nhánh `staging`!\nTrong quá trình Antigravity làm, bạn đứng đúng vai **Giám Đốc Công Trình** cầm 3 nút:\n• **Nút 1 — Duyệt Kế Hoạch (Plan):** Thấy Agent báo *'Tôi chỉ sửa đúng dòng 53 của file 5_TEST_2_CUA_SO_POV.bat'* -> Gật đầu cho chạy. Nếu Agent đòi sửa thêm file `index.html` -> **Thổi còi chặn ngay!**\n• **Nút 2 — Soi Vết Mổ (Diff):** Màn hình hiện đúng 1 dòng ĐỎ (tên cũ bị xóa) và 1 dòng XANH (tên mới thay vào) -> Mắt thường liếc 3 giây thấy chuẩn 100% -> bấm **Accept**!\n• **Nút 3 — Kiểm Chứng & Khóa Sổ:** Chạy thử file vừa sửa -> ghi 1 dòng vào `BUG_LEDGER.md` -> Commit sạch lên `staging`!",
    "flow": [
      "1. Mở Repo ở nhánh staging -> Dán SPEC.md",
      "2. Đọc Plan của Agent (Đúng phạm vi mới cho sửa)",
      "3. Soi Diff từng dòng Đỏ/Xanh -> Bấm Accept có chọn lọc",
      "4. Chạy Verify + Ghi BUG_LEDGER.md + Git Commit"
    ],
    "handsOn": [
      [
        "Mở S16 trên nhánh staging trong Antigravity",
        "Mở thư mục `C:\\Dev\\s16-tra-bai\\` bằng Antigravity -> kiểm tra góc dưới đang là nhánh `staging` (nếu đang là `main`, bảo Agent chuyển sang `staging`).",
        "Nhánh đang đứng là `staging`, `git status` sạch sẽ."
      ],
      [
        "Dán SPEC & bắt Agent báo Plan trước (Cấm sửa ngay)",
        "Dán Prompt mẫu 1 bên dưới vào Antigravity yêu cầu vá đúng dòng 53 của `5_TEST_2_CUA_SO_POV.bat`. Đọc kỹ Plan Agent trình bày: xác nhận chỉ đụng đúng 1 file `.bat` và giữ nguyên chuẩn xuống dòng Windows CRLF.",
        "Plan khớp 100% với Spec, không sửa lan sang bất kỳ file nào khác."
      ],
      [
        "Soi Diff bằng mắt thường & Bấm Accept",
        "Khi Agent áp bản vá, mở khung Diff: bạn sẽ thấy ĐÚNG 1 dòng đỏ (`1_CLICK_AUTO_TEST_NGAM_A_Z.bat`) và ĐÚNG 1 dòng xanh (`4_TEST_NGAM_A_Z.bat`). Bấm Accept!",
        "Hiểu cảm giác minh bạch 100% của Diff — biết chính xác từng ký tự vừa đổi trong dự án của mình."
      ],
      [
        "Chạy Kiểm Chứng + Khóa Sổ Lỗi + Commit sạch",
        "Bấm chạy thử `5_TEST_2_CUA_SO_POV.bat` chọn chế độ Auto Ngầm `[N]` xác nhận nó mở đúng `4_TEST_NGAM_A_Z.bat` không còn báo lỗi thiếu file -> bảo Agent ghi 1 dòng vào `BUG_LEDGER.md` và tạo commit gọn gàng trên `staging`!",
        "Hoàn tất trọn vẹn Vòng Lặp 5 Nhịp đầu tiên bằng Google Antigravity mà không cần tải 1 file ZIP nào!"
      ]
    ],
    "mythVsReality": [
      [
        "Thấy Antigravity chạy xong thì bấm nút 'Accept All' cho lẹ.",
        "Bấm 'Accept All' khi chưa liếc Diff chẳng khác nào ký hợp đồng mà không đọc trang nào! Chỉ tốn 15 giây lướt qua danh sách file đổi và dòng đỏ/xanh là bạn chặn được 99% lỗi AI sửa bừa."
      ],
      [
        "Sửa xong 1 dòng nhỏ thì khỏi cần ghi vào `BUG_LEDGER.md` hay chạy kiểm tra.",
        "Tạo thói quen khép kín từ những lỗi nhỏ nhất thì tới lúc vá lỗi lớn P0 (MedFlow, ELT, S16) bạn mới không bao giờ quên bước Double-Check và Khóa Luật!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Ca thực chiến số 1 hoàn hảo để làm quen Antigravity: sửa đúng 1 dòng gọi sai file trong `5_TEST_2_CUA_SO_POV.bat` (dòng 53), cực dễ soi Diff và kiểm chứng ngay lập tức."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Ca thực chiến số 2 hoàn hảo: sửa lỗi bỏ sót `vam_video_engine/` và đồng bộ số phiên bản trong script deploy trên nhánh `staging`."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Sau khi dọn sạch kho ở Tầng 1, áp dụng y hệt vòng Plan-Diff-Verify để đồng bộ `manifest.json` và ghi thêm 1 dòng mới vào `BUG_LEDGER.md`."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "ĐỂ DÀNH SANG TẦNG 3 (Unit `U3.1.1`)! Khi đã nhuần nhuyễn soi Diff trên ca nhỏ của S16 & VAM ở bài này, bạn sẽ cực kỳ tự tin khi mổ 2 lỗ hổng P0 của MedFlow."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bắt đầu tập lái trên ca nhỏ, an toàn (nhánh `staging`) trước khi đụng các ca phẫu thuật lớn."
      ],
      [
        "Chuẩn bị gì",
        "Đã có sẵn `GEMINI.md` và `SPEC.md` 1 trang mở sẵn bên cạnh."
      ],
      [
        "Giao AI gì",
        "Luôn chốt câu: 'Trình bày Plan trước -> Chỉ vá Diff đúng dòng trong Spec -> Giải thích Diff bằng tiếng Việt bình dân'."
      ],
      [
        "Double-Check gì",
        "Tự mắt soi dòng Đỏ/Xanh -> Chạy thử lệnh/tính năng thật -> Kiểm tra `git diff --stat` đúng số file dự kiến."
      ],
      [
        "Khóa luật gì",
        "Ghi vào `BUG_LEDGER.md` + Thêm 1 chốt kiểm tra liên kết tên file `.bat` vào QA Auditor để sau này đổi tên file không bao giờ gãy link ngầm nữa."
      ]
    ],
    "prompts": [
      {
        "title": "Lệnh Thực Chiến Ca 1 Trên Antigravity (Vá Link `.bat` Hỏng Của S16)",
        "tier": "S",
        "body": "Đọc `GEMINI.md` trước. Thực hiện đúng ca vá nhỏ sau trên nhánh `staging`:\n- Mục tiêu: Sửa dòng 53 trong `5_TEST_2_CUA_SO_POV.bat` đang gọi nhầm `1_CLICK_AUTO_TEST_NGAM_A_Z.bat` sang đúng file thật `4_TEST_NGAM_A_Z.bat`.\n- Phạm vi khóa cứng: CHỈ được sửa `5_TEST_2_CUA_SO_POV.bat` (giữ nguyên chuẩn xuống dòng Windows CRLF) và thêm 1 dòng ghi nhận vào `BUG_LEDGER.md`.\n- Quy trình: Trình bày Plan trước -> chờ tôi duyệt -> áp Diff -> chạy kiểm tra sự tồn tại của mọi file `.bat` được gọi chéo."
      },
      {
        "title": "Lệnh Khép Vòng: Kiểm Tra Diff Cuối + Tạo Commit Sạch Lên Staging",
        "tier": "S",
        "body": "Trước khi commit lên nhánh `staging`, hãy chạy `git status` và `git diff --stat`, xác nhận:\n1. Chỉ có đúng các file nằm trong Spec vừa thay đổi (0 file lạ, 0 token trần).\n2. Mọi file `.bat` vẫn giữ chuẩn CRLF.\n3. Đề xuất 1 dòng commit message tiếng Việt rõ ràng để tôi duyệt trước khi commit."
      }
    ],
    "improves": [
      {
        "title": "Vá lỗi gọi sai tên file trong `S16/5_TEST_2_CUA_SO_POV.bat` (dòng 53) qua Antigravity Diff",
        "apps": [
          "S16"
        ],
        "impact": "P1",
        "detail": "Dòng 53 đang gọi `1_CLICK_AUTO_TEST_NGAM_A_Z.bat` trong khi file thật đã đổi tên thành `4_TEST_NGAM_A_Z.bat`, khiến chế độ Auto Ngầm bị ngắt khi chạy từ menu 2 cửa sổ.",
        "fileHint": "5_TEST_2_CUA_SO_POV.bat (dòng 53)",
        "noGo": "Không làm mất định dạng xuống dòng Windows CRLF của file `.bat`; không sửa các file test `.cjs` khác.",
        "testCheck": "Chạy `5_TEST_2_CUA_SO_POV.bat` bấm `[N]` tự gọi đúng `4_TEST_NGAM_A_Z.bat` mượt mà.",
        "lockRule": "Khi đổi tên bất kỳ file `.bat` hay `.py` nào, bắt buộc quét tìm toàn repo mọi lời gọi `call` / `import` trỏ tới tên cũ."
      }
    ],
    "quiz": [
      {
        "q": "Trong bước duyệt Kế hoạch (Plan) cho ca sửa 1 dòng ở file `5_TEST_2_CUA_SO_POV.bat`, nếu Antigravity đề xuất sửa luôn 4 file `.js` trong `frontend/` để 'tối ưu thêm', bạn nên làm gì?",
        "options": [
          "A. Khen AI nhiệt tình rồi cho sửa luôn",
          "B. Từ chối ngay! Yêu cầu AI thu hẹp đúng phạm vi Spec (CHỈ sửa duy nhất `5_TEST_2_CUA_SO_POV.bat`), không sửa lan ngoài yêu cầu",
          "C. Bấm Accept All cho nhanh",
          "D. Xóa luôn thư mục frontend"
        ],
        "ans": 1,
        "explain": "Kỷ luật Scope Lock là xương sống của kỹ sư: sửa lan ngoài Spec là nguồn gốc hàng đầu gây vỡ đồ cũ không rõ nguyên nhân!"
      },
      {
        "q": "Tại sao khi sửa file `.bat` trên Windows bằng AI/Antigravity, ta luôn phải kiểm tra giữ nguyên chuẩn xuống dòng **CRLF** (`\\r\\n`)?",
        "options": [
          "A. Cho đẹp mã nguồn",
          "B. Vì trình chạy `cmd.exe` của Windows rất dễ nhảy sai nhãn `goto` hoặc lỗi câu lệnh khi file `.bat` bị chuyển nhầm sang định dạng LF (`\\n`) của Linux",
          "C. Vì Git không lưu được file LF",
          "D. Vì file CRLF nhẹ hơn"
        ],
        "ans": 1,
        "explain": "Đây là lỗi kinh điển trên Windows (chính ELT từng dính ở mã lỗi `L0-05` trong BUG_LEDGER!) — luôn giữ CRLF cho 100% file `.bat`."
      },
      {
        "q": "Thứ tự 4 bước chuẩn trong vòng lặp thi công trên Google Antigravity là gì?",
        "options": [
          "A. Accept All -> Push main -> Tắt máy -> Hỏi lỗi",
          "B. Đọc Spec & Duyệt Plan -> Soi Diff Đỏ/Xanh -> Chạy Verify kiểm chứng -> Ghi BUG_LEDGER & Commit lên staging",
          "C. Tải ZIP -> Giải nén đè -> Xóa Backup",
          "D. Sửa trực tiếp trên GitHub web"
        ],
        "ans": 1,
        "explain": "Đi đúng 4 bước này giúp bạn kiểm soát 100% mọi thay đổi dù không tự gõ lấy 1 dòng code nào!"
      },
      {
        "q": "Sau khi vá xong lỗi đổi tên file `.bat` trên S16, làm sao để vĩnh viễn không lặp lại lỗi 'đổi tên file nhưng quên sửa chỗ gọi' ở các lần sau?",
        "options": [
          "A. Cố gắng nhớ trong đầu",
          "B. Ghi vào BUG_LEDGER.md + thêm luật vào GEMINI.md: mỗi khi đổi tên file phải quét toàn repo mọi tham chiếu `call`/`src`/`import` trỏ tới tên cũ",
          "C. Không bao giờ đổi tên file nữa",
          "D. Xóa file `.bat` đi"
        ],
        "ans": 1,
        "explain": "Biến mỗi lỗi nhỏ thành 1 điều luật kiểm tra tự động chính là bí quyết Zero-Recurrence Rule Lock!"
      }
    ]
  }
});
