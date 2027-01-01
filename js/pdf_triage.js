/* FILE: js/pdf_triage.js | MAY SOI BENH PDF 6 CAM BIEN + RESIDUAL-INK + CAT ME THONG MINH (v3.2.0) */
window.HVPdfTriage = (function () {
  var PDFJS_CDNS = [
    ['https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js', 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'],
    ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js']
  ];
  var libPromise = null;
  var workerReady = false;
  var activeFileMap = {}; // projectId -> File (in-memory only for PNG export during current tab session)

  function loadScriptUrl(url) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = url; s.async = true;
      s.onload = function () { resolve(true); };
      s.onerror = function () { reject(new Error('Không tải được ' + url)); };
      document.head.appendChild(s);
    });
  }

  async function initBlobWorker(workerUrl) {
    try {
      var resp = await fetch(workerUrl);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      var code = await resp.text();
      var blob = new Blob([code], { type: 'application/javascript' });
      window.pdfjsLib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(blob);
      workerReady = true;
    } catch (e) {
      workerReady = false;
    }
  }

  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (libPromise) return libPromise;
    libPromise = (async function () {
      for (var i = 0; i < PDFJS_CDNS.length; i++) {
        try {
          await loadScriptUrl(PDFJS_CDNS[i][0]);
          if (window.pdfjsLib) {
            await initBlobWorker(PDFJS_CDNS[i][1]);
            return window.pdfjsLib;
          }
        } catch (e) {}
      }
      libPromise = null;
      throw new Error('Không tải được thư viện PDF.js từ CDN. Hãy kiểm tra mạng Internet rồi thử lại!');
    })();
    return libPromise;
  }

  function analyzeTextQuality(text) {
    var s = String(text || '').trim();
    if (s.length < 60) return { len: s.length, kind: 'IMAGE_OR_EMPTY', puaPct: 0, singlePct: 0, symPct: 0 };
    var nc = 0, pua = 0, sym = 0;
    for (var i = 0; i < s.length; i++) {
      var cp = s.codePointAt(i);
      if (cp > 0xFFFF) i++;
      if (cp <= 32) continue;
      nc++;
      if ((cp >= 0xE000 && cp <= 0xF8FF) || cp >= 0xF0000 || cp === 0xFFFD) pua++;
      else if ('!"#$%&\'()*+/<=>?@[\\]^_`{|}~'.indexOf(String.fromCharCode(cp)) !== -1) sym++;
    }
    var denom = nc || 1;
    var toks = s.split(/\s+/).filter(Boolean);
    var singleToks = toks.filter(function (t) { return t.length === 1 && /[A-Za-z]/.test(t); }).length;
    var puaPct = Math.round((pua * 1000) / denom) / 10;
    var symPct = Math.round((sym * 1000) / denom) / 10;
    var singlePct = Math.round((singleToks * 1000) / (toks.length || 1)) / 10;
    var kind = 'CLEAN';
    if (puaPct > 2.0 || singlePct > 35.0) kind = 'BROKEN_PUA';
    else if (symPct > 20.0) kind = 'BROKEN_CMAP';
    return { len: s.length, kind: kind, puaPct: puaPct, singlePct: singlePct, symPct: symPct };
  }

  function computeVerticalMaxGap(boxes, pageH) {
    if (!boxes.length || !pageH) return 100;
    var ys = boxes.map(function (b) { return [b.top, b.bottom]; }).sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ys.forEach(function (iv) {
      if (merged.length && iv[0] <= merged[merged.length - 1][1] + 5) {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], iv[1]);
      } else merged.push([iv[0], iv[1]]);
    });
    var maxGap = Math.max(merged[0][0], pageH - merged[merged.length - 1][1]);
    for (var i = 0; i < merged.length - 1; i++) maxGap = Math.max(maxGap, merged[i + 1][0] - merged[i][1]);
    return Math.round((maxGap * 1000) / pageH) / 10;
  }

  async function measureResidualInk(page, boxes, pageW, pageH) {
    var scale = 0.35;
    var vp = page.getViewport({ scale: scale });
    var canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(vp.width));
    canvas.height = Math.max(1, Math.floor(vp.height));
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;
    try {
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      var w = canvas.width, h = canvas.height;
      var data = ctx.getImageData(0, 0, w, h).data;
      var samples = [];
      for (var k = 0; k < data.length; k += 64) {
        samples.push(Math.round(0.299 * data[k] + 0.587 * data[k + 1] + 0.114 * data[k + 2]));
      }
      samples.sort(function (a, b) { return a - b; });
      var bg = samples[Math.floor(samples.length / 2)] || 248;
      // Mask out text boxes directly on canvas with background color
      ctx.fillStyle = 'rgb(' + bg + ',' + bg + ',' + bg + ')';
      var sx = w / (pageW || 1), sy = h / (pageH || 1);
      boxes.forEach(function (b) {
        ctx.fillRect(Math.max(0, b.x0 * sx - 3), Math.max(0, b.top * sy - 3), Math.max(2, (b.x1 - b.x0) * sx + 6), Math.max(2, (b.bottom - b.top) * sy + 6));
      });
      var masked = ctx.getImageData(0, 0, w, h).data;
      var ink = 0, total = w * h;
      for (var p = 0; p < masked.length; p += 4) {
        var lum = 0.299 * masked[p] + 0.587 * masked[p + 1] + 0.114 * masked[p + 2];
        if (Math.abs(lum - bg) > 25) ink++;
      }
      return Math.round((ink * 10000) / (total || 1)) / 100;
    } finally {
      canvas.width = 0; canvas.height = 0;
    }
  }

  function extractStructuredLines(textContent, pageH) {
    var items = (textContent && textContent.items) || [];
    var boxes = [], sizes = [], linesMap = [];
    items.forEach(function (it) {
      var str = String(it.str || '');
      if (!str.trim()) return;
      var tx = it.transform || [1, 0, 0, 1, 0, 0];
      var fs = Math.round(Math.hypot(tx[0], tx[1]) * 10) / 10 || 10;
      var x0 = tx[4], yPdf = tx[5], w = it.width || (str.length * fs * 0.5);
      var top = Math.max(0, pageH - yPdf - fs), bottom = Math.min(pageH, pageH - yPdf + 2);
      boxes.push({ x0: x0, x1: x0 + w, top: top, bottom: bottom });
      sizes.push(fs);
      var bucket = linesMap.find(function (ln) { return Math.abs(ln.y - top) <= Math.max(3, fs * 0.45); });
      if (!bucket) { bucket = { y: top, maxFs: fs, parts: [] }; linesMap.push(bucket); }
      bucket.maxFs = Math.max(bucket.maxFs, fs);
      bucket.parts.push({ x: x0, str: str });
    });
    linesMap.sort(function (a, b) { return a.y - b.y; });
    var lines = linesMap.map(function (ln) {
      ln.parts.sort(function (a, b) { return a.x - b.x; });
      return { text: ln.parts.map(function (p) { return p.str; }).join(' ').replace(/\s+/g, ' ').trim(), fs: ln.maxFs };
    }).filter(function (ln) { return ln.text; });
    sizes.sort(function (a, b) { return a - b; });
    var medFs = sizes.length ? sizes[Math.floor(sizes.length / 2)] : 11;
    return { lines: lines, boxes: boxes, medFs: medFs };
  }

  function cleanDocText(pages) {
    var firstCnt = {}, lastCnt = {}, n = pages.length || 1;
    pages.forEach(function (p) {
      if (!p.lines.length) return;
      var fk = p.lines[0].text.replace(/\d+/g, '#');
      var lk = p.lines[p.lines.length - 1].text.replace(/\d+/g, '#');
      firstCnt[fk] = (firstCnt[fk] || 0) + 1;
      lastCnt[lk] = (lastCnt[lk] || 0) + 1;
    });
    pages.forEach(function (p) {
      var arr = p.lines.slice();
      if (arr.length > 2 && firstCnt[arr[0].text.replace(/\d+/g, '#')] / n >= 0.4) arr.shift();
      if (arr.length > 2 && lastCnt[arr[arr.length - 1].text.replace(/\d+/g, '#')] / n >= 0.4) arr.pop();
      var raw = arr.map(function (l) { return l.text; }).join('\n');
      if (raw.normalize) raw = raw.normalize('NFKC');
      raw = raw.replace(/\u00A0/g, ' ').replace(/([A-Za-z0-9])!\s+([A-Z])/g, '$1 -> $2');
      p.cleanLines = arr;
      p.cleanText = raw.trim();
    });
  }

  function computeSlopRadar(pages) {
    var full = pages.filter(function (p) { return p.kind === 'CLEAN'; }).map(function (p) { return p.cleanText; }).join('\n');
    var words = full.match(/[A-Za-zÀ-ỹ0-9_./:-]+/g) || [];
    var techHits = (full.match(/(`[^`]+`|\/[a-z]+\/[a-z]+|\.(?:tsx?|jsx?|py|md|env|json|sql|bat)\b|\b(?:npm|npx|git|pip|SQL|HTTP\s?\d{3}|WCAG|Playwright|Zod|Pydantic|RLS|process\.env|SELECT|INSERT|CREATE TABLE|AGENTS\.md|GEMINI\.md|Zustand|Supabase|Vercel|API)\b)/g) || []).length;
    var techDensity = words.length ? Math.round((techHits * 100000) / words.length) / 10 : 0;
    var lowW = (full.toLowerCase().match(/[a-z]+/g) || []).slice(0, 12000);
    var c5 = {}, rep = 0, total5 = Math.max(1, lowW.length - 5);
    for (var i = 0; i < lowW.length - 5; i++) {
      var k = lowW[i] + ' ' + lowW[i + 1] + ' ' + lowW[i + 2] + ' ' + lowW[i + 3] + ' ' + lowW[i + 4];
      c5[k] = (c5[k] || 0) + 1;
      if (c5[k] >= 3) rep++;
    }
    var repPct = Math.round((rep * 10000) / total5) / 100;
    var risk = (words.length >= 2500 && techDensity < 3.0) ? 'high' : ((words.length >= 2500 && techDensity < 8.0) ? 'med' : 'low');
    return { wordCount: words.length, techHits: techHits, techDensity: techDensity, rep5gPct: repPct, slopRisk: risk };
  }

  function detectHeadingOnPage(page, bodyMedianFs) {
    var reTitle = /^(?:Chapter\s+\d+\s*[-—:]|Lesson\s+\d+\s*[-—:]|Part\s+[IVX0-9]+\s*[-—:]|Chương\s+\d+\s*[-—:]|Bài\s+\d+\s*[-—:]|Appendix\s+[A-Z]\s*[-—:]|Foreword\s*[-—:]|Epilogue\s*[-—:])/i;
    for (var i = 0; i < page.cleanLines.length; i++) {
      var ln = page.cleanLines[i];
      if (ln.text.length > 95) continue;
      if (reTitle.test(ln.text)) return ln.text;
      if (i <= 2 && ln.fs >= bodyMedianFs * 1.22 && ln.text.length >= 8 && !/[.?!]$/.test(ln.text)) {
        if (/^(Chapter|Lesson|Part|Chương|Bài|Appendix|Foreword|Epilogue|Closing)\b/i.test(ln.text)) return ln.text;
      }
    }
    return '';
  }

  function buildBatches(pages, bookId, maxChars) {
    var cap = Number(maxChars || 18500);
    var medSizes = pages.map(function (p) { return p.medFs || 11; }).sort(function (a, b) { return a - b; });
    var globalMed = medSizes[Math.floor(medSizes.length / 2)] || 11;
    var batches = [], cur = null;

    function pushCur() {
      if (!cur || !cur.pages.length) return;
      var idx = batches.length + 1;
      var tok = bookId + '_M' + (idx < 10 ? '0' + idx : idx);
      cur.index = idx;
      cur.token = tok;
      cur.pageStart = cur.pages[0];
      cur.pageEnd = cur.pages[cur.pages.length - 1];
      cur.status = 'todo'; // todo | copied | need_patch | done
      cur.rawJson = '';
      cur.parsed = null;
      cur.audit = null;
      batches.push(cur);
      cur = null;
    }

    pages.forEach(function (p) {
      if (p.pageNo === 1 && p.kind === 'IMAGE_OR_EMPTY') return; // Skip cover page
      var heading = detectHeadingOnPage(p, globalMed);
      var chunk = '\n--- [TRANG ' + p.pageNo + (p.hasDiagram ? ' · CÓ SƠ ĐỒ' : '') + (p.kind !== 'CLEAN' ? ' · CẦN VISION/OCR (' + p.kind + ')' : '') + '] ---\n' +
        (p.kind === 'CLEAN' ? p.cleanText : '[Trang này là ảnh/vỡ font — cần kèm ảnh PNG hoặc chạy PC Bridge RapidOCR ở V3-C-B]');
      var needBreak = cur && (
        (cur.text.length + chunk.length > cap && cur.pages.length >= 2) ||
        (cur.visionPages.length >= 8) || (cur.pages.length >= 18) ||
        (heading && cur.text.length >= cap * 0.45)
      );
      if (needBreak) pushCur();
      if (!cur) cur = { heading: heading || ('Mẻ trang ' + p.pageNo), pages: [], diagramPages: [], visionPages: [], text: '' };
      if (heading && cur.pages.length === 0) cur.heading = heading;
      cur.pages.push(p.pageNo);
      if (p.hasDiagram) cur.diagramPages.push(p.pageNo);
      if (p.kind !== 'CLEAN') cur.visionPages.push(p.pageNo);
      cur.text += chunk;
    });
    pushCur();
    return batches;
  }

  async function scanPdfFile(file, bookId, maxChars, onProgress) {
    var pdfjs = await ensurePdfJs();
    var buf = await file.arrayBuffer();
    var doc;
    try {
      doc = await pdfjs.getDocument({ data: buf, disableWorker: !workerReady }).promise;
    } catch (e) {
      if (e && (e.name === 'PasswordException' || String(e.message || '').toLowerCase().indexOf('password') !== -1)) {
        throw new Error('🔒 File PDF đang khóa mật khẩu / DRM! Hãy mở khóa PDF trước rồi nạp lại.');
      }
      throw new Error('Không đọc được file PDF: ' + (e && e.message || e));
    }

    var total = doc.numPages, pages = [];
    for (var i = 1; i <= total; i++) {
      if (onProgress) onProgress(i, total);
      var page = await doc.getPage(i);
      var vp1 = page.getViewport({ scale: 1.0 });
      var tc = await page.getTextContent();
      var ext = extractStructuredLines(tc, vp1.height);
      var rawText = ext.lines.map(function (l) { return l.text; }).join('\n');
      var q = analyzeTextQuality(rawText);
      var maxGap = computeVerticalMaxGap(ext.boxes, vp1.height);
      var nonTextInk = 0;
      if (q.kind !== 'CLEAN' || maxGap >= 18) {
        nonTextInk = await measureResidualInk(page, ext.boxes, vp1.width, vp1.height);
      }
      var hasDiagram = (nonTextInk >= 0.75 && maxGap >= 22) || (q.kind === 'IMAGE_OR_EMPTY' && nonTextInk >= 1.0);
      pages.push({
        pageNo: i, lines: ext.lines, medFs: ext.medFs, kind: q.kind,
        puaPct: q.puaPct, symPct: q.symPct, singlePct: q.singlePct,
        maxGap: maxGap, nonTextInk: nonTextInk, hasDiagram: hasDiagram, cleanLines: [], cleanText: ''
      });
      if (page.cleanup) page.cleanup();
      if (i % 5 === 0) await new Promise(function (r) { setTimeout(r, 0); });
    }
    if (doc.destroy) await doc.destroy();

    cleanDocText(pages);
    var slop = computeSlopRadar(pages);
    var report = {
      totalPages: total,
      cleanPages: pages.filter(function (p) { return p.kind === 'CLEAN'; }).length,
      puaPages: pages.filter(function (p) { return p.kind === 'BROKEN_PUA'; }).map(function (p) { return p.pageNo; }),
      cmapPages: pages.filter(function (p) { return p.kind === 'BROKEN_CMAP'; }).map(function (p) { return p.pageNo; }),
      emptyImgPages: pages.filter(function (p) { return p.kind === 'IMAGE_OR_EMPTY'; }).map(function (p) { return p.pageNo; }),
      diagramPages: pages.filter(function (p) { return p.hasDiagram && p.kind === 'CLEAN'; }).map(function (p) { return p.pageNo; }),
      slop: slop
    };
    var batches = buildBatches(pages, bookId, maxChars);
    var compactPages = pages.map(function (p) {
      return { pageNo: p.pageNo, kind: p.kind, hasDiagram: p.hasDiagram, medFs: p.medFs, cleanText: p.cleanText, cleanLines: p.cleanLines.slice(0, 4) };
    });
    return { report: report, batches: batches, compactPages: compactPages };
  }

  function rememberFile(projId, file) { if (projId && file) activeFileMap[projId] = file; }
  function hasActiveFile(projId) { return Boolean(activeFileMap[projId]); }

  async function downloadPagePng(projId, pageNo, bookId) {
    var file = activeFileMap[projId];
    if (!file) throw new Error('Hãy chọn lại file PDF gốc 1 lần để xuất ảnh PNG trang ' + pageNo + '!');
    var pdfjs = await ensurePdfJs();
    var buf = await file.arrayBuffer();
    var doc = await pdfjs.getDocument({ data: buf, disableWorker: !workerReady }).promise;
    var page = await doc.getPage(pageNo);
    var scale = (window.innerWidth && window.innerWidth < 768) ? 1.2 : 1.5;
    var vp = page.getViewport({ scale: scale });
    var canvas = document.createElement('canvas');
    canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
    var ctx = canvas.getContext('2d');
    await page.render({ canvasContext: ctx, viewport: vp }).promise;
    return new Promise(function (resolve) {
      canvas.toBlob(function (blob) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = (bookId || 'BOOK') + '_Trang_' + pageNo + '.png';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
        canvas.width = 0; canvas.height = 0;
        if (page.cleanup) page.cleanup();
        if (doc.destroy) doc.destroy();
        resolve(true);
      }, 'image/png');
    });
  }

  return {
    scanPdfFile: scanPdfFile, buildBatches: buildBatches,
    rememberFile: rememberFile, hasActiveFile: hasActiveFile, downloadPagePng: downloadPagePng
  };
})();
