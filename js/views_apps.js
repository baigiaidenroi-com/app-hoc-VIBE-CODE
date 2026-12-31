/* FILE: js/views_apps.js | TAB 5 FULL: DOC HO SO X-RAY 4 APP + NAP THE BENH THUC TE 1-CLICK + SUPER-PROMPT CO LAP */
window.HVViewsApps = (function () {
  var ui = { activeApp: 'S16' };
  function esc(s) { return window.HVViewsLearn.esc(s); }

  function getProfile(appId) {
    var map = (window.HV_DATA && window.HV_DATA.apps) || {};
    if (map[appId]) return map[appId];
    return {
      id: appId, name: appId + ' (App Mới)', score: 'Mục tiêu >= 8.5 / 10', verdict: 'Ứng dụng mới thêm vào hệ sinh thái',
      scale: 'Đang thiết kế từ Khuôn Đúc Chuẩn', stack: 'App tùy chỉnh bạn vừa thêm vào Học Viện.',
      nogo: 'Tuân thủ chuẩn <=420 dòng/file, Fail-Closed Auth, Git main/staging & tối ưu Mobile 2GB RAM.',
      strengths: ['Kế thừa ngay toàn bộ chuẩn kỹ sư từ ngày đầu, không ăn may.'],
      lights: (map.NEW_APP && map.NEW_APP.lights) || [], files: [], xrayCards: []
    };
  }

  function renderTab5(st) {
    var apps = window.HVAuto.getAllApps(st.customApps), conn = window.HVSync.getConn();
    var appId = ui.activeApp, prof = getProfile(appId);
    var appItems = (st.items || []).filter(function (x) { return (x.apps || []).indexOf(appId) !== -1; });
    var cnt = { bug: 0, improve: 0, insight: 0, rule: 0 };
    appItems.forEach(function (x) { if (cnt[x.kind] !== undefined) cnt[x.kind]++; });
    var appFolderUrl = (conn.drive && conn.drive.appFolders && conn.drive.appFolders[appId]) || '';
    var xrayCards = prof.xrayCards || [];
    var unseeded = xrayCards.filter(function (c) { return !(st.items || []).some(function (x) { return x.sourceRef === c.ref; }); }).length;

    var pills = '<div class="card"><div class="chip-row">' +
      apps.map(function (a) { return '<button type="button" class="chip ' + (appId === a.id ? 'active' : '') + '" data-act="setT5App" data-val="' + esc(a.id) + '">' + esc(a.name) + '</button>'; }).join('') +
      '<button type="button" class="btn btn-sm btn-grn" data-act="openAddAppModal">+ Thêm App Mới</button>' +
      '<button type="button" class="btn btn-sm btn-pur" data-act="exportNotebookLmAll">📓 Xuất NotebookLM (Drive)</button>' +
    '</div></div>';

    var hero = '<div class="card card-strong">' +
      '<div class="card-hd">' +
        '<div><h2 class="card-title">🔍 ' + esc(prof.name || appId) + '</h2>' +
        '<div class="chip-row" style="margin-top:4px;"><span class="badge b-pri">Điểm Pháp y: ' + esc(prof.score) + '</span>' +
        '<span class="badge b-warn">' + esc(prof.verdict || '') + '</span></div>' +
        '<div class="sub-txt" style="margin-top:4px;"><b>Quy mô:</b> ' + esc(prof.scale || '') + ' • ' + esc(prof.stack || '') + '</div></div>' +
        '<div class="chip-row">' +
          (appFolderUrl ? '<a class="btn btn-sm btn-grn" href="' + esc(appFolderUrl) + '" target="_blank" rel="noopener">📂 Thư Mục ' + esc(appId) + '</a>' : '') +
          '<button type="button" class="btn btn-sm" data-act="syncAppDossierNow" data-app="' + esc(appId) + '">☁️ Cập Nhật 00_TOAN_CANH.md</button>' +
        '</div></div>' +
      '<div class="eli6-box" style="margin:6px 0;"><b>⛔ Vùng Cấm Đụng Cố Định Của ' + esc(appId) + ':</b> ' + esc(prof.nogo) + '</div>' +
      '<div class="stat-row">' +
        '<div class="stat-box"><b>' + cnt.bug + '</b><span>🐞 Vấn đề</span></div>' +
        '<div class="stat-box"><b>' + cnt.improve + '</b><span>💡 Improve</span></div>' +
        '<div class="stat-box"><b>' + cnt.insight + '</b><span>🧠 Kiến thức</span></div>' +
        '<div class="stat-box"><b>' + cnt.rule + '</b><span>🔒 Luật khóa</span></div>' +
      '</div>' +
      '<div class="chip-row" style="margin-top:8px;">' +
        '<button type="button" class="btn btn-dark btn-sm" data-act="exportAppSuperPrompt" data-app="' + esc(appId) + '" data-mode="ARCH">🧠 Xuất SUPER-PROMPT TỔNG KIẾN TRÚC (Tier S+)</button>' +
        '<button type="button" class="btn btn-pri btn-sm" data-act="exportAppSuperPrompt" data-app="' + esc(appId) + '" data-mode="BATCH">⚡ Xuất SPEC THI CÔNG ĐỢT 1 (Tier S)</button>' +
        '<button type="button" class="btn btn-grn btn-sm" data-act="exportAppRulesMd" data-app="' + esc(appId) + '">🔒 Xuất Luật GEMINI.md Riêng</button>' +
      '</div></div>';

    var strengthsHtml = (prof.strengths && prof.strengths.length) ? ('<div class="card"><div class="card-hd"><h3 class="card-title">🟢 Điểm Mạnh Đang Làm Tốt (Cần Giữ &amp; Học Theo)</h3></div>' +
      prof.strengths.map(function (s) { return '<div style="font-size:13.5px;margin-bottom:4px;">• ' + esc(s) + '</div>'; }).join('') + '</div>') : '';

    var lights = '<div class="card"><div class="card-hd"><h3 class="card-title">🚦 10 Đèn Sức Khỏe (Chạm đèn Đỏ nhảy về đúng bài học gốc)</h3></div>' +
      '<div class="lights-grid">' + (prof.lights || []).map(function (l) {
        return '<div class="light-item ' + (l[1] ? 'is-pass' : 'is-fail') + '" data-act="openUnit" data-id="' + esc(l[2]) + '">' +
          '<span>' + (l[1] ? '🟢 ' : '🔴 ') + esc(l[0]) + '</span><span class="badge b-pri">' + esc(l[2]) + ' ▸</span></div>';
      }).join('') + '</div></div>';

    var xraySeedHtml = xrayCards.length ? ('<div class="card"><div class="card-hd">' +
      '<div><h3 class="card-title">🩺 Hồ Sơ Bệnh Án Thật Từ X-Ray (' + xrayCards.length + ' thẻ 7 ô)</h3>' +
      '<div class="sub-txt">Nạp sẵn toàn bộ bệnh thật vào Tab 4 (Kho Gom) để theo dõi, gom Idea Set và xuất Spec khi sẵn sàng.</div></div>' +
      '<button type="button" class="btn btn-sm ' + (unseeded ? 'btn-amb' : 'btn-grn') + '" data-act="seedAppXrayItems" data-app="' + esc(appId) + '">' +
      (unseeded ? ('📥 Nạp +' + unseeded + ' Thẻ Vào Kho Gom (1-Click)') : '✅ Đã Nạp Đủ Vào Kho Gom') + '</button></div>' +
      xrayCards.map(function (c) {
        var has = (st.items || []).some(function (x) { return x.sourceRef === c.ref; });
        return '<div class="field-pill" style="margin-bottom:6px;"><div class="card-hd" style="margin-bottom:3px;">' +
          '<span><span class="badge ' + (c.impact === 'P0' ? 'b-err' : (c.impact === 'SCALE' ? 'b-pri' : 'b-warn')) + '">' + esc(c.impact) + '</span> <b>' + esc(c.title) + '</b></span>' +
          (has ? '<span class="badge b-ok">✓ Đã có trong Kho</span>' : '<span class="badge">Chưa nạp</span>') + '</div>' +
          '<div class="sub-txt">' + esc(c.detail) + '</div>' +
          '<div class="sub-txt" style="margin-top:3px;"><b>📁 Vị trí:</b> <code>' + esc(c.fileHint) + '</code> • <b>🔒 Luật khóa:</b> ' + esc(c.lockRule) + '</div></div>';
      }).join('') + '</div>') : '';

    var fileMap = (prof.files && prof.files.length) ? ('<div class="card"><div class="card-hd"><h3 class="card-title">🗺️ Phiên Dịch Tên File Thật Của ' + esc(appId) + ' Sang Tiếng Bình Dân</h3></div>' +
      prof.files.map(function (f) { return '<div class="field-pill" style="margin-bottom:5px;"><code>' + esc(f[0]) + '</code> — ' + esc(f[1]) + '</div>'; }).join('') + '</div>') : '';

    var itemsPreview = '<div class="card"><div class="card-hd"><h3 class="card-title">📌 Tất Cả Mục Trong Kho Gom Thuộc Riêng ' + esc(appId) + ' (' + appItems.length + ')</h3></div>' +
      (appItems.length ? appItems.map(function (it) {
        return '<div class="field-pill" style="margin-bottom:6px;"><b>[' + esc(it.impact || 'P1') + '] ' + esc(it.title) + '</b><div class="sub-txt">' + esc(it.detail || '') + '</div></div>';
      }).join('') : '<div class="sub-txt">Bấm nút <b>📥 Nạp Thẻ Vào Kho Gom (1-Click)</b> ở trên hoặc <b>+ Ghi Nhanh</b> để gom dữ liệu riêng cho ' + esc(appId) + '!</div>') + '</div>';

    return pills + hero + strengthsHtml + lights + xraySeedHtml + fileMap + itemsPreview;
  }

  function buildIsolatedDossier(appId, st, mode) {
    var prof = getProfile(appId);
    var appItems = (st.items || []).filter(function (x) { return (x.apps || []).indexOf(appId) !== -1; });
    var bugs = appItems.filter(function (x) { return x.kind === 'bug'; });
    var imps = appItems.filter(function (x) { return x.kind === 'improve'; });
    var ins  = appItems.filter(function (x) { return x.kind === 'insight'; });
    var rules = appItems.filter(function (x) { return x.kind === 'rule' || x.lockRule; });
    var redLights = (prof.lights || []).filter(function (l) { return !l[1]; });

    var lines = [];
    if (mode === 'ARCH') {
      lines.push('VAI TRÒ: Principal AI Systems Architect. CẤM CODE NGAY Ở LƯỢT NÀY!');
      lines.push('NHIỆM VỤ: Đọc toàn cảnh cô lập 100% của duy nhất dự án [' + appId + '] dưới đây -> (1) Lọc xung đột; (2) Xếp thứ tự ưu tiên P0 -> P1 -> Scale-Up; (3) Xuất file GEMINI.md chuẩn mới; (4) Chia lộ trình đại tu thành từng Đợt nhỏ (3–5 mục/đợt) để giao Google Antigravity thi công an toàn.');
    } else if (mode === 'BATCH') {
      lines.push('CÔNG CỤ THI CÔNG: Google Antigravity (Tier S) | CHỈ ĐỢT 1 (ƯU TIÊN P0) TRÊN NHÁNH staging.');
      lines.push('QUY TẮC: Trình bày Plan -> Sửa Diff từng file <=420 dòng -> Không chạm Vùng Cấm Đụng -> Chạy QA Gate -> Cập nhật BUG_LEDGER.md.');
    } else {
      lines.push('# HỒ SƠ TOÀN CẢNH CÔ LẬP — APP: ' + appId + ' (' + new Date().toLocaleDateString('vi-VN') + ')');
    }
    lines.push('', '## 1. HỒ SƠ NỀN TẢNG & VÙNG CẤM ĐỤNG (' + appId + ')');
    lines.push('- Điểm Pháp y hiện tại: ' + prof.score + ' (' + (prof.verdict || '') + ')');
    lines.push('- Hạ tầng công nghệ: ' + prof.stack);
    lines.push('- Vùng cấm đụng bắt buộc: ' + prof.nogo);
    lines.push('- Ràng buộc phần cứng: Laptop Windows i5-8250U 12GB RAM; Mobile người dùng cuối 2GB RAM.');

    if (redLights.length) {
      lines.push('', '## 2. CÁC ĐÈN ĐỎ SỨC KHỎE CẦN XỬ LÝ (' + redLights.length + ')');
      redLights.forEach(function (rl) { lines.push('- [ĐỎ] ' + rl[0] + ' (Tham chiếu Unit ' + rl[2] + ')'); });
    }
    if (bugs.length) {
      lines.push('', '## 3. VẤN ĐỀ PHÁT HIỆN (' + bugs.length + ')');
      bugs.forEach(function (x, i) { lines.push((i + 1) + '. [' + (x.impact || 'P0') + '] ' + x.title + (x.fileHint ? ' (' + x.fileHint + ')' : '') + ': ' + (x.detail || '')); });
    }
    if (imps.length) {
      lines.push('', '## 4. Ý TƯỞNG CẢI TIẾN ĐÃ GOM (' + imps.length + ')');
      imps.forEach(function (x, i) { lines.push((i + 1) + '. [' + (x.impact || 'P1') + '] ' + x.title + ': ' + (x.detail || '')); });
    }
    if (ins.length) {
      lines.push('', '## 5. KIẾN THỨC / INSIGHT ÁP DỤNG RIÊNG (' + ins.length + ')');
      ins.forEach(function (x, i) { lines.push((i + 1) + '. ' + x.title + ': ' + (x.detail || '')); });
    }
    if (rules.length) {
      lines.push('', '## 6. LUẬT KHÓA CỨNG BẮT BUỘC VÀO GEMINI.md (' + rules.length + ')');
      rules.forEach(function (x) { lines.push('- ' + (x.lockRule || x.title)); });
    }
    return { text: lines.join('\n'), rulesText: rules.map(function (x) { return '- ' + (x.lockRule || x.title); }).join('\n') };
  }

  async function runExport(appId, mode) {
    var st = window.HVSync.getState(), built = buildIsolatedDossier(appId, st, mode);
    var leaks = window.HVAuto.checkCrossAppLeakage(appId, built.text), finalTxt = built.text;
    if (leaks.length) {
      finalTxt = '⚠️ [CROSS-APP LEAKAGE GUARD]: Phát hiện từ khóa thuộc App khác (' + leaks.map(function (l) { return l.foreignApp + ':' + l.marker; }).join(', ') + '). Hãy bỏ qua mọi thứ không thuộc ' + appId + '!\n\n' + finalTxt;
    }
    window.HVApp.copyText(finalTxt, '✅ Đã copy & đang lưu lên thư mục ' + appId + ' trên Drive...');
    var stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
    var drv = await window.HVSync.apiPost({ action: 'saveMarkdownDoc', category: mode === 'ARCH' ? 'SUPER_PROMPT' : 'SPEC_BATCH', appId: appId, fileName: (mode === 'ARCH' ? 'SUPER_PROMPT_KIEN_TRUC_' : 'SPEC_DOT1_') + appId + '_' + stamp + '.md', content: finalTxt });

    st.specHistory = st.specHistory || [];
    st.specHistory.unshift({
      id: 'SPC_' + Date.now().toString(36), appId: appId,
      mode: mode === 'ARCH' ? 'SUPER-PROMPT TỔNG (S+)' : 'SPEC ĐỢT 1 (S)',
      title: (mode === 'ARCH' ? 'Tổng Kiến Trúc ' : 'Spec Thi Công Đợt 1 ') + appId,
      content: finalTxt, lockRulesText: built.rulesText, outcome: '',
      createdAt: new Date().toLocaleDateString('vi-VN'),
      driveFileUrl: (drv && drv.ok) ? drv.driveFileUrl : '',
      driveFolderUrl: (drv && drv.ok) ? drv.driveFolderUrl : ''
    });
    window.HVSync.saveImmediate();
    window.HVModals.open(
      (mode === 'ARCH' ? '🧠 Super-Prompt Tổng Kiến Trúc: ' : '⚡ Spec Thi Công Đợt 1: ') + appId,
      (leaks.length ? '<div class="warn-box">⚠️ Phát hiện ' + leaks.length + ' từ khóa có thể dính ngữ cảnh App khác — đã tự gắn cảnh báo cô lập ở đầu Prompt!</div>' : '<div class="sub-txt" style="color:var(--grn);margin-bottom:6px;">✅ Chốt Chống Lẫn Ngữ Cảnh: 100% sạch, cô lập hoàn toàn cho <b>' + esc(appId) + '</b>!</div>') +
      '<div class="prompt-pre" id="expAppPre">' + esc(finalTxt) + '</div>',
      '<div class="chip-row"><button type="button" class="btn btn-pri btn-sm" data-act="copyEl" data-src="expAppPre">📋 Copy Lại</button>' +
      (drv && drv.ok ? '<a class="btn btn-grn btn-sm" href="' + esc(drv.driveFileUrl) + '" target="_blank" rel="noopener">📂 Mở File Trên Drive</a>' : '') +
      (drv && drv.ok ? '<a class="btn btn-sm" href="' + esc(drv.driveFolderUrl) + '" target="_blank" rel="noopener">📁 Mở Thư Mục</a>' : '') +
      '<button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button></div>'
    );
  }

  async function exportNotebookLmAll() {
    var st = window.HVSync.getState();
    var lines = ['# TỔNG HỢP TRI THỨC HỌC VIỆN SOLO AI SYSTEMS ARCHITECT (CHUẨN NOTEBOOKLM)', 'Ngày xuất: ' + new Date().toLocaleDateString('vi-VN'), ''];
    lines.push('## PHẦN 1: TỪ ĐIỂN 44 THUẬT NGỮ KÉP (THUẬT NGỮ CHUẨN + GIẢI THÍCH 6 TUỔI)');
    (window.HV_DATA.dict || []).forEach(function (t) {
      lines.push('- ' + t.name + ' (' + t.vn + ') => ' + t.eli6 + ' | Bản chất: ' + t.plain + ' | Ứng dụng 4 App: ' + t.evidence + ' | Lệnh AI: ' + t.promptCmd);
    });
    lines.push('', '## PHẦN 2: KIẾN THỨC ĐÃ TIẾN HÓA & CẬP NHẬT RIÊNG');
    Object.keys(st.knowledgeOverlay || {}).forEach(function (uid) { lines.push('### ' + uid + ':\n' + (st.knowledgeOverlay[uid].text || '')); });
    lines.push('', '## PHẦN 3: KHO GOM VẤN ĐỀ, IMPROVE & LUẬT KHÓA');
    (st.items || []).forEach(function (it) { lines.push('- [' + (it.apps || []).join('/') + '][' + (it.impact || 'P1') + '] ' + it.title + ' => ' + (it.detail || '') + (it.lockRule ? (' | LUẬT: ' + it.lockRule) : '')); });
    var full = lines.join('\n');
    var drv = await window.HVSync.apiPost({ action: 'exportNotebookLm', textContent: full });
    if (drv && drv.ok) {
      window.HVModals.open('📓 Đã Xuất File Sạch Lên Drive Cho NotebookLM!',
        '<p>File tổng hợp 44 thuật ngữ + Kho Gom đã lưu gọn trong <code>01_KIEN_THUC_HOC_VA_TIEN_HOA/XUAT_NOTEBOOKLM/</code>.</p>',
        '<a class="btn btn-grn btn-sm" href="' + esc(drv.driveFileUrl) + '" target="_blank" rel="noopener">📂 Mở File Trên Drive</a><a class="btn btn-sm" href="' + esc(drv.driveFolderUrl) + '" target="_blank" rel="noopener">📁 Thư Mục XUAT_NOTEBOOKLM</a><button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>');
    } else {
      var blob = new Blob([full], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'HOC_VIEN_NOTEBOOKLM.txt'; a.click();
      window.HVApp.toast('⬇️ Đã tải file .txt nạp NotebookLM về máy!');
    }
  }

  function handleAction(act, el) {
    var st = window.HVSync.getState();
    if (act === 'setT5App') { ui.activeApp = el.getAttribute('data-val'); window.HVApp.render(); return true; }
    if (act === 'seedAppXrayItems') {
      var ap = el.getAttribute('data-app'), prof = getProfile(ap), added = 0;
      st.items = st.items || [];
      (prof.xrayCards || []).forEach(function (c) {
        if (!st.items.some(function (x) { return x.sourceRef === c.ref; })) {
          st.items.unshift({
            id: 'IT_' + Date.now().toString(36) + '_' + added, sourceRef: c.ref, kind: c.kind || 'bug',
            title: c.title, detail: c.detail, fileHint: c.fileHint || '', noGo: c.noGo || '',
            testCheck: c.testCheck || '', lockRule: c.lockRule || '', apps: [ap],
            impact: c.impact || 'P1', status: 'new', unitId: c.unitId || '', createdAt: new Date().toLocaleDateString('vi-VN')
          });
          added++;
        }
      });
      if (added > 0) { window.HVSync.saveImmediate(); window.HVApp.render(); window.HVApp.toast('✅ Đã nạp +' + added + ' thẻ bệnh thật của ' + ap + ' vào Kho Gom (Tab 4)!'); }
      else window.HVApp.toast('Tất cả thẻ bệnh X-Ray của ' + ap + ' đã có trong Kho Gom rồi!');
      return true;
    }
    if (act === 'exportAppSuperPrompt') { runExport(el.getAttribute('data-app'), el.getAttribute('data-mode')); return true; }
    if (act === 'syncAppDossierNow') {
      var ap2 = el.getAttribute('data-app'), doc = buildIsolatedDossier(ap2, st, 'DOSSIER');
      window.HVSync.apiPost({ action: 'syncAppDossier', appId: ap2, markdown: doc.text }).then(function (r) {
        if (r && r.ok) window.HVModals.open('☁️ Đã Cập Nhật 00_TOAN_CANH_' + ap2 + '.md', '<p>Hồ sơ toàn cảnh cô lập của <b>' + esc(ap2) + '</b> đã lưu xong trên Google Drive!</p>', '<a class="btn btn-grn btn-sm" href="' + esc(r.driveFileUrl) + '" target="_blank" rel="noopener">📂 Mở File Ngay</a><button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>');
        else window.HVApp.toast('❌ ' + ((r && r.error) || 'Chưa nối Google Drive!'));
      });
      return true;
    }
    if (act === 'exportAppRulesMd') {
      var ap3 = el.getAttribute('data-app'), doc2 = buildIsolatedDossier(ap3, st, 'DOSSIER');
      var md = '# LUẬT KHÓA CỨNG BỔ SUNG CHO GEMINI.md — ' + ap3 + '\n\n' + (doc2.rulesText || '- (Hãy bấm Nạp Thẻ X-Ray ở trên hoặc thêm luật trong Kho Gom trước)');
      window.HVApp.copyText(md, '🔒 Đã copy Luật Khóa của ' + ap3 + '!');
      window.HVSync.apiPost({ action: 'saveMarkdownDoc', category: 'GEMINI_RULE', appId: ap3, fileName: 'LUAT_KHOA_' + ap3 + '.md', content: md });
      return true;
    }
    if (act === 'exportNotebookLmAll') { exportNotebookLmAll(); return true; }
    return false;
  }

  return { ui: ui, renderTab5: renderTab5, handleAction: handleAction, buildIsolatedDossier: buildIsolatedDossier };
})();
