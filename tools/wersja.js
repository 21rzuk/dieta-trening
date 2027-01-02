// Ustawia numer wersji aplikacji we wszystkich miejscach naraz: VER w ui/app.js, ?v= w importach modułów (core/, platform/, ui/),
// adres skryptu w index.html i V w sw.js. Bez tego po aktualizacji przeglądarka mogłaby złożyć nowe pliki ze starymi z pamięci.
// node tools/wersja.js 1.16.0   (bez numeru: tylko pokazuje, czy wszędzie jest ta sama wersja)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), root = path.join(__dirname, '..');
const swiezy = () => { try { return execFileSync(process.execPath, [path.join(__dirname, 'start.mjs'), root, '--sprawdz'], { encoding: 'utf8' }) && true; } catch (e) { return false; } }; // czy ui/start.js jest złożony z tych źródeł
const mods = ['core', 'platform', 'ui'].flatMap(d => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js')).map(f => d + '/' + f));
const files = [...mods, 'index.html', 'sw.js'];
const v = process.argv[2];
if (v && !/^\d+\.\d+\.\d+$/.test(v)) { console.error('Numer w postaci 1.16.0'); process.exit(1); }
const found = new Set();
for (const f of files) {
  const p = path.join(root, f); let s = fs.readFileSync(p, 'utf8'), o = s;
  for (const m of s.matchAll(/\?v=(\d+\.\d+\.\d+)|const VER='(\d+\.\d+\.\d+)'|const V = '(\d+\.\d+\.\d+)'/g)) found.add(m[1] || m[2] || m[3]);
  if (v) {
    s = s.replace(/(\.js\?v=)\d+\.\d+\.\d+/g, '$1' + v).replace(/const VER='\d+\.\d+\.\d+'/, `const VER='${v}'`).replace(/const V = '\d+\.\d+\.\d+'/, `const V = '${v}'`);
    if (s !== o) { fs.writeFileSync(p, s); console.log('zmieniony:', f); }
  }
}
// jeden plik startu (docs/start.md) składa się ze źródeł z nowym numerem
if (v) console.log(execFileSync(process.execPath, [path.join(__dirname, 'start.mjs'), root], { encoding: 'utf8' }).trim());
// sw.js musi znać wszystkie moduły, inaczej bez internetu aplikacja się nie otworzy
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), listed = ((sw.match(/const MODS = \[([^\]]*)\]/) || [])[1] || '').match(/'[^']+'/g) || [];
const missing = mods.filter(m => !listed.includes(`'${m}'`)), extra = listed.map(x => x.slice(1, -1)).filter(m => !mods.includes(m));
if (missing.length || extra.length) { console.log('sw.js MODS: brak ' + (missing.join(', ') || '-') + ', nadmiar ' + (extra.join(', ') || '-')); process.exit(1); }
// „(?<=” i „(?<!” w wyrażeniach regularnych zna dopiero iOS 16.4: na starszym nie wczytałby się cały plik, czyli cała aplikacja
const stare = mods.filter(m => /\(\?<[=!]/.test(fs.readFileSync(path.join(root, m), 'utf8')));
if (stare.length) { console.log('Wyrażenia, których nie wczyta iPhone sprzed iOS 16.4: ' + stare.join(', ')); process.exit(1); }
if (!v && !swiezy()) console.log('ui/start.js jest starszy niż źródła. Przed wydaniem: node tools/start.mjs');
if (!v) { console.log(found.size === 1 ? 'Wszędzie wersja ' + [...found][0] + ', sw.js zna wszystkie moduły' : 'Różne wersje: ' + [...found].join(', ')); process.exit(found.size === 1 ? 0 : 1); }
// „Co nowego” pokazuje się tylko przy wersjach, które mają wiersz na liście
if (v && !fs.readFileSync(path.join(root, 'core/nowosci.js'), 'utf8').includes(`{v:'${v}'`)) console.log(`core/nowosci.js nie ma wiersza dla ${v}: dopisz, jeśli ktoś zobaczy w tej wersji coś nowego`);
// Angielska wersja (en/) jest zamrożona na 1.48.0 i nie składa się już przy zmianie numeru. Ma własne kopie modułów, ale wspólny zapis fit.v1:
// kto zmienia kształt danych, sprawdza, czy en/ dalej go czyta (tests/en-dane.js, tests/en-ekrany.js). Odmrożenie: node tools/en.js i brakujące teksty w i18n/en.json.
