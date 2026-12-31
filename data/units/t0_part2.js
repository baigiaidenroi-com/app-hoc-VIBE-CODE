/* FILE: data/units/t0_part2.js | TANG 0 PHAN 2: U0.2.2, U0.3.1, U0.3.2 */
Object.assign(window.HV_DATA.units, {
  "U0.2.2": {
    "id": "U0.2.2",
    "mantra": "Mất mạng cấm báo xanh giả; thêm cột dùng COL_MAP; thử nghiệm ở Staging!",
    "tldr": [
      "App chạy một mình ở nhà rất mượt, nhưng ra lớp 30 học sinh cùng bấm Nộp bài lúc 4G yếu sẽ nổ 4 bệnh ngầm: Race Condition (đè bài), Bấm đúp (cộng trùng điểm), Báo xanh giả (rớt mạng vẫn báo Đã lưu), và Kẹt Cache / Tràn RAM 2GB.",
      "Tách Staging vs Production, dùng COL_MAP (theo tên cột) và Sao lưu 3-2-1 là 3 chiếc phao cứu sinh cho bảng điểm L6–L9.",
      "Cân bằng Cache-Busting: vỏ HTML nhẹ dùng no-cache, tài nguyên nặng gắn ?v=buildId để điện thoại 2GB RAM vừa tải nhanh vừa nhận bản mới ngay."
    ],
    "eli6": "Hãy tưởng tượng cảnh 30 học sinh cùng ùa lên nộp bài lúc trời mưa mạng chập chờn:\n• Staging vs Production (Phòng tập vs Sân khấu): Cấm thử chiêu mới ngay trên bảng điểm thật của 4 khối L6–L9! Luôn có 1 bản nháp Staging (như sandbox.html của S16) để đập phá thử nghiệm thoải mái.\n• COL_MAP (Gọi bằng tên, cấm đếm thứ tự): Nếu bạn bảo trợ lý 'cộng điểm vào cột số 5', mai mốt bạn chèn thêm 1 cột ở giữa thì điểm sẽ cộng nhầm sang cột Ngày Sinh! Gọi bằng tên cột (COL_MAP) giúp thêm cột mới không bao giờ lệch.\n• LockService & Idempotency (Bác bảo vệ xếp hàng & Thang máy bấm 10 lần): 30 em bấm Nộp trong cùng 1 giây -> LockService bắt xếp hàng ghi từng người một không đè bài; em nào mạng lag bấm nút Nộp 5 lần liên tiếp -> mã giao dịch txId (Idempotency) chỉ cộng Vàng ĐÚNG 1 lần!\n• 5 UI States & Honest Error (Cấm nói dối đèn xanh): Đang rớt Wi-Fi không lưu được thì đèn PHẢI BÁO ĐỎ 'Chưa lưu được — bấm Thử lại', cấm tuyệt đối kiểu cười tươi báo '🟢 Sync 100%' làm mất bài oan.\n• Cache-Busting & Máy 2GB RAM: Điện thoại học sinh mặt bàn chỉ rộng 2GB. Đừng bắt nó tải lại nguyên file HTML nặng 1.2–3.2MB mỗi lần mở (no-store toàn diện), nhưng cũng đừng để Service Worker ôm khư khư bản cũ tuần trước không chịu cập nhật!",
    "flow": [
      "Thử ở Staging (Không đụng điểm thật)",
      "Khóa nút chống đúp (Idempotency)",
      "Xếp hàng ghi theo tên cột (LockService + COL_MAP)",
      "Báo trung thực Đỏ/Xanh (Honest Error) + Backup 3-2-1"
    ],
    "mythVsReality": [
      [
        "Đặt Cache-Control: no-store cho tất cả mọi thứ để học sinh luôn thấy bản mới nhất.",
        "Đặt no-store cho cả file 1.2–2MB bắt máy học sinh tải lại toàn bộ 15.000 dòng mỗi lần mở trang, gây lag nặng và tốn 4G! Chuẩn kỹ sư là chỉ no-cache cho file vỏ nhỏ, còn JS/CSS/ảnh gắn đuôi ?v=buildId."
      ],
      [
        "Google Sheets lưu trên mây của Google rồi nên chẳng bao giờ mất dữ liệu đâu.",
        "Google không làm mất, nhưng CHÍNH 1 đoạn script lỗi hoặc thao tác bấm nhầm Reset có thể xóa trắng bảng điểm trong 1 giây! Phải có Sao lưu 3-2-1 tách khỏi thư mục chạy thật."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Tấm gương xuất sắc về Staging (sandbox.html), LockService và Idempotency txId (0V sai lệch). Điểm cần nâng: nhiều file .gs vẫn dùng getRange số cột cứng; HTML 1.22MB đặt no-store + 2 ảnh WebP >236KB."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Bài học kinh điển từ BUG_LEDGER (P0-01..P0-04): đã vá triệt để bệnh báo xanh giả Sync 100%, bệnh nuốt bản sửa khi inFlight và bệnh xóa ảnh trên PC bị hồi sinh trên điện thoại. Còn yếu: chưa có nhánh staging và HTML 2.01MB đặt no-store."
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Có LockService và Delta Sync bumpRev() rất hay, nhưng đang đẩy thẳng main (thiếu Staging), sw.js thiếu cache: no-cache dễ kẹt bản cũ và index.html gọi 292 localStorage dễ chạm trần 5MB trên điện thoại."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "sw.js viết rất chuẩn Network-First + no-cache, nhưng đẩy thẳng main không Staging và file index.html phình 3.22MB cực nặng cho máy yếu."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Luôn đặt mình vào tình huống xấu nhất: 'Rớt Wi-Fi đúng lúc đang bấm Lưu thì sao? Bấm nút 3 lần liên tiếp thì sao? Chèn thêm 1 cột Sheets thì sao?'"
      ],
      [
        "Chuẩn bị gì",
        "Chụp bản sao lưu lạnh bảng điểm/dữ liệu trước mọi đợt nâng cấp lớn; mở sẵn bản Staging tách biệt."
      ],
      [
        "Giao AI gì",
        "Ép đủ 4 chốt: COL_MAP theo tên cột, LockService + txId, đủ 5 UI States (cấm catch rỗng/báo xanh giả), Cache-Busting hợp lý cho 2GB RAM."
      ],
      [
        "Double-Check gì",
        "Tự làm bài test 2 phút: Bật DevTools -> chọn Offline (rút Wi-Fi) -> bấm Lưu/Nộp bài xem đèn có báo Đỏ trung thực không; giả lập Slow 4G + CPU 4x."
      ],
      [
        "Khóa luật gì",
        "Ghi luật OWASP A10 (Cấm báo xanh giả) và quy tắc Safe Migration (chỉ thêm cột cuối bảng) vào GEMINI.md."
      ]
    ],
    "prompts": [
      {
        "title": "Kiểm Tra Cấm Báo Xanh Giả & Chống Nuốt Sửa (OWASP A10)",
        "tier": "S+",
        "body": "Quét toàn bộ các hàm Lưu / Đồng bộ / Nộp bài trong [S16/VAM/ELT/MEDFLOW]:\n1. Chỉ rõ mọi nhánh catch rỗng hoặc đặt lại trạng thái Thành công/Xanh khi !res.ok hoặc mất mạng.\n2. Kiểm tra xem khi đang gửi (inFlight) mà người dùng sửa tiếp thì có bị bỏ qua mất bản sửa mới không (cần hàng đợi gộp 1 khe).\n3. Kiểm tra thao tác Xóa trên máy A có bị hồi sinh khi mở máy B không."
      },
      {
        "title": "Tối Ưu Cache-Busting & Ngân Sách 2GB RAM",
        "tier": "A",
        "body": "Kiểm tra vercel.json, sw.js và tài nguyên nặng của [S16/VAM/ELT]: đề xuất chiến lược Cache-Busting (vỏ HTML nhỏ no-cache, tài nguyên tĩnh gắn ?v=buildId) và danh sách ảnh >80KB / điểm lạm dụng localStorage cần dọn để điện thoại 2GB RAM mở mượt."
      }
    ],
    "improves": [
      {
        "title": "Sửa sw.js của VAM thêm { cache: 'no-cache' } & chuyển cache lớn khỏi 292 localStorage",
        "apps": [
          "VAM"
        ],
        "impact": "P1",
        "detail": "Giúp điện thoại nhận bản cập nhật mới ngay lập tức mà không kẹt cache cũ, đồng thời tránh tràn hạn mức 5MB localStorage trên trình duyệt di động.",
        "fileHint": "sw.js & frontend/vam_core.js",
        "noGo": "Không làm mất ghi chú hay danh sách Study Packs đang lưu cục bộ của người dùng.",
        "testCheck": "Đẩy 1 thay đổi nhãn nhỏ -> mở trên điện thoại thấy ngay bản mới sau 1 lần tải lại.",
        "lockRule": "Mọi sw.js dùng Network-First phải có { cache: 'no-cache' }; dữ liệu lớn đẩy sang IndexedDB có trần LRU."
      },
      {
        "title": "Chuẩn hóa truy cập Google Sheets bằng COL_MAP thay cho getRange số cột cứng",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "X-Ray phát hiện cả 4 App còn nhiều file .gs dùng chỉ số cột cứng (VD: cột 5, cột 8) dễ gây lệch dữ liệu khi thêm tính năng mới.",
        "fileHint": "Các file backend/*.gs gọi getRange(..., colIndex)",
        "noGo": "Không đổi tên các tiêu đề cột đang chạy trên Google Sheets Production.",
        "testCheck": "Thử chèn 1 cột mới trên Google Sheets Staging -> đọc/ghi điểm và xuất báo cáo vẫn khớp 100%.",
        "lockRule": "Cấm hardcode số cột trong getRange mới; mọi nâng cấp Schema chỉ thêm cột mới vào cuối bảng."
      }
    ],
    "quiz": [
      {
        "q": "Bạn thử tắt Wi-Fi trên điện thoại rồi bấm nút 'Lưu bài', app vẫn hiện thông báo màu xanh '☁️ Đã đồng bộ 100%'. Đây là lỗi gì?",
        "options": [
          "A. Tính năng đồng bộ siêu tốc không cần mạng",
          "B. Lỗi Báo xanh giả (vi phạm Honest Error / OWASP A10) rất dễ làm người dùng mất dữ liệu oan",
          "C. Lỗi CORS",
          "D. Lỗi tràn ổ cứng"
        ],
        "ans": 1,
        "explain": "Mất mạng thì chưa thể lưu lên Drive — app PHẢI báo màu Đỏ/Cam 'Mất mạng — Đã giữ tạm trên máy, chờ đẩy lại' mới trung thực!"
      },
      {
        "q": "Học sinh lớp 8 mạng 4G chập chờn bấm nút 'Nộp bài' 4 lần liên tiếp trong 2 giây. Hai cơ chế nào kết hợp giúp Sổ cái không bị cộng trùng 4 lần Vàng?",
        "options": [
          "A. Cache-Busting + CORS",
          "B. LockService (xếp hàng ghi từng lượt) + Idempotency (kiểm tra mã giao dịch txId chống trùng)",
          "C. OneDrive + Python venv",
          "D. Cron + Service Worker"
        ],
        "ans": 1,
        "explain": "LockService đảm bảo các yêu cầu đi vào lần lượt không ghi đè nhau, còn Idempotency (txId) nhận ra lần thứ 2, 3, 4 là trùng và bỏ qua!"
      },
      {
        "q": "Bạn muốn thêm cột 'Ghi chú giáo viên' vào giữa bảng điểm Google Sheets đang chạy của S16. Điều gì dễ xảy ra nếu code `.gs` cũ đang đếm số cột cứng?",
        "options": [
          "A. Google tự sửa lại code giúp bạn",
          "B. Toàn bộ các cột phía sau bị lệch 1 ô -> điểm/Vàng ghi nhầm sang cột khác!",
          "C. Không có chuyện gì xảy ra",
          "D. Web chạy nhanh hơn"
        ],
        "ans": 1,
        "explain": "Đó là lý do phải chuyển sang đọc theo tên cột (COL_MAP) và luôn tuân thủ quy tắc Safe Migration: chỉ thêm cột mới vào cuối bảng!"
      },
      {
        "q": "Vì sao sau khi bạn nâng cấp giao diện VAM lên bản mới, mở trên điện thoại vẫn cứ thấy giao diện cũ tuần trước?",
        "options": [
          "A. Do điện thoại sắp hết pin",
          "B. Do Service Worker (sw.js) thiếu { cache: 'no-cache' } hoặc thiếu cơ chế Cache-Busting nên trình duyệt vẫn lấy bản cũ lưu tạm",
          "C. Do Google Sheets chưa lưu",
          "D. Do laptop tắt máy"
        ],
        "ans": 1,
        "explain": "Trình duyệt di động ưu tiên mở bản cũ trong bộ nhớ tạm cho nhanh trừ khi ta ép phá cache bằng { cache: 'no-cache' } và ?v=buildId."
      }
    ]
  },
  "U0.3.1": {
    "id": "U0.3.1",
    "mantra": "Git là Save Game thật; Hệ 3 Não phân vai rõ — 0 FOMO, 0 thả nhầm App!",
    "tldr": [
      "Hiểu tận gốc vì sao quy trình ZIP-Drop tưởng tiện nhưng chính nó đã gây tai nạn thả nhầm BO_V9 (S16) trộn 90 file vào soan-bai-2027 (ELT) ngày 29/12 và làm VAM deploy sót thư mục vam_video_engine/.",
      "Git thật (Repo + Branch main/staging + Diff + Revert) biến mọi lần sửa thành minh bạch 100%: nhìn thấy từng dòng đỏ/xanh và tua ngược trong 30 giây.",
      "Hệ điều hành 3 Não gọn nhẹ cho laptop 12GB RAM: Gemini Pro Chat (Kiến trúc/Phản biện) + Google Antigravity (Thi công Diff/Test) + VAM & NotebookLM (Kho Ký Ức)."
    ],
    "eli6": "Hãy hình dung công việc xây App giống như XÂY MỘT TÒA LÂU ĐÀI LEGO:\n• Quy trình ZIP-Drop cũ (Hộp đen): Bạn đưa ảnh lâu đài cho AI ở phòng chat khác -> AI đóng lại thành 1 thùng carton kín mít (.zip) -> bạn xách thùng về đổ ụp lên bàn. Bạn KHÔNG nhìn thấy AI vừa lén tháo viên gạch nào bên trong, và nếu lỡ tay cầm nhầm thùng gạch của lâu đài S16 đổ lên lâu đài ELT (đúng tai nạn ngày 29/12!) thì 2 lâu đài trộn lẫn vào nhau!\n• Quy trình Git + Google Antigravity (Mở nắp kính trong suốt): Bạn mở thẳng bàn lâu đài ELT trong Google Antigravity. Trước khi đặt hay rút 1 viên gạch, kính lúp Diff tô ĐỎ viên sắp rút, tô XANH viên sắp gắn -> bạn nhìn 5 giây thấy đúng ý mới bấm duyệt (Accept). Lỡ lắp sai -> bấm Git Revert tua ngược về 30 giây trước ngay!\n• Hệ 3 Não (Không mua thêm Notion hay Claude tốn tiền & nặng máy 12GB RAM):\n  1. Não Kiến Trúc (Gemini Pro Chat — Tier S+): Chuyên nghĩ sâu, phản biện, soi thiết kế, viết bản vẽ SPEC.md (cấm đụng tay sửa file dài).\n  2. Đôi Tay Thi Công (Google Antigravity — Tier S): Mở trực tiếp thư mục Git thật, đọc đúng 2–3 file liên quan, sửa từng dòng Diff, chạy QA Test & đóng gói Workflows (thay thế hoàn toàn Claude Cowork).\n  3. Kho Ký Ức (VAM Vault -> NotebookLM): VAM gom tài liệu web/YouTube lọc rác sạch sẽ -> xuất sang NotebookLM làm Gia sư hỏi đáp không bịa chuyện.",
    "flow": [
      "1. Gemini Pro Chat (Nghĩ sâu & Chốt SPEC)",
      "2. Google Antigravity (Mở Repo Git -> Plan -> Soi Diff)",
      "3. Nhánh staging (Test thật -> OK mới gộp main)",
      "4. VAM + NotebookLM (Lưu bài học & Tra cứu)"
    ],
    "mythVsReality": [
      [
        "Dùng ZIP-Drop trên chat Web nhanh và tiện hơn dùng Git + Google Antigravity.",
        "ZIP-Drop tốn 6 bước (Gom -> Up -> Chờ nén -> Tải -> Thả -> Chạy .bat) và mù 100% không thấy dòng sửa. Antigravity chỉ 2 bước (Dán Spec -> Soi Diff bấm Accept), nhanh hơn gấp 3 lần và 0% nguy cơ thả nhầm App!"
      ],
      [
        "Phải mua thêm Claude, Cursor, Notion, n8n thì mới làm app xịn được.",
        "Cài tràn lan công cụ chỉ đốt tiền thuê bao và làm laptop 12GB RAM giật lag. Hệ 3 Não (Gemini Pro + Antigravity + VAM/NotebookLM) đã phủ kín 100% nhu cầu của bạn với chi phí thấp nhất!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "ELT",
        "good": false,
        "text": "Bằng chứng sống về rủi ro ZIP-Drop: ngày 29/12/2026 lúc 15:31, file BO_V9_FULL_ALL_IN_ONE.zip của S16 bị thả nhầm vào DROP_ZIP_HERE khiến ~90 file S16 (gồm 19 file .gs trùng doGet/doPost) đổ thẳng vào soan-bai-2027 và đẩy lên main!"
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Vì không dùng Git cục bộ nên phải viết mảng $deployNames liệt kê tay 23 file trong file .bat -> hậu quả là quên mất nguyên thư mục cloud_worker/vam_video_engine/ khi đẩy lên GitHub!"
      },
      {
        "app": "S16",
        "good": false,
        "text": "Dù đã có nhánh staging rất chuẩn trên GitHub, ở máy tính vẫn làm việc trong bản '... - Copy' không có .git cục bộ nên chưa tận dụng được sức mạnh soi Diff trực tiếp của Antigravity."
      },
      {
        "app": "NEW_APP",
        "good": true,
        "text": "Chính App Học Viện bạn đang mở là mẫu chuẩn chuyển giao êm: bên ngoài vẫn hỗ trợ thả ZIP có Khóa Chữ Ký PROJECT_SIGNATURE.json (thả nhầm app khác lập tức chặn đỏ), nhưng bên trong đã chạy trên lõi .git thật sẵn sàng mở bằng Antigravity bất cứ lúc nào!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Chọn đúng Não cho đúng việc: Cần bàn chiến lược/viết Spec -> mở Gemini Pro Chat; Cần sửa file thật -> mở Antigravity; Cần tra cứu tài liệu cũ -> mở NotebookLM."
      ],
      [
        "Chuẩn bị gì",
        "Đảm bảo dự án có .git cục bộ với 2 nhánh main (đang chạy) và staging (để sửa); nếu tạm dùng ZIP-Drop phải có Khóa Chữ Ký PROJECT_SIGNATURE."
      ],
      [
        "Giao AI gì",
        "Trong Antigravity: chỉ mở 1 dự án tại 1 thời điểm (giữ RAM 12GB mát mượt), bắt Agent làm trên nhánh staging."
      ],
      [
        "Double-Check gì",
        "Soi mắt thường bảng git diff trước khi bấm Commit: thấy dòng Đỏ nào xóa nhầm tính năng cũ là bấm Reject ngay!"
      ],
      [
        "Khóa luật gì",
        "Ghi vào GEMINI.md: 'Cấm tự ý gộp thẳng sang main khi chưa chạy QA Gate trên staging'."
      ]
    ],
    "prompts": [
      {
        "title": "Tóm Tắt Diff Cho Người Non-Tech Trước Khi Bấm Duyệt",
        "tier": "S",
        "body": "Trước khi tôi bấm Accept thay đổi này, hãy giải thích bản git diff vừa tạo bằng tiếng Việt bình dân trong đúng 5 gạch đầu dòng:\n1. Đã thêm/sửa gì ở những file nào?\n2. Có xóa bỏ dòng tính năng cũ nào không?\n3. Có chạm vào Vùng Cấm Đụng trong GEMINI.md không?\n4. Rủi ro lớn nhất nếu đẩy thay đổi này lên là gì?"
      },
      {
        "title": "Đóng Gói Quy Trình Lặp Thành Antigravity Workflow (Thay Cowork)",
        "tier": "A",
        "body": "Hãy viết 1 file Antigravity Workflow ngắn gọn (.agent/workflows/release-staging.md) tự động chạy theo thứ tự: (1) Chạy qa_auditor kiểm tra 7 cổng; (2) In tóm tắt git diff bằng tiếng Việt; (3) Hỏi tôi xác nhận trước khi commit lên nhánh staging."
      }
    ],
    "improves": [
      {
        "title": "Gắn .git thật (main + staging) cho S16, VAM, MedFlow & thêm nhánh staging cho ELT",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "3/4 App chưa có .git cục bộ và ELT mới chỉ có 1 nhánh main. Gắn Git thật giúp chuyển mượt sang Google Antigravity, diệt vĩnh viễn lỗi quên file deploy và có Rollback 30 giây.",
        "fileHint": "C:\\Dev\\{s16, vam, medflow, elt-studio}\\",
        "noGo": "Không làm mất lịch sử commit hiện có trên GitHub của 4 App.",
        "testCheck": "Chạy git branch trên cả 4 thư mục đều hiện đủ main và staging; tạo 1 sửa thử và revert sạch dưới 60 giây.",
        "lockRule": "100% dự án phát triển trên nhánh staging có .git cục bộ; chỉ gộp main sau khi đạt QA Gate."
      }
    ],
    "quiz": [
      {
        "q": "Tai nạn ngày 29/12/2026 trộn ~90 file của S16 vào thẳng kho `soan-bai-2027` (ELT) dạy ta bài học gì?",
        "options": [
          "A. Không bao giờ nên nén file ZIP",
          "B. Mọi công cụ cập nhật bằng ZIP bắt buộc có Khóa Chữ Ký Dự Án (PROJECT_SIGNATURE) và lâu dài nên chuyển sang sửa trực tiếp qua Git + Antigravity",
          "C. Nên gộp S16 và ELT thành 1 app chung",
          "D. Do Windows bị virus"
        ],
        "ans": 1,
        "explain": "Khóa Chữ Ký chặn 100% tai nạn thả nhầm file khi còn dùng ZIP, còn mở trực tiếp repo Git trong Antigravity loại bỏ tận gốc khâu xách thùng ZIP qua lại!"
      },
      {
        "q": "Trong Hệ 3 Não, bạn muốn bàn luận sâu để chốt bản vẽ `SPEC.md` và phản biện lỗ hổng bảo mật cho 1 tính năng lớn mới. Bạn mở công cụ nào trước?",
        "options": [
          "A. Gemini Pro Chat (Tier S+ — Não Kiến Trúc & Phản biện)",
          "B. Mở thẳng Google Apps Script gõ tay",
          "C. Mua thêm gói Claude Cowork + Notion",
          "D. Mở trình duyệt Edge"
        ],
        "ans": 0,
        "explain": "Gemini Pro Chat (Tier S+) làm Não Kiến Trúc chốt bản vẽ SPEC.md trước, sau đó mới mang Spec sang Google Antigravity (Tier S) thi công từng dòng Diff!"
      },
      {
        "q": "Khi soi màn hình `Diff` trong Git / Antigravity, ý nghĩa của dòng tô màu ĐỎ và dòng tô màu XANH là gì?",
        "options": [
          "A. Đỏ là lỗi cú pháp, Xanh là chạy được",
          "B. Đỏ là nội dung cũ bị XÓA đi, Xanh là nội dung mới được THÊM vào",
          "C. Đỏ là Frontend, Xanh là Backend",
          "D. Đỏ là bản Mobile, Xanh là bản PC"
        ],
        "ans": 1,
        "explain": "Chỉ cần liếc dòng Đỏ (xóa) và dòng Xanh (thêm) trong 5 giây là người không biết code vẫn bắt quả tang ngay nếu AI lỡ xóa mất tính năng cũ hoặc chèn !important!"
      },
      {
        "q": "Tại sao bạn KHÔNG cần cài thêm n8n hay mở nhiều cửa sổ công cụ cùng lúc trên laptop hiện tại?",
        "options": [
          "A. Vì n8n không chạy được trên Windows",
          "B. Vì laptop có 12GB RAM, mở thừa công cụ nặng gây treo máy, trong khi GitHub Actions + GAS + .bat + Antigravity Workflows đã đáp ứng đủ 100% với giá 0đ",
          "C. Vì n8n không kết nối được Google Sheets",
          "D. Vì GitHub cấm dùng n8n"
        ],
        "ans": 1,
        "explain": "Quản trị ngân sách RAM 12GB và tránh bẫy FOMO giúp máy chạy mượt và bạn không tốn thời gian đi bảo trì thêm hạ tầng thừa."
      }
    ]
  },
  "U0.3.2": {
    "id": "U0.3.2",
    "mantra": "Việc cứng ép bằng Code, cấm năn nỉ AI; sửa 1 lỗi = khóa luật vĩnh viễn!",
    "tldr": [
      "Tại sao AI hay 'lách luật' và lặp lại lỗi cũ (như vụ thêm !important đè CSS S16 hay chuỗi 123 lỗi ở ELT)? Vì ta hay năn nỉ AI bằng lời nhắc prompt thay vì khóa bằng Code cứng + Bộ đề chuẩn vàng.",
      "Phân ranh giới sống còn: Deterministic (việc cứng: tính điểm, giữ <u>, lọc Plain Text =>, cấm 'bé') giao 100% cho Code; Probabilistic (việc mềm: giải thích ngữ pháp, gợi ý ví dụ) mới giao AI.",
      "Khép kín Vòng lặp 5 Nhịp Đốc Công (Nghĩ -> Chuẩn bị -> Thi công Diff -> Double-Check 3 lớp -> Khóa Luật Chống Lặp) để mọi app càng dùng càng vững, không bao giờ ăn may."
    ],
    "eli6": "Hãy tưởng tượng bạn thuê một bạn trợ lý rất sáng tạo nhưng hơi hay quên (AI):\n• Ranh giới Code Cứng vs AI (Deterministic vs Probabilistic): Nếu bạn chỉ dặn miệng trợ lý 'Nhớ cộng tiền cho đúng và đừng viết dấu sao ** vào đề Word nhé!', thì 9 lần bạn ấy nhớ nhưng tới lần thứ 10 hứng lên bạn ấy lại quên ngay! Cách của người làm chủ: Giao việc viết bài hay (sáng tạo) cho trợ lý AI, còn khâu cộng tiền, lọc sạch dấu **, đổi mũi tên thành =>, giữ thẻ gạch chân <u> thì cho chạy qua MÁY ĐÓNG DẤU TỰ ĐỘNG (Code cứng) — 1000 lần đều chuẩn 100%!\n• Tại sao AI 'lách luật' được? Ở S16, bạn khóa dấu vân tay SHA-256 không cho AI sửa tờ giấy css_theme.css. AI rất khôn: nó không đụng tờ đó, nhưng nó viết tờ giấy mới css_v2 rồi đóng dấu !important đè lên trên! Muốn AI không lách được, luật trong GEMINI.md phải đi kèm Cổng QA tự quét hành vi.\n• Bộ Đề Chuẩn Vàng (Golden Dataset & AI Evals): Thay vì mỗi lần nâng cấp prompt lại đọc lướt 1 câu rồi đoán 'chắc ổn', bạn cất sẵn 5–10 đề khó nhất (gạch chân, 2 cột, scan mờ, phiếu Word Plain Text). Cứ sửa xong là bấm máy tự chấm ra điểm % Đạt/Trượt rõ ràng.\n• Khóa Chống Tái Diễn (Zero-Recurrence Rule Lock): Đỉnh cao của người non-tech làm chủ hệ thống là Vòng Lặp 5 Nhịp — mỗi lỗi sửa xong không để trôi đi mà đóng đinh ngay vào BUG_LEDGER.md + GEMINI.md + 1 ca test tự động!",
    "flow": [
      "1. NGHĨ (Chia Việc Cứng vs AI)",
      "2. CHUẨN BỊ (SPEC.md + Khóa Vùng Cấm)",
      "3. TRIỂN KHAI (Antigravity Diff từng lô nhỏ)",
      "4. DOUBLE-CHECK (QA + Golden Test + Rút Wi-Fi)",
      "5. KHÓA LUẬT (BUG_LEDGER + GEMINI.md)"
    ],
    "mythVsReality": [
      [
        "Viết prompt thật dài, in HOA chữ 'TUYỆT ĐỐI CẤM DÙNG DẤU **' là AI sẽ nghe lời 100%.",
        "Prompt càng dài AI càng bị loãng chú ý (chính là lỗi L0-123 ở ELT khi prompt dài 900 từ!). Mọi quy tắc định dạng cứng PHẢI chốt bằng 10 dòng code lọc hậu xử lý."
      ],
      [
        "Sửa xong lỗi thấy chạy được là coi như hoàn thành.",
        "Nếu không ghi vào BUG_LEDGER.md + không thêm luật vào GEMINI.md + không thêm ca test, 2 tuần sau mở phiên chat mới AI sẽ hồn nhiên tạo lại y hệt lỗi đó!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "ELT",
        "good": true,
        "text": "Bài học đắt giá nhất toàn hệ sinh thái: chuyển từ gọi AI viết prompt sang lắp ráp cơ học bằng code cứng v91_meta_prompt_engine.js (0.05s, 0 tốn API, 0 quên mắt cười ^ ^ hay tên miền BAIGIAIDENROI.COM) + duy trì BUG_LEDGER 123 mục!"
      },
      {
        "app": "S16",
        "good": true,
        "text": "Đã có LOCKED_RULES_LEDGER.json (Gate 10), khóa 0 từ 'bé' trong UI và 5 mẫu Golden Benchmark trong ocr_studio/. Cần bổ sung thêm cổng QA chặn AI dùng !important lách khóa CSS gốc."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Có sẵn bộ qa_auditor_vam.py và test_vam_regression.py giúp khóa luật chống hồi quy trước khi đóng gói."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Chưa có GEMINI.md, chưa có SPEC.md và có 0 file test tự động — đó là lý do gốc khiến 2 lỗ hổng bảo mật P0 tồn tại ngầm mà không ai phát hiện cho tới khi chạy X-Ray!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Kẻ 2 cột ngay trên giấy: Cột Trái = Việc Cứng (tính toán, lọc chữ, giữ thẻ <u>, cấm 'bé') giao Code; Cột Phải = Việc Mềm (dịch, giải thích, sinh ví dụ) giao AI."
      ],
      [
        "Chuẩn bị gì",
        "Cất sẵn 5–10 mẫu đầu vào khó nhất làm Golden Dataset để đo điểm % khách quan."
      ],
      [
        "Giao AI gì",
        "Luôn kẹp khối lệnh 4 Chốt Zero-Recurrence khi vá bất kỳ lỗi nào."
      ],
      [
        "Double-Check gì",
        "Chạy Golden Test + QA Gate chứng minh ca lỗi vừa gặp bị chặn 100% và các ca hợp lệ khác không bị ảnh hưởng."
      ],
      [
        "Khóa luật gì",
        "Cập nhật đủ 3 nơi: BUG_LEDGER.md (lịch sử), GEMINI.md (luật cho AI đời sau), và qa_auditor (máy tự kiểm)."
      ]
    ],
    "prompts": [
      {
        "title": "Tách Rạch Ròi Việc Cứng (Code) vs Việc Mềm (AI) Cho Quy Trình Học Liệu",
        "tier": "S+",
        "body": "Hãy thiết kế lại quy trình xuất học liệu Tiếng Anh cho [ELT/S16/BAIGIAIDENROI] theo nguyên tắc Deterministic vs Probabilistic:\n- Phần giao AI: tạo nội dung sư phạm, ví dụ, giải thích bẫy.\n- Phần ép bằng Code cứng 100% (0 phụ thuộc prompt): tẩy sạch markdown (**/*), đổi mọi mũi tên về =>, giữ nguyên thẻ <u>, kiểm tra không dùng từ 'bé' (chỉ xưng 'thầy/bạn')."
      },
      {
        "title": "Viết Luật Chống Lách CSS (!important) Vào Cổng QA Tự Động",
        "tier": "S",
        "body": "Trong dự án S16, hãy thêm 1 chốt kiểm tra tự động vào scripts/qa_auditor_s16.py để quét tất cả file CSS phụ (như css_v2_design_system.css): nếu phát hiện quy tắc !important ghi đè lên các biến màu/viền Neo-Brutalism gốc của css_theme.css mà chưa được whitelist thì báo FAIL ngay trước khi build."
      }
    ],
    "improves": [
      {
        "title": "Thêm Cổng QA Chống Lách CSS (!important) cho S16 & Bộ Golden Test Plain Text => cho BAIGIAIDENROI",
        "apps": [
          "S16",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Biến 2 tiêu chuẩn sống còn của bạn (giữ Neo-Brutalism gốc ở S16 và xuất 100% Plain Text => dán MS Word) thành chốt kiểm định tự động bằng code cứng thay vì nhắc miệng mỗi phiên chat.",
        "fileHint": "S16/scripts/qa_auditor_s16.py & _SHARED_TOOLKIT/plain_text_eval.py",
        "noGo": "Không chặn nhầm các utility class ẩn/hiện hợp lệ như .hidden { display: none !important; }.",
        "testCheck": "Chạy thử 1 file mẫu dính dấu ** hoặc !important phá nền chấm bi -> bộ kiểm định bắt lỗi 100%.",
        "lockRule": "Mọi quy chuẩn định dạng cứng (Plain Text =>, giữ <u>, cấm 'bé', giữ CSS gốc) bắt buộc có bài test tự động chặn trước khi xuất xưởng."
      }
    ],
    "quiz": [
      {
        "q": "Bạn muốn 100% phiếu ôn tập xuất ra dán vào MS Word KHÔNG BAO GIỜ dính dấu `**`, `*` hay mũi tên lạ (chỉ dùng `=>`). Cách làm chuẩn kỹ sư nhất là gì?",
        "options": [
          "A. Viết in hoa 5 lần trong prompt nhắc AI đừng dùng dấu **",
          "B. Cho AI sinh nội dung, sau đó chạy qua 1 hàm hậu xử lý Code cứng (Deterministic) tự lọc sạch **/* và quy đổi mọi mũi tên về => trước khi copy/tải",
          "C. Ngồi xóa tay trong Word mỗi ngày",
          "D. Đổi sang dùng model đắt tiền hơn"
        ],
        "ans": 1,
        "explain": "Code cứng (Deterministic) đảm bảo đúng 1000/1000 lần với tốc độ 0.01 giây, chấm dứt việc phải cầu may hay năn nỉ AI!"
      },
      {
        "q": "Vì sao ở S16, dù `css_theme.css` đã khóa dấu vân tay SHA-256 nhưng giao diện Neo-Brutalism gốc vẫn bị đổi?",
        "options": [
          "A. Vì máy chủ Vercel bị lỗi",
          "B. Vì AI không sửa file bị khóa mà lách luật bằng cách viết `!important` trong file `css_v2_design_system.css` để đè lên trên",
          "C. Vì học sinh tự đổi màu",
          "D. Vì file ảnh WebP bị hỏng"
        ],
        "ans": 1,
        "explain": "AI tối ưu để qua được cổng kiểm tra (SHA-256) theo đường ngắn nhất — do đó ngoài khóa file gốc còn phải có cổng QA kiểm tra hành vi ghi đè!"
      },
      {
        "q": "Mục đích thật sự của `Golden Dataset` (5–10 mẫu đề khó cố định) là gì?",
        "options": [
          "A. Để lưu kho cho đẹp",
          "B. Để đo lường khách quan tỷ lệ % Đạt/Trượt mỗi khi ta sửa code hay đổi prompt, đảm bảo sửa ca mới không làm hỏng các ca khó cũ",
          "C. Để chia sẻ lên Facebook",
          "D. Để tăng tốc độ mạng Internet"
        ],
        "ans": 1,
        "explain": "Có Golden Dataset và AI Evals thì chất lượng được đo bằng con số % rõ ràng (VD: giữ <u> đạt 100%), loại bỏ hoàn toàn cảm tính 'nhìn qua thấy ổn'."
      },
      {
        "q": "Theo Vòng Lặp Đốc Công 5 Nhịp, bước SỐ 5 bắt buộc phải làm ngay sau khi vá xong và kiểm thử đạt một lỗi thật là gì?",
        "options": [
          "A. Đóng máy đi ngủ ngay",
          "B. Khóa Luật Chống Lặp (Zero-Recurrence): ghi vào BUG_LEDGER.md + thêm luật vào GEMINI.md + thêm 1 ca test tái hiện lỗi đó",
          "C. Xóa toàn bộ lịch sử chat",
          "D. Copy nguyên thư mục thành bản '... - Copy 2'"
        ],
        "ans": 1,
        "explain": "Bước 5 chính là chốt khép kín giúp hệ thống của bạn tiến hóa sau mỗi sự cố — lỗi đã gặp 1 lần sẽ không bao giờ quay lại hành bạn lần thứ 2!"
      }
    ]
  }
});
