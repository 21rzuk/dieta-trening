/* Superseria: dwa ćwiczenia robione na zmianę, przerwa dopiero po obu. Do wyboru, nigdy sama z siebie. W planie i w treningu oba mają ten sam znacznik ss i stoją
   obok siebie; ćwiczenie, które straciło parę, traci też znacznik (porzadek). Przerw nie uczy się z nich, bo core/nauka.js bierze tylko sąsiednie serie jednego ćwiczenia. Bez DOM. */
export const para=(ex,i)=>ex[i]&&ex[i].ss?ex.findIndex((e,k)=>k!==i&&e.ss===ex[i].ss):-1;
export function porzadek(ex){ex.forEach((e,i)=>{const j=para(ex,i);if(e.ss&&(j<0||Math.abs(i-j)!==1||ex.filter(x=>x.ss===e.ss).length!==2))e._=1});for(const e of ex)if(e._){delete e._;delete e.ss}return ex}
export const rozlacz=(ex,i)=>{const j=para(ex,i);delete ex[i].ss;if(j>=0)delete ex[j].ss;return ex};
export function polacz(ex,i,j,id){ // j staje zaraz za i; dawne pary obu się rozchodzą
  const a=ex[i],b=ex[j];rozlacz(ex,i);rozlacz(ex,j);ex.splice(j,1);ex.splice(ex.indexOf(a)+1,0,b);a.ss=b.ss=id;return porzadek(ex)}
export function przenies(ex,a,b){ // ćwiczenie z miejsca a na b; para idzie razem, a zamiana wewnątrz pary zmienia tylko kolejność
  const p=para(ex,a),P=p>=0&&ex[p],[e]=ex.splice(a,1);ex.splice(b,0,e);
  if(P&&b!==p){ex.splice(ex.indexOf(P),1);ex.splice(ex.indexOf(e)+(p>a?1:0),0,P)}return porzadek(ex)}
/* Kto następny po serii ćwiczenia i: ten z pary, kto zrobił mniej serii, a przy remisie pierwszy. bez: druga połowa tej samej rundy, więc bez przerwy. null: para skończona albo jej nie ma. */
export function nastepne(ex,i){const j=para(ex,i);if(j<0)return null;const n=k=>ex[k].sets.filter(s=>s.done).length,c=[i,j].filter(k=>ex[k].sets.some(s=>!s.done)).sort((a,b)=>n(a)-n(b)||a-b)[0];
  return c==null?null:{i:c,bez:c!==i&&n(c)<n(i)}}
