/* Service worker: dzięki niemu aplikacja otwiera się bez internetu.
   Strona (index.html) i cały kod idą z pamięci od razu, bez pytania serwera: przy słabym zasięgu otwarcie czekało na niego do 2,5 s.
   Nową wersję pobierają w tle przeglądarka (ten plik) i sama aplikacja (ui/app.js, „aktualizacja”), a potem strona odświeża się sama.
   W pamięci jest zawsze komplet z jednej wersji: strona i moduły, a obok moduły poprzedniej, bo jej strona może być jeszcze otwarta
   i doczytywać rzadkie części po stuknięciu (ui/app.js, „potem”). Pliki starsze od tej wersji nigdy nie idą z sieci: pod starym numerem leży tam już nowy kod.
   Zmień numer w CACHE, gdy chcesz wymusić wyczyszczenie starych plików. */
const CACHE = 'dieta-trening-v2', W_DRODZE = 'szlif-w-drodze', POPRZEDNIA = 'szlif-poprzednia';
// W_DRODZE: moduły nowej wersji, które już doszły, gdy reszta jeszcze nie. POPRZEDNIA: komplet wersji sprzed 1.53.0 odłożony przez index.html na czas przejścia
const FONTS = ['anton-latin-400', 'anton-latin-ext-400',
  ...[400, 500, 600, 700, 800].flatMap(w => ['barlow-latin-' + w, 'barlow-latin-ext-' + w]),
  ...[600, 700].flatMap(w => ['barlow-condensed-latin-' + w, 'barlow-condensed-latin-ext-' + w])].map(f => 'fonts/' + f + '-normal.woff2');
// kod aplikacji w modułach ES; numer wersji w adresie (ten sam co VER i ?v= w importach, zmienia go tools/wersja.js),
// więc po aktualizacji strona nigdy nie składa nowych plików ze starymi
const V = '1.68.0';
const MODS = ['ui/start.js', 'ui/app.js', 'ui/rysuj.js', 'ui/rozumie.js', 'ui/aparat.js', 'ui/paragon.js', 'ui/wlasny.js', 'ui/plan-tekst.js', 'ui/podaj.js', 'ui/historia.js', 'ui/ustawienia.js', 'ui/liczby.js', 'core/jak-cwiczenie.js', 'ui/albumy.js', 'ui/trening.js', 'ui/zdanie-trening.js', 'core/trening-zdanie.js', 'core/poprawka-trening.js', 'core/cardio-zdanie.js', 'core/uslyszane.js', 'core/niezrobione.js', 'ui/popraw-trening.js', 'core/rece.js', 'core/miesnie.js', 'core/szukaj-cw.js', 'core/ostatnie.js', 'ui/partie.js', 'core/superseria.js', 'core/stoper.js', 'core/dlaczego.js', 'ui/stoper.js', 'core/superseria-zdanie.js', 'core/inaczej.js', 'ui/karta.js', 'ui/slady.js', 'core/trend.js', 'core/tydzien.js', 'ui/waga.js', 'ui/tydzien.js', 'core/slad.js', 'core/reguly.js', 'ui/klocki.js', 'ui/okladki.js', 'ui/tasma.js', 'core/plyty.js', 'core/util.js', 'core/typowe.js', 'core/state.js', 'core/zapis.js', 'core/kopia.js', 'core/jezyk.js', 'core/foods.js', 'core/miary.js', 'core/zgadnij.js', 'core/kesy.js', 'core/wbudowane.js', 'core/podstawowe.js', 'core/z-polki.js', 'core/swiat.js', 'core/dania.js', 'core/trening.js', 'core/nauka.js', 'core/pierwszy.js', 'core/sedzia.js', 'core/cele.js', 'core/kupione.js', 'core/paragon.js', 'core/paragon-nazwy.js', 'core/etykieta.js', 'core/nowosci.js', 'core/zdanie.js', 'core/paczka.js', 'core/kuchnia.js', 'core/piec.js', 'core/czesc.js', 'core/moje-miary.js', 'core/tluszcz.js', 'core/czastka.js', 'core/notka.js', 'core/data.js', 'core/slysze.js', 'core/nazwa.js', 'core/nazwa-cw.js', 'core/napoje.js', 'core/pizza.js', 'core/poprawka.js', 'core/mowa.js', 'core/sklad.js', 'core/szukaj.js', 'core/baza.js', 'core/nazwy.js', 'core/plan-zdanie.js', 'core/cwiczenia-en.js', 'core/historia.js', 'core/lodowka.js', 'core/zakupy.js', 'core/cwiczenia.js', 'core/podaj.js', 'core/qr.js', 'core/stol.js', 'ui/pas.js', 'ui/kesy.js', 'ui/kesy-rys.js', 'ui/przesun.js', 'ui/sedzia.js', 'ui/sedzia-wyglad.js', 'platform/store.js', 'platform/paragon-zdjecie.js', 'platform/poza.js', 'platform/paragon-watek.js', 'core/oko.js', 'core/oko-dania.js', 'platform/oko.js', 'core/przepis.js', 'core/roznica.js', 'core/wzor.js', 'ui/ruch.js', 'ui/ruch-zegar.js', 'ui/ruch-stos.js', 'ui/ruch-arkusz.js'];
const REST = ['manifest.webmanifest', 'polityka.html', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'vendor/barcode-detector.js', 'vendor/zxing_reader.wasm', ...FONTS];
const mine = html => html.includes('ui/app.js?v=' + V); // strona z tej samej wersji co ten plik
const numer = html => (html.match(/ui\/app\.js\?v=(\d+\.\d+\.\d+)/) || [])[1] || '';
const starsza = v => { const a = v.split('.').map(Number), b = V.split('.').map(Number); for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
const BAZA = new URL('./', self.location).pathname;
const kod = p => p.startsWith(BAZA) && /^(core|ui|platform)\/[^/]+\.js$/.test(p.slice(BAZA.length)); // moduły aplikacji, bez en/ i lot/

// Cały plik z sieci albo błąd. Treść czytana od razu do końca, więc urwane pobieranie wychodzi tu. Sieć, która przyjęła pytanie i zamilkła
// (winda, piwnica, hotelowe Wi-Fi), kończy się po CISZA bez ani jednego bajtu, a nie wisi bez końca.
const CISZA = 20000;
async function get(u, opcje = { cache: 'reload' }) {
  const a = new AbortController(); let z; const zyje = () => { clearTimeout(z); z = setTimeout(() => a.abort(), CISZA); };
  zyje();
  try {
    const r = await fetch(u, { ...opcje, signal: a.signal });
    if (!r.ok) throw Object.assign(new Error(u + ' ' + r.status), { kod: r.status });
    if (r.body) { const c = r.clone().body.getReader(); while (!(await c.read()).done) zyje(); }
    return r;
  } finally { clearTimeout(z); }
}
// Strona i moduły muszą dojść w komplecie: gdy czegoś brakuje (słaby zasięg), instalacja się nie udaje, w pamięci zostaje
// poprzednia wersja, a przeglądarka spróbuje jeszcze raz, już tylko o to, czego brakuje. Reszta plików (dobierz) nie wstrzymuje instalacji.
async function install() {
  const page = await get('./'), html = await page.clone().text();
  if (!mine(html)) throw new Error('strona z innej wersji niż ' + V);
  // Telefon, który otwiera Szlif z jednego pliku (ui/start.js, znak „razem” zostawia ui/app.js), nie potrzebuje już osobno modułów, z których ten plik powstał (lista P w index.html)
  const c = await caches.open(CACHE), wStarcie = await c.match('./razem') ? ['ui/app', ...(html.match(/const P='([^']+)'/) || ['', ''])[1].split(' ')].map(f => f + '.js') : [], mods = MODS.filter(f => !wStarcie.includes(f));
  const d = await caches.open(W_DRODZE), kolej = mods.map(f => f + '?v=' + V);
  await Promise.all((await d.keys()).filter(k => new URL(k.url).search !== '?v=' + V).map(k => d.delete(k)));
  await Promise.all([1, 2, 3, 4, 5, 6, 7, 8].map(async () => { // po osiem naraz: przy słabej sieci coś dochodzi do końca, zamiast wszystkiego po trochu
    for (let u; (u = kolej.shift());) if (!await d.match(u)) await d.put(u, await get(u));
  }));
  // Czego pamięć nie oddała, choć już doszło, idzie jeszcze raz z sieci. Inaczej instalacja stawałaby tu za każdym razem: WebKit potrafi po nieudanej próbie zgubić prawie wszystkie pliki z W_DRODZE
  await Promise.all(mods.map(async f => { const u = f + '?v=' + V; await c.put(u, await d.match(u) || await get(u)); }));
  // baza sprzed 1.66.0 ma inny układ: kto ją ma, dostaje nową razem z kodem, bo inaczej po aktualizacji bez zasięgu zostałby bez żadnej
  if (await c.match('produkty.txt', { ignoreSearch: true }) && !await c.match('baza.txt', { ignoreSearch: true })) {
    const u = 'baza.txt?v=' + (await (await c.match('ui/start.js?v=' + V)).text()).match(/DBV='([^']+)'/)[1]; await c.put(u, await get(u));
  }
  const teraz = await c.match('./'), byla = teraz ? numer(await teraz.text()) : '';
  if (byla && byla !== V) await c.put('./poprzednia', new Response(byla)); // jej moduły zostają do następnej wersji (activate)
  await c.put('./', page);
  await caches.delete(W_DRODZE);
}
/* Duża baza produktów, fonty, ikony i czytnik kodów: po kolei, w tle, na prośbę strony, która właśnie dostała odpowiedź z sieci (ui/app.js, „dobierz”).
   Co nie doszło, dochodzi następnym razem. Dzięki temu po aktualizacji baza jest w telefonie, zanim ktoś straci zasięg. */
let dobieram = null;
const dobierz = baza => dobieram ??= (async () => {
  await caches.delete(POPRZEDNIA); // prosi o to strona najnowszej wersji, więc odłożony komplet nie jest już potrzebny
  const c = await caches.open(CACHE);
  if (baza && new URL(baza).pathname === BAZA + 'baza.txt' && !await c.match(baza)) await zapiszNowy(baza, await get(baza, {}));
  for (const u of REST) if (!await c.match(u)) try { await c.put(u, await get(u, {})); } catch (e) { if (!e.kod) throw e; } // pliku nie ma na serwerze: następny. Nie ma sieci: koniec, do następnego razu
})().catch(() => {}).finally(() => { dobieram = null; });
self.addEventListener('message', e => { if (e.data && e.data.typ === 'dobierz') e.waitUntil(dobierz(String(e.data.baza || ''))); });
// plik z numerem w adresie: najpierw nowy, dopiero potem znika poprzedni
async function zapiszNowy(adres, r) {
  const c = await caches.open(CACHE), n = new URL(adres, self.location); await c.put(n.href, r);
  if (!kod(n.pathname)) await Promise.all((await c.keys()).filter(k => { const u = new URL(k.url); return u.pathname === n.pathname && u.search !== n.search; }).map(k => c.delete(k)));
}
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(install()); });

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== W_DRODZE && k !== POPRZEDNIA && !k.startsWith('szlif-en')).map(k => caches.delete(k))))
    // fonty ładowane kiedyś z Google (do 1.12.0) nie są już potrzebne
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /fonts\.(googleapis|gstatic)\.com/.test(k.url)).map(k => c.delete(k)))))
    // ceny z gazetek i biblioteka do makra na własnym kluczu (do 1.47.0), baza w starym układzie (do 1.65.0)
    .then(() => caches.open(CACHE)).then(c => c.keys().then(ks => Promise.all(ks.filter(k => /\/(promocje\.json|produkty\.txt|vendor\/anthropic-sdk\.js)$/.test(new URL(k.url).pathname)).map(k => c.delete(k)))))
    // moduły z wersji starszych niż poprzednia, także te, których już nie ma
    .then(() => caches.open(CACHE)).then(async c => {
      const p = await c.match('./poprzednia'), byla = p ? await p.text() : '';
      await Promise.all((await c.keys()).filter(k => {
        const u = new URL(k.url); return /\/(core|ui|platform)\/[^/]+\.js$/.test(u.pathname) && u.search !== '?v=' + V && u.search !== '?v=' + byla;
      }).map(k => c.delete(k)));
    })
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('openfoodfacts.org')) return; // baza produktów zawsze z sieci
  if (url.origin === location.origin && url.searchParams.has('u')) return; // pytanie o numer wersji: prosto do serwera

  // pliki z numerem wersji w adresie (baza.txt?v=...) się nie zmieniają: z pamięci, bez pobierania w tle;
  // po zmianie numeru stara wersja wylatuje z pamięci
  if (req.mode !== 'navigate' && url.origin === location.origin && url.searchParams.has('v')) {
    if (kod(url.pathname) && starsza(url.searchParams.get('v'))) { e.respondWith(caches.match(req).then(hit => hit || Response.error())); return; }
    // duża baza po aktualizacji: póki nowa nie dojdzie, od razu działa poprzednia, zamiast żadnej
    if (url.pathname === BAZA + 'baza.txt') {
      const nowa = caches.match(req).then(hit => hit || caches.match(req, { ignoreSearch: true }).then(stara => {
        if (stara) { const w = dobierz(req.url); try { e.waitUntil(w); } catch (x) {} }
        return stara || zSieci();
      }));
      e.respondWith(nowa); return;
    }
    e.respondWith(caches.match(req).then(hit => hit || zSieci()));
    return;
    function zSieci() {
      return fetch(req).then(res => {
        if (res.ok) { const zapis = zapiszNowy(req.url, res.clone()).catch(() => {}); try { e.waitUntil(zapis); } catch (x) {} } // duże pliki czytnika paragonów: worker nie może zasnąć przed końcem zapisu
        return res;
      });
    }
  }

  // en/ to osobna, angielska wersja, a lot/ osobna gra, obie z własnym service workerem: ich strony nigdy nie idą z tej pamięci
  const app = url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname) && !/\/(en|lot)\/(index\.html)?$/.test(url.pathname);
  if (app) {
    e.respondWith(caches.match('./').then(hit => hit || fetch(req.url, { cache: 'no-cache' }).then(res => {
      // do pamięci tylko strona z tej wersji; nowszą odkłada nowy service worker razem z jej modułami
      if (res.ok) { const a = res.clone(), b = res.clone(); a.text().then(t => mine(t) && caches.open(CACHE).then(c => c.put('./', b))).catch(() => {}); }
      return res;
    })));
    return;
  }
  if (req.mode === 'navigate') { // inne strony (polityka, zdjęcia z repozytorium): z sieci, a bez niej albo przy wolnym łączu z pamięci
    const fresh = fetch(req.url, { cache: 'no-cache' });
    const slow = new Promise((_, reject) => setTimeout(reject, 2500));
    e.respondWith(Promise.race([fresh, slow]).catch(() => caches.match(url.pathname).then(hit => hit || fresh)));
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
