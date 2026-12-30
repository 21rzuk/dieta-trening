/* Rdzeń: „dlaczego siła stoi”. Gdy cele w głównych ćwiczeniach przestają wychodzić, zestawia ostatnie dwa tygodnie z okresem, w którym wychodziły, i oddaje najwyżej jeden fakt:
   ten, w którym różnica najbardziej przekracza swój próg. To zestawienie, a nie diagnoza: tekst nie mówi o przyczynie i nic nie radzi. Bez wyraźnej różnicy albo danych: null.
   Progi i symulacja: docs/trening.md i tests/dlaczego.js. Bez DOM. */
import {num,pd,shift} from './util.js?v=1.61.2';
import {S,tot} from './state.js?v=1.61.2';
import {MAIN,hitT,ld,work} from './trening.js?v=1.61.2';
import {sily} from './niezrobione.js?v=1.61.2';
import {MIESM} from './plyty.js?v=1.61.2';
import {WZOD,zwyczaj} from './cele.js?v=1.61.2';
const LZEJ=new Set(['lzej','poprz','przerwa','nowy']); // lżejszy trening i „ile dasz radę” nic nie mówią o tym, czy siła stoi
const dni=(a,b)=>Math.round((pd(b)-pd(a))/864e5),sr=L=>L.reduce((a,x)=>a+x,0)/L.length,war=L=>{const m=sr(L);return L.reduce((a,x)=>a+(x-m)**2,0)/Math.max(1,L.length-1)};
const okres=(od,ile)=>[...Array(ile)].map((_,i)=>shift(od,i));
export function cele(w){ // cele głównych ćwiczeń do treningu w, od najnowszych: [{n, date, ok}]
  const o=[];for(const x of Object.values(S.workouts).filter(x=>x.end&&!x.kind&&!x.imp&&x.start<=w.start).sort((a,b)=>b.start-a.start))for(const e of x.ex)if(e.tr!=null&&MAIN.test(e.name)&&!LZEJ.has(e.why)){const k=work(e);if(k)o.push({n:e.name.trim().toLowerCase(),date:x.date,id:x.id,ok:hitT(k,e,ld(e.name)||0)&&!sily(x,e.name)})}
  return o}
export function stoi(w,C=cele(w)){ // dziś coś nie wyszło i to nie jest jednorazowe: dwa ćwiczenia z ostatnich 3 tygodni albo jedno dwa razy z rzędu
  if(!C.some(c=>c.id===w.id&&!c.ok))return false;const od=shift(w.date,-21),P={};for(const c of C)if(c.date>=od)(P[c.n]=P[c.n]||[]).push(c.ok);
  const L=Object.values(P);return L.filter(l=>!l[0]).length>1||L.some(l=>l.length>1&&!l[0]&&!l[1])}
export function dobry(w,C=cele(w)){ // najbliższe wcześniejsze 4 tygodnie, w których wyszły co najmniej 3 z 4 celów (i było ich co najmniej 5): ich pierwszy dzień
  for(let i=0;i<9;i++){const od=shift(w.date,-42-7*i),L=C.filter(c=>c.date>=od&&c.date<shift(od,28));if(L.length>4&&L.filter(c=>c.ok).length>=.75*L.length)return od}return''}
export function blokada(pr,waga,rok){ // jak w core/cele.js: ciąża, poniżej 18 lat, BMI poniżej 18,5 (bez wzrostu: waga, przy której Szlif o niego pyta): ani słowa o jedzeniu i wadze
  pr=pr||{};return!!(pr.preg||pr.by&&rok-pr.by<19||waga>0&&(pr.h>0?waga/(pr.h/100)**2<18.5:waga<(WZOD[pr.sex]||WZOD.K)))}
function pelne(D){ // pełne dni według zwyczaj() z core/cele.js; dni ze „Stołu” są szacowane, więc odpadają
  const L=D.map(k=>S.days[k]).filter(d=>d&&!d.stol&&d.items.length).map(d=>tot(d.items)),z=zwyczaj(L.map(x=>x.kcal));return L.filter(x=>x.kcal>=z.od&&x.kcal<=z.do)}
function tempo(D){ // kg na tydzień z linii przez pomiary i jej błąd; null przy mniej niż 6 pomiarach albo gdy obejmują mniej niż 2 tygodnie
  const P=D.map((k,i)=>[i,num((S.days[k]||{}).weight)]).filter(p=>p[1]>0),n=P.length;if(n<6||P[n-1][0]-P[0][0]<13)return null;
  const mx=sr(P.map(p=>p[0])),my=sr(P.map(p=>p[1])),sx=P.reduce((a,p)=>a+(p[0]-mx)**2,0),b=P.reduce((a,p)=>a+(p[0]-mx)*(p[1]-my),0)/sx,e=P.reduce((a,p)=>a+(p[1]-my-b*(p[0]-mx))**2,0)/(n-2);return{t:b*7,se:Math.sqrt(e/sx)*7,w:my}}
/* Progi: różnica musi być duża dla człowieka (400 kcal i 15%, 25 g białka i 20%, 0,7 kg na tydzień, o 2 treningi i 60% mniej, 10 dni i trzy razy dłużej niż zwykle)
   i większa niż zwykły rozrzut dni tej osoby (se, seW: tyle błędów standardowych; waga ma więcej, bo woda trzyma się kilka dni i zaniża błąd). */
export const PROG={kcal:400,kcalU:.15,bialko:25,bialkoU:.2,se:3.5,waga:.7,seW:5,tren:.6,trenN:2,przerwa:10,przerwaR:3};
export function fakty(w,od,P=PROG){ // wszystkie wyraźne różnice: [{k, ile, bylo, m}], m: ile razy ponad próg
  const T=okres(shift(w.date,-14),14),G=okres(od,28),o=[],dod=(k,ile,bylo,m)=>{if(m>=1)o.push({k,ile,bylo,m})},waga=Object.keys(S.days).filter(k=>k<=w.date&&num(S.days[k].weight)>0).sort().pop();
  if(!blokada((S.settings||{}).prof,waga?num(S.days[waga].weight):0,+w.date.slice(0,4))){
    const a=pelne(T),b=pelne(G);if(a.length>=8&&b.length>=14)for(const[k,f,p,u]of[['kcal',x=>x.kcal,P.kcal,P.kcalU],['bialko',x=>x.p,P.bialko,P.bialkoU]]){const A=a.map(f),B=b.map(f),d=sr(B)-sr(A);
      dod(k,d,sr(B),Math.min(d/Math.max(p,u*sr(B)),d/(P.se*Math.sqrt(war(A)/A.length+war(B)/B.length)||1)))}
    const x=tempo(okres(shift(w.date,-21),22)),y=tempo(G);if(x&&y){const d=y.t-x.t;dod('waga',-x.t,-y.t,Math.min(-x.t/P.waga,d/P.waga,d/(P.seW*Math.hypot(x.se,y.se)||1)))}}
  const ws=Object.values(S.workouts).filter(x=>x.end&&!x.kind&&x.start<=w.start).map(x=>x.date),D=[...new Set(ws)].sort(),n=D.filter(d=>d>=T[0]&&d<w.date).length,g=D.filter(d=>d>=od&&d<shift(od,28)).length/2;
  if(g-n>=P.trenN)dod('treningi',n,g,(g-n)/(P.tren*g));
  const pz=(a,b)=>D.map((d,i)=>[d,i?dni(D[i-1],d):0]).filter(([d])=>d>=a&&d<=b).map(x=>x[1]),X=Math.max(0,...pz(T[0],w.date)),Y=Math.max(0,...pz(shift(od,1),shift(od,27)));
  if(Y>0)dod('przerwa',X,Y,Math.min(X/P.przerwa,X/(P.przerwaR*Y)));
  return o.sort((a,b)=>b.m-a.m)}
const zaokr=(x,k)=>Math.round(x/k)*k,lp=x=>String(Math.round(x*10)/10).replace('.',','),tr=n=>n===1?'1 trening':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?n+' treningi':n+' treningów';
const mies=(od,d)=>{const m=x=>pd(x).getMonth(),s=m(shift(od,14));return MIESM[s===m(d)?m(od):s]}; // dobry okres nazywa miesiąc, w którym wypada jego środek, a gdy to bieżący miesiąc, ten, w którym się zaczął
const jedz=(ile,j,od,d)=>`Z Diety: od dwóch tygodni jesz ok. ${ile}\u00a0${j} dziennie mniej niż ${mies(od,d)}, gdy cele wychodziły.`;
export const zdanie=(f,od,d)=>f.k==='kcal'?jedz(zaokr(f.ile,50),'kcal',od,d)+' Przy chudnięciu tak bywa.':f.k==='bialko'?jedz(zaokr(f.ile,5),'g białka',od,d):
  f.k==='waga'?`Od trzech tygodni waga spada ok. ${lp(f.ile)}\u00a0kg tygodniowo. Gdy siła rosła, ${f.bylo>=.15?`spadała ok. ${lp(f.bylo)}\u00a0kg`:f.bylo<=-.15?'rosła':'stała w miejscu'}.`:
  f.k==='treningi'?`W ostatnich dwóch tygodniach ${f.ile?tr(f.ile):'ani jednego treningu'} przed dzisiejszym. Gdy siła rosła, było ok. ${Math.round(f.bylo)}.`:`Ostatnio między treningami minęło ${f.ile}\u00a0dni. Gdy siła rosła, najwyżej ${f.bylo}.`;
/* Zdania o jedzeniu, białku i wadze są schowane: na dwóch próbach (29 gru 2026) 8 z 9 osób (modeli) czytało je jako „jedz więcej”, co na redukcji jest złą podpowiedzią. Liczenie zostaje, włącza je dopisanie 'kcal', 'bialko', 'waga'. */
export const POKAZ=new Set(['treningi','przerwa']);
export function dlaczego(w){const C=cele(w);if(!stoi(w,C))return'';const od=dobry(w,C),f=od&&fakty(w,od).find(x=>POKAZ.has(x.k));return f?zdanie(f,od,w.date):''} // jedno zdanie albo pusty tekst
