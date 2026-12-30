/* Reguły, które Szlif odkrywa sam: „w dzień treningu pijesz shake'a”, „w dni bez treningu nie”. Bez DOM i bez sieci.
   Warunek to coś, co telefon wie bez pytania (trening, weekend, płatność w danym miejscu), a skutek to rzecz, której telefon nie widzi, bo jest z domowej szafki.
   Reguła powstaje dopiero, gdy rzecz była w co najmniej 80% dni z warunkiem (i w co najmniej 5 takich dniach), a w pozostałych najwyżej w 25%. Rzecz jedzona codziennie to nie reguła: podsuwa ją karta posiłku.
   Reguła zawsze jest propozycją do stuknięcia, a nie wpisem. */
import {nz,pd,shift} from './util.js?v=1.60.0';
const MIN=5,TAK=.8,INNE=.25,OKNO=56;
export const warunki=(k,{trening,miejsca={}})=>{const W=[],d=pd(k).getDay();if(trening(k))W.push(['trening','W dzień treningu']);if(d===0||d===6)W.push(['weekend','W weekend']);for(const m of miejsca[k]||[])W.push(['m:'+m.kl,'Gdy płacisz w: '+m.nazwa]);return W};
/* reguly(dziś, dni, ctx): [{w: klucz, opis, it: rzecz z ostatniego razu, m, tak, z}] dla warunków spełnionych dziś, bez rzeczy już wpisanych; najpewniejsze pierwsze, najwyżej dwie. */
export function reguly(dzis,dni,ctx){const D=[];for(let i=1;i<=OKNO;i++){const k=shift(dzis,-i),d=dni[k];if(d&&d.items.length&&!d.stol)D.push({k,it:d.items,w:new Set(warunki(k,ctx).map(x=>x[0]))})}
  const mam=new Set(((dni[dzis]||{}).items||[]).map(i=>nz(i.name))),O=[];
  for(const[w,opis]of warunki(dzis,ctx)){const A=D.filter(d=>d.w.has(w)),B=D.filter(d=>!d.w.has(w));if(A.length<MIN||B.length<MIN)continue;
    const N=new Map;for(const d of A)for(const n of new Set(d.it.map(i=>nz(i.name))))N.set(n,(N.get(n)||0)+1);
    for(const[n,tak]of N){if(tak<MIN||tak/A.length<TAK||mam.has(n))continue;if(B.filter(d=>d.it.some(i=>nz(i.name)===n)).length/B.length>INNE)continue;
      const it=A.find(d=>d.it.some(i=>nz(i.name)===n)).it.find(i=>nz(i.name)===n);if(!O.some(o=>nz(o.it.name)===n))O.push({w,opis,it,m:it.meal,tak,z:A.length})}}
  return O.sort((a,b)=>b.tak/b.z-a.tak/a.z||b.tak-a.tak).slice(0,2)}
