/* Rdzeń: trening. Biblioteka ćwiczeń, gotowe plany, silnik progresu (sessions, adv, nextT, plan12), rozgrzewka i krążki,
   cardio, regularność. Bez DOM. Testy: tests/progres.js. */
import {badNum,d1,dshort,e1,monday,num,nz,pd,pl,r,same,shift,today} from './util.js?v=1.46.0';
import {wz} from './jezyk.js?v=1.46.0';
import {S,day,wsorted} from './state.js?v=1.46.0';
import {sily} from './niezrobione.js?v=1.46.0';
export const EXLIB=['Barbell bench press','Incline dumbbell press','Overhead press (OHP)','Machine chest fly','Dips','Lateral raise','Triceps pushdown','Skull crusher','Deadlift','Pull-up','Barbell row','Dumbbell row','Lat pulldown','Face pull','Barbell curl','Dumbbell curl','Barbell squat','Bulgarian split squat','Leg press','Romanian deadlift','Hip thrust','Lying leg curl','Leg extension','Calf raise','Plank','Cable crunch','Hanging leg raise','Incline barbell press','Seated dumbbell press','Arnold press','Cable lateral raise','Cable chest fly','Rope triceps pushdown','Overhead triceps extension','Neutral-grip pull-up','Seated cable row','T-bar row','Machine row','Close-grip lat pulldown','Straight-arm pulldown','Cable rear delt fly','Hammer curl','Incline dumbbell curl','Preacher curl','Landmine press'];
/* Gotowe plany. Ćwiczenie to [nazwa, serie, zakres powtórzeń]; d to dzień tygodnia (1 = poniedziałek ... 6 = sobota, 0 = niedziela). */
export const PACKS=[
{name:'Push, pull, legs, upper',ile:'4 days',days:[
 {name:'Push',d:1,ex:[['Barbell bench press',4,'5-8'],['Overhead press (OHP)',3,'5-8'],['Incline dumbbell press',3,'8-12'],['Lateral raise',4,'12-15'],['Triceps pushdown',3,'10-12']]},
 {name:'Pull',d:2,ex:[['Pull-up',4,'5-8'],['Barbell row',4,'6-8'],['Lat pulldown',3,'8-12'],['Face pull',3,'12-15'],['Barbell curl',3,'8-12']]},
 {name:'Leg day',d:5,ex:[['Barbell squat',4,'5-8'],['Romanian deadlift',3,'6-10'],['Bulgarian split squat',3,'8-12'],['Lying leg curl',3,'10-12'],['Hanging leg raise',3,'10-15']]},
 {name:'Upper',d:6,ex:[['Incline barbell press',4,'6-10'],['Neutral-grip pull-up',3,'8-12'],['Arnold press',3,'8-12'],['Seated cable row',3,'8-12'],['Cable chest fly',3,'12-15'],['Lateral raise',3,'12-15'],['Hammer curl',3,'10-12'],['Rope triceps pushdown',3,'10-12']]}]},
{name:'Upper and lower',ile:'4 days',days:[
 {name:'Upper A',d:1,ex:[['Barbell bench press',4,'5-8'],['Barbell row',4,'6-8'],['Overhead press (OHP)',3,'6-10'],['Pull-up',3,'6-10'],['Lateral raise',3,'12-15'],['Triceps pushdown',3,'10-12'],['Barbell curl',3,'8-12']]},
 {name:'Lower A',d:2,ex:[['Barbell squat',4,'5-8'],['Romanian deadlift',3,'8-10'],['Leg press',3,'10-12'],['Lying leg curl',3,'10-12'],['Calf raise',4,'10-15'],['Cable crunch',3,'10-15']]},
 {name:'Upper B',d:5,ex:[['Incline dumbbell press',4,'8-12'],['Lat pulldown',4,'10-12'],['Machine chest fly',3,'12-15'],['Dumbbell row',3,'10-12'],['Lateral raise',3,'12-15'],['Face pull',3,'12-15'],['Dumbbell curl',3,'10-15'],['Skull crusher',3,'10-12']]},
 {name:'Lower B',d:6,ex:[['Deadlift',3,'3-5'],['Bulgarian split squat',3,'8-12'],['Hip thrust',3,'8-12'],['Leg extension',3,'12-15'],['Lying leg curl',3,'12-15'],['Calf raise',4,'10-15'],['Hanging leg raise',3,'10-15']]}]},
{name:'Full body',ile:'3 days',days:[
 {name:'Full body A',d:1,ex:[['Barbell squat',3,'5-8'],['Barbell bench press',3,'6-10'],['Barbell row',3,'8-10'],['Overhead press (OHP)',2,'8-12'],['Lying leg curl',2,'10-15'],['Cable crunch',3,'10-15']]},
 {name:'Full body B',d:3,ex:[['Deadlift',3,'3-5'],['Incline dumbbell press',3,'8-12'],['Pull-up',3,'6-10'],['Leg press',3,'10-12'],['Lateral raise',3,'12-15'],['Dumbbell curl',2,'10-15']]},
 {name:'Full body C',d:5,ex:[['Bulgarian split squat',3,'8-12'],['Dips',3,'6-12'],['Lat pulldown',3,'10-12'],['Romanian deadlift',3,'8-10'],['Face pull',3,'12-15'],['Triceps pushdown',2,'10-15']]}]},
{name:'Push, pull, legs',ile:'3–6 days',days:[
 {name:'Push',ex:[['Barbell bench press',4,'6-10'],['Incline dumbbell press',3,'8-12'],['Overhead press (OHP)',3,'8-10'],['Lateral raise',3,'12-15'],['Triceps pushdown',3,'10-12']]},
 {name:'Pull',ex:[['Pull-up',4,'6-10'],['Barbell row',4,'8-10'],['Lat pulldown',3,'10-12'],['Face pull',3,'12-15'],['Barbell curl',3,'8-12']]},
 {name:'Legs',ex:[['Barbell squat',4,'5-8'],['Romanian deadlift',3,'8-10'],['Leg press',3,'10-12'],['Lying leg curl',3,'10-12'],['Calf raise',4,'10-15']]}]}];
export const PACKO=[2,1,3,0]; // kolejność na ekranie: od najprostszego; pusta zakładka Trening pokazuje trzy pierwsze
export const packD=(p,od)=>p.days.map(x=>x.d==null||od==null?x.d:(x.d-p.days[0].d+od+7)%7); // dni planu; „od” przesuwa je tak, żeby pierwszy trening wypadł tego dnia, a przerwy między treningami zostały
export const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],WDL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],WDG=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const STEP=2.5; // o ile kg aplikacja proponuje zwiększyć ciężar po komplecie powtórzeń
// „3x8-12” to 3 serie po 8–12, więc liczba serii odpada; „12-8” to to samo co „8-12”
export const range=reps=>{const t=String(reps).replace(/^\s*\d+\s*[x×]\s*(?=\d)/i,''),m=t.match(/(\d+)\D+(\d+)/),a=m?+m[1]:Math.round(parseFloat(t)||0),b=m?+m[2]:a;return{lo:Math.min(a,b),hi:Math.max(a,b)}};
export const goalTxt=(n,reps)=>n+' × '+String(reps).replace(/\s*-\s*/,'–');
/* ---------- progres ----------
   Cel na każdy trening liczy się z historii danego ćwiczenia, więc plan sam się dopasowuje do tego, co naprawdę robisz:
   1. Odbudowa: w głównych ćwiczeniach, dopóki szacowany maks jest poniżej 90% rekordu, co tydzień +STEP kg przy tych samych
      powtórzeniach (+2×STEP, gdy jesteś poniżej 80%).
   2. Potem podwójna progresja: +1 powtórzenie co tydzień do górnej granicy zakresu, potem +STEP kg i powrót na dół zakresu.
      Poniżej zakresu najpierw powtórzenia; daleko poniżej (o 3 i więcej) ciężar przelicza się na dół zakresu (ten sam maks).
      Odbudowa czeka, dopóki w 4 ostatnich treningach był chybiony cel albo lżejszy tydzień.
   3. Cel niezrobiony: następnym razem ten sam cel. Dwa razy z rzędu bez celu: w głównych ćwiczeniach lżejszy tydzień (90% ciężaru;
      przy samej masie ciała 2 powtórzenia mniej), a po nim powrót do ciężaru sprzed niego (po drugim lżejszym tygodniu w krótkim
      czasie o krok niżej); w pomocniczych cel to ostatni wynik, bez zdejmowania ciężaru ('jakost').
   4. Przerwa dłuższa niż 6 tygodni: start od 90% ostatniego ciężaru. Przy kolejnych takich przerwach (do 4 miesięcy) nie niżej
      niż ciężar zrobiony po poprzedniej, więc ćwiczenie robione co 7 tygodni nie traci 10% za każdym razem.
   5. Duży skok (krok to ponad 20% ciężaru, np. 5 → 7,5 kg): na górze zakresu nowy ciężar „ile dasz radę” ('nowy', cel 1 powtórzenie,
      więc każdy wynik to cel zrobiony), a potem +1 powtórzenie od tego, co wyszło, bez cofania na mniejszy ciężar. Lżejszy tydzień
      i przerwa przy takim kroku: ten sam ciężar, 2 powtórzenia mniej; powrót bez „o krok niżej”. Dział treningowy, 21 gru.
   6. „Trzymaj ciężar” (menu ⋯ ćwiczenia, settings.hold): kilogramy nie rosną same, powtórzenia do górnej granicy ('trzymaj').
   7. To samo ćwiczenie w dwóch zakresach (np. 6–8 i 12–15) ma dwa osobne ciągi celów: liczy się ostatni trening w tym samym
      zakresie z 6 tygodni. Rekord jest wspólny. Treningi bez zapisanego zakresu należą do każdego ciągu.
   9. Serie dopisane z planu po treningu (s.p, „Dopisz N serii jak w planie” przy Zakończ) nie są dowodem, że cel wyszedł: nie podnoszą go,
      nie są chybione i nie robią rekordu. Ćwiczenie z samymi takimi seriami dostaje drugi raz ten sam cel ('jak'), aż ktoś odhaczy je sam.
      Liczą się tylko jako obecność, więc nie ma po nich „dłuższej przerwy”.
   8. Ciężar co najmniej 8 razy większy albo mniejszy niż zwykle (850 zamiast 85) to literówka i nie liczy się do celów ani rekordu.
   Cel zapisuje się w ćwiczeniu treningu (tw, tr, why), więc silnik wie, co było zadane i czy wyszło. */
export const STEPS=[[wz(/^Wznosy bokiem$/),1],[wz(/Face pull|Prostowanie ramion|Rozpiętki na bramie|Wznosy bokiem na wyciągu|Narciarz|Odwrotne/),1.25]];
export const stepDef=n=>{for(const[re,v]of STEPS)if(re.test(n))return v;return STEP};
export const stepFor=n=>{const o=((S.settings||{}).stp||{})[nz(n)];return o>0?o:stepDef(n)}; // krok ćwiczenia: nauczony z treningów (core/nauka.js) albo domyślny
export const MAIN=wz(/ławce|skosie|OHP|Przysiad ze|Martwy|Wiosłowanie sztangą|Podciąganie na drążku|(hantli|sztangi) siedząc/); // ciężkie wielostawowe: odbudowa formy i dłuższa przerwa
export const fl=(x,st)=>Math.max(0,Math.floor(x/st+1e-9)*st),kg=x=>String(Math.round(x*100)/100).replace(',','.');
// Podciąganie i dipy: w dzienniku ciężar to dociążenie, więc do liczenia siły dodaje się ostatnią zapisaną wagę ciała.
export const BWX=wz(/Podciąganie|poręczach|Dipy/);
// Ćwiczenia ze sprzętem: puste kg to brak wpisu, a nie „masa ciała”. Szlif prosi o ciężar przy odhaczaniu serii, a serie zapisane kiedyś
// bez niego pomija w celach. Wpisane 0 znaczy naprawdę bez ciężaru, np. hip thrust z samą masą ciała.
export const LOADED=wz(/sztang|hantl|gryf|maszyn|wyciąg|suwnic|link|bram|smith|kettl|landmine|hip thrust|modlitewnik|młotkow|martwy ciąg|wiosłowanie|wyciskanie|rozpiętki|wznosy(?! nóg)|face pull|ściąganie|narciarz|allahy|uginanie|prostowanie (ramion|nóg)|francuskie|arnolda/i);
// Ćwiczenia, które umie liczyć Sędzia (core/sedzia.js), po nazwie. Skos, modlitewnik, Hack i jednonóż mają inny ruch, więc ich tu nie ma.
const SEDZ=[['lawka',wz(/^(?!.*(skos|maszyn|francus|głow)).*(wyciskanie (sztangi |hantli )?(na ławce|leżąc|wąsko)|na ławce.*wyciskanie|^ława\b)/i)],['przysiad',wz(/^(?!.*(bułgar|hack|wykro|jednonóż|na jednej)).*przysiad/i)],['ciag',wz(/^(?!.*(jednonóż|na jednej)).*martwy ciąg/i)],
  ['ohp',wz(/^(?!.*(maszyn|leżąc|francus)).*(żołniersk|OHP|(sztangi|hantli) (siedząc|stojąc)|wyciskanie.*nad głowę|Arnolda)/i)],['drazek',wz(/^(?!.*(sztang|hantl)).*podciąganie/i)],['bok',wz(/^(?!.*(wyciąg|maszyn)).*wznosy bokiem/i)],
  ['uginanie',wz(/^(?!.*(nóg|nog|skos|modlitew|maszyn)).*uginanie/i)],['pompka',wz(/^(?!.*(poręcz|maszyn|tyłem)).*pompki/i)]];
export const sedzR=n=>(SEDZ.find(x=>x[1].test(n))||[])[0];
export const noKg=(n,w)=>String(w??'').trim()===''&&LOADED.test(n)&&!BWX.test(n);
// Duży skok ciężaru: krok to ponad 20% ciężaru (5 → 7,5 kg). Próg 20%, a nie 15%, żeby krok 1 kg przy 5 kg dalej dawał 6 × dół zakresu.
// Ćwiczenia z dociążeniem (BWX) nigdy, bo obciążeniem jest też masa ciała.
export const BIG=.2,bigStep=(n,w,step)=>!BWX.test(n)&&w>0&&step/w>BIG+1e-9;
export const holdOn=n=>!!(((S.settings||{}).hold||{})[nz(n)]); // „Trzymaj ciężar” z menu ⋯ ćwiczenia
export const bw=()=>{const k=Object.keys(S.days).filter(k=>num(S.days[k].weight)>0).sort().pop();return k?num(S.days[k].weight):0};
export const ld=n=>BWX.test(n)?(bw()||null):0; // null: ćwiczenie z masą ciała, a wagi ciała jeszcze nie ma
// Sztanga olimpijska (gryf 20 kg): pod ciężarem roboczym podpowiedź, ile założyć na stronę, a w głównych bojach rozgrzewka.
export const BAR=wz(/sztang|OHP|martwy ciąg|hip thrust/i),NOBAR=wz(/T-sztang|łaman|\bEZ\b|[Uu]ginanie/); // uginanie: zwykle stałe sztangielki albo łamana
export const PLATES=[25,20,15,10,5,2.5,1.25];
export const plates=x=>{const o=[];for(const p of PLATES)while(x>=p-1e-9){o.push(p);x-=p}return x>1e-6?'':o.map(kg).join(' + ')}; // krążki na jedną stronę, od największych
export function warm(n,w,juz){ // tekst pod ćwiczeniem: rozgrzewka (50%, 70%, 85% w dół do 2,5 kg) i ciężar na stronę gryfu z krążkami; '' gdy nie dotyczy; juz: seria robocza już była, więc bez rozgrzewki
  if(!(w>20)||!BAR.test(n)||NOBAR.test(n))return'';
  const sd=(w-20)/2,pp=plates(sd),side='Per side of the bar: '+kg(sd)+'\u00a0kg'+(pp&&pp!==kg(sd)?' ('+pp.replace(/ /g,'\u00a0')+')':'')+'.';if(juz||!MAIN.test(n)||w<40)return side;
  const L=[['empty bar',10]];let p=20;for(const[f,rp]of[[.5,5],[.7,3],[.85,2]]){const x=fl(w*f,2.5);if(x>p&&x<w){L.push([kg(x),rp]);p=x}}
  return'Warm-up: '+L.map(([a,b])=>a+'\u00a0×\u00a0'+b).join(', ')+'. '+side}
/* Cel klocka z planu. Ciężar ustawiony ręką (kg) obowiązuje na najbliższy raz: kd to data ostatniego treningu z tym ćwiczeniem w chwili zmiany,
   więc po następnym treningu liczy znowu silnik, już od nowego wyniku. */
export const kdOf=name=>(sessions(name)[0]||{}).date||'';
export function cel(e){const{lo,hi}=range(e.reps),t=hi>0?nextT(e.name,lo,hi):null;
  return e.kg==null||(e.kd||'')!==kdOf(e.name)||t&&Math.abs(t.w-e.kg)<1e-6?t:{...(t||{L:null}),w:e.kg,r:t&&t.why!=='nowy'&&e.kg<t.w?t.r:lo||1,why:'reczny',jak:0}}
export function mkEx(name,n,reps,e){ // ćwiczenie do treningu: cel na dziś liczy silnik progresu (nextT); bez historii dół zakresu i pusty ciężar
  const{lo,hi}=range(reps),t=e?cel(e):hi>0?nextT(name,lo,hi):null;
  return{name,goal:goalTxt(n,reps),reps:String(reps),...(e&&e.ss?{ss:e.ss}:{}),...(t?{note:'Goal today: '+tgo(name,t)+', '+whyT(t),tw:t.w,tr:t.r,why:t.why,...(t.jak?{jak:1}:{})}:{}),
    sets:[...Array(n)].map(()=>({w:t&&t.w>0?kg(t.w):'',r:t?(t.why==='nowy'?'':t.r):(lo||''),done:false}))}} // nowy ciężar: powtórzenia wpisuje się po serii
export const exNote=n=>((S.settings.exn||{})[nz(n)]||''); // stała notatka do ćwiczenia, np. ustawienie maszyny albo chwyt
export const restDef=n=>MAIN.test(n)?S.settings.restM||150:S.settings.rest||90; // przerwa na start, w sekundach (kto ustawił inną w starszej wersji, ma swoją); potem uczy się sama, core/nauka.js
export const restFor=n=>{const x=(S.settings.rx||{})[nz(n)];return x>0?x:restDef(n)}; // przerwa ćwiczenia: nauczona z treningów (albo ustawiona ręką w starszej wersji)
export const exReps=e=>e.reps||String(e.goal||'').split('×')[1]||''; // zakres powtórzeń ćwiczenia w treningu (starsze treningi mają go tylko w opisie celu)
// Zamienniki, gdy sprzęt jest zajęty: podobne ćwiczenia na te same mięśnie
export const ALT=[[wz(/na ławce/),['Dumbbell bench press','Incline barbell press','Incline dumbbell press','Dips','Machine chest fly']],
  [wz(/skosie/),['Incline dumbbell press','Incline barbell press','Dumbbell bench press','Cable chest fly']],
  [wz(/OHP|hantli siedząc|Arnolda|Landmine/),['Seated dumbbell press','Arnold press','Landmine press','Overhead press (OHP)']],
  [wz(/Przysiad|suwnic|Prostowanie nóg/),['Leg press','Bulgarian split squat','Barbell squat','Leg extension']],
  [wz(/Martwy|Hip thrust|Uginanie nóg/),['Romanian deadlift','Hip thrust','Lying leg curl','Deadlift']],
  [wz(/Wiosłowanie/),['Dumbbell row','Seated cable row','Machine row','T-bar row','Barbell row']],
  [wz(/Podciąganie|Ściąganie/),['Lat pulldown','Neutral-grip pull-up','Close-grip lat pulldown','Pull-up']],
  [wz(/Wznosy|Face pull|Odwrotne/),['Lateral raise','Cable lateral raise','Face pull','Cable rear delt fly']],
  [wz(/Prostowanie ramion|francuskie|poręczach/),['Triceps pushdown','Rope triceps pushdown','Overhead triceps extension','Skull crusher','Dips']],
  [wz(/Uginanie (ramion|hantli|na mod)|młotkowe/),['Barbell curl','Dumbbell curl','Hammer curl','Preacher curl']]];
export const alts=n=>{const o=new Set;for(const[re,l]of ALT)if(re.test(n))l.forEach(x=>o.add(x));o.delete(n);return[...o].slice(0,8)};
const SEK=/\d\s*s$/i,naS=n=>wz(/^plank/i).test(n)||Object.values(S.routines).some(p=>(p.ex||[]).some(e=>SEK.test(e.reps)&&same(e.name,n))); // ćwiczenie na czas: plank albo zakres „30-45 s” w planie
export const jp=n=>naS(n)?'s':'reps';
export const tg=(n,w,rp)=>((w>0?(BWX.test(n)?'+':'')+kg(w)+' kg':'bodyweight')+' × '+rp+(rp>0&&naS(n)?' s':'')).replace(/ /g,'\u00a0'),tgs=(n,w,rp)=>(w>0?(BWX.test(n)?'+':'')+kg(w)+' × '+rp:rp+' '+jp(n)).replace(/ /g,'\u00a0');
// Cel słownie z obiektu {w, r, why}: przy nowym ciężarze „ile dasz radę”; w skrócie (tgso) sam ciężar, gdy powtórzeń jeszcze nie znamy
export const AMR='as many as you can',tgo=(n,o)=>tg(n,o.w,o.why==='nowy'?AMR:o.r),tgso=(n,o)=>o.why==='nowy'||!(o.r>0)?((BWX.test(n)?'+':'')+kg(o.w)+' kg').replace(/ /g,'\u00a0'):tgs(n,o.w,o.r);
export function lastSets(name,skip){for(const w of wsorted()){if(w.id===skip||!w.end)continue;const e=w.ex.find(e=>same(e.name,name));if(e){const d=e.sets.filter(s=>s.done);if(d.length)return d}}return null}
export function best(name,skip){let b=0;for(const w of Object.values(S.workouts)){if(w.id===skip)continue;for(const e of w.ex)if(same(e.name,name))for(const s of e.sets)if(s.done&&!s.p)b=Math.max(b,e1(num(s.w),num(s.r)))}return b}
// Basen i inne cardio: wpis w S.workouts z kind:'cardio', minutami (min) i dystansem w metrach (m), bez ćwiczeń
export const CARDIO=['Swimming','Running','Cycling','Walking','Other cardio'];
export const cardios=()=>Object.values(S.workouts).filter(w=>w.kind==='cardio');
export const cdist=w=>w.m?(w.name==='Swimming'?r(w.m)+'\u00a0m':d1(w.m/1000)+'\u00a0km'):'';
export function cHabit(){ // dzień tygodnia, w który zwykle jest cardio (ostatnie 6 tygodni), jego nazwa i ile razy (ile); null, gdy brak
  const c={},n={};for(const w of cardios().sort((a,b)=>a.start-b.start))if(w.date>=shift(today(),-42)){const d=pd(w.date).getDay();c[d]=(c[d]||0)+1;n[d]=w.name}
  const b=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];return b?{d:+b[0],name:n[b[0]],ile:b[1]}:null}
export const doneWk=name=>Object.values(S.workouts).some(w=>w.end&&w.date>=monday()&&same(w.name,name));
/* Termin planu już załatwiony: zrobiony tego dnia, do 3 dni wcześniej albo wcześniej w tym samym tygodniu (kilka planów o tej samej nazwie: tylko tego dnia). Kto we wtorek zrobił sobotni Dół,
   w sobotę ma Górę, a nie drugi raz to samo. Trening zrobiony przed terminem, gdy poprzedni termin przepadł, to odrobiona zaległość, więc ten termin zostaje. Dzień przed terminem liczy się zawsze, bo tego samego treningu nie robi się dzień po dniu. */
export const tuz=(name,d)=>{const R=Object.values(S.routines).filter(x=>same(x.name,name)),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date<=d&&same(w.name,name)).map(w=>w.date).sort(),e=W[W.length-1],pn=shift(d,-((pd(d).getDay()+6)%7)); // pn: poniedziałek tygodnia z terminem
  if(e===d)return true;if(!e||R.length>1||e<shift(d,-3)&&e<pn)return false;if(e===shift(d,-1))return true;
  const c=(R[0]||{}).c,byl=c?c<=shift(d,-7):W.length>1;return!byl||W.some(x=>x<e&&(x>=shift(d,-10)||x>=shift(pn,-7)))};
/* W dniu planu x zrobiony trening w z planu na inny dzień tego tygodnia (wcześniejszy zaległy albo późniejszy z wyprzedzeniem): to zamiana kolejności, więc x dalej czeka.
   Zaległość z poprzedniego tygodnia zajmuje dzień x, bo inaczej treningów byłoby więcej niż w planie. Dwa plany na ten sam dzień to wybór, jeden wystarczy. */
const zamiana=(w,x)=>Object.values(S.routines).some(y=>{if(y.d==null||y.d===x.d||!same(y.name,w.name))return false;const t=shift(monday(),(y.d+6)%7);return t<w.date||tuz(y.name,t)});
export function missed(){ // plany do nadrobienia w tym tygodniu, najświeższy pierwszy; plan dodany w tym tygodniu (c, data dodania) liczy się od następnego
  const p=(new Date().getDay()+6)%7,m=monday(),g=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date>=m);
  return Object.values(S.routines).filter(x=>x.d!=null&&!(x.c>=m)&&(x.d+6)%7<p&&!g.some(w=>same(w.name,x.name)||w.date===shift(m,(x.d+6)%7)&&!zamiana(w,x))&&!tuz(x.name,shift(m,(x.d+6)%7))).sort((a,b)=>(b.d+6)%7-(a.d+6)%7||(a.o||0)-(b.o||0))}
export function nextPlan(){ // następny trening z planu, gdy dzisiejszy jest skończony: jutrzejszy, a gdy jutro nic nie ma, to zaległy z tego tygodnia
  const now=new Date().getDay(),t=today(),R=Object.values(S.routines),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date===t),dz=R.filter(x=>x.d===now&&!tuz(x.name,t)&&!doneWk(x.name)).sort((a,b)=>(a.o||0)-(b.o||0));
  if(dz[0]&&!W.length)return'today'+', '+dz[0].name; // skończony po północy: nowy dzień ma swój plan
  const zal=now?[...dz.filter(x=>W.every(w=>zamiana(w,x))),...missed()]:[]; // w niedzielę tydzień się kończy, a z nim zaległości
  for(let i=1;i<=7;i++){const d=(now+i)%7,x=R.filter(x=>x.d===d&&!tuz(x.name,shift(t,i))).sort((a,b)=>(a.o||0)-(b.o||0))[0];if(x&&(i===1||!zal.length))return(i===1?'tomorrow':WDL[d])+', '+x.name;if(zal.length)return zal[0].name+', missed'}return''}
/* ---------- który trening ---------- */
export const wkP=x=>x.d==null?9:(x.d+6)%7;
export const plany=()=>Object.values(S.routines).sort((x,y)=>wkP(x)-wkP(y)||(x.o||0)-(y.o||0));
export function domyslny(rs=plany()){ // dzisiejszy plan, dzisiejszy basen, w wolny dzień zaległy, a potem najbliższy; plany bez dni idą po kolei
  const t=today(),now=new Date().getDay(),ws=Object.values(S.workouts).filter(w=>w.end&&w.date===t),ch=cHabit();
  const dz=rs.find(x=>x.d===now&&!tuz(x.name,t));if(dz)return dz.id;
  if(!ws.length){if(ch&&ch.d===now)return'cardio';const m=missed()[0];if(m)return m.id}
  const za=x=>(x.d-now+6)%7,D=rs.filter(x=>x.d!=null).sort((a,b)=>za(a)-za(b)||(a.o||0)-(b.o||0)),nx=D.find(x=>!tuz(x.name,shift(t,za(x)+1)))||D[0];if(nx)return nx.id; // zrobiony wczoraj zamiast jutro nie wraca od razu
  const i=(w=>w?rs.findIndex(x=>same(x.name,w.name)):-1)(wsorted().find(w=>w.end&&!w.kind&&rs.some(x=>same(x.name,w.name))));
  return rs.length?rs[(i+1)%rs.length].id:null}
const TYPO=8; // tyle razy ciężar musi się różnić od zwykłego, żeby uznać go za literówkę (zgubiony przecinek albo cyfra to 10 razy)
export function sessions(name){ // zakończone treningi z tym ćwiczeniem, od najnowszego, z serią roboczą (w, r) i zakresem (lo, hi), gdy był
  const out=[],o=ld(name),all=[];
  for(const w of wsorted()){if(!w.end)continue;const e=w.ex.find(e=>same(e.name,name)),x=e&&work(e);if(x)all.push({w,e,x})}
  const ws=all.map(a=>a.x.w).sort((a,b)=>a-b),md=ws.length>3&&!BWX.test(name)?ws[ws.length>>1]:0; // od 4 treningów jedna literówka nie przesuwa mediany
  const typo=s=>md>0&&num(s.w)>0&&(num(s.w)>=md*TYPO||num(s.w)<=md/TYPO);
  for(let{w,e,x}of all){if(x.d.some(typo)){x=work({...e,sets:x.d.filter(s=>!typo(s))});if(!x)continue}
    const g=range(exReps(e));
    out.push({date:w.date,mx:Math.max(...x.d.map(s=>num(s.w))),...(g.hi>0?{lo:g.lo,hi:g.hi}:{}),imp:!!w.imp,w:x.w,r:x.r,rec:o===null?0:Math.max(0,...x.d.filter(s=>num(s.r)<=15).map(s=>e1(num(s.w)+o,num(s.r)))),
      ...(e.tr!=null?{tw:e.tw,tr:e.tr,why:e.why,miss:!hitT(x,e,o)||sily(w,name)}:{}),...(sily(w,name)?{zs:1}:{})})}
  return out;
}
// Serie, które da się dopisać po treningu: nieodhaczone, z kompletem liczb. Zwraca {e, s}; nowy ciężar „ile dasz radę” nie ma powtórzeń, więc odpada.
export const zPlanu=w=>w.ex.flatMap(e=>e.sets.filter(s=>!s.done&&num(s.r)>0&&!badNum(s.r,600)&&!badNum(s.w,999)&&!noKg(e.name,s.w)).map(s=>({e,s})));
export function dopis(name,lo,hi){ // najnowszy trening, w którym to ćwiczenie (w tym zakresie) ma tylko serie dopisane z planu, o ile nowszy niż ostatni odhaczony
  for(const w of wsorted()){if(!w.end)continue;const e=w.ex.find(e=>same(e.name,name));if(!e)continue;const g=range(exReps(e));if(lo!=null&&g.hi>0&&(g.lo!==lo||g.hi!==hi))continue;
    if(work(e))return null;const x=work(e,true);if(x)return{date:w.date,w:e.tr!=null?e.tw:x.w,r:e.tr!=null?e.tr:x.r,why:e.why||'powt',mx:x.w}}
  return null}
export function work(e,p=false){ // seria robocza ćwiczenia: najczęstszy ciężar od 90% najcięższego w górę i najmniej powtórzeń przy nim; p: tylko serie dopisane z planu
  const d=e.sets.filter(s=>s.done&&!!s.p===p&&num(s.r)>0&&!noKg(e.name,s.w));if(!d.length)return null;
  const mx=Math.max(...d.map(s=>num(s.w))),wk=d.filter(s=>num(s.w)>=mx-Math.abs(mx)*.1),cnt={};wk.forEach(s=>{const k=num(s.w);cnt[k]=(cnt[k]||0)+1});
  const w=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||b-a)[0];return{d,w,r:Math.min(...wk.filter(s=>num(s.w)===w).map(s=>num(s.r)))}}
// Ciężar możliwy, ale podejrzany (185 zamiast 85): ponad 1,5 raza więcej niż dotąd (z masą ciała przy dociążeniu) i co najmniej 10 kg więcej.
// Zwraca dotychczasowy najcięższy ciężar albo 0, gdy nie ma o co pytać: bez historii i przy celu z tym ciężarem.
export function oddW(name,w,tw=0){const mx=Math.max(0,...sessions(name).map(s=>s.mx),num(tw)),o=BWX.test(name)?bw()||70:0;
  return mx>0&&w-mx>=10&&w+o>1.5*(mx+o)?mx:0}
export const hitT=(x,e,o)=>{const a=x.w+(o||0)>0,b=e.tw+(o||0)>0;if(a!==b)return a; // cel bez ciężaru, a jest dołożony: zrobiony; cel z ciężarem, a seria bez: nie
  const sc=(w,r)=>w+(o||0)>0?e1(w+(o||0),r):r;return sc(x.w,x.r)>=sc(e.tw,e.tr)-1e-6}; // cel zrobiony: szacowany maks nie mniejszy niż z celu
export function adv(st,lo,hi,step,rec,main,o=0,nw=false,nm=''){ // jeden tydzień do przodu; o: waga ciała przy podciąganiu; nw: ćwiczenie bez ciężaru
  const big=bigStep(nm,st.w,step); // duży skok: bez cofania na mniejszy ciężar, a wyżej nowy ciężar „ile dasz radę”
  if(st.r<lo){if(!big&&st.w>0&&st.r<lo-2){const w=fl(e1(st.w+o,st.r)/(1+lo/30)-o,step);if(w>0)return{w,r:lo,why:'zakres'}} // daleko poniżej zakresu: ten sam szacowany maks na dole zakresu
    return{w:st.w,r:st.r+1,why:'powt'}} // tuż poniżej zakresu (albo po dużym skoku): najpierw powtórzenia
  const e=e1(st.w+o,st.r);
  if(main&&rec&&st.w+o>0&&e1(st.w+o+step,lo)<rec*.9)return{w:st.w+(e<rec*.8?2*step:step),r:Math.min(st.r,hi),why:'odbudowa'};
  if(st.r<hi)return{w:st.w,r:st.r+1,why:'powt'};
  if(nw)return{w:0,r:hi,why:'trudniej'};
  if(big)return{w:st.w+step,r:1,why:'nowy'}; // cel 1 powtórzenie: każdy wynik z nowym ciężarem to cel zrobiony
  return{w:st.w+step,r:lo,why:'ciezar'};
}
export function nextT(name,lo,hi){ // cel na najbliższy trening; null, gdy ćwiczenia nie ma jeszcze w historii
  const P=dopis(name,lo,hi),h=zHist(name,lo,hi);if(!P||h&&(Date.now()-pd(P.date))/864e5>42)return h;
  const t=h||{L:{date:P.date,w:P.w,r:P.r,rec:0},rec:0,o:ld(name)||0,nw:P.w<=0&&!BWX.test(name),reb:false,hold:holdOn(name)}; // ostatnio dopisane z planu: ten sam cel co wtedy
  return{...t,...((t.hold||preg())&&P.w>t.L.w?{w:t.L.w,r:Math.min(Math.max(t.L.r,lo),hi)}:{w:P.w,r:P.r}),why:P.why,jak:1}}
function zHist(name,lo,hi){ // cel z odhaczonych serii
  const all=sessions(name);if(!all.length)return null;
  const old=s=>(Date.now()-pd(s.date))/864e5>42,own=all.filter(s=>s.hi==null||(s.lo===lo&&s.hi===hi)),ss=own.length&&!old(own[0])?own:all; // ciąg celów tego zakresu; bez świeżego treningu w nim liczy się cała historia
  const rf=(S.settings.rf||{})[nz(name)],step=stepFor(name),main=MAIN.test(name),rec=Math.max(0,...all.filter(s=>!rf||s.date>=rf).map(s=>s.rec)),L=ss[0],o=ld(name)||0,nw=L.w<=0&&!BWX.test(name),reb=main&&!ss.slice(0,4).some(s=>s.miss||s.why==='lzej'),hold=holdOn(name),base={rec,L,o,nw,rf,reb,hold}; // reb: odbudowa tylko bez niedawnych porażek
  const lighter=s=>bigStep(name,s.w,step)?{w:s.w,r:Math.max(1,Math.min(s.r,hi)-2)}:(w=>s.w>0?{w,r:w>0?lo:Math.min(s.r,hi)}:{w:0,r:Math.max(1,Math.min(s.r,hi)-2)})(fl((s.w+o)*.9-o,step)); // 90% obciążenia; gdy nie ma czego zdjąć albo krok to duży skok, ten sam ciężar i 2 powtórzenia mniej
  if(old(L)){const t=lighter(L),B=ss.slice(0,8).find(s=>s.why==='przerwa'); // kolejna przerwa: nie niżej niż ciężar zrobiony po poprzedniej
    return{...(B&&!B.miss&&B.w>t.w&&B.w<=L.w&&(Date.now()-pd(L.date))/864e5<=120?{w:B.w,r:lo}:t),why:'przerwa',...base}}
  if(L.why==='lzej'){const P=ss.find(s=>s.why!=='lzej')||L,again=ss.slice(1,8).filter(s=>s.why==='lzej').length>0; // po lżejszym tygodniu: powrót do ciężaru sprzed niego
    return{w:again&&P.w>step&&!bigStep(name,P.w,step)?P.w-step:P.w,r:Math.min(Math.max(P.r,lo-2,1),hi),why:'powrot',...base}}
  const miss=(a,b)=>!a||a.why==='lzej'?false:a.zs?true:a.tr!=null?a.miss:!a.imp&&!!b&&!b.imp&&b.tr==null&&(t=>a.w<t.w||(a.w===t.w&&a.r<t.r))(adv({w:b.w,r:Math.min(b.r,hi)},lo,hi,step,rec,main,o,nw,name));
  if(miss(ss[0],ss[1])&&miss(ss[1],ss[2]))return main?{...lighter(L),why:'lzej',...base}:{w:L.w,r:Math.min(L.r,hi),why:'jakost',...base}; // pomocnicze (małe mięśnie): bez lżejszego tygodnia, cel to ostatni wynik
  // w ciąży i przy „Trzymaj ciężar” bez automatycznego dokładania ciężaru (dział treningowy i żywieniowy, 20 i 21 gru)
  const keep=t=>(hold||preg())&&t.w>L.w?{w:L.w,r:Math.min(Math.max(L.r,lo),hi),why:hold?'trzymaj':'ciaza'}:t;
  if(L.miss)return{...keep(L.why==='nowy'?{w:L.tw,r:1,why:'nowy'}:{w:L.tw,r:L.tr,why:'znowu'}),...base}; // cel nie wyszedł: ten sam cel jeszcze raz
  if(L.zs)return{...keep({w:L.w,r:Math.min(L.r,hi)}),why:'znowu',...base}; // zabrakło sił, a celu jeszcze nie było
  return{...keep(adv({w:L.w,r:Math.min(L.r,hi)},lo,hi,step,rec,reb,o,nw,name)),...base};
}
export function plan12(name,lo,hi){ // rozpiska na 12 tygodni; po nowym ciężarze „ile dasz radę” wynik jest nieznany, więc dalej tylko ten ciężar ('dalej', r 0)
  const t=nextT(name,lo,hi);if(!t)return null;const step=stepFor(name),main=MAIN.test(name),out=[{w:t.w,r:t.r,why:t.why}];let st=out[0];
  for(let i=1;i<12;i++){if(st.why==='nowy'||st.why==='dalej'){st={w:st.w,r:0,why:'dalej'};out.push(st);continue}
    const nx=adv(st,lo,hi,step,t.rec,i>=4?main:t.reb,t.o,t.nw,name);st=(t.hold||preg())&&nx.w>st.w?{w:st.w,r:Math.min(Math.max(st.r,lo),hi),why:t.hold?'trzymaj':'ciaza'}:nx;out.push(st)} // po 4 udanych tygodniach odbudowa wraca; w ciąży i przy „Trzymaj ciężar” ciężar stoi
  return{...t,out};
}
const preg=()=>((S.settings&&S.settings.prof)||{}).preg===1; // ciąża: cele treningowe bez dokładania ciężaru
export const whyT=t=>t.jak?WHY.jak:WHY[t.why];
export const WHY={jak:'last time the sets were filled in from the plan, so the target stays the same',reczny:'weight set by you',ciaza:'same weight during pregnancy, nothing is added automatically',trzymaj:'you are holding the weight (⋯ menu of the exercise), so no added kilograms',odbudowa:'you are getting back in shape, so more weight',powt:'one more rep',ciezar:'all reps done, so more weight',nowy:'the new weight is a big jump, so any result is good, then one more rep each week',lzej:'goal missed twice in a row, so a lighter week',jakost:'it didn\'t work out twice, so the goal is your last result',powrot:'after the lighter week you go back to the weight you had before it',znowu:'it didn\'t work out last time, so the same goal again',zakres:'weight converted to the reps in your plan',przerwa:'after a longer break you start lighter',trudniej:'top of the range, so slow the reps down or pick a harder version'};
export function routineEx(from){ // ćwiczenia z planów, w kolejności dni tygodnia (od dnia from, gdy podany), bez powtórek
  const wk=x=>x.d==null?9:from!=null?(x.d-from+7)%7:(x.d+6)%7,seen=new Set,out=[];
  for(const x of Object.values(S.routines).sort((a,b)=>wk(a)-wk(b)||(a.o||0)-(b.o||0)))for(const e of x.ex){const k=e.name.trim().toLowerCase();if(!seen.has(k)){seen.add(k);out.push({...range(e.reps),name:e.name,sets:e.sets,day:x.name})}}
  return out;
}
export function week1(name){ // poniedziałek tygodnia, od którego liczy się rozpiska
  const t=today(),mon=shift(t,-((new Date().getDay()+6)%7)),ss=sessions(name),P=dopis(name);
  return ss.length&&ss[0].date>=mon||P&&P.date>=mon?shift(mon,7):mon;
}
// tylko trening: jest plan albo trening, a nie ma celu kalorii ani jedzenia wpisanego w ostatnich 4 tygodniach
export const trainOnly=()=>!(S.settings.kcal>0)&&!!(Object.keys(S.routines).length||Object.keys(S.workouts).length)&&![...Array(28)].some((_,i)=>day(shift(today(),-i)).items.length);
export function regular(){ // seria dni z wpisanym jedzeniem (bez jedzenia: tygodni z treningiem), treningi w tym tygodniu i kalendarz 4 tygodni
  const t=today(),mon=shift(t,-((new Date().getDay()+6)%7)),start=shift(mon,-21),ws=Object.values(S.workouts).filter(w=>w.end&&!w.kind),cs=cardios(),cw=cs.filter(w=>w.date>=mon&&w.date<=t);
  let k=t,n=0;if(!day(k).items.length)k=shift(k,-1);while(day(k).items.length){n++;k=shift(k,-1)}
  const to=trainOnly(),has=m=>[...ws,...cs].some(w=>w.date>=m&&w.date<shift(m,7));
  if(to){let m=mon;n=0;if(!has(m))m=shift(m,-7);while(has(m)){n++;m=shift(m,-7)}} // bieżący tydzień bez treningu nie przerywa serii
  const wk=ws.filter(w=>w.date>=mon&&w.date<=t).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length;
  const cells=[...Array(28)].map((_,i)=>{const k=shift(start,i),f=day(k).items.length>0,w=ws.some(x=>x.date===k),c=!w&&cs.some(x=>x.date===k);return`<button data-a="idz" data-k="${k}"${k>t&&!f?' disabled':''} class="${[k>t&&!f?'x':'',f?'f':'',w?'w':'',c?'c':'',k===t?'t':''].filter(Boolean).join(' ')}" aria-label="${dshort(k)}">${pd(k).getDate()}</button>`}).join('');
  return`<div class="sec"><div class="sh"><h2>Consistency</h2></div><div class="card"><div class="stat"><div><b class="num">${n}</b><span>${to?pl(n,'week','weeks','weeks').replace(/^\d+\s/,'')+' in a row with a workout':(n===1?'day':'days')+' logged in a row'}</span></div><div><b class="num">${wk}${plan?' / '+plan:''}</b><span>${plan?'workouts this week':'workouts this week'}${cw.length?', plus '+cw.length+'\u00a0×\u00a0'+(cw.every(x=>x.name==='Swimming')?'swimming':'cardio'):''}</span></div></div><div class="cal">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}${cells}</div><div class="cap">${to?'A thick outline is a workout, a dashed one is swimming or cardio.':'Filled: food. Thick outline: workout. Dashed: cardio.'}</div></div></div>`;
}
