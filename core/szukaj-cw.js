/* Szukanie ćwiczenia po nazwie: wybacza literówkę i odmianę, zna potoczne nazwy („ława”, „rdl”, „goblet”) i partie („tył barku”, „dwójki”). Bez DOM. Test: tests/cwiczenia.js.
   Zwykłe słowa pasują początkiem do nazwy albo do słów z SLOWA; potoczną nazwę czyta ktore() z „Nowego planu”, literówkę near() z szukania produktów. */
import {nz} from './util.js?v=1.60.0';
import {typoAlts,vocab} from './foods.js?v=1.60.0';
import {ktore} from './nazwa-cw.js?v=1.60.0';
import {partie} from './miesnie.js?v=1.60.0';
const PART={klatka:'klatka klata',plecy:'plecy grzbiet',barki:'barki ramiona',biceps:'biceps rece',triceps:'triceps rece',czworki:'nogi uda czworki przod',dwojki:'nogi uda dwojki tyl',posladki:'nogi posladki tylek',lydki:'nogi lydki',brzuch:'brzuch core abs'};
const SLOWA=[[/^(?!uginanie|wioslow|brzusz).*(lawce|lawk)/,'lawa lawka'],[/^wyciskanie sztangi na lawce/,'lezac plaska bench'],[/porecz/,'dipy'],[/face pull|odwrotne/,'tyl barku'],[/martwy/,'mc'],[/rumunsk/,'rdl'],[/przysiad/,'siady'],[/szrugs/,'kaptury'],[/zolniersk/,'wojskowe nad glowe'],[/^wyciskanie (hantli|sztangi) siedzac/,'nad glowe'],[/drazku|podciag/,'drazek'],[/wioslow/,'wioslo'],[/przywodz/,'nogi uda przywodziciele'],[/odwodz/,'odwodziciele'],[/suwnic/,'leg press'],[/allahy/,'spiecia wyciag'],[/bram|wyciag/,'linki'],[/smith/,'suwnica smitha']];
const pam=new Map,slowa=n=>{let x=pam.get(n);if(!x){const k=nz(n),m=partie(n);x=(k+' '+(m&&PART[m.g]||'')+' '+SLOWA.filter(q=>q[0].test(k)).map(q=>q[1]).join(' ')).split(/[^a-z0-9]+/).filter(Boolean);pam.set(n,x)}return x};
export function szukajCw(tekst,nazwy,robione=0){ // nazwy: najpierw robione (tyle z początku listy), dalej biblioteka; zwraca pasujące w dobrej kolejności
  const W=nz(tekst).split(/[^a-z0-9]+/).filter(w=>w&&!/^(na|z|ze|w|do|i)$/.test(w));if(!W.length)return nazwy;
  const pas=F=>{const L=nazwy.filter(n=>{const s=slowa(n);return F.every(f=>f.some(w=>s.some(v=>v.startsWith(w))))}),od=n=>F[0].some(w=>nz(n).startsWith(w))?0:1;return L.sort((a,b)=>od(a)-od(b))}, // najpierw nazwy, które się tak zaczynają
    kt=t=>{const o=ktore(t),w=n=>n&&nazwy.find(m=>nz(m)===nz(n));return o?{p:o.sure?w(o.n):null,r:[...(o.sure?[]:[o.n]),...o.alt].map(w).filter(Boolean)}:{p:null,r:[]}},
    zloz=(L,k)=>{const H=new Set(nazwy.slice(0,robione)),O=[...(k.p&&H.has(k.p)?[k.p]:[]),...L.filter(n=>H.has(n)),...(k.p?[k.p]:[]),...L,...k.r];return[...new Set(O)]};
  const odm=w=>w.length>4?[w,w.slice(0,Math.max(4,w.length-(w.length>7?3:w.length>5?2:1)))]:[w]; // „przysiady”, „hantlami”
  let O=pas(W.map(w=>[w]));if(!O.length)O=pas(W.map(odm));O=zloz(O,kt(nz(tekst).trim()));if(O.length)return O;
  const V=vocab(nazwy.map(n=>slowa(n).join(' '))),F=W.map(w=>nazwy.some(n=>slowa(n).some(v=>v.startsWith(w)))?[w]:[...typoAlts(w,V),...odm(w)]);
  return zloz(pas(F),kt(F.map(f=>f[0]).join(' ')))}
