/* FILE: js/playbook_compiler.js | XUONG DUC 2 BO QUY TRINH MASTER FULL A-Z & XUAT NOTEBOOKLM 1 CHAM (v3.2.0) */
window.HVPlaybook = (function () {
  var ui = {
    docType: 'vibe',       // 'vibe' | 'antigravity'
    nlmScope: 'M01',       // 'M01'..'M08' or 'BOOK_CORE_4APP', 'BOOK_KHOA_36', 'BOOK_B03_NLM'
    incMatrix: true, incNotes: true, incPrompts: true, incRules: true, incFomo: true,
    busySave: false, busyNlm: false
  };

  var PHASE_BLUEPRINT = {
    vibe: {
      P1: ['Áp dụng chiêu "Cà khịa ý tưởng" (5 lý do thất bại, cấm AI khen xã giao) & nói chuyện 10 phút với 3–5 người dùng thật trước khi code.', 'Phân rạch ròi Việc Cứng (Code tính toán/lọc chữ/định dạng 100%) vs Việc Mềm (AI phân tích/sáng tạo).', 'Chọn hạ tầng 0đ vừa sức (Vercel Static -> Proxy -> GAS/Sheets -> Python/Actions) & chọn Model theo Tier S+ → C.'],
      P2: ['Viết PRD đúng 1 trang (bắt buộc có mục Ngoài phạm vi OUT & Tiêu chí chấp nhận Given–When–Then).', 'Chốt SPEC.md 5 mục + Plan tách file từng Phase nhỏ (`plans/<dot>/phase-0N.md`) để `/clear` sạch giữa các chặng.', 'Khóa `docs/design.md` (3 màu, font tiếng Việt, 0 gradient tím/AI Slop) & chạy Red-Team 5 góc nhìn ở phiên AI mới.'],
      P3: ['Đặt dự án sạch tại `C:\\Dev\\<app>` ngoài OneDrive/Downloads; gắn Git thật (`main` + `staging`) + `.gitignore` chặn `.env*`, `node_modules/`, `.venv/`.', 'Cất 100% API Key/PAT Token ngoài repo; tạo Hiến pháp `GEMINI.md` (<80 dòng) đồng bộ `AGENTS.md` và lắp Git Pre-commit Hook.'],
      P4: ['Thi công từng Phase nhỏ, tuân thủ YAGNI → KISS → DRY, gom thư mục Feature-Based, trần <=420 dòng/file.', 'Mọi giao diện bảo đảm 5 trạng thái UI (cấm báo xanh giả!), 0 `backdrop-filter`, ảnh WebP <=80KB mượt máy 2GB RAM.', 'Mọi thao tác ghi Sheets bọc `LockService` + `COL_MAP` + Idempotency; gọi LLM API ép Structured Output & kiểm `stop_reason`.'],
      P5: ['Xây Kim tự tháp Test (70% Unit Pytest/Vitest · 20% API · 10% E2E Playwright) + TDD khóa file test (chặn 5 mánh Test Xanh Giả).', 'Kiểm toán bảo mật OWASP Top 10:2025: 100% Auth Fail-Closed, 0 CORS `*`, 0 RLS `using (true)`, kiểm nguồn mọi thư viện mới.', 'Bật GitHub Actions CI + Branch Protection khóa nhánh `main`, cấm `--no-verify`.'],
      P6: ['Deploy bản khung lên Vercel ngay từ Tuần 1 (không để phút chót!); gắn đủ 4 thẻ SEO/OpenGraph gửi Zalo đẹp.', 'Chạy User Testing ngồi cạnh không nhắc bài -> Đóng băng tính năng (Feature Freeze) trước giờ G -> dùng Feature Flag để tắt nóng khi cần.'],
      P7: ['Hậu kỳ theo Debug 5 bước Bác sĩ + soi đủ 4 Camera An Ninh (Console · Network · Server/GAS Log · DB/Sheets thật).', 'Cấm 5 chiêu "đặt xô hứng nước" (nuốt lỗi `catch`, tắt Auth, xóa test). Quá 3 lần sửa lỗi -> `git restore` + mở phiên mới.', 'Khóa Zero-Recurrence 4 chốt: Ghi `BUG_LEDGER.md` -> Khắc luật `GEMINI.md` -> Thêm ca test -> Lưu Backup lạnh 3-2-1.'],
      P8: ['Chỉ Scale-Up lên Next.js + Supabase (`pgvector` RAG có phân quyền SQL) + Cloudflare R2 khi chạm ngưỡng tải thật (>500–1.000 người dùng).', 'Tách Monolith bằng Strangler Fig Pattern (bọc Smoke Test trước, tách dần từng file <=420L không gián đoạn).', 'Thương mại hóa Việt Nam bằng SePay + VietQR (6 chốt Webhook xác minh + khớp số tiền + Idempotent) hoặc Polar quốc tế + bảng giá có trần Token AI.']
    },
    antigravity: {
      P1: ['Dùng đúng 3 tầng Google AI Pro: Tầng 1 (Gemini Pro Chat / Deep Research / NotebookLM) chốt bài toán -> Tầng 2 (AI Studio) test model -> Tầng 3 (Antigravity) thi công.', 'Giữ laptop 12GB RAM mượt: kỷ luật TUYỆT ĐỐI `1 Cửa sổ Antigravity = 1 App duy nhất`, bật Chrome Memory Saver, đóng Terminal thừa bằng `Ctrl+C`.'],
      P2: ['Tổ chức Context Engineering 3 tầng: Nội quy tường dán (`GEMINI.md` <80L) · Hồ sơ `docs/{prd,plan,design}.md` (chỉ nhắc tên trong `GEMINI.md`, không `@import` tràn lan!) · Sổ giao ca `docs/progress.md`.', 'Mọi lệnh giao Antigravity áp dụng Công thức 6 thành phần + 2 chốt riêng Agent: "Thế nào là xong" & "Giới hạn danh sách file được sửa".'],
      P3: ['Đặt `GEMINI.md` đồng bộ `AGENTS.md` ở gốc repo (dùng câu hỏi vàng: "Xóa dòng này AI có làm sai không?" để tỉa rác).', 'Quy trình lặp lần thứ 3 đóng gói thành Agent Skill (`SKILL.md` + `scripts/` cho việc cứng + `references/`); bật tối đa 1–2 MCP nhẹ scope Project; lắp Pre-commit Hook chạy `qa_auditor`.'],
      P4: ['LUÔN mở **Plan Mode** để Antigravity nộp Plan Artifact chờ bạn comment duyệt TRƯỚC KHI đụng 1 dòng code.', 'Trỏ đích danh `@ten_file` tiết kiệm Token; soi từng dòng Diff Xanh/Đỏ trước khi Accept; bình xăng Context ~50% thì ghi `docs/progress.md` rồi mở phiên sạch.', 'Khi dùng Agent Manager chạy Multi-Agent: tối đa 2 luồng trên máy 12GB RAM, bắt buộc có Bảng File Ownership 0% file giao nhau & chốt `Status` 4 mức.'],
      P5: ['Yêu cầu Antigravity chạy 1 lệnh `check` duy nhất (`qa_auditor` + `pytest`/`vitest`) và dán nguyên kết quả thật trước khi báo xong.', 'Tận dụng **Trình duyệt tích hợp** của Antigravity: bắt Agent tự mở web ở 360px & PC, test ca đúng + ca sai rồi chụp ảnh nộp vào Artifact (không đăng nhập Gmail/Ngân hàng vào trình duyệt Agent!).', 'Xuất `git diff` sang 1 phiên Gemini Pro mới tinh chạy Review "Mắt thứ hai" (CHỈ ĐỌC KHÔNG SỬA).'],
      P6: ['Chạy Antigravity Workflow `/release-staging` kiểm QA 7 cổng -> Commit theo Conventional Commits (`feat:/fix:`) -> đẩy nhánh `staging`.', 'Mở Pull Request vào `main`, chờ GitHub Actions CI xanh 100% rồi chính BẠN là người bấm Merge (hoặc chạy `2_CAP_NHAT_1_CLICK.bat`).'],
      P7: ['Khi lỗi xuất hiện: thu thập đủ 4 Camera An Ninh -> đưa Antigravity bản Kể Bệnh 5 mục + lệnh "Đưa 3 giả thuyết gốc, CẤM sửa ngay".', 'Áp dụng **Luật 3 Lần Sửa**: vòng 3 chưa xong -> DỪNG NGAY, gõ `git restore .`, lưu `docs/debug-notes.md`, mở phiên sạch mới (Model Tier S+ Thinking).'],
      P8: ['Dùng Antigravity tách dần Monolith từng phase nhỏ có Smoke Test bọc ngoài và kiểm Diff nguyên vẹn hành vi.', 'Đợt 2 mở rộng 100 Sách & 1.000 Post VAM: chạy `INGEST_KIT/` (Pyramid Compiler V1.1 cô lập trong `_PYRAMID_FACTORY/`), dùng Groq sơ chế micro-chunk -> xoay vòng các Acc Gemini Pro tinh luyện từng Nhánh con -> `validate_raw_pack.py` -> đẩy JSON lên Drive (0 chạm Vercel!).']
    }
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function toCleanPlainText(md) {
    return String(md || '')
      .replace(/\r\n/g, '\n')
      .replace(/^###\s+(.+)$/gm, '   + $1')
      .replace(/^##\s+(.+)$/gm, '\n=== $1 ===')
      .replace(/^#\s+(.+)$/gm, '==================================================\n$1\n==================================================')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .replace(/\x60([^\x60]+)\x60/g, '$1')
      .replace(/→|➔|➜/g, '=>')
      .replace(/^\s*[-*]\s+/gm, '- ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function collectPhaseStats(st) {
    var phases = window.HV_PHASES || [], clusters = window.HV_MASTER_CLUSTERS || [];
    var notes = st.topicNotes || {}, ovs = st.promptOverrides || {}, items = st.items || [];
    return phases.map(function (p) {
      var cls = clusters.filter(function (c) { return c.phase === p.id; });
      var noteN = cls.filter(function (c) { return String(notes[c.id] || '').trim().length > 0; }).length;
      var prmN = Object.keys(ovs).filter(function (k) {
        var o = ovs[k]; return o && o.phase === p.id && (o.includeMaster || o.body);
      }).length;
      return { id: p.id, name: p.name, clusters: cls.length, notes: noteN, prompts: prmN };
    });
  }

  function compileMasterDoc(docType, st) {
    var isAgy = (docType === 'antigravity');
    var title = isAgy
      ? 'SỔ TAY THỰC CHIẾN GOOGLE ANTIGRAVITY FULL A–Z (CÁ NHÂN HÓA)'
      : 'QUY TRÌNH VIBE CODE FULL HOÀN HẢO A–Z (SOLO AI SYSTEMS ARCHITECT)';
    var now = new Date().toLocaleString('vi-VN');
    var phases = window.HV_PHASES || [], clusters = window.HV_MASTER_CLUSTERS || [];
    var notes = st.topicNotes || {}, ovs = st.promptOverrides || {}, items = st.items || [];
    var bp = PHASE_BLUEPRINT[isAgy ? 'antigravity' : 'vibe'] || {};

    var out = [
      '# ' + title,
      '- Ngày đúc tự động: ' + now + ' | Phiên bản Học Viện: v3.2.0',
      '- Hạ tầng chuẩn: Windows Laptop i5-8250U 12GB RAM / MX130 2GB · Điện thoại học sinh 2GB RAM · Hệ Google AI Pro + Antigravity + 4 App (S16, VAM, MedFlow, ELT).',
      ''
    ];

    phases.forEach(function (ph) {
      out.push('## ' + ph.name);
      var coreSteps = bp[ph.id] || [];
      if (coreSteps.length) {
        out.push('### 1. Quy trình chuẩn cốt lõi');
        coreSteps.forEach(function (s, i) { out.push((i + 1) + '. ' + s); });
      }

      var pClusters = clusters.filter(function (c) { return c.phase === ph.id; });
      if (ui.incMatrix && pClusters.length) {
        out.push('### 2. Luật đồng thuận & Điểm sáng từ các bộ sách (' + pClusters.length + ' Cụm)');
        pClusters.forEach(function (cl) {
          out.push('- **[' + cl.id + '] ' + cl.title + ':**');
          ((cl.matrix && cl.matrix.same) || []).slice(0, 2).forEach(function (s) { out.push('  - Đồng thuận => ' + s); });
          ((cl.matrix && cl.matrix.improve) || []).forEach(function (imp) {
            out.push('  - Improve => ' + imp.title + (imp.lockRule ? (' | Luật khóa: ' + imp.lockRule) : ''));
          });
        });
      }

      if (ui.incNotes) {
        var phNotes = [];
        pClusters.forEach(function (cl) {
          var cn = String(notes[cl.id] || '').trim();
          if (cn) phNotes.push('- **Sổ tay Cụm ' + cl.id + ':** ' + cn);
          (cl.items || []).forEach(function (lid) {
            var ln = st.progress && st.progress[lid] && String(st.progress[lid].note || '').trim();
            if (ln) phNotes.push('- **Ghi chú bài ' + lid + ':** ' + ln);
          });
        });
        if (phNotes.length) {
          out.push('### 3. Ghi chú thực chiến đã đúc kết của bạn');
          phNotes.forEach(function (x) { out.push(x); });
        }
      }

      if (ui.incPrompts) {
        var pPrms = Object.keys(ovs).map(function (pid) { return Object.assign({ pid: pid }, ovs[pid]); }).filter(function (o) {
          if (o.phase !== ph.id) return false;
          var matchDoc = (o.targetDoc === 'both') || (isAgy && o.targetDoc === 'antigravity') || (!isAgy && o.targetDoc === 'vibe');
          return matchDoc && (o.includeMaster || o.body);
        });
        if (pPrms.length) {
          out.push('### 4. Bộ Lệnh AI Master bạn đã tinh chỉnh cho Pha ' + ph.id);
          pPrms.forEach(function (pm) {
            out.push('- **[' + (pm.includeMaster ? 'MASTER' : 'DA CHINH') + '] ' + pm.title + '** (' + pm.pid + '):');
            out.push(pm.body);
            if (pm.note) out.push('  - Mẹo dùng: ' + pm.note);
          });
        }
      }
      out.push('');
    });

    if (ui.incRules) {
      var rules = items.filter(function (x) { return x.lockRule || x.kind === 'rule'; });
      if (rules.length) {
        out.push('## PHỤ LỤC A — BỘ LUẬT KHÓA CỨNG (GEMINI.md / AGENTS.md) TỪ KHO GOM (' + rules.length + ' luật)');
        rules.forEach(function (r, idx) {
          out.push((idx + 1) + '. [' + (r.apps || []).join(',') + '] ' + (r.lockRule || r.title));
        });
        out.push('');
      }
    }

    if (ui.incFomo && (st.verifyLog || []).length) {
      out.push('## PHỤ LỤC B — BỘ LỌC CHỐNG FOMO ĐÃ THẨM ĐỊNH (' + st.verifyLog.length + ' ca)');
      st.verifyLog.slice(0, 15).forEach(function (v) {
        out.push('- [' + (v.verdict || '?') + '] ' + (v.verdictTitle || String(v.idea || '').slice(0, 80)));
      });
    }

    return out.join('\n');
  }

  function buildNotebookLmExport(scopeKey, st) {
    var lines = [], title = '';
    if (scopeKey.indexOf('BOOK_') === 0) {
      var bid = scopeKey.replace('BOOK_', '');
      var bk = window.HVBooks.getBooks().find(function (b) { return b.id === bid; });
      if (!bk) return { title: 'NLM_EXPORT', text: '' };
      title = 'NLM_BOOK_' + bid + '_' + bk.shortTitle;
      lines.push('# NGUỒN NOTEBOOKLM — SÁCH: ' + bk.title, '- Cập nhật: ' + new Date().toLocaleString('vi-VN'), '');
      bk.chapters.forEach(function (ch) {
        lines.push('## ' + ch.code + ' — ' + ch.title);
        ch.items.forEach(function (it) {
          var d = window.HVBooks.getLessonData(it.id);
          lines.push('### ' + it.id + ' — ' + it.title);
          if (d && d.mantra) lines.push('Khẩu quyết: ' + d.mantra);
          if (d && Array.isArray(d.tldr)) d.tldr.forEach(function (x) { lines.push('- ' + x); });
          var un = st.progress && st.progress[it.id] && String(st.progress[it.id].note || '').trim();
          if (un) lines.push('Ghi chú cá nhân của tôi: ' + un);
          lines.push('');
        });
      });
    } else {
      var pl = (window.HV_MASTER_PILLARS || []).find(function (p) { return p.id === scopeKey; }) || { id: scopeKey, title: scopeKey, desc: '' };
      title = 'NLM_' + pl.id + '_' + pl.title.slice(0, 32);
      lines.push('# NGUỒN NOTEBOOKLM — MẢNG ' + pl.id + ': ' + pl.title, pl.desc, '- Cập nhật: ' + new Date().toLocaleString('vi-VN'), '');
      (window.HV_MASTER_CLUSTERS || []).filter(function (c) { return c.pillar === pl.id; }).forEach(function (cl) {
        lines.push('## Cụm ' + cl.id + ' — ' + cl.title + ' (Pha ' + cl.phase + ')');
        if (cl.matrix) {
          lines.push('ĐỒNG THUẬN ĐA SÁCH:');
          (cl.matrix.same || []).forEach(function (x) { lines.push('- ' + x); });
          lines.push('KHÁC BIỆT & BỔ KHUYẾT:');
          (cl.matrix.diff || []).forEach(function (x) { lines.push('- ' + x); });
          lines.push('ĐIỂM IMPROVE:');
          (cl.matrix.improve || []).forEach(function (imp) { lines.push('- ' + imp.title + ': ' + imp.detail); });
        }
        var cn = st.topicNotes && String(st.topicNotes[cl.id] || '').trim();
        if (cn) lines.push('SỔ TAY TỔNG KẾT CỦA TÔI: ' + cn);
        (cl.items || []).forEach(function (lid) {
          var d = window.HVBooks.getLessonData(lid), meta = window.HVBooks.findItemMeta(lid);
          lines.push('### [' + (meta ? meta.book.shortTitle : '') + '] ' + lid + ' — ' + (meta ? meta.item.title : lid));
          if (d && Array.isArray(d.tldr)) d.tldr.forEach(function (x) { lines.push('- ' + x); });
        });
        lines.push('');
      });
    }
    return { title: title, text: lines.join('\n') };
  }

  function downloadText(filename, content) {
    var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
  }

  function renderStudioView(st) {
    var stats = collectPhaseStats(st);
    var compiled = compileMasterDoc(ui.docType, st);
    var savedMeta = (st.masterDocs && st.masterDocs[ui.docType]) || {};
    var conn = window.HVSync.getConn();
    var v3Drv = conn.v3Drive || null;
    var books = window.HVBooks.getBooks(), pillars = window.HV_MASTER_PILLARS || [];

    var phaseStrip = '<div class="phase-grid">' + stats.map(function (s) {
      return '<div class="phase-pill"><b>' + esc(s.id) + '</b><small>' + s.clusters + ' cụm · ' + s.notes + ' note · ' + s.prompts + ' lệnh</small></div>';
    }).join('') + '</div>';

    var chkRow = '<div class="chip-row" style="margin:8px 0;">' +
      [['incMatrix', '⚖️ 24 Bảng So Sánh'], ['incNotes', '📝 Sổ Tay & Ghi Chú'], ['incPrompts', '⭐ Lệnh Đã Chỉnh'], ['incRules', '🔒 Luật GEMINI.md'], ['incFomo', '🛡️ Chống FOMO']].map(function (c) {
        return '<button type="button" class="chip ' + (ui[c[0]] ? 'active' : '') + '" data-act="pbToggleOpt" data-val="' + c[0] + '">' + c[1] + '</button>';
      }).join('') + '</div>';

    var studioCard = '<div class="card card-strong" style="border-color:var(--pri);">' +
      '<div class="card-hd"><div><h2 class="card-title">🏭 Xưởng Đúc 2 Bộ Quy Trình Master Full A–Z (0.1s · 0 Lỗi 429)</h2>' +
        '<div class="sub-txt">Tự động lắp ráp toàn bộ 8 Pha (P1→P8) từ kiến thức + Sổ tay Cụm + Lệnh ⭐ Master bạn đã tinh chỉnh.</div></div>' +
        (v3Drv && v3Drv.masterUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(v3Drv.masterUrl) + '" target="_blank" rel="noopener">📂 Thư Mục Master</a>' : '') +
      '</div>' +
      phaseStrip +
      '<div class="seg-bar" style="margin:8px 0;">' +
        '<button type="button" class="seg-btn ' + (ui.docType === 'vibe' ? 'active' : '') + '" data-act="pbSetDoc" data-val="vibe">📘 DOC 1: Quy Trình Vibe Code Full A–Z</button>' +
        '<button type="button" class="seg-btn ' + (ui.docType === 'antigravity' ? 'active' : '') + '" data-act="pbSetDoc" data-val="antigravity">🤖 DOC 2: Sổ Tay Antigravity Full A–Z</button>' +
      '</div>' +
      chkRow +
      '<div class="chip-row" style="margin-bottom:8px;">' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="pbCopyMd">📋 Copy Markdown (.md)</button>' +
        '<button type="button" class="btn btn-amb btn-sm" data-act="pbCopyPlain">📝 Copy Plain Text (=> Word)</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbDownloadMd">⬇️ Tải .md</button>' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="pbCopyRefine">✨ Copy Gói Tinh Luyện Gemini Pro</button>' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="pbSaveGDoc"' + (ui.busySave ? ' disabled' : '') + '>' + (ui.busySave ? '⏳ Đang tạo Google Doc...' : '📄 Tạo / Cập Nhật Google Doc Drive') + '</button>' +
        (savedMeta.docUrl ? '<a class="btn btn-ext btn-sm" href="' + esc(savedMeta.docUrl) + '" target="_blank" rel="noopener">🔗 Mở Google Doc Đã Đúc</a>' : '') +
      '</div>' +
      '<div class="sub-txt" style="margin-bottom:5px;">Xem trước bản đúc (' + compiled.length.toLocaleString('vi-VN') + ' ký tự' + (savedMeta.savedAt ? (' • Đã lưu Drive: ' + esc(savedMeta.savedAt)) : '') + '):</div>' +
      '<pre class="prompt-pre" id="pbPreviewPre" style="max-height:260px;overflow:auto;">' + esc(compiled) + '</pre>' +
      '<details style="margin-top:8px;font-size:13px;"><summary style="cursor:pointer;font-weight:800;color:var(--pur);">✨ Lưu Bản Đã Tinh Luyện Từ Gemini Pro Chat (Master v2.0)</summary>' +
        '<textarea class="ta" style="margin-top:6px;min-height:95px;" data-in="pbRefinedText" placeholder="Sau khi bấm Copy Gói Tinh Luyện gửi Gemini Pro Chat, dán bản hoàn hảo cuối cùng vào đây để lưu vào Drive...">' + esc(savedMeta.refinedText || '') + '</textarea>' +
        '<div class="chip-row" style="margin-top:6px;"><button type="button" class="btn btn-pur btn-sm" data-act="pbSaveRefinedGDoc">📄 Lưu Bản Tinh Luyện Này Thành Google Doc</button></div>' +
      '</details></div>';

    var nlmCard = '<div class="ext-card">' +
      '<div class="card-hd"><div><h3 class="card-title" style="color:var(--ext);">📓 Trạm Xuất &amp; Đồng Bộ Google Doc Cho NotebookLM (Sync 1 Chạm)</h3>' +
        '<div class="sub-txt">Ghi đè vào ĐÚNG 1 Google Doc cố định theo Mảng/Sách trong <code>XUAT_NOTEBOOKLM/</code> để bạn chỉ bấm Sync 1 chạm trong NotebookLM!</div></div>' +
        (v3Drv && v3Drv.nlmUrl ? '<a class="btn btn-sm btn-ext" href="' + esc(v3Drv.nlmUrl) + '" target="_blank" rel="noopener">📂 Thư Mục NLM</a>' : '') +
      '</div>' +
      '<div class="chip-row" style="margin:8px 0;">' +
        '<select class="sel" style="width:auto;max-width:100%;font-size:13px;font-weight:800;" data-chg="pbNlmScope">' +
          '<optgroup label="Theo 8 Mảng Chuyên Sâu (Khuyên dùng)">' +
            pillars.map(function (p) { return '<option value="' + esc(p.id) + '"' + (ui.nlmScope === p.id ? ' selected' : '') + '>' + esc(p.icon + ' ' + p.id + ' — ' + p.title) + '</option>'; }).join('') +
          '</optgroup><optgroup label="Theo Từng Cuốn Sách">' +
            books.map(function (b) { return '<option value="BOOK_' + esc(b.id) + '"' + (ui.nlmScope === ('BOOK_' + b.id) ? ' selected' : '') + '>' + esc(b.icon + ' Sách: ' + b.title) + '</option>'; }).join('') +
          '</optgroup></select>' +
        '<button type="button" class="btn btn-ext btn-sm" data-act="pbSyncNlmDoc"' + (ui.busyNlm ? ' disabled' : '') + '>' + (ui.busyNlm ? '⏳ Đang đồng bộ...' : '☁️ Đồng Bộ Google Doc Cho NotebookLM') + '</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbCopyNlm">📋 Copy</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbDownNlm">⬇️ Tải .txt</button>' +
      '</div>' +
      (savedMeta.lastNlmUrl ? '<div class="sub-txt">🔗 Google Doc NLM gần nhất: <a href="' + esc(savedMeta.lastNlmUrl) + '" target="_blank" rel="noopener"><b>Mở Google Doc</b></a></div>' : '') +
    '</div>';

    return studioCard + nlmCard;
  }

  async function saveDocToDrive(content, isRefined) {
    var st = window.HVSync.getState(), isAgy = ui.docType === 'antigravity';
    ui.busySave = true; window.HVApp.render();
    try {
      var title = isAgy ? 'HV_MASTER_02_SO_TAY_ANTIGRAVITY_FULL_AZ' : 'HV_MASTER_01_QUY_TRINH_VIBE_CODE_FULL_AZ';
      if (isRefined) title += '_PRO_REFINED';
      var res = await window.HVSync.apiPost({ action: 'v3SaveMasterDoc', docType: ui.docType, title: title, content: content }, 30000);
      if (res && res.ok) {
        st.masterDocs = st.masterDocs || {};
        st.masterDocs[ui.docType] = Object.assign({}, st.masterDocs[ui.docType] || {}, { docUrl: res.url, mdUrl: res.mdUrl || '', savedAt: new Date().toLocaleString('vi-VN') });
        window.HVSync.saveImmediate();
        window.HVApp.toast(res.warning ? ('⚠️ ' + res.warning) : '✅ Đã tạo/cập nhật Google Doc Master trên Drive!');
      } else {
        window.HVApp.toast('❌ ' + ((res && res.error) || 'Hãy chạy 4_NOI_CONG_DRIVE_V3.bat 1 lần để bật cổng Google Docs V3.2!'));
      }
    } finally {
      ui.busySave = false; window.HVApp.render();
    }
  }

  function handleAction(act, el) {
    var st = window.HVSync.getState();
    if (act === 'pbSetDoc') { ui.docType = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'pbToggleOpt') { var k = el.getAttribute('data-val'); ui[k] = !ui[k]; window.HVApp.render(); return true; }
    if (act === 'pbCopyMd') { window.HVApp.copyText(compileMasterDoc(ui.docType, st), '📋 Đã copy bản Master Markdown (.md)!'); return true; }
    if (act === 'pbCopyPlain') { window.HVApp.copyText(toCleanPlainText(compileMasterDoc(ui.docType, st)), '📝 Đã copy bản Plain Text (=>) dán sạch vào MS Word!'); return true; }
    if (act === 'pbDownloadMd') {
      var fn = (ui.docType === 'antigravity' ? 'HV_MASTER_ANTIGRAVITY_AZ_' : 'HV_MASTER_VIBE_CODE_AZ_') + new Date().toISOString().slice(0, 10) + '.md';
      downloadText(fn, compileMasterDoc(ui.docType, st));
      window.HVApp.toast('⬇️ Đã tải file ' + fn); return true;
    }
    if (act === 'pbCopyRefine') {
      var raw = compileMasterDoc(ui.docType, st);
      var pack = 'VAI TRÒ: Kiến trúc sư trưởng & Biên tập viên quy trình thực chiến.\nNHIỆM VỤ: Tinh luyện bản Quy trình Master dưới đây thành phiên bản hoàn hảo v2.0 (mạch lạc, loại trùng lặp, giải quyết mâu thuẫn nếu có, giữ nguyên 100% 8 Pha P1..P8, 100% các câu lệnh AI, mã lỗi, quy tắc bảo mật và ghi chú cá nhân của tôi — TUYỆT ĐỐI KHÔNG CẮT BỎ CHI TIẾT KỸ THUẬT!).\n\n=== DỮ LIỆU ĐÚC TỪ HỌC VIỆN ===\n' + raw;
      window.HVApp.copyText(pack, '✨ Đã copy Gói Tinh Luyện! Dán sang Gemini Pro Chat để gọt bản 10/10 rồi dán lưu lại.');
      return true;
    }
    if (act === 'pbSaveGDoc') { saveDocToDrive(compileMasterDoc(ui.docType, st), false); return true; }
    if (act === 'pbSaveRefinedGDoc') {
      var rf = st.masterDocs && st.masterDocs[ui.docType] && String(st.masterDocs[ui.docType].refinedText || '').trim();
      if (!rf) { window.HVApp.toast('Hãy dán bản đã tinh luyện từ Gemini Pro vào ô trước!'); return true; }
      saveDocToDrive(rf, true); return true;
    }
    if (act === 'pbCopyNlm') {
      var exp = buildNotebookLmExport(ui.nlmScope, st);
      window.HVApp.copyText(exp.text, '📋 Đã copy nguồn NotebookLM (' + ui.nlmScope + ')!'); return true;
    }
    if (act === 'pbDownNlm') {
      var exp2 = buildNotebookLmExport(ui.nlmScope, st);
      downloadText(exp2.title.replace(/[^A-Za-z0-9_\-]/g, '_') + '.txt', exp2.text);
      window.HVApp.toast('⬇️ Đã tải file nguồn NotebookLM!'); return true;
    }
    if (act === 'pbSyncNlmDoc') {
      var exp3 = buildNotebookLmExport(ui.nlmScope, st);
      ui.busyNlm = true; window.HVApp.render();
      window.HVSync.apiPost({ action: 'v3ExportNotebookDoc', scopeKey: ui.nlmScope, title: exp3.title, content: exp3.text }, 30000).then(function (r) {
        if (r && r.ok) {
          st.masterDocs = st.masterDocs || {};
          st.masterDocs[ui.docType] = Object.assign({}, st.masterDocs[ui.docType] || {}, { lastNlmUrl: r.url });
          window.HVSync.saveImmediate();
          window.HVApp.toast(r.warning ? ('⚠️ ' + r.warning) : '✅ Đã cập nhật Google Doc! Vào NotebookLM bấm Sync 1 chạm.');
        } else window.HVApp.toast('❌ ' + ((r && r.error) || 'Hãy chạy 4_NOI_CONG_DRIVE_V3.bat để kích hoạt cổng Drive V3.2!'));
      }).finally(function () { ui.busyNlm = false; window.HVApp.render(); });
      return true;
    }
    if (act === 'openStudioWithNlm') {
      ui.nlmScope = el.getAttribute('data-val') || 'M01';
      window.HVViewsRoadmap.ui.sub = 'studio';
      window.HVApp.goTab('roadmap');
      return true;
    }
    return false;
  }

  function handleInput(k, el) {
    if (k === 'pbRefinedText') {
      var st = window.HVSync.getState();
      st.masterDocs = st.masterDocs || {};
      st.masterDocs[ui.docType] = Object.assign({}, st.masterDocs[ui.docType] || {}, { refinedText: el.value });
      window.HVSync.saveImmediate(); return true;
    }
    return false;
  }

  function handleChange(k, val) {
    if (k === 'pbNlmScope') { ui.nlmScope = val; window.HVApp.render(); return true; }
    return false;
  }

  return { ui: ui, renderStudioView: renderStudioView, compileMasterDoc: compileMasterDoc, toCleanPlainText: toCleanPlainText, handleAction: handleAction, handleInput: handleInput, handleChange: handleChange };
})();
