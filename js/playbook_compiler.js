/* FILE: js/playbook_compiler.js | DONG CO DUC 2 BO QUY TRINH MASTER A-Z (0.1s) + XUAT NLM / WORD (v3.3.0) */
window.HVPlaybookCompiler = (function () {
  var STACK_PROFILES = {
    web0d: {
      id: 'web0d', name: 'Web 0đ (HTML/CSS/JS + Vercel + GAS + Sheets/Drive)',
      rules: [
        'Frontend tĩnh siêu nhẹ Mobile 2GB RAM: 0 backdrop-filter, 0 build nặng, <= 420 dòng/tệp.',
        'Backend Google Apps Script: LockService + Idempotency Key + PropertiesService chỉ giữ bí mật/ID gốc (<2KB).',
        'Tách Tầng Nhẹ (localStorage <400KB) và Tầng Nặng (IndexedDB LRU + Drive JSON riêng).'
      ]
    },
    fullstack: {
      id: 'fullstack', name: 'Full-Stack Production (Next.js + Supabase + RLS + Sentry)',
      rules: [
        'TypeScript Strict + Zod validation ở 100% đầu vào API, parameterized queries tuyệt đối.',
        'Supabase Row Level Security (RLS) bắt buộc trên mọi bảng; Auth dùng Clerk/Supabase Auth (cấm tự code).',
        'Migration 2 bước Expand-Contract + PITR Backup + Playwright E2E chặn deploy lỗi trên CI.'
      ]
    },
    mobile: {
      id: 'mobile', name: 'Mobile App (Expo + React Native + NativeWind + Zustand)',
      rules: [
        'Tạo Visual Assets đồng nhất (Nano Banana/Gemini) trước khi dựng màn hình; tập trung import ảnh tại constants/images.ts.',
        'Khóa cứng AGENTS.md 12 mục, Prompt 4 phần (Anchor -> Task -> Constraints -> Reference).',
        'Test thiết bị thật (iOS/Android), kiểm tra mạng yếu/mất mạng và EAS Build trước khi nộp Store.'
      ]
    }
  };

  var PHASE_BLUEPRINT = {
    P1: {
      name: 'PHA 1 — KHỞI NGUỒN, PHẢN BIỆN & CHỌN HẠ TẦNG',
      vibe: 'Brainstorm phản biện ý tưởng, kiểm chứng nhu cầu thật, tách rạch ròi Việc Cứng (Code) vs AI, chọn Stack Profile & Model Tier (S+ -> C).',
      agy: 'Phân vai hệ Google: dùng Gemini Pro Chat / Deep Research / NotebookLM để chốt bài toán trước khi mở Google Antigravity IDE.'
    },
    P2: {
      name: 'PHA 2 — ĐẶC TẢ, THIẾT KẾ NGỮ CẢNH & KIẾN TRÚC',
      vibe: 'Viết PRD 1 trang (bắt buộc có mục Ngoài Phạm Vi), 1 Happy Path + >=3 Sad Path, sơ đồ Architecture Napkin 4 hộp & ranh giới Bounded Context.',
      agy: 'Context Engineering trong Antigravity: đặt sẵn docs/{prd,plan,design,progress}.md, nhắc tên file thay vì nhồi @import tràn lan, dùng Prompt 6 thành phần.'
    },
    P3: {
      name: 'PHA 3 — DỰNG MÓNG, MÔI TRƯỜNG & KHÓA LUẬT',
      vibe: 'Đặt dự án tại C:\\Dev\\ ngoài OneDrive, khởi tạo Git (main/staging), .gitignore thép, tách Secrets ngoài repo, chốt Hiến pháp GEMINI.md / AGENTS.md.',
      agy: 'Cài Antigravity siêu nhẹ laptop 12GB RAM (1 Workspace = 1 App), đặt GEMINI.md (<100 dòng), đóng gói SKILL.md 3 tầng và tối đa 1-2 MCP Read-Only.'
    },
    P4: {
      name: 'PHA 4 — THI CÔNG KHÉP KÍN TỪNG PHASE NHỎ',
      vibe: 'Chia Phase nhỏ (<=420 dòng/file, Feature-based, đủ 5 trạng thái UI cấm báo xanh giả), mỗi tính năng 1 vòng Prompt -> Test -> Commit.',
      agy: 'Kỷ luật điều khiển Antigravity: bật Plan Mode duyệt Artifact -> trỏ @file cụ thể -> soi từng dòng Diff Xanh/Đỏ -> Compact/bàn giao progress.md sau 30-40 lượt.'
    },
    P5: {
      name: 'PHA 5 — KIỂM ĐỊNH, BẢO MẬT & CHỐNG XANH GIẢ',
      vibe: 'Fail-Closed Auth trên Server, OWASP Top 10, thoát HTML esc() chống XSS, bộ test độc lập (QA đa cổng + Playwright E2E + WCAG 2.2 AA).',
      agy: 'Bắt Antigravity chạy 1 lệnh check QA + mở trình duyệt tích hợp kiểm tra 360px/PC -> mở phiên sạch Review chéo "Mắt Thứ Hai" (CHỈ ĐỌC KHÔNG SỬA).'
    },
    P6: {
      name: 'PHA 6 — ĐÓNG GÓI, DEPLOY STAGING & LAUNCH',
      vibe: 'Deploy bản khung sớm, Staging độc lập trước Live, Backup tự động trước mọi cập nhật, Feature Freeze trước giờ G, test Rollback 30 giây.',
      agy: 'Phát hành trong Antigravity: chạy Workflow kiểm định -> đẩy nhánh staging (hoặc 1-Click .bat giữ nguyên /exec) -> kiểm Health Check HTTP 200 -> Merge main.'
    },
    P7: {
      name: 'PHA 7 — HẬU KỲ, DEBUG BÁC SĨ & KHÓA LẶP ZERO-RECURRENCE',
      vibe: 'Observability hộp đen (che PII/Secret), Debug 5 bước + 4 Camera An Ninh, cấm vá kiểu đặt xô hứng nước, khóa lặp vĩnh viễn vào BUG_LEDGER.md.',
      agy: 'Xử lý sự cố trên Antigravity: lập Phiếu Lỗi 3 dòng -> Luật 3 Vòng (quá 3 lần sửa chưa dứt thì git restore/revert ngay + mở phiên sạch kèm docs/debug-notes.md).'
    },
    P8: {
      name: 'PHA 8 — SCALE-UP HẠ TẦNG, TÁCH MONOLITH & KIẾM TIỀN',
      vibe: 'Nhận diện 4 mốc rời Sheets lên DB thật, tách Monolith bằng Strangler Fig Pattern không gián đoạn, 6 chốt Webhook SePay/VietQR & trần chi phí AI.',
      agy: 'Dùng Antigravity tách dần module (bọc Smoke Test trước) + vận hành bộ INGEST_KIT/ xoay vòng nhiều Acc Gemini Pro mở rộng kho tri thức không lỗi 429.'
    }
  };

  function getEnabledBookSet(opts) {
    var set = {};
    var books = window.HVBooks ? window.HVBooks.getBooks() : [];
    var disabled = (opts && opts.disabledBooks) || {};
    books.forEach(function (b) { if (!disabled[b.id]) set[b.id] = b; });
    return set;
  }

  function collectMasterPromptsForPhase(phaseCode, docType, minTier, st) {
    var tierRank = { book: 1, staging: 2, steel: 3 };
    var minR = tierRank[minTier || 'book'] || 1;
    var out = [];
    var ovMap = (st && st.promptOverrides) || {};
    Object.keys(ovMap).forEach(function (pid) {
      var o = ovMap[pid];
      if (!o || o.deletedAt) return;
      if ((o.phase || 'P4') !== phaseCode) return;
      var md = o.masterDocs || 'none';
      if (md === 'none') return;
      if (docType === 'vibe' && md !== 'vibe' && md !== 'both') return;
      if (docType === 'agy' && md !== 'agy' && md !== 'both') return;
      if ((tierRank[o.verifyTier || 'book'] || 1) < minR) return;
      out.push({ pid: pid, title: o.title || pid, body: o.body || '', tier: o.verifyTier || 'book', isCustom: true });
    });
    return out;
  }

  function getSopFallbackForPhase(phaseCode, st) {
    var map = { P1: 'A', P2: 'B', P4: 'C', P5: 'D', P6: 'E', P8: 'F' };
    var code = map[phaseCode];
    if (!code || !window.HV_REGISTRY || !window.HV_REGISTRY.sopStages) return null;
    var s = window.HV_REGISTRY.sopStages.find(function (x) { return x.code === code; });
    if (!s) return null;
    var res = window.HVPromptWorkshop.resolvePrompt('SOP_' + code, s.prompt, 'Lệnh SOP GĐ ' + code + ' — ' + s.name, phaseCode, st);
    return { pid: 'SOP_' + code, title: res.title, body: res.body, tier: res.verifyTier, isCustom: res.isEdited };
  }

  function compilePlaybook(opts, st) {
    var docType = (opts && opts.docType) || 'vibe'; // 'vibe' | 'agy'
    var detailMode = (opts && opts.detailMode) || 'compact'; // 'compact' | 'full'
    var stackId = (opts && opts.stackId) || 'web0d';
    var minTier = (opts && opts.minTier) || 'book';
    var stack = STACK_PROFILES[stackId] || STACK_PROFILES.web0d;
    var bookSet = getEnabledBookSet(opts);
    var clusters = window.HV_CLUSTERS || [];
    var mxAll = window.HV_CLUSTER_MATRIX || {};
    var cNotes = (st && st.clusterNotes) || {};
    var items = (st && st.items) || [];

    var docTitle = docType === 'agy'
      ? 'SỔ TAY GOOGLE ANTIGRAVITY FULL A–Z (TỪ BRAINSTORM ĐẾN LAUNCH & HẬU KỲ)'
      : 'QUY TRÌNH VIBE CODE FULL A–Z (TỪ Ý TƯỞNG ĐẾN PRODUCTION & SCALE-UP)';

    var lines = [
      '# ' + docTitle,
      '- **Ngày đúc:** ' + new Date().toLocaleString('vi-VN') + ' | **Phiên bản App:** v' + ((window.HV_DATA && window.HV_DATA.version) || '3.3.0'),
      '- **Hồ sơ công nghệ (Stack Profile):** ' + stack.name,
      '- **Chế độ xuất:** ' + (detailMode === 'full' ? 'Bản Đầy Đủ (Kèm Xương Cứng & Phụ Lục Lệnh)' : 'Bản Thực Chiến Gọn (Ưu tiên Hành Động & Luật Thép)'),
      '- **Nguồn sách đang nạp (' + Object.keys(bookSet).length + '):** ' + Object.keys(bookSet).map(function (k) { return bookSet[k].title; }).join(' · '),
      '',
      '## NGUYÊN TẮC HẠ TẦNG KHÓA CỨNG CHO HỒ SƠ ĐÃ CHỌN'
    ];
    stack.rules.forEach(function (r, idx) { lines.push((idx + 1) + '. ' + r); });

    // Locked hard rules from Kho Gom (kind === 'rule')
    var userRules = items.filter(function (x) { return x.kind === 'rule'; });
    if (userRules.length) {
      lines.push('', '## LUẬT THÉP CÁ NHÂN ĐÃ KHÓA TRONG KHO GOM (' + userRules.length + ')');
      userRules.slice(0, 12).forEach(function (ur) {
        lines.push('- **[' + (ur.impact || 'P0') + ']** ' + ur.title + (ur.lockRule ? (' => ' + ur.lockRule) : (ur.detail ? (' => ' + ur.detail) : '')));
      });
    }

    var stats = { phases: 8, notesUsed: 0, customPromptsUsed: 0, clustersUsed: 0, conflictsFlagged: 0 };
    var phaseOrder = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'];

    phaseOrder.forEach(function (pCode) {
      var bp = PHASE_BLUEPRINT[pCode];
      var pClusters = clusters.filter(function (c) { return c.phase === pCode; });
      lines.push('', '---', '## ' + bp.name, '> **Trọng tâm:** ' + (docType === 'agy' ? bp.agy : bp.vibe));

      pClusters.forEach(function (cl) {
        stats.clustersUsed++;
        var clItems = window.HVBooks.getClusterItems(cl.id).filter(function (it) { return Boolean(bookSet[it.bookId]); });
        var noteObj = cNotes[cl.id] && !cNotes[cl.id].deletedAt && String(cNotes[cl.id].text || '').trim() ? cNotes[cl.id] : null;
        var mx = (st.matrixOverlay && st.matrixOverlay[cl.id] && !st.matrixOverlay[cl.id].deletedAt) || mxAll[cl.id] || null;

        lines.push('', '### ' + cl.id + ' — ' + cl.title);
        if (noteObj) {
          stats.notesUsed++;
          lines.push('**📝 Đúc kết cá nhân (Ưu tiên #1):** ' + noteObj.text.replace(/\n+/g, ' | '));
        }
        if (mx) {
          if (mx.same && mx.same.length) {
            lines.push('**🟢 Luật cứng đồng thuận:**');
            mx.same.forEach(function (s) { lines.push('- ' + s); });
          }
          if (mx.diff && mx.diff.length) {
            stats.conflictsFlagged++;
            lines.push('**🟠 Đánh đổi / Khác nhau [⚠️ Chốt theo hoàn cảnh]:**');
            mx.diff.forEach(function (d) { lines.push('- ' + d); });
          }
          if (mx.improve && mx.improve.title) {
            lines.push('**💎 Điểm sáng Improve:** ' + mx.improve.title + ' => ' + mx.improve.detail + (mx.improve.lockRule ? (' (Khóa: ' + mx.improve.lockRule + ')') : ''));
          }
        }
        if (detailMode === 'full' && clItems.length) {
          var hardFacts = [], checks = [];
          clItems.slice(0, 6).forEach(function (it) {
            var uData = window.HVBooks.getLessonData(it.id);
            if (!uData) return;
            if (uData.mantra) lines.push('- *[' + it.bookShort + ' · ' + it.id + ']:* ' + uData.mantra);
            if (Array.isArray(uData.hardFacts)) hardFacts = hardFacts.concat(uData.hardFacts.slice(0, 2));
            if (Array.isArray(uData.checklist30s)) checks = checks.concat(uData.checklist30s.slice(0, 2));
          });
          if (hardFacts.length) {
            lines.push('**🧱 Xương cứng nguyên văn:**');
            hardFacts.slice(0, 5).forEach(function (hf) { lines.push('- `' + hf + '`'); });
          }
          if (checks.length) {
            lines.push('**✅ Checklist nhanh:**');
            checks.slice(0, 4).forEach(function (ck) { lines.push('- [ ] ' + ck); });
          }
        }
      });

      // Prompts for this Phase (Master overrides first, else SOP fallback)
      var prms = collectMasterPromptsForPhase(pCode, docType, minTier, st);
      stats.customPromptsUsed += prms.length;
      if (!prms.length) {
        var fb = getSopFallbackForPhase(pCode, st);
        if (fb) prms.push(fb);
      }
      if (prms.length) {
        lines.push('', '### ⚔️ Lệnh Thực Thi Chuẩn Cho ' + pCode);
        prms.slice(0, detailMode === 'full' ? 6 : 2).forEach(function (pm) {
          lines.push('**' + pm.title + ' (' + pm.pid + '):**', '```text', pm.body, '```');
        });
      }
    });

    var md = lines.join('\n');
    return { title: docTitle, docType: docType, markdown: md, plainText: toCleanPlainText(md), stats: stats };
  }

  function toCleanPlainText(md) {
    var s = String(md || '');
    s = s.replace(/```[a-z]*\r?\n?/gi, '').replace(/```/g, '');
    s = s.replace(/^#{1,6}\s+/gm, '');
    s = s.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1');
    s = s.replace(/^>\s?/gm, '').replace(/^---+$/gm, '------------------------------------------------------------');
    s = s.replace(/→|➔|➜/g, '=>').replace(/↔/g, '<=>').replace(/•|·/g, '-');
    // Remove emojis & non-BMP symbols for 100% clean MS Word paste
    s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '');
    s = s.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n');
    return s.trim();
  }

  function toWordHtmlDoc(title, md) {
    var esc = window.HVViewsLearn.esc;
    var body = String(md || '').split('\n').map(function (ln) {
      if (/^#\s+/.test(ln)) return '<h1>' + esc(ln.replace(/^#\s+/, '')) + '</h1>';
      if (/^##\s+/.test(ln)) return '<h2>' + esc(ln.replace(/^##\s+/, '')) + '</h2>';
      if (/^###\s+/.test(ln)) return '<h3>' + esc(ln.replace(/^###\s+/, '')) + '</h3>';
      if (/^---+$/.test(ln)) return '<hr>';
      if (/^>\s?/.test(ln)) return '<blockquote>' + esc(ln.replace(/^>\s?/, '')) + '</blockquote>';
      if (/^-\s+/.test(ln)) return '<li>' + esc(ln.replace(/^-\s+/, '').replace(/\*\*/g, '')) + '</li>';
      if (!ln.trim()) return '<br>';
      return '<p>' + esc(ln.replace(/\*\*/g, '')) + '</p>';
    }).join('\n');
    return '\uFEFF<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + esc(title) + '</title>' +
      '<style>body{font-family:Arial,sans-serif;font-size:11pt;line-height:1.5;color:#111;max-width:820px;margin:20px auto;}' +
      'h1{color:#1d4ed8;border-bottom:2px solid #1d4ed8;padding-bottom:4px;}h2{color:#0f172a;background:#f1f5f9;padding:6px 10px;border-left:4px solid #1d4ed8;}' +
      'h3{color:#0d9488;margin-top:12px;}blockquote{background:#fffbeb;border-left:4px solid #d97706;padding:6px 10px;margin:6px 0;}' +
      'li{margin:3px 0;}</style></head><body>' + body + '</body></html>';
  }

  function buildProRefinePrompt(compiled, half) {
    var md = compiled.markdown;
    var splitMark = '## PHA 5';
    var idx = md.indexOf(splitMark);
    var slice = (half === 'H1' && idx !== -1) ? md.slice(0, idx) : ((half === 'H2' && idx !== -1) ? md.slice(idx) : md);
    var rangeLbl = half === 'H1' ? 'NỬA 1 (PHA 1 -> PHA 4)' : 'NỬA 2 (PHA 5 -> PHA 8)';
    return 'TINH LUYỆN CẨM NANG MASTER (' + rangeLbl + ') — DÙNG MODEL GEMINI PRO (NEON CAO)\n' +
      'Vai trò: Kiến Trúc Sư Phần Mềm Senior (20 năm kinh nghiệm) + Biên Tập Viên Quy Trình Thực Chiến.\n' +
      'NHIỆM VỤ: Gọt giũa bản nháp cơ học dưới đây thành bản xuất bản 10/10 theo đúng 4 luật cứng:\n' +
      '1) GIỮ 100% Luật Thép, Sổ Tay Cá Nhân, Lệnh mẫu, thông số kỹ thuật và Checklist — CẤM tóm lược làm mất ý.\n' +
      '2) Khử hoàn toàn câu trùng lặp giữa các cuốn sách.\n' +
      '3) Tại mọi chỗ có [⚠️ Chốt theo hoàn cảnh], áp dụng Tháp Chân Lý (ưu tiên chuẩn 2026-2027, laptop 12GB RAM, Mobile 2GB RAM) lập bảng 2 cột "Khi nào chọn A vs Khi nào chọn B".\n' +
      '4) Giữ nguyên cấu trúc tiêu đề ## PHA ... và ### M0x.y để dễ ghép 2 nửa lại thành bản Master v2.0.\n\n' +
      '=== BẢN NHÁP ' + rangeLbl + ' ===\n' + slice;
  }

  function buildNotebookLmExport(targetType, targetId, st) {
    var lines = [], title = '';
    if (targetType === 'pillar') {
      var tp = (window.HV_TOPICS || []).find(function (t) { return t.id === targetId; }) || { id: targetId, title: targetId, desc: '' };
      title = 'NOTEBOOKLM_' + tp.id;
      lines.push('# NGUỒN SẠCH CHO NOTEBOOKLM — ' + tp.title, tp.desc, 'Ngày xuất: ' + new Date().toLocaleDateString('vi-VN'), '');
      var cls = (window.HV_CLUSTERS || []).filter(function (c) { return c.pillarId === tp.id; });
      cls.forEach(function (cl) {
        lines.push('==================================================', '## CỤM ' + cl.id + ' — ' + cl.title + ' (' + cl.phase + ')');
        var note = st.clusterNotes && st.clusterNotes[cl.id] && !st.clusterNotes[cl.id].deletedAt ? st.clusterNotes[cl.id].text : '';
        if (note) lines.push('GHI CHÚ CÁ NHÂN:\n' + note, '');
        var mx = window.HV_CLUSTER_MATRIX && window.HV_CLUSTER_MATRIX[cl.id];
        if (mx) {
          lines.push('SO SÁNH ĐA SÁCH:', '- Giống nhau: ' + (mx.same || []).join(' ; '), '- Khác nhau: ' + (mx.diff || []).join(' ; '));
          if (mx.improve) lines.push('- Improve: ' + mx.improve.title + ' => ' + mx.improve.detail);
          lines.push('');
        }
        window.HVBooks.getClusterItems(cl.id).forEach(function (it) {
          var u = window.HVBooks.getLessonData(it.id);
          lines.push('### [' + it.bookShort + '] ' + it.id + ' — ' + it.title);
          if (u) {
            if (u.mantra) lines.push('Mantra: ' + u.mantra);
            if (u.tldr) lines.push('Tóm tắt:\n- ' + u.tldr.join('\n- '));
            if (u.eli6) lines.push('Giải thích gốc:\n' + u.eli6);
            if (u.sections) u.sections.forEach(function (sc) { lines.push(sc.heading + ':\n' + sc.body); });
            if (u.hardFacts) lines.push('Xương cứng:\n- ' + u.hardFacts.join('\n- '));
          }
          lines.push('');
        });
      });
    } else {
      var bk = window.HVBooks.getBooks().find(function (b) { return b.id === targetId; });
      if (!bk) return { title: 'NOTEBOOKLM_EMPTY', text: 'Không tìm thấy sách.' };
      title = 'NOTEBOOKLM_BOOK_' + bk.id;
      lines.push('# NGUỒN SẠCH CHO NOTEBOOKLM — SÁCH: ' + bk.title, bk.sub, '');
      bk.chapters.forEach(function (ch) {
        lines.push('==================================================', '## ' + ch.code + ' — ' + ch.title);
        ch.items.forEach(function (it) {
          var u = window.HVBooks.getLessonData(it.id);
          lines.push('### ' + it.id + ' — ' + it.title);
          if (u) {
            if (u.mantra) lines.push('Mantra: ' + u.mantra);
            if (u.tldr) lines.push('- ' + u.tldr.join('\n- '));
            if (u.eli6) lines.push(u.eli6);
            if (u.sections) u.sections.forEach(function (sc) { lines.push(sc.heading + ':\n' + sc.body); });
            if (u.hardFacts) lines.push('Xương cứng:\n- ' + u.hardFacts.join('\n- '));
            if (u.checklist30s) lines.push('Checklist 30s:\n- ' + u.checklist30s.join('\n- '));
          }
          lines.push('');
        });
      });
    }
    return { title: title, text: toCleanPlainText(lines.join('\n')) };
  }

  return {
    STACK_PROFILES: STACK_PROFILES, compilePlaybook: compilePlaybook,
    toCleanPlainText: toCleanPlainText, toWordHtmlDoc: toWordHtmlDoc,
    buildProRefinePrompt: buildProRefinePrompt, buildNotebookLmExport: buildNotebookLmExport
  };
})();
