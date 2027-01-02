/* Rdzeń: trening. Biblioteka ćwiczeń, gotowe plany, silnik progresu (sessions, adv, nextT, plan12), rozgrzewka i krążki,
   cardio, regularność. Bez DOM. Testy: tests/progres.js. */
import {badNum,d1,dlugo,dshort,e1,mala,monday,num,nz,pd,pl,r,same,shift,today} from './util.js?v=1.68.0';
import {S,day,wsorted} from './state.js?v=1.68.0';
import {sily} from './niezrobione.js?v=1.68.0';
import {CW} from './cwiczenia.js?v=1.68.0';
export const EXLIB=CW; // jedna lista: core/cwiczenia.js
/* Gotowe plany. Ćwiczenie to [nazwa, serie, zakres powtórzeń]; d to dzień tygodnia (1 = poniedziałek ... 6 = sobota, 0 = niedziela). */
// s: dawna nazwa dnia (do 1.52.0), żeby ten sam plan nie doszedł drugi raz pod nową
export const PACKS=[
{name:'Klatka, plecy, nogi, góra',ile:'4 dni',days:[
 {name:'Klatka',s:'Push',d:1,ex:[['Wyciskanie sztangi na ławce',4,'5-8'],['Wyciskanie żołnierskie (OHP)',3,'5-8'],['Wyciskanie hantli na skosie',3,'8-12'],['Wznosy bokiem',4,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12']]},
 {name:'Plecy',s:'Pull',d:2,ex:[['Podciąganie na drążku',4,'5-8'],['Wiosłowanie sztangą',4,'6-8'],['Ściąganie drążka wyciągu',3,'8-12'],['Face pull',3,'12-15'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Nogi',d:5,ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'6-10'],['Przysiad bułgarski',3,'8-12'],['Uginanie nóg leżąc',3,'10-12'],['Unoszenie nóg w zwisie',3,'10-15']]},
 {name:'Góra',d:6,ex:[['Wyciskanie sztangi na skosie',4,'6-10'],['Podciąganie chwytem neutralnym',3,'8-12'],['Wyciskanie Arnolda',3,'8-12'],['Wiosłowanie na wyciągu dolnym',3,'8-12'],['Rozpiętki na bramie',3,'12-15'],['Wznosy bokiem',3,'12-15'],['Uginanie młotkowe',3,'10-12'],['Prostowanie ramion z linkami',3,'10-12']]}]},
{name:'Góra i dół',ile:'4 dni',days:[
 {name:'Góra A',d:1,ex:[['Wyciskanie sztangi na ławce',4,'5-8'],['Wiosłowanie sztangą',4,'6-8'],['Wyciskanie żołnierskie (OHP)',3,'6-10'],['Podciąganie na drążku',3,'6-10'],['Wznosy bokiem',3,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Dół A',d:2,ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'8-10'],['Wypychanie na suwnicy',3,'10-12'],['Uginanie nóg leżąc',3,'10-12'],['Wspięcia na palce',4,'10-15'],['Allahy',3,'10-15']]},
 {name:'Góra B',d:5,ex:[['Wyciskanie hantli na skosie',4,'8-12'],['Ściąganie drążka wyciągu',4,'10-12'],['Rozpiętki na maszynie',3,'12-15'],['Wiosłowanie hantlem',3,'10-12'],['Wznosy bokiem',3,'12-15'],['Face pull',3,'12-15'],['Uginanie ramion z hantlami',3,'10-15'],['Wyciskanie francuskie',3,'10-12']]},
 {name:'Dół B',d:6,ex:[['Martwy ciąg',3,'3-5'],['Przysiad bułgarski',3,'8-12'],['Hip thrust',3,'8-12'],['Prostowanie nóg siedząc',3,'12-15'],['Uginanie nóg leżąc',3,'12-15'],['Wspięcia na palce',4,'10-15'],['Unoszenie nóg w zwisie',3,'10-15']]}]},
{name:'Całe ciało',ile:'3 dni',days:[
 {name:'Całe ciało A',d:1,ex:[['Przysiad ze sztangą',3,'5-8'],['Wyciskanie sztangi na ławce',3,'6-10'],['Wiosłowanie sztangą',3,'8-10'],['Wyciskanie żołnierskie (OHP)',2,'8-12'],['Uginanie nóg leżąc',2,'10-15'],['Allahy',3,'10-15']]},
 {name:'Całe ciało B',d:3,ex:[['Martwy ciąg',3,'3-5'],['Wyciskanie hantli na skosie',3,'8-12'],['Podciąganie na drążku',3,'6-10'],['Wypychanie na suwnicy',3,'10-12'],['Wznosy bokiem',3,'12-15'],['Uginanie ramion z hantlami',2,'10-15']]},
 {name:'Całe ciało C',d:5,ex:[['Przysiad bułgarski',3,'8-12'],['Pompki na poręczach',3,'6-12'],['Ściąganie drążka wyciągu',3,'10-12'],['Martwy ciąg rumuński',3,'8-10'],['Face pull',3,'12-15'],['Prostowanie ramion na wyciągu',2,'10-15']]}]},
{name:'Klatka, plecy, nogi',ile:'3–6 dni',days:[
 {name:'Klatka',s:'Push',ex:[['Wyciskanie sztangi na ławce',4,'6-10'],['Wyciskanie hantli na skosie',3,'8-12'],['Wyciskanie żołnierskie (OHP)',3,'8-10'],['Wznosy bokiem',3,'12-15'],['Prostowanie ramion na wyciągu',3,'10-12']]},
 {name:'Plecy',s:'Pull',ex:[['Podciąganie na drążku',4,'6-10'],['Wiosłowanie sztangą',4,'8-10'],['Ściąganie drążka wyciągu',3,'10-12'],['Face pull',3,'12-15'],['Uginanie ramion ze sztangą',3,'8-12']]},
 {name:'Nogi',s:'Legs',ex:[['Przysiad ze sztangą',4,'5-8'],['Martwy ciąg rumuński',3,'8-10'],['Wypychanie na suwnicy',3,'10-12'],['Uginanie nóg leżąc',3,'10-12'],['Wspięcia na palce',4,'10-15']]}]}];
export const PACKO=[2,1,3,0]; // kolejność na ekranie: od najprostszego; pusta zakładka Trening pokazuje trzy pierwsze
export const packD=(p,od)=>p.days.map(x=>x.d==null||od==null?x.d:(x.d-p.days[0].d+od+7)%7); // dni planu; „od” przesuwa je tak, żeby pierwszy trening wypadł tego dnia, a przerwy między treningami zostały
export const WD=['Nd','Pon','Wt','Śr','Czw','Pt','Sob'],WDL=['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'],WDG=['niedzieli','poniedziałku','wtorku','środy','czwartku','piątku','soboty'];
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
      czasie o krok niżej); w pomocniczych cel to ostatni wynik, bez zdejmowania ciężaru ('jakost'). Gdy i na lżejszym zabrakło powtórzeń
      albo sił, ten sam lżejszy cel jeszcze raz, a po nim powrót o krok niżej.
   4. Przerwa dłuższa niż 6 tygodni: start od 90% ostatniego ciężaru. Przy kolejnych takich przerwach (do 4 miesięcy) nie niżej
      niż ciężar zrobiony po poprzedniej, więc ćwiczenie robione co 7 tygodni nie traci 10% za każdym razem.
   5. Duży skok (krok to ponad 20% ciężaru, np. 5 → 7,5 kg): na górze zakresu nowy ciężar „ile dasz radę” ('nowy', cel 1 powtórzenie,
      więc każdy wynik to cel zrobiony), a potem +1 powtórzenie od tego, co wyszło, bez cofania na mniejszy ciężar. Lżejszy tydzień
      i przerwa przy takim kroku: ten sam ciężar, 2 powtórzenia mniej; powrót bez „o krok niżej”. Dział treningowy, 21 gru.
   6. „Trzymaj ciężar” (menu ⋯ ćwiczenia, settings.hold): kilogramy nie rosną same, powtórzenia do górnej granicy ('trzymaj'), także poniżej dawnej formy.
   7. To samo ćwiczenie w dwóch zakresach (np. 6–8 i 12–15) ma dwa osobne ciągi celów: liczy się ostatni trening w tym samym
      zakresie z 6 tygodni. Rekord jest wspólny. Treningi bez zapisanego zakresu należą do każdego ciągu.
   9. Serie dopisane z planu po treningu (s.p, „Dopisz N serii jak w planie” przy Zakończ) nie są dowodem, że cel wyszedł: nie podnoszą go,
      nie są chybione i nie robią rekordu. Ćwiczenie z samymi takimi seriami dostaje drugi raz ten sam cel ('jak'), aż ktoś odhaczy je sam.
      Liczą się tylko jako obecność, więc nie ma po nich „dłuższej przerwy”.
   8. Ciężar co najmniej 8 razy większy albo mniejszy niż zwykle (850 zamiast 85) to literówka i nie liczy się do celów ani rekordu.
  10. Przerwa 2–6 tygodni bez tego i bez podobnego ćwiczenia (poPrzerwie): od 14 dni ten sam ciężar i powtórzenia bez dokładania ('postoj'),
      od 21 dni w głównych ćwiczeniach ok. 95% ('poprz'), a zaraz po takim treningu dawny ciężar ('zprz'). Lżejszy trening po przerwie nie jest porażką.
      „Trzymaj ciężar” wygrywa: ciężar stoi. Ćwiczenie robione zwykle co 2–3 tygodnie (co najmniej dwa odstępy) nie ma przerwy.
      Przerwa zaraz po lżejszym tygodniu: jeszcze raz ten lżejszy ciężar, a dawny dopiero po nim.
  11. Ćwiczenia na czas (plank): zamiast +1 powtórzenia o 5 sekund dłużej, a poniżej 30 sekund o 2 (sekK).
   Rozpiska (plan12) mówi to samo, co wyjdzie z kolejnych nextT, gdy każdy cel jest zrobiony. Cel zapisuje się w ćwiczeniu treningu (tw, tr, why), więc silnik wie, co było zadane i czy wyszło. */
export const STEPS=[[/^Wznosy (bokiem$|bokiem siedząc|przodem)|^Odwrotne rozpiętki z hantlami/,1],[/^(Uginanie|Odwodzenie nogi|Odrzut nogi|Skręty).* na wyciągu|Pallof|Kickback|Face pull|Prostowanie ramion|Rozpiętki na bramie|Wznosy bokiem na wyciągu|Narciarz|Odwrotne/,1.25]];
export const stepDef=n=>{for(const[re,v]of STEPS)if(re.test(n))return v;return STEP};
export const stepFor=n=>{const o=((S.settings||{}).stp||{})[nz(n)];return o>0?o:stepDef(n)}; // krok ćwiczenia: nauczony z treningów (core/nauka.js) albo domyślny
export const MAIN=/^(?!Brzuszki|Rozpiętki|Wiosłowanie hantlami).*(ławce|skosie|OHP|Przysiad ze|Martwy|Wiosłowanie sztangą|Podciąganie na drążku|(hantli|sztangi) siedząc)/; // ciężkie wielostawowe: odbudowa formy i dłuższa przerwa
export const fl=(x,st)=>Math.max(0,Math.floor(x/st+1e-9)*st),kg=x=>String(Math.round(x*100)/100).replace('.',',');
// Podciąganie i dipy: w dzienniku ciężar to dociążenie, więc do liczenia siły dodaje się ostatnią zapisaną wagę ciała.
export const BWX=/Podciąganie(?! austral)|poręczach|Dipy/;
// Ćwiczenia ze sprzętem: puste kg to brak wpisu, a nie „masa ciała”. Szlif prosi o ciężar przy odhaczaniu serii, a serie zapisane kiedyś
// bez niego pomija w celach. Wpisane 0 znaczy naprawdę bez ciężaru, np. hip thrust z samą masą ciała.
export const LOADED=/sztang|hantl|gryf|maszyn|wyciąg|suwnic|link|bram|smith|kettl|landmine|hip thrust|modlitewnik|młotkow|martwy ciąg|wiosłowanie|wyciskanie|rozpiętki|wznosy(?! nóg)|face pull|ściąganie|narciarz|allahy|uginanie|prostowanie (ramion|nóg)|francuskie|arnolda|push press|rack pull|spider|pallof/i;
// Ćwiczenia, które umie liczyć Sędzia (core/sedzia.js), po nazwie. Skos, modlitewnik, Hack i jednonóż mają inny ruch, więc ich tu nie ma.
const SEDZ=[['lawka',/^(?!.*(skos|maszyn|francus|głow)).*(wyciskanie (sztangi |hantli )?(na ławce|leżąc|wąsko)|na ławce.*wyciskanie|^ława\b)/i],['przysiad',/^(?!.*(bułgar|hack|wykro|jednonóż|na jednej)).*przysiad/i],['ciag',/^(?!.*(jednonóż|na jednej)).*martwy ciąg/i],
  ['ohp',/^(?!.*(maszyn|leżąc|francus)).*(żołniersk|OHP|(sztangi|hantli) (siedząc|stojąc)|wyciskanie.*nad głowę|Arnolda)/i],['drazek',/^(?!.*(sztang|hantl|austral)).*podciąganie/i],['bok',/^(?!.*(wyciąg|maszyn)).*wznosy bokiem/i],
  ['uginanie',/^(?!.*(nóg|nog|skos|modlitew|maszyn)).*uginanie/i],['pompka',/^(?!.*(poręcz|maszyn|tyłem)).*pompki/i]];
export const sedzR=n=>(SEDZ.find(x=>x[1].test(n))||[])[0];
export const noKg=(n,w)=>String(w??'').trim()===''&&LOADED.test(n)&&!BWX.test(n);
// Duży skok ciężaru: krok to ponad 20% ciężaru (5 → 7,5 kg). Próg 20%, a nie 15%, żeby krok 1 kg przy 5 kg dalej dawał 6 × dół zakresu.
// Ćwiczenia z dociążeniem (BWX) nigdy, bo obciążeniem jest też masa ciała.
export const BIG=.2,bigStep=(n,w,step)=>!BWX.test(n)&&w>0&&step/w>BIG+1e-9;
export const holdOn=n=>!!(((S.settings||{}).hold||{})[nz(n)]); // „Trzymaj ciężar” z menu ⋯ ćwiczenia
export const bw=()=>tuRaz('bw',bw0),bw0=()=>{let m='';for(const k in S.days)if(k>m&&num(S.days[k].weight)>0)m=k;return m?num(S.days[m].weight):0};
export const ld=n=>BWX.test(n)?(bw()||null):0; // null: ćwiczenie z masą ciała, a wagi ciała jeszcze nie ma
// Sztanga olimpijska (gryf 20 kg): pod ciężarem roboczym podpowiedź, ile założyć na stronę, a w głównych bojach rozgrzewka.
export const BAR=/sztang|OHP|martwy ciąg|hip thrust/i,NOBAR=/T-sztang|łaman|\bEZ\b|[Uu]ginanie|hantl|maszyn/; // uginanie: zwykle stałe sztangielki albo łamana
export const PLATES=[25,20,15,10,5,2.5,1.25];
export const plates=x=>{const o=[];for(const p of PLATES)while(x>=p-1e-9){o.push(p);x-=p}return x>1e-6?'':o.map(kg).join(' + ')}; // krążki na jedną stronę, od największych
export function warm(n,w,juz){ // tekst pod ćwiczeniem: rozgrzewka (50%, 70%, 85% w dół do 2,5 kg) i ciężar na stronę gryfu z krążkami; '' gdy nie dotyczy; juz: seria robocza już była, więc bez rozgrzewki
  if(!(w>20)||!BAR.test(n)||NOBAR.test(n))return'';
  const sd=(w-20)/2,pp=plates(sd),side='Na stronę gryfu: '+kg(sd)+'\u00a0kg'+(pp&&pp!==kg(sd)?' ('+pp.replace(/ /g,'\u00a0')+')':'')+'.';if(juz||!MAIN.test(n)||w<40)return side;
  const L=[['gryf',10]];let p=20;for(const[f,rp]of[[.5,5],[.7,3],[.85,2]]){const x=fl(w*f,2.5);if(x>p&&x<w){L.push([kg(x),rp]);p=x}}
  return'Rozgrzewka: '+L.map(([a,b])=>a+'\u00a0×\u00a0'+b).join(', ')+'. '+side}
/* Cel klocka z planu. Ciężar ustawiony ręką (kg) obowiązuje na najbliższy raz: kd to data ostatniego treningu z tym ćwiczeniem w chwili zmiany,
   więc po następnym treningu liczy znowu silnik, już od nowego wyniku. */
export const kdOf=name=>(sessions(name)[0]||{}).date||'';
export function cel(e){const{lo,hi}=range(e.reps),t=hi>0?nextT(e.name,lo,hi):null;
  return e.kg==null||(e.kd||'')!==kdOf(e.name)||t&&Math.abs(t.w-e.kg)<1e-6?t:{...(t||{L:null}),w:e.kg,r:t&&t.why!=='nowy'&&e.kg<t.w?t.r:lo||1,why:'reczny',jak:0}}
export function mkEx(name,n,reps,e){ // ćwiczenie do treningu: cel na dziś liczy silnik progresu (nextT); bez historii dół zakresu i pusty ciężar
  const{lo,hi}=range(reps),t=e?cel(e):hi>0?nextT(name,lo,hi):null;
  return{name,goal:goalTxt(n,reps),reps:String(reps),...(e&&e.ss?{ss:e.ss}:{}),...(t?{note:'Cel na dziś: '+tgo(name,t)+', '+whyT(t),tw:t.w,tr:t.r,why:t.why,...(t.jak?{jak:1}:{})}:{}),
    sets:[...Array(n)].map(()=>({w:t&&t.w>0?kg(t.w):'',r:t?(t.why==='nowy'?'':t.r):(lo||''),done:false}))}} // nowy ciężar: powtórzenia wpisuje się po serii
export const exNote=n=>((S.settings.exn||{})[nz(n)]||''); // stała notatka do ćwiczenia, np. ustawienie maszyny albo chwyt
export const restDef=n=>MAIN.test(n)?S.settings.restM||150:S.settings.rest||90; // przerwa na start, w sekundach (kto ustawił inną w starszej wersji, ma swoją); potem uczy się sama, core/nauka.js
export const restFor=n=>{const x=(S.settings.rx||{})[nz(n)];return x>0?x:restDef(n)}; // przerwa ćwiczenia: nauczona z treningów (albo ustawiona ręką w starszej wersji)
export const exReps=e=>e.reps||String(e.goal||'').split('×')[1]||''; // zakres powtórzeń ćwiczenia w treningu (starsze treningi mają go tylko w opisie celu)
// Zamienniki, gdy sprzęt jest zajęty: podobne ćwiczenia na te same mięśnie
export const ALT=[[/^(?!Brzuszki|Wiosłowanie).*na ławce/,['Wyciskanie hantli na ławce','Wyciskanie sztangi na skosie','Wyciskanie hantli na skosie','Pompki na poręczach','Rozpiętki na maszynie']],
  [/^(?!Uginanie|Rozpiętki).*skosie/,['Wyciskanie hantli na skosie','Wyciskanie sztangi na skosie','Wyciskanie hantli na ławce','Rozpiętki na bramie']],
  [/OHP|hantli siedząc|Arnolda|Landmine/,['Wyciskanie hantli siedząc','Wyciskanie Arnolda','Landmine press','Wyciskanie żołnierskie (OHP)']],
  [/Przysiad|suwnic|Prostowanie nóg/,['Wypychanie na suwnicy','Przysiad bułgarski','Przysiad ze sztangą','Prostowanie nóg siedząc']],
  [/Martwy|Hip thrust|Uginanie nóg/,['Martwy ciąg rumuński','Hip thrust','Uginanie nóg leżąc','Martwy ciąg']],
  [/Wiosłowanie(?! do brody)/,['Wiosłowanie hantlem','Wiosłowanie na wyciągu dolnym','Wiosłowanie na maszynie','Wiosłowanie T-sztangą','Wiosłowanie sztangą']],
  [/Podciąganie|Ściąganie/,['Ściąganie drążka wyciągu','Podciąganie chwytem neutralnym','Ściąganie drążka wąsko','Podciąganie na drążku']],
  [/Wznosy|Face pull|Odwrotne/,['Wznosy bokiem','Wznosy bokiem na wyciągu','Face pull','Odwrotne rozpiętki na wyciągu']],
  [/Prostowanie ramion|francuskie|poręczach/,['Prostowanie ramion na wyciągu','Prostowanie ramion z linkami','Prostowanie ramion nad głową','Wyciskanie francuskie','Pompki na poręczach']],
  [/^Rozpiętki/,['Rozpiętki na maszynie','Rozpiętki na bramie','Rozpiętki z hantlami','Rozpiętki z hantlami na skosie']],
  [/Wykroki|Zakroki|Wejścia/,['Przysiad bułgarski','Wykroki z hantlami','Zakroki z hantlami','Wejścia na skrzynię z hantlami']],
  [/Wspięcia/,['Wspięcia na palce','Wspięcia na palce siedząc','Wspięcia na palce na suwnicy']],
  [/Uginanie (ramion|hantli|na mod)|młotkowe/,['Uginanie ramion ze sztangą','Uginanie ramion z hantlami','Uginanie młotkowe','Uginanie na modlitewniku']]];
export const alts=n=>{const o=new Set;for(const[re,l]of ALT)if(re.test(n))l.forEach(x=>o.add(x));o.delete(n);return[...o].slice(0,8)};
const SEK=/\d\s*s$/i,naS=n=>tuRaz('t'+n,()=>naS0(n)),naS0=n=>/^(plank|desk[ai](?![a-ząćęłńóśźż]))/i.test(n)||Object.values(S.routines).some(p=>(p.ex||[]).some(e=>SEK.test(e.reps)&&same(e.name,n))); // ćwiczenie na czas: plank albo zakres „30-45 s” w planie
export const sekK=r=>r<30?2:5; // o ile sekund dłużej co tydzień: jedna sekunda z 40 to 2,5%, a jedno powtórzenie z 10 to 10%
export const jp=n=>naS(n)?'s':'powt.';
export const tg=(n,w,rp)=>((w>0?(BWX.test(n)?'+':'')+kg(w)+' kg':'masa ciała')+' × '+rp+(rp>0&&naS(n)?' s':'')).replace(/ /g,'\u00a0'),tgs=(n,w,rp)=>(w>0?(BWX.test(n)?'+':'')+kg(w)+' × '+rp:rp+' '+jp(n)).replace(/ /g,'\u00a0');
// Cel słownie z obiektu {w, r, why}: przy nowym ciężarze „ile dasz radę”; w skrócie (tgso) sam ciężar, gdy powtórzeń jeszcze nie znamy
export const AMR='ile dasz radę',tgo=(n,o)=>tg(n,o.w,o.why==='nowy'?AMR:o.r),tgso=(n,o)=>o.why==='nowy'||!(o.r>0)?((BWX.test(n)?'+':'')+kg(o.w)+' kg').replace(/ /g,'\u00a0'):tgs(n,o.w,o.r);
/* razHist(f): na czas jednego rysowania f historia stoi ułożona według ćwiczeń, jednym przejściem. Po wyjściu z f nic nie zostaje, a w środku nikt treningów nie zmienia (docs/szybkosc.md). wpisy: {w, e, p} od najnowszego, p: pierwsze takie w treningu */
let H=null;
export function razHist(f){if(H)return f();H={W:null,M:null,s:new Map};try{return f()}finally{H=null}}
const tuRaz=(k,f)=>{if(!H)return f();let x=H.s.get(k);if(x===undefined)H.s.set(k,x=f());return x};
const trT=()=>H?H.W??=wsorted():wsorted();
export function wpisy(name){const k=mala(name);if(H&&H.M)return H.M.get(k)||[];
  const M=H?H.M=new Map:null,L=[];for(const w of trT())for(const e of w.ex){const n=mala(e.name);if(!M&&n!==k)continue;let a=L;if(M&&!(a=M.get(n)))M.set(n,a=[]);a.push({w,e,p:!a.length||a[a.length-1].w!==w})}
  return M?M.get(k)||[]:L}
export function lastSets(name,skip){let b=null,L=null;for(const id in S.workouts){const w=S.workouts[id];if(!w.end||w.id===skip||b&&!(w.start>b.start))continue;const e=w.ex.find(e=>same(e.name,name));if(e&&e.sets.some(s=>s.done)){b=w;L=e}}return L&&L.sets.filter(s=>s.done)}
export function best(name,skip){let b=0;for(const{w,e}of wpisy(name))if(w.id!==skip)for(const s of e.sets)if(s.done&&!s.p)b=Math.max(b,e1(num(s.w),num(s.r)));return b}
// Basen i inne cardio: wpis w S.workouts z kind:'cardio', minutami (min) i dystansem w metrach (m), bez ćwiczeń
export const CARDIO=['Basen','Bieganie','Rower','Spacer','Inne cardio'];
export const cardios=()=>Object.values(S.workouts).filter(w=>w.kind==='cardio');
export const cdist=w=>w.m?(w.name==='Basen'?r(w.m)+'\u00a0m':d1(w.m/1000)+'\u00a0km'):'';
export function cHabit(){ // dzień tygodnia, w który zwykle jest cardio (ostatnie 6 tygodni), jego nazwa i ile razy (ile); null, gdy brak
  const c={},n={};for(const w of cardios().sort((a,b)=>a.start-b.start))if(w.date>=shift(today(),-42)){const d=pd(w.date).getDay();c[d]=(c[d]||0)+1;n[d]=w.name}
  const b=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];return b?{d:+b[0],name:n[b[0]],ile:b[1]}:null}
export const doneWk=name=>{const m=monday();return Object.values(S.workouts).some(w=>w.end&&w.date>=m&&same(w.name,name))};
/* Termin planu już załatwiony: zrobiony tego dnia, do 3 dni wcześniej albo wcześniej w tym samym tygodniu (kilka planów o tej samej nazwie: tylko tego dnia). Kto we wtorek zrobił sobotni Dół,
   w sobotę ma Górę, a nie drugi raz to samo. Trening zrobiony przed terminem, gdy poprzedni termin przepadł, to odrobiona zaległość, więc ten termin zostaje. Dzień przed terminem liczy się zawsze, bo tego samego treningu nie robi się dzień po dniu. */
export const tuz=(name,d)=>{const R=Object.values(S.routines).filter(x=>same(x.name,name)),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date<=d&&same(w.name,name)).map(w=>w.date).sort(),e=W[W.length-1],pn=shift(d,-((pd(d).getDay()+6)%7)); // pn: poniedziałek tygodnia z terminem
  if(e===d)return true;if(!e||R.length>1||e<shift(d,-3)&&e<pn)return false;if(e===shift(d,-1))return true;
  const c=(R[0]||{}).c,byl=c?c<=shift(d,-7):W.length>1;return!byl||W.some(x=>x<e&&(x>=shift(d,-10)||x>=shift(pn,-7)))};
/* W dniu planu x zrobiony trening w z planu na inny dzień tego tygodnia (wcześniejszy zaległy albo późniejszy z wyprzedzeniem): to zamiana kolejności, więc x dalej czeka.
   Zaległość z poprzedniego tygodnia zajmuje dzień x, bo inaczej treningów byłoby więcej niż w planie. Dwa plany na ten sam dzień to wybór, jeden wystarczy. */
const zamiana=(w,x)=>Object.values(S.routines).some(y=>{if(y.d==null||y.d===x.d||!same(y.name,w.name))return false;const t=shift(monday(),(y.d+6)%7);return t<w.date||tuz(y.name,t)});
/* Przerwa a zaległość (docs/trening.md): gdy między treningami siłowymi mija co najmniej tydzień i przepadają co najmniej dwa terminy planu, to przerwa.
   Terminy z przerwy nie są do nadrobienia ani przed powrotem, ani po nim. Kto trenuje raz w tygodniu i opuścił jeden raz, dalej ma zwykłą zaległość. */
export const PRZ=7;
const daty=()=>Object.values(S.workouts).filter(w=>w.end&&!w.kind).map(w=>w.date).sort();
const dluga=(a,b)=>{const n=a?dniM(a,b):0;if(n<PRZ)return false;const D=new Set(Object.values(S.routines).filter(x=>x.d!=null).map(x=>x.d));let k=0;for(let i=1;i<n&&k<2;i++)if(D.has(pd(shift(a,i)).getDay()))k++;return k>1||!D.size};
const wPrzerwie=d=>{const D=daty();return dluga(D.filter(x=>x<=d).pop(),D.find(x=>x>d)||today())}; // termin d przepadł w przerwie
export const poPrz=d=>dluga(daty().filter(x=>x<d).pop(),d),trwaPrz=()=>dluga(daty().pop(),today()); // trening z dnia d jest pierwszy po przerwie; przerwa jeszcze trwa
function minione(){ // plany, których dzień w tym tygodniu minął bez treningu, najświeższy pierwszy; plan dodany w tym tygodniu (c, data dodania) liczy się od następnego
  const p=(new Date().getDay()+6)%7,m=monday(),g=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date>=m);
  return Object.values(S.routines).filter(x=>x.d!=null&&!(x.c>=m)&&(x.d+6)%7<p&&!g.some(w=>same(w.name,x.name)||w.date===shift(m,(x.d+6)%7)&&!zamiana(w,x))&&!tuz(x.name,shift(m,(x.d+6)%7))).sort((a,b)=>(b.d+6)%7-(a.d+6)%7||(a.o||0)-(b.o||0))}
export const missed=()=>tuRaz('m',missed0),missed0=()=>minione().filter(x=>!wPrzerwie(shift(monday(),(x.d+6)%7))); // z nich do nadrobienia
export function nextPlan(){ // następny trening z planu, gdy dzisiejszy jest skończony: jutrzejszy, a gdy jutro nic nie ma, to zaległy z tego tygodnia
  const now=new Date().getDay(),t=today(),R=Object.values(S.routines),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date===t),dz=R.filter(x=>x.d===now&&!tuz(x.name,t)&&!doneWk(x.name)).sort((a,b)=>(a.o||0)-(b.o||0));
  if(dz[0]&&!W.length)return'dziś'+', '+dz[0].name; // skończony po północy: nowy dzień ma swój plan
  const zal=now?[...dz.filter(x=>W.every(w=>zamiana(w,x))),...missed()]:[]; // w niedzielę tydzień się kończy, a z nim zaległości
  for(let i=1;i<=7;i++){const d=(now+i)%7,x=R.filter(x=>x.d===d&&!tuz(x.name,shift(t,i))).sort((a,b)=>(a.o||0)-(b.o||0))[0];if(x&&(i===1||!zal.length))return(i===1?'jutro':WDL[d].toLowerCase())+', '+x.name;if(zal.length)return zal[0].name+', do nadrobienia'}return''}
/* ---------- który trening ---------- */
export const wkP=x=>x.d==null?9:(x.d+6)%7;
export const plany=()=>Object.values(S.routines).sort((x,y)=>wkP(x)-wkP(y)||(x.o||0)-(y.o||0));
export function domyslny(rs=plany()){ // dzisiejszy plan, dzisiejszy basen, w wolny dzień zaległy (po przerwie ostatni, który przepadł: dalej tydzień idzie od niego po kolei), a potem najbliższy; plany bez dni idą po kolei
  const t=today(),now=new Date().getDay(),ws=Object.values(S.workouts).filter(w=>w.end&&w.date===t),ch=cHabit();
  const dz=rs.find(x=>x.d===now&&!tuz(x.name,t));if(dz)return dz.id;
  if(!ws.length){if(ch&&ch.d===now)return'cardio';const m=(trwaPrz()?minione():missed())[0];if(m)return m.id}
  const za=x=>(x.d-now+6)%7,D=rs.filter(x=>x.d!=null).sort((a,b)=>za(a)-za(b)||(a.o||0)-(b.o||0)),nx=D.find(x=>!tuz(x.name,shift(t,za(x)+1)))||D[0];if(nx)return nx.id; // zrobiony wczoraj zamiast jutro nie wraca od razu
  const i=(w=>w?rs.findIndex(x=>same(x.name,w.name)):-1)(wsorted().find(w=>w.end&&!w.kind&&rs.some(x=>same(x.name,w.name))));
  return rs.length?rs[(i+1)%rs.length].id:null}
const TYPO=8; // tyle razy ciężar musi się różnić od zwykłego, żeby uznać go za literówkę (zgubiony przecinek albo cyfra to 10 razy)
export const sessions=name=>tuRaz('s'+mala(name),()=>sesje(name));
function sesje(name){ // zakończone treningi z tym ćwiczeniem, od najnowszego, z serią roboczą (w, r) i zakresem (lo, hi), gdy był
  const out=[],o=ld(name),all=[];let mn=Infinity,mx=0;
  for(const{w,e,p}of wpisy(name)){const x=p&&w.end&&work(e,false,o);if(!x)continue;all.push({w,e,x});if(x.mx>mx)mx=x.mx;if(x.mn<mn)mn=x.mn}
  const md=mx>=mn*TYPO&&all.length>3&&!BWX.test(name)?all.map(a=>a.x.w).sort((a,b)=>a-b)[all.length>>1]:0; // od 4 treningów jedna literówka nie przesuwa mediany; bez ciężarów różnych 8 razy nie ma czego szukać
  const typo=k=>k>0&&(k>=md*TYPO||k<=md/TYPO);let tx=null,g=null; // zakres z poprzedniego treningu jest zwykle ten sam
  for(let{w,e,x}of all){if(md>0&&(typo(x.mx)||typo(x.mn))){x=work({...e,sets:e.sets.filter(s=>!typo(num(s.w)))},false,o);if(!x)continue}
    const t=exReps(e),zs=!!w.nie&&sily(w,name);if(t!==tx){tx=t;g=range(t)}
    const z={date:w.date,mx:x.mx};if(g.hi>0){z.lo=g.lo;z.hi=g.hi}z.imp=!!w.imp;z.w=x.w;z.r=x.r;z.rec=x.rec;
    if(e.tr!=null){z.tw=e.tw;z.tr=e.tr;z.why=e.why;z.miss=e.why!=='poprz'&&(!hitT(x,e,o)||zs)}if(zs)z.zs=1;out.push(z)}
  return out;
}
// Serie, które da się dopisać po treningu: nieodhaczone, z kompletem liczb. Zwraca {e, s}; nowy ciężar „ile dasz radę” nie ma powtórzeń, więc odpada.
export const zPlanu=w=>w.ex.flatMap(e=>e.sets.filter(s=>!s.done&&num(s.r)>0&&!badNum(s.r,600)&&!badNum(s.w,999)&&!noKg(e.name,s.w)).map(s=>({e,s})));
export const bylo=(name,lo,hi)=>wpisy(name).some(({w,e,p})=>p&&w.end&&work(e))||!!dopis(name,lo,hi); // czy nextT ma z czego liczyć cel
export function dopis(name,lo,hi){ // najnowszy trening, w którym to ćwiczenie (w tym zakresie) ma tylko serie dopisane z planu, o ile nowszy niż ostatni odhaczony
  for(const{w,e,p}of wpisy(name)){if(!p||!w.end)continue;const g=range(exReps(e));if(lo!=null&&g.hi>0&&(g.lo!==lo||g.hi!==hi))continue;
    if(work(e))return null;const x=work(e,true);if(x)return{date:w.date,w:e.tr!=null?e.tw:x.w,r:e.tr!=null?e.tr:x.r,why:e.why||'powt',mx:x.w}}
  return null}
export function work(e,p=false,o=null){ // seria robocza ćwiczenia: najczęstszy ciężar od 90% najcięższego w górę i najmniej powtórzeń przy nim; p: tylko serie dopisane z planu. Każda seria czytana raz: mx i mn to skrajne ciężary (mn bez zer), rec: szacowany maks z masą ciała o
  let ile=0,w=0,r=Infinity,mx=0,mn=Infinity,rec=0,W=null,R; // W i R dopiero, gdy ciężary są różne
  for(const s of e.sets){if(!s.done||!!s.p!==p)continue;const n=num(s.r);if(!(n>0))continue;const k=num(s.w);if(!k&&noKg(e.name,s.w))continue;
    if(!ile)w=k;else if(!W&&k!==w){W=Array(ile).fill(w);R=rs.slice(0,ile)}if(W){W.push(k);R.push(n)}rs[ile++]=n;
    if(n<r)r=n;if(k>mx)mx=k;if(k>0&&k<mn)mn=k;if(n<=15&&o!==null){const q=e1(k+o,n);if(q>rec)rec=q}}
  if(!ile)return null;if(W){const g=Math.max(...W),od=g-Math.abs(g)*.1;w=0;r=0;ile=0;
    for(const k of W){if(k<od||k===w&&ile)continue;let n=0,m=Infinity;for(let i=0;i<W.length;i++)if(W[i]===k){n++;if(R[i]<m)m=R[i]}if(n>ile||n===ile&&k>w){w=k;ile=n;r=m}}}
  return{w,r,mx,mn,rec}}
const rs=[];
// Ciężar możliwy, ale podejrzany (185 zamiast 85): ponad 1,5 raza więcej niż dotąd (z masą ciała przy dociążeniu) i co najmniej 10 kg więcej.
// Zwraca dotychczasowy najcięższy ciężar albo 0, gdy nie ma o co pytać: bez historii i przy celu z tym ciężarem.
export function oddW(name,w,tw=0){if(w-num(tw)<10)return 0;const mx=Math.max(0,...sessions(name).map(s=>s.mx),num(tw)),o=BWX.test(name)?bw()||70:0;
  return mx>0&&w-mx>=10&&w+o>1.5*(mx+o)?mx:0}
export const hitT=(x,e,o)=>{const a=x.w+(o||0)>0,b=e.tw+(o||0)>0;if(a!==b)return a; // cel bez ciężaru, a jest dołożony: zrobiony; cel z ciężarem, a seria bez: nie
  const sc=(w,r)=>w+(o||0)>0?e1(w+(o||0),r):r;return sc(x.w,x.r)>=sc(e.tw,e.tr)-1e-6}; // cel zrobiony: szacowany maks nie mniejszy niż z celu
export function adv(st,lo,hi,step,rec,main,o=0,nw=false,nm=''){ // jeden tydzień do przodu; o: waga ciała przy podciąganiu; nw: ćwiczenie bez ciężaru
  const sek=naS(nm),wyzej=sek?Math.min(st.r+sekK(st.r),Math.max(hi,st.r+1)):st.r+1,big=bigStep(nm,st.w,step),zeSkoku=big||bigStep(nm,st.w-step,step); // duży skok: wyżej nowy ciężar „ile dasz radę”; zeSkoku: na ten ciężar wchodzi się dużym skokiem (10 → 12,5), więc bez cofania na mniejszy
  if(st.r<lo){if(!zeSkoku&&st.w>0&&st.r<(sek?lo*.7:lo-2)){const w=fl(e1(st.w+o,st.r)/(1+lo/30)-o,step);if(w>0)return{w,r:lo,why:'zakres'}} // daleko poniżej zakresu: ten sam szacowany maks na dole zakresu
    return{w:st.w,r:wyzej,why:'powt'}} // tuż poniżej zakresu (albo po dużym skoku): najpierw powtórzenia
  const e=e1(st.w+o,st.r);
  if(main&&rec&&st.w+o>0&&e1(st.w+o+step,lo)<rec*.9)return{w:st.w+(e<rec*.8?2*step:step),r:Math.min(st.r,hi),why:'odbudowa'};
  if(st.r<hi)return{w:st.w,r:wyzej,why:'powt'};
  if(nw)return{w:0,r:hi,why:'trudniej'};
  if(big)return{w:st.w+step,r:1,why:'nowy'}; // cel 1 powtórzenie: każdy wynik z nowym ciężarem to cel zrobiony
  return{w:st.w+step,r:lo,why:'ciezar'};
}
export const nextT=(name,lo,hi)=>tuRaz('n'+lo+'|'+hi+'|'+name,()=>nextT0(name,lo,hi));
function nextT0(name,lo,hi){ // cel na najbliższy trening; null, gdy ćwiczenia nie ma jeszcze w historii
  const P=dopis(name,lo,hi),h=zHist(name,lo,hi);if(!P||h&&((Date.now()-pd(P.date))/864e5>42||h.why==='poprz'&&dniOd(P.date)>=21))return h;
  const t=h||{L:{date:P.date,w:P.w,r:P.r,rec:0},rec:0,o:ld(name)||0,nw:P.w<=0&&!BWX.test(name),reb:false,hold:holdOn(name),stoi:holdOn(name)||preg()}; // ostatnio dopisane z planu: ten sam cel co wtedy
  return{...t,...(t.stoi&&P.w>t.L.w?{w:t.L.w,r:Math.min(Math.max(t.L.r,lo),hi)}:{w:P.w,r:P.r}),why:P.why,jak:1}}
/* Podobne ćwiczenia, które przez przerwę trzymają siłę: kto co trzy tygodnie robi martwy ciąg, a co tydzień przysiady, nie miał przerwy. */
const GRUPA=[/wspięcia|łydk/i,/przysiad|suwnic|wykro|martwy|hip thrust|mostek|dzień dobry|prostowanie (nóg|grzbietu)|uginanie nóg/i,/wiosłowanie(?! do brody)|podciąganie|ściąganie|drążek/i,/uginanie|młotkow/i,/francusk|prostowanie ramion|pompki tyłem/i,/wyciskanie|OHP|pompki|poręcz|dipy|rozpiętki|landmine/i,/wznosy|face pull|narciarz|brody/i,/plank|allahy|unoszenie|zwis/i];
const grupa=n=>GRUPA.findIndex(re=>re.test(n)),dniM=(a,b)=>Math.round((pd(b)-pd(a))/864e5),dniOd=a=>dniM(a,today());
function dziura(name,od,dk){ // najdłuższa przerwa (w dniach) od dnia od do dnia dk bez tego i bez podobnego ćwiczenia; cardio się nie liczy
  if(dniM(od,dk)<14)return 0;const g=grupa(name),D=[...new Set(Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date>od&&w.date<dk&&w.ex.some(e=>(same(e.name,name)||g>=0&&grupa(e.name)===g)&&e.sets.some(s=>s.done))).map(w=>w.date))].sort();
  let a=od,m=0;for(const d of[...D,dk]){m=Math.max(m,dniM(a,d));a=d}return m}
function zwyklaP(name){ // co ile dni ktoś zwykle robi to ćwiczenie (mediana z ostatnich pięciu odstępów); serie dopisane z planu to też obecność, a jeden odstęp to jeszcze nie zwyczaj
  const D=[...new Set(wpisy(name).filter(({w,e})=>w.end&&e.sets.some(s=>s.done)).map(x=>x.w.date))].sort().reverse().slice(0,6),G=D.slice(1).map((d,i)=>dniM(d,D[i])).sort((a,b)=>a-b);return G.length>1?G[(G.length-1)>>1]:0}
function lzejszy(w,r,step,o){ // ok. 95% obciążenia, najbliższy krok w dół; gdy krok to ponad 10% ciężaru, ten sam ciężar i 2 powtórzenia mniej
  const c=w+o,x=Math.min(w-step,Math.round((c*.95-o)/step)*step);return w>0&&x>0&&step<=c*.1+1e-9?{w:Math.round(x*100)/100,r}:{w,r:Math.max(1,r-2)}}
function poPrzerwie(name,t,hi){ // zasada 10: cel po 14–42 dniach przerwy; bez przerwy zwraca t bez zmian
  const L=t.L;if(t.why==='przerwa'||t.why==='lzej'||dniOd(L.date)<14)return t;const d=dziura(name,L.date,today());if(d<14||d<=1.5*zwyklaP(name))return t;
  const z={w:L.w,r:Math.min(L.r,hi)},wyzej=['powt','ciezar','odbudowa','nowy'].includes(t.why),pw=t.why==='powrot'; // z: to, co ostatnio wyszło
  if(t.hold)return wyzej||pw||t.why==='znowu'?{...t,...z,why:'trzymaj'}:t;
  if(pw)return{...t,...z,why:'poprz',po:preg()?null:{w:t.w,r:t.r}}; // przerwa zaraz po lżejszym tygodniu: jeszcze raz ten lżejszy ciężar, a dawny dopiero po nim
  if(d>=21&&MAIN.test(name)&&L.why!=='poprz')return{...t,...lzejszy(z.w,z.r,stepFor(name),t.o),why:'poprz',po:preg()?null:z}; // druga taka przerwa zaraz po pierwszej już nie zdejmuje
  return wyzej||t.why==='zprz'?{...t,w:L.w,r:Math.min(L.r,hi),why:'postoj'}:t}
function zHist(name,lo,hi){const all=sessions(name),t=all.length?zHist0(name,lo,hi,all):null;return t&&poPrzerwie(name,t,hi)}
function zHist0(name,lo,hi,all){ // cel z odhaczonych serii
  const old=s=>(Date.now()-pd(s.date))/864e5>42,own=all.filter(s=>s.hi==null||(s.lo===lo&&s.hi===hi)),ss=own.length&&!old(own[0])?own:all; // ciąg celów tego zakresu; bez świeżego treningu w nim liczy się cała historia
  const rf=(S.settings.rf||{})[nz(name)],step=stepFor(name),main=MAIN.test(name),rec=Math.max(0,...all.filter(s=>!rf||s.date>=rf).map(s=>s.rec)),L=ss[0],o=ld(name)||0,nw=L.w<=0&&!BWX.test(name),bl=ss.slice(0,4).findIndex(s=>s.miss||s.why==='lzej'),reb=main&&bl<0,hold=holdOn(name),stoi=hold||preg(),base={rec,L,o,nw,rf,reb,od:bl<0?0:4-bl,hold,stoi},mniej=r=>Math.max(1,naS(name)?Math.floor(r*.9):r-2); // stoi: ciężar nie rośnie sam; // reb: odbudowa tylko bez niedawnych porażek; od: za ile udanych treningów wróci
  const lighter=s=>bigStep(name,s.w,step)?{w:s.w,r:mniej(Math.min(s.r,hi))}:(w=>s.w>0?{w,r:w>0?lo:Math.min(s.r,hi)}:{w:0,r:mniej(Math.min(s.r,hi))})(fl((s.w+o)*.9-o,step)); // 90% obciążenia; gdy nie ma czego zdjąć albo krok to duży skok, ten sam ciężar i 2 powtórzenia mniej (na czas: 90% sekund)
  if(old(L)){const t=lighter(L),B=ss.slice(0,8).find(s=>s.why==='przerwa'); // kolejna przerwa: nie niżej niż ciężar zrobiony po poprzedniej
    return{...(B&&!B.miss&&B.w>t.w&&B.w<=L.w&&(Date.now()-pd(L.date))/864e5<=120?{w:B.w,r:B.w<L.w?lo:Math.min(lo,L.r)}:t),why:'przerwa',...base}}
  const lz=i=>{while(ss[i]&&ss[i].why==='znowu')i++;return!!ss[i]&&ss[i].why==='lzej'}; // trening należy do lżejszego tygodnia: on sam albo jego powtórka
  const wroc=(again,P=ss.find((s,i)=>!lz(i))||L)=>({w:again&&P.w>step&&!bigStep(name,P.w,step)?P.w-step:P.w,r:Math.min(Math.max(P.r,lo-2,1),hi),why:'powrot'});
  if(lz(0)&&!L.zs&&!(L.miss&&L.r<L.tr)){const t=wroc(ss.slice(1,8).some(s=>s.why==='lzej')); // po lżejszym tygodniu: powrót do ciężaru sprzed niego; gdy i lżejszy nie wyszedł, ten sam lżejszy cel jeszcze raz, a po nim powrót o krok niżej
    if(L.w<=t.w)return{...t,...base}} // kto na lżejszym wziął więcej niż ten powrót, idzie dalej od tego, co zrobił
  if(L.why==='poprz'&&!L.zs&&!hold&&!preg()&&hitT(L,L,o)){const P=ss.find((s,i)=>s.why!=='poprz'&&!lz(i)); // lżejszy trening po przerwie wyszedł: od razu dawny ciężar
    if(P&&!hitT(L,{tw:P.w,tr:Math.min(P.r,hi)},o))return{w:P.w,r:Math.min(P.r,hi),why:'zprz',...base}}
  const miss=(a,b)=>!a||a.why==='lzej'||a.why==='poprz'?false:a.zs?true:a.tr!=null?a.miss:!a.imp&&!!b&&!b.imp&&b.tr==null&&dziura(name,b.date,a.date)<14&&(t=>a.w<t.w||(a.w===t.w&&a.r<Math.min(t.r,b.r+1)))(adv({w:b.w,r:Math.min(b.r,hi)},lo,hi,step,rec,false,o,nw,name)); // bez zadanego celu porażką jest dopiero zastój; mniej kilogramów, niż chciała odbudowa, to nie porażka, bo nikt o nie nie prosił
  if(miss(ss[0],ss[1])&&miss(ss[1],ss[2]))return main?{...lighter(L),why:'lzej',po:wroc(ss.slice(0,7).some(s=>s.why==='lzej')),...base}:{w:L.w,r:Math.min(L.r,hi),why:'jakost',...base}; // pomocnicze (małe mięśnie): bez lżejszego tygodnia, cel to ostatni wynik
  // w ciąży i przy „Trzymaj ciężar” bez automatycznego dokładania ciężaru (dział treningowy i żywieniowy, 20 i 21 gru)
  const keep=t=>stoi&&t.w>L.w?{w:L.w,r:Math.min(Math.max(L.r,lo),hi),why:hold?'trzymaj':'ciaza'}:t;
  if(L.miss)return{...keep(L.why==='nowy'?{w:L.tw,r:1,why:'nowy'}:{w:L.tw,r:L.tr,why:'znowu'}),...(lz(0)&&{po:wroc(true)}),...base}; // cel nie wyszedł: ten sam cel jeszcze raz
  if(L.zs)return{...keep({w:L.w,r:Math.min(L.r,hi)}),why:'znowu',...(lz(0)&&{po:wroc(true)}),...base}; // zabrakło sił, a celu jeszcze nie było
  return{...keep(adv({w:L.w,r:Math.min(L.r,hi)},lo,hi,step,rec,reb&&!hold,o,nw,name)),...base}; // „Trzymaj ciężar”: zamiast odbudowy kilogramami rosną powtórzenia; w ciąży cel poniżej dawnej formy po prostu stoi
}
export function plan12(name,lo,hi){ // rozpiska na 12 tygodni; po nowym ciężarze „ile dasz radę” wynik jest nieznany, więc dalej tylko ten ciężar ('dalej', r 0)
  const t=nextT(name,lo,hi);if(!t)return null;const step=stepFor(name),main=MAIN.test(name),out=[{w:t.w,r:t.r,why:t.why}];let st=out[0];
  for(let i=1;i<12;i++){if(st.why==='nowy'||st.why==='dalej'){st={w:st.w,r:0,why:'dalej'};out.push(st);continue}
    const wr=i===1&&t.po,nx=wr?{why:'zprz',...t.po}:adv(st,lo,hi,step,t.rec,!t.hold&&(main&&i>=(t.why==='lzej'?5:t.od||0)),t.o,t.nw,name);st=!wr&&t.stoi&&nx.w>st.w?{w:st.w,r:Math.min(Math.max(st.r,lo),hi),why:t.hold?'trzymaj':'ciaza'}:nx;out.push(st)} // po 4 udanych treningach odbudowa wraca; w ciąży i przy „Trzymaj ciężar” ciężar stoi, chyba że to powrót do dawnego
  return{...t,out};
}
const preg=()=>((S.settings&&S.settings.prof)||{}).preg===1; // ciąża: cele treningowe bez dokładania ciężaru
const WHYS={powt:'trochę dłużej',ciezar:'pełny czas, więc więcej kilogramów',nowy:'nowy ciężar to duży skok, więc każdy wynik jest dobry, a potem co tydzień trochę dłużej',zakres:'ciężar przeliczony na czas z planu',trudniej:'górna granica, więc zrób trudniejszą wersję'}; // to samo dla ćwiczeń na sekundy
export const sekT=n=>pl(n,'sekundę','sekundy','sekund');
export const whyT=(t,n='')=>{if(t.jak)return WHY.jak;if(!naS(n))return WHY[t.why];const d=t.why==='powt'&&t.L?t.r-t.L.r:0;return d>0?'o '+sekT(d)+' dłużej':WHYS[t.why]||WHY[t.why]};
export const WHY={jak:'ostatnio serie dopisane z planu, więc ten sam cel',reczny:'ciężar ustawiony przez Ciebie',ciaza:'w ciąży ten sam ciężar, bez automatycznego dokładania',trzymaj:'trzymasz ciężar (menu ⋯ ćwiczenia), więc bez dokładania kilogramów',odbudowa:'wracasz do formy, więc więcej kilogramów',powt:'o jedno powtórzenie więcej',ciezar:'komplet powtórzeń, więc więcej kilogramów',nowy:'nowy ciężar to duży skok, więc każdy wynik jest dobry, a potem co tydzień o jedno powtórzenie więcej',lzej:'dwa razy z rzędu bez celu, więc lżejszy tydzień',jakost:'dwa razy nie wyszło, więc cel to ostatni wynik',powrot:'po lżejszym tygodniu wracasz do ciężaru sprzed niego',znowu:'ostatnio nie wyszło, więc ten sam cel',zakres:'ciężar przeliczony na powtórzenia z planu',przerwa:'po dłuższej przerwie zaczynasz lżej',postoj:'po przerwie bez dokładania',poprz:'po przerwie na początek lżej',zprz:'powrót do ciężaru sprzed przerwy',trudniej:'górna granica, więc rób wolniej albo trudniejszą wersję'};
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
export function regular(go){ // go: strzałka; kafel z liczbami otwiera arkusz „Tydzień”
  // seria dni z wpisanym jedzeniem (bez jedzenia: tygodni z treningiem), treningi w tym tygodniu i kalendarz 4 tygodni
  const t=today(),mon=shift(t,-((new Date().getDay()+6)%7)),start=shift(mon,-21),ws=Object.values(S.workouts).filter(w=>w.end&&!w.kind),cs=cardios(),cw=cs.filter(w=>w.date>=mon&&w.date<=t);
  let k=t,n=0;if(!day(k).items.length)k=shift(k,-1);while(day(k).items.length){n++;k=shift(k,-1)}
  const to=trainOnly(),has=m=>[...ws,...cs].some(w=>w.date>=m&&w.date<shift(m,7));
  if(to){let m=mon;n=0;if(!has(m))m=shift(m,-7);while(has(m)){n++;m=shift(m,-7)}} // bieżący tydzień bez treningu nie przerywa serii
  const wk=ws.filter(w=>w.date>=mon&&w.date<=t).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length;
  const cells=[...Array(28)].map((_,i)=>{const k=shift(start,i),f=day(k).items.length>0,w=ws.some(x=>x.date===k),c=!w&&cs.some(x=>x.date===k);return`<button data-a="idz" data-k="${k}"${k>t&&!f?' disabled':''} class="${[k>t&&!f?'x':'',f?'f':'',w?'w':'',c?'c':'',k===t?'t':''].filter(Boolean).join(' ')}" aria-label="${dlugo(k)}${f?', jedzenie':''}${w?', trening':c?', cardio':''}">${pd(k).getDate()}</button>`}).join('');
  const ser=n?[n,to?pl(n,'tydzień','tygodnie','tygodni').replace(/^\d+\s/,'')+' z rzędu z treningiem':(n===1?'dzień':'dni')+' wpisów z rzędu']:0, // po przerwie bez wielkiego zera: sama druga liczba, a gdy i ona jest zerem, sam napis
    tr=n||wk||cw.length?[wk+(plan?' / '+plan:''),(plan?plan===1?'treningu':'treningów':pl(wk,'trening','treningi','treningów').replace(/^\d+\s/,''))+' w tym tygodniu'+(cw.length?', i '+cw.length+'\u00a0×\u00a0'+(cw.every(x=>x.name==='Basen')?'basen':'cardio'):'')]:0,K=[ser,tr].filter(Boolean);
  return`<div class="sec"><div class="sh"><h2>Regularność</h2></div><div class="card"><button class="stat" data-a="tydz" aria-label="Podsumowanie tygodnia${K.map(([a,b])=>'. '+(a+'').replace('/','z')+' '+b).join('')}">${go}${K.map(([a,b])=>`<div><b class="num">${a}</b><span>${b}</span></div>`).join('')||'<span style="margin:3px 0;grid-column:1/3">Podsumowanie tygodnia</span>'}</button><div class="cal">${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(x=>`<span>${x}</span>`).join('')}${cells}</div><div class="cap">${to?'Gruba obwódka to trening, przerywana to basen albo cardio.':'Pełny: jedzenie. Gruba obwódka: trening. Przerywana: cardio.'}</div></div></div>`;
}
