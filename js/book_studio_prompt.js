/* FILE: js/book_studio_prompt.js | SUPER PROMPT SIEU NEN + AUTO-REPAIR JSON + AUDIT >=85% + COMPILER (v3.2.0) */
window.HVStudioPrompt = (function () {
  var MARK_START = '<<<HV_JSON_START>>>';
  var MARK_END = '<<<HV_JSON_END>>>';

  function estimateTokens(text) {
    var tokens = Math.ceil(String(text || '').length / 3.4);
    var level = tokens > 9000 ? 'over' : (tokens > 6000 ? 'warn' : 'ok');
    return { tokens: tokens, level: level };
  }

  function validClusterSet() {
    var s = {};
    (window.HV_CLUSTERS || []).forEach(function (c) { s[c.id] = c.pillarId; });
    return s;
  }

  function clusterGuideCompact() {
    return (window.HV_CLUSTERS || []).map(function (c) { return c.id + ': ' + c.title; }).join('\n');
  }

  function buildTriage30sPrompt(proj) {
    var pages = (proj.compactPages || []).filter(function (p) { return p.kind === 'CLEAN' && p.cleanText.length > 200; });
    var picks = [];
    if (pages.length) {
      [0, 1, Math.floor(pages.length * 0.35), Math.floor(pages.length * 0.65), pages.length - 1].forEach(function (idx) {
        var p = pages[Math.max(0, Math.min(pages.length - 1, idx))];
        if (p && !picks.some(function (x) { return x.pageNo === p.pageNo; })) picks.push(p);
      });
    }
    var sampleTxt = picks.map(function (p) { return '[Trang ' + p.pageNo + ']\n' + p.cleanText.slice(0, 750); }).join('\n\n');
    return 'THẨM ĐỊNH CHẤT LƯỢNG SÁCH 30 GIÂY (CHỐNG SÁCH RÁC AI-SLOP)\n' +
      'Tên file: ' + proj.fileName + ' (' + proj.totalPages + ' trang | Slop Radar TechDensity=' + ((proj.triageReport && proj.triageReport.slop && proj.triageReport.slop.techDensity) || 0) + ').\n' +
      'Đọc 5 lát mẫu sau và chấm điểm 1–10 cực kỳ thẳng thắn theo 4 mục:\n' +
      '1) Có phải sách kỹ thuật thật hay sách rác AI-slop/lạc đề?\n' +
      '2) Giá trị mới (Delta) so với kiến thức Vibe Code / AI Agents / Sư phạm cơ bản?\n' +
      '3) Nên ĐÚC FULL, CHỈ LẤY VÀI CHƯƠNG, hay XÓA BỎ?\n' +
      '4) Nếu đáng đúc, gợi ý 3 chương đắt giá nhất.\n\n=== 5 LÁT MẪU ===\n' + sampleTxt;
  }

  function buildSpine(proj, upToIdx) {
    var doneLessons = [], doneTerms = {};
    (proj.batches || []).forEach(function (b, idx) {
      if (idx >= upToIdx || !b.parsed) return;
      (b.parsed.lessons || []).forEach(function (ls) { doneLessons.push(ls.id + ': ' + ls.title); });
      (b.parsed.dict || []).forEach(function (d) { if (d && d.name) doneTerms[d.name] = true; });
    });
    return 'BOOK_SPINE (XƯƠNG SỐNG NỐI MẠCH — CẤM TRÙNG ID/THUẬT NGỮ ĐÃ TẠO):\n' +
      '- Sách: ' + proj.title + ' | Mã Namespace: ' + proj.bookId + ' | Năm XB: ' + (proj.pubYear || 2026) + '\n' +
      '- Bài đã đúc ở các mẻ trước (' + doneLessons.length + '): ' + (doneLessons.slice(-12).join(' ; ') || 'Chưa có (Đây là mẻ đầu tiên)') + '\n' +
      '- Thuật ngữ đã định nghĩa: ' + (Object.keys(doneTerms).slice(-20).join(', ') || 'Chưa có');
  }

  function buildBatchSuperPrompt(proj, batchIdx) {
    var b = proj.batches[batchIdx];
    var spine = buildSpine(proj, batchIdx);
    var visionNote = (b.diagramPages && b.diagramPages.length)
      ? ('LƯU Ý SƠ ĐỒ: Các trang [' + b.diagramPages.join(', ') + '] có hình/sơ đồ kiến trúc (nếu có ảnh PNG đính kèm, hãy giải mã 100% hộp và mũi tên trong hình đưa vào sections!).\n')
      : '';
    var header = 'LỆNH THỰC THI BẮT BUỘC — ĐÚC SÁCH THÀNH KHÓA HỌC CHUYÊN SÂU KHÔNG SÓT TINH HOA (ZERO-LOSS)\n' +
      'Vai trò: Kiến Trúc Sư Tri Thức & Sư Phạm Kỹ Thuật cho Giáo viên Vibe Coder (Hệ Gemini Pro + Google Antigravity + Laptop 12GB RAM / Mobile 2GB RAM).\n' +
      spine + '\n' + visionNote +
      'LUẬT CỨNG:\n' +
      '1) Biên soạn 1–2 bài học CỰC SÂU bằng tiếng Việt tự nhiên (Công thức Kép: giải thích dễ hiểu + giữ nguyên thuật ngữ tiếng Anh chuẩn), cắt văn kể lể rườm rà nhưng GIỮ NGUYÊN 100% khung tư duy, quy trình bước-từng-bước, bảng so sánh, lệnh CLI, tham số, mã lỗi, con số, prompt mẫu và bẫy cần tránh kèm tọa độ [Tr. xx].\n' +
      '2) Nếu chữ đầu chương bị thiếu 1 ký tự Drop-Cap do PDF (VD: "he cheapest", "oftware quality"), tự phục hồi đúng chữ gốc.\n' +
      '3) Mỗi bài BẮT BUỘC gắn 1 mã Cụm Chính (primaryCluster) khớp CHÍNH XÁC bảng 24 Cụm sau:\n' +
      clusterGuideCompact() + '\n';

    var footer = '\n=== KHÓA ĐẦU RA BẮT BUỘC (RECENCY LOCK — CHỈ XUẤT JSON TRONG 2 THẺ NÀY, 0 LỜI CHÀO) ===\n' +
      'Đặt toàn bộ JSON hợp lệ giữa 2 dòng khóa ' + MARK_START + ' và ' + MARK_END + '.\n' +
      'KHÓA XÁC NHẬN MẺ: "batch_token": "' + b.token + '" (BẮT BUỘC CHÍNH XÁC 100%).\n' +
      'MÃ BÀI BẮT BUỘC BẮT ĐẦU BẰNG "' + proj.bookId + '_L" (VD: "' + proj.bookId + '_L' + (batchIdx + 1) + '").\n' +
      'KHUÔN JSON:\n' +
      MARK_START + '\n' +
      '{\n' +
      '  "batch_token": "' + b.token + '",\n' +
      '  "chapterTitle": "Tên chương ngắn gọn",\n' +
      '  "lessons": [{\n' +
      '    "id": "' + proj.bookId + '_L01", "title": "Tên bài sắc nét", "goal": "1 câu mục tiêu hành động",\n' +
      '    "primaryCluster": "M05.1", "secondaryCluster": "", "apps": ["S16","VAM","NEW_APP"], "terms": ["Thuật ngữ 1"],\n' +
      '    "mantra": "1 câu chốt sống còn", "tldr": ["4-5 gạch đầu dòng tinh hoa kèm [Tr. xx]"],\n' +
      '    "sections": [{"heading": "Mục 1...", "body": "Giải thích chi tiết đủ ví dụ/quy trình/bảng, >= 450 ký tự mỗi mục (tối thiểu 3 mục)"}],\n' +
      '    "hardFacts": ["Nguyên văn lệnh/công thức/con số/tham số/prompt quan trọng (>=3 mục)"],\n' +
      '    "checklist30s": ["3 tiêu chí kiểm tra áp dụng ngay"],\n' +
      '    "geminiBridge": "Quy đổi cụ thể sang hệ Gemini Pro + Antigravity & 4 App (S16/VAM/MedFlow/ELT)",\n' +
      '    "fomoNote": "Phản biện thực tế cho Laptop 12GB RAM / Mobile 2GB RAM",\n' +
      '    "prompts": [{"title": "Tên lệnh mẫu từ sách", "tier": "S+", "body": "Lệnh sẵn copy"}],\n' +
      '    "improves": [{"title": "Thẻ Improve áp dụng ngay", "detail": "...", "apps": ["S16","NEW_APP"], "impact": "P1", "lockRule": "1 câu luật khóa"}],\n' +
      '    "quiz": [{"q": "Tình huống thực tế?", "options": ["A","B","C","D"], "ans": 0, "explain": "Giải thích căn cứ [Tr. xx]"}]\n' +
      '  }],\n' +
      '  "dict": [{"id": "' + proj.bookId + '_D1", "name": "Term EN", "vn": "Nghĩa Việt", "group": "B", "apps": ["NEW_APP"], "eli6": "Hiểu kiểu 6 tuổi", "plain": "Nói thẳng", "evidence": "Áp dụng 4 App", "promptCmd": "Lệnh mẫu"}],\n' +
      '  "prompts": [{"id": "' + proj.bookId + '_P1", "title": "Tên lệnh đắt giá", "tier": "S", "stage": "C", "apps": ["NEW_APP"], "body": "..."}]\n' +
      '}\n' + MARK_END;

    return header + '\n=== VĂN BẢN GỐC MẺ ' + b.index + ' (TRANG ' + b.pageStart + '–' + b.pageEnd + ') ===\n' + b.text + '\n' + footer;
  }

  function extractLanguageInvariantAnchors(sourceText) {
    var txt = String(sourceText || '');
    var set = {};
    var pats = [
      /\b(?:Playwright|Next\.js|Supabase|PostgreSQL|Postgres|TypeScript|NativeWind|Zustand|Clerk|Tailwind|shadcn\/ui|Radix|Mantine|Sentry|PostHog|Dependabot|Pino|structlog|Zod|Pydantic|Vercel|Cloudflare|Stripe|OAuth|SAML|GDPR|CCPA|WCAG\s*2\.[12]|OWASP|Expo|React Native|CodeRabbit|Upstash|Redis|Axiom|Logtail|Plausible|Cursor|Lovable|Claude|Gemini|Antigravity|NotebookLM|GitHub Actions)\b/gi,
      /\b(?:AGENTS\.md|GEMINI\.md|SKILL\.md|DECISIONS\.md|RUNBOOK\.md|RELEASE\.md|RESTORE\.md|COSTS\.md|process\.env\.[A-Z0-9_]+|\/api\/[a-z0-9/_-]+|\/settings\/[a-z0-9/_-]+|\.env\.example)\b/g,
      /\b(?:HTTP\s*429|4\.5:1|375px|44px|200KB|3:1|P95|PITR|RLS|XSS|CSRF|CORS|PII|JWT)\b/gi
    ];
    pats.forEach(function (re) {
      var m = txt.match(re) || [];
      m.forEach(function (tok) {
        var norm = tok.trim();
        if (norm.length >= 3) set[norm.toLowerCase()] = norm;
      });
    });
    return Object.keys(set).map(function (k) { return set[k]; }).slice(0, 24);
  }

  function repairJsonString(raw) {
    var s = String(raw || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
    var hasStart = s.indexOf(MARK_START) !== -1;
    var hasEnd = s.indexOf(MARK_END) !== -1;
    if (hasStart && !hasEnd) {
      return { truncated: true, cleaned: s.slice(s.indexOf(MARK_START) + MARK_START.length).trim() };
    }
    if (hasStart && hasEnd) {
      s = s.slice(s.indexOf(MARK_START) + MARK_START.length, s.indexOf(MARK_END)).trim();
    } else {
      var mFence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
      if (mFence) s = mFence[1].trim();
    }
    var fb = s.indexOf('{'), lb = s.lastIndexOf('}');
    if (fb === -1) return { error: 'Không tìm thấy dấu mở ngoặc JSON "{" trong văn bản bạn dán!' };
    if (lb <= fb) return { truncated: true, cleaned: s.slice(fb) };
    s = s.slice(fb, lb + 1);
    // Clean smart quotes outside or inside safely + trailing commas
    s = s.replace(/,\s*([}\]])/g, '$1');
    try {
      return { obj: JSON.parse(s), cleaned: s };
    } catch (e1) {
      // Repair unescaped backslashes (e.g. C:\Dev) and smart quotes
      var s2 = s.replace(/[“”]/g, '"').replace(/\\(?!["\\/bfnrtu])/g, '\\\\').replace(/,\s*([}\]])/g, '$1');
      try {
        return { obj: JSON.parse(s2), cleaned: s2 };
      } catch (e2) {
        var nearEnd = s.trim().slice(-1) !== '}';
        if (nearEnd) return { truncated: true, cleaned: s };
        return { error: 'JSON lỗi cú pháp: ' + e2.message, cleaned: s };
      }
    }
  }

  function parseAndAuditBatchJson(rawText, batch, bookId) {
    var rep = repairJsonString(rawText);
    if (rep.truncated) {
      var tail = rep.cleaned.slice(-85);
      var contPrompt = 'Câu trả lời JSON trước của bạn cho mẻ "' + batch.token + '" bị cắt cụt ở cuối đoạn sau:\n`' + tail + '`\nHãy viết TIẾP NGAY TỪ KÝ TỰ TIẾP THEO (không lặp lại phần trước, không lời chào) cho đến hết và đóng bằng thẻ ' + MARK_END + '.';
      return { ok: false, truncated: true, tail: tail, continuePrompt: contPrompt, partialRaw: rep.cleaned };
    }
    if (rep.error || !rep.obj) return { ok: false, error: rep.error || 'Không đọc được JSON.' };

    var data = rep.obj;
    if (data.batch_token && data.batch_token !== batch.token) {
      return { ok: false, error: '🚨 DÁN NHẦM MẺ! Bạn dán kết quả của "' + data.batch_token + '" vào ô của "' + batch.token + '".' };
    }
    if (!Array.isArray(data.lessons) || !data.lessons.length) {
      return { ok: false, error: 'Thiếu mảng lessons[] trong JSON!' };
    }

    var clMap = validClusterSet();
    var warnings = [];
    var nsPrefix = bookId + '_';
    data.lessons = data.lessons.map(function (ls, idx) {
      var o = Object.assign({}, ls);
      if (!o.id || String(o.id).indexOf(nsPrefix) !== 0) o.id = nsPrefix + 'L' + batch.index + '_' + (idx + 1);
      if (!clMap[o.primaryCluster]) { warnings.push('Bài ' + o.id + ' sai mã Cụm "' + o.primaryCluster + '" -> tạm gán M05.1'); o.primaryCluster = 'M05.1'; }
      if (o.secondaryCluster && !clMap[o.secondaryCluster]) o.secondaryCluster = '';
      o.topics = [clMap[o.primaryCluster]];
      if (o.secondaryCluster && clMap[o.secondaryCluster] && o.topics.indexOf(clMap[o.secondaryCluster]) === -1) o.topics.push(clMap[o.secondaryCluster]);
      var secChars = (o.sections || []).reduce(function (acc, sc) { return acc + String((sc && sc.body) || '').length; }, 0);
      if (!Array.isArray(o.sections) || o.sections.length < 3) warnings.push(o.id + ': ít hơn 3 mục sections');
      if (secChars < 1200) warnings.push(o.id + ': nội dung sections còn mỏng (' + secChars + ' ký tự)');
      if (!Array.isArray(o.hardFacts) || o.hardFacts.length < 2) warnings.push(o.id + ': thiếu mảng hardFacts (>=2)');
      if (!Array.isArray(o.quiz) || o.quiz.length < 3) warnings.push(o.id + ': thiếu câu hỏi quiz (>=3)');
      return o;
    });

    // Namespace dict & prompts
    data.dict = (Array.isArray(data.dict) ? data.dict : []).map(function (d, i) {
      var x = Object.assign({ source: bookId, group: 'B', apps: ['NEW_APP'] }, d);
      if (!x.id || String(x.id).indexOf(nsPrefix) !== 0) x.id = nsPrefix + 'D' + batch.index + '_' + (i + 1);
      return x;
    });
    data.prompts = (Array.isArray(data.prompts) ? data.prompts : []).map(function (p, i) {
      var x = Object.assign({ source: bookId, tier: 'S', stage: 'C', apps: ['NEW_APP'] }, p);
      if (!x.id || String(x.id).indexOf(nsPrefix) !== 0) x.id = nsPrefix + 'P' + batch.index + '_' + (i + 1);
      return x;
    });

    // Anchor-Token Audit
    var anchors = extractLanguageInvariantAnchors(batch.text);
    var outLower = JSON.stringify(data).toLowerCase();
    var missingAnchors = anchors.filter(function (a) { return outLower.indexOf(a.toLowerCase()) === -1; });
    var retentionPct = anchors.length ? Math.round(((anchors.length - missingAnchors.length) * 100) / anchors.length) : 100;
    var needPatch = (retentionPct < 85 && missingAnchors.length >= 2) || warnings.length >= 2;
    var patchPrompt = needPatch ? (
      'VÁ ĐÍCH DANH MẺ ' + batch.token + ' (GIỮ NGUYÊN PHẦN ĐÃ TỐT, CHỈ BỔ SUNG CHỖ SÓT):\n' +
      (missingAnchors.length ? ('- Các từ khóa/công cụ/thông số gốc còn thiếu (' + retentionPct + '%): ' + missingAnchors.join(', ') + '\n') : '') +
      (warnings.length ? ('- Cảnh báo độ sâu cần bổ sung: ' + warnings.join(' ; ') + '\n') : '') +
      'Hãy cập nhật JSON vừa xuất và trả lại ĐẦY ĐỦ khối ' + MARK_START + ' ... ' + MARK_END + ' hoàn chỉnh.'
    ) : '';

    return {
      ok: true, data: data,
      audit: { retentionPct: retentionPct, totalAnchors: anchors.length, missingAnchors: missingAnchors, warnings: warnings, needPatch: needPatch, patchPrompt: patchPrompt }
    };
  }

  function compileBookFromProject(proj) {
    var chapters = [], units = {}, dict = [], prompts = [];
    var seenDict = {};
    (proj.batches || []).forEach(function (b) {
      if (!b.parsed || !Array.isArray(b.parsed.lessons)) return;
      var items = [];
      b.parsed.lessons.forEach(function (ls) {
        items.push({
          id: ls.id, title: ls.title, goal: ls.goal || '', apps: ls.apps || ['NEW_APP'],
          terms: ls.terms || [], topics: ls.topics || ['M05'],
          primaryCluster: ls.primaryCluster || 'M05.1', secondaryCluster: ls.secondaryCluster || '',
          pdf: 'Tr.' + b.pageStart + '–' + b.pageEnd
        });
        units[ls.id] = {
          mantra: ls.mantra || '', tldr: ls.tldr || [], sections: ls.sections || [],
          hardFacts: ls.hardFacts || [], checklist30s: ls.checklist30s || [],
          geminiBridge: ls.geminiBridge || '', fomoNote: ls.fomoNote || '',
          prompts: ls.prompts || [], improves: ls.improves || [], quiz: ls.quiz || []
        };
      });
      chapters.push({
        id: 'CH' + b.index, code: 'M' + (b.index < 10 ? '0' + b.index : b.index),
        title: b.parsed.chapterTitle || b.heading || ('Chương ' + b.index),
        sub: 'Trang ' + b.pageStart + '–' + b.pageEnd + ' · ' + items.length + ' bài chuyên sâu',
        items: items
      });
      (b.parsed.dict || []).forEach(function (d) {
        var nk = window.HVAuto.stripVN(d.name || '');
        if (!nk || seenDict[nk]) return;
        seenDict[nk] = true;
        dict.push(Object.assign({ source: proj.bookId, refFile: proj.shortTitle }, d));
      });
      (b.parsed.prompts || []).forEach(function (p) {
        prompts.push(Object.assign({ source: proj.bookId, refFile: proj.shortTitle }, p));
      });
    });

    var totalUnits = Object.keys(units).length;
    return {
      id: proj.bookId, icon: proj.icon || '📗', title: proj.title, shortTitle: proj.shortTitle || proj.title.slice(0, 14),
      sub: totalUnits + ' Bài · ' + chapters.length + ' Mẻ (Đúc từ ' + proj.fileName + ')',
      color: proj.color || '#059669', softBg: '#ecfdf5', badgeCls: 'b-grn',
      sourceType: 'custom', pubYear: Number(proj.pubYear || 2026), trustTier: proj.trustTier || 'A',
      includeInMaster: proj.includeInMaster !== false, synced: false, localOnly: true,
      chapters: chapters, units: units, dict: dict, prompts: prompts
    };
  }

  return {
    MARK_START: MARK_START, MARK_END: MARK_END, estimateTokens: estimateTokens,
    buildTriage30sPrompt: buildTriage30sPrompt, buildBatchSuperPrompt: buildBatchSuperPrompt,
    parseAndAuditBatchJson: parseAndAuditBatchJson, compileBookFromProject: compileBookFromProject
  };
})();
