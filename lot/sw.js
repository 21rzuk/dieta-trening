/* Gra działa bez internetu: cała strona leży w IndexedDB, a nie w Cache,
   bo service worker aplikacji z katalogu wyżej kasuje cudze pamięci podręczne z tej samej domeny.
   Najpierw kopia z telefonu, nowsza wersja pobiera się w tle na następne otwarcie. */
const ZNAK = 'Dźwig nad miastem', URL_GRY = new URL('./', self.location).href;
const db = () => new Promise((ok, no) => {
  const r = indexedDB.open('dzwig-pliki', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('p');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const wez = async () => { const d = await db(); return new Promise((ok, no) => { const r = d.transaction('p').objectStore('p').get('gra'); r.onsuccess = () => { d.close(); ok(r.result); }; r.onerror = () => { d.close(); no(r.error); }; }); };
const zapisz = async html => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('p', 'readwrite'); t.objectStore('p').put(html, 'gra'); t.oncomplete = () => { d.close(); ok(); }; t.onerror = t.onabort = () => { d.close(); no(t.error); }; }); };
async function pobierz() {
  const r = await fetch(URL_GRY, { cache: 'no-cache' }), html = await r.text();
  if (!r.ok || !html.includes(ZNAK) || !html.trimEnd().endsWith('</html>')) throw new Error('to nie jest cała gra');
  await zapisz(html); return html;
}
const strona = html => new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(pobierz()); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const nowa = pobierz().catch(() => null);
  e.waitUntil(nowa);
  e.respondWith(wez().catch(() => null).then(async h => { h = h || await nowa; return h ? strona(h) : fetch(e.request); }));
});
