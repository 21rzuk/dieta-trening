/* Minutnik do piekarnika: mrożonki, które robi się właściwie na jeden sposób. Dzwoni po KRÓTSZYM czasie z opakowania, bo dopiec można zawsze.
   Czasy z opisów producentów i sklepów (26 gru 2026), piekarnik góra-dół:
   Guseppe 13–16 min w 220° i Ristorante 11–13 w 220° (oetker.pl), Feliciana 13–16 w 200° (sezamo.ro), Don Peppe 12–16 w 200° (rohlik.cz),
   Bistro Baguette 13–15 w 220° (rohlik.cz), paluszki Frosta 13 w 220° (frosta.pl), frytki Aviko 20–25 w 220° (frisco.pl), nuggetsy 15–17 w 200° (iceland.co.uk).
   Inne pizze: 12 min w 220°, jak w PREP (core/foods.js). Własny czas po poprawce palcem: settings.piec[nz(nazwa)] w minutach. */
import {S} from './state.js?v=1.59.0';
import {nz} from './util.js?v=1.59.0';
const MRO=/mrozon|z zamrazarki|frozen/,
  NIE=/chips|chrup|wafl|flips|sos |sauce|stangen|przypraw|ciasto|spod |maka |ser do|krem|flavou?r|o smaku|smak |ziemniaczan.*pizz|corn|wypieki|makaron|bulk|rogal|pasta|placek|zapiekanka (ziemniacz|makaron)|slone|paluszki krab/,
  FIRMY=[[/gui?seppe|giuseppe/,13,220],[/ristorante/,11,220],[/feliciana/,13,200],[/don peppe/,12,200]];
/* o.kod: gotowy produkt z kodem kreskowym (pizza z lokalu kodu nie ma), o.mro: ktoś powiedział „mrożona”. Zwraca {co, m, s} albo null. */
export function piec(n,o={}){
  const s=nz(n),mro=o.mro||MRO.test(s);if(NIE.test(s))return null;let w=null;
  if(/pizz|guseppe|ristorante|feliciana/.test(s)){const f=FIRMY.find(x=>x[0].test(s));if(f||mro||o.kod)w={co:'Pizza',m:f?f[1]:12,s:f?f[2]:220}}
  else if(/paluszki rybne|fish ?finger/.test(s))w={co:'Paluszki',m:13,s:220};
  else if(/nugget/.test(s)){if(mro)w={co:'Nuggetsy',m:15,s:200}}
  else if(/frytk|fries/.test(s)&&!/smazon|kebab|stek|zestaw|z sosem|burger/.test(s)){if(mro||o.kod||/z piekarnika|oven/.test(s))w={co:'Frytki',m:20,s:220}}
  else if(/bistro baguette|zapiekank/.test(s)){if(mro||/bistro/.test(s))w={co:'Zapiekanka',m:13,s:220}}
  if(!w)return null;const u=(S.settings.piec||{})[s];
  return u>0&&u<=120?{...w,m:u,moj:1}:w}
/* „mrożona” powiedziane w zdaniu dotyczy tylko rzeczy, przy której stoi: „mrożona pizza i cola”, „frytki mrożone” */
export const mrozone=(txt,co)=>{const k={Pizza:'pizz',Frytki:'frytk',Nuggetsy:'nugget',Zapiekanka:'zapiekank'}[co];if(!k)return false;const re=new RegExp('mrozon\\S* (?:(?!(i|z|oraz|plus|do) )\\S+ )?'+k+'|'+k+'\\S* (?:(?!(i|z|oraz|plus|do) )\\S+ ){0,3}?(mrozon|z zamrazarki)');return String(txt||'').split(/[,;.\n]/).some(t=>re.test(nz(t)))};
export function pieczone(L,txt){for(const x of L){const y=piec(x.name,x)||piec(x.name,{mro:1});if(y&&(piec(x.name,x)||mrozone(txt,y.co)))return{...y,name:x.name}}return null}
export function piecUcz(n,m){const k=nz(n),b=S.settings.piec||{};S.settings.piec={...b,[k]:Math.max(1,Math.min(120,Math.round(m)))}}
