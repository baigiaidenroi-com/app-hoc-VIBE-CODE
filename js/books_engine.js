/* FILE: js/books_engine.js | DONG CO DA SACH, 8 MANG, 24 CUM & LAZY-LOAD AN TOAN 2GB RAM (v3.1.0) */
window.HVBooks = (function () {
  var loadedScripts = {};
  var dynamicBooks = [];
  var dynamicDict = [];
  var dynamicPrompts = [];
  var externalLoader = null;

  function registerBook(bookObj) {
    if (!bookObj || !bookObj.id) return;
    if (bookObj.chapters && bookObj.chapters.length) {
      var idx = dynamicBooks.findIndex(function (b) { return b.id === bookObj.id; });
      if (idx === -1) dynamicBooks.push(bookObj); else dynamicBooks[idx] = bookObj;
    }
    if (bookObj.units && window.HV_DATA) {
      window.HV_DATA.bookUnits = window.HV_DATA.bookUnits || {};
      Object.assign(window.HV_DATA.bookUnits, bookObj.units);
    }
    if (Array.isArray(bookObj.dict)) {
      dynamicDict = dynamicDict.filter(function (d) { return d.source !== bookObj.id; });
      bookObj.dict.forEach(function (d) { dynamicDict.push(Object.assign({ source: bookObj.id }, d)); });
    }
    if (Array.isArray(bookObj.prompts)) {
      dynamicPrompts = dynamicPrompts.filter(function (p) { return p.source !== bookObj.id; });
      bookObj.prompts.forEach(function (p) { dynamicPrompts.push(Object.assign({ source: bookObj.id }, p)); });
    }
  }

  function unregisterBook(bookId) {
    if (!bookId || bookId === 'CORE_4APP' || bookId === 'KHOA_36') return false;
    var bk = dynamicBooks.find(function (b) { return b.id === bookId; });
    dynamicBooks = dynamicBooks.filter(function (b) { return b.id !== bookId; });
    dynamicDict = dynamicDict.filter(function (d) { return d.source !== bookId; });
    dynamicPrompts = dynamicPrompts.filter(function (p) { return p.source !== bookId; });
    if (bk && bk.units && window.HV_DATA && window.HV_DATA.bookUnits) {
      Object.keys(bk.units).forEach(function (uid) { delete window.HV_DATA.bookUnits[uid]; });
    }
    return true;
  }

  function getClusterInfo(itemId, fallbackCluster) {
    var m = (window.HV_CLUSTER_MAP && window.HV_CLUSTER_MAP[itemId]) || null;
    if (m) return { primary: m.primary, secondary: m.secondary || '' };
    return { primary: fallbackCluster || 'M05.1', secondary: '' };
  }

  function normalizeCoreBook(meta) {
    var tiers = (window.HV_REGISTRY && window.HV_REGISTRY.tiers) || [];
    var chapters = tiers.map(function (t) {
      return {
        id: 'CORE_' + t.id, code: t.id, title: t.title, sub: t.sub, gate: t.gate || '', color: meta.color,
        items: (t.units || []).map(function (u) {
          var cl = getClusterInfo(u.id, 'M05.1');
          return {
            id: u.id, bookId: meta.id, bookIcon: meta.icon, bookShort: meta.shortTitle, bookColor: meta.color,
            badgeCls: meta.badgeCls, chapterId: 'CORE_' + t.id, chapterCode: t.id,
            title: u.title, goal: u.goal, apps: u.apps || [], terms: u.terms || [],
            topics: (window.HV_TOPIC_MAP && window.HV_TOPIC_MAP[u.id]) || ['M05'],
            primaryCluster: cl.primary, secondaryCluster: cl.secondary,
            isExt: false, sideCount: ((window.HV_DATA.extSide && window.HV_DATA.extSide[u.id] && window.HV_DATA.extSide[u.id].links) || []).length
          };
        })
      };
    });
    var total = chapters.reduce(function (s, c) { return s + c.items.length; }, 0);
    return Object.assign({}, meta, { chapters: chapters, totalItems: total });
  }

  function normalizeExt36Book(meta) {
    var stages = window.HV_EXT36_REGISTRY || [];
    var chapters = stages.map(function (cg) {
      return {
        id: 'EXT_' + cg.id, code: cg.id, title: cg.title.replace(' (Khóa 36 Bài)', ''), sub: cg.sub, gate: '', color: meta.color,
        items: (cg.lessons || []).map(function (ls) {
          var cl = getClusterInfo(ls.id, 'M01.1');
          return {
            id: ls.id, bookId: meta.id, bookIcon: meta.icon, bookShort: meta.shortTitle, bookColor: meta.color,
            badgeCls: meta.badgeCls, chapterId: 'EXT_' + cg.id, chapterCode: cg.id,
            title: ls.title, goal: ls.goal, apps: ls.apps || [], terms: ls.terms || [],
            topics: (window.HV_TOPIC_MAP && window.HV_TOPIC_MAP[ls.id]) || ['M01'],
            primaryCluster: cl.primary, secondaryCluster: cl.secondary,
            relatedCore: ls.relatedCore || [], pdf: ls.pdf || '', num: ls.num, isExt: true, sideCount: 0
          };
        })
      };
    });
    var total = chapters.reduce(function (s, c) { return s + c.items.length; }, 0);
    return Object.assign({}, meta, { chapters: chapters, totalItems: total });
  }

  function normalizeCustomBook(meta) {
    var chapters = (meta.chapters || []).map(function (ch) {
      return {
        id: meta.id + '_' + ch.id, code: ch.code || ch.id, title: ch.title, sub: ch.sub || '', gate: ch.gate || '', color: meta.color || '#0d9488',
        items: (ch.items || []).map(function (it) {
          var cl = getClusterInfo(it.id, it.primaryCluster || 'M08.1');
          return Object.assign({
            bookId: meta.id, bookIcon: meta.icon || '📗', bookShort: meta.shortTitle || meta.title,
            bookColor: meta.color || '#0d9488', badgeCls: meta.badgeCls || 'b-ext',
            chapterId: meta.id + '_' + ch.id, chapterCode: ch.code || ch.id,
            apps: [], terms: [], topics: it.topics || ['M08'],
            primaryCluster: it.primaryCluster || cl.primary,
            secondaryCluster: it.secondaryCluster || cl.secondary,
            isExt: true, sideCount: 0
          }, it);
        })
      };
    });
    var total = chapters.reduce(function (s, c) { return s + c.items.length; }, 0);
    return Object.assign({}, meta, { chapters: chapters, totalItems: total });
  }

  function getBooks() {
    var list = [];
    (window.HV_BOOK_CATALOG || []).forEach(function (meta) {
      if (meta.sourceType === 'core') list.push(normalizeCoreBook(meta));
      else if (meta.sourceType === 'ext36') list.push(normalizeExt36Book(meta));
      else list.push(normalizeCustomBook(meta));
    });
    dynamicBooks.forEach(function (db) {
      if (!list.some(function (x) { return x.id === db.id; })) list.push(normalizeCustomBook(db));
    });
    return list;
  }

  function getAllItems() {
    var all = [];
    getBooks().forEach(function (b) {
      b.chapters.forEach(function (ch) { ch.items.forEach(function (it) { all.push(it); }); });
    });
    return all;
  }

  function getAllDict() {
    var base = (window.HV_DATA && window.HV_DATA.dict) || [];
    var seen = {}, out = [];
    var strip = (window.HVAuto && window.HVAuto.stripVN) || function (s) { return String(s || '').toLowerCase(); };
    base.forEach(function (d) {
      var k = strip(d.name || '');
      if (k) seen[k] = out.length;
      out.push(d);
    });
    dynamicDict.forEach(function (d) {
      var k = strip(d.name || '');
      if (k && seen[k] !== undefined) {
        var orig = out[seen[k]];
        var tag = '[' + (d.refFile || d.source || 'Sách mới') + ']';
        if (d.plain && String(orig.evidence || '').indexOf(tag) === -1) {
          out[seen[k]] = Object.assign({}, orig, { evidence: String(orig.evidence || '') + ' | ' + tag + ': ' + d.plain });
        }
      } else {
        if (k) seen[k] = out.length;
        out.push(d);
      }
    });
    return out;
  }

  function getAllPrompts(customPrompts) {
    var base = (window.HV_DATA && window.HV_DATA.prompts) || [];
    return base.concat(dynamicPrompts).concat(customPrompts || []);
  }

  function getClusterItems(clusterId) {
    return getAllItems().filter(function (it) {
      return it.primaryCluster === clusterId || it.secondaryCluster === clusterId;
    });
  }

  function findItemMeta(itemId) {
    var books = getBooks();
    for (var bi = 0; bi < books.length; bi++) {
      var book = books[bi], flat = [];
      book.chapters.forEach(function (c) { c.items.forEach(function (it) { flat.push({ item: it, chapter: c }); }); });
      for (var i = 0; i < flat.length; i++) {
        if (flat[i].item.id === itemId) {
          return {
            item: flat[i].item, book: book, chapter: flat[i].chapter,
            prevId: i > 0 ? flat[i - 1].item.id : '',
            nextId: i < flat.length - 1 ? flat[i + 1].item.id : ''
          };
        }
      }
    }
    return null;
  }

  function getLessonData(itemId) {
    var d = window.HV_DATA || {};
    return (d.units && d.units[itemId]) || (d.extUnits && d.extUnits[itemId]) || (d.bookUnits && d.bookUnits[itemId]) || null;
  }

  function loadScriptOnce(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(true); };
      s.onerror = function () {
        delete loadedScripts[src];
        reject(new Error('Không tải được ' + src));
      };
      document.body.appendChild(s);
    });
    return loadedScripts[src];
  }

  function ensureBookLoaded(bookId) {
    var book = getBooks().find(function (b) { return b.id === bookId; });
    if (!book) return Promise.resolve(false);
    if (book.scripts && book.scripts.length) {
      return Promise.all(book.scripts.map(loadScriptOnce)).then(function () { return true; });
    }
    if (externalLoader) return Promise.resolve(externalLoader(bookId));
    return Promise.resolve(true);
  }

  function ensureAllCatalogBooksLoaded() {
    var list = getBooks().filter(function (b) { return b.scripts && b.scripts.length; });
    return Promise.all(list.map(function (b) { return ensureBookLoaded(b.id).catch(function () { return false; }); }));
  }

  function calcProgress(items, st) {
    var done = 0, fuzzy = 0, total = (items || []).length;
    (items || []).forEach(function (it) {
      var ps = (st.progress && st.progress[it.id] && st.progress[it.id].status) || 'todo';
      if (ps === 'done') done++; else if (ps === 'fuzzy') fuzzy++;
    });
    return { done: done, fuzzy: fuzzy, total: total, pct: Math.round((done / Math.max(1, total)) * 100) };
  }

  return {
    registerBook: registerBook, unregisterBook: unregisterBook, setExternalLoader: function (fn) { externalLoader = fn; },
    getBooks: getBooks, getAllItems: getAllItems, getAllDict: getAllDict, getAllPrompts: getAllPrompts,
    getClusterItems: getClusterItems, findItemMeta: findItemMeta, getLessonData: getLessonData,
    ensureBookLoaded: ensureBookLoaded, ensureAllCatalogBooksLoaded: ensureAllCatalogBooksLoaded, calcProgress: calcProgress
  };
})();
