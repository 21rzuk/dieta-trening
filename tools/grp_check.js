// Grupy podmiany składnika: wypisuje grupę (GRP/MIX) i stan (stt) każdego produktu z BASE oraz nazw podanych po średnikach. Kod z core/foods.js.
// Użycie: node tools/grp_check.js ["Kurczak z ryżem;Śledź w sosie pomidorowym"]   Stan w nawiasie: 1 suchy, 2 ugotowany/pieczony, 3 surowy, 4 wędzony/z puszki/kiszony.
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), root = path.join(__dirname, '..');
(async () => {
const v = (fs.readFileSync(path.join(root, 'core', 'foods.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1];
const { BASE, grp, stt } = await import(pathToFileURL(path.join(root, 'core', 'foods.js')).href + (v ? '?v=' + v : '')), by = {};
for (const n of [...BASE.map(f => f.name), ...(process.argv[2] || '').split(';').filter(Boolean)]) { const g = grp(n) || '(bez grupy)'; (by[g] = by[g] || []).push(n + (stt(n) ? ' [' + stt(n) + ']' : '')); }
for (const [g, l] of Object.entries(by).sort()) console.log(g.padEnd(12), l.join(' | '));
})();
