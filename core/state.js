/* Rdzeń: stan danych S (dni, produkty, plany, treningi, ulubione, ustawienia) i proste odczyty. S zmienia się przez adopt albo setS;
   inne moduły dostają S jako żywe powiązanie, więc zawsze widzą aktualny stan. Bez DOM. */
import {wJezyku} from './jezyk.js?v=1.54.0';
import {dk} from './util.js?v=1.54.0';
export const MEALS=['Śniadanie','Obiad','Kolacja','Przekąski'];
export const DEF={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1};
// Cele 0 = bez celu (od 1.17.0): nowa osoba bez profilu i bez własnego celu widzi tylko zjedzone kcal i białko.
// Zapisane wcześniej cele (także dawne domyślne 2500/160/80/280) zostają, bo adopt bierze settings z zapisu.
// bought: „Kupione ostatnio” z paragonu (bez ilości), par: poprawki z ekranu sprawdzenia paragonu (core/paragon.js), lista: lista zakupów (core/zakupy.js)
export const KINDS=['days','foods','routines','workouts','favs','bought','par','lista'];
export const blank=()=>({settings:{...DEF},...Object.fromEntries(KINDS.map(k=>[k,{}])),savedAt:0}); // pusty stan
export let S=blank();
export const setS=v=>{S=v}; // nowy stan (np. po „Usuń wszystkie dane”)
// Niepełny wpis (kopia poprawiana ręcznie albo z innego programu) dostaje brakujące listy, nazwę i datę, a coś, co w ogóle nie jest wpisem, znika.
// Bez tego jeden zły wpis zatrzymuje rysowanie ekranu i nie widać też wszystkich dobrych. Dobrych wpisów nie zmienia.
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),list=x=>Array.isArray(x)?x.filter(isO):[],isD=k=>/^\d{4}-\d\d-\d\d$/.test(k);
const NAMED=new Set(['foods','routines','workouts','favs']); // bought i par mają inny kształt, core/paragon.js sam pomija niepełne
const named=l=>{for(const x of l)if(typeof x.name!=='string')x.name=typeof x.name==='number'?String(x.name):'Bez nazwy';return l};
export function fixS(s=S){
  for(const k of KINDS){if(!isO(s[k]))s[k]={};for(const id of Object.keys(s[k]))if(!isO(s[k][id])||k==='days'&&!isD(id))delete s[k][id];if(NAMED.has(k))named(Object.values(s[k]))}
  for(const d of Object.values(s.days))d.items=named(list(d.items));
  for(const x of[...Object.values(s.routines),...Object.values(s.workouts)])x.ex=named(list(x.ex));
  for(const[id,w]of Object.entries(s.workouts)){if(w.nie)w.nie=named(list(w.nie));for(const e of[...w.ex,...w.nie||[]])e.sets=list(e.sets);if(!isD(w.date)){if(w.start>0)w.date=dk(new Date(w.start));else delete s.workouts[id]}}}
export function adopt(o){if(!o||typeof o!=='object')return false;o=wJezyku(o);S={...S,...o};S.settings={...DEF,...(o.settings||{})};
  delete S.settings.promo; // przełącznik cen z gazetek z wersji do 1.47.0
  fixS();return true}
export const day=(k,make)=>S.days[k]||(make?(S.days[k]={id:k,items:[]}):{items:[]});
/* Czy o tej godzinie pora na kolację. O 17 zwykle jeszcze obiad, chyba że ktoś o 17 wpisuje już raczej kolację albo obiadu nie jada (28 dni; godzinę wpisu mówi początek id z uid). */
export const naKolacje=h=>{if(h!==17)return h>17;let o=0,k=0,n=0,b=0;const t=dk(new Date()),od=dk(new Date(Date.now()-28*864e5));
  for(const[d,{items:L}]of Object.entries(S.days)){if(d>=t||d<od||!L.length)continue;n++;if(!L.some(i=>i.meal===1))b++;
    const o17=m=>L.some(i=>{const x=new Date(parseInt(String(i.id).slice(0,8),36));return i.meal===m&&x>0&&x.getHours()===17&&dk(x)===d});if(o17(1))o++;if(o17(2))k++}
  return k>o||n>2&&b*2>n};
export const tot=items=>items.reduce((a,i)=>(a.kcal+=i.kcal||0,a.p+=i.p||0,a.f+=i.f||0,a.c+=i.c||0,a),{kcal:0,p:0,f:0,c:0});
export const wsorted=()=>Object.values(S.workouts).sort((a,b)=>b.start-a.start);
export const active=()=>Object.values(S.workouts).find(w=>!w.end);
export const lastSet=w=>Math.max(0,...w.ex.flatMap(e=>e.sets.filter(s=>s.done&&s.t).map(s=>s.t))); // godzina ostatniej odhaczonej serii
