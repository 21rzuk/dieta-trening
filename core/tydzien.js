/* Rdzeń: podsumowanie tygodnia od poniedziałku (arkusz „Tydzień”). Same liczby, bez ocen. Bez DOM. */
import {S,day,tot} from './state.js?v=1.63.0';
import {dayNo,zwyczaj} from './cele.js?v=1.63.0';
import {e1,nz,num,shift,today} from './util.js?v=1.63.0';
import {short} from './foods.js?v=1.63.0';
import {gladka,wDniu,wazenia} from './trend.js?v=1.63.0';
import {label} from './plyty.js?v=1.63.0';
const kc=k=>tot(day(k).items).kcal;
/* Pełne dni tygodnia: ten sam próg co w zDni (zwyczaj w core/cele.js), liczony z 14 dni do końca tygodnia (z dłuższego okna ktoś, kto zaczął jeść mniej, miałby same „niepełne” dni). Dziś się nie liczy, dni ze „Stołu” też nie. */
export function pelne(mon){const wcz=shift(today(),-1),kon=[shift(mon,6),wcz].sort()[0];if(kon<mon)return[];
  const D=[...Array(14)].map((_,i)=>shift(kon,-i)).filter(k=>!day(k).stol),z=zwyczaj(D.map(kc));return D.filter(k=>k>=mon&&kc(k)>=z.od&&kc(k)<=z.do).sort()}
// ćwiczenia, w których w tym tygodniu padł szacowany maks większy niż kiedykolwiek wcześniej (serie dopisane z planu i bez ciężaru się nie liczą, jak w podsumowaniu treningu)
export function rekordy(mon){const nd=shift(mon,6),M=new Map;for(const w of Object.values(S.workouts)){if(!w.end||w.kind||w.date>nd)continue;for(const e of w.ex)for(const s of e.sets)if(s.done&&!s.p&&num(s.w)>0&&num(s.r)>0){
    const k=nz(e.name).trim(),x=M.get(k)||{n:e.name,t:0,b:0},f=w.date>=mon?'t':'b';x[f]=Math.max(x[f],e1(num(s.w),num(s.r)));M.set(k,x)}}
  return[...M.values()].filter(x=>x.b>0&&x.t>x.b+.01).map(x=>label(x.n))}
/* Zmiana wygładzonej wagi: od ostatniego ważenia poprzedniego tygodnia do ostatniego w tym. Potrzeba 6 ważeń z 42 dni i co najmniej 3 dni odstępu, inaczej null.
   Null też po przerwie w ważeniu, czyli po ponad tygodniu i dwa razy dłużej niż zwykle u tej osoby: jedno ważenie po świętach pokazywało „+1,2 kg bez dziennych wahań”, a to głównie woda. */
export function wagaTyg(mon){const nd=[shift(mon,6),today()].sort()[0],A=wazenia(shift(mon,-60),shift(nd,35)),W=A.filter(p=>p.k<=nd),b=W[W.length-1],a=W.filter(p=>p.k<mon).pop();
  if(!a||b.k<mon||a.k<shift(mon,-7)||b.d-a.d<3||W.filter(p=>p.d>b.d-42).length<6)return null;const P=W.filter(p=>p.d<=a.d).slice(-9),o=P.slice(1).map((p,i)=>p.d-P[i].d).sort((x,y)=>x-y);if(W[W.indexOf(a)+1].d-a.d>Math.max(7,2*(o[o.length>>1]||0)))return null;const G=gladka(A);return wDniu(G,b.d)-wDniu(G,a.d)}
// pięć produktów z największym udziałem w kaloriach (albo w białku, pole p) pełnych dni
function skad(dni,pole){const M=new Map;let all=0;for(const k of dni)for(const i of day(k).items){const v=i[pole]||0,n=short(i.name),id=nz(n).trim();if(!(v>0))continue;all+=v;const x=M.get(id)||{n,v:0};x.v+=v;M.set(id,x)}
  return[...M.values()].sort((a,b)=>b.v-a.v).slice(0,5).map(x=>({n:x.n,pr:Math.round(x.v/all*100)})).filter(x=>x.pr>0)}
const zrobione=mon=>Object.values(S.workouts).filter(w=>w.end&&w.date>=mon&&w.date<=shift(mon,6)&&w.date<=today());
function licz(mon){const D=pelne(mon),n=D.length,sr=p=>n>1?Math.round(D.reduce((a,k)=>a+tot(day(k).items)[p],0)/n):null,W=zrobione(mon),C=W.filter(w=>w.kind==='cardio'); // średnia od dwóch pełnych dni
  return{dni:n>1?D:[],kcal:sr('kcal'),p:sr('p'),tr:W.length-C.length,car:C.length,basen:C.every(w=>w.name==='Basen'),rek:rekordy(mon),waga:wagaTyg(mon)}}
export const maDane=od=>Object.keys(S.days).some(k=>k<od&&(day(k).items.length||day(k).weight))||Object.values(S.workouts).some(w=>w.end&&w.date<od); // czy przed dniem od jest co pokazać
export function tydzien(mon){const t=licz(mon),o=licz(shift(mon,-7));const dz=[...Array(7)].map((_,i)=>shift(mon,i)).filter(k=>k<=today()),je=dz.filter(k=>day(k).items.length);return{mon,t,o,je,waga:dz.some(k=>day(k).weight>0),bialko:skad(t.dni,'p'),kalorie:skad(t.dni,'kcal'),wstecz:maDane(mon),dalej:shift(mon,7)<=today()}}
