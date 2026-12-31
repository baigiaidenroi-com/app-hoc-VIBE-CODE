/* FILE: js/views_unified.js | KHUNG THONG NHAT A-Z: 8 TRU -> 24 CUM + SO SANH 3 DAI + SO TAY CUM (v3.1.0) */
window.HVViewsUnified = (function () {
  var ui = {
    bookFilt: 'ALL',
    phaseFilt: 'ALL',
    onlyNoted: false,
    openPillars: { M01: true },
    openClusters: { 'M01.1': true }
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function renderUnifiedView(st) {
    var books = window.HVBooks.getBooks();
    var pillars = window.HV_MASTER_PILLARS || [];
    var clusters = window.HV_MASTER_CLUSTERS || [];
    var phases = window.HV_PHASES || [];
    var notesMap = st.topicNotes || {};
    var notedCnt = Object.keys(notesMap).filter(function (k) { return String(notesMap[k] || '').trim().length > 0; }).length;

    var bar = '<div class="ext-card" style="padding:11px 13px;margin-bottom:10px;">' +
      '<div class="card-hd" style="margin-bottom:6px;">' +
        '<div><b style="color:var(--ext);font-size:14.5px;">🧬 Khung Chương Trình Thống Nhất A–Z (8 Trụ → 24 Cụm)</b>' +
        '<div class="sub-txt">Gom mọi cuốn sách về đúng 24 Cụm · Phân màu theo sách · So sánh 3 Dải (Giống/Khác/Improve) · Đã ghi Note: <b>' + notedCnt + '/24</b> cụm</div></div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-sm" data-act="uniExpandAll">📂 Mở hết</button>' +
          '<button type="button" class="btn btn-sm" data-act="uniCollapseAll">📁 Thu gọn</button>' +
        '</div></div>' +
      '<div class="chip-row" style="margin-bottom:6px;">' +
        '<button type="button" class="chip ' + (ui.bookFilt === 'ALL' ? 'active' : '') + '" data-act="uniSetBook" data-val="ALL">🔀 Mọi Sách (' + books.length + ')</button>' +
        books.map(function (b) {
          var isAct = ui.bookFilt === b.id;
          return '<button type="button" class="chip ' + (isAct ? 'active' : '') + '" style="' + (isAct ? ('background:' + esc(b.color) + ';border-color:' + esc(b.color) + ';color:#fff;') : ('border-color:' + esc(b.color) + ';')) + '" data-act="uniSetBook" data-val="' + esc(b.id) + '">' + esc(b.icon + ' ' + b.shortTitle) + '</button>';
        }).join('') +
        '<button type="button" class="chip ' + (ui.onlyNoted ? 'active' : '') + '" data-act="uniToggleNoted">📝 Chỉ cụm có Note (' + notedCnt + ')</button>' +
      '</div>' +
      '<div class="chip-row">' +
        '<span class="sub-txt">Lọc theo Pha Quy Trình:</span>' +
        '<select class="sel" style="width:auto;padding:4px 8px;font-size:12px;font-weight:800;" data-chg="uniPhaseSel">' +
          '<option value="ALL"' + (ui.phaseFilt === 'ALL' ? ' selected' : '') + '>Mọi Pha (P1 → P8)</option>' +
          phases.map(function (p) { return '<option value="' + esc(p.id) + '"' + (ui.phaseFilt === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') +
        '</select>' +
      '</div></div>';

    var body = pillars.map(function (pl) {
      var pClusters = clusters.filter(function (c) {
        if (c.pillar !== pl.id) return false;
        if (ui.phaseFilt !== 'ALL' && c.phase !== ui.phaseFilt) return false;
        if (ui.onlyNoted && !String(notesMap[c.id] || '').trim()) return false;
        if (ui.bookFilt !== 'ALL') {
          var hasBk = (c.items || []).some(function (lid) {
            var m = window.HVBooks.findItemMeta(lid);
            return m && m.book.id === ui.bookFilt;
          });
          if (!hasBk) return false;
        }
        return true;
      });
      if (!pClusters.length) return '';

      var allPItems = [];
      pClusters.forEach(function (c) { (c.items || []).forEach(function (id) { if (allPItems.indexOf(id) === -1) allPItems.push(id); }); });
      var pItemObjs = allPItems.map(function (id) { return { id: id }; });
      var pr = window.HVBooks.calcProgress(pItemObjs, st);
      var isPOpen = Boolean(ui.openPillars[pl.id]);

      var v3d = (window.HVSync.getConn().v3Drive || {}), plDrvUrl = v3d.pillars && v3d.pillars[pl.id];
      var plTools = isPOpen ? ('<div class="chip-row" style="margin-bottom:6px;">' +
        '<button type="button" class="btn btn-ext btn-sm" data-act="openStudioWithNlm" data-val="' + esc(pl.id) + '">📓 Xuất NotebookLM Mảng ' + esc(pl.id) + '</button>' +
        '<button type="button" class="btn btn-amb btn-sm" data-act="openQuizArena" data-val="' + esc(pl.id) + '">⚡ Ôn 5 Câu Mảng ' + esc(pl.id) + '</button>' +
        (plDrvUrl ? '<a class="btn btn-sm" href="' + esc(plDrvUrl) + '" target="_blank" rel="noopener">📂 Drive ' + esc(pl.id) + '</a>' : '') +
      '</div>') : '';
      var clustersHtml = isPOpen ? (plTools + pClusters.map(function (cl) {
        return renderClusterAccordion(cl, pl.color, st);
      }).join('')) : '';

      return '<section class="acc-card ' + (isPOpen ? 'is-open' : '') + '" style="border-left-color:' + esc(pl.color) + ';">' +
        '<button type="button" class="acc-head" data-act="uniTogglePillar" data-val="' + esc(pl.id) + '">' +
          '<div class="acc-left">' +
            '<span class="acc-chev">' + (isPOpen ? '▾' : '▸') + '</span>' +
            '<span class="acc-code" style="background:' + esc(pl.color) + ';">' + esc(pl.icon + ' ' + pl.id) + '</span>' +
            '<div class="acc-titles"><b>' + esc(pl.title) + '</b><div class="acc-sub">' + esc(pl.desc) + '</div></div>' +
          '</div>' +
          '<div class="acc-right">' +
            '<span class="badge">' + pClusters.length + ' cụm</span>' +
            '<span class="acc-cnt">' + pr.done + '/' + pr.total + '</span>' +
            '<div class="acc-mini-track"><div class="acc-mini-fill" style="width:' + pr.pct + '%;background:' + esc(pl.color) + ';"></div></div>' +
          '</div>' +
        '</button>' +
        (isPOpen ? ('<div class="acc-body">' + clustersHtml + '</div>') : '') +
      '</section>';
    }).join('');

    return bar + (body || '<div class="card sub-txt">Không có Cụm kiến thức nào khớp bộ lọc hiện tại.</div>');
  }

  function renderClusterAccordion(cl, color, st) {
    var isOpen = Boolean(ui.openClusters[cl.id]);
    var itemsMeta = (cl.items || []).map(function (id) { return window.HVBooks.findItemMeta(id); }).filter(Boolean);
    var shownItems = itemsMeta.filter(function (m) { return ui.bookFilt === 'ALL' || m.book.id === ui.bookFilt; });
    var pr = window.HVBooks.calcProgress(itemsMeta.map(function (m) { return m.item; }), st);
    var noteVal = (st.topicNotes && st.topicNotes[cl.id]) || '';
    var bookDots = {};
    itemsMeta.forEach(function (m) { bookDots[m.book.id] = m.book; });
    var dotHtml = Object.keys(bookDots).map(function (bid) {
      var b = bookDots[bid];
      return '<span class="ls-bk-dot" style="background:' + esc(b.color) + ';" title="' + esc(b.title) + '">' + esc(b.icon) + '</span>';
    }).join(' ');

    var inner = '';
    if (isOpen) {
      var lsHtml = shownItems.map(function (m) {
        var it = m.item, ps = (st.progress[it.id] || {}).status || 'todo';
        var stIc = ps === 'done' ? '✅' : (ps === 'fuzzy' ? '⚠️' : '⬜');
        return '<div class="ls-row" style="border-left:4px solid ' + esc(m.book.color) + ';" data-act="openUnit" data-id="' + esc(it.id) + '">' +
          '<div class="ls-status">' + stIc + '</div>' +
          '<div class="ls-main"><div class="ls-top">' +
            '<div class="ls-title"><span class="badge ' + esc(m.book.badgeCls) + '">' + esc(m.book.icon + ' ' + m.book.shortTitle) + '</span> <b>' + esc(it.id) + '</b> — ' + esc(it.title) + '</div>' +
          '</div><div class="ls-goal">' + esc(it.goal) + '</div></div></div>';
      }).join('');

      var mx = cl.matrix || {};
      var bandSame = (mx.same && mx.same.length) ? ('<div class="mx-band mx-same"><div class="mx-hd">🟢 GIỐNG NHAU (Đồng Thuận Đa Sách — Luật Cứng Bắt Buộc)</div>' +
        mx.same.map(function (s) { return '<div class="mx-li">• ' + esc(s) + '</div>'; }).join('') + '</div>') : '';
      var bandDiff = (mx.diff && mx.diff.length) ? ('<div class="mx-band mx-diff"><div class="mx-hd">🟠 KHÁC NHAU / GÓC NHÌN BỔ KHUYẾT GIỮA CÁC SÁCH</div>' +
        mx.diff.map(function (s) { return '<div class="mx-li">• ' + esc(s) + '</div>'; }).join('') + '</div>') : '';
      var bandImp = (mx.improve && mx.improve.length) ? ('<div class="mx-band mx-imp"><div class="mx-hd">💎 ĐIỂM SÁNG IMPROVE NỔI BẬT (ÁP DỤNG NGAY)</div>' +
        mx.improve.map(function (imp, ix) {
          var ref = 'CL_' + cl.id + '_IMP_' + ix;
          var has = (st.items || []).some(function (x) { return x.sourceRef === ref; });
          return '<div class="mx-imp-row"><div style="flex:1;"><b>' + esc(imp.title) + '</b><div class="sub-txt">' + esc(imp.detail) + '</div>' +
            (imp.lockRule ? '<div class="sub-txt" style="color:var(--ext);"><b>🔒 Luật:</b> ' + esc(imp.lockRule) + '</div>' : '') + '</div>' +
            '<button type="button" class="btn btn-sm ' + (has ? 'btn-grn' : 'btn-amb') + '" data-act="pinClusterImprove" data-cid="' + esc(cl.id) + '" data-idx="' + ix + '">' + (has ? '✅ Đã ghim' : '📌 Lưu Kho Gom') + '</button></div>';
        }).join('') + '</div>') : '';

      var noteBox = '<div class="cl-note-box">' +
        '<div class="card-hd" style="margin-bottom:5px;"><b>📝 Sổ Tay Quản Lý Cụm ' + esc(cl.id) + ' (Tự lưu Drive &amp; Chảy vào Quy Trình Master ' + esc(cl.phase) + ')</b>' +
        '<button type="button" class="btn btn-sm btn-pur" data-act="copyClusterComparePrompt" data-cid="' + esc(cl.id) + '">⚡ Copy So Sánh Sâu Trên Gemini Pro</button></div>' +
        '<textarea class="ta" style="min-height:66px;" data-in="clusterNote" data-cid="' + esc(cl.id) + '" placeholder="Ghi đúc kết riêng của bạn cho cụm này (sẽ tự động tổng hợp khi bấm Đúc Quy Trình Master ở V3-C)...">' + esc(noteVal) + '</textarea></div>';

      inner = '<div class="cl-inner">' +
        '<div class="sub-txt" style="margin-bottom:4px;"><b>🧩 Tất cả bài học trong cụm (' + shownItems.length + ' bài — chạm để đọc Full):</b></div>' +
        lsHtml +
        '<div class="sub-txt" style="margin:10px 0 4px;"><b>⚖️ Bảng So Sánh Nổi Bật Đa Sách (3 Dải Màu):</b></div>' +
        bandSame + bandDiff + bandImp + noteBox + '</div>';
    }

    return '<div class="cl-card ' + (isOpen ? 'is-open' : '') + '">' +
      '<button type="button" class="cl-head" data-act="uniToggleCluster" data-val="' + esc(cl.id) + '">' +
        '<div class="acc-left">' +
          '<span class="acc-chev">' + (isOpen ? '▾' : '▸') + '</span>' +
          '<span class="badge b-pri">' + esc(cl.id) + '</span>' +
          '<span class="badge b-pur">' + esc(cl.phase) + '</span>' +
          '<b style="font-size:13.5px;">' + esc(cl.title) + '</b>' +
        '</div>' +
        '<div class="acc-right">' + dotHtml + (noteVal.trim() ? '<span title="Đã có ghi chú cụm">📝</span>' : '') +
          '<span class="acc-cnt">' + pr.done + '/' + pr.total + '</span></div>' +
      '</button>' + inner + '</div>';
  }

  function handleAction(act, el) {
    var st = window.HVSync.getState();
    if (act === 'uniSetBook') { ui.bookFilt = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'uniToggleNoted') { ui.onlyNoted = !ui.onlyNoted; window.HVApp.render(); return true; }
    if (act === 'uniTogglePillar') { var k = el.getAttribute('data-val'); ui.openPillars[k] = !ui.openPillars[k]; window.HVApp.render(); return true; }
    if (act === 'uniToggleCluster') { var c = el.getAttribute('data-val'); ui.openClusters[c] = !ui.openClusters[c]; window.HVApp.render(); return true; }
    if (act === 'uniExpandAll') {
      (window.HV_MASTER_PILLARS || []).forEach(function (p) { ui.openPillars[p.id] = true; });
      (window.HV_MASTER_CLUSTERS || []).forEach(function (c) { ui.openClusters[c.id] = true; });
      window.HVApp.render(); return true;
    }
    if (act === 'uniCollapseAll') { ui.openPillars = {}; ui.openClusters = {}; window.HVApp.render(); return true; }
    if (act === 'pinClusterImprove') {
      var cid = el.getAttribute('data-cid'), ix = Number(el.getAttribute('data-idx'));
      var cl = (window.HV_MASTER_CLUSTERS || []).find(function (x) { return x.id === cid; });
      var imp = cl && cl.matrix && cl.matrix.improve && cl.matrix.improve[ix];
      if (!imp) return true;
      var ref = 'CL_' + cid + '_IMP_' + ix;
      if (!(st.items || []).some(function (x) { return x.sourceRef === ref; })) {
        st.items.unshift({
          id: 'IT_' + Date.now().toString(36), sourceRef: ref, kind: 'improve',
          title: imp.title, detail: imp.detail, lockRule: imp.lockRule || '',
          apps: imp.apps || ['NEW_APP'], impact: imp.impact || 'P1', status: 'new',
          unitId: (cl.items && cl.items[0]) || '', createdAt: new Date().toLocaleDateString('vi-VN')
        });
        window.HVSync.saveImmediate(); window.HVApp.render(); window.HVApp.toast('📌 Đã lưu Điểm Sáng Improve từ Cụm ' + cid + ' vào Kho Gom!');
      }
      return true;
    }
    if (act === 'copyClusterComparePrompt') {
      var cid2 = el.getAttribute('data-cid');
      var cl2 = (window.HV_MASTER_CLUSTERS || []).find(function (x) { return x.id === cid2; });
      if (!cl2) return true;
      var titles = (cl2.items || []).map(function (id) { var m = window.HVBooks.findItemMeta(id); return m ? ('- [' + m.book.shortTitle + '] ' + id + ': ' + m.item.title) : id; }).join('\n');
      var prm = 'VAI TRÒ: Bếp Trưởng Tri Thức (Master Synthesizer).\nCHỦ ĐỀ CỤM: ' + cl2.id + ' — ' + cl2.title + ' (Pha ' + cl2.phase + ').\nCÁC NGUỒN SÁCH HIỆN CÓ TRONG CỤM:\n' + titles + '\nGhi chú hiện tại của tôi: ' + ((st.topicNotes && st.topicNotes[cid2]) || '(chưa có)') + '\nNHIỆM VỤ: Hãy lập bảng đối chiếu 3 dải sắc nét: (1) GIỐNG NHAU (luật cứng bắt buộc); (2) KHÁC NHAU & KHI NÀO CHỌN A vs B (hợp laptop 12GB RAM & mobile 2GB RAM); (3) 3 ĐIỂM IMPROVE ĐẮT GIÁ NHẤT áp dụng ngay vào 4 App (S16, VAM, MedFlow, ELT).';
      window.HVApp.copyText(prm, '⚡ Đã copy gói So Sánh Sâu Cụm ' + cid2 + ' để hỏi Gemini Pro!');
      return true;
    }
    return false;
  }

  function handleInput(k, el) {
    if (k === 'clusterNote') {
      var st = window.HVSync.getState(), cid = el.getAttribute('data-cid');
      st.topicNotes = st.topicNotes || {};
      st.topicNotes[cid] = el.value;
      window.HVSync.saveImmediate();
      return true;
    }
    return false;
  }

  function handleChange(k, val) {
    if (k === 'uniPhaseSel') { ui.phaseFilt = val; window.HVApp.render(); return true; }
    return false;
  }

  function jumpToPillar(pid) {
    ui.openPillars = {}; ui.openPillars[pid] = true;
    var firstCl = (window.HV_MASTER_CLUSTERS || []).find(function (c) { return c.pillar === pid; });
    if (firstCl) { ui.openClusters = {}; ui.openClusters[firstCl.id] = true; }
  }

  return { ui: ui, renderUnifiedView: renderUnifiedView, handleAction: handleAction, handleInput: handleInput, handleChange: handleChange, jumpToPillar: jumpToPillar };
})();
