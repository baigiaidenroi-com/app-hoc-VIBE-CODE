/* FILE: js/views_ext36.js | DONG CO HIEN THI KHOA 36 BAI MAU XANH NGOC & BO SUNG KE BEN (v2.6.0 FULL 36/36) */
window.HVViewsExt36 = (function () {
  function esc(s) { return window.HVViewsLearn.esc(s); }

  function renderSourceBar(curSrc, actName, cAll, cCore, cExt) {
    var btns = [
      ['ALL', '🔀 Tất cả (' + cAll + ')', ''],
      ['core', '📘 Lõi 4 App (' + cCore + ')', ''],
      ['ext36', '💎 Khóa 36 Bài (' + cExt + ')', 'chip-ext']
    ];
    return '<div class="chip-row" style="margin-top:7px;">' + btns.map(function (b) {
      return '<button type="button" class="chip ' + b[2] + (curSrc === b[0] ? ' active' : '') + '" data-act="' + actName + '" data-val="' + b[0] + '">' + b[1] + '</button>';
    }).join('') + '</div>';
  }

  function getFlatExtLessons() {
    var out = [];
    (window.HV_EXT36_REGISTRY || []).forEach(function (st) {
      (st.lessons || []).forEach(function (ls) { out.push({ stage: st, lesson: ls }); });
    });
    return out;
  }

  function findExtMeta(kid) {
    var flat = getFlatExtLessons();
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].lesson.id === kid) {
        return {
          stage: flat[i].stage, lesson: flat[i].lesson,
          prevId: i > 0 ? flat[i - 1].lesson.id : 'U5.2.2',
          nextId: i < flat.length - 1 ? flat[i + 1].lesson.id : ''
        };
      }
    }
    return null;
  }

  function renderExtRoadmap(st, roadmapFilt) {
    var stages = window.HV_EXT36_REGISTRY || [];
    var banner = '<div class="ext-card" style="margin-top:14px;">' +
      '<div class="card-hd"><h3 class="card-title" style="color:var(--ext);">💎 KHÓA HỌC MỞ RỘNG 36 BÀI FULL (K01 → K36 · 6 CHẶNG)</h3>' +
      '<span class="badge b-ext">Màu Xanh Ngọc Riêng Biệt</span></div>' +
      '<div class="sub-txt">Giữ trọn 100% kiến thức từ 36 PDF (348 trang) — không xóa bài cũ, có hộp <b>🔄 Chuyển đổi sang Gemini Pro + Antigravity &amp; 4 App</b> ở mọi bài.</div></div>';

    var body = stages.map(function (cg) {
      var rows = (cg.lessons || []).filter(function (ls) {
        var ps = (st.progress[ls.id] || {}).status || 'todo';
        if (roadmapFilt === 'DONE') return ps === 'done';
        if (roadmapFilt === 'FUZZY') return ps === 'fuzzy';
        if (roadmapFilt === 'TODO') return ps !== 'done' && ps !== 'fuzzy';
        return true;
      }).map(function (ls) {
        var ps = (st.progress[ls.id] || {}).status || 'todo';
        var loaded = Boolean(window.HV_DATA.extUnits && window.HV_DATA.extUnits[ls.id]);
        var stBadge = ps === 'done' ? '<span class="badge b-ok">✅ Đã thông</span>'
          : (ps === 'fuzzy' ? '<span class="badge b-warn">⚠️ Xem lại</span>' : '<span class="badge b-ext">💎 Khóa 36F</span>');
        return '<div class="unit-row ext-row ' + (ps === 'done' ? 'is-done' : (ps === 'fuzzy' ? 'is-fuzzy' : '')) + '" data-act="openUnit" data-id="' + esc(ls.id) + '">' +
          '<div style="flex:1 1 260px;min-width:0;">' +
            '<div><b style="color:var(--ext);">' + esc(ls.id) + '</b> — ' + esc(ls.title) + '</div>' +
            '<div class="sub-txt" style="margin-top:2px;">' + esc(ls.goal) + '</div>' +
            '<div class="chip-row" style="margin-top:5px;">' +
              '<span class="badge b-ext">📄 Bài ' + (ls.num < 10 ? '0' + ls.num : ls.num) + '</span>' +
              (ls.relatedCore || []).map(function (cu) { return '<span class="badge b-pri">🔗 ' + esc(cu) + '</span>'; }).join('') +
              (loaded ? '<span class="badge b-ok">📖 Full Bài</span>' : '<span class="badge">📖 Sẵn sàng</span>') +
            '</div></div><div>' + stBadge + '</div></div>';
      }).join('');
      if (!rows) return '';
      return '<section class="card ext-tier-sec"><div class="card-hd"><h3 class="card-title" style="color:var(--ext);">💎 ' + esc(cg.title) + '</h3><span class="badge b-ext">' + esc(cg.id) + '</span></div>' +
        '<div class="sub-txt">' + esc(cg.sub) + '</div>' + rows + '</section>';
    }).join('');
    return body ? (banner + body) : '';
  }

  function renderCoreSideBySide(coreUid) {
    var sb = window.HV_DATA.extSide && window.HV_DATA.extSide[coreUid];
    if (!sb) return '';
    var linksHtml = (sb.links || []).map(function (kid) {
      var km = findExtMeta(kid);
      var lbl = km ? (kid + ': ' + km.lesson.title.slice(0, 34)) : kid;
      return '<button type="button" class="btn btn-ext btn-sm" data-act="openUnit" data-id="' + esc(kid) + '">💎 Mở Full ' + esc(lbl) + '</button>';
    }).join('');

    return '<div class="ext-box">' +
      '<div class="card-hd"><h3 class="card-title" style="color:var(--ext);">💎 BỔ SUNG KẾ BÊN TỪ KHÓA 36 BÀI (KHÔNG XÓA CŨ)</h3>' +
      '<span class="badge b-ext">Đối chiếu song song</span></div>' +
      '<div class="ext-side-grid">' +
        '<div class="ext-side-pane ext-side-core"><b>📘 Lõi 4 App gốc (' + esc(coreUid) + '):</b><div style="margin-top:4px;">' + esc(sb.coreRecap) + '</div></div>' +
        '<div class="ext-side-pane ext-side-new"><b style="color:var(--ext);">💎 Kiến thức bổ sung kế bên (Khóa 36 Bài):</b><div style="margin-top:4px;">' + esc(sb.extAdds) + '</div></div>' +
      '</div>' +
      '<div class="chip-row" style="margin-top:9px;">' + linksHtml + '</div></div>';
  }

  function renderExtLessonPage(kid, st) {
    var info = findExtMeta(kid);
    if (!info) return '<div class="card">Không tìm thấy bài học ' + esc(kid) + '.</div>';
    var ls = info.lesson, cg = info.stage, prog = st.progress[kid] || {};
    var kData = window.HV_DATA.extUnits && window.HV_DATA.extUnits[kid];
    var overlay = st.knowledgeOverlay && st.knowledgeOverlay[kid];

    var head = '<div class="ext-card card-strong">' +
      '<div class="card-hd"><div><span class="badge b-ext">💎 ' + esc(cg.id) + ' • ' + esc(ls.pdf) + '</span> <b style="font-size:16px;color:var(--ext);">' + esc(ls.id) + ' — ' + esc(ls.title) + '</b></div>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'done' ? 'btn-grn' : '') + '" data-act="markUnit" data-id="' + esc(kid) + '" data-st="done">✅ Đã Hiểu</button>' +
        '<button type="button" class="btn btn-sm ' + (prog.status === 'fuzzy' ? 'btn-amb' : '') + '" data-act="markUnit" data-id="' + esc(kid) + '" data-st="fuzzy">⚠️ Lơ Mơ</button>' +
        '<button type="button" class="btn btn-sm btn-pur" data-act="openVerifyModal" data-topic="' + esc(ls.id + ' ' + ls.title) + '" data-uid="' + esc(kid) + '">🔬 Thẩm Định</button>' +
      '</div></div>' +
      '<div class="chip-row" style="margin-top:6px;">' +
        window.HVViewsLearn.renderAppTags(ls.apps) +
        (ls.relatedCore || []).map(function (cu) { return '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(cu) + '">📘 Xem Lõi Kế Bên: ' + esc(cu) + '</button>'; }).join('') +
        (ls.terms || []).map(function (tm) { return '<span class="term-link" data-act="openTermPopup" data-term="' + esc(tm) + '">📖 ' + esc(tm) + '</span>'; }).join('') +
      '</div></div>';

    var body = '';
    if (kData) {
      if (Array.isArray(kData.tldr) && kData.tldr.length) {
        body += '<div class="ext-box"><div class="card-hd"><h3 class="card-title" style="color:var(--ext);">⚡ Tóm Tắt Đầy Đủ Từ ' + esc(ls.pdf) + '</h3>' +
          (kData.mantra ? '<span class="badge b-ext">🎯 ' + esc(kData.mantra) + '</span>' : '') + '</div>' +
          kData.tldr.map(function (x) { return '<div style="font-size:13.5px;margin-bottom:3px;">• ' + esc(x) + '</div>'; }).join('') + '</div>';
      }
      if (Array.isArray(kData.sections) && kData.sections.length) {
        body += kData.sections.map(function (sec) {
          return '<div class="card" style="border-left:4px solid var(--ext-bd);"><h3 class="card-title" style="color:var(--ext);margin-bottom:6px;">💎 ' + esc(sec.heading) + '</h3>' +
            '<div style="white-space:pre-wrap;font-size:13.8px;">' + esc(sec.body) + '</div></div>';
        }).join('');
      }
      if (kData.geminiBridge) {
        body += '<div class="ext-bridge-box"><h3 class="card-title" style="margin-bottom:5px;">🔄 Chuyển Đổi Thực Chiến Sang Hệ Gemini Pro + Antigravity &amp; 4 App Của Bạn</h3>' +
          '<div style="white-space:pre-wrap;font-size:13.5px;">' + esc(kData.geminiBridge) + '</div></div>';
      }
      if (kData.fomoNote) {
        body += '<div class="ext-fomo-box"><b>⚖️ Phản Biện Thực Tế (Laptop 12GB RAM / Mobile 2GB RAM / 0 FOMO):</b> ' + esc(kData.fomoNote) + '</div>';
      }
      body += window.HVViewsLearn.renderCommonUnitExtras(kid, kData, st);
    } else {
      body = '<div class="ext-box"><h3 class="card-title" style="color:var(--ext);">⏳ Nội dung Full bài ' + esc(ls.id) + ' (' + esc(ls.pdf) + ') sẽ được nạp chi tiết ở GĐ E2–E6</h3>' +
        '<p style="font-size:13.5px;"><b>Mục tiêu bài học:</b> ' + esc(ls.goal) + '</p>' +
        '<p class="sub-txt">Ngay bây giờ bạn đã có thể chạm vào các <b>📖 Từ khóa vàng</b> ở đầu bài để mở Popup Từ Điển Kép 76 từ, hoặc bấm nút <b>📘 Xem Lõi Kế Bên</b> để đối chiếu trực tiếp!</p></div>';
    }

    var ovHtml = overlay ? ('<div class="eli6-box"><div class="card-hd"><b>✨ Kiến Thức Nâng Cấp Của Bạn (' + esc(overlay.updatedAt || '') + ')</b></div><div style="white-space:pre-wrap;font-size:13.5px;">' + esc(overlay.text || '') + '</div></div>') : '';
    var noteHtml = '<div class="card"><div class="card-hd"><h3 class="card-title">📝 Ghi Chú Riêng Cho ' + esc(kid) + ' (Auto-Save Drive)</h3></div>' +
      '<textarea class="ta" data-in="unitNote" data-uid="' + esc(kid) + '" placeholder="Ghi lại mẹo hay từ bài này để áp dụng cho 4 App hoặc App mới...">' + esc(prog.note || '') + '</textarea></div>';
    var nav = '<div class="card"><div class="card-hd" style="margin:0;">' +
      (info.prevId ? '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(info.prevId) + '">◀ Bài Trước (' + esc(info.prevId) + ')</button>' : '<span></span>') +
      (info.nextId ? '<button type="button" class="btn btn-ext btn-sm" data-act="openUnit" data-id="' + esc(info.nextId) + '">Bài Tiếp Theo (' + esc(info.nextId) + ') ▶</button>' : '<span></span>') +
    '</div></div>';
    return head + ovHtml + body + noteHtml + nav;
  }

  return {
    renderSourceBar: renderSourceBar, getFlatExtLessons: getFlatExtLessons, findExtMeta: findExtMeta,
    renderExtRoadmap: renderExtRoadmap, renderCoreSideBySide: renderCoreSideBySide, renderExtLessonPage: renderExtLessonPage
  };
})();
