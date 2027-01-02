/* Rdzeń: prawdziwa waga (wygładzona) i tempo jej zmiany. Bez DOM.
   P: ważenia [{d: numer dnia (dayNo w core/cele.js), w: kg}] od najstarszego. Liczby z symulacji są w tests/trend.js i docs/dieta.md. */
import {S,tot} from './state.js?v=1.68.0';
import {WZOD,bmrOf,dayNo,fromProf,plan,review} from './cele.js?v=1.68.0';
import {shift,today} from './util.js?v=1.68.0';
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
// prosta przez punkty [{x, y, w}] odporna na pojedynczy skok (wagi Hubera). L ciągnie nachylenie do zera, gdy punktów jest za mało, żeby je znać
function prosta(Q,L=0){let R=Q.map(q=>q.w),a=0,b=0,sw=0,sx=0,mx=0;
  for(let i=0;i<6;i++){sw=R.reduce((s,x)=>s+x,0);mx=Q.reduce((s,q,j)=>s+R[j]*q.x,0)/sw;const my=Q.reduce((s,q,j)=>s+R[j]*q.y,0)/sw;sx=Q.reduce((s,q,j)=>s+R[j]*(q.x-mx)**2,0);
    b=sx+L?Q.reduce((s,q,j)=>s+R[j]*(q.x-mx)*(q.y-my),0)/(sx+L):0;a=my-b*mx;
    const e=Q.map(q=>Math.abs(q.y-a-b*q.x)),c=1.5*Math.max(.25,1.48*med(e));R=Q.map((q,j)=>q.w*Math.min(1,c/(e[j]||1e-9)))}
  return{a,b,sx,sw,R}}
/* Wygładzona waga w dniu każdego ważenia: prosta przez sąsiednie ważenia, bliższe w czasie liczą się mocniej. Zasięg to 14 dni w każdą stronę,
   a przy rzadkim ważeniu tyle, żeby objąć 7 najbliższych (najwyżej 35 dni). Przez dziurę w ważeniach idzie prosta, nic się nie zmyśla. */
export function gladka(P){return P.map(({d})=>{const o=P.map(p=>Math.abs(p.d-d)).sort((x,y)=>x-y),h=Math.min(35,Math.max(14,(o[6]??o[o.length-1])+1));
  const Q=P.filter(p=>Math.abs(p.d-d)<h).map(p=>({x:p.d-d,y:p.w,w:(1-(Math.abs(p.d-d)/h)**3)**3}));return{d,w:prosta(Q,40).a}})}
// wygładzona waga w dowolnym dniu; null poza okresem ważeń
export function wDniu(G,d){const i=G.findIndex(p=>p.d>=d);if(i<0)return null;const b=G[i],a=G[i-1];return b.d===d?b.w:a?a.w+(b.w-a.w)*(d-a.d)/(b.d-a.d):null}
/* Tempo w kg na tydzień z ostatnich 28 dni, a gdy z nich jeszcze nic nie wiadomo (rzadkie ważenie, wolna zmiana), z 42: od 8 ważeń rozłożonych
   na co najmniej 21 dni, ostatnie najwyżej sprzed tygodnia. Pokazuje się dopiero, gdy jest ponad 3,5 raza większe od własnego błędu,
   a błąd nie przekracza 0,12 kg; inaczej null, bo to jeszcze może być sama woda. */
export const tempo=(P,T)=>tempoZ(P,T,28)||tempoZ(P,T,42);
function tempoZ(P,T,okno){const Q=P.filter(p=>p.d>T-okno&&p.d<=T).map(p=>({x:p.d-T,y:p.w,w:1})),n=Q.length;
  if(n<8||Q[n-1].x-Q[0].x<21||Q[n-1].x<-7)return null;
  const{a,b,sx,R}=prosta(Q),e=Q.map(q=>q.y-a-b*q.x),s2=e.reduce((s,x,j)=>s+R[j]*x*x,0)/(n-2);
  let c=0,m=0;for(let i=1;i<n;i++)if(Q[i].x-Q[i-1].x<=2){c+=e[i]*e[i-1];m++} // woda trzyma się kilka dni, więc sąsiednie ważenia mówią po części to samo
  const ro=m>5?Math.max(0,Math.min(.6,c/m/(s2||1)+.1)):.1,se=7*Math.sqrt(Math.max(.09,s2)*(1+ro)/(1-ro)/sx),k=7*b;
  return se<=.12&&Math.abs(k)>3.5*se?{k,se}:null}
// ważenia z dziennika od dnia a do dnia b (klucze RRRR-MM-DD)
export const wazenia=(a,b)=>Object.keys(S.days).filter(k=>k>=a&&k<=b&&S.days[k].weight>0).sort().map(k=>({k,d:dayNo(k),w:S.days[k].weight}));
/* Ile kcal dziennie naprawdę schodzi: obs z przeglądu celu (review w core/cele.js), z jego progami: 28 zakończonych dni, co najmniej 24 pełne, waga bez skoku wody,
   cały okres od 7 dni po zmianie celu. Gdy wynik mógł popsuć skok wagi sprzed okna (woda po świętach), przegląd nie podaje obs i liczby nie ma. Tu tylko okno kończy się wczoraj i dni ze „Stołu” nie są pełne. Zero, gdy danych jest za mało, działa blokada
   (ciąża, karmienie, poniżej 18 lat, BMI poniżej 18,5 albo za niska waga przy nieznanym wzroście) lub wynik leży poza 1,2–2,5 × BMR, bo wtedy to dziennik ma dziury. */
export function spala(){const g=S.settings,pr=g.prof,T=shift(today(),-1),W=wazenia(shift(T,-27),T);if(!(g.kcal>0)||!pr||!W.length)return 0;
  const w=med(W.slice(-7).map(x=>x.w)),P=fromProf(pr,w,new Date().getFullYear()),pl=plan(P);if(pl.blocked||pl.bmi<18.5||!pr.h&&w<WZOD[pr.sex])return 0;
  const days=[...Array(60)].map((_,i)=>{const k=shift(T,i-59),x=S.days[k]||{},it=x.items||[];return{d:dayNo(k),w:x.weight>0?x.weight:null,kcal:it.length&&!x.stol?tot(it).kcal:null}});
  const o=review({days,today:dayNo(T),since:pr.at?dayNo(pr.at)+7:-1e9,prof:P,target:g.kcal,plannedRate:pl.rate}).obs,b=bmrOf(P);
  return o>=1.2*b&&o<=2.5*b?Math.round(o/50)*50:0}
