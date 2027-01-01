/* FILE: js/views_verify.js | PHONG THAM DINH Y TUONG MANG (AI DOUBLE-CHECK 4 LANG KINH + TIEN HOA TRI THUC) */
window.HVVerify = (function () {
  var ctx = {
    topicTitle: '', targetUid: '', ideaText: '', currentText: '',
    tier: 'S+', model: 'auto', busy: false,
    lastRes: null, driveFileUrl: '', driveFolderUrl: '', modelUsed: ''
  };

  function esc(s) { return window.HVViewsLearn.esc(s); }

  function getCurrentKnowledgeFor(uid) {
    if (!uid) return '';
    var st = window.HVSync.getState();
    var ov = st.knowledgeOverlay && st.knowledgeOverlay[uid];
    if (ov && ov.text) return ov.text;
    var uData = window.HV_DATA.units && window.HV_DATA.units[uid];
    if (uData && uData.eli6) return uData.eli6;
    var meta = window.HVViewsLearn.findUnitMeta(uid);
    return meta && meta.unit ? (meta.unit.id + ' — ' + meta.unit.title + ': ' + meta.unit.goal) : '';
  }

  function openModal(topicTitle, targetUid) {
    ctx.topicTitle = topicTitle || 'Ý tưởng / Công cụ mới từ mạng';
    ctx.targetUid = targetUid || '';
    ctx.currentText = getCurrentKnowledgeFor(ctx.targetUid);
    ctx.ideaText = '';
    ctx.busy = false;
    ctx.lastRes = null;
    ctx.driveFileUrl = '';
    ctx.driveFolderUrl = '';
    renderVerifyModal();
  }

  function buildManualPrompt() {
    return [
      'VAI TRÒ: Principal AI Systems Architect phản biện gắt, giải thích kiểu bình dân kèm đúng thuật ngữ gốc.',
      'BỐI CẢNH: Laptop Windows i5-8250U 12GB RAM, học sinh điện thoại 2GB RAM; dùng Gemini Pro + Google Antigravity + Vercel + GAS + Python (KHÔNG mua Claude/Notion/tool FOMO).',
      'CHỦ ĐỀ: ' + ctx.topicTitle,
      ctx.currentText ? ('KIẾN THỨC HIỆN TẠI:\n' + ctx.currentText) : '',
      'Ý TƯỞNG MỚI TỪ MẠNG CẦN KIỂM CHỨNG:\n' + (ctx.ideaText || '[DÁN Ý TƯỞNG TỪ MẠNG VÀO ĐÂY]'),
      'HÃY TRẢ VỀ ĐÚNG 1 KHỐI JSON:',
      '{"verdict":"UPDATE|SCALE_UP|REJECT_FOMO","verdictTitle":"...","factCheck":"...","diffVsCurrent":"...","hardwareAnd4AppFit":"...","suggestedApps":["S16","VAM","MEDFLOW","ELT","NEW_APP"],"mergedKnowledge":"...","ruleToLock":"..."}'
    ].filter(Boolean).join('\n\n');
  }

  function renderVerifyModal() {
    var st = window.HVSync.getState();
    var conn = window.HVSync.getConn();
    var canApi = Boolean(conn.gasUrl && conn.token);
    var resHtml = '';

    if (ctx.lastRes) {
      var r = ctx.lastRes;
      var vCode = String(r.verdict || 'UPDATE').toUpperCase();
      var vCls = vCode === 'REJECT_FOMO' ? 'b-err' : (vCode === 'SCALE_UP' ? 'b-pri' : 'b-ok');
      var vLbl = vCode === 'REJECT_FOMO' ? '🚫 FOMO / RỦI RO — NÊN BỎ' : (vCode === 'SCALE_UP' ? '⚖️ ĐỂ DÀNH KHI SCALE-UP' : '✅ ĐÁNG CẬP NHẬT NGAY');
      resHtml = '<div class="card card-strong" style="margin-top:10px;">' +
        '<div class="card-hd"><span class="badge ' + vCls + '">' + vLbl + '</span>' +
          '<div class="chip-row">' +
            (ctx.modelUsed ? '<span class="badge b-pur">' + esc(ctx.modelUsed) + '</span>' : '') +
            (ctx.driveFileUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(ctx.driveFileUrl) + '" target="_blank" rel="noopener">📂 Mở Báo Cáo Drive</a>' : '') +
          '</div></div>' +
        '<h4 style="margin:4px 0 8px;">' + esc(r.verdictTitle || '') + '</h4>' +
        '<div style="font-size:14.5px;margin-bottom:6px;"><b>1. Fact-Check (Đúng/Sai bản chất):</b> ' + esc(r.factCheck || '') + '</div>' +
        '<div style="font-size:14.5px;margin-bottom:6px;"><b>2. So với cái cũ của bạn:</b> ' + esc(r.diffVsCurrent || '') + '</div>' +
        '<div style="font-size:14.5px;margin-bottom:6px;"><b>3. Độ hợp Laptop 12GB / Mobile 2GB / 4 App:</b> ' + esc(r.hardwareAnd4AppFit || '') + '</div>' +
        '<div class="chip-row" style="margin-bottom:8px;"><span class="sub-txt">App liên quan:</span>' + window.HVViewsLearn.renderAppTags(r.suggestedApps || ['NEW_APP']) + '</div>' +
        '<div class="diff-2col">' +
          '<div class="diff-pane"><b>📄 Kiến thức hiện tại:</b>\n' + esc(ctx.currentText || '(Chưa có kiến thức gốc cho mục này)') + '</div>' +
          '<div class="diff-pane is-new"><b>✨ Đề xuất chuẩn hóa mới:</b>\n' + esc(r.mergedKnowledge || '') + '</div>' +
        '</div>' +
        (r.ruleToLock ? '<div class="sub-txt" style="margin:6px 0;"><b>🔒 Luật đề xuất khóa vào GEMINI.md:</b> ' + esc(r.ruleToLock) + '</div>' : '') +
        '<div class="chip-row" style="margin-top:10px;">' +
          (ctx.targetUid ? '<button type="button" class="btn btn-grn btn-sm" data-act="verApply" data-mode="merge">🔀 Gộp Nâng Cấp</button>' : '') +
          (ctx.targetUid ? '<button type="button" class="btn btn-amb btn-sm" data-act="verApply" data-mode="replace">♻️ Thay Mới (Giữ Lịch Sử)</button>' : '') +
          '<button type="button" class="btn btn-pri btn-sm" data-act="verApply" data-mode="improve">💡 Lưu Thành Thẻ Improve &amp; Luật</button>' +
          '<button type="button" class="btn btn-red btn-sm" data-act="verApply" data-mode="reject">🚫 Lưu Vào Kho Chống FOMO</button>' +
        '</div></div>';
    }

    var body = '<div style="display:flex;flex-direction:column;gap:9px;">' +
      '<div class="sub-txt">Chủ đề đang soi: <b>' + esc(ctx.topicTitle) + '</b> ' + (ctx.targetUid ? '<span class="badge b-pri">' + esc(ctx.targetUid) + '</span>' : '') + '</div>' +
      '<textarea id="verIdeaInp" class="ta" data-in="verIdeaText" placeholder="Dán ý tưởng, bài Facebook/YouTube hoặc công cụ mới bạn đọc trên mạng muốn AI kiểm chứng...">' + esc(ctx.ideaText) + '</textarea>' +
      '<div class="card-hd" style="margin:0;">' +
        '<div class="chip-row"><span class="sub-txt">Chọn Model:</span>' + window.HVAuto.renderTierSelectHtml(ctx.tier, '', 'data-chg="verTierSel"', st.modelTiers) + '</div>' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pur btn-sm" ' + (ctx.busy ? 'disabled' : '') + ' data-act="verRunApi">' + (ctx.busy ? '⏳ AI Đang Soi 4 Lăng Kính...' : '🤖 AI Double-Check Trong App') + '</button>' +
          '<button type="button" class="btn btn-sm" data-act="verCopyManual">📋 Copy Hỏi Gemini Chat</button>' +
        '</div></div>' +
      (!canApi ? '<div class="sub-txt" style="color:var(--amb);">Chưa nối Drive/API Key trong ⚙️ Cài Đặt: bạn vẫn có thể bấm <b>📋 Copy Hỏi Gemini Chat</b> (có Google Search), rồi dán JSON trả về vào ô dưới để cập nhật!</div>' : '') +
      '<details style="font-size:14px;"><summary style="cursor:pointer;font-weight:800;color:var(--pri);">📥 Hoặc dán kết quả JSON từ Gemini Pro Chat vào đây</summary>' +
        '<textarea id="verPasteJson" class="ta" style="margin-top:6px;min-height:66px;" placeholder=\'Dán JSON {"verdict":"..."} từ Gemini Chat rồi bấm Phân tích\'></textarea>' +
        '<button type="button" class="btn btn-sm btn-pri" style="margin-top:5px;" data-act="verParseManual">✅ Đọc Kết Quả Từ Gemini Chat</button></details>' +
      resHtml + '</div>';

    window.HVModals.open('🔬 Phòng Thẩm Định & Tiến Hóa Tri Thức', body);
  }

  async function runApiCheck() {
    var txt = String((document.getElementById('verIdeaInp') || {}).value || ctx.ideaText || '').trim();
    ctx.ideaText = txt;
    if (txt.length < 8) { window.HVApp.toast('Hãy dán ý tưởng dài ít nhất 8 ký tự!'); return; }
    ctx.busy = true;
    renderVerifyModal();
    var res = await window.HVSync.apiPost({
      action: 'verifyWebIdea',
      ideaText: txt,
      currentKnowledge: ctx.currentText,
      topicTitle: ctx.topicTitle,
      tier: ctx.tier,
      model: ctx.model
    }, 65000);
    ctx.busy = false;
    if (res && res.ok && res.result) {
      ctx.lastRes = res.result;
      ctx.modelUsed = res.modelUsed || '';
      ctx.driveFileUrl = res.driveFileUrl || '';
      ctx.driveFolderUrl = res.driveFolderUrl || '';
      window.HVApp.toast('✅ AI đã thẩm định xong & tự lưu báo cáo lên Drive!');
    } else {
      window.HVApp.toast('❌ ' + ((res && res.error) || 'Chưa gọi được AI GAS — hãy dùng nút Copy Hỏi Gemini Chat!'));
    }
    renderVerifyModal();
  }

  function parseManualJson() {
    var raw = String((document.getElementById('verPasteJson') || {}).value || '').trim();
    if (!raw) { window.HVApp.toast('Hãy dán kết quả từ Gemini Chat trước!'); return; }
    try {
      var m = raw.match(/\{[\s\S]*\}/);
      var obj = JSON.parse(m ? m[0] : raw);
      ctx.lastRes = obj;
      ctx.modelUsed = 'Gemini Pro Chat (Thủ công)';
      renderVerifyModal();
      window.HVApp.toast('✅ Đã đọc kết quả thẩm định!');
    } catch (e) {
      ctx.lastRes = {
        verdict: 'UPDATE', verdictTitle: 'Phân tích dán từ Gemini Chat',
        factCheck: raw, diffVsCurrent: '', hardwareAnd4AppFit: '',
        suggestedApps: window.HVAuto.detectApps(raw, window.HVSync.getState().customApps),
        mergedKnowledge: raw, ruleToLock: ''
      };
      ctx.modelUsed = 'Gemini Pro Chat';
      renderVerifyModal();
    }
  }

  async function applyDecision(mode) {
    if (!ctx.lastRes) return;
    var r = ctx.lastRes;
    var st = window.HVSync.getState();
    var today = new Date().toLocaleDateString('vi-VN');
    var apps = (Array.isArray(r.suggestedApps) && r.suggestedApps.length) ? r.suggestedApps : window.HVAuto.detectApps(ctx.ideaText + ' ' + (r.mergedKnowledge || ''), st.customApps);

    // 1. Luu nhat ky tham dinh (bao gom Kho Chong FOMO)
    var logEntry = {
      id: 'VER_' + Date.now().toString(36),
      date: today,
      topic: ctx.topicTitle,
      unitId: ctx.targetUid,
      idea: ctx.ideaText.slice(0, 220),
      verdict: mode === 'reject' ? 'REJECT_FOMO' : String(r.verdict || 'UPDATE').toUpperCase(),
      verdictTitle: r.verdictTitle || '',
      factCheck: r.factCheck || '',
      apps: apps,
      appliedMode: mode,
      driveFileUrl: ctx.driveFileUrl,
      driveFolderUrl: ctx.driveFolderUrl
    };
    st.verifyLog = st.verifyLog || [];
    st.verifyLog.unshift(logEntry);

    // 2. Cap nhat Lop Phu Kien Thuc (Merge / Replace + History de hoan tac 1-click)
    if ((mode === 'merge' || mode === 'replace') && ctx.targetUid) {
      st.knowledgeOverlay = st.knowledgeOverlay || {};
      var prev = st.knowledgeOverlay[ctx.targetUid] || { text: ctx.currentText || '', history: [] };
      var hist = Array.isArray(prev.history) ? prev.history.slice() : [];
      if (prev.text) hist.unshift({ date: prev.updatedAt || today, text: prev.text });
      var nextText = (mode === 'merge' && prev.text)
        ? (prev.text + '\n\n--- [CẬP NHẬT NÂNG CẤP ' + today + '] ---\n' + (r.mergedKnowledge || r.factCheck || ''))
        : (r.mergedKnowledge || r.factCheck || '');
      var tierKey = ctx.targetUid.slice(0, 2).replace('U', 'T');
      var drvSaved = await window.HVSync.apiPost({
        action: 'saveMarkdownDoc', category: 'UNIT_EVOLVE', subKey: tierKey,
        fileName: ctx.targetUid + '_TIEN_HOA_KIEN_THUC.md',
        content: '# ' + ctx.topicTitle + ' (Cập nhật ' + today + ')\n\n' + nextText
      });
      st.knowledgeOverlay[ctx.targetUid] = {
        text: nextText, updatedAt: today, history: hist.slice(0, 8),
        driveFileUrl: (drvSaved && drvSaved.ok) ? drvSaved.driveFileUrl : ctx.driveFileUrl
      };
      window.HVApp.toast(mode === 'merge' ? '🔀 Đã Gộp nâng cấp kiến thức & lưu Drive!' : '♻️ Đã Thay mới (bản cũ đã cất vào Lịch sử hoàn tác)!');
    }

    // 3. Tao The Improve & Luat khoa neu chon 'improve' (hoac co ruleToLock khi merge/replace)
    if (mode === 'improve' || ((mode === 'merge' || mode === 'replace') && r.ruleToLock)) {
      st.items = st.items || [];
      st.items.unshift({
        id: 'IT_' + Date.now().toString(36),
        kind: mode === 'improve' ? 'improve' : 'rule',
        title: (r.verdictTitle || ctx.ideaText).slice(0, 80),
        detail: (r.mergedKnowledge || r.factCheck || ctx.ideaText),
        lockRule: r.ruleToLock || '',
        apps: apps,
        impact: String(r.verdict || '').toUpperCase() === 'SCALE_UP' ? 'SCALE' : 'P1',
        status: 'new',
        unitId: ctx.targetUid,
        driveFileUrl: ctx.driveFileUrl,
        createdAt: today
      });
      if (mode === 'improve') window.HVApp.toast('💡 Đã lưu thành Thẻ Improve (' + apps.join(', ') + ')!');
    }

    if (mode === 'reject') {
      if (!ctx.driveFileUrl && window.HVSync.getConn().token) {
        var rs = await window.HVSync.apiPost({
          action: 'saveMarkdownDoc', category: 'VERIFY', subKey: 'REJECT_FOMO',
          fileName: 'CHONG_FOMO_' + Date.now() + '.md',
          content: '# ĐÃ LOẠI FOMO (' + today + ')\n\n## Ý tưởng:\n' + ctx.ideaText + '\n\n## Lý do loại:\n' + (r.factCheck || r.verdictTitle || '')
        });
        if (rs && rs.ok) logEntry.driveFileUrl = rs.driveFileUrl;
      }
      window.HVApp.toast('🚫 Đã cất vào Kho Chống FOMO để sau này không mất thời gian nữa!');
    }

    window.HVSync.saveImmediate();
    window.HVModals.close();
    window.HVApp.render();
  }

  function revertOverlay(uid) {
    var st = window.HVSync.getState();
    var ov = st.knowledgeOverlay && st.knowledgeOverlay[uid];
    if (!ov || !ov.history || !ov.history.length) { window.HVApp.toast('Không còn bản cũ để hoàn tác.'); return; }
    var prev = ov.history.shift();
    ov.text = prev.text;
    ov.updatedAt = 'Hoàn tác về ' + (prev.date || 'bản trước');
    window.HVSync.saveImmediate();
    window.HVApp.render();
    window.HVApp.toast('↩️ Đã hoàn tác về phiên bản kiến thức trước đó!');
  }

  function handleAction(act, el) {
    if (act === 'verRunApi') { runApiCheck(); return true; }
    if (act === 'verCopyManual') {
      ctx.ideaText = String((document.getElementById('verIdeaInp') || {}).value || ctx.ideaText || '').trim();
      window.HVApp.copyText(buildManualPrompt(), '📋 Đã copy lệnh Thẩm Định! Dán sang Gemini Pro Chat (có Google Search).');
      return true;
    }
    if (act === 'verParseManual') { parseManualJson(); return true; }
    if (act === 'verApply') { applyDecision(el.getAttribute('data-mode')); return true; }
    if (act === 'revertOverlay') { revertOverlay(el.getAttribute('data-uid')); return true; }
    return false;
  }

  function handleInput(k, val) {
    if (k === 'verIdeaText') { ctx.ideaText = val; return true; }
    return false;
  }

  function handleChange(k, val) {
    if (k === 'verTierSel') {
      var parts = String(val || 'S+::auto').split('::');
      ctx.tier = parts[0] || 'S+';
      ctx.model = parts[1] || 'auto';
      return true;
    }
    return false;
  }

  return { openModal: openModal, handleAction: handleAction, handleInput: handleInput, handleChange: handleChange };
})();
