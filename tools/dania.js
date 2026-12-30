// Liczy polskie dania domowe z przepisów w tools/dania.txt na wartości na 100 g i wypisuje listę DANIA dla core/dania.js.
// Składniki szuka w BASE (core/foods.js, razem z produktami z USDA). Składnik z ilością 0 jest pomijany.
// node tools/dania.js > core/dania.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const { pathToFileURL } = require('url');
  const { BASE } = await import(pathToFileURL(path.join(root, 'core', 'foods.js')).href);
  const nz = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  const by = new Map(BASE.map(f => [nz(f.name), f]));
  // nazwy z opakowań (core/z-polki.js) mają w BASE polskie wartości; przepisy były porównywane z tabelami na składnikach z USDA i tak zostaje
  const { PODST } = await import(pathToFileURL(path.join(root, 'core', 'podstawowe.js')).href), { POLKA } = await import(pathToFileURL(path.join(root, 'core', 'z-polki.js')).href);
  const polka = new Set(POLKA.split('\n').map(l => nz(l.split('|')[0])));
  for (const l of PODST.split('\n')) { const a = l.split('|'), k = nz(a[0]); if (polka.has(k)) by.set(k, { kcal: +a[1], p: +a[2], f: +a[3], c: +a[4] }); }
  const out = [], miss = new Set();
  for (const l of fs.readFileSync(path.join(__dirname, 'dania.txt'), 'utf8').split('\n')) {
    if (!l.trim() || l[0] === '#') continue;
    const [name, g, y, ing, szuk] = l.split('|');
    let w = 0, k = 0, p = 0, fa = 0, c = 0;
    for (const part of ing.split(';')) {
      const m = part.trim().match(/^(.*\S)\s+([\d.]+)$/); if (!m) { miss.add(part); continue; }
      const q = +m[2]; if (!q) continue;
      const f = by.get(nz(m[1])); if (!f) { miss.add(m[1]); continue; }
      w += q; k += f.kcal * q / 100; p += f.p * q / 100; fa += f.f * q / 100; c += f.c * q / 100;
    }
    const t = w * (+y) / 100, r1 = x => Math.round(x * 10) / 10;
    out.push([name, Math.round(k / t * 100), r1(p / t * 100), r1(fa / t * 100), r1(c / t * 100), +g, ...(szuk ? [1] : [])].join('|'));
  }
  if (miss.size) { console.error('Brak składników: ' + [...miss].join(', ')); process.exit(1); }
  console.log(`/* Polskie dania domowe policzone z przepisów (tools/dania.txt, tools/dania.js) ze składników z wbudowanej bazy.
   Format jak BASE: nazwa|kcal|B|T|W na 100 g|typowa porcja g|1 = tylko w szukaniu. Plik generowany; poprawiaj przepisy w tools/dania.txt. */
export const DANIA=\`${out.join('\n')}\`;`);
  console.error(out.length + ' dań');
})();
