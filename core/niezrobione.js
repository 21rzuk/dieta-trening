/* Serie, których nie odhaczono przed „Zakończ”. Zostają w treningu osobno, w polu nie: [{name, reps, tw, tr…, sets:[{w,r}], zs?:1}], więc w.ex to dalej
   same zrobione serie i nic innego w aplikacji nie musi o nich wiedzieć. zs: „zabrakło sił”, czyli cel tego ćwiczenia nie wyszedł (core/trening.js, sessions).
   Kto doda serię później, dostaje ją z powrotem w tych samych liczbach (ui/popraw-trening.js). Bez DOM. */
import {same} from './util.js?v=1.61.2';
export const nieOd=ex=>ex.map(({sets,okw,...e})=>({...e,sets:sets.filter(s=>!s.done).map(({w,r})=>({w,r}))})).filter(e=>e.sets.length);
export const zNie=(w,n)=>{if(n.length||w.nie)w.nie=n;return w}; // samo [] znaczy: wszystko odhaczone. Gdy tego pola brakuje, trening jest starszy (sprzed 26 gru 2026), z zeszytu albo powiedziany, i nie wiadomo, ile serii miał mieć
export const odetnij=w=>{const n=nieOd(w.ex);w.ex=w.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done)})).filter(e=>e.sets.length);w.nie=n;return w}; // koniec treningu: zrobione zostają w ex, reszta idzie do nie
export const ileNie=w=>(w.nie||[]).reduce((n,e)=>n+e.sets.length,0);
export const sily=(w,name)=>(w.nie||[]).some(e=>e.zs&&same(e.name,name));
/* W treningu bez tego pola nie wiadomo, czego brakuje, ale plan o tej samej nazwie mówi, ile serii miało być. Różnica z liczbami ostatniej zrobionej serii czeka w „Popraw serie”;
   dom: to tylko domysł, więc bez ptaszka albo „Zabrakło sił” nigdzie się nie zapisuje. */
export function zDomyslem(ex,plan){for(const e of ex){const p=plan.find(q=>same(q.name,e.name)),l=e.sets[e.sets.length-1];if(p&&l)for(let n=e.sets.length;n<Math.min(10,+p.sets||0);n++)e.sets.push({w:l.w,r:l.r,done:false,dom:1})}return ex}
export const wznow=(w,ex)=>{w.ex=ex.map(({zs,...e})=>({...e,sets:e.sets.map(({dom,...s})=>s)}));delete w.end;delete w.nie;return w}; // „Wróć do treningu”: ex z powrotem ze wszystkimi seriami
