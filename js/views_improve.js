/* FILE: js/views_improve.js | TAB 4 FULL: KHO GOM 4 LOAI (7 O) + IDEA SETS + LICH SU SPEC & CHONG FOMO */
window.HVViewsImprove = (function () {
  var ui = {
    sub: 'items',          // 'items' | 'sets' | 'history' | 'fomo'
    filtApp: 'ALL',
    filtKind: 'ALL',
    filtImpact: 'ALL',
    filtStatus: 'ALL',
    q: '',
    pickedIds: [],
    histApp: 'ALL',
    fomoQ: ''
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function renderTab4(st) {
    var seg = '<div class="seg-bar">' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'items' ? 'active' : '') + '" data-act="setT4Sub" data-val="items">🧠 Kho Gom (' + (st.items || []).length + ')</button>' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'sets' ? 'active' : '') + '" data-act="setT4Sub" data-val="sets">📦 Idea Sets (' + (st.ideaSets || []).length + ')</button>' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'history' ? 'active' : '') + '" data-act="setT4Sub" data-val="history">📜 Lịch Sử Spec (' + (st.specHistory || []).length + ')</button>' +
      '<button type="button" class="seg-btn ' + (ui.sub === 'fomo' ? 'active' : '') + '" data-act="setT4Sub" data-val="fomo">🛡️ Thẩm Định &amp; FOMO (' + (st.verifyLog || []).length + ')</button>' +
    '</div>';
    if (ui.sub === 'sets') return seg + renderIdeaSets(st);
    if (ui.sub === 'history') return seg + renderSpecHistory(st);
    if (ui.sub === 'fomo') return seg + renderVerifyAndFomo(st);
    return seg + renderItemsBucket(st);
  }

  function renderItemsBucket(st) {
    var apps = window.HVAuto.getAllApps(st.customApps);
    var q = window.HVAuto.stripVN(ui.q);
    var items = (st.items || []).filter(function (it) {
      if (ui.filtApp !== 'ALL' && (it.apps || []).indexOf(ui.filtApp) === -1) return false;
      if (ui.filtKind !== 'ALL' && it.kind !== ui.filtKind) return false;
      if (ui.filtImpact !== 'ALL' && it.impact !== ui.filtImpact) return false;
      if (ui.filtStatus !== 'ALL' && (it.status || 'new') !== ui.filtStatus) return false;
      return !q || window.HVAuto.stripVN(it.title + ' ' + it.detail + ' ' + (it.fileHint || '') + ' ' + (it.lockRule || '')).indexOf(q) !== -1;
    });
    var kindMap = { bug: '🐞 Vấn đề', improve: '💡 Improve', insight: '🧠 Kiến thức', rule: '🔒 Luật cứng' };
    var stMap = { new: ['⬜ Mới', 'b-pri'], picked: ['📋 Đã chốt', 'b-warn'], done: ['✅ Đã xong', 'b-ok'] };

    var pickBar = ui.pickedIds.length ? ('<div class="improve-box" style="margin-top:0;"><div class="card-hd">' +
      '<b>📦 Đang chọn ' + ui.pickedIds.length + ' thẻ</b>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="openCreateSetFromPicked">📦 Gom Thành Idea Set</button>' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="quickExportPickedSpec">⚡ Xuất Spec Ngay + Lưu Drive</button>' +
        '<button type="button" class="btn btn-sm" data-act="clearPickedItems">Bỏ chọn</button>' +
      '</div></div></div>') : '';

    var bar = '<div class="card card-strong">' +
      '<div class="card-hd"><h2 class="card-title">🧠 Kho Gom 4 Loại — Phiếu Việc 7 Ô</h2>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-amb btn-sm" data-act="openQuickCapture">+ Ghi Nhanh</button>' +
          '<button type="button" class="btn btn-pur btn-sm" data-act="openVerifyModal" data-topic="Ý tưởng mới trên mạng" data-uid="">🔬 Thẩm Định Ý Mạng</button>' +
        '</div></div>' +
      '<input type="search" class="inp" data-in="t4Search" value="' + esc(ui.q) + '" placeholder="🔍 Tìm trong Kho Gom theo tiêu đề, tên file, luật khóa...">' +
      '<div class="chip-row" style="margin-top:7px;">' +
        [['ALL', 'Mọi loại'], ['bug', '🐞 Vấn đề'], ['improve', '💡 Improve'], ['insight', '🧠 Kiến thức'], ['rule', '🔒 Luật']].map(function (k) {
          return '<button type="button" class="chip ' + (ui.filtKind === k[0] ? 'active' : '') + '" data-act="setK4Kind" data-val="' + k[0] + '">' + k[1] + '</button>';
        }).join('') +
        [['ALL', 'Mọi mức'], ['P0', '🔴 P0'], ['P1', '🟠 P1'], ['SCALE', '🟣 Scale-Up']].map(function (im) {
          return '<button type="button" class="chip ' + (ui.filtImpact === im[0] ? 'active' : '') + '" data-act="setK4Impact" data-val="' + im[0] + '">' + im[1] + '</button>';
        }).join('') +
      '</div><div class="chip-row" style="margin-top:6px;">' +
        '<button type="button" class="chip ' + (ui.filtApp === 'ALL' ? 'active' : '') + '" data-act="setK4App" data-val="ALL">Mọi App</button>' +
        apps.map(function (a) { return '<button type="button" class="chip ' + (ui.filtApp === a.id ? 'active' : '') + '" data-act="setK4App" data-val="' + esc(a.id) + '">' + esc(a.id) + '</button>'; }).join('') +
      '</div></div>';

    var cards = items.map(function (it) {
      var isPicked = ui.pickedIds.indexOf(it.id) !== -1;
      var sm = stMap[it.status || 'new'] || stMap.new;
      return '<div class="card" style="' + (isPicked ? 'border-color:#2563eb;box-shadow:0 0 0 2px #93c5fd;' : '') + '">' +
        '<div class="card-hd">' +
          '<div class="chip-row">' +
            '<input type="checkbox" style="width:18px;height:18px;cursor:pointer;" data-chg="pickItemChk" data-id="' + esc(it.id) + '"' + (isPicked ? ' checked' : '') + '>' +
            '<span class="badge b-pur">' + (kindMap[it.kind] || '💡') + '</span>' +
            '<b>' + esc(it.title) + '</b>' +
          '</div>' +
          '<div class="chip-row">' +
            '<span class="badge ' + (it.impact === 'P0' ? 'b-err' : (it.impact === 'SCALE' ? 'b-pri' : 'b-warn')) + '">' + esc(it.impact || 'P1') + '</span>' +
            '<button type="button" class="badge ' + sm[1] + '" style="border:0;cursor:pointer;" data-act="cycleItemStatus" data-id="' + esc(it.id) + '" title="Chạm đổi trạng thái">' + sm[0] + '</button>' +
            (it.unitId ? '<button type="button" class="btn btn-sm" data-act="openUnit" data-id="' + esc(it.unitId) + '">📖 ' + esc(it.unitId) + '</button>' : '') +
            '<button type="button" class="btn btn-sm btn-red" data-act="delItem" data-id="' + esc(it.id) + '">✕</button>' +
          '</div></div>' +
        '<div class="chip-row" style="margin-bottom:6px;">' + window.HVViewsLearn.renderAppTags(it.apps) +
          (it.driveFileUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(it.driveFileUrl) + '" target="_blank" rel="noopener">📂 Drive</a>' : '') + '</div>' +
        '<div style="font-size:15px;white-space:pre-wrap;">' + esc(it.detail || '') + '</div>' +
        ((it.fileHint || it.noGo || it.testCheck || it.lockRule) ? (
          '<div class="field-grid">' +
            (it.fileHint ? '<div class="field-pill"><b>📁 File/Vị trí:</b> <code>' + esc(it.fileHint) + '</code></div>' : '') +
            (it.noGo ? '<div class="field-pill"><b>⛔ Vùng cấm đụng:</b> ' + esc(it.noGo) + '</div>' : '') +
            (it.testCheck ? '<div class="field-pill"><b>🧪 Test Đậu/Trượt:</b> ' + esc(it.testCheck) + '</div>' : '') +
            (it.lockRule ? '<div class="field-pill"><b>🔒 Luật GEMINI.md:</b> ' + esc(it.lockRule) + '</div>' : '') +
          '</div>') : '') +
      '</div>';
    }).join('') || '<div class="card"><div class="sub-txt">Chưa có mục nào khớp bộ lọc. Bấm <b>+ Ghi Nhanh</b> hoặc ghim các hộp <b>💡 IMPROVE</b> trong bài học!</div></div>';

    return pickBar + bar + cards;
  }

  function renderIdeaSets(st) {
    var sets = st.ideaSets || [];
    var head = '<div class="card card-strong"><div class="card-hd">' +
      '<div><h2 class="card-title">📦 Idea Sets — Chiến Dịch Thi Công Theo Đợt</h2>' +
      '<div class="sub-txt">Gom 2–5 thẻ cùng 1 App thành 1 đợt gọn sạch -> Xuất Spec giao Antigravity (chống Context Rot, tự lưu Drive).</div></div>' +
      '<button type="button" class="btn btn-pri btn-sm" data-act="setT4Sub" data-val="items">+ Chọn Thẻ Tạo Set Mới</button></div></div>';

    var cards = sets.map(function (s) {
      var linked = (st.items || []).filter(function (x) { return (s.itemIds || []).indexOf(x.id) !== -1; });
      return '<div class="card"><div class="card-hd">' +
        '<div><b>📦 ' + esc(s.name) + '</b> ' + window.HVViewsLearn.renderAppTags([s.appId]) + ' <span class="badge b-pri">' + linked.length + ' thẻ</span></div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pri btn-sm" data-act="exportSetSpec" data-id="' + esc(s.id) + '">⚡ Xuất Spec Thi Công + Lưu Drive</button>' +
          '<button type="button" class="btn btn-sm btn-red" data-act="delIdeaSet" data-id="' + esc(s.id) + '">✕</button>' +
        '</div></div>' +
        '<div style="display:flex;flex-direction:column;gap:4px;">' +
          linked.map(function (it, idx) {
            return '<div class="sub-txt">' + (idx + 1) + '. <b>[' + esc(it.impact || 'P1') + ']</b> ' + esc(it.title) + (it.fileHint ? ' — <code>' + esc(it.fileHint) + '</code>' : '') + '</div>';
          }).join('') +
        '</div></div>';
    }).join('') || '<div class="card"><div class="sub-txt">Chưa có Idea Set nào. Sang ngăn <b>🧠 Kho Gom</b>, tick chọn 1–5 thẻ rồi bấm <b>📦 Gom Thành Idea Set</b>!</div></div>';
    return head + cards;
  }

  function renderSpecHistory(st) {
    var apps = window.HVAuto.getAllApps(st.customApps);
    var list = (st.specHistory || []).filter(function (h) {
      return ui.histApp === 'ALL' || h.appId === ui.histApp;
    });
    var bar = '<div class="card card-strong"><div class="card-hd"><h2 class="card-title">📜 Lịch Sử Super-Prompt &amp; Spec Đã Xuất</h2></div>' +
      '<div class="chip-row"><button type="button" class="chip ' + (ui.histApp === 'ALL' ? 'active' : '') + '" data-act="setHistApp" data-val="ALL">Mọi App</button>' +
      apps.map(function (a) { return '<button type="button" class="chip ' + (ui.histApp === a.id ? 'active' : '') + '" data-act="setHistApp" data-val="' + esc(a.id) + '">' + esc(a.id) + '</button>'; }).join('') + '</div></div>';

    var cards = list.map(function (h) {
      return '<div class="card"><div class="card-hd">' +
        '<div><b>' + esc(h.title) + '</b> ' + window.HVViewsLearn.renderAppTags([h.appId]) + ' <span class="badge b-pur">' + esc(h.mode) + '</span> <span class="sub-txt">' + esc(h.createdAt || '') + '</span></div>' +
        '<div class="chip-row">' +
          (h.driveFileUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(h.driveFileUrl) + '" target="_blank" rel="noopener">📂 File Drive</a>' : '') +
          (h.driveFolderUrl ? '<a class="btn btn-sm" href="' + esc(h.driveFolderUrl) + '" target="_blank" rel="noopener">📁 Thư Mục</a>' : '') +
        '</div></div>' +
        '<div class="prompt-pre" id="spHist_' + esc(h.id) + '">' + esc(h.content) + '</div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pri btn-sm" data-act="copyEl" data-src="spHist_' + esc(h.id) + '">📋 Copy Lại</button>' +
          '<button type="button" class="chip ' + (h.outcome === 'good' ? 'active' : '') + '" data-act="rateSpec" data-id="' + esc(h.id) + '" data-val="good">🔥 Chạy Ngon</button>' +
          '<button type="button" class="chip ' + (h.outcome === 'fix' ? 'active' : '') + '" data-act="rateSpec" data-id="' + esc(h.id) + '" data-val="fix">⚠️ Cần Chỉnh</button>' +
          '<button type="button" class="btn btn-sm btn-amb" data-act="cloneSpecV2" data-id="' + esc(h.id) + '">🔁 Nâng Cấp v2</button>' +
          (h.lockRulesText ? '<button type="button" class="btn btn-sm btn-grn" data-act="copySpecRules" data-id="' + esc(h.id) + '">🔒 Copy Luật GEMINI.md</button>' : '') +
        '</div></div>';
    }).join('') || '<div class="card"><div class="sub-txt">Mỗi khi bạn bấm Xuất Spec từ Idea Set hoặc Toàn Cảnh App (Tab 5), hệ thống tự động lưu cứng bản Spec tại đây và lên Google Drive!</div></div>';
    return bar + cards;
  }

  function renderVerifyAndFomo(st) {
    var q = window.HVAuto.stripVN(ui.fomoQ);
    var logs = (st.verifyLog || []).filter(function (v) {
      return !q || window.HVAuto.stripVN(v.topic + ' ' + v.idea + ' ' + v.verdictTitle + ' ' + v.factCheck).indexOf(q) !== -1;
    });
    var bar = '<div class="card card-strong"><div class="card-hd"><h2 class="card-title">🛡️ Lịch Sử Thẩm Định &amp; Kho Chống FOMO</h2>' +
      '<button type="button" class="btn btn-pur btn-sm" data-act="openVerifyModal" data-topic="Ý tưởng mới trên mạng" data-uid="">🔬 Thẩm Định Mới</button></div>' +
      '<input type="search" class="inp" data-in="fomoSearch" value="' + esc(ui.fomoQ) + '" placeholder="🔍 Tra cứu xem công cụ/mẹo này đã từng bị loại FOMO chưa..."></div>';
    var cards = logs.map(function (v) {
      var cls = v.verdict === 'REJECT_FOMO' ? 'b-err' : (v.verdict === 'SCALE_UP' ? 'b-pri' : 'b-ok');
      return '<div class="card"><div class="card-hd"><div><span class="badge ' + cls + '">' + esc(v.verdict) + '</span> <b>' + esc(v.verdictTitle || v.topic) + '</b> <span class="sub-txt">' + esc(v.date || '') + '</span></div>' +
        '<div class="chip-row">' + window.HVViewsLearn.renderAppTags(v.apps) +
        (v.driveFileUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(v.driveFileUrl) + '" target="_blank" rel="noopener">📂 Báo Cáo Drive</a>' : '') + '</div></div>' +
        '<div class="sub-txt"><b>Ý tưởng gốc:</b> ' + esc(v.idea) + '</div>' +
        '<div style="font-size:14.5px;margin-top:4px;">' + esc(v.factCheck || '') + '</div></div>';
    }).join('') || '<div class="card"><div class="sub-txt">Chưa có hồ sơ thẩm định nào. Bấm nút 🔬 trên thanh đỉnh để kiểm chứng bất kỳ ý tưởng/công cụ nào bạn thấy trên mạng!</div></div>';
    return bar + cards;
  }

  async function buildAndSaveBatchSpec(appId, title, itemsList) {
    var st = window.HVSync.getState();
    var lockLines = itemsList.map(function (x) { return x.lockRule; }).filter(Boolean);
    var body = [
      '# SPEC THI CÔNG THEO ĐỢT — APP: ' + appId + ' (' + title + ')',
      '- Công cụ thi công khuyến nghị: Google Antigravity (Tier S) | Nhánh: staging (CẤM đẩy thẳng main)',
      '- Quy tắc bắt buộc: Đọc GEMINI.md trước -> Trình bày Plan -> Sửa Diff từng mảnh <=420 dòng/file -> Không chạm Vùng Cấm Đụng -> Chạy QA Gate.',
      '',
      '## DANH SÁCH MỤC CẦN XỬ LÝ (' + itemsList.length + ' MỤC — CÔ LẬP 100% CHO ' + appId + '):'
    ];
    itemsList.forEach(function (it, i) {
      body.push((i + 1) + '. [' + (it.impact || 'P1') + '] ' + it.title);
      if (it.detail) body.push('   - Chi tiết: ' + it.detail);
      if (it.fileHint) body.push('   - Vị trí file: ' + it.fileHint);
      if (it.noGo) body.push('   - Vùng cấm đụng: ' + it.noGo);
      if (it.testCheck) body.push('   - Tiêu chí Đậu/Trượt: ' + it.testCheck);
    });
    if (lockLines.length) {
      body.push('', '## LUẬT BẮT BUỘC KHẮC VÀO GEMINI.md & BUG_LEDGER.md SAU KHI XONG:');
      lockLines.forEach(function (l) { body.push('- ' + l); });
    }
    var fullText = body.join('\n');
    var leaks = window.HVAuto.checkCrossAppLeakage(appId, fullText);
    if (leaks.length) {
      fullText = '⚠️ [CẢNH BÁO CHỐNG LẪN NGỮ CẢNH]: Phát hiện từ khóa thuộc App khác (' + leaks.map(function (x) { return x.foreignApp + ':' + x.marker; }).join(', ') + ') — AI chỉ được xử lý trên ' + appId + '!\n\n' + fullText;
    }

    window.HVApp.copyText(fullText, '⚡ Đã copy Spec & đang lưu vào thư mục ' + appId + ' trên Drive...');
    var stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
    var drv = await window.HVSync.apiPost({
      action: 'saveMarkdownDoc', category: 'SPEC_BATCH', appId: appId,
      fileName: 'SPEC_' + appId + '_' + stamp + '.md', content: fullText
    });
    st.specHistory = st.specHistory || [];
    st.specHistory.unshift({
      id: 'SPC_' + Date.now().toString(36), appId: appId, mode: 'SPEC ĐỢT (Tier S)', title: title,
      content: fullText, lockRulesText: lockLines.map(function (l) { return '- ' + l; }).join('\n'),
      outcome: '', createdAt: new Date().toLocaleDateString('vi-VN'),
      driveFileUrl: (drv && drv.ok) ? drv.driveFileUrl : '',
      driveFolderUrl: (drv && drv.ok) ? drv.driveFolderUrl : ''
    });
    window.HVSync.saveImmediate();
    ui.sub = 'history';
    window.HVApp.render();
    if (drv && drv.ok) window.HVApp.toast('✅ Đã lưu Spec lên Drive (' + appId + ') & vào Lịch Sử Spec!');
  }

  function handleAction(act, el) {
    var st = window.HVSync.getState();
    if (act === 'setT4Sub') { ui.sub = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'setK4Kind') { ui.filtKind = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'setK4App') { ui.filtApp = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'setK4Impact') { ui.filtImpact = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'setHistApp') { ui.histApp = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'clearPickedItems') { ui.pickedIds = []; window.HVApp.render(); return true; }
    if (act === 'cycleItemStatus') {
      var it = (st.items || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
      if (it) {
        it.status = it.status === 'new' ? 'picked' : (it.status === 'picked' ? 'done' : 'new');
        window.HVSync.saveImmediate(); window.HVApp.render();
      }
      return true;
    }
    if (act === 'openCreateSetFromPicked') {
      var apps = window.HVAuto.getAllApps(st.customApps);
      var defApp = ui.filtApp !== 'ALL' ? ui.filtApp : 'S16';
      window.HVModals.open('📦 Gom ' + ui.pickedIds.length + ' Thẻ Thành Idea Set',
        '<div style="display:flex;flex-direction:column;gap:8px;"><input id="setNewName" class="inp" placeholder="Tên chiến dịch (VD: Đợt 1 — Vá P0 MedFlow)"><select id="setNewApp" class="sel">' +
        apps.map(function (a) { return '<option value="' + esc(a.id) + '"' + (a.id === defApp ? ' selected' : '') + '>Cô lập cho App: ' + esc(a.name) + '</option>'; }).join('') + '</select></div>',
        '<button type="button" class="btn btn-pri" data-act="saveNewIdeaSet">💾 Lưu Idea Set</button>');
      return true;
    }
    if (act === 'saveNewIdeaSet') {
      var nm = String((document.getElementById('setNewName') || {}).value || '').trim();
      var aid = (document.getElementById('setNewApp') || {}).value || 'S16';
      if (!nm) { window.HVApp.toast('Hãy đặt tên cho Idea Set!'); return true; }
      st.ideaSets = st.ideaSets || [];
      st.ideaSets.unshift({ id: 'SET_' + Date.now().toString(36), appId: aid, name: nm, itemIds: ui.pickedIds.slice(), createdAt: new Date().toLocaleDateString('vi-VN') });
      ui.pickedIds = []; ui.sub = 'sets';
      window.HVSync.saveImmediate(); window.HVModals.close(); window.HVApp.render();
      window.HVApp.toast('📦 Đã tạo Idea Set cho ' + aid + '!');
      return true;
    }
    if (act === 'delIdeaSet') {
      st.ideaSets = (st.ideaSets || []).filter(function (x) { return x.id !== el.getAttribute('data-id'); });
      window.HVSync.saveImmediate(); window.HVApp.render(); return true;
    }
    if (act === 'exportSetSpec') {
      var sObj = (st.ideaSets || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
      if (!sObj) return true;
      var itemsL = (st.items || []).filter(function (x) { return (sObj.itemIds || []).indexOf(x.id) !== -1; });
      buildAndSaveBatchSpec(sObj.appId, sObj.name, itemsL);
      return true;
    }
    if (act === 'quickExportPickedSpec') {
      var picked = (st.items || []).filter(function (x) { return ui.pickedIds.indexOf(x.id) !== -1; });
      var targetApp = ui.filtApp !== 'ALL' ? ui.filtApp : ((picked[0] && picked[0].apps && picked[0].apps[0]) || 'NEW_APP');
      ui.pickedIds = [];
      buildAndSaveBatchSpec(targetApp, 'Xuất nhanh ' + picked.length + ' thẻ', picked);
      return true;
    }
    if (act === 'rateSpec') {
      var sp = (st.specHistory || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
      if (sp) { sp.outcome = sp.outcome === el.getAttribute('data-val') ? '' : el.getAttribute('data-val'); window.HVSync.saveImmediate(); window.HVApp.render(); }
      return true;
    }
    if (act === 'copySpecRules') {
      var sp2 = (st.specHistory || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
      if (sp2 && sp2.lockRulesText) window.HVApp.copyText(sp2.lockRulesText, '🔒 Đã copy Luật Khóa để dán vào GEMINI.md!');
      return true;
    }
    if (act === 'cloneSpecV2') {
      var sp3 = (st.specHistory || []).find(function (x) { return x.id === el.getAttribute('data-id'); });
      if (!sp3) return true;
      window.HVModals.open('🔁 Nâng Cấp Bản v2 (' + sp3.appId + ')',
        '<textarea id="v2SpecTa" class="ta" style="min-height:220px;">' + esc(sp3.content) + '\n\n## BỔ SUNG V2 (RÀNG BUỘC CHẶT HƠN):\n- </textarea>',
        '<button type="button" class="btn btn-pri" data-act="saveSpecV2" data-app="' + esc(sp3.appId) + '" data-title="' + esc(sp3.title + ' (v2)') + '">💾 Lưu v2 Lên Drive &amp; Copy</button>');
      return true;
    }
    if (act === 'saveSpecV2') {
      var txt2 = String((document.getElementById('v2SpecTa') || {}).value || '').trim();
      var ap = el.getAttribute('data-app') || 'NEW_APP', ti = el.getAttribute('data-title') || 'Spec v2';
      window.HVApp.copyText(txt2, '✅ Đã copy bản v2!');
      window.HVSync.apiPost({ action: 'saveMarkdownDoc', category: 'SPEC_BATCH', appId: ap, fileName: 'SPEC_V2_' + ap + '_' + Date.now() + '.md', content: txt2 }).then(function (drv) {
        st.specHistory.unshift({ id: 'SPC_' + Date.now().toString(36), appId: ap, mode: 'SPEC v2', title: ti, content: txt2, outcome: '', createdAt: new Date().toLocaleDateString('vi-VN'), driveFileUrl: (drv && drv.ok) ? drv.driveFileUrl : '', driveFolderUrl: (drv && drv.ok) ? drv.driveFolderUrl : '' });
        window.HVSync.saveImmediate(); window.HVModals.close(); window.HVApp.render();
      });
      return true;
    }
    return false;
  }

  function handleInput(k, val) {
    if (k === 't4Search') { ui.q = val; window.HVApp.render(); var el = document.querySelector('[data-in="t4Search"]'); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } return true; }
    if (k === 'fomoSearch') { ui.fomoQ = val; window.HVApp.render(); var el2 = document.querySelector('[data-in="fomoSearch"]'); if (el2) { el2.focus(); el2.setSelectionRange(el2.value.length, el2.value.length); } return true; }
    return false;
  }

  function handleChange(k, el) {
    if (k === 'pickItemChk') {
      var id = el.getAttribute('data-id');
      if (el.checked) { if (ui.pickedIds.indexOf(id) === -1) ui.pickedIds.push(id); }
      else ui.pickedIds = ui.pickedIds.filter(function (x) { return x !== id; });
      window.HVApp.render();
      return true;
    }
    return false;
  }

  return { ui: ui, renderTab4: renderTab4, handleAction: handleAction, handleInput: handleInput, handleChange: handleChange };
})();
