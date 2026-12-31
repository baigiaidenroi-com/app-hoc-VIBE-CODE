/* FILE: js/auto_tag_models.js | AUTO MULTI-APP DETECTOR, MODEL TIERS & CROSS-APP LEAKAGE GUARD (v1.2.0) */
window.HVAuto = (function () {
  var BASE_APPS = [
    {
      id: 'S16', name: 'S16 Trả Bài', color: '#f59e0b', folder: '01_S16_TRA_BAI',
      exclusiveMarkers: ['css_theme.css', 'css_v2_design_system', 'gs_can_edit', '5_test_2_cua_so_pov', 'robot_pov_s16', 'v3_dao_full', 'v3_mai_full', 'tra-bai-chua-lanh'],
      keywords: ['s16', 'tra bai', 'neo-brutalism', 'hoang cung', 'pvp', 'zalo', 'pov', 'playwright', 'ts10', 'ocr_studio', 'rapidocr', 'l6', 'l7', 'l8', 'l9', 'parent portal', 'css_theme', 'important', 'gs_can_edit', '2gb ram', 'lockservice', 'col_map', 'getrange', 'no-store', 'gach chan', '<u>', 'goi be']
    },
    {
      id: 'VAM', name: 'VAM Cloud', color: '#0284c7', folder: '02_VAM_CLOUD',
      exclusiveMarkers: ['vam-2k7', 'vam_video_engine', 'vam_cloud_worker', '1_click_day_full_len_github_vam', 'vam_master_index', 'pc_bridge'],
      keywords: ['vam', 'vam-2k7', 'vam_video_engine', 'pc_bridge', 'edge cookie', 'bookmarklet', 'harvester', 'notebooklm', 'localstorage', 'sw.js', 'pwa', '3 lan', 'github actions', 'worker', 'drive 5tb', 'lockservice', 'col_map', 'getrange', 'ai-proxy']
    },
    {
      id: 'MEDFLOW', name: 'MedFlow', color: '#ef4444', folder: '03_MEDFLOW',
      exclusiveMarkers: ['medflow_cloud_worker', 'medflow-studio', 'verifycallerauth', 'fetchvercelaibridgepoolv190', '1_upload_len_github_vercel', '2_copy_vao_apps_script'],
      keywords: ['medflow', 'ai-proxy', 'fail-closed', 'fail-open', 'workerrole', 'verifycallerauth', 'cors', '22.653', '22653', '3.22', 'termux', 'tiktok', 'whisper', 'cron', '10 phut', 'monolith', 'strangler', '18 key', 'lockservice', 'getrange', 'pwa']
    },
    {
      id: 'ELT', name: 'ELT soan-bai-2027', color: '#7c3aed', folder: '04_ELT_SOANBAI2027',
      exclusiveMarkers: ['soan-bai-2027', 'v91_meta_prompt_engine', 'v91_image_processor', 'code_gs_v10_', 'gas_backend/mã.js', 'bo_v9_full'],
      keywords: ['elt', 'soan-bai-2027', 'soan bai', 'bo_v9', 'code_gs_', 'ma.js', 'mã.js', 'v91', 'manga', '1-bit', 'plain text', '=>', 'baigiaidenroi', 'drop_zip', 'pat token', 'config_deploy', '144mb', 'bug_ledger', 'no-store', 'monolith', 'strangler', 'lockservice', 'getrange', 'gach chan', '<u>']
    },
    {
      id: 'NEW_APP', name: 'Dùng Chung / App Mới', color: '#16a34a', folder: '00_DUNG_CHUNG_VA_APP_MOI',
      exclusiveMarkers: [],
      keywords: ['app moi', 'scale', 'scale-up', 'blueprint', 'shared core', 'khuon duc', 'supabase', 'postgres', 'cloudflare r2', 'r2', 'multi-tenant', 'queue', 'antigravity', 'sdd', 'spec', 'git', 'gemini.md', 'mcp', 'workflow', '3-2-1', 'logging', 'venv', 'golden dataset', 'evals']
    }
  ];

  var DEFAULT_MODEL_TIERS = [
    { tier: 'S+', label: 'S+ Kiến Trúc / Suy Luận Sâu', badgeCls: 'tier-Sp', tool: 'Gemini Pro Chat', models: ['Gemini Pro Thinking (Bản cao nhất)', 'gemini-2.5-pro'], desc: 'Phân tích tổng thể, viết SPEC.md, kiểm toán bảo mật P0, tách Monolith.' },
    { tier: 'S',  label: 'S Tác Nhân Thi Công Trực Tiếp', badgeCls: 'tier-S',  tool: 'Google Antigravity', models: ['Antigravity Best Coding Model', 'gemini-3-flash-preview'], desc: 'Đọc repo thật, lên Plan, sửa từng dòng Diff, chạy test tự động.' },
    { tier: 'A',  label: 'A Tốc Độ Cao & Đa Năng', badgeCls: 'tier-A', tool: 'Gemini Flash / API', models: ['gemini-2.5-flash', 'gemini-3-flash-preview'], desc: 'Viết tài liệu, sinh test mẫu, thẩm định nhanh ý tưởng mạng.' },
    { tier: 'B',  label: 'B Hạn Mức RPD Khủng (Giá Rẻ)', badgeCls: 'tier-B', tool: 'Worker / OCR Pipeline', models: ['gemini-2.5-flash-lite', 'gemma-3-27b-it'], desc: 'OCR hàng loạt, phân loại dữ liệu, làm sạch văn bản khối lượng lớn.' },
    { tier: 'C',  label: 'C Dự Phòng Độc Lập (Ngoài Google)', badgeCls: 'tier-C', tool: 'Groq Cloud Fallback', models: ['llama-3.3-70b-versatile', 'qwen/qwen3-32b', 'whisper-large-v3-turbo'], desc: 'Cứu hộ khi Google 503/429 và bóc băng âm thanh siêu tốc.' }
  ];

  function stripVN(str) {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  }

  function getAllApps(customApps) {
    var list = BASE_APPS.slice();
    (customApps || []).forEach(function (ca) {
      if (ca && ca.id && !list.some(function (x) { return x.id === ca.id; })) {
        list.push({ id: ca.id, name: ca.name || ca.id, color: ca.color || '#0f766e', folder: ca.folder || ca.id, exclusiveMarkers: [], keywords: Array.isArray(ca.keywords) ? ca.keywords : [] });
      }
    });
    return list;
  }

  function detectApps(rawText, customApps) {
    var norm = stripVN(rawText), rawLow = String(rawText || '').toLowerCase(), hits = [];
    getAllApps(customApps).forEach(function (app) {
      var matched = (app.keywords || []).some(function (kw) {
        var k = stripVN(kw);
        return k && (norm.indexOf(k) !== -1 || rawLow.indexOf(String(kw).toLowerCase()) !== -1);
      });
      if (matched) hits.push(app.id);
    });
    if (!hits.length) hits.push('NEW_APP');
    return hits;
  }

  function checkCrossAppLeakage(targetAppId, compiledText) {
    if (!targetAppId || targetAppId === 'NEW_APP') return [];
    var low = String(compiledText || '').toLowerCase();
    var leaks = [];
    BASE_APPS.forEach(function (app) {
      if (app.id === targetAppId || !app.exclusiveMarkers || !app.exclusiveMarkers.length) return;
      app.exclusiveMarkers.forEach(function (mk) {
        if (low.indexOf(mk.toLowerCase()) !== -1) {
          leaks.push({ foreignApp: app.id, marker: mk });
        }
      });
    });
    return leaks;
  }

  function getModelTiers(customTiers) {
    return (Array.isArray(customTiers) && customTiers.length === 5) ? customTiers : DEFAULT_MODEL_TIERS;
  }

  function renderTierSelectHtml(selectedTier, selectedModel, attrPrefix, customTiers) {
    var tiers = getModelTiers(customTiers), curTier = selectedTier || 'S+';
    var opts = tiers.map(function (t) {
      return '<optgroup label="' + t.label + ' (' + t.tool + ')">' +
        (t.models || []).map(function (m) {
          var val = t.tier + '::' + m;
          var sel = (t.tier === curTier && (!selectedModel || selectedModel === m)) ? ' selected' : '';
          selectedModel = sel ? '__MATCHED__' : selectedModel;
          return '<option value="' + val.replace(/"/g, '&quot;') + '"' + sel + '>[' + t.tier + '] ' + m + '</option>';
        }).join('') + '</optgroup>';
    }).join('');
    return '<select class="sel" style="width:auto;max-width:100%;padding:4px 8px;font-size:12px;font-weight:800;" ' + attrPrefix + '>' + opts + '</select>';
  }

  return {
    BASE_APPS: BASE_APPS, DEFAULT_MODEL_TIERS: DEFAULT_MODEL_TIERS,
    stripVN: stripVN, getAllApps: getAllApps, detectApps: detectApps,
    checkCrossAppLeakage: checkCrossAppLeakage,
    getModelTiers: getModelTiers, renderTierSelectHtml: renderTierSelectHtml
  };
})();
