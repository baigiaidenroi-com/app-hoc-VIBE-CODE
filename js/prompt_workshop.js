/* FILE: js/prompt_workshop.js | XUONG TINH CHINH PROMPT SSOT + PHA P1..P8 + MASTER DOC (v3.1.0) */
window.HVPromptWorkshop = (function () {
  var PHASES = [
    ['P1', 'P1 · Khởi nguồn & Phản biện'], ['P2', 'P2 · Đặc tả & Thiết kế'],
    ['P3', 'P3 · Dựng móng & Khóa luật'], ['P4', 'P4 · Thi công khép kín'],
    ['P5', 'P5 · Kiểm định & Bảo mật'], ['P6', 'P6 · Deploy & Launch'],
    ['P7', 'P7 · Hậu kỳ & Debug'], ['P8', 'P8 · Scale-Up & Kiếm tiền']
  ];
  var editCtx = null;

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function getOverride(pid, st) {
    var s = st || (window.HVSync && window.HVSync.getState());
    var ov = s && s.promptOverrides && s.promptOverrides[pid];
    if (!ov || ov.deletedAt) return null;
    return ov;
  }

  function resolvePrompt(pid, rawBody, defaultTitle, defaultPhase, st) {
    var ov = getOverride(pid, st);
    return {
      pid: pid,
      title: (ov && ov.title) ? ov.title : (defaultTitle || pid),
      body: (ov && typeof ov.body === 'string') ? ov.body : String(rawBody || ''),
      phase: (ov && ov.phase) ? ov.phase : (defaultPhase || guessPhase(pid)),
      masterDocs: (ov && ov.masterDocs) ? ov.masterDocs : 'none',
      verifyTier: (ov && ov.verifyTier) ? ov.verifyTier : 'book',
      isEdited: Boolean(ov),
      updatedAt: (ov && ov.updatedAt) || 0,
      hasPrev: Boolean(ov && typeof ov.prev === 'string' && ov.prev !== ov.body)
    };
  }

  function guessPhase(pid) {
    var s = String(pid || '').toUpperCase();
    if (s.indexOf('SOP_A') === 0) return 'P1';
    if (s.indexOf('SOP_B') === 0) return 'P2';
    if (s.indexOf('SOP_C') === 0) return 'P4';
    if (s.indexOf('SOP_D') === 0) return 'P5';
    if (s.indexOf('SOP_E') === 0) return 'P6';
    if (s.indexOf('SOP_F') === 0) return 'P8';
    var uid = s.split('_P')[0];
    var cm = window.HV_CLUSTER_MAP && window.HV_CLUSTER_MAP[uid];
    if (cm && window.HV_CLUSTERS) {
      var cl = window.HV_CLUSTERS.find(function (c) { return c.id === cm.primary; });
      if (cl) return cl.phase;
    }
    return 'P4';
  }

  function renderWorkshopBadges(pid, st) {
    var ov = getOverride(pid, st);
    if (!ov) return '';
    var out = '<span class="prm-ov-tag">✏️ Đã chỉnh · ' + esc(ov.phase || 'P4') + '</span>';
    if (ov.masterDocs && ov.masterDocs !== 'none') {
      var mLbl = ov.masterDocs === 'both' ? '⭐ Vibe+AGY' : (ov.masterDocs === 'vibe' ? '⭐ Vibe Code' : '⭐ Antigravity');
      out += ' <span class="prm-master-tag">' + mLbl + '</span>';
    }
    return out;
  }

  function renderEditBtn(pid, defaultTitle, defaultPhase, srcElId) {
    return '<button type="button" class="chip" data-act="openPromptWorkshop" data-pid="' + esc(pid) +
      '" data-title="' + esc(defaultTitle || pid) + '" data-phase="' + esc(defaultPhase || '') +
      '" data-src="' + esc(srcElId || '') + '">✏️ Chỉnh &amp; Lưu</button>';
  }

  function openWorkshop(pid, defaultTitle, defaultPhase, srcElId) {
    var st = window.HVStateV3.ensureState(window.HVSync.getState());
    var domEl = srcElId ? document.getElementById(srcElId) : null;
    var rawBody = domEl ? domEl.textContent : '';
    var cur = resolvePrompt(pid, rawBody, defaultTitle, defaultPhase, st);
    editCtx = { pid: pid, origTitle: defaultTitle || pid, origBody: rawBody };

    var phaseOpts = PHASES.map(function (p) {
      return '<option value="' + p[0] + '"' + (cur.phase === p[0] ? ' selected' : '') + '>' + p[1] + '</option>';
    }).join('');
    var docOpts = [
      ['none', 'Chưa đưa vào Bộ Quy Trình Master'],
      ['vibe', '⭐ Đưa vào DOC 1: Quy Trình Vibe Code A–Z'],
      ['agy', '⭐ Đưa vào DOC 2: Sổ Tay Antigravity A–Z'],
      ['both', '⭐ Đưa vào CẢ 2 Bộ Quy Trình Master']
    ].map(function (d) {
      return '<option value="' + d[0] + '"' + (cur.masterDocs === d[0] ? ' selected' : '') + '>' + d[1] + '</option>';
    }).join('');
    var tierOpts = [
      ['book', '🧪 Lý thuyết từ sách'],
      ['staging', '🛠️ Đã chạy thử Staging'],
      ['steel', '🏆 Luật Thép đã kiểm chứng thực tế']
    ].map(function (t) {
      return '<option value="' + t[0] + '"' + (cur.verifyTier === t[0] ? ' selected' : '') + '>' + t[1] + '</option>';
    }).join('');

    var html = '<div style="display:flex;flex-direction:column;gap:9px;">' +
      '<div class="sub-txt">Bản chỉnh lưu riêng ở lớp phủ <code>promptOverrides</code> trên Drive — <b>0 mất khi cập nhật App</b> và tự chảy vào Xưởng Đúc Quy Trình Master (V3-D)!</div>' +
      '<input id="pwTitle" class="inp" value="' + esc(cur.title) + '" placeholder="Tên câu lệnh...">' +
      '<div class="grid-2">' +
        '<div><div class="sub-txt">Gắn vào Pha vòng đời:</div><select id="pwPhase" class="sel">' + phaseOpts + '</select></div>' +
        '<div><div class="sub-txt">Cấp độ kiểm chứng:</div><select id="pwTier" class="sel">' + tierOpts + '</select></div>' +
      '</div>' +
      '<div><div class="sub-txt">Ghim vào 2 Bộ Quy Trình Master A–Z:</div><select id="pwDocs" class="sel">' + docOpts + '</select></div>' +
      '<textarea id="pwBody" class="ta" style="min-height:150px;font-family:Consolas,monospace;font-size:12.5px;">' + esc(cur.body) + '</textarea>' +
      '<div class="chip-row">' +
        '<button type="button" class="btn btn-pur btn-sm" data-act="pwCopyRefine">✨ Copy Nhờ Gemini Pro Tối Ưu</button>' +
        (cur.isEdited ? '<button type="button" class="btn btn-sm" data-act="pwRestoreOrig">↩️ Khôi Phục Bản Gốc</button>' : '') +
      '</div></div>';

    window.HVModals.open('✏️ Xưởng Tinh Chỉnh Prompt (' + pid + ')', html,
      '<button type="button" class="btn btn-pri" data-act="pwSave">💾 Lưu Lớp Phủ (Auto-Sync Drive)</button>');
  }

  function handleClick(act, el) {
    if (act === 'openPromptWorkshop') {
      openWorkshop(el.getAttribute('data-pid'), el.getAttribute('data-title'), el.getAttribute('data-phase'), el.getAttribute('data-src'));
      return true;
    }
    if (act === 'pwCopyRefine') {
      var b = String((document.getElementById('pwBody') || {}).value || '').trim();
      var ph = (document.getElementById('pwPhase') || {}).value || 'P4';
      var pkg = 'Hãy tối ưu câu lệnh AI sau theo chuẩn 6 thành phần (Vai trò, Ngữ cảnh, Nhiệm vụ, Ràng buộc bảo vệ code cũ, Định dạng đầu ra, Cổng tự kiểm), cắt gọn ~25% token thừa nhưng giữ 100% ý kỹ thuật cho Pha ' + ph + ' (hệ Gemini Pro + Antigravity + Mobile 2GB RAM). Chỉ trả lại ĐÚNG câu lệnh đã tối ưu:\n\n' + b;
      window.HVApp.copyText(pkg, '✨ Đã copy gói tối ưu! Dán sang Gemini Pro rồi dán kết quả ngược vào ô này.');
      return true;
    }
    if (act === 'pwSave' && editCtx) {
      var st = window.HVStateV3.ensureState(window.HVSync.getState());
      var nt = String((document.getElementById('pwTitle') || {}).value || '').trim() || editCtx.origTitle;
      var nb = String((document.getElementById('pwBody') || {}).value || '').trim();
      if (!nb) { window.HVApp.toast('Nội dung lệnh không được để trống!'); return true; }
      var old = st.promptOverrides[editCtx.pid];
      st.promptOverrides[editCtx.pid] = {
        title: nt, body: nb,
        phase: (document.getElementById('pwPhase') || {}).value || 'P4',
        masterDocs: (document.getElementById('pwDocs') || {}).value || 'none',
        verifyTier: (document.getElementById('pwTier') || {}).value || 'book',
        prev: (old && !old.deletedAt) ? old.body : editCtx.origBody,
        updatedAt: Date.now(), deletedAt: 0
      };
      window.HVSync.saveImmediate();
      window.HVModals.close();
      window.HVApp.render();
      window.HVApp.toast('✅ Đã lưu bản Prompt tinh chỉnh cho ' + editCtx.pid + '!');
      return true;
    }
    if (act === 'pwRestoreOrig' && editCtx) {
      var st2 = window.HVStateV3.ensureState(window.HVSync.getState());
      st2.promptOverrides[editCtx.pid] = { deletedAt: Date.now(), updatedAt: Date.now() };
      window.HVSync.saveImmediate();
      window.HVModals.close();
      window.HVApp.render();
      window.HVApp.toast('↩️ Đã khôi phục bản Prompt gốc!');
      return true;
    }
    return false;
  }

  return {
    PHASES: PHASES, resolvePrompt: resolvePrompt, getOverride: getOverride,
    renderWorkshopBadges: renderWorkshopBadges, renderEditBtn: renderEditBtn,
    openWorkshop: openWorkshop, handleClick: handleClick
  };
})();
