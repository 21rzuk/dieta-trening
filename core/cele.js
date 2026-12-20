/* Rdzeń: propozycja celu kalorii i makro z profilu. Wzór działu żywieniowego, wersja 2 z 20 gru 2026
   (narzędzie cel.js, sprawdzone na 16 osobach przykładowych): Mifflin-St Jeor × ruch poza treningiem
   + 0,02 za każdy trening w tygodniu (najwyżej 6), tempo z celu, BMI i wieku, deficyt najwyżej 25%,
   nadwyżka najwyżej 15%, redukcja nie poniżej max(BMR, 1200 kcal). Białko 1,6–2,0 g na kg masy
   odniesienia (nie więcej niż przy BMI 25; od 65 lat co najmniej 1,2 g na kg), tłuszcz 30% kalorii
   (co najmniej 0,5 g na kg), węglowodany reszta. Płeć zmienia tylko stałą we wzorze. Bez DOM. */
export const SEXC={K:-161,M:5,X:-78}; // X: średnia z obu wzorów, dla osób, które nie chcą podawać płci
export const ACT={siedze:1.50,troche:1.60,nogi:1.75,fizycznie:1.95}; // ruch poza treningiem
export const GOALS={red:'Redukcja',utrz:'Utrzymanie',masa:'Masa'};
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
// profil zapisany w aplikacji (S.settings.prof) i waga na wejście plan(); rok urodzenia daje wiek z dokładnością do roku
export const fromProf=(pr,w,year)=>({sex:pr.sex,age:year-pr.by,ageMin:year-pr.by-1,h:pr.h,w,act:pr.act,nTr:pr.tr||0,goal:pr.goal});
// teksty bez form zależnych od płci (dział żywieniowy, synteza 20 gru)
export const NOTE={
  niedowaga:'Przy BMI poniżej 18,5 proponujemy utrzymanie wagi zamiast redukcji.',
  bmi20:'Przy BMI poniżej 20 tylko wolna redukcja.',
  '65plus':'Po 65. roku życia tylko wolna redukcja i więcej białka.',
  bmi30:'Przy BMI powyżej 30 przybieranie na masie warto ustalić z lekarzem.',
  podloga:'Cel jest na dolnej granicy, poniżej której nie schodzimy.'};
export const TXT={
  start:'To szacunek na start, nie zalecenie lekarskie.',
  red:'Proponujemy spokojne tempo: za mało jedzenia odbiera siłę na trening. Jeśli myśli o jedzeniu lub wadze zaczynają ciążyć, zrób przerwę od liczenia. Bezpłatna rozmowa: 116\u00a0123.',
  dla:'Wyliczenia są dla zdrowych dorosłych. Nie są przeznaczone dla osób poniżej 18 lat, w ciąży i karmiących piersią. Przy chorobie przewlekłej (np. cukrzyca, choroba nerek), po operacji bariatrycznej, przy lekach wpływających na apetyt lub poziom cukru oraz po 65. roku życia ustal cel z lekarzem.',
  ponizej18:'Wyliczenia są przygotowane dla dorosłych. Rosnący organizm potrzebuje innych zasad, więc nie proponujemy celu kalorii. Telefon zaufania dla dzieci i młodzieży: 116\u00a0111.',
  brak:'Podaj płeć do wzoru, rok urodzenia, wzrost i wagę, a pokażemy propozycję.'};
