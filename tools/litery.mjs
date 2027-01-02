/* Zamienia \p{L} we wzorach core/ i ui/ na zwykły zakres liter: a-zà-ỹ, gdy wzór ma flagę „i”, albo A-Za-zÀ-ÖØ-ỹ. node tools/litery.mjs [katalog repo]
   Po co: \p{L} to litery wszystkich alfabetów świata. Przeglądarka rozpisuje je przy pierwszym użyciu każdego takiego wzoru i trwa to od połowy do jednej milisekundy, a zakres 0,03–0,05 ms. Wzorów było 600.
   Zakres kończy się na ỹ, więc ma też wietnamskie, greckie i cyrylicę („phở”, „борщ”). Pilnuje tego tests/wzor.js.
   Gdy gałąź sprzed tej zmiany gryzie się przy łączeniu: wziąć tamtą wersję wiersza i uruchomić to jeszcze raz.
   Napis, z którego dopiero powstaje wzór, nie mówi, czy będzie miał „i”. Zamiana zakłada, że tak, i wypisuje te miejsca: bez „i” trzeba tam wpisać A-Za-zÀ-ÖØ-ỹ. */
import fs from 'fs';import path from 'path';import {createRequire} from 'module';import {fileURLToPath} from 'url';
const acorn=createRequire(import.meta.url)('./acorn/acorn.js'),R=process.argv[2]||path.join(path.dirname(fileURLToPath(import.meta.url)),'..');let ile=0;const napisy=[];
const zam=(s,znak,i)=>{let o='',klasa=false;const u=znak.length;for(let k=0;k<s.length;k++){if(s.startsWith(znak+'p{L}',k)){const c=i?'a-zà-ỹ':'A-Za-zÀ-ÖØ-ỹ';o+=klasa?c:'['+c+']';k+=u+3;ile++;continue}
  if(s[k]==='\\'){const n=s.startsWith(znak,k)?u+1:2;o+=s.slice(k,k+n);k+=n-1;continue}if(s[k]==='[')klasa=true;else if(s[k]===']')klasa=false;o+=s[k]}return o};
for(const d of['core','ui'])for(const f of fs.readdirSync(path.join(R,d)).filter(f=>f.endsWith('.js'))){const p=path.join(R,d,f),s=fs.readFileSync(p,'utf8');if(!s.includes('p{L}'))continue;const Z=[];
  for(const t of acorn.tokenizer(s,{ecmaVersion:'latest',sourceType:'module',locations:true})){const q=s.slice(t.start,t.end),r=t.type.label;if(!q.includes('\\p{L}'))continue;
    if(r==='regexp')Z.push([t,zam(q,'\\',t.value.flags.includes('i'))]);else if(r==='string'||r==='template'){Z.push([t,zam(q,'\\\\',true)]);napisy.push(`${d}/${f}:${t.loc.start.line}`)}}
  let o=s;for(const[t,x]of Z.reverse())o=o.slice(0,t.start)+x+o.slice(t.end);fs.writeFileSync(p,o)}
console.log(`zamienione: ${ile}`+(napisy.length?`. Napisy do sprawdzenia, czy wzór ma „i”: ${[...new Set(napisy)].join(', ')}`:''));
