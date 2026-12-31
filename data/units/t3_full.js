/* FILE: data/units/t3_full.js | TANG 3 FULL: U3.1.1, U3.1.2, U3.2.1, U3.2.2 */
Object.assign(window.HV_DATA.units, {
  "U3.1.1": {
    "id": "U3.1.1",
    "mantra": "Lỗi mạng = ĐÓNG CỬA (Fail-Closed); Worker phải đưa đúng mật mã APP_SECRET; cấm CORS *!",
    "tldr": [
      "Bài thực hành quan trọng nhất toàn khóa: vá dứt điểm 2 lỗ hổng bảo mật P0 đang mở toang trên MedFlow (`api/ai-proxy.js` dòng 342 và `Code.gs` dòng 374) kèm khóa CORS.",
      "Thực hành kiểm chứng bằng 'bài test tấn công giả lập': tự gửi 2 yêu cầu giả không có mật mã để tận mắt thấy máy chủ chặn đứng 100%.",
      "Rà soát chéo S16, VAM, ELT để chắc chắn toàn hệ sinh thái đạt chuẩn 0 lỗ hổng P0 lộ Key."
    ],
    "eli6": "Hãy hình dung cổng kho tiền của MedFlow đang bị 3 khe hở chết người:\n• Khe hở 1 — Cúp điện mở cổng (`api/ai-proxy.js` dòng 342): Khi bác bảo vệ gọi điện hỏi trụ sở GAS mà bị nghẽn mạng (rơi vào nhánh `catch`), code cũ lại viết: *'Thôi cứ thấy ai cầm tờ giấy dài >=24 ký tự thì cho vào dùng chùa 18 API Key luôn!'*. Ta phải sửa thành **Fail-Closed**: cúp mạng = trả `{ ok: false, authRequired: true }`!\n• Khe hở 2 — Tin lời nói miệng (`Code.gs` dòng 374): Bất kỳ ai ngoài đường gửi 1 lá thư ghi `workerRole: 'MEDFLOW_CLOUD_WORKER'` đều được GAS tin tưởng mở kho lấy danh sách 18 Gemini/Groq Key + GitHub Token! Ta phải bắt buộc gửi kèm mật mã chung **`APP_SECRET`** lưu kín trên cả 3 nơi (Vercel Env, GitHub Secrets, GAS PropertiesService).\n• Khe hở 3 — Mở cửa đón mọi trang web lạ (`Access-Control-Allow-Origin: *`): Đổi dấu sao `*` thành đúng địa chỉ tên miền `https://medflow-studio.vercel.app` của riêng bạn.",
    "flow": [
      "1. Tạo 1 chuỗi APP_SECRET dài 32 ký tự cất vào Vercel + GAS + GitHub",
      "2. Vá `api/ai-proxy.js` L342 sang Fail-Closed + khóa CORS tên miền",
      "3. Vá `Code.gs` L374 bắt buộc khớp `APP_SECRET` cho mọi Worker",
      "4. Test tấn công giả lập (Token rác & thiếu Secret -> Chặn 100%)"
    ],
    "handsOn": [
      [
        "Tạo mật mã chung APP_SECRET & lưu kín ở 3 nơi",
        "Tạo 1 chuỗi ngẫu nhiên dài >=32 ký tự (không dấu cách). Dán vào: (1) Google Apps Script -> Cài đặt dự án -> Thuộc tính tập lệnh (`APP_SECRET`); (2) Vercel Project -> Settings -> Environment Variables (`APP_SECRET`); (3) GitHub Repo -> Settings -> Secrets (`APP_SECRET`).",
        "Mật mã trùng khớp 100% ở cả 3 máy chủ và 0 xuất hiện trong code."
      ],
      [
        "Vá phẫu thuật `api/ai-proxy.js` trên nhánh `staging` bằng Antigravity",
        "Mở `C:\\Dev\\medflow-studio\\` trên Antigravity (nhánh `staging`) -> dán Prompt mẫu 1 bên dưới -> soi kỹ Diff ở dòng 342 (`catch` trả `{ ok: false }`), dòng 351 (gửi kèm `appSecret: process.env.APP_SECRET`) và phần header CORS (chỉ cho phép domain Vercel của bạn).",
        "Diff gọn đúng ~15 dòng, không đụng 2.000 dòng còn lại của `ai-proxy.js`."
      ],
      [
        "Vá phẫu thuật `Code.gs` dòng 374 trên nhánh `staging`",
        "Yêu cầu Antigravity khóa hàm kiểm tra `workerRole` trong `Code.gs` dòng 374: chỉ cho qua khi `payload.appSecret === PropertiesService.getScriptProperties().getProperty('APP_SECRET')` (và `APP_SECRET` không được rỗng!).",
        "Thiếu `APP_SECRET` hoặc sai 1 ký tự -> GAS từ chối trả Key 100%."
      ],
      [
        "Chạy 2 bài test tấn công giả lập & xoay Key nếu từng lộ",
        "Mở Terminal nhờ Antigravity gửi 2 lệnh `curl` thử: (1) Gửi chuỗi rác 24 ký tự tới `/api/ai-proxy`; (2) Gọi thẳng `fetchVercelAiBridgePoolV190` tới `/exec` mà không gửi `appSecret`. Nếu thấy cả 2 trả `ok: false` / `401` -> ĐẠT 100%! Sau đó ghi luật vào `GEMINI.md`.",
        "Cả 2 yêu cầu giả lập đều bị chặn tuyệt đối; người dùng thật đăng nhập trên web vẫn chạy bình thường."
      ]
    ],
    "mythVsReality": [
      [
        "Chắc chẳng ai biết đường dẫn `/exec` của MedFlow đâu nên chưa cần vá ngay.",
        "Đường dẫn `/exec` nằm công khai ngay trong file `gas_config.json` trên trang web Vercel! Bất kỳ ai mở F12 trong 3 giây đều thấy được link đó — vá Fail-Closed + `APP_SECRET` là bắt buộc 100%."
      ],
      [
        "Sửa bảo mật ở Proxy là đủ rồi, khỏi cần sửa trong `Code.gs`.",
        "Nếu chỉ khóa Proxy mà quên khóa `Code.gs` thì kẻ xấu bỏ qua Proxy, gọi thẳng vào link `/exec` của Apps Script vẫn lấy được trọn bộ 18 Key! Phải khóa cả 2 cửa."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Mục tiêu cấp cứu số 1 của bài này: vá xong 2 lỗ hổng P0 + CORS là điểm Pháp y MedFlow bật vọt ngay từ 3.5 lên vùng an toàn bảo mật!"
      },
      {
        "app": "S16",
        "good": true,
        "text": "Đã làm rất chuẩn từ đầu (`00A_Audit_Security.gs` + CSP chặt trong `vercel.json`). Chỉ cần giữ vững khi thêm tính năng mới."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Hàm `verifySensitiveActionAuth_` trong `Code.gs` đã khóa Fail-Closed bằng PIN SHA-256 rất tốt — dùng làm tấm gương cho MedFlow."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Rà soát chéo thêm cổng `/api/ai-proxy` và 3 vị trí URL/ID trong `index.html` để đảm bảo khóa CORS tương tự."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mọi cửa sau dành cho Worker/Proxy đều phải được coi là công khai trên Internet — bắt buộc có mật mã thật."
      ],
      [
        "Chuẩn bị gì",
        "Cấu hình sẵn biến `APP_SECRET` trên Vercel, GAS PropertiesService và GitHub Secrets trước khi bật khóa."
      ],
      [
        "Giao AI gì",
        "Chỉ rõ đúng tên file + số dòng (dòng 342 `ai-proxy.js`, dòng 374 `Code.gs`) để vá phẫu thuật bằng Diff."
      ],
      [
        "Double-Check gì",
        "Tự chạy 2 bài test tấn công giả lập (không secret & token rác) xác nhận bị chặn 100%."
      ],
      [
        "Khóa luật gì",
        "Ghi cứng vào `GEMINI.md` dùng chung: 'Cấm Fail-Open Auth, cấm CORS *, bắt buộc APP_SECRET cho mọi Worker endpoint'."
      ]
    ],
    "prompts": [
      {
        "title": "Vá Phẫu Thuật 2 Lỗ Hổng P0 + CORS Trên MedFlow (Nhánh Staging)",
        "tier": "S",
        "body": "Đọc `GEMINI.md`. Thực hiện vá bảo mật P0 trên nhánh `staging` của MedFlow (CHỈ sửa đúng các dòng liên quan, trình bày Diff trước):\n1. `1_UPLOAD_LEN_GITHUB_VERCEL/api/ai-proxy.js` (dòng ~342 hàm `verifyCallerAuth`): đổi nhánh `catch` sang Fail-Closed `{ ok: false, authRequired: true }`; khi gọi GAS bridge (dòng ~351) gửi kèm `appSecret: process.env.APP_SECRET`; thay `Access-Control-Allow-Origin: *` bằng danh sách trắng domain Vercel của tôi.\n2. `2_COPY_VAO_APPS_SCRIPT/Code.gs` (dòng ~374): bắt buộc mọi `workerActions` và `workerRole` phải khớp `APP_SECRET` trong `PropertiesService` (nếu chưa cấu hình `APP_SECRET` -> từ chối).\n3. Xuất 2 lệnh test kiểm chứng yêu cầu giả mạo bị chặn 100%."
      },
      {
        "title": "Rà Soát Chéo Lỗ Hổng Fail-Open & CORS Trên 3 App Còn Lại",
        "tier": "S+",
        "body": "Quét toàn bộ các file Auth và API Proxy của [S16/VAM/ELT] tìm xem có nhánh `catch` nào đang trả `ok: true` hoặc header `Access-Control-Allow-Origin: *` không. Liệt kê đúng file + số dòng hoặc xác nhận Sạch 100%."
      }
    ],
    "improves": [
      {
        "title": "Hoàn tất vá P0 MedFlow + thiết lập `APP_SECRET` đồng bộ 3 máy chủ (GAS/Vercel/GitHub)",
        "apps": [
          "MEDFLOW"
        ],
        "impact": "P0",
        "detail": "Đóng kín hoàn toàn 2 lỗ hổng vượt xác thực và khóa CORS trên MedFlow, chấm dứt nguy cơ lộ 18 API Key và GitHub Token.",
        "fileHint": "api/ai-proxy.js (L342, L351, L1966) & Code.gs (L374)",
        "noGo": "Không làm gián đoạn người dùng hợp lệ và không thay đổi link `/exec` hiện tại.",
        "testCheck": "2 request giả mạo (token rác 24 ký tự & gọi Worker thiếu `APP_SECRET`) bị chặn 100%.",
        "lockRule": "Mọi cổng Auth/Worker bắt buộc Fail-Closed 100% và kiểm tra `APP_SECRET` không rỗng phía máy chủ."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao khi khóa `APP_SECRET` cho MedFlow, ta phải cài cùng một mật mã ở cả 3 nơi (GAS PropertiesService, Vercel Env và GitHub Secrets)?",
        "options": [
          "A. Cho tốn công hơn",
          "B. Vì Vercel Proxy và GitHub Worker đều cần gửi đúng mật mã đó sang GAS, còn GAS giữ bản đối chiếu bí mật — không nơi nào lộ ra code công khai",
          "C. Vì trình duyệt học sinh cần đọc mật mã đó",
          "D. Vì Google bắt buộc 3 mật khẩu khác nhau"
        ],
        "ans": 1,
        "explain": "Mật mã nằm 100% ở két biến môi trường của 3 máy chủ nói chuyện ngầm với nhau, trình duyệt người dùng không bao giờ nhìn thấy!"
      },
      {
        "q": "Điều gì xảy ra nếu ta đặt `if (storedSecret && payload.appSecret !== storedSecret)` nhưng lại QUÊN chưa cài `APP_SECRET` trong PropertiesService?",
        "options": [
          "A. Cổng tự động đóng kín",
          "B. Biến `storedSecret` bị rỗng nên câu lệnh `if` bỏ qua và MỞ TOANG CỬA (Fail-Open)! Phải viết: `if (!storedSecret || payload.appSecret !== storedSecret) return false;`",
          "C. GAS tự tạo mật mã mới",
          "D. Không gọi được API"
        ],
        "ans": 1,
        "explain": "Đây chính là nguyên nhân gốc của lỗ hổng ở MedFlow! Luôn kiểm tra `!storedSecret` trước để thiếu cấu hình là đóng cổng ngay (Fail-Closed)."
      },
      {
        "q": "Sau khi vá xong 2 lỗ hổng P0 trên nhánh `staging`, cách nào chứng minh chắc chắn 100% đã vá thật chứ không chỉ sửa trên giấy?",
        "options": [
          "A. Hỏi AI xem đã an toàn chưa",
          "B. Tự chạy 2 lệnh test gửi token rác 24 ký tự & gọi Worker thiếu `APP_SECRET` để tận mắt thấy máy chủ trả về từ chối (`ok: false`)",
          "C. Mở trang chủ thấy hiện đẹp là được",
          "D. Đếm số dòng code"
        ],
        "ans": 1,
        "explain": "Bài test tấn công giả lập (Negative Test) là bằng chứng sắt đá duy nhất xác nhận khóa cửa đã ăn khớp thật!"
      },
      {
        "q": "Nếu một API Key Gemini từng có khả năng bị lộ ra bên ngoài trước khi bạn vá lỗ hổng, bước an toàn bổ sung nên làm là gì?",
        "options": [
          "A. Kệ đó không sao",
          "B. Đổi tên biến trong code là hết lộ",
          "C. Vào Google AI Studio xóa (Revoke) key cũ và bấm tạo key mới trong 30 giây (Key Rotation)",
          "D. Xóa trình duyệt Chrome"
        ],
        "ans": 2,
        "explain": "Khi có bất kỳ nghi ngờ lộ Key/PAT Token nào, thao tác chuẩn kỹ sư là Revoke ngay key cũ và thay key mới sạch tinh."
      }
    ]
  },
  "U3.1.2": {
    "id": "U3.1.2",
    "mantra": "Gặp lỗi mở F12 Network trong 10 giây; deploy xong quét F12 Sources tìm `AIza/gsk_/ghp_` = 0!",
    "tldr": [
      "Bạn không cần biết code vẫn tự làm thám tử bắt đúng 90% lỗi web chỉ bằng 3 thẻ trong Chrome DevTools (`F12`): `Console` (chữ đỏ), `Network` (gói tin gửi/nhận + mã HTTP), và `Sources` (quét lộ Key).",
      "Biết đọc nhanh 4 mã HTTP kinh điển (`200`, `401/403`, `429`, `500/503`) và lỗi đặc sản Apps Script (`Unexpected token '<'`) để viết đúng Phiếu Lỗi 3 dòng gửi AI.",
      "Thành thạo bài kiểm tra PII 30 giây trên `Network -> Response` để chắc chắn Parent Portal S16 và User MedFlow không trả thừa thông tin người khác."
    ],
    "eli6": "Bấm phím **`F12`** trên Chrome giống như bạn đeo **KÍNH X-QUANG CỦA BÁC SĨ** nhìn xuyên vào bụng trang web — chỉ cần nhớ đúng 3 ngăn:\n• **Ngăn 1 — `Console` (Bảng báo cháy):** Hễ thấy chữ đỏ lòm hiện ra là có lỗi chạy trên trình duyệt. Copy đúng 3 dòng chữ đỏ đầu tiên (tên file + số dòng) là đủ.\n• **Ngăn 2 — `Network` (Bưu điện soi thư gửi/nhận):** Bấm lọc **`Fetch/XHR`**, rồi bấm 1 nút trên web (như Nộp bài hay Lưu). Bạn sẽ thấy ngay 1 phong bì bay đi! Nhìn con số ở cột Status:\n  - **`200` (Xanh):** Bưu điện giao thành công -> bấm vào thẻ **`Response`** đọc xem nhà bếp trả JSON gì (nếu thấy `<html>` thay vì `{...}` nghĩa là GAS đang bắt đăng nhập hoặc lỗi quyền 'Bất kỳ ai' — đó là lý do gây lỗi `Unexpected token '<'`!).\n  - **`401` / `403`:** Sai Mã PIN / Hết phiên / Bị CORS chặn.\n  - **`429`:** Hết hạn mức lượt gọi AI (cần xoay Key khác).\n  - **`500` / `503`:** Nhà bếp lỗi code hoặc máy chủ Google đang quá tải.\n• **Ngăn 3 — `Sources` (Máy dò kim loại tìm Key lộ):** Bấm `Ctrl + Shift + F`, gõ lần lượt `AIza`, `gsk_`, `ghp_` -> PHẢI ra **`0 matches`**!",
    "flow": [
      "1. Bấm F12 -> Mở thẻ Console (soi chữ đỏ)",
      "2. Mở thẻ Network -> Chọn Fetch/XHR -> Bấm nút bị lỗi",
      "3. Đọc Status (200/401/429/500) + soi thẻ Payload & Response",
      "4. Mở Sources -> Ctrl+Shift+F quét AIza/gsk_/ghp_ = 0"
    ],
    "handsOn": [
      [
        "Thực hành soi 1 yêu cầu thật trên Học Viện hoặc S16",
        "Mở trang web Học Viện (hoặc S16) trên Chrome -> bấm phím `F12` -> chọn thẻ **Network** -> bấm nút lọc **Fetch/XHR** -> bấm 1 nút đồng bộ hoặc đăng nhập -> bấm vào dòng `/exec` vừa hiện ra -> xem 2 thẻ con **Payload** (cái web gửi đi) và **Response** (cái GAS trả về).",
        "Đọc rõ được gói JSON trả về `{ \"ok\": true, ... }` bằng chính mắt mình!"
      ],
      [
        "Thực hành máy dò kim loại tìm Key lộ (15 giây)",
        "Vẫn trong cửa sổ `F12`, chuyển sang thẻ **Sources** -> bấm tổ hợp `Ctrl + Shift + F` (tìm toàn bộ file web đang tải) -> gõ `AIza` rồi Enter -> tiếp tục gõ `gsk_` và `ghp_`.",
        "Kết quả trả về `0` Key thật trên toàn bộ trang web của bạn."
      ],
      [
        "Thực hành soi rò rỉ PII trên Parent Portal (S16)",
        "Mở cổng Phụ huynh S16, bật `F12 -> Network -> Fetch/XHR`, đăng nhập bằng 1 mã học sinh thử nghiệm trên Staging -> bấm xem phần **Response** của gói tin trả về.",
        "Xác nhận JSON trả về CHỈ chứa đúng tên & điểm của 1 học sinh đó, không kèm danh sách học sinh khác trong lớp."
      ],
      [
        "Tập viết 'Phiếu Lỗi 3 Dòng' chuẩn kỹ sư",
        "Ghi nhớ mẫu 3 dòng gửi AI mỗi khi gặp lỗi: (1) Nút vừa bấm; (2) Mã HTTP trong Network + đoạn Response; (3) Dòng lỗi đỏ đầu tiên trong Console.",
        "Từ nay gửi lỗi cho Gemini Pro / Antigravity là AI bắt đúng gốc ngay lượt 1, không bao giờ phải hỏi đi hỏi lại."
      ]
    ],
    "mythVsReality": [
      [
        "Mở `F12` lên toàn chữ tiếng Anh rối mắt, chỉ dân IT mới dùng được.",
        "Bạn không cần đọc hết 95% thứ trong F12! Chỉ cần nhớ đúng 3 nút: `Console` (copy chữ đỏ), `Network -> Fetch/XHR` (xem mã số + Response), và `Sources -> Ctrl+Shift+F` (tìm Key lộ) — học mất 3 phút dùng cả đời!"
      ],
      [
        "Lỗi `SyntaxError: Unexpected token '<' is not valid JSON` là do JSON của mình viết sai dấu phẩy.",
        "90% trường hợp lỗi này trên Apps Script KHÔNG phải do JSON sai, mà do GAS trả về một **trang web HTML báo lỗi hoặc trang đăng nhập Google** (bắt đầu bằng thẻ `<!DOCTYPE html>` có dấu `<`)! Soi `Network -> Response` sẽ thấy ngay lý do thật."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Parent Portal lọc PII tốt trên máy chủ và có Telemetry hộp đen — dùng F12 Network để luôn kiểm chứng mỗi lần sửa `02_API_Router.gs`."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Các nút đồng bộ Bước 4 / Bước 5 gửi JSON rõ ràng qua GAS — soi F12 Network giúp phân biệt tức thì lỗi do Google Drive hay do hết hạn mức 429 trên trình duyệt."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Soi F12 Sources trên `index.html` của VAM giúp bạn tự kiểm tra và dọn sạch 3 vị trí URL/ID nhạy cảm mà X-Ray đã cảnh báo."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Soi F12 Network trên MedFlow giúp kiểm chứng trực tiếp rằng `/api/ai-proxy` không trả ngược API Key về trình duyệt và header CORS chỉ cho phép đúng tên miền của bạn."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất cứ khi nào thấy web quay vòng tròn mãi hoặc bấm nút không phản hồi -> phản xạ đầu tiên là bấm `F12`, không đoán mò."
      ],
      [
        "Chuẩn bị gì",
        "Bật sẵn `F12 -> Network -> Fetch/XHR` trước khi bấm lại nút đang nghi bị lỗi."
      ],
      [
        "Giao AI gì",
        "Dán đúng Phiếu Lỗi 3 Dòng (Mã HTTP + đoạn Response + dòng đỏ Console) kèm tên App."
      ],
      [
        "Double-Check gì",
        "Sau MỌI lần deploy bản mới lên mạng thật, chạy đủ bài kiểm tra 60 giây: Console 0 đỏ + Sources 0 Key + Network Response đúng PII."
      ],
      [
        "Khóa luật gì",
        "Ghim 'Checklist F12 60 Giây' vào quy trình GĐ D trước khi gộp nhánh `staging` sang `main`."
      ]
    ],
    "prompts": [
      {
        "title": "Giải Mã Nhanh Lỗi Từ F12 Network & Console",
        "tier": "A",
        "body": "Tôi vừa mở F12 trên [S16/VAM/MEDFLOW/ELT] khi bấm nút [TEN_NUT] và thu được 3 dòng sau:\n- Network HTTP Status: [200/401/429/500/503]\n- Đoạn đầu Response: [DAN_RESPONSE]\n- Dòng đỏ Console: [DAN_CONSOLE]\nHãy giải thích bằng tiếng Việt bình dân lỗi này đang nằm ở tầng nào (Trình duyệt / Mạng / Vercel Proxy / GAS) và chỉ đúng file + bước cần sửa."
      },
      {
        "title": "Kiểm Toán Rò Rỉ PII Trên Mọi Endpoint Trả Dữ Liệu Học Sinh / Người Dùng",
        "tier": "S+",
        "body": "Soi toàn bộ các hàm `doGet`/`doPost` trả JSON về Frontend trong [S16/MEDFLOW]: liệt kê mọi trường dữ liệu đang gửi về trình duyệt, phát hiện chỗ nào trả thừa danh sách người dùng khác, mật khẩu hash, PIN hay Sheet ID không cần thiết và đề xuất lọc sạch ngay phía máy chủ."
      }
    ],
    "improves": [
      {
        "title": "Dọn 3 vị trí URL/ID nhạy cảm trong `VAM/index.html` & lập Checklist tự soi F12 60 giây",
        "apps": [
          "VAM",
          "S16",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "X-Ray phát hiện 3 vị trí ID/URL nhạy cảm dính trong `VAM/index.html`; đồng thời biến thao tác soi F12 (Console + Network + Sources tìm Key) thành bước nghiệm thu cố định cho cả 4 App.",
        "fileHint": "VAM/frontend/* & Checklist nghiệm thu GĐ D",
        "noGo": "Không làm mất kết nối link `/exec` công khai cần thiết của Web App.",
        "testCheck": "F12 Sources quét `AIza`, `gsk_`, `ghp_` ra đúng 0 trên cả 4 App; Console 0 lỗi đỏ.",
        "lockRule": "Bắt buộc chạy kiểm tra F12 (0 lỗi đỏ Console, 0 lộ Key ở Sources, đúng PII ở Network) sau mỗi lần deploy."
      }
    ],
    "quiz": [
      {
        "q": "Khi bấm nút trên Web App nối Apps Script mà Console báo đỏ `Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON`, nguyên nhân phổ biến nhất là gì?",
        "options": [
          "A. Bàn phím bị kẹt phím dấu bé hơn",
          "B. Google Apps Script trả về một trang HTML báo lỗi hoặc yêu cầu đăng nhập Google (chưa bật quyền 'Bất kỳ ai' hoặc sai link `/exec`) thay vì trả JSON",
          "C. File CSS bị thiếu dấu chấm phẩy",
          "D. Điện thoại hết dung lượng"
        ],
        "ans": 1,
        "explain": "Mở `F12 -> Network -> Response` bạn sẽ thấy ngay trang HTML Google báo lý do cụ thể (thường là quên chọn 'Ai có quyền truy cập: Bất kỳ ai' lúc triển khai)."
      },
      {
        "q": "Trong thẻ `F12 -> Network`, cột Status hiện mã **`429`** khi bạn đang chạy AI trên ELT hoặc MedFlow nghĩa là gì?",
        "options": [
          "A. Sai mật khẩu đăng nhập",
          "B. Chạm trần tốc độ/số lượt gọi miễn phí của API Key đó (Rate Limit) — cần xoay sang Key hoặc Model khác",
          "C. Mất hoàn toàn kết nối Wi-Fi",
          "D. Code JavaScript bị thiếu ngoặc"
        ],
        "ans": 1,
        "explain": "429 = Too Many Requests (hết lượt/phút hoặc lượt/ngày của Key đó) — biết ngay là vấn đề Quota chứ không phải lỗi code!"
      },
      {
        "q": "Tổ hợp phím nào trong `F12 -> Sources` giúp bạn quét toàn bộ mã nguồn trang web đang chạy để kiểm tra xem có vô tình lộ API Key không?",
        "options": [
          "A. Alt + F4",
          "B. Ctrl + Shift + F rồi gõ tìm `AIza`, `gsk_`, `ghp_`",
          "C. Ctrl + A rồi Delete",
          "D. Windows + D"
        ],
        "ans": 1,
        "explain": "Ctrl + Shift + F tìm xuyên suốt mọi file HTML/JS/JSON mà trình duyệt vừa tải về — cực nhanh và chính xác!"
      },
      {
        "q": "Để kiểm tra xem Cổng Phụ Huynh (S16) có vô tình gửi điểm của các bạn khác trong lớp về điện thoại phụ huynh A không, bạn kiểm tra ở đâu?",
        "options": [
          "A. Nhìn màn hình xem có thấy tên bạn khác không là đủ",
          "B. Mở `F12 -> Network -> Fetch/XHR`, bấm vào gói tin đăng nhập và soi trực tiếp thẻ `Response` xem JSON trả về có đúng duy nhất 1 học sinh không",
          "C. Đổi màu nền sang chế độ tối",
          "D. Hỏi phụ huynh xem họ có thấy không"
        ],
        "ans": 1,
        "explain": "Chỉ có soi trực tiếp JSON trong `Network -> Response` mới chắc chắn 100% không rò rỉ PII ngầm phía sau giao diện!"
      }
    ]
  },
  "U3.2.1": {
    "id": "U3.2.1",
    "mantra": "Gọi cột bằng TÊN (`COL_MAP`), cấm đếm số thứ tự; thêm cột mới LUÔN đặt ở cuối bảng!",
    "tldr": [
      "Báo cáo X-Ray chỉ ra cả 4 App (`S16`, `VAM`, `MEDFLOW`, `ELT`) vẫn còn nhiều file `.gs` dùng `getRange(..., số_cột_cứng)` — quả bom nổ chậm khiến thêm 1 cột ở giữa sẽ làm lệch toàn bộ điểm/dữ liệu phía sau.",
      "Chuẩn hóa bảng ánh xạ tên cột `COL_MAP` (đọc dòng tiêu đề hàng 1 tự tìm vị trí cột) + quy tắc Di dời An toàn (**Safe Migration**: chỉ thêm cột mới vào cuối, thử trên Sheets Staging trước).",
      "Thực hành nâng cấp thử 1 phân hệ trên Sheets Staging của S16 và kiểm chứng chèn cột mới không làm lệch 1 ô dữ liệu nào."
    ],
    "eli6": "Hãy tưởng tượng cuốn sổ điểm lớp 9 có 5 cột: `1. Tên | 2. Lớp | 3. Vàng | 4. Sổ Đen | 5. Ghi Chú`.\n• **Cách viết cũ nguy hiểm (Số cột cứng):** Bạn dặn AI *'Lấy Vàng của học sinh ở cột số 3'* (`getRange(row, 3)`). Hôm sau bạn mở Google Sheets chèn thêm cột **`Ngày Sinh`** vào giữa (vị trí số 3) -> cột Vàng bị đẩy sang cột số 4 -> Sáng hôm sau học sinh làm bài xong, App cộng `+700V` thẳng vào ô **Ngày Sinh**!\n• **Cách chuẩn kỹ sư (`COL_MAP` — Bản đồ tên cột):** Trước khi đọc/ghi, App nhìn nhanh hàng tiêu đề dòng 1 một lần để tự tìm xem chữ `'VANG'` đang đứng ở cột mấy -> dù bạn có đổi vị trí hay chèn thêm 3 cột mới, App vẫn tìm đúng ô `'VANG'` chính xác 100%!\n• **4 Bước Di Dời An Toàn (Safe Migration) khi muốn nâng cấp bảng Sheets đang chạy thật:**\n  1. Chụp bản sao lưu lạnh `.xlsx` bảng điểm hiện tại.\n  2. Chỉ **THÊM cột mới ở CUỐI BẢNG** (không xóa, không đổi tên cột cũ đang chạy).\n  3. Thử nghiệm chạy đủ đọc/ghi trên **file Google Sheets Staging (bản nháp)**.\n  4. Đạt 100% mới áp sang Sheets thật Production.",
    "flow": [
      "1. Backup lạnh file Google Sheets đang chạy",
      "2. Code đọc hàng 1 tạo bản đồ tên cột (COL_MAP)",
      "3. Thêm cột mới ở CUỐI BẢNG trên Sheets Staging",
      "4. Test chèn cột & đọc/ghi không lệch -> Đưa sang Prod"
    ],
    "handsOn": [
      [
        "Soi các chỗ đang dùng số cột cứng trên S16 hoặc VAM",
        "Mở kho S16 trên Antigravity -> dán Prompt mẫu 1 bên dưới nhờ Agent quét tìm các lệnh `getRange` đang dùng số cột cứng (VD: `getRange(r, 7)`) trong 1 file trọng yếu như `01_Schema_And_Ledger.gs` hoặc `06_Reports_Zalo_Word.gs`.",
        "Nhìn rõ danh sách cụ thể dòng nào đang lệ thuộc số thứ tự cột."
      ],
      [
        "Tạo hàm trợ giúp `buildColMap_(sheet)` dùng chung (SSOT)",
        "Yêu cầu Antigravity tạo 1 hàm nhỏ `buildColMap_(sheet)` đọc hàng tiêu đề 1 trả về `{ 'TEN_COT': colIndex }` và áp dụng thử cho 1 phân hệ đọc/ghi trên nhánh `staging` (kèm fallback nếu thiếu cột sẽ báo lỗi rõ, không ghi bừa sang cột 0!).",
        "Bản Diff gọn sạch, mọi cột đều gọi qua tên hằng `colMap['VANG']` thay vì số cứng."
      ],
      [
        "Bài test thực địa 'Chèn Cột Giả' trên Sheets Staging",
        "Mở file Google Sheets **SANDBOX (Staging)** của S16 (tuyệt đối không mở bảng điểm thật!) -> thử chèn 1 cột mới tên `TEST_DUMMY` vào giữa bảng -> chạy thử chức năng vừa nâng cấp `COL_MAP`.",
        "Điểm, Vàng và báo cáo Zalo vẫn đọc/ghi đúng 100% từng học sinh, không lệch 1 ô nào! (Xong test thì xóa cột `TEST_DUMMY`)."
      ]
    ],
    "mythVsReality": [
      [
        "Mình nhớ kỹ không bao giờ chèn cột vào Google Sheets đâu nên cứ viết số cột cứng cho nhanh.",
        "6 tháng sau bạn (hoặc chính AI trong 1 phiên chat mới) thêm tính năng mới và tự chèn 1 cột cho gọn bảng là toàn bộ các hàm cũ ở file `.gs` khác gãy dây chuyền âm thầm!"
      ],
      [
        "Muốn đổi tên cột cho đẹp tiếng Việt thì cứ vào Google Sheets sửa thẳng tiêu đề dòng 1.",
        "Cấm đổi tên tiêu đề cột cũ đang chạy! Đổi tiêu đề là code đang tìm tên cũ sẽ không thấy cột nữa — muốn đẹp mắt chỉ đổi nhãn hiển thị trên giao diện Web, giữ nguyên mã tiêu đề gốc trong Sheets."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": false,
        "text": "Có `01A_Schema_Manager.gs` quản lý tab rất tốt, nhưng X-Ray vẫn phát hiện hàng chục file `.gs` gọi `getRange` theo số cột cứng — ưu tiên chuyển dần những hàm ghi Vàng/Điểm quan trọng sang `COL_MAP`."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đã có tư duy `COL_MAP` trong `00_Vam_Core.gs`, nhưng vẫn còn 16 file `.gs` sót lời gọi số cột cứng cần siết đồng bộ."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Tab `0_Jobs_Monitor` và `1_Cumulative_DONE_VOCAB` trong `Mã.js` vẫn gọi `getRange(targetRow, 1, 1, 9)` theo vị trí cứng — cần giữ quy tắc chỉ thêm cột ở cuối bảng."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "`Code.gs` 22.653 dòng có nhiều lệnh ghi bảng theo chỉ số cứng -> khi tách mô-đun bằng Strangler Fig ở Tầng 5 sẽ gom chung về 1 bộ `COL_MAP` sạch."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mỗi khi muốn lưu thêm 1 thông tin mới (VD: thêm cột Huy Hiệu, cột Ghi Chú) -> nghĩ ngay: 'Thêm vào cuối bảng hay chèn giữa? Có cần cập nhật COL_MAP không?'"
      ],
      [
        "Chuẩn bị gì",
        "Tải 1 bản `.xlsx` sao lưu bảng Sheets hiện tại trước khi sửa cấu trúc bảng."
      ],
      [
        "Giao AI gì",
        "Bắt buộc dùng `buildColMap_(sheet)` theo tên cột tiêu đề; cấm xóa hoặc đổi tên cột cũ."
      ],
      [
        "Double-Check gì",
        "Chạy bài test chèn cột giả trên Google Sheets Staging để chứng minh code miễn nhiễm với việc dịch chuyển cột."
      ],
      [
        "Khóa luật gì",
        "Ghi vào `GEMINI.md`: '100% hàm Sheets mới phải đọc/ghi theo tên cột (COL_MAP); Safe Migration chỉ thêm cột cuối bảng'."
      ]
    ],
    "prompts": [
      {
        "title": "Kiểm Kê & Chuyển Đổi 1 File `.gs` Từ Số Cột Cứng Sang `COL_MAP` An Toàn",
        "tier": "S",
        "body": "Đọc `GEMINI.md`. Trong dự án [S16/VAM], hãy kiểm tra file `[TEN_FILE.gs]` trên nhánh `staging`:\n1. Liệt kê tất cả các dòng `getRange` đang dùng chỉ số cột số cứng.\n2. Viết/dùng hàm `buildColMap_(sheet)` đọc hàng tiêu đề 1 (chuẩn hóa bỏ dấu cách thừa, viết hoa) và báo lỗi Fail-Closed nếu thiếu cột bắt buộc.\n3. Trình bày Plan + Diff chuyển đổi sang `COL_MAP` mà KHÔNG thay đổi cấu trúc bảng Sheets hiện tại."
      },
      {
        "title": "Lập Kế Hoạch Safe Migration Thêm Cột Mới Không Đứt Dữ Liệu",
        "tier": "S+",
        "body": "Tôi muốn thêm cột mới `[TEN_COT_MOI]` vào tab `[TEN_TAB]` của Google Sheets đang chạy thật trên [S16/VAM/ELT]. Hãy lập quy trình Safe Migration 4 bước (Backup -> Thêm cuối bảng -> Code chịu được cả ô trống của dòng cũ -> Kiểm thử trên Staging) đảm bảo 0% lệch dữ liệu học kỳ hiện tại."
      }
    ],
    "improves": [
      {
        "title": "Chuyển các hàm ghi Điểm/Vàng trọng yếu của S16 & VAM sang chuẩn `COL_MAP` theo tên cột",
        "apps": [
          "S16",
          "VAM"
        ],
        "impact": "P1",
        "detail": "Triệt tiêu rủi ro lệch cột âm thầm do `getRange` số cột cứng ở các bảng dữ liệu sống còn (4 khối L6–L9 và `VAM_MASTER_INDEX`).",
        "fileHint": "S16/backend/01_Schema_And_Ledger.gs & VAM/backend/*",
        "noGo": "Không đổi tên tiêu đề cột hiện có trên Google Sheets Production.",
        "testCheck": "Chèn thử 1 cột mới vào giữa bảng Staging -> đọc/ghi và đối soát Ledger vẫn khớp 100%.",
        "lockRule": "Mọi hàm Google Sheets mới bắt buộc dùng `COL_MAP` theo tên tiêu đề cột và chỉ thêm cột ở cuối bảng."
      }
    ],
    "quiz": [
      {
        "q": "Chuyện gì xảy ra nếu code `.gs` viết cứng `sheet.getRange(row, 4).setValue(gold)` rồi sau đó bạn chèn thêm 1 cột mới vào vị trí cột số 2 trên Google Sheets?",
        "options": [
          "A. Apps Script tự động dời sang cột số 5",
          "B. Code vẫn ghi thẳng số Vàng vào cột số 4 (giờ đã biến thành cột khác), làm hỏng dữ liệu hàng loạt!",
          "C. Google Sheets tự khóa không cho chèn cột",
          "D. Chỉ bị lệch ở dòng đầu tiên"
        ],
        "ans": 1,
        "explain": "Code dùng số cột cứng bị 'mù tên cột' — chỉ có `COL_MAP` tự tra tên tiêu đề ở hàng 1 mới miễn nhiễm với việc thêm/dịch cột!"
      },
      {
        "q": "Khi cần thêm 1 trường dữ liệu mới vào bảng Google Sheets đang có học sinh học thật, quy tắc Safe Migration quy định đặt cột mới ở đâu?",
        "options": [
          "A. Chèn ngay sau cột Tên học sinh cho dễ nhìn",
          "B. Luôn thêm vào CUỐI BẢNG (sau cột cuối cùng hiện có) và giữ nguyên 100% tên các cột cũ",
          "C. Xóa bớt 1 cột ít dùng rồi thay vào",
          "D. Đổi tên cột cũ thành tên mới"
        ],
        "ans": 1,
        "explain": "Thêm vào cuối bảng vừa an toàn tuyệt đối cho các đoạn code cũ chưa kịp nâng cấp `COL_MAP`, vừa không làm xáo trộn công thức Excel/Sheets đang có."
      },
      {
        "q": "Nếu hàm `buildColMap_(sheet)` tìm tên cột `'VANG'` mà không thấy (do ai đó lỡ gõ sai chính tả tiêu đề trên Sheets), hành vi đúng chuẩn Fail-Closed là gì?",
        "options": [
          "A. Ghi tạm vào cột số 1",
          "B. Dừng ngay và ném ra thông báo lỗi rõ ràng 'Thiếu cột bắt buộc: VANG' để bảo vệ toàn vẹn bảng điểm",
          "C. Tự động bỏ qua và báo Thành công",
          "D. Xóa dòng dữ liệu đó"
        ],
        "ans": 1,
        "explain": "Thà dừng lại báo lỗi rõ để thầy sửa tiêu đề còn hơn im lặng ghi đè bừa vào cột khác làm hỏng sổ điểm!"
      },
      {
        "q": "Vì sao luôn phải test thay đổi Schema trên **Google Sheets Staging (Sandbox)** trước khi áp lên bảng thật?",
        "options": [
          "A. Vì Sheets Staging miễn phí còn Sheets thật tốn tiền",
          "B. Để tự do thử nghiệm chèn cột, ghi dữ liệu và kiểm chứng 0 lỗi mà không bao giờ rủi ro làm bẩn điểm thật của 4 khối L6–L9",
          "C. Vì Sheets thật không chạy được Apps Script",
          "D. Cho có thêm nhiều file"
        ],
        "ans": 1,
        "explain": "Staging tách biệt cả code lẫn dữ liệu giúp bạn kiểm chứng 100% an toàn trước khi đưa vào lớp học thật."
      }
    ]
  },
  "U3.2.2": {
    "id": "U3.2.2",
    "mantra": "Rút Wi-Fi là lộ mặt báo xanh giả; bấm đúp là lộ lỗi trùng điểm; Sao lưu 3-2-1 chạy tự động ngủ mới ngon!",
    "tldr": [
      "Ba bài kiểm thử 'tra tấn nhẹ' bạn có thể tự bấm trong 3 phút để bóc trần mọi lỗi ngầm câm lặng trước khi đưa app ra lớp: (1) Rút Wi-Fi bấm Lưu; (2) Bấm đúp 5 lần liên tiếp; (3) Mở song song PC + Điện thoại sửa cùng lúc.",
      "Thiết lập cơ chế Sao lưu 3-2-1 tự động (Google Apps Script Trigger chụp bản sao lưu định kỳ mỗi tuần + thói quen tải lạnh cuối tháng) cho dữ liệu sống còn.",
      "Đóng chốt Exit Gate Tầng 3: 0 lỗ hổng P0, làm chủ F12, bảo vệ toàn vẹn dữ liệu trên cả 4 App."
    ],
    "eli6": "Một chiếc ô tô mới lắp xong không chỉ nhìn bóng đẹp là giao khách — hãng xe phải chạy qua đường gồ ghề và thử thắng gấp! Với App của bạn, có đúng **3 bài thử thắng gấp (3 phút)** ai cũng tự bấm được:\n• **Bài thử 1 — Rút Wi-Fi (Test 5 UI States & Honest Error):** Mở `F12 -> Network`, đổi chữ `No throttling` thành **`Offline`** (giả lập rớt mạng ngay tại chỗ mà không cần tắt Wi-Fi máy!). Bấm Lưu hoặc Nộp bài -> App **PHẢI** hiện cảnh báo Đỏ/Cam rõ ràng (như Học Viện hiện `🔴 Lỗi Drive — Đã giữ ở máy`), tuyệt đối KHÔNG được trắng màn hình hay hiện `🟢 Thành công`!\n• **Bài thử 2 — Bấm đúp liên thanh (Test Idempotency & LockService):** Đổi mạng trong F12 sang **`Slow 3G`** rồi bấm nút 'Nộp bài' / 'Mua vật phẩm' 5 lần liên tiếp thật nhanh -> nút phải tự khóa mờ ngay phát bấm đầu tiên, và mở Google Sheets ra kiểm tra CHỈ ĐƯỢC có đúng 1 dòng giao dịch!\n• **Bài thử 3 — Chụp Bảo Hiểm Tự Động (3-2-1 Backup):** Bật hẹn giờ (GAS Trigger) cứ 2h sáng Chủ nhật tự động copy 1 bản bảng điểm L6–L9 sang thư mục Drive khóa quyền (giữ 8 tuần gần nhất), cộng thêm mỗi cuối tháng bạn tải 1 file `.xlsx` về ổ cứng laptop!",
    "flow": [
      "1. Bật F12 -> Offline -> Bấm Lưu (Cấm báo xanh giả)",
      "2. Bật F12 -> Slow 3G -> Bấm đúp 5 lần (Chỉ ghi 1 dòng)",
      "3. Mở PC + Mobile sửa cùng lúc (Kiểm tra rev không đè)",
      "4. Cài GAS Trigger Chủ nhật 2h sáng tự chụp Backup 3-2-1"
    ],
    "handsOn": [
      [
        "Chạy bài test 'Rút Wi-Fi giả lập' ngay trên Học Viện & S16 Staging",
        "Mở trang web trên Chrome -> `F12 -> Network` -> bấm menu `No throttling` chọn **`Offline`** -> thử gõ 1 ghi chú hoặc bấm Lưu -> quan sát đèn trạng thái -> bật lại **`No throttling`** rồi bấm nút Thử lại / Đồng bộ.",
        "Lúc Offline hiện cảnh báo Đỏ trung thực (0 báo xanh giả, 0 trắng trang); bật mạng lại đồng bộ thành công 100%."
      ],
      [
        "Chạy bài test 'Bấm đúp liên thanh lúc 3G chậm'",
        "Vẫn trong `F12 -> Network`, chọn **`Slow 4G`** hoặc **`3G`** -> trên S16 Staging thử bấm nút Mua vật phẩm hoặc Nộp bài liên tục 3–4 lần thật nhanh -> mở tab Sổ cái Google Sheets Staging kiểm tra.",
        "Nút bấm tự vô hiệu hóa (`disabled`) khi đang gửi và Sổ cái chỉ trừ/cộng ĐÚNG 1 lần (lệch 0V)."
      ],
      [
        "Cài đặt Auto-Backup hàng tuần cho bảng điểm L6–L9 (S16)",
        "Dùng Prompt mẫu bên dưới nhờ Antigravity kiểm tra hoặc gắn hàm `autoWeeklyBackupGrades()` chạy bằng Apps Script Time-Driven Trigger vào 2h sáng Chủ nhật hằng tuần, tự copy bảng điểm sang thư mục Drive riêng (giữ 8 bản mới nhất, tự xóa bản cũ tránh đầy 15GB).",
        "Bấm chạy thử 1 lần thấy file `BACKUP_S16_L6..L9_YYYYMMDD` xuất hiện đúng thư mục Drive bảo hiểm."
      ],
      [
        "Chốt Exit Gate Tầng 3",
        "Kiểm lại 3 dấu tick trên cả 4 App: (1) Đã vá P0 MedFlow & khóa CORS; (2) Thành thạo F12 soi Network/Sources; (3) Có sao lưu 3-2-1 chạy định kỳ.",
        "Chính thức vượt qua Tầng 3 — sẵn sàng bước vào 2 nhánh Chuyên sâu Tầng 4!"
      ]
    ],
    "mythVsReality": [
      [
        "Muốn thử rớt mạng phải đứng dậy rút dây cáp hoặc tắt Wi-Fi cả laptop.",
        "Chỉ cần chọn `Offline` ngay trong thẻ `F12 -> Network` của Chrome! Chỉ đúng 1 tab đó bị ngắt mạng, các tab khác (như Zalo, Gemini Chat) vẫn vào mạng bình thường — siêu tiện!"
      ],
      [
        "Chỉ cần vô hiệu hóa nút (`disabled`) trên trình duyệt là đủ chống cộng trùng tiền/điểm.",
        "Nếu học sinh bấm F5 tải lại trang hoặc 2 tab mở cùng lúc thì khóa nút trên trình duyệt không chặn được — phải kết hợp cả 2 lớp: khóa nút ở Mặt tiền + kiểm tra mã giao dịch `txId` trong `LockService` ở Hậu trường!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Có `LockService` + `txId` Idempotency rất chắc; chỉ cần đảm bảo bật đều lịch Auto-Backup hàng tuần + tải lạnh bảng điểm L6–L9 cuối mỗi tháng."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Đã vá triệt để `P0-01` (báo xanh giả), `P0-02` (hàng đợi gộp khi `inFlight`) và `P0-04` (chống hồi sinh ảnh xóa) — hãy tự chạy bài test Offline 2 phút để xác nhận giữ vững."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đã có sẵn Auto-Snapshot 2h sáng Chủ nhật và `bumpRev()` chống đè PC↔Mobile — mẫu mực để nhân bản sang S16 và MedFlow."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Cần kiểm tra lại các nút lưu ghi chú/tạo job khi rớt mạng Offline và bổ sung lịch Auto-Snapshot hằng tuần cho file Master Sheet."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Đừng bao giờ tin 100% lời AI nói 'Đã xử lý lỗi mạng rồi' — tự mình giả lập Offline bấm thử đúng 30 giây là ra sự thật ngay."
      ],
      [
        "Chuẩn bị gì",
        "Bật sẵn chế độ `Offline` và `3G` trong `F12 -> Network` khi nghiệm thu trên nhánh `staging`."
      ],
      [
        "Giao AI gì",
        "Yêu cầu đủ cả 2 lớp chống trùng (khóa nút UI + `txId` Server) và hàng đợi gộp không nuốt bản sửa."
      ],
      [
        "Double-Check gì",
        "Bấm qua đủ 3 bài test tra tấn nhẹ (Offline -> Bấm đúp -> Chéo thiết bị) trước mỗi đợt phát hành lớn."
      ],
      [
        "Khóa luật gì",
        "Đưa bài test `F12 -> Offline` làm mục bắt buộc số 1 trong Checklist Nghiệm Thu 5 Phút của mọi App."
      ]
    ],
    "prompts": [
      {
        "title": "Viết Hàm Auto-Backup 3-2-1 Hằng Tuần Cho Google Sheets (Tự Xoay Vòng Giữ 8 Bản)",
        "tier": "S",
        "body": "Viết 1 hàm Google Apps Script sạch (`<=60` dòng) tên `runWeeklyColdBackup()` chạy bằng Time-Driven Trigger 2h sáng Chủ nhật hằng tuần cho [S16/ELT/MEDFLOW]:\n1. Tạo bản sao các file Google Sheets dữ liệu quan trọng vào thư mục Drive riêng `_AUTO_BACKUPS_LOCKED` (không nằm trong thư mục Reset).\n2. Đặt tên kèm ngày `BACKUP_<TEN>_YYYYMMDD`.\n3. Tự động xóa bản cũ hơn 8 tuần để không bao giờ đầy dung lượng Google Drive 15GB.\n4. Nếu lỗi, ghi log rõ ràng (không im lặng)."
      },
      {
        "title": "Kiểm Tra Chống Bấm Đúp (Idempotency) & Hàng Đợi Gộp Trên Mọi Nút Lưu",
        "tier": "S",
        "body": "Rà soát toàn bộ các nút Nộp bài / Mua hàng / Lưu dữ liệu trên [S16/VAM/MEDFLOW/ELT]: đảm bảo (1) Nút tự khóa `disabled` khi đang gửi; (2) Có mã `txId` duy nhất chống ghi trùng phía Backend trong `LockService`; (3) Nếu đang sync dở mà người dùng sửa tiếp thì xếp hàng đẩy lại bản mới nhất (Coalescing Queue), không nuốt mất chữ vừa gõ."
      }
    ],
    "improves": [
      {
        "title": "Bật lịch Auto-Backup 2h sáng Chủ nhật (giữ 8 bản) cho bảng điểm L6–L9 S16 & Master Sheet MedFlow",
        "apps": [
          "S16",
          "MEDFLOW"
        ],
        "impact": "P1",
        "detail": "Học theo cơ chế Auto-Snapshot rất tốt của VAM để tự động bảo vệ dữ liệu sống còn của S16 và MedFlow theo chuẩn 3-2-1 không cần nhớ bấm tay.",
        "fileHint": "S16/backend/07B_Deploy_HK2_Cron.gs & MedFlow/Code.gs",
        "noGo": "Thư mục lưu Backup tuyệt đối tách riêng khỏi mọi nút Reset dữ liệu thử nghiệm.",
        "testCheck": "Chạy thử hàm backup thấy tạo đúng file sao lưu mới và giữ trần tối đa 8 bản.",
        "lockRule": "Mọi App có dữ liệu người dùng thật bắt buộc có Auto-Backup hàng tuần tự xoay vòng + lịch xuất lạnh hàng tháng."
      }
    ],
    "quiz": [
      {
        "q": "Cách nhanh và tiện nhất để tự test xem App có bị lỗi 'báo xanh giả khi rớt mạng' mà KHÔNG cần tắt Wi-Fi cả laptop là gì?",
        "options": [
          "A. Rút dây điện cục phát Wi-Fi",
          "B. Mở `F12 -> Network` trên Chrome -> đổi `No throttling` sang `Offline` -> bấm thử nút Lưu/Nộp bài",
          "C. Mang laptop vào thang máy",
          "D. Xóa trình duyệt"
        ],
        "ans": 1,
        "explain": "Chế độ giả lập `Offline` của Chrome chỉ cắt mạng đúng tab đang test — mất đúng 5 giây để bóc trần mọi nhánh `catch` nói dối!"
      },
      {
        "q": "Vì sao khi đang đồng bộ (`inFlight = true`) mà người dùng gõ thêm sửa đổi mới, đoạn code `if (inFlight) return;` lại là một lỗi nghiêm trọng?",
        "options": [
          "A. Vì nó làm tốn RAM",
          "B. Vì nó im lặng NUỐT MẤT bản sửa mới nhất của người dùng! Thay vào đó phải đặt cờ `pendingAgain = true` để lượt trước xong lập tức đẩy tiếp bản mới (Coalescing Queue)",
          "C. Vì trình duyệt không hiểu lệnh return",
          "D. Vì nó làm đổi phông chữ"
        ],
        "ans": 1,
        "explain": "Đây chính là lỗi `P0-02` từng gặp trên ELT Studio và đã được xử lý bài bản bằng hàng đợi gộp 1 khe trong `state_sync.js` của Học Viện!"
      },
      {
        "q": "Tại sao thư mục lưu bản Auto-Backup tự động trên Google Drive nên giới hạn giữ 8–14 bản gần nhất (tự xoay vòng)?",
        "options": [
          "A. Vì Google Drive chỉ cho tạo tối đa 8 file",
          "B. Để tự động dọn bản quá cũ, tránh sau 1 năm file sao lưu phình đầy kín hạn mức 15GB Google Drive miễn phí",
          "C. Vì file cũ bị mất màu",
          "D. Để tăng tốc Wi-Fi"
        ],
        "ans": 1,
        "explain": "Quản trị dung lượng xoay vòng (Retention Policy) là thói quen kỹ sư giúp hệ thống 0đ chạy bền bỉ nhiều năm không bao giờ kẹt ổ đĩa!"
      },
      {
        "q": "Cơ chế kiểm tra số phiên bản `rev` (như `bumpRev()` của VAM hay `baseRev` của Học Viện) giải quyết bài toán thực tế nào?",
        "options": [
          "A. Chặn quảng cáo trên điện thoại",
          "B. Ngăn việc Điện thoại đang giữ bản cũ đẩy lên ghi đè mất những gì bạn vừa mới sửa xong trên PC (đồng bộ đa thiết bị an toàn)",
          "C. Nén ảnh WebP nhỏ hơn",
          "D. Đổi mã PIN tự động"
        ],
        "ans": 1,
        "explain": "Kiểm tra `rev` giúp phát hiện xung đột giữa PC và Mobile -> tự kéo bản mới nhất về gộp trước rồi mới lưu, bảo toàn 100% công sức ở cả 2 máy!"
      }
    ]
  }
});
