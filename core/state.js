/* Rdzeń: stan danych S (dni, produkty, plany, treningi, ulubione, ustawienia) i proste odczyty. S zmienia się przez adopt albo setS;
   inne moduły dostają S jako żywe powiązanie, więc zawsze widzą aktualny stan. Bez DOM. */
import {wJezyku} from './jezyk.js?v=1.68.0';
import {dk,pd,shift,today} from './util.js?v=1.68.0';
export const MEALS=['Śniadanie','Obiad','Kolacja','Przekąski','Drugie śniadanie']; // numer stoi we wpisie (item.meal), więc nowe tylko na końcu; kolejność na ekranie daje kolej()
export const DEF={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1};
// Cele 0 = bez celu (od 1.17.0): nowa osoba bez profilu i bez własnego celu widzi tylko zjedzone kcal i białko.
// Zapisane wcześniej cele (także dawne domyślne 2500/160/80/280) zostają, bo adopt bierze settings z zapisu.
// bought: „Kupione ostatnio” z paragonu (bez ilości), par: poprawki z ekranu sprawdzenia paragonu (core/paragon.js), lista: lista zakupów (core/zakupy.js)
export const KINDS=['days','foods','routines','workouts','favs','bought','par','lista'];
export const blank=()=>({settings:{...DEF},...Object.fromEntries(KINDS.map(k=>[k,{}])),savedAt:0}); // pusty stan
// Dziennik na stronie jest jeden. Druga kopia tego modułu (gdyby mapa importów z index.html nie zadziałała) zapisywałaby swój stan na tamtym, więc część, która ją przyniosła, ma się nie wczytać. docs/start.md, „Jeden plik startu”
if(globalThis.document&&globalThis.szDziennik)throw Error('drugi dziennik na stronie');globalThis.szDziennik=1;
export let S=blank();
export const setS=v=>{S=v}; // nowy stan (np. po „Usuń wszystkie dane”)
// Niepełny wpis (kopia poprawiana ręcznie albo z innego programu) dostaje brakujące listy, nazwę i datę, a coś, co w ogóle nie jest wpisem, znika.
// Bez tego jeden zły wpis zatrzymuje rysowanie ekranu i nie widać też wszystkich dobrych. Dobrych wpisów nie zmienia.
// Sprawdza każdy wpis z całego dziennika przy każdym otwarciu, dlatego idzie zwykłą pętlą jeden raz i niczego nie kopiuje, dopóki nie trafi na zły wpis.
const isO=x=>!!x&&typeof x==='object'&&!Array.isArray(x),isD=k=>/^\d{4}-\d\d-\d\d$/.test(k);
const NAMED=new Set(['foods','routines','workouts','favs']); // bought i par mają inny kształt, core/paragon.js sam pomija niepełne
const nazwij=x=>{if(typeof x.name!=='string')x.name=typeof x.name==='number'?String(x.name):'Bez nazwy'};
const list=(L,zNazwa)=>{if(!Array.isArray(L))return[];for(let i=0;i<L.length;i++){const x=L[i];if(!isO(x))return list(L.filter(isO),zNazwa);if(zNazwa)nazwij(x)}return L};
export function fixS(s=S){
  delete s.settings.promo; // przełącznik cen z gazetek z wersji do 1.47.0
  for(const k of KINDS){const m=s[k],zNazwa=NAMED.has(k);if(!isO(m)){s[k]={};continue}
    for(const id in m){const x=m[id];if(!isO(x)||k==='days'&&!isD(id)){delete m[id];continue}
      if(zNazwa)nazwij(x);if(k==='days')x.items=list(x.items,1);
      else if(k==='routines')x.ex=list(x.ex,1);
      else if(k==='workouts'){x.ex=list(x.ex,1);if(x.nie){x.nie=list(x.nie,1);for(const e of x.nie)e.sets=list(e.sets)}for(const e of x.ex)e.sets=list(e.sets);
        if(!isD(x.date)){if(x.start>0)x.date=dk(new Date(x.start));else delete m[id]}}}}}
const cale=(s,o)=>{o=wJezyku(o);s={...s,...o};s.settings={...DEF,...(o.settings||{})};fixS(s);return s};
export const odczyt=o=>cale(blank(),o); // stan z zapisu, bez ruszania S
export function adopt(o){if(!o||typeof o!=='object')return false;S=cale(S,o);return true}
export const day=(k,make)=>S.days[k]||(make?(S.days[k]={id:k,items:[]}):{items:[]});
/* Dzień, który teraz trwa. Do 4 rano to jeszcze miniony: kto przed snem wpisuje, co było do jedzenia, albo je po północy, mówi o dniu, który się kończy, a nie o tym, który dopiero się zaczął.
   Od razu nowy, gdy po północy ktoś już coś w nim wpisał (kopia na jutro zrobiona wieczorem go nie zaczyna) albo gdy nie ma żadnych dawniejszych wpisów.
   Od trzeciej także wtedy, gdy w minionym stoi już kolacja, a po północy nic do niego nie doszło: tak wpisuje śniadanie ktoś, kto właśnie wstał do pracy. */
export const trwaD=()=>{const t=today(),w=shift(t,-1),h=new Date().getHours(),L=day(w).items,noc=L=>L.some(i=>{const u=parseInt(String(i.id).slice(0,8),36);return!(u>1e12&&u<+pd(t))}); // noc: wpis po północy, bo id zaczyna się od chwili wpisu (uid)
  return h>3||noc(day(t).items)||h===3&&!noc(L)&&L.some(i=>i.meal===2)||!Object.keys(S.days).some(k=>k<t&&S.days[k].items.length)&&!Object.values(S.workouts).some(x=>x.date<t)?t:w};
/* Czy o tej godzinie pora na kolację. O 17 zwykle jeszcze obiad, chyba że ktoś o 17 wpisuje już raczej kolację albo obiadu nie jada (28 dni; godzinę wpisu mówi początek id z uid). */
export const naKolacje=h=>{if(h!==17)return h>17;let o=0,k=0,n=0,b=0;const t=dk(new Date()),od=dk(new Date(Date.now()-28*864e5));
  for(const[d,{items:L}]of Object.entries(S.days)){if(d>=t||d<od||!L.length)continue;n++;if(!L.some(i=>i.meal===1))b++;
    const o17=m=>L.some(i=>{const x=new Date(parseInt(String(i.id).slice(0,8),36));return i.meal===m&&x>0&&x.getHours()===17&&dk(x)===d});if(o17(1))o++;if(o17(2))k++}
  return k>o||n>2&&b*2>n};
/* Drugie śniadanie (4) jest osobnym posiłkiem tylko u tego, kto je tak nazwał: w Ustawieniach (settings.ds 1) albo mówiąc „na drugie śniadanie banan”. Dzień, który ma już taki wpis, pokazuje go zawsze.
   ds 0: ktoś je wyłączył, więc „drugie śniadanie” w zdaniu znów trafia do przekąsek. Bez ds nic się nie zmienia, dopóki ktoś go nie powie. */
export const kolej=k=>[0,4,1,2,3].filter(m=>m<4||S.settings.ds||day(k).items.some(i=>i.meal===4));
export const terazPos=(k,h)=>{const P=kolej(k).filter(m=>m!==3),je=m=>day(k).items.some(i=>i.meal===m),od=Math.max(1+P.map(je).lastIndexOf(true),P.indexOf(P.includes(4)?h<10?0:h<13?4:naKolacje(h)?2:1:h<11?0:naKolacje(h)?2:1));return P.slice(od)}; // posiłki, które jeszcze dziś przed kimś: po ostatnim wpisanym i nie wcześniejsze niż pora dnia
export const tot=items=>items.reduce((a,i)=>(a.kcal+=i.kcal||0,a.p+=i.p||0,a.f+=i.f||0,a.c+=i.c||0,a),{kcal:0,p:0,f:0,c:0});
export const wsorted=()=>Object.values(S.workouts).sort((a,b)=>b.start-a.start);
export const active=()=>{for(const id in S.workouts)if(!S.workouts[id].end)return S.workouts[id]};
export const lastSet=w=>Math.max(0,...w.ex.flatMap(e=>e.sets.filter(s=>s.done&&s.t).map(s=>s.t))); // godzina ostatniej odhaczonej serii
