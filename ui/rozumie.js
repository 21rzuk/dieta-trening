/* Rozumienie zdań: wszystko, co czyta słowa wpisane albo podyktowane, o jedzeniu i o treningu. To ponad jedna trzecia kodu, a pierwszy ekran nic z tego nie potrzebuje,
   więc wczytuje się dopiero z listą „Dodaj” albo z mikrofonem (rozum() w ui/app.js). Bez internetu działa tak samo: sw.js trzyma w pamięci wszystkie te pliki. */
export const VER='1.57.0'; // porównuje ją ui/app.js (taSama)
export {DANIE,cechyNazw,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane} from '../core/zdanie.js?v=1.57.0';
export {zMenu} from '../core/pizza.js?v=1.57.0';
export {mowa,powtorki} from '../core/mowa.js?v=1.57.0';
export {sklad} from '../core/sklad.js?v=1.57.0';
export {poprawkaZ} from '../core/poprawka.js?v=1.57.0';
export {bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe} from '../core/kuchnia.js?v=1.57.0';
export {przepis} from '../core/przepis.js?v=1.57.0';
export {jedna,oczysc,rozdaj,zJaj} from '../core/czesc.js?v=1.57.0';
export {czastki,naPotem} from '../core/czastka.js?v=1.57.0';
export {bezGadki,gadka,notka,notkaTlo} from '../core/notka.js?v=1.57.0';
export {slysze} from '../core/slysze.js?v=1.57.0';
export {ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto} from '../core/roznica.js?v=1.57.0';
export {niePokarm,rzadka,rzadkieTlo,zwykle1} from '../core/nazwa.js?v=1.57.0';
export {planZ} from '../core/plan-zdanie.js?v=1.57.0';
export {uslysz} from '../core/uslyszane.js?v=1.57.0';
export {czytajBaze,rdzenieTlo,szukaj} from '../core/szukaj.js?v=1.57.0';
export * as TZ from './zdanie-trening.js?v=1.57.0';
