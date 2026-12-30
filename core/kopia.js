/* Kopia zapasowa wchodzi do tego, co już jest w telefonie. Bez DOM. Test: tests/kopia.js. Opis: docs/zapis-danych.md
   Zasada: wczytanie niczego nie zabiera. Ten sam wpis w dwóch wersjach: wygrywa nowszy (pole u), przy remisie kopia.
   Dzień nie jest jednym wpisem, tylko listą, więc dwa telefony mogą mieć w nim różne rzeczy: śniadanie na starym, obiad na nowym. Zostaje jedno i drugie.
   Wyjątek: gdy nowszy jest dzień w telefonie i ma choć jedną rzecz wspólną z kopią, to ten sam dzień po poprawkach. Czego w nim nie ma, to ktoś usunął, więc nie wraca.
   Ustawienia: na telefonie bez wpisów decyduje kopia, choćby ktoś zdążył ustawić cel na powitanie. Gdzie indziej decydują nowsze, a z drugich dochodzi to, czego w nich nie ma. */
import {DEF,KINDS,blank,fixS} from './state.js?v=1.58.0';
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),ma=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const META=['savedAt','backupAt','nagAt','settings'],CEL=['kcal','p','f','c','prof','band','pr','propNie'],CALE=['prof','tl','np']; // CALE: jedna decyzja, a nie spis
const cel=s=>s.kcal>0||isO(s.prof)||!!s.propNie;
// sama waga to jeszcze nie wpisy: zapisuje ją „Ustaw cel kalorii”
export const pusty=S=>!Object.values(S.days).some(d=>d.items.length)&&!['workouts','routines','foods'].some(k=>Object.keys(S[k]).length);
// czy to dane z tego samego telefonu: choć jeden wspólny trening, produkt, plan albo rzecz w dniu
const wspolne=(S,o)=>['workouts','routines','foods'].some(k=>Object.keys(o[k]).some(id=>ma(S[k],id)))||Object.keys(o.days).some(k=>ma(S.days,k)&&tenSam(S.days[k],o.days[k]));
const tenSam=(a,b)=>{const I=new Set(a.items.map(i=>i.id).filter(Boolean));return b.items.some(i=>I.has(i.id))};
function dzien(a,b){const nowszaKopia=(b.u||0)>=(a.u||0);if(!nowszaKopia&&tenSam(a,b))return a;
  const[n,s]=nowszaKopia?[b,a]:[a,b],I=new Set(n.items.map(i=>i.id).filter(Boolean)),T=new Set(n.items.map(i=>JSON.stringify(i))),
    x=s.items.filter(i=>i.id?!I.has(i.id):!T.has(JSON.stringify(i)));
  return{...s,...n,items:[...x,...n.items]}}
function ustaw(a,b,{puste,wsp}){const bw=puste||(b.u||0)>=(a.u||0);if(!bw&&wsp)return a; // ten sam telefon, a ustawienia zmienione po kopii: czego w nich nie ma, to ktoś wyłączył
  const[n,s]=bw?[b,a]:[a,b],w={...n};
  for(const k of Object.keys(s))if(!CEL.includes(k)){if(!ma(n,k))w[k]=s[k];else if(k!=='slad'&&!CALE.includes(k)&&isO(n[k])&&isO(s[k]))w[k]={...s[k],...n[k]}}
  if(!cel(n)&&cel(s))for(const k of CEL){if(ma(s,k))w[k]=s[k];else delete w[k]}
  if(isO(n.slad)&&isO(s.slad))w.slad={...s.slad,...n.slad,r:{...s.slad.r,...n.slad.r},h:{...s.slad.h,...n.slad.h},ok:[...new Set([s.slad.ok,n.slad.ok].flatMap(L=>Array.isArray(L)?L:[]))]};
  w.u=Math.max(a.u||0,b.u||0);return w}
/* „Przenieś do” zmienia dzień rzeczy, więc po obu stronach ta sama rzecz może leżeć w innym dniu. Zostaje tam, gdzie zapisano ją później, inaczej liczyłaby się dwa razy.
   Rzecz, która już po jednej stronie leży w kilku dniach, zostaje w spokoju. */
const gdzie=D=>{const M=new Map();for(const k of Object.keys(D))for(const i of D[k].items)if(i.id)M.set(i.id,M.has(i.id)&&M.get(i.id)!==k?null:k);return M};
function razDziennie(a,b,w){const A=gdzie(a),B=gdzie(b);
  for(const[id,y]of B){const x=A.get(id);if(!x||!y||x===y)continue;
    const z=(b[y].u||0)>=(a[x].u||0)?x:y,t=z===x?y:x;if(w[t].items.some(i=>i.id===id))w[z]={...w[z],items:w[z].items.filter(i=>i.id!==id)}}}
/* czy to w ogóle kopia ze Szlifu */
export const toKopia=o=>isO(o)&&KINDS.some(k=>isO(o[k]));
/* {stan, n}: nowy stan i liczba wpisów wziętych z kopii. Danego stanu nie rusza, więc błąd w połowie niczego nie psuje, a „Cofnij” ma do czego wrócić. Kopię (o) naprawia w miejscu. */
export function polacz(S,o){
  const b={...blank(),...o};b.settings=isO(o.settings)?o.settings:{};fixS(b);
  const jak={puste:pusty(S),wsp:wspolne(S,b)},w={...S};let n=0;
  for(const k of KINDS){w[k]={...S[k]};
    for(const id of Object.keys(b[k])){if(id==='__proto__')continue;const x=b[k][id],a=ma(S[k],id)?S[k][id]:null;
      if(!a){w[k][id]=x;n++}
      else if(k==='days'){const d=dzien(a,x);if(d!==a){w[k][id]=d;n++}}
      else if((x.u||0)>=(a.u||0)&&!(Array.isArray(a.ex)&&a.ex.length&&!x.ex.length)){w[k][id]=x;n++}}} // trening bez ćwiczeń to uszkodzony wpis
  razDziennie(S.days,b.days,w.days);
  for(const k of Object.keys(o))if(!KINDS.includes(k)&&!META.includes(k)&&!ma(S,k)&&k!=='__proto__')w[k]=o[k]; // coś z nowszej wersji niż ta: niech przetrwa do aktualizacji
  if(isO(o.settings))w.settings={...DEF,...ustaw(S.settings,b.settings,jak)};
  return{stan:w,n}}
