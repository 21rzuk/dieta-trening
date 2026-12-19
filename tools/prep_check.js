// Sprawdza dopasowanie sposobu przygotowania (prepFor) na nazwach z BASE i z produkty.txt.
// node tools/prep_check.js [base|off] [wzorzec]
const fs = require('fs'), vm = require('vm'), path = require('path'), root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const L = src.split('\n');
const nzl = L.find(l => l.startsWith('const nz='));
const a = L.findIndex(l => l.startsWith('const NOPREP=')), b = L.findIndex(l => l.startsWith('let pmeth='));
const code = nzl + '\n' + L.slice(a, b).join('\n') + '\nthis.API={prepFor,prepShort};';
const ctx = { S: { settings: {} }, esc: x => x, String, Object, Array };
vm.createContext(ctx); vm.runInContext(code, ctx);
const { prepFor, prepShort } = ctx.API;
const mode = process.argv[2] || 'base', pat = process.argv[3] ? new RegExp(process.argv[3], 'i') : null;
let names;
if (mode === 'base') {
  const i = L.findIndex(l => l.startsWith('const BASE=`'));
  names = []; for (let j = i; j < L.length; j++) { const n = L[j].replace('const BASE=`', '').split('|')[0]; if (n.includes('`')) break; names.push(n); }
} else {
  names = fs.readFileSync(path.join(root, 'produkty.txt'), 'utf8').split('\n').filter(l => /^\d/.test(l)).map(l => l.split('|')[1]);
}
let hit = 0;
for (const n of names) {
  if (pat && !pat.test(n)) continue;
  const p = prepFor(n);
  if (p) { hit++; if (mode === 'base' || pat) console.log(n.padEnd(46), '→', prepShort(p.ls[0])); }
}
console.log('nazw:', names.length, 'z przygotowaniem:', hit);
