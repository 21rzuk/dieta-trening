// Sprawdza dopasowanie sposobu przygotowania (prepFor) na nazwach z BASE i z produkty.txt. Kod z core/foods.js (bez przeglądarki).
// node tools/prep_check.js [base|off] [wzorzec]
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url'), root = path.join(__dirname, '..');
(async () => {
const v = (fs.readFileSync(path.join(root, 'core', 'foods.js'), 'utf8').match(/\?v=([\w.]+)/) || [])[1];
const { prepFor, prepShort, BASE } = await import(pathToFileURL(path.join(root, 'core', 'foods.js')).href + (v ? '?v=' + v : ''));
const mode = process.argv[2] || 'base', pat = process.argv[3] ? new RegExp(process.argv[3], 'i') : null;
const names = mode === 'base' ? BASE.map(f => f.name)
  : fs.readFileSync(path.join(root, 'produkty.txt'), 'utf8').split('\n').filter(l => /^\d/.test(l)).map(l => l.split('|')[1]);
let hit = 0;
for (const n of names) {
  if (pat && !pat.test(n)) continue;
  const p = prepFor(n);
  if (p) { hit++; if (mode === 'base' || pat) console.log(n.padEnd(46), '→', prepShort(p.ls[0])); }
}
console.log('nazw:', names.length, 'z przygotowaniem:', hit);
})();
