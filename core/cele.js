/* Rdzeń: propozycja celu kalorii i makro z profilu. Wzór działu żywieniowego, wersja 2 z 20 gru 2026
   (narzędzie cel.js, sprawdzone na 16 osobach przykładowych): Mifflin-St Jeor × ruch poza treningiem
   + 0,02 za każdy trening w tygodniu (najwyżej 6), tempo z celu, BMI i wieku, deficyt najwyżej 25%,
   nadwyżka najwyżej 15%, redukcja nie poniżej max(BMR, 1200 kcal). Białko 1,6–2,0 g na kg masy
   odniesienia (nie więcej niż przy BMI 25; od 65 lat co najmniej 1,2 g na kg), tłuszcz 30% kalorii
   (co najmniej 0,5 g na kg), węglowodany reszta. Płeć zmienia tylko stałą we wzorze. Bez DOM. */
export const SEXC={K:-161,M:5,X:-78}; // X: średnia z obu wzorów, dla osób, które nie chcą podawać płci
export const ACT={siedze:1.50,troche:1.60,nogi:1.75,fizycznie:1.95}; // ruch poza treningiem
const TRB=0.02,TRMAX=0.12; // dodatek za trening w tygodniu, najwyżej 6 treningów
const r50=x=>Math.round(x/50)*50,r5=x=>Math.round(x/5)*5;
export const bmrOf=p=>10*p.w+6.25*p.h-5*p.age+SEXC[p.sex];
export const tdeeOf=p=>bmrOf(p)*((ACT[p.act]||1.6)+Math.min(TRMAX,TRB*(p.nTr||0)));
// tempo w % masy ciała na tydzień wynika z celu, BMI i wieku (bez osobnego pola)
export function rateOf(goal,bmi,age){
  if(goal==='masa')return 0.25;
  if(goal==='red')return bmi<18.5?0:(bmi<20||age>=65)?-0.25:-0.5;
  return 0}
// cel kalorii z zapotrzebowania est, masy w, tempa rate i BMR
export function kcalFor(est,w,rate,bmr){
  let delta=w*rate*11; // 7700 kcal na kg ÷ 7 dni ÷ 100
  if(rate<0)delta=Math.max(delta,-0.25*est);
  if(rate>0)delta=Math.min(delta,0.15*est);
  const kcal=est+delta,floor=rate<0?Math.max(1200,bmr):0;
  return{kcal:r50(Math.max(kcal,floor)),floor:floor?r50(floor):0,atFloor:rate<0&&kcal<=floor}}
// p: {sex:'K'|'M'|'X', age, ageMin (do blokad: rok − rok urodzenia − 1), h (cm), w (kg), act, nTr, goal, k}
export function plan(p){
  if(!Object.prototype.hasOwnProperty.call(SEXC,p.sex)||!(p.h>0)||!(p.w>0)||!(p.age>0))return{blocked:'brakprofilu'};
  const ageMin=p.ageMin??p.age;
  if(ageMin<18)return{blocked:'ponizej18'};
  if(p.preg)return{blocked:'ciaza'};
  const notes=[],bmi=p.w/(p.h/100)**2,bmr=bmrOf(p),tdeeF=tdeeOf(p),k=p.k||1,est=tdeeF*k;
  let goal=p.goal||'utrz';
  if(goal==='red'&&bmi<18.5){goal='utrz';notes.push('niedowaga')}
  const rate=rateOf(goal,bmi,p.age);
  if(goal==='red'&&rate===-0.25)notes.push(bmi<20?'bmi20':'65plus');
  if(goal==='masa'&&bmi>=30)notes.push('bmi30');
  const K=kcalFor(est,p.w,rate,bmr);
  if(K.atFloor)notes.push('podloga');
  const kcal=K.kcal,half=Math.max(100,r50(0.05*kcal));
  const ref=Math.min(p.w,25*(p.h/100)**2); // masa odniesienia: nie więcej niż przy BMI 25
  let pLo=1.6*ref,pHi=2.0*ref;
  if(p.age>=65)pLo=Math.max(pLo,1.2*p.w);
  pHi=Math.max(pHi,pLo);
  const pMid=(pLo+pHi)/2,fat=Math.max(0.30*kcal/9,0.5*ref),carb=(kcal-4*pMid-9*fat)/4;
  return{goal,rate,bmi:+bmi.toFixed(1),bmr:Math.round(bmr),tdeeF:Math.round(tdeeF),est:Math.round(est),
    kcal,band:[Math.max(K.floor,kcal-half),kcal+half],floor:K.floor,
    p:[r5(pLo),r5(pHi)],pm:r5(pMid),f:r5(fat),fMin:r5(Math.max(0.2*kcal/9,0.5*ref)),c:r5(Math.max(0,carb)),notes}}
/* Krótki ekran celu (23 gru 2026): cel, płeć, przedział wieku i waga. Bez wzrostu 29% osób z niedowagą dostałoby odchudzanie, dlatego przy „Schudnąć” i niskiej wadze (WZOD) aplikacja o niego pyta. */
export const WIEK=[['17','Do 17',16],['18','18–29',24],['30','30–44',37],['45','45–64',54],['65','65+',70]]; // [id, napis, wiek do wzoru]
export const wiekOf=age=>WIEK.filter(x=>age>=+x[0]).map(x=>x[0]).pop()||'17';
export const SRWZ={K:165,M:178,X:172},WZOD={K:62,M:75,X:75}; // średni wzrost, gdy nie jest znany; waga, poniżej której o niego pytamy
// profil zapisany w aplikacji (S.settings.prof) i waga na wejście plan(); rok urodzenia daje wiek z dokładnością do roku, bez wzrostu liczy się średni
export const fromProf=(pr,w,year)=>({sex:pr.sex,age:year-pr.by,ageMin:year-pr.by-1,h:pr.h||SRWZ[pr.sex],w,act:pr.act,nTr:pr.tr||0,goal:pr.goal,k:pr.k||1,preg:pr.preg||0});
// cel ze wzoru bez własnych wpisów myli się śr. o 277 kcal, więc na początek stoi z pasmem dwa razy szerszym: ± 10%, co najmniej ± 200
export const bandPocz=(kcal,floor=0)=>{const h=Math.max(200,r50(0.1*kcal));return[Math.max(floor,kcal-h),kcal+h]};
/* Zwyczaj z dziennika: kcal z 10 zakończonych dni. Pełny dzień ma co najmniej 1000 kcal i 70% średniej z trzech najlepszych własnych dni
   (dzień ponad 2,5 × mediana to literówka). Liczy się od 7 pełnych dni; przy brakujących posiłkach średnia robi się za niska i celu nie podajemy. od, do: granice pełnego dnia. */
export function zwyczaj(dni){const L=dni.filter(x=>x>0),m=L.length?med(L):0,O=L.filter(x=>x<=2.5*m).sort((a,b)=>b-a),n=Math.min(3,O.length),top=n?O.slice(0,n).reduce((a,x)=>a+x,0)/n:0,
  P=O.filter(x=>x>=Math.max(1000,0.7*top));return{ile:P.length,sr:P.length?Math.round(P.reduce((a,x)=>a+x,0)/P.length):0,dosc:P.length>=7,od:Math.max(1000,0.7*top),do:2.5*m}}
/* Zapotrzebowanie z własnego tygodnia: 85% zwyczaj, 15% wzór, najwyżej o ćwierć od wzoru. null, gdy wpisów jest za mało (także gdy średnia
   to mniej niż 0,75 wzoru). widac: cel, który w tym tygodniu stał na ekranie. Człowiek ciągnie wtedy do celu, więc średnia mówi coś tylko
   w stronę przeciwną: przy „przybrać” wolno obniżyć, a przy „schudnąć” nic (inaczej kto trzyma się celu, dostawałby coraz niższy). */
export function zTygodnia(est,z,widac){if(!z.dosc||z.sr<0.75*est||widac==='red')return null;const d=z.sr-est;
  return Math.max(0.75*est,Math.min(1.25*est,est+0.85*(widac==='masa'?Math.min(0,d):d)))}
// pasmo kalorii na ekranie: cel ± 5%, co najmniej ± 100 kcal, dół nie niżej niż podłoga redukcji (własny cel: bez podłogi)
export const bandOf=(kcal,floor=0)=>{const half=Math.max(100,r50(0.05*kcal));return[Math.max(floor,kcal-half),kcal+half]};
// numer dnia z klucza RRRR-MM-DD (do przeglądu), niezależny od strefy czasowej
export const dayNo=k=>Math.round(Date.UTC(+k.slice(0,4),+k.slice(5,7)-1,+k.slice(8,10))/864e5);
/* Przegląd co 4 tygodnie (dział żywieniowy, narzędzie cel.js z regułą wody 0,7 kg; decyzja z 20 gru: jako propozycja).
   days: [{d: numer dnia, w: masa|null, kcal: suma z dziennika|null}], od najstarszego, 60 dni; okno 28 ostatnich dni, wszystkie po `since`
   (7 dni po każdej zmianie celu), a starsze dni tylko potwierdzają zmianę (`pewne`). Wynik: zawczesnie, malowazen, woda (again: 28), info (bez pełnego dziennika: sam trend),
   bezzmian albo propozycja {k, from, to}. Pełny dziennik: 24 z 28 dni z co najmniej 70% celu, bez liczenia
   wpisów (kto je dwa duże posiłki, też ma przegląd, a dziennik bez kolacji nie obniża celu); dzień ponad 2,5 × cel
   to literówka (np. 9000 kcal) i odpada. bezzmian z low: dane mówią „mniej”, ale cel jest już na dolnej granicy.
   Gdy wzór pasuje, a masa zmieniła się tak, że plan daje cel inny o 100 kcal lub więcej, też jest propozycja (k bez zmian). */
const med=a=>{const s=[...a].sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2};
/* Czy zmianę celu potwierdza waga sprzed okna? Po świętach woda schodzi i udaje spadek tłuszczu, a przed końcem okna udaje tycie. Od każdej wagi odejmujemy to, co dały wpisane kalorie, gdyby cel był dobry:
   wtedy linia stoi, a woda umie ją tylko podnieść. W górę: ostatni tydzień musi zejść pod dolny poziom sprzed okna; w dół: także niskie ważenia z ostatnich 10 dni muszą stać nad dawnym środkiem.
   Dzień bez wpisu liczy się jak zapotrzebowanie i podnosi próg (0,35 kg) o 0,05 kg. Warunki porównane w docs/dieta.md. */
function pewne(days,today,target,baza,gora){const r=[],od=(days.find(x=>x.kcal!=null)||{}).d;let s=0,prog=.35;
  for(const x of days){if(x.w!=null)r.push({d:x.d,w:x.w-s});if(x.kcal>=.5*target&&x.kcal<=2.5*target)s+=(x.kcal-baza)/7700;else if(x.kcal==null&&x.d>od&&x.d<today)prog+=.05}
  const L=(a,b)=>r.filter(x=>x.d>=a&&x.d<=b).map(x=>x.w).sort((a,b)=>a-b),q=(a,k)=>a[Math.floor(a.length*k)],p=L(-1e9,today-28);
  return!p.length||(gora?med(L(today-6,today))<q(p,.25)-prog:q(L(today-9,today),.3)>med(p)+prog)}
export function review({days,today,since,prof,target,plannedRate}){
  const from=today-27;if(from<=since)return{kind:'zawczesnie'};
  const L=days.filter(x=>x.d>=from&&x.d<=today),Wd=L.filter(x=>x.w!=null),wk=x=>Math.floor((x.d-from)/7),weeks=new Set(Wd.map(wk));
  if(Wd.length<6||weeks.size<3)return{kind:'malowazen'};
  // mediany tygodniowe i odporne nachylenie (Theil-Sen): jeden tydzień z wodą nie przesuwa wyniku
  const P=[...weeks].sort().map(i=>[i,med(Wd.filter(x=>wk(x)===i).map(x=>x.w))]),Sl=[];
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)Sl.push((P[j][1]-P[i][1])/(P[j][0]-P[i][0]));
  const sw=med(Sl),b=med(P.map(([x,y])=>y-sw*x));
  // woda: tydzień odstaje od linii o ponad 0,7 kg albo mediana skacze z tygodnia na tydzień o ponad 0,7 kg ponad trend
  const jump=P.some(([x,y],i)=>i>0&&x===P[i-1][0]+1&&Math.abs(y-P[i-1][1]-sw)>0.7);
  if(jump||P.some(([x,y])=>Math.abs(y-(b+sw*x))>0.7))return{kind:'woda',again:28};
  const slope=sw/7,pl=plan(prof),full=L.filter(x=>x.kcal!=null&&x.kcal>=0.7*target&&x.kcal<=2.5*target);
  const out={slopeKgWk:+(slope*7).toFixed(2),plannedKgWk:+(prof.w*plannedRate/100).toFixed(2)};
  if(full.length<24)return{kind:'info',...out};
  const sr=full.reduce((a,x)=>a+x.kcal,0)/full.length,obs=sr-slope*7700;
  // liczymy od zapotrzebowania, które zakłada obecny cel; od wzoru (2550 przy celu 2300) poprawka szła w złą stronę
  const baza=pl.est+target-pl.kcal,step=Math.max(-200,Math.min(200,(obs-baza)/2)),ideal=target+obs-baza;
  out.sr=Math.round(sr/10)*10; // ile ktoś je, do zdania z powodem
  // zmiana tylko z powodu masy: nie niżej, gdy waga i tak spada szybciej niż w planie, nie wyżej, gdy rośnie szybciej, i tylko bliżej tego, co wychodzi z wpisów
  const ahead=pl.kcal<target?out.slopeKgWk<out.plannedKgWk-0.1:out.slopeKgWk>out.plannedKgWk+0.1;
  if(Math.abs(step)<100)return Math.abs(pl.kcal-target)<100||ahead||Math.abs(pl.kcal-ideal)>Math.abs(target-ideal)-50?{kind:'bezzmian',obs:Math.round(obs),...out}
    :{kind:'propozycja',obs:Math.round(obs),k:prof.k||1,from:target,to:pl.kcal,np:pl,masa:true,...out};
  const est=Math.max(1.2*pl.bmr,Math.min(2.5*pl.bmr,baza+step)),k=est/pl.tdeeF,np=plan({...prof,k});
  if((np.kcal-target)*step<=0)return{kind:'bezzmian',low:step<0&&np.notes.includes('podloga'),obs:Math.round(obs),...out}; // bez „1200 zamiast 1200” i bez kroku w przeciwną stronę
  if(!pewne(days,today,target,baza,step>0))return{kind:'bezzmian',woda:1,...out}; // bez obs: liczba „spalasz” też byłaby z wody
  return{kind:'propozycja',obs:Math.round(obs),k:+k.toFixed(3),from:target,to:np.kcal,np,...out}}
/* Powód, gdy samo tempo wagi nie tłumaczy zmiany: ktoś je inaczej, niż mówi cel. (cel − obs) / 1100 to kg na tydzień przy jedzeniu dokładnie celu. Pusty tekst: tempo tłumaczy wszystko. */
export function powod(v,cel){const a=v.slopeKgWk,b=v.plannedKgWk;
  if(v.woda)return`${Math.abs(a-b)>.1?' To może być woda, więc cel':' Cel'} ${cel} kcal na razie zostaje.`;
  if(v.kind==='bezzmian')return v.low||Math.abs(a-b)<=.1?'':Math.abs(v.sr-cel)>=100&&v.sr>cel===a>b?` Jesz średnio ${v.sr} kcal zamiast ${cel}, stąd różnica. Cel zostaje bez zmian.`:` To mała różnica, więc cel ${cel} kcal zostaje bez zmian.`;
  if(v.masa)return` Z Twojej dzisiejszej wagi wychodzi ${v.to} zamiast ${v.from} kcal, dlatego tyle proponujemy.`;
  const mniej=v.to<v.from;if(mniej?a>b+.1:a<b-.1)return'';const p=(v.from-v.obs)/1100;
  const co=b<0?mniej?p>-.05?'przestałaby spadać':'spadałaby wolniej niż w planie':'spadałaby szybciej niż w planie':b>0?mniej?'rosłaby szybciej niż w planie':p<.05?'przestałaby rosnąć':'rosłaby wolniej niż w planie':mniej?a<.05?'zaczęłaby rosnąć':'rosłaby szybciej':a>-.05?'zaczęłaby spadać':'spadałaby szybciej';
  // „na razie”: cel zmienia się o połowę różnicy, najwyżej 200 kcal, a resztę robi następny przegląd
  return` Jesz jednak średnio ${v.sr} kcal, a nie ${v.from}. Przy ${v.from} waga ${co}, dlatego na razie proponujemy ${v.to}.`}
// teksty bez form zależnych od płci (dział żywieniowy, synteza 20 gru)
export const NOTE={
  niedowaga:'Przy BMI poniżej 18,5 proponujemy utrzymanie wagi zamiast redukcji.',
  bmi20:'Przy BMI poniżej 20 tylko wolna redukcja.',
  '65plus':'Po 65. roku życia tylko wolna redukcja i więcej białka.',
  bmi30:'Przy BMI powyżej 30 przybieranie na masie warto ustalić z lekarzem.',
  podloga:'Cel jest na dolnej granicy, poniżej której nie schodzimy.'};
export const TXT={
  red:'Gdy myśli o jedzeniu lub wadze zaczynają ciążyć, zrób przerwę od liczenia. Bezpłatna rozmowa: 116\u00a0123.',
  dla:'Szacunek dla zdrowych dorosłych. W ciąży, przy karmieniu, chorobie przewlekłej, stałych lekach i po 65. roku życia ustal cel z lekarzem.',
  ponizej18:'Wyliczenia są przygotowane dla dorosłych. Rosnący organizm potrzebuje innych zasad, więc nie proponujemy celu kalorii. Telefon zaufania dla dzieci i młodzieży: 116\u00a0111.',
  ciaza:'W ciąży i podczas karmienia piersią zapotrzebowanie jest inne, a odchudzanie nie jest wskazane. Cel ustal z lekarzem lub położną; dziennik i trening działają bez celu kalorii.',
  k800:'Diety poniżej 800 kcal prowadzi się pod opieką lekarza, więc takiego celu nie zapisujemy.',
  dolna:'Cel jest na dolnej granicy, niżej nie schodzimy. Sprawdź, czy wpisujesz wszystko (olej, napoje, porcje), albo dodaj trochę ruchu.'};
