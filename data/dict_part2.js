/* FILE: data/dict_part2.js | TU DIEN KEP PHAN 2 (NHOM C & D - 19 THUAT NGU) */
window.HV_DATA.dict = window.HV_DATA.dict.concat([
  {
    "id": "T19",
    "group": "C",
    "name": "Secrets (.env) & .gitignore",
    "vn": "Két sắt giấu chìa khóa & Danh sách cấm mang ra phố",
    "eli6": "API Key và GitHub Token giống y như mật khẩu thẻ ATM: phải cất riêng trong két sắt (.env hoặc thư mục User ngoài dự án) và ghi tên két sắt vào tờ giấy cấm mang ra đường (.gitignore) để không bao giờ vô tình đẩy lên mạng.",
    "plain": "Tách tuyệt đối mọi khóa bí mật ra khỏi mã nguồn và dùng .gitignore chặn không cho Git đóng gói file chứa mật khẩu, file rác hay dữ liệu nhạy cảm lên GitHub.",
    "apps": [
      "ELT",
      "S16",
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "ELT Deployer đang lưu git_pat_token trần trong config_deploy.json và kho soan-bai-2027 đang phơi 28 file Code_gs_* ngay thư mục gốc Vercel — phải dọn ngay.",
    "promptCmd": "Chuyển toàn bộ API Key và Token ra ngoài thư mục code (dùng .env hoặc PropertiesService), cập nhật .gitignore thép chặn .env/token/log và quét xác nhận 0 bí mật nằm trần."
  },
  {
    "id": "T20",
    "group": "C",
    "name": "Fail-Closed Auth & Server Trust",
    "vn": "Cúp điện là khóa cổng & Không tin lời khai miệng",
    "eli6": "Như bác bảo vệ cổng trường: nếu trời tối cúp điện không soi rõ thẻ thì PHẢI ĐÓNG CỔNG không cho vào (Fail-Closed), tuyệt đối không cho qua đại; và điểm thi phải do nhà trường tự chấm (Server Trust), không tin học sinh tự ghi điểm nộp lên.",
    "plain": "Mọi lỗi mạng/timeout/thiếu phiên đều bắt buộc từ chối truy cập (ok: false); mọi tính toán điểm, tiền ảo và quyền hạn phải do máy chủ tự xác thực.",
    "apps": [
      "MEDFLOW",
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "MedFlow dính 2 lỗi P0 chí mạng: api/ai-proxy.js (dòng 342) cho qua bất kỳ chuỗi 24 ký tự nào khi GAS timeout, và Code.gs (dòng 374) tin workerRole không cần mật mã.",
    "promptCmd": "Áp dụng Fail-Closed Auth & Server Trust 100%: mọi nhánh catch xác thực bắt buộc trả về { ok: false, authRequired: true }, mọi endpoint trả API Key/dữ liệu nhạy cảm phải kiểm tra mật mã thật phía máy chủ."
  },
  {
    "id": "T21",
    "group": "C",
    "name": "CORS & CSP",
    "vn": "Danh sách khách mời & Hàng rào chống mã lạ",
    "eli6": "CORS là anh bảo vệ chỉ cho phép đúng người bước ra từ cửa nhà mình (tên miền Vercel của bạn) được gọi vào nhà bếp lấy đồ, đuổi hết người từ trang web lạ; CSP là lưới chắn không cho kẻ xấu lén chèn mã độc chạy trên trang web.",
    "plain": "Các tiêu đề bảo mật HTTP khóa chặt tên miền nào được phép gọi API (CORS) và nguồn script/ảnh nào được phép chạy trên trình duyệt (CSP).",
    "apps": [
      "S16",
      "MEDFLOW",
      "VAM",
      "NEW_APP"
    ],
    "evidence": "S16 cấu hình CSP rất chặt trong vercel.json; ngược lại MedFlow api/ai-proxy.js đang đặt Access-Control-Allow-Origin: * (mở cửa tự do cho mọi web lạ gọi ké API).",
    "promptCmd": "Khóa chặt CORS trên API Proxy chỉ chấp nhận đúng tên miền Vercel chính chủ của tôi (cấm dùng dấu sao *) và cấu hình đầy đủ Security Headers + CSP trong vercel.json."
  },
  {
    "id": "T22",
    "group": "C",
    "name": "PII & Access Control",
    "vn": "Thông tin riêng tư & Chìa khóa từng căn phòng",
    "eli6": "Tên học sinh, số điện thoại phụ huynh, bảng điểm là hồ sơ riêng tư (PII) — như sổ liên lạc ở trường, ba mẹ bạn An chỉ được mở đúng sổ của bạn An, không bao giờ được lật trộm điểm của cả lớp.",
    "plain": "Bảo vệ dữ liệu định danh cá nhân (Personally Identifiable Information) bằng cơ chế phân quyền chặt chẽ ngay từ máy chủ trước khi trả JSON về trình duyệt.",
    "apps": [
      "S16",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "S16 làm tốt việc dùng PIN phụ huynh riêng từng gia đình ở Parent Portal và che tên người ném bùa ngay trên máy chủ; cần luôn kiểm F12 Network để đảm bảo không trả thừa danh sách cả lớp.",
    "promptCmd": "Kiểm tra Access Control và bảo vệ PII trên mọi API trả dữ liệu người dùng: máy chủ chỉ lọc và trả đúng bản ghi của người đang đăng nhập, cấm trả toàn bộ bảng JSON cả lớp về trình duyệt."
  },
  {
    "id": "T23",
    "group": "C",
    "name": "Staging vs Production",
    "vn": "Phòng tập duyệt vs Sân khấu có khán giả",
    "eli6": "Ca sĩ trước khi lên sân khấu thật (Production) phải tập duyệt ở phòng tập (Staging) cho thuộc bài đã — chẳng ai đi thử điệu nhảy mới ngay trước mặt 500 khán giả đang xem cả!",
    "plain": "Tách biệt hoàn toàn môi trường thử nghiệm (nhánh staging + link xem trước + Google Sheet dữ liệu giả) khỏi môi trường chạy thật (nhánh main + dữ liệu học sinh thật).",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 tách rất chuẩn sandbox.html (nhánh staging) khỏi index.html; nhưng VAM, MedFlow và ELT hiện đều đẩy thử nghiệm thẳng lên nhánh main Production.",
    "promptCmd": "Thiết lập tách biệt hoàn toàn Staging vs Production (cả nhánh Git/Vercel Preview lẫn file Google Sheets bản sao thử nghiệm), cấm thử tính năng mới trực tiếp trên dữ liệu thật."
  },
  {
    "id": "T24",
    "group": "C",
    "name": "Schema (COL_MAP) & Safe Migration",
    "vn": "Bản đồ tên cột cố định & Chuyển nhà an toàn",
    "eli6": "Nếu bạn dặn AI 'lấy điểm ở cột thứ 5', mai mốt bạn chèn thêm 1 cột Ngày Sinh ở giữa thì cột thứ 5 biến thành Số Điện Thoại — điểm nhảy loạn xạ! Phải gọi bằng TÊN CỘT (COL_MAP) và luôn chỉ thêm cột mới vào cuối bảng.",
    "plain": "Chuẩn hóa cấu trúc cột dữ liệu bằng bảng ánh xạ tên cột (COL_MAP) và quy trình thêm/đổi cột từng bước để không bao giờ làm lệch dữ liệu đang chạy.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Báo cáo X-Ray cho thấy cả 4 App vẫn còn hàng chục file .gs dùng getRange(..., số_cột_cứng) — đây là điểm mù lớn cần siết chặt theo COL_MAP.",
    "promptCmd": "Chuẩn hóa truy cập Google Sheets qua bảng hằng COL_MAP theo tên tiêu đề cột (cấm dùng số cột cứng trong getRange), và khi nâng cấp Schema chỉ thêm cột mới vào cuối bảng (Safe Migration)."
  },
  {
    "id": "T25",
    "group": "C",
    "name": "Race Condition & LockService",
    "vn": "Tranh nhau viết 1 dòng & Bác bảo vệ bắt xếp hàng",
    "eli6": "Giờ ra chơi 30 bạn cùng lao vào viết tên lên đúng 1 dòng trên bảng trong cùng 1 giây thì chữ đè lên nhau đọc không ra (Race Condition). LockService là bác bảo vệ đứng cửa bắt từng bạn bước vào viết xong rồi mới tới bạn kế tiếp.",
    "plain": "Hiện tượng nhiều người/tiến trình ghi đè hỏng dữ liệu khi thao tác đồng thời; trên Google Apps Script bắt buộc bọc mọi hàm ghi bằng LockService.getScriptLock().",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Cả 4 App đều đã dùng LockService trong Apps Script; đặc biệt sống còn với S16 khi cả lớp L9 bấm Nộp bài hoặc đánh World Boss cùng một giây.",
    "promptCmd": "Bọc 100% thao tác đọc-sửa-ghi trên Google Sheets/Drive trong LockService.getScriptLock() (có try/finally releaseLock) để diệt hoàn toàn Race Condition khi nhiều người dùng đồng thời."
  },
  {
    "id": "T26",
    "group": "C",
    "name": "Idempotency",
    "vn": "Bấm 10 lần cũng chỉ tính đúng 1 lần",
    "eli6": "Đứng chờ thang máy, dù bạn sốt ruột bấm nút gọi 1 lần hay 10 lần thì thang cũng chỉ đi xuống đúng 1 chuyến. Hệ thống tốt phải nhận diện được bấm đúp để không cộng tiền 2 lần hay ghi trùng 3 dòng điểm.",
    "plain": "Thuộc tính đảm bảo cùng một yêu cầu (nhận diện qua mã txId/videoId) dù gửi lặp lại nhiều lần do mạng lag vẫn chỉ được thực thi đúng 1 lần duy nhất.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 dùng mã giao dịch txId chống học sinh mạng yếu bấm Nộp bài 2 lần ăn đúp Vàng; VAM và MedFlow kiểm tra videoId để chạy lại không tải trùng video cũ.",
    "promptCmd": "Thiết kế Idempotency cho mọi nút gửi dữ liệu (Nộp bài, Mua đồ, Đồng bộ): khóa nút khi đang gửi + gắn mã requestId/txId duy nhất để máy chủ bỏ qua nếu nhận trùng."
  },
  {
    "id": "T27",
    "group": "C",
    "name": "5 UI States & Honest Error",
    "vn": "5 Bộ mặt màn hình & Cấm nói dối đèn xanh",
    "eli6": "Màn hình phải biết cư xử lịch sự trong đủ 5 hoàn cảnh: Chưa có gì (Trống), Đang tải (Loading), Có đủ đồ (Success), Bị lỗi (Error nói rõ lý do) và Rớt Wi-Fi (Offline). Tuyệt đối cấm kiểu rớt mạng chưa lưu được mà vẫn cười tươi báo 'Đã lưu 100%'!",
    "plain": "Thiết kế đủ 5 trạng thái giao diện và tuân thủ nguyên tắc báo lỗi trung thực (OWASP A10 — mọi nhánh catch phải hiển thị cảnh báo đỏ/cam rõ ràng).",
    "apps": [
      "ELT",
      "S16",
      "VAM",
      "MEDFLOW"
    ],
    "evidence": "ELT Studio từng mắc lỗi P0-01 báo xanh giả 'Sync 100%' khi rớt mạng trong nhánh catch và đã phải vá; bài học này nay đã áp cứng lên chính thanh đồng bộ của Học Viện.",
    "promptCmd": "Thiết kế đủ 5 UI States (Empty / Loading / Success / Error / Offline) cho màn hình này; tuân thủ Honest Error (cấm catch rỗng, cấm báo xanh giả khi !res.ok hoặc mất mạng)."
  },
  {
    "id": "T28",
    "group": "C",
    "name": "3-2-1 Backup Strategy",
    "vn": "Quy tắc giấu trứng ở 3 giỏ khác nhau",
    "eli6": "Bức ảnh kỷ niệm quý giá nhất đời bạn đừng chỉ lưu trong 1 chiếc điện thoại — lỡ rơi xuống nước là mất trắng! Hãy giữ 3 bản, ở 2 chỗ khác nhau (trên mây Google Drive + ổ cứng laptop), trong đó 1 bản tách riêng không đụng tới hằng ngày.",
    "plain": "Chiến lược bảo vệ dữ liệu sống còn: 3 bản sao, trên 2 thiết bị/nền tảng khác nhau, ít nhất 1 bản sao lưu lạnh tách rời khỏi hệ thống đang chạy.",
    "apps": [
      "S16",
      "VAM",
      "ELT",
      "MEDFLOW"
    ],
    "evidence": "S16 có Checkpoint trên Drive, VAM có Auto-Snapshot Chủ nhật 2h sáng; cần giữ kỷ luật tải định kỳ 1 bản Excel bảng điểm L6–L9 về ổ cứng máy tính.",
    "promptCmd": "Thiết lập quy trình 3-2-1 Backup tự động: bản chạy chính + bản sao lưu định kỳ tự xoay vòng trên thư mục Drive khóa quyền + nút xuất file sao lưu lạnh về máy cá nhân."
  },
  {
    "id": "T29",
    "group": "D",
    "name": "Structured Logging & Stack Trace",
    "vn": "Hộp đen máy bay & Biên bản hiện trường",
    "eli6": "Thay vì in ra 100 dòng 'lỗi rồi!' không đầu không đuôi, Hộp đen (Structured Logging) ghi ngăn nắp: '21:05 | LỖI | Trang 12 | Hết lượt Key #3'. Còn Stack Trace là biên bản chỉ đích danh tên file và đúng số dòng xảy ra sự cố.",
    "plain": "Ghi nhật ký có cấu trúc (thời gian, cấp độ INFO/WARN/ERROR, tự xoay vòng dung lượng) bằng thư viện logging chuẩn thay cho print() rời rạc, giúp truy nguyên nhân gốc trong 60 giây.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Toàn bộ code Python ở cả 4 app hiện có hơn 370 lệnh print() và 0 logging chuẩn; ngược lại S16 có Hộp đen Telemetry ở tầng Web làm rất bài bản.",
    "promptCmd": "Thay toàn bộ lệnh print() rải rác bằng Structured Logging dùng RotatingFileHandler (giới hạn 2MB, tự che API Key) ghi rõ thời gian, bước xử lý và 3 dòng Stack Trace khi lỗi."
  },
  {
    "id": "T30",
    "group": "D",
    "name": "DevTools Network & HTTP Codes",
    "vn": "Kính lúp soi đường dây mạng & Mã trả lời ngắn",
    "eli6": "Bấm F12 mở tab Network giống đeo kính X-quang nhìn từng bức thư đi ra đi vào giữa trình duyệt và máy chủ. Mã số dán ngoài phong bì nói ngay kết quả: 200 là Xong đẹp, 401 là Sai chìa khóa, 429 là Gọi nhanh quá bị chặn, 500/503 là Bếp đang cháy/quá tải.",
    "plain": "Công cụ kiểm tra gói tin gửi/nhận trực tiếp trên Chrome để tự chẩn đoán lỗi do mạng, do sai quyền (401/403), hết lượt API (429) hay lỗi code máy chủ (500) trước khi hỏi AI.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Giúp bạn tự phân biệt trong 10 giây xem lỗi trên S16/ELT/MedFlow là do Google quá tải 503, hết hạn mức 429 hay lỗi cú pháp code Apps Script.",
    "promptCmd": "Dựa vào log từ DevTools Network (mã HTTP [401/429/500] và gói JSON phản hồi đính kèm), hãy truy đúng nguyên nhân gốc ở tầng tương ứng thay vì đoán mò."
  },
  {
    "id": "T31",
    "group": "D",
    "name": "Golden Dataset & AI Evals",
    "vn": "Bộ đề thi thử chuẩn vàng & Máy chấm điểm tự động",
    "eli6": "Thay vì ăn thử 1 thìa cơm rồi khen bằng cảm tính 'chắc ngon rồi', bạn có sẵn 10 món khó nấu nhất (Golden Dataset) và cân đo chấm điểm tự động (AI Evals): sau mỗi lần đổi công thức phải đạt 10/10 mới được bán cho khách.",
    "plain": "Bộ 5–10 mẫu dữ liệu đầu vào khó nhất đã biết đáp án chuẩn dùng để chạy chấm tỷ lệ % Pass/Fail khách quan sau mỗi lần nâng cấp code hoặc prompt AI.",
    "apps": [
      "S16",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 ocr_studio đã có sẵn 5 mẫu khó trong benchmark_samples_auto/ (Word gạch chân <u>, PDF 2 cột, scan mờ, sách 52 trang) — cần nhân rộng sang kiểm định Plain Text => cho BAIGIAIDENROI.",
    "promptCmd": "Xây dựng bộ Golden Dataset (5–10 ca biên khó nhất) và script AI Evals chấm tự động tỷ lệ % Pass/Fail (giữ đủ <u>, 0 ký tự markdown **/*) trước khi duyệt bản mới."
  },
  {
    "id": "T32",
    "group": "D",
    "name": "Regression Testing & Robot E2E",
    "vn": "Bấm kiểm tra lại toàn bộ đồ cũ xem có bị sập không",
    "eli6": "Sửa xong cái bóng đèn phòng khách, bạn phải đi bật thử lại tủ lạnh, máy giặt và đèn phòng ngủ (Regression Testing) để chắc chắn lúc nối dây mình không vô tình làm chập mất phòng khác!",
    "plain": "Chạy lại tự động các bài kiểm thử tính năng cũ (như Robot Playwright đóng vai học sinh thật bấm từ đầu đến cuối) để bảo đảm bản vá mới không làm hỏng tính năng cũ.",
    "apps": [
      "S16",
      "VAM",
      "ELT"
    ],
    "evidence": "S16 có Robot POV Playwright 3 tầng cực mạnh — chính nó vừa phát hiện kịp 5 ca FAIL (G3_s6, G7_s13/15/16/17) trên Staging trước khi lớp học thật đụng phải.",
    "promptCmd": "Trước khi chốt bản cập nhật, bắt buộc chạy bộ Regression Testing / E2E để xác nhận 0 lỗi hồi quy, không mất nút bấm và không phá tính năng đang chạy ổn."
  },
  {
    "id": "T33",
    "group": "D",
    "name": "DOM Budget, Asset & RAM Leak",
    "vn": "Ngân sách mặt bàn 2GB/12GB & Dọn rác chống sập bàn",
    "eli6": "RAM là cái mặt bàn làm việc. Điện thoại học sinh chỉ có cái bàn nhỏ xíu (2GB RAM): nếu bạn chất lên đó 1 file HTML nặng 3MB, ảnh chưa nén và để đồ bày ra không chịu dọn (RAM Leak) thì cái bàn sẽ sập ngay giữa giờ kiểm tra!",
    "plain": "Kiểm soát số lượng phần tử HTML, nén ảnh WebP nhẹ, giới hạn bộ nhớ đệm (localStorage/IndexedDB LRU) và dọn timer/URL ảo để chạy mượt trên máy yếu.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "MedFlow index.html nặng 3.22MB, ELT 2.01MB, VAM gọi 292 localStorage, S16 có 2 ảnh WebP >236KB — tất cả đều cần giữ kỷ luật nhẹ RAM cho cả máy học sinh 2GB lẫn laptop 12GB.",
    "promptCmd": "Tối ưu cho điện thoại 2GB RAM và laptop 12GB RAM: 0 backdrop-filter, nén ảnh WebP <80KB kèm lazy-load, đặt trần LRU cho cache/IndexedDB và tắt timer khi ẩn tab."
  },
  {
    "id": "T34",
    "group": "D",
    "name": "Cache-Busting",
    "vn": "Xé tờ lịch cũ ép điện thoại nạp bản mới",
    "eli6": "Điện thoại rất hay lười: nó giữ sẵn tờ thực đơn tuần trước trong túi (Cache) để mở cho nhanh. Cache-Busting là dán cái tem ngày hôm nay (?v=1.3.0) lên tờ thực đơn mới để ép điện thoại vứt bản cũ đi và lấy bản mới ngay.",
    "plain": "Kỹ thuật gắn mã phiên bản hoặc dùng Network-First + no-cache cho file vỏ HTML/sw.js để người dùng luôn nhận bản cập nhật mới mà không bắt tải lại ảnh/tài nguyên nặng vô ích.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 và ELT đang đặt no-store cho nguyên file HTML 1.2–2MB (tốn 4G mỗi lần mở); ngược lại VAM sw.js lại thiếu cache: no-cache dễ kẹt giao diện bản cũ.",
    "promptCmd": "Áp dụng Cache-Busting chuẩn: file vỏ index.html & sw.js dùng no-cache/no-store, còn các file CSS/JS/ảnh gắn đuôi phiên bản ?v=buildId để vừa cập nhật tức thì vừa nhẹ 4G."
  },
  {
    "id": "T35",
    "group": "D",
    "name": "venv & requirements.txt",
    "vn": "Hộp đồ nghề riêng cho từng công cụ Python",
    "eli6": "Thợ sửa xe và thợ làm bánh phải có 2 hộp đồ nghề riêng (venv) kẻo cờ-lê dính dầu mỡ làm bẩn bột bánh. Còn requirements.txt là tờ danh sách ghi rõ từng món trong hộp để mai mốt đổi laptop mới chỉ bấm 1 nút là mua lại y hệt.",
    "plain": "Môi trường ảo Python cô lập thư viện cho từng dự án kèm tệp khóa đúng phiên bản thư viện cài đặt (tránh xung đột và tránh cài nặng PyTorch/CUDA lên laptop 12GB RAM).",
    "apps": [
      "S16",
      "VAM",
      "ELT"
    ],
    "evidence": "S16 ocr_studio đã có requirements.txt rất gọn cho laptop i5/12GB/MX130; VAM pc_bridge và ELT Deployer cần bổ sung môi trường ảo tương tự.",
    "promptCmd": "Đóng gói công cụ Python trong môi trường ảo .venv độc lập kèm requirements.txt chốt phiên bản nhẹ (0 PyTorch/CUDA bloat, tối ưu cho laptop i5 12GB RAM)."
  },
  {
    "id": "T36",
    "group": "D",
    "name": "Key Rotation, Rate Limit 429 & Fallback",
    "vn": "Xoay chìa khóa, Chờ lùi & Máy phát điện dự phòng",
    "eli6": "Mỗi chìa khóa miễn phí chỉ cho mở cửa 15 lần/phút (Rate Limit — quá là dính bảng 429). Bạn có chùm 18 chìa thì hết chìa 1 tự xoay sang chìa 2 (Key Rotation); còn nếu mất điện toàn khu thì máy phát dự phòng (Fallback offline) tự nổ máy để không đứt việc.",
    "plain": "Cơ chế xoay vòng nhiều API Key theo cặp (Key x Model), nghỉ tăng dần khi 429 và tự hạ cấp êm ái xuống mô hình offline/hãng dự phòng khi mất mạng hoặc quá tải 503.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 ocr_studio xoay Gemini/Groq và tự hạ cấp xuống RapidOCR CPU ONNX offline; VAM & MedFlow xoay 18 Key theo ma trận Model-First.",
    "promptCmd": "Thiết kế AI Router theo chuẩn Model-First Key Rotation: bắt chính xác 429-RPM/RPD và 503 để xoay hết dàn Key sống trước khi hạ cấp sang tầng dự phòng (Groq hoặc RapidOCR offline)."
  },
  {
    "id": "T37",
    "group": "D",
    "name": "Process Isolation & Cookie Lock",
    "vn": "Làn đường có dải phân cách & Tránh giằng sổ đăng nhập",
    "eli6": "Cho 2 xe chạy 2 làn riêng có dải phân cách (Process Isolation) để xe làn 1 nổ lốp không làm tắc làn 2. Còn Cookie Lock giống Chrome đang mở thì nó khóa chặt sổ đăng nhập — muốn đọc sổ êm thì lấy từ Microsoft Edge đang không bị Chrome khóa.",
    "plain": "Cô lập tiến trình độc lập để lỗi ở luồng này không kéo chết luồng kia, và dùng trình duyệt phụ (Microsoft Edge) trích xuất cookie tránh lỗi khóa cơ sở dữ liệu SQLite của Chrome.",
    "apps": [
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "VAM pc_bridge đã áp dụng Edge Browser Worker tránh lỗi khóa DB Chrome; nguyên lý này cũng là xương sống cho các script .bat chạy 2 cửa sổ song song.",
    "promptCmd": "Thiết kế Process Isolation chạy độc lập từng làn tác vụ (có Exit Code và thông báo dừng rõ khi rỗng) và trích xuất cookie từ Microsoft Edge để tránh lỗi Cookie Database Lock của Chrome."
  }
]);
