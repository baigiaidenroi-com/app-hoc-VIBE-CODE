/* FILE: js/book_idb.js | KHO INDEXEDDB LRU 30 SACH + DU AN BOOK STUDIO + BAO VE EVICTION (v3.2.0) */
window.HVBookIDB = (function () {
  var DB_NAME = 'hv_book_vault_v1';
  var DB_VER = 1;
  var STORE_BOOKS = 'books';
  var STORE_PROJ = 'studio_projects';
  var LRU_LIMIT = 30;
  var dbPromise = null;
  var persistStatus = 'unknown';

  function hasIDB() {
    return typeof indexedDB !== 'undefined';
  }

  function detectEnvWarning() {
    var ua = (navigator && navigator.userAgent) || '';
    if (/Zalo/i.test(ua)) return '⚠️ Bạn đang mở trong Zalo WebView — hãy bấm "Mở bằng Chrome/Edge" trước khi dùng Xưởng Đúc Sách để tránh mất bản nháp!';
    if (!hasIDB()) return '⚠️ Trình duyệt hiện không hỗ trợ IndexedDB (chế độ Ẩn danh hạn chế). Hãy dùng Chrome/Edge bình thường!';
    return '';
  }

  function simpleChecksum(str) {
    var s = String(str || ''), h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
    }
    return ('00000000' + h.toString(16)).slice(-8);
  }

  function openDb() {
    if (!hasIDB()) return Promise.reject(new Error('IndexedDB không khả dụng'));
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      var req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(STORE_BOOKS)) db.createObjectStore(STORE_BOOKS, { keyPath: 'id' });
        if (!db.objectStoreNames.contains(STORE_PROJ)) db.createObjectStore(STORE_PROJ, { keyPath: 'id' });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { dbPromise = null; reject(req.error || new Error('Lỗi mở IndexedDB')); };
    });
    return dbPromise;
  }

  function txRun(storeName, mode, fn) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, mode);
        var st = tx.objectStore(storeName);
        var res;
        try { res = fn(st); } catch (e) { reject(e); return; }
        tx.oncomplete = function () { resolve(res && res.result !== undefined ? res.result : res); };
        tx.onerror = function () { reject(tx.error || new Error('Lỗi giao dịch IndexedDB')); };
        tx.onabort = function () { reject(tx.error || new Error('Giao dịch IndexedDB bị hủy')); };
      });
    });
  }

  function getAllFrom(storeName) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error || new Error('Lỗi đọc danh sách IndexedDB')); };
      });
    });
  }

  function getOneFrom(storeName, id) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, 'readonly');
        var req = tx.objectStore(storeName).get(id);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error || new Error('Lỗi đọc bản ghi')); };
      });
    });
  }

  function enforceLruBooks() {
    return getAllFrom(STORE_BOOKS).then(function (rows) {
      if (rows.length <= LRU_LIMIT) return;
      rows.sort(function (a, b) { return (a.lastAccessedAt || a.savedAt || 0) - (b.lastAccessedAt || b.savedAt || 0); });
      var toDrop = rows.slice(0, rows.length - LRU_LIMIT);
      return txRun(STORE_BOOKS, 'readwrite', function (st) {
        toDrop.forEach(function (r) { st.delete(r.id); });
      });
    }).catch(function () {});
  }

  function saveBook(bookObj) {
    if (!bookObj || !bookObj.id) return Promise.reject(new Error('Thiếu mã sách'));
    var clone = JSON.parse(JSON.stringify(bookObj));
    clone.schemaVersion = 1;
    clone.savedAt = Date.now();
    clone.lastAccessedAt = clone.savedAt;
    clone.checksum = simpleChecksum(JSON.stringify({ id: clone.id, chapters: clone.chapters, units: clone.units }));
    return txRun(STORE_BOOKS, 'readwrite', function (st) { return st.put(clone); })
      .then(function () { return enforceLruBooks(); })
      .then(function () { return clone; });
  }

  function getBook(bookId) {
    return getOneFrom(STORE_BOOKS, bookId).then(function (rec) {
      if (!rec) return null;
      var expected = simpleChecksum(JSON.stringify({ id: rec.id, chapters: rec.chapters, units: rec.units }));
      if (rec.checksum && rec.checksum !== expected) return null;
      rec.lastAccessedAt = Date.now();
      txRun(STORE_BOOKS, 'readwrite', function (st) { st.put(rec); }).catch(function () {});
      return rec;
    });
  }

  function listBooks() {
    return getAllFrom(STORE_BOOKS).catch(function () { return []; });
  }

  function deleteBook(bookId) {
    return txRun(STORE_BOOKS, 'readwrite', function (st) { return st.delete(bookId); });
  }

  function saveProject(proj) {
    if (!proj || !proj.id) return Promise.reject(new Error('Thiếu mã dự án'));
    var clone = JSON.parse(JSON.stringify(proj));
    clone.updatedAt = Date.now();
    return txRun(STORE_PROJ, 'readwrite', function (st) { return st.put(clone); }).then(function () { return clone; });
  }

  function listProjects() {
    return getAllFrom(STORE_PROJ).then(function (arr) {
      return arr.filter(function (x) { return x && String(x.id || '').indexOf('PB_') !== 0; })
        .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    }).catch(function () { return []; });
  }

  function savePlaybookDoc(docObj) {
    if (!docObj || !docObj.id) return Promise.reject(new Error('Thiếu mã Playbook'));
    var clone = JSON.parse(JSON.stringify(docObj));
    if (String(clone.id).indexOf('PB_') !== 0) clone.id = 'PB_' + clone.id;
    clone.updatedAt = Date.now();
    return txRun(STORE_PROJ, 'readwrite', function (st) { return st.put(clone); }).then(function () { return clone; });
  }

  function listPlaybookDocs() {
    return getAllFrom(STORE_PROJ).then(function (arr) {
      return arr.filter(function (x) { return x && String(x.id || '').indexOf('PB_') === 0; })
        .sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    }).catch(function () { return []; });
  }

  function exportFullOfflineVault() {
    var st = window.HVSync ? window.HVSync.getState() : {};
    return Promise.all([listBooks(), listProjects(), listPlaybookDocs()]).then(function (res) {
      return {
        vaultFormat: 'HV_FULL_VAULT_V1',
        appVersion: (window.HV_DATA && window.HV_DATA.version) || '3.3.0',
        exportedAt: new Date().toISOString(),
        state: st, books: res[0] || [], studioProjects: res[1] || [], playbooks: res[2] || []
      };
    });
  }

  function importFullOfflineVault(rawJsonText) {
    var pkg = JSON.parse(String(rawJsonText || ''));
    if (!pkg || !pkg.state) throw new Error('File không đúng định dạng Full Vault (.json) của Học Viện!');
    if (window.HVSync && window.HVSync.importJsonBackup) {
      window.HVSync.importJsonBackup(JSON.stringify(pkg.state));
    }
    var jobs = [];
    (pkg.books || []).forEach(function (b) { if (b && b.id) jobs.push(saveBook(b)); });
    (pkg.studioProjects || []).forEach(function (p) { if (p && p.id) jobs.push(saveProject(p)); });
    (pkg.playbooks || []).forEach(function (d) { if (d && d.id) jobs.push(savePlaybookDoc(d)); });
    return Promise.all(jobs).then(function () { return hydrateAllBooksToEngine(); }).then(function () {
      return { books: (pkg.books || []).length, projects: (pkg.studioProjects || []).length, playbooks: (pkg.playbooks || []).length };
    });
  }

  function getProject(projId) {
    return getOneFrom(STORE_PROJ, projId);
  }

  function deleteProject(projId) {
    return txRun(STORE_PROJ, 'readwrite', function (st) { return st.delete(projId); });
  }

  function requestPersistentStorage() {
    if (navigator && navigator.storage && navigator.storage.persist) {
      return navigator.storage.persist().then(function (granted) {
        persistStatus = granted ? 'persisted' : 'temporary';
        return persistStatus;
      }).catch(function () { persistStatus = 'temporary'; return persistStatus; });
    }
    persistStatus = 'temporary';
    return Promise.resolve(persistStatus);
  }

  function hydrateAllBooksToEngine() {
    if (!hasIDB() || !window.HVBooks) return Promise.resolve(0);
    requestPersistentStorage();
    return listBooks().then(function (rows) {
      var st = window.HVSync ? window.HVSync.getState() : {};
      var idxList = Array.isArray(st.customBooksIndex) ? st.customBooksIndex : [];
      var deadMap = {};
      idxList.forEach(function (m) { if (m && m.id && m.deletedAt) deadMap[m.id] = true; });
      var loaded = 0;
      rows.forEach(function (bk) {
        if (!bk || !bk.id || deadMap[bk.id]) return;
        window.HVBooks.registerBook(bk);
        loaded++;
      });
      return loaded;
    }).catch(function () { return 0; });
  }

  return {
    hasIDB: hasIDB, detectEnvWarning: detectEnvWarning, simpleChecksum: simpleChecksum,
    getPersistStatus: function () { return persistStatus; },
    requestPersistentStorage: requestPersistentStorage,
    saveBook: saveBook, getBook: getBook, listBooks: listBooks, deleteBook: deleteBook,
    saveProject: saveProject, listProjects: listProjects, getProject: getProject, deleteProject: deleteProject,
    savePlaybookDoc: savePlaybookDoc, listPlaybookDocs: listPlaybookDocs,
    exportFullOfflineVault: exportFullOfflineVault, importFullOfflineVault: importFullOfflineVault,
    hydrateAllBooksToEngine: hydrateAllBooksToEngine
  };
})();
