/* FILE: js/state_sync.js | CHECKPOINT 2 LOP TRUNG THUC + DONG BO DRIVE (v1.1.0) */
window.HVSync = (function () {
  var LS_STATE = 'hv_master_state_v1', LS_CFG = 'hv_conn_cfg_v1';
  var DEFAULT_STATE = {
    rev: 1, updatedAt: '', lastUnitId: 'U0.1.1', dark: false, fontPx: 15,
    progress: {}, items: [], ideaSets: [], specHistory: [],
    promptMeta: {}, customPrompts: [], knowledgeOverlay: {},
    verifyLog: [], customApps: [], modelTiers: null, topicNotes: {}, promptOverrides: {}, matrixOverlay: {}, masterDocs: {}
  };

  var state = null, conn = { gasUrl: '', token: '', drive: null, v3Drive: null };
  var syncStatus = 'local', syncMsg = 'Chưa nối Drive';
  var dirty = false, inFlight = false, pendingAgain = false, debounceTimer = null, listeners = [];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function loadLocal() {
    try { state = Object.assign(clone(DEFAULT_STATE), JSON.parse(localStorage.getItem(LS_STATE) || 'null') || {}); }
    catch (e) { state = clone(DEFAULT_STATE); }
    try {
      var c = JSON.parse(localStorage.getItem(LS_CFG) || 'null');
      if (c && typeof c === 'object') {
        conn.gasUrl = String(c.gasUrl || '').trim();
        conn.token = String(c.token || '').trim();
        conn.drive = c.drive || null;
        conn.v3Drive = c.v3Drive || null;
      }
    } catch (e2) {}
    setSyncUi((conn.gasUrl && conn.token) ? 'ok' : 'local', (conn.gasUrl && conn.token) ? 'Sẵn sàng Drive' : 'Chưa nối Drive (Lưu máy)');
    return state;
  }

  function saveConn() { try { localStorage.setItem(LS_CFG, JSON.stringify(conn)); } catch (e) {} }

  function setSyncUi(st, msg) {
    syncStatus = st; syncMsg = msg;
    var pill = document.getElementById('hvSyncPill');
    if (pill) {
      pill.className = 'sync-pill ' + (st === 'ok' ? 'is-ok' : (st === 'busy' ? 'is-busy' : (st === 'err' ? 'is-err' : 'is-local')));
      pill.textContent = (st === 'ok' ? '🟢 ' : (st === 'busy' ? '🟡 ' : (st === 'err' ? '🔴 ' : '⚪ '))) + msg;
    }
    var drvBtn = document.getElementById('hvDriveTopBtn');
    if (drvBtn) {
      if (conn.drive && conn.drive.rootUrl) { drvBtn.href = conn.drive.rootUrl; drvBtn.classList.remove('hidden'); }
      else drvBtn.classList.add('hidden');
    }
  }

  function notify() { listeners.forEach(function (fn) { try { fn(state); } catch (e) {} }); }
  function onChange(fn) { listeners.push(fn); }

  function saveImmediate() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) {}
    notify();
    if (!conn.gasUrl || !conn.token) { setSyncUi('local', 'Đã lưu máy (Chưa nối Drive)'); return; }
    dirty = true;
    setSyncUi('busy', 'Chờ đẩy Drive...');
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(function () { flushToDrive(false); }, 1500);
  }

  async function apiPost(payload, timeoutMs) {
    if (!conn.gasUrl) return { ok: false, error: 'Chưa gắn link Apps Script (/exec) trong Cài đặt ⚙️.' };
    var body = Object.assign({}, payload, conn.token ? { token: conn.token } : {});
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var tmr = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 25000) : null;
    try {
      var resp = await fetch(conn.gasUrl, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(body), redirect: 'follow', signal: ctrl ? ctrl.signal : undefined
      });
      if (tmr) clearTimeout(tmr);
      var parsed = JSON.parse(await resp.text());
      if (parsed && parsed.authRequired) { conn.token = ''; saveConn(); setSyncUi('err', 'Cần đăng nhập PIN'); }
      return parsed;
    } catch (err) {
      if (tmr) clearTimeout(tmr);
      return { ok: false, networkError: true, error: 'Mất mạng hoặc máy chủ không phản hồi (' + String(err.message || err).slice(0, 60) + ')' };
    }
  }

  function mergeRemoteIntoLocal(remote) {
    if (!remote || typeof remote !== 'object') return;
    var mergeById = function (locArr, remArr) {
      var map = {};
      (remArr || []).forEach(function (x) { if (x && x.id) map[x.id] = x; });
      (locArr || []).forEach(function (x) { if (x && x.id && !map[x.id]) map[x.id] = x; });
      return Object.keys(map).map(function (k) { return map[k]; });
    };
    state.progress = Object.assign({}, remote.progress || {}, state.progress || {});
    state.promptMeta = Object.assign({}, remote.promptMeta || {}, state.promptMeta || {});
    state.knowledgeOverlay = Object.assign({}, remote.knowledgeOverlay || {}, state.knowledgeOverlay || {});
    state.topicNotes = Object.assign({}, remote.topicNotes || {}, state.topicNotes || {});
    state.promptOverrides = Object.assign({}, remote.promptOverrides || {}, state.promptOverrides || {});
    state.matrixOverlay = Object.assign({}, remote.matrixOverlay || {}, state.matrixOverlay || {});
    state.masterDocs = Object.assign({}, remote.masterDocs || {}, state.masterDocs || {});
    state.items = mergeById(state.items, remote.items);
    state.ideaSets = mergeById(state.ideaSets, remote.ideaSets);
    state.specHistory = mergeById(state.specHistory, remote.specHistory);
    state.customPrompts = mergeById(state.customPrompts, remote.customPrompts);
    state.verifyLog = mergeById(state.verifyLog, remote.verifyLog);
    state.customApps = mergeById(state.customApps, remote.customApps);
    if (!state.modelTiers && remote.modelTiers) state.modelTiers = remote.modelTiers;
    state.rev = Math.max(Number(state.rev || 1), Number(remote.rev || 1));
    try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) {}
  }

  async function flushToDrive(force) {
    if (!conn.gasUrl || !conn.token) return { ok: false, error: 'Chưa kết nối Drive.' };
    if (inFlight) { pendingAgain = true; return { ok: true, queued: true }; }
    inFlight = true; dirty = false;
    setSyncUi('busy', 'Đang lưu Drive...');
    try {
      var res = await apiPost({ action: 'pushState', state: state, baseRev: state.rev, force: Boolean(force) }, 25000);
      if (res && res.ok) {
        state.rev = Number(res.rev || state.rev);
        try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e) {}
        setSyncUi('ok', 'Đã lưu Drive (' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ')');
        return res;
      }
      if (res && res.conflict && res.serverState) {
        mergeRemoteIntoLocal(res.serverState);
        state.rev = Number(res.serverRev || state.rev);
        var res2 = await apiPost({ action: 'pushState', state: state, baseRev: state.rev, force: true }, 25000);
        if (res2 && res2.ok) {
          state.rev = Number(res2.rev || state.rev);
          try { localStorage.setItem(LS_STATE, JSON.stringify(state)); } catch (e2) {}
          notify(); setSyncUi('ok', 'Đã gộp & lưu Drive');
          return res2;
        }
      }
      dirty = true;
      setSyncUi('err', 'Lỗi Drive — Đã giữ ở máy');
      return res || { ok: false, error: 'Không lưu được lên Drive.' };
    } finally {
      inFlight = false;
      if (pendingAgain) { pendingAgain = false; setTimeout(function () { flushToDrive(false); }, 600); }
    }
  }

  async function pullFromDrive() {
    if (!conn.gasUrl || !conn.token) return { ok: false, error: 'Chưa đăng nhập Drive.' };
    setSyncUi('busy', 'Đang tải từ Drive...');
    var ov = await apiPost({ action: 'getDriveOverview' }, 20000);
    if (ov && ov.ok) { conn.drive = ov; saveConn(); }
    var ov3 = await apiPost({ action: 'v3GetOverview' }, 15000);
    if (ov3 && ov3.ok && ov3.v3Drive) { conn.v3Drive = ov3.v3Drive; saveConn(); }
    var res = await apiPost({ action: 'pullState' }, 20000);
    if (res && res.ok && res.state) {
      mergeRemoteIntoLocal(res.state);
      setSyncUi('ok', 'Đã đồng bộ Drive (' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ')');
      notify();
      return res;
    }
    setSyncUi('err', 'Không tải được Drive');
    return res;
  }

  function exportJsonBackup() {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url; a.download = 'HOC_VIEN_BACKUP_' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);
  }

  function importJsonBackup(rawText) {
    var parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object') throw new Error('File JSON không hợp lệ.');
    mergeRemoteIntoLocal(parsed);
    saveImmediate();
    return true;
  }

  function getState() { return state || loadLocal(); }
  function getConn() { return conn; }
  function setConnFields(gasUrl, token, drive) {
    if (gasUrl !== undefined) conn.gasUrl = String(gasUrl || '').trim();
    if (token !== undefined) conn.token = String(token || '').trim();
    if (drive !== undefined) conn.drive = drive;
    saveConn();
    setSyncUi((conn.gasUrl && conn.token) ? 'ok' : 'local', (conn.gasUrl && conn.token) ? 'Đã kết nối Drive' : 'Chưa nối Drive');
  }

  loadLocal();
  return {
    getState: getState, getConn: getConn, setConnFields: setConnFields, onChange: onChange,
    saveImmediate: saveImmediate, apiPost: apiPost, flushToDrive: flushToDrive, pullFromDrive: pullFromDrive,
    exportJsonBackup: exportJsonBackup, importJsonBackup: importJsonBackup,
    getStatus: function () { return { status: syncStatus, msg: syncMsg, dirty: dirty }; }
  };
})();
