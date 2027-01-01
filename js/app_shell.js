/* FILE: js/app_shell.js | BO DIEU PHOI PLUGIN CHUAN V3.1 (IME-SAFE + CURSOR GUARD + DYNAMIC COUNTS) */
window.HVApp = (function () {
  var activeTab = 'roadmap', toastTimer = null, searchTimer = null;
  var modules = [];

  function registerModule(mod) {
    if (mod && modules.indexOf(mod) === -1) modules.push(mod);
  }

  function toast(msg) {
    var el = document.getElementById('hvToast');
    if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  function copyText(txt, okMsg) {
    var s = String(txt || '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(s).then(function () { toast(okMsg || '✅ Đã copy!'); }).catch(function () { fallbackCopy(s, okMsg); });
    } else fallbackCopy(s, okMsg);
  }

  function fallbackCopy(s, okMsg) {
    var ta = document.createElement('textarea');
    ta.value = s; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(okMsg || '✅ Đã copy!'); } catch (e) { toast('Hãy chọn và copy thủ công.'); }
    document.body.removeChild(ta);
  }

  function updateDynamicLabels(st) {
    var lbl = document.getElementById('hvDictPromptTabLbl');
    if (lbl && window.HVBooks) {
      var dN = window.HVBooks.getAllDict().length;
      var pN = window.HVBooks.getAllPrompts(st.customPrompts).length;
      lbl.textContent = '📚 Từ Điển (' + dN + ') & ⚔️ Lệnh (' + pN + ')';
    }
  }

  function render() {
    var st = window.HVStateV3.ensureState(window.HVSync.getState());
    document.body.classList.toggle('dark', Boolean(st.dark));
    if (st.v3Meta && !st.v3Meta.font34Upgraded) {
      if (!st.fontPx || st.fontPx === 15) st.fontPx = 16;
      st.v3Meta.font34Upgraded = true;
    }
    document.documentElement.style.setProperty('--fs-base', (st.fontPx || 16) + 'px');
    Array.prototype.forEach.call(document.querySelectorAll('.pc-tab, .bnav-btn'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-val') === activeTab);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.dock-btn[data-studio]'), function (b) {
      b.classList.toggle('active', b.getAttribute('data-studio') === activeTab);
    });
    updateDynamicLabels(st);
    var main = document.getElementById('hvMain');
    if (!main) return;
    if (activeTab === 'roadmap') main.innerHTML = window.HVViewsLearn.renderTab1(st);
    else if (activeTab === 'learn') main.innerHTML = window.HVViewsLearn.renderTab2(st);
    else if (activeTab === 'dict') main.innerHTML = window.HVViewsLearn.renderTab3(st);
    else if (activeTab === 'improve') main.innerHTML = window.HVViewsImprove.renderTab4(st);
    else if (activeTab === 'apps') main.innerHTML = window.HVViewsApps.renderTab5(st);
    else if (activeTab === 'studio' && window.HVBookStudio) main.innerHTML = window.HVBookStudio.renderView(st);
    else if (activeTab === 'playbook' && window.HVPlaybookStudio) main.innerHTML = window.HVPlaybookStudio.renderView(st);
  }

  async function handleClick(ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'closeModalBackdrop') { if (ev.target === el) window.HVModals.close(); return; }
    if (act === 'closeModal') { window.HVModals.close(); return; }
    if (act === 'applyPwaUpdate') { window.HVStateV3.applyPwaUpdate(); return; }

    for (var mi = 0; mi < modules.length; mi++) {
      var fn = modules[mi].onClick || modules[mi].handleClick || modules[mi].handleAction;
      if (fn && fn(act, el)) return;
    }

    var st = window.HVStateV3.ensureState(window.HVSync.getState());
    if (act === 'goTab') { activeTab = el.getAttribute('data-val'); render(); window.scrollTo({ top: 0 }); return; }
    if (act === 'goTabFromModal') { window.HVModals.close(); activeTab = el.getAttribute('data-val'); render(); return; }
    if (act === 'setDictSrc') { window.HVViewsLearn.ui.dictSrc = el.getAttribute('data-val'); render(); return; }
    if (act === 'setPrmSrc') { window.HVViewsLearn.ui.prmSrc = el.getAttribute('data-val'); render(); return; }
    if (act === 'setT3Sub') { window.HVViewsLearn.ui.tab3Sub = el.getAttribute('data-val'); render(); return; }
    if (act === 'setDictGrp') { window.HVViewsLearn.ui.dictGrp = el.getAttribute('data-val'); render(); return; }
    if (act === 'setPrmTier') { window.HVViewsLearn.ui.prmTier = el.getAttribute('data-val'); render(); return; }
    if (act === 'setPrmTag') { window.HVViewsLearn.ui.prmTag = el.getAttribute('data-val'); render(); return; }
    if (act === 'setPrmAppFilt') { window.HVViewsLearn.ui.prmApp = el.getAttribute('data-val'); render(); return; }

    if (act === 'openUnit' || act === 'openUnitFromSearch') {
      window.HVModals.close();
      var targetId = el.getAttribute('data-id');
      st.lastUnitId = targetId;
      var m = window.HVBooks && window.HVBooks.findItemMeta(targetId);
      if (m && m.book) await window.HVBooks.ensureBookLoaded(m.book.id).catch(function () {});
      window.HVSync.saveImmediate(); activeTab = 'learn'; render(); window.scrollTo({ top: 0 }); return;
    }
    if (act === 'markUnit') {
      var uid = el.getAttribute('data-id'), nst = el.getAttribute('data-st');
      st.progress[uid] = st.progress[uid] || {};
      st.progress[uid].status = (st.progress[uid].status === nst) ? 'todo' : nst;
      window.HVSync.saveImmediate(); render();
      toast(st.progress[uid].status === 'done' ? '✅ Đã đánh dấu Hiểu xong!' : 'Đã cập nhật trạng thái bài học.'); return;
    }
    if (act === 'copyEl') { var s1 = document.getElementById(el.getAttribute('data-src')); if (s1) copyText(s1.textContent); return; }
    if (act === 'copyPromptId') {
      var pid = el.getAttribute('data-pid'), s2 = document.getElementById(el.getAttribute('data-src'));
      if (s2) copyText(s2.textContent, '✅ Đã copy lệnh AI!');
      st.promptMeta[pid] = st.promptMeta[pid] || { tag: '', copies: 0 };
      st.promptMeta[pid].copies = (st.promptMeta[pid].copies || 0) + 1;
      window.HVSync.saveImmediate(); render(); return;
    }
    if (act === 'tagPrompt') {
      var p2 = el.getAttribute('data-pid'), tg = el.getAttribute('data-tag');
      st.promptMeta[p2] = st.promptMeta[p2] || { tag: '', copies: 0 };
      st.promptMeta[p2].tag = (st.promptMeta[p2].tag === tg) ? '' : tg;
      window.HVSync.saveImmediate(); render(); return;
    }
    if (act === 'pickQuiz') {
      window.HVViewsLearn.ui.quizPicked[el.getAttribute('data-uid') + '_' + el.getAttribute('data-qi')] = Number(el.getAttribute('data-oi'));
      render(); return;
    }
    if (act === 'pinUnitImprove') {
      var uId = el.getAttribute('data-uid'), ix = Number(el.getAttribute('data-idx'));
      var uObj = window.HVBooks.getLessonData(uId), imp = uObj && uObj.improves && uObj.improves[ix];
      if (!imp) return;
      var ref = uId + '_IMP_' + ix;
      if (!(st.items || []).some(function (x) { return x.sourceRef === ref; })) {
        st.items.unshift({
          id: 'IT_' + Date.now().toString(36), sourceRef: ref, kind: 'improve',
          title: imp.title, detail: imp.detail, fileHint: imp.fileHint || '', noGo: imp.noGo || '',
          testCheck: imp.testCheck || '', lockRule: imp.lockRule || '',
          apps: imp.apps || ['NEW_APP'], impact: imp.impact || 'P1', status: 'new',
          unitId: uId, createdAt: new Date().toLocaleDateString('vi-VN')
        });
        window.HVSync.saveImmediate(); render(); toast('📌 Đã lưu thẻ IMPROVE vào Kho Gom!');
      }
      return;
    }

    if (act === 'openTermPopup') { window.HVModals.openTermPopup(el.getAttribute('data-term')); return; }
    if (act === 'openSearch') { window.HVModals.openSearch(''); return; }
    if (act === 'openSettings') { window.HVModals.openSettings(); return; }
    if (act === 'openQuickCapture') { window.HVModals.openQuickCapture(); return; }
    if (act === 'openVerifyModal') { window.HVVerify.openModal(el.getAttribute('data-topic'), el.getAttribute('data-uid')); return; }
    if (act === 'qcKind') { window.HVModals.setQuickKind(el.getAttribute('data-val')); Array.prototype.forEach.call(el.parentElement.children, function (c) { c.classList.toggle('active', c === el); }); return; }
    if (act === 'qcImpact') { window.HVModals.setQuickImpact(el.getAttribute('data-val')); Array.prototype.forEach.call(el.parentElement.children, function (c) { c.classList.toggle('active', c === el); }); return; }
    if (act === 'qcToggleApp') {
      var qs = window.HVModals.getQuickState(), arr = qs.apps.slice(), aid = el.getAttribute('data-val'), i = arr.indexOf(aid);
      if (i === -1) arr.push(aid); else if (arr.length > 1) arr.splice(i, 1);
      window.HVModals.setQuickApps(arr); return;
    }
    if (act === 'saveQuickCapture') {
      var qs2 = window.HVModals.getQuickState();
      var gVal = function (id) { return String((document.getElementById(id) || {}).value || '').trim(); };
      var t = gVal('qcTitle'), d = gVal('qcDetail');
      if (!t && !d) { toast('Hãy nhập tiêu đề hoặc nội dung!'); return; }
      st.items.unshift({
        id: 'IT_' + Date.now().toString(36), kind: qs2.kind, title: t || d.slice(0, 65), detail: d,
        fileHint: gVal('qcFile'), noGo: gVal('qcNoGo'), testCheck: gVal('qcTest'), lockRule: gVal('qcRule'),
        apps: qs2.apps.slice(), impact: qs2.impact, status: 'new', unitId: st.lastUnitId || '', createdAt: new Date().toLocaleDateString('vi-VN')
      });
      window.HVSync.saveImmediate(); window.HVModals.close(); render(); toast('✅ Đã lưu vào Kho Gom (' + qs2.apps.join(', ') + ')!'); return;
    }
    if (act === 'delItem') { st.items = (st.items || []).filter(function (x) { return x.id !== el.getAttribute('data-id'); }); window.HVSync.saveImmediate(); render(); return; }
    if (act === 'removeCustomBook') {
      var rbid = el.getAttribute('data-id');
      if (rbid && window.HVBooks && window.HVBooks.unregisterBook(rbid)) {
        if (window.HVBookIDB) await window.HVBookIDB.deleteBook(rbid).catch(function () {});
        st.customBooksIndex = (st.customBooksIndex || []).map(function (x) {
          return x.id === rbid ? Object.assign({}, x, { deletedAt: Date.now(), updatedAt: Date.now() }) : x;
        });
        if (!window.HVBooks.findItemMeta(st.lastUnitId || '')) st.lastUnitId = 'U0.1.1';
        window.HVSync.saveImmediate(); render(); toast('🗑️ Đã gỡ sạch sách ' + rbid + ' khỏi Kệ Sách & 24 Cụm!');
      }
      return;
    }

    if (act === 'openAddPrompt') {
      window.HVModals.open('+ Thêm Lệnh AI Vào Kho',
        '<div style="display:flex;flex-direction:column;gap:8px;"><input id="npTitle" class="inp" placeholder="Tên lệnh..."><div class="grid-2"><select id="npTier" class="sel"><option value="S+">Tier S+ (Kiến trúc)</option><option value="S">Tier S (Antigravity)</option><option value="A">Tier A (Flash)</option><option value="B">Tier B (Lite)</option><option value="C">Tier C (Groq)</option></select><select id="npStage" class="sel"><option value="A">GĐ A</option><option value="B">GĐ B</option><option value="C">GĐ C</option><option value="D">GĐ D</option><option value="E">GĐ E</option><option value="F">GĐ F</option></select></div><textarea id="npBody" class="ta" placeholder="Nội dung lệnh (dùng {{APP}} để tự thay tên App)..."></textarea></div>',
        '<button type="button" class="btn btn-pri" data-act="saveNewPrompt">💾 Lưu Vào Kho</button>'); return;
    }
    if (act === 'saveNewPrompt') {
      var nt = String((document.getElementById('npTitle') || {}).value || '').trim(), nb = String((document.getElementById('npBody') || {}).value || '').trim();
      if (!nt || !nb) { toast('Nhập tên và nội dung lệnh!'); return; }
      st.customPrompts.unshift({ id: 'CPRM_' + Date.now().toString(36), title: nt, body: nb, tier: (document.getElementById('npTier') || {}).value || 'S+', stage: (document.getElementById('npStage') || {}).value || 'A', apps: window.HVAuto.detectApps(nt + ' ' + nb, st.customApps) });
      window.HVSync.saveImmediate(); window.HVModals.close(); render(); toast('✅ Đã thêm vào Kho Lệnh!'); return;
    }
    if (act === 'openImportUnit') {
      window.HVModals.open('📥 Nạp Nhanh Gói Bài Học (JSON)', '<textarea id="impUnitTa" class="ta" style="min-height:130px;" placeholder=\'{"id":"U0.1.1","eli6":"...","flow":[...]}\'></textarea>', '<button type="button" class="btn btn-pri" data-act="doImportUnit">📥 Nạp Ngay</button>'); return;
    }
    if (act === 'doImportUnit') {
      try {
        var obj = JSON.parse((document.getElementById('impUnitTa') || {}).value || '');
        if (!obj || !obj.id) throw new Error('Thiếu mã id bài học');
        window.HV_DATA.units[obj.id] = obj; st.lastUnitId = obj.id;
        window.HVModals.close(); activeTab = 'learn'; render(); toast('✅ Đã nạp nóng ' + obj.id + '!');
      } catch (e) { toast('Lỗi JSON: ' + e.message); }
      return;
    }
    if (act === 'openAddAppModal') {
      window.HVModals.open('+ Thêm App Mới', '<div style="display:flex;flex-direction:column;gap:8px;"><input id="naId" class="inp" placeholder="Mã viết tắt không dấu (VD: NGHE_TA)"><input id="naName" class="inp" placeholder="Tên App"><input id="naKws" class="inp" placeholder="Từ khóa tự nhận diện, cách nhau dấu phẩy"></div>', '<button type="button" class="btn btn-grn" data-act="saveNewApp">✅ Tạo App &amp; Thư Mục Drive</button>'); return;
    }
    if (act === 'saveNewApp') {
      var aid2 = String((document.getElementById('naId') || {}).value || '').toUpperCase().replace(/[^A-Z0-9_]/g, ''), anm = String((document.getElementById('naName') || {}).value || '').trim();
      var akw = String((document.getElementById('naKws') || {}).value || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      if (!aid2 || !anm) { toast('Nhập mã và tên App!'); return; }
      st.customApps.push({ id: aid2, name: anm, keywords: akw.concat([aid2.toLowerCase(), anm.toLowerCase()]) });
      window.HVSync.saveImmediate();
      var c2 = window.HVSync.getConn();
      if (c2.gasUrl && c2.token) {
        var rr = await window.HVSync.apiPost({ action: 'registerCustomApp', appId: aid2, appName: anm });
        if (rr && rr.ok) { await window.HVSync.pullFromDrive(); toast('✅ Đã tạo App ' + aid2 + ' + thư mục Drive!'); }
      } else toast('✅ Đã thêm App ' + aid2 + '!');
      window.HVModals.close(); render(); return;
    }
    if (act === 'doConnectGas') {
      var u = String((document.getElementById('cfgGasUrl') || {}).value || '').trim(), pin = String((document.getElementById('cfgPin') || {}).value || '').trim();
      if (!u) { toast('Hãy dán link /exec của Apps Script!'); return; }
      window.HVSync.setConnFields(u, undefined, undefined);
      if (window.HVSync.getConn().token && !pin) {
        var pr = await window.HVSync.pullFromDrive();
        toast(pr && pr.ok ? '✅ Đã đồng bộ dữ liệu từ Drive!' : (pr && pr.error) || 'Lỗi đồng bộ.');
        window.HVModals.close(); render(); return;
      }
      if (!pin) { toast('Hãy nhập Mã PIN (>=4 ký tự)!'); return; }
      var stR = await window.HVSync.apiPost({ action: 'authStatus' });
      var lg = await window.HVSync.apiPost({ action: (stR && stR.ok && stR.hasPin === false) ? 'setupPin' : 'login', pin: pin });
      if (lg && lg.ok && lg.token) {
        window.HVSync.setConnFields(u, lg.token, lg.drive || null);
        await window.HVSync.pullFromDrive(); toast('✅ Đã mở khóa PIN & kết nối Google Drive!');
        window.HVModals.close(); render();
      } else toast('❌ ' + ((lg && lg.error) || 'Không kết nối được Apps Script!'));
      return;
    }
    if (act === 'saveServerKeys') {
      var rk = String((document.getElementById('cfgApiKeys') || {}).value || '').trim();
      if (!rk) { toast('Hãy dán ít nhất 1 API Key!'); return; }
      var kr = await window.HVSync.apiPost({ action: 'saveApiKeys', rawKeys: rk, replaceAll: false });
      toast(kr && kr.ok ? ('✅ Đã cất kín +' + kr.added + ' Key trên GAS (Tổng: ' + kr.total + ')!') : ('❌ ' + ((kr && kr.error) || 'Lỗi lưu Key'))); return;
    }
    if (act === 'probeServerKeys') {
      toast('🩺 Đang soi dàn Key trên máy chủ GAS...');
      var pk = await window.HVSync.apiPost({ action: 'probeKeysLive' });
      if (pk && pk.ok) toast('🩺 Kết quả soi: ' + (pk.results || []).filter(function (x) { return x.ok; }).length + '/' + (pk.results || []).length + ' Key đang sống!');
      else toast('❌ ' + ((pk && pk.error) || 'Không soi được Key'));
      return;
    }
    if (act === 'saveModelTiers') {
      var rawT = String((document.getElementById('cfgModelTiers') || {}).value || '').trim();
      var baseT = JSON.parse(JSON.stringify(window.HVAuto.DEFAULT_MODEL_TIERS));
      rawT.split(/\r?\n/).forEach(function (ln) {
        var parts = ln.split('|'); if (parts.length < 2) return;
        var tc = parts[0].trim(), ms = parts.slice(1).join('|').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
        var hit = baseT.find(function (b) { return b.tier === tc; });
        if (hit && ms.length) hit.models = ms;
      });
      st.modelTiers = baseT; window.HVSync.saveImmediate(); render(); toast('✅ Đã cập nhật Bảng Model Tier!'); return;
    }
    if (act === 'doColdBackup') {
      var bk = await window.HVSync.apiPost({ action: 'createColdBackup' });
      toast(bk && bk.ok ? ('☁️ Đã chụp ' + bk.fileName + ' lên Drive!') : ('❌ ' + ((bk && bk.error) || 'Lỗi backup'))); return;
    }
    if (act === 'retrySync') {
      var rS = await window.HVSync.flushToDrive(false);
      if (rS && rS.ok) toast('✅ Đã đồng bộ lên Google Drive!'); else window.HVModals.openSettings(); return;
    }
    if (act === 'toggleDark') { st.dark = !st.dark; window.HVSync.saveImmediate(); render(); window.HVModals.openSettings(); return; }
    if (act === 'stepFont') { st.fontPx = Math.max(14, Math.min(22, (st.fontPx || 16) + Number(el.getAttribute('data-d')))); window.HVSync.saveImmediate(); render(); return; }
    if (act === 'exportBackup') { window.HVSync.exportJsonBackup(); toast('⬇️ Đã xuất file sao lưu .json!'); return; }
  }

  document.addEventListener('click', handleClick);

  document.addEventListener('input', function (ev) {
    var k = ev.target && ev.target.getAttribute('data-in');
    if (!k) return;
    for (var mi = 0; mi < modules.length; mi++) {
      var fn = modules[mi].onInput || modules[mi].handleInput;
      if (fn && fn(k, ev.target.value, ev.target)) return;
    }
    if (k === 'dictQ') {
      window.HVViewsLearn.ui.dictQ = ev.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { var box = document.getElementById('hvDictList'); if (box) box.innerHTML = window.HVViewsLearn.buildDictListHtml(); }, 120);
    } else if (k === 'prmQ') {
      window.HVViewsLearn.ui.prmQ = ev.target.value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { var box = document.getElementById('hvPrmList'); if (box) box.innerHTML = window.HVViewsLearn.buildPromptListHtml(window.HVSync.getState()); }, 120);
    } else if (k === 'globalSearch') {
      var out = document.getElementById('hvGlobalSearchOut'); if (out) out.innerHTML = window.HVModals.buildSearchHtml(ev.target.value);
    } else if (k === 'qcAutoDetect') {
      var txt = ((document.getElementById('qcTitle') || {}).value || '') + ' ' + ((document.getElementById('qcDetail') || {}).value || '');
      window.HVModals.setQuickApps(window.HVAuto.detectApps(txt, window.HVSync.getState().customApps));
    } else if (k === 'unitNote') {
      var st = window.HVSync.getState(), u = ev.target.getAttribute('data-uid');
      st.progress[u] = st.progress[u] || {}; st.progress[u].note = ev.target.value;
      window.HVStateV3.saveDebounced(300);
    }
  });

  document.addEventListener('change', function (ev) {
    var k = ev.target && ev.target.getAttribute('data-chg');
    if (!k) return;
    for (var mi = 0; mi < modules.length; mi++) {
      var fn = modules[mi].onChange || modules[mi].handleChange;
      if (fn && fn(k, ev.target)) return;
    }
    if (k === 'selPrmApp') { window.HVViewsRoadmap.ui.selectedAppForPrm = ev.target.value; render(); }
    else if (k === 'importBackupFile' && ev.target.files && ev.target.files[0]) {
      ev.target.files[0].text().then(function (txt) {
        window.HVSync.importJsonBackup(txt); window.HVStateV3.ensureState(window.HVSync.getState());
        window.HVModals.close(); render(); toast('✅ Đã khôi phục dữ liệu .json!');
      }).catch(function (e) { toast('❌ File lỗi: ' + e.message); });
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k') { ev.preventDefault(); window.HVModals.openSearch(''); }
    if (ev.key === 'Escape') window.HVModals.close();
  });

  window.addEventListener('DOMContentLoaded', function () {
    [window.HVVerify, window.HVViewsImprove, window.HVViewsApps, window.HVViewsRoadmap, window.HVViewsUnified, window.HVPromptWorkshop, window.HVQuizArena, window.HVBookStudio, window.HVBridge, window.HVPlaybookStudio].forEach(registerModule);
    window.HVStateV3.init();
    if (window.HVBridge) window.HVBridge.initHandshake();
    if (window.HVBooks && window.HVBookIDB) {
      window.HVBooks.setExternalLoader(function (bid) { return window.HVBookIDB.getBook(bid).then(function (bk) { if (bk) window.HVBooks.registerBook(bk); return Boolean(bk); }); });
      window.HVBookIDB.hydrateAllBooksToEngine().then(function (n) { if (n > 0 && !window.HVStateV3.isUserTypingOrModal()) render(); });
    }
    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
    render();
    var c = window.HVSync.getConn();
    if (c.gasUrl && c.token) {
      window.HVSync.pullFromDrive().then(function () {
        window.HVStateV3.ensureState(window.HVSync.getState());
        if (!window.HVStateV3.isUserTypingOrModal()) render();
      }).catch(function () {});
    }
  });

  return {
    registerModule: registerModule, render: render, toast: toast, copyText: copyText,
    goTab: function (t) { activeTab = t; render(); window.scrollTo({ top: 0 }); }
  };
})();
