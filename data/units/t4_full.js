/* FILE: data/units/t4_full.js | TANG 4 FULL: U4A.1..U4A.3, U4B.1..U4B.3 */
Object.assign(window.HV_DATA.units, {
  "U4A.1": {
    "id": "U4A.1",
    "mantra": "Vỏ HTML nhẹ `no-cache`, tài nguyên tĩnh gắn `?v=buildId`, ảnh WebP <=80KB — máy 2GB RAM mở phát ăn ngay!",
    "tldr": [
      "Trị tận gốc 3 nguyên nhân làm điện thoại 2GB RAM giật lag trên 4 App: (1) Gộp Monolith HTML nặng 1.22MB–3.22MB lại đặt `Cache-Control: no-store`; (2) Ảnh nền >236KB chưa nén; (3) Service Worker VAM thiếu `{ cache: 'no-cache' }` gây kẹt bản cũ.",
      "Nắm công thức Cache-Busting chuẩn 2 tầng: vỏ `index.html` siêu nhẹ dùng `no-cache`, còn CSS/JS/ảnh lớn gắn đuôi phiên bản `?v=buildId` và cache dài -> vừa cập nhật tức thì vừa tiết kiệm 90% 4G.",
      "Thực hành giả lập điện thoại yếu (Slow 4G + CPU 4x slowdown + màn hình 360x800) ngay trên Chrome laptop để đo trực tiếp trước & sau tối ưu."
    ],
    "eli6": "Tưởng tượng học sinh cầm 1 chiếc điện thoại đời cũ (mặt bàn RAM chỉ 2GB, mạng 4G chập chờn):\n• **Cái bẫy hiện tại của S16 (1.22MB) và ELT (2.01MB):** Mỗi lần học sinh mở web, vì `vercel.json` đóng dấu `no-store` lên nguyên file `index.html` khổng lồ chứa tới 15.000 dòng code, điện thoại bị ép **vứt hết tải lại từ đầu 1.22MB rồi đọc lại 15.000 dòng** — dù hôm nay thầy không hề sửa 1 chữ nào!\n• **Cái bẫy ngược lại của VAM (`sw.js`):** Người gác kho Service Worker không có câu `{ cache: 'no-cache' }` nên hôm nay thầy sửa web xong, điện thoại vẫn lười móc tờ bản cũ từ tuần trước ra hiển thị!\n• **Công thức Vàng (Giống chính App Học Viện này):**\n  1. Tách vỏ `index.html` siêu nhẹ (<5KB) đặt `no-cache` để điện thoại luôn hỏi máy chủ xem có bản mới chưa trong 0.1 giây.\n  2. Toàn bộ CSS, JS, bộ đề, ảnh WebP tách ra file rời gắn tem phiên bản `?v=3.39` (Cache-Busting) -> nếu chưa có bản mới, điện thoại mở trong **0.2 giây không tốn 1KB mạng**; hễ thầy đổi tem sang `?v=3.40`, điện thoại tự tải đúng file mới ngay lập tức!\n  3. Nén 2 ảnh lớn `v3_dao_full.webp` (237KB) & `v3_mai_full.webp` (239KB) của S16 xuống dưới 80KB và gắn `loading=\"lazy\"` cho 395 ảnh vật phẩm.",
    "flow": [
      "1. Mở Chrome DevTools giả lập máy yếu (360px + Slow 4G + CPU 4x)",
      "2. Nén ảnh >80KB (v3_dao/mai S16) & gắn loading='lazy'",
      "3. Tách cache 2 tầng (vỏ no-cache + tài nguyên ?v=buildId)",
      "4. Thêm { cache: 'no-cache' } vào VAM/sw.js & đo lại tốc độ"
    ],
    "handsOn": [
      [
        "Tự giả lập điện thoại học sinh 2GB RAM trên Chrome PC",
        "Mở S16 Staging (hoặc MedFlow) trên Chrome -> bấm `F12` -> bấm biểu tượng điện thoại (Toggle Device Toolbar) chọn chiều rộng `360 x 800` -> vào thẻ **Performance** (biểu tượng bánh răng góc phải) bật **CPU: 4x slowdown** -> thẻ **Network** chọn **Slow 4G** -> bấm `Ctrl+Shift+R` đo số giây tải xong.",
        "Tận mắt trải nghiệm đúng cảm giác học sinh cầm máy yếu mở app của mình!"
      ],
      [
        "Nén 2 ảnh WebP vượt ngưỡng của S16 & bật Auto-Lite 2GB RAM",
        "Trên nhánh `staging` của S16: nén `assets/v3_dao_full.webp` (237KB) và `assets/v3_mai_full.webp` (239KB) xuống <=80KB (vẫn giữ nét 2D rõ đẹp); thêm kiểm tra `if (navigator.deviceMemory && navigator.deviceMemory <= 2)` tự bật Lite Mode nhẹ hiệu ứng ngay lúc mở web.",
        "Dung lượng 2 ảnh giảm >65%; máy 2GB RAM tự động vào chế độ siêu mượt không cần học sinh tự tìm nút bật."
      ],
      [
        "Vá `VAM/sw.js` chống kẹt cache & đồng bộ `ELT/manifest.json`",
        "Mở `VAM/sw.js` trên nhánh `staging` -> đổi lệnh `fetch(e.request)` thành `fetch(new Request(e.request, { cache: 'no-cache' }))` (giống chuẩn MedFlow & Học Viện); cập nhật `ELT/manifest.json` khớp nhãn phiên bản `version.json`.",
        "Đẩy 1 thay đổi nhỏ lên Staging VAM -> mở điện thoại tự nhận bản mới ngay sau 1 lần tải lại!"
      ]
    ],
    "mythVsReality": [
      [
        "Gộp hết 57 file JS/CSS vào đúng 1 file `index.html` duy nhất là cách duy nhất để web chạy nhanh.",
        "Gộp 1 file lớn 1.5–3.2MB CHỈ tiện khi muốn tải 1 file gửi qua Zalo; còn khi chạy trên Vercel (hỗ trợ HTTP/2 tải song song), tách file gắn `?v=buildId` giúp trình duyệt chỉ tải lại đúng 1 file 15KB vừa sửa thay vì tải lại nguyên cục 2MB!"
      ],
      [
        "Ảnh định dạng `.webp` là đã nhẹ rồi, không cần kiểm tra dung lượng nữa.",
        "Ảnh `.webp` nếu lưu độ phân giải quá lớn (như 2000px) vẫn nặng tới 240KB! Với điện thoại học sinh, ảnh nền/nhân vật chỉ cần chiều rộng hợp lý và chất lượng `q=78–82` là đẹp sắc nét dưới 80KB."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": false,
        "text": "393/395 ảnh WebP đã rất nhẹ (đáng khen!), chỉ còn 2 ảnh `v3_dao_full.webp` & `v3_mai_full.webp` >236KB và gói HTML 1.22MB đặt `no-store` cần tối ưu Cache-Busting."
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Đã có PWA ngon lành, nhưng `sw.js` thiếu `{ cache: 'no-cache' }` dễ kẹt cache bản cũ và `index.html` gộp 1.51MB."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "`sw.js` viết rất chuẩn `{ cache: 'no-cache' }`, nhưng `index.html` nặng tới **3.22 MB** — cần áp dụng nạp lười (Lazy Load) từng Tab lớn (Siêu âm, OSCE, Podcast)."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "`index.html` 2.01MB và `/v91/*` đều đang đặt `no-store` trong `vercel.json`, đồng thời `manifest.json` đang mang nhãn cũ `V10.9.12`."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Trước khi thêm 1 ảnh mới hay 1 thư viện ngoài, luôn hỏi: 'Nó nặng bao nhiêu KB? Máy 2GB RAM có bị khựng không?'"
      ],
      [
        "Chuẩn bị gì",
        "Lưu sẵn cấu hình Chrome DevTools (360px + Slow 4G + CPU 4x) để test mỗi đợt nâng cấp UI."
      ],
      [
        "Giao AI gì",
        "Ép 3 thông số cứng: ảnh WebP <=80KB + `loading=\"lazy\"`, 0 `backdrop-filter`, vỏ HTML nhẹ `no-cache` + tài nguyên gắn `?v=buildId`."
      ],
      [
        "Double-Check gì",
        "Soi thẻ `Network` xem tổng dung lượng tải lần 1 và lần 2 (lần 2 phải gần như `0 KB` tài nguyên tĩnh nhờ Cache-Busting!)."
      ],
      [
        "Khóa luật gì",
        "Gắn kiểm tra dung lượng ảnh >120KB vào `qa_auditor` để cảnh báo tự động trước khi đẩy Git."
      ]
    ],
    "prompts": [
      {
        "title": "Tối Ưu Cache-Busting 2 Tầng & Nén 2 Ảnh >236KB Cho S16",
        "tier": "S",
        "body": "Trên nhánh `staging` của S16:\n1. Viết script Python ngắn dùng Pillow nén `assets/v3_dao_full.webp` và `assets/v3_mai_full.webp` xuống <=80KB (giữ sắc nét 2D, bảo toàn tỷ lệ khung hình) và cập nhật hash tương ứng.\n2. Thêm logic Auto-Lite: tự động bật Lite Mode nhẹ hiệu ứng khi phát hiện `navigator.deviceMemory <= 2`.\n3. Kiểm tra đảm bảo 100% thẻ `<img>` vật phẩm ngoài màn hình đầu đều có `loading=\"lazy\"`."
      },
      {
        "title": "Vá `sw.js` Chống Kẹt Cache Cho VAM & Tối Ưu `vercel.json` Cho ELT",
        "tier": "S",
        "body": "1. Trong `VAM/sw.js`: nâng cấp chiến lược Network-First dùng `fetch(new Request(req, { cache: 'no-cache' }))` kèm tăng tên `CACHE_NAME` tự động theo `version.json`.\n2. Trong `ELT/vercel.json`: giữ `no-cache` cho `index.html`/`version.json`, nhưng chuyển `/v91/:path*` sang cache ngắn kèm chuỗi phiên bản `?v=` để đỡ tải lại vô ích mỗi lần mở trang."
      }
    ],
    "improves": [
      {
        "title": "Nén 2 ảnh >236KB + bật Auto-Lite máy 2GB RAM cho S16 & vá `{ cache: 'no-cache' }` cho `VAM/sw.js`",
        "apps": [
          "S16",
          "VAM",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Giảm tải rõ rệt trên điện thoại học sinh 2GB RAM và diệt dứt điểm tình trạng kẹt giao diện bản cũ trên PWA của VAM.",
        "fileHint": "S16/assets/v3_*.webp, S16/frontend/js_core.js, VAM/sw.js, ELT/manifest.json",
        "noGo": "Không làm mờ vỡ nét 2D của ảnh Tết S16; không phá cơ chế offline của VAM.",
        "testCheck": "2 ảnh WebP <=80KB; giả lập 360px + Slow 4G + CPU 4x mở mượt; cập nhật bản mới VAM nhận ngay trên điện thoại.",
        "lockRule": "Ảnh WebP <=80KB + lazy-load; 0 `backdrop-filter`; Service Worker Network-First bắt buộc kèm `{ cache: 'no-cache' }`."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao đặt `Cache-Control: no-store` cho nguyên file `index.html` nặng 1.22MB–2.01MB lại gây hại cho điện thoại học sinh 2GB RAM?",
        "options": [
          "A. Vì máy sẽ không mở được trang web",
          "B. Vì nó ép điện thoại phải tải lại toàn bộ 1.2–2MB qua 4G và đọc phân tích lại 15.000 dòng code trong MỖI lần mở trang dù thầy chưa hề cập nhật gì!",
          "C. Vì nó làm đổi phông chữ",
          "D. Vì Vercel không hỗ trợ no-store"
        ],
        "ans": 1,
        "explain": "Tách file vỏ nhẹ `no-cache` khỏi các file CSS/JS/ảnh có gắn `?v=buildId` giúp vừa cập nhật tức thì vừa tiết kiệm 90% dữ liệu và CPU điện thoại!"
      },
      {
        "q": "Trong Chrome DevTools (`F12`), cần bật những nút giả lập nào để kiểm tra chân thực tốc độ web trên điện thoại học sinh 2GB RAM?",
        "options": [
          "A. Phóng to màn hình 200%",
          "B. Bật màn hình `360x800` + `Network: Slow 4G` + `Performance: CPU 4x slowdown`",
          "C. Mở cùng lúc 20 tab YouTube",
          "D. Bật chế độ in ấn"
        ],
        "ans": 1,
        "explain": "Mô phỏng đúng kích thước nhỏ, mạng chậm và CPU yếu 4 lần giúp bạn nhìn thấy ngay mọi điểm giật lag trước khi gửi link cho lớp!"
      },
      {
        "q": "Thuộc tính HTML nhỏ gọn nào gắn vào thẻ `<img>` giúp điện thoại không phải tải cùng lúc cả 395 ảnh vật phẩm S16 ngay giây đầu mở web?",
        "options": [
          "A. `loading=\"lazy\"` (chỉ khi nào học sinh cuộn tới gần ảnh mới tải)",
          "B. `style=\"important\"`",
          "C. `autoplay=\"true\"`",
          "D. `no-store=\"1\"`"
        ],
        "ans": 0,
        "explain": "`loading=\"lazy\"` là phép màu siêu nhẹ giúp giảm mạnh RAM và băng thông ở màn hình khởi động!"
      },
      {
        "q": "Tại sao `VAM/sw.js` cần đổi `fetch(e.request)` thành `fetch(new Request(e.request, { cache: 'no-cache' }))`?",
        "options": [
          "A. Để tắt hẳn tính năng PWA",
          "B. Để ép trình duyệt luôn hỏi máy chủ xem có file mới không thay vì tự trả bản cũ từ HTTP cache, diệt tận gốc lỗi 'sửa web xong điện thoại vẫn thấy bản cũ'",
          "C. Để xóa dữ liệu localStorage",
          "D. Để đổi màu thanh địa chỉ"
        ],
        "ans": 1,
        "explain": "Không có `{ cache: 'no-cache' }`, lệnh `fetch()` bên trong Service Worker vẫn có thể nhận bản cũ từ HTTP cache của trình duyệt!"
      }
    ]
  },
  "U4A.2": {
    "id": "U4A.2",
    "mantra": "1 Nguồn Chân Lý CSS (0 `!important` phá gốc) & Chuyển cache lớn sang IndexedDB có trần LRU!",
    "tldr": [
      "Giải quyết dứt điểm 2 bệnh giao diện & bộ nhớ trình duyệt sâu nhất từ X-Ray: (1) Xung đột CSS giữa `css_theme.css` gốc và `css_v2_design_system.css` (`!important`) trên S16; (2) 292 điểm gọi `localStorage` dễ đụng trần 5MB trên VAM.",
      "Hiểu nguyên tắc CSS Specificity bằng hình ảnh dễ hiểu (chữ viết sau & `!important` đè chữ viết trước) để chấm dứt cảnh AI đắp chồng lớp CSS ngày càng phình.",
      "Áp dụng quản trị bộ nhớ đệm thông minh: `localStorage` chỉ lưu cấu hình nhỏ (<50KB), còn nội dung bài đọc/ảnh/cache dài chuyển sang IndexedDB có trần dọn rác LRU."
    ],
    "eli6": "Hãy xem 2 căn bệnh 'đè tường' và 'chật túi quần':\n• **Bệnh 1 — Đè sơn tường (`!important` ở S16):** Bạn rất thích bức tường Neo-Brutalism (viền đen dày, bóng đổ cứng, nền chấm bi) trong `css_theme.css` nên bạn khóa chặt bức tường đó lại. Một hôm AI vào sửa muốn đổi sang viền mảnh `1px`: vì không sửa được file gốc, AI lấy sơn trắng gắn biển **`!important`** (`css_v2_design_system.css`) quét đè lên trên! Kết quả: trình duyệt học sinh 2GB RAM phải tải và tính toán **CẢ 2 LỚP SƠN ĐÁNH NHAU**, còn giao diện thì mất chất Neo-Brutalism gốc!\n• **Bệnh 2 — Nhét cả cái tủ vào túi quần (`292 localStorage` ở VAM):** Trình duyệt điện thoại cấp cho mỗi trang web 2 nơi cất đồ:\n  - **`localStorage` (Túi quần nhỏ — tối đa chỉ ~5MB):** Cực nhanh nhưng rất nhỏ và chạy đồng bộ (đọc/ghi nhiều quá sẽ làm khựng màn hình!). Chỉ nên nhét chìa khóa, mã PIN, cài đặt nền tối.\n  - **`IndexedDB` (Cái ba-lô rộng hàng trăm MB):** Hợp để cất bài đọc dài, ảnh chụp OCR, kho tài liệu — và luôn phải đặt **trần LRU** (hễ ba-lô chứa quá 15 bài/250 trang thì tự bỏ bài cũ nhất chưa mở ra để không bao giờ phình vô hạn!).",
    "flow": [
      "1. Chốt 1 nguồn chân lý CSS duy nhất cho S16 (gỡ !important phá gốc)",
      "2. Đồng bộ lại hash AUDIT_BASELINE <-> BUILD_MANIFEST S16",
      "3. Kiểm toán 292 điểm localStorage của VAM (đo tổng KB hiện dùng)",
      "4. Đẩy cache bài đọc dài sang IndexedDB có trần dọn rác LRU"
    ],
    "handsOn": [
      [
        "Chẩn đoán tận mắt xung đột CSS trên S16",
        "Mở S16 trên Antigravity (nhánh `staging`) -> dán Prompt mẫu 1 bên dưới nhờ Agent liệt kê tất cả các dòng `!important` trong `css_v2_design_system.css` đang đè lên màu nền, viền dày và bóng đổ của `css_theme.css`.",
        "Nhìn rõ danh sách từng dòng AI từng 'lách luật' bằng `!important`."
      ],
      [
        "Chốt 1 chuẩn phong cách thống nhất & khóa cổng QA",
        "Quyết định rõ phần nào giữ nguyên 100% Neo-Brutalism gốc (nền chấm bi, viền đen dày, bóng cứng) -> gỡ bỏ các dòng `!important` ghi đè trái phép -> chạy lại build cập nhật đồng bộ hash `css_v15_addons.css` giữa `AUDIT_BASELINE.json` và `BUILD_MANIFEST.json`.",
        "Giao diện S16 sắc nét 100% đúng Vibe Hoàng Cung trên cả PC và Mobile 360px, không còn 2 lớp CSS đánh nhau."
      ],
      [
        "Đo dung lượng `localStorage` đang dùng trên VAM",
        "Mở VAM trên Chrome -> bấm `F12 -> Console` -> dán đúng 1 dòng kiểm tra: `Math.round(JSON.stringify(localStorage).length / 1024) + ' KB'` -> xem hiện tại 'túi quần 5MB' của bạn đã đầy bao nhiêu %.",
        "Biết chính xác con số KB đang chiếm dụng và lên kế hoạch chuyển dần các khóa cache bài dài sang IndexedDB có trần LRU."
      ]
    ],
    "mythVsReality": [
      [
        "Thêm `!important` vào CSS là cách nhanh nhất để bắt trình duyệt nghe lời khi sửa màu không ăn.",
        "`!important` là 'thuốc giảm đau gây nghiện': dùng 1 chỗ thì lần sau muốn sửa chỗ đó lại phải thêm `!important` mạnh hơn đè lên, biến toàn bộ CSS thành bãi chiến trường không ai gỡ nổi!"
      ],
      [
        "Cứ lưu hết dữ liệu tạm vào `localStorage` cho đơn giản vì trình duyệt nào cũng hỗ trợ.",
        "Khi dữ liệu vượt quá trần ~5MB (đặc biệt trên Safari iPhone), `localStorage.setItem()` sẽ văng lỗi `QuotaExceededError` làm sập tính năng lưu mà người dùng không hề hay biết!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": false,
        "text": "Bệnh nhân chính của bài này: xung đột `!important` giữa `css_v2_design_system.css` và `css_theme.css` + lệch hash `css_v15_addons.css`. Chữa xong giao diện nhẹ và đồng nhất tuyệt đối."
      },
      {
        "app": "VAM",
        "good": false,
        "text": "Bệnh nhân chính về bộ nhớ trình duyệt: `index.html` có tới 292 lệnh gọi `localStorage` — cần gom qua 1 lớp quản lý duy nhất và đẩy các payload lớn sang IndexedDB có LRU."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Tấm gương xuất sắc (lỗi `P1-03` đã vá trong `BUG_LEDGER`): đã đặt trần LRU/TTL cho `OcrImageVault` (tối đa 250 trang/30 ngày) và `elt_v78_images_db` (15 Unit), đồng thời thu hồi `revokeObjectURL` tránh rò rỉ RAM!"
      },
      {
        "app": "MEDFLOW",
        "good": true,
        "text": "Đã dùng IndexedDB cho dữ liệu lớn nhưng vẫn cần đặt trần dọn tự động LRU tương tự ELT để không phình trên điện thoại sau nhiều tháng sử dụng."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Muốn sửa giao diện -> sửa gọn tại biến gốc (CSS Variables), không đắp thêm file mới kèm `!important`. Muốn lưu tạm -> hỏi dữ liệu lớn hơn 50KB không (lớn -> IndexedDB, nhỏ -> `localStorage`)."
      ],
      [
        "Chuẩn bị gì",
        "Chốt ảnh chụp màn hình chuẩn của giao diện gốc trước khi đụng CSS."
      ],
      [
        "Giao AI gì",
        "Cấm AI dùng `!important` ngoài `.hidden`; bắt buộc đặt trần LRU + `try/catch` báo rõ nếu đầy bộ nhớ đệm."
      ],
      [
        "Double-Check gì",
        "Soi F12 -> Elements (không thấy hàng loạt dòng gạch ngang bị `!important` đè) và đo KB của `localStorage`."
      ],
      [
        "Khóa luật gì",
        "Gắn kiểm tra số lượng `!important` vào QA Auditor và luật 'Dữ liệu >50KB bắt buộc dùng IndexedDB có LRU' vào `GEMINI.md`."
      ]
    ],
    "prompts": [
      {
        "title": "Kiểm Toán & Gỡ Bỏ Xung Đột `!important` Đè Neo-Brutalism Trên S16",
        "tier": "S",
        "body": "Đọc `GEMINI.md` của S16. Trên nhánh `staging`, hãy kiểm toán `frontend/css_v2_design_system.css` đối chiếu với `frontend/css_theme.css`:\n1. Liệt kê tất cả các dòng `!important` đang ghi đè nền chấm bi, viền dày 2px–3px hoặc bóng cứng Neo-Brutalism gốc.\n2. Đề xuất bản Diff gỡ bỏ các ghi đè trái phép đó mà vẫn giữ gọn khoảng cách/font dễ đọc trên Mobile 360px.\n3. Chạy lại build đồng bộ hash giữa `AUDIT_BASELINE.json` và `BUILD_MANIFEST.json`."
      },
      {
        "title": "Kiểm Toán `292 localStorage` Trên VAM & Đề Xuất Chuyển Cache Lớn Sang IndexedDB LRU",
        "tier": "S+",
        "body": "Phân tích toàn bộ các key đang lưu vào `localStorage` trên VAM Cloud Pro:\n1. Chia làm 2 nhóm: Nhóm nhỏ (<50KB như cài đặt/token giữ ở `localStorage`) vs Nhóm lớn (nội dung bài đọc/danh sách dài dễ làm tràn trần 5MB).\n2. Thiết kế 1 hàm trung tâm `VamCacheStore` chuyển nhóm lớn sang IndexedDB có trần LRU (giữ 100 bài gần nhất) và `try/catch` an toàn khi `QuotaExceededError`."
      }
    ],
    "improves": [
      {
        "title": "Dứt điểm xung đột `!important` trên S16 & đặt trần quản trị `localStorage`/IndexedDB LRU cho VAM",
        "apps": [
          "S16",
          "VAM"
        ],
        "impact": "P1",
        "detail": "Khôi phục 100% tính thống nhất Neo-Brutalism gốc của S16 (đồng bộ hash baseline) và bảo vệ VAM khỏi lỗi tràn trần 5MB `localStorage` trên điện thoại.",
        "fileHint": "S16/frontend/css_v2_design_system.css & VAM/frontend/*",
        "noGo": "Không xóa dữ liệu đang lưu trên máy người dùng VAM; không làm vỡ bố cục mobile S16.",
        "testCheck": "S16 sạch `!important` phá gốc, đồng bộ hash 100%; tổng `localStorage` của VAM giữ ổn định <500KB.",
        "lockRule": "Cấm dùng `!important` đè biến/token giao diện gốc; mọi cache >50KB bắt buộc lưu IndexedDB có trần LRU."
      }
    ],
    "quiz": [
      {
        "q": "Tại sao việc lưu toàn bộ nội dung hàng trăm bài đọc dài vào `localStorage` (như xu hướng 292 điểm gọi trên VAM) lại tiềm ẩn nguy cơ sập trên điện thoại?",
        "options": [
          "A. Vì `localStorage` mất tiền thuê bao",
          "B. Vì `localStorage` chỉ có trần nhỏ (~5MB) và chạy đồng bộ chặn màn hình; khi chạm trần sẽ văng lỗi `QuotaExceededError` làm hỏng lưu trữ!",
          "C. Vì iPhone không có `localStorage`",
          "D. Vì `localStorage` tự xóa mỗi 5 phút"
        ],
        "ans": 1,
        "explain": "`localStorage` chỉ hợp lưu cài đặt nhỏ gọn; dữ liệu lớn luôn phải chuyển sang IndexedDB kèm giới hạn dọn rác tự động LRU!"
      },
      {
        "q": "Thuật toán dọn rác **LRU (Least Recently Used)** trong `OcrImageVault` của ELT hoạt động theo nguyên tắc bình dân nào?",
        "options": [
          "A. Xóa sạch tất cả mọi thứ mỗi đêm",
          "B. Khi kho chạm trần (VD: 250 trang hoặc 15 bài), tự động bỏ đi bài CŨ NHẤT lâu rồi không mở tới, luôn bảo vệ bài đang mở",
          "C. Xóa ngẫu nhiên 1 nửa",
          "D. Khóa app bắt người dùng xóa tay"
        ],
        "ans": 1,
        "explain": "LRU giống dọn tủ lạnh thông minh: tủ đầy thì bỏ món cũ nhất lâu không ăn, giữ nguyên những món đang dùng mỗi ngày!"
      },
      {
        "q": "Khi sửa giao diện S16, vì sao cần gỡ bỏ các quy tắc `!important` đè lên `css_theme.css` thay vì cứ để song song 2 lớp CSS?",
        "options": [
          "A. Để vừa trả lại 100% chất Neo-Brutalism gốc (SSOT), vừa giúp trình duyệt điện thoại 2GB RAM đỡ phải tính toán xung đột thừa và dễ bảo trì sau này",
          "B. Vì Chrome sắp cấm chữ CSS",
          "C. Vì `!important` làm mất âm thanh",
          "D. Vì GitHub không nhận dấu chấm than"
        ],
        "ans": 0,
        "explain": "Giữ 1 nguồn chân lý giao diện sạch sẽ loại bỏ hoàn toàn cảnh sửa 1 chỗ nhảy màu 3 chỗ khác!"
      },
      {
        "q": "Cách nhanh nhất để kiểm tra xem trang web hiện tại đang chiếm bao nhiêu KB trong `localStorage` là gì?",
        "options": [
          "A. Tắt máy khởi động lại",
          "B. Mở `F12 -> Console` gõ `Math.round(JSON.stringify(localStorage).length / 1024) + ' KB'` (hoặc xem thẻ Application -> Local Storage)",
          "C. Mở Microsoft Word",
          "D. Xem dung lượng ổ C:"
        ],
        "ans": 1,
        "explain": "Chỉ mất 5 giây trong `F12` là bạn biết ngay 'túi quần 5MB' của trang web còn rộng hay sắp tràn!"
      }
    ]
  },
  "U4A.3": {
    "id": "U4A.3",
    "mantra": "Robot POV là đôi mắt thần 24/7 — đọc ảnh chụp FAIL, truy gốc rồi vá trên Staging đến khi 0 FAIL & lệch 0V!",
    "tldr": [
      "S16 sở hữu 'vũ khí hạng nặng' mà hầu hết app solo không có: Robot kiểm thử 3 tầng Playwright (`4_TEST_NGAM_A_Z.bat`) tự chụp Snapshot -> Chạy test giao diện & PvP -> Đối chiếu 6 Tab Google Sheets -> Tự hoàn nguyên.",
      "Báo cáo X-Ray cho thấy lần chạy mới nhất (`AUTO_SILENT_20261231_110958`) vẫn còn 5 ảnh chụp `FAIL` (`G3_s6`, `G7_s13/15/16/17`) — bài này hướng dẫn cách đọc báo cáo Forensic HTML để khoanh đúng lỗi.",
      "Đóng sạch 5 ca FAIL này (cùng với dọn log nhạy cảm cũ trong `_BAO_CAO_ROBOT_POV/`) sẽ đẩy điểm Pháp y S16 vượt mốc 8.5–9/10!"
    ],
    "eli6": "Hãy tưởng tượng bạn thuê được **2 học sinh Robot siêu chăm chỉ (T1 và T2)** làm việc miễn phí trên máy tính của bạn:\n• Mỗi khi bạn chuẩn bị ra bản S16 mới, bấm đúp `4_TEST_NGAM_A_Z.bat`: 2 Robot tự đăng nhập vào sân tập Staging (`sandbox.html`), tự làm bài kiểm tra, tự mua bùa Ngũ Hành, tự ném bùa PvP qua lại, tự mở Rương, tự kiểm tra Sổ Cái xem Vàng cộng/trừ có lệch dù chỉ 1V không, rồi tự dọn sạch sân tập trả lại nguyên vẹn!\n• Khi có 1 bước bị `FAIL` (như 5 ca `G3_s6`, `G7_s13/15/16/17` đang chờ xử lý), Robot chụp sẵn **Bức ảnh hiện trường (`.png`) + File `AI_FIX_PROMPT.txt`**!\n• Cách đọc lỗi cực đơn giản (0 cần biết code): Mở ảnh chụp `FAIL` xem lúc đó màn hình đang kẹt ở đâu (thuộc 1 trong 3 nguyên nhân: (1) Nút bấm đổi tên/ID ở Frontend; (2) Máy chủ GAS trả sai logic; (3) Timing — Robot bấm nhanh quá khi mạng chưa kịp trả kết quả) -> đưa đúng ảnh + log bước đó cho Antigravity vá gọn từng ca một!",
    "flow": [
      "1. Mở Báo cáo HTML & 5 ảnh FAIL trong _BAO_CAO_ROBOT_POV/",
      "2. Phân loại gốc từng ca (UI Selector / Logic GAS / Timing)",
      "3. Giao Antigravity vá từng ca trên nhánh staging (Plan -> Diff)",
      "4. Chạy lại 4_TEST_NGAM_A_Z.bat đạt 0 FAIL & Ledger lệch 0V"
    ],
    "handsOn": [
      [
        "Mở hồ sơ Forensic HTML lần chạy gần nhất của S16",
        "Vào thư mục `S16\\_BAO_CAO_ROBOT_POV\\AUTO_SILENT_20261231_110958\\` -> mở file báo cáo `.html` và xem 5 ảnh chụp lỗi `G3_s6` (Nhóm 3) và `G7_s13, s15, s16, s17` (Nhóm 7 PvP).",
        "Nhìn bằng mắt thường thấy chính xác màn hình đang báo toast gì hoặc thiếu nút gì tại đúng giây xảy ra lỗi."
      ],
      [
        "Mổ từng nhóm nhỏ bằng Antigravity (KHÔNG sửa gộp 5 ca 1 lượt)",
        "Mở S16 trên Antigravity (nhánh `staging`) -> xử lý riêng `G3_s6` trước: dán đúng log + ảnh chụp `G3_s6` kèm Prompt mẫu 1 -> duyệt Plan -> soi Diff -> chạy thử riêng nhóm 3 (`[U]` / lọc nhóm) xác nhận `G3_s6` chuyển xanh!",
        "Xử lý dứt điểm `G3_s6` trước rồi mới sang cụm `G7_s13..s17` (thường 4 ca liên tiếp trong G7 chỉ chung 1 nguyên nhân gốc ở bước `s13`!)."
      ],
      [
        "Chạy nghiệm thu toàn diện 3 Tầng & dọn rác báo cáo cũ",
        "Bấm đúp `4_TEST_NGAM_A_Z.bat` chọn `[F]` (Full 3 Tầng) trên Staging -> xác nhận báo `[KET QUA] DAT 100 PERCENT - 0 LOI!` và Ledger lệch `0V`. Sau đó thêm `_BAO_CAO_ROBOT_POV/` vào `.gitignore` và dọn bớt các thư mục báo cáo cũ chứa URL/ID nhạy cảm.",
        "S16 đạt xanh toàn tập 0 FAIL, sẵn sàng gộp từ `staging` sang `main` cho 4 khối L6–L9!"
      ]
    ],
    "mythVsReality": [
      [
        "Thấy 4 ca `G7_s13, s15, s16, s17` cùng FAIL nghĩa là app có tới 4 lỗi độc lập cực nặng.",
        "Rất hay là lỗi dây chuyền! Trong kịch bản PvP theo chuỗi, chỉ cần bước `s13` trượt (VD: không mua được bùa hoặc chưa đóng 1 popup che nút) là các bước `s15, s16, s17` phía sau tự trượt theo. Vá đúng gốc `s13` thường xanh luôn cả 4 ca!"
      ],
      [
        "Để Robot báo xanh cho nhanh, cứ sửa kịch bản test bỏ qua 5 bước FAIL đó đi.",
        "TUYỆT ĐỐI CẤM! Sửa bài thi cho dễ hơn để tự chấm 10 điểm là tự lừa dối mình. Chỉ được sửa kịch bản test khi tính năng/nút bấm thật sự đã chủ động thay đổi thiết kế; còn nếu là lỗi thật thì bắt buộc phải vá app!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "Ngôi sao sáng nhất về Kiểm thử tự động (Robot Playwright POV 2 cửa sổ + Auto Ngầm 3 tầng). Đóng xong 5 ca FAIL này là S16 đạt đẳng cấp Production ~9/10!"
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Đã có `test_vam_regression.py` và `qa_auditor_vam.py` kiểm định tự động tầng logic & cú pháp rất tốt."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Có kiểm thử tự động trong Python cho bộ lọc từ vựng & `v91_meta_prompt_engine.js` — cần duy trì đóng gói chạy 1-click trong kho thật."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Đang có `0` file kiểm thử tự động -> áp dụng tư duy tầng 0+1 nhẹ (chạy kiểm tra API Auth + cú pháp 0 Chrome RAM) trước khi tách Monolith ở Tầng 5!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Khi thấy nhiều ca FAIL liên tiếp (như `s13 -> s15 -> s16 -> s17`), luôn điều tra ca ĐẦU TIÊN (`s13`) trước vì 80% là lỗi dây chuyền."
      ],
      [
        "Chuẩn bị gì",
        "Lấy đúng 2 thứ từ thư mục báo cáo: ảnh chụp màn hình lúc FAIL + đoạn log 10 dòng quanh bước đó."
      ],
      [
        "Giao AI gì",
        "Bắt AI phân loại rõ lỗi do App (FE/BE) hay do kịch bản Robot bấm sớm hơn tốc độ mạng (Timing), cấm lách luật xóa ca test."
      ],
      [
        "Double-Check gì",
        "Chạy lại `4_TEST_NGAM_A_Z.bat` chế độ Full 3 Tầng xác nhận 0 FAIL và tự hoàn nguyên sạch 6 Tab Google Sheets."
      ],
      [
        "Khóa luật gì",
        "Ghi nguyên nhân 5 ca vừa vá vào `BUG_LEDGER.md` và thêm `_BAO_CAO_ROBOT_POV/` vào `.gitignore` chống đẩy log nhạy cảm lên GitHub."
      ]
    ],
    "prompts": [
      {
        "title": "Chẩn Đoán & Vá Gốc Ca FAIL Robot POV S16 (Cấm Xóa Ca Test)",
        "tier": "S",
        "body": "Đọc `GEMINI.md` của S16. Đây là log và hiện trường của ca FAIL đầu tiên `[G3_s6 / G7_s13]` từ lần chạy `AUTO_SILENT` trên Staging:\n[DAN_LOG_BUOC_FAIL]\nYêu cầu:\n1. Phân tích nguyên nhân gốc thuộc loại nào: (a) Lỗi giao diện/Selector; (b) Lỗi logic Backend GAS; (c) Lỗi Timing chờ mạng chưa xong.\n2. TUYỆT ĐỐI KHÔNG xóa hay làm yếu điều kiện kiểm tra của ca test.\n3. Trình bày Plan + Diff vá tận gốc trên nhánh `staging` để tôi duyệt rồi chạy lại kiểm chứng."
      },
      {
        "title": "Dọn Bảo Mật Thư Mục `_BAO_CAO_ROBOT_POV/` & Khóa `.gitignore`",
        "tier": "A",
        "body": "Kiểm tra thư mục `_BAO_CAO_ROBOT_POV/` của S16: đảm bảo đã được thêm vào `.gitignore` (0% nguy cơ đẩy log chứa URL/ID lên GitHub), thêm cơ chế tự giữ tối đa 5 báo cáo gần nhất (xóa báo cáo cũ tránh đầy ổ cứng) và tự che mọi token/link nhạy cảm trước khi ghi file `AI_FIX_PROMPT.txt`."
      }
    ],
    "improves": [
      {
        "title": "Đóng sạch 5 ca FAIL Robot POV S16 (`G3_s6`, `G7_s13/15/16/17`) & chặn log POV khỏi Git",
        "apps": [
          "S16"
        ],
        "impact": "P1",
        "detail": "Giải quyết triệt để 5 bước trượt trên lần chạy test ngầm mới nhất để đưa S16 lên mốc chuẩn >=8.5/10 và giữ sạch báo cáo log không lọt ra ngoài.",
        "fileHint": "S16/pov_scenarios_full.cjs, frontend/*, backend/* & .gitignore",
        "noGo": "Cấm xóa ca test để làm xanh giả tạo; không chạy Robot POV trên Google Sheets Production thật.",
        "testCheck": "Chạy `4_TEST_NGAM_A_Z.bat` chế độ `[F]` đạt `0 FAIL`, `Ledger` lệch `0V` và tự hoàn nguyên 6 Tab Sheets.",
        "lockRule": "Mọi bản phát hành lớn của S16 bắt buộc đạt `0 FAIL` trên `4_TEST_NGAM_A_Z.bat` (Staging) trước khi gộp `main`."
      }
    ],
    "quiz": [
      {
        "q": "Trong báo cáo Robot POV S16, thấy 4 bước liên tiếp `G7_s13, s15, s16, s17` cùng báo FAIL. Cách điều tra thông minh nhất là gì?",
        "options": [
          "A. Sửa ngẫu nhiên từ bước cuối `s17` ngược lên",
          "B. Mổ xẻ kỹ ảnh chụp & log của bước ĐẦU TIÊN (`G7_s13`) trước vì các bước sau rất có thể chỉ bị trượt dây chuyền theo bước `s13`",
          "C. Xóa luôn nhóm G7 khỏi kịch bản test",
          "D. Cài lại Windows"
        ],
        "ans": 1,
        "explain": "Trị đúng nút thắt đầu chuỗi (`s13`) thường giải quyết gọn luôn 3–4 ca trượt theo sau mà không phải sửa lan man!"
      },
      {
        "q": "Robot POV của S16 nên chạy trên môi trường nào để bảo đảm an toàn 100% cho dữ liệu lớp học?",
        "options": [
          "A. Chạy thẳng trên trang `index.html` và bảng điểm thật của 4 khối L6–L9",
          "B. CHỈ chạy trên bản thử nghiệm `sandbox.html?sb=1` (nhánh `staging`) nối với Google Sheets Sandbox tách biệt",
          "C. Chạy trên tài khoản của học sinh lớp 9 thật",
          "D. Chạy lúc đang giờ kiểm tra 15 phút"
        ],
        "ans": 1,
        "explain": "Kỷ luật tuyệt đối: Robot thử nghiệm mua đồ, ném bùa, đánh Boss chỉ được phép chạy trên Staging/Sandbox!"
      },
      {
        "q": "Cơ chế `Snapshot -> Test -> Double-Check 6 Tab -> Restore` của Robot POV S16 giúp bạn yên tâm điều gì?",
        "options": [
          "A. Tự động ghi lại trạng thái ban đầu, kiểm tra cân đối Sổ Cái lệch 0V sau khi test và tự dọn trả sân tập về y hệt ban đầu để lần sau chạy lại luôn sạch",
          "B. Tự động gửi tin nhắn Zalo cho phụ huynh",
          "C. Tự động tăng RAM laptop lên 32GB",
          "D. Tự động tạo đề thi TS10"
        ],
        "ans": 0,
        "explain": "Cơ chế Snapshot & Restore biến bài test E2E thành quy trình lặp lại được vô số lần mà không làm rác dữ liệu thử nghiệm."
      },
      {
        "q": "Vì sao thư mục `_BAO_CAO_ROBOT_POV/` bắt buộc phải nằm trong `.gitignore`?",
        "options": [
          "A. Vì nó chứa nhiều ảnh chụp PNG nặng và file log có thể dính URL/ID thử nghiệm, không nên đẩy công khai lên GitHub",
          "B. Vì Git không đọc được chữ viết hoa",
          "C. Vì Vercel sẽ xóa mất nó",
          "D. Vì nó làm hỏng chuột máy tính"
        ],
        "ans": 0,
        "explain": "Báo cáo kiểm thử là tài liệu vận hành cục bộ (giống `logs/` và `BACKUPS/`), luôn loại khỏi Git bằng `.gitignore`."
      }
    ]
  },
  "U4B.1": {
    "id": "U4B.1",
    "mantra": "Mỗi tool 1 hộp `venv`, thay `print()` bằng `logging` xoay vòng, `.bat` chuẩn CRLF bắt đúng mã lỗi!",
    "tldr": [
      "Nhánh 4B (Python Local & Windows `.bat`): trị dứt điểm 3 căn bệnh chung trên cả 4 App: cài thư viện chung dễ đụng độ, hơn 370 lệnh `print()` không có hộp đen log, và file `.bat` chết âm thầm hoặc khóa DB Chrome.",
      "Tạo `venv` độc lập + `requirements.txt` nhẹ (0 PyTorch/CUDA bloat cho máy i5/12GB RAM/MX130), gắn module `logger` xoay vòng 2MB tự che bí mật (mẫu có sẵn ngay trong `hoc-vien-4-app/scripts/logger_hv.py`).",
      "Chuẩn hóa khuôn `.bat` 1-click (CRLF, UTF-8, bắt đúng `errorlevel`, cô lập 2 tiến trình không chết chéo, trích xuất cookie từ Microsoft Edge)."
    ],
    "eli6": "Tưởng tượng góc làm việc Python trên laptop Windows 12GB RAM của bạn có 3 món đồ cần sắp xếp cho chuẩn thợ chuyên nghiệp:\n• **Món 1 — Hộp đồ nghề riêng (`venv` + `requirements.txt`):** Cài chung thư viện Python cho cả máy tính giống bỏ cờ-lê sửa xe chung với phới đánh trứng — nâng cấp tool `ocr_studio` có thể làm hỏng `pc_bridge` của VAM! Cho mỗi tool 1 hộp `.venv` riêng + tờ kê khai `requirements.txt` nhẹ (cấm cài PyTorch nặng 3GB làm đầy ổ C và treo máy 12GB RAM!).\n• **Món 2 — Hộp đen `logging` thay `print()`:** Cửa sổ đen Windows tắt cái phụt là mất sạch dòng `print()`! Module `RotatingFileHandler` ghi mọi bước kèm giờ giấc (`[2026-12-31 21:05:12] [ERROR]`) vào file `.log` (tự giới hạn 2MB giữ 3 file) và tự che sạch `***TOKEN***`.\n• **Món 3 — Khuôn `.bat` 1-Click & Cookie Edge:** File `.bat` chuẩn luôn có `chcp 65001`, định dạng dòng Windows **CRLF**, giữ cửa sổ `pause` kèm mã thoát `ERRORLEVEL` khi lỗi, cô lập tiến trình (cửa sổ Tải Tóm Tắt và cửa sổ Tải Kho chạy riêng rẽ, hết việc báo rõ `THONG BAO : KHONG CO GI MOI DE DOWN LOAD`), và đọc cookie từ **Microsoft Edge** để không bao giờ đụng ổ khóa của Chrome đang mở!",
    "flow": [
      "1. Tạo .venv riêng + requirements.txt nhẹ (0 PyTorch bloat)",
      "2. Nối logger_hv.py (Rotating 2MB + tự che Key)",
      "3. Chuẩn hóa khuôn .bat (CRLF, UTF-8, giữ cửa sổ khi lỗi)",
      "4. Cô lập tiến trình độc lập + dùng Edge Cookie không khóa DB"
    ],
    "handsOn": [
      [
        "Tạo `requirements.txt` & `.venv` cho `VAM/pc_bridge` và `ELT Deployer`",
        "Trên nhánh `staging`, nhờ Antigravity rà các lệnh `import` trong `VAM/pc_bridge/` để tạo file `requirements.txt` chốt đúng phiên bản nhẹ (giống mẫu rất chuẩn của `S16/ocr_studio/requirements.txt`), kèm script `0_CAI_VENV_1CLICK.bat` tự tạo `.venv` và cài đúng danh sách đó.",
        "Xóa thử `.venv` rồi bấm `0_CAI_VENV_1CLICK.bat` -> cài lại chạy ngon 100% trong 1 phút."
      ],
      [
        "Thay `print()` bằng `RotatingFileHandler` có che bí mật",
        "Lấy đúng mẫu `scripts/logger_hv.py` (70 dòng) đã có trong Học Viện nhân bản sang `ocr_studio/`, `VAM/pc_bridge/` và `ELT/auto_deployer.py` -> thay các điểm báo lỗi `print()` quan trọng bằng `LOG.info()` / `LOG.error()`.",
        "Cố tình tạo lỗi thử (VD: để đường dẫn sai) -> mở file `.log` thấy ghi đủ ngày giờ, cấp độ lỗi và 0 lộ Token/Key."
      ],
      [
        "Kiểm định khuôn `.bat` 1-Click + Edge Cookie",
        "Chạy thử 1 file `.bat` khi thiếu file đầu vào hoặc đang mở đồng thời Chrome + Edge -> xác nhận cửa sổ không tự tắt đột ngột, hiện thông báo tiếng Việt có dấu rõ ràng, trả đúng mã thoát `RC=1` và không báo lỗi khóa database cookie của Chrome.",
        "Công cụ Windows 1-click hoạt động bền bỉ, người không chuyên nhìn thông báo biết ngay cần làm gì."
      ]
    ],
    "mythVsReality": [
      [
        "Cài Python vào máy rồi cứ `pip install` thẳng cho nhanh, tạo `.venv` làm gì cho rườm rà.",
        "Lúc mới có 1 script thì chưa thấy sao; tới lúc máy bạn chạy cùng lúc `ocr_studio` (PyMuPDF + OpenCV + RapidOCR), `VAM pc_bridge`, `Media2MD` (`yt-dlp` + `faster-whisper`) và `ELT Deployer`, cài chung sẽ làm xung đột phiên bản `numpy`/`pillow`/`pydantic` hỏng dây chuyền!"
      ],
      [
        "Đang đăng nhập Facebook/YouTube trên Chrome rồi thì cho tool lấy luôn cookie Chrome cho tiện.",
        "Chrome phiên bản mới trên Windows khóa rất chặt tệp cơ sở dữ liệu Cookie (kèm mã hóa App-Bound Encryption) khi trình duyệt đang mở! Đăng nhập song song trên Microsoft Edge và trỏ tool đọc cookie Edge giúp chạy mượt 100% không bao giờ bị lỗi khóa DB."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "`ocr_studio/` đã có `requirements.txt` tối ưu rất thông minh cho máy 12GB RAM/MX130 (dùng RapidOCR ONNX CPU, 0 PyTorch bloat). Chỉ cần thay 192 lệnh `print()` bằng `logging` chuẩn."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "`pc_bridge/` đã áp dụng rất tốt Edge Browser Worker tránh lỗi khóa Chrome. Cần bổ sung `requirements.txt` + `.venv` riêng và thay 106 `print()` bằng `logging`."
      },
      {
        "app": "ELT",
        "good": false,
        "text": "Vỏ Deployer dùng `print()` + bắt `except BaseException:` ở `setup_wizard.py` (dòng 421) -> chuẩn hóa sang `logger_hv.py` và `except Exception:` là sạch tinh."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "`medflow_cloud_worker.py` (4.362 dòng) đang dùng `0` `logging` chuẩn -> gắn logger giúp soi lỗi GitHub Actions nhanh gấp 5 lần."
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mọi công cụ Python mới đều phải tự hỏi: 'Thư viện này có kéo theo PyTorch 3GB làm nặng máy 12GB RAM không? Nếu lỗi lúc 2h sáng thì đọc log ở đâu?'"
      ],
      [
        "Chuẩn bị gì",
        "Có sẵn 1 file `logger_hv.py` (70 dòng) và 1 mẫu `.bat` chuẩn CRLF trong `_SHARED_TOOLKIT`."
      ],
      [
        "Giao AI gì",
        "Ép tạo `requirements.txt` nhẹ (CPU ONNX / pure Python), dùng `logging` xoay vòng 2MB có che bí mật, không tự tắt cửa sổ `.bat` khi lỗi."
      ],
      [
        "Double-Check gì",
        "Chạy bài test 2 lỗi giả (thiếu file đầu vào + mất mạng) xem cửa sổ `.bat` có giữ nguyên báo tiếng Việt dễ hiểu và ghi đủ log không."
      ],
      [
        "Khóa luật gì",
        "Ghi vào `GEMINI.md`: 'Cấm `print()` cho log vận hành Python; cấm `except BaseException:`; mọi `.bat` bắt buộc CRLF + bắt đúng `ERRORLEVEL`'."
      ]
    ],
    "prompts": [
      {
        "title": "Đóng Gói `venv` + `requirements.txt` Nhẹ Cho Máy 12GB RAM & Nối Logger Chuẩn",
        "tier": "S",
        "body": "Trên dự án [S16 ocr_studio / VAM pc_bridge / ELT Deployer], hãy:\n1. Tạo/rà soát `requirements.txt` chốt phiên bản gọn nhẹ cho laptop Windows i5-8250U 12GB RAM (tuyệt đối không kéo PyTorch/CUDA nặng).\n2. Gắn module `RotatingFileHandler` (2MB, giữ 3 file, tự che sạch `AIza/gsk_/ghp_`) thay thế các lệnh `print()` báo lỗi.\n3. Viết kèm file `0_CAI_VENV_1CLICK.bat` (chuẩn Windows CRLF, UTF-8) tự tạo `.venv` và cài đủ thư viện bằng 1 cú nhấp đúp."
      },
      {
        "title": "Chuẩn Hóa Khuôn `.bat` Chạy 2 Tiến Trình Độc Lập & Edge Cookie",
        "tier": "A",
        "body": "Viết mẫu file `.bat` chuẩn Windows CRLF dùng chung: tự tìm `.venv\\Scripts\\python.exe`, giữ cửa sổ hiện mã thoát `ERRORLEVEL` khi lỗi, cô lập hoàn toàn giữa các cửa sổ tiến trình (khi danh sách rỗng hiển thị rõ thông báo `THONG BAO : KHONG CO GI MOI DE DOWN LOAD`), và mặc định cấu hình đọc cookie từ Microsoft Edge."
      }
    ],
    "improves": [
      {
        "title": "Chuẩn hóa `.venv` + `requirements.txt` + `RotatingFileHandler` cho `ocr_studio`, `VAM/pc_bridge` & `ELT Deployer`",
        "apps": [
          "S16",
          "VAM",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Loại bỏ hoàn toàn 300+ lệnh `print()` rời rạc và cô lập thư viện Python giữa các dự án trên laptop 12GB RAM.",
        "fileHint": "S16/ocr_studio/, VAM/pc_bridge/, ELT/scripts/",
        "noGo": "Không cài các gói nặng như PyTorch/TensorFlow làm phình ổ C và giật laptop 12GB RAM.",
        "testCheck": "Cài lại `.venv` từ `requirements.txt` thành công 100%; cố tạo lỗi ghi đủ timestamp & che sạch Key trong file `.log`.",
        "lockRule": "100% dự án Python cục bộ có `.venv` (bị `.gitignore` chặn), `requirements.txt` nhẹ và `RotatingFileHandler` tự che bí mật."
      }
    ],
    "quiz": [
      {
        "q": "Vì sao khi thiết kế công cụ Python (như `ocr_studio`) cho laptop 12GB RAM / MX130 2GB VRAM, ta ưu tiên `RapidOCR CPU ONNX` thay vì cài `PyTorch + PaddlePaddle GPU`?",
        "options": [
          "A. Vì ONNX chạy nhẹ (~100MB), cài nhanh 1-click và không làm tràn VRAM 2GB hay đầy ổ cứng như bộ PyTorch/CUDA nặng 3–5GB",
          "B. Vì Windows không cài được PyTorch",
          "C. Vì ONNX đọc được file nhạc",
          "D. Vì PyTorch mất phí bản quyền"
        ],
        "ans": 0,
        "explain": "Chọn công nghệ khớp đúng cấu hình phần cứng thực tế (i5/12GB/MX130 2GB) là dấu hiệu rõ nhất của tư duy Kiến trúc sư!"
      },
      {
        "q": "Điều gì khiến file `.bat` vừa chạy xong đã 'nháy đen rồi tắt phụt' khiến bạn không kịp đọc xem bị lỗi gì?",
        "options": [
          "A. Do màn hình bị lỏng dây",
          "B. Do thiếu lệnh `pause` (và thiếu kiểm tra `if errorlevel 1`) ở cuối file `.bat` khi có lỗi xảy ra",
          "C. Do Python chạy quá nhanh",
          "D. Do thiếu kết nối Internet"
        ],
        "ans": 1,
        "explain": "Khuôn `.bat` chuẩn luôn bắt `set \"RC=%ERRORLEVEL%\"`, in rõ kết quả thành công/lỗi, chỉ vị trí file `.log` và dừng `pause` chờ bạn đọc!"
      },
      {
        "q": "Tại sao quy trình tự động lấy cookie trình duyệt của bạn ưu tiên dùng **Microsoft Edge** thay vì **Google Chrome**?",
        "options": [
          "A. Vì Chrome không có cookie",
          "B. Vì bạn dùng Chrome hằng ngày với nhiều Profile nên Chrome khóa chặt cơ sở dữ liệu Cookie (Cookie Lock) gây lỗi; dùng Edge tách biệt giúp trích xuất êm 100%",
          "C. Vì Edge tải video nhanh hơn gấp 10 lần",
          "D. Vì Google cấm dùng Chrome trên Windows"
        ],
        "ans": 1,
        "explain": "Tách riêng trình duyệt làm việc chính (Chrome) khỏi trình duyệt cung cấp cookie tự động hóa (Edge) giúp triệt tiêu hoàn toàn lỗi khóa DB!"
      },
      {
        "q": "Tác dụng của `RotatingFileHandler(maxBytes=2MB, backupCount=3)` trong module `logger_hv.py` là gì?",
        "options": [
          "A. Ghi nhật ký có giờ giấc và tự xoay vòng giữ tối đa 3 file (tổng ~6–8MB), bảo đảm chạy cả năm không bao giờ làm phình đầy ổ cứng",
          "B. Xóa hết file Python sau 3 ngày",
          "C. Tự gửi email báo cáo",
          "D. Nén toàn bộ ổ C"
        ],
        "ans": 0,
        "explain": "Nhật ký có giới hạn kích thước tự động giúp bạn có hộp đen đầy đủ để truy vết lỗi mà không bao giờ phải nhớ đi xóa file log nặng hàng GB!"
      }
    ]
  },
  "U4B.2": {
    "id": "U4B.2",
    "mantra": "Xoay hết Key trên Model chọn (`Model-First`), dính 429 nghỉ lùi, mất mạng rơi êm xuống Offline!",
    "tldr": [
      "Hiểu bản chất hạn mức miễn phí (RPM = lượt/phút, RPD = lượt/ngày) được tính theo từng cặp `(Key × Model)` — đó là lý do xoay hết dàn 18 Key trên đúng Model đang chọn (`Model-First`) hiệu quả gấp nhiều lần việc vội tụt xuống model yếu.",
      "Phân biệt 3 mã lỗi cần phản xạ khác nhau: `429-RPM` (nghỉ 65 giây dùng lại được), `429-RPD` (hết lượt hôm nay -> bỏ qua nhanh sang Key khác), `503` (Google nghẽn tạm -> xoay Key/hãng Groq), `404` (model đã khai tử -> khóa 2 giờ khỏi gọi lại).",
      "Kiểm thử thực tế chế độ Dự phòng Offline (`RapidOCR`) khi rút Wi-Fi giữa mẻ OCR và tối ưu lịch GitHub Actions 0đ trên VAM & MedFlow."
    ],
    "eli6": "Tưởng tượng bạn cần gửi 100 bức thư hỏa tốc miễn phí qua 18 bưu điện (18 API Key):\n• **Chiến thuật `Model-First` (Xoay đủ chùm chìa trước khi đổi xe):** Bạn đang đi xe xịn (VD: `gemini-3-flash`), gặp bưu điện #1 báo 'Hết lượt phút này (429-RPM)'. Đừng vội nhảy ngay xuống xe đạp cà tàng (model yếu)! Hãy xoay tiếp sang bưu điện #2, #3... tới #18 trên CÙNG chiếc xe xịn đó — chỉ khi cả 18 bưu điện đều hết lượt mới hạ cấp xuống bậc kế tiếp (hoặc rẽ sang hãng dự phòng **Groq**).\n• **Phân biệt 3 tấm biển báo:**\n  - **`429-RPM`:** Quầy này mới đông trong 1 phút -> cho nghỉ 65 giây rồi quay lại dùng tiếp.\n  - **`429-RPD`:** Quầy này hết chỉ tiêu cả ngày hôm nay -> đánh dấu 'Hết ngày', bỏ qua nhanh (Fast-Skip) để khỏi mất thời gian xếp hàng lại.\n  - **`404`:** Tên model Google vừa xóa sổ -> đánh dấu 'Ngừng hoạt động', cấm gọi lại 2 giờ (trị lỗi `L0-70` từng làm ELT treo 90%!).\n• **Máy phát điện dự phòng (Offline Fallback):** Đang quét đề TS10 trang số 4 thì rớt Wi-Fi cả nhà -> `ocr_studio` tự nổ máy phát điện **RapidOCR CPU ONNX** chạy ngay trên laptop hoàn thành trọn vẹn 10/10 trang không đứt gánh!",
    "flow": [
      "1. Thử Model chọn trên lần lượt 18 Key (Model-First)",
      "2. Tách 429-RPM (nghỉ 65s) vs 429-RPD (bỏ qua ngày) vs 404 (khóa model)",
      "3. Hết Google -> Tự rẽ sang Groq Cloud (Tier C)",
      "4. Mất mạng hoàn toàn -> Hạ cấp êm sang RapidOCR Offline"
    ],
    "handsOn": [
      [
        "Diễn tập 'Cúp Mạng Giữa Mẻ OCR' trên `S16/ocr_studio`",
        "Chuẩn bị 1 đề PDF ngắn 5 trang cho `S16/ocr_studio` -> bấm chạy -> khi đang xong trang 2, tạm tắt Wi-Fi laptop -> quan sát cửa sổ log xem công cụ có tự bắt lỗi mạng, chuyển êm sang tầng RapidOCR Offline hoàn tất đủ 5/5 trang mà không văng chương trình không.",
        "Hoàn thành đủ 5/5 trang không bị sập giữa chừng; file log ghi rõ trang 1–2 dùng Cloud AI, trang 3–5 hạ cấp Offline."
      ],
      [
        "Rà soát danh sách Model khai tử (404) trên 4 App",
        "Kiểm tra các file Router của S16, VAM, MedFlow, ELT: đảm bảo không còn đóng cứng các model cũ đã bị Google khai tử `404` ở đầu mảng fallback (giống bài học `L0-70` trên ELT) — luôn ưu tiên đọc danh sách model sống trực tiếp từ endpoint `/v1beta/models`.",
        "Không còn tình trạng kẹt 404 lặp đi lặp lại làm chậm đường ống AI."
      ],
      [
        "Tối ưu lịch chạy GitHub Actions Workers (tiết kiệm 70% hạn mức 0đ)",
        "So sánh 2 file workflow của VAM (Cron 6 tiếng/lần + `repository_dispatch`) và MedFlow (đang đặt `*/10` mỗi 10 phút) -> đổi MedFlow sang `0 */6 * * *` (mỗi 6 tiếng) + giữ nguyên nút đánh thức tức thì `repository_dispatch`.",
        "Số lượt chạy rỗng trên MedFlow giảm từ 288 lượt/ngày xuống còn 8 lượt/ngày (tiết kiệm >95% phút miễn phí)!"
      ]
    ],
    "mythVsReality": [
      [
        "Cứ nạp 18 API Key tạo từ cùng 1 Google Cloud Project là hạn mức tăng gấp 18 lần.",
        "SAI! Google tính hạn mức theo **Project**, không tính theo số Key trong cùng 1 Project! Phải tạo mỗi Key từ **1 Gmail / 1 Project độc lập** (đúng như cách bạn đang xoay nhiều Profile Chrome) thì hạn mức mới thật sự nhân lên 18 lần!"
      ],
      [
        "Gặp lỗi 429 thì cho chương trình thử lại ngay lập tức 10 lần liên tiếp cho chắc ăn.",
        "Thử lại dồn dập khi dính 429 chỉ khiến Google khóa chặt hơn! Chuẩn kỹ sư là **Exponential Backoff** (chờ lùi tăng dần hoặc lập tức xoay sang Key tiếp theo trong chùm 18 Key)."
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "`ocr_studio/modules/stage3_ocr_hybrid.py` thiết kế Hybrid 5 tầng (có xoay Gemini/Groq + RapidOCR CPU ONNX offline) cực kỳ thực chiến — tấm gương sáng cho pipeline cục bộ."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "Router `Model-First` sau khi vá `P0-07` và `L0-70` (xóa model 404, cooldown theo cặp `Key × Model`, tự dò `/v1beta/models`) là chuẩn mực để nhân bản sang Shared Core."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Tách 3 làn GitHub Actions Workers + lịch Cron 6 tiếng/lần rất tiết kiệm phút miễn phí và có xoay Key tốt."
      },
      {
        "app": "MEDFLOW",
        "good": false,
        "text": "Đang đốt phút GitHub Actions bằng Cron `*/10` (10 phút/lần) — hạ về 6 tiếng/lần + `repository_dispatch` là hết lo chạm trần 2.000 phút/tháng ngay lập tức!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Bất cứ đường ống AI nào chạy hàng loạt (OCR, tóm tắt video, soạn đề) đều PHẢI thiết kế kịch bản khi dính 429, 503 và mất mạng."
      ],
      [
        "Chuẩn bị gì",
        "Quản lý danh sách Key rõ nguồn Gmail/Project độc lập + luôn giữ ít nhất 1 tầng dự phòng (Groq hoặc Offline)."
      ],
      [
        "Giao AI gì",
        "Ép chuẩn Router: `Model-First`, cooldown theo cặp `(Key × Model)`, tự dò model sống thay vì đóng cứng tên model cũ."
      ],
      [
        "Double-Check gì",
        "Test ngắt Wi-Fi giữa mẻ OCR và kiểm tra tab GitHub Actions xem có bị chạy rỗng dày đặc không."
      ],
      [
        "Khóa luật gì",
        "Ghi vào `GEMINI.md`: 'Router bắt buộc Model-First, tách 429-RPM/RPD, 0 đóng cứng model 404, Worker GitHub Cron >=4–6 tiếng'."
      ]
    ],
    "prompts": [
      {
        "title": "Kiểm Toán & Chuẩn Hóa AI Router `Model-First` Chống 429/503/404",
        "tier": "S",
        "body": "Kiểm tra AI Router của [S16/VAM/MEDFLOW/ELT]:\n1. Xác nhận có xoay hết 100% dàn Key trên đúng Model chọn trước khi hạ cấp (`Model-First`) chưa?\n2. Có tách riêng 429-RPM (cooldown 65s), 429-RPD (bỏ qua trong ngày), 404 (khóa model 2h) theo đúng cặp `(Key, Model)` chưa?\n3. Có xóa sạch các model cũ đã khai tử khỏi danh sách mặc định và ưu tiên đọc catalog sống `/v1beta/models` chưa?\nTrình bày bảng đối chiếu và bản Diff vá nếu còn thiếu."
      },
      {
        "title": "Viết Bài Test Giả Lập Mất Mạng & Lỗi 429 Cho Pipeline OCR",
        "tier": "A",
        "body": "Viết 1 script test tự động ngắn cho `S16/ocr_studio` giả lập 3 tình huống: (1) Key #1 trả 429-RPM -> tự xoay sang Key #2 thành công; (2) Toàn bộ Key Gemini trả 503 -> tự chuyển sang Groq; (3) Mất kết nối mạng -> tự hạ cấp êm sang RapidOCR CPU ONNX hoàn tất 100% trang."
      }
    ],
    "improves": [
      {
        "title": "Hợp nhất chuẩn AI Router `Model-First` (tự dò model sống) & test hạ cấp Offline định kỳ",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT"
        ],
        "impact": "P1",
        "detail": "Đảm bảo cả 4 App dùng chung 1 luật xoay Key thông minh, không bao giờ kẹt vì model Google khai tử 404 và luôn có đường lùi Groq/Offline.",
        "fileHint": "ocr_studio/stage3_ocr_hybrid.py, VAM/MedFlow workers & ELT router",
        "noGo": "Không khóa oan toàn bộ Key chỉ vì 1 model cụ thể bị 429 hoặc 404.",
        "testCheck": "Test ngắt Wi-Fi giữa mẻ OCR 5 trang hoàn tất 5/5; test Key lỗi tự xoay trong <2 giây.",
        "lockRule": "Mọi AI Router tuân thủ `Model-First`, cooldown theo cặp `(Key, Model)`, tự dò catalog sống và luôn có fallback."
      }
    ],
    "quiz": [
      {
        "q": "Sự khác nhau quan trọng nhất giữa lỗi **`429-RPM`** và **`429-RPD`** khi xoay 18 API Key là gì?",
        "options": [
          "A. Hai lỗi giống hệt nhau",
          "B. `429-RPM` là quá lượt trong 1 PHÚT (nghỉ ~65 giây dùng lại được); `429-RPD` là hết lượt cả NGÀY (phải bỏ qua nhanh Key đó trên Model đó trong hôm nay)",
          "C. `429-RPD` là mất Wi-Fi",
          "D. `429-RPM` là sai mật khẩu"
        ],
        "ans": 1,
        "explain": "Phân biệt đúng RPM và RPD giúp đường ống không lãng phí thời gian gọi lại Key đã cạn hạn mức ngày, đồng thời vẫn tận dụng lại Key chỉ bị kẹt 1 phút!"
      },
      {
        "q": "Vì sao chiến thuật **`Model-First`** (thử đủ 18 Key trên Model đang chọn trước) lại vượt trội hơn việc gặp 1 lỗi 429 đã vội hạ ngay xuống Model yếu?",
        "options": [
          "A. Vì giữ nguyên được chất lượng đầu ra cao nhất bằng cách tận dụng hết hạn mức miễn phí của cả 18 Gmail độc lập",
          "B. Vì nó bỏ qua luôn 17 Key kia",
          "C. Vì Model yếu không kết nối được mạng",
          "D. Vì chạy chậm hơn"
        ],
        "ans": 0,
        "explain": "Bạn tốn công nuôi dàn nhiều Gmail độc lập chính là để chạy mượt ở Model chất lượng cao — gặp Key #1 bận là chuyển Key #2 trên cùng Model ngay!"
      },
      {
        "q": "Nếu 1 lỗi `404` (Model không tồn tại) xảy ra trên Key #1, ta nên khóa theo cái gì?",
        "options": [
          "A. Khóa vĩnh viễn Key #1 không dùng nữa",
          "B. Khóa tạm cặp `(Endpoint, Model)` đó trong ~2 giờ và thử sang Model/Endpoint khác (không được giết oan Key #1!)",
          "C. Tắt máy tính",
          "D. Xóa hết 18 Key"
        ],
        "ans": 1,
        "explain": "404 nghĩa là cái tên Model đó bị đổi/xóa, chứ bản thân API Key của bạn vẫn sống khỏe trên các Model khác!"
      },
      {
        "q": "Cách cấu hình GitHub Actions Worker thông minh nhất để vừa phản hồi ngay sau 3 giây khi bạn bấm nút trên Web, vừa KHÔNG đốt hết 2.000 phút miễn phí/tháng?",
        "options": [
          "A. Đặt lịch Cron chạy mỗi 1 phút",
          "B. Kết hợp kích hoạt tức thì `repository_dispatch` (khi có việc mới gọi dậy) + lịch Cron dự phòng thưa (4–6 tiếng/lần)",
          "C. Tắt hẳn GitHub Actions",
          "D. Chạy 10 Worker song song mỗi 5 phút"
        ],
        "ans": 1,
        "explain": "Đó là bí quyết giúp VAM chạy siêu mượt 0đ quanh năm mà không bao giờ hết phút miễn phí!"
      }
    ]
  },
  "U4B.3": {
    "id": "U4B.3",
    "mantra": "Đừng khen chất lượng AI bằng cảm tính — bấm 1 lệnh chạy Golden Dataset ra bảng điểm % Pass/Fail!",
    "tldr": [
      "Mỗi lần sửa prompt hay nâng cấp OCR, nếu chỉ đọc lướt 1–2 câu rồi bảo 'chắc ngon rồi' thì rất dễ dính lỗi hồi quy (sửa chỗ này hỏng chỗ kia, y như chuỗi 123 lỗi ở ELT).",
      "Xây **Golden Dataset** (5–10 mẫu đầu vào khó nhất cố định) + script **AI Evals** chấm tự động bằng Code cứng (Deterministic): kiểm tra giữ 100% thẻ gạch chân `<u>` (đề TS10) và 100% Plain Text `=>` sạch dấu `**`/`*` dán MS Word (`BAIGIAIDENROI.COM`).",
      "Chốt Exit Gate Tầng 4B: có bộ đo lường định lượng khách quan bảo vệ chất lượng học liệu và OCR qua mọi lần nâng cấp."
    ],
    "eli6": "Tưởng tượng bạn là giáo viên ra đề thi Tiếng Anh, bạn vừa chỉnh công thức chấm bài tự động:\n• **Cách làm cảm tính (Ăn may):** Chấm thử 1 bài dễ nhất thấy đúng -> gật đầu xuất xưởng. Hôm sau in ra 50 tờ phát học sinh mới tá hỏa thấy mất sạch dấu gạch chân `<u>` ở câu Phát âm và dính đầy dấu sao `**` xấu xí trong Word!\n• **Cách chuẩn kỹ sư (Golden Dataset + AI Evals):** Bạn cất cố định 1 thư mục `golden_tests/` chứa **10 ca 'khó nhằn' nhất đời thực**:\n  - 5 đề TS10 (Word có gạch chân `<u>`, PDF 2 cột, trang scan mờ nghiêng, bảng biểu, sách 52 trang — S16 `ocr_studio` đã có sẵn!).\n  - 5 mẫu phiếu bài tập / phân tích phiên âm IPA của `BAIGIAIDENROI.COM` (dễ bị AI tự chèn `**`, `*`, mũi tên `➔`, emoji `✨`, hoặc chữ `'bé'`).\n• Cứ mỗi khi sửa 1 dòng code hay prompt, bạn bấm đúp **1 lệnh `run_evals.py`**: 10 giây sau máy in ra bảng điểm rạch ròi: *`Giữ thẻ <u>: 100% | Sạch markdown **/*: 100% | Đúng mũi tên =>: 100% | 0 từ 'bé': 100%`* -> Xanh hết mới xuất xưởng!",
    "flow": [
      "1. Gom 5–10 mẫu 'khó nhằn' nhất vào thư mục golden_tests/",
      "2. Tách 100% luật định dạng cứng sang hàm hậu xử lý Code cứng",
      "3. Viết script AI Evals tự chấm điểm % Đạt/Trượt từng tiêu chí",
      "4. Cứ sửa code/prompt là chạy 1 lệnh Evals trước khi duyệt"
    ],
    "handsOn": [
      [
        "Tận dụng 5 mẫu Benchmark sẵn có của `S16/ocr_studio`",
        "Mở thư mục `S16\\ocr_studio\\benchmark_samples_auto\\` — đây chính là 5 mẫu Golden Dataset thật tuyệt vời bạn đã có sẵn! Kiểm tra xem đã có script chạy 1 lệnh chấm tỷ lệ % giữ thẻ `<u>` và không mất câu hỏi trên cả 5 mẫu chưa.",
        "Chạy 1 lệnh kiểm định ra điểm % cụ thể trên 5 mẫu đề thật."
      ],
      [
        "Tạo bộ lọc Code cứng `plain_text_word_guard` cho `BAIGIAIDENROI.COM`",
        "Yêu cầu Antigravity viết 1 hàm lọc cứng dùng chung (cả JS lẫn Python): tự động tẩy sạch `**`, `*`, `#`, đổi mọi mũi tên lạ (`➔`, `→`, `➜`, `->`) về đúng `=>`, bỏ emoji trang trí, và kiểm tra không sót từ `'bé'` khi xưng hô.",
        "Dù AI có lỡ viết dính markdown `**` hay `➔`, đi qua hàm lọc cứng 100% đầu ra đều dán thẳng vào MS Word 'Paste Unformatted Text' sạch bong!"
      ],
      [
        "Tạo bộ 5 mẫu Golden Test cho học liệu MS Word & chạy Evals",
        "Cất 5 đoạn văn bản mẫu 'cố tình bẩn' (chứa `**in đậm**`, `*nghiêng*`, `➔`, `✨`, `các bé`) vào `golden_tests/` -> chạy script chấm 100% Pass sau khi đi qua bộ lọc cứng -> chốt Exit Gate Tầng 4B!",
        "Đạt 100% Pass trên cả Golden Test OCR TS10 lẫn Golden Test Học Liệu Plain Text MS Word."
      ]
    ],
    "mythVsReality": [
      [
        "AI Evals là thứ cao siêu của các tập đoàn lớn như Google/OpenAI, người solo không làm nổi.",
        "Với người solo, AI Evals chỉ đơn giản là **5–10 mẫu thật khó nhất của chính bạn + 1 script Python 50 dòng tự kiểm tra Đúng/Sai**! Nhỏ gọn nhưng uy lực cực khủng, giúp bạn thoát cảnh sửa mù mãi mãi."
      ],
      [
        "Nếu AI vẫn hay viết lộn dấu `**` vào bài phân tích ngữ âm thì cứ tiếp tục sửa câu prompt dài thêm.",
        "Sửa prompt mãi vẫn sẽ có 5% xác suất AI quên (bản chất xác suất của LLM). Dùng bộ lọc Code cứng ở đầu ra + Golden Test chấm 100% mới là cách trị tận gốc!"
      ]
    ],
    "mirror4Apps": [
      {
        "app": "S16",
        "good": true,
        "text": "`ocr_studio/` đã đi trước một bước với 5 mẫu thật trong `benchmark_samples_auto/` — biến nó thành bài chạy kiểm định bắt buộc trước mọi bản cập nhật OCR."
      },
      {
        "app": "ELT",
        "good": true,
        "text": "`v91_meta_prompt_engine.js` đã tích hợp sẵn bộ tự kiểm 8 luật `auditCompiledPrompt` ngay trong runtime — rất đáng nhân rộng cho đầu ra Plain Text MS Word."
      },
      {
        "app": "VAM",
        "good": true,
        "text": "Có thể bổ sung thêm 5 mẫu Golden Test cho trích xuất bình luận Facebook & phụ đề YouTube để đảm bảo không bị cắt cụt nội dung."
      },
      {
        "app": "NEW_APP",
        "good": true,
        "text": "Từ giờ bất kỳ công cụ EdTech nào xây mới cho `BAIGIAIDENROI.COM` đều kế thừa sẵn bộ lọc Plain Text cứng + Golden Test ngay từ ngày đầu!"
      }
    ],
    "playbook5": [
      [
        "Nghĩ gì",
        "Mỗi khi bắt gặp 1 đề thi/bài học 'ác hiểm' làm AI xử lý sai -> mừng lên! Cất ngay file đó vào kho `golden_tests/` để mở rộng bộ đề chuẩn vàng."
      ],
      [
        "Chuẩn bị gì",
        "Xác định rõ 4–5 tiêu chí đo được bằng máy (tỷ lệ giữ `<u>`, 0 dấu `**/*`, đúng `=>`, 0 từ `'bé'`, đủ số câu)."
      ],
      [
        "Giao AI gì",
        "Bắt AI viết hàm lọc Code cứng (Deterministic) trước, rồi viết script chấm tự động trên toàn bộ `golden_tests/`."
      ],
      [
        "Double-Check gì",
        "Chạy script Evals trước và sau khi sửa — chỉ duyệt bản mới khi điểm % bằng hoặc cao hơn bản cũ!"
      ],
      [
        "Khóa luật gì",
        "Ghi vào `GEMINI.md`: 'Mọi sửa đổi OCR/Học liệu bắt buộc chạy qua Golden Dataset Evals đạt >= ngưỡng cũ, không được thụt lùi'."
      ]
    ],
    "prompts": [
      {
        "title": "Xây Bộ Lọc Plain Text Cứng Chuẩn MS Word (`BAIGIAIDENROI_PlainText_Engine`) + Golden Eval",
        "tier": "S",
        "body": "Viết 1 module chuẩn dùng chung (có cả bản Python và bản JS, `<=120` dòng) tên `plain_text_word_engine` đảm bảo 100% đầu ra dán vào MS Word 'Paste Unformatted Text' sạch tuyệt đối:\n1. Tẩy sạch markdown `**`, `*`, `###`, bullet lạ (đổi về `- ` chuẩn), emoji thừa.\n2. Quy đổi 100% các mũi tên (`➔`, `→`, `➜`, `->`) về duy nhất `=>`.\n3. Bảo toàn tuyệt đối ký hiệu phiên âm IPA `/.../` và thẻ gạch chân `<u>...</u>` khi bật chế độ đề thi.\n4. Viết kèm script `eval_plain_text.py` chạy trên 5 mẫu khó nhất in bảng điểm % Pass/Fail."
      },
      {
        "title": "Viết Script Chấm Điểm Golden Benchmark Cho `S16/ocr_studio`",
        "tier": "S",
        "body": "Dựa trên 5 mẫu trong `S16/ocr_studio/benchmark_samples_auto/`, hãy viết 1 script `run_golden_eval.py` chạy tự động và xuất bảng điểm 4 cột: (1) Tỷ lệ giữ thẻ gạch chân `<u>`; (2) Đủ số câu hỏi (0 cắt cụt); (3) Giữ đúng thứ tự 2 cột; (4) Thời gian chạy & RAM đỉnh trên laptop 12GB."
      }
    ],
    "improves": [
      {
        "title": "Đóng gói Bộ Lọc Plain Text Cứng (`=>`, 0 `**`, giữ `<u>`) + Bộ Golden Evals Dùng Chung",
        "apps": [
          "S16",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Chấm dứt hoàn toàn việc phải năn nỉ AI bằng prompt cho định dạng học liệu MS Word và đo chất lượng OCR TS10 bằng bảng điểm % tự động.",
        "fileHint": "C:\\Dev\\_SHARED_TOOLKIT\\plain_text_engine.py & golden_tests\\",
        "noGo": "Không vô tình xóa mất ký hiệu phiên âm IPA `/ɪ/`, `/æ/`, `/ʃ/` hay thẻ `<u>` của câu Phát âm.",
        "testCheck": "Chạy `eval_plain_text.py` đạt 100% Pass trên 5 mẫu khó và giữ nguyên 100% IPA + thẻ `<u>`.",
        "lockRule": "100% học liệu xuất MS Word phải đi qua bộ lọc Code cứng và đạt 100% Golden Evals trước khi xuất xưởng."
      }
    ],
    "quiz": [
      {
        "q": "Học sinh phản ánh 1 đề thi phát âm TS10 vừa quét bị mất sạch dấu gạch chân `<u>` ở câu 1–4. Cách xử lý chuẩn kỹ sư theo tư duy Golden Dataset là gì?",
        "options": [
          "A. Sửa tay lại câu 1–4 rồi quên luôn",
          "B. Cất ngay trang đề đó vào thư mục `golden_tests/` làm mẫu thử cố định, nâng cấp bộ OCR/hậu xử lý và chạy Evals chứng minh trang đó + các mẫu cũ đều giữ đủ 100% thẻ `<u>`",
          "C. Không ra câu phát âm nữa",
          "D. Xóa bộ OCR"
        ],
        "ans": 1,
        "explain": "Mỗi ca khó gặp ngoài đời thật đưa vào `golden_tests/` sẽ biến hệ thống của bạn thành 'bách chiến bách thắng' qua thời gian!"
      },
      {
        "q": "Khi viết bộ lọc Plain Text cứng xóa ký tự đặc biệt cho tài liệu Tiếng Anh `BAIGIAIDENROI.COM`, vùng dữ liệu nào TUYỆT ĐỐI KHÔNG được xóa nhầm?",
        "options": [
          "A. Các dấu sao markdown `**`",
          "B. Ký hiệu phiên âm quốc tế IPA (`/ˈbjuːti/`, `/ʃ/`, `/θ/`) và thẻ gạch chân `<u>...</u>` khi xuất đề phát âm",
          "C. Các icon lấp lánh ✨",
          "D. Mũi tên đặc biệt ➔"
        ],
        "ans": 1,
        "explain": "Đó là lý do bộ test Golden Dataset luôn có cả ca 'tẩy sạch rác' lẫn ca 'bảo vệ nguyên vẹn IPA & thẻ `<u>`' để không lọc oan!"
      },
      {
        "q": "Điểm mạnh lớn nhất của việc chấm điểm bằng **AI Evals tự động** so với tự đọc bằng mắt là gì?",
        "options": [
          "A. Khách quan bằng con số %, chạy trong 10 giây và phát hiện ngay nếu sửa 1 tính năng mới lại vô tình làm tụt điểm ở 5 mẫu khó cũ",
          "B. Không cần mở máy tính",
          "C. Làm giảm dung lượng màn hình",
          "D. Tự in ra giấy A4"
        ],
        "ans": 0,
        "explain": "Số liệu định lượng (% Pass/Fail) loại bỏ hoàn toàn ảo giác cảm tính khi đánh giá chất lượng AI!"
      },
      {
        "q": "Giữa 2 việc: (1) Sáng tạo đoạn văn đọc hiểu thú vị cho Lớp 9, và (2) Đảm bảo 100% đầu ra không có dấu `**` và chỉ dùng `=>` — phân công chuẩn là gì?",
        "options": [
          "A. Giao cả 2 cho Code cứng",
          "B. Giao cả 2 cho AI tự nhớ",
          "C. Giao việc (1) cho AI (Probabilistic) và ép việc (2) bằng bộ lọc Code cứng (Deterministic)",
          "D. Làm thủ công 100%"
        ],
        "ans": 2,
        "explain": "Kết hợp sức sáng tạo của AI với kỷ luật tuyệt đối 100% của Code cứng là công thức vàng của mọi sản phẩm AI thực chiến!"
      }
    ]
  }
});
