// Test: przerwa i krok ciężaru uczą się z trzech treningów (core/nauka.js), a po Cofnij zostają w spokoju. Wymyślone dane i losowe osoby.
// Bez przeglądarki. node tests/nauka.js
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
(async () => {
const CORE = path.join(__dirname, '..', 'core'), V = (fs.readFileSync(path.join(CORE, 'trening.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1];
const imp = f => import(pathToFileURL(path.join(CORE, f)).href + (V ? '?v=' + V : ''));
const [Tr, Ut, St, Na] = await Promise.all([imp('trening.js'), imp('util.js'), imp('state.js'), imp('nauka.js')]);
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const BENCH = 'Wyciskanie sztangi na ławce', FACE = 'Face pull', CURL = 'Uginanie ramion z hantlami', ROW = 'Ściąganie drążka wyciągu', DAY = 864e5, T0 = Date.now() - 200 * DAY;
let id = 0; const reset = s => { id = 0; St.setS({ settings: { rest: 90, restM: 150, ...(s || {}) }, days: {}, foods: {}, routines: {}, favs: {}, workouts: {} }); };
// trening nr n: ćwiczenia [{name, w, r, odp: [sekundy odpoczynku], reps, tw, tr, p}]
const trening = (exs, o = {}) => { let t = T0 + (++id) * 3 * DAY; const start = t, ex = exs.map(x => ({ name: x.name, reps: x.reps || '8-12', ...(x.tw != null ? { tw: x.tw, tr: x.tr, why: 'ciezar' } : {}),
    sets: [0, ...x.odp].map(od => { t += (od + 15 + 3 * x.r) * 1000; return { w: String(x.w), r: String(x.r), done: true, ...(x.p ? { p: 1 } : { t }) }; }) }));
  const w = { id: 'w' + id, date: Ut.iso ? Ut.iso(new Date(t)) : new Date(t).toISOString().slice(0, 10), start, end: t + 6e4, name: 'Test', ex, ...o }; St.S.workouts[w.id] = w; return w; };
const uczN = (k, f) => { let L = []; for (let i = 0; i < k; i++) L = Na.ucz(trening(f(i))); return L; };
const P = n => Tr.restFor(n), K = n => Tr.stepFor(n);

// 1. przerwa
const face = odp => () => [{ name: FACE, w: 15, r: 12, odp }];
reset(); ok(!uczN(2, face([150, 155, 148])).length && P(FACE) === 90, 'dwa treningi to za mało: przerwa dalej 1:30');
let L = Na.ucz(trening(face([150, 155, 148])())); ok(L.length === 1 && L[0].co === 'p' && L[0].z === 90 && L[0].na === 150 && P(FACE) === 150, 'trzy treningi po ok. 2:30 odpoczynku: przerwa 1:30 → 2:30');
ok(!uczN(6, face([155, 160, 152])).length && P(FACE) === 150, 'potem kilka sekund różnicy nic już nie zmienia');
reset(); ok(!uczN(5, face([108, 103, 106])).length, 'start kilkanaście sekund po dzwonku: bez zmian');
reset(); L = uczN(3, face([50, 55, 52])); ok(L[0].na === 45, 'pomijane przerwy: krócej, do 0:45'); reset(); L = uczN(3, face([32, 35, 33])); ok(L[0].na === 45, 'ale nigdy poniżej 0:45');
reset(); L = uczN(3, () => [{ name: BENCH, w: 80, r: 6, odp: [40, 45, 50] }]); ok(L[0].na === 90, 'ciężkie ćwiczenie: nie krócej niż 1:30');
reset(); L = uczN(3, () => [{ name: BENCH, w: 80, r: 6, odp: [420, 430, 440] }]); ok(L[0].na === 300, 'i nie dłużej niż 5:00');
reset(); ok(!Na.ucz(trening([...Array(6)].map(() => face([200, 210, 190])()[0]))).length, 'wiele serii jednego dnia to dalej jeden trening');
reset(); let i = 0; ok(!uczN(3, () => [{ name: FACE, w: 15, r: 12, odp: [[160, 170], [80, 85], [160, 150]][i++] }]).length, 'treningi mówią co innego: bez zmian');
reset(); ok(!uczN(4, face([2, 1, 3])).length, 'serie odhaczone hurtem na koniec nie są przerwą'); reset(); ok(!uczN(4, () => [{ name: FACE, w: 15, r: 12, odp: [200, 200], p: 1 }]).length, 'serie dopisane z planu też nie');
{ reset(); for (let j = 0; j < 4; j++) { const w = trening([{ name: FACE, w: 15, r: 12, odp: [200, 200, 200] }, { name: CURL, w: 10, r: 10, odp: [200, 200, 200] }]); w.ex[1].sets.forEach((s, q) => { s.t = w.ex[0].sets[q].t + 60e3; }); L = Na.ucz(w); } ok(!L.length && P(FACE) === 90, 'superseria: czas z drugim ćwiczeniem w środku nie liczy się jako przerwa'); }
// własna przerwa ze starszej wersji: punkt wyjścia, a nie do skasowania
reset({ rx: { 'face pull': 180 } }); ok(!uczN(4, face([185, 190, 180])).length && P(FACE) === 180, 'przerwa ustawiona kiedyś ręcznie zostaje');
// Cofnij
reset(); L = uczN(3, face([150, 155, 148])); Na.cofnijNauke(L); ok(P(FACE) === 90 && !St.S.settings.rx['face pull'], 'Cofnij: znowu 1:30'); ok(!uczN(10, face([150, 155, 148])).length && P(FACE) === 90, 'i Szlif więcej jej nie rusza');

// 2. krok ciężaru
const curl = (w, x) => ({ name: CURL, w, r: 10, odp: [90, 90], ...(x || {}) });
reset(); L = []; for (const w of [12, 12, 14]) L = Na.ucz(trening([curl(w)])); ok(L.length === 1 && L[0].co === 'k' && L[0].z === 2.5 && L[0].na === 2 && K(CURL) === 2, 'hantle 12, 12, 14 kg: krok 2,5 → 2 kg');
reset(); L = []; for (const w of [10, 12, 10]) L = Na.ucz(trening([curl(w)])); ok(!L.length, 'jeden nietypowy ciężar to za mało');
reset(); L = []; for (const w of [60, 61.25, 61.25]) L = Na.ucz(trening([{ name: BENCH, w, r: 6, odp: [150, 150], reps: '5-8' }])); ok(L[0].na === 1.25, 'ława 61,25 kg: krok 1,25 kg');
reset(); L = []; for (const w of [13.6, 13.6, 15.9]) L = Na.ucz(trening([curl(w)])); ok(!L.length, 'hantle w funtach nie pasują do żadnej siatki: bez zmian');
reset(); L = []; for (const [w, tw] of [[50, null], [55, 52.5], [55, 55], [55, 55], [60, 57.5]]) L = Na.ucz(trening([{ name: ROW, w, r: 10, odp: [90, 90], ...(tw ? { tw, tr: 8 } : {}) }]));
ok(L.length === 1 && L[0].na === 5, 'wyciąg co 5 kg: dwa razy 5 kg wyżej zamiast 2,5, więc krok 5 kg');
reset(); L = []; for (let j = 0; j < 3; j++) L = Na.ucz(trening([{ name: ROW, w: 55, r: 12, odp: [90, 90], tw: 57.5, tr: 8 }])); ok(L.length === 1 && L[0].na === 5, 'trzy razy komplet przy 55 kg zamiast proponowanych 57,5: następny krok, który pasuje do 55 kg');
reset(); L = []; for (let j = 0; j < 4; j++) L = Na.ucz(trening([{ name: ROW, w: 55, r: 9, odp: [90, 90], tw: 57.5, tr: 8 }])); ok(!L.length, 'a gdy brakuje powtórzeń, to nie stos, tylko siła: bez zmian');
reset(); L = []; for (const w of [12, 12, 14]) L = Na.ucz(trening([curl(w)])); Na.cofnijNauke(L); ok(K(CURL) === 2.5 && !St.S.settings.stp[Ut.nz(CURL)], 'Cofnij krok: znowu 2,5 kg'); L = []; for (const w of [12, 14, 14, 16]) L.push(...Na.ucz(trening([curl(w)]))); ok(!L.length, 'i zostaje');
reset(); L = []; for (let j = 0; j < 4; j++) L = Na.ucz(trening([{ name: 'Podciąganie na drążku', w: 0, r: 8, odp: [150, 150] }])); ok(!L.length, 'bez ciężaru nie ma kroku');

// 3. losowe osoby: po 60 treningów każda; licznik nie ucieka i trafia w to, ile ktoś naprawdę odpoczywa
let los = 11; const R = () => (los = (los * 48271) % 2147483647) / 2147483647, N = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.2832 * R());
let zm = 0, blad = 0, uciekl = 0, n = 0;
for (let k = 0; k < 400; k++) { reset(); const chce = 60 + R() * 200; let z = 0; for (let j = 0; j < 60; j++) z += Na.ucz(trening([{ name: FACE, w: 15, r: 12, odp: [1, 2, 3].map(() => Math.max(25, chce * (1 + N() * .2))) }])).length; n++; zm += z; if (Math.abs(P(FACE) - chce) > chce * .34 + 8) blad++; }
ok(blad / n < .03, `400 osób z własnym tempem (±20%): licznik mija się z nim o ponad jedną trzecią u ${(100 * blad / n).toFixed(1)}%`); ok(zm / n < 2.2, `zmian na osobę w 60 treningach: ${(zm / n).toFixed(2)}`);
for (let k = 0; k < 400; k++) { reset(); for (let j = 0; j < 60; j++) Na.ucz(trening([{ name: FACE, w: 15, r: 12, odp: [1, 2, 3].map(() => Math.max(25, P(FACE) + 5 + N() * 15)) }])); if (P(FACE) !== 90) uciekl++; }
ok(uciekl / 400 < .05, `400 osób, które czekają na dzwonek i startują po ok. 20 s (±15 s): licznik ruszył się u ${(uciekl / 4).toFixed(1)}%`);
console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });
