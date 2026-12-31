/* FILE: js/book_cache_idb.js | BO DEM INDEXEDDB LRU (TRAN 30 SACH NHE 2GB RAM) + TAI SACH DONG TU DRIVE (v3.2.0) */
window.HVBookCache = (function () {
  var DB_NAME = 'hv_books_lru_v1', STORE = 'books', MAX_BOOKS = 30;

  function openDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') { reject(new Error('No IndexedDB')); return; }
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' });
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function getCachedBook(bookId) {
    return openDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE, 'readonly');
        var req = tx.objectStore(STORE).get(bookId);
        req.onsuccess = function () { resolve(req.result ? req.result.data : null); };
        req.onerror = function () { resolve(null); };
      });
    }).catch(function () { return null; });
  }

  function putCachedBook(bookId, data) {
    return openDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE, 'readwrite');
        var st = tx.objectStore(STORE);
        st.put({ id: bookId, touchedAt: Date.now(), data: data });
        var allReq = st.getAll();
        allReq.onsuccess = function () {
          var rows = (allReq.result || []).sort(function (a, b) { return (a.touchedAt || 0) - (b.touchedAt || 0); });
          while (rows.length > MAX_BOOKS) {
            var oldest = rows.shift();
            if (oldest && oldest.id !== bookId) st.delete(oldest.id);
          }
        };
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    }).catch(function () { return false; });
  }

  async function syncDriveManifest() {
    var c = window.HVSync.getConn();
    if (!c.gasUrl || !c.token) return [];
    var res = await window.HVSync.apiPost({ action: 'v3GetLibraryManifest' }, 15000);
    if (!res || !res.ok || !res.manifest || !Array.isArray(res.manifest.books)) return [];
    res.manifest.books.forEach(function (meta) {
      if (!meta || !meta.id) return;
      var exists = (window.HV_BOOK_CATALOG || []).some(function (x) { return x.id === meta.id; });
      if (!exists) {
        window.HV_BOOK_CATALOG.push(Object.assign({ sourceType: 'drive_lazy', chapters: [], scripts: [] }, meta));
      }
    });
    return res.manifest.books;
  }

  async function loadDriveBook(bookId) {
    var cached = await getCachedBook(bookId);
    if (cached && cached.id) {
      window.HVBooks.registerBook(cached);
      return cached;
    }
    var res = await window.HVSync.apiPost({ action: 'v3GetBookJson', bookId: bookId }, 20000);
    if (res && res.ok && res.book) {
      await putCachedBook(bookId, res.book);
      window.HVBooks.registerBook(res.book);
      return res.book;
    }
    return null;
  }

  return { getCachedBook: getCachedBook, putCachedBook: putCachedBook, syncDriveManifest: syncDriveManifest, loadDriveBook: loadDriveBook };
})();
