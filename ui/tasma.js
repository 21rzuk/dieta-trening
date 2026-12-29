// Muzyka płyty: z bitu i treningu robi utwór. Wczytywane dopiero po „Graj”.
// API: loadBit(urlOrFile, meta?) -> Bit,
//      flip(bit, album) -> {blob, sec, events:[{t,track,set,rep}], hits:[{t,track,set,rep}]}
// Cięcia i miks liczymy sami na próbkach (ta sama matematyka w każdej przeglądarce, cięcie co do próbki),
// OfflineAudioContext dekoduje mp3 (od razu do 32 kHz).

const OAC = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
const SR = 32000;                 // mp3 160 kb/s i tak nie ma nic powyżej ~16 kHz
const LOUD = -14;                 // LUFS serii i flipu
const CEIL = 0.87;                // sufit limitera (-1,2 dBFS, zapas na piki między próbkami)
const PRE = 0.003;                // tniemy 3 ms przed atakiem
const LOAD_MARGIN = 0.12;

// Bit 11 (21rzuk): zmierzone narzedzia/analiza_bitu.py i szesnastki.py. off = atak pierwszej raz (dekodery
// różnie traktują opóźnienie mp3, więc przy wczytaniu i tak dosuwamy off do ataków).
const BIT11 = { name: 'Bit 11', bpm: 92, off: 0.0271, entry: 8, build: [0, 8], key: 6, kick: [8, 0], snare: [8, 4] };

/* ---------- drobiazgi ---------- */
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const dB = g => 20 * Math.log10(g + 1e-9), lin = d => Math.pow(10, d / 20);
const mod = (a, b) => ((a % b) + b) % b;
function hash(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; }
function rng(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length)];
const tick = () => new Promise(res => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); res(); }; c.port2.postMessage(0); });
function median(a) { const b = Array.from(a).sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; }

/* ---------- biquad (wzory RBJ, jak w Web Audio) ---------- */
function coef(type, f, sr, q = 0.7071, g = 0) {
  const w = 2 * Math.PI * Math.min(f, sr * 0.49) / sr, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === 'lowpass') { b1 = 1 - c; b0 = b2 = b1 / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (type === 'highpass') { b1 = -1 - c; b0 = b2 = -b1 / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else { // półki, nachylenie 1
    const A = Math.pow(10, g / 40), k = 2 * Math.sqrt(A) * s * Math.SQRT1_2, z = type === 'lowshelf' ? 1 : -1;
    b0 = A * (A + 1 - z * (A - 1) * c + k); b1 = z * 2 * A * (A - 1 - z * (A + 1) * c); b2 = A * (A + 1 - z * (A - 1) * c - k);
    a0 = A + 1 + z * (A - 1) * c + k; a1 = -z * 2 * (A - 1 + z * (A + 1) * c); a2 = A + 1 + z * (A - 1) * c - k;
  }
  return [b0 / a0, b1 / a0, b2 / a0, a1 / a0, a2 / a0];
}
function biquad(x, c, st = [0, 0], a = 0, b = x.length, out = x) {
  const [b0, b1, b2, a1, a2] = c; let z1 = st[0], z2 = st[1];
  for (let i = a; i < b; i++) { const v = x[i], y = b0 * v + z1; z1 = b1 * v - a1 * y + z2; z2 = b2 * v - a2 * y; out[i] = y; }
  st[0] = Math.abs(z1) < 1e-20 ? 0 : z1; st[1] = Math.abs(z2) < 1e-20 ? 0 : z2; return out;
}

/* ---------- głośność BS.1770 (z bramką) ---------- */
function loudness(chs, sr) {
  const bin = Math.round(sr / 10), n = Math.floor(chs[0].length / bin), p = new Float64Array(n);
  const buf = new Float32Array(bin);
  for (const ch of chs) {
    const s1 = [0, 0], s2 = [0, 0], c1 = coef('highshelf', 1500, sr, 0.7071, 4), c2 = coef('highpass', 38.1, sr, 0.5);
    for (let k = 0; k < n; k++) { buf.set(ch.subarray(k * bin, k * bin + bin)); biquad(buf, c1, s1); biquad(buf, c2, s2); let e = 0; for (let i = 0; i < bin; i++) e += buf[i] * buf[i]; p[k] += e / bin; }
  }
  const mul = chs.length === 1 ? 2 : 1, bl = [];
  for (let k = 0; k + 4 <= n; k++) bl.push(mul * (p[k] + p[k + 1] + p[k + 2] + p[k + 3]) / 4);
  const L = v => -0.691 + 10 * Math.log10(v + 1e-12), mean = a => a.reduce((s, v) => s + v, 0) / (a.length || 1);
  let g = bl.filter(v => L(v) > -70); const t = L(mean(g)) - 10; g = g.filter(v => L(v) > t);
  return L(mean(g));
}

/* ---------- limiter z wyprzedzeniem (patrzy też między próbki) ---------- */
function limit(chs, ceil = CEIL) {
  const B = 48, n = chs[0].length, nb = Math.ceil(n / B), g = new Float32Array(nb + 2).fill(1); let hit = 1;
  for (let b = 0; b < nb; b++) { let p = 0; for (const c of chs) for (let i = b * B, e = Math.min(n, i + B); i < e; i++) { const v = Math.max(Math.abs(c[i]), i > 0 && i + 2 < n ? Math.abs(9 * (c[i] + c[i + 1]) - c[i - 1] - c[i + 2]) / 16 : 0); if (v > p) p = v; } if (p > ceil) { g[b] = ceil / p; hit = Math.min(hit, g[b]); } }
  if (hit === 1) return 0;
  const e = new Float32Array(nb + 1);
  for (let b = 0; b <= nb; b++) e[b] = Math.min(b ? g[b - 1] : 1, g[b]);
  for (let b = 1; b <= nb; b++) e[b] = Math.min(e[b], e[b - 1] + 0.012);          // puszcza ok. 60-120 ms
  for (let b = nb - 1; b >= 0; b--) e[b] = Math.min(e[b], e[b + 1] + 0.12);       // łapie kilka ms wcześniej
  for (const c of chs) for (let b = 0; b < nb; b++) { const a = e[b], d = (e[b + 1] - a) / B; for (let i = 0, k = b * B; i < B && k < n; i++, k++) c[k] *= a + d * i; }
  return dB(hit);
}

/* ---------- WAV ---------- */
function to16(chs, a = 0, b = chs[0].length) {
  const C = chs.length, o = new Int16Array((b - a) * C);
  for (let c = 0; c < C; c++) { const x = chs[c]; for (let i = a, k = c; i < b; i++, k += C) { const v = x[i] * 32767; o[k] = v > 32767 ? 32767 : v < -32768 ? -32768 : Math.round(v); } }
  return o;
}
function wav(parts, sr, ch) {
  const len = parts.reduce((s, p) => s + p.byteLength, 0), d = new DataView(new ArrayBuffer(44));
  const w = (o, s) => { for (let i = 0; i < 4; i++) d.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); d.setUint32(4, 36 + len, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, ch, true);
  d.setUint32(24, sr, true); d.setUint32(28, sr * ch * 2, true); d.setUint16(32, ch * 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, len, true);
  return new Blob([d.buffer, ...parts], { type: 'audio/wav' });
}

/* ---------- czytanie próbek bitu ---------- */
// Dodaje do out[at..at+n) fragment src od pozycji pos (ułamkowej) z prędkością rate; env(i) = głośność.
function addSrc(out, at, n, src, pos, rate, env) {
  const N = src.length, K = 1 / 32768;
  if (rate === 1) { pos = Math.round(pos); for (let i = Math.max(0, -at); i < n; i++) { const p = pos + i, k = at + i; if (k >= out.length) break; if (p >= 0 && p < N) out[k] += src[p] * K * env(i); } return; }
  for (let i = Math.max(0, -at); i < n; i++) {
    const k = at + i; if (k >= out.length) break;
    const x = pos + i * rate, p = Math.floor(x), f = x - p; if (p < 1 || p + 2 >= N) continue;
    out[k] += herm(src[p - 1], src[p], src[p + 1], src[p + 2], f) * K * env(i);
  }
}
function herm(a, b, c, d, f) { const c1 = (c - a) / 2, c2 = a - 2.5 * b + 2 * c - d / 2, c3 = (d - a) / 2 + 1.5 * (b - c); return ((c3 * f + c2) * f + c1) * f + b; }
// obwiednia: wejście fi, wyjście fo próbek (cosinus)
const env = (n, fi, fo, g = 1) => i => (i < fi ? 0.5 - 0.5 * Math.cos(Math.PI * i / fi) : 1) * (i > n - fo ? 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, n - i) / fo) : 1) * g;

/* ---------- wczytanie i analiza ---------- */
function decode(ab) {
  return new Promise((ok, no) => {
    let ctx, sr = SR; try { ctx = new OAC(2, 1, SR); } catch (e) { ctx = new OAC(2, 1, sr = 44100); }   // stary Safari: min. 44,1 kHz
    const p = ctx.decodeAudioData(ab, ok, e => no(e || new Error('Nie umiem odczytać tego pliku'))); if (p && p.then) p.then(ok, no);
  });
}

export async function loadBit(urlOrFile, meta) {
  const isUrl = typeof urlOrFile === 'string' || urlOrFile instanceof URL;
  const name = isUrl ? String(urlOrFile) : (urlOrFile.name || 'bit');
  let ab = isUrl ? await (await fetch(urlOrFile)).arrayBuffer() : await urlOrFile.arrayBuffer();
  let ad = await decode(ab); ab = null;
  const sr = ad.sampleRate, n = ad.length, L = new Int16Array(n), R = new Int16Array(n), A = ad.getChannelData(0), B = ad.getChannelData(ad.numberOfChannels > 1 ? 1 : 0);
  let pk = 0; for (let i = 0; i < n; i++) { const a = Math.abs(A[i]), b = Math.abs(B[i]); if (a > pk) pk = a; if (b > pk) pk = b; }
  const k = 32767 / Math.max(1, pk); for (let i = 0; i < n; i++) { L[i] = Math.round(A[i] * k); R[i] = Math.round(B[i] * k); }
  ad = null;
  if (n < sr * 12) throw new Error('Za krótki plik, potrzeba choć 12 sekund');
  const bit = { name: name.split('/').pop().replace(/\.[^.]+$/, ''), sr, buf: { L, R, length: n, sampleRate: sr }, sec: n / sr };
  await tick();
  const f = bands(bit); await tick();
  let m = meta || (/bit11\.mp3(\?|$)/.test(name) ? BIT11 : null);
  if (m && m.bpm) { bit.bpm = m.bpm; bit.off = m.off != null ? nudge(bit, m.off) : detect(bit, f, m.bpm); }
  else { bit.off = detect(bit, f); m = m || {}; }
  if (m.name) bit.name = m.name;
  bit.beat = 60 / bit.bpm * sr; bit.bar = 4 * bit.beat;
  if (m.off == null) barPhase(bit, f);
  structure(bit, f, m);
  await tick();
  const mid = new Float32Array(Math.min(n - at(bit, bit.entry), Math.round(bit.bar * 16))), s0 = at(bit, bit.entry);
  for (let i = 0; i < mid.length; i++) mid[i] = (L[s0 + i] + R[s0 + i]) / 65536;
  bit.lufs = loudness([mid], sr);
  bit.key = m.key != null ? m.key : keyOf(mid, sr);
  bit.kit = makeKit(bit, m);
  return bit;
}
const at = (bit, bar, slot = 0) => Math.round(bit.off * bit.sr + (bar + slot / 16) * bit.bar);   // próbka ataku

// energia co 2 ms w trzech pasmach + strumień ataków
function bands(bit) {
  const { L, R, length: n } = bit.buf, sr = bit.sr, H = Math.round(sr * 0.002), m = Math.floor(n / H), CH = H * 500;
  const lo = new Float32Array(m), mi = new Float32Array(m), hi = new Float32Array(m), x = new Float32Array(CH), y = new Float32Array(CH), z = new Float32Array(CH), w = new Float32Array(CH);
  const c = [coef('lowpass', 110, sr), coef('highpass', 150, sr), coef('lowpass', 4000, sr), coef('highpass', 2500, sr)], s = [0, 1, 2, 3].map(() => [0, 0]);
  for (let o = 0; o + H <= n; o += CH) {
    const len = Math.min(CH, n - o); for (let i = 0; i < len; i++) x[i] = (L[o + i] + R[o + i]) / 65536;
    biquad(x, c[0], s[0], 0, len, y); biquad(x, c[1], s[1], 0, len, z); biquad(z, c[2], s[2], 0, len, w); biquad(x, c[3], s[3], 0, len, z);
    for (let b = 0; b < Math.floor(len / H); b++) { let a = 0, d = 0, e = 0; for (let i = b * H, q = i + H; i < q; i++) { a += y[i] * y[i]; d += w[i] * w[i]; e += z[i] * z[i]; } const k = o / H + b; lo[k] = a / H; mi[k] = d / H; hi[k] = e / H; }
  }
  const flux = new Float32Array(m); let pa = 0, pb = 0;
  for (let k = 0; k < m; k++) { const a = Math.log1p(3e3 * lo[k]), b = Math.log1p(3e4 * hi[k]); flux[k] = Math.max(0, a - pa) * 0.5 + Math.max(0, b - pb); pa = a; pb = b; }
  return { lo, mi, hi, flux, H, m, fr: sr / H };
}
function comb(fl, per, step = 1) { let best = [-1, 0], n = fl.length; for (let ph = 0; ph < per; ph += step) { let s = 0, c = 0; for (let t = ph; t < n; t += per) { s += fl[t | 0]; c++; } s /= c; if (s > best[0]) best = [s, ph]; } return best; }
// tempo i faza ćwierćnuty; zwraca off w sekundach, ustawia bit.bpm
function detect(bit, f, bpm) {
  const { flux, fr } = f, n = flux.length;
  let mean = 0; for (const v of flux) mean += v; mean /= n; const x = flux.map(v => v - mean);
  if (!bpm) {
    // wygładzenie 3 ramki, żeby autokorelacja nie gubiła piku
    const s = x.map((v, i) => v + 0.6 * ((x[i - 1] || 0) + (x[i + 1] || 0)));
    const ac = l => { let c = 0; for (let i = 0; i + l < n; i++) c += s[i] * s[i + l]; return c / (n - l); };
    const a = Math.floor(fr * 60 / 176), b = Math.ceil(fr * 60 / 66);
    const sc = [];
    for (let l = a; l <= b; l++) { const p = 60 * fr / l, w = Math.exp(-0.5 * (Math.log2(p / 102) / 0.6) ** 2); sc[l] = (ac(l) + 0.7 * ac(2 * l) + 0.7 * ac(4 * l)) * w; }
    const cand = []; for (let l = a + 1; l < b; l++) if (sc[l] > 0 && sc[l] >= sc[l - 1] && sc[l] > sc[l + 1]) cand.push(l);
    cand.sort((p, q) => sc[q] - sc[p]); let best = [-1, 0], per = 0;
    for (const l of cand.slice(0, 8)) {
      let t = l; // precyzja: ten sam pik przy 4, 16 i 48 uderzeniach
      for (const k of [4, 16, 48]) { if (t * k > n * 0.6) break; const c = Math.round(t * k); let q = [-1e9, c]; for (let m = c - 5; m <= c + 5; m++) { const v = ac(m); if (v > q[0]) q = [v, m]; } t = q[1] / k; }
      // złożenie na jedno uderzenie: w dobrym tempie ataki siedzą w połowach i ćwiartkach, w błędnym (x2/3, x4/3) w tercjach
      const P = new Float64Array(48), C = new Float64Array(48); for (let i = 0; i < n; i++) { const h = Math.floor((i / t % 1) * 48); P[h] += flux[i]; C[h]++; }
      for (let h = 0; h < 48; h++) P[h] /= C[h] || 1; const lo = median(P), pk = P.indexOf(Math.max(...P)), e = z => Math.max(0, Math.max(...[-1, 0, 1].map(d => P[mod(pk + Math.round(z * 48) + d, 48)])) - lo) / (P[pk] - lo + 1e-9);
      const v = sc[l] * clamp((e(0.5) + 0.5 * (e(0.25) + e(0.75)) + 0.25) / (e(1 / 3) + e(2 / 3) + 0.25), 0.25, 3) * Math.sqrt(P[pk] / (lo + 0.01));
      if (v > best[0]) best = [v, l], per = t;
    }
    if (!per) per = fr * 60 / 90;
    bpm = 60 * fr / per; let q = [-1, bpm];
    for (let d = -0.12; d <= 0.12; d += 0.01) { const v = comb(flux, 60 * fr / (bpm + d))[0]; if (v > q[0]) q = [v, bpm + d]; }
    bpm = q[1]; const r = Math.round(bpm * 2) / 2;                                       // DAW prawie zawsze ma równe tempo
    if (Math.abs(r - bpm) < 0.06 && comb(flux, 60 * fr / r)[0] > 0.9 * q[0]) bpm = r;
  }
  bit.bpm = Math.round(bpm * 1000) / 1000;
  const [v, ph] = comb(flux, 60 * fr / bpm); bit.conf = v / (mean + 1e-9);                   // >4: pewna siatka
  bit.beat = 60 / bit.bpm * bit.sr;
  return nudge(bit, ph / fr, 0.025);
}
// dosuń siatkę do prawdziwych ataków: mediana miejsca, gdzie rusza stromizna
function nudge(bit, off, W = LOAD_MARGIN) {
  const { L, R, length: n } = bit.buf, sr = bit.sr, beat = 60 / bit.bpm * sr, w = Math.round(W * sr), D = [];
  const y = new Float32Array(2 * w + Math.round(0.02 * sr));
  for (let b = 0; off * sr + b * beat + 2 * w < n; b++) {
    const g = Math.round(off * sr + b * beat) - w; if (g < 1) continue; let p = 0;
    for (let i = 0; i < y.length; i++) { const a = g + i; y[i] = a < n ? Math.abs(L[a] + R[a] - L[a - 1] - R[a - 1]) : 0; if (y[i] > p) p = y[i]; }
    let bg = 0; for (let i = 0; i < y.length; i++) bg += y[i]; bg /= y.length; if (p < 8 * bg || p < 1500) continue;
    let i = 0, q = 0; while (y[i] < 0.25 * p) q += y[i++]; if (i > 0.003 * sr && q / i < 0.08 * p) D.push((i - w) / sr);   // tylko prawdziwy atak po ciszy
  }
  if (D.length < 6) return off;
  // najgęstsze skupienie ±2 ms, a nie mediana całości (werbel bywa spóźniony)
  D.sort((a, b) => a - b); let best = [0, 0];
  for (let i = 0, j = 0; i < D.length; i++) { while (D[i] - D[j] > 0.004) j++; if (i - j + 1 > best[0]) best = [i - j + 1, D[(i + j) >> 1]]; }
  return off + best[1];
}
const win = (a, i, j) => { let s = 0; i = Math.max(0, Math.round(i)); j = Math.min(a.length, Math.round(j)); for (let k = i; k < j; k++) s += a[k]; return s / Math.max(1, j - i); };
function barPhase(bit, f) {
  const nb = Math.floor((bit.buf.length / bit.sr - bit.off) / (bit.beat / bit.sr)) - 1, T = b => (bit.off * bit.sr + b * bit.beat) / f.H, w = 0.06 * f.fr;
  const K = [0, 0, 0, 0], S = [0, 0, 0, 0], N = [0, 0, 0, 0], E = [];
  for (let b = 0; b < nb; b++) {
    const t = Math.round(T(b)), l = win(f.lo, t, t + w), l0 = win(f.lo, t - w, t - 3), h = win(f.hi, t, t + w / 2), h0 = win(f.hi, t - w, t - 3);
    if (l > 4 * l0) K[b % 4] += Math.sqrt(l); if (h > 6 * h0) S[b % 4] += Math.sqrt(h); E.push(win(f.lo, t, Math.round(T(b + 1))) + win(f.mi, t, Math.round(T(b + 1))));
  }
  for (let b = 8; b + 8 < nb; b++) { const d = Math.abs(Math.log(win(E, b, b + 4) + 1e-7) - Math.log(win(E, b - 4, b) + 1e-7)); N[b % 4] = Math.max(N[b % 4], d); }
  const nz = a => { const m = Math.max(...a) + 1e-9; return a.map(v => v / m); }, k = nz(K), s = nz(S), v = nz(N); let q = [-9, 0];
  for (let p = 0; p < 4; p++) { const z = k[p] + 0.4 * k[(p + 2) % 4] - 0.5 * (k[(p + 1) % 4] + k[(p + 3) % 4]) + 0.5 * (s[(p + 1) % 4] + s[(p + 3) % 4]) + 0.6 * v[p]; if (z > q[0]) q = [z, p]; }
  bit.off += q[1] * bit.beat / bit.sr; while (bit.off * bit.sr - bit.bar > -0.02 * bit.sr) bit.off -= bit.bar / bit.sr;
}

// mapa taktów i szesnastek: stopy, werble, pady (kawałki melodii bez bębnów), mocne wejście, przebieg narastania
function structure(bit, f, m) {
  const T = s => Math.round((bit.off * bit.sr + s * bit.bar / 16) / f.H), w = Math.round(0.05 * f.fr), nBars = Math.floor((bit.buf.length - bit.off * bit.sr) / bit.bar - 0.02), nS = nBars * 16;
  const lo = [], hi = [], l0 = [], h0 = [], mid = [];
  for (let s = 0; s < nS; s++) { const t = T(s), e = T(s + 1); lo.push(win(f.lo, t, t + w)); l0.push(win(f.lo, t - w, t - 2)); hi.push(win(f.hi, t, t + w / 2)); h0.push(win(f.hi, t - w, t - 2)); mid.push(win(f.mi, t + w / 2, e)); }
  const top = (a, q) => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length * q)]; }, lt = top(lo, 0.95), ht = top(hi, 0.95);
  bit.kicks = lo.map((v, s) => v > 0.15 * lt && v > 3 * l0[s]); bit.snares = hi.map((v, s) => v > 0.12 * ht && v > 5 * h0[s]);
  bit.nBars = nBars; const bars = [...Array(nBars).keys()];
  bit.barLo = bars.map(b => dB(Math.sqrt(win(lo, b * 16, b * 16 + 16)))); bit.barMid = bars.map(b => dB(Math.sqrt(win(mid, b * 16, b * 16 + 16))));
  // wejście: największy trwały skok dołu z uderzeniem na raz
  if (m.entry != null) bit.entry = m.entry;
  else {
    const full = top(bit.barLo, 0.6); let q = [2.5, bars.find(b => bit.kicks[b * 16] && bit.barLo[b] > full - 5) || 0];
    for (let b = 2; b < Math.min(nBars - 12, nBars * 0.5); b++) { if (!bit.kicks[b * 16]) continue; const d = win(bit.barLo, b, b + 4) - win(bit.barLo, b - 4, b); if (d > q[0] && win(bit.barLo, b, b + 4) > full - 5) q = [d, b]; }
    bit.entry = q[1];
  }
  let end = nBars; const fm = median(bit.barLo.slice(bit.entry)); while (end > bit.entry + 8 && bit.barLo[end - 1] < fm - 8) end--;
  bit.end = bit.entry + Math.max(4, Math.floor((end - bit.entry) / 4) * 4); if (bit.end > nBars) bit.end = nBars;
  bit.build = m.build || (bit.entry >= 4 ? [bit.entry - Math.min(8, bit.entry >> 2 << 2), bit.entry] : [bit.end - Math.min(8, bit.end - bit.entry), bit.end]);
  bit.barMidRef = median(bit.barMid.slice(bit.entry, bit.end));
  // pady: co najmniej 3 szesnastki bez stopy i werbla
  const md = median(mid.slice(bit.entry * 16)); bit.pads = [];
  for (let b = 0; b < bit.end; b++) for (let s = 0; s < 16; s++) {
    const i = b * 16 + s; let len = 0; while (len < 12 && i + len < nS && !bit.kicks[i + len] && !bit.snares[i + len]) len++;
    if (len < 3 || i % 2 && !(bit.kicks[i - 1] || bit.snares[i - 1])) continue;
    const e = win(mid, i, i + Math.min(len, 5)); if (e < 0.2 * md) continue;
    const rise = dB(Math.sqrt(mid[i])) - dB(Math.sqrt(i ? mid[i - 1] : mid[i])); bit.pads.push({ bar: b, slot: s, len, rms: Math.sqrt(e), rise });
  }
  bit.padRms = Math.sqrt(md); bit.phr = [];
  for (let p = bit.entry % 4; p + 4 <= bit.end; p += 4) { const a = bit.pads.filter(q => q.bar >= p && q.bar < p + 4); const fp = lo.slice(p * 16, p * 16 + 64).concat(mid.slice(p * 16, p * 16 + 64)).map(v => Math.sqrt(v));
    if (a.length >= 4 && !bit.phr.some(q => cos(q.fp, fp) > 0.995)) bit.phr.push({ bar: p, pads: a, fp }); }
}
const cos = (a, b) => { let x = 0, y = 0, z = 0; for (let i = 0; i < a.length; i++) { x += a[i] * b[i]; y += a[i] * a[i]; z += b[i] * b[i]; } return x / Math.sqrt(y * z + 1e-30); };
function keyOf(x, sr) { // najmocniejsza klasa wysokości (Goertzel), do strojenia sygnału odliczania
  const C = new Float64Array(12), n = Math.min(x.length, sr * 12), d = 4;
  for (let k = 45; k < 81; k++) { const w = 2 * Math.cos(2 * Math.PI * 440 * Math.pow(2, (k - 69) / 12) * d / sr); for (let o = 0; o + 16384 <= n; o += 16384) { let a = 0, b = 0; for (let i = 0; i < 4096; i++) { const v = x[o + i * d] + w * a - b; b = a; a = v; } C[k % 12] += a * a + b * b - w * a * b; } }
  return C.indexOf(Math.max(...C));
}

/* ---------- bębny ---------- */
function makeKit(bit, m) {
  const sr = bit.sr, r = rng(21), noise = n => Float32Array.from({ length: n }, () => r() * 2 - 1);
  const cut = (bar, slot, sec) => { const a = at(bit, bar, slot) - Math.round(PRE * sr), n = Math.round(sec * sr), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = ((bit.buf.L[a + i] || 0) + (bit.buf.R[a + i] || 0)) / 65536; return o; };
  const kit = {};
  if (m.kick) { // stopa z jego bitu: dół w całości, góra tylko na ataku
    const x = cut(...m.kick, 0.33), lo = Float32Array.from(x), c = coef('lowpass', 180, sr); biquad(lo, c); const e = env(x.length, 40, 0.09 * sr);
    kit.kick = x.map((v, i) => { const t = i / sr, k = t < 0.012 ? 1 : Math.exp(-(t - 0.012) / 0.012); return (v * k + lo[i] * (1 - k)) * e(i); });
  } else {
    const n = Math.round(0.3 * sr); let ph = 0; const nz = noise(n);
    kit.kick = Float32Array.from({ length: n }, (_, i) => { const t = i / sr - PRE; if (t < 0) return 0; const f = 48 + 90 * Math.exp(-t / 0.028); ph += 2 * Math.PI * f / sr; return (Math.sin(ph) * Math.exp(-t / 0.11) * 0.7 + nz[i] * Math.exp(-t / 0.002) * 0.12) * Math.min(1, t / 0.0007) * Math.min(1, (0.297 - t) / 0.05); });
  }
  kit.sub = Float32Array.from(kit.kick); biquad(kit.sub, coef('lowpass', 120, sr)); { const e = env(kit.sub.length, 64, 400); kit.sub = kit.sub.map((v, i) => v * e(i)); }
  if (m.snare) { const x = cut(...m.snare, 0.15); biquad(x, coef('highpass', 140, sr)); const e = env(x.length, 40, 0.07 * sr); kit.snare = x.map((v, i) => v * e(i)); }
  else {
    const n = Math.round(0.2 * sr), nz = noise(n); biquad(nz, coef('highpass', 900, sr)); biquad(nz, coef('lowpass', 7000, sr));
    kit.snare = Float32Array.from({ length: n }, (_, i) => { const t = i / sr - PRE; return t < 0 ? 0 : (nz[i] * 0.5 * Math.exp(-t / 0.045) + 0.35 * Math.sin(2 * Math.PI * 190 * t) * Math.exp(-t / 0.035)) * Math.min(1, t / 0.0005); });
  }
  const hat = (sec, d, g) => { const n = Math.round(sec * sr), nz = noise(n); biquad(nz, coef('highpass', 7000, sr)); biquad(nz, coef('highpass', 6000, sr)); return nz.map((v, i) => { const t = i / sr - PRE; return t < 0 ? 0 : v * g * Math.exp(-t / d) * Math.min(1, t / 0.0006) * Math.min(1, (sec - PRE - t) / 0.01); }); };
  kit.hat = hat(0.06, 0.014, 0.16); kit.open = hat(0.26, 0.08, 0.13);
  return kit;
}
function addShot(chs, atk, shot, g, cutAt = Infinity) { // atk = próbka ataku
  const s = atk - Math.round(PRE * SRof(chs)), n = Math.min(shot.length, cutAt - s), fo = 96;
  for (const c of chs) for (let i = Math.max(0, -s); i < n && s + i < c.length; i++) c[s + i] += shot[i] * g * (n < shot.length && i > n - fo ? (n - i) / fo : 1);
}
const SRof = chs => chs.sr || SR;

/* ---------- flip ---------- */
// Trening -> aranż. Ćwiczenie = sekcja z własnym motywem 4 padów, seria = takt (przy długim treningu pół taktu,
// przy krótkim 2-4 takty), powtórzenia = liczba trafień rozłożonych równo po szesnastkach, ciężar względem
// najcięższej serii = jak otwarty filtr i ile bębnów. Główny numer gra na pełnym bicie. Typ treningu = strój i groove.
const KICKS = { his: [[0, 6, 9], [0, 10], [0, 14], [10]], bap: [[0, 7, 10], [0, 3, 10]], push: [[0, 6, 10], [0, 6, 10, 15]], drag: [[0, 10, 11], [0, 7]], half: [[0, 6], [0, 3, 11]] };
const MOTIF = [[0, 0, 1, 2], [0, 1, 0, 2], [0, 0, 0, 3], [0, 1, 2, 1], [0, 2, 1, 3], [0, 0, 2, 3], [0, 3, 0, 1], [0, 1, 1, 2]];

function plan(album) {
  const tr = (album.tracks || []).map((t, i) => ({ i, sets: (t.sets || []).map((s, j) => ({ j, w: +s.w || 0, r: Math.max(1, Math.round(+s.r || 1)) })).filter(s => s.r > 0) })).filter(t => t.sets.length);
  if (!tr.length) tr.push({ i: 0, sets: [{ j: 0, w: 0, r: 8 }] });
  const len = u => tr.reduce((a, t) => a + Math.ceil(t.sets.length * u - 1e-9), 0);  // takty
  // największy krok, przy którym całość mieści się w ~41 s; bardzo długie treningi schodzą do ćwierci taktu
  const u = [8, 4, 2, 1, 0.5, 0.25].find(q => len(q) <= 14) || 0.25;
  return { tr, u, bars: len(u) };
}
function euclid(k, n) { const o = []; for (let i = 0; i < k; i++) o.push(Math.round(i * n / k - 0.001)); return [...new Set(o)].filter(v => v < n); }

export async function flip(bit, album) {
  const sr = bit.sr, P = plan(album), seedS = [album.date, album.id, ...P.tr.map(t => t.sets.map(s => s.w + 'x' + s.r).join())].join('|'), r = rng(hash(seedS)), type = String(album.type || album.name || '');
  const legs = /nog/i.test(type), pull = /pull|plec/i.test(type), push = /push|klatk/i.test(type), mix = legs + pull + push > 1;
  const tune = mix ? pick(r, [0, -2, -3, -5, 2]) : legs ? pick(r, [-5, -7, -3]) : pull ? pick(r, [-3, -2]) : pick(r, [0, 2]);
  const groove = mix ? pick(r, ['his', 'bap', 'push', 'drag']) : legs ? 'half' : pull ? pick(r, ['drag', 'bap']) : pick(r, ['push', 'his']);
  const swing = { his: 0, bap: 0.2, push: 0.1, drag: 0.24, half: 0.16 }[groove], hats = pick(r, [2, 2, 4, 1]);
  const INTRO = 1, OUTRO = 1, total = INTRO + P.bars + OUTRO, N = Math.round(total * bit.bar), s16 = bit.bar / 16;
  const S = (sl, sw = swing) => Math.round((sl + (Math.floor(sl) % 2 && sl % 1 === 0 ? sw : 0)) * s16);     // szesnastka -> próbka, swing na nieparzystych
  const mk = () => { const a = [new Float32Array(N), new Float32Array(N)]; a.sr = sr; return a; }, mus = mk(), dr = mk(), srcs = [bit.buf.L, bit.buf.R];
  const duck = [], events = [], hits = [], pre = Math.round(PRE * sr);
  const phr = bit.phr.length ? bit.phr.slice() : [{ bar: bit.entry, pads: [0, 4, 8, 12].map(s => ({ bar: bit.entry, slot: s, len: 4, rms: bit.padRms, rise: 0 })) }];
  for (let i = phr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [phr[i], phr[j]] = [phr[j], phr[i]]; }

  // jedno trafienie: kawałek bitu w slocie a..b, z filtrem, strojem i obwiednią MPC (poprzednie urywa się tuż przed)
  const tmp = new Float32Array(Math.ceil(bit.bar * 1.2));
  function chop(a, b, src, o = {}) { // src: {bar,slot,len}
    o.cap ??= o.tight ? (o.tune ? 0.55 : 0) : 0.5; const t0 = S(a, o.sw), t1 = S(b, o.sw), rate = Math.pow(2, (o.tune ?? tune) / 12), maxLen = Math.floor(src.len * s16 / rate), gap = o.tight ? 0 : Math.round(0.012 * sr), fi = Math.round(0.0015 * sr);
    const n = Math.min(t1 - t0 - gap + (o.tight ? fi : 0), maxLen, tmp.length); if (n < 64) return;
    const s0 = at(bit, src.bar, src.slot), fo = Math.min(n >> 1, n === maxLen ? Math.round(0.05 * sr) : o.tight ? fi : Math.round(0.006 * sr)), ev = env(n, fi, fo), dec = o.decay ?? 0.35, D = 0.22 * sr;
    for (let c = 0; c < 2; c++) {
      tmp.fill(0, 0, n);
      addSrc(tmp, 0, n, srcs[c], o.rev ? 0 : s0 - pre * rate, rate, () => 1);
      if (o.rev) { tmp.fill(0, 0, n); const x = srcs[c], K = 1 / 32768; for (let i = 0; i < n; i++) { const p = s0 + (n - i) * rate, q = Math.floor(p); if (q > 0 && q + 2 < x.length) tmp[i] = herm(x[q - 1], x[q], x[q + 1], x[q + 2], p - q) * K; } }
      if (o.hp) { biquad(tmp, coef('highpass', o.hp, sr, 0.5412), [0, 0], 0, n); biquad(tmp, coef('highpass', o.hp, sr, 1.3066), [0, 0], 0, n); }
      if (o.lp && o.lp < 13000) { biquad(tmp, coef('lowpass', o.lp, sr, 0.8), [0, 0], 0, n); biquad(tmp, coef('lowpass', o.lp, sr, 0.6), [0, 0], 0, n); }
      let g = o.g ?? 1; const out = mus[c], z = t0 - pre;
      if (o.cap) { let p = 0; for (let i = 0; i < n; i++) if (Math.abs(tmp[i]) > p) p = Math.abs(tmp[i]); g = Math.min(g, o.cap / (p + 1e-6)); } // pad nie przebija bębnów
      for (let i = Math.max(0, -z); i < n && z + i < N; i++) { const sh = o.rev ? 0.1 + 0.9 * (i / n) ** 2 : 1 - dec + dec * Math.exp(-i / D); out[z + i] += tmp[i] * g * sh * ev(i); }
    }
  }
  const lvl = p => clamp(bit.padRms * 1.5 / (p.rms + 1e-6), 0.5, 2.6);
  const kick = (sl, g = 1, sw, sub) => { const t = S(sl, sw); if (!sub) duck.push([t, g]); dr.k = dr.k || []; dr.k.push([t, g, sub ? bit.kit.sub : bit.kit.kick]); };
  const snare = (sl, g = 1, sw) => addShot(dr, S(sl, sw), bit.kit.snare, g);
  const hat = (sl, g = 1, open, sw) => addShot(dr, S(sl, sw), open ? bit.kit.open : bit.kit.hat, g);

  // sekcje
  const lead = P.tr.some(t => t.i === album.lead) ? album.lead : P.tr.reduce((m, t) => t.sets.length > m.sets.length ? t : m).i;
  const order = P.tr.length > 1 ? P.tr.map(t => t.i === lead) : [null];
  let bar = INTRO; const secs = [], usedMotif = [];
  P.tr.forEach((t, k) => {
    const ph = phr[k % phr.length], cand = ph.pads.slice().sort((a, b) => (b.rise + 4 * Math.min(b.len, 6)) - (a.rise + 4 * Math.min(a.len, 6)) + 0), pads = [];
    const skip = Math.floor(k / phr.length);                                        // powrót do frazy = inne pady
    for (const p of cand.slice(skip * 2).concat(cand)) { if (pads.length === 4) break; if (!pads.some(q => q.bar === p.bar && Math.abs(q.slot - p.slot) < 3)) pads.push(p); }
    while (pads.length < 4) pads.push(pads[pads.length % Math.max(1, pads.length)] || cand[0]);
    pads.sort((a, b) => a.bar * 16 + a.slot - b.bar * 16 - b.slot);
    let mo = Math.floor(r() * MOTIF.length); while (usedMotif.includes(mo) && usedMotif.length < MOTIF.length) mo = (mo + 1) % MOTIF.length; usedMotif.push(mo);
    const bars = Math.ceil(t.sets.length * P.u - 1e-9), top = Math.max(...t.sets.map(s => s.w)), topR = Math.max(...t.sets.map(s => s.r));
    const x = t.sets.map((s, j) => clamp(((top > 0 ? s.w / top : s.r / topR) - 0.45) / 0.5, 0, 1) * (0.86 + 0.14 * (j + 1) / t.sets.length));
    secs.push({ t, k, bar, bars, pads, motif: MOTIF[mo], x, full: order[k] === true, alt: pick(r, [[0, 4, 0, 4, 0, 8, 4, 0], [0, 0, 4, 4], [0, 8, 8, 0, 4], [0, 0, 0, 4, 0, 0, 8, 8], [4, 0, 8, 0], [0, 4, 8]]), turn: pick(r, ['roll', 'rev', 'stop', 'cut']) });
    bar += bars;
  });
  const fs = bit.phr.map(p => p.bar).filter(b => b >= bit.entry && b + 12 <= bit.end), fullStart = fs.length ? pick(r, fs) : bit.entry, hp = 130;
  const stops = [];

  for (const sec of secs) {
    await tick();                                           // oddaj wątek, żeby ekran nie zamarzł
    const n = sec.t.sets.length, U = P.u * 16, last = sec.k === secs.length - 1, endSlot = (sec.bar + sec.bars) * 16;
    // jedyne ćwiczenie: druga połowa serii wchodzi na pełny bit
    const isFull = j => sec.full || (P.tr.length === 1 && j >= Math.floor(n / 2));
    const fillFrom = endSlot - (P.u < 1 && n * P.u % 1 ? 16 * (1 - (n * P.u) % 1) : 4);   // ostatnia ćwiartka sekcji (albo wolne pół taktu) to przejście
    for (let j = 0; j < n; j++) {
      const s = sec.t.sets[j], a = sec.bar * 16 + j * U, x = sec.x[j], full = isFull(j), sw = full ? 0 : swing;
      events.push({ t: S(a, sw) / sr, track: sec.t.i, set: s.j, rep: 0 });
      const span = Math.min(16, U), per = Math.max(1, Math.round(16 / U / 1.01)), nh = Math.ceil(s.r / per), lp = 650 * Math.pow(22, x), rolls = nh - Math.min(nh, span);
      const base = euclid(Math.min(nh, span), span);                                  // w taktach 1:1, w półtaktach trafienie = 2 powtórzenia
      const list = base.map(v => [v, 1]); // nadmiar powtórzeń: ostatnie szesnastki dzielą się na dwie
      for (let q = 0; q < Math.min(rolls, span >> 1); q++) list[list.length - 1 - q][1] = 2;
      const seq = []; list.forEach(([v, d], q) => { const e = q + 1 < list.length ? list[q + 1][0] : span; for (let z = 0; z < d; z++) seq.push([v + z * (e - v) / d, v + (z + 1) * (e - v) / d]); });
      for (let rep = 0; rep < U / span; rep++) {
        const A = a + rep * span, barIn = Math.floor((A - sec.bar * 16) / 16), lastRep = rep === U / span - 1;
        seq.forEach(([v, e], q) => {
          const from = A + v, to = Math.min(A + e, fillFrom); if (to - from < 0.2) return;
          if (rep === 0) hits.push({ t: S(from, sw) / sr, track: sec.t.i, set: s.j, rep: Math.min(s.r, (q + 1) * per) });
          const quarter = Math.floor((from % 16) / 4), idx = sec.motif[quarter];
          if (full) return;
          let p = sec.pads[idx]; if (barIn % 4 === 3 && quarter >= 2) p = sec.pads[(idx + 1) % 4];             // odpowiedź na końcu czterotaktu
          const acc = q % 4 === 0 || (from % 4) === 0 ? 1 : 0.82;
          chop(from, to, p, { hp, lp, g: lvl(p) * acc * (0.8 + 0.2 * x), sw, decay: nh > 0.6 * span ? 0.6 : 0.45 });
        });
        if (full) { // jego bit: kawałki trzymają swoje miejsce w takcie (stopa na stopie, werbel na werblu), skacze tylko takt
          const alt = sec.alt, b0 = fullStart + barIn % 4, cuts = [...new Set(seq.map(q => Math.floor(q[0] / 2) * 2).concat(0))].sort((p, q) => p - q);
          cuts.forEach((v, q) => {
            const from = A + v, to = Math.min(A + (cuts[q + 1] ?? span), fillFrom); if (to <= from) return;
            let sb = b0 + alt[(q + s.r) % alt.length]; if (sb >= bit.end) sb = b0;
            const sl = from % 16, src = { bar: sb, slot: sl, len: to - from + 1 }, ft = Math.abs(tune) >= 5 ? 0 : tune, native = ft === 0;   // przy niskim stroju główny numer wraca do oryginału: podniesienie o kwartę
            // przestrojony bit czyta się wolniej/szybciej, więc tnij co ósemkę, żeby bębny zostały w siatce
            if (native) { chop(from, to, src, { lp: Math.max(lp, 5000), g: 1, sw: 0, tight: true, decay: 0, tune: 0 }); return; }
            const rt = Math.pow(2, ft / 12), hitAt = z => bit.kicks[sb * 16 + z] || bit.snares[sb * 16 + z];
            for (let c = from; c < to;) { // tnij co ósemkę i na każdym uderzeniu
              let e = Math.min(to, c + 2); if (e - c > 1 && hitAt(sl + c - from + 1)) e = c + 1; const z = sl + c - from;
              chop(c, e, { bar: sb, slot: z, len: (e - c) * (rt > 1 && !hitAt(z + e - c) ? rt : 1) - 0.03 }, { hp, lp: Math.max(lp, 5000), g: 1, sw: 0, tight: true, decay: 0, tune: ft });
              if (bit.kicks[sb * 16 + z]) kick(c, 0.95, 0, true); c = e;
            }
          });
          if (nh >= span / 2) for (const [v] of seq) if (v % 2) hat(A + v, 0.8, false, 0);
        } else if (x > 0.12) { // bębny pod padami
          const bars = KICKS[groove], pat = bars[(barIn + sec.k) % bars.length], h = Math.floor(A % 16);
          for (const v of pat) if (v >= h && v < h + span && A - h + v < fillFrom && (x > 0.45 || v === 0 || groove === 'half')) kick(A - h + v, v === 0 ? 1 : 0.88);
          for (const v of groove === 'half' ? [8] : [4, 12]) if (v >= h && v < h + span && A - h + v < fillFrom) snare(A - h + v, 1);
          if (x > 0.6) for (let v = 0; v < span; v += 4 / hats) if (A + v < fillFrom) hat(A + v, (v % 4 ? 0.9 : 0.55) * (v % 2 ? 0.6 : 1), hats < 4 && v % 16 === 14);
        }
      }
    }
    // przejście
    const f = fillFrom, L = endSlot - f, p = sec.pads[sec.motif[3]], q = sec.pads[0], g = lvl(p);
    if (last) { for (let v = 0; v < L; v += 1) { chop(f + v, f + v + 1, sec.pads[0], { hp, g: lvl(q) * (0.5 + 0.5 * v / L), lp: 1500 + 9000 * v / L, sw: 0 }); if (v >= L - 4) snare(f + v, 0.45 + 0.5 * (v - L + 4) / 4, 0); } if (L > 4) { kick(f, 0.95); if (L > 8) snare(f + 4, 1); } }
    else {
      if (L > 4) { chop(f, f + L - 4, p, { hp, g }); kick(f, 0.95); if (L > 8 && groove !== 'half') snare(f + 4, 1); }
      const z = endSlot - 4;
      if (sec.turn === 'roll') { for (let v = 0; v < 4; v += v < 2 ? 1 : 0.5) { chop(z + v, z + v + (v < 2 ? 1 : 0.5), p, { hp, g: g * (0.6 + 0.1 * v), sw: 0 }); } snare(z, 1, 0); snare(z + 3, 0.6, 0); }
      else if (sec.turn === 'rev') { snare(z, 1, 0); chop(z, z + 4, { ...q, len: Math.max(q.len, 4) }, { hp, g: lvl(q) * 1.2, rev: true, sw: 0 }); }
      else if (sec.turn === 'stop') { snare(z, 1, 0); chop(z, z + 4, { ...p, len: 12 }, { hp, g, sw: 0, decay: 0 }); stops.push([S(z, 0) + Math.round(0.02 * sr), S(z + 3.6, 0), S(z + 4, 0) - Math.round(0.006 * sr)]); }
      else { snare(z, 1, 0); chop(z, z + 1, p, { hp, g, sw: 0 }); }
    }
  }
  await tick();

  // wejście: pierwszy pad zza ściany + odwrócony ogon prosto w pierwszą serię
  const p0 = secs[0].pads[0], p1 = secs[0].pads[1];
  chop(0, 6, p0, { hp: 90, lp: 900, g: lvl(p0) * 1.1, sw: 0, decay: 0.2 }); chop(6, 12, p1, { hp: 90, lp: 1300, g: lvl(p1), sw: 0, decay: 0.2 }); chop(12, 16, p0, { hp, lp: 5000, g: lvl(p0) * 1.1, rev: true, sw: 0 });
  for (const v of [0, 4, 8, 12, 14]) hat(v, 0.7, false, 0);
  // koniec: uderzenie, akord i taśma staje; ostatnia ćwiartka cicha
  const end = secs[secs.length - 1], o = (total - 1) * 16, pe = end.pads[0];
  kick(o, 1, 0); snare(o + 4, 1, 0); chop(o, o + 4, pe, { hp: 90, g: lvl(pe) * 1.1, sw: 0, decay: 0.1 }); chop(o + 4, o + 12, { ...end.pads[1], len: 12 }, { hp: 90, g: lvl(end.pads[1]), sw: 0, decay: 0.1 });
  stops.push([S(o + 6, 0), S(o + 12, 0), S(o + 13, 0)]);

  // stopa jest mono jak w samplerze: następna ucina poprzednią
  const ks = (dr.k || []).sort((a, b) => a[0] - b[0]); ks.forEach(([t, g, shot], i) => { if (i && t - ks[i - 1][0] < 0.02 * sr) return; addShot(dr, t, shot, g, i + 1 < ks.length ? ks[i + 1][0] - pre : Infinity); });
  // pady ustępują stopie
  const dk = new Float32Array(N).fill(1), dl = Math.round(0.16 * sr), da = pre; for (const [t, g] of duck) for (let i = -da; i < dl; i++) { const k = t + i; if (k < 0 || k >= N) continue; const v = 1 - 0.38 * g * (i < 0 ? 1 + i / da : 1 - i / dl); if (v < dk[k]) dk[k] = v; }
  const top = a => { let p = 0; for (const v of a) if (Math.abs(v) > p) p = Math.abs(v); return Math.round(p * 100) / 100; }, pk = [top(mus[0]), top(dr[0])];
  const y = mus.map((m, c) => { for (let i = 0; i < N; i++) m[i] = m[i] * dk[i] + dr[c][i]; return m; });
  for (const [a, b, z1] of stops) for (const c of y) { // hamowanie całej sumy
    const n = b - a, z = c.slice(a, b + 4); let pos = 0;
    for (let i = 0; i < n; i++) { const u = i / n, p = Math.floor(pos), f = pos - p; c[a + i] = herm(z[Math.max(0, p - 1)], z[p], z[p + 1], z[p + 2], f) * (u > 0.6 ? ((1 - u) / 0.4) ** 1.5 : 1); pos += Math.pow(1 - u, 1.2); }
    for (let i = b, e = Math.min(N, z1); i < e; i++) c[i] = 0;
  }
  await tick();
  let g = lin(LOUD - loudness(y, sr)), red = 0; const g0 = g; for (const c of y) for (let i = 0; i < N; i++) c[i] *= g;
  red = limit(y, 0.8); g = lin(clamp(LOUD - loudness(y, sr), -1, 1.5)); for (const c of y) for (let i = 0; i < N; i++) c[i] *= g; red += limit(y, 0.8);
  for (const c of y) { for (let i = 0; i < 32; i++) c[i] *= i / 32; for (let i = 0; i < 256; i++) c[N - 1 - i] *= i / 256; }
  await tick();
  return { blob: wav([to16(y)], sr, 2), sec: N / sr, events, hits, info: { tune, groove, swing, u: P.u, bars: total, limit: red, pk, g0, turns: secs.map(s => s.turn), motifs: usedMotif } };
}
