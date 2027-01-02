/* PŁYTY: z historii treningów robi dyskografię. Bez DOM i bez losowości; z zewnątrz tylko lista ćwiczeń.
   Tytuł zależy tylko od tego treningu i wcześniejszych, więc nowa płyta nigdy nie zmienia tytułów starych. */
import { raz, zPamiecia, MND as MIESD } from './util.js?v=1.68.0';
import { jp } from './trening.js?v=1.68.0';

import { CW } from './cwiczenia.js?v=1.68.0';

const num = x => { const v = parseFloat(String(x ?? '').replace(',', '.')); return isFinite(v) ? v : 0 };
const nz = zPamiecia(s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' '), 2000);
export const kgTxt = x => String(Math.round(x * 100) / 100).replace('.', ',');
const DAY = 864e5, days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
const pl = (n, a, b, c) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const serie = n => `${n} ${pl(n, 'seria', 'serie', 'serii')}`;
export const MIESM = ['w styczniu', 'w lutym', 'w marcu', 'w kwietniu', 'w maju', 'w czerwcu', 'w lipcu', 'w sierpniu', 'we wrześniu', 'w październiku', 'w listopadzie', 'w grudniu'];

/* ---------- nazwy ---------- */
// [wzorzec, krótka nazwa na zablokowany ekran, nazwa w zdaniu, zwykłymi słowami dla kogoś, kto robi to pierwszy raz]; pierwszy pasujący wygrywa
const NAMES = [
  [/sztangi na ławce/, 'ŁAWKA', 'Ławka'], [/hantli na ławce/, 'ŁAWKA HANTLE', 'Ławka hantlami'],
  [/wyciskanie sztangi na skosie/, 'SKOS SZTANGA', 'Skos sztangą'], [/wyciskanie hantli na skosie/, 'SKOS HANTLE', 'Skos hantlami'],
  [/ohp|żołniersk/, 'OHP', 'OHP', 'sztanga nad głowę, na stojąco'], [/sztangi siedząc/, 'BARKI SZTANGA', 'Sztanga nad głowę siedząc'], [/hantli siedząc/, 'BARKI HANTLE', 'Hantle nad głowę siedząc'],
  [/arnold/, 'ARNOLD', 'Wyciskanie Arnolda'], [/javelin/, 'JAVELIN', 'Javelin press'], [/landmine 180/, 'LANDMINE 180', 'Landmine 180°'], [/landmine/, 'LANDMINE', 'Landmine press'],
  [/odwrotne rozpiętki/, 'TYŁ BARKU', 'Odwrotne rozpiętki'], [/rozpiętki na maszynie/, 'ROZPIĘTKI', 'Rozpiętki na maszynie'], [/rozpiętki na bramie/, 'BRAMA', 'Rozpiętki na bramie'],
  [/poręczach|dipy/, 'DIPY', 'Pompki na poręczach'], [/wznosy bokiem na wyciągu/, 'BOKI WYCIĄG', 'Wznosy bokiem na wyciągu'], [/wznosy bokiem/, 'BOKI', 'Wznosy bokiem'],
  [/ramion nad głową/, 'TRICEPS GÓRA', 'Triceps nad głową'], [/ramion z link/, 'TRICEPS LINKI', 'Triceps na linkach'], [/prostowanie ramion/, 'TRICEPS', 'Triceps na wyciągu'], [/francuskie/, 'FRANCUSKIE', 'Wyciskanie francuskie'],
  [/martwy ciąg rumuński/, 'RUMUŃSKI', 'Martwy ciąg rumuński'], [/martwy ciąg/, 'MARTWY', 'Martwy ciąg'],
  [/podciąganie.*neutraln/, 'DRĄŻEK NEUTRAL', 'Podciąganie neutralnie'], [/podciąganie/, 'DRĄŻEK', 'Podciąganie'],
  [/wiosłowanie sztangą/, 'WIOSŁO SZTANGA', 'Wiosłowanie sztangą'], [/wiosłowanie hantl/, 'WIOSŁO HANTEL', 'Wiosłowanie hantlem'], [/wiosłowanie.*wyciąg/, 'WIOSŁO WYCIĄG', 'Wiosłowanie na wyciągu'],
  [/wiosłowanie t-/, 'WIOSŁO T', 'Wiosłowanie T-sztangą'], [/wiosłowanie.*maszyn/, 'WIOSŁO MASZYNA', 'Wiosłowanie na maszynie'],
  [/ściąganie.*wąsko/, 'ŚCIĄGANIE WĄSKO', 'Ściąganie wąsko'], [/ściąganie/, 'ŚCIĄGANIE', 'Ściąganie drążka'], [/face pull/, 'FACE PULL', 'Face pull'], [/narciarz/, 'NARCIARZ', 'Narciarz na wyciągu'],
  [/uginanie ramion ze sztangą/, 'BICEPS SZTANGA', 'Biceps sztangą'], [/uginanie ramion z hantl/, 'BICEPS HANTLE', 'Biceps hantlami'], [/uginanie hantli na skosie/, 'BICEPS SKOS', 'Biceps na skosie'], [/młotk/, 'MŁOTKI', 'Uginanie młotkowe'], [/modlitew/, 'MODLITEWNIK', 'Uginanie na modlitewniku'],
  [/bułgar/, 'BUŁGARSKI', 'Przysiad bułgarski'], [/przysiad/, 'PRZYSIAD', 'Przysiad'], [/suwnic/, 'SUWNICA', 'Suwnica'], [/hip thrust/, 'HIP THRUST', 'Hip thrust', 'biodra w górę ze sztangą'],
  [/uginanie nóg/, 'DWÓJKI', 'Uginanie nóg'], [/prostowanie nóg/, 'CZWÓRKI', 'Prostowanie nóg'], [/wspięcia/, 'ŁYDKI', 'Wspięcia na palce'],
  [/plank/, 'PLANK', 'Plank'], [/allah/, 'ALLAHY', 'Allahy', 'brzuch: skłony z liną, klęcząc'], [/unoszenie nóg/, 'NOGI W ZWISIE', 'Unoszenie nóg w zwisie'], [/kolan do klatki/, 'KOLANA', 'Przyciąganie kolan'],
  [/russian twist/, 'TWIST', 'Russian twist'], [/pallof/, 'PALLOF', 'Pallof press'], [/shoulder taps/, 'SHOULDER TAPS', 'Shoulder taps'],
];
const nameRow = zPamiecia(n => { const x = nz(n); return NAMES.find(([re]) => re.test(x)) }, 2000);
const FILL = /^(na|z|ze|w|do|i|o|od|przy|the)$/i;
/** Krótka nazwa wersalikami. Nieznane ćwiczenie: bez nawiasów i przyimków, całe słowa do 16 znaków. */
export const shortName = name => {
  const k = odmiana(name) ? null : nameRow(name); if (k) return k[1];
  const ws = String(name || '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).filter(x => x && !FILL.test(x));
  if (ws.length > 1 && /^wyciskanie$/i.test(ws[0])) ws.shift();
  let o = '';
  for (const w of ws) { if (o && (o + ' ' + w).length > 16) break; o = o ? o + ' ' + w : w }
  if (o.length > 16) o = o.slice(0, 15) + '.';
  return o.toLocaleUpperCase('pl') || 'ĆWICZENIE';
};
// To samo dla ćwiczeń z gotowych planów, których nazwa nic nie mówi nowej osobie. Tylko pełna nazwa z listy: odmiana na innym sprzęcie to inny ruch. Najwyżej 40 znaków
const OPIS = new Map(`Wyciskanie sztangi na ławce|leżąc, sztanga w górę znad klatki
Wyciskanie sztangi na skosie|na skośnej ławce, sztanga w górę
Wyciskanie hantli na skosie|na skośnej ławce, hantle w górę
Wyciskanie Arnolda|siedząc, hantle w górę z obrotem dłoni
Wyciskanie francuskie|leżąc, zginasz łokcie, sztanga nad czoło
Rozpiętki na maszynie|siedząc, uchwyty razem przed klatką
Rozpiętki na bramie|stojąc, linki z boków przed klatkę
Wznosy bokiem|hantle w bok, do wysokości barków
Prostowanie ramion na wyciągu|stojąc przy maszynie, drążek w dół
Prostowanie ramion z linkami|stojąc przy maszynie, lina w dół
Face pull|stojąc przy maszynie, lina do twarzy
Martwy ciąg|sztanga z podłogi, plecy proste
Martwy ciąg rumuński|sztanga wzdłuż nóg, biodra w tył
Wiosłowanie sztangą|w pochyleniu, sztanga do brzucha
Wiosłowanie hantlem|z ręką na ławce, hantel do biodra
Wiosłowanie na wyciągu dolnym|siedząc przy maszynie, uchwyt do brzucha
Ściąganie drążka wyciągu|siedząc przy maszynie, drążek do klatki
Podciąganie chwytem neutralnym|na drążku, dłonie naprzeciw siebie
Przysiad bułgarski|tylna stopa na ławce, schodzisz w dół
Wypychanie na suwnicy|siedząc na maszynie, nogami od siebie
Uginanie nóg leżąc|leżąc na brzuchu, pięty do pośladków
Prostowanie nóg siedząc|na maszynie, nogi do wyprostu
Uginanie młotkowe|hantle do barków, kciuki w górze
Uginanie ramion ze sztangą|stojąc, sztanga w górę, zginasz łokcie
Uginanie ramion z hantlami|stojąc, hantle w górę, zginasz łokcie
Przysiad ze sztangą|sztanga na plecach, kucasz i wstajesz
Podciąganie na drążku|wisisz na drążku, broda nad drążek
Pompki na poręczach|na poręczach, na rękach w dół i w górę
Unoszenie nóg w zwisie|wisisz na drążku, nogi w górę
Wspięcia na palce|stojąc na krawędzi, pięty w górę i w dół`.split('\n').map(x => { const [a, b] = x.split('|'); return [nz(a), b] }));
export const prosto = n => OPIS.get(nz(n)) || (nameRow(n) || [])[3] || '';
// Odmiana z listy („Przysiad goblet”), którą skrót zlałby ze zwykłym ćwiczeniem („Przysiad”), zostaje pod pełną nazwą
const skrot = n => (nameRow(n) || [])[2], OGOLNE = raz(() => new Set(CW.slice(0, 45).map(skrot))), DALSZE = raz(() => new Set(CW.slice(45).map(nz))), odmiana = n => DALSZE().has(nz(n)) && OGOLNE().has(skrot(n));
/** Nazwa ćwiczenia na liście. Skrót tylko ze słów, które są w pełnej nazwie („Ławka” z „Wyciskanie sztangi na ławce”). Inne słowa („Biceps hantlami” przy „Uginanie ramion z hantlami”)
    wyglądały na jednym ekranie jak dwa ćwiczenia, bo otwarte ćwiczenie stoi tam pod pełną nazwą. */
const rdz = s => s.toLowerCase().replace(/ą/g, 'a').replace(/ę/g, 'e').split(/[^a-ząćęłńóśźż0-9°-]+/).filter(x => x.length > 2).map(x => x.slice(0, 3));
export const label = zPamiecia(n => { const k = odmiana(n) ? null : nameRow(n), p = String(n || 'Ćwiczenie').trim(), w = k && rdz(p); return k && rdz(k[2]).every(x => w.includes(x)) ? k[2] : p }, 2000);

const BWX = /podciąganie|poręczach|dipy/;                       // masa ciała + dociążenie
const CORE = /unoszenie nóg|kolan do klatki|russian twist|shoulder taps|plank/; // bez ciężaru liczą się powtórzenia
const isBwx = n => BWX.test(nz(n)), isBw = n => isBwx(n) || CORE.test(nz(n));
const MAIN = /na ławce|na skosie|ohp|żołniersk|przysiad ze|martwy|wiosłowanie sztangą|podciąganie|wyciskanie sztangi siedząc/;
const isMain = n => MAIN.test(nz(n)) && !/uginanie|rozpiętki/.test(nz(n));
const BAR = /wyciskanie sztangi na|przysiad ze|martwy|wiosłowanie sztangą/;

/** „102,5 × 6”, „+20 × 5”, „8 powt.” */
export function setTxt(name, w, r) {
  w = num(w); r = num(r); const j = jp(name); // plank: „45 s”, a nie „45 powt.”
  if (!(w > 0)) return r > 0 ? `${r} ${j}` : '';
  const k = (isBwx(name) ? '+' : '') + kgTxt(w);
  return r > 0 ? `${k} × ${r}${j === 's' ? ' s' : ''}` : `${k} kg`;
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
const part = n => { n = nz(n); return LEGS.test(n) ? 'nogi' : PULL.test(n) ? 'pull' : PUSH.test(n) ? 'push' : 'inne' };

/* ---------- tytuły ---------- */
const DYCH = { 40: 'Cztery dychy', 50: 'Pół setki', 60: 'Sześć dych', 70: 'Siedem dych', 80: 'Osiem dych', 90: 'Dziewięć dych', 100: 'Setka nad głowę' };
const ILE = ['', 'Jedna', 'Dwie', 'Trzy', 'Cztery', 'Pięć', 'Sześć', 'Siedem', 'Osiem'];
const FEM = { 5: ['piątki', 'piątek'], 8: ['ósemki', 'ósemek'], 10: ['dychy', 'dych'], 12: ['dwunastki', 'dwunastek'] };
const PLUS = { 5: 'pięć', 10: 'dziesięć', 15: 'piętnaście', 20: 'dwadzieścia', 25: 'dwadzieścia pięć', 30: 'trzydzieści', 40: 'czterdzieści', 50: 'pięćdziesiąt' };
const TON = ['', 'Tona', 'Dwie tony', 'Trzy tony', 'Cztery tony', 'Pięć ton', 'Sześć ton', 'Siedem ton', 'Osiem ton', 'Dziewięć ton', 'Dziesięć ton', 'Jedenaście ton', 'Dwanaście ton'];
const fem = (n, r) => ILE[n] && FEM[r] ? `${ILE[n]} ${FEM[r][n < 5 ? 0 : 1]}` : null;
const all = (t, f) => t.sets.every(f), count = (t, f) => t.sets.filter(f).length;
const repsTxt = t => t.sets.map(s => s.r).join(', ');
const top = t => setTxt(t.name, t.top.w, t.top.r);
// „80, 90 i 100”: kolejne ciężary bez powtórek
const wLine = t => { const o = t.sets.map(s => s.w).filter((w, i, a) => !i || w !== a[i - 1]).map(kgTxt); return o.length > 1 ? o.slice(0, -1).join(', ') + ' i ' + o.at(-1) : o[0] };
const low = s => /^(OHP|T-)/.test(s) ? s : s[0].toLowerCase() + s.slice(1);

/* Reguły od najmocniejszej. Każda zwraca [tytuły do wyboru, zdanie, numer którego dotyczy?] albo nic.
   Tytuł bierze się z pierwszej reguły, która ma jeszcze wolny wariant. */
const RULES = [
  c => c.a.nr === 1 && [['Intro'], 'Pierwszy trening w tej dyskografii.'],
  c => c.a.gap >= 28 && [['Powrót', 'Wyjście z podziemia', 'Reaktywacja', 'Drugie wejście'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => c.T.length === 2 && c.only('nogi') && [['Na dwie nogi'], `Dwa ćwiczenia: ${low(c.T[0].label)} ${top(c.T[0])} i ${low(c.T[1].label)} ${top(c.T[1])}.`],
  c => /ławce|przysiad|martwy|na skosie/.test(nz(c.lead.name)) && newMax(c),
  c => { // najwięcej powtórzeń podciągania na samej masie
    const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && c.h(t).n && all(t, s => !s.w) && Math.max(...t.sets.map(s => s.r)) > c.h(t).free && c.h(t).free > 0);
    if (i < 0) return; const r = Math.max(...c.T[i].sets.map(s => s.r)); if (r < 10) return;
    return [[{ 10: 'Dycha z wisu', 12: 'Tuzin', 15: 'Piętnastka z wisu', 20: 'Dwudziestka z wisu' }[r], `${r} na drążku`], `${c.T[i].label}: ${r} powtórzeń w serii, najwięcej do tej pory w tym ćwiczeniu.`, i];
  },
  c => newMax(c),
  c => { const i = c.T.findIndex(t => t.fresh); return i >= 0 && [['Od zera', 'Nowa technika'], `${c.T[i].label} nową techniką, rekord liczony od zera.`, i] },
  c => c.T.length === 1 && [['Singiel', 'Solo', 'Jeden numer'], `Jedno ćwiczenie: ${low(c.lead.label)} ${top(c.lead)}, ${serie(c.lead.sets.length)}.`],
  c => c.a.gap >= 14 && [['Reedycja', 'Po przerwie', 'Druga tura', 'Dogrywka'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => /ohp|żołniersk/.test(nz(c.lead.name)) && c.lead.rec && (() => {
    const { w } = c.lead.top, n = count(c.lead, s => s.w === w && s.r === c.lead.top.r);
    const five = n >= 5 && c.lead.top.r === 5, s = `OHP ${top(c.lead)}${n > 1 ? ', ' + serie(n) : ''}, rekord.`;
    return [[DYCH[w], five && 'Pięć piątek', `${kgTxt(w)} nad głowę`], s, c.a.lead];
  })(),
  c => { // odliczanie: ten sam ciężar, za każdym razem jedno powtórzenie mniej
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, (s) => s.w === t.sets[0].w) && t.sets.every((s, j) => !j || s.r === t.sets[j - 1].r - 1));
    return i >= 0 && [['Odliczanie', 'Schodzenie'], `${c.T[i].label}${c.T[i].sets[0].w ? ' ' + kgTxt(c.T[i].sets[0].w) + ' kg' : ''}: ${repsTxt(c.T[i])}.`, i];
  },
  c => { // pięć serii po pięć
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.length === 5 && all(t, s => s.r === 5 && s.w === t.sets[0].w));
    return i >= 0 && [['Pięć piątek', 'Pięć na pięć'], `${c.T[i].label} ${top(c.T[i])}, 5 serii.`, i];
  },
  c => ['nogi', 'push', 'pull'].every(p => c.a.parts.includes(p)) && [['Pełny skład'], 'Nogi, wyciskanie i przyciąganie w jednym treningu.'],
  c => c.has(/bułgar/) && c.has(/rumuński/) && [['Bałkany'], 'Przysiad bułgarski i martwy ciąg rumuński w jednym treningu.'],
  c => c.novel(/russian twist/, ['Twist']), c => c.novel(/javelin/, ['Oszczep'], ', czyli oszczep'), c => c.novel(/modlitew/, ['Modlitewnik']),
  c => c.novel(/francuskie/, ['Po francusku']), c => c.novel(/landmine/, ['Pole minowe']), c => c.novel(/hip thrust/, ['Biodra']), c => c.novel(/plank/, ['Deska']), c => c.novel(/suwnic/, ['Suwnica']),
  c => { // setka
    const i = c.T.findIndex(t => t.main && !t.bw && t.sets.some(s => s.w === 100)); if (i < 0) return;
    const t = c.T[i], n = count(t, s => s.w === 100), ten = count(t, s => s.w === 100 && s.r >= 10);
    const s = `${t.label} ${setTxt(t.name, 100, Math.max(...t.sets.filter(s => s.w === 100).map(s => s.r)))}`;
    const more = t.sets.at(-1).w > 100 ? `, potem ${setTxt(t.name, t.sets.at(-1).w, t.sets.at(-1).r)}` : '';
    if (ten === 1) return [['Stówa na dziesięć'], s + '.', i];
    if (ten > 1) return [[ten === 2 ? 'Dwie stówy' : ILE[ten] + (ten < 5 ? ' stówy' : ' stów')], `${s}, ${serie(ten)}${more}.`, i];
    if (n > 2 && ILE[n]) return [[ILE[n] + (n < 5 ? ' setki' : ' setek'), 'Sto razy ' + low(ILE[n])], `${s}, ${serie(n)}.`, i];
  },
  c => { // coraz cięższe serie
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && new Set(t.sets.map(s => s.w)).size >= 3 && t.sets.every((s, j) => !j || s.w >= t.sets[j - 1].w));
    return i >= 0 && [part(c.T[i].name) === 'nogi' ? ['Schody'] : ['Drabina', 'Pod górę'], `${c.T[i].label}: ${wLine(c.T[i])} kg, seria po serii.`, i];
  },
  c => { // piątki na drążku
    const i = c.T.findIndex(t => isBwx(t.name) && t.sets.length >= 4 && all(t, s => s.r === 5)); if (i < 0) return;
    const t = c.T[i], w = Math.max(...t.sets.map(s => s.w)), n = count(t, s => s.w === w);
    if (!w) return [['Piątki bez plusa'], `${t.label}: ${t.sets.length} × 5 na samej masie ciała.`, i];
    return [[n === t.sets.length && PLUS[w] && 'Plus ' + PLUS[w], 'Piątka z plusem', `Plus ${kgTxt(w)}`], `${t.label} ${setTxt(t.name, w, 5)}, ${serie(n)}.`, i];
  },
  c => { // ostatnia seria krótsza o jedno
    const i = c.T.findIndex(t => t.main && t.sets.length >= 4 && all(t, s => s.w === t.sets[0].w) && t.sets.every((s, j) => s.r === t.sets[0].r - (j === t.sets.length - 1 ? 1 : 0)));
    return i >= 0 && [['Brakło jednego'], `${c.T[i].label}: ${repsTxt(c.T[i])}.`, i];
  },
  c => c.a.gap >= 10 && [['Wznowienie', 'Dodruk'], `Pierwszy trening od ${c.a.gap} dni.`],
  c => c.T.length === 2 && [['Epka', 'Dwie strony', 'Duet', 'Split'], `Dwa ćwiczenia: ${low(c.T[0].label)} i ${low(c.T[1].label)}.`],
  c => c.T.length === 3 && c.T.every(t => t.sets.length === 3) && [['Trzy po trzy'], 'Trzy ćwiczenia, każde po trzy serie.'],
  c => c.streak === 3 && [['Trylogia', 'Trzeci z rzędu'], 'Trzeci dzień treningu z rzędu.'],
  c => c.streak === 4 && [['Cztery czwarte', 'Cztery na cztery', 'Czwarty z rzędu'], 'Czwarty dzień treningu z rzędu.'],
  c => c.streak > 4 && [['Bez pauzy', `${c.streak} dni ciągiem`], `${c.streak}. dzień treningu z rzędu.`],
  c => { const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && t.sets.length === 4 && all(t, s => !s.w && s.r === 10)); return i >= 0 && [['Czterdziestka', 'Dychy na drążku'], `${c.T[i].label}: 4 × 10 na samej masie ciała.`, i] },
  c => { const i = c.T.findIndex(t => /narciarz/.test(nz(t.name))), m = +c.a.date.slice(5, 7); return i >= 0 && m > 3 && m < 11 && [['Poza sezonem'], `Narciarz na wyciągu ${MIESM[m - 1]}, ${serie(c.T[i].sets.length)}.`] },
  c => { const i = c.T.findIndex(t => /wyciskanie hantli na skosie/.test(nz(t.name)) && t.rec), t = c.T[i]; return t && [['Na skos', t.top.w > c.h(t).top && 'Większe hantle'], `${t.label} ${top(t)}, rekord.`, i] },
  c => { const i = c.T.findIndex(t => /arnold/.test(nz(t.name)) && t.rec); return i >= 0 && [['Arnold'], `${c.T[i].label} ${top(c.T[i])}, rekord.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie.*neutral/.test(nz(t.name))); return i >= 0 && [['Neutralny grunt'], `Podciąganie chwytem neutralnym: ${repsTxt(c.T[i])}.`, i] },
  c => { const i = c.T.findIndex(t => /podciąganie/.test(nz(t.name)) && all(t, s => !s.w)); return i >= 0 && [['Wisi mi to', 'Bez talerzy'], `${c.T[i].label} na samej masie ciała: ${repsTxt(c.T[i])}.`, i] },
  ...[10, 5, 8, 12].map(r => c => { // równe serie w głównym numerze
    const t = c.lead, n = t.sets.length; if (n < 3 || !all(t, s => s.r === r)) return;
    const w = new Set(t.sets.map(s => s.w)).size > 1 ? `: ${wLine(t)} kg, wszystko po ${r}` : ` ${top(t)}, ${serie(n)}`;
    return [[r === 5 && 'Same piątki', fem(n, r), r === 10 && 'Dycha w dychę', r === 8 && 'Same ósemki'], `${t.label}${w}.`, c.a.lead];
  }),
  c => c.T.length > 3 && c.T.every(t => t.sets.length === 3) && [['Do trzech razy', 'Równo po trzy'], `${c.T.length} ćwiczeń, każde po trzy serie.`.replace(/^4 ćwiczeń/, '4 ćwiczenia')],
  c => c.T.length === 3 && [['Trio'], `Trzy ćwiczenia: ${c.T.map(t => low(t.label)).join(', ')}.`],
  c => c.a.sets >= 24 && [['Podwójny album', 'Długa płyta'], `${serie(c.a.sets)} w jednym treningu.`],
  c => c.only('nogi') && [['Parter', 'Dolna półka'], `Same nogi, ${serie(c.a.sets)}.`],
  c => c.only('push') && [['Od siebie'], `Sam push, ${serie(c.a.sets)}.`],
  c => c.only('pull') && [['Do siebie'], `Sam pull, ${serie(c.a.sets)}.`],
  c => c.first && [[`Pierwszy ${MIESM[+c.a.date.slice(5, 7) - 1]}`], 'Pierwszy trening tego miesiąca.'],
  // dalej już tylko liczby: prawdziwe zawsze i prawie zawsze inne
  c => c.lead.top.w > 0 && [[`${kgTxt(c.lead.top.w)} na ${c.lead.top.r}`], `${c.lead.label} ${top(c.lead)}.`, c.a.lead],
  c => TON[Math.floor(c.a.kg / 1000)] && [[TON[Math.floor(c.a.kg / 1000)]], `Razem ${Math.round(c.a.kg)} kg w ${c.a.sets === 1 ? 'jednej serii' : c.a.sets + ' seriach'}.`],
  c => [[`${c.a.reps} razy`], `${c.a.reps} ${pl(c.a.reps, 'powtórzenie', 'powtórzenia', 'powtórzeń')}, ${serie(c.a.sets)}.`],
  c => { const [y, m, d] = c.a.date.split('-').map(Number); return [[`${d} ${MIESD[m - 1]}`, `${d} ${MIESD[m - 1]} ${y}`], `${c.a.reps} powtórzeń, ${serie(c.a.sets)}.`] },
];

function newMax(c) { // rekord i zarazem najcięższa sztanga w tym boju
  const t = c.lead, n = nz(t.name), w = t.top.w;
  if (!t.rec || !BAR.test(n) || !(w > c.h(t).top)) return;
  const k = count(t, s => s.w === w && s.r === t.top.r), s = `${t.label} ${top(t)}${k > 1 ? ', ' + serie(k) : ''}`;
  const gdzie = /ławce|skosie/.test(n) ? 'z klaty' : /przysiad/.test(n) ? 'na plecach' : /martwy/.test(n) ? 'z ziemi' : 'w opadzie';
  if (w === 100) return [[/przysiad/.test(n) ? 'Sto na plecach' : 'Setka', `Sto ${gdzie}`], `${s}, pierwsze 100 kg w tym ćwiczeniu.`, c.a.lead];
  return [[kgTxt(w), `${kgTxt(w)} ${gdzie}`], `${s}, rekord.`, c.a.lead];
}

/* ---------- składanie ---------- */
const list = ws => (Array.isArray(ws) ? ws.slice() : Object.values(ws || {}));
const exOf = w => (w.ex || w.tracks || []).map(e => ({ name: String(e.name || '').trim(), sets: (e.sets || []).filter(s => s.done !== false).map(s => ({ w: num(s.w), r: num(s.r), ...(s.p ? { p: 1 } : {}) })).filter(s => s.r > 0) })).filter(e => e.sets.length);
export const order = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.start || 0) - (b.start || 0) || (String(a.id) < String(b.id) ? -1 : 1);

/** Dyskografia, do której dokłada się treningi po kolei. cofnij() zdejmuje ostatni dołożony razem ze wszystkim, co zmienił, więc po „Zakończ” albo poprawce liczą się tylko płyty od zmienionej wzwyż. */
export function dyskografia(opts) {
  const bw = num(opts?.bw) || 77, reset = Object.fromEntries(Object.entries(opts?.reset || {}).map(([k, v]) => [nz(k), v]));
  const hist = {}, used = new Set(), out = [], slady = []; let prev = null, streak = 0; // slady: co przywrócić po każdym treningu
  function dodaj(w) {
    const ex = exOf(w); if (!ex.length) return void slady.push(null);
    const byl = { prev, streak, h: new Map() }; slady.push(byl);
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
    if (lead < 0) lead = heavy(t => t.main); if (lead < 0) lead = heavy(t => !CORE.test(nz(t.name))); if (lead < 0) lead = 0;
    const a = {
      id: w.id, nr: out.length + 1, date: w.date, type: w.name || w.type || 'Trening', title: '', sub: '', tracks: null,
      sets: T.reduce((s, t) => s + t.sets.length, 0), reps: T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.r, 0), 0),
      kg: Math.round(T.reduce((s, t) => s + t.sets.reduce((x, y) => x + y.w * y.r, 0), 0) * 100) / 100,
      rec: T.filter(t => t.rec).length, lead, gap, parts: [...new Set(T.map(t => part(t.name)))],
    };
    const c = { a, T, h, streak, lead: T[lead], first: !!prev && prev.slice(0, 7) !== w.date.slice(0, 7), only: p => a.parts.every(x => x === p || x === 'inne') && a.parts.includes(p), has: re => T.some(t => re.test(nz(t.name))),
      novel: (re, names, extra = '') => { const t = T.find(t => re.test(nz(t.name))); return t && !h(t).n && [names, `${t.label}${extra}: ${top(t)}, ${serie(t.sets.length)}, pierwszy raz w dyskografii.`] } };
    pick: for (const rule of RULES) {
      const o = rule(c); if (!o) continue;
      for (const t of o[0]) if (t && !used.has(t)) { a.title = t; a.sub = o[1]; if (!mainRec && o[2] >= 0) a.lead = o[2]; break pick }
    }
    if (!a.title) { a.title = `${w.date}`; a.sub = `${serie(a.sets)}.` }
    byl.t = !used.has(a.title); used.add(a.title);
    a.tracks = T.map(({ name, short, bw, sets, top, rec, old }) => old ? { name, short, bw, sets, top, rec, old } : { name, short, bw, sets, top, rec });
    for (const e of ex) {
      const k = key(e.name), b = hist[k], p = byl.h.has(k) ? b : (byl.h.set(k, b), hist[k] = b ? { ...b } : { n: 0, best: 0, top: 0, free: 0, d: '' });
      if (p.d !== w.id) { p.n++; p.d = w.id }
      for (const s of e.sets) { if (s.p) continue; p.best = Math.max(p.best, est(e.name, s, bw)); p.top = Math.max(p.top, s.w); if (!s.w) p.free = Math.max(p.free, s.r) }
    }
    prev = w.date; out.push(a); return a;
  }
  function cofnij() {
    const s = slady.pop(); if (!s) return;
    for (const [k, b] of s.h) if (b) hist[k] = b; else delete hist[k];
    const a = out.pop(); if (s.t) used.delete(a.title); ({ prev, streak } = s); return a;
  }
  return { out, dodaj, cofnij };
}

/** Wszystkie płyty od najstarszej. Trening rozpoczęty i niezakończony (start bez end) nie jest jeszcze płytą.
    opts: {bw: masa ciała do podciągania, reset: {nazwa: data nowej techniki}}. */
export const albums = (workouts, opts) => { const d = dyskografia(opts); list(workouts).filter(w => w && w.date && !(w.start && !w.end)).sort(order).forEach(d.dodaj); return d.out };
