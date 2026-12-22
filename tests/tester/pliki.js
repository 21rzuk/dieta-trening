// Czy wszystko, co strona wczytuje na starcie, stoi na liście zapasowej w sw.js. Moduł spoza listy to pusty ekran bez internetu, a na komputerze z siecią tego nie widać.
const fs=require('fs'),path=require('path');
module.exports=(folder,start='')=>{const F=path.join(folder,start),czytaj=f=>fs.readFileSync(f,'utf8'),idx=czytaj(path.join(F,'index.html')),sw=czytaj(path.join(F,'sw.js')),juz=new Set(),kolej=[],brak=[];
  const dodaj=(u,skad)=>{const f=path.resolve(skad,u.split('?')[0]);if(!juz.has(f)){juz.add(f);kolej.push(f)}};
  for(const m of idx.matchAll(/(?:src|href)="([^"#]+)"/g))if(!/^[a-z]+:/i.test(m[1]))dodaj(m[1],F);
  while(kolej.length){const f=kolej.shift(),nazwa=path.relative(F,f);if(!/\.(js|css|json|webmanifest|png)$/.test(f))continue;if(!fs.existsSync(f)){brak.push([nazwa,'nie ma takiego pliku']);continue}
    if(!sw.includes(`'${nazwa}'`)&&!sw.includes(`"${nazwa}"`))brak.push([nazwa,'nie ma go na liście w sw.js, więc bez internetu aplikacja się nie otworzy']);
    if(/\.js$/.test(f))for(const m of czytaj(f).matchAll(/(?:from|import)\s*\(?\s*['"`](\.[^'"`]+)['"`]/g))dodaj(m[1],path.dirname(f))}
  return brak};
