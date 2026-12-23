/* Rdzeń: produkt, którego nie ma w bazie, zgadnięty z podobnych nazw. Człowiek podaje nazwę i najwyżej kalorie, a białko, tłuszcz, węglowodany
   i porcję bierzemy z sąsiadów, więc przy własnym produkcie nie trzeba przepisywać całej tabeli z etykiety.
   zgadnij(nazwa, lista, kcal): {kcal, p, f, c: na 100 g, g: porcja, ile: ilu sąsiadów, pewne: czy sąsiedzi są zgodni co do kalorii}. Gdy nic nie jest podobne:
   ile 0, kalorie takie, jakie podał człowiek (albo 0), a makro w proporcjach zwykłego jedzenia.
   dopelnij(z, znane): to samo po poprawkach człowieka. Jego liczby zostają, reszta dopasowuje się do nich tak, żeby makro zgadzało się z kaloriami.
   Pomiar na produktach ze sklepów, każdy udaje nieznany (tools/zgadnij-pomiar.mjs): z samej nazwy połowa trafia w kalorie co do 10%, a gdy w bazie nie ma nic
   o prawie tej samej nazwie, co do 19%. Z nazwą i kaloriami połowa trafia w białko co do 1–1,5 g na 100 g.
   Bez DOM. Test: tests/zgadnij.js. */
import {nz,r,r1} from './util.js?v=1.43.0';
import {regula} from './miary.js?v=1.43.0';

const STOP=new Set('bez dla ze do na od po pod przy oraz lub smak smaku smakiem dodatkiem nowy nowa nowe domowy domowa domowe babci mamy taty moj moja moje cioci pyszny pyszna maly mala duzy duza sztuk porcja opakowanie'.split(' '));
const rdz=w=>w.length>6?w.slice(0,w.length>8?6:5):w.length>4?w.slice(0,w.length-1):w; // bez końcówki: „pomidorowa” i „pomidorowy” to jedno słowo
const slowa=n=>[...new Set((n.replace(/\([^)]*\)/g,' ').match(/[a-z]{3,}/g)||[]).filter(w=>!STOP.has(w)).map(rdz))];
let I=null,zrodlo=null;
function indeks(L){ // słowo → numery produktów; liczy się raz, przy pierwszym zgadywaniu
  if(I&&zrodlo===L)return I;const inv=new Map,W=L.map(f=>slowa(f.n||nz(f.name)));W.forEach((ws,i)=>ws.forEach(w=>{const a=inv.get(w);a?a.push(i):inv.set(w,[i])}));zrodlo=L;return I={inv,W}}
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
export function podobne(nazwa,L,ile=9,pomin){ // najbliższe nazwy; rzeczownik z początku nazwy waży więcej niż smak
  const{inv,W}=indeks(L),S=new Map;slowa(nz(nazwa)).forEach((w,j)=>{const a=inv.get(w);if(!a)return;const g=Math.log(L.length/(1+a.length))*(j?1:1.6);for(const i of a)S.set(i,(S.get(i)||0)+g)});
  return[...S].filter(([i])=>i!==pomin&&(pomin==null||L[i].name!==L[pomin].name)&&L[i].kcal>0).map(([i,g])=>[i,g/(1+.08*W[i].length)]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,ile).map(([i])=>L[i])}
const KC=[4,9,4],ZWYKLE=[.2,.32,.48]; // kcal w gramie białka, tłuszczu, węglowodanów; ich udział w kaloriach, gdy nie ma do czego porównać
export function zgadnij(nazwa,L,kcal=0,pomin){
  const B=podobne(nazwa,L,9,pomin),brak=B.length<3,K=B.map(f=>f.kcal),mk=brak?0:med(K),k=kcal>0?kcal:mk;
  const E=B.map(f=>{const e=[4*f.p,9*f.f,4*f.c],s=e[0]+e[1]+e[2]||1;return e.map(x=>x/s)}),u=brak?ZWYKLE:KC.map((_,i)=>med(E.map(e=>e[i]))),s=u[0]+u[1]+u[2]||1; // udziały w kaloriach, nie gramy: sąsiad może być chudszy albo tłustszy
  const[p,f,c]=u.map((x,i)=>r1(x/s*k/KC[i]));
  return{kcal:r(k),p,f,c,g:regula(nazwa,k||null).g,ile:brak?0:B.length,pewne:!brak&&K.filter(x=>Math.abs(x-mk)<=.25*mk).length>=7}}
export function dopelnij(z,zn){ // zn: {kcal, p, f, c} wpisane przez człowieka, null albo brak = jeszcze nie
  const M=['p','f','c'],wie=k=>zn[k]!=null,o={kcal:wie('kcal')?zn.kcal:z.kcal};for(const k of M)o[k]=wie(k)?zn[k]:z[k];
  if(M.some(wie)&&!wie('kcal')){o.kcal=r(M.reduce((a,k,i)=>a+o[k]*KC[i],0));return o} // poprawione makro przelicza kalorie
  if(wie('kcal')){const R=M.filter(k=>!wie(k)),kc=k=>KC[M.indexOf(k)],zost=Math.max(0,zn.kcal-M.reduce((a,k,i)=>a+(wie(k)?zn[k]*KC[i]:0),0)),w=R.map(k=>z.kcal>0?z[k]*kc(k):ZWYKLE[M.indexOf(k)]),s=w.reduce((a,b)=>a+b,0);
    R.forEach((k,i)=>o[k]=r1((s>0?w[i]/s:1/R.length)*zost/kc(k)))}
  return o}
