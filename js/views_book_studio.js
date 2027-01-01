/* FILE: js/views_book_studio.js | XUONG DUC SACH TRUC QUAN 4 BUOC (0 API KEY, COPY/TXT/PNG, GHEP 1-CLICK) (v3.2.0) */
window.HVBookStudio = (function () {
  var ui = {
    projects: [],
    activeProjId: '',
    activeBatchIdx: 0,
    scanningMsg: '',
    pasteErr: '',
    truncInfo: null,
    reSplitChars: 18500
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function nextBookCode() {
    var books = window.HVBooks ? window.HVBooks.getBooks() : [];
    var n = books.length + 1;
    while (books.some(function (b) { return b.id === ('B' + (n < 10 ? '0' + n : n)); })) n++;
    return 'B' + (n < 10 ? '0' + n : n);
  }

  function downloadTxt(filename, content) {
    var blob = new Blob([String(content || '')], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  async function refreshProjects() {
    ui.projects = await window.HVBookIDB.listProjects();
    if (ui.activeProjId && !ui.projects.some(function (p) { return p.id === ui.activeProjId; })) {
      ui.activeProjId = ui.projects[0] ? ui.projects[0].id : '';
    }
  }

  function getActiveProj() {
    return ui.projects.find(function (p) { return p.id === ui.activeProjId; }) || null;
  }

  function renderProjectList() {
    if (!ui.projects.length) return '<div class="sub-txt">Chưa có dự án đúc sách nào. Chọn 1 file PDF bên trên để soi bệnh &amp; cắt mẻ ngay!</div>';
    return '<div style="display:flex;flex-direction:column;gap:6px;">' + ui.projects.map(function (p) {
      var doneN = (p.batches || []).filter(function (b) { return b.status === 'done'; }).length;
      var totN = (p.batches || []).length;
      var isAct = p.id === ui.activeProjId;
      return '<div class="ls-row ' + (isAct ? 'is-fuzzy' : '') + '" style="border-left:4px solid ' + esc(p.color || '#059669') + ';">' +
        '<div class="ls-main" data-act="bsSelectProj" data-id="' + esc(p.id) + '">' +
          '<div class="ls-top"><b>' + esc((p.icon || '📗') + ' ' + p.bookId + ' — ' + p.title) + '</b>' +
            '<span class="badge ' + (p.mergedAt ? 'b-ok' : 'b-warn') + '">' + (p.mergedAt ? '✅ Đã lên Kệ' : (doneN + '/' + totN + ' mẻ')) + '</span></div>' +
          '<div class="ls-goal">' + esc(p.fileName) + ' · ' + p.totalPages + ' trang · 💾 Lưu trên máy' + (p.mergedAt ? ' · Có thể cập nhật lại từng mẻ lẻ' : '') + '</div>' +
        '</div>' +
        '<button type="button" class="btn btn-sm" data-act="bsDelProj" data-id="' + esc(p.id) + '" title="Xóa dự án nháp này">🗑️</button>' +
      '</div>';
    }).join('') + '</div>';
  }

  function renderTriageSummary(proj) {
    var r = proj.triageReport;
    if (!r) return '';
    var badN = (r.puaPages || []).length + (r.cmapPages || []).length + (r.emptyImgPages || []).length;
    var slop = r.slop || {};
    var slopBadge = slop.slopRisk === 'high' ? '<span class="badge b-err">🚨 NGHI AI-SLOP (Tech=' + slop.techDensity + ')</span>' :
      (slop.slopRisk === 'med' ? '<span class="badge b-warn">⚠️ Ít kỹ thuật (Tech=' + slop.techDensity + ')</span>' : '<span class="badge b-ok">🟢 Sách kỹ thuật thật (Tech=' + slop.techDensity + ')</span>');
    var puaWarn = badN > 2 ? ('<div class="ext-fomo-box" style="margin-top:8px;"><b>🔴 Phát hiện ' + badN + ' trang Ảnh/PUA/Vỡ Font</b> (PUA: ' + (r.puaPages || []).length + ', CMap: ' + (r.cmapPages || []).length + ', Ảnh: ' + (r.emptyImgPages || []).length + '). Bạn có thể bấm <b>📸 Tải PNG</b> gửi mắt Vision Gemini Pro ngay ở từng mẻ, hoặc dùng <b>PC Bridge RapidOCR (V3-C-B)</b>!</div>') : '';

    return '<div class="card">' +
      '<div class="card-hd"><h3 class="card-title">🔬 Bước 1: Khám Bệnh PDF 4 Chỉ Số (' + esc(proj.fileName) + ')</h3>' + slopBadge + '</div>' +
      '<div class="bs-kpi-grid">' +
        '<div class="bs-kpi"><b style="color:var(--grn);">' + r.cleanPages + '/' + r.totalPages + '</b><span>Trang chữ sạch</span></div>' +
        '<div class="bs-kpi"><b style="color:var(--pri);">' + (r.diagramPages || []).length + '</b><span>Trang sơ đồ (Residual-Ink)</span></div>' +
        '<div class="bs-kpi"><b style="color:var(--red);">' + badN + '</b><span>Trang PUA/CMap/Ảnh</span></div>' +
        '<div class="bs-kpi"><b>' + (proj.batches || []).length + ' mẻ</b><span>' + (slop.wordCount || 0) + ' từ sạch</span></div>' +
      '</div>' + puaWarn +
      '<div class="chip-row" style="margin-top:8px;">' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="bsCopyTriage30s">🔬 Copy Gói Thẩm Định 30 Giây</button>' +
        '<span class="sub-txt">Cỡ mẻ:</span>' +
        [14000, 18500, 22000].map(function (c) {
          return '<button type="button" class="chip ' + (ui.reSplitChars === c ? 'active' : '') + '" data-act="bsResplit" data-val="' + c + '">' + Math.round(c / 1000) + 'K ký tự</button>';
        }).join('') +
      '</div></div>';
  }

  function renderActiveBatch(proj) {
    var batches = proj.batches || [];
    if (!batches.length) return '';
    if (ui.activeBatchIdx >= batches.length) ui.activeBatchIdx = 0;
    var b = batches[ui.activeBatchIdx];
    var sp = window.HVStudioPrompt.buildBatchSuperPrompt(proj, ui.activeBatchIdx);
    var tk = window.HVStudioPrompt.estimateTokens(sp);
    var tkBadge = tk.level === 'over' ? '<span class="badge b-err">🔴 ~' + tk.tokens + ' token (Nên chọn cỡ mẻ nhỏ hơn!)</span>' :
      (tk.level === 'warn' ? '<span class="badge b-warn">🟠 ~' + tk.tokens + ' token</span>' : '<span class="badge b-ok">🟢 ~' + tk.tokens + ' token (Vùng vàng)</span>');

    var pills = '<div class="chip-row" style="margin-bottom:9px;">' + batches.map(function (it, idx) {
      var ic = it.status === 'done' ? '✅' : (it.status === 'need_patch' ? '🔴' : (it.status === 'copied' ? '🟡' : '⬜'));
      return '<button type="button" class="chip ' + (idx === ui.activeBatchIdx ? 'active' : '') + '" data-act="bsSelBatch" data-val="' + idx + '">' + ic + ' M' + it.index + ' (tr.' + it.pageStart + '–' + it.pageEnd + ')</button>';
    }).join('') + '</div>';

    var imgPages = [].concat(b.diagramPages || [], b.visionPages || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 10);
    var canBridgePng = Boolean(proj.bridgeJobId && window.HVBridge && window.HVBridge.isReady());
    var pngBar = imgPages.length ? (
      '<div class="field-pill" style="margin:7px 0;"><b>🖼️ Trang Sơ đồ / Cần Vision:</b> ' +
      ((window.HVPdfTriage.hasActiveFile(proj.id) || canBridgePng)
        ? imgPages.map(function (pn) { return '<button type="button" class="btn btn-sm" style="margin:2px;" data-act="bsExportPng" data-pno="' + pn + '">📸 PNG tr.' + pn + '</button>'; }).join('')
        : '<span class="sub-txt">Trang ' + imgPages.join(', ') + ' (chọn lại PDF hoặc mở PC Bridge để tải PNG)</span>') +
      (canBridgePng ? ' <button type="button" class="btn btn-sm btn-pri" data-act="brOpenPngDir" data-jid="' + esc(proj.bridgeJobId) + '">📂 Mở Thư Mục PNG</button>' : '') +
      '</div>'
    ) : '';

    var auditBox = '';
    if (b.audit) {
      var a = b.audit;
      auditBox = '<div class="' + (a.needPatch ? 'ext-fomo-box' : 'chk30-box') + '" style="margin-top:8px;">' +
        '<b>' + (a.needPatch ? '🔴 Hậu kiểm phát hiện điểm sót' : '✅ Hậu kiểm ĐẠT CHUẨN') + ' — Bảo toàn Anchor-Token: ' + a.retentionPct + '%</b>' +
        (a.missingAnchors && a.missingAnchors.length ? ('<div class="sub-txt">Thiếu từ khóa gốc: <code>' + esc(a.missingAnchors.join(', ')) + '</code></div>') : '') +
        (a.warnings && a.warnings.length ? ('<div class="sub-txt">Cảnh báo: ' + esc(a.warnings.join(' · ')) + '</div>') : '') +
        (a.needPatch ? ('<div class="chip-row" style="margin-top:6px;"><button type="button" class="btn btn-amb btn-sm" data-act="bsCopyPatch">🩹 Copy Prompt Vá Đích Danh</button><button type="button" class="btn btn-grn btn-sm" data-act="bsForcePass">⚡ Vẫn Chấp Nhận Mẻ Này</button></div>') : '') +
      '</div>';
    }

    var truncBox = '';
    if (ui.truncInfo && ui.truncInfo.token === b.token) {
      truncBox = '<div class="ext-fomo-box" style="margin-top:8px;"><b>✂️ Phát hiện Gemini Web bị cắt cụt JSON (thiếu thẻ đóng <code>&lt;&lt;&lt;HV_JSON_END&gt;&gt;&gt;</code>)!</b>' +
        '<div class="chip-row" style="margin:6px 0;"><button type="button" class="btn btn-pur btn-sm" data-act="bsCopyContinue">⏭️ Copy Lệnh Viết Tiếp Đúng Chỗ Cụt</button></div>' +
        '<textarea id="bsStitchTa" class="ta" style="min-height:70px;" placeholder="Dán phần viết tiếp của Gemini Pro vào đây để tự nối..."></textarea>' +
        '<button type="button" class="btn btn-pri btn-sm" style="margin-top:5px;" data-act="bsDoStitch">🔗 Nối Phần Tiếp &amp; Kiểm Toán</button></div>';
    }

    var doneCount = batches.filter(function (x) { return x.status === 'done'; }).length;
    return '<div class="card card-strong">' +
      '<div class="card-hd"><h3 class="card-title">⚙️ Bước 2–3: Đúc Từng Mẻ Bằng Gemini Web Pro (' + doneCount + '/' + batches.length + ' mẻ xong)</h3>' + tkBadge + '</div>' +
      pills +
      '<div class="sub-txt" style="margin-bottom:6px;"><b>Mẻ ' + b.index + ' (' + esc(b.token) + '):</b> ' + esc(b.heading) + ' · Trang ' + b.pageStart + '–' + b.pageEnd + '</div>' +
      pngBar +
      '<div class="chip-row" style="margin:8px 0;">' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="bsCopyPrompt">📋 Copy Super Prompt M' + b.index + '</button>' +
        '<button type="button" class="btn btn-sm" data-act="bsDownloadPromptTxt">💾 Tải Gói M' + b.index + ' (.txt kéo thả Gemini)</button>' +
      '</div>' +
      '<textarea id="bsJsonIn" class="ta" style="min-height:120px;font-family:Consolas,monospace;font-size:14px;" placeholder="Dán toàn bộ câu trả lời JSON của Gemini Web Pro cho ' + esc(b.token) + ' vào đây...">' + esc(b.rawJson || '') + '</textarea>' +
      (ui.pasteErr ? '<div class="sub-txt" style="color:var(--red);margin-top:4px;"><b>' + esc(ui.pasteErr) + '</b></div>' : '') +
      '<div class="chip-row" style="margin-top:7px;">' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="bsValidateBatch">✅ Kiểm Toán 4 Chốt &amp; Lưu M' + b.index + '</button>' +
        (ui.activeBatchIdx < batches.length - 1 ? '<button type="button" class="btn btn-sm" data-act="bsSelBatch" data-val="' + (ui.activeBatchIdx + 1) + '">Mẻ Tiếp (M' + (b.index + 1) + ') ▶</button>' : '') +
      '</div>' + truncBox + auditBox +
    '</div>' +
    '<div class="card" style="border-left:5px solid #16a34a;">' +
      '<div class="card-hd"><h3 class="card-title">🚀 Bước 4: Ghép Toàn Cuốn Lên Kệ Sách &amp; 24 Cụm A–Z</h3>' +
        '<span class="badge ' + (doneCount === batches.length ? 'b-ok' : 'b-warn') + '">' + doneCount + '/' + batches.length + ' mẻ đã duyệt</span></div>' +
      '<div class="sub-txt" style="margin-bottom:8px;">Lưu thẳng vào IndexedDB (0 cần deploy lại Vercel), ép Namespace <code>' + esc(proj.bookId) + '_</code> chống trùng ID và bảo toàn 100% tiến độ nếu cập nhật lại mẻ lẻ.</div>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-grn" data-act="bsMergeBook"' + (doneCount === 0 ? ' disabled' : '') + '>🔗 Ghép Lên Kệ Sách Ngay (' + doneCount + ' mẻ)</button>' +
        '<button type="button" class="btn btn-sm" data-act="bsExportBookJson"' + (doneCount === 0 ? ' disabled' : '') + '>⬇️ Xuất File Sách (.json)</button>' +
      '</div></div>';
  }

  function renderView(st) {
    var envWarn = window.HVBookIDB.detectEnvWarning();
    var proj = getActiveProj();
    var nextCode = nextBookCode();
    var hdr = '<div class="card card-strong">' +
      '<div class="card-hd"><div><h2 class="card-title">🏭 Xưởng Đúc Sách Trong App (Book Studio Lai 2 Chế Độ · v3.2.5)</h2>' +
        '<div class="sub-txt">0 API Key Free · Dùng Gemini Web Pro (Neon Cao / Xoay Acc Pro) · Lưu IndexedDB Hỗ trợ Web PDF.js + PC Bridge RapidOCR/.DOCX</div></div>' +
        '<div class="chip-row">' +
          '<label class="btn btn-sm" style="margin:0;">📥 Nạp Sách (.json)<input type="file" accept=".json" data-chg="bsImportBookJson" class="hidden"></label>' +
          '<button type="button" class="btn btn-sm" data-act="goTab" data-val="roadmap">◀ Về Tủ Sách</button>' +
        '</div></div>' +
      (envWarn ? '<div class="ext-fomo-box" style="margin:7px 0;">' + esc(envWarn) + '</div>' : '') +
      '<div class="grid-2" style="margin-top:8px;">' +
        '<input id="bsBookTitle" class="inp" placeholder="Tên cuốn sách mới (để trống tự lấy tên file PDF)...">' +
        '<div style="display:flex;gap:6px;">' +
          '<input id="bsBookId" class="inp" style="width:92px;" value="' + esc(nextCode) + '" title="Mã Namespace sách">' +
          '<select id="bsBookColor" class="sel"><option value="#059669">🟢 Xanh lá</option><option value="#db2777">🩷 Hồng đậm</option><option value="#ea580c">🟠 Cam</option><option value="#4f46e5">🟣 Chàm</option><option value="#0284c7">🔵 Xanh biển</option></select>' +
          '<select id="bsBookTier" class="sel" style="width:96px;"><option value="S">Tier S</option><option value="A">Tier A</option><option value="B">Tier B</option></select>' +
        '</div></div>' +
      '<div class="chip-row" style="margin-top:8px;">' +
        '<label class="btn btn-pri" style="margin:0;">📄 Chọn File PDF Để Khám Bệnh &amp; Cắt Mẻ<input type="file" accept=".pdf,application/pdf" data-chg="bsPickPdf" class="hidden"></label>' +
        (ui.scanningMsg ? '<span class="badge b-warn">' + esc(ui.scanningMsg) + '</span>' : '') +
      '</div></div>';

    var projCard = '<div class="card"><div class="card-hd"><h3 class="card-title">📂 Dự Án Đúc Sách Đang Lưu Trên Máy (' + ui.projects.length + ')</h3>' +
      '<span class="badge">' + (window.HVBookIDB.getPersistStatus() === 'persisted' ? '🔒 Storage Bền Vững' : '💾 Lưu Cục Bộ') + '</span></div>' +
      renderProjectList() + '</div>';

    var bridgeCard = window.HVBridge ? window.HVBridge.renderBridgeCardHtml() : '';
    return hdr + bridgeCard + projCard + (proj ? (renderTriageSummary(proj) + renderActiveBatch(proj)) : '');
  }

  async function openStudio(projIdInit) {
    await refreshProjects();
    if (projIdInit) ui.activeProjId = projIdInit;
    else if (!ui.activeProjId && ui.projects[0]) ui.activeProjId = ui.projects[0].id;
    window.HVApp.goTab('studio');
  }

  async function onPickPdfFile(file) {
    if (!file) return;
    var rawTitle = String((document.getElementById('bsBookTitle') || {}).value || '').trim() || file.name.replace(/\.pdf$/i, '');
    var bookId = String((document.getElementById('bsBookId') || {}).value || nextBookCode()).toUpperCase().replace(/[^A-Z0-9]/g, '') || nextBookCode();
    var color = (document.getElementById('bsBookColor') || {}).value || '#059669';
    var tier = (document.getElementById('bsBookTier') || {}).value || 'S';

    // If matching existing project fileName -> just attach file for PNG export without wiping batches!
    var cur = getActiveProj();
    if (cur && cur.fileName === file.name && !window.HVPdfTriage.hasActiveFile(cur.id)) {
      window.HVPdfTriage.rememberFile(cur.id, file);
      window.HVApp.toast('✅ Đã gắn lại file PDF gốc cho dự án "' + cur.title + '" — sẵn sàng xuất ảnh PNG!');
      window.HVApp.render();
      return;
    }

    ui.scanningMsg = '⏳ Đang tải PDF.js & quét 6 cảm biến...';
    ui.pasteErr = ''; ui.truncInfo = null;
    window.HVApp.render();
    try {
      var res = await window.HVPdfTriage.scanPdfFile(file, bookId, ui.reSplitChars, function (curP, totP) {
        if (curP === 1 || curP % 10 === 0 || curP === totP) {
          ui.scanningMsg = '⏳ Đang khám bệnh trang ' + curP + '/' + totP + '...';
          window.HVApp.render();
        }
      });
      var proj = {
        id: 'PRJ_' + bookId + '_' + Date.now().toString(36),
        bookId: bookId, title: rawTitle, shortTitle: rawTitle.slice(0, 14), icon: '📗',
        color: color, pubYear: 2026, trustTier: tier, includeInMaster: true,
        fileName: file.name, totalPages: res.report.totalPages,
        triageReport: res.report, compactPages: res.compactPages, batches: res.batches,
        mergedAt: 0
      };
      window.HVPdfTriage.rememberFile(proj.id, file);
      await window.HVBookIDB.saveProject(proj);
      await refreshProjects();
      ui.activeProjId = proj.id; ui.activeBatchIdx = 0; ui.scanningMsg = '';
      window.HVApp.toast('✅ Quét xong ' + proj.totalPages + ' trang → Chia thành ' + proj.batches.length + ' mẻ sạch!');
      window.HVApp.render();
    } catch (e) {
      ui.scanningMsg = '';
      window.HVApp.toast('❌ ' + (e && e.message || e));
      window.HVApp.render();
    }
  }

  function handleClick(act, el) {
    if (act === 'openBookStudio') { openStudio(el.getAttribute('data-id') || ''); return true; }
    if (act === 'bsSelectProj') { ui.activeProjId = el.getAttribute('data-id'); ui.activeBatchIdx = 0; ui.pasteErr = ''; ui.truncInfo = null; window.HVApp.render(); return true; }
    if (act === 'bsSelBatch') { ui.activeBatchIdx = Number(el.getAttribute('data-val') || 0); ui.pasteErr = ''; ui.truncInfo = null; window.HVApp.render(); return true; }
    if (act === 'bsDelProj') {
      var pid = el.getAttribute('data-id');
      window.HVBookIDB.deleteProject(pid).then(refreshProjects).then(function () { window.HVApp.render(); window.HVApp.toast('🗑️ Đã xóa dự án nháp.'); });
      return true;
    }
    var proj = getActiveProj();
    if (!proj) return false;
    var b = proj.batches && proj.batches[ui.activeBatchIdx];

    if (act === 'bsCopyTriage30s') {
      window.HVApp.copyText(window.HVStudioPrompt.buildTriage30sPrompt(proj), '🔬 Đã copy Gói Thẩm Định 30s — dán sang Gemini Pro chấm điểm sách!');
      return true;
    }
    if (act === 'bsResplit') {
      ui.reSplitChars = Number(el.getAttribute('data-val') || 18500);
      if (proj.compactPages && proj.compactPages.length) {
        proj.batches = window.HVPdfTriage.buildBatches(proj.compactPages, proj.bookId, ui.reSplitChars);
        ui.activeBatchIdx = 0;
        window.HVBookIDB.saveProject(proj).then(function () { window.HVApp.render(); window.HVApp.toast('🔄 Đã chia lại thành ' + proj.batches.length + ' mẻ!'); });
      }
      return true;
    }
    if (act === 'bsCopyPrompt' && b) {
      var sp = window.HVStudioPrompt.buildBatchSuperPrompt(proj, ui.activeBatchIdx);
      if (b.status === 'todo') { b.status = 'copied'; window.HVBookIDB.saveProject(proj); }
      window.HVApp.copyText(sp, '📋 Đã copy Super Prompt ' + b.token + ' dán sang Gemini Web Pro!');
      window.HVApp.render(); return true;
    }
    if (act === 'bsDownloadPromptTxt' && b) {
      var sp2 = window.HVStudioPrompt.buildBatchSuperPrompt(proj, ui.activeBatchIdx);
      if (b.status === 'todo') { b.status = 'copied'; window.HVBookIDB.saveProject(proj); }
      downloadTxt(b.token + '_SUPER_PROMPT.txt', sp2);
      window.HVApp.toast('💾 Đã tải ' + b.token + '_SUPER_PROMPT.txt — kéo thả vào Gemini Pro!');
      window.HVApp.render(); return true;
    }
    if (act === 'bsExportPng') {
      var pno = Number(el.getAttribute('data-pno'));
      var prm = (proj.bridgeJobId && window.HVBridge && window.HVBridge.isReady() && !window.HVPdfTriage.hasActiveFile(proj.id))
        ? window.HVBridge.downloadBridgePng(proj.bridgeJobId, pno, proj.bookId)
        : window.HVPdfTriage.downloadPagePng(proj.id, pno, proj.bookId);
      prm.then(function () { window.HVApp.toast('📸 Đã xuất PNG trang ' + pno + '!'); })
        .catch(function (e) { window.HVApp.toast('❌ ' + (e && e.message || e)); });
      return true;
    }
    if (act === 'bsValidateBatch' && b) {
      var raw = String((document.getElementById('bsJsonIn') || {}).value || '');
      b.rawJson = raw; ui.pasteErr = ''; ui.truncInfo = null;
      var r = window.HVStudioPrompt.parseAndAuditBatchJson(raw, b, proj.bookId);
      if (r.truncated) {
        ui.truncInfo = { token: b.token, continuePrompt: r.continuePrompt, partialRaw: r.partialRaw };
        window.HVApp.render(); return true;
      }
      if (!r.ok) { ui.pasteErr = r.error; window.HVApp.render(); return true; }
      b.parsed = r.data; b.audit = r.audit; b.status = r.audit.needPatch ? 'need_patch' : 'done';
      window.HVBookIDB.saveProject(proj).then(function () {
        window.HVApp.toast(b.status === 'done' ? ('✅ Mẻ ' + b.token + ' ĐẠT CHUẨN (' + r.audit.retentionPct + '%)!') : ('🔴 Mẻ ' + b.token + ' có điểm sót — bấm 🩹 Vá Đích Danh!'));
        window.HVApp.render();
      });
      return true;
    }
    if (act === 'bsCopyContinue' && ui.truncInfo) {
      window.HVApp.copyText(ui.truncInfo.continuePrompt, '⏭️ Đã copy lệnh viết tiếp đúng chỗ bị cắt cụt!');
      return true;
    }
    if (act === 'bsDoStitch' && b && ui.truncInfo) {
      var part2 = String((document.getElementById('bsStitchTa') || {}).value || '');
      var stitched = window.HVStudioPrompt.MARK_START + '\n' + ui.truncInfo.partialRaw + part2;
      b.rawJson = stitched; ui.truncInfo = null;
      var r2 = window.HVStudioPrompt.parseAndAuditBatchJson(stitched, b, proj.bookId);
      if (!r2.ok) { ui.pasteErr = r2.error || 'Vẫn chưa đủ dấu đóng JSON — thử copy tiếp!'; window.HVApp.render(); return true; }
      b.parsed = r2.data; b.audit = r2.audit; b.status = r2.audit.needPatch ? 'need_patch' : 'done';
      window.HVBookIDB.saveProject(proj).then(function () { window.HVApp.toast('🔗 Đã nối 2 mảnh & lưu Mẻ ' + b.token + '!'); window.HVApp.render(); });
      return true;
    }
    if (act === 'bsCopyPatch' && b && b.audit && b.audit.patchPrompt) {
      window.HVApp.copyText(b.audit.patchPrompt, '🩹 Đã copy Prompt vá đích danh cho ' + b.token + '!');
      return true;
    }
    if (act === 'bsForcePass' && b) {
      b.status = 'done'; if (b.audit) b.audit.needPatch = false;
      window.HVBookIDB.saveProject(proj).then(function () { window.HVApp.toast('✅ Đã duyệt thủ công Mẻ ' + b.token + '!'); window.HVApp.render(); });
      return true;
    }
    if (act === 'bsMergeBook') {
      var bk = window.HVStudioPrompt.compileBookFromProject(proj);
      window.HVBookIDB.saveBook(bk).then(function () {
        window.HVBooks.registerBook(bk);
        var st = window.HVStateV3.ensureState(window.HVSync.getState());
        st.customBooksIndex = (st.customBooksIndex || []).filter(function (x) { return x.id !== bk.id; });
        st.customBooksIndex.push({ id: bk.id, title: bk.title, shortTitle: bk.shortTitle, color: bk.color, totalUnits: Object.keys(bk.units).length, synced: false, localOnly: true, updatedAt: Date.now(), deletedAt: 0 });
        window.HVSync.saveImmediate();
        proj.mergedAt = Date.now();
        return window.HVBookIDB.saveProject(proj);
      }).then(function () {
        window.HVViewsRoadmap.ui.sub = 'books'; window.HVViewsRoadmap.ui.activeBookId = proj.bookId;
        window.HVApp.toast('🎉 Đã ghép "' + proj.title + '" lên Kệ Sách & 24 Cụm A–Z!');
        window.HVApp.goTab('roadmap');
      });
      return true;
    }
    if (act === 'bsExportBookJson') {
      var bk2 = window.HVStudioPrompt.compileBookFromProject(proj);
      downloadTxt('HV_BOOK_' + bk2.id + '.json', JSON.stringify(bk2, null, 2));
      window.HVApp.toast('⬇️ Đã xuất file sách HV_BOOK_' + bk2.id + '.json!');
      return true;
    }
    return false;
  }

  function handleChange(k, el) {
    if (k === 'bsPickPdf' && el.files && el.files[0]) {
      onPickPdfFile(el.files[0]); el.value = '';
      return true;
    }
    if (k === 'bsImportBookJson' && el.files && el.files[0]) {
      el.files[0].text().then(function (txt) {
        var bk = JSON.parse(txt);
        if (!bk || !bk.id || !bk.chapters || !bk.units) throw new Error('File JSON không đúng chuẩn Sách Học Viện!');
        return window.HVBookIDB.saveBook(bk).then(function () {
          window.HVBooks.registerBook(bk);
          var st = window.HVStateV3.ensureState(window.HVSync.getState());
          st.customBooksIndex = (st.customBooksIndex || []).filter(function (x) { return x.id !== bk.id; });
          st.customBooksIndex.push({ id: bk.id, title: bk.title, shortTitle: bk.shortTitle, color: bk.color, totalUnits: Object.keys(bk.units).length, synced: false, localOnly: true, updatedAt: Date.now(), deletedAt: 0 });
          window.HVSync.saveImmediate();
          window.HVApp.toast('📥 Đã nạp sách "' + bk.title + '" lên Kệ Sách!');
          window.HVApp.goTab('roadmap');
        });
      }).catch(function (e) { window.HVApp.toast('❌ ' + (e && e.message || e)); });
      el.value = '';
      return true;
    }
    return false;
  }

  async function importBridgeProject(proj) {
    await window.HVBookIDB.saveProject(proj);
    await refreshProjects();
    ui.activeProjId = proj.id; ui.activeBatchIdx = 0; ui.pasteErr = ''; ui.truncInfo = null;
    window.HVApp.toast('🌉 PC Bridge xong ' + proj.totalPages + ' trang → ' + (proj.batches || []).length + ' mẻ sẵn sàng!');
    window.HVApp.goTab('studio');
  }
  return { renderView: renderView, openStudio: openStudio, importBridgeProject: importBridgeProject, handleClick: handleClick, handleChange: handleChange };
})();
