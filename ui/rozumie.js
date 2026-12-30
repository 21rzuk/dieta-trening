/* Rozumienie zdań: wszystko, co czyta słowa wpisane albo podyktowane, o jedzeniu i o treningu. To ponad jedna trzecia kodu, a pierwszy ekran nic z tego nie potrzebuje,
   więc wczytuje się dopiero z listą „Dodaj” albo z mikrofonem (rozum() w ui/app.js). Bez internetu działa tak samo: sw.js trzyma w pamięci wszystkie te pliki. */
export const VER='1.58.0'; // porównuje ją ui/app.js (taSama)
export {DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane} from '../core/zdanie.js?v=1.58.0';
export {zMenu} from '../core/pizza.js?v=1.58.0';
export {mowa,powtorki} from '../core/mowa.js?v=1.58.0';
export {sklad} from '../core/sklad.js?v=1.58.0';
export {poprawkaZ} from '../core/poprawka.js?v=1.58.0';
export {bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe} from '../core/kuchnia.js?v=1.58.0';
export {przepis} from '../core/przepis.js?v=1.58.0';
export {jedna,oczysc,rozdaj,zJaj} from '../core/czesc.js?v=1.58.0';
export {czastki,naPotem} from '../core/czastka.js?v=1.58.0';
export {bezGadki,gadka,notka} from '../core/notka.js?v=1.58.0';
export {slysze} from '../core/slysze.js?v=1.58.0';
export {ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto} from '../core/roznica.js?v=1.58.0';
export {niePokarm,rzadka,zwykle1} from '../core/nazwa.js?v=1.58.0';
export {planZ} from '../core/plan-zdanie.js?v=1.58.0';
export {slowoZ,szukaj} from '../core/szukaj.js?v=1.58.0';
export * as TZ from './zdanie-trening.js?v=1.58.0';
import {BASE} from '../core/foods.js?v=1.58.0';
import {cechyNazw,zdanie} from '../core/zdanie.js?v=1.58.0';
import {mowa} from '../core/mowa.js?v=1.58.0';
import {garnek} from '../core/kuchnia.js?v=1.58.0';
import {czastki} from '../core/czastka.js?v=1.58.0';
import {notkaTlo} from '../core/notka.js?v=1.58.0';
import {rzadkieTlo} from '../core/nazwa.js?v=1.58.0';
import {uslysz} from '../core/uslyszane.js?v=1.58.0';
import {czytajBaze,spisTlo,szukaj} from '../core/szukaj.js?v=1.58.0';
import * as TZ from './zdanie-trening.js?v=1.58.0';
/* Duża baza razem ze spisami, więc pierwsze szukanie niczego już nie układa. */
export function* baza(t){const x=yield*czytajBaze(t);yield*spisTlo(BASE,x.L);yield*rzadkieTlo(x);return x}
/* Przygotowanie w tle, zanim ktoś coś powie (rozgrzej w ui/app.js): lista rzeczy do rozpoznania, spis i wzory słów. Wzory przeglądarka układa przy pierwszym użyciu, osobno dla tekstu z polskimi literami i bez nich,
   więc są po dwa próbne zdania: o jedzeniu (J) i o treningu (T). Zdaniu z polskimi literami starczy pierwsze. Każdy krok trwa najwyżej 0,15 s na wolnym telefonie. Rzeczy z posiłku czytają się osobno, więc przy pierwszym
   zdaniu o jedzeniu idą też bez polskich liter („na śniadanie” i „skyr”). ka(): produkty do rozpoznania (KA w ui/app.js), ka(1) układa je, gdy ich nie ma. Test: tests/pierwsze-slowo.js, opis: docs/start.md. */
const PROBNE={J:['dwa jajka i chleb z masłem','jogurt i banan'],T:['ława 3 serie po 8, 80 kilo','przysiad 100 na 5 5 i 4']},ZA={J:0,T:0},el=s=>document.querySelector(s),ktory=()=>el('#tzq')?'T':'J'; // ZA: ile próbnych zdań już za nami
export const gotowe=KA=>KA&&ZA[ktory()]>(/[^\0-\xff]/.test(el('#tzq,#q')?.value)?0:1);
const kroki=(k,t,ka,zdP,oJedz,box)=>{const[a,b]=PROBNE.J,cale=t===a,rzecz=t=>[()=>garnek(t),()=>mowa(t),()=>czastki(t),()=>zdanie(t,ka()),()=>zdP(t)];
  return[()=>uslysz(t),()=>TZ.czyTrening(t),...k==='T'?rzecz(t):cale?[...rzecz(a),...rzecz(b)]:[],()=>TZ.mieszane(t,oJedz),...k==='T'?[()=>TZ.nowy(t),()=>TZ.rysuj(TZ.lista(TZ.nowy(t),t),'')]:[()=>szukaj(t,{BASE}),()=>box(t),...cale?[()=>box('na śniadanie '+b)]:[]]]};
/* Robota po kilka milisekund, w przerwach między klatkami: palec i klawiatura na nią nie czekają. czeka(pisze): czy na razie stoi; pisze: ktoś przed chwilą coś wpisał. cicho: w tle; przy otwartym mikrofonie większymi kawałkami. */
let klT=-1e4;addEventListener('input',()=>{klT=performance.now()},true);
export const wTle=(g,ok,czeka,cicho)=>{const krok=()=>{const a=performance.now();if(czeka(a-klT<350))return setTimeout(krok,cicho?120:30);let r;do r=g.next();while(!r.done&&performance.now()-a<(cicho&&el('#sheet.mow,#tzq')?20:7));if(!r.done)setTimeout(krok,0);else if(ok)ok(r.value)};krok()};
export function* robota(ka,...x){
  if(!ka()){yield*cechyNazw(BASE);if(!el('#q,#tzq'))return;ka(1);yield}yield*spisTlo(BASE);
  for(const k of ktory()==='T'?['T','J']:['J','T'])for(;ZA[k]<2;ZA[k]++){const t=PROBNE[k][ZA[k]];if(k==='J')yield*notkaTlo(t);for(const f of kroki(k,t,ka,...x)){if(!ka())return;try{f()}catch(e){}yield}}}
