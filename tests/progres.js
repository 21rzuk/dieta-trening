// Test silnika progresu (sessions, adv, nextT, plan12) i podpowiedzi rozgrzewki na wymyślonych danych.
// Bez przeglądarki: moduły rdzenia (core/) działają w Node, zegar jest podstawiony.
// node tests/progres.js
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
// Silnik jest w core/trening.js (bez DOM). Zegar podstawiony przez globalny Date; stan S przez setS z core/state.js.
// Importy z tym samym ?v= co w modułach, żeby test i silnik widziały ten sam stan.
let NOW = 0;
class FD extends Date { constructor(...a) { a.length ? super(...a) : super(NOW); } static now() { return NOW; } }
globalThis.Date = FD;
(async () => {
const CORE = path.join(__dirname, '..', 'core'), V = (fs.readFileSync(path.join(CORE, 'trening.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1];
const imp = f => import(pathToFileURL(path.join(CORE, f)).href + (V ? '?v=' + V : ''));
const [Tr, Ut, St] = await Promise.all([imp('trening.js'), imp('util.js'), imp('state.js')]);
const A = { ...Tr, ...Ut };
const ctx = { get S() { return St.S; }, set S(v) { St.setS(v); } };

let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const nb = s => String(s).replace(/\u00a0/g, ' ');
const day0 = new Date(2027, 0, 4, 17, 0); // poniedziałek
const D = n => { const d = new Date(day0); d.setDate(d.getDate() + n); return d; };
const key = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
let id = 0;
// trening z jednym ćwiczeniem: sets to [ciężar, powtórzenia]; tgt to zadany cel {tw, tr, why}
const W = (n, name, sets, tgt, imp) => { const d = D(n); return { id: 'w' + (++id), date: key(d), start: +d, end: +d + 36e5, name: 'Test', ...(imp ? { imp: 1 } : {}),
  ex: [{ name, sets: sets.map(([w, r]) => ({ w: w ? A.kg(w) : '', r: String(r), done: true })), ...(tgt || {}) }] }; };
const reset = (ws, extra) => { ctx.S = { settings: {}, days: {}, foods: {}, routines: {}, favs: {}, workouts: {}, ...(extra || {}) }; for (const w of ws) ctx.S.workouts[w.id] = w; NOW = +day0; };
const T = (name, reps) => { const { lo, hi } = A.range(reps); const t = A.nextT(name, lo, hi); return t && { w: t.w, r: t.r, why: t.why }; };
const eq = (t, w, r, why) => !!t && t.w === w && t.r === r && t.why === why;
const show = t => t ? `${A.kg(t.w)}×${t.r} ${t.why}` : 'brak';

const BENCH = 'Wyciskanie sztangi na ławce', ROW = 'Wiosłowanie hantlem', PULL = 'Podciąganie na drążku';
const four = (w, r) => [[w, r], [w, r], [w, r], [w, r]];

// 1. podwójna progresja (ćwiczenie pomocnicze): +1 powtórzenie, a na górze zakresu +2,5 kg i dół zakresu
reset([W(-7, ROW, four(30, 10))]); let t = T(ROW, '8-12');
ok(eq(t, 30, 11, 'powt'), 'podwójna progresja: 30×10 → 30×11 (' + show(t) + ')');
reset([W(-7, ROW, four(30, 12))]); t = T(ROW, '8-12');
ok(eq(t, 32.5, 8, 'ciezar'), 'komplet powtórzeń: 30×12 → 32,5×8 (' + show(t) + ')');
// 1b. poniżej zakresu: tuż poniżej +1 powtórzenie, daleko poniżej ciężar przeliczony na dół zakresu
reset([W(-7, ROW, four(30, 7))]); t = T(ROW, '8-12');
ok(eq(t, 30, 8, 'powt'), 'tuż poniżej zakresu: 30×7 → 30×8 (' + show(t) + ')');
reset([W(-7, ROW, four(30, 4))]); t = T(ROW, '8-12');
ok(eq(t, 25, 8, 'zakres'), 'daleko poniżej zakresu: 30×4 → 25×8, ten sam szacowany maks (' + show(t) + ')');
// 1c. własny krok ciężaru dla ćwiczenia (settings.stp), np. wyciąg z płytkami co 5 kg
const CAB = 'Prostowanie ramion na wyciągu', c12 = [[25, 12], [25, 12], [25, 12]];
reset([W(-7, CAB, c12)]); t = T(CAB, '10-12');
ok(eq(t, 26.25, 10, 'ciezar'), 'wyciąg domyślnie co 1,25 kg: 25×12 → 26,25×10 (' + show(t) + ')');
reset([W(-7, CAB, c12)], { settings: { stp: { [A.nz(CAB)]: 5 } } }); t = T(CAB, '10-12');
ok(eq(t, 30, 10, 'ciezar'), 'własny krok 5 kg: 25×12 → 30×10 (' + show(t) + ')');
// 2. odbudowa w głównym ćwiczeniu: rekord 120×5 sprzed 3 miesięcy, teraz 100×6
reset([W(-90, BENCH, four(120, 5), null, 1), W(-7, BENCH, four(100, 6))]); t = T(BENCH, '5-8');
ok(eq(t, 102.5, 6, 'odbudowa'), 'odbudowa formy: 100×6 przy rekordzie 120×5 → 102,5×6 (' + show(t) + ')');
// 3. cel niezrobiony → ten sam cel
const old = W(-90, BENCH, four(120, 5), null, 1);
reset([old, W(-14, BENCH, four(100, 6)), W(-7, BENCH, [[102.5, 6], [102.5, 6], [102.5, 5], [102.5, 5]], { tw: 102.5, tr: 6, why: 'odbudowa' })]); t = T(BENCH, '5-8');
ok(eq(t, 102.5, 6, 'znowu'), 'cel niezrobiony: następnym razem ten sam (' + show(t) + ')');
// 4. dwa razy z rzędu bez celu → lżejszy tydzień (90%)
const m1 = W(-14, BENCH, four(102.5, 5), { tw: 102.5, tr: 6, why: 'odbudowa' }), m2 = W(-7, BENCH, four(102.5, 5), { tw: 102.5, tr: 6, why: 'znowu' });
reset([old, W(-21, BENCH, four(100, 6)), m1, m2]); t = T(BENCH, '5-8');
ok(eq(t, 90, 5, 'lzej'), 'dwa razy bez celu: lżejszy tydzień 90×5 (' + show(t) + ')');
// 5. po lżejszym tygodniu powrót do ciężaru sprzed niego, a lżejszy trening nie liczy się jako porażka
const lz = W(0, BENCH, four(90, 5), { tw: 90, tr: 5, why: 'lzej' });
reset([old, W(-21, BENCH, four(100, 6)), m1, m2, lz]); NOW = +D(7); t = T(BENCH, '5-8');
ok(eq(t, 102.5, 5, 'powrot'), 'po lżejszym tygodniu powrót do 102,5 kg (' + show(t) + ')');
// 5b. „Zabrakło sił” przy lżejszym: ten sam lżejszy cel, a nie od razu dawny ciężar
reset([old, W(-21, BENCH, four(100, 6)), m1, m2, { ...W(0, BENCH, [[90, 5], [90, 5]], { tw: 90, tr: 5, why: 'lzej' }), nie: [{ name: BENCH, sets: [{ w: '90', r: '5' }], zs: 1 }] }]); NOW = +D(7); t = T(BENCH, '5-8');
ok(eq(t, 90, 5, 'znowu'), 'zabrakło sił na lżejszym: jeszcze raz to samo (' + show(t) + ')');
// 5c. lżejszy tydzień zrobiony w mniejszej liczbie powtórzeń: jeszcze raz ten sam lżejszy cel; kto sam wziął mniej kg i zrobił powtórzenia, wraca jak zwykle
reset([old, W(-21, BENCH, four(100, 6)), m1, m2, W(0, BENCH, four(90, 3), { tw: 90, tr: 5, why: 'lzej' })]); NOW = +D(7); t = T(BENCH, '5-8');
ok(eq(t, 90, 5, 'znowu'), 'na lżejszym wyszło 90×3 zamiast 90×5: jeszcze raz 90×5, a nie 102,5 (' + show(t) + ')');
reset([old, W(-21, BENCH, four(100, 6)), m1, m2, W(0, BENCH, four(85, 5), { tw: 90, tr: 5, why: 'lzej' })]); NOW = +D(7); t = T(BENCH, '5-8');
ok(eq(t, 102.5, 5, 'powrot'), 'na lżejszym z wyboru 85×5: powrót jak zwykle (' + show(t) + ')');
// a gdy powtórzony lżejszy cel wyszedł: powrót jak po lżejszym tygodniu, o krok niżej, a nie po jednym powtórzeniu od 90 kg, bo tak dawny ciężar wracał dopiero po 10 treningach
{ const lzZs = { ...W(0, BENCH, [[90, 5], [90, 5]], { tw: 90, tr: 5, why: 'lzej' }), nie: [{ name: BENCH, sets: [{ w: '90', r: '5' }], zs: 1 }] }, lzR = W(0, BENCH, four(90, 3), { tw: 90, tr: 5, why: 'lzej' });
  for (const [co, l] of [['„Zabrakło sił”', lzZs], ['za mało powtórzeń', lzR]]) {
    const po = (n, r, ...w) => { reset([old, W(-21, BENCH, four(100, 6)), m1, m2, l, ...w, W(n - 7, BENCH, four(90, r), { tw: 90, tr: 5, why: 'znowu' })]); NOW = +D(n); return T(BENCH, '5-8'); };
    t = po(14, 5); ok(eq(t, 100, 5, 'powrot'), co + ', powtórzony lżejszy cel wyszedł: powrót (' + show(t) + ')');
    t = po(14, 3); ok(eq(t, 90, 5, 'znowu'), co + ', powtórzony lżejszy cel nie wyszedł: jeszcze raz to samo (' + show(t) + ')');
    t = po(21, 5, W(7, BENCH, four(90, 4), { tw: 90, tr: 5, why: 'znowu' })); ok(eq(t, 100, 5, 'powrot'), co + ', wyszedł za trzecim razem: powrót (' + show(t) + ')'); } }
{ const l1 = W(-28, BENCH, four(90, 5), { tw: 90, tr: 5, why: 'lzej' }); reset([old, W(-35, BENCH, four(100, 6)), l1, m1, m2, W(0, BENCH, four(102.5, 5), { tw: 90, tr: 5, why: 'lzej' })]); NOW = +D(7); t = T(BENCH, '5-8');
  ok(eq(t, 102.5, 6, 'powt'), 'na lżejszym i tak zrobione 102,5×5: dalej od tego, a nie powrót do 100 (' + show(t) + ')'); }
// 6. przerwa dłuższa niż 6 tygodni → 90% ostatniego ciężaru
reset([W(-50, BENCH, four(100, 6))]); t = T(BENCH, '5-8');
ok(eq(t, 90, 5, 'przerwa'), 'po 7 tygodniach przerwy start od 90% (' + show(t) + ')');
// 7. podciąganie bez wpisanej wagi ciała, poniżej zakresu: +1 powtórzenie, bez skoku na dół zakresu
reset([W(-7, PULL, [[0, 4], [0, 4], [0, 4]])]); t = T(PULL, '6-10');
ok(eq(t, 0, 5, 'powt'), 'podciąganie 4 powt. przy zakresie 6–10 → 5 powt. (' + show(t) + ')');
// 8. "Licz rekord od dziś": dawny rekord nie ciągnie celów w górę
reset([W(-90, BENCH, four(120, 5), null, 1), W(-7, BENCH, four(100, 6))], { settings: { rf: { [A.nz(BENCH)]: key(D(-7)) } } }); t = T(BENCH, '5-8');
ok(eq(t, 100, 7, 'powt'), 'rekord liczony od nowa: zwykła progresja 100×7 (' + show(t) + ')');
// 9. treningi przepisane z notatek nie są porażką, nawet gdy wynik spadł
reset([W(-21, BENCH, four(110, 5), null, 1), W(-14, BENCH, four(100, 5), null, 1), W(-7, BENCH, four(95, 5), null, 1)]); t = T(BENCH, '5-8');
ok(!!t && t.why !== 'lzej', 'spadki w notatkach nie dają lżejszego tygodnia (' + show(t) + ')');
// 10. rozpiska ma 12 tygodni i zaczyna od celu na najbliższy trening
reset([W(-7, ROW, four(30, 10))]); const p12 = A.plan12(ROW, 8, 12);
ok(p12 && p12.out.length === 12 && p12.out[0].w === 30 && p12.out[0].r === 11 && p12.out[11].w > 30, 'rozpiska 12 tygodni rośnie od 30×11 (' + (p12 ? p12.out.map(o => A.kg(o.w) + '×' + o.r).join(' ') : 'brak') + ')');

// 11. bez spirali w dół: siła stoi w miejscu (szacowany maks 120 kg), cele za wysokie, 16 tygodni
{ const C = 120, log = [];
  reset([W(-90, BENCH, four(130, 5), null, 1), W(-7, BENCH, four(100, 6))]);
  for (let wk = 0; wk < 16; wk++) {
    NOW = +D(wk * 7); const tt = A.nextT(BENCH, 5, 8);
    const can = Math.floor(30 * (C / tt.w - 1)), done = Math.max(1, Math.min(tt.r, can));
    const w = W(wk * 7, BENCH, four(tt.w, done), { tw: tt.w, tr: tt.r, why: tt.why }); ctx.S.workouts[w.id] = w;
    log.push({ w: tt.w, r: tt.r, why: tt.why, done });
  }
  const minW = Math.min(...log.map(x => x.w)), light = log.filter(x => x.why === 'lzej').length, work = log.filter(x => x.why !== 'lzej');
  const use = work.reduce((a, x) => a + A.e1(x.w, x.done) / C, 0) / work.length; // ile możliwości wykorzystują treningi poza lżejszymi tygodniami
  const seq = log.map(x => `${A.kg(x.w)}×${x.r}${x.done < x.r ? '!' : ''}${x.why === 'lzej' ? 'L' : ''}`).join(' ');
  ok(minW >= 90 && light <= 5 && use >= 0.95, `zastój siły nie spycha ciężaru w dół: najmniej ${A.kg(minW)} kg, lżejsze tygodnie ${light} z 16, wykorzystanie ${use.toFixed(2)} (${seq})`);
}
// 12. postęp przy rosnącej sile: 1% tygodniowo, cele idą w górę i rzadko są chybione
{ let C = 120; const log = [];
  reset([W(-7, BENCH, four(100, 6))]);
  for (let wk = 0; wk < 12; wk++) {
    NOW = +D(wk * 7); const tt = A.nextT(BENCH, 5, 8);
    const can = Math.floor(30 * (C / tt.w - 1)), done = Math.max(1, Math.min(tt.r, can));
    const w = W(wk * 7, BENCH, four(tt.w, done), { tw: tt.w, tr: tt.r, why: tt.why }); ctx.S.workouts[w.id] = w;
    log.push({ w: tt.w, r: tt.r, done }); C *= 1.01;
  }
  const miss = log.filter(x => x.done < x.r).length, e = log.map(x => A.e1(x.w, x.done));
  ok(e[11] > e[0] && miss <= 3, `rosnąca siła: cele rosną (${A.kg(log[0].w)}×${log[0].r} → ${A.kg(log[11].w)}×${log[11].r}), chybione ${miss} z 12`);
}

// 12b. ciąża (prof.preg = 1): powtórzenia dalej rosną, ale ciężar nie rośnie sam; karmienie (2) nie zmienia progresji
{ const P = { settings: { prof: { preg: 1 } } };
  reset([W(-7, ROW, four(30, 10))], P); t = T(ROW, '8-12');
  ok(eq(t, 30, 11, 'powt'), 'ciąża: 30×10 → 30×11, powtórzenia rosną jak zwykle (' + show(t) + ')');
  reset([W(-7, ROW, four(30, 12))], P); t = T(ROW, '8-12');
  ok(eq(t, 30, 12, 'ciaza'), 'ciąża: komplet powtórzeń 30×12 → dalej 30×12 zamiast 32,5×8 (' + show(t) + ')');
  ok(/ciąży/.test(A.WHY.ciaza), 'ciąża: podpowiedź mówi, czemu ciężar stoi (' + A.WHY.ciaza + ')');
  reset([W(-90, BENCH, four(120, 5), null, 1), W(-7, BENCH, four(100, 6))], P); t = T(BENCH, '5-8');
  ok(eq(t, 100, 6, 'ciaza'), 'ciąża: bez odbudowy w górę przy dawnym rekordzie, 100×6 zostaje (' + show(t) + ')');
  reset([W(-14, BENCH, four(100, 6)), W(-7, BENCH, four(100, 6), { tw: 102.5, tr: 6, why: 'odbudowa' })], P); t = T(BENCH, '5-8');
  ok(eq(t, 100, 6, 'ciaza'), 'ciąża: niezrobiony wyższy cel nie wraca, zostaje zrobiony ciężar 100×6 (' + show(t) + ')');
  reset([W(-7, ROW, four(30, 12))], { settings: { prof: { preg: 2 } } }); t = T(ROW, '8-12');
  ok(eq(t, 32.5, 8, 'ciezar'), 'karmienie piersią: zwykła progresja 30×12 → 32,5×8 (' + show(t) + ')');
  reset([W(-7, ROW, four(30, 10))], P); const pc = A.plan12(ROW, 8, 12);
  ok(pc && pc.out.length === 12 && pc.out.every(o => o.w === 30) && pc.out[1].r === 12 && pc.out[11].r === 12, 'ciąża: rozpiska 12 tygodni bez wzrostu ciężaru (' + (pc ? pc.out.map(o => A.kg(o.w) + '×' + o.r).join(' ') : 'brak') + ')');
}

// 12c. małe ćwiczenia (dział treningowy, 21 gru): bez lżejszego tygodnia w pomocniczych, duży skok ciężaru „ile dasz radę”, „Trzymaj ciężar”
{ const WZ = 'Wznosy bokiem', S25 = { settings: { stp: { [A.nz(WZ)]: 2.5 } } }, three = (w, r) => [[w, r], [w, r], [w, r]];
  // dwa chybienia przy 5 kg i kroku 2,5: cel to ostatni wynik, a nie lżejszy tydzień z 2,5 kg
  reset([W(-21, WZ, three(5, 13)), W(-14, WZ, three(5, 13), { tw: 5, tr: 14, why: 'powt' }), W(-7, WZ, three(5, 13), { tw: 5, tr: 14, why: 'znowu' })], S25); t = T(WZ, '12-15');
  ok(eq(t, 5, 13, 'jakost') && /ostatni wynik/.test(A.WHY.jakost), 'pomocnicze, 5 kg i krok 2,5: dwa chybienia nie schodzą poniżej 5 kg, cel 5×13 (' + show(t) + ')');
  // 5×15 przy kroku 2,5: nowy ciężar 7,5 kg „ile dasz radę”; w treningu bez wpisanych powtórzeń, cel 1 powtórzenie
  reset([W(-7, WZ, three(5, 15))], S25); t = T(WZ, '12-15'); const mk = A.mkEx(WZ, 3, '12-15');
  ok(eq(t, 7.5, 1, 'nowy') && mk.tw === 7.5 && mk.tr === 1 && mk.sets.every(s => s.w === '7,5' && s.r === '') && nb(mk.note).startsWith('Cel na dziś: 7,5 kg × ile dasz radę, '), '5×15 przy kroku 2,5: 7,5 kg „ile dasz radę” (' + show(t) + '; ' + nb(mk.note) + ')');
  // po 7,5×8 z nowym ciężarem: 7,5×9 (każdy wynik to cel zrobiony; bez cofania na 5 kg)
  reset([W(-14, WZ, three(5, 15)), W(-7, WZ, three(7.5, 8), { tw: 7.5, tr: 1, why: 'nowy' })], S25); t = T(WZ, '12-15');
  ok(eq(t, 7.5, 9, 'powt'), 'po 7,5×8 cel 7,5×9 (' + show(t) + ')');
  reset([W(-14, WZ, three(5, 15)), W(-7, WZ, three(7.5, 6), { tw: 7.5, tr: 1, why: 'nowy' })], S25); t = T(WZ, '12-15');
  ok(eq(t, 7.5, 7, 'powt'), 'po 7,5×6: dalej 7,5 kg, 7 powtórzeń, a nie przeliczenie na 5 kg (' + show(t) + ')');
  { const UG = 'Uginanie ramion z hantlami'; reset([W(-14, UG, three(10, 12)), W(-7, UG, three(12.5, 4), { tw: 12.5, tr: 1, why: 'nowy' })], { settings: { stp: { [A.nz(UG)]: 2.5 } } }); t = T(UG, '8-12');
  ok(eq(t, 12.5, 5, 'powt'), '10 → 12,5 kg to też duży skok: po 12,5×4 jest 12,5×5, a nie 10×8 (' + show(t) + ')'); }
  reset([W(-14, WZ, three(5, 15)), W(-7, WZ, three(5, 15), { tw: 7.5, tr: 1, why: 'nowy' })], S25); t = T(WZ, '12-15');
  ok(eq(t, 7.5, 1, 'nowy'), 'nowego ciężaru nie było: dalej 7,5 kg „ile dasz radę” (' + show(t) + ')');
  // domyślny krok 1 kg przy 5 kg zostaje zwykłą progresją: 5×15 → 6×12
  reset([W(-7, WZ, three(5, 15))]); t = T(WZ, '12-15');
  ok(eq(t, 6, 12, 'ciezar'), 'krok 1 kg: 5×15 → 6×12 bez zmian (' + show(t) + ')');
  // dociążenie przy dipach to nie duży skok (obciążeniem jest też masa ciała)
  reset([W(-7, 'Pompki na poręczach', three(5, 12))]); t = T('Pompki na poręczach', '6-12');
  ok(eq(t, 7.5, 6, 'ciezar'), 'dipy +5 kg × 12 → +7,5 kg × 6, zwykła progresja (' + show(t) + ')');
  // główne ćwiczenie z dużym krokiem (hantle 10 kg): lżejszy tydzień to ten sam ciężar i 2 powtórzenia mniej, potem powrót bez kroku w dół
  const INC = 'Wyciskanie hantli na skosie', b1 = W(-21, INC, four(10, 10)), b2 = W(-14, INC, four(10, 10), { tw: 10, tr: 11, why: 'powt' }), b3 = W(-7, INC, four(10, 10), { tw: 10, tr: 11, why: 'znowu' });
  reset([b1, b2, b3]); t = T(INC, '8-12');
  ok(eq(t, 10, 8, 'lzej'), 'główne, krok 2,5 przy 10 kg: lżejszy tydzień 10×8 zamiast 7,5 kg (' + show(t) + ')');
  reset([b1, b2, b3, W(0, INC, four(10, 8), { tw: 10, tr: 8, why: 'lzej' })]); NOW = +D(7); t = T(INC, '8-12');
  ok(eq(t, 10, 10, 'powrot'), 'po lżejszym tygodniu powrót do 10×10 (' + show(t) + ')');
  reset([W(-50, 'Uginanie ramion z hantlami', three(7.5, 12))]); t = T('Uginanie ramion z hantlami', '10-15');
  ok(eq(t, 7.5, 10, 'przerwa') && A.WHY.przerwa === 'po dłuższej przerwie zaczynasz lżej', 'przerwa przy dużym kroku: 7,5×10 zamiast 5 kg (' + show(t) + ')');
  // rozpiska z nowym ciężarem: dalej ten ciężar bez zgadywania powtórzeń
  reset([W(-7, WZ, three(5, 13))], S25); const pn = A.plan12(WZ, 12, 15), pw = pn ? pn.out.map(o => A.kg(o.w) + '×' + o.r + (o.why === 'nowy' ? '?' : '')).join(' ') : 'brak';
  ok(pn && pn.out.length === 12 && pw === '5×14 5×15 7,5×1? ' + Array(9).fill('7,5×0').join(' ') && pn.out.slice(3).every(o => o.why === 'dalej') && nb(A.tgso(WZ, pn.out[11])) === '7,5 kg' && nb(A.tgo(WZ, pn.out[2])) === '7,5 kg × ile dasz radę', 'rozpiska: 5×14, 5×15, 7,5 kg „ile dasz radę”, potem 7,5 kg (' + pw + ')');
  // „Trzymaj ciężar”: powtórzenia do górnej granicy i stop, także w rozpisce; menu przełącza settings.hold
  const H = { settings: { hold: { [A.nz(WZ)]: 1 } } };
  reset([W(-7, WZ, three(5, 15))], H); t = T(WZ, '12-15');
  ok(eq(t, 5, 15, 'trzymaj') && A.holdOn(WZ) && !A.holdOn('Face pull') && /trzymasz/.test(A.WHY.trzymaj), 'Trzymaj ciężar: 5×15 zostaje 5×15 zamiast 6×12 (' + show(t) + ')');
  reset([W(-7, WZ, three(5, 13))], H); t = T(WZ, '12-15'); const ph = A.plan12(WZ, 12, 15);
  ok(eq(t, 5, 14, 'powt') && ph && ph.out.every(o => o.w === 5) && ph.out[1].r === 15 && ph.out[11].r === 15 && ph.out[11].why === 'trzymaj', 'Trzymaj ciężar: powtórzenia rosną do 15, rozpiska bez wzrostu ciężaru (' + (ph ? ph.out.map(o => A.kg(o.w) + '×' + o.r).join(' ') : 'brak') + ')');
  reset([W(-14, WZ, three(5, 15)), W(-7, WZ, three(5, 15), { tw: 7.5, tr: 1, why: 'nowy' })], { settings: { stp: { [A.nz(WZ)]: 2.5 }, hold: { [A.nz(WZ)]: 1 } } }); t = T(WZ, '12-15');
  ok(eq(t, 5, 15, 'trzymaj'), 'Trzymaj ciężar wygrywa z nowym ciężarem (' + show(t) + ')');
  reset([W(-7, BENCH, four(100, 8))], { settings: { hold: { [A.nz(BENCH)]: 1 }, prof: { preg: 1 } } }); t = T(BENCH, '5-8');
  ok(eq(t, 100, 8, 'trzymaj'), 'Trzymaj ciężar razem z ciążą: ten sam ciężar, podpowiedź o przełączniku (' + show(t) + ')');
}

// 12d. seria bez wpisanych kilogramów w ćwiczeniu ze sprzętem to brak danych, a nie „masa ciała”; wpisane 0 znaczy naprawdę bez ciężaru
{
  const BAR = 'Wiosłowanie sztangą', bez = (n, name, w, rp) => { const x = W(n, name, four(0, rp)); x.ex[0].sets.forEach(s => { s.w = w; }); return x; };
  reset([bez(-7, BAR, '', 7)]); t = T(BAR, '6-8');
  ok(t === null && A.sessions(BAR).length === 0, 'wiosłowanie sztangą bez kg: brak celu zamiast „masa ciała × 8” (' + show(t) + ')');
  reset([W(-14, BAR, four(60, 8)), bez(-7, BAR, '', 7)]); t = T(BAR, '6-8');
  ok(eq(t, 62.5, 6, 'ciezar'), 'cel liczy się z ostatniego treningu z ciężarem: 60×8 → 62,5×6 (' + show(t) + ')');
  reset([bez(-7, 'Hip thrust', '0', 10)]); t = T('Hip thrust', '8-12');
  ok(eq(t, 0, 11, 'powt'), 'wpisane 0: hip thrust z masą ciała liczy się dalej (' + show(t) + ')');
  reset([bez(-7, 'Przysiad bułgarski', '', 10)]); t = T('Przysiad bułgarski', '8-12');
  ok(eq(t, 0, 11, 'powt'), 'przysiad bułgarski bez kg: masa ciała jak dotąd (' + show(t) + ')');
  ok(A.noKg(BAR, '') && A.noKg('Wznosy bokiem', undefined) && !A.noKg(BAR, '0') && !A.noKg(BAR, '60') && !A.noKg(PULL, '') && !A.noKg('Plank', '') && !A.noKg('Wznosy nóg w zwisie', ''), 'o kilogramy Szlif pyta tylko przy ćwiczeniach ze sprzętem');
}

// 12e. błędy znalezione symulacją fikcyjnych użytkowników (21 gru)
{ const X = (n, name, sets, reps, tgt) => { const w = W(n, name, sets, tgt); w.ex[0].reps = reps; return w; }, three = (w, r) => [[w, r], [w, r], [w, r]];
  // to samo ćwiczenie ciężko (6-8) i lekko (12-15): osobne ciągi, bez zjazdu ciężaru
  const hist = [X(-11, ROW, three(37.5, 7), '6-8'), X(-7, ROW, three(30, 13), '12-15')];
  reset(hist); t = T(ROW, '6-8'); const tl = T(ROW, '12-15');
  ok(eq(t, 37.5, 8, 'powt') && eq(tl, 30, 14, 'powt'), 'dwa zakresy: ciężki dzień 37,5×8, lekki 30×14, każdy ze swojej historii (' + show(t) + ', ' + show(tl) + ')');
  reset([]); let w1 = 0, first = 0; ctx.S.workouts.a = X(-7, ROW, three(37.5, 6), '6-8');
  for (let i = 0; i < 20; i++) { NOW = +D(i * 3.5 | 0); const rg = i % 2 ? '6-8' : '12-15', q = T(ROW, rg); const w = X(i * 3.5 | 0, ROW, three(q.w, q.r), rg, { tw: q.w, tr: q.r, why: q.why }); ctx.S.workouts[w.id] = w; if (i % 2) { first = first || q.w; w1 = q.w; } }
  ok(first >= 37.5 && w1 > first, 'dwa zakresy przez 10 tygodni zrobionych celów: ciężar rośnie zamiast spadać (' + A.kg(first) + ' → ' + A.kg(w1) + ' kg)');
  reset([X(-60, ROW, three(37.5, 7), '6-8'), X(-7, ROW, three(30, 12), '10-12')]); t = T(ROW, '6-8');
  ok(t && t.w === 32.5, 'dawny ciąg sprzed 60 dni nie wraca, liczy się ostatni trening (' + show(t) + ')');
  // ćwiczenie co 7 tygodni: 90% tylko raz
  reset([W(-98, BENCH, four(100, 5)), W(-49, BENCH, four(90, 5), { tw: 90, tr: 5, why: 'przerwa' })]); t = T(BENCH, '5-8');
  ok(eq(t, 90, 5, 'przerwa'), 'druga przerwa z rzędu: dalej 90 kg, a nie 80 (' + show(t) + ')');
  reset([W(-98, BENCH, four(100, 5)), W(-49, BENCH, four(90, 3), { tw: 90, tr: 5, why: 'przerwa' })]); t = T(BENCH, '5-8');
  ok(eq(t, 80, 5, 'przerwa'), 'gdy po przerwie i tak nie wyszło: znowu lżej (' + show(t) + ')');
  // literówka w kilogramach
  const h = [W(-28, BENCH, four(100, 5)), W(-21, BENCH, four(100, 6)), W(-14, BENCH, four(100, 7))];
  reset([...h, W(-7, BENCH, [[100, 8], [1000, 8], [100, 8], [100, 8]])]); t = T(BENCH, '5-8');
  ok(eq(t, 102.5, 5, 'ciezar'), 'jedna seria 1000 zamiast 100 kg: cel 102,5×5 (' + show(t) + ')');
  reset([...h, W(-7, BENCH, four(10, 8))]); t = T(BENCH, '5-8');
  ok(eq(t, 100, 8, 'powt'), 'cały trening 10 zamiast 100 kg: liczy się poprzedni (' + show(t) + ')');
  // dołożony ciężar przy celu z samą masą ciała
  reset([W(-14, 'Przysiad bułgarski', three(0, 10)), W(-7, 'Przysiad bułgarski', three(5, 9), { tw: 0, tr: 11, why: 'powt' })]); t = T('Przysiad bułgarski', '8-12');
  ok(eq(t, 5, 10, 'powt'), 'cel bez ciężaru, zrobione 5 kg × 9: cel zrobiony, dalej 5×10 (' + show(t) + ')');
  // zakres wpisany inaczej
  const rs = x => { const g = A.range(x); return g.lo + '-' + g.hi; };
  ok(rs('3x8-12') === '8-12' && rs('4 × 6–8') === '6-8' && rs('5x5') === '5-5' && rs('12-8') === '8-12' && rs('8-12') === '8-12' && rs('10') === '10-10', 'zakres: „3x8-12”, „5x5” i „12-8” czytane dobrze');
}

// 12f. „Dopisz N serii jak w planie” przy Zakończ: serie z s.p są w historii, ale celu nie podnoszą, aż ktoś odhaczy je sam
{ const R = '5-8', three = (w, r) => [[w, r], [w, r], [w, r]];
  const at = n => { NOW = +D(n); };                                   // zegar na dzień n
  const zPlanu = (n, name, reps, ile = 3, zrob = 0) => { at(n); const e = A.mkEx(name, ile, reps); // trening z celem na ten dzień: „zrob” serii odhaczonych, reszta dopisana
    e.sets.forEach((x, i) => { x.done = true; if (i >= zrob) x.p = 1; }); const w = W(n, name, []); w.ex = [e]; ctx.S.workouts[w.id] = w; return e; };
  const cel = (n, name, reps) => { at(n); return A.nextT(name, A.range(reps).lo, A.range(reps).hi); };
  reset([W(-7, BENCH, three(80, 6))]); const e1 = zPlanu(0, BENCH, R); t = cel(7, BENCH, R);
  ok(e1.tw === 80 && e1.tr === 7 && eq(t, 80, 7, 'powt') && t.jak === 1, 'cały trening dopisany z planu: następnym razem ten sam cel (' + show(t) + ')');
  ok(A.whyT(t) === A.WHY.jak && (at(7), A.mkEx(BENCH, 3, R)).jak === 1 && A.mkEx(BENCH, 3, R).note.includes('z planu'), 'i ćwiczenie mówi, dlaczego cel stoi');
  zPlanu(7, BENCH, R); zPlanu(14, BENCH, R); t = cel(21, BENCH, R); ok(eq(t, 80, 7, 'powt'), 'trzy takie treningi z rzędu: cel dalej stoi (' + show(t) + ')');
  { const w = W(21, BENCH, three(80, 7), { tw: 80, tr: 7, why: 'powt', jak: 1 }); ctx.S.workouts[w.id] = w; } t = cel(28, BENCH, R);
  ok(eq(t, 80, 8, 'powt') && !t.jak, 'odhaczone ręcznie: cel idzie dalej (' + show(t) + ')');
  // część serii odhaczona: liczą się tylko one, tak jakby reszty nie było
  reset([W(-7, BENCH, three(80, 6))]); zPlanu(0, BENCH, R, 3, 2); t = cel(7, BENCH, R); ok(eq(t, 80, 8, 'powt') && !t.jak, 'dwie serie odhaczone, trzecia dopisana: decydują odhaczone (' + show(t) + ')');
  reset([W(-7, BENCH, three(80, 6))]); { const e = zPlanu(0, BENCH, R, 3, 1); e.sets[0].r = 5; } t = cel(7, BENCH, R); ok(eq(t, 80, 7, 'znowu'), 'odhaczona chybiona, reszta dopisana: cel niezrobiony (' + show(t) + ')');
  // wejście na większy ciężar i powrót po przerwie też nie przechodzą „z planu”
  reset([W(-7, BENCH, three(80, 8))]); zPlanu(0, BENCH, R); t = cel(7, BENCH, R); ok(eq(t, 82.5, 5, 'ciezar'), 'cel z nowym ciężarem dopisany: dalej ten sam (' + show(t) + ')');
  reset([W(-60, BENCH, three(100, 6))]); zPlanu(0, BENCH, R); t = cel(7, BENCH, R); ok(eq(t, 90, 5, 'przerwa'), 'lżejszy start po przerwie dopisany: nie wraca od razu pełny ciężar (' + show(t) + ')');
  // obecność się liczy: bez udawanej przerwy, a tydzień rozpiski idzie dalej
  reset([W(-38, BENCH, three(80, 6))]); zPlanu(0, BENCH, R); t = cel(7, BENCH, R); ok(eq(t, 75, 6, 'poprz'), 'ostatnie odhaczone 45 dni temu, dopisany lżejszy trening po przerwie, dopisane 7 dni temu: to nie jest przerwa (' + show(t) + ')');
  reset([W(-7, BENCH, three(80, 6))]); zPlanu(0, BENCH, R); at(1); ok(A.week1(BENCH) === A.shift(A.monday(), 7), 'rozpiska 12 tygodni rusza od następnego tygodnia');
  // „Trzymaj ciężar” włączone później wygrywa z dopisanym większym ciężarem
  reset([W(-7, BENCH, three(80, 8))]); zPlanu(0, BENCH, R); ctx.S.settings.hold = { [A.nz(BENCH)]: 1 }; t = cel(7, BENCH, R); ok(t.w === 80 && t.r === 8, '„Trzymaj ciężar” po dopisaniu: bez większego ciężaru (' + show(t) + ')');
  // ćwiczenie bez historii, dopisane z ciężarem wpisanym ręką
  reset([]); { const w = W(0, ROW, three(30, 9)); w.ex[0].sets.forEach(x => { x.p = 1; }); w.ex[0].reps = '8-12'; ctx.S.workouts[w.id] = w; } t = cel(7, ROW, '8-12');
  ok(t && t.w === 30 && t.r === 9 && t.jak === 1 && !!A.plan12(ROW, 8, 12).L.date, 'pierwszy raz i od razu dopisane: następnym razem te same liczby (' + show(t) + ')');
  // rekord i „jak ostatnio” na liście
  reset([W(-7, BENCH, three(80, 8))]); const b0 = A.best(BENCH); zPlanu(0, BENCH, R); ok(A.best(BENCH) === b0 && A.sessions(BENCH).length === 1 && A.lastSets(BENCH).length === 3, 'dopisane serie nie robią rekordu, a w „Ostatnio” są');
  // co da się dopisać
  { const w = { ex: [{ name: BENCH, sets: [{ w: '80', r: 7, done: true }, { w: '80', r: 7, done: false }, { w: '', r: 7, done: false }, { w: '85', r: '', done: false }] }, { name: PULL, sets: [{ w: '', r: 6, done: false }] }] };
    ok(A.zPlanu(w).length === 2, 'dopisać można tylko serie nieodhaczone z kompletem liczb: ława 80×7 i podciąganie × 6'); }
  { const w = { ex: [{ name: BENCH, sets: [['-5', 5], ['abc', 9], ['82,5', '1,2,3'], ['99999', 5], ['82,5', '-3'], ['82,5', 99999], ['82,5', 6]].map(([w, r]) => ({ w, r, done: false })) }] };
    ok(A.zPlanu(w).map(x => x.s.w + '×' + x.s.r).join() === '82,5×6', 'dopisać da się tylko to, co przyjąłby ptaszek: -5, „abc”, „1,2,3” i 99999 odpadają'); }
  // 2000 losowych historii: dopisany trening nigdy nie zmienia celu, a dopisana reszta serii nie zmienia nic
  let los = 7; const L = n => (los = (los * 48271) % 2147483647) % n; let zle = 0, inne = 0, ile = 0;
  for (let k = 0; k < 2000; k++) { const name = [BENCH, ROW, PULL, 'Wznosy bokiem', 'Przysiad ze sztangą'][L(5)], reps = ['5-8', '8-12', '12-15'][L(3)], g = A.range(reps); reset([]);
    let d = -20 - L(120); at(d); { const w = W(d, name, three([5, 20, 60, 100][L(4)], g.lo + L(4))); w.ex[0].reps = reps; ctx.S.workouts[w.id] = w; }
    for (let i = L(8); i-- > 0;) { d += 2 + L(L(6) ? 9 : 60); if (d >= 0) break; at(d); const e = A.mkEx(name, 3, reps); const o = L(4) ? 0 : 1 + L(3); e.sets.forEach(x => { x.done = true; x.r = Math.max(1, (+x.r || g.lo) - o + (L(5) ? 0 : 1)); }); const w = W(d, name, []); w.ex = [e]; ctx.S.workouts[w.id] = w; }
    const n = L(20), przed = cel(n, name, reps); if (przed.why === 'nowy') continue; ile++;
    zPlanu(n, name, reps); const od = 1 + L(41), po = cel(n + od, name, reps); if (po.why === 'poprz' && od >= 21 ? po.w > przed.w : po.w !== przed.w || po.r !== przed.r) zle++; // po kolejnych trzech tygodniach przerwy cel może być lżejszy (zasada 10)
    const S0 = JSON.stringify(ctx.S.workouts); const w = Object.values(ctx.S.workouts).pop(); w.ex[0].sets[0] = { ...w.ex[0].sets[0] }; delete w.ex[0].sets[0].p; const m = 3 + L(30), A1 = cel(n + m, name, reps); w.ex[0].sets.length = 1; const A2 = cel(n + m, name, reps);
    if (A1.w !== A2.w || A1.r !== A2.r || A1.why !== A2.why) inne++; ctx.S.workouts = JSON.parse(S0); }
  ok(!zle && ile > 1000, `losowe historie (${ile}): dopisany trening zostawia ten sam cel (zmian: ${zle})`); ok(!inne, 'losowe historie: dopisana reszta serii nie zmienia celu z odhaczonych (zmian: ' + inne + ')');
}

// 12c. przerwa 2–6 tygodni (zasada 10)
{ const R = '5-8', SQ = 'Przysiad ze sztangą', DL = 'Martwy ciąg', three = (w, r) => [[w, r], [w, r], [w, r]];
  const at = n => { NOW = +D(n); }, cel = (n, name, reps) => { at(n); return A.nextT(name, A.range(reps).lo, A.range(reps).hi); };
  const X = (n, name, w, r, o) => { const q = W(n, name, three(w, r), o); q.ex[0].reps = R; return q; }, dod = q => { ctx.S.workouts[q.id] = q; };
  const seria = d => { reset([X(-14, BENCH, 100, 4), X(-7, BENCH, 100, 5), X(0, BENCH, 100, 6)]); return cel(d, BENCH, R); };
  ok([7, 13].every(d => eq(seria(d), 100, 7, 'powt')) && [14, 20].every(d => eq(seria(d), 100, 6, 'postoj')) && [21, 41].every(d => eq(seria(d), 95, 6, 'poprz')) && eq(seria(43), 90, 5, 'przerwa'), 'przerwa: do 13 dni +1 powtórzenie, 14–20 ten sam cel, 21–41 lżej o 5%, potem 90%');
  t = seria(28); let p = A.plan12(BENCH, 5, 8); ok(p.out.slice(0, 3).map(o => o.w + '×' + o.r + ' ' + o.why).join() === '95×6 poprz,100×6 zprz,100×7 powt', 'rozpiska po przerwie: 95×6, 100×6, 100×7');
  dod(X(28, BENCH, 95, 6, { tw: 95, tr: 6, why: 'poprz' })); t = cel(35, BENCH, R); ok(eq(t, 100, 6, 'zprz'), 'lżejszy trening zrobiony: od razu dawny ciężar (' + show(t) + ')');
  dod(X(35, BENCH, 100, 6, { tw: 100, tr: 6, why: 'zprz' })); t = cel(42, BENCH, R); ok(eq(t, 100, 7, 'powt'), 'i dalej zwykły postęp (' + show(t) + ')');
  seria(28); dod(X(28, BENCH, 95, 4, { tw: 95, tr: 6, why: 'poprz' })); t = cel(35, BENCH, R); ok(eq(t, 95, 5, 'powt') && !A.sessions(BENCH)[0].miss, 'lżejszy trening nie wyszedł: to nie porażka, dalej od tego, co było (' + show(t) + ')');
  seria(28); dod(X(28, BENCH, 100, 6, { tw: 95, tr: 6, why: 'poprz' })); t = cel(35, BENCH, R); ok(eq(t, 100, 7, 'powt'), 'kto i tak wziął dawny ciężar, idzie dalej (' + show(t) + ')');
  seria(28); dod(X(28, BENCH, 95, 6, { tw: 95, tr: 6, why: 'poprz' })); t = cel(56, BENCH, R); ok(eq(t, 95, 6, 'postoj'), 'druga taka przerwa zaraz po pierwszej nie zdejmuje kolejnych kilogramów (' + show(t) + ')');
  // „Trzymaj ciężar” i ciąża
  seria(28); ctx.S.settings.hold = { [A.nz(BENCH)]: 1 }; t = cel(28, BENCH, R); ok(eq(t, 100, 6, 'trzymaj'), '„Trzymaj ciężar” wygrywa: po przerwie ten sam ciężar (' + show(t) + ')');
  seria(28); ctx.S.settings.prof = { preg: 1 }; t = cel(28, BENCH, R); dod(X(28, BENCH, 95, 6, { tw: 95, tr: 6, why: 'poprz' })); const t2 = cel(35, BENCH, R); ok(eq(t, 95, 6, 'poprz') && t2.w === 95, 'w ciąży po przerwie lżej, a potem bez dokładania ciężaru (' + show(t) + ', ' + show(t2) + ')');
  // przerwa zaraz po lżejszym tygodniu: jeszcze raz lżejszy ciężar, a dawny dopiero po nim
  const lekki = o => { reset([X(-21, BENCH, 100, 6), X(-14, BENCH, 102.5, 5, { tw: 102.5, tr: 6, why: 'powt' }), X(-7, BENCH, 102.5, 5, { tw: 102.5, tr: 6, why: 'znowu' }), X(0, BENCH, 90, 5, { tw: 90, tr: 5, why: 'lzej' })]); if (o) ctx.S.settings.hold = { [A.nz(BENCH)]: 1 }; };
  lekki(); ok(eq(cel(7, BENCH, R), 102.5, 5, 'powrot') && [14, 20, 21, 41].every(d => eq(cel(d, BENCH, R), 90, 5, 'poprz')), 'przerwa po lżejszym tygodniu: 90 kg, a nie od razu 102,5');
  cel(28, BENCH, R); p = A.plan12(BENCH, 5, 8); ok(p.out.slice(0, 2).map(o => o.w + '×' + o.r + ' ' + o.why).join() === '90×5 poprz,102.5×5 zprz', 'rozpiska: najpierw 90, potem 102,5');
  dod(X(28, BENCH, 90, 5, { tw: 90, tr: 5, why: 'poprz' })); t = cel(35, BENCH, R); ok(eq(t, 102.5, 5, 'zprz'), 'a po zrobionym lżejszym dawny ciężar (' + show(t) + ')');
  lekki(1); t = cel(28, BENCH, R); ok(eq(t, 90, 5, 'trzymaj'), 'to samo przy „Trzymaj ciężar”: po przerwie bez skoku w górę (' + show(t) + ')');
  reset([X(-7, BENCH, 80, 5), X(0, BENCH, 80, 3, { tw: 80, tr: 5, why: 'trzymaj' })]); ctx.S.settings.hold = { [A.nz(BENCH)]: 1 }; t = cel(28, BENCH, R); ok(eq(t, 80, 3, 'trzymaj') && eq(cel(7, BENCH, R), 80, 5, 'znowu'), '„Trzymaj ciężar”, cel nie wyszedł i cztery tygodnie przerwy: nie więcej niż ostatnio (' + show(t) + ')');
  // jeden długi odstęp to jeszcze nie zwyczaj, a serie dopisane z planu to też obecność
  reset([X(-20, BENCH, 80, 6), X(0, BENCH, 80, 6)]); t = cel(21, BENCH, R); ok(eq(t, 75, 6, 'poprz'), 'dwa treningi co 20 dni i znowu trzy tygodnie: przerwa (' + show(t) + ')');
  { const o = { tw: 80, tr: 6, why: 'powt' }, pl = n => { const q = X(n, BENCH, 80, 6, o); q.ex[0].sets.forEach(s => s.p = 1); return q; }; reset([X(-42, BENCH, 80, 6, o), pl(-35), pl(-28), X(-21, BENCH, 80, 6, o), pl(-14), pl(-7), X(0, BENCH, 80, 6, o)]); t = cel(21, BENCH, R); ok(eq(t, 75, 6, 'poprz'), 'co tydzień, część treningów dopisana z planu: trzy tygodnie to przerwa (' + show(t) + ')'); }
  // bardzo długa przerwa po nieudanym treningu: nie więcej powtórzeń niż ostatnio
  reset([X(-60, BENCH, 80, 6), X(0, BENCH, 70, 5, { tw: 70, tr: 5, why: 'przerwa' }), X(7, BENCH, 70, 4, { tw: 70, tr: 6, why: 'powt' })]); t = cel(67, BENCH, R); ok(eq(t, 70, 4, 'przerwa'), 'ostatnio 70×4, potem 60 dni przerwy: 70×4, a nie 70×5 (' + show(t) + ')');
  // rzadkie ćwiczenia: podobne w międzyczasie albo zwykły odstęp 2–3 tygodni
  seria(0); reset([X(-21, DL, 140, 5), ...[-14, -7].map(n => X(n, SQ, 100, 6))]); t = T(DL, R); ok(t.why === 'powt', 'martwy ciąg co 3 tygodnie, a co tydzień przysiady: to nie przerwa (' + show(t) + ')');
  reset([X(-21, DL, 140, 5), ...[-14, -7].map(n => X(n, BENCH, 100, 6))]); t = T(DL, R); ok(eq(t, 132.5, 5, 'poprz'), 'sama ława to nie jest podobny trening: martwy ciąg lżej (' + show(t) + ')');
  reset([X(-63, DL, 140, 4), X(-42, DL, 140, 5), X(-21, DL, 140, 6)]); t = T(DL, R); ok(t.why !== 'poprz' && t.why !== 'postoj', 'zwykle co 3 tygodnie: to nie przerwa (' + show(t) + ')');
  // drugi trening po powrocie: ćwiczenie, którego jeszcze nie było, też zaczyna lżej, choć podobne już było
  reset([X(-35, 'Wyciskanie żołnierskie (OHP)', 60, 6), X(-3, BENCH, 80, 6)]); t = T('Wyciskanie żołnierskie (OHP)', R); ok(eq(t, 57.5, 6, 'poprz'), 'drugi trening po powrocie: OHP też lżej, choć ława już była (' + show(t) + ')');
  // pomocnicze bez zdejmowania, mały ciężar zamiast kilogramów traci powtórzenia
  reset([W(-28, ROW, three(30, 10))]); t = T(ROW, '8-12'); ok(eq(t, 30, 10, 'postoj'), 'pomocnicze po 4 tygodniach: ten sam cel (' + show(t) + ')');
  reset([X(-28, BENCH, 20, 8)]); t = T(BENCH, R); ok(eq(t, 20, 6, 'poprz'), 'mały ciężar: ten sam i 2 powtórzenia mniej (' + show(t) + ')');
  ok(['postoj', 'poprz', 'zprz'].every(k => A.WHY[k] && !/undefined/.test(A.whyT({ why: k }))), 'każdy nowy powód ma tekst');
  // losowo, bez przerwy dwóch tygodni: nowych powodów nie ma nigdy
  let z = 3, zle = 0, n = 0; const L = k => (z = (z * 48271) % 2147483647) % k;
  for (let o = 0; o < 200; o++) { reset([]); const N = [BENCH, SQ, ROW][L(3)]; let d = 0; for (let i = 0; i < 20; i++) { d += 2 + L(12); at(d); const e = A.mkEx(N, 3, R); if (['postoj', 'poprz', 'zprz'].includes(e.why)) zle++; n++; e.sets.forEach(s => { s.done = true; s.w = s.w || '60'; s.r = Math.max(1, (+s.r || 5) - (L(4) ? 0 : 1)); }); const q = W(d, N, []); q.ex = [e]; dod(q); } }
  ok(!zle, 'odstępy do 13 dni, ' + n + ' celów: żadnego „po przerwie”'); }

// 12e. „Trzymaj ciężar” poniżej dawnej formy, sekundy i rozpiska zgodna z kolejnymi celami (uwagi testera, 30 gru)
{ const H = { settings: { hold: { [A.nz(BENCH)]: 1 } } }, tr = r => [[72.5, r], [72.5, r], [72.5, r]];
  reset([W(-140, BENCH, four(92.5, 7)), W(-7, BENCH, tr(7), { tw: 72.5, tr: 7, why: 'trzymaj' })], H); t = T(BENCH, '6-10'); let p = A.plan12(BENCH, 6, 10);
  ok(eq(t, 72.5, 8, 'powt') && p.out.map(o => o.r).join() === '8,9,10,10,10,10,10,10,10,10,10,10' && p.out.every(o => o.w === 72.5), 'Trzymaj ciężar daleko od rekordu: powtórzenia rosną do 10, ciężar stoi (' + show(t) + ')');
  reset([W(-140, BENCH, four(92.5, 7)), W(-7, BENCH, tr(7), { tw: 72.5, tr: 7, why: 'odbudowa' })]); t = T(BENCH, '6-10');
  ok(t.w > 72.5 && t.why === 'odbudowa', 'bez trzymania dalej wracają kilogramy (' + show(t) + ')');
  reset([W(-21, BENCH, tr(7)), W(-14, BENCH, tr(7)), W(-7, BENCH, tr(7)), W(-140, BENCH, four(92.5, 7))]); t = T(BENCH, '6-10');
  ok(t.why === 'lzej', 'trzy razy ten sam wynik bez zadanego celu to zastój, więc lżejszy tydzień (' + show(t) + ')');
  reset([W(-140, BENCH, four(92.5, 7)), W(-21, BENCH, four(70, 7)), W(-14, BENCH, four(72.5, 7)), W(-7, BENCH, four(75, 7))]); t = T(BENCH, '6-10');
  ok(t.why !== 'lzej', 'bez zadanego celu +2,5 kg to postęp, choć odbudowa chciałaby 5 kg (' + show(t) + ')');
  // sekundy
  const PL = 'Plank', S3 = r => [['', r], ['', r], ['', r]], sek = (r, reps, tgt) => { reset([W(-7, PL, S3(r), tgt)]); return T(PL, reps); };
  ok(sek(41, '30-60 s').r === 46 && sek(57, '30-60 s').r === 60 && sek(60, '30-60 s').why === 'trudniej' && sek(20, '20-40 s').r === 22 && sek(29, '30-60 s').r === 31, 'plank: o 5 sekund dłużej, poniżej 30 o 2, najwyżej do górnej granicy');
  reset([W(-7, PL, S3(41))]); p = A.plan12(PL, 30, 60);
  ok(p.out.slice(0, 5).map(o => o.r).join() === '46,51,56,60,60' && A.whyT(A.nextT(PL, 30, 60), PL) === 'o 5 sekund dłużej' && nb(A.tgo(PL, p.out[0])) === 'masa ciała × 46 s', 'z 41 do 60 s w cztery tygodnie, napis o sekundach');
  reset([W(-14, PL, S3(40)), W(-7, PL, S3(41), { tw: 0, tr: 41, why: 'powt' })]); ok(T(PL, '30-60 s').r === 46, 'cel sprzed zmiany (41 s) zrobiony, więc następny to 46 s');
  reset([W(-21, PL, S3(40)), W(-14, PL, S3(41)), W(-7, PL, S3(42))]); ok(T(PL, '30-60 s').why === 'powt', 'bez zadanego celu sekunda więcej to też postęp');
  reset([W(-60, PL, S3(60))]); ok(eq(T(PL, '30-60 s'), 0, 54, 'przerwa'), 'plank po długiej przerwie: 90% czasu');
  reset([W(-7, 'Deska', S3(41))]); ok(A.jp('Deska') === 's' && A.jp('Deska bokiem') === 's' && A.jp('Wyciskanie z deski') === 'powt.' && T('Deska', '30-60').r === 46, 'deska to też ćwiczenie na sekundy');
  ok(A.whyT({ why: 'powt', r: 9, L: { r: 8 } }, ROW) === 'o jedno powtórzenie więcej' && A.whyT({ why: 'lzej' }, PL) === A.WHY.lzej, 'zwykłe ćwiczenia mają napis o powtórzeniach');
  // rozpiska = kolejne cele, gdy każdy jest zrobiony: po lżejszym tygodniu, po jego powtórce i gdy odbudowa czeka
  const zgodna = (n, lo, hi) => { const p = A.plan12(n, lo, hi).out.map(o => A.kg(o.w) + '×' + o.r), q = []; for (let i = 0; i < 12; i++) { const c = A.nextT(n, lo, hi); q.push(A.kg(c.w) + '×' + c.r); const w = W(i * 7, n, four(c.w, c.r), { tw: c.w, tr: c.r, why: c.why }); ctx.S.workouts[w.id] = w; NOW = +D(i * 7 + 7); } return p.join(' ') === q.join(' ') ? '' : p.join(' ') + ' | ' + q.join(' '); };
  const zle = []; for (const x of [undefined, H, { settings: { prof: { preg: 1 } } }]) for (const h of [
    [W(-14, BENCH, four(100, 5), { tw: 100, tr: 7, why: 'powt' }), W(-7, BENCH, four(100, 6), { tw: 100, tr: 7, why: 'znowu' })],
    [W(-21, BENCH, four(100, 6), { tw: 100, tr: 8, why: 'powt' }), W(-14, BENCH, four(100, 6), { tw: 100, tr: 8, why: 'znowu' }), W(-7, BENCH, four(90, 5), { tw: 90, tr: 6, why: 'lzej' })],
    [W(-140, BENCH, four(120, 6)), W(-21, BENCH, four(80, 7), { tw: 80, tr: 8, why: 'powt' }), W(-14, BENCH, four(80, 8), { tw: 80, tr: 8, why: 'znowu' }), W(-7, BENCH, four(80, 9), { tw: 80, tr: 9, why: 'powt' })]]) { reset(h, x && JSON.parse(JSON.stringify(x))); const r = zgodna(BENCH, 6, 10); if (r) zle.push(r); }
  ok(!zle.length, 'rozpiska na 12 tygodni to te same cele, które wychodzą na kolejnych treningach ' + zle.join(' || ')); }

// 13. rozgrzewka i ciężar na stronę gryfu
ok(nb(A.warm(BENCH, 102.5)) === 'Rozgrzewka: gryf × 10, 50 × 5, 70 × 3, 85 × 2. Na stronę gryfu: 41,25 kg (25 + 15 + 1,25).', 'ława 102,5 kg: rozgrzewka 50/70/85% i 41,25 kg na stronę z krążkami');
ok(nb(A.warm('Przysiad ze sztangą', 45)) === 'Rozgrzewka: gryf × 10, 22,5 × 5, 30 × 3, 37,5 × 2. Na stronę gryfu: 12,5 kg (10 + 2,5).', 'przysiad 45 kg: rozgrzewka zaokrąglona w dół do 2,5 kg');
ok(nb(A.warm('Hip thrust', 100)) === 'Na stronę gryfu: 40 kg (25 + 15).', 'hip thrust: tylko ciężar na stronę (bez rozgrzewki)');
ok(A.warm('Wyciskanie hantli na skosie', 30) === '' && A.warm('Uginanie ramion ze sztangą', 40) === '' && A.warm('Wiosłowanie T-sztangą', 60) === '' && A.warm(BENCH, 20) === '', 'bez podpowiedzi przy hantlach, uginaniu, T-sztandze i pustym gryfie');
ok(nb(A.warm('Martwy ciąg bez pasa', 100)).startsWith('Rozgrzewka: gryf × 10'), 'własna nazwa ze słowem "bez" dalej dostaje rozgrzewkę');
ok(nb(A.warm('Hip thrust', 60)) === 'Na stronę gryfu: 20 kg.' && nb(A.warm('Hip thrust', 60.5)) === 'Na stronę gryfu: 20,25 kg.', 'jeden krążek bez nawiasu, a gdy krążki nie pasują, sam ciężar');

console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(2); });
