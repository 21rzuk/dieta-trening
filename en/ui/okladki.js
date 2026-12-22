/* Okładki płyt SZLIF. Czarno-białe, liczone z danych treningu, bez losowości między odsłonami.
   cover(canvas, album, size) | ready()
   Zasady katalogu:
   - 24 kompozycje w 4 grupach; grupę wybiera nr płyty, więc płyty bliższe niż 4 numery nigdy nie mają tej samej.
   - Normalne wydanie: czarny albo betonowy papier. Biały papier i naklejka REKORD tylko na płytach z rekordem.
   - Pełny kształt to kilogramy, pusty w środku (sam kontur) to masa ciała.
   Rysunek w układzie 1000 x 1000, skalowany do size. Bez ctx.filter i letterSpacing (Safari). */

import {wz} from '../core/jezyk.js?v=1.25.6';
const url = f => new URL('../../fonts/' + f, import.meta.url).href;
const LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const EXT = 'U+0100-02BA,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+2113';
const A = 'SzlifAnton', B = 'SzlifCond', A_F = 'px ' + A + ',Impact,sans-serif', B_F = 'px ' + B + ',"Arial Narrow",sans-serif';
let loading;
export function ready() {
  return loading || (loading = Promise.all([
    [A, 'anton-latin-400-normal.woff2', '400', LAT], [A, 'anton-latin-ext-400-normal.woff2', '400', EXT],
    [B, 'barlow-condensed-latin-700-normal.woff2', '700', LAT], [B, 'barlow-condensed-latin-ext-700-normal.woff2', '700', EXT],
  ].map(async ([n, f, weight, unicodeRange]) => {
    const ff = new FontFace(n, `url(${url(f)}) format("woff2")`, { weight, unicodeRange });
    document.fonts.add(ff); await ff.load();
  })).then(() => { MEM.clear(); }, () => { MEM.clear(); }));
}

/* ---------- narzędzia ---------- */
const TAU = Math.PI * 2, { min, max, abs, floor, ceil, round, sqrt, sin, cos, PI } = Math;
const sum = (a, f = x => x) => a.reduce((s, x) => s + f(x), 0);
const clamp = (x, a, b) => max(a, min(b, x));
const fmt = n => String(round(n * 100) / 100).replace(',', '.');
const thou = n => String(round(n)).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const BLK = '#0a0a0a', WHT = '#f4f4f4';
const PAL = {
  czarny: { p: BLK, i: WHT, a: '#1c1c1c', b: '#3a3a3a', c: '#7c7c7c', d: '#b8b8b8' },
  beton: { p: '#9b9b9b', i: BLK, a: '#8a8a8a', b: '#707070', c: '#444444', d: '#262626' },
  bialy: { p: '#ffffff', i: BLK, a: '#e9e9e9', b: '#cfcfcf', c: '#8c8c8c', d: '#4a4a4a' },
};

const MEM = new Map();
let mctx;
function met(font, t) { // wymiary tekstu przy 100 px: szerokość, góra, dół
  const k = font + '|' + t; let m = MEM.get(k);
  if (!m) {
    if (!mctx) mctx = document.createElement('canvas').getContext('2d');
    mctx.font = (font === B ? '700 100' + B_F : '100' + A_F);
    const q = mctx.measureText(t);
    m = { w: q.width, l: q.actualBoundingBoxLeft, r: q.actualBoundingBoxRight, a: q.actualBoundingBoxAscent, d: max(0, q.actualBoundingBoxDescent) };
    if (MEM.size > 4000) MEM.clear();
    MEM.set(k, m);
  }
  return m;
}
const ink = m => m.r + m.l; // szerokość samego rysunku liter
/* Anton: x = lewa krawędź rysunku litery, y = linia bazowa */
function big(c, t, x, y, fs, col, al = 'l') {
  const m = met(A, t), k = fs / 100, w = ink(m) * k;
  c.font = fs + A_F; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.fillText(t, x + m.l * k - (al === 'c' ? w / 2 : al === 'r' ? w : 0), y);
  return w;
}
/* Tekst rozciągnięty dokładnie na prostokąt (rysunek wersalików, akcenty wystają ponad) */
function stretch(c, t, x, y, w, h, col) {
  const m = met(A, t), H = met(A, 'H').a;
  c.save(); c.translate(x, y + h); c.scale(w / ink(m), h / H); c.font = '100' + A_F; c.fillStyle = col; c.textAlign = 'left'; c.fillText(t, m.l, 0); c.restore();
}
/* Barlow Condensed ze światłem między literami; zwraca szerokość */
function capW(t, fs, ls) { return sum([...t], ch => met(B, ch).w) * fs / 100 + ls * ([...t].length - 1); }
function cap(c, t, x, y, fs, col, al = 'l', ls = fs * .1) {
  t = String(t).toUpperCase(); const w = capW(t, fs, ls);
  let q = x - (al === 'c' ? w / 2 : al === 'r' ? w : 0);
  c.font = '700 ' + fs + B_F; c.fillStyle = col; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  for (const ch of t) { c.fillText(ch, q, y); q += met(B, ch).w * fs / 100 + ls; }
  return w;
}
function capArc(c, t, cx, cy, r, ang, fs, col, ls = fs * .12) {
  t = String(t).toUpperCase(); c.font = '700 ' + fs + B_F; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  let a = ang - capW(t, fs, ls) / r / 2;
  for (const ch of t) { const w = met(B, ch).w * fs / 100; a += w / 2 / r; c.save(); c.translate(cx + cos(a) * r, cy + sin(a) * r); c.rotate(a + PI / 2); c.fillText(ch, 0, 0); c.restore(); a += (w / 2 + ls) / r; }
}
/* Łamanie tytułu: największy stopień, który mieści się w ramce, liczony z prawdziwych akcentów i ogonków */
const LW = /^(NA|I|W|Z|O|DO|PO|ZA|OD|BEZ|×|X|A|U|ZE|NR|POD|DLA)$/; // sierotki nie zostają na końcu wiersza
function lay(t, w, h, n, cap1 = 400) {
  const W = String(t).toUpperCase().trim().split(/\s+/), H = met(A, 'H').a; let best;
  const go = (i, L) => {
    if (i === W.length) {
      const ms = L.map(x => met(A, x)); let y = 0; const ys = [];
      ms.forEach((m, j) => { y += j ? max(m.a, H) + H * .11 + (ms[j - 1].d > 6 ? ms[j - 1].d * .8 : 0) : m.a; ys.push(y); });
      const tall = y + ms[ms.length - 1].d, fs = min(w / max(...ms.map(ink)), h / tall, cap1 / H) * 100;
      const pen = L.some((x, j) => j < L.length - 1 && LW.test(x.split(' ').pop())) ? .8 : 1;
      if (!best || fs * pen > best.s * 1.02) best = { s: fs * pen, fs, L, ys: ys.map(v => v * fs / 100), h: tall * fs / 100, w: max(...ms.map(ink)) * fs / 100 };
      return;
    }
    if (L.length === n) return;
    for (let j = i + 1; j <= W.length; j++) go(j, [...L, W.slice(i, j).join(' ')]);
  };
  go(0, []); return best;
}
function title(c, t, x, y, w, h, col, { n = 3, al = 'l', va = 't', cap = 400 } = {}) {
  const b = lay(t, w, h, n, cap), top = y + (va === 'b' ? h - b.h : va === 'm' ? (h - b.h) / 2 : 0), ax = al === 'c' ? x + w / 2 : al === 'r' ? x + w : x;
  b.L.forEach((l, i) => big(c, l, ax, top + b.ys[i], b.fs, col, al));
  return { x: al === 'c' ? ax - b.w / 2 : al === 'r' ? ax - b.w : x, y: top, w: b.w, h: b.h };
}
const odm = a => (floor(a.nr / 24) + floor(a.nr / 4)) % 3; // odmiana kompozycji: powtórka po 24 płytach wygląda inaczej
/* Naklejka obok krótkiego tytułu, a gdy tytuł długi, w podanym miejscu rysunku */
const spot = (b, x, y) => b.w < 634 ? [712, 905 - b.h / 2 - 78] : [x, y];
/* Blok tytułu na całą szerokość: jeden wiersz, a gdy wyszedłby za drobny, dwa; kompozycja zna jego wysokość przed rysowaniem */
function slot(a, w = 904) { const H = met(A, 'H').a, b = lay(a.title, w, 1e4, 1, a.title.length <= 5 ? 225 : 165); return b.fs * H / 100 >= 108 || !/\s/.test(a.title.trim()) ? b : lay(a.title, w, 1e4, 2, 122); }
const put = (c, b, x, y, col, al) => b.L.forEach((l, i) => big(c, l, x, y + b.ys[i], b.fs, col, al));
/* Tytuł na kawałku taśmy, obrócony, z twardym cieniem */
function tape(c, t, x, y, w, h, bg, fg, sh, { n = 2, rot = -1.5, al = 'l', va = 'b' } = {}) {
  const pad = 30, b = lay(t, w - pad * 2, h - pad * 2, n, 190), bw = b.w + pad * 2, bh = b.h + pad * 2;
  const X = al === 'r' ? x + w - bw : al === 'c' ? x + (w - bw) / 2 : x, Y = va === 'b' ? y + h - bh : va === 'm' ? y + (h - bh) / 2 : y;
  c.save(); c.translate(X + bw / 2, Y + bh / 2); c.rotate(rot * PI / 180);
  if (sh) { c.fillStyle = sh; c.fillRect(-bw / 2 + 14, -bh / 2 + 14, bw, bh); }
  c.fillStyle = bg; c.fillRect(-bw / 2, -bh / 2, bw, bh);
  b.L.forEach((l, i) => big(c, l, -bw / 2 + pad, -bh / 2 + pad + b.ys[i], b.fs, fg));
  c.restore(); return { x: X, y: Y, w: bw, h: bh };
}
const box = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
const disc = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
const ring = (c, x, y, r, lw, col) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); };

/* Ziarno: dwa kafle pikseli (czarne i białe drobiny), liczone raz */
let GR;
function grainTiles() {
  if (GR) return GR;
  const R = rng(21), mk = v => { const k = document.createElement('canvas'); k.width = k.height = 256; const x = k.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const q = R(); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = q > .985 ? 230 : q > .9 ? 90 : q > .6 ? 28 : 0; } x.putImageData(d, 0, 0); return k; };
  return GR = [mk(0), mk(255)];
}
function grain(c, k, seed) { // k: siła 0..1; kafel skaluje się z okładką
  c.save(); const s = 1000 / 720;
  grainTiles().forEach((t, i) => { const p = c.createPattern(t, 'repeat'); c.save(); c.globalAlpha = k * (i ? .75 : 1); c.translate(-(seed % 97) * s - i * 60, -(seed % 61) * s); c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, 900, 900); c.restore(); });
  c.restore();
}
function dust(c, R, col, n) { // rysy na folii; bez kropek, bo przy literach udają interpunkcję
  c.strokeStyle = col; c.lineWidth = 1.5; c.globalAlpha = .3; c.beginPath();
  for (let i = 0; i < n; i++) { const x = R() * 1000, y = R() * 1000, a = R() * TAU, l = 20 + R() * 90; c.moveTo(x, y); c.quadraticCurveTo(x + cos(a) * l * .5 + 5, y + sin(a) * l * .5, x + cos(a) * l, y + sin(a) * l); }
  c.stroke(); c.globalAlpha = 1;
}
function wear(c, col, R) { // przetarty karton: obrys krążka w środku koperty
  c.globalAlpha = .07; ring(c, 500, 500, 470, 5, col); ring(c, 500, 500, 462, 2, col); c.globalAlpha = 1;
}

/* ---------- dane ---------- */
const BAR = wz(/sztang|OHP|martwy ciąg|hip thrust/i), NOBAR = wz(/T-sztang|łaman|\bEZ\b|uginanie/i);
const PL_KG = [25, 20, 15, 10, 5, 2.5, 1.25], PL_R = { 25: 1, 20: 1, 15: .89, 10: .73, 5: .52, 2.5: .43, 1.25: .36 }; // średnice talerzy jak w sali
function plates(w) { let s = (w - 20) / 2; const o = []; for (const p of PL_KG) while (s >= p - 1e-6) { o.push(p); s -= p; } return o; }
const wis = t => t.top.w ? '+' + fmt(t.top.w) : String(t.top.r); // gdy tytuł jest o drążku, wielka liczba też
function prep(a) {
  const tr = a.tracks || [], sets = [];
  const top = max(1, ...tr.filter(t => !t.bw).flatMap(t => t.sets.map(s => s.w)));
  tr.forEach((t, k) => { const m = max(1, ...t.sets.map(s => s.w)), mr = max(1, ...t.sets.map(s => s.r)); t.sets.forEach((s, j) => { const bw = !!t.bw || !s.w; sets.push({ w: s.w, r: s.r, k, j, bw, g: bw ? .28 + .3 * min(1, s.r / 12) + .3 * min(1, s.w / 40) : s.w / top, l: s.w ? s.w / m : s.r / mr }); }); });
  const bar = tr.filter(t => !t.bw && BAR.test(t.name) && !NOBAR.test(t.name)).map(t => t.top).sort((x, y) => y.w - x.w)[0];
  const ld = tr[a.lead] || tr[0] || { short: '', sets: [], top: { w: 0, r: 0 } };
  const vol = t => t.bw ? sum(t.sets, s => s.r) * 12 : sum(t.sets, s => s.w * s.r); // tylko do proporcji pasków
  const d = String(a.date).split('-');
  return { tr, sets, bar, ld, top, vols: tr.map(vol), reps: a.reps || sum(sets, s => s.r), n: sets.length, kg: a.kg || 0,
    cat: 'SZLIF ' + String(a.nr).padStart(3, '0'), date: d.length === 3 ? `${d[2]}.${d[1]}.${d[0]}` : a.date, year: d[0], num: /^Pull-up/.test(a.sub || '') && tr.some(t => wz(/^Podciąganie/i).test(t.name)) ? wis(tr.find(t => wz(/^Podciąganie/i).test(t.name))) : ld.top.w ? (ld.bw ? '+' : '') + fmt(ld.top.w) : String(ld.top.r) };
}
const topTxt = t => t.top.w ? (t.bw ? '+' : '') + fmt(t.top.w) + ' × ' + t.top.r : t.top.r + ' REPS';
const M = 48; // margines
/* drobny druk w dwóch rogach tej samej linii */
const meta = (c, D, y, col, x0 = M, x1 = 1000 - M, fs = 25) => { cap(c, D.cat, x0, y, fs, col); cap(c, D.date, x1, y, fs, col, 'r'); };

/* ---------- kompozycje ----------
   Każda dostaje (c, a, D, P, R, px); zwraca miejsce na naklejkę REKORD: [x, y] lewego górnego rogu (240 x 150) */
const K = {
  talerze(c, a, D, P, R) { // gryf od czoła, talerze w prawdziwych proporcjach
    const ps = plates(D.bar.w), flip = R() < .5, cx = flip ? 400 : 600, cy = 400, R0 = 500, s = flip ? 1 : -1;
    const n = ps.length, st = min(34, 130 / n);
    ps.forEach((p, i) => {
      const r = PL_R[p] * R0, x = cx + s * (i - n / 2) * st, y = cy + (i - n / 2) * st * .55;
      disc(c, x - s * st * .8, y - st * .44, r, P.i === BLK ? P.b : '#000');
      disc(c, x, y, r, i % 2 ? P.b : P.i);
      const f = i % 2 ? P.i : P.p, nx = ps[i + 1], hid = nx ? PL_R[nx] * R0 + st * 1.2 : 70, inn = max(hid, r * .72), band = r * .955 - inn;
      ring(c, x, y, r * .955, 5, f);
      if (band > 34) {
        ring(c, x, y, inn, 4, f); const t = fmt(p) + ' KG', fs = min(78, band * .66), q = inn + (band - fs * .7) / 2;
        for (const an of s > 0 ? [-PI / 2, .1, PI + .15] : [-PI / 2, -.15, PI - .1]) capArc(c, t, x, y, q, an, fs, f);
      }
      if (inn - hid > 90) { ring(c, x, y, hid + (inn - hid) * .12, 4, f); for (let k = 0; k < 5; k++) { const an = -PI / 2 + k * TAU / 5, m = hid + (inn - hid) * .62; c.strokeStyle = i % 2 ? P.a : P.p === '#ffffff' ? '#444' : P.p; c.lineWidth = (inn - hid) * .26; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, m, an - .3, an + .3); c.stroke(); c.lineCap = 'butt'; } }
    });
    const ex = cx + s * n / 2 * st, ey = cy + n / 2 * st * .55;
    disc(c, ex, ey, 46, P.p); disc(c, ex, ey, 38, P.c); disc(c, ex, ey, 14, P.p);
    tape(c, a.title, M, 640, 860, 270, P.p, P.i, P.c, { n: 2 });
    box(c, 0, 938, 1000, 62, P.p); meta(c, D, 978, P.i);
    return flip ? [712, 60] : [M, 60];
  },
  cyfra(c, a, D, P, R) { // ciężar poza krawędź
    const t = D.num, v = floor(R() * 3), m = met(A, t), H = met(A, 'H').a, b = slot(a);
    const fs = max(1020 / H * 100, 1240 / ink(m) * 100), w = ink(m) * fs / 100, h = H * fs / 100, s = D.cat + '  /  ' + D.date, sw = capW(s, 25, 2.5) + 40;
    if (v === 2) { stretch(c, t, -50, -130, 1100, 965 - b.h, P.i); put(c, b, M, 905 - b.h, P.i); meta(c, D, 966, P.i); return [735, 640 - b.h]; }
    if (t.length < 3) stretch(c, t, v ? -34 : 60, 105 + b.h, 975, 925 - b.h, P.i); else big(c, t, v ? -w * .05 : 1000 + w * .04, 110 + b.h + h, fs, P.i, v ? 'l' : 'r'); put(c, b, M, M, P.i);
    box(c, v ? 1000 - sw : 0, 950, sw, 50, P.p); cap(c, s, v ? 1000 - sw + 20 : 20, 984, 25, P.i);
    return b.w < 634 ? [712, 56] : [v ? 730 : 30, 775];
  },
  rowki(c, a, D, P) { // ćwierć krążka: seria = rowek, kąt = ciężar, przerwy = powtórzenia
    const b = slot(a), cx = 1000, cy = 1000, r1 = 905 - b.h, r0 = 110, n = D.n, w = (r1 - r0) / n;
    D.sets.forEach((s, i) => {
      const r = r1 - (i + .5) * w, sw = PI / 2 * clamp(s.g, .1, 1), a0 = PI, gap = min(.012, 5 / r);
      c.lineWidth = w * (s.bw ? .22 : .7); c.strokeStyle = s.k % 3 === 1 ? P.c : P.i;
      for (let q = 0; q < s.r; q++) { c.beginPath(); c.arc(cx, cy, r, a0 + sw * q / s.r + gap, a0 + sw * (q + 1) / s.r - gap); c.stroke(); }
    });
    disc(c, cx, cy, 90, P.i); disc(c, cx, cy, 22, P.p); put(c, b, M, M, P.i);
    c.save(); c.translate(M + 24, 952); c.rotate(-PI / 2); cap(c, D.cat + '   ' + D.date, 0, 0, 25, P.i); c.restore();
    return [M, 90 + b.h];
  },
  tasmy(c, a, D, P, R) { // kolaż pasków: pasek = ćwiczenie, wysokość = robota
    const b = slot(a), y0 = b.h + 130, N = D.tr.length, H = 975 - y0, raw = D.vols.map(v => max(.62, sqrt(v / max(...D.vols)))), tot = sum(raw), cols = [[P.i, P.p], [P.b, P.i], [P.d, P.p], [P.p, P.i]], ha = met(A, 'H').a, sg = R() < .5 ? 1 : -1; let y = y0;
    if (P === PAL.beton) { cols[1] = ['#e2e2e2', BLK]; cols[2] = [P.d, '#e2e2e2']; }
    const rows = D.tr.map((t, i) => { const h = H * raw[i] / tot, r = { t, h, i, y }; y += h; return r; }).sort((p, q) => (p.i * 7 + 3) % 5 - (q.i * 7 + 3) % 5);
    rows.forEach(({ t, h, i, y }) => {
      const an = sg * (i % 2 ? -1 : 1) * (.5 + R() * (N > 5 ? 1.1 : 1.8)) * PI / 180, [bg, fg] = cols[i % 4], sh = R(), x0 = -580 + (sh < .4 ? 110 + R() * 90 : 0), x1 = 580 - (sh > .6 ? 110 + R() * 90 : 0), hh = h / 2 + 6;
      c.save(); c.translate(500, y + h / 2); c.rotate(an);
      const tear = d => { c.beginPath(); c.moveTo(x0 + d, -hh + d); c.lineTo(x1 + d, -hh + d); for (let q = 0; q <= 8; q++) c.lineTo(x1 + d + (q % 2 ? -13 : 5), -hh + hh * q / 4 + d); for (let q = 8; q >= 0; q--) c.lineTo(x0 + d + (q % 2 ? 13 : -5), -hh + hh * q / 4 + d); c.fill(); };
      c.fillStyle = 'rgba(0,0,0,.4)'; tear(9); c.fillStyle = bg; tear(0); if (bg === P.p) { c.strokeStyle = P.i; c.lineWidth = 4; c.stroke(); }
      const xl = max(x0, -500) + 48, xr = min(x1, 500) - 48, q = topTxt(t), mt = met(A, t.short), mq = met(A, q); let fs = min(h * .56, 150) / ha * 100; fs = min(fs, (xr - xl - 40) / (ink(mt) + ink(mq) * .62) * 100);
      const by = fs * ha / 200 - (mt.d > 8 ? mt.d * fs / 250 : 0); big(c, t.short, xl, by, fs, fg); big(c, q, xr, by, fs * .62, fg, 'r'); c.restore();
    });
    box(c, 0, 0, 1000, y0 - 34, P.p); put(c, b, M, 82, P.i); meta(c, D, 60, P.i);
    return [712, 76];
  },
  raster(c, a, D, P, R) { // półton: profil ciężaru serii jako góra z kropek
    const b = slot(a), base = 860 - b.h, g = 25, V = D.sets.map(s => s.g), n = V.length, at = x => { const p = clamp(x / 1000 * n - .5, 0, n - 1), i = floor(p), f = p - i, q = f * f * (3 - 2 * f); return V[i] + ((V[i + 1] ?? V[i]) - V[i]) * q; };
    c.fillStyle = P.i; c.beginPath();
    for (let j = 0; j * g * .866 < base + 20; j++) for (let i = 0; i * g < 1030; i++) {
      const x = i * g + (j % 2 ? g / 2 : 0), y = j * g * .866, e = base - (base - 50) * at(x), f = (y - e) / max(120, base - e); if (f < 0) continue;
      const r = g * .64 * sqrt(clamp(.06 + f * .95 + .16 * sin(x / 1000 * 9 + y / 90), .02, 1)); c.moveTo(x + r, y); c.arc(x, y, r, 0, TAU);
    }
    c.fill(); box(c, 0, base, 1000, 1000 - base, P.i);
    put(c, b, M, 905 - b.h, P.p); meta(c, D, 966, P.p);
    return [M, M];
  },
  kreda(c, a, D, P, R) { // kreski po pięć, każda to jedno powtórzenie
    const b = slot(a), gr = []; D.tr.forEach((t, k) => t.sets.forEach(s => { for (let q = s.r; q > 0; q -= 5) gr.push({ n: min(5, q), k }); }));
    const W = 904, H = 905 - b.h - 90; let cols = 2; while (ceil(gr.length / cols) * (W / cols) * .72 > H) cols++;
    const w = W / cols, h = min(w * 1.05, H / ceil(gr.length / cols)); c.lineCap = 'round';
    gr.forEach((g, i) => {
      const x = M + (i % cols) * w, y = 44 + floor(i / cols) * h, u = w / 6; c.strokeStyle = g.k % 2 ? P.c : P.i; c.lineWidth = min(26, u * .5); c.beginPath();
      for (let q = 0; q < min(4, g.n); q++) { const j = () => (R() - .5) * u * .45; c.moveTo(x + u * (q + .8) + j(), y + h * .1 + j()); c.lineTo(x + u * (q + .8) + j(), y + h * .82 + j()); }
      if (g.n === 5) { c.moveTo(x + u * .1, y + h * .7); c.lineTo(x + u * 4.6, y + h * .2); }
      c.stroke();
    });
    put(c, b, M, 905 - b.h, P.i); meta(c, D, 966, P.i); c.lineCap = 'butt';
    return spot(b, 712, 720 - b.h);
  },

  slupki(c, a, D, P, R) { // serie wiszą z góry: długość = ciężar, szerokość = powtórzenia
    const b = slot(a), tot = sum(D.sets, s => s.r), gap = 7, L = 850 - b.h; let x = 0; const W = 1000 + gap;
    D.sets.forEach(s => { const w = W * s.r / tot, h = L * (.1 + .9 * s.g ** .7), cl = [P.i, P.c, P.d][s.k % 3]; if (s.bw) { c.strokeStyle = P.i; c.lineWidth = 5; c.strokeRect(x + 2.5, -10, w - gap - 5, h + 7); } else { box(c, x, 0, w - gap, h, cl); c.fillStyle = P.p; for (let q = 1; q < s.r; q++) c.fillRect(x + (w - gap) * q / s.r - 1.5, h - 34, 3, 34); } x += w; });
    put(c, b, M, 905 - b.h, P.i); meta(c, D, 966, P.i);
    return spot(b, 712, 690 - b.h);
  },
  sztanga(c, a, D, P, R) { // sztanga z boku, ugięta tyle, ile waży
    const w = D.bar.w, bend = clamp((w - 20) / 100, .05, 1.1) * 170, ps = plates(w), y0 = 310 - bend * .35, half = 500;
    const Y = x => y0 + bend * ((x / half) ** 2), sl = x => Math.atan(2 * bend * x / half / half);
    c.strokeStyle = P.i; c.lineCap = 'round'; c.lineWidth = 20; c.beginPath(); for (let x = -490; x <= 490; x += 20) c.lineTo(500 + x, Y(x)); c.stroke(); c.lineCap = 'butt';
    c.setLineDash([5, 5]); c.strokeStyle = P.c; c.lineWidth = 20; for (const s of [-1, 1]) { c.beginPath(); for (let x = 60; x <= 180; x += 10) c.lineTo(500 + s * x, Y(x)); c.stroke(); } c.setLineDash([]);
    for (const s of [-1, 1]) {
      let q = 222; const T = { 25: 64, 20: 56, 15: 48, 10: 38, 5: 29, 2.5: 21, 1.25: 16 };
      c.save(); c.translate(500 + s * q, Y(q)); c.rotate(s * sl(q)); box(c, -9, -34, 18, 68, P.i); c.restore(); q += 16;
      ps.forEach((p, i) => { const t = T[p], h = 262 * PL_R[p]; q += t / 2 + 3; c.save(); c.translate(500 + s * q, Y(q)); c.rotate(s * sl(q)); c.fillStyle = i % 2 ? P.d : P.i; c.beginPath(); c.roundRect(-t / 2, -h, t, h * 2, 9); c.fill(); if (t > 30) { c.fillStyle = P.p; c.fillRect(-t / 2 + 9, -h + 16, 4, h * 2 - 32); } c.restore(); q += t / 2; });
    }
    title(c, a.title, M, 660, 904, 225, P.i, { n: 2, va: 'b', al: 'c' });
    box(c, M, 912, 904, 5, P.i); meta(c, D, 962, P.i);
    return [380, bend > 60 ? 420 : 60];
  },
  siatka(c, a, D, P, R) { // każde powtórzenie to znak, każde ćwiczenie ma swój
    const b = slot(a), N = D.reps, W = 904, H = 905 - b.h - 90; let n = 4; while (ceil(N / n) * W / n > H) n++;
    const g = W / n, sh = floor(R() * 6); let i = 0;
    for (const s of D.sets) for (let q = 0; q < s.r; q++, i++) {
      const x = M + (i % n) * g, y = M + floor(i / n) * g, z = g * (.46 + .44 * s.l), o = (g - z) / 2, cx = x + g / 2, cy = y + g / 2, col = s.j % 2 ? P.d : P.i; c.fillStyle = col;
      c.beginPath();
      switch ((s.k + sh) % 6) {
        case 0: c.arc(cx, cy, z / 2, 0, TAU); c.fill(); break;
        case 1: c.fillRect(x + o, y + o, z, z); break;
        case 2: c.strokeStyle = col; c.lineWidth = z * .24; c.arc(cx, cy, z * .38, 0, TAU); c.stroke(); break;
        case 3: c.moveTo(x + o, y + o); c.lineTo(x + o + z, y + o + z); c.lineTo(x + o, y + o + z); c.fill(); break;
        case 4: c.arc(cx, cy - z * .25, z / 2, 0, PI); c.fill(); break;
        case 5: c.fillRect(x + o, cy - z * .16, z, z * .32); c.fillRect(cx - z * .16, y + o, z * .32, z); break;
      }
    }
    put(c, b, M, 905 - b.h, P.i); meta(c, D, 966, P.i);
    return spot(b, 712, 720 - b.h);
  },
  fala(c, a, D, P, R) { // ślad dźwięku w pionie: powtórzenie = kreska, przerwa = cisza
    const cx = 735, tot = D.reps + D.n * 1.6; const u = 1040 / tot; let y = -20;
    box(c, 470, 0, 530, 1000, P.i);
    for (const s of D.sets) { for (let q = 0; q < s.r; q++) { const w = 245 * s.g * (.72 + .28 * abs(sin(q * 2.1 + s.k))); if (s.bw) { c.strokeStyle = P.p; c.lineWidth = u * .24; c.strokeRect(cx - w, y + u * .2, w * 2, u * .5); } else box(c, cx - w, y, w * 2, u * .68, P.p); y += u; } y += u * 1.6; }
    title(c, a.title, M, M, 380, 640, P.i, { n: 5 });
    cap(c, D.cat, M, 920, 25, P.i); cap(c, D.date, M, 954, 25, P.i);
    return [M, 720];
  },
  obi(c, a, D, P, R) { // pasek obi i mora z dwóch rodzin kół
    const t = D.ld.top, sp = 9 + min(12, t.r) * .9, off = 40 + (D.bar ? D.bar.w : D.top) * 1.3, y = 380 + (hash(a.id) % 240);
    c.lineWidth = sp * .5; c.strokeStyle = P.i; c.beginPath();
    for (const s of [-1, 1]) for (let r = sp; r < 760; r += sp) { c.moveTo(620 + s * off / 2 + r, y + s * off * .3); c.arc(620 + s * off / 2, y + s * off * .3, r, 0, TAU); }
    c.stroke();
    box(c, 0, 0, 244, 1000, P.p); box(c, 0, 0, 232, 1000, P.i);
    c.save(); c.translate(0, 1000); c.rotate(-PI / 2); title(c, a.title, 204, 34, 760, 164, P.p, { n: 2, va: 'm' }); c.restore();
    disc(c, 116, 896, 62, P.p); big(c, String(a.nr), 116, 896 + 27, 64, P.i, 'c');
    box(c, 244, 942, 756, 58, P.p); meta(c, D, 980, P.i, 268, 976);
    return [712, 60];
  },
  krata(c, a, D, P, R) { // szachownica: kolumny = powtórzenia, wiersze = ciężary
    const X = D.sets.slice(0, 22), tx = sum(X, s => s.r ** 1.3), Yv = [...D.sets].reverse().slice(0, 18), ty = sum(Yv, s => s.g + .12); let y = 0; c.fillStyle = P.i; c.beginPath();
    Yv.forEach((s, j) => { const h = 1000 * (s.g + .12) / ty; let x = 0; X.forEach((q, i) => { const w = 1000 * q.r ** 1.3 / tx; if ((i + j) % 2) c.rect(x, y, w + .3, h + .3); x += w; }); y += h; }); c.fill();
    const b = lay(a.title, 640, 380, 3, 200), w = max(b.w + 80, 460), h = b.h + 150, x0 = R() < .5 ? 0 : 1000 - w, y0 = 1000 - h;
    box(c, x0, y0, w, h, P.p); title(c, a.title, x0 + 40, y0 + 40, w - 80, b.h, P.i, { n: 3, cap: 200 }); meta(c, D, y0 + h - 40, P.i, x0 + 40, x0 + w - 40);
    return [x0 ? 60 : 700, 60];
  },

  tytul(c, a, D, P, R) { // tytuł powtórzony tyle razy, ile było serii; wysokość wiersza = ciężar
    const L = (D.ld.sets.length >= 3 ? D.ld.sets : D.sets).slice(0, 7), mx = max(...L.map(s => s.w || s.r)), v = L.map(s => ((s.w || s.r) / mx) ** 1.6), T = a.title.toUpperCase(), m = met(A, T), HH = met(A, 'H').a;
    const up = (m.a - HH) / HH, dn = m.d > 4 ? m.d / HH : 0, gap = 1 + max(.07, up + dn + .03), H = a.rec ? 690 : 846, tot = sum(v) * gap; let y = 40;
    v.forEach((q, i) => { const h = H * q / tot; stretch(c, T, M, y + h * max(.03, up), 904, h, i === v.length - 1 ? P.i : [P.i, P.d, P.c, P.c, P.b, P.b][min(5, v.length - 1 - i)]); y += h * gap; });
    meta(c, D, 966, P.i);
    return [M, 755];
  },
  krazek(c, a, D, P, R) { // płyta z góry: ścieżki = ćwiczenia, szerokość = robota
    const v = odm(a), cx = 500, cy = v === 1 ? 560 : 500, r1 = 640, r0 = 330, tot = sum(D.vols.map(sqrt)); let r = r1;
    const lb = v === 2 ? BLK : WHT, lt = v === 2 ? WHT : BLK;
    disc(c, cx, cy, r1, P.p === BLK ? BLK : '#161616');
    D.vols.forEach((q, i) => { const w = (r1 - r0 - 8 * D.tr.length) * sqrt(q) / tot, n = max(2, round(w / 9)); c.strokeStyle = i % 2 ? '#8e8e8e' : '#4b4b4b'; c.lineWidth = 2.6; c.beginPath(); for (let j = 0; j < n; j++) { const z = r - w * (j + .5) / n; c.moveTo(cx + z, cy); c.arc(cx, cy, z, 0, TAU); } c.stroke(); r -= w + 8; });
    c.fillStyle = 'rgba(255,255,255,.2)'; const an = -.9 + R() * .5; for (const [o, w] of [[0, .2], [.27, .06], [PI, .2], [PI + .27, .06]]) { c.beginPath(); c.moveTo(cx, cy); c.arc(cx, cy, r1, an + o, an + o + w); c.fill(); }
    disc(c, cx, cy, 318, WHT); disc(c, cx, cy, 312, lb);
    if (v === 1) { c.fillStyle = BLK; c.beginPath(); c.arc(cx, cy, 312, 0, PI); c.fill(); } else { ring(c, cx, cy, 296, 3, lt); box(c, cx - 282, cy + 60, 564, 4, lt); }
    title(c, a.title, cx - 236, cy - 218, 472, 186, lt, { n: 2, al: 'c', va: 'm' });
    disc(c, cx, cy, 24, lb === WHT ? BLK : WHT); disc(c, cx, cy, 15, '#555'); const lc = v === 1 ? WHT : lt;
    cap(c, D.cat, cx, cy + 108, 28, lc, 'c'); cap(c, D.date, cx, cy + 146, 28, lc, 'c'); cap(c, 'Side A', cx, cy + 205, 28, lc, 'c');
    capArc(c, D.kg ? thou(D.kg) + ' KG' : D.reps + ' REPS', cx, cy, 262, -PI / 2, 25, lt);
    return [730, 820];
  },
  izo(c, a, D, P, R) { // makieta: kolumna = seria, wysokość = ciężar, rząd = ćwiczenie
    const b = slot(a), t0 = b.h + 90, nt = D.tr.length, ns = max(...D.tr.map(t => t.sets.length)), u = min(1040 / (nt + ns), 190), ux = u * .866, uy = u * .5, oy = 945 - (nt + ns) * uy, ox = 500 - (ns - nt) * ux / 2;
    let Hm = 700; for (const s of D.sets) Hm = min(Hm, (oy + (s.j + s.k) * uy - t0 - 20) / s.g);
    for (let k = 0; k < nt; k++) for (const s of D.sets.filter(s => s.k === k)) {
      const x = ox + (s.j - k) * ux, y = oy + (s.j + k) * uy, h = 20 + max(60, Hm) * s.g, m = .08, f = (pts, col, ln) => { c.beginPath(); pts.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); c.fillStyle = col; c.fill(); if (ln) { c.strokeStyle = P.i; c.lineWidth = 3.5; c.lineJoin = 'round'; c.stroke(); } };
      const T = [x, y + uy * 2 * m], Rr = [x + ux * (1 - 2 * m), y + uy], Bt = [x, y + uy * 2 * (1 - m)], Lf = [x - ux * (1 - 2 * m), y + uy], up = p => [p[0], p[1] - h];
      f([up(Lf), up(Bt), Bt, Lf], s.bw ? P.p : P.c, s.bw); f([up(Rr), up(Bt), Bt, Rr], s.bw ? P.p : P.b, s.bw); f([up(T), up(Rr), up(Bt), up(Lf)], s.bw ? P.p : P.i, s.bw);
    }
    put(c, b, M, M, P.i);
    cap(c, D.cat, M, 960, 25, P.i); cap(c, D.date, 952, 960, 25, P.i, 'r');
    return [712, 770];
  },
  kaseta(c, a, D, P, R) { // kaseta: na lewej szpuli to, co przerzucone (skala do 12 ton)
    const q = clamp(D.kg / 12000, .06, .94), v = odm(a), rot = (v - 1 || .3) * (6 + R() * 8), z0 = v === 1 ? 1 : 1.05; c.save(); c.translate(500, 460); c.rotate(rot * PI / 180); c.scale(z0, z0);
    const f = P.i, g = P.p; c.fillStyle = P.b; c.beginPath(); c.roundRect(-466, -296, 980, 640, 34); c.fill(); c.fillStyle = f; c.beginPath(); c.roundRect(-490, -320, 980, 640, 34); c.fill();
    c.fillStyle = g; c.beginPath(); c.roundRect(-440, -284, 880, 450, 20); c.fill(); box(c, -440, -112, 880, 7, f);
    if (v === 2) for (let i = 0; i < 4; i++) box(c, -440, -96 + i * 62, 880, 26, P.b);
    title(c, a.title, -395, -268, 790, 140, f, { n: 2, va: 'm' });
    if (v === 0) { c.fillStyle = f; c.beginPath(); c.roundRect(-330, -70, 660, 180, 90); c.fill(); c.fillStyle = g; c.beginPath(); c.roundRect(-322, -62, 644, 164, 82); c.fill(); }
    for (const [x, z] of [[-215, q], [215, 1 - q]]) { c.save(); c.beginPath(); if (v === 0) c.roundRect(-322, -62, 644, 164, 82); else c.rect(-425, -98, 850, 250); c.clip(); disc(c, x, 20, sqrt(56 ** 2 + z * (190 ** 2 - 56 ** 2)), P.c); c.restore(); disc(c, x, 20, 58, f); disc(c, x, 20, 40, g); c.fillStyle = f; for (let i = 0; i < 6; i++) { c.save(); c.translate(x, 20); c.rotate(i * TAU / 6); c.fillRect(-6, -44, 12, 18); c.restore(); } }
    c.fillStyle = g; c.beginPath(); c.moveTo(-300, 320); c.lineTo(-260, 200); c.lineTo(260, 200); c.lineTo(300, 320); c.fill(); for (const x of [-200, -90, 90, 200]) disc(c, x, 270, 17, f);
    for (const [x, y] of [[-462, -292], [462, -292], [-462, 292], [462, 292]]) disc(c, x, y, 10, g);
    c.restore(); meta(c, D, 966, P.i);
    return [380, 832];
  },
  sciana(c, a, D, P, R) { // ściana liczb: wiersz = ćwiczenie, liczba = seria
    const N = D.tr.length + 1, at = min(N - 1, floor(R() * N)), x0 = a.rec ? 175 : 28, H = (925 - x0) / (N + .5); let k = 0, y = x0;
    for (let i = 0; i < N; i++) {
      if (i === at) { const h = H * 1.5; box(c, 0, y - H * .02, 1000, h - H * .08, P.i); title(c, a.title, M, y + H * .1, 904, h - H * .32, P.p, { n: 1, va: 'm', al: 'c', cap: 200 }); y += h; }
      else { const t = D.tr[k], s = t.sets.map(s => t.bw ? (s.w ? '+' + fmt(s.w) : '') + '×' + s.r : fmt(s.w) + '×' + s.r).join(' '); stretch(c, s.length < 15 ? t.short + ' ' + s : s, 14, y, 972, H * .86, k === a.lead ? P.i : k % 2 ? P.c : P.d); k++; y += H; }
    }
    meta(c, D, 966, P.i, 14, 986);
    return [20, 12];
  },
  stos(c, a, D, P, R) { // sterta: blok = seria, szerokość = ciężar, grubość = powtórzenia
    const tot = sum(D.sets, s => min(20, s.r) + 3), H = 940; let y = 1000; const cx = 680;
    for (const s of D.sets) { const h = H * (min(20, s.r) + 3) / tot, w = 120 + 440 * s.g, x = cx - w / 2 + (R() - .5) * 44, g = min(5, h * .12); y -= h; if (s.bw) { c.strokeStyle = P.i; c.lineWidth = 4; c.strokeRect(x + 2, y + g + 2, w - 4, h - g - 4); } else { box(c, x, y + g, w, h - g, s.k % 2 ? P.d : P.i); box(c, x + w - 26, y + g, 12, h - g, P.p); } }
    c.save(); c.translate(0, 1000); c.rotate(-PI / 2); title(c, a.title, M, 40, 904, 250, P.i, { n: 2 }); c.restore();
    meta(c, D, 40, P.i, 640, 952);
    return [735, 70];
  },

  kropka(c, a, D, P, R) { // jedna kula z rastra: pole koła = kilogramy z całego treningu, światło = główny ciężar
    const b = slot(a, 700), r = clamp(560 * sqrt(D.kg / 8500), 150, 560), v = R() < .5, cx = v ? 1000 - r * .82 : r * .82, cy = min(r * .82, 845 - b.h - r), g = 23, la = v ? PI * .8 : PI * .2, lx = cx + cos(la) * r * .5, ly = cy - sin(la) * r * .5;
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip(); c.fillStyle = P.i; c.beginPath();
    for (let j = 0; j < 80; j++) for (let i = 0; i < 80; i++) { const u = (i - 40) * g, w = (j - 40) * g, x = cx + (u - w) * .7071, y = cy + (u + w) * .7071, d = sqrt((x - cx) ** 2 + (y - cy) ** 2); if (d > r + 16 || x < -20 || x > 1020 || y < -20) continue; const l = sqrt((x - lx) ** 2 + (y - ly) ** 2) / (r * 1.5), q = g * .7 * sqrt(clamp(P.p === BLK ? 1.08 - l : l + .12, .03, 1)); c.moveTo(x + q, y); c.arc(x, y, q, 0, TAU); }
    c.fill(); c.restore(); const top = 895 - b.h;
    put(c, b, M, top, P.i); cap(c, D.cat, M, 966, 25, P.i); cap(c, thou(D.kg) + ' kg', 500, 966, 25, P.i, 'c'); cap(c, D.date, 952, 966, 25, P.i, 'r');
    return v ? [M, 60] : [712, 60];
  },
  moleta(c, a, D, P, R) { // radełkowanie gryfu z bliska: gęstość = powtórzenia, pierścienie = serie
    const v = odm(a), up = v === 1; c.save(); c.translate(500, up ? 610 : v === 2 ? 400 : 420); c.rotate(v === 2 ? .36 : v === 1 ? -.2 : -.42); const g = clamp(104 - D.ld.top.r * 5, 40, 84), H = 270; box(c, -900, -H - 14, 1800, H * 2 + 28, P.i);
    for (const [k, col] of [[0, P.p], [1, P.c]]) { c.fillStyle = col; c.beginPath(); for (let j = -9; j <= 9; j++) { const w = j / 9; const y = sin(w * PI / 2) * H, hh = max(3, g * .46 * cos(w * PI / 2)); for (let x = -760 + (j % 2 ? g / 2 : 0); x < 760; x += g) { const e = x + (k ? 1 : -1) * g * .42; c.moveTo(x, y - hh); c.lineTo(e, y); c.lineTo(x, y + hh); } } c.fill(); }
    const n = D.ld.sets.length, s0 = v === 2 ? -330 : 130; for (let i = 0; i < n; i++) { box(c, s0 + i * 44, -H - 14, 30, H * 2 + 28, P.i); box(c, s0 + 30 + i * 44, -H - 14, 14, H * 2 + 28, P.p); }
    c.restore();
    tape(c, a.title, M, up ? 60 : 610, 904, 280, P.i, P.p, P.c, { n: 2, va: up ? 't' : 'b', al: v === 2 ? 'r' : 'l' }); box(c, 0, 932, 1000, 68, P.p); meta(c, D, 976, P.i);
    return up ? [712, 750] : v === 2 ? [712, 60] : [M, 60];
  },
  promienie(c, a, D, P, R) { // promień = powtórzenie, długość = ciężar
    const b = slot(a), yb = 875 - b.h, cx = 500, cy = yb / 2 + 10, N = D.reps, st = TAU / N; let i = floor(R() * N);
    for (const s of D.sets) for (let q = 0; q < s.r; q++, i++) { const an = -PI / 2 + i * st, L = 130 + 580 * s.g; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + cos(an) * L, cy + sin(an) * L); c.lineTo(cx + cos(an + st * .56) * L, cy + sin(an + st * .56) * L); c.closePath(); if (s.bw) { c.strokeStyle = P.i; c.lineWidth = 3; c.stroke(); } else { c.fillStyle = s.k % 2 ? P.d : P.i; c.fill(); } }
    disc(c, cx, cy, 118, P.p); big(c, D.num, cx, cy + 40, min(110, 180 / ink(met(A, D.num)) * 100), P.i, 'c');
    box(c, 0, yb, 1000, 1000 - yb, P.p); box(c, M, yb, 904, 5, P.i); put(c, b, 500, 905 - b.h, P.i, 'c'); meta(c, D, 966, P.i);
    return [M, 40];
  },
  bryla(c, a, D, P, R) { // powtórzenia jako bryła; głębokość = liczba serii
    const b = slot(a), t = '×' + D.ld.top.r, m = met(A, t), H = met(A, 'H').a, dep = 44 * min(6, D.ld.sets.length), Hb = 905 - b.h - 110 - dep * .5, fs = min((880 - dep) / ink(m), Hb / m.a) * 100, s = R() < .5 ? 1 : -1, w = ink(m) * fs / 100, x = s > 0 ? M + 10 : 990 - M - w, y = b.h + 105 + m.a * fs / 100;
    for (let q = dep; q > 0; q -= 7) big(c, t, x + s * q, y + q * .5, fs, floor(q / 44.01) % 2 ? P.c : P.b);
    big(c, t, x, y, fs, P.i); put(c, b, M, M, P.i); meta(c, D, 966, P.i);
    return s > 0 ? [712, 770] : [M, 770];
  },
  tunel(c, a, D, P, R) { // wir: warstwa = seria, obrót = powtórzenia, uskok = ciężar
    let z = 1500, an = 0; const n = D.n, sides = 3 + hash(a.id) % 4, dir = R() < .5 ? 1 : -1, k = (90 / 1500) ** (1 / (n * 2)), y0 = 430;
    for (let i = 0; i < n * 2; i++) { const s = D.sets[i % n]; c.fillStyle = i % 2 ? P.p : P.i; c.beginPath(); for (let q = 0; q < sides; q++) c.lineTo(500 + cos(an + q * TAU / sides) * z / 1.2, y0 + sin(an + q * TAU / sides) * z / 1.2); c.fill(); z *= k ** (.5 + s.g); an += dir * s.r * .55 * PI / 180; }
    const v = R() < .5; tape(c, a.title, M, 640, 904, 260, P.i, P === PAL.beton ? WHT : P.p, P.p, { n: 2, al: v ? 'l' : 'r' }); box(c, 0, 932, 1000, 68, P.p); meta(c, D, 976, P.i);
    return [60, 60];
  },
  etykieta(c, a, D, P, R) { // etykieta SKŁAD
    const x = 70, y = 60, w = 846, h = 836; box(c, x + 22, y + 22, w, h, P.c); box(c, x, y, w, h, P.i);
    const b = title(c, a.title, x + 40, y + 36, w - 80 - (a.rec ? 190 : 0), 170, P.p, { n: 2, cap: 150 }), y1 = b.y + b.h + 24; box(c, x + 40, y1, w - 80, 18, P.p);
    const rows = D.tr.slice(0, 8), rh = min(130, (y + h - 20 - y1 - 18) / rows.length), fs = min(76, rh * .72);
    rows.forEach((t, i) => { const yy = y1 + 18 + rh * (i + 1), v = topTxt(t), vw = big(c, v, x + w - 40, yy - rh * .27, fs * .8, P.p, 'r'); let f = fs; while (capW(t.short.toUpperCase(), f, f * .02) > w - 110 - vw) f -= 2; cap(c, t.short, x + 40, yy - rh * .27, f, P.p, 'l', f * .02); if (i < rows.length - 1) box(c, x + 40, yy - 2, w - 80, 4, P.p); });
    meta(c, D, 966, P.i, 70, 938);
    return [738, 28];
  },
};
const GRUPY = [
  ['talerze', 'raster', 'tasmy', 'cyfra', 'rowki', 'kreda'],
  ['fala', 'sztanga', 'krata', 'siatka', 'obi', 'slupki'],
  ['krazek', 'tytul', 'izo', 'sciana', 'kaseta', 'stos'],
  ['moleta', 'tunel', 'bryla', 'etykieta', 'promienie', 'kropka'],
];
const PASUJE = {
  talerze: D => D.bar && D.bar.w >= 60 && D.tr.length >= 3, sztanga: D => D.bar && D.bar.w >= 40, tasmy: (D, a) => D.tr.length >= 4 && (!a.rec || a.title.length <= 8), etykieta: D => D.tr.length >= 4, sciana: (D, a) => D.tr.length >= 3 && D.tr.length <= 7 && a.title.length <= 18,
  izo: D => D.tr.length >= 2, krata: D => D.n >= 8, rowki: D => D.n >= 8, tunel: D => D.n >= 8, stos: D => D.n >= 6, kropka: D => D.kg > 0, kreda: D => D.reps >= 40, tytul: (D, a) => a.title.length <= 13,
};
/* Nazwa kompozycji dla płyty */
export function kompozycja(a, D = prep(a)) {
  const nr = a.nr | 0, g = GRUPY[((nr % 4) + 4) % 4], n = floor(nr / 4), s = n;
  for (const i of [0, 2, 3, 4, 1, 5]) { const k = g[(s + i) % 6]; // sąsiednie w grupie na końcu, żeby nie wypadły dwie takie same co 4 numery
    if (!PASUJE[k] || PASUJE[k](D, a)) return k; }
  return g[0];
}

/* naklejka REKORD: własny układ, trzy piętra */
function sticker(c, x, y, D, a, R) {
  const t = D.tr.filter(t => t.rec).sort((p, q) => (q === D.ld) - (p === D.ld) || q.top.w - p.top.w)[0], w = 240, h = 150;
  c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(-1.5 * PI / 180); c.translate(-w / 2, -h / 2);
  box(c, -8, -8, w + 16, h + 16, WHT); box(c, 0, 0, w, h, BLK); box(c, 7, 78, w - 14, h - 85, WHT);
  stretch(c, 'RECORD', 18, 16, w - 36, 48, WHT);
  if (t) { let f = 25; const q = t.short.toUpperCase(); while (capW(q, f, 1) > w - 34) f--; cap(c, q, w / 2, 103, f, BLK, 'c', 1); big(c, topTxt(t), w / 2, 136, 32, BLK, 'c'); }
  c.restore();
}

export function cover(canvas, album, size = 360, _force) {
  size = round(size); canvas.width = canvas.height = size;
  const c = canvas.getContext('2d'), D = prep(album), h = hash(album.id + '|' + album.kg + '|' + album.reps), R = rng(h), k = _force || kompozycja(album, D);
  const rec = !!album.rec, P = rec ? PAL.bialy : (h >>> 5) % 4 === 0 ? PAL.beton : PAL.czarny;
  c.save(); c.scale(size / 1000, size / 1000); c.lineJoin = 'miter';
  box(c, 0, 0, 1000, 1000, P.p);
  const st = K[k](c, album, D, P, R);
  grain(c, P === PAL.bialy ? .3 : .42, h); dust(c, R, P.i, 5); dust(c, R, P.p, 7);
  wear(c, P.p === BLK ? '#fff' : '#000');
  if (rec) sticker(c, st[0], st[1], D, album, R);
  c.restore();
  return canvas;
}
