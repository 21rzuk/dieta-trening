/* PŁYTY: z historii treningów robi dyskografię. Bez DOM, bez zależności, bez losowości.
   Tytuł zależy tylko od tego treningu i wcześniejszych, więc nowa płyta nigdy nie zmienia tytułów starych. */

const num = x => { const v = parseFloat(String(x ?? '').replace(',', '.')); return isFinite(v) ? v : 0 };
const nz = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
export const kgTxt = x => String(Math.round(x * 100) / 100).replace(',', '.');
import {plEx} from './jezyk.js?v=1.44.1';
const npl = s => nz(plEx(s));
const DAY = 864e5, days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
const pl = (n, a, b, c) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const serie = n => `${n} ${pl(n, 'set', 'sets', 'sets')}`;
const MIESD = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MIESM = ['in January', 'in February', 'in March', 'in April', 'in May', 'in June', 'in July', 'in August', 'in September', 'in October', 'in November', 'in December'];

/* ---------- nazwy ---------- */
// [wzorzec, krótka nazwa na zablokowany ekran, nazwa w zdaniu, zwykłymi słowami dla kogoś, kto robi to pierwszy raz]; pierwszy pasujący wygrywa
const NAMES = [
  [/sztangi na ławce/, 'BENCH', 'Bench press'], [/hantli na ławce/, 'DB BENCH', 'Dumbbell bench press'],
  [/wyciskanie sztangi na skosie/, 'INCLINE BENCH', 'Incline barbell press'], [/wyciskanie hantli na skosie/, 'INCLINE DB', 'Incline dumbbell press'],
  [/ohp|żołniersk/, 'OHP', 'OHP', 'barbell overhead, standing'], [/sztangi siedząc/, 'SEATED BARBELL', 'Seated barbell press'], [/hantli siedząc/, 'SEATED DB PRESS', 'Seated dumbbell press'],
  [/arnold/, 'ARNOLD', 'Arnold press'], [/javelin/, 'JAVELIN', 'Javelin press'], [/landmine 180/, 'LANDMINE 180', 'Landmine 180°'], [/landmine/, 'LANDMINE', 'Landmine press'],
  [/odwrotne rozpiętki/, 'REAR DELTS', 'Reverse fly'], [/rozpiętki na maszynie/, 'PEC DECK', 'Machine chest fly'], [/rozpiętki na bramie/, 'CABLE FLY', 'Cable chest fly'],
  [/poręczach|dipy/, 'DIPS', 'Dips'], [/wznosy bokiem na wyciągu/, 'CABLE LATERALS', 'Cable lateral raise'], [/wznosy bokiem/, 'LATERALS', 'Lateral raise'],
  [/ramion nad głową/, 'OVERHEAD TRI', 'Overhead triceps'], [/ramion z link/, 'ROPE PUSHDOWN', 'Rope pushdown'], [/prostowanie ramion/, 'TRICEPS', 'Triceps pushdown'], [/francuskie/, 'SKULL CRUSHERS', 'Skull crusher'],
  [/martwy ciąg rumuński/, 'ROMANIAN DL', 'Romanian deadlift'], [/martwy ciąg/, 'DEADLIFT', 'Deadlift'],
  [/podciąganie.*neutraln/, 'NEUTRAL PULL-UP', 'Pull-ups, neutral grip'], [/podciąganie/, 'PULL-UPS', 'Pull-ups'],
  [/wiosłowanie sztangą/, 'BARBELL ROW', 'Barbell row'], [/wiosłowanie hantl/, 'DUMBBELL ROW', 'Dumbbell row'], [/wiosłowanie.*wyciąg/, 'CABLE ROW', 'Cable row'],
  [/wiosłowanie t-/, 'T-BAR ROW', 'T-bar row'], [/wiosłowanie.*maszyn/, 'MACHINE ROW', 'Machine row'],
  [/ściąganie.*wąsko/, 'CLOSE PULLDOWN', 'Close-grip pulldown'], [/ściąganie/, 'PULLDOWN', 'Lat pulldown'], [/face pull/, 'FACE PULL', 'Face pull'], [/narciarz/, 'STRAIGHT-ARM', 'Straight-arm pulldown'],
  [/uginanie ramion ze sztangą/, 'BARBELL CURL', 'Barbell curl'], [/uginanie ramion z hantl/, 'DUMBBELL CURL', 'Dumbbell curl'], [/uginanie hantli na skosie/, 'INCLINE CURL', 'Incline curl'], [/młotk/, 'HAMMER CURL', 'Hammer curl'], [/modlitew/, 'PREACHER CURL', 'Preacher curl'],
  [/bułgar/, 'BULGARIAN SQUAT', 'Bulgarian split squat'], [/przysiad/, 'SQUAT', 'Squat'], [/suwnic/, 'LEG PRESS', 'Leg press'], [/hip thrust/, 'HIP THRUST', 'Hip thrust'],
  [/uginanie nóg/, 'LEG CURL', 'Leg curl'], [/prostowanie nóg/, 'LEG EXTENSION', 'Leg extension'], [/wspięcia/, 'CALVES', 'Calf raise'],
  [/plank/, 'PLANK', 'Plank'], [/allah/, 'CABLE CRUNCH', 'Cable crunch', 'abs: kneeling rope crunches'], [/unoszenie nóg/, 'LEG RAISES', 'Hanging leg raise'], [/kolan do klatki/, 'KNEE TUCKS', 'Knee tucks'],
  [/russian twist/, 'TWIST', 'Russian twist'], [/pallof/, 'PALLOF', 'Pallof press'], [/shoulder taps/, 'SHOULDER TAPS', 'Shoulder taps'],
];
const nameRow = n => NAMES.find(([re]) => re.test(npl(n)));
const FILL = /^(on|with|to|in|for|at|and|of|from|the|a)$/i;
/** Krótka nazwa wersalikami. Nieznane ćwiczenie: bez nawiasów i przyimków, całe słowa do 16 znaków. */
export const shortName = name => {
  const k = nameRow(name); if (k) return k[1];
  const ws = String(name || '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).filter(x => x && !FILL.test(x));
  if (ws.length > 1 && /^wyciskanie$/i.test(ws[0])) ws.shift();
  let o = '';
  for (const w of ws) { if (o && (o + ' ' + w).length > 16) break; o = o ? o + ' ' + w : w }
  if (o.length > 16) o = o.slice(0, 15) + '.';
  return o.toLocaleUpperCase('en') || 'EXERCISE';
};
export const prosto = n => (nameRow(n) || [])[3] || '';
export const label = n => { const k = nameRow(n); return k ? k[2] : String(n || 'Exercise').trim() };

const BWX = /podciąganie|poręczach|dipy/;                       // masa ciała + dociążenie
const CORE = /unoszenie nóg|kolan do klatki|russian twist|shoulder taps|plank/; // bez ciężaru liczą się powtórzenia
const isBwx = n => BWX.test(npl(n)), isBw = n => isBwx(n) || CORE.test(npl(n));
const MAIN = /na ławce|na skosie|ohp|żołniersk|przysiad ze|martwy|wiosłowanie sztangą|podciąganie|wyciskanie sztangi siedząc/;
const isMain = n => MAIN.test(npl(n)) && !/uginanie|rozpiętki/.test(npl(n));
const BAR = /wyciskanie sztangi na|przysiad ze|martwy|wiosłowanie sztangą/;

/** „102,5 × 6”, „+20 × 5”, „8 powt.” */
export function setTxt(name, w, r) {
  w = num(w); r = num(r);
  if (!(w > 0)) return r > 0 ? `${r} reps` : '';
  const k = (isBwx(name) ? '+' : '') + kgTxt(w);
  return r > 0 ? `${k} × ${r}` : `${k} kg`;
}

/* ---------- miara: szacowany maks (Epley) ---------- */
const LONG = 30; // seria z ciężarem powyżej 30 powtórzeń nie liczy się do rekordu: wzór nic tam nie mówi, a zwykle to pomyłka w zapisie
const est = (name, s, bw) => {
  if (isBw(name)) return (bw + s.w) * (1 + s.r / 30);
  return s.w > 0 && s.r <= LONG ? s.w * (1 + s.r / 30) : 0;
};

const PUSH = /wyciskanie|rozpiętki|pompki|poręczach|dipy|wznosy bokiem|prostowanie ramion|javelin|landmine press/;
const PULL = /podciąganie|wiosłowanie|ściąganie|face pull|narciarz|odwrotne|uginanie (ramion|hantli|młot|na mod)/;
const LEGS = /przysiad|martwy|suwnic|hip thrust|uginanie nóg|prostowanie nóg|wspięcia/;
const part = n => { n = npl(n); return LEGS.test(n) ? 'nogi' : PULL.test(n) ? 'pull' : PUSH.test(n) ? 'push' : 'inne' };

/* ---------- tytuły ---------- */
const DYCH = { 40: 'Four dimes', 50: 'Half a hundred', 60: 'Six dimes', 70: 'Seven dimes', 80: 'Eight dimes', 90: 'Nine dimes', 100: 'A hundred overhead' };
const ILE = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight'];
const FEM = { 5: ['fives', 'fives'], 8: ['eights', 'eights'], 10: ['tens', 'tens'], 12: ['twelves', 'twelves'] };
const PLUS = { 5: 'five', 10: 'ten', 15: 'fifteen', 20: 'twenty', 25: 'twenty-five', 30: 'thirty', 40: 'forty', 50: 'fifty' };
const TON = ['', 'One tonne', 'Two tonnes', 'Three tonnes', 'Four tonnes', 'Five tonnes', 'Six tonnes', 'Seven tonnes', 'Eight tonnes', 'Nine tonnes', 'Ten tonnes', 'Eleven tonnes', 'Twelve tonnes'];
const fem = (n, r) => ILE[n] && FEM[r] ? `${ILE[n]} ${FEM[r][n < 5 ? 0 : 1]}` : null;
const all = (t, f) => t.sets.every(f), count = (t, f) => t.sets.filter(f).length;
const repsTxt = t => t.sets.map(s => s.r).join(', ');
const top = t => setTxt(t.name, t.top.w, t.top.r);
// „80, 90 i 100”: kolejne ciężary bez powtórek
const wLine = t => { const o = t.sets.map(s => s.w).filter((w, i, a) => !i || w !== a[i - 1]).map(kgTxt); return o.length > 1 ? o.slice(0, -1).join(', ') + ' and ' + o.at(-1) : o[0] };
const low = s => /^(OHP|T-|EZ|Arnold|Bulgarian|French|Pallof|Romanian|Russian)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);

/* Reguły od najmocniejszej. Każda zwraca [tytuły do wyboru, zdanie, numer którego dotyczy?] albo nic.
   Tytuł bierze się z pierwszej reguły, która ma jeszcze wolny wariant. */
const RULES = [
  c => c.a.nr === 1 && [['Intro'], 'The first workout in this discography.'],
  c => c.a.gap >= 28 && [['The Return', 'Out of the underground', 'Reloaded', 'Second entrance'], `First workout in ${c.a.gap} days.`],
  c => c.T.length === 2 && c.only('nogi') && [['On two legs'], `Two exercises: ${low(c.T[0].label)} ${top(c.T[0])} and ${low(c.T[1].label)} ${top(c.T[1])}.`],
  c => /ławce|przysiad|martwy|na skosie/.test(npl(c.lead.name)) && newMax(c),
  c => { // najwięcej powtórzeń podciągania na samej masie
    const i = c.T.findIndex(t => /podciąganie/.test(npl(t.name)) && c.h(t).n && all(t, s => !s.w) && Math.max(...t.sets.map(s => s.r)) > c.h(t).free && c.h(t).free > 0);
    if (i < 0) return; const r = Math.max(...c.T[i].sets.map(s => s.r)); if (r < 10) return;
    return [[{ 10: 'Ten from a hang', 12: 'A dozen', 15: 'Fifteen from a hang', 20: 'Twenty from a hang' }[r], `${r} on the bar`], `${c.T[i].label}: ${r} reps in one set, the most so far in this exercise.`, i];
  },
  c => newMax(c),
  c => { const i = c.T.findIndex(t => t.fresh); return i >= 0 && [['From scratch', 'New technique'], `${c.T[i].label} with new technique, the record starts from zero.`, i] },
  c => c.T.length === 1 && [['Single', 'Solo', 'One track'], `One exercise: ${low(c.lead.label)} ${top(c.lead)}, ${serie(c.lead.sets.length)}.`],
  c => c.a.gap >= 14 && [['Reissue', 'After the break', 'Second round', 'Overtime'], `First workout in ${c.a.gap} days.`],
  c => /ohp|żołniersk/.test(npl(c.lead.name)) && c.lead.rec && (() => {
    const { w } = c.lead.top, n = count(c.lead, s => s.w === w && s.r === c.lead.top.r);
    const five = n >= 5 && c.lead.top.r === 5, s = `OHP ${top(c.lead)}${n > 1 ? ', ' + serie(n) : ''}, record.`;
    return [[DYCH[w], five && 'Five fives', `${kgTxt(w)} overhead`], s, c.a.lead];
  })(),
  c => { // odliczanie: ten sam ciężar, za każdym razem jedno powtórzenie mniej
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, (s) => s.w === t.sets[0].w) && t.sets.every((s, j) => !j || s.r === t.sets[j - 1].r - 1));
    return i >= 0 && [['Countdown', 'Going down'], `${c.T[i].label}${c.T[i].sets[0].w ? ' ' + kgTxt(c.T[i].sets[0].w) + ' kg' : ''}: ${repsTxt(c.T[i])}.`, i];
  },
  c => { // pięć serii po pięć
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.length === 5 && all(t, s => s.r === 5 && s.w === t.sets[0].w));
    return i >= 0 && [['Five fives', 'Five by five'], `${c.T[i].label} ${top(c.T[i])}, 5 sets.`, i];
  },
  c => ['nogi', 'push', 'pull'].every(p => c.a.parts.includes(p)) && [['Full lineup'], 'Legs, push and pull in one workout.'],
  c => c.has(/bułgar/) && c.has(/rumuński/) && [['The Balkans'], 'Bulgarian split squat and Romanian deadlift in one workout.'],
  c => c.novel(/russian twist/, ['Twist']), c => c.novel(/javelin/, ['Javelin'], ''), c => c.novel(/modlitew/, ['Preacher']),
  c => c.novel(/francuskie/, ['In French']), c => c.novel(/landmine/, ['Landmine']), c => c.novel(/hip thrust/, ['Hips']), c => c.novel(/plank/, ['Plank']), c => c.novel(/suwnic/, ['Leg press']),
  c => { // setka
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.some(s => s.w === 100)); if (i < 0) return;
    const t = c.T[i], n = count(t, s => s.w === 100), ten = count(t, s => s.w === 100 && s.r >= 10);
    const s = `${t.label} ${setTxt(t.name, 100, Math.max(...t.sets.filter(s => s.w === 100).map(s => s.r)))}`;
    const more = t.sets.at(-1).w > 100 ? `, then ${setTxt(t.name, t.sets.at(-1).w, t.sets.at(-1).r)}` : '';
    if (ten === 1) return [['A hundred for ten'], s + '.', i];
    if (ten > 1) return [[ten === 2 ? 'Two hundreds' : ILE[ten] + (ten < 5 ? ' hundreds' : ' hundreds')], `${s}, ${serie(ten)}${more}.`, i];
    if (n > 2 && ILE[n]) return [[ILE[n] + (n < 5 ? ' centuries' : ' centuries'), 'A hundred, times ' + low(ILE[n])], `${s}, ${serie(n)}.`, i];
  },
  c => { // coraz cięższe serie
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && new Set(t.sets.map(s => s.w)).size >= 3 && t.sets.every((s, j) => !j || s.w >= t.sets[j - 1].w));
    return i >= 0 && [part(c.T[i].name) === 'nogi' ? ['Stairs'] : ['Ladder', 'Uphill'], `${c.T[i].label}: ${wLine(c.T[i])} kg, set after set.`, i];
  },
  c => { // piątki na drążku
    const i = c.T.findIndex(t => isBwx(t.name) && t.sets.length >= 4 && all(t, s => s.r === 5)); if (i < 0) return;
    const t = c.T[i], w = Math.max(...t.sets.map(s => s.w)), n = count(t, s => s.w === w);
    if (!w) return [['Fives, no plus'], `${t.label}: ${t.sets.length} × 5 with bodyweight only.`, i];
    return [[n === t.sets.length && PLUS[w] && 'Plus ' + PLUS[w], 'Five plus', `Plus ${kgTxt(w)}`], `${t.label} ${setTxt(t.name, w, 5)}, ${serie(n)}.`, i];
  },
  c => { // ostatnia seria krótsza o jedno
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, s => s.w === t.sets[0].w) && t.sets.every((s, j) => s.r === t.sets[0].r - (j === t.sets.length - 1 ? 1 : 0)));
    return i >= 0 && [['One short'], `${c.T[i].label}: ${repsTxt(c.T[i])}.`, i];
  },
  c => c.a.gap >= 10 && [['Repress', 'Second pressing'], `First workout in ${c.a.gap} days.`],
  c => c.T.length === 2 && [['EP', 'Two sides', 'Duo', 'Split'], `Two exercises: ${low(c.T[0].label)} and ${low(c.T[1].label)}.`],
  c => c.T.length === 3 && c.T.every(t => t.sets.length === 3) && [['Three by three'], 'Three exercises, three sets each.'],
  c => c.streak === 3 && [['Trilogy', 'Third in a row'], 'Third training day in a row.'],
  c => c.streak === 4 && [['Four-four', 'Four by four', 'Fourth in a row'], 'Fourth training day in a row.'],
  c => c.streak > 4 && [['No pause', `${c.streak} days straight`], `Training day ${c.streak} in a row.`],
  c => { const i = c.T.findIndex(t => /podciąganie/.test(npl(t.name)) && t.sets.length === 4 && all(t, s => !s.w && s.r === 10)); return i >= 0 && [['Forty', 'Tens on the bar'], `${c.T[i].label}: 4 × 10 with bodyweight only.`, i] },
  c => { const i = c.T.findIndex(t => /narciarz/.test(npl(t.name))), m = +c.a.date.slice(5, 7); return i >= 0 && m > 3 && m < 11 && [['Off-season'], `Skiing on the cable ${MIESM[m - 1]}, ${serie(c.T[i].sets.length)}.`] },
  c => { const i = c.T.findIndex(t => /wyciskanie hantli na skosie/.test(npl(t.name)) && t.rec), t = c.T[i]; return t && [['On the incline', t.top.w > c.h(t).top && 'Bigger dumbbells'], `${t.label} ${top(t)}, record.`, i] },
  c => { const i = c.T.findIndex(t => /arnold/.test(npl(t.name)) && t.rec); return i >= 0 && [['Arnold'], `${c.T[i].label} ${top(c.T[i])}, record.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie.*neutral/.test(npl(t.name))); return i >= 0 && [['Neutral ground'], `Pull-ups with a neutral grip: ${repsTxt(c.T[i])}.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie/.test(npl(t.name)) && all(t, s => !s.w)); return i >= 0 && [['Just hanging', 'No plates'], `${c.T[i].label} with bodyweight only: ${repsTxt(c.T[i])}.`, i] },
  ...[10, 5, 8, 12].map(r => c => { // równe serie w głównym numerze
    const t = c.lead, n = t.sets.length; if (n < 3 || !all(t, s => s.r === r)) return;
    const w = new Set(t.sets.map(s => s.w)).size > 1 ? `: ${wLine(t)} kg, ${r} reps each` : ` ${top(t)}, ${serie(n)}`;
    return [[r === 5 && 'All fives', fem(n, r), r === 10 && 'Ten for ten', r === 8 && 'All eights'], `${t.label}${w}.`, c.a.lead];
  }),
  c => c.T.length > 3 && c.T.every(t => t.sets.length === 3) && [['Third time lucky', 'Threes all round'], `${c.T.length} exercises, three sets each.`.replace(/^4 ćwiczeń/, '4 exercises')],
  c => c.T.length === 3 && [['Trio'], `Three exercises: ${c.T.map(t => low(t.label)).join(', ')}.`],
  c => c.a.sets >= 24 && [['Double album', 'Long player'], `${serie(c.a.sets)} in one workout.`],
  c => c.only('nogi') && [['Ground floor', 'Bottom shelf'], `Legs only, ${serie(c.a.sets)}.`],
  c => c.only('push') && [['Push it away'], `Push only, ${serie(c.a.sets)}.`],
  c => c.only('pull') && [['Pull it in'], `Pull only, ${serie(c.a.sets)}.`],
  c => c.first && [[`First ${MIESM[+c.a.date.slice(5, 7) - 1]}`], 'First workout of the month.'],
  // dalej już tylko liczby: prawdziwe zawsze i prawie zawsze inne
  c => c.lead.top.w > 0 && [[`${kgTxt(c.lead.top.w)} for ${c.lead.top.r}`], `${c.lead.label} ${top(c.lead)}.`, c.a.lead],
  c => TON[Math.floor(c.a.kg / 1000)] && [[TON[Math.floor(c.a.kg / 1000)]], `${Math.round(c.a.kg)} kg in total over ${c.a.sets === 1 ? 'one set' : c.a.sets + ' sets'}.`],
  c => [[`${c.a.reps} times`], `${c.a.reps} ${pl(c.a.reps, 'rep', 'reps', 'reps')}, ${serie(c.a.sets)}.`],
  c => { const [y, m, d] = c.a.date.split('-').map(Number); return [[`${d} ${MIESD[m - 1]}`, `${d} ${MIESD[m - 1]} ${y}`], `${c.a.reps} reps, ${serie(c.a.sets)}.`] },
];

function newMax(c) { // rekord i zarazem najcięższa sztanga w tym boju
  const t = c.lead, n = npl(t.name), w = t.top.w;
  if (!t.rec || !BAR.test(n) || !(w > c.h(t).top)) return;
  const k = count(t, s => s.w === w && s.r === t.top.r), s = `${t.label} ${top(t)}${k > 1 ? ', ' + serie(k) : ''}`;
  const gdzie = /ławce|skosie/.test(n) ? 'off the chest' : /przysiad/.test(n) ? 'on the back' : /martwy/.test(n) ? 'off the floor' : 'bent over';
  if (w === 100) return [[/przysiad/.test(n) ? 'A hundred on the back' : 'A hundred', `A hundred ${gdzie}`], `${s}, the first 100 kg in this exercise.`, c.a.lead];
  return [[kgTxt(w), `${kgTxt(w)} ${gdzie}`], `${s}, record.`, c.a.lead];
}

/* ---------- składanie ---------- */
const list = ws => (Array.isArray(ws) ? ws.slice() : Object.values(ws || {}));
const exOf = w => (w.ex || w.tracks || []).map(e => ({ name: String(e.name || '').trim(), sets: (e.sets || []).filter(s => s.done !== false).map(s => ({ w: num(s.w), r: num(s.r), ...(s.p ? { p: 1 } : {}) })).filter(s => s.r > 0) })).filter(e => e.sets.length);
const order = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.start || 0) - (b.start || 0) || (String(a.id) < String(b.id) ? -1 : 1);

function build(ws, opts) {
  const bw = num(opts?.bw) || 77, reset = Object.fromEntries(Object.entries(opts?.reset || {}).map(([k, v]) => [nz(k), v]));
  const hist = {}, used = new Set(), out = []; let prev = null, streak = 0;
  for (const w of ws) {
    const ex = exOf(w); if (!ex.length) continue;
    const gap = prev ? days(prev, w.date) : 0; streak = gap === 1 ? streak + 1 : prev && gap === 0 ? streak : 1;
    const key = n => { const k = nz(n); return reset[k] && w.date >= reset[k] ? k + '|nowe' : k };
    const h = t => hist[key(t.name)] || { n: 0, best: 0, top: 0, free: 0 };
    const seen = new Set();
    const T = ex.map(e => {
      const E = e.sets.map(s => s.p ? 0 : est(e.name, s, bw)), m = Math.max(...E), k = key(e.name), p = h(e);
      let ti = E.indexOf(m); if (!(m > 0)) ti = e.sets.reduce((b, s, i) => s.w > e.sets[b].w ? i : b, 0);
      const rec = !seen.has(k) && p.best > 0 && m > p.best + 1e-6; if (rec) seen.add(k);
      return { name: e.name, short: shortName(e.name), bw: isBw(e.name), sets: e.sets, top: { ...e.sets[ti] }, rec,
        label: label(e.name), main: isMain(e.name), e: m, fresh: k.endsWith('|nowe') && !p.n && !!hist[nz(e.name)], old: !!reset[nz(e.name)] && !k.endsWith('|nowe') };
    });
    // główny numer: rekord w ciężkim boju, potem najcięższy główny bój, potem najcięższe z reszty
    const heavy = f => T.reduce((b, t, i) => f(t) && (b < 0 || t.e > T[b].e) ? i : b, -1);
    let lead = heavy(t => t.main && t.rec); const mainRec = lead >= 0;
    if (lead < 0) lead = heavy(t => t.main); if (lead < 0) lead = heavy(t => !CORE.test(npl(t.name))); if (lead < 0) lead = 0;
    const a = {
      id: w.id, nr: out.length + 1, date: w.date, type: w.name || w.type || 'Workout', title: '', sub: '', tracks: null,
      sets: T.reduce((s, t) => s + t.sets.length, 0), reps: T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.r, 0), 0),
      kg: Math.round(T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.w * y.r, 0), 0) * 100) / 100,
      rec: T.filter(t => t.rec).length, lead, gap, parts: [...new Set(T.map(t => part(t.name)))],
    };
    const c = { a, T, h, streak, lead: T[lead], first: !!prev && prev.slice(0, 7) !== w.date.slice(0, 7), only: p => a.parts.every(x => x === p || x === 'inne') && a.parts.includes(p), has: re => T.some(t => re.test(npl(t.name))),
      novel: (re, names, extra = '') => { const t = T.find(t => re.test(npl(t.name))); return t && !h(t).n && [names, `${t.label}${extra}: ${top(t)}, ${serie(t.sets.length)}, first time in the discography.`] } };
    pick: for (const rule of RULES) {
      const o = rule(c); if (!o) continue;
      for (const t of o[0]) if (t && !used.has(t)) { a.title = t; a.sub = o[1]; if (!mainRec && o[2] >= 0) a.lead = o[2]; break pick }
    }
    if (!a.title) { a.title = `${w.date}`; a.sub = `${serie(a.sets)}.` }
    used.add(a.title);
    a.tracks = T.map(({ name, short, bw, sets, top, rec, old }) => old ? { name, short, bw, sets, top, rec, old } : { name, short, bw, sets, top, rec });
    for (const e of ex) {
      const k = key(e.name), p = hist[k] || (hist[k] = { n: 0, best: 0, top: 0, free: 0, d: '' });
      if (p.d !== w.id) { p.n++; p.d = w.id }
      for (const s of e.sets) { if (s.p) continue; p.best = Math.max(p.best, est(e.name, s, bw)); p.top = Math.max(p.top, s.w); if (!s.w) p.free = Math.max(p.free, s.r) }
    }
    prev = w.date; out.push(a);
  }
  return out;
}

/** Wszystkie płyty od najstarszej. Trening rozpoczęty i niezakończony (start bez end) nie jest jeszcze płytą.
    opts: {bw: masa ciała do podciągania, reset: {nazwa: data nowej techniki}}. */
export const albums = (workouts, opts) => build(list(workouts).filter(w => w && w.date && !(w.start && !w.end)).sort(order), opts);
