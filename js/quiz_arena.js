/* FILE: js/quiz_arena.js | TRUNG TAM ON PHAN XA 5 CAU TU KHO 272 QUIZ DA SACH (v3.1.0) */
window.HVQuizArena = (function () {
  var session = { scope: 'ALL', pillar: 'ALL', questions: [], picked: {}, started: false };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function collectValidPool(st, scope, pillar) {
    var items = window.HVBooks.getAllItems();
    var pool = [];
    items.forEach(function (it) {
      var ps = (st.progress && st.progress[it.id] && st.progress[it.id].status) || 'todo';
      if (scope === 'DONE' && ps !== 'done') return;
      if (scope === 'FUZZY' && ps !== 'fuzzy') return;
      if (pillar !== 'ALL' && (it.topics || []).indexOf(pillar) === -1) return;
      var uData = window.HVBooks.getLessonData(it.id);
      if (!uData || !Array.isArray(uData.quiz)) return;
      uData.quiz.forEach(function (q, qi) {
        if (!q || !q.q || !Array.isArray(q.options) || q.options.length < 2) return;
        var ans = Number(q.ans);
        if (isNaN(ans) || ans < 0 || ans >= q.options.length) return;
        pool.push({
          uid: it.id, unitTitle: it.title, bookIcon: it.bookIcon, bookColor: it.bookColor,
          q: q.q, options: q.options, ans: ans, explain: q.explain || '', key: it.id + '_' + qi
        });
      });
    });
    return pool;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function startRound(scope, pillar) {
    var st = window.HVSync.getState();
    session.scope = scope || session.scope;
    session.pillar = pillar || session.pillar;
    var pool = collectValidPool(st, session.scope, session.pillar);
    session.questions = shuffle(pool).slice(0, 5);
    session.picked = {};
    session.started = true;
    renderModal(pool.length);
  }

  function renderModal(poolSize) {
    var st = window.HVSync.getState();
    var pOpts = '<option value="ALL">Tất cả 8 Mảng (M01–M08)</option>' +
      (window.HV_TOPICS || []).map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (session.pillar === t.id ? ' selected' : '') + '>' + esc(t.icon + ' ' + t.title) + '</option>';
      }).join('');

    var ctrl = '<div class="prompt-card" style="margin:0 0 10px;">' +
      '<div class="chip-row" style="margin-bottom:7px;">' +
        [['ALL', '🌐 Toàn kho'], ['DONE', '✅ Đã Hiểu'], ['FUZZY', '⚠️ Chuyên trị Lơ Mơ']].map(function (sc) {
          return '<button type="button" class="chip ' + (session.scope === sc[0] ? 'active' : '') + '" data-act="qaSetScope" data-val="' + sc[0] + '">' + sc[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
        '<select class="sel" style="flex:1;min-width:180px;padding:5px 8px;font-size:12.5px;" data-chg="qaSetPillar">' + pOpts + '</select>' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="qaRoll">🎲 Bốc 5 Câu Mới</button>' +
      '</div></div>';

    var totalQ = session.questions.length;
    var answered = Object.keys(session.picked).length;
    var correct = session.questions.filter(function (q, idx) { return session.picked[idx] === q.ans; }).length;

    var banner = '';
    if (totalQ && answered === totalQ) {
      banner = '<div class="qa-score-banner"><b>🏆 HOÀN THÀNH VÒNG ÔN: ' + correct + '/' + totalQ + ' CÂU ĐÚNG!</b>' +
        '<div class="sub-txt" style="margin-top:4px;">' + (correct === totalQ ? 'Phản xạ xuất sắc — đã thông toàn bộ 5 tình huống!' : 'Chạm vào mã bài ở các câu sai bên dưới để ôn lại ngay trong 30 giây.') + '</div></div>';
    }

    var body = '';
    if (!totalQ) {
      body = '<div class="card sub-txt">Chưa có câu Quiz nào khớp bộ lọc hiện tại (VD: bạn chưa đánh dấu bài nào là Đã Hiểu hoặc Lơ Mơ). Hãy chọn <b>🌐 Toàn kho</b> để luyện ngay!</div>';
    } else {
      body = '<div class="sub-txt" style="margin-bottom:6px;">Đang bốc ngẫu nhiên <b>' + totalQ + '</b> câu từ bể <b>' + (poolSize || totalQ) + '</b> câu hợp lệ (Đã làm: ' + answered + '/' + totalQ + ' · Đúng: ' + correct + '):</div>' +
        session.questions.map(function (q, idx) {
          var pk = session.picked[idx];
          return '<div class="qa-qbox">' +
            '<div class="card-hd" style="margin-bottom:4px;">' +
              '<b>Câu ' + (idx + 1) + ': ' + esc(q.q) + '</b>' +
              '<button type="button" class="badge" style="cursor:pointer;border:1px solid ' + esc(q.bookColor) + ';color:' + esc(q.bookColor) + ';" data-act="openUnit" data-id="' + esc(q.uid) + '">' + esc(q.bookIcon + ' ' + q.uid) + '</button>' +
            '</div>' +
            q.options.map(function (op, oi) {
              var cls = 'btn btn-sm qa-opt' + (pk !== undefined ? (oi === q.ans ? ' btn-grn' : (oi === pk ? ' btn-red' : '')) : '');
              return '<button type="button" class="' + cls + '" data-act="qaPick" data-qi="' + idx + '" data-oi="' + oi + '">' + esc(op) + '</button>';
            }).join('') +
            (pk !== undefined ? ('<div class="sub-txt" style="margin-top:6px;color:var(--grn);"><b>💡 Giải thích (' + esc(q.uid) + '):</b> ' + esc(q.explain) + '</div>') : '') +
          '</div>';
        }).join('');
    }

    window.HVModals.open('⚡ Ôn Phản Xạ 3 Phút (5 Câu Tình Huống)', ctrl + banner + body,
      '<button type="button" class="btn btn-pri btn-sm" data-act="qaRoll">🎲 Vòng 5 Câu Khác</button>' +
      '<button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>');
  }

  function openArena(pillarInit) {
    session.pillar = pillarInit || 'ALL';
    window.HVBooks.ensureAllCatalogBooksLoaded().then(function () {
      startRound(session.scope, session.pillar);
    });
  }

  function handleClick(act, el) {
    if (act === 'openQuizArena') { openArena(el.getAttribute('data-val') || 'ALL'); return true; }
    if (act === 'qaSetScope') { startRound(el.getAttribute('data-val'), session.pillar); return true; }
    if (act === 'qaRoll') { startRound(session.scope, session.pillar); return true; }
    if (act === 'qaPick') {
      var qi = Number(el.getAttribute('data-qi')), oi = Number(el.getAttribute('data-oi'));
      session.picked[qi] = oi;
      renderModal(collectValidPool(window.HVSync.getState(), session.scope, session.pillar).length);
      return true;
    }
    return false;
  }

  function handleChange(k, el) {
    if (k === 'qaSetPillar') { startRound(session.scope, el.value); return true; }
    return false;
  }

  return { openArena: openArena, handleClick: handleClick, handleChange: handleChange };
})();
