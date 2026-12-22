/* Rdzeń: paragon. Z tekstu paragonu (zdjęcie odczytane w telefonie albo wklejka) wyciąga nazwy produktów, rozwija skróty z kas
   i dopasowuje je do produktów, które są w telefonie. Bez DOM i bez sieci.
   Kolejność: pozycje(tekst) → nieJedzenie(nazwa) → dopasuj(nazwa, indeks(listy)); całość robi sprawdz(tekst, DB).
   Na końcu „Kupione ostatnio” (S.bought) i pamięć poprawek (S.par): zapisują się tylko nazwy, wartości i daty, nigdy tekst paragonu ani zdjęcie.
   Test: tests/paragon.js. */
import {nz,r,r1,shift,today} from './util.js?v=1.34.0';
import {S} from './state.js?v=1.34.0';
import {BASE,favOn,grp,recents} from './foods.js?v=1.34.0';
import {typG} from './miary.js?v=1.34.0';
export const kid=n=>'k:'+nz(n).replace(/\s+/g,' ').trim();
export const kupione=(t=today())=>Object.values(S.bought).filter(x=>x&&x.name&&x.x>=t&&!x.off);
export function kupLista(meal){ // kolejność: co zwykle trafia do posiłku, potem najnowszy zakup, potem kolejność z paragonu
  const rc=recents(meal),ix=n=>{const i=rc.findIndex(y=>nz(y.name)===nz(n));return i<0?1e9:i};
  return kupione().map(x=>{const y=rc[ix(x.name)];return{...x,g:y?y.g:x.g,src:'kupione',kup:1,i:ix(x.name)}}).sort((a,b)=>a.i-b.i||(a.d<b.d?1:a.d>b.d?-1:0)||a.o-b.o)}
