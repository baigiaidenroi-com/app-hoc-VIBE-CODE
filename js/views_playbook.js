/* FILE: js/views_playbook.js | GIAO DIEN XUONG DUC 2 BO QUY TRINH MASTER A-Z + XUAT NLM + FULL VAULT (v3.3.0) */
window.HVPlaybookStudio = (function () {
  var ui = {
    docType: 'vibe',       // 'vibe' | 'agy'
    detailMode: 'compact', // 'compact' | 'full'
    stackId: 'web0d',      // 'web0d' | 'fullstack' | 'mobile'
    minTier: 'book',       // 'book' | 'staging' | 'steel'
    viewFmt: 'md',         // 'md' | 'plain'
    disabledBooks: {},
    compiled: null,
    savedDocs: [],
    nlmType: 'pillar',     // 'pillar' | 'book'
    nlmTarget: 'M01'
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function downloadFile(filename, content, mime) {
    var blob = new Blob([String(content || '')], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  async function refreshSavedDocs() {
    if (window.HVBookIDB && window.HVBookIDB.listPlaybookDocs) {
      ui.savedDocs = await window.HVBookIDB.listPlaybookDocs();
    }
  }

  function runCompile(st) {
    ui.compiled = window.HVPlaybookCompiler.compilePlaybook({
      docType: ui.docType, detailMode: ui.detailMode, stackId: ui.stackId,
      minTier: ui.minTier, disabledBooks: ui.disabledBooks
    }, st);
    return ui.compiled;
  }

  async function openPlaybookStudio() {
    await window.HVBooks.ensureAllCatalogBooksLoaded();
    await refreshSavedDocs();
    runCompile(window.HVStateV3.ensureState(window.HVSync.getState()));
    window.HVApp.goTab('playbook');
  }

  function renderCoverageBar(st) {
    var phases = ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8'];
    return '<div class="chip-row" style="margin:6px 0;">' + phases.map(function (p) {
      var cls = (window.HV_CLUSTERS || []).filter(function (c) { return c.phase === p; });
      var noted = cls.filter(function (c) { var n = st.clusterNotes && st.clusterNotes[c.id]; return n && !n.deletedAt && String(n.text || '').trim(); }).length;
      return '<span class="badge ' + (noted > 0 ? 'b-ok' : '') + '">' + p + ' · ' + cls.length + ' cụm' + (noted ? (' · 📝' + noted) : '') + '</span>';
    }).join('') + '</div>';
  }

  function renderView(st) {
    var s = window.HVStateV3.ensureState(st);
    var books = window.HVBooks.getBooks();
    var comp = ui.compiled || runCompile(s);
    var shownTxt = ui.viewFmt === 'plain' ? comp.plainText : comp.markdown;

    var cfgCard = '<div class="card card-strong">' +
      '<div class="card-hd"><div><h2 class="card-title">🏆 Xưởng Đúc 2 Bộ Quy Trình Master Full A–Z (0.1s)</h2>' +
        '<div class="sub-txt">Tự tổng hợp toàn bộ Kiến thức + Sổ Tay Cụm + Prompt đã chỉnh (✏️) + Luật Thép theo đúng 8 Pha P1..P8</div></div>' +
        '<button type="button" class="btn btn-sm" data-act="goTab" data-val="roadmap">◀ Về Tủ Sách</button></div>' +
      renderCoverageBar(s) +
      '<div class="seg-bar" style="margin:8px 0;">' +
        '<button type="button" class="seg-btn ' + (ui.docType === 'vibe' ? 'active' : '') + '" data-act="pbSetDoc" data-val="vibe">📘 DOC 1: Quy Trình Vibe Code Full A–Z</button>' +
        '<button type="button" class="seg-btn ' + (ui.docType === 'agy' ? 'active' : '') + '" data-act="pbSetDoc" data-val="agy">🤖 DOC 2: Sổ Tay Antigravity Full A–Z</button>' +
      '</div>' +
      '<div class="grid-2" style="margin-bottom:8px;">' +
        '<div><div class="sub-txt"><b>Hồ sơ công nghệ (Chống quy trình đá nhau):</b></div>' +
          '<select class="sel" data-chg="pbSetStack">' +
            Object.keys(window.HVPlaybookCompiler.STACK_PROFILES).map(function (k) {
              var sp = window.HVPlaybookCompiler.STACK_PROFILES[k];
              return '<option value="' + k + '"' + (ui.stackId === k ? ' selected' : '') + '>' + esc(sp.name) + '</option>';
            }).join('') +
          '</select></div>' +
        '<div><div class="sub-txt"><b>Chế độ &amp; Cấp kiểm chứng Prompt:</b></div>' +
          '<div class="chip-row" style="margin-top:4px;">' +
            [['compact', '📄 Gọn (5–8tr)'], ['full', '📚 Đầy đủ (15–20tr)']].map(function (m) {
              return '<button type="button" class="chip ' + (ui.detailMode === m[0] ? 'active' : '') + '" data-act="pbSetDetail" data-val="' + m[0] + '">' + m[1] + '</button>';
            }).join('') +
            [['book', '🧪 Mọi cấp'], ['staging', '🛠️ >=Staging'], ['steel', '🏆 Luật Thép']].map(function (t) {
              return '<button type="button" class="chip ' + (ui.minTier === t[0] ? 'active' : '') + '" data-act="pbSetTier" data-val="' + t[0] + '">' + t[1] + '</button>';
            }).join('') +
          '</div></div>' +
      '</div>' +
      '<div><div class="sub-txt" style="margin-bottom:4px;"><b>Công tắc chọn Sách đưa vào Master (tắt sách cũ tránh nhiễu):</b></div>' +
        '<div class="chip-row">' + books.map(function (b) {
          var on = !ui.disabledBooks[b.id];
          return '<button type="button" class="bk-pill ' + (on ? 'active' : '') + '" style="--bk-c:' + esc(b.color) + ';" data-act="pbToggleBook" data-val="' + esc(b.id) + '">' + (on ? '✅ ' : '⬜ ') + esc(b.icon + ' ' + b.shortTitle) + '</button>';
        }).join('') + '</div></div>' +
      '<div class="chip-row" style="margin-top:10px;">' +
        '<button type="button" class="btn btn-pri" data-act="pbRecompile">🏭 Đúc Lại Ngay (0.1s)</button>' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="pbCopyPlain">📋 Copy Plain Text (=> Dán Word)</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbDlMd">⬇️ Tải .MD</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbDlWord">📄 Tải .DOC (Mở Word / Google Docs)</button>' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="pbCopyProH1">✨ Tinh Luyện Pro Nửa 1 (P1–P4)</button>' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="pbCopyProH2">✨ Tinh Luyện Pro Nửa 2 (P5–P8)</button>' +
      '</div></div>';

    var outCard = '<div class="card">' +
      '<div class="card-hd"><h3 class="card-title">📄 Bản Đúc Sống (' + comp.stats.clustersUsed + ' cụm · ' + comp.stats.notesUsed + ' Sổ tay · ' + comp.stats.customPromptsUsed + ' Prompt đã sửa)</h3>' +
        '<div class="chip-row">' +
          '<button type="button" class="chip ' + (ui.viewFmt === 'md' ? 'active' : '') + '" data-act="pbSetFmt" data-val="md">Markdown</button>' +
          '<button type="button" class="chip ' + (ui.viewFmt === 'plain' ? 'active' : '') + '" data-act="pbSetFmt" data-val="plain">Plain Text (=>)</button>' +
          '<button type="button" class="btn btn-amb btn-sm" data-act="pbSaveVersion">💾 Lưu Bản Này (v' + (ui.savedDocs.length + 1) + ')</button>' +
        '</div></div>' +
      '<textarea id="pbPreviewTa" class="ta" style="min-height:240px;font-family:Consolas,monospace;font-size:12.2px;">' + esc(shownTxt) + '</textarea>' +
      '<div class="sub-txt" style="margin-top:5px;">💡 Mẹo: Sau khi tinh luyện 2 nửa trên <b>Gemini Pro</b>, bạn có thể dán thẳng bản hoàn chỉnh 10/10 vào ô trên rồi bấm <b>💾 Lưu Bản Này</b> để giữ lịch sử phiên bản trên máy!</div>' +
    '</div>';

    var histHtml = ui.savedDocs.length ? ('<div class="card"><div class="card-hd"><h3 class="card-title">🗂️ Lịch Sử Bản Master Đã Lưu (' + ui.savedDocs.length + ')</h3></div>' +
      ui.savedDocs.slice(0, 8).map(function (d) {
        return '<div class="ls-row" style="padding:6px 9px;"><div class="ls-main"><b>' + esc(d.title) + '</b> <span class="sub-txt">(' + esc(d.savedDate || '') + ' · ' + Math.round((d.content || '').length / 1024) + ' KB)</span></div>' +
          '<div class="chip-row"><button type="button" class="btn btn-sm" data-act="pbLoadSaved" data-id="' + esc(d.id) + '">👁️ Mở</button>' +
          '<button type="button" class="btn btn-sm" data-act="pbDelSaved" data-id="' + esc(d.id) + '">🗑️</button></div></div>';
      }).join('') + '</div>') : '';

    var nlmOpts = ui.nlmType === 'pillar'
      ? (window.HV_TOPICS || []).map(function (t) { return '<option value="' + esc(t.id) + '"' + (ui.nlmTarget === t.id ? ' selected' : '') + '>' + esc(t.icon + ' ' + t.title) + '</option>'; }).join('')
      : books.map(function (b) { return '<option value="' + esc(b.id) + '"' + (ui.nlmTarget === b.id ? ' selected' : '') + '>' + esc(b.icon + ' ' + b.title) + '</option>'; }).join('');

    var nlmCard = '<div class="card" style="border-left:5px solid #9333ea;">' +
      '<div class="card-hd"><h3 class="card-title">🎙️ Trạm Xuất Nguồn Sạch 1-Click Cho NotebookLM &amp; Sao Lưu Toàn Kho</h3></div>' +
      '<div class="chip-row" style="margin-bottom:7px;">' +
        '<button type="button" class="chip ' + (ui.nlmType === 'pillar' ? 'active' : '') + '" data-act="pbNlmType" data-val="pillar">Theo 8 Mảng (M01–M08)</button>' +
        '<button type="button" class="chip ' + (ui.nlmType === 'book' ? 'active' : '') + '" data-act="pbNlmType" data-val="book">Theo Từng Cuốn Sách</button>' +
        '<select class="sel" style="flex:1;min-width:200px;padding:5px 8px;font-size:12.5px;" data-chg="pbNlmTarget">' + nlmOpts + '</select>' +
      '</div>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="pbExportNlmTxt">📓 Tải Nguồn NotebookLM (.txt)</button>' +
        '<button type="button" class="btn btn-sm" data-act="pbExportNlmDoc">📄 Tải Mở Google Docs (.doc)</button>' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="exportFullVault">💾 Xuất Toàn Kho Offline (State + Sách + Playbook)</button>' +
        '<label class="btn btn-sm" style="margin:0;">⬆️ Phục Hồi Toàn Kho<input type="file" accept=".json" data-chg="importFullVaultFile" class="hidden"></label>' +
      '</div></div>';

    return cfgCard + outCard + histHtml + nlmCard;
  }

  function handleClick(act, el) {
    if (act === 'openPlaybookStudio') { openPlaybookStudio(); return true; }
    var st = window.HVStateV3.ensureState(window.HVSync.getState());
    if (act === 'pbSetDoc') { ui.docType = el.getAttribute('data-val'); runCompile(st); window.HVApp.render(); return true; }
    if (act === 'pbSetDetail') { ui.detailMode = el.getAttribute('data-val'); runCompile(st); window.HVApp.render(); return true; }
    if (act === 'pbSetTier') { ui.minTier = el.getAttribute('data-val'); runCompile(st); window.HVApp.render(); return true; }
    if (act === 'pbSetFmt') { ui.viewFmt = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'pbToggleBook') { var bid = el.getAttribute('data-val'); ui.disabledBooks[bid] = !ui.disabledBooks[bid]; runCompile(st); window.HVApp.render(); return true; }
    if (act === 'pbRecompile') { runCompile(st); window.HVApp.render(); window.HVApp.toast('🏭 Đã đúc xong bản mới trong 0.1 giây!'); return true; }

    var comp = ui.compiled || runCompile(st);
    var curTa = (document.getElementById('pbPreviewTa') || {}).value;
    if (act === 'pbCopyPlain') {
      var pt = ui.viewFmt === 'plain' && curTa ? curTa : window.HVPlaybookCompiler.toCleanPlainText(curTa || comp.markdown);
      window.HVApp.copyText(pt, '📋 Đã copy 100% Plain Text (=>) sạch dán thẳng MS Word!'); return true;
    }
    if (act === 'pbDlMd') {
      downloadFile('HV_MASTER_' + ui.docType.toUpperCase() + '_' + ui.stackId + '.md', curTa || comp.markdown, 'text/markdown;charset=utf-8');
      window.HVApp.toast('⬇️ Đã tải file Markdown .md!'); return true;
    }
    if (act === 'pbDlWord') {
      var docHtml = window.HVPlaybookCompiler.toWordHtmlDoc(comp.title, curTa || comp.markdown);
      downloadFile('HV_MASTER_' + ui.docType.toUpperCase() + '.doc', docHtml, 'application/msword;charset=utf-8');
      window.HVApp.toast('📄 Đã tải file .doc — mở trực tiếp bằng MS Word hoặc tải lên Google Docs!'); return true;
    }
    if (act === 'pbCopyProH1' || act === 'pbCopyProH2') {
      var half = act === 'pbCopyProH1' ? 'H1' : 'H2';
      window.HVApp.copyText(window.HVPlaybookCompiler.buildProRefinePrompt(comp, half), '✨ Đã copy gói tinh luyện ' + half + ' dán sang Gemini Web Pro!');
      return true;
    }
    if (act === 'pbSaveVersion') {
      var txtSave = curTa || comp.markdown;
      var rec = { id: 'PB_' + ui.docType.toUpperCase() + '_' + Date.now().toString(36), title: (ui.docType === 'agy' ? '🤖 Antigravity' : '📘 Vibe Code') + ' Master v' + (ui.savedDocs.length + 1) + ' (' + ui.stackId + ')', content: txtSave, savedDate: new Date().toLocaleString('vi-VN') };
      window.HVBookIDB.savePlaybookDoc(rec).then(refreshSavedDocs).then(function () { window.HVApp.toast('💾 Đã lưu ' + rec.title + ' vào kho IndexedDB!'); window.HVApp.render(); });
      return true;
    }
    if (act === 'pbLoadSaved') {
      var hit = ui.savedDocs.find(function (d) { return d.id === el.getAttribute('data-id'); });
      if (hit) { ui.compiled = Object.assign({}, comp, { markdown: hit.content, plainText: window.HVPlaybookCompiler.toCleanPlainText(hit.content) }); ui.viewFmt = 'md'; window.HVApp.render(); window.HVApp.toast('👁️ Đã nạp lại ' + hit.title); }
      return true;
    }
    if (act === 'pbDelSaved') {
      window.HVBookIDB.deleteProject(el.getAttribute('data-id')).then(refreshSavedDocs).then(function () { window.HVApp.render(); window.HVApp.toast('🗑️ Đã xóa bản lưu cũ.'); });
      return true;
    }
    if (act === 'pbNlmType') {
      ui.nlmType = el.getAttribute('data-val');
      ui.nlmTarget = ui.nlmType === 'pillar' ? 'M01' : ((window.HVBooks.getBooks()[0] || {}).id || 'CORE_4APP');
      window.HVApp.render(); return true;
    }
    if (act === 'pbExportNlmTxt' || act === 'pbExportNlmDoc') {
      window.HVBooks.ensureAllCatalogBooksLoaded().then(function () {
        var exp = window.HVPlaybookCompiler.buildNotebookLmExport(ui.nlmType, ui.nlmTarget, st);
        if (act === 'pbExportNlmTxt') downloadFile(exp.title + '.txt', exp.text, 'text/plain;charset=utf-8');
        else downloadFile(exp.title + '.doc', window.HVPlaybookCompiler.toWordHtmlDoc(exp.title, exp.text), 'application/msword;charset=utf-8');
        window.HVApp.toast('🎙️ Đã xuất ' + exp.title + ' sẵn sàng nạp NotebookLM / Google Docs!');
      });
      return true;
    }
    if (act === 'exportFullVault') {
      window.HVBookIDB.exportFullOfflineVault().then(function (vault) {
        downloadFile('HV_FULL_VAULT_' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(vault, null, 2), 'application/json;charset=utf-8');
        window.HVApp.toast('💾 Đã xuất Toàn Kho Offline (' + vault.books.length + ' sách · ' + vault.playbooks.length + ' Playbook)!');
      });
      return true;
    }
    return false;
  }

  function handleChange(k, el) {
    if (k === 'pbSetStack') { ui.stackId = el.value; runCompile(window.HVStateV3.ensureState(window.HVSync.getState())); window.HVApp.render(); return true; }
    if (k === 'pbNlmTarget') { ui.nlmTarget = el.value; return true; }
    if (k === 'importFullVaultFile' && el.files && el.files[0]) {
      el.files[0].text().then(function (txt) { return window.HVBookIDB.importFullOfflineVault(txt); }).then(function (r) {
        window.HVModals.close(); window.HVApp.render();
        window.HVApp.toast('✅ Đã phục hồi Toàn Kho (' + r.books + ' sách · ' + r.projects + ' dự án · ' + r.playbooks + ' Playbook)!');
      }).catch(function (e) { window.HVApp.toast('❌ Lỗi phục hồi Vault: ' + (e && e.message || e)); });
      el.value = '';
      return true;
    }
    return false;
  }

  return { renderView: renderView, openPlaybookStudio: openPlaybookStudio, handleClick: handleClick, handleChange: handleChange };
})();
