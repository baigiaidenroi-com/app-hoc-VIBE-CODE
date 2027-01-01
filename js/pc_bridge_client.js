/* FILE: js/pc_bridge_client.js | KET NOI PC LOCAL BRIDGE 127.0.0.1:8770 + ZERO-COPY TOKEN + JOB NEN (v3.2.5) */
window.HVBridge = (function () {
  var BASE = 'http://127.0.0.1:8770';
  var SS_TOK = 'hv_pc_bridge_tok_v1';
  var ui = {
    online: false,
    hasToken: false,
    health: null,
    files: [],
    activeJob: null,
    enableOcr: true,
    errMsg: '',
    pollTimer: null
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }
  function getToken() { try { return sessionStorage.getItem(SS_TOK) || ''; } catch (e) { return ''; } }
  function setToken(t) { try { if (t) sessionStorage.setItem(SS_TOK, t); else sessionStorage.removeItem(SS_TOK); } catch (e) {} ui.hasToken = Boolean(t); }

  function initHandshake() {
    var jumpedStudio = false;
    try {
      var u = new URL(window.location.href);
      var tok = u.searchParams.get('bridge_token');
      if (tok) {
        setToken(tok.trim());
        u.searchParams.delete('bridge_token');
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } else {
        ui.hasToken = Boolean(getToken());
      }
      if (window.location.hash === '#studio') jumpedStudio = true;
    } catch (e) {}
    checkHealth(true).then(function (ok) {
      if (jumpedStudio && window.HVBookStudio) window.HVBookStudio.openStudio();
      else if (ok && !window.HVStateV3.isUserTypingOrModal() && window.HVApp) window.HVApp.render();
    });
  }

  async function bridgeFetch(path, opts) {
    var o = Object.assign({ mode: 'cors' }, opts || {});
    o.headers = Object.assign({}, o.headers || {});
    var tok = getToken();
    if (tok) o.headers['X-HV-Bridge-Token'] = tok;
    var resp = await fetch(BASE + path, o);
    return resp;
  }

  async function checkHealth(silent) {
    try {
      var r = await fetch(BASE + '/health', { mode: 'cors', cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      var data = await r.json();
      if (!data || !data.ok) throw new Error('Bad health');
      ui.online = true;
      ui.health = data;
      ui.errMsg = '';
      if (getToken()) await loadFilesList(true);
      return true;
    } catch (e) {
      ui.online = false;
      ui.health = null;
      if (!silent) ui.errMsg = 'Chưa thấy PC Bridge ở 127.0.0.1:8770 — hãy bấm đúp 4_MO_BRIDGE_DUC_SACH.bat trên Laptop!';
      return false;
    }
  }

  async function loadFilesList(silent) {
    if (!ui.online) return false;
    if (!getToken()) {
      if (!silent) ui.errMsg = 'Thiếu mã phiên Bridge — hãy bấm đúp lại 4_MO_BRIDGE_DUC_SACH.bat để tự bắt tay Token!';
      return false;
    }
    try {
      var r = await bridgeFetch('/api/files');
      var d = await r.json();
      if (!r.ok || !d.ok) throw new Error((d && d.error) || ('HTTP ' + r.status));
      ui.files = d.files || [];
      ui.errMsg = '';
      return true;
    } catch (e) {
      if (!silent) ui.errMsg = 'Lỗi đọc thư mục PC: ' + (e && e.message || e);
      return false;
    }
  }

  function stopPoll() {
    if (ui.pollTimer) { clearInterval(ui.pollTimer); ui.pollTimer = null; }
  }

  function startPoll(jobId) {
    stopPoll();
    ui.pollTimer = setInterval(async function () {
      try {
        var r = await bridgeFetch('/api/jobs/' + encodeURIComponent(jobId));
        var d = await r.json();
        if (!d || !d.ok || !d.job) return;
        ui.activeJob = d.job;
        if (d.job.status === 'done' && d.job.project) {
          stopPoll();
          await window.HVBookStudio.importBridgeProject(d.job.project);
          return;
        }
        if (d.job.status === 'error') {
          stopPoll();
          ui.errMsg = d.job.error || 'Lỗi xử lý Job trên PC Bridge.';
        }
        if (!window.HVStateV3.isUserTypingOrModal()) window.HVApp.render();
      } catch (e) {
        stopPoll();
      }
    }, 1200);
  }

  async function startFileJob(fileName) {
    var bookId = String((document.getElementById('bsBookId') || {}).value || 'B04').toUpperCase().replace(/[^A-Z0-9]/g, '') || 'B04';
    var title = String((document.getElementById('bsBookTitle') || {}).value || '').trim() || fileName.replace(/\.(pdf|docx)$/i, '');
    ui.errMsg = '';
    try {
      var r = await bridgeFetch('/api/jobs/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: fileName, bookId: bookId, title: title, maxChars: 18500, enableOcr: ui.enableOcr })
      });
      var d = await r.json();
      if (!r.ok || !d.ok) throw new Error((d && d.error) || 'Không khởi động được Job');
      ui.activeJob = { jobId: d.jobId, fileName: fileName, status: 'running', current: 0, total: 1, message: 'Đang chạy nền trên Laptop...' };
      window.HVApp.toast('🌉 Đã giao "' + fileName + '" cho PC Bridge xử lý nền!');
      window.HVApp.render();
      startPoll(d.jobId);
    } catch (e) {
      ui.errMsg = '❌ ' + (e && e.message || e);
      window.HVApp.render();
    }
  }

  async function downloadBridgePng(jobId, pageNo, bookId) {
    var r = await bridgeFetch('/api/jobs/' + encodeURIComponent(jobId) + '/png/' + pageNo);
    if (!r.ok) throw new Error('Không tải được PNG trang ' + pageNo + ' từ PC Bridge (HTTP ' + r.status + ').');
    var blob = await r.blob();
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = (bookId || 'BOOK') + '_Trang_' + pageNo + '.png';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }

  async function openPcFolder(which, jobId) {
    try {
      await bridgeFetch('/api/open-folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ which: which || 'input', jobId: jobId || '' })
      });
      window.HVApp.toast('📂 Đã mở thư mục trên Windows Explorer!');
    } catch (e) {
      window.HVApp.toast('❌ Không mở được thư mục PC Bridge.');
    }
  }

  function renderBridgeCardHtml() {
    var caps = (ui.health && ui.health.caps) || {};
    var statusPill = (ui.online && ui.hasToken)
      ? '<span class="badge b-ok">🟢 PC Bridge Đã Nối (127.0.0.1:8770)</span>'
      : (ui.online ? '<span class="badge b-warn">🟡 Bridge đang bật — Thiếu Token (Mở qua .bat)</span>' : '<span class="badge">⚪ PC Bridge chưa bật (Đang dùng Web PDF.js)</span>');

    var capRow = (ui.online && ui.health) ? (
      '<div class="chip-row" style="margin:6px 0;">' +
        '<span class="badge">Python ' + esc(ui.health.pythonVer) + '</span>' +
        '<span class="badge ' + (caps.hasFitz ? 'b-ok' : 'b-warn') + '">' + (caps.hasFitz ? '✅ PyMuPDF' : '⚠️ pypdf') + '</span>' +
        '<span class="badge ' + (caps.hasDocx ? 'b-ok' : 'b-warn') + '">' + (caps.hasDocx ? '✅ Word .DOCX' : '⚠️ Thiếu DOCX') + '</span>' +
        '<span class="badge ' + (caps.hasRapidOcr ? 'b-ok' : 'b-warn') + '">' + (caps.hasRapidOcr ? '✅ RapidOCR Offline' : '⚠️ Không có RapidOCR (Xuất PNG)') + '</span>' +
      '</div>'
    ) : '<div class="sub-txt" style="margin-top:5px;">Dùng cho <b>.DOCX</b>, sách <b>Scan CamScanner</b>, PDF vỡ font <b>PUA/CMap</b> (như <i>Practical Vibe Coding</i>) &amp; PDF nặng >20MB: nhấp đúp <code>4_MO_BRIDGE_DUC_SACH.bat</code> trên Laptop — Web sẽ tự bắt tay Token xanh!</div>';

    var jobHtml = '';
    if (ui.activeJob && ui.activeJob.status === 'running') {
      var pct = Math.round(((ui.activeJob.current || 0) / Math.max(1, ui.activeJob.total || 1)) * 100);
      jobHtml = '<div class="eli6-box" style="margin-top:8px;"><b>⏳ Job nền đang chạy trên Laptop (' + esc(ui.activeJob.fileName) + '): ' + pct + '%</b>' +
        '<div class="sub-txt">' + esc(ui.activeJob.message || '') + ' (Có Checkpoint từng trang — tắt tab cũng không mất!)</div>' +
        '<div class="prog-track" style="height:8px;margin-top:5px;"><div class="prog-fill" style="width:' + pct + '%"></div></div></div>';
    }

    var filesHtml = '';
    if (ui.online && ui.hasToken) {
      filesHtml = '<div style="margin-top:8px;">' +
        '<div class="chip-row" style="margin-bottom:6px;">' +
          '<button type="button" class="btn btn-pri btn-sm" data-act="brScanDir">🔄 Quét _01_SACH_CHO_DUC\\ (' + ui.files.length + ')</button>' +
          '<button type="button" class="btn btn-sm" data-act="brOpenInputDir">📂 Mở Thư Mục Thả Sách</button>' +
          '<button type="button" class="chip ' + (ui.enableOcr ? 'active' : '') + '" data-act="brToggleOcr">' + (ui.enableOcr ? '✅ Bật RapidOCR Offline' : '⬜ Tắt OCR (Chỉ xuất PNG)') + '</button>' +
        '</div>' +
        (ui.files.length ? ('<div style="display:flex;flex-direction:column;gap:5px;">' + ui.files.slice(0, 12).map(function (f) {
          return '<div class="ls-row" style="padding:6px 9px;">' +
            '<div class="ls-main"><b>' + (f.ext === 'docx' ? '📘 ' : '📕 ') + esc(f.name) + '</b> <span class="sub-txt">(' + f.sizeKb + ' KB)</span></div>' +
            '<button type="button" class="btn btn-grn btn-sm" data-act="brRunFile" data-fn="' + esc(f.name) + '">⚡ Xử Lý</button>' +
          '</div>';
        }).join('') + '</div>') : '<div class="sub-txt">Thư mục <code>_01_SACH_CHO_DUC\\</code> đang trống — thả file .pdf hoặc .docx vào rồi bấm Quét!</div>') +
      '</div>';
    }

    return '<div class="card" style="border-left:5px solid ' + (ui.online && ui.hasToken ? '#16a34a' : '#64748b') + ';">' +
      '<div class="card-hd"><h3 class="card-title">🌉 Chế Độ B: PC Local Bridge (S16 Offline OCR + .DOCX + 0-Upload)</h3>' +
        '<div class="chip-row">' + statusPill + '<button type="button" class="btn btn-sm" data-act="brPing">🩺 Kiểm Tra</button></div></div>' +
      capRow +
      (ui.errMsg ? '<div class="sub-txt" style="color:var(--red);margin-top:5px;"><b>' + esc(ui.errMsg) + '</b></div>' : '') +
      jobHtml + filesHtml +
    '</div>';
  }

  function handleClick(act, el) {
    if (act === 'brPing') {
      checkHealth(false).then(function (ok) {
        window.HVApp.toast(ok ? '🟢 PC Bridge đang hoạt động ngon lành!' : '⚪ Chưa thấy PC Bridge ở 127.0.0.1:8770');
        window.HVApp.render();
      });
      return true;
    }
    if (act === 'brScanDir') {
      loadFilesList(false).then(function () { window.HVApp.toast('🔄 Đã quét ' + ui.files.length + ' file trong _01_SACH_CHO_DUC\\!'); window.HVApp.render(); });
      return true;
    }
    if (act === 'brOpenInputDir') { openPcFolder('input', ''); return true; }
    if (act === 'brOpenPngDir') { openPcFolder('png', el.getAttribute('data-jid') || ''); return true; }
    if (act === 'brToggleOcr') { ui.enableOcr = !ui.enableOcr; window.HVApp.render(); return true; }
    if (act === 'brRunFile') { startFileJob(el.getAttribute('data-fn')); return true; }
    return false;
  }

  return {
    ui: ui, initHandshake: initHandshake, checkHealth: checkHealth,
    renderBridgeCardHtml: renderBridgeCardHtml, downloadBridgePng: downloadBridgePng,
    openPcFolder: openPcFolder, handleClick: handleClick,
    isReady: function () { return Boolean(ui.online && ui.hasToken); }
  };
})();
