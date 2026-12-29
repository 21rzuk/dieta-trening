// Test: propozycja pierwszego ciężaru w ćwiczeniu bez historii (core/pierwszy.js). Wymyślone dane. Bez przeglądarki. node tests/pierwszy.js
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
(async () => {
const CORE = path.join(__dirname, '..', 'core'), V = (fs.readFileSync(path.join(CORE, 'trening.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1];
const imp = f => import(pathToFileURL(path.join(CORE, f)).href + (V ? '?v=' + V : ''));
const [Tr, Ut, St, P, C] = await Promise.all([imp('trening.js'), imp('util.js'), imp('state.js'), imp('pierwszy.js'), imp('cwiczenia.js')]);
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const LA = 'Wyciskanie sztangi na ławce', SK = 'Wyciskanie hantli na skosie', OH = 'Wyciskanie żołnierskie (OHP)', WI = 'Wiosłowanie hantlem', PR = 'Przysiad ze sztangą', RD = 'Martwy ciąg rumuński', PO = 'Podciąganie na drążku';
// L: [ile dni temu, ćwiczenie, kg, powtórzenia, dopisane z planu]; a: ćwiczenia w trwającym treningu
const stan = (L, a, waga) => { const W = {}; L.forEach(([d, name, w, r, p], i) => { const t = Date.now() - d * 864e5; W['w' + i] = { id: 'w' + i, date: Ut.shift(Ut.today(), -d), start: t, end: t + 36e5, name: 'X', ex: [{ name, reps: '5-8', sets: [1, 2, 3].map(() => ({ w: String(w), r: String(r), done: true, ...(p ? { p: 1 } : {}) })) }] }; });
  if (a) W.t = { id: 't', date: Ut.today(), start: Date.now(), name: 'T', ex: a.map(([name, w, r, done = true]) => ({ name, reps: '5-8', sets: [{ w: String(w), r: String(r), done }] })) };
  St.setS({ settings: {}, days: waga ? { [Ut.today()]: { items: [], weight: waga } } : {}, foods: {}, routines: {}, favs: {}, workouts: W }); };
const g = P.pierwszy;
stan([]); ok(g(SK, '8-12') === 0, 'bez historii nie ma propozycji');
stan([[4, LA, 80, 6]]); const x = [g(SK, '8-12'), g(OH, '6-10'), g(WI, '8-12')]; ok(x[0] >= 17.5 && x[0] <= 25 && x[1] >= 35 && x[1] <= 50 && x[2] >= 15 && x[2] <= 27.5, 'ławka 80×6: skos hantlami, OHP i wiosłowanie hantlem ' + x.join(', ') + ' kg');
ok(g(PR, '5-8') === 0 && g(RD, '8-10') === 0, 'z ławki nie wychodzi nic na nogi');
ok(g(PO, '5-8') === 0 && g('Plank', '45-60 s') === 0 && g('Moje ćwiczenie', '8-12') === 0, 'masa ciała, czas i nieznana nazwa: bez propozycji');
ok(g(SK, '8-12') % 2.5 === 0 && g('Wznosy bokiem', '12-15') % 1 === 0 && g(SK, '12-15') <= g(SK, '5-8'), 'liczba z siatki ćwiczenia, a przy większej liczbie powtórzeń nie cięższa');
stan([[4, LA, 80, 6], [4, 'Wiosłowanie sztangą', 40, 8]]); ok(g(WI, '8-12') < x[2], 'najpierw ten sam ruch: wiosłowanie liczy się z wiosłowania, a nie z ławki');
stan([[4, LA, 20, 8]]); ok(g(OH, '6-10') === 20, 'sztangą nie mniej niż gryf');
stan([[200, LA, 80, 6]]); ok(g(SK, '8-12') === 0, 'wynik sprzed ponad 120 dni się nie liczy');
stan([[4, LA, 80, 6, 1]]); ok(g(SK, '8-12') === 0, 'seria tylko dopisana z planu to nie dowód siły');
stan([], [[LA, 60, 8]]); ok(g(SK, '8-12') > 0, 'pierwszy trening w życiu: po ławce jest już propozycja na skos (' + g(SK, '8-12') + ' kg)'); stan([], [[LA, 60, 8, false]]); ok(g(SK, '8-12') === 0, 'ale dopiero po ptaszku');
stan([[4, PO, 10, 6]], null, 80); ok(g('Ściąganie drążka wyciągu', '8-12') > 30, 'podciąganie z dociążeniem liczy się razem z masą ciała'); stan([[4, PO, 10, 6]]); ok(g('Ściąganie drążka wyciągu', '8-12') === 0, 'a bez wagi ciała wcale');
ok(!C.CW.concat(Tr.EXLIB).filter(n => Tr.noKg(n, '') && !P.miejsce(n)).some(n => !/Allahy|Szrugsy|Odwodzenie|Przywodzenie|Landmine|Drążek z pomocą|Poręcze z pomocą|Prostowanie grzbietu|Brzuszki na maszynie|Pallof press|Skręty tułowia/.test(n)), 'każde ćwiczenie z ciężarem ma przelicznik: ' + C.CW.filter(n => Tr.noKg(n, '') && !P.miejsce(n)).join(', '));
// małe ćwiczenia i maszyny nie ustawiają sztangi: przelicznik jest zaniżony, więc dzielenie przez niego dawało np. przysiad 160 kg ze wspięć 80 kg
const stanW = L => stan(L.map(([n, w, r]) => [3, n, w, r])), SZ = [LA, OH, PR, 'Martwy ciąg', RD, 'Wiosłowanie sztangą', 'Wyciskanie sztangi na skosie'];
for (const L of [[['Wspięcia na palce stojąc', 80, 15]], [['Wznosy bokiem', 10, 15]], [['Uginanie nóg leżąc', 40, 12]], [['Face pull', 25, 15]], [['Hip thrust', 100, 10]], [['Przysiad bułgarski', 16, 10]], [['Wypychanie na suwnicy', 160, 10], ['Prostowanie nóg', 50, 12], ['Uginanie nóg leżąc', 40, 12], ['Wspięcia na palce stojąc', 80, 15]], [['Wyciskanie na maszynie', 50, 10], ['Wznosy bokiem', 10, 15], ['Rozpiętki na maszynie', 50, 12]], [['Ściąganie drążka wyciągu', 55, 10], ['Face pull', 25, 15], ['Uginanie ramion z hantlami', 12, 10]]]) {
  stanW(L); const j = SZ.map(n => g(n, '5-8')); ok(j.every(x => !x), 'sztanga bez propozycji, gdy w historii jest tylko: ' + L.map(x => x[0]).join(', ') + ' (' + j.join(', ') + ')'); }
stanW([[RD, 100, 8]]); ok(g(PR, '5-8') >= 80 && g(PR, '5-8') <= 100 && g('Martwy ciąg', '3-5') <= 130, 'z rumuńskiego 100×8: przysiad ' + g(PR, '5-8') + ', martwy ciąg ' + g('Martwy ciąg', '3-5') + ' kg');
// wersja angielska ma liczyć tak samo: tools/en.js tłumaczy pojedyncze litery, a kody ruchu w tabeli to nie słowa
{ const E = path.join(__dirname, '..', 'en', 'core'), Ve = (fs.readFileSync(path.join(E, 'trening.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1], im = f => import(pathToFileURL(path.join(E, f)).href + (Ve ? '?v=' + Ve : '')), [Pe, Se, Ce, Te] = await Promise.all([im('pierwszy.js'), im('state.js'), im('cwiczenia.js'), im('trening.js')]), en = n => Ce.CW[C.CW.indexOf(n)] || n, inne = [];
  for (const L of [[LA, 80, 6], [PR, 100, 6], [RD, 100, 8], ['Wypychanie na suwnicy', 160, 10], ['Ściąganie drążka wyciągu', 55, 10]]) { stanW([L]); const pl = C.CW.map(n => g(n, '8-12')); stanW([[en(L[0]), L[1], L[2]]]); Se.setS(St.S); C.CW.forEach((n, i) => { if (!Ce.CW[i] || Te.stepDef(Ce.CW[i]) !== Tr.stepDef(n)) return; /* en/ stoi od 1.48: nowych ćwiczeń nie zna, a kilka ćwiczeń ma od 1.51.1 drobniejszy krok */ const e = Pe.pierwszy(en(n), '8-12'); if (e !== pl[i]) inne.push(L[0] + ' → ' + en(n) + ': ' + e + ' zamiast ' + pl[i]); }); }
  ok(en(LA) !== LA && !inne.length, 'po angielsku wychodzą te same liczby ' + inne.slice(0, 3).join('; ')); }
// ktoś, kto pasuje do przeliczników co do kilograma: propozycja nigdy nie jest za ciężka, a na większych ciężarach nie jest też śmiesznie lekka
let zle = [], lekko = 0, n = 0, male = 0; const E = C.CW.filter(n => Tr.noKg(n, '') && P.miejsce(n));
for (const a of E) for (const b of E) for (const s of [50, 100, 160]) { if (a === b) continue; const ka = P.miejsce(a), kb = P.miejsce(b), r = 8; stan([[3, a, Math.round(ka.k * s / (1 + r / 30) * 100) / 100, r]]); const q = g(b, '8-12'); if (!q) continue;
  if (ka.duze < kb.duze) { male++; continue; }
  const ma = kb.k * s / (1 + 10 / 30), st = Tr.stepFor(b), gryf = Tr.BAR.test(b) && !Tr.NOBAR.test(b); n++; if (q > ma + .01 && q > st && !(gryf && q === 20)) zle.push([a, b, s, q, ma]); if (ma > 30 && q < ma * (ka.ruch === kb.ruch ? .8 : .7) - 1e-6) lekko++; }
ok(!male, 'z mniejszego ćwiczenia nigdy nie ma propozycji dla większego'); ok(n > 1500 && !zle.length, n + ' par ćwiczeń: propozycja nigdy ponad wyliczony ciężar ' + JSON.stringify(zle.slice(0, 2))); ok(lekko / n < .02, 'a powyżej 30 kg rzadko lżejsza o więcej niż 20% (' + (100 * lekko / n).toFixed(1) + '%)');
console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });
