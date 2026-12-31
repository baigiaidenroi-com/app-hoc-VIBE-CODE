/* FILE: data/master_curriculum.js | KHUNG THONG NHAT A-Z: 8 TRU (M01..M08) -> 24 CUM + 24 BANG SO SANH 3 DAI (v3.1.0) */
window.HV_PHASES = [
  {
    "id": "P1",
    "name": "P1 · Khởi Nguồn, Phản Biện & Chọn Hạ Tầng"
  },
  {
    "id": "P2",
    "name": "P2 · Đặc Tả (PRD/Spec), Design & Context"
  },
  {
    "id": "P3",
    "name": "P3 · Dựng Móng, Git, GEMINI.md, Skill & Hook"
  },
  {
    "id": "P4",
    "name": "P4 · Thi Công Diff, API, Multi-Agent & 2GB RAM"
  },
  {
    "id": "P5",
    "name": "P5 · Kiểm Định (Test/Evals), Bảo Mật & Review"
  },
  {
    "id": "P6",
    "name": "P6 · Đóng Gói, Deploy, Capstone & Launch"
  },
  {
    "id": "P7",
    "name": "P7 · Hậu Kỳ, Debug 4 Camera & Khóa Lặp"
  },
  {
    "id": "P8",
    "name": "P8 · Scale-Up (Supabase/RAG), Monolith & Kiếm Tiền"
  }
];
window.HV_MASTER_PILLARS = [
  {
    "id": "M01",
    "icon": "🧠",
    "color": "#2563eb",
    "title": "Nền Tảng AI, Token & Prompt",
    "desc": "Bản chất LLM, kinh tế Token tiếng Việt, Context Window/Compact, Model/Provider & Prompt 6 thành phần."
  },
  {
    "id": "M02",
    "icon": "🔷",
    "color": "#0d9488",
    "title": "Hệ Sinh Thái Google (Gemini · Antigravity · NotebookLM)",
    "desc": "3 tầng Google AI Pro, Antigravity IDE/CLI, NotebookLM RAG 0 ảo giác & quản trị laptop 12GB RAM."
  },
  {
    "id": "M03",
    "icon": "🔀",
    "color": "#d97706",
    "title": "Hệ Claude, Codex & Phối Hợp Đa Công Cụ",
    "desc": "Bản đồ 4 nhóm công cụ, quy đổi Claude Code & Codex sang hệ Google, AGENTS.md & Review chéo 3 trạm."
  },
  {
    "id": "M04",
    "icon": "🤖",
    "color": "#7c3aed",
    "title": "AI Agents, MCP, Skills & Hooks",
    "desc": "Vòng lặp Agent 5 bước, Tool Use, MCP USB-C & FastMCP, Agent Skills (SKILL.md), Hooks khóa cứng & Multi-Agent."
  },
  {
    "id": "M05",
    "icon": "🏗️",
    "color": "#ea580c",
    "title": "Vibe Code, UI/UX & Kiến Trúc AI-Friendly",
    "desc": "Quy trình 7 bước, PRD 1 trang, SDD nhiều Phase, UI/UX Tailwind+shadcn, Feature-based, Zod & Mobile 2GB RAM."
  },
  {
    "id": "M06",
    "icon": "🛡️",
    "color": "#dc2626",
    "title": "Bảo Mật, Git, Debug, Testing & CI/CD",
    "desc": "Fail-Closed Auth, OWASP Top 10, RLS, Git/Rollback, Debug 5 bước 4 Camera, TDD Vitest/Pytest/Playwright & CI/CD."
  },
  {
    "id": "M07",
    "icon": "🚀",
    "color": "#15803d",
    "title": "LLM API, RAG, Scale-Up & Kiếm Tiền",
    "desc": "Lập trình LLM API, RAG/Embeddings/pgvector, Next.js+Supabase, Strangler Fig Monolith, Capstone & SePay/VietQR."
  },
  {
    "id": "M08",
    "icon": "🎓",
    "color": "#be185d",
    "title": "AI Trong Dạy Học, Sư Phạm & EdTech",
    "desc": "Ứng dụng NotebookLM + OCR + Plain Text MS Word cho lớp học Tiếng Anh L6–L9 / TS10 & Gamification EdTech."
  }
];
window.HV_MASTER_CLUSTERS = [
  {
    "id": "M01.1",
    "pillar": "M01",
    "phase": "P1",
    "title": "Bản Chất LLM, Ảo Giác & Ranh Giới Code Cứng vs AI",
    "items": [
      "U0.1.1",
      "U0.3.2",
      "K01"
    ],
    "matrix": {
      "same": [
        "Cả Lõi 4 App (U0.3.2) và Khóa 36 Bài (K01) đều đồng thuận tuyệt đối: LLM bản chất là máy đoán mẩu chữ theo xác suất nên KHÔNG bao giờ giao việc tính toán cứng hay định dạng bắt buộc 100% cho AI tự nhớ!",
        "Mọi kiến thức sau mốc Knowledge Cutoff phải cấp bằng Search/tài liệu thật; mọi code AI viết ra đều bắt buộc chạy thử kiểm chứng."
      ],
      "diff": [
        "📘 Lõi 4 App đi thẳng vào thực tế 4 App (tách Code cứng v91 ở ELT, tính Vàng ở S16 và phân tầng 4 lớp 0đ).",
        "💎 Khóa 36 Bài bổ sung nền tảng nhận thức cực dễ hiểu: 'Búp bê Nga 5 lớp' (AI→ML→DL→GenAI→LLM), Training vs Inference và 5 cách giảm Hallucination."
      ],
      "improve": [
        {
          "title": "Luôn thêm câu 'Nếu không chắc hãy nói không chắc' + bọc Code cứng cho mọi quy tắc định dạng",
          "apps": [
            "ELT",
            "S16",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Chặn bệnh AI tự bịa hàm/model 404 và giữ 100% chuẩn Plain Text => / thẻ <u> không cần năn nỉ AI.",
          "lockRule": "Mọi luật định dạng/tính toán 100% ép bằng Code cứng; luôn cho phép AI nói 'không chắc'."
        }
      ]
    }
  },
  {
    "id": "M01.2",
    "pillar": "M01",
    "phase": "P1",
    "title": "Token Tiếng Việt, Chọn Model Tier & Kinh Tế Chi Phí",
    "items": [
      "K02",
      "K04",
      "K05",
      "U4B.2"
    ],
    "matrix": {
      "same": [
        "Đều chốt nguyên tắc phân tầng Model theo độ khó việc (Chuyên gia Pro/Thinking vẽ kế hoạch -> Model vừa thi công -> Model nhỏ Flash-Lite/Gemma chạy hàng loạt) và dùng gói Buffet tháng cho mình ngồi code, còn App phục vụ khách dùng API riêng."
      ],
      "diff": [
        "📘 Lõi 4 App (U4B.2) tập trung sâu vào chiến thuật thực chiến 0đ: xoay dàn 18 Key Gemini/Groq kiểu Model-First và hạ cấp RapidOCR offline.",
        "💎 Khóa 36 Bài (K02, K04, K05) giải thích gốc vì sao tiếng Việt tốn gấp 1.5–3x Token, Thinking Token tính đắt như Output, và 5 chiếc 'phanh' chi tiêu khi bật trả phí API."
      ],
      "improve": [
        {
          "title": "Tên file/biến/comment code luôn viết tiếng Anh + tinh gọn 30% Prompt chạy lặp",
          "apps": [
            "ELT",
            "VAM",
            "MEDFLOW",
            "S16"
          ],
          "impact": "P1",
          "detail": "Giảm đáng kể Token tiếng Việt bị cắt vụn trong các phiên Antigravity và lượt gọi API hàng loạt.",
          "lockRule": "Chat bằng tiếng Việt nhưng tên file/biến/hàm dùng tiếng Anh; áp dụng chiến lược đổi Model giữa chừng."
        }
      ]
    }
  },
  {
    "id": "M01.3",
    "pillar": "M01",
    "phase": "P2",
    "title": "Context Window, Compact/Clear & Prompt Engineering 6 Phần",
    "items": [
      "K03",
      "K06",
      "K16",
      "U2.2.1"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều cảnh báo chất lượng AI tụt mạnh trước khi Context đầy 100% (Context Rot) — phải làm 1 phiên 1 việc, chỉ đích danh file và bàn giao ca bằng file ngắn (<300 từ)."
      ],
      "diff": [
        "📘 Lõi 4 App (U2.2.1) chốt mốc cắt phiên 15 lượt bằng Handoff Brief <300 từ.",
        "💎 Khóa 36 Bài (K03, K06, K16) bổ sung Công thức Prompt 6 thành phần + Few-shot + kỹ thuật Ask-Before-Act (bắt AI hỏi lại trước khi làm), Prompt Caching rẻ 1/10 và 10 thói quen tiết kiệm Token."
      ],
      "improve": [
        {
          "title": "Áp dụng công thức Prompt 6 phần + Few-shot + giữ phần đầu ổn định ăn Prompt Caching",
          "apps": [
            "ELT",
            "S16",
            "VAM",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Đổi câu cấm phủ định sang mô tả dương tính kèm 2 mẫu Few-shot; cấm chèn giờ hiện tại vào đầu System Prompt làm vỡ Cache.",
          "lockRule": "Luôn dùng mô tả dương tính + Few-shot + Ask-Before-Act; dọn Context ở mốc 50% bằng `docs/progress.md`."
        }
      ]
    }
  },
  {
    "id": "M02.1",
    "pillar": "M02",
    "phase": "P1",
    "title": "Hệ Sinh Thái 3 Tầng Google AI Pro & NotebookLM RAG",
    "items": [
      "U0.3.1",
      "K10",
      "NB01",
      "NB03"
    ],
    "matrix": {
      "same": [
        "Cả 3 nguồn (Lõi 4 App · Khóa 36F · NotebookLM A–Z) đều khẳng định bộ Google AI Pro (Gemini App/Deep Research + NotebookLM + AI Studio + Antigravity) đã phủ trọn 100% nhu cầu Solo Builder không cần mua thêm thuê bao chồng chéo."
      ],
      "diff": [
        "📘 Lõi 4 App định hình thành 'Hệ 3 Não' gắn trực tiếp với VAM Pro làm phễu lọc nguồn.",
        "💎 Khóa 36 Bài (K10) cập nhật mốc 06/2026 chuyển từ `gemini` CLI sang Antigravity CLI (`agy`).",
        "🎙️ Sách NotebookLM (NB01, NB03) đi sâu tận dụng 5 vũ khí Studio (Audio Overview Customize, Mind Map, chọn nguồn cục bộ) và vòng đồng bộ 2 chiều qua Google Docs cố định."
      ],
      "improve": [
        {
          "title": "Dùng 1 Google Doc cố định theo Mảng (`XUAT_NOTEBOOKLM/`) để bấm Sync 1 chạm trong NotebookLM",
          "apps": [
            "VAM",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Ghi đè đúng 1 file Google Doc duy nhất cho từng Mảng để Podcast & Gia sư NotebookLM luôn cập nhật mới nhất không bị trùng file.",
          "lockRule": "1 Sổ NotebookLM = 1 chủ đề/mảng; nạp nguồn qua Google Docs cố định để Sync 1 chạm."
        }
      ]
    }
  },
  {
    "id": "M02.2",
    "pillar": "M02",
    "phase": "P4",
    "title": "Google Antigravity IDE/CLI, Artifacts & Tối Ưu RAM 12GB",
    "items": [
      "U2.1.1",
      "U2.2.2",
      "K10"
    ],
    "matrix": {
      "same": [
        "Đều xem Antigravity là 'Xưởng Agent-first' giúp bạn chuyển từ thợ copy-paste ZIP sang Giám đốc công trình duyệt Plan, soi Diff và nghiệm thu."
      ],
      "diff": [
        "📘 Lõi 4 App (U2.1.1, U2.2.2) nhấn mạnh kỷ luật phần cứng laptop i5-8250U 12GB RAM: '1 Cửa sổ Antigravity = 1 App duy nhất', bật Chrome Memory Saver giữ dư >=25% RAM.",
        "💎 Khóa 36 Bài (K10) bổ sung bí kíp cực hay: bắt Antigravity dùng **Trình duyệt tích hợp** tự mở web bấm thử ca đúng/sai và nộp ảnh chụp vào **Artifacts** để bạn comment trực tiếp!"
      ],
      "improve": [
        {
          "title": "Luôn yêu cầu Antigravity tự mở Trình duyệt tích hợp chụp ảnh kiểm chứng PC + Mobile 360px vào Artifact",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Giảm 80% thời gian tự bấm kiểm tra lặp lại và chặn ngay lỗi vỡ giao diện trước khi bấm Accept.",
          "lockRule": "1 Workspace Antigravity = 1 App; mọi sửa đổi UI bắt buộc kèm ảnh Artifact test đúng/sai ở 360px."
        }
      ]
    }
  },
  {
    "id": "M03.1",
    "pillar": "M03",
    "phase": "P1",
    "title": "Bản Đồ 4 Nhóm Công Cụ & Quy Đổi Claude Code / Codex Sang Google",
    "items": [
      "K07",
      "K08",
      "K09"
    ],
    "matrix": {
      "same": [
        "Đều thống nhất kỹ năng giao việc quan trọng hơn tên công cụ; mọi công cụ mới xuất hiện chỉ nằm trong 4 nhóm (Chatbot · AI IDE · Agent CLI · App Builder)."
      ],
      "diff": [
        "💎 Khóa 36 Bài (K08, K09) trình bày sâu bộ thao tác chuẩn của Claude Code (`Projects`, `Artifacts`, `CLAUDE.md`, `Plan mode`, `/rewind`) và Codex (`AGENTS.md`, `/review`).",
        "📘 Góc nhìn Hệ Google của bạn quy đổi 1:1 toàn bộ tinh hoa đó sang **Gemini Gems/Canvas + Antigravity Plan/Artifacts + `GEMINI.md`/`AGENTS.md` + Git Revert** với chi phí 0đ thêm!"
      ],
      "improve": [
        {
          "title": "Đặt thêm `AGENTS.md` chuẩn mở đồng bộ `GEMINI.md` ở gốc dự án để tương thích mọi hãng AI",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Viết nội quy gốc 1 chỗ duy nhất (SSOT) để sau này mở bằng Antigravity, Codex hay Claude đều hiểu cùng 1 bộ luật.",
          "lockRule": "1 nguồn nội quy gốc duy nhất (`GEMINI.md` đồng bộ `AGENTS.md`); chọn ít công cụ, dùng thật sâu."
        }
      ]
    }
  },
  {
    "id": "M03.2",
    "pillar": "M03",
    "phase": "P5",
    "title": "Dây Chuyền Phối Hợp 3 Trạm & Review Chéo 'Mắt Thứ Hai'",
    "items": [
      "U0.3.1",
      "K09",
      "K11"
    ],
    "matrix": {
      "same": [
        "Đều chốt nguyên tắc 'người vừa viết code không tự chấm điểm' — phải có phiên/mô hình độc lập soi lỗi ở chế độ CHỈ ĐỌC KHÔNG SỬA."
      ],
      "diff": [
        "📘 Lõi 4 App tập trung tách Não Kiến Trúc (Gemini Pro Chat) khỏi Đôi Tay Thi Công (Antigravity).",
        "💎 Khóa 36 Bài (K11) chuẩn hóa thành Dây chuyền 3 Trạm bàn giao 100% bằng file (`docs/research.md → docs/plan.md → docs/review.md`) và bảng 'Cuộc thi nấu ăn' tự chấm 5 tiêu chí."
      ],
      "improve": [
        {
          "title": "Áp dụng thư mục bàn giao `docs/{research,plan,review}.md` & Review Mắt thứ hai theo 4 ưu tiên",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Bàn giao giữa các phiên bằng file thay vì trí nhớ; bắt Reviewer kiểm đủ: Logic -> Mobile 360px -> Bảo mật/PII -> GEMINI.md.",
          "lockRule": "Bàn giao giữa các trạm bằng file trong `docs/`; Reviewer chỉ đọc không tự sửa file."
        }
      ]
    }
  },
  {
    "id": "M04.1",
    "pillar": "M04",
    "phase": "P4",
    "title": "AI Agent Loop 5 Bước, Tool Use & Human-in-the-Loop",
    "items": [
      "K12"
    ],
    "matrix": {
      "same": [
        "Tư duy cốt lõi đồng nhất: AI Agent là vòng lặp 5 bước va chạm với thực tế qua Tool Use ('Bếp trưởng viết phiếu order — Phần mềm Harness làm phụ bếp'), nhưng Con người luôn giữ tay lái ở 3 điểm chốt (Trước / Trong / Sau khi làm)."
      ],
      "diff": [
        "💎 Bài K12 cung cấp trọn khung lý thuyết 4 mức tự chủ và 2 mảnh ghép bắt buộc riêng cho Agent: 'Điều kiện dừng (Thế nào là xong)' + 'Giới hạn phạm vi'."
      ],
      "improve": [
        {
          "title": "Mọi lệnh giao Antigravity bắt buộc có mục 'Thế nào là xong' & 'Giới hạn file được sửa'",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Ngăn Agent chạy vòng lặp vô tận đốt hạn mức và không bao giờ sửa lan sang tính năng cũ.",
          "lockRule": "Chốt 3 điểm Human-in-the-loop: Duyệt Plan -> Soi lệnh lạ -> Tự kiểm chứng trước khi Commit."
        }
      ]
    }
  },
  {
    "id": "M04.2",
    "pillar": "M04",
    "phase": "P3",
    "title": "MCP (USB-C Của AI) & Tự Xây MCP Server Nhẹ (FastMCP)",
    "items": [
      "K13",
      "K31",
      "U5.1.1"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều đồng ý: chỉ bật tối đa 1–2 MCP thật sự cần (mỗi MCP bật lên đều ăn Token Context & RAM 12GB), ưu tiên quyền tối thiểu (Least Privilege) và cảnh giác Prompt Injection."
      ],
      "diff": [
        "📘 Lõi 4 App (U5.1.1) chú trọng gom công cụ vào `_SHARED_TOOLKIT` và giữ nhẹ laptop 12GB RAM.",
        "💎 Khóa 36 Bài (K13, K31) dạy tận tay cách tự viết MCP Server chỉ 25 dòng bằng **Python FastMCP**, test bằng **MCP Inspector** và cảnh báo lỗi kinh điển **CẤM `print()` ra `stdout`** khi dùng `stdio`!"
      ],
      "improve": [
        {
          "title": "Xây 1 FastMCP Server chỉ-đọc (~80 dòng Python) nối Antigravity vào Kho Đề TS10 & BUG_LEDGER",
          "apps": [
            "ELT",
            "S16",
            "VAM",
            "NEW_APP"
          ],
          "impact": "SCALE",
          "detail": "Tra cứu tức thì dữ liệu nội bộ trong Antigravity có giới hạn `gioi_han=10` (không làm nổ Context), log ra `stderr`/file và test sạch bằng MCP Inspector.",
          "lockRule": "Tối đa 1–2 MCP theo scope Project; cấm `print()` ra `stdout` trong MCP `stdio`; mặc định quyền chỉ-đọc."
        }
      ]
    }
  },
  {
    "id": "M04.3",
    "pillar": "M04",
    "phase": "P3",
    "title": "Hiến Pháp `GEMINI.md`, Agent Skills (`SKILL.md`), Hooks & Subagents",
    "items": [
      "U2.1.2",
      "K14",
      "K15",
      "K32"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều đúc rút chân lý đắt giá: lời dặn trong `GEMINI.md` AI vẫn có thể quên hoặc lách (như vụ `!important` ở S16) -> việc gì bắt buộc 100% PHẢI ép bằng **Hook / QA Gate cứng**!"
      ],
      "diff": [
        "📘 Lõi 4 App (U2.1.2) tập trung viết `GEMINI.md` <80 dòng + bài Test Gài Bẫy (Trap Test) chống AI lách luật xưng hô 'bé' & CSS gốc.",
        "💎 Khóa 36 Bài (K14, K15, K32) nâng cấp thành hệ 4 tầng hoàn chỉnh: **Skill 3 tầng mở dần** (`SKILL.md` + `scripts/` cho việc cứng + `references/`), **Hook `PreToolUse` (`exit 2` chặn cứng) / `PostToolUse` (format đúng 1 file)**, **Subagent Reviewer chỉ-đọc** và **Skill Evals 5 case**!"
      ],
      "improve": [
        {
          "title": "Đóng gói 2 Skill 4 tầng (`bao-loi-chuan` & `plain-text-baigiaidenroi`) kèm `scripts/` cứng + Pre-commit Hook",
          "apps": [
            "S16",
            "ELT",
            "VAM",
            "MEDFLOW",
            "NEW_APP"
          ],
          "impact": "P0",
          "detail": "Dán prompt dài lần thứ 3 là biến thành Skill nạp theo tầng; đẩy mọi tính toán/lọc chữ sang `scripts/` và lắp Git Pre-commit Hook chặn 100% lộ Key/vượt 420L.",
          "lockRule": "Nội quy chung -> `GEMINI.md`; Quy trình lặp -> `SKILL.md` + `scripts/`; Luật bắt buộc 100% -> Hook cứng."
        }
      ]
    }
  },
  {
    "id": "M04.4",
    "pillar": "M04",
    "phase": "P4",
    "title": "Multi-Agent Song Song, File Ownership & `git worktree`",
    "items": [
      "K29"
    ],
    "matrix": {
      "same": [
        "Đồng thuận: Chỉ chạy song song khi 2 việc tách bạch 100% ranh giới file (Hợp đồng trước -> Mỗi file 1 chủ -> Điểm ghép nối & Migration/Lockfile làm tuần tự bởi 1 Agent duy nhất)."
      ],
      "diff": [
        "💎 Bài K29 mang tới bộ kỹ thuật Tổng thầu đầy đủ: Phiếu giao việc chốt `Status` 4 mức (`DONE / DONE_WITH_CONCERNS / BLOCKED / NEEDS_CONTEXT`), `git worktree` kèm 4 bẫy (`.env`, port, DB dev, dọn dẹp) và Cloud Agent.",
        "📘 Giới hạn phần cứng laptop 12GB RAM của bạn: chỉ chạy tối đa 2 luồng nhẹ song song, cấm bật 4 dev server Node cùng lúc!"
      ],
      "improve": [
        {
          "title": "Áp dụng Phiếu Giao Việc có dòng `Status` 4 mức & Luật File Ownership khi dùng Antigravity Agent Manager",
          "apps": [
            "S16",
            "VAM",
            "NEW_APP"
          ],
          "impact": "SCALE",
          "detail": "Chấm dứt cảnh AI báo xong lạc quan quá sớm và diệt 100% xung đột file khi chia 2 luồng độc lập.",
          "lockRule": "Multi-Agent bắt buộc có Bảng File Ownership 0% file giao nhau và tối đa 2 luồng trên máy 12GB RAM."
        }
      ]
    }
  },
  {
    "id": "M05.1",
    "pillar": "M05",
    "phase": "P2",
    "title": "Quy Trình Vibe Code 7 Bước, PRD 1 Trang & SDD Nhiều Phase",
    "items": [
      "U2.2.1",
      "K19",
      "K26"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều đặt bản vẽ trước code (Cấm AI code ngay!): phải chốt rõ mục tiêu, mục **Ngoài phạm vi (OUT)** chống AI làm thừa, và tiêu chí nghiệm thu đo được."
      ],
      "diff": [
        "📘 Lõi 4 App tập trung vào `SPEC.md` 1 trang 5 mục khóa phạm vi file sửa.",
        "💎 Khóa 36 Bài (K19, K26) bổ sung chiêu 'Cà khịa ý tưởng' ở Bước 1, tách file `plans/<dot>/phase-0N.md` độc lập để `/clear` sạch giữa các phase, chuẩn AC **`Given–When–Then`**, Feature Flag Rollback và **Red-Team 5 góc nhìn** ở phiên mới!"
      ],
      "improve": [
        {
          "title": "Bổ sung mục 'Ngoài phạm vi', AC `Given–When–Then`, Feature Flag & Red-Team độc lập cho đợt sửa >3 file",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Chặt chẽ ngay từ bản vẽ giúp tránh 90% cảnh AI vẽ thừa và cho phép dịch thẳng AC sang Unit Test.",
          "lockRule": "Đụng >3–4 file hoặc DB/Auth bắt buộc có PRD/Spec (có mục OUT + AC Given–When–Then) + Red-Team độc lập."
        }
      ]
    }
  },
  {
    "id": "M05.2",
    "pillar": "M05",
    "phase": "P4",
    "title": "Kiến Trúc AI-Friendly (<=420L), Zod, 2GB RAM & Môi Trường Python/Node",
    "items": [
      "U0.1.2",
      "U0.2.2",
      "U1.1.1",
      "U3.2.1",
      "U4A.1",
      "U4B.1",
      "K17",
      "K25"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đồng nhất mạnh mẽ: file nhỏ gọn (<=300–420 dòng), 1 nguồn chân lý duy nhất (SSOT), tách dự án sạch ngoài OneDrive, dùng `.venv`/1 package manager duy nhất và kiểm soát chặt dữ liệu đầu vào."
      ],
      "diff": [
        "📘 Lõi 4 App đi sâu vào chiến trường thực tế của bạn: `COL_MAP` + `LockService` trên Sheets, nén ảnh WebP <=80KB, `sw.js` `{ cache: 'no-cache' }`, `RotatingFileHandler` và Edge Cookie.",
        "💎 Khóa 36 Bài (K17, K25) bổ sung chuẩn **Feature-Based (`features/orders/`)**, `TypeScript strict + Zod` (cấm `as any`), `uv` cho Python, và thứ tự kìm cương AI **YAGNI → KISS → DRY**."
      ],
      "improve": [
        {
          "title": "Chuyển `COL_MAP` cho Sheets + nén 2 ảnh >236KB S16 + áp dụng `YAGNI → KISS → DRY` vào mọi app",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Giữ giao diện tải siêu mượt trên điện thoại học sinh 2GB RAM và ngăn AI đẻ code thừa phức tạp.",
          "lockRule": "Mọi file <=420L, ảnh <=80KB, 0 `backdrop-filter`, dùng `COL_MAP`/Zod và tuân thủ YAGNI → KISS → DRY."
        }
      ]
    }
  },
  {
    "id": "M05.3",
    "pillar": "M05",
    "phase": "P2",
    "title": "UI/UX Với AI, Design System, Chống 'AI Slop' & Landing Page SEO",
    "items": [
      "U4A.2",
      "K20",
      "K21",
      "NB02"
    ],
    "matrix": {
      "same": [
        "Đều khẳng định phải khóa 1 nguồn chân lý giao diện (Design System / `css_theme.css`) để AI không tự chế màu/bo góc lộn xộn và ưu tiên Mobile-first (360px–375px)."
      ],
      "diff": [
        "📘 Lõi 4 App (U4A.2) tập trung trị bệnh xung đột `!important` phá Neo-Brutalism gốc trên S16 và đặt trần LRU IndexedDB thay 292 `localStorage` trên VAM.",
        "💎 Khóa 36 Bài (K20, K21) bổ sung 5 nguyên tắc UI/UX, vòng **'Chụp – So – Sửa'**, diệt **6 dấu hiệu 'AI Slop'**, bộ **Tailwind + shadcn/ui**, Skill `UI UX Pro Max` (hỗ trợ `--ai antigravity`) và Checklist SEO/OpenGraph + DNS cho Landing Page!"
      ],
      "improve": [
        {
          "title": "Lập `docs/design.md` khóa bản sắc + diệt AI Slop + gắn đủ OpenGraph (`og:image`) đẹp khi gửi link Zalo",
          "apps": [
            "S16",
            "VAM",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Giữ chất riêng không bị đại trà, đảm bảo nút bấm ngón cái >=44px và gửi link nhóm Zalo phụ huynh hiện ảnh bìa chuyên nghiệp.",
          "lockRule": "Khóa giao diện bằng `docs/design.md` (cấm `!important` phá gốc & cấm 6 dấu hiệu AI Slop); đủ 4 thẻ SEO/OpenGraph."
        }
      ]
    }
  },
  {
    "id": "M06.1",
    "pillar": "M06",
    "phase": "P3",
    "title": "Git, Rollback 30s, Vệ Sinh Kho & Deploy An Toàn (Main/Staging)",
    "items": [
      "U1.1.2",
      "U1.2.1",
      "U1.2.2",
      "K18",
      "K21"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều coi Git là nút 'Save Game' bắt buộc: Commit nhỏ thường xuyên, thử trên nhánh riêng (`staging`/feature branch), không đẩy thẳng code chưa test lên `main` và bảo vệ bí mật bằng `.gitignore`."
      ],
      "diff": [
        "📘 Lõi 4 App (U1.1.2, U1.2.2) xử lý đúng 2 tai nạn thật: dọn ~90 file S16 & 28 bản `Code_gs_*` lộ trong `soan-bai-2027`, vá deploy sót `vam_video_engine/` và khóa chữ ký `PROJECT_SIGNATURE.json`.",
        "💎 Khóa 36 Bài (K18, K21) chuẩn hóa **Conventional Commits (`feat:/fix:`)**, 4 cách 'Load Game' (`git restore` vs `git revert`), mở Pull Request ngay cả khi làm solo, và kiến thức DNS/VPS (`SSH key`, `ufw 22/80/443`)."
      ],
      "improve": [
        {
          "title": "Dọn sạch kho `soan-bai-2027` + Gắn Git thật (`main`/`staging`) + Conventional Commits cho đủ 4 App",
          "apps": [
            "ELT",
            "VAM",
            "S16",
            "MEDFLOW"
          ],
          "impact": "P0",
          "detail": "Chấm dứt 100% rủi ro trộn chéo App, phơi file Backend trên Vercel và quên thư mục khi deploy.",
          "lockRule": "100% dự án có `.git` (main + staging), Conventional Commits, `.gitignore` thép và cấm `push --force` lên `main`."
        }
      ]
    }
  },
  {
    "id": "M06.2",
    "pillar": "M06",
    "phase": "P5",
    "title": "Bảo Mật Sinh Tồn: Fail-Closed Auth, OWASP Top 10:2025 & RLS",
    "items": [
      "U0.2.1",
      "U3.1.1",
      "K24"
    ],
    "matrix": {
      "same": [
        "Đồng thuận sắt đá: Mọi lỗi mạng/xác thực đều phải **Fail-Closed** (từ chối), 0 Key nằm trần (lỡ lộ phải **Revoke ngay**), giá tiền/điểm/quyền tính 100% ở Server (Server Trust) và luôn kiểm tra bằng 2 tài khoản độc lập."
      ],
      "diff": [
        "📘 Lõi 4 App (U3.1.1) chỉ đích danh tọa độ vá 2 lỗ hổng P0 MedFlow (`api/ai-proxy.js` L342 & `Code.gs` L374 + khóa CORS `*`) và PAT trần ở ELT.",
        "💎 Khóa 36 Bài (K24) hệ thống hóa trọn **OWASP Top 10:2025** bằng 10 ví von (gồm **A03 Slopsquatting** — kiểm tên thư viện AI gợi ý trước khi cài!), **5 bẫy RLS** (cấm `using (true)`) và Checklist bảo mật 8 nhóm trước khi Public!"
      ],
      "improve": [
        {
          "title": "[P0 KHẨN] Vá Fail-Closed & Worker Secret MedFlow + áp Checklist Bảo Mật 8 Nhóm OWASP trước khi Public",
          "apps": [
            "MEDFLOW",
            "ELT",
            "S16",
            "VAM",
            "NEW_APP"
          ],
          "impact": "P0",
          "detail": "Bịt sạch các cửa sau lộ 18 API Key và ngăn AI cài thư viện ảo giác hoặc mở rộng policy RLS trái phép.",
          "lockRule": "100% Auth Fail-Closed, 0 CORS *, 0 `using (true)`, kiểm nguồn mọi thư viện mới & pass Checklist 8 nhóm."
        }
      ]
    }
  },
  {
    "id": "M06.3",
    "pillar": "M06",
    "phase": "P7",
    "title": "Debug 5 Bước Bác Sĩ, 4 Camera An Ninh & Thoát Kẹt 3 Vòng",
    "items": [
      "U3.1.2",
      "U3.2.2",
      "K23"
    ],
    "matrix": {
      "same": [
        "Đều dạy người không biết code tự làm bác sĩ soi `F12 Console/Network` + Log Server + Dữ liệu thật để lập Phiếu Lỗi rõ ràng, cấm vá chắp vá triệu chứng và cấm báo xanh giả khi rớt mạng."
      ],
      "diff": [
        "📘 Lõi 4 App (U3.1.2, U3.2.2) tập trung 3 bài test tra tấn nhẹ (F12 Offline, bấm đúp 3G, chéo PC↔Mobile) và Sao lưu lạnh 3-2-1 tự động Chủ nhật 2h sáng.",
        "💎 Khóa 36 Bài (K23) bổ sung 5 chiêu AI hay 'đặt xô hứng nước' (chèn `?.`, nuốt lỗi `catch`, tắt RLS, xóa test, `setTimeout`), câu hỏi '5 lần Vì sao' và **7 chiến thuật thoát vòng lặp sửa mãi không xong** (Quay về Commit ở lần thứ 3!)."
      ],
      "improve": [
        {
          "title": "Khóa 'Luật 3 Lần Sửa' + Mẫu 4 Camera + Cấm 5 chiêu vá triệu chứng vào quy trình Hậu kỳ",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P0",
          "detail": "Cắt đứt cảnh mất 2 tiếng cãi nhau với AI khi sửa 1 lỗi; cứ vòng 3 chưa xong -> `git restore .`, ghi `debug-notes.md` mở phiên sạch (Tier S+).",
          "lockRule": "Chẩn đoán đủ 4 Camera trước khi sửa; cấm 5 chiêu vá triệu chứng; quá 3 lần lỗi -> `git restore` mở phiên mới."
        }
      ]
    }
  },
  {
    "id": "M06.4",
    "pillar": "M06",
    "phase": "P5",
    "title": "Kim Tự Tháp Test (Vitest/Pytest/Playwright), TDD, Evals & CI/CD",
    "items": [
      "U4A.3",
      "U4B.3",
      "K27",
      "K28"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều coi Test tự động & Golden Dataset là đôi mắt khách quan bắt lỗi hồi quy và khóa 1 lệnh kiểm định duy nhất chạy đồng bộ cho cả Người, Agent và CI."
      ],
      "diff": [
        "📘 Lõi 4 App (U4A.3, U4B.3) bám sát Robot POV Playwright 3 tầng của S16 (đóng 5 ca FAIL) và 5 mẫu Golden Benchmark giữ `<u>` / Plain Text `=>`.",
        "💎 Khóa 36 Bài (K27, K28) bổ sung tỷ lệ vàng **70% Unit (Pytest/Vitest) · 20% API · 10% E2E**, quy trình **TDD khóa file test** chống **5 mánh Test Xanh Giả**, **Ruff** cho Python và **5 lớp An ninh Sân bay (CI GitHub Actions + Branch Protection cấm `--no-verify`)**!"
      ],
      "improve": [
        {
          "title": "Gắn GitHub Actions CI siêu nhẹ (<30s) + Branch Protection `main` + TDD khóa file test chống 5 mánh xanh giả",
          "apps": [
            "S16",
            "VAM",
            "MEDFLOW",
            "ELT",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Dựng hàng rào tự động miễn phí 0đ chặn 100% code lỗi lọt vào `main` kể cả khi Agent dùng `--no-verify` ở máy.",
          "lockRule": "Cấm sửa/skip file test để làm xanh giả; cấm `--no-verify`; mọi PR vào `main` phải qua CI xanh + bạn duyệt."
        }
      ]
    }
  },
  {
    "id": "M07.1",
    "pillar": "M07",
    "phase": "P4",
    "title": "Lập Trình LLM API (Streaming, Structured Output, Caching, Batch) & Xoay Key",
    "items": [
      "U4B.2",
      "K30"
    ],
    "matrix": {
      "same": [
        "Đều nhấn mạnh phân loại lỗi thông minh (không retry 400/401/404; chỉ retry Exponential Backoff / xoay Key cho 429/5xx), bọc gọi AI vào 1 module duy nhất và bảo mật Key 100% ở Server."
      ],
      "diff": [
        "📘 Lõi 4 App (U4B.2) mạnh về thực chiến Free-Tier: xoay 18 Key `Model-First`, tách 429-RPM/RPD, dự phòng Groq/RapidOCR và tối ưu Cron GitHub Actions.",
        "💎 Khóa 36 Bài (K30) bổ sung 6 vũ khí lập trình API: **Streaming SSE**, **Structured Output** (JSON Schema/Pydantic không bao giờ vỡ ngoặc), **Tool Use**, **Prompt Caching** (cấm chèn timestamp vào đầu), **Batch API** giảm 50% giá và kiểm tra `stop_reason`."
      ],
      "improve": [
        {
          "title": "Áp dụng Structured JSON Output & Kiểm tra `stop_reason == max_tokens` cho mọi luồng AI trong 4 App",
          "apps": [
            "S16",
            "ELT",
            "VAM",
            "MEDFLOW"
          ],
          "impact": "P1",
          "detail": "Chấm dứt lỗi vỡ JSON và lỗi AI cắt cụt đề thi giữa chừng mà code không hay biết.",
          "lockRule": "Bọc lời gọi AI vào 1 module; ép Structured Output cho dữ liệu cấu trúc; luôn kiểm `stop_reason`."
        }
      ]
    }
  },
  {
    "id": "M07.2",
    "pillar": "M07",
    "phase": "P8",
    "title": "RAG, Embeddings, Chunking, `pgvector` & Hybrid Search",
    "items": [
      "K33",
      "NB01"
    ],
    "matrix": {
      "same": [
        "Đều khẳng định quy tắc YAGNI chống FOMO: tài liệu nhỏ <30 trang dùng thẳng Prompt + Caching hoặc NotebookLM miễn phí — chỉ tự dựng RAG khi vượt hàng trăm/ngàn tài liệu cập nhật thường xuyên."
      ],
      "diff": [
        "🎙️ Sách NotebookLM (NB01) giúp bạn dùng ngay RAG 0đ của Google cho kho học tập hiện tại.",
        "💎 Khóa 36 Bài (K33) cung cấp trọn bản vẽ kỹ thuật cho ngày Scale-Up VAM/Kho Đề: Chunking theo `##` + metadata, **Supabase `pgvector` (HNSW)**, **Hybrid Search (Vector + Từ khóa)**, **Reranking Top-20 → Top-5**, đo tách 2 khâu (`Recall@5` vs `Faithfulness`) và **phân quyền ngay trong câu SQL**!"
      ],
      "improve": [
        {
          "title": "Dùng NotebookLM cho hiện tại & chuẩn bị bản vẽ `Gemini Embeddings + Supabase pgvector` cho Scale-Up VAM",
          "apps": [
            "VAM",
            "ELT",
            "S16",
            "NEW_APP"
          ],
          "impact": "SCALE",
          "detail": "Khóa sẵn kiến trúc Hybrid Search + lọc quyền theo khối lớp ngay trong SQL cho tương lai không bao giờ lộ tài liệu chéo.",
          "lockRule": "Tài liệu <30 trang dùng Prompt+Cache/NotebookLM; RAG thật bắt buộc phân quyền tại câu truy vấn DB."
        }
      ]
    }
  },
  {
    "id": "M07.3",
    "pillar": "M07",
    "phase": "P8",
    "title": "Scale-Up (Next.js + Supabase + R2) & Phẫu Thuật Monolith Strangler Fig",
    "items": [
      "U5.1.2",
      "U5.2.1",
      "K22"
    ],
    "matrix": {
      "same": [
        "Cả 2 khóa đều chọn **Next.js + Supabase (Postgres + Auth + RLS + Storage Private)** là bến đỗ chuẩn vàng khi ứng dụng vượt ngưỡng Google Sheets/Drive."
      ],
      "diff": [
        "📘 Lõi 4 App (U5.1.2, U5.2.1) vạch rõ 4 mốc Scale-Up (không lên sớm tốn công), giữ Adapter Mặt tiền để đổi bếp không đổi quán, và chiến thuật **Strangler Fig Pattern** tách dần Monolith `MedFlow Code.gs` (22.653L) & `ELT Mã.js` (9.200L) không gián đoạn.",
        "💎 Khóa 36 Bài (K22) cầm tay từng bước SQL Schema, 4 Policy RLS, Better Auth (`argon2id/scrypt`, cookie `httpOnly`) và Signed URL cho ảnh nhạy cảm."
      ],
      "improve": [
        {
          "title": "Thực thi Strangler Fig Chặng 1 (tách `00_Auth` + `01_KeyHub`) cho MedFlow/ELT & giữ sẵn Blueprint Supabase",
          "apps": [
            "MEDFLOW",
            "ELT",
            "S16",
            "VAM"
          ],
          "impact": "SCALE",
          "detail": "Bọc Smoke Test trước -> tách nguyên vẹn hành vi từng file <=420L -> sẵn sàng lên Supabase + Cloudflare R2 đúng mốc >500–1.000 người dùng.",
          "lockRule": "Cấm đập Monolith xây lại 1 lần; chỉ Scale-Up lên Supabase/R2 khi chạm ngưỡng tải thật."
        }
      ]
    }
  },
  {
    "id": "M07.4",
    "pillar": "M07",
    "phase": "P6",
    "title": "Agent Production (Google ADK), Capstone 4 Tuần & Kiếm Tiền (SePay / Polar)",
    "items": [
      "U5.2.2",
      "K34",
      "K35",
      "K36"
    ],
    "matrix": {
      "same": [
        "Đều chốt nguyên tắc thực dụng: ưu tiên Workflow cứng trước Agent tự chủ, xuất xưởng sớm sản phẩm thật >=8.5/10 từ Khuôn Đúc, và đo lường vận hành bằng Hộp đen Observability."
      ],
      "diff": [
        "📘 Lõi 4 App (U5.2.2) tập trung đóng gói 2 Khuôn Đúc (`01_WEB_PWA_GAS` & `02_PYTHON_AI_PIPELINE`) để đẻ App mới >=8.5/10 từ v1.00.",
        "💎 Khóa 36 Bài (K34, K35, K36) hoàn thiện 3 mảnh ghép thương mại cực giá trị: **Google ADK + 10 chốt Agent Production**, kỷ luật **Capstone 4 tuần (Deploy Tuần 1 + Feature Freeze Tuần 4)**, và **thu tiền chuyển khoản tự động SePay + VietQR (6 chốt bảo mật Webhook) / Polar + Bảng giá có trần AI**!"
      ],
      "improve": [
        {
          "title": "Áp dụng 'Deploy Tuần 1 + Feature Freeze' & lưu Bản thiết kế SePay + VietQR (6 chốt Webhook) cho thương mại hóa",
          "apps": [
            "S16",
            "ELT",
            "NEW_APP"
          ],
          "impact": "SCALE",
          "detail": "Đảm bảo mọi bản ra mắt lớn không vỡ giờ chót và sẵn sàng tự động thu phí 24/7 tại Việt Nam không bao giờ lỗ Token AI.",
          "lockRule": "Chỉ tin Webhook thanh toán đã xác minh + khớp số tiền + Idempotent; cấm bán gói AI không giới hạn giá cố định."
        }
      ]
    }
  },
  {
    "id": "M08.1",
    "pillar": "M08",
    "phase": "P2",
    "title": "NotebookLM + Gemini Canvas Dựng Web Học Liệu & Trợ Giảng Lớp Học",
    "items": [
      "NB02",
      "NB04"
    ],
    "matrix": {
      "same": [
        "Thống nhất quy trình sư phạm 0 ảo giác: luôn lấy SGK chuẩn & giáo án đã duyệt nạp vào NotebookLM làm nguồn gốc trước khi sinh bài ôn tập, Flashcard hay Podcast nghe trên đường."
      ],
      "diff": [
        "🎙️ Bài NB02 hướng dẫn chi tiết dây chuyền 3 mắt xích (NotebookLM → Gemini Canvas → Link Web 1 file nhẹ 2GB RAM) trong 10 phút 0% code.",
        "🎙️ Bài NB04 đi sâu ứng dụng thực tế lớp Tiếng Anh THCS (Podcast 5 phút ôn kiểm tra, tra cứu chéo 4 khối L6–L9) và 5 cạm bẫy cần tránh (PDF scan chưa OCR, PII phụ huynh)."
      ],
      "improve": [
        {
          "title": "Tạo bộ 4 Sổ NotebookLM chuẩn (`TA-L6`..`TA-L9/TS10`) đã qua OCR sạch để sinh Web Ôn Bài & Podcast 5 phút",
          "apps": [
            "S16",
            "ELT",
            "VAM"
          ],
          "impact": "P1",
          "detail": "Giúp thầy tạo nhanh phiếu ôn tập tương tác 100% đúng phạm vi từ vựng SGK và gửi Podcast 5 phút trước ngày thi cho học sinh.",
          "lockRule": "Sách chụp phải qua OCR giữ `<u>` trước khi nạp NotebookLM; luôn nghe/soát duyệt trước khi gửi lớp."
        }
      ]
    }
  },
  {
    "id": "M08.2",
    "pillar": "M08",
    "phase": "P5",
    "title": "Chuẩn Hóa Học Liệu MS Word (`=>`), Đề Thi Giữ `<u>` & Gamification Lớp Học",
    "items": [
      "U4B.3",
      "U4A.3",
      "NB04"
    ],
    "matrix": {
      "same": [
        "Đều đặt chất lượng học liệu & trải nghiệm học sinh làm gốc: mọi định dạng bắt buộc cho MS Word (`=>`, 0 `**/*`) và đề Phát âm (`<u>`) phải kiểm định tự động 100% bằng Golden Dataset."
      ],
      "diff": [
        "📘 Lõi 4 App (U4B.3, U4A.3) trang bị bộ lọc Code cứng `Plain Text Engine` + Golden Evals + Robot POV kiểm thử gamification S16 (Vàng, PvP, Bùa Ngũ Hành, xưng 'thầy/bạn').",
        "🎙️ Bài NB04 cảnh báo lỗi hay gặp khi copy từ NotebookLM sang Word (dính dấu `**` và mã trích dẫn `[1]`) -> cần đi qua bộ lọc Plain Text cứng trước khi in phát lớp!"
      ],
      "improve": [
        {
          "title": "Gắn bước lọc Plain Text cứng (`=>`, bỏ `**` & `[1]`) làm cửa ra bắt buộc cho mọi học liệu từ NotebookLM/ELT",
          "apps": [
            "ELT",
            "S16",
            "NEW_APP"
          ],
          "impact": "P1",
          "detail": "Đảm bảo 100% tài liệu ôn thi dán vào MS Word sạch bong không cần sửa tay, giữ nguyên vẹn phiên âm IPA `/.../` và thẻ `<u>`.",
          "lockRule": "100% học liệu xuất MS Word phải qua bộ lọc Plain Text cứng (chỉ `=>`, 0 markdown, giữ IPA & `<u>`, cấm 'bé')."
        }
      ]
    }
  }
];
