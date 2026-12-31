/**
 * ============================================================================
 * FILE: 03_V3_Studio_Drive.gs | HOC VIEN SOLO ARCHITECT (v3.2.0 - V3-C)
 * VAI TRO: Cay thu muc Drive 8 Mang + Kho Sach JSON + Google Docs cho
 *          2 Bo Quy Trinh Master A-Z & Dong bo NotebookLM 1 cham.
 * BAO TOAN 100%: Khong xoa/doi ten thu muc cu (00..03), chi mo rong 04..06.
 * ============================================================================
 */

var HV_V3_PROP_FOLDERS = 'HV_V3_DRIVE_FOLDERS_JSON';
var HV_V3_PROP_DOCS = 'HV_V3_GOOGLE_DOCS_JSON';

function setupV3StudioDrive1Click() {
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var infra = HVStudioDrive.ensureV3Infra();
    var docCheck = false;
    try {
      var probe = DocumentApp.create('HV_TEMP_SCOPE_CHECK');
      DriveApp.getFileById(probe.getId()).setTrashed(true);
      docCheck = true;
    } catch (eDoc) {
      Logger.log('Luu y DocumentApp: ' + eDoc.message);
    }
    Logger.log('=== KHOI TAO CAY DRIVE V3.2 THANH CONG ===');
    Logger.log('Thu muc goc: ' + infra.rootUrl);
    Logger.log('Quyen Google Docs (DocumentApp): ' + (docCheck ? 'OK' : 'CHUA CAP'));
    return { ok: true, version: '3.2.0', docReady: docCheck, v3Drive: infra };
  } finally {
    lock.releaseLock();
  }
}

var HVStudioDrive = (function () {
  var ROOT_NAME = (typeof HV_CFG !== 'undefined' && HV_CFG.ROOT_FOLDER_NAME)
    ? HV_CFG.ROOT_FOLDER_NAME : '00_HOC_VIEN_SOLO_ARCHITECT';

  var PILLAR_FOLDERS = [
    ['M01', 'M01_NEN_TANG_AI_VA_PROMPT'],
    ['M02', 'M02_HE_GEMINI_ANTIGRAVITY_NLM'],
    ['M03', 'M03_HE_CLAUDE_CODEX_DA_CONG_CU'],
    ['M04', 'M04_AI_AGENTS_MCP_SKILLS_HOOKS'],
    ['M05', 'M05_VIBE_CODE_UIUX_KIEN_TRUC'],
    ['M06', 'M06_BAO_MAT_GIT_DEBUG_TESTING'],
    ['M07', 'M07_API_RAG_SCALEUP_KIEM_TIEN'],
    ['M08', 'M08_AI_DAY_HOC_SU_PHAM_EDTECH']
  ];

  function getOrCreateFolder_(parent, name) {
    var it = parent ? parent.getFoldersByName(name) : DriveApp.getFoldersByName(name);
    if (it.hasNext()) return it.next();
    return parent ? parent.createFolder(name) : DriveApp.createFolder(name);
  }

  function getJsonProp_(key) {
    try {
      var raw = PropertiesService.getScriptProperties().getProperty(key);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }

  function setJsonProp_(key, obj) {
    PropertiesService.getScriptProperties().setProperty(key, JSON.stringify(obj || {}));
  }

  function ensureV3Infra() {
    var root = getOrCreateFolder_(null, ROOT_NAME);
    var f00 = getOrCreateFolder_(root, '00_HE_THONG_VA_SAO_LUU');
    var f01 = getOrCreateFolder_(root, '01_KIEN_THUC_HOC_VA_TIEN_HOA');
    var f8m = getOrCreateFolder_(f01, '00_KHUNG_THONG_NHAT_8_MANG');
    var fNlm = getOrCreateFolder_(f01, 'XUAT_NOTEBOOKLM');
    var f04 = getOrCreateFolder_(root, '04_THU_VIEN_SACH_VA_KHOA_HOC');
    var fInbox = getOrCreateFolder_(f04, '_00_HOP_THU_SACH_MOI_CHO_NAP');
    var fJson = getOrCreateFolder_(f04, '00_DATA_JSON_CHUAN_HOA');
    var fBk1 = getOrCreateFolder_(f04, '01_LOI_4_APP_28_UNITS');
    var fBk2 = getOrCreateFolder_(f04, '02_KHOA_AI_VIBE_CODE_36_BAI');
    var fBk3 = getOrCreateFolder_(f04, '03_THUC_CHIEN_NOTEBOOKLM_AZ');
    var fBkExt = getOrCreateFolder_(f04, '04_KHO_SACH_MO_RONG');
    var f05 = getOrCreateFolder_(root, '05_CAU_NOI_TINH_HOA_VAM');
    var f06 = getOrCreateFolder_(root, '06_QUY_TRINH_MASTER_DA_DUC');

    var pillars = {}, pillarIds = {};
    for (var i = 0; i < PILLAR_FOLDERS.length; i++) {
      var pf = getOrCreateFolder_(f8m, PILLAR_FOLDERS[i][1]);
      pillars[PILLAR_FOLDERS[i][0]] = pf.getUrl();
      pillarIds[PILLAR_FOLDERS[i][0]] = pf.getId();
    }

    var map = {
      rootId: root.getId(), rootUrl: root.getUrl(),
      sysId: f00.getId(), sysUrl: f00.getUrl(),
      nlmId: fNlm.getId(), nlmUrl: fNlm.getUrl(),
      pillarsRootId: f8m.getId(), pillarsRootUrl: f8m.getUrl(),
      pillars: pillars, pillarIds: pillarIds,
      booksRootId: f04.getId(), booksRootUrl: f04.getUrl(),
      booksInboxUrl: fInbox.getUrl(),
      booksJsonId: fJson.getId(), booksJsonUrl: fJson.getUrl(),
      books: {
        CORE_4APP: fBk1.getUrl(),
        KHOA_36: fBk2.getUrl(),
        B03_NLM: fBk3.getUrl(),
        EXT_ROOT: fBkExt.getUrl()
      },
      vamBridgeId: f05.getId(), vamBridgeUrl: f05.getUrl(),
      masterId: f06.getId(), masterUrl: f06.getUrl(),
      updatedAt: new Date().toISOString()
    };
    setJsonProp_(HV_V3_PROP_FOLDERS, map);
    return map;
  }

  function getCachedInfra_() {
    var m = getJsonProp_(HV_V3_PROP_FOLDERS);
    if (m && m.masterId && m.nlmId && m.booksJsonId) return m;
    return ensureV3Infra();
  }

  function upsertTextFile_(folder, fileName, content, mimeType) {
    var it = folder.getFilesByName(fileName);
    var file = null;
    while (it.hasNext()) {
      var cand = it.next();
      if (!cand.isTrashed()) { file = cand; break; }
    }
    if (file) {
      file.setContent(content);
    } else {
      file = folder.createFile(fileName, content, mimeType || MimeType.PLAIN_TEXT);
    }
    return { id: file.getId(), url: file.getUrl(), name: file.getName(), kind: 'txt' };
  }

  function upsertGoogleDoc_(docKey, docTitle, textContent, folderId) {
    var docMap = getJsonProp_(HV_V3_PROP_DOCS);
    var folder = DriveApp.getFolderById(folderId);
    var cleanText = String(textContent || '');
    try {
      var existingId = docMap[docKey];
      var doc = null;
      if (existingId) {
        try {
          var fChk = DriveApp.getFileById(existingId);
          if (!fChk.isTrashed()) doc = DocumentApp.openById(existingId);
        } catch (eOpen) { doc = null; }
      }
      if (!doc) {
        doc = DocumentApp.create(docTitle);
        var fNew = DriveApp.getFileById(doc.getId());
        fNew.moveTo(folder);
        docMap[docKey] = doc.getId();
        setJsonProp_(HV_V3_PROP_DOCS, docMap);
      } else if (doc.getName() !== docTitle) {
        doc.setName(docTitle);
      }
      var body = doc.getBody();
      body.clear();
      var lines = cleanText.split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i];
        var p = (i === 0) ? body.getChild(0).asParagraph() : body.appendParagraph('');
        if (ln.indexOf('=== ') === 0 || ln.indexOf('# ') === 0) {
          p.setText(ln.replace(/^#+\s*/, ''));
          p.setHeading(DocumentApp.ParagraphHeading.HEADING1);
        } else if (ln.indexOf('## ') === 0 || ln.indexOf('--- PHA ') === 0) {
          p.setText(ln.replace(/^#+\s*/, ''));
          p.setHeading(DocumentApp.ParagraphHeading.HEADING2);
        } else if (ln.indexOf('### ') === 0) {
          p.setText(ln.replace(/^#+\s*/, ''));
          p.setHeading(DocumentApp.ParagraphHeading.HEADING3);
        } else {
          p.setText(ln);
          p.setHeading(DocumentApp.ParagraphHeading.NORMAL);
        }
      }
      doc.saveAndClose();
      return {
        ok: true, kind: 'gdoc', id: doc.getId(),
        url: 'https://docs.google.com/document/d/' + doc.getId() + '/edit',
        title: docTitle, syncedAt: new Date().toISOString()
      };
    } catch (eDoc) {
      var fbName = docTitle.replace(/[^A-Za-z0-9_\-\u00C0-\u1EF9 ]/g, '_') + '.md';
      var fb = upsertTextFile_(folder, fbName, cleanText, MimeType.PLAIN_TEXT);
      return {
        ok: true, kind: 'fallback_md', id: fb.id, url: fb.url, title: fb.name,
        warning: 'Chua cap quyen Google Docs -> da luu file .md! Hay bam Chay ham setupV3StudioDrive1Click 1 lan trong Apps Script de bat tao Google Doc that.',
        detail: String(eDoc.message || eDoc)
      };
    }
  }

  function saveMasterDoc(body) {
    var infra = getCachedInfra_();
    var docType = String(body.docType || 'vibe').toLowerCase();
    var docKey = (docType === 'antigravity') ? 'MASTER_ANTIGRAVITY_AZ' : 'MASTER_VIBE_CODE_AZ';
    var title = String(body.title || (docType === 'antigravity'
      ? 'HV_MASTER_02_SO_TAY_ANTIGRAVITY_FULL_AZ'
      : 'HV_MASTER_01_QUY_TRINH_VIBE_CODE_FULL_AZ'));
    var content = String(body.content || '');
    if (!content.trim()) return { ok: false, error: 'Noi dung quy trinh rong.' };
    var res = upsertGoogleDoc_(docKey, title, content, infra.masterId);
    // Also keep a clean .md copy alongside for Antigravity / Git
    var fMaster = DriveApp.getFolderById(infra.masterId);
    var mdCopy = upsertTextFile_(fMaster, title + '.md', content, MimeType.PLAIN_TEXT);
    res.mdUrl = mdCopy.url;
    res.folderUrl = infra.masterUrl;
    return res;
  }

  function exportNotebookDoc(body) {
    var infra = getCachedInfra_();
    var scopeKey = String(body.scopeKey || 'ALL').replace(/[^A-Za-z0-9_\-]/g, '_');
    var title = String(body.title || ('NLM_' + scopeKey));
    var content = String(body.content || '');
    if (!content.trim()) return { ok: false, error: 'Noi dung xuat NotebookLM rong.' };
    var res = upsertGoogleDoc_('NLM_' + scopeKey, title, content, infra.nlmId);
    res.folderUrl = infra.nlmUrl;
    return res;
  }

  function getLibraryManifest() {
    var infra = getCachedInfra_();
    var fSys = DriveApp.getFolderById(infra.sysId);
    var it = fSys.getFilesByName('LIBRARY_MANIFEST.json');
    if (!it.hasNext()) return { ok: true, manifest: { version: 1, books: [] } };
    try {
      var parsed = JSON.parse(it.next().getBlob().getDataAsString('UTF-8'));
      return { ok: true, manifest: parsed };
    } catch (e) {
      return { ok: true, manifest: { version: 1, books: [] } };
    }
  }

  function getBookJson(body) {
    var bookId = String(body.bookId || '').replace(/[^A-Za-z0-9_\-]/g, '');
    if (!bookId) return { ok: false, error: 'Thieu bookId.' };
    var infra = getCachedInfra_();
    var fJson = DriveApp.getFolderById(infra.booksJsonId);
    var it = fJson.getFilesByName('BK_' + bookId + '.json');
    if (!it.hasNext()) return { ok: false, error: 'Chua tim thay file sach BK_' + bookId + '.json tren Drive.' };
    var data = JSON.parse(it.next().getBlob().getDataAsString('UTF-8'));
    return { ok: true, book: data };
  }

  function saveBookJson(body) {
    var book = body.book;
    if (!book || !book.id) return { ok: false, error: 'Du lieu sach thieu id.' };
    var bid = String(book.id).replace(/[^A-Za-z0-9_\-]/g, '');
    var infra = getCachedInfra_();
    var fJson = DriveApp.getFolderById(infra.booksJsonId);
    var saved = upsertTextFile_(fJson, 'BK_' + bid + '.json', JSON.stringify(book, null, 2), MimeType.PLAIN_TEXT);

    var cur = getLibraryManifest().manifest || { version: 1, books: [] };
    cur.books = (cur.books || []).filter(function (x) { return x.id !== bid; });
    cur.books.push({
      id: bid, icon: book.icon || '📗', title: book.title || bid,
      shortTitle: book.shortTitle || book.title || bid, sub: book.sub || '',
      color: book.color || '#15803d', badgeCls: book.badgeCls || 'b-ok',
      totalItems: Number(book.totalItems || 0), updatedAt: new Date().toISOString()
    });
    cur.updatedAt = new Date().toISOString();
    var fSys = DriveApp.getFolderById(infra.sysId);
    upsertTextFile_(fSys, 'LIBRARY_MANIFEST.json', JSON.stringify(cur, null, 2), MimeType.PLAIN_TEXT);
    return { ok: true, bookId: bid, fileUrl: saved.url, totalBooks: cur.books.length };
  }

  function handleV3Action(act, body) {
    var lock = LockService.getScriptLock();
    if (act === 'v3SetupTree') {
      lock.waitLock(20000);
      try { return { ok: true, v3Drive: ensureV3Infra() }; } finally { lock.releaseLock(); }
    }
    if (act === 'v3GetOverview') {
      return { ok: true, v3Drive: getCachedInfra_() };
    }
    if (act === 'v3SaveMasterDoc') {
      lock.waitLock(25000);
      try { return saveMasterDoc(body || {}); } finally { lock.releaseLock(); }
    }
    if (act === 'v3ExportNotebookDoc') {
      lock.waitLock(25000);
      try { return exportNotebookDoc(body || {}); } finally { lock.releaseLock(); }
    }
    if (act === 'v3GetLibraryManifest') {
      return getLibraryManifest();
    }
    if (act === 'v3GetBookJson') {
      return getBookJson(body || {});
    }
    if (act === 'v3SaveBookJson') {
      lock.waitLock(25000);
      try { return saveBookJson(body || {}); } finally { lock.releaseLock(); }
    }
    return null;
  }

  return { ensureV3Infra: ensureV3Infra, handleV3Action: handleV3Action };
})();
