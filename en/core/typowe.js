/* Typowe posiłki: które zestawy ktoś najpewniej zje teraz, najpewniejszy pierwszy. Karta przy pustym posiłku pokazuje je po kolei, palcem w bok.
   Pięć prostych sposobów zgaduje osobno: jak ostatnio, co często ostatnio, ten sam dzień tygodnia, robocze albo weekend, co zwykle szło po poprzednim posiłku.
   Każdy dostaje wagę za to, jak zgadłby ostatnie dni tej osoby, więc karta sama się uczy, czy ktoś je w kółko to samo, na zmianę, czy gotuje na dwa dni.
   Tylko historia z telefonu. Pomiar na zmyślonych jadłospisach: pierwsza karta trafia średnio w 44% dni (sam „ostatni posiłek” 25%), jedna z pięciu w 72%. */
import {nz,pd} from './util.js?v=1.36.0';
import {S} from './state.js?v=1.36.0';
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
