/* FILE: data/ext36/c4_part1.js | CHANG 4 PHAN 1: K17 -> K20 (MOI TRUONG, GIT, 7 BUOC VIBE CODE, UI/UX) */
Object.assign(window.HV_DATA.extUnits, {
  "K17": {
    "id": "K17",
    "mantra": "Trước khi thuê đầu bếp AI nấu tiệc, phải dọn bếp gọn: 10 lệnh Terminal + VS Code/Antigravity + Node LTS + Python (uv/venv)!",
    "tldr": [
      "Mọi bộ đồ nghề trên laptop đều ví như căn bếp: Terminal (bộ đàm gọi thẳng vào bếp), VS Code / Antigravity (bàn làm việc có ngăn kéo), Node.js LTS (bếp ga cho Web JS/TS), Python (bếp điện cho tự động hóa/AI), Package Manager `npm/pnpm/pip/uv` (shipper giao nguyên liệu).",
      "Hết sợ màn hình đen với đúng **10 lệnh sống còn** (`pwd`, `ls/dir`, `cd`, `cd ..`, `mkdir`, `code .`, `clear`, `Ctrl+C`, phím `↑`, phím `Tab`) + quy tắc 1 dự án chỉ dùng 1 shipper (`package.json` = danh sách đi chợ, `lockfile` = hóa đơn chi tiết, `node_modules/.venv` = tủ lạnh không đẩy Git).",
      "Hiểu cấu trúc 1 dự án Web qua ví von Nhà hàng (Frontend = Phòng ăn · Backend = Bếp · Database = Kho · API = Phiếu order · Hosting = Mặt bằng mặt phố) và thuộc Công thức 4 bước nhờ AI gỡ lỗi cài đặt Windows."
    ],
    "sections": [
      {
        "heading": "1. Terminal không đáng sợ — Đúng 10 lệnh 'Sống còn' trên Windows",
        "body": "Dùng chuột giống chỉ tay vào hình trên thực đơn; Terminal giống nói thẳng với bếp nhanh và chính xác! Trên Windows mở Windows Terminal (PowerShell) hoặc Git Bash / Command Prompt, chỉ cần thuộc đúng 10 lệnh:\n1. `pwd` — 'Mình đang đứng ở phòng nào?'\n2. `ls` (hoặc `dir`) — 'Mở tủ xem trong thư mục có gì?'\n3. `cd ten-thu-muc` — 'Bước vào phòng' (`cd ..` là lùi ra hành lang, `.` là phòng hiện tại, `~` là thư mục nhà `C:\\Users\\TenBan`).\n4. `mkdir shop-banh` — 'Xây phòng mới' (LUÔN đặt tên chữ thường, không dấu, gạch ngang — cấm dấu cách & tiếng Việt có dấu!).\n5. `code .` — 'Bày cả phòng này lên bàn làm việc VS Code'.\n6. `cls` / `clear` — 'Lau bảng'.\n7. `Ctrl + C` — 'Tắt bếp khẩn cấp' (dừng chương trình đang chạy).\n8. Phím mũi tên `↑` — Gọi lại lệnh vừa gõ.\n9. Phím `Tab` — Gõ 2 chữ đầu rồi bấm Tab để máy tự điền tên file/thư mục khỏi gõ sai!\n\n⚠️ CẢNH BÁO: Lệnh `rm -rf` (Git Bash) hay `Remove-Item -Recurse -Force` (PowerShell) XÓA THẲNG không qua Thùng rác — tuyệt đối hỏi AI giải thích trước khi cho phép chạy!"
      },
      {
        "heading": "2. VS Code / Antigravity & 4 Phím Tắt Đáng Giá Nhất",
        "body": "VS Code là bàn làm việc chuẩn của Vibe Coder (và Google Antigravity, Cursor, Windsurf đều xây trên nền VS Code nên phím tắt giống hệt nhau!).\n• 4 phím tắt vàng: `Ctrl + P` (tìm mở file theo tên trong 1 giây) · `Ctrl + Shift + P` (bảng mọi chức năng) · `Ctrl + ~` (bật/tắt Terminal ngay bên dưới) · `Ctrl + Shift + F` (tìm 1 chữ xuyên toàn bộ dự án).\n• Extension nên cài gọn (đừng cài tràn lan nặng RAM 12GB): Prettier (tự căn đẹp code), ESLint (gạch đỏ lỗi JS), Python (Microsoft), Tailwind CSS IntelliSense (khi làm app Tailwind)."
      },
      {
        "heading": "3. Hai 'Bếp' Chính (Node.js LTS & Python) + Shipper Giao Nguyên Liệu (npm/pnpm/pip/uv)",
        "body": "• **Node.js (luôn chọn bản LTS — 'đời xe ăn chắc'):** Bếp ga chạy Web hiện đại, công cụ build, Clasp, Robot Playwright và nhiều MCP Server.\n• **Python:** Bếp điện 'vua' của script tự động hóa, OCR PDF/Word, AI/RAG — nhớ tích **`Add python.exe to PATH`** khi cài trên Windows.\n• **Package Manager ('Shipper đi chợ'):** `npm` / `pnpm` cho JS; `pip` / `uv` (siêu nhanh, tự tạo `.venv` & cài luôn Python) cho Python.\n  - `package.json` / `requirements.txt` = Danh sách đi chợ.\n  - `package-lock.json` / `pnpm-lock.yaml` / `uv.lock` = Hóa đơn chi tiết chốt đúng phiên bản.\n  - `node_modules/` / `.venv/` = Tủ lạnh nặng hàng trăm MB -> **KHÔNG đẩy lên Git** (chặn bằng `.gitignore`)!\n• **Kỷ luật 1 dự án = 1 Shipper:** Có `pnpm-lock.yaml` thì dùng `pnpm`, có `package-lock.json` thì dùng `npm` — cấm trộn lẫn!\n• **2 Lỗi Windows kinh điển:** (1) `'node' is not recognized` -> Đóng HẾT Terminal/IDE rồi mở lại (hoặc thiếu PATH); (2) `running scripts is disabled` ở PowerShell -> chuyển dùng Git Bash/CMD hoặc chạy `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`."
      },
      {
        "heading": "4. Ví von Nhà Hàng Cho Dự Án Web & Công Thức 4 Bước Nhờ AI Gỡ Lỗi Cài Đặt",
        "body": "Mọi dự án web (như Next.js) gồm: Phòng ăn (`Frontend` — `app/page.tsx`, `components/`), Bếp (`Backend` — `app/api/`), Kho (`Database`), Phiếu order (`API`), Mặt bằng thuê (`Hosting` — Vercel) và Bếp thử tại nhà (`localhost`).\n• Mẹo cực hay: Mở 1 thư mục lạ, cứ hỏi Antigravity: *'Giải thích cấu trúc thư mục này bằng ví von nhà hàng: phần nào là phòng ăn, bếp, kho?'*\n• Công thức 4 bước hỏi AI khi cài đặt bị lỗi: (1) Báo rõ Windows 10/11; (2) Nói đã tải từ đâu & gõ lệnh gì; (3) Dán nguyên văn chữ đỏ hoặc ảnh chụp; (4) Yêu cầu giải thích trước, cảnh báo lệnh nào sửa cài đặt hệ thống."
      }
    ],
    "geminiBridge": "• Laptop Windows 12GB RAM của bạn đã có sẵn đủ 2 bếp (`Node.js` cho Clasp/Playwright S16 & `Python` cho OCR Studio/Học Viện/ELT Deployer). Hãy áp dụng ngay công cụ **`uv`** (từ Bài 17) cho các dự án Python mới sau này — nhanh hơn `pip` gấp 10 lần và tự tạo `.venv` sạch không bao giờ vỡ thư viện!\n• Nhớ nguyên tắc đặt tên thư mục không dấu tại `C:\\Dev\\<ten-app>` (cấm dấu cách và tiếng Việt có dấu).",
    "fomoNote": "Đừng cài cả chục Extension VS Code/Antigravity cùng lúc trên laptop 12GB RAM — chỉ cài 3–4 cái thật sự dùng và luôn đóng Terminal chạy server bằng `Ctrl + C` khi xong việc để giải phóng RAM.",
    "prompts": [
      {
        "title": "Kiểm Tra Sức Khỏe Môi Trường Laptop & Giải Thích Cấu Trúc Dự Án Kiểu Nhà Hàng",
        "tier": "A",
        "body": "Hãy làm 2 việc cho tôi (KHÔNG sửa hay cài gì khi chưa hỏi):\n1. Chạy lệnh kiểm tra phiên bản hiện có trên máy Windows của tôi: `git --version`, `node -v`, `npm -v`, `python --version`, `clasp --version`.\n2. Đọc cây thư mục dự án hiện tại và giải thích bằng ví von nhà hàng (đâu là Phòng ăn Frontend, Bếp Backend, Kho Database, Danh sách đi chợ và Tủ lạnh bị `.gitignore` chặn)."
      }
    ],
    "improves": [
      {
        "title": "Dùng `uv` hoặc `.venv` + 1 Shipper duy nhất & đặt tên thư mục chuẩn không dấu cho mọi dự án trong `C:\\Dev\\`",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng chuẩn Bài 17: không trộn `npm` với `pnpm`, không đẩy `node_modules/` hay `.venv/` lên Git và đặt tên thư mục chữ thường gạch ngang không dấu.",
        "fileHint": "C:\\Dev\\* & .gitignore",
        "noGo": "Không chạy lệnh xóa cứng `rm -rf` hay thay đổi ExecutionPolicy máy công ty khi chưa hiểu rõ.",
        "testCheck": "Chạy bảng kiểm tra sức khỏe 5 công cụ (`git`, `node`, `npm`, `python`, `clasp`) đều trả phiên bản sạch.",
        "lockRule": "Mỗi dự án dùng đúng 1 package manager; tên thư mục chỉ dùng chữ thường không dấu nối gạch ngang."
      }
    ],
    "quiz": [
      {
        "q": "Trong ví von 'Đi chợ & Tủ lạnh' của Bài 17, 3 thành phần `package.json`, `package-lock.json` và `node_modules/` tương ứng với gì, và cái nào KHÔNG ĐƯỢC đẩy lên GitHub?",
        "options": [
          "A. `package.json` = Danh sách đi chợ · `lockfile` = Hóa đơn chốt đúng phiên bản · `node_modules/` = Tủ lạnh cực nặng (KHÔNG đẩy lên GitHub, ai kéo về chỉ cần chạy `npm install` là tự mua lại đúng y hệt!)",
          "B. Đẩy cả `node_modules/` lên cho đủ",
          "C. Xóa `package.json` giữ lại `node_modules/`",
          "D. Cả 3 đều là mật khẩu"
        ],
        "ans": 0,
        "explain": "Chặn `node_modules/` và `.venv/` trong `.gitignore` giữ kho Git siêu nhẹ vài MB thay vì phình hàng trăm MB!"
      },
      {
        "q": "Bạn vừa cài xong Node.js LTS trên Windows, mở ngay cửa sổ Terminal cũ đang bật sẵn gõ `node -v` nhưng vẫn báo `'node' is not recognized`. Việc ĐẦU TIÊN cần làm là gì?",
        "options": [
          "A. Cài lại Windows",
          "B. Đóng HẾT cửa sổ Terminal / VS Code đang mở rồi mở lại cửa sổ mới để máy nạp lại danh bạ PATH mới!",
          "C. Xóa Node.js đi",
          "D. Đổi tên máy tính"
        ],
        "ans": 1,
        "explain": "90% lỗi 'not recognized' sau khi cài đặt chỉ đơn giản do cửa sổ Terminal cũ chưa nạp lại biến môi trường PATH mới!"
      },
      {
        "q": "Vì sao người làm Vibe Code nên luôn chọn bản Node.js có nhãn **LTS** (Long Term Support) thay vì bản mới nhất vừa ra mắt tuần trước?",
        "options": [
          "A. Vì LTS giống 'đời xe ăn chắc' — ổn định, được hỗ trợ dài hạn, 100% thư viện và công cụ AI/Clasp/Playwright tương thích mượt",
          "B. Vì bản mới nhất tốn tiền mua",
          "C. Vì LTS có màu xanh đẹp hơn",
          "D. Vì Windows không chạy được bản mới"
        ],
        "ans": 0,
        "explain": "Chọn LTS giúp bạn tránh hàng tá lỗi tương thích thư viện vặt vãnh không đáng có!"
      },
      {
        "q": "Trên Windows PowerShell, nếu gõ lệnh `pnpm` hoặc `npm` báo lỗi `running scripts is disabled on this system`, 2 cách xử lý an toàn là gì?",
        "options": [
          "A. Chạy trong Command Prompt / Git Bash (không đổi gì hệ thống), HOẶC chạy `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` cho riêng tài khoản của bạn",
          "B. Tắt hết phần mềm diệt virus",
          "C. Mua máy Mac mới",
          "D. Gõ lệnh `rm -rf`"
        ],
        "ans": 0,
        "explain": "Đây là cơ chế bảo vệ mặc định của PowerShell Windows — biết đúng 2 cách này giúp bạn vượt qua trong 10 giây không bị khựng!"
      }
    ]
  },
  "K18": {
    "id": "K18",
    "mantra": "Commit nhỏ, commit thường xuyên ('Qua màn là Save!') — hỏng chưa commit dùng `git restore`, đã commit dùng `git revert`, cấm `push --force` lên `main`!",
    "tldr": [
      "Thoát kiếp `baocao_final_v3_THAT_SU.docx`: Git là cuốn album 'Save Game' chạy ngay trên máy bạn (không cần mạng), còn GitHub là Google Photos lưu bản sao trên mây + mở Pull Request & Issues.",
      "Thuộc trọn vòng đời Save Game 3 bước (`git status` → `git add` → `git commit -m \"feat/fix: ...\"` theo chuẩn **Conventional Commits**) và **4 cách 'Load Game' cứu nguy khi AI phá code** (`git restore <file>`, `git restore .`, `git restore --staged`, `git revert <mã>`).",
      "Dùng Branch như 'nồi nấu thử món mới' (`git switch -c ...`), mở Pull Request làm bản nháp duyệt cuối trước khi gộp `main` (kể cả khi làm 1 mình!) và biến GitHub Issues thành sổ giao việc cho AI."
    ],
    "sections": [
      {
        "heading": "1. Git vs GitHub & Vòng Đời 'Save Game' Theo Chuẩn Conventional Commits",
        "body": "• **Git** = máy lưu Save Game chạy tại máy (offline vẫn lưu được, nằm trong thư mục ẩn `.git`); **GitHub** = kho mây đồng bộ bản sao + Pull Request + Issues.\n• **4 khái niệm cốt lõi:** Repo (cuốn album) · Commit (1 lần save game kèm lời mô tả) · Staging `git add` (chọn đồ bỏ vào hộp trước khi dán nhãn) · Branch (file save phụ để thử đường đi mới không đụng `main`).\n• **Quy tắc vàng:** Commit nhỏ, commit thường xuyên — 10 lần save nhỏ dễ quay lại gấp trăm lần 1 lần save khổng lồ! Save trước mỗi việc lớn giao AI ('trước khi đánh Boss') và sau mỗi bước chạy thử ổn ('qua màn là save').\n• **Chuẩn đặt tên Conventional Commits (`loại: mô tả`):** `feat:` (tính năng mới) · `fix:` (sửa lỗi) · `style:` (chỉnh giao diện/format) · `refactor:` (sắp xếp lại code không đổi chức năng) · `docs:` (tài liệu) · `chore:` (cấu hình lặt vặt). Cấm đặt kiểu `'update'`, `'sửa'`, `'final'`!"
      },
      {
        "heading": "2. Bốn Cách 'Load Game' Khi AI Phá Code (Tình huống Shop Hoa Mộc Lan)",
        "body": "Tình huống thật: Minh nhờ AI đổi màu pastel trang chủ, AI sửa 12 file làm biến mất luôn Giỏ hàng! Nhờ đã commit trước đó, xử lý chỉ mất 5 giây:\n1. AI sửa hỏng **1 file (chưa commit)**: `git restore ten-file.html` (xóa nét vẽ hỏng, trả lại như lần save trước).\n2. AI sửa hỏng **nhiều file (chưa commit)**: `git status` + `git diff` kiểm trước -> rồi `git restore .` bỏ sạch quay về lần save gần nhất.\n3. Lỡ `git add` file không muốn lưu: `git restore --staged ten-file` (lấy ra khỏi hộp, file vẫn giữ nguyên).\n4. **Đã commit rồi** mới phát hiện lỗi: `git revert <mã-commit>` (tạo 1 lần save mới đảo ngược an toàn, giữ nguyên lịch sử — CẤM lạm dụng `git reset --hard` hay `git push --force`!).\n\n✅ Dùng cả hai: Rewind (`Esc Esc`) chỉ là nháp undo nhanh trong 1 phiên chat; **Git** mới là sổ lưu chính thức lâu dài dùng xuyên mọi công cụ!"
      },
      {
        "heading": "3. Branch ('Nồi Nấu Thử'), Pull Request ('Duyệt Bài Trước Khi Đăng') & Issues",
        "body": "• **Branch (`git switch -c feat/ten-nhanh`):** Quán phở thử nước dùng mới ở nồi riêng — ngon thì `git merge` vào `main`, dở thì bỏ đi khách không hề hay biết!\n• **Pull Request (PR):** Dù bạn làm solo 1 mình, mở PR trên GitHub (bằng web hoặc lệnh `gh pr create`) cực kỳ lợi hại: gom toàn bộ Diff vào 1 trang đẹp dễ đọc, là nơi CI GitHub Actions và AI Reviewer tự chạy kiểm tra trước khi bạn bấm Merge!\n• **GitHub Issues:** Sổ ghi lỗi & tính năng có đánh số `#12`, `#13` để bạn chỉ cần nói với Antigravity: *'Đọc Issue #12 và lập Plan sửa lỗi đó!'*\n• **Nhắc lại `.gitignore` & Bí mật:** Tạo `.gitignore` TRƯỚC commit đầu tiên (chặn `.env*`, `node_modules/`, `.venv/`, `dist/`, `BACKUPS/`). Luôn bật Secret Scanning & Push Protection trên GitHub; nếu lỡ đẩy Key -> Revoke ngay lập tức!"
      },
      {
        "heading": "4. Để AI Lo Phần Git 'Nhàm Chán' — Bạn Chỉ Duyệt Kế Hoạch",
        "body": "Bạn KHÔNG cần học thuộc lòng hết lệnh Git! Cứ giao Antigravity: *'Xem các thay đổi chưa commit, chia thành các commit nhỏ theo Conventional Commits (tiếng Việt), kiểm tra chắc chắn 0 file `.env`/Key bị lọt vào, trình bày kế hoạch để tôi duyệt trước khi chạy.'*"
      }
    ],
    "geminiBridge": "• Bổ sung trực tiếp cho bài thực hành `U1.2.1`: Hãy ghi thêm 4 dòng luật Git từ Bài 18 vào `GEMINI.md` của cả 4 App (`S16`, `VAM`, `MedFlow`, `ELT`): *(1) Tạo nhánh mới / dùng nhánh `staging`; (2) Commit theo Conventional Commits (`feat:` / `fix:`); (3) CẤM `git push --force` lên `main`; (4) Trước khi commit luôn kiểm tra 0 file `.env` hay Token lọt vào*.\n• Dùng ngay lệnh `git restore .` khi thử nghiệm trên Antigravity thấy AI sửa lan sang 10 file ngoài Spec — nhanh và sạch hơn gấp trăm lần việc ngồi sửa tay lại!",
    "fomoNote": "Một mẹo nhỏ nhưng cực hay từ Bài 18: Khi tạo repo GitHub trống mới (như kho `app-hoc-VIBE-CODE` vừa rồi), KHÔNG tích tạo sẵn `README` nếu trên máy bạn đã có sẵn thư mục code để tránh lỗi xung đột lần push đầu tiên!",
    "prompts": [
      {
        "title": "Giao AI Tự Chia Commit Chuẩn Conventional Commits (Kèm Quét An Toàn `.env`)",
        "tier": "S",
        "body": "Xem toàn bộ thay đổi chưa commit (`git status` và `git diff --stat`) trên [TEN_APP]. Hãy:\n1. Kiểm tra chắc chắn KHÔNG có file `.env`, token, key hay file rác nào lọt vào.\n2. Chia các thay đổi thành những commit nhỏ rõ ràng theo chuẩn Conventional Commits (`feat:`, `fix:`, `style:`, `docs:`, `chore:`) bằng tiếng Việt.\n3. Trình bày kế hoạch commit cho tôi duyệt TRƯỚC khi chạy lệnh `git commit`."
      },
      {
        "title": "Mở Pull Request Sạch Từ Nhánh `staging` Vào `main` Kèm Mô Tả Nghiệm Thu",
        "tier": "S",
        "body": "Đẩy nhánh hiện tại lên GitHub và soạn mô tả Pull Request vào nhánh `main` gồm đủ 4 mục: (1) Mục tiêu; (2) Các thay đổi chính; (3) Kết quả chạy QA Gate & Unit Test; (4) Checklist 5 phút kiểm tra thủ công trên PC & Mobile. KHÔNG tự bấm Merge — để tôi duyệt."
      }
    ],
    "improves": [
      {
        "title": "Áp dụng chuẩn Conventional Commits + Mở Pull Request review trước khi gộp `staging -> main` trên 4 App",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Giúp lịch sử 4 App trong sạch dễ tìm lại đúng mốc sửa lỗi sau 6 tháng, đồng thời tận dụng trang `Files changed` của Pull Request làm cửa nhìn lại lần cuối trước khi lên sóng thật.",
        "fileHint": "GEMINI.md & Quy trình Git 4 App",
        "noGo": "Cấm dùng `git push --force` lên `main`; cấm chạy `git restore .` trước khi soi `git status`.",
        "testCheck": "Thực hành 1 vòng hoàn chỉnh trên `staging` -> tạo PR vào `main` -> soi `Files changed` -> bấm Merge sạch.",
        "lockRule": "100% commit dùng Conventional Commits (`feat:/fix:/docs:/chore:`); cấm `push --force` lên `main`."
      }
    ],
    "quiz": [
      {
        "q": "AI vừa sửa thử 12 file trong dự án của bạn (CHƯA commit) làm mất mất tính năng Giỏ hàng. Lệnh Git nào giúp bỏ toàn bộ 12 file hỏng đó quay về đúng lần save sạch gần nhất?",
        "options": [
          "A. `git restore .` (nhớ xem `git status` trước để chắc chắn không bỏ nhầm file quý chưa lưu)",
          "B. `git push --force`",
          "C. `git init` lại từ đầu",
          "D. `mkdir backup`"
        ],
        "ans": 0,
        "explain": "`git restore .` hoàn tác sạch mọi thay đổi chưa commit; còn nếu ĐÃ commit rồi thì dùng `git revert <mã-commit>`!"
      },
      {
        "q": "Commit message nào dưới đây đạt chuẩn **Conventional Commits** giúp 3 tháng sau nhìn vào lịch sử là hiểu ngay?",
        "options": [
          "A. `update`",
          "B. `sua loi lan cuoi that su`",
          "C. `fix: chặn truy cập Fail-Open trong verifyCallerAuth khi GAS timeout`",
          "D. `ok`"
        ],
        "ans": 2,
        "explain": "Khuôn `loại: mô tả cụ thể` biến lịch sử Git thành cuốn nhật ký kỹ thuật cực kỳ giá trị!"
      },
      {
        "q": "Ngay cả khi bạn làm dự án Solo 1 mình (không có đồng đội), việc đẩy nhánh `staging` lên GitHub rồi mở **Pull Request (PR)** vào `main` có ích gì?",
        "options": [
          "A. Không có ích gì, chỉ tốn công",
          "B. Tạo ra 1 trang 'Files changed' cực dễ soi lại toàn bộ thay đổi, kích hoạt tự động GitHub Actions CI & AI Reviewer kiểm tra chéo trước khi lên sóng Production",
          "C. Bắt buộc phải mở PR mới chạy được HTML",
          "D. Làm tăng dung lượng RAM"
        ],
        "ans": 1,
        "explain": "PR là 'phòng kiểm duyệt cuối' cực kỳ hiệu quả cho cả Solo Builder lẫn đội ngũ lớn!"
      },
      {
        "q": "Vì sao câu lệnh `git restore .` cần phải kiểm tra `git status` trước khi bấm Enter?",
        "options": [
          "A. Vì thay đổi chưa commit bị `git restore` sẽ bị xóa sạch ngay lập tức và KHÔNG nằm trong Thùng rác Windows để lấy lại!",
          "B. Vì nó tự động gửi email cho GitHub",
          "C. Vì nó xóa luôn cả kho GitHub",
          "D. Vì nó tốn tiền API"
        ],
        "ans": 0,
        "explain": "Luôn soi `git status` trước khi hủy thay đổi chưa commit — thói quen 3 giây giúp không bao giờ mất oan công sức vừa làm!"
      }
    ]
  },
  "K19": {
    "id": "K19",
    "mantra": "'Vibe' không phải tùy hứng! 7 bước chuẩn (Ý tưởng → PRD → Plan → Build → Test → Review → Ship) — sửa 3 lần không xong thì quay xe về ngã ba Commit!",
    "tldr": [
      "Bài học 2 cách xây nhà (Anh Tùng 'cứ xây đã' bị đập đi xây lại đội vốn gấp đôi vs Chị Hà 'có bản vẽ' xong đúng hẹn): AI là đội thợ cực nhanh — không có bản vẽ nó sẽ xây SAI cực nhanh!",
      "Thuộc trọn **7 bước Quy trình Vibe Code chuẩn**: ① Brainstorm & bắt AI 'cà khịa' phản biện (cấm hỏi 'hay không?') → ② **PRD 1 trang** (bắt buộc có **'Ngoài phạm vi'** & **'Thế nào là xong'**) → ③ **Plan** chia giai đoạn nhỏ (4 dấu hiệu Plan tốt) → ④⑤⑥ Vòng lặp **Build → Test kiểu người dùng khó tính → Review bằng cặp mắt khác → Commit** → ⑦ **Ship sớm**.",
      "Nhận diện **4 dấu hiệu đỏ nên dũng cảm 'Đập đi làm lại' (Quay xe về ngã ba Commit)**: sửa 1 lỗi quá 3 lần không xong, AI bắt đầu phá tính năng đang chạy tốt, bạn không còn hiểu code đang làm gì, hoặc chọn sai công nghệ từ đầu."
    ],
    "sections": [
      {
        "heading": "1. Toàn cảnh 7 Bước & Chiêu 'Rủ bạn thân cà khịa' ở Bước ①",
        "body": "3 bước đầu NGHIÊN CỨU & NGHĨ KỸ (chưa viết 1 dòng code nào!): ① Ý tưởng → ② PRD (`docs/prd.md`) → ③ Plan (`docs/plan.md`).\n3 bước giữa là VÒNG LẶP NHỎ cho từng phần: ④ Build (đúng 1 phần) → ⑤ Test (bấm như người dùng khó tính) → ⑥ Review (bằng phiên/mắt khác) → Commit Save Game.\nBước cuối: ⑦ Ship (đưa cho 3–5 người dùng thật, gom phản hồi thành GitHub Issues cho vòng sau!).\n\n💥 Bí kíp Bước ①: ĐỪNG hỏi AI *'Ý tưởng này hay không?'* (AI hay nịnh khen 'Tuyệt vời lắm!'). Hãy ép AI đóng vai nhà đầu tư khó tính & khách hàng hay phàn nàn: *'Chỉ ra 5 lý do ý tưởng này có thể thất bại, ai đang làm tương tự rồi, và phiên bản MVP nhỏ nhất làm trong 1–2 buổi gồm đúng gì? Cấm khen!'*"
      },
      {
        "heading": "2. Bước ② PRD 1 Trang & Bước ③ Plan Có 4 Dấu Hiệu Tốt",
        "body": "• **PRD 1 trang (`docs/prd.md` — ví dụ Sổ Nợ Tạp Hóa Cô Ba)** chỉ cần 6 mục, trong đó **2 mục sống còn hay bị quên nhất** là:\n  1. **`## Ngoài phạm vi (CHƯA làm)`**: Thiếu mục này AI sẽ hào hứng vẽ thêm đăng nhập, dark mode, biểu đồ làm rối tung MVP!\n  2. **`## Thế nào là 'xong'` (Acceptance Criteria)**: Kịch bản cụ thể (VD: thêm 3 khách, 10 khoản nợ, 2 lần trả -> tổng đúng, F5 vẫn còn) để làm thước đo ở Bước ⑤ Test!\n\n• **4 Dấu hiệu của 1 bản Plan tốt (`docs/plan.md` — ví von nấu mâm cỗ 10 món):**\n  1. Mỗi giai đoạn đủ nhỏ để làm gọn trong 1 phiên chat (không làm đầy Context).\n  2. Mỗi giai đoạn kết thúc bằng thứ **chạy được, nhìn thấy được** (có điểm 'nếm thử').\n  3. Có cách tự bấm kiểm tra rõ ràng cho từng giai đoạn.\n  4. Phần rủi ro nhất (thanh toán, đăng nhập, kết nối API/Sheets) được làm SỚM để phát hiện trục trặc sớm!"
      },
      {
        "heading": "3. Bước ④⑤⑥ Vòng Lặp Build → Test Kiểu 'Đứa Cháu Nghịch Ngợm' → Review",
        "body": "• **Build:** Giao ĐÚNG 1 giai đoạn (`'Chỉ làm GĐ 2 trong @docs/plan.md, xong thì dừng'`).\n• **Test kiểu người dùng khó tính (Edge Cases):** Đừng chỉ bấm 'đường đẹp'! Thử đóng vai khách nghịch ngợm: bấm nút Lưu 5 lần liên tiếp? Nhập số tiền âm hoặc `'150k'` thay vì `150000`? Nhập tên có dấu tiếng Việt dài? Xoay ngang điện thoại? (Cứ hỏi AI: *'Liệt kê 10 tình huống người dùng có thể làm sai với tính năng này'* rồi tự bấm thử!).\n• **Review bằng cặp mắt khác:** Mở phiên mới/Subagent soi `git diff` rồi mới bấm Commit!"
      },
      {
        "heading": "4. Khi Nào Nên Dũng Cảm 'Quay Xe Về Ngã Ba Commit'? & Bước ⑦ Ship Sớm",
        "body": "🚗 Ví von Lạc đường đi phượt: Lạc 5km thì quay xe về ngã ba cuối cùng còn chắc chắn (Commit gần nhất), đừng cố chấp đi tiếp 'chắc phía trước có đường tắt' kẻo lạc thêm 30km!\n🚩 **4 Dấu hiệu ĐỎ phải dừng sửa ngay:**\n1. Nhờ AI sửa cùng 1 lỗi quá **3 lần** vẫn không xong → `git restore .`, mở phiên mới mô tả lại rõ hơn.\n2. AI bắt đầu làm hỏng các tính năng cũ đang chạy ngon → Context đã quá tải -> Commit phần tốt, `/clear` nạp lại PRD + Plan.\n3. Chính bạn không còn hiểu code đang làm gì -> Quay về điểm Save và chẻ nhỏ giai đoạn hơn.\n4. Chọn sai công nghệ từ đầu -> **Code là thứ rẻ nhất trong Vibe Code, bài học mới là thứ quý** — cập nhật Plan rồi xây lại gọn sạch!\n\n🚀 **Bước ⑦ Ship sớm:** Đạt đủ mục 'Thế nào là xong' + Checklist 4 chốt (0 lộ Key, đã test Mobile 2 trình duyệt, đã push GitHub) -> Đẩy lên cho 3–5 người dùng thật (VD: 5 học sinh thí điểm S16!) quan sát phản hồi."
      }
    ],
    "geminiBridge": "• Quy trình 7 bước của Bài 19 hòa nhập hoàn hảo với **SOP Vibe Code A–Z (6 Giai đoạn)** trong Tab 1B của Học Viện — đặc biệt bổ sung thêm 2 vũ khí cực sắc mà bạn dùng ngay được hôm nay:\n  1. **Chiêu 'Cà khịa ý tưởng' + Mục `Ngoài phạm vi` trong PRD 1 trang** (dùng trên Gemini Pro Chat trước khi đẻ bất kỳ tính năng mới nào cho S16/ELT/App #5).\n  2. **Luật 3 lần sửa ('Rule of 3')**: Hễ Antigravity sửa 1 lỗi tới lần thứ 3 chưa xong -> DỪNG NGAY, `git restore .`, mở phiên sạch mới thay vì cày tiếp 2 tiếng hỏng luôn cả app!",
    "fomoNote": "Một chân lý cực thực tế từ Bài 19: 'Code là thứ rẻ nhất trong kỷ nguyên AI — đừng tiếc 30 phút code sai mà cố vá chắp vá thành cục Monolith như trước kia!'",
    "prompts": [
      {
        "title": "Phản Biện 'Cà Khịa' Ý Tưởng & Viết PRD 1 Trang Có Mục 'Ngoài Phạm Vi'",
        "tier": "S+",
        "body": "Đây là ý tưởng tôi định làm cho [TEN_APP / APP_MOI]: [MO_TA_NGAN].\n1. Đóng vai nhà đầu tư khó tính & học sinh/người dùng hay phàn nàn: chỉ ra 5 lý do có thể thất bại hoặc gây phiền phức. CẤM KHEN!\n2. Viết bản PRD đúng 1 trang lưu vào `docs/prd.md` gồm 6 mục: Vấn đề · Người dùng · Tính năng MVP (tối đa 5) · **Ngoài phạm vi (CHƯA làm)** · **Thế nào là 'xong'** · Ràng buộc (2GB Mobile / 12GB Laptop). Chỗ thiếu thông tin ghi `[CẦN HỎI: ...]`."
      },
      {
        "title": "Liệt Kê 10 Ca 'Người Dùng Khó Tính' (Edge Cases) Để Tự Bấm Test",
        "tier": "A",
        "body": "Tôi vừa làm xong tính năng [TEN_TINH_NANG] trên [TEN_APP]. Hãy đóng vai 'người dùng khó tính và đứa cháu nghịch ngợm', liệt kê đúng 10 thao tác oái oăm dễ làm vỡ tính năng này nhất (nhập sai kiểu, bấm đúp 5 lần, mạng 3G, tên có dấu dài, xoay ngang điện thoại 360px...) để tôi tự bấm test trong 3 phút!"
      }
    ],
    "improves": [
      {
        "title": "Áp dụng 'Luật 3 Lần Sửa' (Quay xe về Commit) & Mục 'Ngoài Phạm Vi' vào mọi `docs/prd.md`",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Ngăn AI tự ý thêm tính năng thừa làm phình code và chặn đứng vòng lặp 'vá A hỏng B suốt 2 tiếng' bằng kỷ luật dừng ở lần thứ 3, `git restore .` và mở phiên sạch.",
        "fileHint": "docs/prd.md, docs/plan.md & GEMINI.md",
        "noGo": "Không viết PRD thiếu 2 mục 'Ngoài phạm vi' và 'Thế nào là xong'.",
        "testCheck": "Áp dụng đủ 7 bước cho tính năng mới kế tiếp -> có đủ `prd.md`, `plan.md`, test đủ 5 edge cases và Ship gọn.",
        "lockRule": "Sửa 1 lỗi quá 3 lần không xong -> Dừng ngay, `git restore .`, chẩn đoán lại ở phiên sạch mới."
      }
    ],
    "quiz": [
      {
        "q": "Hai mục QUAN TRỌNG NHẤT trong 1 bản PRD 1 trang nhưng người mới hay quên nhất (dẫn đến AI tự vẽ thừa tính năng hoặc không biết lúc nào dừng test) là gì?",
        "options": [
          "A. Tên tác giả và ngày sinh",
          "B. Mục 'Ngoài phạm vi (CHƯA làm)' và mục 'Thế nào là xong (Acceptance Criteria)'",
          "C. Màu nền và font chữ",
          "D. Số trang PDF"
        ],
        "ans": 1,
        "explain": "'Ngoài phạm vi' khóa tay AI không làm thừa; 'Thế nào là xong' là thước đo nhị phân để nghiệm thu ở Bước Test!"
      },
      {
        "q": "Tại sao ở Bước ① Brainstorm, bạn KHÔNG nên hỏi AI câu *'Ý tưởng này của mình hay không?'*?",
        "options": [
          "A. Vì AI không biết trả lời",
          "B. Vì AI có xu hướng chiều lòng (sycophancy) nên sẽ khen xả giao 'Tuyệt vời lắm!' — phải chủ động ra lệnh 'Đóng vai người khó tính chỉ ra 5 lý do thất bại, cấm khen!'",
          "C. Vì câu hỏi quá ngắn",
          "D. Vì tốn quá nhiều Token"
        ],
        "ans": 1,
        "explain": "Ép AI phản biện ngược ngay từ Bước ① giúp bạn tiết kiệm hàng tuần làm sai hướng!"
      },
      {
        "q": "Bạn đã bảo AI sửa 1 lỗi tới lần thứ 3 mà vẫn chưa hết, thậm chí nút Lưu đang chạy ngon giờ cũng hỏng theo. Hành động chuẩn nhất theo Bài 19 là gì?",
        "options": [
          "A. Gõ chữ IN HOA kèm 10 dấu chấm than bắt AI sửa lần thứ 4 ngay trong phiên cũ",
          "B. Dừng lại ngay! Dùng `git restore .` quay về ngã ba Commit sạch gần nhất, mở phiên mới sạch Context và mô tả lại vấn đề rõ ràng/nhỏ hơn",
          "C. Xóa luôn tính năng Lưu",
          "D. Đổi màu nền web cho đỡ bực"
        ],
        "ans": 1,
        "explain": "Quay xe về điểm save an toàn và bắt đầu lại ở phiên sạch luôn nhanh hơn cố vá chồng lên đống đổ nát!"
      },
      {
        "q": "Theo 4 dấu hiệu của một bản `docs/plan.md` tốt, phần nào của dự án nên được xếp làm SỚM thay vì để tới cuối cùng?",
        "options": [
          "A. Đổi màu nút bấm cho đẹp trước",
          "B. Phần rủi ro nhất (đăng nhập, thanh toán, kết nối Google Sheets/API ngoài) để nếu có trục trặc kỹ thuật thì phát hiện và xử lý sớm ngay từ đầu!",
          "C. Viết trang Giới thiệu trước",
          "D. Làm dark mode trước"
        ],
        "ans": 1,
        "explain": "Giải quyết phần rủi ro lớn sớm nhất giúp tránh cảnh làm đẹp xong xuôi hết mới phát hiện lõi kỹ thuật bị kẹt!"
      }
    ]
  },
  "K20": {
    "id": "K20",
    "mantra": "Đẹp (UI) để thu hút, Dễ dùng (UX) để giữ chân — Khóa `docs/design.md`, lặp 'Chụp – So – Sửa' & diệt sạch 'AI Slop'!",
    "tldr": [
      "UI là cái nhìn thấy (decor quán cà phê đẹp), UX là cảm nhận khi dùng (gọi món nhanh, tìm thấy nhà vệ sinh ngay). Thuộc **5 nguyên tắc giao diện bắt bệnh mọi trang web**: ① Phân cấp thị giác (chỉ 1 nút chính/màn) · ② Khoảng trắng cho chữ 'thở' · ③ Nhất quán · ④ Tương phản WCAG AA · ⑤ Phản hồi (Loading/Thành công/Lỗi).",
      "Dẫn dắt AI dựng giao diện đẹp từ 3 nguyên liệu (Chữ / Ảnh chụp / Figma) bằng vòng lặp **'Chụp – So – Sửa'**, khóa bản sắc bằng **`docs/design.md`** (đồng phục chuỗi cà phê) và hiểu bộ đôi chuẩn công nghiệp **Tailwind CSS + shadcn/ui** ('nội thất IKEA mang về sửa thoải mái').",
      "Nhận diện & diệt sạch **6 dấu hiệu 'AI Slop'** (gradient tím-xanh đại trà, khẩu hiệu 'Nâng tầm trải nghiệm', số liệu đánh giá bịa 'Sarah J.', lạm dụng emoji/hiệu ứng kính mờ, lỗi font tiếng Việt) và biết dùng **Skill UI/UX** (như `UI UX Pro Max` hỗ trợ cả `--ai antigravity`!) kết hợp `design.md`."
    ],
    "sections": [
      {
        "heading": "1. UI vs UX & 5 Nguyên Tắc Bắt Bệnh Giao Diện Ai Cũng Dùng Được",
        "body": "Quán decor cực đẹp (UI tốt) nhưng menu không ghi giá, nhà vệ sinh không biển báo (UX tệ) -> khách chụp ảnh 1 lần rồi bỏ đi! Web cũng vậy:\n1. **Phân cấp thị giác:** Thứ quan trọng nhất to nhất, nổi nhất; mỗi màn hình CHỈ 1 nút hành động chính (các nút phụ để dạng viền).\n2. **Khoảng trắng:** Cho nội dung 'thở' — nhồi nhét chật chội nhìn rẻ tiền và khó bấm trên điện thoại.\n3. **Nhất quán:** Cùng loại nút thì cùng màu, cùng bo góc, cùng cỡ chữ ở mọi trang.\n4. **Tương phản đủ đọc (WCAG AA):** Cấm chữ xám nhạt trên nền trắng (người lớn tuổi/học sinh nhìn ngoài nắng không đọc được!).\n5. **Phản hồi tức thì:** Bấm bất kỳ nút nào đều phải hiện trạng thái Đang tải / Thành công / Báo lỗi rõ."
      },
      {
        "heading": "2. Khóa Bản Sắc Với `docs/design.md`, Vòng 'Chụp – So – Sửa' & Bộ Đôi Tailwind + shadcn/ui",
        "body": "• **`docs/design.md` ('Đồng phục chuỗi cà phê'):** Ghi rõ Cảm xúc thương hiệu · 3 Màu chính/nền/chữ (và màu CẤM dùng như gradient tím) · Cặp Font hỗ trợ tiếng Việt (`Be Vietnam Pro`, cỡ tối thiểu 16px mobile) · Bo góc & bóng đổ · Quy tắc nút -> nhắc trong `GEMINI.md` để AI không mỗi trang chế 1 màu!\n• **Dựng giao diện từ ảnh mẫu (Lấy cảm hứng ≠ Sao chép nguyên logo/chữ người khác):** Đưa ảnh mẫu -> Bắt AI **phân tích trước** bố cục/màu/khoảng cách -> Dựng với nội dung thật của bạn -> Lặp 2–3 vòng **'Chụp màn hình kết quả – So với ảnh mẫu – Liệt kê 5 điểm khác – Sửa'**!\n• **Tailwind CSS** (hộp Lego class nhỏ `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` cho Mobile-first) & **shadcn/ui** (chép thẳng mã component vào `components/ui/` để AI sửa thoải mái như đồ IKEA, không bị 'đóng hộp'!).\n• **Responsive & Dark mode:** Luôn kiểm ở 3 mốc `375px` (Mobile), `768px` (Tablet), `1280px` (PC); Dark mode là điểm cộng (không bắt buộc cho MVP)."
      },
      {
        "heading": "3. Diệt Sạch 6 Dấu Hiệu 'AI Slop' (Giao Diện Đại Trà Nhìn Là Biết AI Làm)",
        "body": "Khi bạn chỉ gõ 'làm web đẹp, hiện đại', AI sẽ chọn trung bình phổ biến nhất sinh ra **AI Slop**:\n1. Gradient tím–xanh khắp nơi, nền tối có đốm sáng mờ → Thay bằng bảng màu thương hiệu thật trong `design.md`.\n2. Khẩu hiệu sáo rỗng ('Nâng tầm trải nghiệm', 'Giải pháp toàn diện') → Thay bằng câu thật cụ thể ('Ôn thi TS10 bám sát đề Sở, học 15 phút/ngày').\n3. Số liệu & đánh giá bịa ('10.000+ khách hàng', 'Sarah J.') → Chỉ dùng số thật hoặc bỏ hẳn!\n4. Lạm dụng emoji thay icon, 3 thẻ giống hệt nhau căn giữa đều tăm tắp → Dùng bộ icon thống nhất (Lucide) + ảnh thật.\n5. Hiệu ứng bay lượn, kính mờ (`backdrop-filter`) thừa thãi → Tắt sạch cho nhẹ máy 2GB RAM!\n6. Lẫn chữ tiếng Anh & font vỡ dấu tiếng Việt → Khóa font hỗ trợ tiếng Việt đầy đủ.\n\n✨ Bí kíp cho AI 'gu' cụ thể: Tả bằng cảm xúc + hình mẫu đời thực ('ấm cúng như quán cà phê sách Đà Lạt', 'sắc nét như truyện tranh Shonen in đen trắng') + đòi AI đề xuất 2 hướng bố cục trước khi code!"
      },
      {
        "heading": "4. Dùng Skill UI/UX Có Sẵn (VD: `UI UX Pro Max`) — 'Đưa Cuốn Catalogue Cho Thợ'",
        "body": "Nếu bạn không phải designer, có thể cài Skill mã nguồn mở uy tín như **`UI UX Pro Max`** (hỗ trợ trực tiếp cả **`uipro init --ai antigravity`**!) làm cuốn catalogue tra cứu bảng màu theo ngành, cặp font Google Fonts và danh sách lỗi UX tự kiểm!\n• Cặp đôi hoàn hảo: **Skill UI/UX** (cấp kiến thức thiết kế chung) + **`docs/design.md`** (giữ bản sắc riêng là ưu tiên số 1).\n• An toàn: Đọc `SKILL.md` & `README` trước khi cài, chỉ cài từ repo mã nguồn mở uy tín và luôn tự kiểm lại trên điện thoại thật!"
      }
    ],
    "geminiBridge": "• Soi thẳng vào hệ sinh thái của bạn:\n  - **S16 Trả Bài:** Bản sắc cực mạnh không dính 1% 'AI slop' nhờ phong cách Neo-Brutalism Hoàng Cung — hãy chốt 1 file `docs/design.md` ngắn để khóa chặt màu/viền, không để AI dùng `!important` phá nữa!\n  - **App mới / Landing Page `BAIGIAIDENROI.COM`:** Có thể cài thử `uipro init --ai antigravity` (trên 1 dự án nháp trước!) kết hợp vòng **'Chụp – So – Sửa'** bằng chính Trình duyệt tích hợp của Antigravity!",
    "fomoNote": "Nhớ cảnh báo hiệu năng của bạn: các hiệu ứng 'Glassmorphism / kính mờ (`backdrop-filter`)' mà nhiều mẫu UI hay gợi ý sẽ làm giật tung điện thoại học sinh 2GB RAM — luôn ghi vào `docs/design.md`: 'Ưu tiên phẳng/viền rõ, 0 `backdrop-filter`, tải siêu nhanh 4G'!",
    "prompts": [
      {
        "title": "Soạn File `docs/design.md` Khóa Bản Sắc & Diệt Sạch 'AI Slop'",
        "tier": "S+",
        "body": "Hãy giúp tôi soạn file `docs/design.md` (<50 dòng) cho [TEN_APP / BAIGIAIDENROI.COM] theo chuẩn Bài 20:\n- Cảm xúc thương hiệu & đối tượng dùng: [MO_TA]\n- Quy định cứng đúng 3 màu (Chính / Nền / Chữ) đạt tương phản WCAG AA, CẤM gradient tím-xanh và CẤM `backdrop-filter` nặng máy 2GB RAM.\n- Cặp font hỗ trợ 100% tiếng Việt có dấu (cỡ tối thiểu 15–16px trên điện thoại).\n- Quy tắc nút (mỗi màn hình chỉ 1 nút chính), bo góc, khoảng thở và CẤM tự bịa số liệu/đánh giá giả."
      },
      {
        "title": "Chạy Vòng Lặp 'Chụp – So – Sửa' & Kiểm Tra 3 Mốc Màn Hình (375 / 768 / 1280px)",
        "tier": "S",
        "body": "Soi giao diện hiện tại của [TEN_APP] ở 3 mốc chiều rộng `375px` (điện thoại), `768px` (tablet) và `1280px` (laptop) theo 5 nguyên tắc UI/UX (Phân cấp thị giác / Khoảng trắng / Nhất quán / Tương phản WCAG AA / Phản hồi) và bảng 6 dấu hiệu 'AI slop'. Liệt kê đúng 5 điểm yếu lớn nhất để tôi duyệt rồi mới sửa Diff."
      }
    ],
    "improves": [
      {
        "title": "Tạo file `docs/design.md` khóa bản sắc riêng & diệt sạch 'AI slop' cho S16, Học Viện và Landing Page mới",
        "apps": [
          "S16",
          "VAM",
          "MEDFLOW",
          "ELT",
          "NEW_APP"
        ],
        "impact": "P1",
        "detail": "Áp dụng Bài 20: tách toàn bộ quy tắc màu, font tiếng Việt, khoảng thở và 1 nút chính/màn vào `docs/design.md` để AI nhất quán 100% ở mọi trang mà không tự chế màu/gradient tím.",
        "fileHint": "docs/design.md & GEMINI.md",
        "noGo": "Không bật hiệu ứng kính mờ (`backdrop-filter`) hay animation thừa gây lag điện thoại 2GB RAM; không tự bịa số liệu đánh giá giả.",
        "testCheck": "Kiểm tra thực tế ở 375px, 768px, 1280px: 0 tràn ngang, chữ tiếng Việt nét, nút bấm dễ bằng 1 ngón cái.",
        "lockRule": "Mọi thay đổi UI phải tuân thủ `docs/design.md`, đạt tương phản WCAG AA và kiểm chứng qua vòng 'Chụp – So – Sửa'."
      }
    ],
    "quiz": [
      {
        "q": "Đâu là dấu hiệu điển hình nhất của một trang web bị bệnh **'AI slop'** (đại trà nhìn là biết AI làm ẩu)?",
        "options": [
          "A. Gradient tím–xanh khắp nơi, khẩu hiệu sáo rỗng 'Nâng tầm trải nghiệm', tự bịa đánh giá '10.000+ khách hàng — Sarah J.' và lạm dụng emoji/hiệu ứng kính mờ thừa thãi",
          "B. Dùng bảng màu thương hiệu thật, nội dung thật và nhiều khoảng trắng dễ đọc",
          "C. Có nút hành động chính rõ ràng trên điện thoại 375px",
          "D. Dùng ảnh chụp thật đã nén WebP <80KB"
        ],
        "ans": 0,
        "explain": "Diệt sạch 6 dấu hiệu AI slop bằng `docs/design.md` + nội dung thật giúp sản phẩm của bạn chuyên nghiệp hơn 90% app vibe code ngoài kia!"
      },
      {
        "q": "Điểm khác biệt thông minh nhất của bộ linh kiện **shadcn/ui** so với các thư viện giao diện 'đóng hộp' truyền thống là gì?",
        "options": [
          "A. Nó chép thẳng mã nguồn component vào dự án của bạn (`components/ui/`) như nội thất IKEA mang về nhà sửa màu, sửa bố cục thoải mái theo ý bạn và AI!",
          "B. Nó không cho phép sửa màu nút",
          "C. Nó chỉ chạy trên Internet Explorer",
          "D. Nó tự động viết nội dung tiếng Anh"
        ],
        "ans": 0,
        "explain": "Nhờ sở hữu thẳng mã nguồn trong `components/ui/`, AI có thể đọc và tùy biến 100% không bao giờ bị vướng tường thư viện đóng hộp!"
      },
      {
        "q": "Chuỗi class Tailwind `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` thể hiện tư duy thiết kế nào?",
        "options": [
          "A. Chỉ thiết kế cho màn hình TV lớn",
          "B. Mobile-first Responsive: mặc định xếp 1 cột gọn gàng trên điện thoại, lên máy tính bảng tự bung 2 cột và lên laptop bung 3 cột!",
          "C. Xóa hết chữ trên trang",
          "D. Bật chế độ tối Dark mode"
        ],
        "ans": 1,
        "explain": "Thiết kế cho điện thoại 360px–375px trước rồi mới mở rộng lên màn hình lớn đảm bảo học sinh/khách hàng dùng điện thoại luôn thấy mượt nhất!"
      },
      {
        "q": "Khi có 1 ảnh chụp màn hình website bạn rất thích, câu lệnh nào đưa cho AI là chuẩn kỹ sư nhất?",
        "options": [
          "A. 'Copy y hệt 100% trang này kể cả logo và chữ của họ.'",
          "B. 'Phân tích trước bố cục/màu/font của ảnh này -> Sau đó lấy cảm hứng bố cục dựng trang cho thương hiệu của tôi bằng nội dung thật trong `@docs/noi-dung.md` và bảng màu trong `@docs/design.md`, đảm bảo đẹp trên 375px.'",
          "C. 'Làm cho đẹp hơn.'",
          "D. Không đưa ảnh hay mô tả gì cả"
        ],
        "ans": 1,
        "explain": "Lấy cảm hứng bố cục (không ăn cắp thương hiệu) + bắt AI phân tích trước khi dựng + lặp 'Chụp – So – Sửa' là bí kíp ra giao diện chuẩn designer!"
      }
    ]
  }
});
