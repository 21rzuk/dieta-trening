/* Ostatnie treningi jednego ćwiczenia: data i serie, od najnowszego. Bez DOM. Test: tests/partie.js. */
import {same,today,shift,nz} from './util.js?v=1.66.0';
import {S,wsorted} from './state.js?v=1.66.0';
import {sessions} from './trening.js?v=1.66.0';
export const ILE=5;
export function ostatnie(name,skip,ile=ILE){ // [{date, sets}]; skip: id trwającego treningu
  const o=[];for(const w of wsorted()){if(w.id===skip||!w.end||w.kind)continue;const sets=w.ex.filter(e=>same(e.name,name)).flatMap(e=>e.sets.filter(s=>s.done));if(sets.length)o.push({date:w.date,sets});if(o.length>=ile)break}return o}

/* Siła dawniej i teraz: seria robocza z treningu najbliższego 90 dniom temu (od 4 tygodni do 15) obok ostatniej. „Licz rekord od” odcina starsze.
   Nic, gdy ostatni raz był ponad 4 tygodnie temu: wtedy „teraz” byłoby nieprawdą. */
export function dawniej(name){const t=today(),rf=(S.settings.rf||{})[nz(name)]||'',L=sessions(name).filter(s=>s.date>=rf),n=L[0];if(!n||n.date<shift(t,-28))return null;
  const wiek=s=>Math.round((new Date(t)-new Date(s.date))/864e5),D=L.filter(s=>wiek(s)>=28&&wiek(s)<=105).sort((a,b)=>Math.abs(wiek(a)-90)-Math.abs(wiek(b)-90))[0];
  return D?{mies:Math.max(1,Math.min(3,Math.round(wiek(D)/30.4))),byl:D,jest:n}:null}
