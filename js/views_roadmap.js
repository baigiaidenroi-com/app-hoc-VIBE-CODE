/* FILE: js/views_roadmap.js | TAB 1 V3.1: GIA SACH (3) + KHUNG 24 CUM A-Z + SOP + ON QUIZ (v3.1.0) */
window.HVViewsRoadmap = (function () {
  var ui = {
    sub: 'books',         // 'books' | 'unified' | 'sop'
    activeBookId: '',
    filt: 'ALL',          // 'ALL' | 'TODO' | 'FUZZY' | 'DONE'
    openAcc: {},
    accInited: false,
    selectedAppForPrm: 'S16'
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function ensureInitialState(st) {
    if (ui.accInited) return;
    ui.accInited = true;
    var meta = window.HVBooks.findItemMeta(st.lastUnitId || 'U0.1.1');
    if (meta) {
      ui.activeBookId = meta.book.id;
      ui.openAcc[meta.chapter.id] = true;
    } else {
      var books = window.HVBooks.getBooks();
      ui.activeBookId = books[0] ? books[0].id : 'CORE_4APP';
      if (books[0] && books[0].chapters[0]) ui.openAcc[books[0].chapters[0].id] = true;
    }
  }

  function matchFilt(item, st) {
    var ps = (st.progress && st.progress[item.id] && st.progress[item.id].status) || 'todo';
    if (ui.filt === 'DONE') return ps === 'done';
    if (ui.filt === 'FUZZY') return ps === 'fuzzy';
    if (ui.filt === 'TODO') return ps !== 'done' && ps !== 'fuzzy';
    return true;
  }

  function renderLessonRow(item, st) {
    var ps = (st.progress && st.progress[item.id] && st.progress[item.id].status) || 'todo';
    var stIcon = ps === 'done' ? '✅' : (ps === 'fuzzy' ? '⚠️' : '⬜');
    var pinnedF = (st.focusQueue || []).indexOf(item.id) !== -1;
    var rightBadge = item.sideCount > 0 ? '<span class="badge b-ext">💎 +' + item.sideCount + '</span>' :
      (item.primaryCluster ? '<span class="badge">' + esc(item.primaryCluster) + '</span>' : '');
    var appStr = (item.apps && item.apps.length) ? item.apps.join(' · ') : '';

    return '<div class="ls-row ' + (ps === 'done' ? 'is-done' : (ps === 'fuzzy' ? 'is-fuzzy' : '')) + '">' +
      '<div class="ls-status" data-act="openUnit" data-id="' + esc(item.id) + '">' + stIcon + '</div>' +
      '<div class="ls-main" data-act="openUnit" data-id="' + esc(item.id) + '">' +
        '<div class="ls-top">' +
          '<div class="ls-title"><b style="color:' + esc(item.bookColor) + ';">' + esc(item.id) + '</b> — ' + esc(item.title) + '</div>' +
          (rightBadge ? '<div>' + rightBadge + '</div>' : '') +
        '</div>' +
        '<div class="ls-goal">' + esc(item.goal) + (appStr ? ' <span class="ls-apps-txt">(' + esc(appStr) + ')</span>' : '') + '</div>' +
      '</div>' +
      '<button type="button" class="ls-pin-btn ' + (pinnedF ? 'pinned' : '') + '" data-act="toggleFocusItem" data-id="' + esc(item.id) + '" title="Ghim Tiêu điểm tuần">🎯</button>' +
    '</div>';
  }

  function renderAccordion(accId, badgeText, titleText, subText, accentColor, prog, bodyHtml, footHtml) {
    var isOpen = Boolean(ui.openAcc[accId]);
    return '<section class="acc-card ' + (isOpen ? 'is-open' : '') + '" style="border-left-color:' + esc(accentColor) + ';">' +
      '<button type="button" class="acc-head" data-act="toggleAcc" data-val="' + esc(accId) + '">' +
        '<div class="acc-left">' +
          '<span class="acc-chev">' + (isOpen ? '▾' : '▸') + '</span>' +
          '<span class="acc-code" style="background:' + esc(accentColor) + ';">' + esc(badgeText) + '</span>' +
          '<div class="acc-titles"><b>' + esc(titleText) + '</b>' +
          (subText ? '<div class="acc-sub">' + esc(subText) + '</div>' : '') + '</div>' +
        '</div>' +
        '<div class="acc-right">' +
          '<span class="acc-cnt">' + prog.done + '/' + prog.total + '</span>' +
          '<div class="acc-mini-track"><div class="acc-mini-fill" style="width:' + prog.pct + '%;background:' + esc(accentColor) + ';"></div></div>' +
        '</div>' +
      '</button>' +
      (isOpen ? ('<div class="acc-body">' + bodyHtml + (footHtml || '') + '</div>') : '') +
    '</section>';
  }

  function renderBooksMode(st) {
    var books = window.HVBooks.getBooks();
    if (!books.some(function (b) { return b.id === ui.activeBookId; })) ui.activeBookId = books[0] ? books[0].id : '';
    var activeBook = books.find(function (b) { return b.id === ui.activeBookId; }) || books[0];

    var shelfHtml = '<div class="shelf-grid">' + books.map(function (b) {
      var allItems = [];
      b.chapters.forEach(function (c) { allItems = allItems.concat(c.items); });
      var pr = window.HVBooks.calcProgress(allItems, st);
      var isAct = activeBook && b.id === activeBook.id;
      return '<button type="button" class="book-card ' + (isAct ? 'active' : '') + '" style="--bk-col:' + esc(b.color) + ';" data-act="selBook" data-val="' + esc(b.id) + '">' +
        '<div class="book-hd"><span>' + esc(b.icon) + ' <b>' + esc(b.title) + '</b></span><span class="badge ' + esc(b.badgeCls) + '">' + pr.done + '/' + pr.total + '</span></div>' +
        '<div class="sub-txt" style="text-align:left;">' + esc(b.sub) + '</div>' +
        '<div class="acc-mini-track" style="width:100%;margin-top:6px;"><div class="acc-mini-fill" style="width:' + pr.pct + '%;background:' + esc(b.color) + ';"></div></div>' +
      '</button>';
    }).join('') +
      '<button type="button" class="book-card book-add" data-act="openBookStudio">' +
        '<div class="book-hd"><span>🏭 <b>Xưởng Đúc Sách PDF (Book Studio)</b></span><span class="badge b-ok">Mở ngay</span></div>' +
        '<div class="sub-txt" style="text-align:left;">Thả sách PDF → Soi bệnh 6 cảm biến → Copy Super Prompt dán Gemini Web Pro → Ghép lên Kệ Sách (0 Deploy)!</div>' +
      '</button></div>';

    if (!activeBook) return shelfHtml;
    var accs = activeBook.chapters.map(function (ch) {
      var filtered = ch.items.filter(function (it) { return matchFilt(it, st); });
      if (!filtered.length) return '';
      var pr = window.HVBooks.calcProgress(ch.items, st);
      var rows = filtered.map(function (it) { return renderLessonRow(it, st); }).join('');
      var foot = ch.gate ? ('<div class="acc-gate"><b>🏁 Cổng Kiểm Định (' + esc(ch.code) + '):</b> ' + esc(ch.gate) + '</div>') : '';
      return renderAccordion(ch.id, ch.code, ch.title, ch.sub, activeBook.color, pr, rows, foot);
    }).join('');
    var custBar = (activeBook && activeBook.localOnly)
      ? ('<div class="card" style="padding:8px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
         '<span class="sub-txt">📗 Sách tự đúc cục bộ (<b>' + esc(activeBook.id) + '</b> · 💾 Lưu IndexedDB)</span>' +
         '<div class="chip-row"><button type="button" class="btn btn-sm" data-act="openBookStudio">🔄 Sửa Mẻ Trong Studio</button>' +
         '<button type="button" class="btn btn-red btn-sm" data-act="removeCustomBook" data-id="' + esc(activeBook.id) + '">🗑️ Gỡ Sách Này</button></div></div>')
      : '';
    return shelfHtml + custBar + (accs || '<div class="card sub-txt">Không có bài nào khớp bộ lọc trong cuốn sách này.</div>');
  }

  function renderSopPlaybook(st) {
    var stages = (window.HV_REGISTRY && window.HV_REGISTRY.sopStages) || [];
    var appOpts = window.HVAuto.getAllApps(st.customApps).map(function (a) {
      return '<option value="' + esc(a.id) + '"' + (ui.selectedAppForPrm === a.id ? ' selected' : '') + '>' + esc(a.name) + '</option>';
    }).join('');
    var intro = '<div class="card card-strong"><div class="card-hd"><h2 class="card-title">🧭 Quy Trình Vibe Code Chuẩn A–Z (6 Giai Đoạn Khép Kín)</h2>' +
      '<div class="chip-row"><span class="sub-txt">Điền sẵn App:</span><select class="sel" style="width:auto;padding:4px 8px;font-size:12.5px;" data-chg="selPrmApp">' + appOpts + '</select></div></div>' +
      '<div class="sub-txt">Bấm <b>✏️ Chỉnh &amp; Lưu</b> trên từng lệnh để cá nhân hóa cho 4 App của bạn — bản sửa tự động chảy vào Xưởng Đúc Quy Trình Master (V3-D)!</div></div>';

    return intro + stages.map(function (s) {
      var pid = 'SOP_' + s.code, meta = st.promptMeta[pid] || { tag: '', copies: 0 };
      var rawFilled = s.prompt.replace(/\[TEN_APP\]/g, ui.selectedAppForPrm);
      var res = window.HVPromptWorkshop.resolvePrompt(pid, rawFilled, 'Lệnh GĐ ' + s.code + ' — ' + s.name, '', st);
      var preId = 'sopPre_' + s.code;
      return '<div class="card"><div class="card-hd"><h3 class="card-title">' + esc(s.name) + '</h3>' +
        '<div class="chip-row">' + window.HVViewsLearn.renderTierBadge(s.tier) + '<span class="badge b-pri">' + esc(s.tool) + '</span></div></div>' +
        '<div style="font-size:13.5px;margin-bottom:5px;"><b>1. Nghĩ gì:</b> ' + esc(s.think) + '</div>' +
        '<div style="font-size:13.5px;margin-bottom:5px;"><b>2. Chuẩn bị gì:</b> ' + esc(s.prepare) + '</div>' +
        '<div style="font-size:13.5px;margin-bottom:8px;color:var(--grn);"><b>3. Cổng Đậu/Trượt:</b> ' + esc(s.gate) + '</div>' +
        '<div class="prompt-card"><div class="card-hd"><b>⚔️ ' + esc(res.title) + '</b><div class="chip-row">' +
        window.HVPromptWorkshop.renderWorkshopBadges(pid, st) +
        window.HVAuto.renderTierSelectHtml(s.tier, '', 'data-sop-sel="' + esc(s.code) + '"', st.modelTiers) + '</div></div>' +
        '<div class="prompt-pre" id="' + esc(preId) + '">' + esc(res.body) + '</div>' +
        '<div class="chip-row"><button type="button" class="btn btn-pri btn-sm" data-act="copyPromptId" data-pid="' + esc(pid) + '" data-src="' + esc(preId) + '">📋 Copy' + (meta.copies ? ' (' + meta.copies + ')' : '') + '</button>' +
        window.HVPromptWorkshop.renderEditBtn(pid, res.title, res.phase, preId) +
        window.HVViewsLearn.renderOutcomeButtons(pid, meta.tag) + '</div></div></div>';
    }).join('');
  }

  function renderTab1(st) {
    ensureInitialState(st);
    var all = window.HVBooks.getAllItems(), pr = window.HVBooks.calcProgress(all, st), books = window.HVBooks.getBooks();
    var seg = '<div class="seg-bar">' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'books' ? 'active' : '') + '" data-act="setT1Sub" data-val="books">📚 Giá Sách (' + books.length + ')</button>' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'unified' ? 'active' : '') + '" data-act="setT1Sub" data-val="unified">🧬 24 Cụm A–Z &amp; So Sánh</button>' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'sop' ? 'active' : '') + '" data-act="setT1Sub" data-val="sop">🧭 SOP Vibe Code</button></div>';

    if (ui.sub === 'sop') return seg + renderSopPlaybook(st);

    var topCard = '<div class="card card-strong" style="padding:12px 14px;">' +
      '<div class="card-hd" style="margin-bottom:6px;">' +
        '<div><h2 class="card-title">Tiến Độ Toàn Hệ Thống: ' + pr.done + '/' + pr.total + ' Bài (' + pr.pct + '%)</h2>' +
        '<div class="sub-txt">' + books.length + ' Bộ Sách • 24 Cụm A–Z • Lơ mơ: <b>' + pr.fuzzy + '</b> • Kho gom: <b>' + (st.items || []).length + '</b></div></div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pri btn-sm" data-act="openUnit" data-id="' + esc(st.lastUnitId || 'U0.1.1') + '">▶ Học Tiếp (' + esc(st.lastUnitId || 'U0.1.1') + ')</button>' +
          '<button type="button" class="btn btn-pur btn-sm" data-act="openQuizArena" data-val="ALL">⚡ Ôn Quiz 5 Câu</button>' +
          '<button type="button" class="btn btn-grn btn-sm" data-act="openBookStudio">🏭 Đúc Sách PDF</button>' +
          '<button type="button" class="btn btn-amb btn-sm" data-act="openPlaybookStudio">🏆 Đúc Quy Trình A–Z</button>' +
          '<button type="button" class="btn btn-sm" data-act="openImportUnit">📥 Nạp Bài</button>' +
        '</div></div>' +
      '<div class="prog-track" style="height:8px;margin:6px 0 9px;"><div class="prog-fill" style="width:' + pr.pct + '%"></div></div>' +
      '<div class="chip-row">' +
        [['ALL', 'Tất cả'], ['TODO', 'Chưa học'], ['FUZZY', '⚠️ Lơ mơ'], ['DONE', '✅ Đã thông']].map(function (f) {
          return '<button type="button" class="chip ' + (ui.filt === f[0] ? 'active' : '') + '" data-act="setRmFilt" data-val="' + f[0] + '">' + f[1] + '</button>';
        }).join('') +
        '<button type="button" class="btn btn-sm" data-act="expandAllAcc">📂 Mở hết</button>' +
        '<button type="button" class="btn btn-sm" data-act="collapseAllAcc">📁 Thu gọn</button>' +
      '</div></div>';

    var focusBar = window.HVViewsUnified.renderFocusBar(st);
    var body = (ui.sub === 'unified') ? window.HVViewsUnified.renderUnifiedView(st, ui.filt) : renderBooksMode(st);
    return seg + topCard + focusBar + body;
  }

  function handleClick(act, el) {
    if (act === 'setT1Sub') { ui.sub = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'setRmFilt') { ui.filt = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'selBook') {
      ui.activeBookId = el.getAttribute('data-val');
      var bk = window.HVBooks.getBooks().find(function (b) { return b.id === ui.activeBookId; });
      if (bk && bk.chapters.length && !bk.chapters.some(function (c) { return ui.openAcc[c.id]; })) ui.openAcc[bk.chapters[0].id] = true;
      window.HVApp.render(); return true;
    }
    if (act === 'toggleAcc') { var k = el.getAttribute('data-val'); ui.openAcc[k] = !ui.openAcc[k]; window.HVApp.render(); return true; }
    if (act === 'expandAllAcc') {
      if (ui.sub === 'unified') window.HVViewsUnified.expandAll(true);
      else { var b2 = window.HVBooks.getBooks().find(function (b) { return b.id === ui.activeBookId; }); if (b2) b2.chapters.forEach(function (c) { ui.openAcc[c.id] = true; }); }
      window.HVApp.render(); return true;
    }
    if (act === 'collapseAllAcc') {
      if (ui.sub === 'unified') window.HVViewsUnified.expandAll(false); else ui.openAcc = {};
      window.HVApp.render(); return true;
    }
    if (act === 'jumpTopic') {
      ui.sub = 'unified'; window.HVViewsUnified.jumpToPillar(el.getAttribute('data-val'));
      window.HVApp.goTab('roadmap'); return true;
    }
    if (act === 'openBookSlotInfo') {
      window.HVModals.open('➕ Khe Cắm Sách Mới & Xưởng Đúc Sách (V3-C)',
        '<div style="font-size:13.5px;display:flex;flex-direction:column;gap:8px;">' +
        '<p style="margin:0;">Cuốn #3 (<b>🎙️ Thực Chiến NotebookLM A–Z</b>) vừa được cắm trực tiếp theo chuẩn <b>Lazy-Load</b> (tải lười khi bấm mở để bảo vệ điện thoại 2GB RAM).</p>' +
        '<div class="field-pill"><b>Ở GĐ V3-C tiếp theo:</b> Nút này sẽ mở thẳng <b>🏭 Xưởng Đúc Sách (Book Studio)</b> cho bạn thả PDF/DOCX vào cắt mẻ, xuất Super Prompt dán Gemini Web Pro và ghép thành khóa học mới trên Kệ Sách mà 0 cần deploy lại Vercel!</div></div>');
      return true;
    }
    return false;
  }

  return { ui: ui, renderTab1: renderTab1, handleClick: handleClick, handleAction: handleClick };
})();
