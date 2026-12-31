/* FILE: data/units/t5_full.js | TANG 5 FULL: U5.1.1, U5.1.2, U5.2.1, U5.2.2 */
Object.assign(window.HV_DATA.units, {
  "U5.1.1": {
    "id": "U5.1.1",
    "mantra": "Xây 1 bộ khuôn dùng chung (_SHARED_TOOLKIT) — sửa 1 chỗ, cả 4 App & App mới cùng hưởng lợi!",
    "tldr": [
      "Chấm dứt căn bệnh nhân bản hạ tầng 4 lần (4 kiểu Deployer, 4 kiểu KeyHub, 4 kiểu Audit khác nhau trên S16/VAM/MedFlow/ELT) bằng 1 thư mục lõi dùng chung `C:\\Dev\\_SHARED_TOOLKIT\\`.",
      "Đóng gói 2–3 quy trình lặp hằng tuần thành **Antigravity Workflows** 1 lệnh (thay thế hoàn toàn Claude Cowork tốn tiền) và chỉ cắm tối đa 1–2 MCP nhẹ cho laptop 12GB RAM.",
      "Nối thông hoàn hảo Hệ 3 Não: lọc nguồn sạch bằng `VAM Vault` -> xuất 1 file gọn sang `NotebookLM` làm Gia sư tra cứu không ảo giác (0 mở thêm Notion)."
    ],
    "eli6": "Tưởng tượng bạn mở 4 tiệm bánh (`S16`, `VAM`, `MedFlow`, `ELT`). Trước đây mỗi tiệm tự chế 1 cái khuôn nướng riêng, 1 cuốn sổ thu ngân riêng, 1 cách gọi nguyên liệu riêng -> hễ hãng Google đổi tên 1 loại bột (đổi tên Model AI), bạn phải chạy hộc tốc đi sửa cả 4 tiệm!\nGiải pháp của Kiến trúc sư Solo là dựng **Nhà Kho Khuôn Dùng Chung (`C:\\Dev\\_SHARED_TOOLKIT\\`)**:\n• **1 bộ Deployer chuẩn duy nhất:** Đủ Khóa Chữ Ký `PROJECT_SIGNATURE` + QA 7 Cổng + Backup nén gọn + SHA-256 skip GAS (lấy ngay mẫu đã chạy ngon ở Học Viện).\n• **1 bảng Cấu hình KeyHub & Model Tier chung:** Cập nhật tên model mới hoặc thêm 1 Gmail mới ở 1 chỗ duy nhất.\n• **1 file `logger_hv.py` & `plain_text_engine.py` dùng chung:** Đảm bảo 100% dự án Python đều ghi hộp đen chuẩn và xuất học liệu `=>` sạch MS Word.\n• **Antigravity Workflows & MCP gọn nhẹ:** Thay vì mua thêm Claude Cowork hay cài 10 MCP làm treo laptop 12GB RAM, ta đóng gói 3 kịch bản lặp vào thư mục `.agent/workflows/` (`/audit-diff`, `/fix-bug-locked`, `/release-staging`) và chỉ cắm tối đa 1–2 MCP thật sự dùng tới!",
    "flow": [
      "1. Gom công cụ lặp 4 App vào C:\\Dev\\_SHARED_TOOLKIT\\",
      "2. Chuẩn hóa 1 bảng cấu hình KeyHub + Logger + PlainText Engine",
      "3. Tạo 3 Antigravity Workflows (.agent/workflows/) thay Cowork",
      "4. Khép kín đường ống 3 Não: VAM -> NotebookLM -> Antigravity"
    ],
    "handsOn": [
      [
        "Dựng kho dùng chung `C:\\Dev\\_SHARED_TOOLKIT\\` trong 2 phút",
        "Tạo thư mục `C:\\Dev\\_SHARED_TOOLKIT\\` -> copy 3 món tinh túy nhất từ chính Học Viện vào đây làm bản mẫu gốc: `logger_hv.py`, `qa_auditor_hv.py` và `auto_deployer.py` (chỉ cần đổi `EXPECTED_PROJECT_ID` theo từng App!).",
        "Từ nay mọi app mới hoặc app cũ nâng cấp đều kế thừa đúng 1 bộ công cụ sạch đã kiểm chứng."
      ],
      [
        "Tạo 2 Antigravity Workflows 1-lệnh đầu tiên",
        "Trong dự án mở bằng Antigravity, tạo thư mục `.agent/workflows/` với 2 file Markdown ngắn: `audit-diff.md` (chạy QA + soi bảo mật Fail-Closed + tóm tắt Diff tiếng Việt) và `fix-bug-locked.md` (vá lỗi theo 4 chốt Zero-Recurrence + tự ghi `BUG_LEDGER.md`).",
        "Mở Antigravity gõ lệnh gọi Workflow -> Agent chạy đúng từng bước kỷ luật mà bạn không cần gõ lại 10 dòng dặn dò!"
      ],
      [
        "Nối thông đường ống Tri thức `VAM -> NotebookLM` (không mở Notion)",
        "Trên Học Viện (Tab 5) bấm nút **`📓 Xuất NotebookLM (Drive)`** -> mở file `.txt` vừa xuất trong thư mục `XUAT_NOTEBOOKLM/` nạp vào 1 sổ NotebookLM cố định tên `Gia Su Solo Architect` (kết hợp thêm tài liệu lọc sạch từ VAM).",
        "Bạn có ngay 1 Gia sư AI riêng tra cứu 44 thuật ngữ + toàn bộ kiến thức bạn đã thẩm định + ghi chú 4 App với 0% ảo giác!"
      ]
    ],
    "mythVsReality": [
      [
        "Cài càng nhiều MCP Server (GitHub, Drive, Slack, Postgres, Browser, Memory...) vào Antigravity thì AI càng thông minh.",
        "Cài tràn lan MCP sẽ ngốn nặng RAM 12GB, nạp hàng chục nghìn token mô tả công cụ thừa vào mỗi lượt chat làm AI phản hồi chậm và tăng nguy cơ bảo mật! Chỉ cài tối đa **1–2 MCP** thiết yếu và tắt khi không dùng."
      ],
      [
        "Dùng chung công cụ nghĩa là gộp cả 4 App vào 1 kho Git khổng lồ (Monorepo).",
        "KHÔNG NÊN cho người solo non-tech! Giữ 4 kho Git tách biệt để cô lập rủi ro 100%, chỉ dùng chung bộ khuôn mẫu copy sạch từ `_SHARED_TOOLKIT` là gọn nhẹ và an toàn nhất."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Đóng góp cho `_SHARED_TOOLKIT`: cơ chế SHA-256 skip GAS, cổng khóa luật Gate 10 và khuôn `requirements.txt` siêu nhẹ 12GB RAM."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đóng góp cho Hệ 3 Não: trạm thu hoạch & lọc rác tài liệu chuẩn nạp NotebookLM + kiến trúc 3 làn GitHub Actions Worker 0đ."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Đóng góp cho `_SHARED_TOOLKIT`: mẫu `BUG_LEDGER.md` 6 cột, bộ Code cứng `v91` và chuẩn kiểm định đầu ra Plain Text MS Word."
      },
      {
        "app": "MEDFLOW",
        "good": true,
        "text": "Đóng góp cho `_SHARED_TOOLKIT`: ý tưởng cổng Vercel `/api/ai-proxy` giải phóng trần 20.000 urlfetch/ngày của GAS (sau khi đã vá Fail-Closed + CORS)."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất cứ đoạn script hạ tầng nào thấy mình phải copy-paste lần thứ 2 -> đưa ngay vào `_SHARED_TOOLKIT` làm chuẩn chung."
      ],
      [
        "Chuẩn bị gì",
        "Tổ chức gọn `C:\\Dev\\_SHARED_TOOLKIT\\` chia 4 ngăn: `deployer/`, `qa_evals/`, `python_core/`, `workflows/`."
      ],
      [
        "Giao AI gì",
        "Luôn nói: 'Kế thừa mẫu từ `_SHARED_TOOLKIT`, không tự bịa lại cách ghi log hay script deploy kiểu mới'."
      ],
      [
        "Double-Check gì",
        "Chạy thử Workflow trong Antigravity kiểm tra RAM laptop vẫn dư >=25%."
      ],
      [
        "Khóa luật gì",
        "Ghi quy tắc Hệ 3 Não: '0 Notion, 0 Cowork, tối đa 2 MCP nhẹ; mọi tài liệu học tập nạp sạch về VAM -> NotebookLM'."
      ]
    ],
    "prompts": [
      {
        "title": "Tạo Bộ 3 Antigravity Workflows Chuẩn Solo Architect (Thay Cowork)",
        "tier": "S+",
        "body": "Hãy viết 3 file Antigravity Workflow Markdown siêu gọn (mỗi file <30 dòng) đặt trong `.agent/workflows/`:\n1. `audit-diff.md`: Chạy QA Gate -> Kiểm tra Fail-Closed, 0 lộ key, 0 `!important` phá gốc -> Tóm tắt Diff 5 dòng tiếng Việt.\n2. `fix-bug-locked.md`: Yêu cầu nhập 3 dòng lỗi -> Plan -> Vá Diff trên `staging` -> Viết 1 test tái hiện -> Cập nhật `BUG_LEDGER.md` & `GEMINI.md`.\n3. `release-staging.md`: Chạy QA + Golden Test -> Kiểm tra `git status` sạch -> Commit & Push nhánh `staging` (CẤM tự gộp `main`)."
      },
      {
        "title": "Chuẩn Hóa File Cấu Hình KeyHub Trung Tâm Cho Toàn Hệ Sinh Thái",
        "tier": "A",
        "body": "Thiết kế 1 cấu trúc file JSON chuẩn (lưu kín ngoài repo) quản lý tập trung dàn API Key Gemini/Groq kèm cột `provider`, `gmail_label`, `tier_priority`, `status` để tôi quản lý 1 bảng duy nhất cho cả Học Viện, S16, VAM, MedFlow và ELT."
      }
    ],
    "improves": [
      {
        "title": "Dựng `C:\\Dev\\_SHARED_TOOLKIT\\` & Bộ 3 Antigravity Workflows dùng chung cho cả 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Hợp nhất Deployer có Chữ ký, QA Auditor 7 cổng, `logger_hv.py`, `plain_text_engine` và 3 Workflows vào 1 kho dùng chung để giảm 70% công bảo trì lặp lại.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\ & .agent\\workflows\\",
        "noGo": "Không gộp 4 kho Git thành 1 Monorepo; không cài quá 2 MCP cùng lúc trên laptop 12GB RAM.",
        "testCheck": "Chạy thành công Workflow `/audit-diff` trong Antigravity với tổng RAM <75%; xuất thành công file NotebookLM lên Drive.",
        "lockRule": "Mọi công cụ hạ tầng dùng chung xuất phát từ `_SHARED_TOOLKIT` (SSOT), không viết lặp mỗi app 1 kiểu."
      }
    ],
    "quiz": [
      {
        "q": "Lợi ích thực tế lớn nhất của thư mục `C:\\Dev\\_SHARED_TOOLKIT\\` đối với người quản lý cùng lúc 4–5 App một mình là gì?",
        "options": [
          "A. Làm đẹp ổ cứng",
          "B. Chấm dứt cảnh nhân bản 4 phiên bản Deployer/Logger/Audit khác nhau — khi cải tiến 1 chốt bảo mật hay Model mới, bạn có 1 chuẩn duy nhất áp đồng loạt",
          "C. Tự động tăng tốc độ Internet",
          "D. Giúp không cần dùng Git nữa"
        ],
        "ans": 1,
        "explain": "Tư duy DRY (Don't Repeat Yourself) giúp 1 người vận hành nhẹ nhàng cả hệ sinh thái 5–10 app mà không bị kiệt sức vì đi vá lặp!"
      },
      {
        "q": "Tại sao bạn nên dùng **Antigravity Workflows** (file Markdown trong `.agent/workflows/`) thay vì mua thêm công cụ tự động hóa trả phí như Claude Cowork?",
        "options": [
          "A. Vì Workflows chạy ngay trong chính trình Antigravity bạn đã có, miễn phí 0đ, bám thẳng kho Git cục bộ và siêu nhẹ trên laptop 12GB RAM",
          "B. Vì Windows không mở được trang web khác",
          "C. Vì Workflows không cần điện",
          "D. Vì Antigravity cấm mở trình duyệt"
        ],
        "ans": 0,
        "explain": "Ít công cụ hơn, sâu hơn và gắn chặt trực tiếp vào kho code thật — đó là sức mạnh của Hệ 3 Não tối giản!"
      },
      {
        "q": "Quy tắc an toàn khi cài **MCP Server** vào Google Antigravity trên laptop 12GB RAM là gì?",
        "options": [
          "A. Cài hết 15 MCP thấy trên YouTube cho chuyên nghiệp",
          "B. Chỉ cài tối đa 1–2 MCP thật sự dùng hằng ngày và tắt bớt khi không cần để tránh ngốn RAM và làm loãng ngữ cảnh Token",
          "C. Cấp quyền xóa toàn bộ ổ C cho mọi MCP lạ",
          "D. Không bao giờ cập nhật Antigravity"
        ],
        "ans": 1,
        "explain": "Mỗi MCP bật lên đều ăn thêm RAM và nhét thêm định nghĩa công cụ vào khung ngữ cảnh AI — luôn giữ gọn 1–2 MCP chất lượng nhất!"
      },
      {
        "q": "Trong Hệ 3 Não của bạn, sự kết hợp giữa **VAM Vault** và **NotebookLM** giải quyết hoàn hảo việc gì?",
        "options": [
          "A. VAM thu hoạch và lọc rác tài liệu/YouTube/FB -> xuất nguồn sạch sang NotebookLM làm kho tra cứu hỏi đáp 0 ảo giác (không cần mở thêm Notion)",
          "B. Dùng để chơi game",
          "C. Dùng để thay thế GitHub",
          "D. Dùng để chỉnh sửa ảnh Photoshop"
        ],
        "ans": 0,
        "explain": "Mỗi công cụ làm đúng 1 việc nó giỏi nhất: VAM gom & lọc sạch, NotebookLM tổng hợp & hỏi đáp có trích dẫn nguồn, Antigravity thi công code!"
      }
    ]
  },
  "U5.1.2": {
    "id": "U5.1.2",
    "mantra": "Cấm đập nhà đang ở xây lại 1 đêm — bọc bộ test ngoài, dùng Strangler Fig tách từng phòng <=420 dòng!",
    "tldr": [
      "Học nghệ thuật đại tu an toàn các siêu Monolith đang chạy thật (`MedFlow/Code.gs` 22.653 dòng, `MedFlow/index.html` 3.22MB, `ELT/Mã.js` 9.200 dòng) bằng chiến thuật **Strangler Fig Pattern** (Thay Ruột Dần Dần).",
      "Kỷ luật sắt 4 chặng: (1) Bọc bộ kiểm thử hồi quy bên ngoài trước; (2) Tách phòng nhỏ ít rủi ro nhất (`00_Auth`, `01_KeyHub`) ra file riêng <=420 dòng trên `staging`; (3) Test xanh 100% + gộp `main`; (4) Lặp lại tới khi rút gọn sạch Monolith.",
      "Thực hành lập bản đồ phẫu thuật và chạy Chặng 1 trên `staging` giúp điểm Pháp y MedFlow bật từ `3.5/10` lên `>=7.5/10` mà người dùng không bị gián đoạn 1 phút nào."
    ],
    "eli6": "Hãy nhớ ví von **'Cây Đa Bóp Cổ' (`Strangler Fig Pattern` — Thay Ruột Dần Dần)**:\n• Ngôi nhà `MedFlow` hiện tại giống 1 căn nhà 1 gian khổng lồ (tất cả 22.653 dòng `Code.gs` nằm chung 1 phòng). Nếu bạn nghe lời xúi *'Đập bỏ hết viết lại từ đầu cho đẹp!'* -> **CHẾT CHẮC!** Viết lại từ đầu sẽ mất sạch hàng trăm chi tiết nhỏ đã vá suốt nhiều tháng (như 123 lỗi `BUG_LEDGER` của ELT) và người dùng phải nghỉ dùng nhiều tuần!\n• Cách của bậc thầy kiến trúc sư (**Strangler Fig**):\n  - **Bước 0 — Giăng lưới an toàn:** Viết 1 bộ test tự động 5 phút kiểm tra các chức năng sống còn (đăng nhập, gọi AI, tạo job, đồng bộ Drive) để đảm bảo trước và sau khi tách, mọi thứ chạy y hệt nhau.\n  - **Chặng 1:** Rút riêng mảng **Xác thực & Bảo mật** ra file `00_Auth_Core.gs` (`<=350` dòng), xóa đúng đoạn đó trong `Code.gs` -> Chạy test xanh 100% -> Đẩy lên!\n  - **Chặng 2:** Rút riêng mảng **Quản lý 18 Key** ra file `01_KeyHub.gs` -> Test xanh -> Đẩy lên!\n  - **Chặng 3 & 4:** Rút dần từng phòng (`02_Video_Worker.gs`, `03_Docs_OCR.gs`...) -> Sau 4 buổi làm việc nhẹ nhàng, căn nhà Monolith 22.653 dòng hóa thành biệt thự chia ngăn sạch đẹp y hệt S16/VAM mà **không gián đoạn 1 giây nào**!",
    "flow": [
      "1. Bọc Bộ Test Hồi Quy (Smoke Test) quanh Monolith đang chạy",
      "2. Lập Bản Đồ Cắt 4 Chặng (Auth -> KeyHub -> Router -> Nghiệp vụ)",
      "3. Tách ĐÚNG 1 ngăn <=420 dòng trên staging (GIỮ NGUYÊN hành vi)",
      "4. Chạy Test Xanh + Kiểm Tra Clasp Push -> Gộp main rồi mới sang Chặng sau"
    ],
    "handsOn": [
      [
        "Lập Bản Đồ Cắt 4 Chặng bằng Gemini Pro (Tier S+)",
        "Mở Tab 5 (Học Viện) -> chọn **`MEDFLOW`** (hoặc **`ELT`**) -> bấm **`🧠 Xuất SUPER-PROMPT TỔNG KIẾN TRÚC`** -> dán sang Gemini Pro Chat kèm yêu cầu: *'Lập bản đồ tách 4 chặng bằng Strangler Fig Pattern, mỗi chặng chỉ tách tối đa 2 file `<=420` dòng, KHÔNG đổi tên hàm hay JSON API đang chạy!'*",
        "Có lộ trình cắt rõ ràng từng khoảng số dòng (VD: L1–450 -> `00_Auth.gs`), không mơ hồ."
      ],
      [
        "Viết bài Smoke Test bọc ngoài trước khi rút 1 dòng code nào",
        "Nhờ Antigravity tạo 1 script Python test nhanh 5 endpoint cốt lõi trên Staging (`ping`, đăng nhập sai PIN bị chặn, đăng nhập đúng PIN, lấy danh sách công việc, kiểm tra 0 lỗi cú pháp).",
        "Có chiếc nhiệt kế đo sức khỏe tự động: bất cứ lúc nào tách sai hàm là test báo đỏ ngay sau 5 giây!"
      ],
      [
        "Thi công Chặng 1 trên nhánh `staging` (Tách `00_Core_Auth.gs`)",
        "Giao Antigravity thực thi duy nhất Chặng 1 trên `staging`: di chuyển nguyên vẹn cụm hàm Auth/PIN/Secret sang file mới `00_Core_Auth.gs` (KHÔNG sửa logic bên trong cùng lúc với bước di chuyển!) -> chạy Smoke Test -> chạy QA Gate -> xác nhận 0 lỗi hồi quy rồi mới gộp `main`.",
        "Nhìn bằng mắt thấy Google Apps Script hỗ trợ chia nhiều file `.gs` gọi chéo nhau cực mượt (y hệt S16 & VAM), và điểm Pháp y MedFlow tăng vọt lên >=7.5/10!"
      ]
    ],
    "mythVsReality": [
      [
        "Tách file Monolith dài 22.000 dòng thì tiện thể viết lại logic mới cho gọn đẹp luôn 1 lần.",
        "TUYỆT ĐỐI CẤM! Nguyên tắc vàng của tái cấu trúc (Refactoring) là **KHÔNG VỪA DỜI NHÀ VỪA SỬA ĐỒ**: Chặng tách file CHỈ dời nguyên hàm sang file mới để test giống 100% trước; tách xong xanh hết rồi mới mở đợt khác để nâng cấp tính năng!"
      ],
      [
        "Chia `Code.gs` của MedFlow thành 15 file `.gs` nhỏ trong Apps Script sẽ làm app chạy chậm hơn.",
        "Hoàn toàn không! Khi chạy thật, Google Apps Script tự gom tất cả các file `.gs` trong cùng dự án vào chung 1 bộ nhớ V8 — tốc độ chạy y hệt 1 file, nhưng tốc độ sửa lỗi và độ chính xác của AI tăng gấp 10 lần!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Ứng viên số 1 cho Strangler Fig: `Code.gs` 22.653 dòng -> tách dần thành ~15–20 file `.gs` sạch và tách `index.html` 3.22MB theo cơ chế Nạp Lười theo Tab (Lazy Load)."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Ứng viên số 2 (sau khi đã dọn sạch rác S16 ở `U1.1.2`): `gas_backend/Mã.js` 9.200 dòng rất dễ tách thành 6–8 file gọn (`00_Auth`, `01_Drive`, `02_KeyHub`, `03_OCR`, `04_Stage5`, `05_Solver`)."
      },
      {
        "app": "S16",
        "good": true,
        "text": "Tấm gương thành công lớn nhất của chính bạn: S16 đã tách gọn 40 file `.gs` <=420 dòng — cứ lấy cấu trúc thư mục `S16/backend/` làm mẫu soi khi tách MedFlow & ELT!"
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Backend 19 file `<=420` dòng đã rất sạch; chỉ cần áp dụng Strangler Fig nhẹ cho 1 file duy nhất là `cloud_worker/vam_cloud_worker.py` (1.543 dòng)."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Tuyệt đối chống lại cám dỗ 'đập bỏ viết lại từ đầu' — hãy kiên nhẫn bóc từng lớp vỏ củ hành an toàn."
      ],
      [
        "Chuẩn bị gì",
        "Bọc bộ Smoke Test hồi quy bên ngoài + Backup 3-2-1 + mở nhánh `staging` riêng cho đợt tách."
      ],
      [
        "Giao AI gì",
        "Lệnh bất biến: 'CHỈ di chuyển nguyên vẹn cụm hàm [A, B, C] sang file mới <=420 dòng, CẤM sửa đổi logic nghiệp vụ hay tên hàm trong lượt tách này'."
      ],
      [
        "Double-Check gì",
        "Chạy Smoke Test + kiểm tra số lượng hàm tổng trước/sau tách bằng Python Diff (không được rơi mất 1 hàm nào!)."
      ],
      [
        "Khóa luật gì",
        "Cập nhật ngay `CODE_MAP.md` sau mỗi chặng tách để phiên AI kế tiếp biết chính xác hàm nào đã chuyển sang phòng nào."
      ]
    ],
    "prompts": [
      {
        "title": "Lập Bản Đồ Phẫu Thuật Strangler Fig 4 Chặng (Cấm Code Ngay)",
        "tier": "S+",
        "body": "VAI TRÒ: Principal Refactoring Architect. CẤM SỬA CODE.\nTôi cần tách Monolith `[Code.gs / Mã.js]` của `[MEDFLOW / ELT]` thành các file `.gs` độc lập `<=420` dòng theo chiến thuật **Strangler Fig Pattern** mà KHÔNG làm gián đoạn người dùng.\nHãy phân tích danh sách hàm hiện có và lập Bản Đồ 4 Chặng:\n- Mỗi chặng chỉ tách 1–2 phân hệ ít phụ thuộc nhất (Chặng 1: Auth & Config -> Chặng 2: KeyHub -> Chặng 3: Drive/Sheets -> Chặng 4: Nghiệp vụ).\n- Ghi rõ danh sách tên hàm sẽ di chuyển và 5 ca Smoke Test cần bọc trước khi cắt."
      },
      {
        "title": "Thực Thi Tách Chặng 1 Nguyên Vẹn Hành Vi (Pure Refactor Diff)",
        "tier": "S",
        "body": "Thực thi ĐÚNG Chặng 1 trên nhánh `staging` của `[MEDFLOW / ELT]`:\n1. Tạo file mới `00_Core_Auth.gs` (`<=420` dòng) và di chuyển NGUYÊN VẸN các hàm Auth/PIN/LockService đã chốt sang đó.\n2. Xóa đúng các hàm vừa chuyển khỏi file gốc (0 để hàm trùng tên!).\n3. TUYỆT ĐỐI KHÔNG đổi logic hay tên hàm trong lượt này.\n4. Chạy script đếm xác nhận tổng số hàm trước & sau khớp 100%, rồi chạy Smoke Test và cập nhật `CODE_MAP.md`."
      }
    ],
    "improves": [
      {
        "title": "Thực thi Strangler Fig Chặng 1 tách `00_Core_Auth.gs` & `01_KeyHub.gs` cho MedFlow / ELT",
        "apps": [
          "MEDFLOW",
          "ELT"
        ],
        "impact": "SCALE",
        "detail": "Từng bước giải phóng `MedFlow/Code.gs` (22.653L) và `ELT/Mã.js` (9.200L) khỏi trạng thái Monolith để điểm Pháp y vượt >=7.5/10 mà không gián đoạn 1 phút nào.",
        "fileHint": "MedFlow/Code.gs & ELT/gas_backend/Mã.js",
        "noGo": "Cấm vừa tách file vừa đổi logic nghiệp vụ; cấm để trùng tên hàm giữa file cũ và file mới.",
        "testCheck": "Tổng số hàm trước/sau khớp 100%; Smoke Test trên Staging xanh toàn tập; Rollback được trong 30 giây.",
        "lockRule": "Mọi cuộc đại tu Monolith >1.000 dòng bắt buộc đi theo Strangler Fig từng chặng <=420 dòng kèm Smoke Test bọc ngoài."
      }
    ],
    "quiz": [
      {
        "q": "Nguyên tắc sống còn khi dùng chiến thuật **Strangler Fig Pattern** tách 1 file Monolith 22.653 dòng đang chạy thật là gì?",
        "options": [
          "A. Xóa sạch file cũ rồi viết lại ứng dụng mới từ trang trắng trong 1 đêm",
          "B. Bọc bộ test hồi quy trước -> tách dần từng phân hệ nhỏ <=420 dòng -> chỉ di chuyển nguyên vẹn (không vừa tách vừa sửa logic) -> kiểm tra xanh rồi mới sang chặng sau",
          "C. Đổi tên file sang tiếng Anh là xong",
          "D. Tắt server 2 tuần để sửa"
        ],
        "ans": 1,
        "explain": "Tách từng chặng nhỏ nguyên vẹn hành vi giúp bạn kiểm soát 100% rủi ro và có thể Rollback trong 30 giây nếu bất kỳ chặng nào gặp trục trặc!"
      },
      {
        "q": "Trong Google Apps Script, khi tách `Code.gs` ra thành `00_Core_Auth.gs` và `01_KeyHub.gs`, lỗi nào dễ xảy ra nhất nếu quên xóa hàm cũ ở `Code.gs`?",
        "options": [
          "A. Lỗi trùng tên hàm (Duplicate Function) trong cùng dự án Apps Script — hàm viết sau âm thầm ghi đè hàm viết trước gây hành vi cực kỳ khó hiểu!",
          "B. File tự xóa hết",
          "C. Mất tài khoản Google",
          "D. Không có ảnh hưởng gì"
        ],
        "ans": 0,
        "explain": "Luôn chạy kiểm tra Python Diff đếm danh sách tên hàm duy nhất (0 trùng lặp) trước khi chạy `clasp push`!"
      },
      {
        "q": "Phân hệ nào nên được chọn để tách ở **Chặng 1** (đầu tiên) khi phẫu thuật một siêu Monolith?",
        "options": [
          "A. Phân hệ nghiệp vụ phức tạp nhất dính chằng chịt tới 50 hàm khác",
          "B. Phân hệ lõi độc lập, ít phụ thuộc chéo nhất (như Cấu hình / Xác thực Auth / Logger / KeyHub)",
          "C. Giao diện đồ họa lớn nhất",
          "D. Chọn bừa 500 dòng đầu tiên cắt ngang"
        ],
        "ans": 1,
        "explain": "Tách các mảnh độc lập trước giúp bạn quen tay, bộ test xanh ngay và tạo nền móng sạch để tách các mảnh phức tạp sau!"
      },
      {
        "q": "Sau khi tách thành công Chặng 1, hồ sơ nào BẮT BUỘC phải cập nhật ngay trong cùng commit đó?",
        "options": [
          "A. Không cần cập nhật hồ sơ nào",
          "B. `CODE_MAP.md` (ghi rõ hàm nào giờ đang ở file mới nào) để mọi phiên AI sau tìm trúng phóc đúng file",
          "C. Tạo thêm 10 file `HUONG_DAN` ở thư mục gốc",
          "D. Xóa `BUG_LEDGER.md`"
        ],
        "ans": 1,
        "explain": "`CODE_MAP.md` chính là tấm bản đồ mới của căn nhà vừa chia phòng — cập nhật ngay giúp Antigravity không bao giờ đi tìm nhầm phòng cũ!"
      }
    ]
  },
  "U5.2.1": {
    "id": "U5.2.1",
    "mantra": "Đừng Scale-Up quá sớm kẻo tốn công, đừng quá trễ kẻo sập — giữ Mặt tiền sạch để đổi Hậu trường trong 1 nốt nhạc!",
    "tldr": [
      "Nắm rõ **Bảng Ngưỡng Kích Hoạt Scale-Up** (những con số thật cho biết khi nào Google Sheets/Drive vẫn là chân ái 0đ, và đúng mốc nào mới cần nâng lên Supabase Postgres, Cloudflare R2, Message Queue và Multi-Tenant SaaS).",
      "Hiểu nguyên lý **Adapter Pattern (Ổ cắm chuyển đổi)**: giữ ranh giới API sạch giữa Mặt tiền Web và Hậu trường để sau này S16 mở rộng từ 1 thầy (4 khối) lên bán cho 50 giáo viên (2.000 học sinh) mà GIỮ NGUYÊN 100% giao diện Neo-Brutalism!",
      "Biết cách dựng 1 trang **Health Monitor (Observability)** 5 giây mỗi sáng giám sát nhịp tim cả 4–10 App đang chạy."
    ],
    "eli6": "Rất nhiều người non-tech mắc bẫy FOMO: mới có 30 học sinh mà đã nghe mạng xúi thuê server đắt tiền, cài Kubernetes, Postgres phức tạp -> tốn tiền và mất sạch thời gian dạy học! Ngược lại, khi đông lên 1.500 học sinh mà vẫn cố nhét vào 1 file Google Sheets thì sẽ tắc nghẽn!\nHãy nhớ **4 Tấm Biển Báo Mốc Nâng Cấp (Scale-Up Triggers)**:\n• **Mốc 1 — Rời Google Sheets lên `Supabase (Postgres)` (Cơ sở dữ liệu thật):** Khi **S16** vượt **>500–1.000 học sinh** (hoặc >50 người bấm Nộp bài trong cùng 5 giây khiến `LockService` xếp hàng chờ lâu >10 giây), hay khi bạn muốn tìm kiếm toàn văn siêu tốc trên **VAM** (>10.000 bài lưu).\n• **Mốc 2 — Rời Google Drive lên `Cloudflare R2` (Nhà kho ảnh/PDF 10GB miễn phí, 0đ băng thông):** Khi kho ảnh viết phạt/tài liệu vượt 10GB Drive, hoặc khi lỗi hết hạn OAuth Token 7 ngày làm phiền người dùng.\n• **Mốc 3 — Nâng Hàng đợi (`Message Queue`):** Khi lượng người dùng xử lý Video/PDF vượt trần 2.000 phút/tháng của GitHub Actions miễn phí.\n• **Mốc 4 — Đa Giáo Viên (`Multi-Tenant & RBAC`):** Khi bạn muốn đóng gói **S16** hoặc **ELT Studio** bán/cho thuê cho 50 giáo viên Tiếng Anh khác (mỗi thầy cô có 1 `tenant_id` cách ly dữ liệu 100%).\n• **Bí quyết Đổi Bếp Không Đổi Quán:** Nhờ Mặt tiền gọi Hậu trường qua đúng 1 cổng API chuẩn (như `js_api_secure.js`), mai sau bạn tháo Google Sheets lắp Supabase vào phía sau mà giao diện Neo-Brutalism của học sinh KHÔNG PHẢI VIẾT LẠI 1 DÒNG!",
    "flow": [
      "Hiện tại (0đ — <500 users): Vercel + GAS + Sheets + Drive",
      "Chạm mốc ảnh/file nặng (>10GB) -> Cắm Cloudflare R2",
      "Chạm mốc đồng thời (>500–1.000 users) -> Đổi Backend sang Supabase",
      "Thương mại hóa (Nhiều giáo viên) -> Bật Multi-Tenant (tenant_id + RLS)"
    ],
    "handsOn": [
      [
        "Kiểm tra 'Hồ sơ Xuất dữ liệu Thoát hiểm' (Data Portability)",
        "Rà soát lại S16, VAM, MedFlow và Học Viện: xác nhận mỗi app đều có thể xuất toàn bộ dữ liệu gốc ra định dạng chuẩn (`.json` hoặc `.xlsx`) sạch sẽ. Nhờ đó bạn KHÔNG BAO GIỜ bị khóa chặt vào 1 nhà cung cấp nào — muốn chuyển nhà lên Supabase chỉ mất 10 phút import!",
        "Xác nhận cả 4 App + Học Viện đều có đường xuất dữ liệu sạch 100%."
      ],
      [
        "Thiết kế Bản đồ Scale-Up riêng cho 1 App bạn muốn mở rộng nhất (VD: S16 hoặc ELT)",
        "Chọn 1 kịch bản thực tế: *'Giả sử sang năm tôi mở S16 cho 20 giáo viên đồng nghiệp cùng dùng (tổng 2.000 học sinh)'* -> dán Prompt mẫu 1 bên dưới vào Gemini Pro Chat (Tier S+) để xem đúng kiến trúc Supabase + R2 + Multi-Tenant mà giữ nguyên 100% Mặt tiền Neo-Brutalism.",
        "Hiểu thông suốt lộ trình nâng cấp từ 0đ lên SaaS chuyên nghiệp, không còn mù mờ hay sợ 'đến lúc đông người thì app sập'."
      ],
      [
        "Lên ý tưởng Trang Đồng Hồ Nhịp Tim 4 App (Observability Health Monitor)",
        "Nhờ Antigravity tạo 1 trang HTML tĩnh siêu gọn (hoặc 1 nút trong Học Viện) tự bấm ping `?action=ping` tới link `/exec` & link Vercel của cả 4 App + Học Viện trong 3 giây, hiện ngay 5 chấm đèn xanh/đỏ sức khỏe mỗi sáng!",
        "Quản lý trọn hệ sinh thái 5 App chỉ trong 5 giây liếc mắt mỗi sáng!"
      ]
    ],
    "mythVsReality": [
      [
        "Google Sheets & Apps Script là 'đồ chơi', phải chuyển ngay sang Supabase & Docker hôm nay mới chuyên nghiệp!",
        "SAI LẦM FOMO ĐẮT GIÁ! Với quy mô 1 giáo viên (4 khối L6–L9 ~150–300 học sinh) và công cụ cá nhân (VAM, ELT), bộ **Vercel + GAS + Sheets/Drive** có chi phí **0đ**, dễ mở Excel nhìn bằng mắt thường, sửa nhanh và bảo trì gần như bằng 0! Chỉ Scale-Up khi CHẠM ĐÚNG NGƯỠNG TẢI THẬT."
      ],
      [
        "Sau này muốn chuyển từ Google Sheets sang Supabase thì phải vứt bỏ toàn bộ code Web cũ đi viết lại.",
        "Chỉ bị vậy nếu code cũ trộn lẫn lung tung! Khi Mặt tiền chỉ gọi qua 1 lớp API trung gian (`apiPost({ action, payload })`), bạn đổi nguyên Hậu trường sang Supabase mà Mặt tiền Web vẫn chạy nguyên vẹn 100%!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Tiềm năng Scale-Up SaaS cao nhất: đã tách dữ liệu tĩnh (395 ảnh WebP + kho đề TS10 JSON) lên Vercel CDN (chịu tải hàng nghìn HS đọc cùng lúc giá 0đ) và đã có cấu trúc `Master Brain -> Fleet Map` rất dễ nâng lên Multi-Tenant!"
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đã chuẩn bị sẵn tầm nhìn Ý tưởng #25 chuyển kho chỉ mục sang Supabase/R2 khi số lượng tài liệu tri thức vượt 5.000–10.000 mục."
      },
      {
        "app": "MEDFLOW",
        "good": true,
        "text": "Đã có bảng phân tách `8_TaiKhoan_Users` và tách Drive từng User — nền tảng Multi-User rất tốt, chỉ cần dọn Monolith & vá P0 xong là sẵn sàng mở rộng."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Nếu sau này đóng gói thương mại hóa cho giáo viên tiếng Anh toàn quốc soạn giáo án Global Success, chỉ cần tách lớp thanh toán/quota + chuyển Backend sang Serverless + R2."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Luôn đối chiếu với Bảng 4 Ngưỡng Scale-Up trước khi nghe bất kỳ lời khuyên công nghệ mới nào trên mạng (chống FOMO tuyệt đối)."
      ],
      [
        "Chuẩn bị gì",
        "Giữ lớp giao tiếp API của Mặt tiền sạch sẽ (1 cổng `apiPost`) và luôn giữ khả năng xuất dữ liệu `.json`/`.xlsx` (Data Portability)."
      ],
      [
        "Giao AI gì",
        "Khi thiết kế tính năng mới, luôn dặn: 'Tách rõ tầng lưu trữ (Storage Adapter) và chừa sẵn trường `tenantId` để tương lai dễ Scale-Up'."
      ],
      [
        "Double-Check gì",
        "Theo dõi 3 chỉ số nhịp tim hằng tuần: thời gian phản hồi `/exec`, số phút GitHub Actions đã dùng, và dung lượng Drive 15GB."
      ],
      [
        "Khóa luật gì",
        "Ghi quy tắc 'Scale-Up Theo Ngưỡng Thật — 0 FOMO, 0 Over-Engineering' vào Sổ Quyết Định Kiến Trúc."
      ]
    ],
    "prompts": [
      {
        "title": "Vẽ Lộ Trình Scale-Up Giữ Nguyên 100% Mặt Tiền (Sheets -> Supabase + R2 + Multi-Tenant)",
        "tier": "S+",
        "body": "VAI TRÒ: Principal Cloud Solutions Architect.\nDự án: [S16 / VAM / MEDFLOW / ELT].\nKịch bản giả định: Năm sau tăng lên 2.000 người dùng (hoặc 30 giáo viên dùng chung Multi-Tenant).\nHãy thiết kế lộ trình Scale-Up chi phí tối ưu nhất mà GIỮ NGUYÊN 100% giao diện Frontend hiện tại:\n1. Thiết kế bảng Supabase Postgres + Row Level Security (RLS) cô lập theo `tenant_id`.\n2. Chuyển file ảnh/PDF sang Cloudflare R2.\n3. Kịch bản chuyển toàn bộ dữ liệu từ Google Sheets hiện tại sang không mất 1 dòng nào.\n4. Ước tính chi phí hàng tháng thực tế (gói Free vs gói Pro)."
      },
      {
        "title": "Tạo Trang Đồng Hồ Nhịp Tim (`health_monitor.html`) Soi 5 App Trong 5 Giây",
        "tier": "A",
        "body": "Viết 1 file HTML tĩnh siêu gọn (`<=150` dòng, chạy offline hoặc trên Vercel) làm Bảng Đồng Hồ Nhịp Tim (Observability) cho 5 ứng dụng của tôi (S16, VAM, MedFlow, ELT, Học Viện): tự động ping link Web Vercel + link GAS `?action=ping`, hiển thị đèn Xanh/Đỏ, độ trễ (ms), số phiên bản đang chạy và nhắc ngày sắp hết hạn Token."
      }
    ],
    "improves": [
      {
        "title": "Tạo Bảng Đồng Hồ Nhịp Tim (`health_monitor`) & chuẩn hóa Data Portability cho cả 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Giám sát chủ động sức khỏe, độ trễ và phiên bản của toàn bộ hệ sinh thái trong 5 giây mỗi sáng, đồng thời bảo đảm luôn xuất được dữ liệu sạch sẵn sàng cho ngày Scale-Up lên Supabase/R2.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\health_monitor.html",
        "noGo": "Không nhúng API Key hay mật khẩu thật vào trang Health Monitor (chỉ gọi endpoint `?action=ping` công khai).",
        "testCheck": "Mở trang bấm Kiểm tra -> hiện đủ 5 đèn trạng thái, phiên bản và thời gian phản hồi trong <5 giây.",
        "lockRule": "Mọi App trong hệ sinh thái bắt buộc có endpoint `?action=ping` trả `{ ok: true, version }` và nút xuất dữ liệu chuẩn JSON/XLSX."
      }
    ],
    "quiz": [
      {
        "q": "Khi nào bạn THẬT SỰ cần chuyển kho lưu của S16 từ Google Sheets sang **Supabase (Postgres)**?",
        "options": [
          "A. Ngay ngày mai dù lớp chỉ có 100 học sinh",
          "B. Khi số lượng người dùng chạm ngưỡng cao (>500–1.000 học sinh hoặc >50 em cùng nộp bài 1 lúc gây nghẽn `LockService`) hoặc khi thương mại hóa cho nhiều giáo viên dùng chung",
          "C. Khi muốn đổi màu nút bấm",
          "D. Khi máy tính hết pin"
        ],
        "ans": 1,
        "explain": "Kỹ sư giỏi luôn chọn giải pháp ĐÚNG TẦM: 0đ trên Sheets khi còn nhẹ gọn, và nâng cấp đúng mốc khi chạm ngưỡng tải thật!"
      },
      {
        "q": "Ưu điểm lớn nhất của **Cloudflare R2** so với Google Drive khi Scale-Up kho ảnh/PDF cho hàng nghìn học sinh là gì?",
        "options": [
          "A. Có 10GB miễn phí, 0đ phí băng thông tải ra, tốc độ CDN toàn cầu cực nhanh và không bị lỗi hết hạn OAuth Token sau 7 ngày",
          "B. Tự động dịch tiếng Anh sang tiếng Việt",
          "C. Thay thế được Excel",
          "D. Không cần kết nối Internet"
        ],
        "ans": 0,
        "explain": "Cloudflare R2 sinh ra để chứa file tĩnh (ảnh WebP, đề PDF, Audio) tải siêu tốc không giới hạn băng thông!"
      },
      {
        "q": "Nếu bạn muốn mở rộng **S16** để bán/cho thuê cho 30 giáo viên Tiếng Anh khác (mỗi thầy cô chỉ thấy đúng học sinh của mình), khái niệm kiến trúc cần áp dụng là gì?",
        "options": [
          "A. Monolith",
          "B. Multi-Tenant (gắn `tenant_id` cô lập từng giáo viên) kết hợp RBAC (phân quyền Admin / Giáo viên / Học sinh / Phụ huynh)",
          "C. Cookie Lock",
          "D. Cache-Busting"
        ],
        "ans": 1,
        "explain": "Multi-Tenant + RBAC biến sản phẩm dạy học cá nhân thành nền tảng SaaS phục vụ hàng trăm giáo viên trên cùng 1 hệ thống!"
      },
      {
        "q": "Kiến trúc nào giúp sau này bạn đổi toàn bộ Hậu trường từ Google Sheets sang Supabase mà **KHÔNG PHẢI VIẾT LẠI** giao diện Web Neo-Brutalism của S16?",
        "options": [
          "A. Viết lẫn lộn câu lệnh Sheets vào trong file HTML",
          "B. Giữ ranh giới cổng giao tiếp API sạch ở giữa (Mặt tiền chỉ gọi `apiPost({ action, payload })` — đổi Hậu trường sau cổng không ảnh hưởng Mặt tiền)",
          "C. Gộp hết vào 1 file 5MB",
          "D. Xóa hết CSS"
        ],
        "ans": 1,
        "explain": "Tách biệt rạch ròi Mặt tiền và Hậu trường qua hợp đồng API thống nhất chính là chìa khóa vàng của khả năng mở rộng!"
      }
    ]
  },
  "U5.2.2": {
    "id": "U5.2.2",
    "mantra": "Đẻ App mới từ Khuôn Đúc Chuẩn (Starter Blueprint) — đạt >=8.5/10 ngay từ v1.00, vĩnh viễn tạm biệt ăn may!",
    "tldr": [
      "Unit Tốt Nghiệp Level 5 (Solo AI Systems Architect): Đóng gói trọn bộ 2 **Khuôn Đúc Khởi Tạo App (`C:\\Dev\\_BLUEPRINTS\\`)** kết tinh toàn bộ bài học từ 4 App thật và 28 Unit đã học.",
      "Khuôn #1 (`web_pwa_gas`): Sẵn Git `main`/`staging`, `PROJECT_SIGNATURE`, `GEMINI.md`, `SPEC.md` mẫu, QA 7 Cổng, Auth Fail-Closed PIN SHA-256, `LockService` + `COL_MAP`, Sync 2 lớp trung thực, Mobile-First 2GB RAM PWA.",
      "Khuôn #2 (`python_ai_pipeline`): Sẵn `.venv` + `requirements.txt` nhẹ 12GB RAM, `RotatingFileHandler` che Key, khuôn `.bat` CRLF, AI Router `Model-First` + Offline Fallback và bộ khung `golden_tests/`."
    ],
    "eli6": "Chúc mừng bạn đã đi tới **Chặng Cuối Cùng của Hành Trình Level 5**!\nHãy nhìn lại bước nhảy vọt của chính mình:\n• **Trước đây (Vibe Coder ăn may):** Nảy ý tưởng -> nhảy thẳng vào chat bảo AI viết 1 file khổng lồ -> chạy được trên demo -> ra dùng thật thì rớt mạng báo xanh giả, lộ Key, thả nhầm ZIP trộn 2 App, sửa 1 lỗi đẻ thêm 3 lỗi mới!\n• **Từ hôm nay (Solo AI Systems Architect):** Bạn có sẵn 2 **Bộ Khuôn Đúc Xịn (`C:\\Dev\\_BLUEPRINTS\\`)**:\n  1. **`C:\\Dev\\_BLUEPRINTS\\01_WEB_PWA_GAS\\`** (Lấy chính lõi sạch của **Học Viện** + tinh hoa của **S16 & VAM**): Nhân bản thư mục -> đổi tên `project_id` -> gõ 1 trang `SPEC.md` trên Gemini Pro -> mở Google Antigravity thi công từng ngăn `<=420` dòng -> **Ngay phiên bản `v1.00` đầu tiên đã mặc định đạt >=8.5/10** (có sẵn Bảo mật Fail-Closed, Drive Sync có nút `📂 Drive`, 0 lộ Key, mượt máy 2GB RAM, có QA Gate)!\n  2. **`C:\\Dev\\_BLUEPRINTS\\02_PYTHON_AI_PIPELINE\\`** (Lấy tinh hoa của **S16 `ocr_studio` + VAM `pc_bridge`**): Nhân bản thư mục -> sẵn `.venv`, hộp đen `logging`, `.bat` CRLF, xoay Key + dự phòng Offline và bộ chấm `Golden Dataset`!\n• **Dự án Tốt nghiệp:** Bạn hãy chọn 1 ý tưởng nhỏ hữu ích thật cho công việc dạy Tiếng Anh (VD: *App Luyện Nghe / Sinh Phiếu Ôn Tập Chuẩn Plain Text `BAIGIAIDENROI.COM`*) và tự tay đẻ ra `v1.00` bằng chính Khuôn Đúc này!",
    "flow": [
      "1. Nhân bản 1 trong 2 Khuôn Đúc trong C:\\Dev\\_BLUEPRINTS\\",
      "2. Chốt SPEC.md 1 trang (Gemini Pro Tier S+) — Tách Cứng vs AI",
      "3. Thi công từng mảnh trên staging (Antigravity Tier S: Plan->Diff)",
      "4. Double-Check 3 Lớp + Khóa Luật -> Xuất xưởng v1.00 >= 8.5/10!"
    ],
    "handsOn": [
      [
        "Đóng gói Khuôn Đúc #1 (`01_WEB_PWA_GAS`) từ chính Học Viện",
        "Copy bộ khung sạch của Học Viện (`scripts/`, `gas_backend/00_Core_Auth.gs`, `01_Drive_Vault.gs`, `js/state_sync.js`, `sw.js`, `vercel.json`, `.gitignore`, `GEMINI.md`) vào `C:\\Dev\\_BLUEPRINTS\\01_WEB_PWA_GAS\\`, thay nội dung riêng bằng chỗ trống `[TEN_APP]` để sẵn sàng nhân bản trong 30 giây.",
        "Có ngay Khuôn Đúc Web/PWA+GAS sạch đạt chuẩn 9/10 sẵn trong máy."
      ],
      [
        "Đóng gói Khuôn Đúc #2 (`02_PYTHON_AI_PIPELINE`)",
        "Gom vào `C:\\Dev\\_BLUEPRINTS\\02_PYTHON_AI_PIPELINE\\`: `logger_hv.py`, khuôn `.bat` CRLF chuẩn, `requirements.txt` mẫu nhẹ 12GB RAM, khung `ai_router_template.py` (`Model-First` + Fallback) và thư mục mẫu `golden_tests/`.",
        "Có ngay Khuôn Đúc công cụ Windows/Python tự động hóa không bao giờ vỡ thư viện hay mất log."
      ],
      [
        "Xuất xưởng Dự án / Phân hệ Tốt nghiệp v1.00 bằng Vòng Lặp 5 Nhịp",
        "Mở Tab 5 (Học Viện) bấm **`+ Thêm App Mới`** tạo hồ sơ & thư mục Drive riêng cho ý tưởng mới của bạn -> nhân bản Khuôn Đúc phù hợp -> chạy trọn vẹn Quy Trình Vibe Code A–Z (GĐ A -> B -> C -> D -> E) -> tự chấm lại trên 10 Đèn Sức Khỏe!",
        "Sản phẩm mới đạt tối thiểu **8.5/10 (9/10 đèn Xanh, 0 lỗi P0)** ngay từ phiên bản `v1.00` — Chính thức Tốt Nghiệp Level 5!"
      ]
    ],
    "mythVsReality": [
      [
        "Làm theo đầy đủ Khuôn Đúc + Spec + QA Gate nghe có vẻ chậm hơn kiểu nhảy vào chat code bừa ngay lập tức.",
        "Nhảy vào code bừa tưởng nhanh trong 1 giờ đầu, nhưng bạn sẽ mất **3 tuần** đi vá 123 lỗi nối đuôi và dọn kho bị trộn! Dùng Khuôn Đúc tốn thêm 10 phút chuẩn bị đầu buổi nhưng tiết kiệm 80% thời gian cả dự án và ngủ cực kỳ ngon giấc!"
      ],
      [
        "Học xong 28 Unit này là hết, không cần cập nhật kiến thức nữa.",
        "Thế giới AI thay đổi từng quý — đó là lý do Học Viện có sẵn **🔬 Phòng Thẩm Định Ý Tưởng Mạng** & **Kho Chống FOMO** + **Bảng Tùy Chỉnh Model Tier 2027–2028** để bản thân bạn và hệ thống của bạn tiến hóa mãi mãi!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Từ nền `7.5/10` -> sau khi đóng 5 ca POV, xử lý `!important` & nén 2 ảnh + gắn Git -> vững vàng **`9.0/10`** phục vụ 4 khối L6–L9 & TS10 2027!"
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Từ nền `6.5/10` -> sau khi vá deploy sót `vam_video_engine/`, thêm `no-cache` cho `sw.js`, thêm `staging` & LRU IndexedDB -> vững vàng **`8.5/10`**!"
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Từ nền `5.0/10` -> sau khi dọn sạch ~90 file S16 & 28 bản `Code_gs_*`, chuyển PAT Token ra ngoài & tách dần `Mã.js` -> vững vàng **`8.0–8.5/10`**!"
      },
      {
        "app": "MEDFLOW",
        "good": true,
        "text": "Từ báo động đỏ `3.5/10` -> sau khi vá 2 lỗ hổng P0 + khóa CORS + hạ Cron 6h + tách dần Monolith bằng Strangler Fig -> lột xác lên **`>=7.5–8.0/10`**!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mỗi khi nảy ý tưởng mới: 'Chọn Khuôn Đúc #1 hay #2? Viết Spec 1 trang trước, cắt sạch tính năng FOMO thừa'."
      ],
      [
        "Chuẩn bị gì",
        "Nhân bản Khuôn Đúc vào `C:\\Dev\\<app-moi>\\` + bấm `+ Thêm App Mới` trên Học Viện tạo nhánh Drive riêng."
      ],
      [
        "Giao AI gì",
        "Chỉ huy Hệ 3 Não đúng vai: Gemini Pro (`S+`) vẽ Spec -> Antigravity (`S`) thi công Diff -> QA + Golden Test kiểm chứng."
      ],
      [
        "Double-Check gì",
        "Tự chấm 10 Đèn Sức Khỏe + bài test 5 phút (F12 Console/Sources/Network + Offline + 360px Mobile)."
      ],
      [
        "Khóa luật gì",
        "Bất kỳ bài học hay nào từ App #5 lại đưa ngược về `_SHARED_TOOLKIT` và `_BLUEPRINTS` để App #6 còn xịn hơn nữa!"
      ]
    ],
    "prompts": [
      {
        "title": "Lệnh Khởi Tạo App Mới Từ Khuôn Đúc (`01_WEB_PWA_GAS`) Chuẩn 8.5/10 Ngay Ngày Đầu",
        "tier": "S+",
        "body": "VAI TRÒ: Principal AI Systems Architect. Tôi đang khởi tạo App mới tên `[TEN_APP_MOI]` từ bộ Khuôn Đúc `01_WEB_PWA_GAS` (đã có sẵn Git `main`/`staging`, QA 7 Cổng, PIN SHA-256 Fail-Closed, Sync 2 lớp Drive & Mobile-First 2GB RAM).\nMục tiêu App: [MO_TA_NGAN_2_DONG].\nHãy giúp tôi trong lượt này (CẤM CODE NGAY):\n1. Chốt `SPEC.md` phiên bản `v1.0` tinh gọn (cắt mọi tính năng FOMO thừa).\n2. Chia rõ Việc Cứng (Code) vs Việc Mềm (AI).\n3. Chốt Schema dữ liệu (`COL_MAP`) & các file `<=420` dòng cần tạo ở Đợt 1."
      },
      {
        "title": "Lệnh Tổng Kiểm Toán Tốt Nghiệp 10 Đèn Sức Khỏe Cho Sản Phẩm `v1.00`",
        "tier": "S+",
        "body": "Đóng vai Giám Khảo Độc Lập chấm điểm sản phẩm `v1.00` vừa hoàn thiện theo đủ 10 Chỉ Số Pháp Y Nhị Phân (Git & Rollback, Staging/Prod, Fail-Closed & 0 Lộ Key, LockService & COL_MAP, 5 UI States & Honest Error, Logging chuẩn, Code cứng vs AI, Test/Golden Dataset, Tối ưu 2GB/12GB RAM, Tách module <=420 dòng & GEMINI.md). Chấm rõ Xanh/Đỏ từng đèn và chỉ rõ điểm nào cần nâng để đạt >=8.5/10!"
      }
    ],
    "improves": [
      {
        "title": "Đóng gói trọn bộ 2 Khuôn Đúc `C:\\Dev\\_BLUEPRINTS\\` & Xuất xưởng Dự án Tốt nghiệp Level 5",
        "apps": [
          "NEW_APP"
        ],
        "impact": "SCALE",
        "detail": "Kết tinh toàn bộ hệ sinh thái thành 2 bộ khung nhân bản 30 giây (`01_WEB_PWA_GAS` và `02_PYTHON_AI_PIPELINE`) để mọi App xây từ nay về sau đều đạt chuẩn >=8.5/10 ngay từ `v1.00`.",
        "fileHint": "C:\\Dev\\_BLUEPRINTS\\{01_WEB_PWA_GAS, 02_PYTHON_AI_PIPELINE}\\",
        "noGo": "Không để dính API Key, Token hay tên file riêng của app cũ trong thư mục Khuôn Đúc.",
        "testCheck": "Nhân bản thử 1 App mới từ Khuôn Đúc -> chạy QA Gate đạt 7/7 và chấm 10 Đèn Sức Khỏe >= 8.5/10 ngay từ `v1.00`.",
        "lockRule": "100% App mới phải khởi tạo từ `_BLUEPRINTS` và đi qua đủ Quy Trình Vibe Code A–Z (6 Giai đoạn)."
      }
    ],
    "quiz": [
      {
        "q": "Điểm khác biệt cốt lõi giữa cách làm app cũ ('Vibe code ăn may') và cách làm của **Solo AI Systems Architect (Level 5)** là gì?",
        "options": [
          "A. Phải tự thuộc lòng và gõ tay 100% code JavaScript/Python không dùng AI",
          "B. Không cần tự gõ code, nhưng làm chủ trọn vẹn quy trình khép kín: Khuôn Đúc -> Spec 1 trang -> Antigravity Diff trên staging -> Double-Check 3 lớp -> Khóa Luật Chống Tái Diễn",
          "C. Mua thật nhiều gói AI đắt tiền nhất",
          "D. Chỉ làm app 1 file duy nhất"
        ],
        "ans": 1,
        "explain": "Bạn đứng vai Giám Đốc Kiến Trúc & Đốc Công: dùng AI làm đôi tay tốc độ cao, còn mình nắm chặt bản vẽ, hàng rào bảo vệ và cổng nghiệm thu!"
      },
      {
        "q": "Trong 2 bộ Khuôn Đúc ở `C:\\Dev\\_BLUEPRINTS\\`, khi bạn muốn làm 1 công cụ xử lý hàng loạt 200 đề Word/PDF trên Windows có giữ thẻ `<u>` và chạy được cả khi mất mạng, bạn chọn Khuôn nào?",
        "options": [
          "A. `01_WEB_PWA_GAS` (chạy trên trình duyệt điện thoại)",
          "B. `02_PYTHON_AI_PIPELINE` (sẵn `.venv` nhẹ 12GB RAM, `RotatingFileHandler`, `.bat` CRLF, AI Router + RapidOCR Offline & Golden Tests)",
          "C. Copy file `index.html` của MedFlow",
          "D. Làm thẳng trong Google Docs"
        ],
        "ans": 1,
        "explain": "Chọn đúng Khuôn Đúc khớp đúng bài toán ngay từ giây đầu giúp bạn tránh 100% sai lầm về hạ tầng!"
      },
      {
        "q": "Sau khi học xong toàn bộ 28 Unit của Học Viện, bước hành động thông minh nhất để nâng cấp thật 4 App cũ (`MedFlow`, `ELT`, `S16`, `VAM`) là gì?",
        "options": [
          "A. Gom hết 4 App sửa cùng lúc trong 1 buổi tối",
          "B. Mở Tab 5 của Học Viện -> ưu tiên cứu P0 trước theo đúng thứ tự (`MedFlow P0` & `ELT dọn rác` -> `VAM deploy` -> `S16 đóng 5 ca POV`), mỗi app xuất Super-Prompt Tổng Kiến Trúc cô lập chia đợt nhỏ rồi thi công dần qua Antigravity!",
          "C. Xóa cả 4 App làm lại từ đầu",
          "D. Không đụng vào App cũ nữa"
        ],
        "ans": 1,
        "explain": "Trị P0 trước, làm dứt điểm từng App cô lập theo từng đợt nhỏ có Rollback là chiến thuật an toàn và hiệu quả nhất!"
      },
      {
        "q": "Khi đọc được 1 mẹo công nghệ hay trên mạng vào năm 2027–2028, bạn dùng công cụ nào ngay trên Học Viện để không bị cuốn theo FOMO và giữ kiến thức luôn mới?",
        "options": [
          "A. Tin ngay và cài luôn lên laptop",
          "B. Bấm nút `🔬` (Phòng Thẩm Định Ý Tưởng Mạng) để AI Double-Check 4 lăng kính theo đúng cấu hình 12GB/2GB RAM -> Gộp/Thay mới kiến thức (có lịch sử hoàn tác) hoặc cất vào Kho Chống FOMO!",
          "C. Bỏ qua mọi công nghệ mới",
          "D. Hỏi ngẫu nhiên trên mạng xã hội"
        ],
        "ans": 1,
        "explain": "Học Viện không phải sách in chết — nó là Hệ Điều Hành Tri Thức Sống tự tiến hóa cùng bạn suốt nhiều năm tới!"
      }
    ]
  }
});
