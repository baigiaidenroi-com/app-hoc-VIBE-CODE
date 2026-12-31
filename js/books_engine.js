/* FILE: js/books_engine.js | DONG CO TU SACH DA KHO, 8 MANG, QUIZ POOL & LAZY-LOAD (v3.1.0) */
window.HVBooks = (function () {
  var loadedScripts = {};
  var dynamicBooks = [];

  function registerBook(bookObj) {
    if (!bookObj || !bookObj.id) return;
    var idx = dynamicBooks.findIndex(function (b) { return b.id === bookObj.id; });
    if (idx === -1) dynamicBooks.push(bookObj); else dynamicBooks[idx] = bookObj;
    if (bookObj.units && window.HV_DATA) {
      window.HV_DATA.bookUnits = window.HV_DATA.bookUnits || {};
      Object.assign(window.HV_DATA.bookUnits, bookObj.units);
    }
  }

  function syncPreloaded() {
    if (Array.isArray(window.HV_BOOKS_PRELOAD)) {
      window.HV_BOOKS_PRELOAD.forEach(registerBook);
    }
  }

  function normalizeCoreBook(meta) {
    var tiers = (window.HV_REGISTRY && window.HV_REGISTRY.tiers) || [];
    var chapters = tiers.map(function (t) {
      return {
        id: 'CORE_' + t.id, code: t.id, title: t.title, sub: t.sub, gate: t.gate || '', color: meta.color,
        items: (t.units || []).map(function (u) {
          return {
            id: u.id, bookId: meta.id, bookIcon: meta.icon, bookShort: meta.shortTitle, bookColor: meta.color,
            badgeCls: meta.badgeCls, chapterId: 'CORE_' + t.id, chapterCode: t.id,
            title: u.title, goal: u.goal, apps: u.apps || [], terms: u.terms || [],
            topics: (window.HV_TOPIC_MAP && window.HV_TOPIC_MAP[u.id]) || ['M05'],
            isExt: false, sideCount: ((window.HV_DATA.extSide && window.HV_DATA.extSide[u.id] && window.HV_DATA.extSide[u.id].links) || []).length
          };
        })
      };
    });
    return Object.assign({}, meta, { chapters: chapters, totalItems: chapters.reduce(function (s, c) { return s + c.items.length; }, 0) });
  }

  function normalizeExt36Book(meta) {
    var stages = window.HV_EXT36_REGISTRY || [];
    var chapters = stages.map(function (cg) {
      return {
        id: 'EXT_' + cg.id, code: cg.id, title: cg.title.replace(' (Khóa 36 Bài)', ''), sub: cg.sub, gate: '', color: meta.color,
        items: (cg.lessons || []).map(function (ls) {
          return {
            id: ls.id, bookId: meta.id, bookIcon: meta.icon, bookShort: meta.shortTitle, bookColor: meta.color,
            badgeCls: meta.badgeCls, chapterId: 'EXT_' + cg.id, chapterCode: cg.id,
            title: ls.title, goal: ls.goal, apps: ls.apps || [], terms: ls.terms || [],
            topics: (window.HV_TOPIC_MAP && window.HV_TOPIC_MAP[ls.id]) || ['M01'],
            relatedCore: ls.relatedCore || [], pdf: ls.pdf || '', num: ls.num, isExt: true, sideCount: 0
          };
        })
      };
    });
    return Object.assign({}, meta, { chapters: chapters, totalItems: chapters.reduce(function (s, c) { return s + c.items.length; }, 0) });
  }

  function normalizeCustomBook(meta) {
    var chapters = (meta.chapters || []).map(function (ch) {
      return {
        id: meta.id + '_' + ch.id, code: ch.code || ch.id, title: ch.title, sub: ch.sub || '', gate: ch.gate || '', color: meta.color || '#9333ea',
        items: (ch.items || []).map(function (it) {
          return Object.assign({
            bookId: meta.id, bookIcon: meta.icon || '📗', bookShort: meta.shortTitle || meta.title,
            bookColor: meta.color || '#9333ea', badgeCls: meta.badgeCls || 'b-pur',
            chapterId: meta.id + '_' + ch.id, chapterCode: ch.code || ch.id,
            apps: [], terms: [], topics: (window.HV_TOPIC_MAP && window.HV_TOPIC_MAP[it.id]) || it.topics || ['M02'],
            isExt: true, sideCount: 0
          }, it);
        })
      };
    });
    return Object.assign({}, meta, { chapters: chapters, totalItems: chapters.reduce(function (s, c) { return s + c.items.length; }, 0) });
  }

  function getBooks() {
    syncPreloaded();
    var list = [], seen = {};
    (window.HV_BOOK_CATALOG || []).forEach(function (meta) {
      if (meta.sourceType === 'core') { list.push(normalizeCoreBook(meta)); seen[meta.id] = true; }
      else if (meta.sourceType === 'ext36') { list.push(normalizeExt36Book(meta)); seen[meta.id] = true; }
      else if (meta.sourceType === 'custom_preload') {
        var pre = dynamicBooks.find(function (d) { return d.id === meta.id; });
        if (pre) { list.push(normalizeCustomBook(pre)); seen[meta.id] = true; }
      } else { list.push(normalizeCustomBook(meta)); seen[meta.id] = true; }
    });
    dynamicBooks.forEach(function (db) {
      if (!seen[db.id]) { list.push(normalizeCustomBook(db)); seen[db.id] = true; }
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

  function findItemMeta(itemId) {
    var all = getAllItems();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === itemId) {
        var books = getBooks();
        var book = books.find(function (b) { return b.id === all[i].bookId; }) || books[0];
        var ch = book.chapters.find(function (c) { return c.id === all[i].chapterId; }) || book.chapters[0];
        return { item: all[i], book: book, chapter: ch, prevId: i > 0 ? all[i - 1].id : '', nextId: i < all.length - 1 ? all[i + 1].id : '' };
      }
    }
    return null;
  }

  function getLessonData(itemId) {
    syncPreloaded();
    var d = window.HV_DATA || {};
    return (d.units && d.units[itemId]) || (d.extUnits && d.extUnits[itemId]) || (d.bookUnits && d.bookUnits[itemId]) || null;
  }

  function getAllQuizzes() {
    var out = [];
    getAllItems().forEach(function (it) {
      var data = getLessonData(it.id);
      if (!data || !Array.isArray(data.quiz)) return;
      data.quiz.forEach(function (q, qi) {
        out.push({
          qid: it.id + '_Q' + qi, lessonId: it.id, lessonTitle: it.title,
          bookId: it.bookId, bookIcon: it.bookIcon, bookColor: it.bookColor,
          topics: it.topics || [], q: q.q, options: q.options || [], ans: q.ans, explain: q.explain || ''
        });
      });
    });
    return out;
  }

  function loadScriptOnce(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = function () { resolve(true); }; s.onerror = function () { reject(new Error('Lỗi tải ' + src)); };
      document.body.appendChild(s);
    });
    return loadedScripts[src];
  }

  function ensureBookLoaded(bookId) {
    var book = getBooks().find(function (b) { return b.id === bookId; });
    if (!book || !book.scripts || !book.scripts.length) return Promise.resolve(true);
    return Promise.all(book.scripts.map(loadScriptOnce));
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
    registerBook: registerBook, getBooks: getBooks, getAllItems: getAllItems,
    findItemMeta: findItemMeta, getLessonData: getLessonData, getAllQuizzes: getAllQuizzes,
    ensureBookLoaded: ensureBookLoaded, calcProgress: calcProgress
  };
})();
