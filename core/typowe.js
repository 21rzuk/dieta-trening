/* Typowe posiłki: które zestawy ktoś najpewniej zje teraz, najpewniejszy pierwszy. Przy pustym posiłku stoją dwa, obok siebie.
   Pięć prostych sposobów zgaduje osobno: jak ostatnio, co często ostatnio, ten sam dzień tygodnia, robocze albo weekend, co zwykle szło po poprzednim posiłku.
   Każdy dostaje wagę za to, jak zgadłby ostatnie dni tej osoby, więc karta sama się uczy, czy ktoś je w kółko to samo, na zmianę, czy gotuje na dwa dni.
   Tylko historia z telefonu. Pomiar na zmyślonych jadłospisach: pierwsza karta trafia średnio w 44% dni (sam „ostatni posiłek” 25%), jedna z pięciu w 72%. */
import {nz,pd} from './util.js?v=1.44.0';
import {S} from './state.js?v=1.44.0';
const DOBA=864e5,NAUKA=14;
const norm=m=>{let s=0;for(const v of m.values())s+=v;if(s)for(const[k,v]of m)m.set(k,v/s);return m};
const licz=(H,w)=>{const m=new Map;for(const x of H){const v=w(x);if(v)m.set(x.z,(m.get(x.z)||0)+v)}return norm(m)};
const wolny=t=>t===0||t===6,sw=(a,c)=>Math.exp(-a/c);
const SPOSOBY=[
  H=>new Map([[H[H.length-1].z,1]]),
  (H,d)=>licz(H,x=>sw(d.n-x.n,14)),
  (H,d)=>licz(H,x=>x.t===d.t?sw(d.n-x.n,28):0),
  (H,d)=>licz(H,x=>wolny(x.t)===wolny(d.t)?sw(d.n-x.n,21):0),
  (H,d)=>{const o=H[H.length-1].z;return licz(H.slice(1).filter((x,i)=>H[i].z===o),x=>sw(d.n-x.n,28))}];
const dzien=k=>{const d=pd(k);return{n:Math.round(d.getTime()/DOBA),t:d.getDay()}};
export function historia(meal,k,ile=60){ // [{z: zestaw nazw, k, it, n, t}] od najstarszych; bez świątecznego stołu i wpisów bez gramów
  return Object.keys(S.days).filter(x=>x<k&&!S.days[x].stol).sort().slice(-ile).map(x=>{const it=S.days[x].items.filter(i=>i.meal===meal&&i.g>0);
    return it.length?{z:it.map(i=>nz(i.name)).sort().join('|'),k:x,it,...dzien(x)}:null}).filter(Boolean)}
export function typowe(meal,k,ile=5){ // [{k: ostatni taki dzień, it: jego skład i gramy}]
  const H=historia(meal,k),d=dzien(k),w=SPOSOBY.map(()=>0),m=new Map;if(!H.length)return[];
  for(let i=Math.max(3,H.length-NAUKA);i<H.length;i++){const G=H.slice(0,i);SPOSOBY.forEach((f,j)=>{w[j]+=Math.log(.05+.95*(f(G,H[i]).get(H[i].z)||0))})}
  const mx=Math.max(...w),dod=(q,v)=>{for(const[z,p]of q)m.set(z,(m.get(z)||0)+p*v)};
  SPOSOBY.forEach((f,j)=>dod(f(H,d),Math.exp(w[j]-mx)));dod(SPOSOBY[1](H,d),.05);
  const ost=new Map;for(const x of H)ost.set(x.z,x);
  return[...m].sort((a,b)=>b[1]-a[1]||(ost.get(a[0]).k<ost.get(b[0]).k?1:-1)).slice(0,ile).map(([z])=>({k:ost.get(z).k,it:ost.get(z).it}))}
/* „Jak zwykle”: co ktoś najczęściej je na ten posiłek, a nie co najpewniej zje teraz (to mówią karty). Zestaw liczy się od trzeciego razu; dni z tego samego rodzaju (robocze albo wolne) ważą podwójnie.
   Gdy żaden zestaw się nie powtarza, zostają rzeczy, które są w co najmniej połowie dni. [] znaczy, że jeszcze nie wiadomo. [{k, it}]: najczęstszy i ewentualnie drugi. */
export function zwykle(meal,k){const d=dzien(k),H=historia(meal,k,42).map(x=>({...x,w:sw(d.n-x.n,28)*(wolny(x.t)===wolny(d.t)?2:1)})),W=H.reduce((a,x)=>a+x.w,0),m=new Map;
  for(const x of H){const o=m.get(x.z)||{n:0,w:0};o.n++;o.w+=x.w;o.it=x.it;o.k=x.k;m.set(x.z,o)}
  const Z=[...m.values()].filter(o=>o.n>2&&o.w>W*.12).sort((a,b)=>b.w-a.w).slice(0,2);if(Z.length||H.length<4)return Z.map(({k,it})=>({k,it}));
  const R=new Map;for(const x of H)for(const n of new Set(x.it.map(i=>nz(i.name)))){const o=R.get(n)||{w:0};o.w+=x.w;o.it=x.it.filter(i=>nz(i.name)===n);R.set(n,o)}
  const it=[...R.values()].filter(o=>o.w>=W/2).sort((a,b)=>b.w-a.w).flatMap(o=>o.it);return it.length?[{k:H[H.length-1].k,it}]:[]}
export const ileInnych=(a,b)=>{const A=new Set(a.map(i=>nz(i.name))),B=new Set(b.map(i=>nz(i.name)));return Math.max([...A].filter(x=>!B.has(x)).length,[...B].filter(x=>!A.has(x)).length)}; // ile rzeczy trzeba zmienić, żeby z jednego zestawu zrobić drugi
/* Poprawka zaraz po wpisaniu zestawu it. Pary „to → tamto” biorą się z dni, które różniły się od niego jedną rzeczą; świeższe ważą więcej.
   zmiany: najwyżej ile gotowych par [{z: nazwa do zdjęcia albo '', na: rzecz z historii albo null}]. zamiast: co wpisać za rzecz o nazwie z, z porcją z ostatniego razu. */
const swiezosc=(H,k)=>{const n=dzien(k).n;return H.map(x=>[x,sw(n-x.n,30)])};
export function zmiany(meal,k,it,ile=2){const A=new Map(it.map(i=>[nz(i.name),i.name])),m=new Map;
  for(const[x,w]of swiezosc(historia(meal,k),k)){const B=new Map(x.it.map(i=>[nz(i.name),i])),d=[...B.keys()].filter(n=>!A.has(n)),u=[...A.keys()].filter(n=>!B.has(n));if(d.length>1||u.length>1||!(d.length+u.length)||!B.size||A.size<2&&u.length)continue;
    const q=(u[0]||'')+'|'+(d[0]||''),o=m.get(q)||{w:0};o.w+=w;o.z=u.length?A.get(u[0]):'';o.na=d.length?B.get(d[0]):null;m.set(q,o)}
  return[...m.values()].sort((a,b)=>b.w-a.w).slice(0,ile)}
export function zamiast(meal,k,it,z,ile=4){const A=new Set(it.map(i=>nz(i.name))),q=nz(z),m=new Map;
  for(const[x,w]of swiezosc(historia(meal,k),k)){const N=x.it.map(i=>nz(i.name)),wsp=N.filter(n=>A.has(n)&&n!==q).length,raz=N.includes(q);for(const i of x.it){const n=nz(i.name);if(A.has(n))continue;const o=m.get(n)||{w:0};o.w+=w*(raz?.2:1)*(1+wsp);o.i=i;m.set(n,o)}}
  return[...m.values()].sort((a,b)=>b.w-a.w).slice(0,ile).map(o=>o.i)}
export function srednio(meal,k,kcal,obce){ // posiłek bez produktów: tyle kalorii, a makro w takich proporcjach, w jakich ktoś zwykle je ten posiłek; obce: nieznane danie, proporcje stałe, bliskie pizzy i kebabowi
  const L=obce?[]:historia(meal,k).slice(-14).map(x=>x.it.reduce((a,i)=>{for(const q in a)a[q]+=+i[q]||0;return a},{kcal:0,p:0,f:0,c:0})).filter(x=>x.kcal>50);
  const s=q=>L.reduce((a,x)=>a+x[q],0),K=4*s('p')+9*s('f')+4*s('c'),u=(q,w,d)=>Math.round(kcal*(L.length>3&&K?s(q)/K:d/w)*10)/10;
  return{kcal,p:u('p',4,.2),f:u('f',9,.35),c:u('c',4,.45)}}
