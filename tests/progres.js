// Test silnika progresu (sessions, adv, nextT, plan12) i podpowiedzi rozgrzewki na wymyślonych danych.
// Bez przeglądarki: silnik jest wyjęty z index.html i uruchomiony z podstawionym zegarem.
// node tests/progres.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = src.slice(src.indexOf('<script>\n{') + 10, src.lastIndexOf('</script>'));
const L = js.split('\n');
const line = re => { const l = L.find(x => re.test(x)); if (!l) throw new Error('brak ' + re); return l; };
const block = (a, b) => { const i = L.findIndex(x => a.test(x)); if (i < 0) throw new Error('brak ' + a); let j = i; while (j < L.length && !b.test(L[j])) j++; if (j >= L.length) throw new Error('bez końca ' + b); return L.slice(i, j + 1).join('\n'); };
const code = [
  line(/^const r=x=>/), line(/^const nz=/), line(/^const dk=/), line(/^const today=/), line(/^const shift=/),
  line(/^const STEP=/), line(/^const range=/), block(/^const STEPS=/, /^const tg=/),
  line(/^const wsorted=/), line(/^const e1=/), line(/^const same=/), block(/^function sessions\(/, /^const WHY=/),
].join('\n') + '\nthis.API={nextT,plan12,sessions,warm,WHY,kg,range,e1,fl,nz};';

let NOW = 0;
class FD extends Date { constructor(...a) { a.length ? super(...a) : super(NOW); } static now() { return NOW; } }
const ctx = { S: null, Date: FD, Math, String, Object, Array, isFinite, parseFloat, Number, JSON, Set, Map };
vm.createContext(ctx); vm.runInContext(code, ctx);
const A = ctx.API;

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

// 13. rozgrzewka i ciężar na stronę gryfu
ok(nb(A.warm(BENCH, 102.5)) === 'Rozgrzewka: gryf × 10, 50 × 5, 70 × 3, 85 × 2. Na stronę gryfu: 41,25 kg (25 + 15 + 1,25).', 'ława 102,5 kg: rozgrzewka 50/70/85% i 41,25 kg na stronę z krążkami');
ok(nb(A.warm('Przysiad ze sztangą', 45)) === 'Rozgrzewka: gryf × 10, 22,5 × 5, 30 × 3, 37,5 × 2. Na stronę gryfu: 12,5 kg (10 + 2,5).', 'przysiad 45 kg: rozgrzewka zaokrąglona w dół do 2,5 kg');
ok(nb(A.warm('Hip thrust', 100)) === 'Na stronę gryfu: 40 kg (25 + 15).', 'hip thrust: tylko ciężar na stronę (bez rozgrzewki)');
ok(A.warm('Wyciskanie hantli na skosie', 30) === '' && A.warm('Uginanie ramion ze sztangą', 40) === '' && A.warm('Wiosłowanie T-sztangą', 60) === '' && A.warm(BENCH, 20) === '', 'bez podpowiedzi przy hantlach, uginaniu, T-sztandze i pustym gryfie');
ok(nb(A.warm('Martwy ciąg bez pasa', 100)).startsWith('Rozgrzewka: gryf × 10'), 'własna nazwa ze słowem "bez" dalej dostaje rozgrzewkę');
ok(nb(A.warm('Hip thrust', 60)) === 'Na stronę gryfu: 20 kg.' && nb(A.warm('Hip thrust', 60.5)) === 'Na stronę gryfu: 20,25 kg.', 'jeden krążek bez nawiasu, a gdy krążki nie pasują, sam ciężar');

console.log(fails ? fails + ' FAILED' : 'ALL PASSED'); process.exit(fails ? 1 : 0);
