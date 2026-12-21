/* Service worker: dzięki niemu aplikacja otwiera się bez internetu.
   Strona (index.html) idzie najpierw z sieci, więc poprawki pojawiają się od razu,
   a bez sieci albo przy wolnym łączu z pamięci. Reszta plików (też duża baza produkty.txt) idzie z pamięci i odświeża się w tle.
   Zmień numer w CACHE, gdy chcesz wymusić wyczyszczenie starych plików. */
const CACHE = 'dieta-trening-v2';
const FONTS = ['anton-latin-400', 'anton-latin-ext-400',
  ...[400, 500, 600, 700, 800].flatMap(w => ['barlow-latin-' + w, 'barlow-latin-ext-' + w]),
  ...[600, 700].flatMap(w => ['barlow-condensed-latin-' + w, 'barlow-condensed-latin-ext-' + w])].map(f => 'fonts/' + f + '-normal.woff2');
// kod aplikacji w modułach ES; numer wersji w adresie (ten sam co VER i ?v= w importach, zmienia go tools/wersja.js),
// więc po aktualizacji strona nigdy nie składa nowych plików ze starymi
const V = '1.21.1';
const MODS = ['ui/app.js', 'core/util.js', 'core/state.js', 'core/foods.js', 'core/podstawowe.js', 'core/trening.js', 'core/ai.js', 'core/cele.js', 'platform/store.js'];
const CORE = ['./', 'manifest.webmanifest', 'polityka.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'vendor/barcode-detector.js', 'vendor/zxing_reader.wasm', ...FONTS, ...MODS.map(f => f + '?v=' + V)];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    // fonty ładowane kiedyś z Google (do 1.12.0) nie są już potrzebne
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /fonts\.(googleapis|gstatic)\.com/.test(k.url)).map(k => c.delete(k)))))
    // moduły z poprzednich wersji
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => {
      const u = new URL(k.url); return MODS.some(m => u.pathname.endsWith('/' + m)) && u.search !== '?v=' + V;
    }).map(k => c.delete(k)))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('openfoodfacts.org')) return; // baza produktów zawsze z sieci

  // pliki z numerem wersji w adresie (produkty.txt?v=...) się nie zmieniają: z pamięci, bez pobierania w tle;
  // po zmianie numeru stara wersja wylatuje z pamięci
  if (req.mode !== 'navigate' && url.origin === location.origin && url.searchParams.has('v')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.keys().then(ks => Promise.all(ks.filter(k => {
          const u = new URL(k.url); return u.pathname === url.pathname && u.search !== url.search;
        }).map(k => c.delete(k)))).then(() => c.put(req, copy)));
      }
      return res;
    })));
    return;
  }

  // promocje.json zmienia się co kilka dni: najpierw sieć, bez sieci ostatnia zapisana wersja
  if (url.origin === location.origin && url.pathname.endsWith('.json')) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.pathname, copy)); }
      return res;
    }).catch(() => caches.match(url.pathname).then(hit => hit || Response.error())));
    return;
  }

  const isPage = req.mode === 'navigate' ||
    (url.origin === location.origin && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html')));
  if (isPage) {
    // no-cache: przeglądarka zawsze pyta serwer, czy jest nowsza wersja (bez tego trzymałaby starą do 10 minut)
    const fresh = fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); }
      return res;
    });
    const slow = new Promise((_, reject) => setTimeout(reject, 3500));
    e.respondWith(Promise.race([fresh, slow]).catch(() => caches.match('./').then(hit => hit || fresh)));
    return;
  }

  e.respondWith(caches.match(req).then(hit => {
    const fresh = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || fresh;
  }));
});
