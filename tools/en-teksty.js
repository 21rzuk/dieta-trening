// Wyciąganie tekstów z kodu dla tools/en.js. Każdy literał ('...' i `...`) jest krojony na kawałki widoczne dla człowieka:
// tekst między znacznikami HTML i wartości aria-label, title, placeholder, alt. Wstawki ${...} stają się {0}, {1}...,
// twarda spacja (\u00a0) to w słowniku znak ~. Komentarze i kod wewnątrz znaczników nie wchodzą.
const acorn = require('./acorn/acorn.js');
const ATTR = /(?:^|\s)(aria-label|title|placeholder|alt)=$/;

// parts: [{t: tekst surowy ze źródła, s: pozycja} | {x: numer wstawki, s, e}] → kawałki [{key, s, e, ex: [[s, e], ...]}]
function split(parts) {
  const out = []; let cur = null, tag = false, q = '', attr = false;
  const open = () => { if (!cur) cur = { raw: [], s: null, e: null, ex: [] }; };
  const shut = () => { if (cur && cur.raw.length) out.push(cur); cur = null; };
  for (const p of parts) {
    if (p.x != null) { if (!tag || attr) { open(); cur.raw.push('{' + cur.ex.length + '}'); if (cur.s == null) cur.s = p.s; cur.e = p.e; cur.ex.push([p.s, p.e]); } continue; }
    let i = 0; const T = p.t;
    while (i < T.length) {
      const c = T[i], n = c === '\\' ? (T[i + 1] === 'u' ? 6 : T[i + 1] === 'x' ? 4 : 2) : 1, ch = T.slice(i, i + n), at = p.s + i;
      const put = () => { open(); cur.raw.push(ch); if (cur.s == null) cur.s = at; cur.e = at + n; };
      if (!tag) {
        if (c === '<' && /[a-zA-Z/!]/.test(T[i + 1] || '')) { shut(); tag = true; q = ''; attr = false; } else put();
      } else if (q) {
        if (c === q) { if (attr) shut(); q = ''; attr = false; } else if (attr) put();
      } else if (c === '"' || c === "'") { q = c; attr = ATTR.test(T.slice(Math.max(0, i - 14), i)); }
      else if (c === '>') tag = false;
      i += n;
    }
  }
  shut();
  // spacje na brzegach zostają w kodzie, do słownika idzie sam tekst
  return out.map(o => {
    const r = o.raw.slice(); let s = o.s, e = o.e;
    while (r.length && /^\s$/.test(r[0])) { s += r[0].length; r.shift(); }
    while (r.length && /^\s$/.test(r[r.length - 1])) { e -= r[r.length - 1].length; r.pop(); }
    return { key: r.map(dec).join(''), s, e, ex: o.ex };
  }).filter(o => /\p{L}/u.test(o.key.replace(/\{\d+\}/g, '')));
}
const dec = c => c === '\\u00a0' || c === '\u00a0' ? '~' : c === '\\n' ? '\n' : c[0] === '\\' && c.length === 2 ? c[1] : c[0] === '\\' ? JSON.parse('"' + c.replace('\\x', '\\u00') + '"') : c;

function walk(n, f, up) { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(x => walk(x, f, up)); if (typeof n.type === 'string') { if (f(n, up) === false) return; up = n; } for (const k in n) if (k !== 'type' && k !== 'start' && k !== 'end' && typeof n[k] === 'object') walk(n[k], f, up); }

// wszystkie kawałki tekstu i wyrażenia regularne z pliku; skip: przedziały do pominięcia (duże listy danych)
exports.scan = function (src, skip = []) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true }), seg = [], re = [];
  const off = n => skip.some(([a, b]) => n.start >= a && n.end <= b);
  walk(ast, (n, up) => {
    if (off(n)) return false;
    if (/^(Import|ExportAll)/.test(n.type)) return false;
    if (n.type === 'Property' && !n.computed && n.key.type === 'Literal') { walk(n.value, () => {}, n); }
    if (n.type === 'Literal' && n.regex) re.push({ s: n.start, e: n.end, src: n.raw, line: n.loc.start.line });
    else if (n.type === 'Literal' && typeof n.value === 'string') {
      if (up && up.type === 'Property' && up.key === n && !up.computed) return;
      split([{ t: src.slice(n.start + 1, n.end - 1), s: n.start + 1 }]).forEach(o => seg.push({ ...o, q: src[n.start], line: n.loc.start.line }));
    } else if (n.type === 'TemplateLiteral') {
      const parts = []; n.quasis.forEach((a, i) => { parts.push({ t: src.slice(a.start, a.end), s: a.start }); if (n.expressions[i]) parts.push({ x: i, s: a.end, e: n.quasis[i + 1].start }); });
      split(parts).forEach(o => seg.push({ ...o, q: '`', line: src.slice(0, o.s).split('\n').length }));
    }
  });
  return { ast, seg, re };
};
// wpisanie tłumaczenia z powrotem w miejsce kawałka
exports.put = function (src, o, en, inner) {
  const esc = t => t.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/~/g, '\\u00a0').replace(o.q === '`' ? /`|\$\{/g : o.q === '"' ? /"/g : /'/g, m => '\\' + m);
  return en.split(/(\{\d+\})/).map(p => { const m = p.match(/^\{(\d+)\}$/); return m ? inner(o.ex[+m[1]]) : esc(p); }).join('');
};
exports.split = split; exports.walk = walk;
