/* FILE: js/prompt_workshop.js | XUONG TINH CHINH PROMPT + GAN PHA P1..P8 + LUU MASTER DOC (v3.1.0) */
window.HVWorkshop = (function () {
  var editing = null;
  var cacheOrig = {};

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function guessPhase(pid, stageHint) {
    var st = String(stageHint || '').toUpperCase();
    if (st === 'A') return 'P1'; if (st === 'B') return 'P3'; if (st === 'C') return 'P4';
    if (st === 'D') return 'P5'; if (st === 'E') return 'P7'; if (st === 'F') return 'P8';
    var p = String(pid || '').toUpperCase();
    if (p.indexOf('SOP_A') === 0) return 'P1'; if (p.indexOf('SOP_B') === 0) return 'P3';
    if (p.indexOf('SOP_C') === 0) return 'P4'; if (p.indexOf('SOP_D') === 0) return 'P5';
    if (p.indexOf('SOP_E') === 0) return 'P7'; if (p.indexOf('SOP_F') === 0) return 'P8';
    return 'P4';
  }

  function resolve(pid, origTitle, origBody, stageHint) {
    cacheOrig[pid] = { title: origTitle, body: origBody, defaultPhase: guessPhase(pid, stageHint) };
    var st = window.HVSync.getState();
    var ov = st.promptOverrides && st.promptOverrides[pid];
    if (!ov) {
      return {
        title: origTitle, body: origBody, isEdited: false,
        phase: cacheOrig[pid].defaultPhase, targetDoc: 'both', includeMaster: false, note: ''
      };
    }
    return {
      title: ov.title || origTitle,
      body: ov.body || origBody,
      isEdited: Boolean(ov.body && ov.body !== origBody),
      phase: ov.phase || cacheOrig[pid].defaultPhase,
      targetDoc: ov.targetDoc || 'both',
      includeMaster: Boolean(ov.includeMaster),
      note: ov.note || ''
    };
  }

  function renderBadgesAndEditBtn(pid, resolved) {
    var b1 = resolved.isEdited ? '<span class="badge b-warn">✏️ Đã chỉnh</span>' : '';
    var b2 = resolved.includeMaster ? '<span class="badge b-ok">⭐ Master · ' + esc(resolved.phase) + '</span>' : '';
    var btn = '<button type="button" class="btn btn-sm" data-act="openPromptWorkshop" data-pid="' + esc(pid) + '">✏️ Chỉnh &amp; Lưu</button>';
    return b1 + b2 + btn;
  }

  function openModal(pid) {
    var orig = cacheOrig[pid];
    if (!orig) { window.HVApp.toast('Không tìm thấy dữ liệu prompt gốc.'); return; }
    var res = resolve(pid, orig.title, orig.body, '');
    editing = { pid: pid, orig: orig };
    var phases = window.HV_PHASES || [];
    var docOpts = [['both', '📘+🤖 Cả 2 Bộ Quy Trình (Vibe Code + Antigravity)'], ['vibe', '📘 Chỉ DOC 1: Quy Trình Vibe Code A–Z'], ['antigravity', '🤖 Chỉ DOC 2: Sổ Tay Antigravity A–Z']];

    var html = '<div style="display:flex;flex-direction:column;gap:9px;">' +
      '<div class="sub-txt">Mã lệnh: <code>' + esc(pid) + '</code> • Mọi chỉnh sửa lưu riêng lên Google Drive, <b>không bao giờ bị ghi đè khi update App</b> và tự động chảy vào nút Đúc Quy Trình Master!</div>' +
      '<input id="pwTitle" class="inp" value="' + esc(res.title) + '" placeholder="Tiêu đề lệnh...">' +
      '<textarea id="pwBody" class="ta" style="min-height:155px;font-family:Consolas,Menlo,monospace;font-size:13px;">' + esc(res.body) + '</textarea>' +
      '<div class="grid-2">' +
        '<div><div class="sub-txt" style="margin-bottom:3px;"><b>Thuộc Pha Vòng Đời (P1–P8):</b></div>' +
          '<select id="pwPhase" class="sel" style="font-size:12.5px;">' +
          phases.map(function (p) { return '<option value="' + esc(p.id) + '"' + (res.phase === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') +
          '</select></div>' +
        '<div><div class="sub-txt" style="margin-bottom:3px;"><b>Đưa vào Bộ Quy Trình nào:</b></div>' +
          '<select id="pwTargetDoc" class="sel" style="font-size:12.5px;">' +
          docOpts.map(function (d) { return '<option value="' + d[0] + '"' + (res.targetDoc === d[0] ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') +
          '</select></div>' +
      '</div>' +
      '<label style="display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:800;cursor:pointer;">' +
        '<input id="pwMasterChk" type="checkbox" style="width:18px;height:18px;"' + (res.includeMaster ? ' checked' : '') + '> ⭐ Đánh dấu là LỆNH CHÍNH THỨC đưa vào Quy Trình Master A–Z' +
      '</label>' +
      '<input id="pwNote" class="inp" value="' + esc(res.note) + '" placeholder="Ghi chú mẹo dùng riêng của bạn cho lệnh này (tùy chọn)...">' +
      '<div class="prompt-card" style="margin:0;">' +
        '<div class="card-hd" style="margin-bottom:4px;"><b>🤖 Trợ Lý Tinh Chỉnh Prompt Bằng AI</b></div>' +
        '<div class="sub-txt" style="margin-bottom:6px;">Muốn Gemini Pro tối ưu lại lệnh này theo Công thức 6 thành phần &amp; cắt 30% Token? Bấm Copy bên dưới dán sang Gemini Pro Chat (0 sợ lỗi 429 API Key!), nhận kết quả rồi dán đè vào ô trên:</div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pur btn-sm" data-act="pwCopyPolish">✨ Copy Gói Nhờ Gemini Pro Tối Ưu</button>' +
          '<button type="button" class="btn btn-sm" data-act="pwResetOrig">↩️ Khôi Phục Bản Gốc</button>' +
        '</div></div></div>';

    window.HVModals.open('✏️ Xưởng Tinh Chỉnh & Lưu Prompt Vào Quy Trình', html,
      '<button type="button" class="btn btn-grn" data-act="pwSave">💾 Lưu Lệnh &amp; Đồng Bộ Drive</button>' +
      '<button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>');
  }

  function handleAction(act, el) {
    if (act === 'openPromptWorkshop') { openModal(el.getAttribute('data-pid')); return true; }
    if (act === 'pwCopyPolish') {
      var curT = String((document.getElementById('pwTitle') || {}).value || '').trim();
      var curB = String((document.getElementById('pwBody') || {}).value || '').trim();
      var polish = [
        'VAI TRÒ: Chuyên gia Prompt Engineering & Solo AI Systems Architect.',
        'BỐI CẢNH: Người dùng non-tech trên Windows Laptop 12GB RAM, Mobile 2GB RAM, dùng hệ Google AI Pro + Antigravity + 4 App (S16, VAM, MedFlow, ELT).',
        'NHIỆM VỤ: Tinh chỉnh lại Prompt dưới đây theo chuẩn 6 thành phần (Bài K06) + gọn hơn 20–30% Token + ép rõ Điều kiện dừng (Thế nào là xong) + Giới hạn phạm vi file + Cấm câu phủ định mơ hồ.',
        'TÊN LỆNH: ' + curT,
        'NỘI DUNG GỐC:\n' + curB,
        'CHỈ TRẢ VỀ ĐÚNG 1 PHIÊN BẢN PROMPT HOÀN HẢO ĐỂ TÔI COPY DÁN NGƯỢC VÀO APP.'
      ].join('\n\n');
      window.HVApp.copyText(polish, '✨ Đã copy gói nhờ Gemini Pro tối ưu! Dán sang Gemini Chat rồi dán kết quả lại vào đây.');
      return true;
    }
    if (act === 'pwResetOrig') {
      if (!editing) return true;
      var tEl = document.getElementById('pwTitle'), bEl = document.getElementById('pwBody');
      if (tEl) tEl.value = editing.orig.title;
      if (bEl) bEl.value = editing.orig.body;
      window.HVApp.toast('↩️ Đã nạp lại bản gốc (bấm Lưu để xác nhận).');
      return true;
    }
    if (act === 'pwSave') {
      if (!editing) return true;
      var st = window.HVSync.getState();
      st.promptOverrides = st.promptOverrides || {};
      var nt = String((document.getElementById('pwTitle') || {}).value || '').trim() || editing.orig.title;
      var nb = String((document.getElementById('pwBody') || {}).value || '').trim() || editing.orig.body;
      var ph = (document.getElementById('pwPhase') || {}).value || editing.orig.defaultPhase;
      var td = (document.getElementById('pwTargetDoc') || {}).value || 'both';
      var ms = Boolean((document.getElementById('pwMasterChk') || {}).checked);
      var note = String((document.getElementById('pwNote') || {}).value || '').trim();
      st.promptOverrides[editing.pid] = {
        title: nt, body: nb, phase: ph, targetDoc: td, includeMaster: ms,
        note: note, updatedAt: new Date().toLocaleDateString('vi-VN')
      };
      window.HVSync.saveImmediate();
      window.HVModals.close();
      window.HVApp.render();
      window.HVApp.toast(ms ? ('⭐ Đã lưu & đưa lệnh vào Pha ' + ph + ' của Quy Trình Master!') : '💾 Đã lưu bản Prompt chỉnh sửa lên Drive!');
      return true;
    }
    return false;
  }

  return { resolve: resolve, renderBadgesAndEditBtn: renderBadgesAndEditBtn, openModal: openModal, handleAction: handleAction };
})();
