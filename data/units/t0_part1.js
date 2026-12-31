/* FILE: data/units/t0_part1.js | TANG 0 PHAN 1: U0.1.1, U0.1.2, U0.2.1 */
Object.assign(window.HV_DATA.units, {
  "U0.1.1": {
    "id": "U0.1.1",
    "mantra": "Việc nhẹ bày tủ kính, việc mật giấu sau bếp, việc nặng đẩy công nhân!",
    "tldr": [
      "Mọi ứng dụng của bạn đều đứng trên 4 tầng: Mặt tiền (Frontend/Vercel) -> Quầy lễ tân (API Proxy) -> Nhà bếp (Google Apps Script + Sheets/Drive) -> Công nhân nặng (Python Local / GitHub Actions Worker).",
      "Mặt bàn (RAM) của điện thoại học sinh chỉ 2GB, còn laptop bạn 12GB RAM — việc nặng tuyệt đối không nhét lên trình duyệt học sinh.",
      "Biết 4 tầng giúp bạn nhìn sự cố là biết ngay hỏng ở tầng nào trong 10 giây trước khi mở miệng hỏi AI."
    ],
    "eli6": "Hãy tưởng tượng bạn mở một QUÁN TRÀ SỮA 4 TẦNG:\n• Tầng 1 — Frontend (Mặt tiền trên Vercel / Static Hosting): Là quầy gọi món, bảng thực đơn có hình đẹp để học sinh/khách bấm chọn. Càng nhẹ, bày sẵn càng gọn thì điện thoại 2GB RAM mở càng nhanh.\n• Tầng 2 — API Proxy / Gateway (Quầy lễ tân trên Vercel Serverless): Đứng giữa Mặt tiền và các hãng AI (Gemini/Groq). Khách đưa yêu cầu cho lễ tân, lễ tân tự lấy chìa khóa mật gọi AI giùm — nhờ đó vừa giấu kín 18 API Key, vừa KHÔNG tốn hạn mức 20.000 lượt urlfetch/ngày của Google Apps Script.\n• Tầng 3 — Backend (Nhà bếp Google Apps Script + Cuốn sổ cái Google Sheets/Drive): Là nơi tính điểm, cộng trừ Vàng, cất file và lưu bài học. Chú ý: nhà bếp GAS chỉ cho mỗi lần nấu tối đa 6 phút (Serverless), nấu quá giờ là bị ngắt bếp!\n• Tầng 4 — Local & Cloud Worker (Công nhân cày việc nặng): Quét PDF 200 trang, tải video YouTube/TikTok, chạy OCR giữ thẻ <u> mất hàng chục phút thì phải đẩy cho 1 trong 2 anh công nhân: (a) Python chạy Local trên laptop Windows 12GB RAM (.bat 1-click), hoặc (b) Cloud Worker chạy miễn phí trên máy ảo GitHub Actions theo lịch hẹn (Cron).",
    "flow": [
      "Học sinh/Bạn bấm trên Web (Vercel 2GB RAM)",
      "Quầy lễ tân API Proxy (Giấu Key / Né urlfetch)",
      "Nhà bếp GAS + Sheets/Drive (Lưu điểm <6 phút)",
      "Công nhân nặng (Python Local / GitHub Worker)"
    ],
    "mythVsReality": [
      [
        "App đã chạy trên web thì cứ nhét hết mọi thứ (đọc PDF, gọi 18 Key, lưu 300 ảnh) vào 1 chỗ cho tiện.",
        "Nhét chung sẽ làm điện thoại 2GB RAM treo cứng, Google Apps Script chạm trần 6 phút/20.000 urlfetch và lộ sạch API Key ra trình duyệt!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Phân tầng rất rõ: Mặt tiền Neo-Brutalism (Vercel) + Nhà bếp 40 file GAS/Sheets + Công nhân Local ocr_studio/ (Python nhẹ cho laptop 12GB/MX130). Điểm cần cải tiến: index.html đang gộp 1.22MB hơi nặng cho máy 2GB RAM."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Xuất sắc nhất về tầng Công nhân: tách 3 làn GitHub Actions Workers độc lập (VIDEO / BOOK / FORUM) kèm lịch Cron 6 tiếng/lần + cầu nối PC Edge Bridge. Sách PDF 300 trang không bao giờ làm kẹt hàng chờ Video."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Ý tưởng Tầng 2 (/api/ai-proxy) rất giỏi để né trần urlfetch GAS, NHƯNG đặt Cron Worker 10 phút/lần (144 lần/ngày) đốt phút miễn phí và nhồi Mặt tiền thành 1 file 3.22MB quá nặng cho điện thoại."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Tách được bước lắp prompt cơ học (v91) chạy cực nhanh 0.05s ngay trên trình duyệt, nhưng file HTML đã phình tới 2.01MB và đang đặt 28 file Backend Code_gs_* lộ thiên ngay trên Tầng 1 Vercel."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mỗi khi nảy ý tưởng tính năng mới, tự hỏi ngay: việc này tốn mấy giây? Có cần bí mật API Key không? Có chạy trên điện thoại 2GB RAM không?"
      ],
      [
        "Chuẩn bị gì",
        "Vẽ 4 dòng phân tầng trong SPEC.md: cái gì nằm ở Vercel tĩnh, cái gì qua Proxy, cái gì ghi Sheets, cái gì đẩy ra Python/GitHub Worker."
      ],
      [
        "Giao AI gì",
        "Ép AI đặt đúng tầng ngay từ đầu (cấm nhồi xử lý file nặng lên GAS >6 phút hay lên trình duyệt máy yếu)."
      ],
      [
        "Double-Check gì",
        "Bấm F12 -> Network nhìn gói tin đi đúng địa chỉ tầng chưa; kiểm tra thời gian phản hồi dưới 5 giây cho thao tác thường."
      ],
      [
        "Khóa luật gì",
        "Ghi rõ ranh giới 4 tầng và giới hạn phần cứng (12GB Laptop / 2GB Mobile) vào đầu file GEMINI.md."
      ]
    ],
    "prompts": [
      {
        "title": "Phân Tầng Kiến Trúc 4 Lớp Cho Tính Năng / App Mới",
        "tier": "S+",
        "body": "VAI TRÒ: Principal AI Systems Architect. CẤM CODE NGAY.\nTôi muốn làm [MO_TA_TINH_NANG] cho dự án [S16/VAM/MEDFLOW/ELT/APP_MOI].\nHãy phân bổ rõ từng thành phần vào 4 tầng 0đ: (1) Static Frontend Vercel tối ưu Mobile 2GB RAM; (2) API Proxy nếu cần giấu Key/né urlfetch; (3) GAS + Sheets/Drive; (4) Local Python (.bat 12GB RAM) hoặc GitHub Actions Worker. Chỉ ra giới hạn thời gian/dung lượng của từng tầng."
      },
      {
        "title": "Kiểm Toán Lịch Cron & Phút Miễn Phí GitHub Actions Worker",
        "tier": "A",
        "body": "Kiểm tra các file .github/workflows/*.yml của dự án [MEDFLOW/VAM]: tính toán số lượt chạy rỗng mỗi ngày, đề xuất chuyển sang đánh thức tức thì bằng repository_dispatch + lịch Cron dự phòng 6 tiếng/lần để tiết kiệm tối thiểu 70% phút miễn phí."
      }
    ],
    "improves": [
      {
        "title": "Hạ lịch Cron GitHub Actions của MedFlow từ 10 phút/lần xuống 6 tiếng/lần",
        "apps": [
          "MEDFLOW"
        ],
        "impact": "P1",
        "detail": "MedFlow đang đặt cron */10 chạy 144 lần/ngày mỗi workflow (288 lần/ngày) ngay cả khi hàng chờ rỗng, dễ cháy hạn mức 2.000 phút miễn phí/tháng.",
        "fileHint": ".github/workflows/medflow-cloud-worker.yml & medflow-doc-worker.yml",
        "noGo": "Giữ nguyên sự kiện repository_dispatch để bấm nút trên web vẫn gọi Worker dậy ngay sau 3 giây.",
        "testCheck": "Tab Actions không còn chạy rỗng mỗi 10 phút; bấm nút chạy trên Web vẫn kích hoạt Worker bình thường.",
        "lockRule": "Mọi GitHub Actions Worker đã có repository_dispatch chỉ được đặt Cron dự phòng tối đa 4–6 tiếng/lần."
      }
    ],
    "quiz": [
      {
        "q": "Bạn muốn viết tính năng quét OCR một cuốn sách PDF 250 trang mất khoảng 25 phút. Nên đặt tính năng này chạy ở tầng nào?",
        "options": [
          "A. Chạy thẳng trong 1 hàm Google Apps Script",
          "B. Chạy bằng Cloud Worker (GitHub Actions) hoặc Python Local trên máy tính",
          "C. Chạy trong 1 hàm Vercel Serverless Proxy",
          "D. Để trình duyệt điện thoại 2GB RAM tự chạy toàn bộ"
        ],
        "ans": 1,
        "explain": "GAS giới hạn 6 phút/lượt, Vercel Serverless giới hạn ~10–60 giây, còn điện thoại 2GB RAM sẽ treo ngay — việc 25 phút bắt buộc đặt ở Cloud Worker hoặc Python Local!"
      },
      {
        "q": "Tại sao MedFlow và VAM lại tạo thêm file `api/ai-proxy.js` trên Vercel thay vì để Apps Script gọi trực tiếp 18 Key Gemini?",
        "options": [
          "A. Cho đẹp mã nguồn",
          "B. Để né giới hạn 20.000 lượt urlfetch/ngày của GAS và giấu kín API Key khỏi trình duyệt",
          "C. Vì Apps Script không kết nối được Internet",
          "D. Vì Vercel cho lưu Google Sheets miễn phí"
        ],
        "ans": 1,
        "explain": "Vercel API Proxy vừa giấu kín 18 API Key khỏi trình duyệt, vừa giải phóng hoàn toàn giới hạn 20.000 lượt gọi urlfetch/ngày của Google Apps Script."
      },
      {
        "q": "Học sinh lớp 6 phản ánh mở web S16 bị đứng hình 5 giây trên điện thoại Android cũ. Bạn nghi ngờ tầng nào đầu tiên?",
        "options": [
          "A. Tầng 4 — Python ocr_studio trên laptop của thầy",
          "B. Tầng 1 — Frontend (file HTML/CSS/ảnh WebP quá nặng cho máy 2GB RAM)",
          "C. GitHub Actions Cron của VAM",
          "D. Tài khoản Microsoft Edge"
        ],
        "ans": 1,
        "explain": "Đứng hình khi mở giao diện trên điện thoại yếu là triệu chứng điển hình của Tầng 1 Frontend (file HTML 1.22MB đặt no-store, ảnh nặng hoặc hiệu ứng CSS nặng)."
      },
      {
        "q": "Khi VAM chạy nền xử lý đồng thời 1 cuốn sách PDF 300 trang và 1 link Facebook ngắn, vì sao link Facebook vẫn xong ngay trong 1 phút?",
        "options": [
          "A. Do máy tính bạn tự dịch hộ",
          "B. Do VAM tách 3 làn Cloud Worker độc lập (VIDEO / BOOK / FORUM) không chặn nhau",
          "C. Do VAM không dùng GitHub Actions",
          "D. Do trình duyệt Chrome tự làm"
        ],
        "ans": 1,
        "explain": "Tách làn Worker độc lập giúp việc nặng (sách 300 trang) không bao giờ khóa kẹt hàng chờ của các việc nhẹ!"
      }
    ]
  },
  "U0.1.2": {
    "id": "U0.1.2",
    "mantra": "Chia ngăn <=420 dòng để AI không mù; đọc 3 dòng cuối lỗi trước khi hỏi AI!",
    "tldr": [
      "Monolith (nhồi hàng chục nghìn dòng vào 1 file) là nguyên nhân số 1 khiến AI sửa chỗ này làm rách chỗ kia và phình rác.",
      "SSOT (Một Nguồn Chân Lý Duy Nhất) cấm nhân đôi cùng 1 file ra 2–3 chỗ dễ gây sửa nhầm bản cũ.",
      "Người không biết code vẫn bắt đúng bệnh trong 60 giây chỉ bằng cách đọc 3 thông tin trong Stack Trace: Tên file + Số dòng + Câu thông báo lỗi."
    ],
    "eli6": "Tưởng tượng hai căn phòng chứa 20.000 món đồ:\n• Phòng Monolith (Nguyên tảng): Đổ tất cả quần áo, bát đũa, thuốc men, sổ điểm chung vào 1 cái bao tải khổng lồ. Mỗi lần bạn nhờ AI thò tay vào sửa cái cúc áo, tay AI quờ quạng làm vỡ luôn 3 cái chén bên cạnh! Đó là lý do file Code.gs 22.653 dòng của MedFlow cực kỳ khó sửa.\n• Phòng Modular (Chia ngăn <=420 dòng): Chia thành 40 ngăn kéo nhỏ gọn, dán nhãn rõ ràng (00_BaoMat, 01_SoCaiVang, 04_PvP...). Nhờ AI sửa ngăn PvP thì AI chỉ mở đúng ngăn đó — 39 ngăn kia khóa cửa an toàn tuyệt đối.\n• Luật SSOT (Single Source of Truth): Mỗi tờ thời khóa biểu chỉ được treo ở ĐÚNG 1 chỗ. Nếu treo 2 bản ở 2 thư mục (như backend/ và GS_CAN_EDIT/ ở S16, hay Code.gs và Mã.js ở ELT) thì sớm muộn cũng sửa bản này quên bản kia.\n• Đọc Hộp Đen Lỗi (Structured Logging & Stack Trace): Bạn KHÔNG cần hiểu code để đọc lỗi. Khi app báo lỗi, nhìn đúng 3 dòng cuối: nó luôn chỉ mặt đặt tên '[Tên file] : [Dòng số mấy] : [Chuyện gì vừa hỏng]' — chép đúng 3 dòng đó đưa AI là AI vá trúng phóc trong 1 nốt nhạc!",
    "flow": [
      "App gặp lỗi / Xuất dòng chữ đỏ",
      "Bắt đúng 3 thông tin (File + Dòng + Lỗi)",
      "Mở đúng ngăn <=420 dòng (Modular)",
      "AI vá phẫu thuật 1 chỗ duy nhất (SSOT)"
    ],
    "mythVsReality": [
      [
        "Gom hết code vào 1 file Code.gs hay 1 file index.html cho dễ copy-paste lên Apps Script.",
        "Gom chung lúc đầu 500 dòng thấy tiện, nhưng khi lớn lên 10.000–22.000 dòng thì AI bị loạn trí nhớ (Context Rot), sửa 1 chỗ hỏng 3 chỗ và không thể kiểm soát Diff!"
      ],
      [
        "Không biết lập trình thì khi thấy lỗi đỏ chỉ biết chụp ảnh màn hình gửi AI bảo 'sửa giúp với'.",
        "Chụp màn hình mờ thiếu tên file & số dòng khiến AI phải đoán mò. Chỉ cần copy đúng 3 dòng chữ đỏ (Stack Trace) + mã trạng thái mạng là AI bắt đúng bệnh chính xác gấp 10 lần."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Tấm gương Modular: 40 file .gs và 57 file Frontend đều khóa trần <=420 dòng, có Hộp đen Telemetry. Tật nhỏ: nhân đôi thừa 80 file trong GS_CAN_EDIT/ vi phạm SSOT và Python còn dùng 192 lệnh print() thay vì logging."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Backend (00..18) và Frontend đều chia ngăn <=420 dòng rất đẹp. Tật nhỏ: vam_cloud_worker.py bị phình thành monolith 1.543 dòng và dùng 106 print() chưa có logging chuẩn."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Ca bệnh Monolith điển hình nhất: Code.gs dài 22.653 dòng, index.html nặng 3.22MB, worker dài 4.362 dòng, ai-proxy.js dài 2.070 dòng — không có thư mục source tách nhỏ."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Vi phạm SSOT rõ rệt: vừa có Code.gs (V10.9.12 — 7.945 dòng) ở gốc, vừa có gas_backend/Mã.js (V10.10.8 — 9.200 dòng), lại thêm 27 bản sao Code_gs_V10_*_FULL.js (220.000 dòng rác) và 19 file .gs của S16 trộn nhầm bên trong!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi tạo file mới hoặc thêm chức năng, kiểm tra ngay file định sửa đã gần chạm 420 dòng chưa; nếu sắp chạm -> tách ngăn mới!"
      ],
      [
        "Chuẩn bị gì",
        "Lập Phiếu Lỗi 3 Dòng mỗi khi có sự cố: (1) Đang bấm nút gì; (2) Tên file + số dòng báo đỏ; (3) Kết quả mong muốn."
      ],
      [
        "Giao AI gì",
        "Luôn ra lệnh: 'Chỉ sửa tại 1 trung tâm duy nhất (SSOT), giữ mọi file <=420 dòng, dùng logging chuẩn thay print()'."
      ],
      [
        "Double-Check gì",
        "Chạy qa_auditor_hv.py (Gate 4) tự đếm dòng mọi file code — file nào 421 dòng lập tức báo đỏ bắt tách."
      ],
      [
        "Khóa luật gì",
        "Ghi luật '1 Nguồn Chân Lý Duy Nhất (SSOT) & Trần <=420 dòng/file' vào GEMINI.md của cả 4 App."
      ]
    ],
    "prompts": [
      {
        "title": "Lập Phiếu Chẩn Đoán Gốc Từ 3 Dòng Stack Trace",
        "tier": "S+",
        "body": "KHÔNG VÁ CHẮP VÁ. Đây là 3 dòng lỗi thật trích từ [TEN_APP]:\n- Thao tác vừa làm: [MO_TA]\n- Dòng báo lỗi / Stack Trace: [DAN_3_DONG_LOI]\nHãy dịch lỗi này sang tiếng Việt bình dân, chỉ rõ nguyên nhân gốc tại 1 điểm duy nhất (SSOT) và đề xuất phương án sửa gọn không đụng các ngăn khác."
      },
      {
        "title": "Kiểm Kê Vi Phạm SSOT & File Monolith Vượt 420 Dòng",
        "tier": "A",
        "body": "Quét toàn bộ thư mục dự án [S16/VAM/MEDFLOW/ELT]: liệt kê (1) Mọi file vượt 420 dòng xếp từ lớn đến nhỏ; (2) Mọi file hoặc hằng số phiên bản đang bị nhân bản ở >=2 nơi gây lệch SSOT; (3) Đề xuất danh sách ưu tiên dọn gọn không làm vỡ app."
      }
    ],
    "improves": [
      {
        "title": "Xóa nhân đôi 80 file thừa trong GS_CAN_EDIT/ của S16 (giữ backend/ là SSOT duy nhất)",
        "apps": [
          "S16"
        ],
        "impact": "P1",
        "detail": "S16 đang giữ song song 40 file trong backend/ và 80 file bản sao (.gs + .gs.txt) trong GS_CAN_EDIT/, làm tăng rủi ro sửa nhầm hoặc lệch phiên bản.",
        "fileHint": "GS_CAN_EDIT/ & scripts/s16_1click_deployer.py",
        "noGo": "Không xóa thư mục backend/ gốc; nếu cần xuất bản .txt đọc tạm thì xuất vào thư mục bị .gitignore bỏ qua.",
        "testCheck": "Chỉ còn duy nhất backend/*.gs trong repo chính; QA Gate 9/10 Pass 100%.",
        "lockRule": "backend/ là Nguồn Chân Lý Duy Nhất (SSOT) cho Apps Script; cấm lưu bản copy trùng trong kho mã nguồn."
      },
      {
        "title": "Thay hơn 370 lệnh print() Python bằng 1 file logger chuẩn (RotatingFileHandler 2MB)",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Toàn bộ script Python trên 4 App đang có logging=0 và >370 print(), khiến lỗi chạy qua đêm trôi mất không có mốc giờ để truy vết.",
        "fileHint": "ocr_studio/, pc_bridge/, auto_deployer.py, cloud_worker/",
        "noGo": "Không ghi API Key hoặc Token thật vào file log (phải tự che ***SECRET***).",
        "testCheck": "Cố tình tạo lỗi thử -> file .log ghi rõ [YYYY-MM-DD HH:MM:SS] [ERROR] + tên file + số dòng, tự xoay vòng 2MB.",
        "lockRule": "100% script Python bắt buộc dùng RotatingFileHandler + tự che bí mật, cấm dùng print() rời rạc cho báo lỗi."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao 1 file `Code.gs` dài 22.653 dòng (Monolith) lại nguy hiểm gấp nhiều lần 40 file mỗi file 300 dòng (Modular)?",
        "options": [
          "A. Vì file dài hơn tốn tiền mua ổ cứng",
          "B. Vì AI đọc không hết/dễ quên ngữ cảnh (Context Rot), sửa chức năng A dễ làm rách chức năng B và rất khó soi Diff",
          "C. Vì Google Apps Script không chạy được file >1.000 dòng",
          "D. Vì file dài không mở được trên Windows"
        ],
        "ans": 1,
        "explain": "Monolith làm AI mất tập trung, dễ cắt cụt code hoặc vô tình phá tính năng khác; chia Modular <=420 dòng khóa chặt phạm vi sửa vào đúng 1 ngăn."
      },
      {
        "q": "Khi `setup_wizard.py` báo lỗi dòng đỏ `File 'setup_wizard.py', line 421: SystemExit: 0`, bạn cần copy thông tin gì gửi AI?",
        "options": [
          "A. Chỉ nhắn: 'App bị lỗi rồi sửa đi'",
          "B. Copy đúng 3 thông tin: Tên file (setup_wizard.py) + Số dòng (421) + Dòng thông báo lỗi (SystemExit: 0)",
          "C. Gửi nguyên file ZIP 144MB",
          "D. Xóa luôn file đó đi"
        ],
        "ans": 1,
        "explain": "Tên file + Số dòng + Câu lỗi là 'tọa độ GPS' giúp AI chẩn đoán chính xác ngay trong 1 lượt mà không phải đoán mò."
      },
      {
        "q": "Hiện tượng trong cùng 1 kho ELT Studio vừa có `Code.gs` (V10.9.12), vừa có `gas_backend/Mã.js` (V10.10.8), vừa có 27 bản `Code_gs_V10_*_FULL.js` vi phạm nguyên tắc nào?",
        "options": [
          "A. Single Source of Truth (SSOT — Một nguồn chân lý duy nhất)",
          "B. Cache-Busting",
          "C. Multi-Tenant",
          "D. Cookie Lock"
        ],
        "ans": 0,
        "explain": "Vi phạm nghiêm trọng SSOT — có nhiều bản sao cùng tồn tại làm cả người lẫn AI rất dễ sửa nhầm bản cũ hoặc đẩy lộ bản cũ lên web."
      },
      {
        "q": "Vì sao thay lệnh `print()` bằng `logging` (RotatingFileHandler) lại quan trọng cho các tool Python chạy qua đêm?",
        "options": [
          "A. Vì logging làm Python chạy nhanh gấp 10 lần",
          "B. Vì logging lưu thành file hộp đen có ngày giờ, cấp độ lỗi, tự che bí mật và tự giới hạn dung lượng không phình ổ cứng",
          "C. Vì Windows cấm chạy print()",
          "D. Vì logging tự sửa lỗi giúp mình"
        ],
        "ans": 1,
        "explain": "print() trôi mất khi tắt cửa sổ đen; logging giữ lại hộp đen gọn nhẹ (tự xoay 2MB) giúp sáng hôm sau đọc phát biết ngay kẹt ở trang nào, lúc mấy giờ."
      }
    ]
  },
  "U0.2.1": {
    "id": "U0.2.1",
    "mantra": "Mất mạng hay nghi ngờ = ĐÓNG CỬA TỪ CHỐI (Fail-Closed); 0 Key nằm trần!",
    "tldr": [
      "4 lỗ hổng P0 chết người AI cực hay viết ra: (1) Lộ API Key/Token trần; (2) Fail-Open Auth (lỗi mạng lại cho qua); (3) CORS dấu * mở cửa web lạ; (4) Lộ PII trả dữ liệu cả lớp về trình duyệt.",
      "Nguyên tắc Server Trust: mọi điểm số, quyền quản trị và xác thực bắt buộc do máy chủ tự kiểm tra — cấm tin lời khai gửi từ trình duyệt.",
      "Hiểu bài này giúp bạn nhìn thấu 2 lỗ hổng P0 đang nằm trong MedFlow và lỗ hổng lộ 28 file + PAT trần trên ELT Studio."
    ],
    "eli6": "Hãy nhớ 4 người gác cổng của ngôi nhà:\n1. Secrets (.env) & .gitignore (Két sắt khóa mật khẩu): Chìa khóa thẻ ATM (API Key Gemini/Groq, GitHub PAT Token) PHẢI cất trong két sắt riêng ngoài thư mục code (PropertiesService trên GAS hoặc file ngoài dự án), và ghi tên két vào .gitignore để không bao giờ vô tình mang ra phố (đẩy lên GitHub/Vercel).\n2. Fail-Closed Auth & Server Trust (Cúp điện là đóng cổng): Bác bảo vệ cổng trường khi cúp điện không soi được thẻ học sinh thì PHẢI ĐÓNG CỔNG TỪ CHỐI (Fail-Closed). Nếu bác tặc lưỡi 'thôi ai cầm thẻ dài 24cm cứ cho qua đại' (Fail-Open) là kẻ gian lẻn vào sạch! Tương tự, máy chủ tự chấm điểm, tự kiểm mật mã (Server Trust), không tin lời khai 'tôi là Worker đây, đưa 18 Key cho tôi'.\n3. CORS & CSP (Danh sách khách mời): CORS chỉ cho phép đúng người đi từ cửa nhà mình (tên miền Vercel chính chủ) gọi vào API. Đặt dấu sao (*) nghĩa là mở toang cổng cho mọi trang web lạ trên thế giới gọi chùa API Key của bạn!\n4. PII & Access Control (Sổ liên lạc riêng từng nhà): Điểm số, tên học sinh, lịch sử phạt là PII — máy chủ chỉ lọc trả đúng 1 dòng của con nhà phụ huynh đó, tuyệt đối không gửi cả file danh sách 40 học sinh về trình duyệt rồi mới giấu bằng CSS.",
    "flow": [
      "Trình duyệt gửi yêu cầu kèm thẻ phiên",
      "Hàng rào CORS kiểm tra đúng tên miền",
      "Cổng Auth Fail-Closed kiểm tra PIN/Secret trên Server",
      "Chỉ trả đúng PII của người đó (0 lộ Key)"
    ],
    "mythVsReality": [
      [
        "App của mình nhỏ, ít người biết link, nên để CORS * hay lưu tạm Token trong file JSON cũng chẳng sao.",
        "Các con bot tự động trên mạng quét GitHub và các link Vercel mỗi giây — chỉ cần 1 file lộ Token hoặc 1 cổng API quên khóa mật mã là 18 API Key bị đốt sạch trong 5 phút!"
      ],
      [
        "Chỉ cần ẩn nút Admin bằng CSS là học sinh không bấm được.",
        "Học sinh rành công nghệ bấm F12 là bật lại nút hoặc tự gửi lệnh POST thẳng lên Apps Script. Quyền hạn BẮT BUỘC phải chặn ở tầng Backend (Server Trust)!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "BÁO ĐỘNG ĐỎ P0: (1) api/ai-proxy.js dòng 342: nhánh catch Fail-Open cho qua bất kỳ chuỗi >=24 ký tự khi GAS chậm; (2) Code.gs dòng 374: tin workerRole không đòi mật mã -> nguy cơ lộ trọn 18 Key + GH Token; (3) CORS mở dấu *."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Điểm cộng: Code.gs đã có verifySensitiveActionAuth_ (PIN SHA-256 Fail-Closed) và bảo vệ 00_SYSTEM. Điểm trừ P0: vỏ Deployer lưu git_pat_token trần trong config_deploy.json và kho Web phơi lộ 28 file Code_gs_* ngay gốc Vercel."
      },
      {
        "app": "S16",
        "good": true,
        "text": "Tấm gương Bảo mật: có 00A_Audit_Security.gs, vercel.json đủ Security Headers + CSP chặt, Parent Portal khóa PIN riêng từng gia đình và che danh tính PvP từ máy chủ."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Giữ tốt việc lưu dàn key trong PropertiesService + tách riêng luồng Auth; cần rà soát lại 3 vị trí URL/ID nhạy cảm đang dính trong index.html và thêm nhánh staging trước khi deploy."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Tự hỏi 1 câu duy nhất: 'Nếu 1 người lạ lấy được link trang web của mình và mở F12 lên, họ có lấy được API Key, gọi chùa AI, hay xem trộm điểm của người khác không?'"
      ],
      [
        "Chuẩn bị gì",
        "Tách toàn bộ Key/Token vào PropertiesService (GAS) / Environment Variables (Vercel) / thư mục User ngoài repo."
      ],
      [
        "Giao AI gì",
        "Luôn kẹp yêu cầu: 'Fail-Closed 100% ở mọi nhánh catch, bắt buộc APP_SECRET cho mọi Worker endpoint, khóa CORS đúng domain Vercel'."
      ],
      [
        "Double-Check gì",
        "Bấm F12 -> Sources -> Ctrl+Shift+F tìm AIza / gsk_ / ghp_ phải ra ĐÚNG 0 kết quả; thử gửi 1 request không có mật mã phải bị chặn 100%."
      ],
      [
        "Khóa luật gì",
        "Gắn Gate 3 (Quét lộ bí mật tự động) vào QA Auditor trước mọi lần Push — hễ dính 1 key trần là khóa nút Push!"
      ]
    ],
    "prompts": [
      {
        "title": "Kiểm Toán 4 Lỗ Hổng Bảo Mật P0 (Cấm Sửa Trước Khi Báo Cáo)",
        "tier": "S+",
        "body": "VAI TRÒ: Kiểm toán viên Bảo mật Độc lập (khắt khe, CẤM sửa code ngay).\nKiểm tra dự án [MEDFLOW/ELT/S16/VAM] theo đúng 4 chốt P0:\n1. Có nhánh catch xác thực nào Fail-Open (trả ok:true khi timeout/lỗi) không?\n2. Có endpoint Worker/Proxy nào tin tham số từ client mà không bắt buộc APP_SECRET không?\n3. CORS có đang mở dấu * không?\n4. Có PAT Token, API Key hay file Backend lộ trên gốc công khai không?\nTrích đúng Tên file + Số dòng + Mức độ nghiêm trọng."
      },
      {
        "title": "Lập Bản Vá Phẫu Thuật Fail-Closed & CORS Whitelist Cho MedFlow",
        "tier": "S",
        "body": "Áp dụng trên nhánh staging của MedFlow:\n1. Tại api/ai-proxy.js dòng 342 (verifyCallerAuth): đổi nhánh catch sang Fail-Closed trả { ok: false, authRequired: true }.\n2. Khóa Access-Control-Allow-Origin về đúng tên miền Vercel của tôi.\n3. Tại Code.gs dòng 374: bắt buộc mọi workerAction và fetchVercelAiBridgePoolV190 kiểm tra khớp APP_SECRET.\nTrình bày Diff trước khi lưu và viết 2 lệnh kiểm thử giả lập chứng minh request trái phép bị chặn 100%."
      }
    ],
    "improves": [
      {
        "title": "[P0 KHẨN] Vá 2 lỗ hổng Fail-Open Auth & Worker Secret trên MedFlow + Khóa CORS",
        "apps": [
          "MEDFLOW"
        ],
        "impact": "P0",
        "detail": "Đóng ngay 2 cửa sau đang mở toang có thể làm lộ trọn 18 API Key + GitHub Token khi GAS chậm mạng hoặc có request giả mạo workerRole.",
        "fileHint": "api/ai-proxy.js (dòng 342, 1966) & Code.gs (dòng 374)",
        "noGo": "Giữ nguyên link /exec và hoạt động bình thường của người dùng đã đăng nhập hợp lệ.",
        "testCheck": "Gửi token rác 24 ký tự lúc GAS lỗi và gọi POST workerRole thiếu APP_SECRET -> cả 2 bị chặn 100%.",
        "lockRule": "100% nhánh catch xác thực bắt buộc Fail-Closed (ok: false); cấm CORS * và bắt buộc APP_SECRET cho mọi Worker endpoint."
      },
      {
        "title": "[P0 KHẨN] Chuyển git_pat_token ra ngoài ELT Deployer & gỡ 28 file Code_gs_* lộ trên Vercel",
        "apps": [
          "ELT"
        ],
        "impact": "P0",
        "detail": "Không lưu PAT Token trong config_deploy.json nằm trong thư mục dự án và xóa toàn bộ bản sao Backend cũ đang phơi trên thư mục gốc web công khai.",
        "fileHint": "config_deploy.json & C:\\DuAn\\soan-bai-2027\\Code_gs_V10_*",
        "noGo": "Giữ nguyên gas_backend/Mã.js và gas_deployment_id cố định.",
        "testCheck": "Truy cập URL Code_gs_V10_10_8_FULL.js ra 404; quét thư mục dự án ra 0 chuỗi ghp_.",
        "lockRule": "100% PAT Token cất tại thư mục User ngoài repo; cấm để file .gs/Code_gs_* ở gốc Web Vercel."
      }
    ],
    "quiz": [
      {
        "q": "Trong `api/ai-proxy.js` (MedFlow), khi Google Apps Script bị chậm mạng và rơi vào nhánh `catch`, code nên làm gì để đạt chuẩn Fail-Closed?",
        "options": [
          "A. Cho qua tạm nếu chuỗi token dài >= 24 ký tự kẻo người dùng phải chờ",
          "B. Từ chối ngay lập tức (`ok: false`) và báo lỗi mạng trung thực để người dùng bấm thử lại",
          "C. Tự động cấp quyền Admin",
          "D. Tắt luôn kiểm tra đăng nhập trong 5 phút"
        ],
        "ans": 1,
        "explain": "Fail-Closed có nghĩa là hễ không xác minh được danh tính (dù do cúp mạng hay timeout) thì BẮT BUỘC ĐÓNG CỬA từ chối!"
      },
      {
        "q": "Tại sao đặt `Access-Control-Allow-Origin: *` trên cổng `api/ai-proxy.js` lại nguy hiểm?",
        "options": [
          "A. Vì dấu * làm web chạy chậm hơn",
          "B. Vì nó cho phép bất kỳ trang web lạ nào trên Internet gửi yêu cầu trực tiếp vào cổng AI của bạn để xài ké",
          "C. Vì điện thoại iPhone không đọc được dấu *",
          "D. Vì Vercel thu phí khi có dấu *"
        ],
        "ans": 1,
        "explain": "Khóa CORS về đúng tên miền Vercel của riêng bạn giúp chặn các trang web ngoài nhúng cổng AI của bạn để ăn cắp hạn mức."
      },
      {
        "q": "Khi muốn bảo vệ điểm số học sinh trên Parent Portal (S16), cách làm nào là đúng chuẩn PII & Server Trust?",
        "options": [
          "A. Tải toàn bộ danh sách 150 học sinh về điện thoại phụ huynh rồi dùng CSS ẩn 149 bạn kia đi",
          "B. Phụ huynh gửi Mã HS + PIN lên máy chủ GAS -> Máy chủ xác thực xong CHỈ trả về đúng JSON của duy nhất học sinh đó",
          "C. Cho xem chung cả lớp cho minh bạch",
          "D. Lưu mật khẩu phụ huynh công khai trong file index.html"
        ],
        "ans": 1,
        "explain": "Chỉ ẩn bằng CSS thì mở F12 Network vẫn đọc được trọn điểm cả lớp. Máy chủ phải xác thực và chỉ gửi về đúng dữ liệu của người có quyền!"
      },
      {
        "q": "Sau khi deploy bản mới, thao tác 10 giây nào trên Chrome giúp bạn tự Double-Check xem mình có vô tình làm lộ API Key ra Frontend không?",
        "options": [
          "A. Nhìn màn hình xem có đẹp không",
          "B. Bấm F12 -> Sources -> Ctrl+Shift+F gõ tìm `AIza`, `gsk_`, `ghp_` phải ra đúng 0 kết quả",
          "C. Khởi động lại laptop",
          "D. Xóa lịch sử trình duyệt"
        ],
        "ans": 1,
        "explain": "Quét Ctrl+Shift+F trong tab Sources của F12 là bài kiểm tra nhanh và chắc chắn nhất để bảo đảm 0 API Key bị dán cứng trong code web."
      }
    ]
  }
});
