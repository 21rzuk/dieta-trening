// Składa folder www/ dla Capacitora z plików aplikacji w katalogu głównym.
// Aplikacja (index.html) zostaje bez zmian; do paczki iOS trafia jej kopia.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const items = ['index.html', 'manifest.webmanifest', 'sw.js', 'produkty.txt', 'promocje.json', 'icons', 'vendor'];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const it of items) fs.cpSync(path.join(root, it), path.join(out, it), { recursive: true });
console.log('www/ gotowe:', items.join(', '));
