/* Ostatnie treningi jednego ćwiczenia: data i serie, od najnowszego. Bez DOM. Test: tests/partie.js. */
import {same} from './util.js?v=1.55.0';
import {wsorted} from './state.js?v=1.55.0';
export const ILE=5;
export function ostatnie(name,skip,ile=ILE){ // [{date, sets}]; skip: id trwającego treningu
  const o=[];for(const w of wsorted()){if(w.id===skip||!w.end||w.kind)continue;const sets=w.ex.filter(e=>same(e.name,name)).flatMap(e=>e.sets.filter(s=>s.done));if(sets.length)o.push({date:w.date,sets});if(o.length>=ile)break}return o}
