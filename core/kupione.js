/* Kupione ostatnio: co jest w domu z paragonu albo z listy zakupów. Osobno od core/paragon.js, bo lista jest potrzebna na pierwszym ekranie, a czytanie paragonu nie.
   S.bought['k:'+nazwa] = {name, kcal, p, f, c, g, code?, d dzień zakupu, x do kiedy na liście, o kolejność z paragonu, u}. Bez ilości. Test: tests/paragon.js. */
import {nz,today} from './util.js?v=1.59.1';
import {S} from './state.js?v=1.59.1';
import {grp,recents} from './foods.js?v=1.59.1';
const TERMIN={pieczywo:4,drob:4,mieso:4,ryby:4,wedliny:10,mleko:10,jogurty:10,twarogi:10,smietana:10,dania:10,jajka:21,sery:21,napoje:21,owoce:7,warzywa:7};
const TRWALE=/mrozon|puszk|puszce|konserw|suszon|suche|suchy|sucha/;
export const termin=n=>TRWALE.test(nz(n))?60:TERMIN[grp(n)]||(grp(n)?60:14); // ile dni rzecz zostaje na liście
export const kid=n=>'k:'+nz(n).replace(/\s+/g,' ').trim();
export const kupione=(t=today())=>Object.values(S.bought).filter(x=>x&&x.name&&x.x>=t&&!x.off);
export function kupLista(meal){ // kolejność: co zwykle trafia do posiłku, potem najnowszy zakup, potem kolejność z paragonu
  const rc=recents(meal),ix=n=>{const i=rc.findIndex(y=>nz(y.name)===nz(n));return i<0?1e9:i};
  return kupione().map(x=>{const y=rc[ix(x.name)];return{...x,g:y?y.g:x.g,src:'kupione',kup:1,i:ix(x.name)}}).sort((a,b)=>a.i-b.i||(a.d<b.d?1:a.d>b.d?-1:0)||a.o-b.o)}
