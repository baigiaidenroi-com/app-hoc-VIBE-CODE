/* FILE: js/views_ext36.js | HIEN THI BAI DA SACH (K01..K36, NB01..NB04) + HARD FACTS + CHECKLIST30S (v3.1.0) */
window.HVViewsExt36 = (function () {
  function esc(s) { return window.HVViewsLearn.esc(s); }

  function renderSourceBar(curSrc, actName, itemsList) {
    var list = Array.isArray(itemsList) ? itemsList : [];
    var books = window.HVBooks ? window.HVBooks.getBooks() : [];
    var btns = [['ALL', '🔀 Tất cả (' + list.length + ')', '']];
    books.forEach(function (b) {
      var code = b.sourceType === 'core' ? 'core' : (b.sourceType === 'ext36' ? 'ext36' : b.id);
      var cnt = list.filter(function (x) {
        if (code === 'core') return !x.source || x.source === 'core';
        return x.source === code;
      }).length;
      if (cnt > 0 || code === 'core' || code === 'ext36') {
        btns.push([code, b.icon + ' ' + b.shortTitle + ' (' + cnt + ')', code !== 'core' ? 'chip-ext' : '']);
      }
    });
    return '<div class="chip-row" style="margin-top:7px;">' + btns.map(function (b) {
      return '<button type="button" class="chip ' + b[2] + (curSrc === b[0] ? ' active' : '') + '" data-act="' + actName + '" data-val="' + esc(b[0]) + '">' + esc(b[1]) + '</button>';
    }).join('') + '</div>';
  }

  function renderCoreSideBySide(coreUid) {
    var sb = window.HV_DATA.extSide && window.HV_DATA.extSide[coreUid];
    if (!sb) return '';
    var linksHtml = (sb.links || []).map(function (kid) {
      var km = window.HVBooks.findItemMeta(kid);
      var lbl = km ? (kid + ': ' + km.item.title.slice(0, 34)) : kid;
      return '<button type="button" class="btn btn-ext btn-sm" data-act="openUnit" data-id="' + esc(kid) + '">💎 Mở Full ' + esc(lbl) + '</button>';
    }).join('');
    return '<div class="ext-box">' +
      '<div class="card-hd"><h3 class="card-title" style="color:var(--ext);">💎 BỔ SUNG KẾ BÊN TỪ KHÓA 36 BÀI (KHÔNG XÓA CŨ)</h3>' +
      '<span class="badge b-ext">Đối chiếu song song</span></div>' +
      '<div class="ext-side-grid">' +
        '<div class="ext-side-pane ext-side-core"><b>📘 Lõi 4 App gốc (' + esc(coreUid) + '):</b><div style="margin-top:4px;">' + esc(sb.coreRecap) + '</div></div>' +
        '<div class="ext-side-pane ext-side-new"><b style="color:var(--ext);">💎 Kiến thức bổ sung kế bên:</b><div style="margin-top:4px;">' + esc(sb.extAdds) + '</div></div>' +
      '</div><div class="chip-row" style="margin-top:9px;">' + linksHtml + '</div></div>';
  }

  function renderExtLessonPage(kid, st, meta) {
    var info = meta || window.HVBooks.findItemMeta(kid);
    if (!info) return '<div class="card">Không tìm thấy bài học ' + esc(kid) + '.</div>';
    var ls = info.item, cg = info.chapter, bk = info.book, prog = st.progress[kid] || {};
    var kData = window.HVBooks.getLessonData(kid);
    var overlay = st.knowledgeOverlay && st.knowledgeOverlay[kid];
    var pinnedF = (st.focusQueue || []).indexOf(kid) !== -1;

    var head = '<div class="ext-card card-strong" style="border-color:' + esc(bk.color) + ';">' +
      '<div class="card-hd"><div><span class="badge ' + esc(bk.badgeCls) + '">' + esc(bk.icon) + ' ' + esc(cg.code) + (ls.pdf ? ' • ' + esc(ls.pdf) : '') + '</span> ' +
      '<span class="ls-id-pill" style="background:' + esc(bk.color) + ';">' + esc(ls.id) + '</span> <b class="lesson-head-title">' + esc(ls.title) + '</b></div>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'done' ? 'btn-grn' : '') + '" data-act="markUnit" data-id="' + esc(kid) + '" data-st="done">✅ Đã Hiểu</button>' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'fuzzy' ? 'btn-amb' : '') + '" data-act="markUnit" data-id="' + esc(kid) + '" data-st="fuzzy">⚠️ Lơ Mơ</button>' +
        '<button type="button" class="btn btn-sm ' + (pinnedF ? 'btn-amb' : '') + '" data-act="toggleFocusItem" data-id="' + esc(kid) + '">🎯 Tiêu điểm</button>' +
        '<button type="button" class="btn btn-sm btn-pur" data-act="openVerifyModal" data-topic="' + esc(ls.id + ' ' + ls.title) + '" data-uid="' + esc(kid) + '">🔬 Thẩm Định</button>' +
      '</div></div>' +
      '<div class="chip-row" style="margin-top:6px;">' +
        (ls.primaryCluster ? '<span class="phase-pill">' + esc(ls.primaryCluster) + '</span>' : '') +
        window.HVViewsLearn.renderTopicPills(ls.topics) +
        window.HVViewsLearn.renderAppTags(ls.apps) +
        (ls.relatedCore || []).map(function (cu) { return '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(cu) + '">📘 Kế Bên: ' + esc(cu) + '</button>'; }).join('') +
        (ls.terms || []).map(function (tm) { return '<span class="term-link" data-act="openTermPopup" data-term="' + esc(tm) + '">📖 ' + esc(tm) + '</span>'; }).join('') +
      '</div></div>';

    var body = '';
    if (kData) {
      if (Array.isArray(kData.tldr) && kData.tldr.length) {
        body += '<div class="ext-box"><div class="card-hd"><h3 class="card-title" style="color:var(--ext);">⚡ Tóm Tắt Đầy Đủ' + (ls.pdf ? ' Từ ' + esc(ls.pdf) : '') + '</h3>' +
          (kData.mantra ? '<span class="badge b-ext">🎯 ' + esc(kData.mantra) + '</span>' : '') + '</div>' +
          kData.tldr.map(function (x) { return '<div style="font-size:15px;line-height:1.62;margin-bottom:3px;">• ' + esc(x) + '</div>'; }).join('') + '</div>';
      }
      if (Array.isArray(kData.sections) && kData.sections.length) {
        body += kData.sections.map(function (sec) {
          return '<div class="card" style="border-left:4px solid ' + esc(bk.color) + ';"><h3 class="card-title" style="color:' + esc(bk.color) + ';margin-bottom:6px;">' + esc(bk.icon) + ' ' + esc(sec.heading) + '</h3>' +
            '<div style="white-space:pre-wrap;font-size:15.5px;line-height:1.66;">' + esc(sec.body) + '</div></div>';
        }).join('');
      }
      if (Array.isArray(kData.hardFacts) && kData.hardFacts.length) {
        body += '<div class="hf-box"><h3 class="card-title" style="margin-bottom:4px;">🧱 Xương Cứng Nguyên Văn (Lệnh · Thông Số · Quy Tắc Bất Khả Xâm Phạm)</h3>' +
          kData.hardFacts.map(function (hf) { return '<div class="hf-item">' + esc(hf) + '</div>'; }).join('') + '</div>';
      }
      if (Array.isArray(kData.checklist30s) && kData.checklist30s.length) {
        body += '<div class="chk30-box"><h3 class="card-title" style="margin-bottom:5px;color:var(--grn);">✅ Checklist 30 Giây Trước Khi Áp Dụng</h3>' +
          kData.checklist30s.map(function (ck) { return '<div style="margin:3px 0;">☐ ' + esc(ck) + '</div>'; }).join('') + '</div>';
      }
      if (kData.geminiBridge) {
        body += '<div class="ext-bridge-box"><h3 class="card-title" style="margin-bottom:5px;">🔄 Chuyển Đổi Thực Chiến Sang Hệ Gemini Pro + Antigravity &amp; 4 App</h3>' +
          '<div style="white-space:pre-wrap;font-size:15px;line-height:1.62;">' + esc(kData.geminiBridge) + '</div></div>';
      }
      if (kData.fomoNote) {
        body += '<div class="ext-fomo-box"><b>⚖️ Phản Biện Thực Tế (12GB RAM / 2GB Mobile / 0 FOMO):</b> ' + esc(kData.fomoNote) + '</div>';
      }
      body += window.HVViewsLearn.renderCommonUnitExtras(kid, kData, st);
    } else {
      body = '<div class="ext-box"><p>⏳ Đang tải lười (Lazy-Load) nội dung cuốn <b>' + esc(bk.title) + '</b>...</p></div>';
    }

    var ovHtml = overlay ? ('<div class="eli6-box"><div class="card-hd"><b>✨ Kiến Thức Nâng Cấp Của Bạn (' + esc(overlay.updatedAt || '') + ')</b>' +
      (overlay.history && overlay.history.length ? '<button type="button" class="btn btn-sm" data-act="revertOverlay" data-uid="' + esc(kid) + '">↩️ Hoàn Tác (' + overlay.history.length + ')</button>' : '') +
      '</div><div style="white-space:pre-wrap;font-size:15px;line-height:1.62;">' + esc(overlay.text || '') + '</div></div>') : '';
    var noteHtml = '<div class="card"><div class="card-hd"><h3 class="card-title">📝 Ghi Chú Riêng Cho ' + esc(kid) + ' (Auto-Save Drive)</h3></div>' +
      '<textarea class="ta" data-in="unitNote" data-uid="' + esc(kid) + '" placeholder="Ghi lại ý bạn rút ra hoặc ví dụ thực hành...">' + esc(prog.note || '') + '</textarea></div>';
    var nav = '<div class="card"><div class="card-hd" style="margin:0;">' +
      (info.prevId ? '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(info.prevId) + '">◀ Bài Trước (' + esc(info.prevId) + ')</button>' : '<span></span>') +
      '<button type="button" class="btn btn-sm" data-act="goTab" data-val="roadmap">📚 Về Tủ Sách</button>' +
      (info.nextId ? '<button type="button" class="btn btn-ext btn-sm" data-act="openUnit" data-id="' + esc(info.nextId) + '">Bài Tiếp (' + esc(info.nextId) + ') ▶</button>' : '<span></span>') +
    '</div></div>';
    return head + ovHtml + body + noteHtml + nav;
  }

  return { renderSourceBar: renderSourceBar, renderCoreSideBySide: renderCoreSideBySide, renderExtLessonPage: renderExtLessonPage };
})();
