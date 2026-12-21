/* Rdzeń: stan danych S (dni, produkty, plany, treningi, ulubione, ustawienia) i proste odczyty. S zmienia się przez adopt albo setS;
   inne moduły dostają S jako żywe powiązanie, więc zawsze widzą aktualny stan. Bez DOM. */
import {wJezyku} from './jezyk.js?v=1.22.2';
export const MEALS=['Śniadanie','Obiad','Kolacja','Przekąski'];
export const DEF={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,promo:0}; // promocje z gazetek włącza się w Ustawieniach (od 1.16.0)
// Cele 0 = bez celu (od 1.17.0): nowa osoba bez profilu i bez własnego celu widzi tylko zjedzone kcal i białko.
// Zapisane wcześniej cele (także dawne domyślne 2500/160/80/280) zostają, bo adopt bierze settings z zapisu.
export let S={settings:{...DEF},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:0};
export const setS=v=>{S=v}; // nowy stan (np. po „Usuń wszystkie dane”)
export const KINDS=['days','foods','routines','workouts','favs'];
export function adopt(o){if(!o||typeof o!=='object')return false;o=wJezyku(o);S={...S,...o};S.settings={...DEF,...(o.settings||{})};
  if(o.settings&&typeof o.settings==='object'&&!('promo' in o.settings))S.settings.promo=1; // zapis sprzed 1.16.0: promocje były domyślnie włączone i tak zostają
  for(const k of KINDS)if(!S[k]||typeof S[k]!=='object')S[k]={};return true}
export const day=(k,make)=>S.days[k]||(make?(S.days[k]={id:k,items:[]}):{items:[]});
export const tot=items=>items.reduce((a,i)=>(a.kcal+=i.kcal||0,a.p+=i.p||0,a.f+=i.f||0,a.c+=i.c||0,a),{kcal:0,p:0,f:0,c:0});
export const wsorted=()=>Object.values(S.workouts).sort((a,b)=>b.start-a.start);
export const active=()=>Object.values(S.workouts).find(w=>!w.end);
export const lastSet=w=>Math.max(0,...w.ex.flatMap(e=>e.sets.filter(s=>s.done&&s.t).map(s=>s.t))); // godzina ostatniej odhaczonej serii
