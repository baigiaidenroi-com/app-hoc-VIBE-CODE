/* FILE: js/state_v3_guard.js | BAO VE STATE V3: TOMBSTONE, ANTI-MULTITAB, DEBOUNCE, PWA UPDATE (v3.1.0) */
window.HVStateV3 = (function () {
  var LS_STATE = 'hv_master_state_v1';
  var SOFT_CAP_KB = 400;
  var saveTimer = null;

  function nowMs() { return Date.now(); }

  function ensureState(st) {
    if (!st || typeof st !== 'object') return st;
    if (!st.clusterNotes || typeof st.clusterNotes !== 'object') st.clusterNotes = {};
    if (!st.promptOverrides || typeof st.promptOverrides !== 'object') st.promptOverrides = {};
    if (!st.matrixOverlay || typeof st.matrixOverlay !== 'object') st.matrixOverlay = {};
    if (!Array.isArray(st.focusQueue)) st.focusQueue = [];
    if (!Array.isArray(st.customBooksIndex)) st.customBooksIndex = [];
    if (!st.v3Meta || typeof st.v3Meta !== 'object') st.v3Meta = { schemaVer: 2 };
    if (Array.isArray(st.verifyLog) && st.verifyLog.length > 50) {
      st.verifyLog = st.verifyLog.slice(0, 50);
    }
    return st;
  }

  function mergeTimedMap(localMap, remoteMap) {
    var out = Object.assign({}, remoteMap || {});
    Object.keys(localMap || {}).forEach(function (k) {
      var l = localMap[k], r = out[k];
      if (!l || typeof l !== 'object') return;
      if (!r || typeof r !== 'object') { out[k] = l; return; }
      var lt = Number(l.updatedAt || l.deletedAt || 0);
      var rt = Number(r.updatedAt || r.deletedAt || 0);
      out[k] = (lt >= rt) ? l : r;
    });
    var cutoff = nowMs() - (30 * 24 * 3600 * 1000);
    Object.keys(out).forEach(function (k) {
      if (out[k] && out[k].deletedAt && out[k].deletedAt < cutoff) delete out[k];
    });
    return out;
  }

  function isUserTypingOrModal() {
    var ae = document.activeElement;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT')) return true;
    var ov = document.getElementById('hvModalOv');
    return Boolean(ov && ov.classList.contains('show'));
  }

  function safeReconcileFromStorage() {
    try {
      var raw = localStorage.getItem(LS_STATE);
      if (!raw || !window.HVSync) return;
      var other = JSON.parse(raw);
      if (!other || typeof other !== 'object') return;
      var st = ensureState(window.HVSync.getState());
      st.clusterNotes = mergeTimedMap(st.clusterNotes, other.clusterNotes);
      st.promptOverrides = mergeTimedMap(st.promptOverrides, other.promptOverrides);
      st.matrixOverlay = mergeTimedMap(st.matrixOverlay, other.matrixOverlay);
      if (Array.isArray(other.focusQueue) && Number(other.rev || 0) > Number(st.rev || 0)) {
        st.focusQueue = other.focusQueue.slice(0, 3);
      }
      if (!isUserTypingOrModal() && window.HVApp) window.HVApp.render();
    } catch (e) {}
  }

  function saveDebounced(delayMs) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      if (window.HVSync) window.HVSync.saveImmediate();
    }, delayMs || 300);
  }

  function flushPendingSave() {
    if (!saveTimer) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    if (window.HVSync) window.HVSync.saveImmediate();
  }

  function setClusterNote(cid, text) {
    var st = ensureState(window.HVSync.getState());
    var cur = st.clusterNotes[cid];
    var clean = String(text || '');
    var prevText = (cur && !cur.deletedAt && cur.text !== clean) ? cur.text : (cur && cur.prev || '');
    st.clusterNotes[cid] = {
      text: clean, prev: prevText, updatedAt: nowMs(), deletedAt: 0
    };
    saveDebounced(300);
  }

  function undoClusterNote(cid) {
    var st = ensureState(window.HVSync.getState());
    var cur = st.clusterNotes[cid];
    if (!cur || typeof cur.prev !== 'string') return false;
    var old = cur.prev;
    cur.prev = cur.text;
    cur.text = old;
    cur.updatedAt = nowMs();
    cur.deletedAt = 0;
    window.HVSync.saveImmediate();
    return true;
  }

  function toggleFocusItem(itemId) {
    var st = ensureState(window.HVSync.getState());
    var idx = st.focusQueue.indexOf(itemId);
    if (idx !== -1) {
      st.focusQueue.splice(idx, 1);
      window.HVSync.saveImmediate();
      return { ok: true, added: false };
    }
    if (st.focusQueue.length >= 3) {
      return { ok: false, msg: '🎯 Tiêu điểm tuần giữ tối đa 3 mục để chống quá tải — hãy gỡ 1 mục cũ trước!' };
    }
    st.focusQueue.push(itemId);
    window.HVSync.saveImmediate();
    return { ok: true, added: true };
  }

  function getStateSizeInfo() {
    var st = ensureState(window.HVSync ? window.HVSync.getState() : {});
    var bytes = 0;
    try { bytes = new Blob([JSON.stringify(st)]).size; } catch (e) { bytes = JSON.stringify(st).length; }
    var kb = Math.round((bytes / 1024) * 10) / 10;
    var pct = Math.min(100, Math.round((kb / SOFT_CAP_KB) * 100));
    return { kb: kb, capKb: SOFT_CAP_KB, pct: pct, level: pct >= 85 ? 'danger' : (pct >= 60 ? 'warn' : 'ok') };
  }

  function checkAppUpdate() {
    if (location.protocol.indexOf('http') !== 0) return;
    var curVer = (window.HV_DATA && window.HV_DATA.version) || '';
    if (!curVer) return;
    fetch('./version.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) {
      return r.ok ? r.json() : null;
    }).then(function (info) {
      if (!info || !info.version || info.version === curVer) return;
      var bar = document.getElementById('hvPwaBanner');
      if (!bar) return;
      bar.className = 'pwa-upd-bar';
      bar.innerHTML = '<span>🆕 Đã có bản mới <b>v' + window.HVViewsLearn.esc(info.version) + '</b> (' + window.HVViewsLearn.esc(info.stage || '') + ')</span>' +
        '<button type="button" class="btn btn-sm" data-act="applyPwaUpdate">🔄 Cập nhật ngay</button>';
    }).catch(function () {});
  }

  function applyPwaUpdate() {
    var done = function () { location.reload(); };
    if ('caches' in window) {
      caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); })
        .then(function () {
          if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) {
            return navigator.serviceWorker.getRegistrations().then(function (rs) {
              return Promise.all(rs.map(function (r) { return r.unregister(); }));
            });
          }
        }).finally(done);
    } else done();
  }

  function init() {
    if (window.HVSync) ensureState(window.HVSync.getState());
    window.addEventListener('storage', function (ev) {
      if (ev.key === LS_STATE) safeReconcileFromStorage();
    });
    window.addEventListener('pagehide', flushPendingSave);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flushPendingSave();
    });
    setTimeout(checkAppUpdate, 2500);
  }

  return {
    init: init, ensureState: ensureState, mergeTimedMap: mergeTimedMap,
    isUserTypingOrModal: isUserTypingOrModal, saveDebounced: saveDebounced, flushPendingSave: flushPendingSave,
    setClusterNote: setClusterNote, undoClusterNote: undoClusterNote, toggleFocusItem: toggleFocusItem,
    getStateSizeInfo: getStateSizeInfo, checkAppUpdate: checkAppUpdate, applyPwaUpdate: applyPwaUpdate
  };
})();
