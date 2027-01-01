/* FILE: js/modals_ui.js | HOP THOAI PHIEU VIEC 7 O, CAI DAT + STATE METER, TIM KIEM 6 KHO, POPUP (v3.1.0) */
window.HVModals = (function () {
  var quickApps = ['NEW_APP'], quickKind = 'improve', quickImpact = 'P1';
  function esc(s) { return window.HVViewsLearn.esc(s); }

  function open(title, bodyHtml, footHtml) {
    document.getElementById('hvModalTitle').textContent = title;
    document.getElementById('hvModalBody').innerHTML = bodyHtml;
    document.getElementById('hvModalFoot').innerHTML = footHtml || '<button type="button" class="btn btn-sm" data-act="closeModal">Đóng</button>';
    document.getElementById('hvModalOv').classList.add('show');
  }
  function close() { document.getElementById('hvModalOv').classList.remove('show'); }

  function openQuickCapture() {
    var st = window.HVSync.getState(), apps = window.HVAuto.getAllApps(st.customApps);
    quickApps = ['NEW_APP']; quickKind = 'improve'; quickImpact = 'P1';
    var html = '<div style="display:flex;flex-direction:column;gap:8px;">' +
      '<div class="chip-row">' + [['bug', '🐞 Vấn đề'], ['improve', '💡 Improve'], ['insight', '🧠 Kiến thức'], ['rule', '🔒 Luật cứng']].map(function (k) {
        return '<button type="button" class="chip ' + (quickKind === k[0] ? 'active' : '') + '" data-act="qcKind" data-val="' + k[0] + '">' + k[1] + '</button>';
      }).join('') + '</div>' +
      '<input id="qcTitle" class="inp" data-in="qcAutoDetect" placeholder="Tiêu đề ngắn (gõ tên app/lỗi -> tự nhận diện đa App)...">' +
      '<textarea id="qcDetail" class="ta" data-in="qcAutoDetect" placeholder="Triệu chứng đời thường / Ý tưởng / Từ khóa kỹ thuật..."></textarea>' +
      '<div><div class="sub-txt" style="margin-bottom:4px;"><b>Tự nhận diện App</b> (chạm bật/tắt thêm App):</div>' +
        '<div id="qcAppTags" class="chip-row">' + apps.map(function (a) {
          return '<span class="app-tag app-' + esc(a.id) + (quickApps.indexOf(a.id) === -1 ? ' off' : '') + '" data-act="qcToggleApp" data-val="' + esc(a.id) + '">' + esc(a.id) + '</span>';
        }).join('') + '</div></div>' +
      '<div class="chip-row">' + [['P0', '🔴 P0 Chặn lỗi'], ['P1', '🟠 P1 Tối ưu'], ['SCALE', '🟣 Scale-Up']].map(function (im) {
        return '<button type="button" class="chip ' + (quickImpact === im[0] ? 'active' : '') + '" data-act="qcImpact" data-val="' + im[0] + '">' + im[1] + '</button>';
      }).join('') + '</div>' +
      '<details style="font-size:12.5px;"><summary style="cursor:pointer;font-weight:800;color:var(--pri);">+ Mở rộng đủ 7 Ô Phiếu Việc (File, Vùng cấm, Test, Luật GEMINI.md)</summary>' +
        '<div style="display:flex;flex-direction:column;gap:6px;margin-top:7px;">' +
          '<input id="qcFile" class="inp" placeholder="📁 Địa chỉ file / dòng trong App (VD: api/ai-proxy.js dòng 342)">' +
          '<input id="qcNoGo" class="inp" placeholder="⛔ Vùng cấm đụng (VD: Giữ nguyên Neo-Brutalism CSS & link /exec)">' +
          '<input id="qcTest" class="inp" placeholder="🧪 Bài test Double-Check Đậu/Trượt">' +
          '<input id="qcRule" class="inp" placeholder="🔒 Luật khóa cứng khắc vào GEMINI.md sau khi sửa xong">' +
        '</div></details></div>';
    open('+ Ghi Nhanh 4 Loại (Auto-Tag Đa App + Lưu Drive)', html, '<button type="button" class="btn btn-pri" data-act="saveQuickCapture">💾 Lưu Ngay (0ms + Drive)</button>');
  }

  function refreshQuickChips() {
    var box = document.getElementById('qcAppTags');
    if (!box) return;
    Array.prototype.forEach.call(box.querySelectorAll('[data-act="qcToggleApp"]'), function (el) {
      el.classList.toggle('off', quickApps.indexOf(el.getAttribute('data-val')) === -1);
    });
  }

  function openSettings() {
    var st = window.HVStateV3.ensureState(window.HVSync.getState()), conn = window.HVSync.getConn(), connected = Boolean(conn.gasUrl && conn.token);
    var tiers = window.HVAuto.getModelTiers(st.modelTiers);
    var tierLines = tiers.map(function (t) { return t.tier + ' | ' + (t.models || []).join(', '); }).join('\n');
    var sz = window.HVStateV3.getStateSizeInfo();

    var html = '<div style="display:flex;flex-direction:column;gap:11px;">' +
      '<div class="prompt-card" style="margin:0;"><b>1. Kết Nối Google Drive &amp; PIN Bảo Mật (Fail-Closed)</b>' +
        '<div class="sub-txt" style="margin:4px 0 7px;">Dán link Web App <code>.../exec</code>:</div>' +
        '<input id="cfgGasUrl" class="inp" value="' + esc(conn.gasUrl) + '" placeholder="https://script.google.com/macros/s/.../exec" style="margin-bottom:7px;">' +
        '<input id="cfgPin" type="password" class="inp" placeholder="' + (connected ? 'Đã mở khóa PIN (để trống nếu không đổi)' : 'Nhập Mã PIN (>=4 ký tự)') + '" style="margin-bottom:7px;">' +
        '<div class="chip-row">' +
          '<button type="button" class="btn btn-pri btn-sm" data-act="doConnectGas">' + (connected ? '🔄 Đồng Bộ Ngay' : '🔐 Kết Nối &amp; Mở Khóa PIN') + '</button>' +
          (connected ? '<button type="button" class="btn btn-grn btn-sm" data-act="doColdBackup">☁️ Backup Lạnh Drive</button>' : '') +
          (conn.drive && conn.drive.rootUrl ? '<a class="btn btn-sm" href="' + esc(conn.drive.rootUrl) + '" target="_blank" rel="noopener">📂 Mở Drive</a>' : '') +
        '</div></div>' +
      '<div class="prompt-card" style="margin:0;"><b>2. Két API Key Trên Máy Chủ GAS (Phòng Thẩm Định AI)</b>' +
        '<div class="sub-txt" style="margin:4px 0 6px;">Mỗi dòng 1 key: <code>Gmail | AIza...</code> (hoặc Groq <code>gsk_...</code>). Lưu kín 100% trên GAS.</div>' +
        '<textarea id="cfgApiKeys" class="ta" style="min-height:58px;" placeholder="gmail1@gmail.com | AIza..."></textarea>' +
        '<div class="chip-row" style="margin-top:6px;">' +
          '<button type="button" class="btn btn-pur btn-sm" data-act="saveServerKeys">🔑 Lưu Key Lên GAS</button>' +
          (connected ? '<button type="button" class="btn btn-sm" data-act="probeServerKeys">🩺 Soi Key Sống</button>' : '') +
        '</div></div>' +
      '<div class="prompt-card" style="margin:0;"><b>3. Tùy Chỉnh Danh Sách Model Theo Tier (2027–2028)</b>' +
        '<textarea id="cfgModelTiers" class="ta" style="min-height:86px;font-size:12px;">' + esc(tierLines) + '</textarea>' +
        '<div class="chip-row" style="margin-top:6px;"><button type="button" class="btn btn-sm btn-pri" data-act="saveModelTiers">💾 Lưu Bảng Model</button></div></div>' +
      '<div class="prompt-card" style="margin:0;"><b>4. Giao Diện, Sức Khỏe State &amp; Sao Lưu Ngoại Tuyến (.json)</b>' +
        '<div class="sub-txt" style="margin-top:4px;">Dung lượng State nóng (localStorage &amp; Drive Live): <b>' + sz.kb + ' KB / ' + sz.capKb + ' KB</b> (' + sz.pct + '%)</div>' +
        '<div class="state-meter-track"><div class="state-meter-fill ' + (sz.level !== 'ok' ? sz.level : '') + '" style="width:' + sz.pct + '%"></div></div>' +
        '<div class="chip-row" style="margin-top:7px;">' +
          '<button type="button" class="btn btn-sm" data-act="toggleDark">' + (st.dark ? '☀️ Nền Sáng' : '🌙 Nền Tối') + '</button>' +
          '<button type="button" class="btn btn-sm" data-act="stepFont" data-d="-1">A-</button>' +
          '<button type="button" class="btn btn-sm" data-act="stepFont" data-d="1">A+</button>' +
          '<button type="button" class="btn btn-sm" data-act="exportBackup">⬇️ Xuất State</button>' +
          '<label class="btn btn-sm" style="margin:0;">⬆️ Nạp State<input type="file" accept=".json" data-chg="importBackupFile" class="hidden"></label>' +
          '<button type="button" class="btn btn-grn btn-sm" data-act="exportFullVault">💾 Toàn Kho Offline</button>' +
          '<label class="btn btn-sm" style="margin:0;">⬆️ Phục Hồi Kho<input type="file" accept=".json" data-chg="importFullVaultFile" class="hidden"></label>' +
        '</div></div></div>';
    open('⚙️ Cài Đặt Hệ Thống, Drive & Model Tier', html);
  }

  function buildSearchHtml(rawQ) {
    var q = window.HVAuto.stripVN(rawQ).trim();
    if (!q) return '<div class="sub-txt">Gõ thử: <code>notebooklm</code>, <code>fail-closed</code>, <code>strangler</code>, <code>mcp</code>, <code>fomo</code>...</div>';
    var st = window.HVStateV3.ensureState(window.HVSync.getState());
    var dictHits = window.HVBooks.getAllDict().filter(function (d) { return window.HVAuto.stripVN(d.name + ' ' + d.vn + ' ' + d.eli6).indexOf(q) !== -1; }).slice(0, 5);
    var unitHits = window.HVBooks.getAllItems().filter(function (u) { return window.HVAuto.stripVN(u.id + ' ' + u.title + ' ' + u.goal).indexOf(q) !== -1; }).slice(0, 6);
    var noteHits = Object.keys(st.clusterNotes || {}).filter(function (cid) {
      var n = st.clusterNotes[cid]; return n && !n.deletedAt && n.text && window.HVAuto.stripVN(cid + ' ' + n.text).indexOf(q) !== -1;
    }).slice(0, 4);
    var prmHits = Object.keys(st.promptOverrides || {}).filter(function (pid) {
      var o = st.promptOverrides[pid]; return o && !o.deletedAt && window.HVAuto.stripVN(pid + ' ' + (o.title || '') + ' ' + (o.body || '')).indexOf(q) !== -1;
    }).slice(0, 4);
    var itemHits = (st.items || []).filter(function (x) { return window.HVAuto.stripVN(x.title + ' ' + x.detail).indexOf(q) !== -1; }).slice(0, 4);
    var fomoHits = (st.verifyLog || []).filter(function (v) { return window.HVAuto.stripVN(v.idea + ' ' + v.verdictTitle).indexOf(q) !== -1; }).slice(0, 3);

    var out = '';
    if (unitHits.length) out += '<div class="sub-txt"><b>📖 Bài Học Đa Sách:</b></div>' + unitHits.map(function (u) { return '<div class="unit-row" data-act="openUnitFromSearch" data-id="' + esc(u.id) + '"><b>' + esc(u.bookIcon + ' ' + u.id) + '</b> ' + esc(u.title) + '</div>'; }).join('');
    if (dictHits.length) out += '<div class="sub-txt" style="margin-top:8px;"><b>📚 Từ Điển Kép:</b></div>' + dictHits.map(function (d) { return '<div class="unit-row" data-act="openTermPopup" data-term="' + esc(d.name) + '"><b>' + esc(d.name) + '</b><span class="sub-txt">' + esc(d.vn) + '</span></div>'; }).join('');
    if (noteHits.length) out += '<div class="sub-txt" style="margin-top:8px;"><b>📝 Sổ Tay Cụm:</b></div>' + noteHits.map(function (cid) { return '<div class="unit-row" data-act="jumpTopic" data-val="' + esc(cid.split('.')[0]) + '"><b>' + esc(cid) + '</b><span class="sub-txt">' + esc(String(st.clusterNotes[cid].text || '').slice(0, 55)) + '</span></div>'; }).join('');
    if (prmHits.length) out += '<div class="sub-txt" style="margin-top:8px;"><b>✏️ Prompt Đã Chỉnh:</b></div>' + prmHits.map(function (pid) { return '<div class="unit-row" data-act="goTabFromModal" data-val="dict"><b>' + esc(st.promptOverrides[pid].title || pid) + '</b><span class="phase-pill">' + esc(st.promptOverrides[pid].phase || 'P4') + '</span></div>'; }).join('');
    if (itemHits.length) out += '<div class="sub-txt" style="margin-top:8px;"><b>🧠 Kho Gom:</b></div>' + itemHits.map(function (x) { return '<div class="unit-row" data-act="goTabFromModal" data-val="improve"><b>' + esc(x.title) + '</b>' + window.HVViewsLearn.renderAppTags(x.apps) + '</div>'; }).join('');
    if (fomoHits.length) out += '<div class="sub-txt" style="margin-top:8px;"><b>🛡️ Thẩm Định / Chống FOMO:</b></div>' + fomoHits.map(function (v) { return '<div class="unit-row" data-act="goTabFromModal" data-val="improve"><span class="badge b-err">' + esc(v.verdict) + '</span> <b>' + esc(v.verdictTitle || v.idea.slice(0, 45)) + '</b></div>'; }).join('');
    return out || '<div class="sub-txt">Không tìm thấy kết quả cho "' + esc(rawQ) + '".</div>';
  }

  function openSearch(qInit) {
    var q = String(qInit || '');
    open('🔍 Tìm Kiếm Toàn Học Viện (6 Kho · Ctrl+K)',
      '<input id="hvGlobalSearchInp" class="inp" data-in="globalSearch" value="' + esc(q) + '" placeholder="Gõ không dấu tìm Bài học + Từ điển + Sổ tay Cụm + Prompt đã sửa + Kho Gom...">' +
      '<div id="hvGlobalSearchOut" style="margin-top:10px;">' + buildSearchHtml(q) + '</div>');
    setTimeout(function () { var i = document.getElementById('hvGlobalSearchInp'); if (i) i.focus(); }, 30);
  }

  function openTermPopup(termName) {
    var norm = window.HVAuto.stripVN(termName);
    var hit = window.HVBooks.getAllDict().find(function (t) {
      return window.HVAuto.stripVN(t.name).indexOf(norm) !== -1 || norm.indexOf(window.HVAuto.stripVN(t.name)) !== -1;
    });
    if (!hit) { open('📖 Thuật ngữ: ' + termName, '<p>Thuật ngữ <b>' + esc(termName) + '</b> chưa có thẻ riêng trong Từ Điển Kép. Bạn có thể bấm <b>+ Ghi Nhanh</b> hoặc tra trong bài học liên quan!</p>'); return; }
    open('📖 ' + hit.name + ' (' + hit.vn + ')',
      '<div class="eli6-box"><b>🧒 Hiểu kiểu 6 tuổi:</b> ' + esc(hit.eli6) + '</div>' +
      '<p><b>📌 Nói thẳng:</b> ' + esc(hit.plain) + '</p>' +
      '<p><b>🔍 Áp dụng trên 4 App &amp; Hệ Google:</b> ' + esc(hit.evidence) + '</p>' +
      '<div class="prompt-card"><b>⚔️ Câu lệnh mẫu:</b><div class="prompt-pre" id="popTermCmd">' + esc(hit.promptCmd) + '</div>' +
      '<button type="button" class="btn btn-pri btn-sm" data-act="copyEl" data-src="popTermCmd">📋 Copy Lệnh</button></div>');
  }

  return {
    open: open, close: close, openQuickCapture: openQuickCapture, refreshQuickChips: refreshQuickChips,
    openSettings: openSettings, openSearch: openSearch, buildSearchHtml: buildSearchHtml, openTermPopup: openTermPopup,
    getQuickState: function () { return { apps: quickApps, kind: quickKind, impact: quickImpact }; },
    setQuickApps: function (a) { quickApps = a; refreshQuickChips(); },
    setQuickKind: function (k) { quickKind = k; }, setQuickImpact: function (im) { quickImpact = im; }
  };
})();
