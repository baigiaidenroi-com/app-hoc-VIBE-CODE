const CACHE_NAME = 'hv-solo-architect-v3.4.0';
const SHELL_ASSETS = [
  './', './index.html', './manifest.json', './icon.svg',
  './css/app.css?v=3.4.0', './css/v3_studio.css?v=3.4.0', './css/v3_responsive.css?v=3.4.0',
  './data/registry.js?v=3.4.0', './data/catalog_books.js?v=3.4.0',
  './data/master_curriculum.js?v=3.4.0', './data/master_matrix_24.js?v=3.4.0',
  './data/books/b03_notebooklm_az.js?v=3.4.0',
  './data/dict_part1.js?v=3.4.0', './data/dict_part2.js?v=3.4.0', './data/dict_part3.js?v=3.4.0',
  './data/prompts_core.js?v=3.4.0', './data/apps_profile.js?v=3.4.0',
  './data/units/t0_part1.js?v=3.4.0', './data/units/t0_part2.js?v=3.4.0',
  './data/units/t1_full.js?v=3.4.0', './data/units/t2_full.js?v=3.4.0',
  './data/units/t3_full.js?v=3.4.0', './data/units/t4_full.js?v=3.4.0', './data/units/t5_full.js?v=3.4.0',
  './data/ext36/registry_36.js?v=3.4.0', './data/ext36/side_by_side.js?v=3.4.0',
  './data/ext36/dict_ext32.js?v=3.4.0', './data/ext36/prompts_ext24.js?v=3.4.0',
  './data/ext36/c1_lessons.js?v=3.4.0', './data/ext36/c2_lessons.js?v=3.4.0',
  './data/ext36/c3_lessons.js?v=3.4.0', './data/ext36/c4_part1.js?v=3.4.0',
  './data/ext36/c4_part2.js?v=3.4.0', './data/ext36/c5_part1.js?v=3.4.0',
  './data/ext36/c5_part2.js?v=3.4.0', './data/ext36/c6_lessons.js?v=3.4.0',
  './js/auto_tag_models.js?v=3.4.0', './js/state_sync.js?v=3.4.0',
  './js/state_v3_guard.js?v=3.4.0', './js/book_idb.js?v=3.4.0', './js/books_engine.js?v=3.4.0',
  './js/pdf_triage.js?v=3.4.0', './js/book_studio_prompt.js?v=3.4.0', './js/pc_bridge_client.js?v=3.4.0', './js/views_book_studio.js?v=3.4.0', './js/playbook_compiler.js?v=3.4.0', './js/views_playbook.js?v=3.4.0',
  './js/prompt_workshop.js?v=3.4.0', './js/quiz_arena.js?v=3.4.0',
  './js/views_unified.js?v=3.4.0', './js/views_roadmap.js?v=3.4.0',
  './js/views_ext36.js?v=3.4.0', './js/views_learn.js?v=3.4.0',
  './js/views_verify.js?v=3.4.0', './js/views_improve.js?v=3.4.0',
  './js/views_apps.js?v=3.4.0', './js/modals_ui.js?v=3.4.0', './js/app_shell.js?v=3.4.0'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const u = req.url || '';
  if (u.indexOf(self.location.origin) !== 0) return;
  if (u.indexOf('127.0.0.1') !== -1 || u.indexOf('localhost') !== -1 || u.indexOf('version.json') !== -1) return;
  event.respondWith(
    fetch(new Request(req, { cache: 'no-cache' })).then((resp) => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
      }
      return resp;
    }).catch(() => caches.match(req).then((m) => {
      if (m) return m;
      if (req.mode === 'navigate') return caches.match('./index.html');
      return new Response('', { status: 503, statusText: 'Offline' });
    }))
  );
});
