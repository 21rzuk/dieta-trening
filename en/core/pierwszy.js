/* Pierwszy ciężar w ćwiczeniu, którego jeszcze nie było: propozycja z tego, ile ktoś robi w podobnych. Bez DOM. Test: tests/pierwszy.js.
   Każde ćwiczenie ma przelicznik: ile kilogramów na sztandze, stosie albo w jednej ręce wychodzi przy tej samej sile, gdy ławka (góra) albo przysiad (dół) to 1.
   To orientacyjne liczby działu treningowego, ustawione raczej za nisko, bo wyciągi i maszyny różnią się między siłowniami. Zasady:
   1. Tylko ta sama połowa ciała: z ławki nie wychodzi przysiad.
   2. Najpierw ćwiczenia tego samego ruchu (pcham, ciągnę, kolano, biodro), a dopiero gdy ich nie ma, reszta tej połowy.
   3. Zapas 10%, liczone na środek zakresu powtórzeń, w dół do kroku ćwiczenia, sztangą nie mniej niż gryf.
   4. Liczą się ostatnie 120 dni i trwający trening. Bez podobnych ćwiczeń nie ma propozycji. */
import {plEx} from './jezyk.js?v=1.40.0';
import {S,active} from './state.js?v=1.40.0';
import {e1,nz,num,pd,today} from './util.js?v=1.40.0';
import {BAR,NOBAR,fl,ld,noKg,range,sessions,stepFor,work} from './trening.js?v=1.40.0';
// [nazwa, ruch, przelicznik]; pierwszy pasujący wiersz wygrywa. P: pcham, C: ciągnę, K: kolano, B: biodro
const TAB=[
  [/palce siedząc/i,'K',.35],[/palce/i,'K',.55],[/wykrok.*hantl|bułgarsk/i,'K',.2],[/wykrok/i,'K',.5],[/goblet/i,'K',.3],[/przysiad.*przodu/i,'K',.78],[/hack/i,'K',.8],[/przysiad.*smith/i,'K',.9],[/przysiad ze sztangą|^przysiad$/i,'K',1],
  [/suwnic/i,'K',1.5],[/prostowanie nóg/i,'K',.55],
  [/rumuńsk.*hantl/i,'P',.3],[/rumuńsk/i,'P',.8],[/dzień dobry/i,'P',.4],[/martwy ciąg/i,'P',1.1],[/hip thrust/i,'P',.9],[/uginanie nóg/i,'P',.36],
  [/ławce.*smith/i,'P',.9],[/^wyciskanie sztangi na ławce|^ław(a|ka)$/i,'P',1],[/^wyciskanie sztangi głową/i,'P',.95],[/^wyciskanie sztangi na skosie/i,'P',.8],[/^wyciskanie sztangi wąsko/i,'P',.82],[/OHP|żołniersk|^wyciskanie sztangi siedząc/i,'P',.6],
  [/^wyciskanie hantli (na ławce|głową)/i,'P',.4],[/^wyciskanie hantli na skosie/i,'P',.35],[/^wyciskanie hantli siedząc/i,'P',.26],[/^wyciskanie (hantli stojąc|Arnolda)/i,'P',.22],[/nad głowę na maszynie/i,'P',.5],[/^wyciskanie na maszynie/i,'P',.75],
  [/odwrotne.*maszyn/i,'C',.4],[/odwrotne/i,'C',.08],[/rozpiętki na maszynie/i,'P',.55],[/rozpiętki/i,'P',.15],
  [/wznosy bokiem na wyciągu/i,'P',.06],[/wznosy bokiem na maszynie/i,'P',.3],[/wznosy (bokiem|przodem)/i,'P',.11],
  [/francuskie hantlami/i,'P',.11],[/francuskie/i,'P',.34],[/ramion nad głową|ramion z linkami/i,'P',.32],[/prostowanie ramion/i,'P',.4],
  [/wiosłowanie hantlem/i,'C',.38],[/wiosłowanie do brody/i,'C',.4],[/T-sztang/i,'C',.6],[/wiosłowanie/i,'C',.8],[/ściąganie/i,'C',.72],[/narciarz/i,'C',.3],[/face pull/i,'C',.26],[/podciąganie/i,'C',1.1],
  [/młotkowe na wyciągu|uginanie ramion na/i,'C',.34],[/modlitewnik/i,'C',.28],[/uginanie (ramion ze sztangą|nachwytem)/i,'C',.36],[/uginanie (hantli na skosie|ramienia)/i,'C',.13],[/uginanie (ramion|młot)/i,'C',.16],
];
const DNI=120,gora=r=>r==='P'||r==='C';
export const miejsce=n=>{const t=TAB.find(x=>x[0].test(plEx(n)));return t?{ruch:t[1],k:t[2]}:null};
const med=l=>{const s=[...l].sort((a,b)=>a-b);return s[(s.length-1)>>1]}; // przy parzystej liczbie ta niższa
export function pierwszy(name,reps){ // kilogramy na pierwszą serię albo 0, gdy nie ma z czego policzyć
  const m=miejsce(name),{lo,hi}=range(reps||'8-12');if(!m||!noKg(name,'')||!(hi>0))return 0;
  const naz=new Map,t=+pd(today()),a=active();
  for(const w of Object.values(S.workouts))if(w.ex&&(w.end?t-pd(w.date)<=DNI*864e5:w===a))for(const e of w.ex)naz.set(nz(e.name),e.name);
  const L=[];for(const n of naz.values()){const x=miejsce(n),o=ld(n);if(!x||o===null||gora(x.ruch)!==gora(m.ruch))continue;
    const e=a&&a.ex.find(e=>nz(e.name)===nz(n)),d=e&&work(e),s=sessions(n).filter(q=>t-pd(q.date)<=DNI*864e5).slice(0,3).map(q=>e1(q.w+o,q.r));
    if(d&&d.d)s.push(e1(d.w+o,d.r));const v=Math.max(0,...s);if(v>0)L.push({ruch:x.ruch,s:v/x.k})}
  if(!L.length)return 0;const T=L.filter(x=>x.ruch===m.ruch),st=stepFor(name),w=fl(med((T.length?T:L).map(x=>x.s))*m.k*.9/(1+(lo+hi)/60),st);
  return BAR.test(name)&&!NOBAR.test(name)?Math.max(20,w):Math.max(st,w)}
