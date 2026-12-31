/* FILE: js/views_learn.js | TAB 2 (PHONG HOC DA SACH + 7 MANG) & TAB 3 (TU DIEN 76 + KHO LENH 48) */
window.HVViewsLearn = (function () {
  var ui = {
    tab3Sub: 'dict', dictQ: '', dictGrp: 'ALL', dictSrc: 'ALL',
    prmQ: '', prmTier: 'ALL', prmStage: 'ALL', prmTag: 'ALL', prmApp: 'ALL', prmSrc: 'ALL',
    quizPicked: {}
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function findUnitMeta(uid) {
    var m = window.HVBooks && window.HVBooks.findItemMeta(uid);
    if (m) return { isExt: m.item.isExt, tier: m.chapter, unit: m.item, book: m.book, prevId: m.prevId, nextId: m.nextId };
    return { isExt: false, tier: { id: 'T0', code: 'T0' }, unit: { id: uid, title: uid, apps: [], terms: [] }, prevId: '', nextId: '' };
  }

  function renderAppTags(appIds) {
    return (appIds || []).map(function (id) { return '<span class="app-tag app-' + esc(id) + '">' + esc(id) + '</span>'; }).join(' ');
  }

  function renderTierBadge(tierCode) {
    return '<span class="tier-badge ' + (tierCode === 'S+' ? 'tier-Sp' : ('tier-' + tierCode)) + '">Tier ' + esc(tierCode) + '</span>';
  }

  function renderOutcomeButtons(pid, curTag) {
    return [['core', '📌 Tủ'], ['good', '🔥 Đã Test Ngon'], ['fix', '⚠️ Cần Chỉnh']].map(function (d) {
      return '<button type="button" class="chip ' + (curTag === d[0] ? 'active' : '') + '" data-act="tagPrompt" data-pid="' + esc(pid) + '" data-tag="' + d[0] + '">' + d[1] + '</button>';
    }).join('');
  }

  function renderTopicPills(topicIds) {
    return (topicIds || []).map(function (tid) {
      var tp = (window.HV_TOPICS || []).find(function (x) { return x.id === tid; });
      var lbl = tp ? (tp.icon + ' ' + tp.id) : tid;
      return '<button type="button" class="chip" style="border-color:' + esc((tp && tp.color) || '#64748b') + ';" data-act="jumpTopic" data-val="' + esc(tid) + '" title="Xem tất cả bài thuộc mảng này">' + esc(lbl) + '</button>';
    }).join('');
  }

  function renderTab1(st) {
    return window.HVViewsRoadmap.renderTab1(st);
  }

  function renderTab2(st) {
    var uid = st.lastUnitId || 'U0.1.1';
    var meta = window.HVBooks.findItemMeta(uid);
    if (!meta) return '<div class="card">Không tìm thấy bài học ' + esc(uid) + '.</div>';
    if (meta.item.isExt && window.HVViewsExt36) {
      return window.HVViewsExt36.renderExtLessonPage(uid, st, meta);
    }

    var u = meta.item, ch = meta.chapter, prog = st.progress[uid] || {};
    var loaded = window.HVBooks.getLessonData(uid), overlay = st.knowledgeOverlay && st.knowledgeOverlay[uid];
    var head = '<div class="card card-strong"><div class="card-hd">' +
      '<div><span class="badge b-pri">📘 ' + esc(ch.code) + '</span> <b style="font-size:16px;">' + esc(u.id) + ' — ' + esc(u.title) + '</b></div>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'done' ? 'btn-grn' : '') + '" data-act="markUnit" data-id="' + esc(uid) + '" data-st="done">✅ Đã Hiểu</button>' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'fuzzy' ? 'btn-amb' : '') + '" data-act="markUnit" data-id="' + esc(uid) + '" data-st="fuzzy">⚠️ Lơ Mơ</button>' +
        '<button type="button" class="btn btn-sm btn-pur" data-act="openVerifyModal" data-topic="' + esc(u.id + ' ' + u.title) + '" data-uid="' + esc(uid) + '">🔬 Thẩm Định</button>' +
      '</div></div>' +
      '<div class="chip-row" style="margin-top:6px;">' + renderTopicPills(u.topics) + renderAppTags(u.apps) +
      (u.terms || []).map(function (tm) { return '<span class="term-link" data-act="openTermPopup" data-term="' + esc(tm) + '">📖 ' + esc(tm) + '</span>'; }).join('') + '</div></div>';

    var sideHtml = window.HVViewsExt36 ? window.HVViewsExt36.renderCoreSideBySide(uid) : '';
    var bodyHtml = loaded ? renderLoadedUnitBody(uid, loaded, st) : '<div class="card">Chưa có nội dung bài này.</div>';
    var ovHtml = overlay ? ('<div class="eli6-box"><div class="card-hd"><b>✨ Kiến Thức Đã Nâng Cấp Của Bạn (' + esc(overlay.updatedAt || '') + ')</b><div class="chip-row">' +
      (overlay.history && overlay.history.length ? '<button type="button" class="btn btn-sm" data-act="revertOverlay" data-uid="' + esc(uid) + '">↩️ Hoàn Tác (' + overlay.history.length + ')</button>' : '') +
      (overlay.driveFileUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(overlay.driveFileUrl) + '" target="_blank" rel="noopener">📂 Mở Drive</a>' : '') +
      '</div></div><div style="white-space:pre-wrap;font-size:13.5px;">' + esc(overlay.text || '') + '</div></div>') : '';

    var navFoot = '<div class="card"><div class="card-hd" style="margin:0;">' +
      (meta.prevId ? '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(meta.prevId) + '">◀ Bài Trước (' + esc(meta.prevId) + ')</button>' : '<span></span>') +
      '<button type="button" class="btn btn-sm" data-act="goTab" data-val="roadmap">📚 Về Tủ Sách</button>' +
      (meta.nextId ? '<button type="button" class="btn btn-pri btn-sm" data-act="openUnit" data-id="' + esc(meta.nextId) + '">Bài Tiếp (' + esc(meta.nextId) + ') ▶</button>' : '<span></span>') +
    '</div></div>';

    var noteHtml = '<div class="card"><div class="card-hd"><h3 class="card-title">📝 Ghi Chú Riêng Của Bạn (Auto-Save 0ms + Drive)</h3></div>' +
      '<textarea class="ta" data-in="unitNote" data-uid="' + esc(uid) + '" placeholder="Ghi lại ý bạn rút ra hoặc kết quả thực hành trên 4 App...">' + esc(prog.note || '') + '</textarea></div>';
    return head + ovHtml + sideHtml + bodyHtml + noteHtml + navFoot;
  }

  function renderCommonUnitExtras(uid, uData, st) {
    var html = '';
    if (Array.isArray(uData.prompts) && uData.prompts.length) {
      html += '<div class="card"><h3 class="card-title">⚔️ Lệnh AI Gợi Ý Chuẩn Kỹ Sư (Kèm Model Tier)</h3>' +
        uData.prompts.map(function (p, idx) {
          var pid = uid + '_P' + (idx + 1), meta = st.promptMeta[pid] || { tag: '', copies: 0 };
          var rP = window.HVWorkshop.resolve(pid, p.title, p.body, '');
          return '<div class="prompt-card"><div class="card-hd"><b>' + esc(rP.title) + '</b><div class="chip-row">' + renderTierBadge(p.tier || 'S+') + window.HVAuto.renderTierSelectHtml(p.tier || 'S+', '', '', st.modelTiers) + '</div></div>' +
            '<div class="prompt-pre" id="upre_' + esc(pid) + '">' + esc(rP.body) + '</div>' +
            '<div class="chip-row"><button type="button" class="btn btn-pri btn-sm" data-act="copyPromptId" data-pid="' + esc(pid) + '" data-src="upre_' + esc(pid) + '">📋 Copy' + (meta.copies ? ' (' + meta.copies + ')' : '') + '</button>' +
            window.HVWorkshop.renderBadgesAndEditBtn(pid, rP) + renderOutcomeButtons(pid, meta.tag) + '</div></div>';
        }).join('') + '</div>';
    }
    if (Array.isArray(uData.improves) && uData.improves.length) {
      html += uData.improves.map(function (imp, i) {
        var exists = (st.items || []).some(function (x) { return x.sourceRef === (uid + '_IMP_' + i); });
        return '<div class="improve-box"><div class="card-hd"><b>💡 THẺ IMPROVE ĐỂ DÀNH: ' + esc(imp.title) + '</b>' +
          '<button type="button" class="btn btn-sm ' + (exists ? 'btn-grn' : 'btn-amb') + '" data-act="pinUnitImprove" data-uid="' + esc(uid) + '" data-idx="' + i + '">' + (exists ? '✅ Đã lưu Kho Gom' : '📌 Lưu vào Kho Gom') + '</button></div>' +
          '<div class="chip-row" style="margin-bottom:6px;">' + renderAppTags(imp.apps) + '<span class="badge ' + (imp.impact === 'P0' ? 'b-err' : 'b-warn') + '">' + esc(imp.impact || 'P1') + '</span></div>' +
          '<div style="font-size:13.5px;">' + esc(imp.detail) + '</div>' +
          (imp.fileHint || imp.lockRule ? '<div class="sub-txt" style="margin-top:5px;">' + (imp.fileHint ? '<b>📁 File:</b> <code>' + esc(imp.fileHint) + '</code> • ' : '') + (imp.lockRule ? '<b>🔒 Luật khóa:</b> ' + esc(imp.lockRule) : '') + '</div>' : '') + '</div>';
      }).join('');
    }
    if (Array.isArray(uData.quiz) && uData.quiz.length) {
      html += '<div class="card"><h3 class="card-title">🧪 Kiểm Định Phản Xạ (Scenario Quiz)</h3>' +
        uData.quiz.map(function (q, qi) {
          var pk = ui.quizPicked[uid + '_' + qi];
          return '<div class="prompt-card"><b>Câu ' + (qi + 1) + ': ' + esc(q.q) + '</b><div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">' +
            (q.options || []).map(function (op, oi) {
              var cls = 'btn btn-sm' + (pk !== undefined ? (oi === q.ans ? ' btn-grn' : (oi === pk ? ' btn-red' : '')) : '');
              return '<button type="button" class="' + cls + '" style="justify-content:flex-start;text-align:left;white-space:normal;" data-act="pickQuiz" data-uid="' + esc(uid) + '" data-qi="' + qi + '" data-oi="' + oi + '">' + esc(op) + '</button>';
            }).join('') +
            (pk !== undefined ? '<div class="sub-txt" style="margin-top:5px;color:var(--grn);"><b>💡 Giải thích:</b> ' + esc(q.explain || '') + '</div>' : '') + '</div></div>';
        }).join('') + '</div>';
    }
    return html;
  }

  function renderLoadedUnitBody(uid, uData, st) {
    var html = '';
    if (Array.isArray(uData.tldr) && uData.tldr.length) {
      html += '<div class="card"><div class="card-hd"><h3 class="card-title">⚡ Tóm Tắt 30 Giây</h3>' +
        (uData.mantra ? '<span class="badge b-warn">🎯 ' + esc(uData.mantra) + '</span>' : '') + '</div>' +
        uData.tldr.map(function (ln) { return '<div style="font-size:13.5px;margin-bottom:3px;">• ' + esc(ln) + '</div>'; }).join('') + '</div>';
    }
    if (uData.eli6) html += '<div class="eli6-box"><h3 class="card-title" style="margin-bottom:6px;">🧒 Hiểu Gốc Kiểu Bé 6 Tuổi + Thuật Ngữ Chuẩn</h3><div style="white-space:pre-wrap;font-size:14px;">' + esc(uData.eli6) + '</div></div>';
    if (Array.isArray(uData.flow) && uData.flow.length) {
      html += '<div class="card"><h3 class="card-title">➡️ Sơ Đồ Chạy Thực Tế</h3><div class="flow-strip">' +
        uData.flow.map(function (s, i) { return '<span class="flow-step">' + (i + 1) + '. ' + esc(s) + '</span>' + (i < uData.flow.length - 1 ? '<span>→</span>' : ''); }).join('') + '</div></div>';
    }
    if (Array.isArray(uData.handsOn) && uData.handsOn.length) {
      html += '<div class="card card-strong"><div class="card-hd"><h3 class="card-title">🛠️ Cầm Tay Chỉ Việc Từng Bước (0% Cần Biết Code)</h3><span class="badge b-ok">Thực Hành Thật</span></div>' +
        uData.handsOn.map(function (hs, i) {
          return '<div class="field-pill" style="margin-bottom:6px;background:var(--surface);"><b>Bước ' + (i + 1) + ' — ' + esc(hs[0]) + ':</b> ' + esc(hs[1]) +
            (hs[2] ? '<div class="sub-txt" style="margin-top:3px;color:var(--grn);"><b>✓ Kiểm chứng Đạt:</b> ' + esc(hs[2]) + '</div>' : '') + '</div>';
        }).join('') + '</div>';
    }
    if (Array.isArray(uData.mythVsReality) && uData.mythVsReality.length) {
      html += '<div class="card"><h3 class="card-title">💥 Hiểu Nhầm Kinh Điển vs Sự Thật</h3>' +
        uData.mythVsReality.map(function (mr) { return '<div class="diff-2col" style="margin:6px 0;"><div class="diff-pane"><b>❌ Hiểu nhầm:</b> ' + esc(mr[0]) + '</div><div class="diff-pane is-new"><b>✅ Sự thật:</b> ' + esc(mr[1]) + '</div></div>'; }).join('') + '</div>';
    }
    if (Array.isArray(uData.mirror4Apps) && uData.mirror4Apps.length) {
      html += '<div class="card"><h3 class="card-title">🔍 Phòng Khám X-Ray: Soi Gương Lên 4 App Thật</h3><div class="grid-2">' +
        uData.mirror4Apps.map(function (m) {
          return '<div class="prompt-card" style="margin:0;"><div class="card-hd">' + renderAppTags([m.app]) +
            '<span class="badge ' + (m.good ? 'b-ok' : 'b-err') + '">' + (m.good ? '🟢 Tấm Gương Tốt' : '🔴 Bệnh Cần Nhớ') + '</span></div>' +
            '<div style="font-size:13px;white-space:pre-wrap;">' + esc(m.text) + '</div></div>';
        }).join('') + '</div></div>';
    }
    if (Array.isArray(uData.playbook5) && uData.playbook5.length) {
      html += '<div class="card"><h3 class="card-title">🧭 Quy Trình Đốc Công 5 Nhịp Áp Dụng Cho Bài Này</h3>' +
        uData.playbook5.map(function (step, i) { return '<div class="field-pill" style="margin-bottom:5px;"><b>Nhịp ' + (i + 1) + ' — ' + esc(step[0]) + ':</b> ' + esc(step[1]) + '</div>'; }).join('') + '</div>';
    }
    return html + renderCommonUnitExtras(uid, uData, st);
  }

  function renderTab3(st) {
    var seg = '<div class="seg-bar">' +
      '<button type="button" class="seg-btn ' + (ui.tab3Sub === 'dict' ? 'active' : '') + '" data-act="setT3Sub" data-val="dict">📚 Từ Điển Kép (' + (window.HV_DATA.dict || []).length + ')</button>' +
      '<button type="button" class="seg-btn ' + (ui.tab3Sub === 'prompts' ? 'active' : '') + '" data-act="setT3Sub" data-val="prompts">⚔️ Kho Vũ Khí Lệnh AI (' + ((window.HV_DATA.prompts || []).length + (st.customPrompts || []).length) + ')</button></div>';
    return seg + (ui.tab3Sub === 'prompts' ? renderPromptArsenal(st) : renderDictionary(st));
  }

  function renderDictionary(st) {
    var allD = window.HV_DATA.dict || [], q = window.HVAuto.stripVN(ui.dictQ);
    var cExt = allD.filter(function (x) { return x.source === 'ext36'; }).length, cCore = allD.length - cExt;
    var groups = [['ALL', 'Tất cả'], ['A', 'A. Hạ tầng'], ['B', 'B. Chỉ huy AI'], ['C', 'C. Bảo mật & Dữ liệu'], ['D', 'D. Double-Check'], ['E', 'E. Scale-Up']];
    var list = allD.filter(function (t) {
      if (ui.dictSrc === 'core' && t.source === 'ext36') return false;
      if (ui.dictSrc === 'ext36' && t.source !== 'ext36') return false;
      if (ui.dictGrp !== 'ALL' && t.group !== ui.dictGrp) return false;
      return !q || window.HVAuto.stripVN(t.name + ' ' + t.vn + ' ' + t.eli6 + ' ' + t.evidence).indexOf(q) !== -1;
    });
    var bar = '<div class="card"><input type="search" class="inp" data-in="dictQ" value="' + esc(ui.dictQ) + '" placeholder="🔍 Tìm ' + allD.length + ' thuật ngữ không dấu (VD: rag, mcp, skill, hooks, sepay, monolith)...">' +
      window.HVViewsExt36.renderSourceBar(ui.dictSrc, 'setDictSrc', allD.length, cCore, cExt) +
      '<div class="chip-row" style="margin-top:6px;">' + groups.map(function (g) {
        return '<button type="button" class="chip ' + (ui.dictGrp === g[0] ? 'active' : '') + '" data-act="setDictGrp" data-val="' + g[0] + '">' + g[1] + '</button>';
      }).join('') + '</div></div>';
    var cards = list.map(function (t) {
      var isExt = t.source === 'ext36';
      return '<div class="' + (isExt ? 'ext-card' : 'card') + '"><div class="card-hd"><div>' +
        (isExt ? '<span class="badge b-ext">💎 ' + esc(t.refFile || 'Khóa 36F') + '</span> ' : '<span class="badge b-pri">📘 Lõi</span> ') +
        '<b style="font-size:15.5px;">' + esc(t.name) + '</b> <span class="sub-txt">(' + esc(t.vn) + ')</span></div>' +
        '<div class="chip-row">' + renderAppTags(t.apps) + '</div></div>' +
        '<div class="' + (isExt ? 'ext-box' : 'eli6-box') + '" style="margin:6px 0;"><b>🧒 Hiểu kiểu 6 tuổi:</b> ' + esc(t.eli6) + '</div>' +
        '<div style="font-size:13.5px;margin-bottom:5px;"><b>📌 Nói thẳng:</b> ' + esc(t.plain) + '</div>' +
        '<div style="font-size:13.5px;margin-bottom:7px;"><b>🔍 Áp dụng vào 4 App &amp; Hệ Google:</b> ' + esc(t.evidence) + '</div>' +
        '<div class="prompt-card"><div class="card-hd"><b>⚔️ Câu lệnh mẫu dùng từ khóa này</b>' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="copyPromptId" data-pid="DICT_' + esc(t.id) + '" data-src="dictCmd_' + esc(t.id) + '">📋 Copy</button></div>' +
        '<div class="prompt-pre" id="dictCmd_' + esc(t.id) + '">' + esc(t.promptCmd) + '</div></div></div>';
    }).join('') || '<div class="card">Không tìm thấy thuật ngữ phù hợp.</div>';
    return bar + cards;
  }

  function renderPromptArsenal(st) {
    var all = (window.HV_DATA.prompts || []).concat(st.customPrompts || []), q = window.HVAuto.stripVN(ui.prmQ), apps = window.HVAuto.getAllApps(st.customApps);
    var cExt = all.filter(function (x) { return x.source === 'ext36'; }).length, cCore = all.length - cExt;
    var filtered = all.filter(function (p) {
      var meta = st.promptMeta[p.id] || {};
      if (ui.prmSrc === 'core' && p.source === 'ext36') return false;
      if (ui.prmSrc === 'ext36' && p.source !== 'ext36') return false;
      if (ui.prmTier !== 'ALL' && p.tier !== ui.prmTier) return false;
      if (ui.prmStage !== 'ALL' && p.stage !== ui.prmStage) return false;
      if (ui.prmTag === 'master' && !(st.promptOverrides && st.promptOverrides[p.id] && st.promptOverrides[p.id].includeMaster)) return false;
      else if (ui.prmTag !== 'ALL' && ui.prmTag !== 'master' && meta.tag !== ui.prmTag) return false;
      if (ui.prmApp !== 'ALL' && (p.apps || []).indexOf(ui.prmApp) === -1) return false;
      return !q || window.HVAuto.stripVN(p.title + ' ' + p.body + ' ' + (p.terms || []).join(' ')).indexOf(q) !== -1;
    }).sort(function (a, b) { return ((st.promptMeta[b.id] || {}).copies || 0) - ((st.promptMeta[a.id] || {}).copies || 0); });

    var bar = '<div class="card"><div class="card-hd"><h3 class="card-title">⚔️ Kho Vũ Khí Lệnh AI (' + all.length + ' lệnh)</h3>' +
      '<button type="button" class="btn btn-amb btn-sm" data-act="openAddPrompt">+ Thêm Lệnh Riêng</button></div>' +
      '<input type="search" class="inp" data-in="prmQ" value="' + esc(ui.prmQ) + '" placeholder="🔍 Tìm lệnh theo từ khóa kỹ thuật hoặc mục đích...">' +
      window.HVViewsExt36.renderSourceBar(ui.prmSrc, 'setPrmSrc', all.length, cCore, cExt) +
      '<div class="chip-row" style="margin-top:6px;">' +
        ['ALL', 'S+', 'S', 'A', 'B', 'C'].map(function (t) { return '<button type="button" class="chip ' + (ui.prmTier === t ? 'active' : '') + '" data-act="setPrmTier" data-val="' + t + '">' + (t === 'ALL' ? 'Mọi Tier' : 'Tier ' + t) + '</button>'; }).join('') +
        [['ALL', 'Mọi trạng thái'], ['master', '⭐ Master'], ['core', '📌 Tủ'], ['good', '🔥 Ngon'], ['fix', '⚠️ Chỉnh']].map(function (tg) { return '<button type="button" class="chip ' + (ui.prmTag === tg[0] ? 'active' : '') + '" data-act="setPrmTag" data-val="' + tg[0] + '">' + tg[1] + '</button>'; }).join('') +
      '</div><div class="chip-row" style="margin-top:6px;">' +
        '<button type="button" class="chip ' + (ui.prmApp === 'ALL' ? 'active' : '') + '" data-act="setPrmAppFilt" data-val="ALL">Mọi App</button>' +
        apps.map(function (a) { return '<button type="button" class="chip ' + (ui.prmApp === a.id ? 'active' : '') + '" data-act="setPrmAppFilt" data-val="' + esc(a.id) + '">' + esc(a.id) + '</button>'; }).join('') +
      '</div></div>';

    var cards = filtered.map(function (p) {
      var isExt = p.source === 'ext36', meta = st.promptMeta[p.id] || { tag: '', copies: 0 };
      var defApp = (window.HVViewsRoadmap && window.HVViewsRoadmap.ui.selectedAppForPrm) || 'S16';
      var filled = String(p.body || '').replace(/\{\{APP\}\}/g, ui.prmApp === 'ALL' ? defApp : ui.prmApp);
      var rP = window.HVWorkshop.resolve(p.id, p.title, filled, p.stage);
      return '<div class="' + (isExt ? 'ext-card' : 'card') + '"><div class="card-hd"><div>' +
        (isExt ? '<span class="badge b-ext">💎 ' + esc(p.refFile || 'Khóa 36F') + '</span> ' : '<span class="badge b-pri">📘 Lõi</span> ') +
        '<b>' + esc(rP.title) + '</b> <span class="badge b-pri">GĐ ' + esc(p.stage || '-') + '</span></div>' +
        '<div class="chip-row">' + renderTierBadge(p.tier || 'S+') + window.HVAuto.renderTierSelectHtml(p.tier || 'S+', '', '', st.modelTiers) + '</div></div>' +
        '<div class="chip-row" style="margin-bottom:6px;">' + renderAppTags(p.apps) + '</div>' +
        '<div class="prompt-pre" id="ars_' + esc(p.id) + '">' + esc(rP.body) + '</div>' +
        '<div class="chip-row"><button type="button" class="btn btn-pri btn-sm" data-act="copyPromptId" data-pid="' + esc(p.id) + '" data-src="ars_' + esc(p.id) + '">📋 Copy' + (meta.copies ? ' (' + meta.copies + ')' : '') + '</button>' +
        window.HVWorkshop.renderBadgesAndEditBtn(p.id, rP) + renderOutcomeButtons(p.id, meta.tag) + '</div></div>';
    }).join('') || '<div class="card">Không có câu lệnh nào khớp bộ lọc.</div>';
    return bar + cards;
  }

  return {
    ui: ui, esc: esc, findUnitMeta: findUnitMeta, renderAppTags: renderAppTags,
    renderTierBadge: renderTierBadge, renderOutcomeButtons: renderOutcomeButtons, renderTopicPills: renderTopicPills,
    renderCommonUnitExtras: renderCommonUnitExtras, renderTab1: renderTab1, renderTab2: renderTab2, renderTab3: renderTab3
  };
})();
