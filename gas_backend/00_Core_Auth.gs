/**
 * ============================================================================
 * FILE: 00_Core_Auth.gs | HOC VIEN SOLO ARCHITECT (v2.0.0)
 * VAI TRO: Cong API doGet/doPost, Xac thuc PIN SHA-256 Fail-Closed 100%,
 *          Ket luu API Key an toan (PropertiesService) & Khoa hang doi LockService.
 * ============================================================================
 */
var HV_CFG = {
  PROJECT_ID: 'HOC_VIEN_SOLO_ARCHITECT',
  VERSION: '2.0.0',
  ROOT_FOLDER_NAME: '00_HOC_VIEN_SOLO_ARCHITECT',
  PROP_KEYS: {
    PIN_HASH: 'HV_AUTH_PIN_HASH',
    PIN_SALT: 'HV_AUTH_PIN_SALT',
    SESSIONS: 'HV_AUTH_SESSIONS_JSON',
    API_KEYS: 'HV_AI_KEYS_JSON',
    FOLDER_MAP: 'HV_DRIVE_FOLDER_IDS_JSON',
    STATE_FILE_ID: 'HV_STATE_MASTER_FILE_ID',
    STATE_REV: 'HV_STATE_REV_NUM',
    CUSTOM_APPS: 'HV_CUSTOM_APPS_JSON'
  },
  SESSION_TTL_MS: 30 * 24 * 3600 * 1000
};

function setupHocVien1Click() {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var infra = HVDriveVault.ensureAllFolders();
    var st = HVDriveVault.ensureMasterStateFile(infra);
    Logger.log('=== KHOI TAO THANH CONG HOC VIEN SOLO ARCHITECT v' + HV_CFG.VERSION + ' ===');
    Logger.log('Thu muc Drive goc: ' + infra.rootUrl);
    Logger.log('File trang thai  : ' + st.fileUrl);
    return { ok: true, version: HV_CFG.VERSION, rootUrl: infra.rootUrl, stateFileUrl: st.fileUrl };
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  var params = (e && e.parameter) ? e.parameter : {};
  var act = String(params.action || 'ping').trim();
  if (act === 'ping') {
    return hvJsonOut_({
      ok: true,
      projectId: HV_CFG.PROJECT_ID,
      version: HV_CFG.VERSION,
      hasPin: HVAuth.hasPin(),
      keyCount: HVAuth.getKeyCount(),
      serverNowIso: new Date().toISOString()
    });
  }
  return hvJsonOut_({ ok: false, error: 'Vui lòng gửi yêu cầu qua POST.' });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var payload = JSON.parse(raw);
    return hvJsonOut_(hvRouteAction_(payload));
  } catch (err) {
    // FAIL-CLOSED TUYET DOI: moi loi parse/he thong deu tra ok=false
    return hvJsonOut_({ ok: false, error: 'Lỗi xử lý máy chủ: ' + String(err && err.message ? err.message : err) });
  }
}

function hvJsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function hvWithLock_(fn, waitMs) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(waitMs || 20000)) {
    throw new Error('Hệ thống đang đồng bộ từ thiết bị khác, vui lòng thử lại sau 2 giây.');
  }
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

function hvRouteAction_(payload) {
  payload = payload || {};
  var action = String(payload.action || '').trim();
  if (!action) return { ok: false, error: 'Thiếu tham số action.' };

  if (action === 'ping') {
    return { ok: true, projectId: HV_CFG.PROJECT_ID, version: HV_CFG.VERSION, hasPin: HVAuth.hasPin(), keyCount: HVAuth.getKeyCount() };
  }
  if (action === 'authStatus') {
    var v = HVAuth.verifySession(payload.token);
    return { ok: true, hasPin: HVAuth.hasPin(), authenticated: v.ok, keyCount: HVAuth.getKeyCount() };
  }
  if (action === 'setupPin') {
    return HVAuth.setupInitialPin(payload.pin);
  }
  if (action === 'login') {
    return HVAuth.loginWithPin(payload.pin);
  }

  // CHOT CHAN FAIL-CLOSED 100%: Moi lenh con lai bat buoc co phien dang nhap hop le
  var auth = HVAuth.verifySession(payload.token);
  if (!auth.ok) {
    return { ok: false, authRequired: true, error: auth.error || 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' };
  }

  if (typeof HVStudioDrive !== 'undefined' && action.indexOf('v3') === 0) {
    var hvV3Res = HVStudioDrive.handleV3Action(action, payload);
    if (hvV3Res) return hvJsonOut_(hvV3Res);
  }
  switch (action) {
    case 'logout':              return HVAuth.revokeSession(payload.token);
    case 'changePin':           return HVAuth.changePin(payload.oldPin, payload.newPin);
    case 'saveApiKeys':         return HVAuth.saveApiKeys(payload.rawKeys, Boolean(payload.replaceAll));
    case 'getApiKeysPublic':    return HVAuth.getApiKeysPublic();
    case 'deleteApiKey':        return HVAuth.deleteApiKey(payload.keyId);

    case 'getDriveOverview':    return HVDriveVault.getOverview();
    case 'pullState':           return HVDriveVault.pullState();
    case 'pushState':           return HVDriveVault.pushState(payload.state, payload.baseRev, Boolean(payload.force));
    case 'saveMarkdownDoc':     return HVDriveVault.saveMarkdownDoc(payload);
    case 'syncAppDossier':      return HVDriveVault.syncAppDossier(payload.appId, payload.markdown);
    case 'exportNotebookLm':    return HVDriveVault.exportNotebookLm(payload.textContent);
    case 'registerCustomApp':   return HVDriveVault.registerCustomApp(payload.appId, payload.appName);
    case 'createColdBackup':    return HVDriveVault.createColdBackup();

    case 'probeKeysLive':       return HVAiVerify.probeKeysLive();
    case 'discoverModels':      return HVAiVerify.discoverModels(Boolean(payload.force));
    case 'verifyWebIdea':       return HVAiVerify.verifyWebIdea(payload);
    default:
      return { ok: false, error: 'Hành động không hỗ trợ: ' + action };
  }
}

var HVAuth = (function () {
  function props_() { return PropertiesService.getScriptProperties(); }

  function sha256_(str) {
    var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(str || ''), Utilities.Charset.UTF_8);
    return bytes.map(function (b) {
      var v = (b < 0 ? b + 256 : b).toString(16);
      return v.length === 1 ? '0' + v : v;
    }).join('');
  }

  function safeEqual_(a, b) {
    var s1 = String(a || ''), s2 = String(b || '');
    if (!s1 || s1.length !== s2.length) return false;
    var diff = 0;
    for (var i = 0; i < s1.length; i++) diff |= (s1.charCodeAt(i) ^ s2.charCodeAt(i));
    return diff === 0;
  }

  function getOrCreateSalt_() {
    var p = props_();
    var salt = p.getProperty(HV_CFG.PROP_KEYS.PIN_SALT);
    if (!salt) {
      salt = Utilities.getUuid().replace(/-/g, '') + Date.now();
      p.setProperty(HV_CFG.PROP_KEYS.PIN_SALT, salt);
    }
    return salt;
  }

  function hasPin() {
    return Boolean(props_().getProperty(HV_CFG.PROP_KEYS.PIN_HASH));
  }

  function issueToken_() {
    var tok = 'hvt_' + Utilities.getUuid().replace(/-/g, '') + '_' + sha256_(Date.now() + Math.random()).slice(0, 16);
    var p = props_();
    var map = {};
    try { map = JSON.parse(p.getProperty(HV_CFG.PROP_KEYS.SESSIONS) || '{}') || {}; } catch (e) { map = {}; }
    var now = Date.now();
    Object.keys(map).forEach(function (k) { if (Number(map[k] || 0) < now) delete map[k]; });
    map[sha256_(tok)] = now + HV_CFG.SESSION_TTL_MS;
    p.setProperty(HV_CFG.PROP_KEYS.SESSIONS, JSON.stringify(map));
    return tok;
  }

  function setupInitialPin(rawPin) {
    return hvWithLock_(function () {
      if (hasPin()) return { ok: false, error: 'Mã PIN đã được thiết lập từ trước. Vui lòng đăng nhập.' };
      var pin = String(rawPin || '').trim();
      if (pin.length < 4 || pin.length > 32) return { ok: false, error: 'Mã PIN phải từ 4 đến 32 ký tự.' };
      var salt = getOrCreateSalt_();
      props_().setProperty(HV_CFG.PROP_KEYS.PIN_HASH, sha256_(salt + '::' + pin));
      var tok = issueToken_();
      var ov = HVDriveVault.getOverview();
      return { ok: true, token: tok, message: 'Đã khóa PIN thành công!', drive: ov };
    });
  }

  function loginWithPin(rawPin) {
    var cache = CacheService.getScriptCache();
    var failCnt = Number(cache.get('HV_LOGIN_FAILS') || '0');
    if (failCnt >= 8) return { ok: false, error: 'Nhập sai quá nhiều lần. Vui lòng thử lại sau 5 phút.' };
    if (!hasPin()) return { ok: false, needSetupPin: true, error: 'Chưa thiết lập Mã PIN lần đầu.' };
    var pin = String(rawPin || '').trim();
    var salt = getOrCreateSalt_();
    var expected = props_().getProperty(HV_CFG.PROP_KEYS.PIN_HASH) || '';
    if (!safeEqual_(sha256_(salt + '::' + pin), expected)) {
      cache.put('HV_LOGIN_FAILS', String(failCnt + 1), 300);
      return { ok: false, error: 'Sai Mã PIN!' };
    }
    cache.remove('HV_LOGIN_FAILS');
    return hvWithLock_(function () {
      return { ok: true, token: issueToken_(), drive: HVDriveVault.getOverview() };
    });
  }

  function verifySession(tok) {
    try {
      var t = String(tok || '').trim();
      if (!t || !hasPin()) return { ok: false, error: 'Vui lòng đăng nhập bằng Mã PIN.' };
      var map = JSON.parse(props_().getProperty(HV_CFG.PROP_KEYS.SESSIONS) || '{}') || {};
      var exp = Number(map[sha256_(t)] || 0);
      if (exp > Date.now()) return { ok: true };
      return { ok: false, error: 'Phiên đăng nhập đã hết hạn.' };
    } catch (e) {
      return { ok: false, error: 'Lỗi xác thực phiên (Fail-Closed).' };
    }
  }

  function revokeSession(tok) {
    return hvWithLock_(function () {
      var p = props_();
      var map = {};
      try { map = JSON.parse(p.getProperty(HV_CFG.PROP_KEYS.SESSIONS) || '{}') || {}; } catch (e) {}
      delete map[sha256_(String(tok || '').trim())];
      p.setProperty(HV_CFG.PROP_KEYS.SESSIONS, JSON.stringify(map));
      return { ok: true };
    });
  }

  function changePin(oldPin, newPin) {
    return hvWithLock_(function () {
      var salt = getOrCreateSalt_();
      var expected = props_().getProperty(HV_CFG.PROP_KEYS.PIN_HASH) || '';
      if (!safeEqual_(sha256_(salt + '::' + String(oldPin || '').trim()), expected)) {
        return { ok: false, error: 'Mã PIN cũ không đúng.' };
      }
      var np = String(newPin || '').trim();
      if (np.length < 4 || np.length > 32) return { ok: false, error: 'Mã PIN mới phải từ 4 đến 32 ký tự.' };
      props_().setProperty(HV_CFG.PROP_KEYS.PIN_HASH, sha256_(salt + '::' + np));
      props_().setProperty(HV_CFG.PROP_KEYS.SESSIONS, '{}');
      return { ok: true, token: issueToken_(), message: 'Đã đổi Mã PIN và làm mới toàn bộ phiên đăng nhập!' };
    });
  }

  function readRawKeys() {
    try {
      var arr = JSON.parse(props_().getProperty(HV_CFG.PROP_KEYS.API_KEYS) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function getKeyCount() { return readRawKeys().length; }

  function maskKey_(k) {
    var s = String(k || '');
    if (s.length <= 10) return '***';
    return s.slice(0, 6) + '••••' + s.slice(-4);
  }

  function saveApiKeys(rawText, replaceAll) {
    return hvWithLock_(function () {
      var list = replaceAll ? [] : readRawKeys();
      var seen = {};
      list.forEach(function (x) { seen[x.key] = true; });
      var added = 0;
      String(rawText || '').split(/\r?\n/).forEach(function (ln) {
        var t = ln.trim();
        if (!t) return;
        var label = 'Gmail Key', key = t;
        if (t.indexOf('|') !== -1) {
          var parts = t.split('|');
          label = parts[0].trim() || 'Gmail Key';
          key = parts.slice(1).join('|').trim();
        }
        if (key.length < 20 || seen[key]) return;
        var provider = key.indexOf('gsk_') === 0 ? 'groq' : 'gemini';
        seen[key] = true;
        list.push({ id: 'K_' + sha256_(key).slice(0, 10), label: label.slice(0, 48), provider: provider, key: key, enabled: true });
        added++;
      });
      props_().setProperty(HV_CFG.PROP_KEYS.API_KEYS, JSON.stringify(list));
      return { ok: true, added: added, total: list.length, keys: getApiKeysPublic().keys };
    });
  }

  function getApiKeysPublic() {
    var pub = readRawKeys().map(function (x) {
      return { id: x.id, label: x.label, provider: x.provider, masked: maskKey_(x.key), enabled: x.enabled !== false };
    });
    return { ok: true, count: pub.length, keys: pub };
  }

  function deleteApiKey(keyId) {
    return hvWithLock_(function () {
      var next = readRawKeys().filter(function (x) { return x.id !== keyId; });
      props_().setProperty(HV_CFG.PROP_KEYS.API_KEYS, JSON.stringify(next));
      return { ok: true, total: next.length, keys: getApiKeysPublic().keys };
    });
  }

  return {
    hasPin: hasPin, setupInitialPin: setupInitialPin, loginWithPin: loginWithPin,
    verifySession: verifySession, revokeSession: revokeSession, changePin: changePin,
    readRawKeys: readRawKeys, getKeyCount: getKeyCount,
    saveApiKeys: saveApiKeys, getApiKeysPublic: getApiKeysPublic, deleteApiKey: deleteApiKey
  };
})();
