/**
 * ============================================================================
 * FILE: 02_AI_Verify.gs | HOC VIEN SOLO ARCHITECT (v1.0.0)
 * VAI TRO: Cong goi AI cho Phong Tham Dinh Y Tuong Mang (4 Lang Kinh),
 *          xoay vong dan API Key luu an toan trong PropertiesService,
 *          tu dong luu ket qua tham dinh len dung thu muc Drive + tra link mo ngay.
 * ============================================================================
 */
var HVAiVerify = (function () {
  var TIER_DEFAULTS = {
    'S+': ['gemini-2.5-pro', 'gemini-3-flash-preview', 'gemini-2.5-flash'],
    'S':  ['gemini-3-flash-preview', 'gemini-2.5-flash', 'gemini-2.5-pro'],
    'A':  ['gemini-2.5-flash', 'gemini-3-flash-preview', 'gemini-2.5-flash-lite'],
    'B':  ['gemini-2.5-flash-lite', 'gemma-3-27b-it'],
    'C':  ['llama-3.3-70b-versatile', 'qwen/qwen3-32b']
  };

  function buildGeminiUrl_(key, model, ep) {
    var m = String(model || 'gemini-2.5-flash').replace(/^models\//, '').trim();
    if (ep === 'vertex') {
      return 'https://aiplatform.googleapis.com/v1/publishers/google/models/' + encodeURIComponent(m) + ':generateContent?key=' + encodeURIComponent(key);
    }
    return 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent?key=' + encodeURIComponent(key);
  }

  function discoverModels(force) {
    var cache = CacheService.getScriptCache();
    if (!force) {
      var cached = cache.get('HV_DISC_MODELS');
      if (cached) {
        try { return { ok: true, models: JSON.parse(cached), cached: true }; } catch (e) {}
      }
    }
    var keys = HVAuth.readRawKeys().filter(function (x) { return x.enabled !== false && x.provider === 'gemini'; });
    if (!keys.length) return { ok: true, models: TIER_DEFAULTS['S+'].concat(TIER_DEFAULTS['B']), cached: false };
    var found = [];
    for (var i = 0; i < Math.min(3, keys.length); i++) {
      try {
        var r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=100&key=' + encodeURIComponent(keys[i].key), { muteHttpExceptions: true });
        if (r.getResponseCode() === 200) {
          var d = JSON.parse(r.getContentText() || '{}');
          (d.models || []).forEach(function (m) {
            var methods = m.supportedGenerationMethods || [];
            if (methods.indexOf('generateContent') === -1) return;
            var slug = String(m.name || '').replace(/^models\//, '');
            if (!slug || /embedding|imagen|veo|tts|audio|live|aqa|bison/i.test(slug)) return;
            if (found.indexOf(slug) === -1) found.push(slug);
          });
          if (found.length) break;
        }
      } catch (e) {}
    }
    if (found.length) cache.put('HV_DISC_MODELS', JSON.stringify(found), 21600);
    return { ok: true, models: found.length ? found : TIER_DEFAULTS['S+'].concat(TIER_DEFAULTS['B']), cached: false };
  }

  function callGroq_(keys, prompt, exactModel) {
    var groqs = keys.filter(function (x) { return x.enabled !== false && x.provider === 'groq'; });
    if (!groqs.length) return { ok: false, error: 'Chưa có Groq API Key.' };
    var models = exactModel ? [exactModel] : TIER_DEFAULTS['C'];
    var lastErr = 'Groq tạm bận';
    for (var i = 0; i < groqs.length; i++) {
      for (var j = 0; j < models.length; j++) {
        try {
          var r = UrlFetchApp.fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'post',
            contentType: 'application/json',
            headers: { Authorization: 'Bearer ' + groqs[i].key },
            payload: JSON.stringify({ model: models[j], messages: [{ role: 'user', content: prompt }], temperature: 0.2, max_tokens: 4096 }),
            muteHttpExceptions: true
          });
          if (r.getResponseCode() === 200) {
            var d = JSON.parse(r.getContentText() || '{}');
            var txt = (((d.choices || [])[0] || {}).message || {}).content || '';
            if (txt) return { ok: true, text: txt.trim(), model: 'groq/' + models[j], keyLabel: groqs[i].label };
          }
          lastErr = 'Groq HTTP ' + r.getResponseCode();
        } catch (e) { lastErr = String(e.message || e); }
      }
    }
    return { ok: false, error: lastErr };
  }

  function callGeminiRotated_(prompt, tier, preferredModel, jsonMode) {
    var allKeys = HVAuth.readRawKeys();
    var gKeys = allKeys.filter(function (x) { return x.enabled !== false && x.provider === 'gemini'; });
    if (!gKeys.length) {
      if (tier === 'C') return callGroq_(allKeys, prompt, preferredModel);
      return { ok: false, error: 'Chưa nạp API Key trong phần Cài Đặt của Học Viện.' };
    }
    var ladder = [];
    if (preferredModel && preferredModel !== 'auto') ladder.push(String(preferredModel).trim());
    (TIER_DEFAULTS[tier] || TIER_DEFAULTS['S+']).forEach(function (m) {
      if (ladder.indexOf(m) === -1) ladder.push(m);
    });
    discoverModels(false).models.slice(0, 6).forEach(function (m) {
      if (ladder.indexOf(m) === -1 && /^gemini/i.test(m)) ladder.push(m);
    });

    var cache = CacheService.getScriptCache();
    var lastErr = 'Tất cả API Key tạm hết hạn mức (429/503).';

    for (var mi = 0; mi < ladder.length; mi++) {
      var model = ladder[mi];
      if (cache.get('HV_DEAD_M_' + model)) continue;
      var bodyObj = {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 4096 }
      };
      if (jsonMode && model.indexOf('gemma-') !== 0) bodyObj.generationConfig.responseMimeType = 'application/json';
      var bodyStr = JSON.stringify(bodyObj);

      for (var ki = 0; ki < gKeys.length; ki++) {
        var kObj = gKeys[ki];
        if (cache.get('HV_CD_' + kObj.id + '_' + model)) continue;
        var eps = kObj.key.indexOf('AQ.') === 0 ? ['aistudio', 'vertex'] : ['aistudio'];
        for (var ei = 0; ei < eps.length; ei++) {
          try {
            var r = UrlFetchApp.fetch(buildGeminiUrl_(kObj.key, model, eps[ei]), {
              method: 'post', contentType: 'application/json', payload: bodyStr, muteHttpExceptions: true
            });
            var code = r.getResponseCode();
            if (code === 200) {
              var d = JSON.parse(r.getContentText() || '{}');
              var pts = (((d.candidates || [])[0] || {}).content || {}).parts || [];
              var txt = pts.filter(function (p) { return !p.thought && p.text; }).map(function (p) { return p.text; }).join('').trim();
              if (txt) return { ok: true, text: txt, model: model, keyLabel: kObj.label };
            } else if (code === 429) {
              cache.put('HV_CD_' + kObj.id + '_' + model, '1', 90);
              lastErr = model + ' chạm trần 429';
              break;
            } else if (code === 404) {
              cache.put('HV_DEAD_M_' + model, '1', 1800);
              lastErr = model + ' không tồn tại (404)';
              break;
            } else {
              lastErr = model + ' HTTP ' + code;
            }
          } catch (e) { lastErr = String(e.message || e); }
        }
      }
    }
    var gRes = callGroq_(allKeys, prompt, '');
    if (gRes.ok) return gRes;
    return { ok: false, error: lastErr };
  }

  function probeKeysLive() {
    var keys = HVAuth.readRawKeys();
    var out = keys.map(function (k) {
      if (k.provider === 'groq') {
        try {
          var rg = UrlFetchApp.fetch('https://api.groq.com/openai/v1/models', { headers: { Authorization: 'Bearer ' + k.key }, muteHttpExceptions: true });
          return { id: k.id, label: k.label, provider: 'groq', ok: rg.getResponseCode() === 200, code: rg.getResponseCode() };
        } catch (e) { return { id: k.id, label: k.label, provider: 'groq', ok: false, code: 0 }; }
      }
      try {
        var r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=5&key=' + encodeURIComponent(k.key), { muteHttpExceptions: true });
        return { id: k.id, label: k.label, provider: 'gemini', ok: r.getResponseCode() === 200, code: r.getResponseCode() };
      } catch (e) { return { id: k.id, label: k.label, provider: 'gemini', ok: false, code: 0 }; }
    });
    return { ok: true, results: out, checkedAt: new Date().toISOString() };
  }

  function verifyWebIdea(payload) {
    var ideaText = String(payload.ideaText || '').trim();
    if (ideaText.length < 8) return { ok: false, error: 'Hãy nhập hoặc dán ý tưởng cần thẩm định.' };
    var currentCtx = String(payload.currentKnowledge || '').slice(0, 3000);
    var targetTopic = String(payload.topicTitle || 'Kiến thức chung').slice(0, 120);
    var tier = String(payload.tier || 'S+');
    var prefModel = String(payload.model || 'auto');

    var prompt = [
      'Bạn là Principal AI Systems Architect phản biện trung thực, sắc bén, giải thích dễ hiểu kiểu bình dân kèm đúng thuật ngữ kỹ thuật cho solo non-tech.',
      'BỐI CẢNH CỐ ĐỊNH CỦA NGƯỜI DÙNG: Laptop Windows i5-8250U 12GB RAM / MX130 2GB; App học sinh phải mượt trên điện thoại 2GB RAM; dùng Gemini Pro + Google Antigravity + Vercel + GAS + Python cục bộ (KHÔNG mua Claude/Notion/công cụ FOMO tốn tiền).',
      '4 APP HIỆN CÓ: S16 (Trả Bài Neo-Brutalism), VAM Cloud (PWA Tri thức + 3 Worker), MedFlow (Y khoa Monolith), ELT Studio (Soạn bài 2027).',
      'CHỦ ĐỀ ĐANG HỌC: ' + targetTopic,
      currentCtx ? ('KIẾN THỨC HIỆN TẠI TRONG APP:\n' + currentCtx) : '',
      'Ý TƯỞNG MỚI TỪ MẠNG CẦN THẨM ĐỊNH:\n' + ideaText,
      '',
      'TRẢ VỀ DUY NHẤT 1 JSON HỢP LỆ (100% tiếng Việt có dấu):',
      '{',
      '  "verdict": "UPDATE hoặc SCALE_UP hoặc REJECT_FOMO",',
      '  "verdictTitle": "1 câu phán quyết ngắn gọn sắc bén",',
      '  "factCheck": "Kiểm chứng tính đúng sai kỹ thuật bằng ngôn ngữ bình dân + thuật ngữ gốc",',
      '  "diffVsCurrent": "Khác gì và hơn/kém gì so với kiến thức hiện tại",',
      '  "hardwareAnd4AppFit": "Đánh giá độ hợp với laptop 12GB RAM, điện thoại 2GB RAM và 4 app thật",',
      '  "suggestedApps": ["S16", "VAM", "MEDFLOW", "ELT", "NEW_APP"],',
      '  "mergedKnowledge": "Đoạn kiến thức viết lại chuẩn Công thức Kép (Thuật ngữ + Giải thích kiểu 6 tuổi) nếu người dùng bấm Gộp hoặc Thay mới",',
      '  "ruleToLock": "1 câu luật cứng ngắn gọn nên ghi vào GEMINI.md nếu duyệt (để trống nếu REJECT_FOMO)"',
      '}'
    ].join('\n');

    var res = callGeminiRotated_(prompt, tier, prefModel, true);
    if (!res.ok) return { ok: false, error: res.error };

    var parsed = null;
    try {
      var m = res.text.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(m ? m[0] : res.text);
    } catch (e) {
      parsed = {
        verdict: 'UPDATE', verdictTitle: 'Kết quả phân tích từ ' + res.model,
        factCheck: res.text, diffVsCurrent: '', hardwareAnd4AppFit: '',
        suggestedApps: ['NEW_APP'], mergedKnowledge: res.text, ruleToLock: ''
      };
    }

    var vCode = String(parsed.verdict || 'UPDATE').toUpperCase();
    if (vCode !== 'UPDATE' && vCode !== 'SCALE_UP' && vCode !== 'REJECT_FOMO') vCode = 'UPDATE';

    var stamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd_HHmm');
    var mdDoc = [
      '# BÁO CÁO THẨM ĐỊNH Ý TƯỞNG MẠNG (' + vCode + ')',
      '- Thời điểm: ' + stamp + ' | Model: ' + res.model,
      '- Chủ đề liên quan: ' + targetTopic,
      '- Phán quyết: **' + String(parsed.verdictTitle || vCode) + '**',
      '',
      '## 1. Ý tưởng gốc đưa vào',
      ideaText,
      '',
      '## 2. Kiểm chứng tính chính xác (Fact-Check)',
      String(parsed.factCheck || ''),
      '',
      '## 3. So sánh với kiến thức hiện tại',
      String(parsed.diffVsCurrent || ''),
      '',
      '## 4. Độ hợp Laptop 12GB RAM, Mobile 2GB RAM & 4 App',
      String(parsed.hardwareAnd4AppFit || ''),
      '',
      '## 5. Kiến thức chuẩn hóa đề xuất cập nhật',
      String(parsed.mergedKnowledge || ''),
      '',
      '## 6. Luật khóa cứng đề xuất (GEMINI.md)',
      String(parsed.ruleToLock || '(Không áp dụng)')
    ].join('\n');

    var saved = HVDriveVault.saveMarkdownDoc({
      category: 'VERIFY',
      subKey: vCode,
      fileName: 'THAM_DINH_' + vCode + '_' + stamp + '.md',
      content: mdDoc
    });

    return {
      ok: true,
      modelUsed: res.model,
      keyLabel: res.keyLabel,
      result: parsed,
      driveFileUrl: saved.ok ? saved.driveFileUrl : '',
      driveFolderUrl: saved.ok ? saved.driveFolderUrl : ''
    };
  }

  return { discoverModels: discoverModels, probeKeysLive: probeKeysLive, verifyWebIdea: verifyWebIdea };
})();
