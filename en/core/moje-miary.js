/* Moja miska: ilość raz poprawiona zostaje na następny raz. „Miska owsianki” to 300 g tylko do pierwszej poprawki na 450; potem znaczy 450, a „dwie miski” 900. Bez DOM.
   Zapis w S.settings.mm: nazwa produktu → {miara: gramy jednej}. Najwyżej 150 produktów, najdawniej poprawiane wypadają. */
import {nz} from './util.js?v=1.44.1';
export const LIMIT=150;
// miara wpisu ze zdania: [nazwa miary, ile ich]; „trochę” i „kilka” to nie miara, a porcję z garnka ustala liczba osób
export const miaraZ=x=>!x.jed||/^(trochę|porcja|g)$/.test(x.jed)||x.gr||x.kc||x.cz<1||!(x.n>0)||/(^|[^a-z])(kilk|pare |paru )/.test(nz(x.txt))?null:[x.jed,x.n*(x.wlk||1)];
/* Poprawka z `bylo` na `g` gramów. Równo dwa albo trzy razy tyle (i równo połowa) to zwykle „zjadłem dwa”, a nie większa sztuka, więc tego się nie uczy; tak samo skoku ponad czterokrotnego. */
export function uczMiary(mm,nazwa,mj,bylo,g){
  const jedna=mj&&g/mj[1],r=g/bylo,x=r<1?1/r:r;
  if(!(jedna>=.3&&jedna<=2000&&x>1.01&&x<=4)||Math.abs(x-Math.round(x))<.02&&x>1.5)return mm;
  const n=nz(nazwa),o={...mm},w={...o[n],[mj[0]]:Math.round(jedna*10)/10};delete o[n];o[n]=w;
  const K=Object.keys(o);while(K.length>LIMIT)delete o[K.shift()];return o}
