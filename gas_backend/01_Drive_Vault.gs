/**
 * ============================================================================
 * FILE: 01_Drive_Vault.gs | HOC VIEN SOLO ARCHITECT (v1.0.0)
 * VAI TRO: Tu dong dung cay thu muc 00_HOC_VIEN_SOLO_ARCHITECT (chong trung x2),
 *          dong bo STATE_MASTER_LIVE.json co kiem tra phien ban rev (chong de),
 *          luu file .md vao dung thu muc co lap tung App & tra link Drive 1 cham.
 * ============================================================================
 */
var HVDriveVault = (function () {
  var DEFAULT_APPS = {
    'S16':     '01_S16_TRA_BAI',
    'VAM':     '02_VAM_CLOUD',
    'MEDFLOW': '03_MEDFLOW',
    'ELT':     '04_ELT_SOANBAI2027',
    'NEW_APP': '00_DUNG_CHUNG_VA_APP_MOI'
  };

  var TIER_FOLDERS = {
    'T0': 'T0_NEN_TANG_4_APP',
    'T1': 'T1_GIT_VA_AN_TOAN',
    'T2': 'T2_ANTIGRAVITY_VA_SDD',
    'T3': 'T3_BAO_MAT_VA_DOUBLE_CHECK',
    'T4': 'T4_CHUYEN_SAU_WEB_PYTHON',
    'T5': 'T5_SCALE_UP_VA_APP_MOI'
  };

  var VERIFY_FOLDERS = {
    'UPDATE':      '01_DA_DUYET_VA_CAP_NHAT',
    'SCALE_UP':    '02_DE_DANH_SCALE_UP',
    'REJECT_FOMO': '03_KHO_CHONG_FOMO_DA_LOAI'
  };

  function props_() { return PropertiesService.getScriptProperties(); }

  function readFolderMap_() {
    try { return JSON.parse(props_().getProperty(HV_CFG.PROP_KEYS.FOLDER_MAP) || '{}') || {}; }
    catch (e) { return {}; }
  }

  function saveFolderMap_(m) {
    props_().setProperty(HV_CFG.PROP_KEYS.FOLDER_MAP, JSON.stringify(m));
  }

  function getFolderByIdSafe_(id) {
    if (!id) return null;
    try {
      var f = DriveApp.getFolderById(id);
      return (f && !f.isTrashed()) ? f : null;
    } catch (e) { return null; }
  }

  function ensureChild_(map, key, parent, name) {
    var cached = getFolderByIdSafe_(map[key]);
    if (cached) return cached;
    var it = parent.getFoldersByName(name);
    var dir = it.hasNext() ? it.next() : parent.createFolder(name);
    map[key] = dir.getId();
    return dir;
  }

  function ensureRoot_(map) {
    var cached = getFolderByIdSafe_(map.root);
    if (cached) return cached;
    var it = DriveApp.getRootFolder().getFoldersByName(HV_CFG.ROOT_FOLDER_NAME);
    var dir = it.hasNext() ? it.next() : DriveApp.getRootFolder().createFolder(HV_CFG.ROOT_FOLDER_NAME);
    map.root = dir.getId();
    return dir;
  }

  function ensureAppBranch_(map, appsRoot, appCode, folderName) {
    var kBase = 'app_' + appCode;
    var appDir = ensureChild_(map, kBase, appsRoot, folderName);
    ensureChild_(map, kBase + '_super', appDir, '01_SUPER_PROMPTS_KIEN_TRUC');
    ensureChild_(map, kBase + '_specs', appDir, '02_SPECS_THI_CONG_TUNG_DOT');
    ensureChild_(map, kBase + '_rules', appDir, '03_LUAT_KHOA_GEMINI_MD');
    return appDir;
  }

  function ensureAllFolders() {
    var map = readFolderMap_();
    var root = ensureRoot_(map);

    var fSys = ensureChild_(map, 'sys', root, '00_HE_THONG_VA_SAO_LUU');
    ensureChild_(map, 'sys_backups', fSys, 'BACKUPS_TU_DONG');

    var fLearn = ensureChild_(map, 'learn', root, '01_KIEN_THUC_HOC_VA_TIEN_HOA');
    Object.keys(TIER_FOLDERS).forEach(function (tk) {
      ensureChild_(map, 'learn_' + tk, fLearn, TIER_FOLDERS[tk]);
    });
    ensureChild_(map, 'learn_nlm', fLearn, 'XUAT_NOTEBOOKLM');

    var fVer = ensureChild_(map, 'verify', root, '02_PHONG_THAM_DINH_Y_TUONG_MANG');
    Object.keys(VERIFY_FOLDERS).forEach(function (vk) {
      ensureChild_(map, 'verify_' + vk, fVer, VERIFY_FOLDERS[vk]);
    });

    var fApps = ensureChild_(map, 'apps_root', root, '03_HO_SO_CO_LAP_TUNG_APP');
    Object.keys(DEFAULT_APPS).forEach(function (ak) {
      ensureAppBranch_(map, fApps, ak, DEFAULT_APPS[ak]);
    });

    var customApps = {};
    try { customApps = JSON.parse(props_().getProperty(HV_CFG.PROP_KEYS.CUSTOM_APPS) || '{}') || {}; } catch (e) {}
    Object.keys(customApps).forEach(function (ck) {
      ensureAppBranch_(map, fApps, ck, customApps[ck]);
    });

    saveFolderMap_(map);
    return { map: map, rootUrl: root.getUrl(), sysFolder: fSys };
  }

  function folderUrl_(id) {
    return id ? ('https://drive.google.com/drive/folders/' + id) : '';
  }

  function sanitizeName_(raw) {
    return String(raw || 'tai_lieu')
      .replace(/[\\/:*?"<>|\r\n]+/g, '_')
      .replace(/\s+/g, '_')
      .replace(/_+/g, '_')
      .slice(0, 90);
  }

  function upsertText_(folder, fileName, content) {
    var it = folder.getFilesByName(fileName);
    var file = it.hasNext() ? it.next() : null;
    if (file) {
      file.setContent(String(content || ''));
    } else {
      file = folder.createFile(fileName, String(content || ''), MimeType.PLAIN_TEXT);
    }
    return {
      fileId: file.getId(),
      fileName: file.getName(),
      driveFileUrl: file.getUrl(),
      driveFolderUrl: folder.getUrl()
    };
  }

  function ensureMasterStateFile(infra) {
    var p = props_();
    var fid = p.getProperty(HV_CFG.PROP_KEYS.STATE_FILE_ID);
    var file = null;
    if (fid) {
      try {
        var tf = DriveApp.getFileById(fid);
        if (tf && !tf.isTrashed()) file = tf;
      } catch (e) {}
    }
    if (!file) {
      var it = infra.sysFolder.getFilesByName('STATE_MASTER_LIVE.json');
      if (it.hasNext()) {
        file = it.next();
      } else {
        var initState = { rev: 1, updatedAt: new Date().toISOString(), progress: {}, items: [], ideaSets: [], specHistory: [], promptMeta: {}, knowledgeOverlay: {}, verifyLog: [], customApps: [], modelTiers: null };
        file = infra.sysFolder.createFile('STATE_MASTER_LIVE.json', JSON.stringify(initState, null, 2), MimeType.PLAIN_TEXT);
        p.setProperty(HV_CFG.PROP_KEYS.STATE_REV, '1');
      }
      p.setProperty(HV_CFG.PROP_KEYS.STATE_FILE_ID, file.getId());
    }
    return { file: file, fileId: file.getId(), fileUrl: file.getUrl() };
  }

  function getOverview() {
    var infra = ensureAllFolders();
    var st = ensureMasterStateFile(infra);
    var m = infra.map;
    var appFolders = {};
    Object.keys(m).forEach(function (k) {
      if (k.indexOf('app_') === 0 && k.split('_').length === 2) {
        appFolders[k.slice(4)] = folderUrl_(m[k]);
      }
    });
    return {
      ok: true,
      rootUrl: infra.rootUrl,
      stateFileUrl: st.fileUrl,
      sysUrl: folderUrl_(m.sys),
      learnUrl: folderUrl_(m.learn),
      nlmUrl: folderUrl_(m.learn_nlm),
      verifyUrl: folderUrl_(m.verify),
      appsRootUrl: folderUrl_(m.apps_root),
      appFolders: appFolders,
      rev: Number(props_().getProperty(HV_CFG.PROP_KEYS.STATE_REV) || '1')
    };
  }

  function pullState() {
    var infra = ensureAllFolders();
    var st = ensureMasterStateFile(infra);
    var txt = st.file.getBlob().getDataAsString('UTF-8') || '{}';
    var parsed = {};
    try { parsed = JSON.parse(txt); } catch (e) { parsed = {}; }
    var rev = Number(parsed.rev || props_().getProperty(HV_CFG.PROP_KEYS.STATE_REV) || 1);
    return { ok: true, rev: rev, state: parsed, driveFileUrl: st.fileUrl, driveFolderUrl: folderUrl_(infra.map.sys) };
  }

  function pushState(stateObj, baseRev, force) {
    return hvWithLock_(function () {
      if (!stateObj || typeof stateObj !== 'object') return { ok: false, error: 'Dữ liệu đồng bộ không hợp lệ.' };
      var infra = ensureAllFolders();
      var st = ensureMasterStateFile(infra);
      var curRev = Number(props_().getProperty(HV_CFG.PROP_KEYS.STATE_REV) || '1');
      if (!force && baseRev !== undefined && baseRev !== null && Number(baseRev) < curRev) {
        var latest = {};
        try { latest = JSON.parse(st.file.getBlob().getDataAsString('UTF-8') || '{}'); } catch (e) {}
        return { ok: false, conflict: true, serverRev: curRev, serverState: latest, error: 'Thiết bị khác vừa cập nhật bản mới hơn (rev ' + curRev + '). Đang đồng bộ về để gộp an toàn.' };
      }
      var nextRev = curRev + 1;
      stateObj.rev = nextRev;
      stateObj.updatedAt = new Date().toISOString();
      st.file.setContent(JSON.stringify(stateObj, null, 2));
      props_().setProperty(HV_CFG.PROP_KEYS.STATE_REV, String(nextRev));
      return { ok: true, rev: nextRev, savedAt: stateObj.updatedAt, driveFileUrl: st.fileUrl, driveFolderUrl: folderUrl_(infra.map.sys) };
    });
  }

  function resolveTargetFolder_(infra, category, appId, subKey) {
    var m = infra.map;
    var appCode = String(appId || 'NEW_APP').toUpperCase().replace(/[^A-Z0-9_]/g, '');
    if (category === 'SUPER_PROMPT') return getFolderByIdSafe_(m['app_' + appCode + '_super']) || getFolderByIdSafe_(m.app_NEW_APP_super);
    if (category === 'SPEC_BATCH')   return getFolderByIdSafe_(m['app_' + appCode + '_specs']) || getFolderByIdSafe_(m.app_NEW_APP_specs);
    if (category === 'GEMINI_RULE')  return getFolderByIdSafe_(m['app_' + appCode + '_rules']) || getFolderByIdSafe_(m.app_NEW_APP_rules);
    if (category === 'APP_DOSSIER')  return getFolderByIdSafe_(m['app_' + appCode]) || getFolderByIdSafe_(m.app_NEW_APP);
    if (category === 'VERIFY')       return getFolderByIdSafe_(m['verify_' + String(subKey || 'UPDATE').toUpperCase()]) || getFolderByIdSafe_(m.verify);
    if (category === 'UNIT_EVOLVE')  return getFolderByIdSafe_(m['learn_' + String(subKey || 'T0').toUpperCase()]) || getFolderByIdSafe_(m.learn);
    if (category === 'NOTEBOOKLM')   return getFolderByIdSafe_(m.learn_nlm);
    return getFolderByIdSafe_(m.sys);
  }

  function saveMarkdownDoc(payload) {
    return hvWithLock_(function () {
      var infra = ensureAllFolders();
      var dir = resolveTargetFolder_(infra, payload.category, payload.appId, payload.subKey);
      if (!dir) return { ok: false, error: 'Không tìm thấy thư mục đích trên Drive.' };
      var fname = sanitizeName_(payload.fileName || ('DOC_' + Date.now()));
      if (!/\.(md|txt|json)$/i.test(fname)) fname += '.md';
      var saved = upsertText_(dir, fname, payload.content || '');
      return { ok: true, fileId: saved.fileId, fileName: saved.fileName, driveFileUrl: saved.driveFileUrl, driveFolderUrl: saved.driveFolderUrl };
    });
  }

  function syncAppDossier(appId, markdown) {
    var code = String(appId || 'NEW_APP').toUpperCase().replace(/[^A-Z0-9_]/g, '');
    return saveMarkdownDoc({ category: 'APP_DOSSIER', appId: code, fileName: '00_TOAN_CANH_' + code + '.md', content: markdown });
  }

  function exportNotebookLm(textContent) {
    var stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd');
    return saveMarkdownDoc({ category: 'NOTEBOOKLM', fileName: 'HOC_VIEN_SOLO_ARCHITECT_NOTEBOOKLM_' + stamp + '.txt', content: textContent });
  }

  function registerCustomApp(appId, appName) {
    return hvWithLock_(function () {
      var code = String(appId || '').toUpperCase().replace(/[^A-Z0-9_]/g, '').slice(0, 16);
      if (!code || DEFAULT_APPS[code]) return { ok: false, error: 'Mã App không hợp lệ hoặc đã tồn tại.' };
      var customApps = {};
      try { customApps = JSON.parse(props_().getProperty(HV_CFG.PROP_KEYS.CUSTOM_APPS) || '{}') || {}; } catch (e) {}
      var nextNum = 5 + Object.keys(customApps).length;
      var numStr = nextNum < 10 ? ('0' + nextNum) : String(nextNum);
      var folderName = numStr + '_' + sanitizeName_(appName || code).toUpperCase();
      customApps[code] = folderName;
      props_().setProperty(HV_CFG.PROP_KEYS.CUSTOM_APPS, JSON.stringify(customApps));
      var infra = ensureAllFolders();
      return { ok: true, appId: code, folderName: folderName, driveFolderUrl: folderUrl_(infra.map['app_' + code]) };
    });
  }

  function createColdBackup() {
    return hvWithLock_(function () {
      var infra = ensureAllFolders();
      var st = ensureMasterStateFile(infra);
      var bDir = getFolderByIdSafe_(infra.map.sys_backups);
      var stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd_HHmmss');
      var raw = st.file.getBlob().getDataAsString('UTF-8') || '{}';
      var saved = upsertText_(bDir, 'BACKUP_STATE_' + stamp + '.json', raw);

      var files = [];
      var it = bDir.getFiles();
      while (it.hasNext()) files.push(it.next());
      files.sort(function (a, b) { return b.getName().localeCompare(a.getName()); });
      for (var i = 14; i < files.length; i++) {
        try { files[i].setTrashed(true); } catch (e) {}
      }
      return { ok: true, fileName: saved.fileName, driveFileUrl: saved.driveFileUrl, driveFolderUrl: saved.driveFolderUrl };
    });
  }

  return {
    ensureAllFolders: ensureAllFolders, ensureMasterStateFile: ensureMasterStateFile,
    getOverview: getOverview, pullState: pullState, pushState: pushState,
    saveMarkdownDoc: saveMarkdownDoc, syncAppDossier: syncAppDossier,
    exportNotebookLm: exportNotebookLm, registerCustomApp: registerCustomApp,
    createColdBackup: createColdBackup
  };
})();
