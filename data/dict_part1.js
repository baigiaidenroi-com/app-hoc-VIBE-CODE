/* FILE: data/dict_part1.js | TU DIEN KEP PHAN 1 (NHOM A & B - 18 THUAT NGU) */
window.HV_DATA.dict = window.HV_DATA.dict.concat([
  {
    "id": "T01",
    "group": "A",
    "name": "Frontend vs Backend",
    "vn": "Mặt tiền vs Hậu trường",
    "eli6": "Tưởng tượng quán trà sữa: Mặt tiền (Frontend) là quầy gọi món và bảng thực đơn khách nhìn thấy, chạm bấm; Hậu trường (Backend) là nhà bếp giấu phía sau nơi pha chế, tính tiền và giữ cuốn sổ thu chi.",
    "plain": "Frontend là giao diện chạy trên trình duyệt/điện thoại người dùng; Backend là bộ não xử lý tính toán, kiểm tra quyền và lưu dữ liệu trên máy chủ.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Ở S16, màn hình Neo-Brutalism chạy trên Vercel là Frontend; 40 file .gs Google Apps Script cộng Vàng & ghi điểm 4 khối L6–L9 là Backend.",
    "promptCmd": "Hãy tách rạch ròi Frontend (chỉ hiển thị giao diện) và Backend (tính điểm, kiểm tra quyền và ghi dữ liệu), tuyệt đối không để Frontend tự tính kết quả rồi gửi số tổng lên."
  },
  {
    "id": "T02",
    "group": "A",
    "name": "Local vs Cloud",
    "vn": "Chạy tại máy vs Đám mây",
    "eli6": "Chạy tại máy (Local) giống như tự nấu cơm trong bếp nhà mình — dùng sức bếp nhà (RAM 12GB laptop), cúp mạng vẫn nấu được; Đám mây (Cloud) là đặt nhà hàng nấu sẵn qua mạng, ai ở đâu cũng ăn được nhưng phải có Internet.",
    "plain": "Local chạy trực tiếp trên laptop Windows của bạn; Cloud chạy trên máy chủ từ xa (Vercel, Google, GitHub Actions) phục vụ 24/7.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 ocr_studio (đọc PDF/Word gạch chân) và VAM pc_bridge (đọc cookie Edge) chạy Local; web S16, VAM, MedFlow chạy trên Cloud.",
    "promptCmd": "Hãy phân loại rõ tác vụ nào chạy Local trên laptop Windows 12GB RAM (file nặng, offline) và tác vụ nào chạy Cloud (phục vụ người dùng từ xa) trước khi thiết kế."
  },
  {
    "id": "T03",
    "group": "A",
    "name": "Static Hosting vs Serverless",
    "vn": "Kho bày sẵn vs Nhân viên tự thức dậy",
    "eli6": "Static Hosting giống tủ kính bày sẵn bánh — khách ghé lấy ăn ngay siêu nhanh; Serverless giống anh đầu bếp đang ngủ, có khách bấm chuông gọi món mới thức dậy làm đúng vài chục giây rồi đi ngủ tiếp để đỡ tốn tiền điện.",
    "plain": "Static Hosting lưu các file web cố định (HTML/CSS/JS/ảnh) tải cực nhanh; Serverless là hàm chạy theo từng yêu cầu rồi tự tắt (có giới hạn thời gian chạy 60 giây trên Vercel hoặc 6 phút trên Apps Script).",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Cả 4 App đều đặt file HTML/CSS/JS trên Vercel (Static Hosting); phần xử lý điểm và kho lưu chạy trên Apps Script và api/ai-proxy.js (Serverless).",
    "promptCmd": "Tách toàn bộ dữ liệu tĩnh (ảnh WebP, bộ đề JSON) lên Static Hosting để tải tức thì, chỉ dùng Serverless cho việc ghi dữ liệu và gọi API bí mật dưới 60 giây."
  },
  {
    "id": "T04",
    "group": "A",
    "name": "API Proxy / Gateway",
    "vn": "Quầy lễ tân trung chuyển",
    "eli6": "Thay vì đưa thẳng chìa khóa kho tiền cho từng khách hàng tự mở, bạn đặt một Quầy lễ tân (API Proxy) ở giữa: khách đưa yêu cầu cho lễ tân, lễ tân kiểm tra thẻ xong mới tự vào kho lấy đồ ra đưa khách.",
    "plain": "Một trạm trung chuyển chạy trên máy chủ (như Vercel) đứng giữa trình duyệt và hãng AI (Gemini/Groq) để giấu kín API Key và né giới hạn gọi mạng của Google Apps Script.",
    "apps": [
      "VAM",
      "MEDFLOW"
    ],
    "evidence": "MedFlow và VAM đều có file api/ai-proxy.js chạy trên Vercel giúp gọi thẳng dàn 18 Key mà không tốn hạn mức 20.000 lượt urlfetch/ngày của Google Apps Script.",
    "promptCmd": "Hãy đặt mọi lệnh gọi AI đi qua API Proxy trên Vercel để giấu 100% API Key khỏi trình duyệt và không tiêu tốn hạn mức urlfetch của Google Apps Script."
  },
  {
    "id": "T05",
    "group": "A",
    "name": "Cloud Worker & Cron",
    "vn": "Công nhân chạy nền & Đồng hồ báo thức",
    "eli6": "Cloud Worker là anh công nhân thuê miễn phí trên mạng, chuyên cày việc nặng xuyên đêm (tải video, quét sách 300 trang) khi bạn tắt laptop đi ngủ; còn Cron là chiếc đồng hồ báo thức tự gọi anh công nhân dậy đúng giờ hẹn.",
    "plain": "Tiến trình chạy nền trên máy ảo miễn phí (GitHub Actions) để xử lý việc dài hàng chục phút mà Serverless không chạy nổi, kích hoạt bằng nút bấm hoặc lịch Cron định kỳ.",
    "apps": [
      "VAM",
      "MEDFLOW"
    ],
    "evidence": "VAM tách 3 làn Worker độc lập (VIDEO, BOOK, FORUM) với lịch Cron 6 tiếng/lần rất tiết kiệm; MedFlow lại đặt Cron 10 phút/lần (144 lần/ngày) dễ đốt sạch 2.000 phút miễn phí.",
    "promptCmd": "Hãy chuyển các tác vụ dài >60 giây sang Cloud Worker (GitHub Actions) kích hoạt bằng repository_dispatch khi có việc, chỉ đặt Cron dự phòng 4–6 tiếng/lần để không cháy hạn mức miễn phí."
  },
  {
    "id": "T06",
    "group": "A",
    "name": "Monolith vs Modular",
    "vn": "Cục thịt nguyên tảng vs Chia ngăn gọn gàng",
    "eli6": "Monolith giống như nhồi quần áo, bát đũa, sách vở vào chung 1 cái thùng khổng lồ — mỗi lần rút 1 cái áo là đổ tung cả thùng; Modular là chia thành từng ngăn kéo nhỏ dán nhãn rõ ràng, sửa ngăn nào chỉ mở đúng ngăn đó.",
    "plain": "Monolith dồn hàng chục nghìn dòng code vào 1 file duy nhất khiến AI đọc trước quên sau; Modular tách nhỏ mỗi chức năng ra từng file độc lập <=420 dòng.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 (40 file .gs) và VAM (19 file .gs) chia Modular <=420 dòng cực gọn; ngược lại MedFlow nhồi Code.gs 22.653 dòng + HTML 3.22MB, còn ELT nhồi Mã.js 9.200 dòng.",
    "promptCmd": "Áp dụng kiến trúc Modular nghiêm ngặt: tách riêng giao diện, định tuyến, bảo mật và dữ liệu, bắt buộc mỗi file <=420 dòng, cấm gộp thành Monolith."
  },
  {
    "id": "T07",
    "group": "A",
    "name": "PWA & Service Worker",
    "vn": "Web cài như App & Người gác kho lưu tạm",
    "eli6": "PWA là phép biến hình giúp trang web có biểu tượng ngoài màn hình điện thoại y như App tải từ App Store; Service Worker là chú bảo vệ giữ sẵn 1 bản copy gọn nhẹ trong điện thoại để mở vèo vèo ngay cả khi mạng 4G chập chờn.",
    "plain": "Progressive Web App dùng manifest.json để cài ra màn hình chính điện thoại và sw.js (Service Worker) để quản lý bộ nhớ đệm và hỗ trợ dùng khi mạng yếu.",
    "apps": [
      "VAM",
      "MEDFLOW",
      "S16",
      "ELT"
    ],
    "evidence": "VAM và MedFlow đã có đủ manifest.json + sw.js chạy mượt trên điện thoại; S16 và ELT Studio hiện chưa có Service Worker.",
    "promptCmd": "Thiết lập PWA chuẩn Mobile (manifest.json + sw.js dùng chiến lược Network-First kèm cache: no-cache) để cài ra màn hình chính điện thoại mà không bị kẹt bản cũ."
  },
  {
    "id": "T08",
    "group": "A",
    "name": "File Path & OneDrive Sync Lock",
    "vn": "Địa chỉ thư mục & Khóa giằng co OneDrive",
    "eli6": "Nếu bạn đặt vở bài tập trên bàn mà một tay bạn viết còn tay kia OneDrive cứ giật quyển vở đi sao chép lên mây, hai bên giằng nhau sẽ làm rách giấy (báo lỗi khóa file) và làm máy tính kêu quạt ầm ĩ.",
    "plain": "Đường dẫn chứa mã nguồn phải nằm ngoài vùng đồng bộ OneDrive và tránh tên có dấu/khoảng trắng để không bị lỗi PermissionError hay hỏng kho Git.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 và ELT đã thoát khỏi OneDrive, nhưng VAM và MedFlow hiện vẫn đang nằm tạm trong thư mục Downloads\\ dễ lộn xộn và mất kiểm soát.",
    "promptCmd": "Quy hoạch toàn bộ thư mục mã nguồn tại C:\\Dev\\<ten-du-an> (không dấu, nằm ngoài OneDrive và Downloads) để tránh hoàn toàn lỗi OneDrive Sync Lock."
  },
  {
    "id": "T09",
    "group": "B",
    "name": "Spec-Driven Development (SDD)",
    "vn": "Vẽ bản thiết kế trước khi trộn xi măng",
    "eli6": "Muốn xây cái chuồng chó hay căn nhà cũng phải vẽ ra tờ giấy trước: cao mấy mét, cửa quay hướng nào, cấm đập tường nào. Đưa thợ xây mà chỉ nói miệng 'xây đẹp đẹp nha' là thế nào cũng xây sai ý!",
    "plain": "Kỷ luật luôn chốt bản đặc tả SPEC.md (mục tiêu, đầu vào/đầu ra, file được chạm, vùng cấm đụng, ca lỗi biên) trên Gemini Pro trước khi giao AI viết 1 dòng code nào.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 có SPEC_CONTRACT.md, VAM có SPEC_VAM_CLOUD.md nên kiến trúc rất ngăn nắp; MedFlow thiếu Spec từ đầu nên phình thành siêu Monolith khó sửa.",
    "promptCmd": "Áp dụng Spec-Driven Development (SDD): CẤM viết code ngay. Hãy lập bản vẽ SPEC.md 1 trang gồm đầu vào, đầu ra, danh sách file sẽ sửa, Vùng Cấm Đụng và tiêu chí Pass/Fail để tôi duyệt trước."
  },
  {
    "id": "T10",
    "group": "B",
    "name": "Workspace Rules (GEMINI.md)",
    "vn": "Bảng nội quy dán ngay cửa công trường",
    "eli6": "Thay vì sáng nào thợ mới tới cũng phải đứng nhắc lại 20 điều ('không gọi bé, không sửa màu tường, mỗi phòng tối đa 420 viên gạch'), bạn in 1 bảng Nội Quy dán chặt ngay cửa — thợ nào bước vào cũng phải đọc trước khi cầm bay.",
    "plain": "File luật bất di bất dịch (GEMINI.md / AGENTS.md) đặt ở thư mục gốc dự án để mọi phiên AI/Antigravity tự động đọc và tuân thủ gu riêng của bạn.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "S16 và VAM đã có GEMINI.md khóa giới hạn 420 dòng và xưng hô 'thầy/bạn'; MedFlow và ELT chưa có file Hiến pháp gốc này.",
    "promptCmd": "Đọc kỹ GEMINI.md ở thư mục gốc trước khi làm bất kỳ việc gì và tuân thủ 100% các Vùng Cấm Đụng, quy chuẩn xưng hô và ngân sách <=420 dòng/file."
  },
  {
    "id": "T11",
    "group": "B",
    "name": "Context Rot & Token Budget",
    "vn": "Thối rữa trí nhớ AI & Ngân sách chữ",
    "eli6": "Bắt một người ngồi nghe bạn dặn dò sửa đi sửa lại 50 lần suốt 4 tiếng trong cùng 1 buổi thì tới tiếng thứ 4 đầu óc sẽ mụ mị, nhớ câu sau quên câu đầu (Context Rot) và tốn công sức gấp nhiều lần.",
    "plain": "Phiên chat kéo quá dài chứa nhiều lịch sử sửa sai sẽ làm AI bị nhiễu trí nhớ, bắt đầu bịa/xóa nhầm tính năng cũ và chạm trần hạn mức Token.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "Khi sửa file dài >15.000 dòng bằng phiên chat dài ở ELT và MedFlow, AI hay quên luật cũ gây ra chuỗi 123 lỗi vá nối đuôi trong BUG_LEDGER.",
    "promptCmd": "Để chống Context Rot, hãy xuất bản tóm tắt bàn giao (Handoff Brief) dưới 300 từ ghi rõ trạng thái hiện tại, file vừa sửa và bước kế tiếp để tôi mở phiên làm việc mới sạch sẽ."
  },
  {
    "id": "T12",
    "group": "B",
    "name": "Git Repo, Branch & Diff",
    "vn": "Máy quay lịch sử, Bản nháp & Kính soi vết mổ",
    "eli6": "Git là máy quay phim mọi thay đổi; Nhánh (Branch) giống việc photo 1 tờ nháp (staging) ra vẽ thử để giữ nguyên bản gốc (main); còn Diff là tờ giấy chỉ tô ĐỎ dòng bị xóa và tô XANH dòng mới thêm để mắt thường liếc 5 giây là biết AI vừa đụng vào đâu.",
    "plain": "Hệ thống quản lý phiên bản lưu toàn bộ lịch sử code, tách nhánh thử nghiệm khỏi bản thật và hiển thị chính xác từng dòng thay đổi trước khi duyệt.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Chỉ ELT (soan-bai-2027) đang có .git cục bộ (99 commits) nhưng thiếu nhánh staging; S16, VAM, MedFlow chưa có .git cục bộ nên phải đi đường vòng qua thả file ZIP.",
    "promptCmd": "Làm việc trên nhánh staging, trình bày rõ bản git diff (chỉ dòng đỏ xóa / xanh thêm) trước khi commit, tuyệt đối không đẩy thẳng lên nhánh main."
  },
  {
    "id": "T13",
    "group": "B",
    "name": "Rollback / Revert",
    "vn": "Nút tua băng quay ngược thời gian",
    "eli6": "Chơi game trước khi đánh trùm luôn bấm 'Save Game'. Nếu lỡ đánh thua hay bị lỗi, chỉ cần bấm 1 nút Load lại đúng điểm Save cách đó 5 phút — mọi thứ nguyên vẹn y như chưa từng có tai nạn.",
    "plain": "Thao tác đưa toàn bộ mã nguồn quay ngược về phiên bản ổn định gần nhất chỉ trong vài chục giây khi bản cập nhật mới gặp sự cố.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "ELT Deployer từng phải copy thô tạo thư mục BACKUPS/ nặng tới 144.3 MB; dùng Git Revert + Backup nén ZIP gọn giúp tua ngược trong 15 giây mà chỉ tốn vài trăm KB.",
    "promptCmd": "Hãy thực hiện git revert để quay ngược an toàn về commit ổn định trước đó mà không xóa lịch sử, sau đó mới phân tích nguyên nhân lỗi trên nhánh staging."
  },
  {
    "id": "T14",
    "group": "B",
    "name": "Plan - Diff - Verify",
    "vn": "Vòng lặp 3 Chốt: Hỏi Kế Hoạch -> Soi Vết Mổ -> Kiểm Tra",
    "eli6": "Giống đi cắt tóc: (1) Bảo thợ nói trước sẽ cắt chỗ nào (Plan), (2) Soi gương từng nhát kéo quan trọng (Diff), (3) Nhìn lại tổng thể thấy đẹp mới trả tiền (Verify) — không bao giờ nhắm mắt mặc kệ thợ cắt.",
    "plain": "Quy trình 3 chốt bắt buộc khi chỉ huy AI trên Google Antigravity: duyệt Kế hoạch sửa file nào -> soi kỹ từng khối Diff -> chạy kiểm thử đạt mới Commit.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT",
      "NEW_APP"
    ],
    "evidence": "Nếu áp dụng Plan-Diff-Verify, bạn sẽ chặn ngay ở bước soi Diff khi AI lén nhét !important vào css_v2_design_system.css phá giao diện gốc S16.",
    "promptCmd": "Tuân thủ tuyệt đối vòng Plan - Diff - Verify: (1) Nêu rõ kế hoạch sẽ sửa đúng hàm nào/file nào chờ tôi duyệt; (2) Chỉ vá Diff đúng chỗ đó; (3) Chạy kiểm thử tự động báo cáo kết quả Pass/Fail."
  },
  {
    "id": "T15",
    "group": "B",
    "name": "Zero-Recurrence Rule Lock",
    "vn": "Đóng đinh khóa lỗi — Sai 1 lần, cấm lặp đời sau",
    "eli6": "Con bạn lỡ vấp vào bậc thềm bị đau: bạn không chỉ dán băng cá nhân cho con (vá lỗi), mà bạn còn sơn vạch vàng phản quang lên bậc thềm đó và ghi sổ nhắc cả nhà để vĩnh viễn không ai vấp lại chỗ cũ nữa.",
    "plain": "Mỗi khi phát hiện và vá 1 lỗi thật, bắt buộc ghi vào BUG_LEDGER.md + thêm 1 dòng luật vào GEMINI.md + thêm 1 bài test tự động để lỗi đó không bao giờ tái diễn.",
    "apps": [
      "S16",
      "ELT",
      "VAM",
      "MEDFLOW",
      "NEW_APP"
    ],
    "evidence": "S16 khóa luật bằng LOCKED_RULES_LEDGER.json (Gate 10) và ELT duy trì sổ BUG_LEDGER.md 123 mục cực bài bản — đây là bí quyết giúp app càng dùng càng cứng.",
    "promptCmd": "Sau khi vá xong lỗi này, bắt buộc thực hiện Zero-Recurrence Rule Lock: ghi nguyên nhân gốc vào BUG_LEDGER.md, thêm 1 dòng luật cấm tái diễn vào GEMINI.md và viết 1 test tái hiện đúng ca lỗi này."
  },
  {
    "id": "T16",
    "group": "B",
    "name": "Deterministic vs Probabilistic",
    "vn": "Việc cứng giao Máy Tính, việc mềm giao AI",
    "eli6": "Máy tính bỏ túi (Deterministic) bấm 2+2 thì 1000 lần đều ra 4; còn bạn AI (Probabilistic) rất thông minh sáng tạo nhưng thỉnh thoảng nổi hứng lại viết khác đi một chút. Việc gì cần chính xác 100% (tính điểm, giữ dấu =>, giữ gạch chân) PHẢI giao cho code cứng, cấm năn nỉ AI tự nhớ!",
    "plain": "Phân định rạch ròi quy tắc cố định (xử lý bằng code/Regex luôn đúng 100%) với phần suy luận ngôn ngữ (giao AI).",
    "apps": [
      "ELT",
      "S16",
      "VAM",
      "NEW_APP"
    ],
    "evidence": "ELT nâng cấp từ gọi AI viết prompt sang lắp ráp cơ học bằng code cứng v91_meta_prompt_engine.js (0.05s, 0 tốn API, 0 quên luật) — chuẩn mực cho quy trình Plain Text BAIGIAIDENROI.",
    "promptCmd": "Tách rõ Deterministic vs Probabilistic: mọi luật cứng (tính điểm, lọc sạch markdown **, đổi mũi tên về =>, giữ thẻ <u>) phải ép bằng code hậu xử lý cứng 100%, không dựa vào lời nhắc prompt."
  },
  {
    "id": "T17",
    "group": "B",
    "name": "Single Source of Truth (SSOT)",
    "vn": "Một Nguồn Chân Lý Duy Nhất",
    "eli6": "Nếu thời khóa biểu lớp học bạn dán ở 3 bức tường khác nhau, hôm nào đổi lịch mà chỉ sửa 1 bức tường thì học sinh nhìn 2 tường kia sẽ đi học sai giờ. Mọi thứ chỉ được lưu gốc ở ĐÚNG 1 chỗ duy nhất!",
    "plain": "Mỗi quy tắc nghiệp vụ, số phiên bản hay tệp mã nguồn chỉ được tồn tại ở 1 nơi gốc; mọi màn hình/nút phụ đều phải gọi về cùng 1 trung tâm đó.",
    "apps": [
      "S16",
      "VAM",
      "MEDFLOW",
      "ELT"
    ],
    "evidence": "S16 đang nhân đôi 80 file trong GS_CAN_EDIT/ song song backend/; ELT đang để lẫn Code.gs (V10.9.12) với gas_backend/Mã.js (V10.10.8) dễ gây sửa nhầm bản cũ.",
    "promptCmd": "Tuân thủ Single Source of Truth (SSOT): gom toàn bộ quy tắc kiểm tra về 1 hàm trung tâm dùng chung cho cả nút chính lẫn nút phụ, xóa bỏ mọi bản copy trùng lặp gây lệch phiên bản."
  },
  {
    "id": "T18",
    "group": "B",
    "name": "MCP & Workflows",
    "vn": "Cổng cắm USB-C cho AI & Dây chuyền 1 nút bấm",
    "eli6": "MCP giống cái dây cáp USB-C cắm trực tiếp AI vào tài liệu/GitHub để AI tự đọc khỏi cần bạn copy-paste tay; Workflow là tờ công thức nấu ăn đóng gói sẵn trong Antigravity để bấm 1 lệnh là AI làm đúng tuần tự từng bước (thay hoàn toàn Claude Cowork).",
    "plain": "Model Context Protocol (chuẩn nối công cụ ngoài vào Antigravity) và file kịch bản quy trình lặp (Workflows) chạy nhẹ trên laptop 12GB RAM.",
    "apps": [
      "NEW_APP",
      "S16",
      "VAM"
    ],
    "evidence": "Chỉ nên cắm 1–2 MCP thật sự nhẹ (tắt khi không dùng để giữ RAM 12GB) và đóng gói quy trình Audit / Phát hành thành Workflow dùng chung cho cả 4 app.",
    "promptCmd": "Hãy đóng gói quy trình kiểm toán và phát hành lặp lại này thành 1 Antigravity Workflow Markdown gọn nhẹ (thay cho cài thêm công cụ nặng máy), không mở rộng quá 2 MCP cùng lúc."
  }
]);
