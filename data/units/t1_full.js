/* FILE: data/units/t1_full.js | TANG 1 FULL: U1.1.1, U1.1.2, U1.2.1, U1.2.2 */
Object.assign(window.HV_DATA.units, {
  "U1.1.1": {
    "id": "U1.1.1",
    "mantra": "Mọi dự án về 1 nhà C:\\Dev\\ không dấu, ngoài OneDrive — có bản bảo hiểm 3-2-1 trước khi đụng tay!",
    "tldr": [
      "Để mã nguồn trong Downloads\\ hay OneDrive giống xây nhà trên bãi cát: dễ xóa nhầm khi dọn tải về, bị OneDrive Sync Lock giằng file và Windows Defender quét làm giật laptop 12GB RAM.",
      "Quy hoạch toàn bộ về 1 gốc duy nhất C:\\Dev\\ (tên ngắn không dấu, bỏ hẳn bản '... - Copy') giúp Antigravity và Git hoạt động mượt gấp 3 lần.",
      "Luôn chốt bản sao lưu lạnh 3-2-1 (bảng điểm L6–L9 S16 + kho Drive) trước khi bước sang dọn rác và sửa code thật."
    ],
    "eli6": "Tưởng tượng bạn có 4 hộp LEGO quý giá nhưng hộp 1 để ngoài ban công (Downloads — dễ bị quét dọn nhầm), hộp 2 để trong tủ có người cứ mở ra chụp ảnh liên tục (OneDrive Sync Lock), hộp 3 lại dán tên 'S16 - Copy - Ban Cuoi That Su'.\nKhi bạn gom cả 4 hộp vào ĐÚNG 1 kệ sách sạch sẽ là C:\\Dev\\ (tên ngắn, không dấu tiếng Việt, không khoảng trắng):\n• C:\\Dev\\s16-tra-bai\\\n• C:\\Dev\\vam-2k7\\\n• C:\\Dev\\medflow-studio\\\n• C:\\Dev\\soan-bai-2027\\\n• C:\\Dev\\hoc-vien-4-app\\\n• C:\\Dev\\_BACKUP_LANH\\ (nơi cất riêng file nén sao lưu 3-2-1 và bảng điểm Excel).\nNhờ quy hoạch 1 gốc duy nhất này, bạn chỉ cần thêm đúng 1 đường dẫn C:\\Dev\\ vào danh sách loại trừ quét thời gian thực (Windows Defender Exclusion) là toàn bộ 5 dự án chạy mượt trên laptop i5-8250U 12GB RAM mà không bị khựng!",
    "flow": [
      "Tạo thư mục sạch C:\\Dev\\ (ngoài OneDrive)",
      "Chụp Sao lưu lạnh 3-2-1 (Code + Sheets L6–L9)",
      "Di chuyển 4 App về tên thư mục chuẩn không dấu",
      "Thêm C:\\Dev\\ vào Defender Exclusion (giảm lag RAM 12GB)"
    ],
    "handsOn": [
      [
        "Tạo mặt bằng sạch ngoài OneDrive",
        "Mở ổ C: -> tạo 1 thư mục tên đúng là Dev (đường dẫn C:\\Dev\\) và 1 thư mục con C:\\Dev\\_BACKUP_LANH\\. Tuyệt đối không tạo trong Desktop hay Documents nếu 2 thư mục đó đang bật đồng bộ OneDrive.",
        "Đường dẫn hiện rõ C:\\Dev\\ và không có biểu tượng đám mây OneDrive bên cạnh."
      ],
      [
        "Chụp bản bảo hiểm 3-2-1 trước khi đụng sửa",
        "Nén bản đang chạy của 4 App cất vào C:\\Dev\\_BACKUP_LANH\\; đồng thời mở Google Sheets điểm L6–L9 của S16 -> Tệp -> Tải xuống (.xlsx) lưu 1 bản vào _BACKUP_LANH\\ và 1 bản lên thư mục Drive khóa quyền.",
        "Có đủ 3 bản sao (trên Drive gốc + bản nén ổ cứng + bản phụ) trước khi đụng 1 dòng code nào."
      ],
      [
        "Dời VAM & MedFlow thoát khỏi Downloads\\",
        "Chuyển thư mục dự án VAM sang C:\\Dev\\vam-2k7\\, MedFlow sang C:\\Dev\\medflow-studio\\, S16 (bỏ đuôi ' - Copy') sang C:\\Dev\\s16-tra-bai\\; giữ nguyên ELT ở C:\\DuAn\\soan-bai-2027\\ (hoặc dời về C:\\Dev\\soan-bai-2027\\ và cập nhật lại đường dẫn trong .clasp.json).",
        "Cả 4 dự án có đường dẫn ngắn, 0 dấu tiếng Việt, 0 dấu cách thừa."
      ],
      [
        "Giảm lag laptop 12GB RAM bằng 1 ngoại lệ Defender",
        "Mở Windows Security -> Virus & threat protection -> Manage settings -> Exclusions -> Add folder -> chọn C:\\Dev\\ (giúp Node/Python/Git không bị quét từng file khi chạy).",
        "Chạy thử script .bat hoặc mở thư mục thấy tốc độ phản hồi nhanh rõ rệt, quạt máy êm hơn."
      ]
    ],
    "mythVsReality": [
      [
        "Để thư mục code trong OneDrive cho an toàn, lỡ hư ổ cứng còn có bản sao.",
        "OneDrive chỉ hợp lưu file Word/PDF! Đặt kho Git + venv Python (hàng chục nghìn file nhỏ) trong OneDrive sẽ gây xung đột file (Sync Lock), hỏng lịch sử .git và ngốn sạch CPU/RAM laptop 12GB."
      ],
      [
        "Cứ nhân bản thư mục 'App - Copy', 'App - Copy 2' trên ổ cứng là cách sao lưu tốt nhất.",
        "Nhân bản thư mục làm phình hàng trăm MB rác, khiến bạn rất dễ mở nhầm bản cũ để sửa hoặc thả nhầm file ZIP! Dùng Git + bản nén định kỳ trong _BACKUP_LANH\\ sạch gấp 10 lần."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Đã thoát khỏi OneDrive, nhưng tên thư mục đang có đuôi '... - Copy' dễ gây nhầm lẫn đâu là bản chính thức. Cần chốt 1 thư mục gốc duy nhất tại C:\\Dev\\s16-tra-bai\\."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Đã đặt rất sạch tại C:\\DuAn\\soan-bai-2027\\ (ngoài OneDrive, không dấu) — chỉ cần nhớ nếu chuyển sang C:\\Dev\\ thì sửa lại 1 dòng rootDir trong gas_backend/.clasp.json."
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Đang nằm trong C:\\Users\\Admin\\Downloads\\ — vùng nguy hiểm dễ bị xóa nhầm khi dọn ổ đĩa và khó quản lý chung với các dự án khác."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Đang nằm trong C:\\Users\\Admin\\Downloads\\ kèm cả file ZIP audit cũ 1.22MB lẫn trong thư mục gốc — cần dời ngay sang C:\\Dev\\medflow-studio\\."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi tạo dự án mới hay dọn dự án cũ, luôn hỏi: 'Thư mục này có dính OneDrive, Downloads hay dấu tiếng Việt không?'"
      ],
      [
        "Chuẩn bị gì",
        "Chụp bản Sao lưu lạnh 3-2-1 cho cả code lẫn bảng điểm Google Sheets trước mọi thao tác di dời."
      ],
      [
        "Giao AI gì",
        "Chỉ cần báo đường dẫn gốc sạch C:\\Dev\\<ten-app>\\ — tuyệt đối không để AI dán cứng đường dẫn C:\\Users\\Admin\\... vào trong code."
      ],
      [
        "Double-Check gì",
        "Kiểm tra lại file .clasp.json (nếu dùng clasp) và chạy thử 1 lệnh xem mọi đường dẫn tương đối vẫn hoạt động bình thường."
      ],
      [
        "Khóa luật gì",
        "Ghi quy tắc: '100% dự án đặt dưới C:\\Dev\\ không dấu, ngoài OneDrive; 0 đường dẫn Windows dán cứng trong code'."
      ]
    ],
    "prompts": [
      {
        "title": "Tạo Script .bat Kiểm Tra Sức Khỏe Thư Mục C:\\Dev\\ & Dọn RAM Trước Khi Code",
        "tier": "A",
        "body": "Viết 1 file Windows .bat (chuẩn CRLF, UTF-8) giúp tôi kiểm tra nhanh trước khi mở Google Antigravity trên laptop 12GB RAM:\n1. In dung lượng RAM đang trống (MB / %).\n2. Liệt kê 5 tiến trình đang ăn RAM nhiều nhất.\n3. Kiểm tra các thư mục dự án trong C:\\Dev\\ có thư mục nào bị phình rác BACKUPS/log >50MB không.\nChỉ hiển thị báo cáo, tuyệt đối không tự tắt ứng dụng khi chưa hỏi."
      },
      {
        "title": "Kiểm Tra Đường Dẫn Dán Cứng Trước Khi Di Chuyển Thư Mục Dự Án",
        "tier": "S",
        "body": "Quét toàn bộ thư mục dự án [S16/VAM/MEDFLOW/ELT] tìm mọi đường dẫn Windows dán cứng (như C:\\Users\\..., C:\\DuAn\\...) trong file .py, .bat, .json, .js. Liệt kê chính xác file + dòng cần đổi sang đường dẫn tương đối (%~dp0 / Path(__file__)) để di chuyển sang C:\\Dev\\ không bị lỗi."
      }
    ],
    "improves": [
      {
        "title": "Quy hoạch đồng bộ 4 App về C:\\Dev\\ & xóa sạch bản '... - Copy' / rác trong Downloads",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Đưa VAM và MedFlow ra khỏi Downloads\\, bỏ tên '... - Copy' của S16, giữ 1 nơi duy nhất C:\\Dev\\ giúp quản trị tập trung và giảm lag Windows Defender.",
        "fileHint": "C:\\Dev\\{s16-tra-bai, vam-2k7, medflow-studio, soan-bai-2027}\\",
        "noGo": "Chụp bản sao lưu lạnh 3-2-1 trước khi di chuyển; không xóa bản gốc cho đến khi xác nhận bản mới chạy ngon.",
        "testCheck": "4/4 dự án nằm gọn trong C:\\Dev\\ không dấu, không OneDrive, không còn đường dẫn chết.",
        "lockRule": "100% dự án lưu trong C:\\Dev\\ (ngoài OneDrive/Downloads) và dùng đường dẫn tương đối trong mọi script."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao KHÔNG NÊN đặt thư mục mã nguồn (đặc biệt khi đã có `.git` và `.venv`) bên trong thư mục đang bật đồng bộ OneDrive?",
        "options": [
          "A. Vì OneDrive không cho lưu file .html",
          "B. Vì OneDrive sẽ liên tục giằng file với Git/Python (Sync Lock), làm hỏng kho Git và ngốn nặng RAM/CPU laptop 12GB",
          "C. Vì OneDrive làm đổi màu CSS của web",
          "D. Vì GitHub cấm tài khoản dùng OneDrive"
        ],
        "ans": 1,
        "explain": "Kho Git và môi trường Python chứa hàng nghìn file nhỏ thay đổi từng giây — đặt trong OneDrive sẽ gây lỗi khóa file và giật lag nặng!"
      },
      {
        "q": "Theo nguyên tắc Sao lưu 3-2-1, trước khi bạn dọn dẹp hay đại tu S16 đang chứa điểm 4 khối L6–L9, bạn cần làm gì đầu tiên?",
        "options": [
          "A. Sửa thẳng luôn vì Google Sheets không bao giờ mất",
          "B. Xuất 1 bản sao lưu lạnh (.xlsx) bảng điểm về ổ cứng + giữ 1 bản sao trên thư mục Drive riêng khóa quyền (đủ 3 bản, 2 nơi)",
          "C. Chụp ảnh màn hình bảng điểm",
          "D. Xóa bớt học sinh cũ cho nhẹ"
        ],
        "ans": 1,
        "explain": "Luôn có bản sao lưu lạnh tách khỏi hệ thống đang chạy — lỡ script lỗi ghi đè nhầm thì khôi phục lại nguyên vẹn 100% trong 1 phút."
      },
      {
        "q": "Khi chuyển dự án `soan-bai-2027` từ `C:\\DuAn\\soan-bai-2027` sang `C:\\Dev\\soan-bai-2027`, file cấu hình nào cần cập nhật lại đường dẫn `rootDir`?",
        "options": [
          "A. index.html",
          "B. gas_backend/.clasp.json (và config đường dẫn nếu có trong vỏ Deployer)",
          "C. manifest.json",
          "D. BUG_LEDGER.md"
        ],
        "ans": 1,
        "explain": "Báo cáo X-Ray cho thấy gas_backend/.clasp.json đang ghi cứng rootDir là C:\\DuAn\\soan-bai-2027\\gas_backend — dời thư mục xong nhớ sửa dòng đó!"
      },
      {
        "q": "Cách nào giúp laptop Windows 12GB RAM chạy script Python, Node và Antigravity mượt hơn mà không cần mua thêm RAM?",
        "options": [
          "A. Tắt hẳn phần mềm diệt virus của Windows",
          "B. Chỉ thêm duy nhất thư mục code sạch C:\\Dev\\ vào danh sách loại trừ (Windows Defender Exclusion)",
          "C. Mở cùng lúc 30 tab Chrome",
          "D. Cài thêm 2 phần mềm diệt virus nữa"
        ],
        "ans": 1,
        "explain": "Thêm đúng thư mục C:\\Dev\\ vào Exclusion giúp Windows Defender không phải quét lại hàng nghìn file code nhỏ mỗi khi build/test, giảm hẳn lag CPU/ổ đĩa."
      }
    ]
  },
  "U1.1.2": {
    "id": "U1.1.2",
    "mantra": "Kho sạch 100% đúng App — 0 file trộn chéo, 0 bản sao Backend phơi ngoài trời!",
    "tldr": [
      "X-Ray phát hiện 2 tai nạn P0 trong C:\\DuAn\\soan-bai-2027: (1) ~90 file của S16 (gồm 19 file .gs trùng doGet/doPost) bị trộn vào ngày 29/12; (2) 28 bản sao Backend Code_gs_* (~220.000 dòng) đang nằm lộ thiên ngay gốc Vercel.",
      "Bài thực hành này cầm tay từng bước dọn sạch kho soan-bai-2027 về đúng 100% mã nguồn tinh khiết của ELT Studio mà không làm đứt tính năng đang chạy.",
      "Sau khi dọn xong, dung lượng kho giảm tới ~85%, triệt tiêu hoàn toàn nguy cơ xung đột hàm khi đẩy Apps Script."
    ],
    "eli6": "Hãy nhìn lại tai nạn thật xảy ra lúc 15:31 ngày 29/12/2026 trên kho `soan-bai-2027` (ELT Studio):\n• Tai nạn 1 — Đổ nhầm 2 nồi canh vào nhau: File `BO_V9_FULL_ALL_IN_ONE.zip` (của App **S16 Trả Bài**) vô tình được thả vào hộp `DROP_ZIP_HERE` của **ELT Studio**. Script tự động đổ tung gần 90 file của S16 vào nhà ELT: 24 file `frontend/`, 18 ảnh bùa Ngũ Hành `assets/`, 11 file đề `data/ts10/`, Robot POV, và nguy hiểm nhất là **19 file `.gs` của S16 chui thẳng vào `gas_backend/backend/`** — nơi file `02_API_Router.gs` có sẵn hàm `doGet()`/`doPost()` đánh nhau trực diện với `Mã.js` của ELT!\n• Tai nạn 2 — Phơi chìa khóa & bản thiết kế bếp ra ngoài đường: 27 file lịch sử `Code_gs_V10_8_1_FULL.js` đến `Code_gs_V10_10_8_FULL.js` + file `Code.gs` cũ + 45 file `HUONG_DAN_*.txt` đang nằm ngay thư mục gốc Vercel — ai gõ đúng tên file sau đuôi `.vercel.app/` là tải được sạch mã nguồn Backend của bạn!\nBài này ta tiến hành 'tổng vệ sinh phẫu thuật': cắt đúng phần rác & phần S16, giữ nguyên 100% xương sống ELT Studio (`index.html`, `v91/`, `gas_backend/Mã.js`, `BUG_LEDGER.md`, `CODE_MAP.md`).",
    "flow": [
      "1. Backup lạnh toàn bộ soan-bai-2027",
      "2. Tách/xóa ~90 file S16 bị trộn (nhất là gas_backend/backend/)",
      "3. Gỡ 28 file Code_gs_* & 45 file HUONG_DAN_* khỏi gốc Vercel",
      "4. Test 404 URL cũ + Test ELT chạy 100% bình thường"
    ],
    "handsOn": [
      [
        "Chụp 1 bản bảo hiểm trước khi dọn",
        "Copy nguyên thư mục soan-bai-2027 hiện tại (hoặc nén .zip) cất vào C:\\Dev\\_BACKUP_LANH\\soan-bai-2027_BEFORE_CLEAN.zip để yên tâm 100% có đường lùi.",
        "File zip sao lưu đã nằm yên trong _BACKUP_LANH\\."
      ],
      [
        "Gỡ sạch cụm file S16 bị trộn nhầm ngày 29/12",
        "Trong thư mục soan-bai-2027, xóa (hoặc chuyển sang thư mục tạm ngoài repo) đúng nhóm file thuộc S16: thư mục frontend/, assets/, data/ts10/, scripts/build_s16_html.py, scripts/s16_1click_deployer.py, scripts/ts10_ocr_pipeline.py, các file robot_pov_s16.cjs, pov_*.cjs, 1_CLICK_ROBOT_POV_TEST_S16.bat, 1_CLICK_AUTO_TEST_NGAM_A_Z.bat, 1_CLICK_XU_LY_OCR_TS10.bat, AUDIT_BASELINE.json, CHECKLIST_TINH_NANG_V9_FULL_A_Z.md, và ĐẶC BIỆT là thư mục gas_backend/backend/ (19 file .gs của S16).",
        "Thư mục gas_backend/ chỉ còn đúng 3 file của ELT: Mã.js, appsscript.json và .clasp.json."
      ],
      [
        "Gỡ 28 file Backend & 45 file hướng dẫn cũ khỏi gốc Web",
        "Xóa toàn bộ 27 file Code_gs_V10_*_FULL.js, file Code.gs bản cũ (V10.9.12) và các file HUONG_DAN_V*.txt lạc hậu khỏi thư mục gốc (mọi lịch sử cũ Git đã tự giữ sẵn trong .git, không sợ mất!).",
        "Thư mục gốc soan-bai-2027 gọn tinh: chỉ còn index.html, manifest.json, vercel.json, version.json, v91/, gas_backend/, BUG_LEDGER.md, CODE_MAP.md, PROGRESS_LOG.md, ACCEPTANCE_REPORT.md."
      ],
      [
        "Kiểm chứng Double-Check sau khi đẩy lên",
        "Đẩy commit dọn rác lên GitHub + chạy clasp push cho gas_backend/ -> mở thử https://soan-bai-2027.vercel.app/Code_gs_V10_10_8_FULL.js phải báo lỗi 404 (đã đóng kín!), sau đó mở web ELT bấm Test GAS & thử tạo 1 prompt V9.9.",
        "URL file Backend cũ trả về 404; web ELT chạy nhanh, mượt, 0 lỗi Console F12."
      ]
    ],
    "mythVsReality": [
      [
        "Phải giữ lại tất cả 27 file Code_gs_V10_8_1..V10_10_8_FULL.js ở thư mục gốc để lỡ cần xem lại bản cũ.",
        "Kho soan-bai-2027 ĐÃ CÓ .git (99 commits) — Git đã tự lưu nén 100% lịch sử mọi phiên bản cũ bên trong thư mục ẩn .git! Để lộ 27 file ở gốc chỉ làm phơi mã nguồn Backend lên Vercel công khai."
      ],
      [
        "Để kệ mấy file S16 nằm đó chắc cũng không ảnh hưởng gì tới ELT Studio.",
        "Cực kỳ nguy hiểm! Trong gas_backend/backend/ có 02_API_Router.gs của S16 chứa hàm doGet() và doPost() trùng tên với Mã.js — khi đẩy Clasp lên Google Apps Script, hai hàm trùng tên có thể đá nhau làm sập toàn bộ cổng Web App của ELT!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "ELT",
        "good": false,
        "text": "Bệnh nhân chính của bài này: 259.254 dòng báo cáo trong X-Ray thực tế có tới ~85% là 27 bản sao Code_gs_* và ~90 file của S16 bị trộn nhầm! Dọn xong kho sẽ nhẹ và sạch tức thì."
      },
      {
        "app": "S16",
        "good": true,
        "text": "Không bị trộn app khác, nhưng cũng đang thừa 80 file copy trong GS_CAN_EDIT/ — áp dụng cùng tư duy SSOT để dọn sạch sau này."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Tách riêng rõ thư mục backend/ và frontend/, không đặt bản sao .gs ở gốc Web Vercel."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Cũng có file ZIP audit cũ 1.22MB nằm lẫn trong thư mục gốc và phân cấu trúc theo 2 thư mục thủ công — cần vệ sinh tương tự khi gắn Git."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất cứ file nào nằm ở thư mục gốc triển khai lên Vercel đều là FILE CÔNG KHAI trên Internet — tự hỏi: 'File này học sinh hay người lạ mở xem có sao không?'"
      ],
      [
        "Chuẩn bị gì",
        "Luôn tạo 1 bản Backup nén vào _BACKUP_LANH\\ trước khi chạy lệnh xóa hàng loạt."
      ],
      [
        "Giao AI gì",
        "Bắt AI in ra danh sách chi tiết từng file sắp xóa và xác nhận file giữ lại TRƯỚC KHI thực hiện xóa."
      ],
      [
        "Double-Check gì",
        "Gõ thẳng URL file vừa xóa sau tên miền Vercel phải ra 404; mở App test các nút chính + soi F12 Console 0 lỗi đỏ."
      ],
      [
        "Khóa luật gì",
        "Cài Gate 2 trong QA Auditor: cấm tuyệt đối file .gs hoặc Code_gs_* tồn tại ở thư mục gốc Web."
      ]
    ],
    "prompts": [
      {
        "title": "Tạo Script Python Dọn Sạch File S16 & 28 File Code_gs_* Trong soan-bai-2027 (An Toàn Có Dry-Run)",
        "tier": "S",
        "body": "Viết 1 script Python an toàn chạy tại C:\\DuAn\\soan-bai-2027 với 2 chế độ (--dry-run chỉ in danh sách và --execute di chuyển file rác sang C:\\Dev\\_BACKUP_LANH\\ELT_CLEANED_TRASH\\ thay vì xóa vĩnh viễn):\n1. Tách sạch toàn bộ file của S16 bị trộn ngày 29/12 (frontend/, assets/, data/ts10/, gas_backend/backend/, robot_pov_s16.cjs, pov_*.cjs, 1_CLICK_*_S16*, AUDIT_BASELINE.json).\n2. Tách sạch 27 file Code_gs_V10_*_FULL.js, Code.gs cũ ở gốc và các file HUONG_DAN_V*.txt cũ.\n3. TUYỆT ĐỐI BẢO VỆ: index.html, v91/*, gas_backend/Mã.js, appsscript.json, manifest.json, vercel.json, version.json, BUG_LEDGER.md, CODE_MAP.md, PROGRESS_LOG.md, ACCEPTANCE_REPORT.md."
      },
      {
        "title": "Cập Nhật .gitignore Thép Cho soan-bai-2027 Chống Lộ File Backend",
        "tier": "A",
        "body": "Cập nhật file .gitignore cho soan-bai-2027 để chặn vĩnh viễn: Code_gs_*_FULL.js, *.gs ở thư mục gốc, *.zip, _BAN_GIAO_*, BACKUPS/, config_deploy.json và mọi file chứa token."
      }
    ],
    "improves": [
      {
        "title": "[P0 KHẨN] Thực thi tổng vệ sinh kho soan-bai-2027 (gỡ ~90 file S16 & 28 bản Code_gs_*)",
        "apps": [
          "ELT"
        ],
        "impact": "P0",
        "detail": "Loại bỏ nguy cơ trùng hàm doGet/doPost trong gas_backend/ và chấm dứt việc phơi 220.000 dòng mã nguồn Backend công khai trên gốc Vercel.",
        "fileHint": "C:\\DuAn\\soan-bai-2027\\ (gas_backend/backend/, frontend/, Code_gs_V10_*)",
        "noGo": "Không đụng vào index.html, v91/*, gas_backend/Mã.js, BUG_LEDGER.md và CODE_MAP.md.",
        "testCheck": "Truy cập /Code_gs_V10_10_8_FULL.js trả 404; gas_backend/ chỉ còn Mã.js + appsscript.json; ELT chạy bình thường.",
        "lockRule": "Cấm đặt file .gs/Code_gs_* ở gốc Web; mọi ZIP cập nhật phải qua Khóa Chữ Ký PROJECT_SIGNATURE."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao việc để 19 file `.gs` của S16 nằm lẫn trong `soan-bai-2027/gas_backend/backend/` lại là lỗi P0 nghiêm trọng?",
        "options": [
          "A. Vì tốn 200KB dung lượng ổ cứng",
          "B. Vì file 02_API_Router.gs của S16 chứa hàm doGet()/doPost() trùng tên với Mã.js của ELT, dễ làm sập toàn bộ Web App khi đẩy Clasp",
          "C. Vì tên file có chữ số",
          "D. Vì Vercel không mở được thư mục backend"
        ],
        "ans": 1,
        "explain": "Google Apps Script gộp chung tất cả file .gs trong cùng 1 dự án vào 1 không gian hàm duy nhất — có 2 hàm doGet/doPost là đụng độ chết người!"
      },
      {
        "q": "Sau khi bạn gỡ 27 file `Code_gs_V10_*_FULL.js` khỏi thư mục gốc `soan-bai-2027`, nếu 1 tháng sau muốn xem lại code bản V10.9.8 thì có bị mất không?",
        "options": [
          "A. Mất vĩnh viễn không tìm lại được",
          "B. Không mất! Toàn bộ 99 phiên bản cũ vẫn nằm gọn trong lịch sử Git (.git) và bản sao lưu lạnh trong _BACKUP_LANH\\",
          "C. Phải viết lại từ đầu",
          "D. Phải xin Google khôi phục"
        ],
        "ans": 1,
        "explain": "Git sinh ra đúng để làm cỗ máy thời gian lưu lịch sử sạch sẽ mà không cần bày 27 bản sao ra mặt bàn công khai!"
      },
      {
        "q": "Trước khi chạy 1 script dọn sạch hàng chục file thừa khỏi kho code đang chạy thật, chế độ an toàn chuẩn kỹ sư nên yêu cầu AI viết là gì?",
        "options": [
          "A. Xóa thẳng vĩnh viễn (Shift+Delete) cho nhanh",
          "B. Có chế độ --dry-run (chỉ in danh sách kiểm trước) và di chuyển file thừa sang thư mục tạm ngoài repo thay vì xóa trắng ngay",
          "C. Tắt máy tính rồi bật lại",
          "D. Xóa luôn thư mục .git"
        ],
        "ans": 1,
        "explain": "Dry-run + Move-to-trash-folder đảm bảo an toàn 100%: lỡ cần lấy lại 1 file nào chỉ cần kéo ngược lại trong 2 giây!"
      },
      {
        "q": "Làm sao để kiểm chứng 100% rằng 27 file `Code_gs_*` không còn bị phơi lộ trên mạng sau khi dọn và đẩy code lên Vercel?",
        "options": [
          "A. Nhìn thư mục trên laptop thấy hết là xong",
          "B. Mở trình duyệt gõ thẳng `https://<link-vercel>/Code_gs_V10_10_8_FULL.js` xác nhận máy chủ trả về 404 Not Found",
          "C. Hỏi AI xem đã xóa chưa",
          "D. Đổi màu nền web"
        ],
        "ans": 1,
        "explain": "Luôn Double-Check trên môi trường thật (link live): thấy đúng 404 Not Found mới xác nhận đóng cửa thành công 100%."
      }
    ]
  },
  "U1.2.1": {
    "id": "U1.2.1",
    "mantra": "Có .git là có Save Game thật; mọi Token cất ngoài thư mục code; luôn thử trên staging!",
    "tldr": [
      "Hiện 3/4 App (S16, VAM, MedFlow) chưa có kho .git cục bộ, còn ELT mới chỉ có 1 nhánh main và lưu PAT Token trần trong config_deploy.json.",
      "Bạn chỉ cần thuộc đúng 4 thao tác Git cốt lõi (hoặc bấm nút trong Antigravity): Clone/Init -> Chuyển nhánh staging -> Soi Diff & Commit -> Revert tua ngược 30 giây.",
      "Xóa sạch PAT Token trần khỏi thư mục dự án, cất sang thư mục User (giống cách Học Viện đã làm) và thay 144MB BACKUPS copy thô bằng Git + Backup nén gọn."
    ],
    "eli6": "Đừng sợ chữ 'Git' — hãy coi Git là MÁY LƯU GAME (SAVE GAME) siêu xịn gồm đúng 4 nút:\n• Nút 1 — `git clone` / `git init` (Cắm thẻ nhớ Save Game vào thư mục dự án): Thay vì chỉ giữ 1 bản copy rời rạc, ta nối thẳng thư mục `C:\\Dev\\<app>` với kho GitHub của bạn.\n• Nút 2 — Nhánh `main` vs `staging` (Bản gốc vs Bản nháp): `main` là đĩa game đang bán cho học sinh chơi thật; `staging` là bản nháp để bạn thử tính năng mới. Vercel tự tạo 1 đường link xem trước riêng cho nhánh `staging` — test chán chê thấy ngon 100% mới gộp (merge) sang `main`!\n• Nút 3 — `git diff` & `git commit` (Soi kính lúp & Bấm Save): Trước khi bấm Save (commit), xem kính lúp Diff tô đỏ/xanh đúng ý mới lưu 1 mốc thời gian.\n• Nút 4 — `git revert` (Nút Tua Ngược 30 Giây): Lỡ đẩy bản mới lên thấy học sinh báo lỗi -> bấm Revert là hệ thống tự hoàn tác sạch sẽ về mốc Save trước đó mà không mất dấu vết lịch sử.\n• Đồng thời dọn Két Bí Mật: Cất `git_pat_token` ra khỏi `config_deploy.json` (ELT) sang thư mục `%USERPROFILE%\\` ngoài repo và gắn `.gitignore` thép cho cả 4 App!",
    "flow": [
      "1. Thu hồi/Chuyển PAT Token ra ngoài thư mục code",
      "2. Clone/Gắn .git thật + .gitignore thép cho 4 App",
      "3. Tạo nhánh staging song song main",
      "4. Diễn tập sửa thử -> Soi Diff -> Revert 30 giây"
    ],
    "handsOn": [
      [
        "Di dời PAT Token trần khỏi ELT Deployer",
        "Mở thư mục ELT Deployer -> chuyển git_pat_token khỏi config_deploy.json sang file ngoài repo (VD: %USERPROFILE%\\.elt_secrets.json) hoặc dùng Git Credential Manager của Windows. Nếu token từng bị dính vào chat hay log cũ -> vào GitHub Settings -> Tokens bấm Revoke và tạo token mới trong 30 giây.",
        "Quét toàn bộ 4 thư mục code ra ĐÚNG 0 chuỗi ghp_ hoặc github_pat_."
      ],
      [
        "Gắn kho .git thật từ GitHub về C:\\Dev\\",
        "Với S16, VAM, MedFlow (đã có repo trên GitHub): mở Terminal trong C:\\Dev\\ gõ `git clone https://github.com/<user>/<repo>.git` để kéo kho có sẵn toàn bộ lịch sử về máy. Mở bằng VS Code / Antigravity bạn sẽ thấy mọi file đều có dấu quản lý Git.",
        "Cả 4 thư mục trong C:\\Dev\\ đều có thư mục ẩn .git và lệnh `git status` trả về sạch."
      ],
      [
        "Tạo cặp nhánh main + staging cho đủ 4 App",
        "Tại thư mục dự án (VD: ELT, VAM, MedFlow), chạy `git checkout -b staging` rồi `git push -u origin staging`. Vào Vercel Dashboard -> thấy Vercel tự sinh ngay 1 link Preview riêng cho nhánh staging!",
        "Cả 4 App đều có đủ nhánh `main` (chạy thật) và `staging` (thử nghiệm)."
      ],
      [
        "Diễn tập Rollback 30 giây trên nhánh staging",
        "Trên nhánh `staging` (TUYỆT ĐỐI không làm trên main), thử thêm 1 dòng chữ giả vào cuối file README -> gõ `git diff` nhìn dòng xanh -> gõ `git commit -am \"test thu\"` -> gõ `git revert HEAD --no-edit` -> thấy dòng chữ giả biến mất nguyên vẹn dưới 30 giây!",
        "Tự tay làm chủ nút tua ngược, hết hoàn toàn nỗi sợ 'sửa hỏng mất luôn bản cũ'."
      ]
    ],
    "mythVsReality": [
      [
        "Dùng Git phải thuộc lòng hàng trăm câu lệnh gõ bằng bàn phím như lập trình viên chuyên nghiệp.",
        "Sai! Bạn chỉ cần biết đúng 4 khái niệm (Branch, Diff, Commit, Revert) — trong Google Antigravity mọi thứ đều có nút bấm giao diện trực quan hoặc bạn chỉ cần nhắn 'tạo nhánh staging và cho tôi xem diff' là Agent tự gõ lệnh giùm!"
      ],
      [
        "Dùng `git reset --hard` và `git revert` giống nhau nên dùng cái nào cũng được.",
        "Khác xa nhau! `git reset --hard` xóa sổ lịch sử (rất nguy hiểm nếu đã đẩy lên GitHub); còn `git revert` tạo 1 mốc mới hoàn tác an toàn 100%, giữ nguyên dấu vết để kiểm tra lại sau."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "ELT",
        "good": true,
        "text": "Điểm cộng: đã có .git cục bộ (99 commits). Cần bổ sung: tạo thêm nhánh staging, xóa PAT Token trần khỏi config_deploy.json của vỏ Deployer và nén dọn thư mục BACKUPS/ 144.3MB."
      },
      {
        "app": "S16",
        "good": false,
        "text": "Đã có nhánh staging trên GitHub rất chuẩn nhưng máy tính chưa clone .git cục bộ -> clone về C:\\Dev\\s16-tra-bai\\ là xong ngay."
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Chưa có .git cục bộ, chưa .gitignore, chưa nhánh staging — toàn đẩy thẳng lên main bằng PowerShell REST API."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Chưa có .git cục bộ, chưa .gitignore, chưa nhánh staging — đẩy thẳng code Monolith lên main cực kỳ rủi ro."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi sửa bất kỳ dòng code nào, liếc góc dưới trái màn hình kiểm tra: 'Mình đang đứng ở nhánh staging hay main?'"
      ],
      [
        "Chuẩn bị gì",
        "Cất toàn bộ bí mật ngoài repo + kiểm tra `.gitignore` đã chặn `.env`, `*.zip`, `BACKUPS/`, `logs/`, `venv/`."
      ],
      [
        "Giao AI gì",
        "Luôn ra lệnh: 'Làm việc trên nhánh staging, trình bày git diff trước khi commit, cấm đẩy thẳng lên main'."
      ],
      [
        "Double-Check gì",
        "Chạy `git status` xác nhận không có file bí mật hay file rác nào lọt vào danh sách chuẩn bị đẩy."
      ],
      [
        "Khóa luật gì",
        "Ghi vào GEMINI.md: '100% thay đổi thử nghiệm trên staging; chỉ dùng git revert (cấm git push --force lên main)'."
      ]
    ],
    "prompts": [
      {
        "title": "Tạo File .gitignore Thép Dùng Chung Cho Cả 4 App",
        "tier": "A",
        "body": "Tạo 1 file .gitignore chuẩn thép dùng chung cho hệ sinh thái Web + GAS + Python của tôi, chặn sạch 100%: .env, *secret*, *token*, config_deploy.json, .clasp.json, *.zip, BACKUPS/, ARCHIVE_ZIPS/, _BAN_GIAO_*, logs/, *.log, venv/, .venv/, __pycache__/, node_modules/, .DS_Store, Thumbs.db."
      },
      {
        "title": "Hướng Dẫn Cầm Tay Chuyển 1 Dự Án Cũ Sang Git Thật (main + staging) Không Mất Dữ Liệu",
        "tier": "S",
        "body": "Tôi có dự án [S16/VAM/MEDFLOW] đã có sẵn repo trên GitHub nhưng thư mục trên laptop chưa có .git cục bộ. Hãy viết từng bước lệnh an toàn để: (1) Clone repo về C:\\Dev\\[TEN_APP]; (2) So sánh đối chiếu file trên máy với GitHub để không mất sửa đổi mới nhất; (3) Tạo nhánh staging và đẩy lên tạo Vercel Preview."
      }
    ],
    "improves": [
      {
        "title": "Gắn Git thật (main + staging) + .gitignore thép cho 4/4 App & chuyển PAT Token ra ngoài repo",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P0",
        "detail": "Xóa bỏ tình trạng 3/4 app mù Git cục bộ, tách nhánh staging bảo vệ người dùng thật và loại bỏ PAT Token trần khỏi config_deploy.json.",
        "fileHint": ".gitignore, config_deploy.json (ELT), C:\\Dev\\*",
        "noGo": "Không dùng git push --force ghi đè mất lịch sử commit hiện có trên GitHub.",
        "testCheck": "4/4 App có .git + 2 nhánh main/staging; quét ra 0 PAT Token trần; test Rollback thành công <30 giây.",
        "lockRule": "100% dự án quản lý bằng Git thật (main + staging) và lưu PAT Token ngoài thư mục dự án."
      }
    ],
    "quiz": [
      {
        "q": "Nhánh `staging` trong Git + Vercel có tác dụng thiết thực gì nhất cho giáo viên đang có 4 khối L6–L9 học thật?",
        "options": [
          "A. Làm chữ trên web to hơn",
          "B. Tạo ra 1 đường link xem trước riêng giống hệt web thật để thầy test thoải mái mọi tính năng mới mà không bao giờ làm sập trang học sinh đang làm bài",
          "C. Tự động chấm bài giúp thầy",
          "D. Tăng dung lượng Google Drive lên 5TB"
        ],
        "ans": 1,
        "explain": "Nhánh staging + Vercel Preview là 'phòng tập duyệt' hoàn hảo: hỏng trên staging thì học sinh trên main vẫn học bình thường 100%!"
      },
      {
        "q": "Khi bản cập nhật vừa đẩy lên `main` gặp lỗi bất ngờ, lệnh nào giúp quay ngược an toàn nhất mà không phá lịch sử Git?",
        "options": [
          "A. git revert HEAD",
          "B. Xóa hết thư mục rồi làm lại",
          "C. git push --force",
          "D. Đổi tên thư mục thành Copy 3"
        ],
        "ans": 0,
        "explain": "git revert tạo 1 bản ghi mới đảo ngược chính xác thay đổi bị lỗi — an toàn tuyệt đối, không xóa lịch sử và tua ngược xong trong vài chục giây."
      },
      {
        "q": "Tại sao thư mục `BACKUPS/` trong ELT Deployer bị phình tới 144.3 MB và giải pháp thay thế là gì?",
        "options": [
          "A. Do Google Drive đầy",
          "B. Do copy thô nguyên thư mục 10 lần không nén; thay bằng Git (chỉ lưu phần khác biệt) + nén ZIP gọn giữ tối đa 5–10 bản (<5MB) bị .gitignore chặn",
          "C. Do lỗi bàn phím Windows",
          "D. Do file index.html có hình màu"
        ],
        "ans": 1,
        "explain": "Chính bộ Deployer mới của Học Viện đã áp dụng Backup nén gọn chỉ ~100KB/bản thay vì phình 144MB!"
      },
      {
        "q": "Vị trí ĐÚNG để lưu GitHub PAT Token (`ghp_...`) cho công cụ tự động hóa trên laptop Windows là ở đâu?",
        "options": [
          "A. Dán ngay đầu file index.html",
          "B. Lưu trong file config_deploy.json nằm giữa thư mục code dự án",
          "C. Lưu tại 1 file riêng trong thư mục User ngoài dự án (như %USERPROFILE%\\.secrets.json) hoặc Windows Credential Manager, đồng thời che ***TOKEN*** trên mọi log",
          "D. Ghi trong BUG_LEDGER.md"
        ],
        "ans": 2,
        "explain": "Tách tuyệt đối bí mật ra ngoài thư mục code khiến dù có sơ suất đẩy nhầm thư mục dự án lên GitHub cũng 0% nguy cơ lộ Token!"
      }
    ]
  },
  "U1.2.2": {
    "id": "U1.2.2",
    "mantra": "Còn dùng ZIP-Drop ngày nào thì PHẢI có Khóa Chữ Ký + QA Gate ngày đó — 0 thả nhầm, 0 sót file!",
    "tldr": [
      "Không bắt bạn bỏ đột ngột thói quen ZIP-Drop trong khi đang chuyển giao sang Antigravity — nhưng bắt buộc 'bọc giáp' cho quy trình ZIP-Drop hiện tại.",
      "Áp dụng 3 lớp giáp đã kiểm chứng ngay trên chính Học Viện: (1) Khóa Chữ Ký PROJECT_SIGNATURE.json chặn 100% ZIP khác App; (2) Quét đệ quy tự động thay mảng liệt kê tay (trị lỗi quên vam_video_engine/); (3) QA Gate tự hoàn nguyên nếu phát hiện lỗi cú pháp/lộ key.",
      "Nâng cấp nhẹ cho VAM Deployer và ELT Deployer ngay trong giai đoạn chuyển giao để cả 4 app đều an toàn."
    ],
    "eli6": "Tưởng tượng bạn có 4 chiếc ổ khóa nhà khác nhau, nhưng trước đây chìa khóa nào đút vào cũng mở được (ZIP nào thả vào `DROP_ZIP_HERE` cũng tự giải nén và đẩy lên mạng!). Hậu quả là đêm 29/12 bạn cầm nhầm chìa S16 đút vào nhà ELT mà ổ khóa vẫn mở toang!\nGiải pháp 'Ổ Khóa Vân Tay' (`PROJECT_SIGNATURE.json` — Project ID Guard):\n• Mỗi App có 1 mã vân tay riêng duy nhất (VD: `ELT_STUDIO_2027`, `S16_TRA_BAI`, `VAM_CLOUD`, `HOC_VIEN_SOLO_ARCHITECT`).\n• Trước khi giải nén bất kỳ file `.zip` nào, công cụ đọc tờ `PROJECT_SIGNATURE.json` bên trong ZIP trước. Nếu thiếu tờ này hoặc sai mã -> **BÁO ĐỎ DỪNG NGAY LẬP TỨC** (0 file bị ghi đè, 0 lệnh push nào chạy)!\n• Đồng thời chữa triệt để bệnh 'quên đồ' của VAM: thay vì bắt con người gõ tay danh sách 23 file trong `$deployNames` (gõ thiếu là quên mất nguyên thư mục `vam_video_engine/`!), ta cho máy tự quét đệ quy sạch theo thư mục chuẩn hoặc đẩy thẳng bằng Git!",
    "flow": [
      "Thả ZIP vào _00_DROP_ZIP_HERE",
      "Chốt 1: Kiểm tra PROJECT_SIGNATURE.json (Sai App = Chặn Đỏ)",
      "Chốt 2: Backup nén + Quét đệ quy sạch (0 sót thư mục)",
      "Chốt 3: QA Gate 7 Cổng (Trượt = Tự Hoàn Nguyên)"
    ],
    "handsOn": [
      [
        "Thử nghiệm tận tay Khóa Chữ Ký trên chính Học Viện",
        "Tạo 1 file ZIP giả tên `BO_V9_TEST.zip` (không chứa PROJECT_SIGNATURE.json) thả thử vào `C:\\Dev\\hoc-vien-4-app\\_00_DROP_ZIP_HERE\\` -> bấm đúp `2_CAP_NHAT_1_CLICK.bat` -> xem màn hình báo đỏ TỪ CHỐI GIẢI NÉN và dừng an toàn!",
        "Script chặn đứng 100%, không 1 file nào trong Học Viện bị đụng tới (nhớ xóa file test sau khi thử)."
      ],
      [
        "Gắn chữ ký PROJECT_SIGNATURE.json cho ELT Studio",
        "Tạo file `PROJECT_SIGNATURE.json` (`{\"project_id\":\"ELT_STUDIO_2027\"}`) trong gốc `soan-bai-2027` và yêu cầu AI thêm hàm `validate_zip_signature()` vào `auto_deployer.py` của ELT (copy đúng mẫu đã chạy ngon ở `hoc-vien-4-app/scripts/auto_deployer.py`).",
        "Thả nhầm ZIP khác vào ELT Deployer sẽ bị chặn ngay ở bước 1."
      ],
      [
        "Vá lỗi deploy bỏ sót `vam_video_engine/` của VAM",
        "Mở `1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat`: xóa bỏ mảng liệt kê cứng `$deployNames` (23 tên file lỗi thời) và chuyển sang đẩy bằng Git (`git add -A && git commit && git push`) hoặc quét đệ quy toàn bộ thư mục chuẩn (`backend/`, `frontend/`, `cloud_worker/`, `docs/`), đồng thời đọc số phiên bản từ 1 nguồn duy nhất `version.json`.",
        "Toàn bộ 4 file trong `cloud_worker/vam_video_engine/` lên GitHub đầy đủ 100% và không còn lệch 3 số phiên bản v8/v11/v13."
      ],
      [
        "Sửa lỗi `except BaseException:` ở ELT `setup_wizard.py`",
        "Đổi dòng 421 từ `except BaseException:` sang `except Exception:` để không bắt nhầm lệnh thoát thành công `SystemExit: 0` thành `[LOI NGHIEM TRONG] 0` trong `DEPLOY_LOG.txt`.",
        "Chạy `setup_wizard.py` thoát bình thường không còn in dòng lỗi giả."
      ]
    ],
    "mythVsReality": [
      [
        "Liệt kê tay từng tên file trong script deploy cho chắc ăn khỏi đẩy nhầm file rác.",
        "Liệt kê tay cực kỳ dễ quên khi sau này AI tạo thêm thư mục con mới (đúng như vụ VAM quên nguyên thư mục `vam_video_engine/`!). Chuẩn kỹ sư là dùng **Danh sách cấm (`.gitignore`)** kết hợp quét đệ quy tự động!"
      ],
      [
        "Chỉ cần kiểm tra bằng mắt tên file ZIP trước khi thả là đủ, không cần viết khóa chữ ký.",
        "Khi bận soạn bài 11 giờ đêm, mắt người chắc chắn sẽ có lúc nhầm — chính vì thế tai nạn `BO_V9` mới xảy ra! Khóa bằng code cứng (`PROJECT_SIGNATURE.json`) bảo vệ bạn 100% kể cả lúc mệt nhất."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "VAM",
        "good": false,
        "text": "Ca bệnh điển hình của liệt kê cứng: `1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat` chỉ đẩy đúng 23 file trong `$deployNames` nên bỏ quên 4 file mới trong `cloud_worker/vam_video_engine/`, đồng thời ghi lệch 3 số phiên bản trong cùng 1 file `.bat`."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "`auto_deployer.py` V2.2 giải nén thẳng mọi file ZIP vào kho và đẩy luôn lên `main` không kiểm tra Chữ ký Dự án, không QA Gate cú pháp — là nguyên nhân gốc của vụ trộn 90 file S16."
      },
      {
        "app": "S16",
        "good": true,
        "text": "Đã có cơ chế kiểm tra vân tay SHA-256 rất thông minh để bỏ qua đẩy GAS khi Backend không đổi — đáng giữ làm chuẩn chung."
      },
      {
        "app": "NEW_APP",
        "good": true,
        "text": "Bộ `auto_deployer.py` trong Học Viện (GĐ 1) đã gom trọn tinh hoa: Khóa Chữ Ký + QA Gate 7 Cổng + Tự Hoàn Nguyên khi QA trượt + SHA-256 skip GAS + Backup nén gọn."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất cứ thao tác tự động nào có quyền ghi đè file hoặc đẩy lên Production đều phải có chốt kiểm tra danh tính trước khi chạy."
      ],
      [
        "Chuẩn bị gì",
        "Cấp cho mỗi dự án 1 file `PROJECT_SIGNATURE.json` duy nhất ở thư mục gốc."
      ],
      [
        "Giao AI gì",
        "Luôn yêu cầu AI đưa file `PROJECT_SIGNATURE.json` đúng `project_id` vào mọi gói ZIP nếu còn dùng luồng chat Web."
      ],
      [
        "Double-Check gì",
        "Thử cố tình thả 1 file ZIP sai chữ ký (Negative Test) để chứng minh chốt chặn hoạt động thật 100%."
      ],
      [
        "Khóa luật gì",
        "Ghi vào GEMINI.md: 'Cấm giải nén hoặc đẩy code khi thiếu PROJECT_SIGNATURE khớp project_id và chưa qua QA Gate'."
      ]
    ],
    "prompts": [
      {
        "title": "Nâng Cấp Script Deploy VAM Hết Bỏ Sót Thư Mục & Đồng Bộ 1 Phiên Bản",
        "tier": "S",
        "body": "Hãy vá file `1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat` của VAM Cloud Pro:\n1. Xóa bỏ mảng liệt kê cứng `$deployNames` (vốn đang bỏ sót thư mục `cloud_worker/vam_video_engine/`).\n2. Thay bằng quét đệ quy tự động toàn bộ thư mục dự án, chỉ loại trừ theo danh sách cấm (`.git`, `_BAN_GIAO_*`, `BACKUPS`, `*.zip`, `.github_deploy_config.json`, `logs`).\n3. Đọc duy nhất số phiên bản từ `version.json` để đồng bộ tiêu đề, commit message và thông báo hoàn tất.\n4. Giữ chuẩn xuống dòng Windows CRLF."
      },
      {
        "title": "Cấy Khóa Chữ Ký Dự Án + QA Gate Vào `auto_deployer.py` Của ELT Studio",
        "tier": "S",
        "body": "Dựa theo mẫu chuẩn của `hoc-vien-4-app/scripts/auto_deployer.py`, hãy nâng cấp `auto_deployer.py` của ELT Studio:\n1. Bắt buộc kiểm tra `PROJECT_SIGNATURE.json` (`project_id == 'ELT_STUDIO_2027'`) trước khi giải nén — sai hoặc thiếu phải báo đỏ dừng ngay.\n2. Chạy kiểm tra cú pháp JS/JSON và quét 0 PAT Token trần trước khi `git push`.\n3. Đổi sao lưu copy thô 144MB sang nén ZIP gọn giữ 10 bản gần nhất.\n4. Sửa `except BaseException:` ở `setup_wizard.py` dòng 421 thành `except Exception:`."
      }
    ],
    "improves": [
      {
        "title": "[P0] Vá script deploy VAM hết bỏ sót `vam_video_engine/` & gắn Khóa Chữ Ký cho ELT Deployer",
        "apps": [
          "VAM",
          "ELT"
        ],
        "impact": "P0",
        "detail": "Chữa dứt điểm 2 lỗi deploy lớn nhất: VAM quên đẩy 4 file Python quan trọng lên GitHub Actions và ELT không chặn ZIP lạ thả nhầm.",
        "fileHint": "VAM/1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat & ELT/auto_deployer.py",
        "noGo": "Không đẩy nhầm file cấu hình token hay thư mục audit lên GitHub.",
        "testCheck": "VAM đẩy đủ 100% file trong `cloud_worker/vam_video_engine/`; ELT chặn ngay khi thử thả 1 ZIP giả không có chữ ký.",
        "lockRule": "Mọi script deploy bắt buộc quét đệ quy theo danh sách cấm (không liệt kê tay) và kiểm tra PROJECT_SIGNATURE + QA Gate."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao sau khi nâng cấp `cloud_worker/vam_video_engine/yt_captions.py` trong VAM và bấm `.bat` đẩy lên GitHub, Worker trên mạng vẫn chạy bản cũ?",
        "options": [
          "A. Vì GitHub bị sập",
          "B. Vì file `.bat` cũ dùng mảng liệt kê cứng 23 tên file và quên không thêm thư mục `vam_video_engine/` vào danh sách đẩy",
          "C. Vì file Python có dấu gạch dưới",
          "D. Vì laptop hết pin"
        ],
        "ans": 1,
        "explain": "Mảng liệt kê cứng là cái bẫy kinh điển: cứ thêm file/thư mục mới là quên cập nhật mảng. Quét đệ quy + `.gitignore` (hoặc Git thật) diệt tận gốc lỗi này!"
      },
      {
        "q": "Cơ chế nào giúp chặn đứng 100% tai nạn thả nhầm file ZIP của App A vào thư mục Drop-ZIP của App B?",
        "options": [
          "A. Đổi màu biểu tượng thư mục",
          "B. Gắn tệp `PROJECT_SIGNATURE.json` chứa `project_id` riêng và bắt script kiểm tra khớp 100% TRƯỚC khi giải nén",
          "C. Đặt mật khẩu Windows dài hơn",
          "D. Chỉ làm việc vào ban ngày"
        ],
        "ans": 1,
        "explain": "Kiểm tra `project_id` trước khi giải nén biến sai sót chủ quan của con người thành bức tường thép không thể vượt qua."
      },
      {
        "q": "Điều gì xảy ra trong `auto_deployer.py` chuẩn kỹ sư nếu file ZIP hợp lệ chữ ký nhưng sau khi giải nén, Cổng QA phát hiện 1 lỗi thiếu dấu ngoặc JS?",
        "options": [
          "A. Vẫn đẩy lên GitHub rồi để người dùng tự báo lỗi",
          "B. Báo lỗi đỏ rõ ràng, TỰ ĐỘNG HOÀN NGUYÊN toàn bộ file từ bản Backup vừa chụp 2 giây trước và KHÔNG đẩy gì lên mạng",
          "C. Xóa luôn dự án",
          "D. Tắt cửa sổ im lặng không báo gì"
        ],
        "ans": 1,
        "explain": "Tự động hoàn nguyên (Auto-Rollback) khi trượt QA Gate đảm bảo kho cục bộ và bản chạy thật trên mạng luôn giữ trạng thái xanh sạch 100%!"
      },
      {
        "q": "Tại sao `setup_wizard.py` (dòng 421) của ELT Deployer từng in dòng `[LOI NGHIEM TRONG] 0` ngay cả khi cài đặt xong bình thường?",
        "options": [
          "A. Vì Python bị hỏng",
          "B. Vì dùng `except BaseException:` nên bắt nhầm cả tín hiệu thoát thành công `SystemExit(0)` thành lỗi nghiêm trọng; phải đổi thành `except Exception:`",
          "C. Vì ổ C đầy",
          "D. Vì thiếu Node.js"
        ],
        "ans": 1,
        "explain": "Trong Python, `SystemExit` kế thừa từ `BaseException` chứ không phải `Exception` — bắt đúng `except Exception:` là hết báo lỗi giả ngay!"
      }
    ]
  }
});
