/* FILE: js/quiz_arena.js | TRUNG TAM ON PHAN XA 3 PHUT (QUICK QUIZ 5 CAU TU 272 CAU HOI) */
window.HVQuizArena = (function () {
  var stArena = { mode: 'ALL', pool: [], picks: {} };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function buildPool(mode) {
    var appSt = window.HVSync.getState();
    var all = window.HVBooks.getAllQuizzes();
    var filtered = all.filter(function (q) {
      var ps = (appSt.progress && appSt.progress[q.lessonId] && appSt.progress[q.lessonId].status) || 'todo';
      if (mode === 'DONE') return ps === 'done';
      if (mode === 'FUZZY') return ps === 'fuzzy';
      if (mode && mode.indexOf('M0') === 0) return (q.topics || []).indexOf(mode) !== -1;
      return true;
    });
    if (!filtered.length) filtered = all;
    return shuffle(filtered).slice(0, 5);
  }

  function open(mode) {
    stArena.mode = mode || 'ALL';
    stArena.pool = buildPool(stArena.mode);
    stArena.picks = {};
    renderModal();
  }

  function renderModal() {
    var appSt = window.HVSync.getState();
    var allCount = window.HVBooks.getAllQuizzes().length;
    var pillars = window.HV_MASTER_PILLARS || [];
    var answered = 0, correct = 0;
    stArena.pool.forEach(function (q, idx) {
      if (stArena.picks[idx] !== undefined) {
        answered++;
        if (stArena.picks[idx] === q.ans) correct++;
      }
    });

    var filters = '<div class="chip-row" style="margin-bottom:10px;">' +
      [['ALL', '🔀 Toàn bộ (' + allCount + ')'], ['DONE', '✅ Bài đã học'], ['FUZZY', '⚠️ Trị bài Lơ mơ']].map(function (f) {
        return '<button type="button" class="chip ' + (stArena.mode === f[0] ? 'active' : '') + '" data-act="qaSetMode" data-val="' + f[0] + '">' + f[1] + '</button>';
      }).join('') +
      pillars.map(function (p) {
        return '<button type="button" class="chip ' + (stArena.mode === p.id ? 'active' : '') + '" data-act="qaSetMode" data-val="' + esc(p.id) + '">' + esc(p.icon + ' ' + p.id) + '</button>';
      }).join('') + '</div>';

    var scoreBar = '<div class="card-hd" style="background:var(--soft);padding:8px 10px;border-radius:9px;border:1px solid var(--border);margin-bottom:10px;">' +
      '<b>Kết quả lượt này: ' + correct + '/' + stArena.pool.length + ' đúng</b>' +
      '<span class="sub-txt">Đã trả lời: ' + answered + '/' + stArena.pool.length + '</span></div>';

    var cards = stArena.pool.map(function (q, idx) {
      var pk = stArena.picks[idx];
      return '<div class="prompt-card" style="margin-bottom:9px;">' +
        '<div class="card-hd" style="margin-bottom:5px;">' +
          '<span class="badge" style="background:' + esc(q.bookColor) + ';color:#fff;">Câu ' + (idx + 1) + ' • ' + esc(q.bookIcon + ' ' + q.lessonId) + '</span>' +
          '<button type="button" class="btn btn-sm" data-act="openUnitFromSearch" data-id="' + esc(q.lessonId) + '">📖 Mở bài gốc</button>' +
        '</div>' +
        '<div style="font-weight:800;font-size:13.8px;margin-bottom:6px;">' + esc(q.q) + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:5px;">' +
          q.options.map(function (op, oi) {
            var cls = 'btn btn-sm' + (pk !== undefined ? (oi === q.ans ? ' btn-grn' : (oi === pk ? ' btn-red' : '')) : '');
            return '<button type="button" class="' + cls + '" style="justify-content:flex-start;text-align:left;white-space:normal;" data-act="qaPick" data-qi="' + idx + '" data-oi="' + oi + '">' + esc(op) + '</button>';
          }).join('') +
        '</div>' +
        (pk !== undefined ? '<div class="sub-txt" style="margin-top:6px;color:var(--grn);"><b>💡 Giải thích:</b> ' + esc(q.explain) + '</div>' : '') +
      '</div>';
    }).join('');

    window.HVModals.open('⚡ Trung Tâm Ôn Phản Xạ 3 Phút (5 Câu Thực Chiến)', filters + scoreBar + cards,
      '<button type="button" class="btn btn-pri btn-sm" data-act="qaNextBatch">🔄 Bốc 5 Câu Mới</button>' +
      '<button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>');
  }

  function handleAction(act, el) {
    if (act === 'openQuizArena') { open(el.getAttribute('data-val') || 'ALL'); return true; }
    if (act === 'qaSetMode') { open(el.getAttribute('data-val')); return true; }
    if (act === 'qaNextBatch') { open(stArena.mode); return true; }
    if (act === 'qaPick') {
      stArena.picks[Number(el.getAttribute('data-qi'))] = Number(el.getAttribute('data-oi'));
      renderModal();
      return true;
    }
    return false;
  }

  return { open: open, handleAction: handleAction };
})();
