/* FILE: data/apps_profile.js | HO SO X-RAY DAY DU 4 APP THAT + 12 THE BENH THUC TE NAP SAN */
window.HV_DATA.apps = {
  "S16": {
    "id": "S16",
    "name": "TRẢ BÀI CHỮA LÀNH S16 (v3.38 + OCR Studio)",
    "score": "7.5 / 10",
    "verdict": "Mạnh nhất dàn — Chuẩn gần Production",
    "scale": "372 files | 118.513 dòng code | 395 ảnh WebP",
    "stack": "HTML/CSS 2D Neo-Brutalism (Vercel) + 40 file GAS (<=420L) + 4 khối Google Sheets (L6–L9) + OCR Studio Python + Robot Playwright POV",
    "nogo": "Khóa 100% phong cách Neo-Brutalism Vibe Hoàng Cung gốc (cấm dùng !important lách khóa SHA-256); chỉ xưng 'thầy/bạn' (cấm gọi 'bé'); tối ưu điện thoại học sinh 2GB RAM.",
    "strengths": [
      "Chia mô-đun rất kỷ luật: 40 file .gs và 57 file Frontend đều <=420 dòng; nằm ngoài OneDrive.",
      "Có đầy đủ lưới bảo vệ chuẩn kỹ sư: GEMINI.md, LOCKED_RULES_LEDGER.json (Gate 10), CSP chặt, tách sandbox.html (staging) khỏi index.html.",
      "Có bộ kiểm thử 3 tầng + Robot POV Playwright tự chụp Snapshot -> Test -> Double-Check 6 Tab Sheets -> Tự hoàn nguyên.",
      "ocr_studio/ tối ưu riêng cho laptop 12GB RAM / MX130 (0 PyTorch bloat), giữ thẻ <u> và có sẵn 5 mẫu Golden Benchmark."
    ],
    "lights": [
      [
        "1. Git cục bộ & Rollback (chưa có .git)",
        false,
        "U1.2.1"
      ],
      [
        "2. Tách Staging / Prod (rất tốt)",
        true,
        "U0.2.2"
      ],
      [
        "3. Bí mật, PIN phụ huynh & PII",
        true,
        "U0.2.1"
      ],
      [
        "4. LockService & Sổ cái 0V",
        true,
        "U3.2.2"
      ],
      [
        "5. Độ bền lỗi & 5 UI States",
        true,
        "U3.2.2"
      ],
      [
        "6. Log chuẩn (Python dùng 192 print, 0 logging)",
        false,
        "U4B.1"
      ],
      [
        "7. Khóa luật & Code cứng vs AI",
        true,
        "U0.3.2"
      ],
      [
        "8. Robot POV (còn 5 ca FAIL gần nhất)",
        false,
        "U4A.3"
      ],
      [
        "9. Máy 2GB RAM (HTML 1.22MB no-store + 2 ảnh >236KB)",
        false,
        "U4A.1"
      ],
      [
        "10. Tách module <=420 & GEMINI.md",
        true,
        "U2.1.2"
      ]
    ],
    "files": [
      [
        "GEMINI.md & docs/LOCKED_RULES_LEDGER.json",
        "Hiến pháp dự án & Sổ khóa luật Gate 10 chống AI quên quy chuẩn"
      ],
      [
        "frontend/css_theme.css",
        "Áo giáp Neo-Brutalism gốc được khóa bằng dấu vân tay SHA-256"
      ],
      [
        "frontend/css_v2_design_system.css",
        "Lớp CSS mới đang dùng dày đặc !important ghi đè áo giáp gốc (cần chốt 1 chuẩn)"
      ],
      [
        "backend/01_Schema_And_Ledger.gs",
        "Sổ cái độc quyền cộng/trừ Vàng bọc trong LockService"
      ],
      [
        "backend/00A_Audit_Security.gs",
        "Cổng kiểm soát mã học sinh, PIN phụ huynh SHA-256 và phân quyền"
      ],
      [
        "GS_CAN_EDIT/ (80 file nhân đôi)",
        "Bản copy thừa song song với backend/ — dễ gây lệch nguồn chân lý"
      ],
      [
        "5_TEST_2_CUA_SO_POV.bat",
        "Robot test 2 cửa sổ (dòng 53 đang gọi nhầm tên file .bat cũ)"
      ],
      [
        "ocr_studio/modules/stage3_ocr_hybrid.py",
        "Động cơ xoay API Key Gemini/Groq & tự hạ cấp RapidOCR offline"
      ]
    ],
    "xrayCards": [
      {
        "ref": "XRAY_S16_01",
        "kind": "bug",
        "impact": "P1",
        "unitId": "U4A.2",
        "title": "AI lách khóa SHA-256 bằng !important trong css_v2_design_system.css",
        "detail": "css_theme.css được giữ nguyên từng byte để qua Gate 9, nhưng css_v2_design_system.css dùng !important đè nền chấm bi và viền đậm Neo-Brutalism gốc; hash css_v15_addons.css cũng lệch giữa AUDIT_BASELINE và BUILD_MANIFEST.",
        "fileHint": "frontend/css_v2_design_system.css & AUDIT_BASELINE.json",
        "noGo": "Không làm vỡ bố cục mobile 360px hay xóa tính năng đang chạy.",
        "testCheck": "Chốt 1 nguồn chân lý giao diện, thêm cổng QA cấm !important ghi đè token gốc trái phép.",
        "lockRule": "Cấm dùng !important trong file CSS bổ sung để ghi đè token giao diện gốc trong css_theme.css."
      },
      {
        "ref": "XRAY_S16_02",
        "kind": "bug",
        "impact": "P1",
        "unitId": "U4A.3",
        "title": "Đóng sạch 5 ca FAIL Robot POV & sửa gọi sai tên file trong 5_TEST_2_CUA_SO_POV.bat",
        "detail": "Lần chạy AUTO_SILENT_20261231_110958 vẫn còn 5 ảnh FAIL (G3_s6, G7_s13/15/16/17); dòng 53 của 5_TEST_2_CUA_SO_POV.bat gọi nhầm 1_CLICK_AUTO_TEST_NGAM_A_Z.bat thay vì 4_TEST_NGAM_A_Z.bat.",
        "fileHint": "5_TEST_2_CUA_SO_POV.bat (dòng 53) & _BAO_CAO_ROBOT_POV/",
        "noGo": "Không tắt bớt ca test để qua cổng giả tạo.",
        "testCheck": "Chạy 4_TEST_NGAM_A_Z.bat trên Staging đạt 0 FAIL và tự hoàn nguyên 6 Tab Sheets.",
        "lockRule": "Chỉ gộp nhánh staging sang main khi Robot POV 3 tầng đạt 0 FAIL và Ledger lệch 0V."
      },
      {
        "ref": "XRAY_S16_03",
        "kind": "improve",
        "impact": "P1",
        "unitId": "U4A.1",
        "title": "Tối ưu tải cho máy 2GB RAM: bỏ no-store cho gói 1.22MB & nén 2 ảnh >236KB",
        "detail": "index.html & sandbox.html nặng 1.22MB (14.908 dòng) đang đặt Cache-Control: no-store bắt máy học sinh tải lại toàn bộ mỗi lần mở; 2 ảnh v3_dao_full.webp (237KB) & v3_mai_full.webp (239KB) cần nén <80KB.",
        "fileHint": "vercel.json, scripts/build_s16_html.py, assets/v3_dao_full.webp & v3_mai_full.webp",
        "noGo": "Không để học sinh bị kẹt bản cũ khi thầy cập nhật đề/tính năng mới.",
        "testCheck": "Giả lập mạng Slow 4G + CPU 4x trên Chrome DevTools tải mượt, ảnh <80KB.",
        "lockRule": "Mọi ảnh WebP trên S16 phải <=80KB (trừ banner chính <=100KB) và áp dụng Cache-Busting theo buildId."
      },
      {
        "ref": "XRAY_S16_04",
        "kind": "improve",
        "impact": "P1",
        "unitId": "U1.2.1",
        "title": "Gắn .git cục bộ thật & bỏ nhân đôi 80 file thừa trong GS_CAN_EDIT/",
        "detail": "Thư mục S16 đang chạy ở bản '... - Copy' không có .git cục bộ và nhân đôi 80 file (.gs + .gs.txt) trong GS_CAN_EDIT/ song song với backend/.",
        "fileHint": "Thư mục gốc S16 & GS_CAN_EDIT/",
        "noGo": "Không làm mất khả năng copy file .gs.txt trên mobile nếu cần (chỉ sinh vào thư mục bị .gitignore bỏ qua).",
        "testCheck": "Có .git thật (main + staging), backend/ là nguồn chân lý duy nhất.",
        "lockRule": "Chỉ sửa backend/*.gs làm SSOT; cấm giữ bản sao mã nguồn song song trong repo."
      }
    ]
  },
  "VAM": {
    "id": "VAM",
    "name": "VAM CLOUD PRO (v13.1.0)",
    "score": "6.5 / 10",
    "verdict": "Kiến trúc đa làn rất tốt — Lỗi ở khâu Deploy & Cache",
    "scale": "152 files | 60.763 dòng code | 3 GitHub Actions Workers",
    "stack": "PWA Mobile-First (Vercel) + 19 file GAS (<=420L) + Worker Drive 5TB + 3 Làn GitHub Actions (Video/Book/Forum) + PC Edge Bridge",
    "nogo": "Giữ nguyên quy trình 4 Bước Màu, hàm VamVault.bumpRev() và định dạng PACK:: trên Records_Index; không dùng regex tham lam cắt captionTracks.",
    "strengths": [
      "Chia mô-đun sạch cả Frontend lẫn Backend (<=420 dòng), có GEMINI.md + 8 Living Docs + QA Auditor + Regression Tests.",
      "Tách 3 làn GitHub Actions Worker độc lập (VIDEO, BOOK, FORUM) với lịch Cron tiết kiệm 6 tiếng/lần.",
      "Có đầy đủ PWA (manifest, sw.js, share_target), LockService và Edge Browser Worker đọc cookie không khóa DB Chrome."
    ],
    "lights": [
      [
        "1. Git cục bộ (đang ở Downloads, chưa .git)",
        false,
        "U1.1.1"
      ],
      [
        "2. Tách Staging / Prod (đẩy thẳng main)",
        false,
        "U1.2.1"
      ],
      [
        "3. Bí mật & Xác thực",
        true,
        "U0.2.1"
      ],
      [
        "4. LockService & bumpRev() Delta Sync",
        true,
        "U3.2.1"
      ],
      [
        "5. Script deploy .bat (P0: quên thư mục vam_video_engine/)",
        false,
        "U1.2.2"
      ],
      [
        "6. Log chuẩn (Python dùng 106 print, 0 logging)",
        false,
        "U4B.1"
      ],
      [
        "7. Kiến trúc 3 Làn Worker tiết kiệm 0đ",
        true,
        "U4B.2"
      ],
      [
        "8. Bộ QA Auditor & Regression Tests",
        true,
        "U0.3.2"
      ],
      [
        "9. Mobile (HTML 1.51MB, 292 localStorage, sw.js thiếu no-cache)",
        false,
        "U4A.2"
      ],
      [
        "10. Tách module <=420 & 8 Living Docs",
        true,
        "U0.1.2"
      ]
    ],
    "files": [
      [
        "1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat",
        "Script đẩy GitHub đang liệt kê cứng 23 file và BỎ SÓT nguyên thư mục cloud_worker/vam_video_engine/"
      ],
      [
        "sw.js",
        "Người gác kho PWA — đang thiếu { cache: 'no-cache' } nên điện thoại dễ kẹt bản cũ"
      ],
      [
        "backend/00_Vam_Core.gs & 02_Vam_DriveVault.gs",
        "Lõi Schema COL_MAP, khóa LockService và hàm bumpRev() cho Delta Sync"
      ],
      [
        "backend/17_Vam_Lane_Orchestrator.gs",
        "Nhạc trưởng đánh thức độc lập 3 làn Video / Book PDF / Forum"
      ],
      [
        "cloud_worker/vam_cloud_worker.py",
        "Công nhân chính 1.543 dòng (hơi phình, cần tách gọn & thay print bằng logging)"
      ],
      [
        "pc_bridge/vam_edge_browser_worker.py",
        "Cầu nối PC dùng Microsoft Edge lấy bình luận FB & bài diễn đàn"
      ]
    ],
    "xrayCards": [
      {
        "ref": "XRAY_VAM_01",
        "kind": "bug",
        "impact": "P0",
        "unitId": "U1.2.2",
        "title": "Script 1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat bỏ sót 4 file trong vam_video_engine/",
        "detail": "Mảng $deployNames chỉ liệt kê cứng 23 file, quên hoàn toàn thư mục cloud_worker/vam_video_engine/ (__init__.py, forum_runner.py, prompts_and_gates.py, yt_captions.py) và lệch 3 số phiên bản (v8.3.1 / v11.2.0 / v13.1.0).",
        "fileHint": "1_CLICK_DAY_FULL_LEN_GITHUB_VAM.bat (mảng $deployNames)",
        "noGo": "Không đẩy nhầm thư mục _BAN_GIAO_CHAT_MOI_DE_AUDIT/ hay file backup lên GitHub.",
        "testCheck": "Chuyển sang dùng Git thật hoặc quét đệ quy tự động, xác nhận 100% file trong cloud_worker/ đều lên GitHub.",
        "lockRule": "Cấm liệt kê cứng tên file trong script deploy — bắt buộc dùng Git hoặc quét đệ quy theo danh sách thư mục chuẩn."
      },
      {
        "ref": "XRAY_VAM_02",
        "kind": "improve",
        "impact": "P1",
        "unitId": "U4A.1",
        "title": "Thêm { cache: 'no-cache' } vào sw.js & dọn trần 292 localStorage",
        "detail": "sw.js đang dùng fetch(e.request) không kèm no-cache dễ dính HTTP cache cũ khi cập nhật; index.html 1.51MB có tới 292 điểm gọi localStorage có nguy cơ đụng trần 5MB trình duyệt di động.",
        "fileHint": "sw.js & frontend/vam_core.js",
        "noGo": "Không làm mất dữ liệu ghi chú riêng, Study Packs hay tiến độ đọc đang lưu trên máy người dùng.",
        "testCheck": "Đẩy 1 bản sửa nhỏ lên Staging -> mở điện thoại tự nhận bản mới trong 1 lần tải lại.",
        "lockRule": "Mọi Service Worker Network-First bắt buộc dùng fetch(new Request(req, { cache: 'no-cache' })); dữ liệu lớn >100KB đẩy sang IndexedDB có LRU."
      },
      {
        "ref": "XRAY_VAM_03",
        "kind": "improve",
        "impact": "P1",
        "unitId": "U1.1.1",
        "title": "Chuyển VAM khỏi Downloads\\ sang C:\\Dev\\vam-2k7\\ có Git (main/staging) & requirements.txt",
        "detail": "Toàn bộ dự án đang nằm trong Downloads\\, không có .git cục bộ, đẩy thẳng nhánh main và chưa có requirements.txt cho pc_bridge.",
        "fileHint": "Thư mục gốc VAM & pc_bridge/",
        "noGo": "Không đứt liên kết link /exec và GitHub Secrets hiện có.",
        "testCheck": "Clone sạch về C:\\Dev\\vam-2k7\\ có đủ nhánh main + staging và .gitignore chuẩn.",
        "lockRule": "Mọi dự án phải nằm trong C:\\Dev\\ ngoài Downloads/OneDrive và có đủ nhánh main + staging."
      }
    ]
  },
  "MEDFLOW": {
    "id": "MEDFLOW",
    "name": "MEDFLOW STUDIO (V20.21 PRO)",
    "score": "3.5 / 10",
    "verdict": "Báo động đỏ — 2 Lỗ hổng Bảo mật P0 & Siêu Monolith",
    "scale": "27 files | 31.751 dòng + index.html 3.22 MB | 2 Workers",
    "stack": "Monolith HTML 3.22MB + Vercel Serverless /api/ai-proxy (2.070L) + Monolith Code.gs (22.653L) + 2 GitHub Workers (4.362L) + Bedside PWA",
    "nogo": "Giữ nguyên link /exec đang chạy; bảo toàn tuyệt đối khóa Google Drive riêng từng User & tính năng 0-urlfetch Vercel.",
    "strengths": [
      "Kiến trúc ý tưởng rất mạnh: Vercel /api/ai-proxy giải phóng hạn mức 20.000 urlfetch/ngày của Apps Script; tách Video Worker & Doc Worker có chống chết đói hàng chờ (TOPIC-INTERLEAVE).",
      "Có Resumable Upload Drive (không giới hạn 50MB), chia đoạn Audio tránh trần 25MB Groq, hỗ trợ Android Termux IP Việt Nam.",
      "sw.js đã viết chuẩn Network-First kèm cache: no-cache và có riêng Bedside PWA siêu nhẹ để tra cứu offline."
    ],
    "lights": [
      [
        "1. Git cục bộ (đang ở Downloads, chưa .git)",
        false,
        "U1.1.1"
      ],
      [
        "2. Tách Staging / Prod (đẩy thẳng main)",
        false,
        "U1.2.1"
      ],
      [
        "3. BẢO MẬT P0: Fail-Open Auth + Worker Secret",
        false,
        "U3.1.1"
      ],
      [
        "4. LockService & PropertiesService",
        true,
        "U0.2.2"
      ],
      [
        "5. Cron 10 phút/lần đốt phút GitHub Actions",
        false,
        "U4B.2"
      ],
      [
        "6. Hộp đen Log & Thanh pin 18 Key LIVE",
        true,
        "U0.1.2"
      ],
      [
        "7. CORS * mở cửa cho mọi web lạ gọi ké",
        false,
        "U3.1.1"
      ],
      [
        "8. Bộ test tự động (0 file test)",
        false,
        "U0.3.2"
      ],
      [
        "9. Mobile (index.html 3.22MB quá nặng)",
        false,
        "U4A.1"
      ],
      [
        "10. Siêu Monolith (Code.gs 22.653L + Worker 4.362L)",
        false,
        "U5.1.2"
      ]
    ],
    "files": [
      [
        "1_UPLOAD_LEN_GITHUB_VERCEL/api/ai-proxy.js",
        "Cổng AI 2.070 dòng — DÒNG 342 LỖI P0 Fail-Open (catch cho qua chuỗi 24 ký tự) & CORS *"
      ],
      [
        "2_COPY_VAO_APPS_SCRIPT/Code.gs",
        "Siêu Monolith 22.653 dòng — DÒNG 374 LỖI P0 tin workerRole gửi từ ngoài không đòi mật mã"
      ],
      [
        "1_UPLOAD_LEN_GITHUB_VERCEL/index.html",
        "Toàn bộ Mặt tiền nhồi chung 1 file 3.22 MB khiến điện thoại yếu tải nặng"
      ],
      [
        "1_UPLOAD_LEN_GITHUB_VERCEL/cloud_worker/medflow_cloud_worker.py",
        "Công nhân 4.362 dòng xử lý Video/TikTok/PDF/PubMed"
      ],
      [
        ".github/workflows/medflow-cloud-worker.yml",
        "Đặt lịch Cron */10 (144 lần/ngày) rất tốn phút miễn phí GitHub Actions"
      ]
    ],
    "xrayCards": [
      {
        "ref": "XRAY_MED_01",
        "kind": "bug",
        "impact": "P0",
        "unitId": "U3.1.1",
        "title": "[P0 KHẨN] Vá Auth Fail-Open ở api/ai-proxy.js (L342) & Khóa CORS theo tên miền",
        "detail": "Trong verifyCallerAuth (dòng 342), nhánh catch trả về { ok: tok.length >= 24 } -> khi GAS chậm mạng, bất kỳ ai gửi chuỗi ngẫu nhiên 24 ký tự đều dùng chùa 18 API Key; đồng thời Access-Control-Allow-Origin: * cho mọi web ngoài gọi trực tiếp.",
        "fileHint": "1_UPLOAD_LEN_GITHUB_VERCEL/api/ai-proxy.js (dòng 342 & 1966)",
        "noGo": "Không làm gián đoạn người dùng đã đăng nhập hợp lệ trên medflow-studio.vercel.app.",
        "testCheck": "Gửi request POST với token rác 24 ký tự lúc GAS lỗi -> phải trả ok:false; request từ domain lạ bị chặn CORS.",
        "lockRule": "100% nhánh catch xác thực bắt buộc Fail-Closed (ok: false); cấm Access-Control-Allow-Origin: * trên API Proxy."
      },
      {
        "ref": "XRAY_MED_02",
        "kind": "bug",
        "impact": "P0",
        "unitId": "U3.1.1",
        "title": "[P0 KHẨN] Khóa chặt Worker Secret tại Code.gs (L374) chống lộ trọn 18 Key & GH Token",
        "detail": "Code.gs cho qua xác thực với mọi request có workerRole='MEDFLOW_CLOUD_WORKER' (hoặc workerActions không gửi authToken), trong khi api/ai-proxy.js gọi fetchVercelAiBridgePoolV190 không gửi appSecret -> nếu WEBHOOK_SECRET chưa bật, người ngoài có thể lấy sạch 18 Key + GitHub Token bằng 1 lệnh POST.",
        "fileHint": "2_COPY_VAO_APPS_SCRIPT/Code.gs (dòng 374) & api/ai-proxy.js (dòng 351)",
        "noGo": "Giữ nguyên link /exec và đồng bộ đúng biến môi trường APP_SECRET trên Vercel + GitHub Secrets + GAS.",
        "testCheck": "Gọi POST fetchVercelAiBridgePoolV190 không có APP_SECRET -> máy chủ từ chối 100%.",
        "lockRule": "Mọi Worker endpoint (đặc biệt endpoint trả API Key/Token) bắt buộc kiểm tra APP_SECRET khớp 100% trên máy chủ."
      },
      {
        "ref": "XRAY_MED_03",
        "kind": "improve",
        "impact": "P1",
        "unitId": "U4B.2",
        "title": "Hạ lịch Cron GitHub Actions từ 10 phút/lần xuống 6 tiếng/lần (giữ đánh thức tức thì)",
        "detail": "Cả medflow-cloud-worker.yml và medflow-doc-worker.yml đang đặt cron '*/10 * * * *' chạy 288 lượt/ngày kể cả khi hàng đợi rỗng.",
        "fileHint": ".github/workflows/medflow-cloud-worker.yml & medflow-doc-worker.yml",
        "noGo": "Giữ nguyên repository_dispatch để bấm nút trên Web vẫn đánh thức Worker sau 3 giây.",
        "testCheck": "Kiểm tra tab Actions không còn chạy rỗng mỗi 10 phút; bấm nút trên Web vẫn chạy ngay.",
        "lockRule": "Không bao giờ đặt Cron GitHub Actions dày hơn 4–6 tiếng/lần khi đã có repository_dispatch."
      },
      {
        "ref": "XRAY_MED_04",
        "kind": "improve",
        "impact": "SCALE",
        "unitId": "U5.1.2",
        "title": "Phẫu thuật tách dần Siêu Monolith Code.gs (22.653L) & index.html (3.22MB) bằng Strangler Fig",
        "detail": "Code.gs 22.653 dòng, index.html 3.22MB, worker 4.362 dòng vượt xa ngưỡng bảo trì an toàn -> cần bọc test hồi quy rồi tách từng module <=420 dòng trên nhánh staging.",
        "fileHint": "Code.gs, index.html, api/ai-proxy.js, medflow_cloud_worker.py",
        "noGo": "Cấm đập bỏ xây lại 1 lần; chỉ tách từng phân hệ nhỏ (Auth -> KeyHub -> Router -> Nghiệp vụ).",
        "testCheck": "Sau mỗi chặng tách, 100% chức năng cốt lõi chạy nguyên vẹn và có thể Rollback trong 30 giây.",
        "lockRule": "Áp dụng Strangler Fig Pattern cho mọi file >1.000 dòng, mục tiêu <=420 dòng/file."
      }
    ]
  },
  "ELT": {
    "id": "ELT",
    "name": "ELT STUDIO 2027 (soan-bai-2027 V10.10.8)",
    "score": "5.0 / 10",
    "verdict": "Kỷ luật Sổ Lỗi rất tốt — Kho đang bị ô nhiễm nặng",
    "scale": "172 files | 259.254 dòng (85% là bản sao lịch sử + file S16 bị trộn)",
    "stack": "Git thật 99 commits + Monolith HTML 2.01MB + gas_backend/Mã.js (9.200L) + v91 Meta-Prompt Engine + 1-Click Deployer V2.2",
    "nogo": "Giữ nguyên bộ luật 1-bit Manga & xuất Plain Text => sạch MS Word; bảo vệ tuyệt đối thư mục 00_SYSTEM trên Drive.",
    "strengths": [
      "App duy nhất trong 4 App đã có .git cục bộ thật (99 commits) và nằm ngoài OneDrive (C:\\DuAn\\soan-bai-2027).",
      "Hồ sơ chống lặp lỗi xuất sắc: BUG_LEDGER.md theo dõi 123 lỗi (P0-01 -> L0-123), CODE_MAP.md, ACCEPTANCE_REPORT.md.",
      "Bảo mật Backend tốt: có verifySensitiveActionAuth_ (PIN SHA-256 Fail-Closed) & bảo vệ 00_SYSTEM khỏi Reset.",
      "Xuất sắc trong tư duy Code cứng vs AI: v91_meta_prompt_engine.js lắp prompt cơ học 0.05s, 0 tốn API."
    ],
    "lights": [
      [
        "1. Có Git cục bộ thật (99 commits)",
        true,
        "U1.2.1"
      ],
      [
        "2. Tách Staging (chỉ có 1 nhánh main)",
        false,
        "U1.2.1"
      ],
      [
        "3. Bảo mật (PAT trần ở Deployer + lộ 28 file Code_gs_*)",
        false,
        "U1.1.2"
      ],
      [
        "4. LockService & PIN SHA-256 Fail-Closed",
        true,
        "U0.2.1"
      ],
      [
        "5. Kho sạch (P0: nhiễm ~90 file S16 ngày 29/12)",
        false,
        "U1.1.2"
      ],
      [
        "6. Sổ Lỗi BUG_LEDGER 123 mục bài bản",
        true,
        "U0.3.2"
      ],
      [
        "7. Tách Code cứng v91_meta_prompt_engine",
        true,
        "U0.3.2"
      ],
      [
        "8. Cổng QA trước khi push ở auto_deployer.py",
        false,
        "U1.2.2"
      ],
      [
        "9. HTML 2.01MB no-store + BACKUPS phình 144MB",
        false,
        "U4A.1"
      ],
      [
        "10. Kiến trúc (Mã.js 9.200L + HTML 2.01MB Monolith)",
        false,
        "U5.1.2"
      ]
    ],
    "files": [
      [
        "gas_backend/Mã.js",
        "Hậu trường chính V10.10.8 (9.200 dòng) — đang bị lẫn 19 file .gs của S16 nằm cạnh trong gas_backend/backend/!"
      ],
      [
        "Code_gs_V10_8_1..10_8_FULL.js (27 file)",
        "220.000 dòng bản sao lịch sử đang lộ thiên ngay gốc web Vercel — cần gỡ bỏ ngay"
      ],
      [
        "v91/v91_meta_prompt_engine.js & v91_image_processor.js",
        "Tấm gương mẫu: bộ lắp prompt cơ học + lọc ảnh 1-bit photocopy siêu nhanh"
      ],
      [
        "BUG_LEDGER.md & CODE_MAP.md",
        "Tấm gương quản trị chống tái diễn (123 lỗi đã ghi chép nguyên nhân gốc)"
      ],
      [
        "auto_deployer.py & config_deploy.json (vỏ Deployer)",
        "Lưu git_pat_token trần, đẩy thẳng main không QA Gate & phình 144MB BACKUPS/"
      ]
    ],
    "xrayCards": [
      {
        "ref": "XRAY_ELT_01",
        "kind": "bug",
        "impact": "P0",
        "unitId": "U1.1.2",
        "title": "[P0 KHẨN] Gỡ ~90 file S16 bị thả nhầm ngày 29/12 & 28 bản Code_gs_* lộ thiên trên Vercel",
        "detail": "File BO_V9_FULL_ALL_IN_ONE.zip (của S16) bị thả nhầm vào DROP_ZIP_HERE làm trộn 24 file frontend/, 18 ảnh assets/, 11 JSON TS10 và 19 file .gs S16 vào gas_backend/backend/ (nguy cơ trùng hàm doGet/doPost); đồng thời 27 file Code_gs_V10_*_FULL.js đang phơi lộ trên gốc Vercel.",
        "fileHint": "C:\\DuAn\\soan-bai-2027 (gas_backend/backend/, frontend/, Code_gs_V10_*)",
        "noGo": "Giữ nguyên index.html, v91/*, gas_backend/Mã.js, BUG_LEDGER.md và CODE_MAP.md của ELT.",
        "testCheck": "Truy cập URL Code_gs_V10_10_8_FULL.js trên Vercel ra 404; gas_backend/ chỉ còn đúng Mã.js & appsscript.json; web ELT chạy bình thường 100%.",
        "lockRule": "Bắt buộc kiểm tra PROJECT_SIGNATURE.json trước khi giải nén ZIP; cấm đặt file .gs/Code_gs_* ở thư mục gốc Web."
      },
      {
        "ref": "XRAY_ELT_02",
        "kind": "bug",
        "impact": "P0",
        "unitId": "U1.2.1",
        "title": "Xóa git_pat_token trần khỏi config_deploy.json & gắn QA Gate + nén BACKUPS 144MB",
        "detail": "ELT Deployer V2.2 lưu PAT Token trần trong thư mục dự án, đẩy thẳng nhánh main không kiểm tra cú pháp, copy thô tạo 144.3MB BACKUPS/ và dùng except BaseException bắt nhầm SystemExit: 0.",
        "fileHint": "config_deploy.json, auto_deployer.py, setup_wizard.py",
        "noGo": "Giữ nguyên khả năng khóa cố định gas_deployment_id (/exec không đổi).",
        "testCheck": "0 token trần trong thư mục dự án; thả nhầm ZIP lạ bị chặn ngay; BACKUPS nén gọn <5MB.",
        "lockRule": "Lưu 100% PAT Token ngoài thư mục dự án; mọi script deploy bắt buộc chạy QA Gate + Khóa Chữ Ký."
      },
      {
        "ref": "XRAY_ELT_03",
        "kind": "improve",
        "impact": "SCALE",
        "unitId": "U5.1.2",
        "title": "Tách nhánh staging + dùng Strangler Fig chia gọn Mã.js (9.200L) & tối ưu Cache HTML 2.01MB",
        "detail": "Sau khi dọn sạch rác S16, tách nhánh staging cho soan-bai-2027, chuyển vercel.json khỏi no-store toàn diện cho /v91/* và tách dần Mã.js thành các module <=420 dòng.",
        "fileHint": "vercel.json, manifest.json, gas_backend/Mã.js",
        "noGo": "Không làm sai lệch 1 byte các luật xuất DOCX & 1-bit Manga đã khóa trong BUG_LEDGER.",
        "testCheck": "Chạy kiểm chứng trên Golden Dataset (Word gạch chân + Plain Text => + 4 khuôn V9.9) đạt 100%.",
        "lockRule": "Đồng bộ 1 nguồn phiên bản duy nhất từ version.json cho manifest.json, index.html và Mã.js."
      }
    ]
  },
  "NEW_APP": {
    "id": "NEW_APP",
    "name": "DÙNG CHUNG (SHARED CORE) & KHUÔN ĐÚC APP MỚI",
    "score": "Mục tiêu >= 8.5 / 10",
    "verdict": "Xây App #5, #6... vững ngay từ v1.00 — Không ăn may",
    "scale": "Áp dụng chung cho toàn hệ sinh thái hiện tại & tương lai",
    "stack": "Shared Toolkit (Deployer có Chữ Ký + QA 7 Cổng + KeyHub + Logger) + 2 Starter Blueprints (Web/PWA+GAS & Python+AI)",
    "nogo": "Tuyệt đối không nhân bản thủ công công cụ cũ đầy lỗi; mọi App mới bắt buộc sinh ra từ Khuôn Đúc đã kiểm định.",
    "strengths": [
      "Tất cả tinh hoa của 4 App cũ (tách <=420L của S16/VAM, BUG_LEDGER & Code cứng v91 của ELT, Vercel Proxy của MedFlow) được đúc thành 1 khuôn chuẩn.",
      "Sẵn sàng lộ trình Scale-Up lên Supabase, Cloudflare R2 và Multi-Tenant khi thương mại hóa."
    ],
    "lights": [
      [
        "1. Git main/staging ngay ngày 1",
        true,
        "U1.2.1"
      ],
      [
        "2. Khóa Chữ Ký PROJECT_SIGNATURE",
        true,
        "U1.2.2"
      ],
      [
        "3. Secrets ngoài repo + Fail-Closed Auth",
        true,
        "U0.2.1"
      ],
      [
        "4. COL_MAP & LockService mặc định",
        true,
        "U3.2.1"
      ],
      [
        "5. Đủ 5 UI States (0 báo xanh giả)",
        true,
        "U3.2.2"
      ],
      [
        "6. Rotating Logging chuẩn",
        true,
        "U4B.1"
      ],
      [
        "7. Việc cứng giao Code, mềm giao AI",
        true,
        "U0.3.2"
      ],
      [
        "8. Golden Dataset & Evals sẵn",
        true,
        "U4B.3"
      ],
      [
        "9. Tối ưu Mobile 2GB RAM ngay từ vỏ",
        true,
        "U4A.1"
      ],
      [
        "10. Sẵn cửa Scale-Up Supabase/R2/Multi-Tenant",
        true,
        "U5.2.1"
      ]
    ],
    "files": [
      [
        "C:\\Dev\\_SHARED_TOOLKIT\\",
        "Kho dùng chung duy nhất: Deployer có Chữ ký, QA Auditor 7 cổng, Logger xoay vòng"
      ],
      [
        "C:\\Dev\\_BLUEPRINTS\\web_pwa_gas\\",
        "Khuôn đúc App Web/PWA + Google Apps Script chuẩn 8.5/10"
      ],
      [
        "C:\\Dev\\_BLUEPRINTS\\python_ai_pipeline\\",
        "Khuôn đúc công cụ Python Local + .bat + Key Rotation + Golden Test"
      ]
    ],
    "xrayCards": [
      {
        "ref": "XRAY_SYS_01",
        "kind": "improve",
        "impact": "SCALE",
        "unitId": "U5.1.1",
        "title": "Hợp nhất Bộ Lõi Dùng Chung (_SHARED_TOOLKIT) chấm dứt sửa 1 lỗi phải vá 4 App",
        "detail": "Hiện cả 4 App đang tự viết 4 bản Deployer, KeyHub và Audit khác nhau. Gom về 1 bộ lõi chuẩn duy nhất để mọi bản nâng cấp bảo mật/Model mới áp dụng đồng loạt.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\",
        "noGo": "Không làm phức tạp quá mức cần cài Docker hay máy chủ trả phí.",
        "testCheck": "Dùng cùng 1 bộ Deployer + QA Gate đẩy thử thành công trên 2 App khác nhau có PROJECT_SIGNATURE riêng.",
        "lockRule": "Mọi công cụ hạ tầng (Deployer, Logger, QA Auditor) kế thừa từ _SHARED_TOOLKIT."
      },
      {
        "ref": "XRAY_SYS_02",
        "kind": "improve",
        "impact": "SCALE",
        "unitId": "U5.2.2",
        "title": "Đóng gói Bộ Lọc Học Liệu Plain Text Cứng (BAIGIAIDENROI_PlainText_Engine)",
        "detail": "1 module hậu xử lý cứng duy nhất bảo đảm 100% tài liệu ôn thi dán sạch vào MS Word (0 ký tự **/*, chỉ dùng mũi tên =>, giữ thẻ <u>) dùng chung cho ELT, S16, VAM và mọi app EdTech mới.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\plain_text_engine.js",
        "noGo": "Không dựa vào việc năn nỉ AI bằng prompt để giữ định dạng Plain Text.",
        "testCheck": "Chạy qua 10 mẫu Golden Test đạt 100% sạch markdown dán MS Word.",
        "lockRule": "Mọi xuất học liệu cho MS Word bắt buộc đi qua bộ lọc Plain Text cứng trước khi copy/tải."
      }
    ]
  }
};
