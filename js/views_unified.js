/* FILE: js/views_unified.js | KHUNG THONG NHAT 24 CUM A-Z + SO SANH 3 DAI + SO TAY + TIEU DIEM (v3.1.0) */
window.HVViewsUnified = (function () {
  var ui = {
    openPillars: { M01: true },
    openClusters: {},
    bookFilt: 'ALL',
    onlyNoted: false,
    showAllInCluster: {}
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function renderFocusBar(st) {
    var s = window.HVStateV3.ensureState(st);
    var fq = s.focusQueue || [];
    var chips = fq.map(function (id) {
      var m = window.HVBooks.findItemMeta(id);
      var lbl = m ? (m.book.icon + ' ' + id + ' · ' + m.item.title.slice(0, 26)) : id;
      var stIcon = (st.progress && st.progress[id] && st.progress[id].status === 'done') ? '✅ ' : '';
      return '<span class="focus-chip">' +
        '<button type="button" data-act="openUnit" data-id="' + esc(id) + '">' + stIcon + esc(lbl) + '</button>' +
        '<button type="button" data-act="toggleFocusItem" data-id="' + esc(id) + '" title="Gỡ khỏi Tiêu điểm">✕</button></span>';
    }).join('');
    return '<div class="focus-bar">' +
      '<div class="focus-hd"><b>🎯 Tiêu Điểm Tuần Này (' + fq.length + '/3 mục — Chống FOMO quá tải)</b>' +
      '<span class="sub-txt">Bấm biểu tượng <b>🎯</b> trên bất kỳ bài nào để ghim vào đây</span></div>' +
      (chips ? ('<div class="focus-list">' + chips + '</div>') : '<div class="sub-txt">Chưa ghim mục nào. Gợi ý: chọn tối đa 3 bài cốt lõi hoàn thành trọn vẹn trong tuần này!</div>') +
    '</div>';
  }

  function renderMatrixBox(cl, clItems, st) {
    var baseMx = (window.HV_CLUSTER_MATRIX && window.HV_CLUSTER_MATRIX[cl.id]) || null;
    var ovMx = st.matrixOverlay && st.matrixOverlay[cl.id] && !st.matrixOverlay[cl.id].deletedAt ? st.matrixOverlay[cl.id] : null;
    var mx = ovMx || baseMx;
    if (!mx) return '';

    var presentBookIds = [];
    clItems.forEach(function (it) { if (presentBookIds.indexOf(it.bookId) === -1) presentBookIds.push(it.bookId); });
    var compared = mx.books || [];
    var uncompared = presentBookIds.filter(function (bid) { return compared.indexOf(bid) === -1; });
    var staleTag = uncompared.length ? ('<span class="badge b-warn">🔄 +' + uncompared.length + ' sách mới chưa đối chiếu</span>') : '';

    var sameHtml = (mx.same || []).map(function (x) { return '<div class="band-item">• ' + esc(x) + '</div>'; }).join('');
    var diffHtml = (mx.diff || []).map(function (x) { return '<div class="band-item">• ' + esc(x) + '</div>'; }).join('');
    var imp = mx.improve || null;
    var impPinned = imp && (st.items || []).some(function (x) { return x.sourceRef === ('CL_IMP_' + cl.id); });

    return '<div class="band-stack">' +
      '<div class="card-hd" style="margin:0;"><b>⚖️ Bảng So Sánh Nổi Bật Đa Sách (' + esc(cl.id) + ')</b>' +
        '<div class="chip-row">' + staleTag +
          '<button type="button" class="btn btn-sm btn-pur" data-act="copyClusterMatrixPrompt" data-cid="' + esc(cl.id) + '">⚡ Copy Prompt Cập Nhật So Sánh</button>' +
        '</div></div>' +
      (sameHtml ? ('<div class="band-box band-same"><div class="band-hd"><span>🟢 GIỐNG NHAU (Đồng Thuận — Luật Cứng)</span></div>' + sameHtml + '</div>') : '') +
      (diffHtml ? ('<div class="band-box band-diff"><div class="band-hd"><span>🟠 KHÁC NHAU / ĐÁNH ĐỔI (Chọn Theo Phần Cứng &amp; Hoàn Cảnh)</span></div>' + diffHtml + '</div>') : '') +
      (imp ? ('<div class="band-box band-imp"><div class="band-hd"><span>💎 ĐIỂM SÁNG IMPROVE: ' + esc(imp.title) + '</span>' +
        '<button type="button" class="btn btn-sm ' + (impPinned ? 'btn-grn' : 'btn-amb') + '" data-act="pinClusterImprove" data-cid="' + esc(cl.id) + '">' + (impPinned ? '✅ Đã lưu Kho Gom' : '📌 Lưu Kho Gom') + '</button></div>' +
        '<div class="band-item">' + esc(imp.detail) + '</div>' +
        (imp.lockRule ? '<div class="sub-txt"><b>🔒 Luật khóa:</b> ' + esc(imp.lockRule) + '</div>' : '') + '</div>') : '') +
    '</div>';
  }

  function renderClusterCard(cl, pillarColor, st, statusFilt) {
    var allItems = window.HVBooks.getClusterItems(cl.id);
    var shownItems = allItems.filter(function (it) {
      if (ui.bookFilt !== 'ALL' && it.bookId !== ui.bookFilt) return false;
      var ps = (st.progress && st.progress[it.id] && st.progress[it.id].status) || 'todo';
      if (statusFilt === 'DONE') return ps === 'done';
      if (statusFilt === 'FUZZY') return ps === 'fuzzy';
      if (statusFilt === 'TODO') return ps !== 'done' && ps !== 'fuzzy';
      return true;
    });

    var noteObj = st.clusterNotes && st.clusterNotes[cl.id] && !st.clusterNotes[cl.id].deletedAt ? st.clusterNotes[cl.id] : null;
    var hasNote = Boolean(noteObj && String(noteObj.text || '').trim());
    if (ui.onlyNoted && !hasNote) return '';
    if (!shownItems.length && ui.bookFilt !== 'ALL') return '';

    var pr = window.HVBooks.calcProgress(allItems, st);
    var isOpen = Boolean(ui.openClusters[cl.id]);
    var bodyHtml = '';
    if (isOpen) {
      var cap = ui.showAllInCluster[cl.id] ? shownItems.length : 6;
      var rows = shownItems.slice(0, cap).map(function (it) {
        var ps = (st.progress && st.progress[it.id] && st.progress[it.id].status) || 'todo';
        var stIcon = ps === 'done' ? '✅' : (ps === 'fuzzy' ? '⚠️' : '⬜');
        var pinnedF = (st.focusQueue || []).indexOf(it.id) !== -1;
        var roleTag = it.primaryCluster === cl.id ? '' : ' <span class="badge">Liên quan</span>';
        return '<div class="ls-row ' + (ps === 'done' ? 'is-done' : (ps === 'fuzzy' ? 'is-fuzzy' : '')) + '" style="border-left:4px solid ' + esc(it.bookColor) + ';">' +
          '<div class="ls-status" data-act="openUnit" data-id="' + esc(it.id) + '">' + stIcon + '</div>' +
          '<div class="ls-main" data-act="openUnit" data-id="' + esc(it.id) + '">' +
            '<div class="ls-top"><div class="ls-title"><span class="ls-bk-dot" style="background:' + esc(it.bookColor) + ';">' + esc(it.bookIcon) + '</span> ' +
            '<b style="color:' + esc(it.bookColor) + ';">' + esc(it.id) + '</b> — ' + esc(it.title) + roleTag + '</div></div>' +
            '<div class="ls-goal">' + esc(it.goal) + '</div>' +
          '</div>' +
          '<button type="button" class="ls-pin-btn ' + (pinnedF ? 'pinned' : '') + '" data-act="toggleFocusItem" data-id="' + esc(it.id) + '" title="Ghim vào Tiêu điểm tuần">🎯</button>' +
        '</div>';
      }).join('');
      var moreBtn = shownItems.length > cap ? ('<button type="button" class="btn btn-sm" style="margin-top:6px;" data-act="uniShowAll" data-val="' + esc(cl.id) + '">▼ Xem thêm ' + (shownItems.length - cap) + ' bài trong cụm này</button>') : '';

      var noteBox = '<div class="cnote-box">' +
        '<div class="cnote-hd"><b>📝 Sổ Tay Đúc Kết Cụm ' + esc(cl.id) + '</b>' +
          '<div class="chip-row"><span class="sub-txt">Chảy thẳng vào 2 Bộ Quy Trình Master</span>' +
          (noteObj && noteObj.prev ? '<button type="button" class="btn btn-sm" data-act="undoClusterNote" data-cid="' + esc(cl.id) + '">↩️ Hoàn tác</button>' : '') +
          '</div></div>' +
        '<textarea class="ta" style="min-height:76px;" data-in="clusterNote" data-cid="' + esc(cl.id) + '" placeholder="Tự chốt 3 dòng tinh hoa của riêng bạn cho cụm này sau khi so sánh đa sách (Auto-Save)...">' + esc((noteObj && noteObj.text) || '') + '</textarea>' +
      '</div>';

      bodyHtml = '<div class="uni-cl-body">' +
        '<div><div class="sub-txt" style="margin-bottom:4px;"><b>🧩 Bài học phân màu theo Sách (' + shownItems.length + ' bài):</b></div>' + (rows || '<div class="sub-txt">Không có bài khớp bộ lọc trạng thái.</div>') + moreBtn + '</div>' +
        renderMatrixBox(cl, allItems, st) +
        noteBox +
      '</div>';
    }

    return '<div class="uni-cluster ' + (isOpen ? 'is-open' : '') + '">' +
      '<button type="button" class="uni-cl-head" data-act="uniToggleCluster" data-val="' + esc(cl.id) + '">' +
        '<div class="acc-left">' +
          '<span class="acc-chev">' + (isOpen ? '▾' : '▸') + '</span>' +
          '<span class="acc-code" style="background:' + esc(pillarColor) + ';">' + esc(cl.id) + '</span>' +
          '<span class="phase-pill">' + esc(cl.phase) + '</span>' +
          '<div class="acc-titles"><b>' + esc(cl.title) + '</b>' + (hasNote ? ' <span title="Đã có Sổ tay Cụm">📝</span>' : '') +
          '<div class="acc-sub">' + esc(cl.goal) + '</div></div>' +
        '</div>' +
        '<div class="acc-right"><span class="acc-cnt">' + pr.done + '/' + pr.total + '</span></div>' +
      '</button>' + bodyHtml +
    '</div>';
  }

  function renderUnifiedView(st, statusFilt) {
    var s = window.HVStateV3.ensureState(st);
    var books = window.HVBooks.getBooks();
    var pillars = window.HV_TOPICS || [];
    var clusters = window.HV_CLUSTERS || [];
    var notedCount = Object.keys(s.clusterNotes || {}).filter(function (k) {
      var n = s.clusterNotes[k]; return n && !n.deletedAt && String(n.text || '').trim();
    }).length;

    var bar = '<div class="ext-card" style="padding:10px 12px;margin-bottom:10px;">' +
      '<div class="sub-txt" style="margin-bottom:7px;"><b>🧬 Khung Chương Trình Thống Nhất A–Z (8 Trụ → 24 Cụm Nguyên Tử):</b> Gom mọi sách về 1 bản đồ duy nhất, phân màu rạch ròi theo Sách, kèm <b>Bảng So Sánh 3 Dải</b> &amp; <b>Sổ Tay Cụm</b>.</div>' +
      '<div class="chip-row">' +
        '<button type="button" class="bk-pill ' + (ui.bookFilt === 'ALL' ? 'active' : '') + '" data-act="uniBookFilt" data-val="ALL">🌐 Mọi Sách (' + books.length + ')</button>' +
        books.map(function (b) {
          return '<button type="button" class="bk-pill ' + (ui.bookFilt === b.id ? 'active' : '') + '" style="--bk-c:' + esc(b.color) + ';" data-act="uniBookFilt" data-val="' + esc(b.id) + '">' + esc(b.icon + ' ' + b.shortTitle) + '</button>';
        }).join('') +
        '<button type="button" class="chip ' + (ui.onlyNoted ? 'active' : '') + '" data-act="uniToggleNoted">📝 Đã có Note (' + notedCount + ')</button>' +
      '</div></div>';

    var body = pillars.map(function (p) {
      var pClusters = clusters.filter(function (c) { return c.pillarId === p.id; });
      var clHtmls = pClusters.map(function (c) { return renderClusterCard(c, p.color, s, statusFilt); }).filter(Boolean);
      if (!clHtmls.length) return '';
      var pItems = [];
      pClusters.forEach(function (c) { pItems = pItems.concat(window.HVBooks.getClusterItems(c.id)); });
      var pr = window.HVBooks.calcProgress(pItems, s);
      var isOpen = Boolean(ui.openPillars[p.id]);
      return '<section class="uni-pillar ' + (isOpen ? 'is-open' : '') + '" style="border-left-color:' + esc(p.color) + ';">' +
        '<button type="button" class="acc-head" data-act="uniTogglePillar" data-val="' + esc(p.id) + '">' +
          '<div class="acc-left">' +
            '<span class="acc-chev">' + (isOpen ? '▾' : '▸') + '</span>' +
            '<span class="acc-code" style="background:' + esc(p.color) + ';">' + esc(p.icon + ' ' + p.id) + '</span>' +
            '<div class="acc-titles"><b>' + esc(p.title.replace(/^M\d+\s*·\s*/, '')) + '</b><div class="acc-sub">' + esc(p.desc) + '</div></div>' +
          '</div>' +
          '<div class="acc-right"><span class="acc-cnt">' + clHtmls.length + ' cụm · ' + pr.pct + '%</span>' +
          '<div class="acc-mini-track"><div class="acc-mini-fill" style="width:' + pr.pct + '%;background:' + esc(p.color) + ';"></div></div></div>' +
        '</button>' +
        (isOpen ? ('<div class="uni-cl-list">' + clHtmls.join('') + '</div>') : '') +
      '</section>';
    }).join('');

    return bar + (body || '<div class="card sub-txt">Không có cụm nào khớp bộ lọc hiện tại.</div>');
  }

  function handleClick(act, el) {
    if (act === 'uniTogglePillar') { var p = el.getAttribute('data-val'); ui.openPillars[p] = !ui.openPillars[p]; window.HVApp.render(); return true; }
    if (act === 'uniToggleCluster') { var c = el.getAttribute('data-val'); ui.openClusters[c] = !ui.openClusters[c]; window.HVApp.render(); return true; }
    if (act === 'uniBookFilt') { ui.bookFilt = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'uniToggleNoted') { ui.onlyNoted = !ui.onlyNoted; window.HVApp.render(); return true; }
    if (act === 'uniShowAll') { ui.showAllInCluster[el.getAttribute('data-val')] = true; window.HVApp.render(); return true; }
    if (act === 'toggleFocusItem') {
      var res = window.HVStateV3.toggleFocusItem(el.getAttribute('data-id'));
      window.HVApp.toast(res.ok ? (res.added ? '🎯 Đã ghim vào Tiêu Điểm Tuần!' : 'Đã gỡ khỏi Tiêu Điểm Tuần.') : res.msg);
      window.HVApp.render(); return true;
    }
    if (act === 'undoClusterNote') {
      if (window.HVStateV3.undoClusterNote(el.getAttribute('data-cid'))) { window.HVApp.render(); window.HVApp.toast('↩️ Đã hoàn tác Sổ Tay Cụm!'); }
      return true;
    }
    if (act === 'pinClusterImprove') {
      var cid = el.getAttribute('data-cid'), st = window.HVSync.getState();
      var mx = window.HV_CLUSTER_MATRIX && window.HV_CLUSTER_MATRIX[cid];
      if (!mx || !mx.improve) return true;
      var ref = 'CL_IMP_' + cid;
      if (!(st.items || []).some(function (x) { return x.sourceRef === ref; })) {
        st.items.unshift({
          id: 'IT_' + Date.now().toString(36), sourceRef: ref, kind: 'improve',
          title: '[' + cid + '] ' + mx.improve.title, detail: mx.improve.detail,
          fileHint: '', noGo: '', testCheck: '', lockRule: mx.improve.lockRule || '',
          apps: mx.improve.apps || ['NEW_APP'], impact: mx.improve.impact || 'P1',
          status: 'new', unitId: cid, createdAt: new Date().toLocaleDateString('vi-VN')
        });
        window.HVSync.saveImmediate(); window.HVApp.render(); window.HVApp.toast('📌 Đã lưu điểm Improve của ' + cid + ' vào Kho Gom!');
      }
      return true;
    }
    if (act === 'copyClusterMatrixPrompt') {
      var cid2 = el.getAttribute('data-cid');
      var clObj = (window.HV_CLUSTERS || []).find(function (x) { return x.id === cid2; }) || { id: cid2, title: cid2 };
      var items = window.HVBooks.getClusterItems(cid2);
      var promptTxt = 'Hãy lập/cập nhật Bảng So Sánh 3 Dải (Giống / Khác / Improve) cho Cụm ' + clObj.id + ' — ' + clObj.title +
        ' giữa các bài sau (ưu tiên thực tế laptop 12GB RAM, Mobile 2GB RAM, hệ Google AI Pro):\n' +
        items.map(function (it) { return '- [' + it.bookShort + '] ' + it.id + ': ' + it.title + ' (' + it.goal + ')'; }).join('\n') +
        '\n\nTrả về 3 phần ngắn gọn, sắc nét: (1) 🟢 GIỐNG NHAU (Luật cứng), (2) 🟠 KHÁC NHAU / ĐÁNH ĐỔI, (3) 💎 IMPROVE ÁP DỤNG NGAY.';
      window.HVApp.copyText(promptTxt, '⚡ Đã copy Prompt cập nhật So Sánh Cụm ' + cid2 + ' dán sang Gemini Pro!');
      return true;
    }
    return false;
  }

  function handleInput(k, val, el) {
    if (k === 'clusterNote') {
      window.HVStateV3.setClusterNote(el.getAttribute('data-cid'), val);
      return true;
    }
    return false;
  }

  function expandAll(open) {
    (window.HV_TOPICS || []).forEach(function (p) { ui.openPillars[p.id] = open; });
    (window.HV_CLUSTERS || []).forEach(function (c) { ui.openClusters[c.id] = open; });
  }

  function jumpToPillar(pillarId) {
    ui.openPillars = {}; ui.openPillars[pillarId] = true;
    (window.HV_CLUSTERS || []).forEach(function (c) { if (c.pillarId === pillarId) ui.openClusters[c.id] = true; });
  }

  return {
    ui: ui, renderFocusBar: renderFocusBar, renderUnifiedView: renderUnifiedView,
    handleClick: handleClick, handleInput: handleInput, expandAll: expandAll, jumpToPillar: jumpToPillar
  };
})();
