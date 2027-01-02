/* Rdzeń: przerwa i krok ciężaru uczą się z treningów, więc nie ma ich w ustawieniach. Bez DOM. Testy: tests/nauka.js.
   Zmienia je tylko zakończony trening (ucz) i tylko wtedy, gdy trzy treningi z tym ćwiczeniem mówią to samo; trzy serie jednego dnia nie wystarczą.
   Przerwa: czas między dwiema seriami tego samego ćwiczenia (pole t, bez niczego po drodze) minus czas samej serii: 3 s na powtórzenie i 15 s na podejście i stuknięcie. Zmienia się, gdy w każdym z trzech
   treningów odpoczynek był o ponad 25% dłuższy (albo w każdym krótszy) niż licznik. Ktoś, kto startuje kilkanaście sekund po dzwonku, nic więc nie przesuwa.
   Krok ciężaru, trzy powody:
   a) w co najmniej dwóch z trzech ostatnich treningów ciężar był taki, którego krok nie zna (12 i 14 kg przy kroku 2,5): największy krok, w którym mieszczą się wszystkie trzy,
   b) dwa razy bierzesz więcej, niż wypadało z celu, i trafiasz w rzadszą siatkę (60 zamiast 57,5): ta rzadsza siatka,
   c) trzy razy zostajesz przy ciężarze mimo kompletu powtórzeń, bo następnego nie ma na stosie: następny większy krok.
   Wartości trafiają tam, gdzie zawsze (settings.rx i settings.stp), a settings.nau[ćwiczenie] pamięta, od kiedy liczyć na nowo ({t}) i czego nie ruszać ({x:1}, po Cofnij). */
import {num,nz,same} from './util.js?v=1.68.0';
import {S} from './state.js?v=1.68.0';
import {MAIN,exReps,range,restDef,restFor,stepDef,stepFor,work,wpisy} from './trening.js?v=1.68.0';
export const KROKI=[5,2.5,2,1.25,1];
const ILE=3,med=L=>{const s=[...L].sort((a,b)=>a-b),i=s.length>>1;return s.length%2?s[i]:(s[i-1]+s[i])/2};
const stan=(n,co)=>((S.settings.nau||{})[nz(n)]||{})[co]||{};
const ostatnie=(n,co)=>{const od=stan(n,co).t||0;return wpisy(n).filter(({w,p})=>p&&!w.kind&&w.end>od)};
const pierwsze=(L,ile,f)=>{const o=[];for(const x of L){if(o.length>=ile)break;const y=f(x);if(y)o.push(y)}return o}; // ile pierwszych, przy których f coś zwraca; starszych już nie czyta
export function przerwy(w,n){ // sekundy odpoczynku przed kolejnymi seriami ćwiczenia n; tylko sąsiednie serie, więc superserie i zmiana sprzętu odpadają
  const L=w.ex.flatMap(e=>e.sets.filter(s=>s.done&&!s.p&&s.t>0).map(s=>({e,s}))).sort((a,b)=>a.s.t-b.s.t),o=[];
  for(let i=1;i<L.length;i++)if(L[i].e===L[i-1].e&&same(L[i].e.name,n)){const d=(L[i].s.t-L[i-1].s.t)/1000-(15+3*Math.min(20,num(L[i].s.r)||0));if(d>=20&&d<=600)o.push(d)} // poniżej 20 s: serie odhaczone hurtem
  return o}
export function nowaPrzerwa(n){ // przerwa w sekundach, której ktoś naprawdę się trzyma; 0, gdy zostaje obecna
  if(stan(n,'p').x)return 0;const L=pierwsze(ostatnie(n,'p'),ILE,x=>(l=>l.length&&l)(przerwy(x.w,n))),c=restFor(n);if(L.length<ILE||L.flat().length<5)return 0;
  const m=L.map(med);if(!(m.every(x=>x>c*1.25)||m.every(x=>x<c*.75)))return 0;
  const v=Math.min(300,Math.max(MAIN.test(n)?90:45,Math.round(med(m)/15)*15));return v===c?0:v}
const na=(w,k)=>Math.abs(w/k-Math.round(w/k))<1e-6;
export function nowyKrok(n){ // krok w kg pasujący do ciężarów, które ktoś bierze; 0, gdy zostaje obecny
  if(stan(n,'k').x)return 0;const c=stepFor(n),L=pierwsze(ostatnie(n,'k'),12,({e})=>{const x=work(e);return x&&x.w>0&&{e,x}}),T=L.slice(0,ILE);if(T.length<ILE)return 0;
  const W=T.map(o=>o.x.w);
  if(W.filter(w=>!na(w,c)).length>1){const k=KROKI.find(k=>W.every(w=>na(w,k)));if(k&&k!==c)return k}
  const wyzej=L.filter(o=>o.e.tw>0&&o.e.why!=='poprz'&&o.x.w>o.e.tw+1e-6),g=KROKI.find(k=>k>c&&L.every(o=>na(o.x.w,k))); // komplet ciężarów na rzadszej siatce
  if(g&&wyzej.filter(o=>!na(o.e.tw,g)).length>1)return g;
  if(T.every(o=>o.e.tw>o.x.w+1e-6&&o.x.w===W[0]&&o.x.r>=range(exReps(o.e)).hi&&range(exReps(o.e)).hi>0))return[...KROKI].reverse().find(k=>k>c&&na(W[0],k))||0;
  return 0}
const wpisz=(pole,n,v,d)=>{const m={...(S.settings[pole]||{})};if(v&&v!==d)m[nz(n)]=v;else delete m[nz(n)];S.settings[pole]=m};
const zapam=(n,co,o)=>{const k=nz(n);S.settings.nau={...(S.settings.nau||{}),[k]:{...((S.settings.nau||{})[k]||{}),[co]:o}}};
export function ucz(w){ // po treningu w; zwraca zmiany [{n, co: 'p' albo 'k', z, na}], już wpisane do ustawień
  const o=[],byly=new Set;for(const e of w.ex){const n=e.name;if(byly.has(nz(n))||!e.sets.some(s=>s.done&&!s.p))continue;byly.add(nz(n));
    const p=nowaPrzerwa(n);if(p){o.push({n,co:'p',z:restFor(n),na:p});wpisz('rx',n,p,restDef(n));zapam(n,'p',{t:w.end})}
    const k=nowyKrok(n);if(k){o.push({n,co:'k',z:stepFor(n),na:k});wpisz('stp',n,k,stepDef(n));zapam(n,'k',{t:w.end})}}
  return o}
export function cofnijNauke(L){ // zmiany z ucz() z powrotem; tych wartości Szlif więcej sam nie ruszy
  for(const{n,co,z}of L){co==='p'?wpisz('rx',n,z,restDef(n)):wpisz('stp',n,z,stepDef(n));zapam(n,co,{x:1})}}
