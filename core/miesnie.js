/* Partie: jedna wspólna mapa ćwiczenie -> partia główna i pomocnicze, serie na partię w ostatnich 7 dniach i jedno zdanie, gdy coś leży. Bez DOM. Test: tests/partie.js.
   Seria robocza to 1 dla partii głównej i 0,5 dla pomocniczej, bez rozgrzewki i cardio. Rozgrzewka: seria przed najcięższą, z ciężarem poniżej ROZ tego najcięższego
   (przy podciąganiu i dipach nie, bo tam ciężar to samo dociążenie). Nazwa, której mapa nie zna, po cichu się nie liczy. Celów typu „10–20 serii” tu nie ma i ma nie być. */
import {num,nz,pd,shift,today} from './util.js?v=1.68.0';
import {S} from './state.js?v=1.68.0';
import {ktore} from './nazwa-cw.js?v=1.68.0';
export const PARTIE=[['klatka','Klatka','K'],['plecy','Plecy','P'],['barki','Barki','B'],['biceps','Biceps','R'],['triceps','Triceps','R'],['czworki','Przód ud','N'],['dwojki','Tył ud','N'],['posladki','Pośladki','N'],['lydki','Łydki','N'],['brzuch','Brzuch','Z']]; // [klucz, nazwa, przycisk nad listą ćwiczeń]
/* [wzorzec na nazwie bez ogonków, partia główna, pomocnicze]; pierwszy pasujący wiersz wygrywa, więc wyjątki stoją wyżej. '' = wiadomo, co to, ale nie ma takiej partii (przywodziciele). */
const TAB=[
  [/^(basen|bieg|bieznia|rower|orbitrek|spacer|wioslarz|ergometr|skakank|schody)/,null],
  [/plank|^desk[aei]|allah|brzusz|\bspiecia|crunch|russian|twist|pallof|shoulder tap|dead ?bug|hollow|mountain|nozyc|kolko|ab ?wheel|rollout|skrety tulow|scyzor|przyciaganie kolan|toes to bar|landmine 180|(unoszenie|wznosy|podnoszenie) (nog|kolan)|sit.?up/,'brzuch'],
  [/wspiecia|lydk|calf/,'lydki'],[/przywodz/,'','','N'],[/odwodzenie (nog|ud|bioder)/,'posladki'],
  [/(uginanie|zginanie) nog|nordic|leg curl/,'dwojki'],[/prostowanie nog|leg ext/,'czworki'],
  [/hip thrust|mostek|odrzut nogi|glute|unoszenie bioder/,'posladki','dwojki'],[/swing/,'posladki','dwojki plecy'],
  [/rack pull/,'plecy','posladki dwojki'],[/martwy.*(sumo|trap)/,'posladki','czworki dwojki plecy'],[/martwy|rdl|rumun|dzien dobry|good ?morning/,'dwojki','posladki plecy'],[/prostowanie (grzbietu|tulowia)|superman|wyprosty tulowia/,'plecy','posladki dwojki'],
  [/przysiad|suwnic|bulgar|wykrok|zakrok|wejscia na|squat|lunge|leg press|step.?up|hack|wyciskanie nog|wypychanie nog/,'czworki','posladki'],
  [/do brody|wzdluz tulowia/,'barki','plecy'],[/face ?pull|odwrotne|tyl(u|n\S*)? (bark|akton)/,'barki','plecy'],[/szrug|kaptur|shrug/,'plecy'],[/przenoszenie|pull ?over/,'klatka','plecy'],[/narciarz/,'plecy'],
  [/podciag|sciagan|wioslowan|drazek|pull.?up|chin.?up|pulldown|\brow\b/,'plecy','biceps'],
  [/wznosy|unoszenie (ramion|hantli)|rotacj|lateral/,'barki'],
  [/francus|^prostowanie (ramion|ramienia|przedram)|triceps|kickback|skull|odrzut ram/,'triceps'],[/pompki (tylem|diament)|wyciskanie.* wasko/,'triceps','klatka barki'],
  [/^(front|side) raise|strict press/,'barki'],[/back ?extension/,'plecy','posladki dwojki'],[/knee raise/,'brzuch'],[/press ?down/,'triceps'],[/reverse pec/,'barki','plecy'], // nazwy z Hevy i Strong, których wzorce wyżej nie łapią; całej mapy nazw (cwiczenia-en.js) przy otwarciu nie wczytujemy
  [/^uginanie|modlitewnik|mlotk|spider|biceps|curl/,'biceps'],
  [/zolniersk|\bohp\b|nad glowe|arnold|landmine|javelin|push ?press|karku|na barki|(hantli|sztangi) (siedzac|stojac)|shoulder press/,'barki','triceps'],
  [/rozpietki|motyl|butterfly|krzyzowan|\bfly\b/,'klatka'],[/porecz|\bdip/,'klatka','triceps barki','KR'],[/wyciskanie|pompki|lawk|\blawa|bench|push.?up/,'klatka','triceps barki'],
];
const szuk=k=>TAB.find(x=>x[0].test(k)),pam=new Map;
export function partie(nazwa){ // {g: partia główna, p: [pomocnicze], k: przycisk nad listą} albo null
  const k=nz(nazwa).trim();if(pam.has(k))return pam.get(k);
  let x=szuk(k);if(!x){const o=ktore(k);if(o&&o.n&&o.sure)x=szuk(nz(o.n))} // potoczne „siady”
  const o=!x||x[1]===null?null:{g:x[1],p:x[2]?x[2].split(' ').filter(Boolean):[],k:x[3]||(PARTIE.find(q=>q[0]===x[1])||[])[2]};if(pam.size>999)pam.clear();pam.set(k,o);return o}
/* Kod do list i superserii: przyciski nad listą, w których ćwiczenie stoi (pierwsza litera to główny), i g albo p, czyli pchanie i ciągnięcie */
export const kod=n=>{const m=partie(n);if(!m)return'';const p=m.g==='plecy'||m.g==='biceps'||m.g==='barki'&&m.p.includes('plecy');return m.k+(/[NZ]/.test(m.k)?'':p?'p':'g')};

/* ---------- serie ---------- */
const ROZ=.75,DOC=/podciag|porecz|dip/;
export function robocze(e){ // ile serii roboczych ma ćwiczenie w treningu
  const W=[];let mx=0,i=-1,n=0;for(const s of e.sets||[])if(s.done!==false&&num(s.r)>0){const w=num(s.w);if(w>mx||i<0&&w===mx){mx=w;i=W.length}W.push(w)}
  if(DOC.test(nz(e.name)))return W.length;for(let j=0;j<W.length;j++)if(j>=i||W[j]>=mx*ROZ)n++;return n}
export function serie(w){ // {klucz partii: serie} w jednym treningu
  const o={};if(w.kind||!w.ex)return o;for(const e of w.ex){const m=partie(e.name),n=m&&robocze(e);if(!n)continue;if(m.g)o[m.g]=(o[m.g]||0)+n;for(const p of m.p)o[p]=(o[p]||0)+n/2}return o}
const silowe=do_=>Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date<=do_);
/* Ostatnie 7 dni (dziś to siódmy) i zwykła liczba: średnia z 4 wcześniejszych tygodni. Kto trenuje krócej, ma średnią z tylu pełnych tygodni, ile jest od pierwszego treningu,
   ale najmniej z dwóch; inaczej zw to null. [{k, n: nazwa, ile, zw}], tylko partie, które były tu robione. */
export function tydzien(dz=today()){
  const W=silowe(dz);if(!W.length)return[];const od=shift(dz,-6),p1=W.reduce((a,w)=>w.date<a?w.date:a,dz),tyg=Math.max(0,Math.min(4,Math.floor(Math.round((pd(od)-pd(p1))/864e5)/7))),st=shift(od,-7*tyg),T={},P={};
  for(const w of W)if(w.date>=st){const s=serie(w),c=w.date>=od?T:P;for(const k in s)c[k]=(c[k]||0)+s[k]}
  return PARTIE.map(([k,n])=>({k,n,ile:T[k]||0,zw:tyg>1?(P[k]||0)/tyg:null})).filter(x=>x.ile>0||x.zw>0)}

/* ---------- co leży ----------
   Dzień z partią to dzień z co najmniej jedną serią (dwie pomocnicze to też jedna). Regularna: co najmniej 5 takich dni w 10 tygodni przed ostatnim razem włącznie. Zwykle: mediana przerw.
   Leży: co najmniej 1,75 raza dłużej niż zwykle i co najmniej 3 dni dłużej, najwyżej 4 tygodnie, a w tym czasie były co najmniej 2 inne treningi (po urlopie leży wszystko, więc nic się nie mówi).
   Tydzień i dłużej bez żadnego treningu (a przy rzadkim trenowaniu 1,5 zwykłej przerwy) odejmuje się, bo wtedy czekało wszystko.
   O jednej przerwie mówi się raz: jeśli już poprzedni trening miał powód, ten milczy. */
export const LEZY={dni:70,razy:5,krotnie:1.75,wiecej:3,max:28,inne:2,wolne:7};
const dni=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
function lezace(W,dz,serie){const D={},o=[],od=shift(dz,-LEZY.dni-LEZY.max),A=[...new Set(W.map(w=>w.date))].filter(d=>d<=dz);
  for(const w of W)if(w.date<=dz&&w.date>=od){const s=serie(w);for(const k in s)if(s[k]>=1)(D[k]??=new Set).add(w.date)}
  for(const[k,n]of PARTIE){const all=[...(D[k]||[])].sort(),ost=all[all.length-1],L=all.filter(d=>d>=shift(ost,-LEZY.dni));if(L.length<LEZY.razy)continue;
    const p=L.slice(1).map((d,i)=>dni(L[i],d)).sort((a,b)=>a-b),zw=p[p.length>>1],ile=dni(ost,dz);
    const T=[ost,...A.filter(d=>d>ost)],bez=T.slice(1).map((d,i)=>dni(T[i],d)).filter(g=>g>=LEZY.wolne&&g>=zw*1.5).reduce((a,g)=>a+g,0),l=ile-bez; // dni przerwy od wszystkiego nie są zaległością tej jednej partii
    if(zw>1&&l>=zw*LEZY.krotnie&&l>=zw+LEZY.wiecej&&ile<=LEZY.max&&T.length>LEZY.inne)o.push({k,n,ile,zw})}
  return o.sort((a,b)=>b.ile/b.zw-a.ile/a.zw)}
export function lezy(w){ // {n: nazwa, ile: dni temu, zw: zwykle co tyle dni} po treningu w albo null
  const W=silowe(w.date),pop=[...new Set(W.map(x=>x.date))].filter(d=>d<w.date).sort().pop(),M=new Map,ser=x=>{let s=M.get(x);if(!s)M.set(x,s=serie(x));return s},byly=new Set(pop?lezace(W,pop,ser).map(x=>x.k):[]);
  return lezace(W,w.date,ser).find(x=>!byly.has(x.k))||null}
