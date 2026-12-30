/* Pierwszy ciężar w ćwiczeniu, którego jeszcze nie było: propozycja z tego, ile ktoś robi w podobnych. Bez DOM. Test: tests/pierwszy.js.
   Każde ćwiczenie ma przelicznik: ile kilogramów na sztandze, stosie albo w jednej ręce wychodzi przy tej samej sile, gdy ławka (góra) albo przysiad (dół) to 1.
   To orientacyjne liczby działu treningowego, ustawione raczej za nisko, bo wyciągi i maszyny różnią się między siłowniami. Zasady:
   1. Tylko ta sama połowa ciała: z ławki nie wychodzi przysiad.
   2. Ćwiczenie liczy się tylko z tak samo dużych albo większych (czwarta kolumna). Przelicznik małego ćwiczenia jest zaniżony, więc dzielenie przez niego zawyżałoby
      wynik: ze wspięć 80 kg wychodził przysiad 160. Sztangę liczą tylko duże ćwiczenia z wolnym ciężarem, bez nich nie ma propozycji.
   3. Najpierw ćwiczenia tego samego ruchu (pcham, ciągnę, kolano, biodro), zapas 10%. Dopiero gdy ich nie ma, reszta tej połowy, zapas 20%.
   4. Liczone na środek zakresu powtórzeń, w dół do kroku ćwiczenia, sztangą nie mniej niż gryf.
   5. Liczą się ostatnie 120 dni i trwający trening. Bez podobnych ćwiczeń nie ma propozycji. */
import {S,active} from './state.js?v=1.60.1';
import {e1,nz,num,pd,today} from './util.js?v=1.60.1';
import {BAR,NOBAR,fl,ld,noKg,range,sessions,stepFor,work} from './trening.js?v=1.60.1';
// [nazwa, ruch, przelicznik, wielkość]; pierwszy pasujący wiersz wygrywa. Ruch: 1 pcham, 2 ciągnę, 3 kolano, 4 biodro (cyfry, bo litery z tego pliku tłumaczy tools/en.js)
// Wielkość: 3 duże z wolnym ciężarem, 2 duże na maszynie albo wyciągu, 1 jeden staw i nogi z hantlami, 0 najmniejsze (wznosy, face pull, łydki)
const TAB=[
  [/bułgarsk.*smith|suwnicy jednonóż/i,3,.5,1],[/przysiad sumo z hantlem/i,3,.35,1],[/przysiad z hantlami|chodzone|zakrok|wejścia na/i,3,.2,1],
  [/rack pull/i,4,1.2,3],[/hip thrust na maszynie/i,4,.8,2],[/jednonóż z hantlem/i,4,.25,1],[/kettlebell swing/i,4,.2,1],[/uginanie nóg stojąc/i,4,.18,1],[/(odwodzenie|odrzut) nogi.*wyciąg/i,4,.08,0],[/odrzut nogi/i,4,.25,0],
  [/prostych nogach/i,4,.7,3],[/skosie.*smith/i,1,.7,2],[/nad głowę.*smith/i,1,.5,2],[/push press/i,1,.65,3],[/przenoszenie hantla/i,1,.25,1],[/wznosy bokiem siedząc/i,1,.09,0],[/wznosy przodem (na|z talerzem)/i,1,.13,0],
  [/jednorącz na wyciągu|ramion na wyciągu jednorącz/i,1,.13,0],[/kickback/i,1,.07,0],[/wyciągu podchwytem/i,1,.3,1],[/francuskie siedząc/i,1,.28,1],
  [/ściąganie drążka jednorącz|na wyciągu jednorącz/i,2,.3,1],[/wiosłowanie hantlami w opadzie/i,2,.3,3],[/wiosłowanie hantlami/i,2,.26,2],[/szrugsy na maszynie/i,2,.8,2],
  [/modlitewniku hantlem|na wyciągu tyłem/i,2,.13,1],[/łamaną/i,2,.34,1],[/spider/i,2,.24,1],
  [/palce siedząc/i,3,.35,0],[/palce/i,3,.55,0],[/wykrok.*hantl|bułgarsk/i,3,.2,1],[/wykrok/i,3,.5,2],[/goblet/i,3,.3,1],[/przysiad.*przodu/i,3,.78,3],[/hack/i,3,.8,2],[/przysiad.*smith/i,3,.9,2],[/przysiad ze sztangą|^przysiad$/i,3,1,3],
  [/suwnic/i,3,1.5,2],[/prostowanie nóg/i,3,.55,1],
  [/rumuńsk.*hantl/i,4,.3,1],[/rumuńsk/i,4,.85,3],[/dzień dobry/i,4,.4,2],[/martwy ciąg/i,4,1.1,3],[/hip thrust/i,4,.9,2],[/uginanie nóg/i,4,.36,1],
  [/ławce.*smith/i,1,.9,2],[/^wyciskanie sztangi na ławce|^ław(a|ka)$/i,1,1,3],[/^wyciskanie sztangi głową/i,1,.95,3],[/^wyciskanie sztangi na skosie/i,1,.8,3],[/^wyciskanie sztangi wąsko/i,1,.82,3],[/OHP|żołniersk|^wyciskanie sztangi siedząc/i,1,.6,3],
  [/^wyciskanie hantli (na ławce|głową)/i,1,.4,3],[/^wyciskanie hantli na skosie/i,1,.35,3],[/^wyciskanie hantli siedząc/i,1,.26,2],[/^wyciskanie (hantli stojąc|Arnolda)/i,1,.22,2],[/nad głowę na maszynie/i,1,.5,2],[/^wyciskanie na maszynie/i,1,.75,2],
  [/odwrotne.*maszyn/i,2,.4,1],[/odwrotne/i,2,.08,0],[/rozpiętki na maszynie/i,1,.55,1],[/rozpiętki/i,1,.15,0],
  [/wznosy bokiem na wyciągu/i,1,.06,0],[/wznosy bokiem na maszynie/i,1,.3,0],[/wznosy (bokiem|przodem)/i,1,.11,0],
  [/francuskie hantlami/i,1,.11,0],[/francuskie/i,1,.34,1],[/ramion nad głową|ramion z linkami/i,1,.32,1],[/prostowanie ramion/i,1,.4,1],
  [/wiosłowanie hantlem/i,2,.38,3],[/wiosłowanie do brody/i,2,.4,1],[/T-sztang/i,2,.6,2],[/wiosłowanie sztangą/i,2,.8,3],[/wiosłowanie/i,2,.8,2],[/ściąganie/i,2,.72,2],[/narciarz/i,2,.3,1],[/face pull/i,2,.26,0],[/podciąganie/i,2,1.1,3],
  [/młotkowe na wyciągu|uginanie ramion na/i,2,.34,1],[/modlitewnik/i,2,.28,1],[/uginanie (ramion ze sztangą|nachwytem)/i,2,.36,1],[/uginanie (hantli na skosie|ramienia)/i,2,.13,1],[/uginanie (ramion|młot)/i,2,.16,1],
];
const DNI=120,gora=r=>r<3;
export const miejsce=n=>{const t=TAB.find(x=>x[0].test(n));return t?{ruch:t[1],k:t[2],duze:t[3]}:null};
const med=l=>{const s=[...l].sort((a,b)=>a-b);return s[(s.length-1)>>1]}; // przy parzystej liczbie ta niższa
export function pierwszy(name,reps){ // kilogramy na pierwszą serię albo 0, gdy nie ma z czego policzyć
  const m=miejsce(name),{lo,hi}=range(reps||'8-12');if(!m||!noKg(name,'')||!(hi>0))return 0;
  const naz=new Map,t=+pd(today()),a=active();
  for(const w of Object.values(S.workouts))if(w.ex&&(w.end?t-pd(w.date)<=DNI*864e5:w===a))for(const e of w.ex)naz.set(nz(e.name),e.name);
  const L=[];for(const n of naz.values()){const x=miejsce(n),o=ld(n);if(!x||o===null||gora(x.ruch)!==gora(m.ruch)||x.duze<m.duze)continue;
    const e=a&&a.ex.find(e=>nz(e.name)===nz(n)),d=e&&work(e),s=sessions(n).filter(q=>t-pd(q.date)<=DNI*864e5).slice(0,3).map(q=>e1(q.w+o,q.r));
    if(d&&d.d)s.push(e1(d.w+o,d.r));const v=Math.max(0,...s);if(v>0)L.push({ruch:x.ruch,s:v/x.k})}
  if(!L.length)return 0;const T=L.filter(x=>x.ruch===m.ruch),st=stepFor(name),w=fl(med((T.length?T:L).map(x=>x.s))*m.k*(T.length?.9:.8)/(1+(lo+hi)/60),st);
  return BAR.test(name)&&!NOBAR.test(name)?Math.max(20,w):Math.max(st,w)}
