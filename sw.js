/* Service worker: dzięki niemu aplikacja otwiera się bez internetu.
   Strona (index.html) idzie najpierw z sieci, więc poprawki pojawiają się od razu,
   a bez sieci albo przy wolnym łączu z pamięci. Reszta plików (też duża baza produkty.txt) idzie z pamięci i odświeża się w tle.
   W pamięci jest zawsze komplet z jednej wersji: strona i moduły. Nową wersję aplikacja sprawdza sama (ui/app.js, „aktualizacja”).
   Zmień numer w CACHE, gdy chcesz wymusić wyczyszczenie starych plików. */
const CACHE = 'dieta-trening-v2';
const FONTS = ['anton-latin-400', 'anton-latin-ext-400',
  ...[400, 500, 600, 700, 800].flatMap(w => ['barlow-latin-' + w, 'barlow-latin-ext-' + w]),
  ...[600, 700].flatMap(w => ['barlow-condensed-latin-' + w, 'barlow-condensed-latin-ext-' + w])].map(f => 'fonts/' + f + '-normal.woff2');
// kod aplikacji w modułach ES; numer wersji w adresie (ten sam co VER i ?v= w importach, zmienia go tools/wersja.js),
// więc po aktualizacji strona nigdy nie składa nowych plików ze starymi
const V = '1.52.0';
const MODS = ['ui/app.js', 'ui/albumy.js', 'ui/trening.js', 'ui/zdanie-trening.js', 'core/trening-zdanie.js', 'core/poprawka-trening.js', 'core/cardio-zdanie.js', 'core/uslyszane.js', 'core/niezrobione.js', 'ui/popraw-trening.js', 'core/rece.js', 'core/superseria.js', 'core/superseria-zdanie.js', 'ui/karta.js', 'ui/slady.js', 'core/slad.js', 'core/reguly.js', 'ui/klocki.js', 'ui/okladki.js', 'ui/tasma.js', 'core/plyty.js', 'core/util.js', 'core/typowe.js', 'core/state.js', 'core/zapis.js', 'core/jezyk.js', 'core/foods.js', 'core/miary.js', 'core/zgadnij.js', 'core/kesy.js', 'core/podstawowe.js', 'core/swiat.js', 'core/dania.js', 'core/trening.js', 'core/nauka.js', 'core/pierwszy.js', 'core/sedzia.js', 'core/cele.js', 'core/paragon.js', 'core/paragon-nazwy.js', 'core/etykieta.js', 'core/nowosci.js', 'core/zdanie.js', 'core/kuchnia.js', 'core/piec.js', 'core/czesc.js', 'core/moje-miary.js', 'core/tluszcz.js', 'core/czastka.js', 'core/notka.js', 'core/slysze.js', 'core/nazwa.js', 'core/napoje.js', 'core/pizza.js', 'core/poprawka.js', 'core/mowa.js', 'core/sklad.js', 'core/szukaj.js', 'core/plan-zdanie.js', 'core/cwiczenia-en.js', 'core/historia.js', 'core/lodowka.js', 'core/zakupy.js', 'core/cwiczenia.js', 'core/podaj.js', 'core/qr.js', 'core/stol.js', 'ui/pas.js', 'ui/kesy.js', 'ui/kesy-rys.js', 'ui/przesun.js', 'ui/sedzia.js', 'ui/sedzia-wyglad.js', 'platform/store.js', 'platform/paragon-zdjecie.js', 'platform/poza.js', 'platform/paragon-watek.js', 'core/oko.js', 'core/oko-dania.js', 'platform/oko.js',
  'ui/ruch-kropki.js',
  'ui/ruch-lot.js',
  'ui/ruch-sztanga.js',
  'ui/ruch-zegar.js',
  'ui/ruch-stos.js',
  'ui/ruch-rekord.js',
  'ui/ruch-pyl.js',
  'ui/ruch-arkusz.js',
  'ui/ruch-kreska.js',
  'ui/ruch.js'];
const REST = ['manifest.webmanifest', 'polityka.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'vendor/barcode-detector.js', 'vendor/zxing_reader.wasm', ...FONTS];
const mine = html => html.includes('ui/app.js?v=' + V); // strona z tej samej wersji co ten plik

// Strona i moduły muszą dojść w komplecie: gdy czegoś brakuje (słaby zasięg), instalacja się nie udaje, w pamięci zostaje
// poprzednia wersja, a przeglądarka spróbuje jeszcze raz. Fonty, ikony i czytnik kodów mogą dojść przy pierwszym użyciu.
async function install() {
  // treść czytana od razu do końca: urwane pobieranie wychodzi tu, a połączenie zwalnia się dla następnych plików
  // (przeglądarka trzyma ich naraz najwyżej sześć, a modułów jest więcej)
  const get = async u => {
    const r = await fetch(u, { cache: 'reload' });
    if (!r.ok) throw new Error(u + ' ' + r.status);
    await r.clone().arrayBuffer();
    return r;
  };
  const page = await get('./');
  if (!mine(await page.clone().text())) throw new Error('strona z innej wersji niż ' + V);
  const mods = await Promise.all(MODS.map(async f => [f + '?v=' + V, await get(f + '?v=' + V)]));
  const c = await caches.open(CACHE);
  await Promise.all(mods.map(([u, r]) => c.put(u, r)));
  await c.put('./', page);
  await Promise.all(REST.map(u => c.add(u).catch(() => {})));
}
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(install()); });

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && !k.startsWith('szlif-en')).map(k => caches.delete(k))))
    // fonty ładowane kiedyś z Google (do 1.12.0) nie są już potrzebne
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /fonts\.(googleapis|gstatic)\.com/.test(k.url)).map(k => c.delete(k)))))
    // ceny z gazetek i biblioteka do makra na własnym kluczu (do 1.47.0)
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /\/(promocje\.json|vendor\/anthropic-sdk\.js)$/.test(new URL(k.url).pathname)).map(k => c.delete(k)))))
    // moduły z poprzednich wersji, także te, których już nie ma
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => {
      const u = new URL(k.url); return /\/(core|ui|platform)\/[^/]+\.js$/.test(u.pathname) && u.search !== '?v=' + V;
    }).map(k => c.delete(k)))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('openfoodfacts.org')) return; // baza produktów zawsze z sieci
  if (url.origin === location.origin && url.searchParams.has('u')) return; // pytanie o numer wersji: prosto do serwera

  // pliki z numerem wersji w adresie (produkty.txt?v=...) się nie zmieniają: z pamięci, bez pobierania w tle;
  // po zmianie numeru stara wersja wylatuje z pamięci
  if (req.mode !== 'navigate' && url.origin === location.origin && url.searchParams.has('v')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        const zapis = caches.open(CACHE).then(c => c.keys().then(ks => Promise.all(ks.filter(k => {
          const u = new URL(k.url); return u.pathname === url.pathname && u.search !== url.search;
        }).map(k => c.delete(k)))).then(() => c.put(req, copy))).catch(() => {});
        try { e.waitUntil(zapis); } catch (x) {} // duże pliki czytnika paragonów: worker nie może zasnąć przed końcem zapisu
      }
      return res;
    })));
    return;
  }

  // en/ to osobna, angielska wersja, a lot/ osobna gra, obie z własnym service workerem: ich strony nigdy nie idą z tej pamięci
  const app = url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname) && !/\/(en|lot)\/(index\.html)?$/.test(url.pathname);
  if (app || req.mode === 'navigate') {
    // no-cache: przeglądarka zawsze pyta serwer, czy jest nowsza wersja (bez tego trzymałaby starą do 10 minut)
    const fresh = fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (app && res.status >= 500) throw new Error('serwer ' + res.status); // awaria serwera: strona z pamięci
      // do pamięci tylko strona z tej wersji; nowszą odkłada nowy service worker razem z jej modułami
      if (app && res.ok) { const a = res.clone(), b = res.clone(); a.text().then(t => mine(t) && caches.open(CACHE).then(c => c.put('./', b))).catch(() => {}); }
      return res;
    });
    const slow = new Promise((_, reject) => setTimeout(reject, 2500));
    e.respondWith(Promise.race([fresh, slow]).catch(() => caches.match(app ? './' : url.pathname).then(hit => hit || fresh)));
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
