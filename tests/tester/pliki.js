// Czy wszystko, co strona wczytuje na starcie, stoi na liście zapasowej w sw.js, i czy żadne pytanie do sieci nie czeka bez końca. Moduł spoza listy to pusty ekran bez internetu, a na komputerze z siecią tego nie widać.
const fs=require('fs'),path=require('path');
module.exports=(folder,start='')=>{const F=path.join(folder,start),czytaj=f=>fs.readFileSync(f,'utf8'),idx=czytaj(path.join(F,'index.html')),sw=czytaj(path.join(F,'sw.js')),juz=new Set(),kolej=[],brak=[];
  const dodaj=(u,skad)=>{const f=path.resolve(skad,u.split('?')[0]);if(!juz.has(f)){juz.add(f);kolej.push(f)}};
  for(const m of idx.matchAll(/(?:src|href)="([^"#]+)"/g))if(!/^[a-z]+:|'/i.test(m[1]))dodaj(m[1],F);
  dodaj((idx.match(/ui\/app[\w-]*\.js/g)||[]).find(f=>fs.existsSync(path.join(F,f)))||'ui/app.js',F); // adres głównego pliku składa skrypt w index.html, więc nie stoi w src="…"
  while(kolej.length){const f=kolej.shift(),nazwa=path.relative(F,f);if(!/\.(js|css|json|webmanifest|png)$/.test(f))continue;if(!fs.existsSync(f)){brak.push([nazwa,'nie ma takiego pliku']);continue}
    if(!sw.includes(`'${nazwa}'`)&&!sw.includes(`"${nazwa}"`))brak.push([nazwa,'nie ma go na liście w sw.js, więc bez internetu aplikacja się nie otworzy']);
    if(/\.js$/.test(f))for(const m of czytaj(f).matchAll(/(?:from|import)\s*\(?\s*['"`](\.[^'"`$]+)['"`]/g))dodaj(m[1],path.dirname(f))}
  // Sieć w piwnicy przyjmuje pytanie i milczy. Zapytanie bez limitu czasu kręci się wtedy bez końca. Poza limitem zostają duże pliki, które i na słabej sieci mają dojść, i to, co sw.js oddaje z pamięci
  if(!start)for(const f of juz)if(/\.js$/.test(f)&&fs.existsSync(f)){const t=czytaj(f);for(const m of t.matchAll(/(?<![\w.])fetch\(/g)){let i=m.index+6,d=1;while(d&&i<t.length)d+={'(':1,')':-1}[t[i++]]||0;const w=t.slice(m.index,i);
    if(!/signal/.test(w)&&!t.slice(0,m.index).endsWith('naCzas(')&&!/produkty\.txt|bit11\.mp3|urlOrFile|polityka\.html/.test(w))brak.push([path.relative(F,f),`pytanie do sieci bez limitu czasu: ${w.slice(0,80)}`])}}
  return brak};
