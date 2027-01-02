/* Arkusz „Tydzień” (core/tydzien.js): każda liczba obok poprzedniego tygodnia, niżej skąd białko i kalorie. Wejście: kafel z liczbami w Kalendarzu, akcja tydz w ui/app.js. */
import {d1,dshort,monday,pd,pl,shift,today} from '../core/util.js?v=1.67.0';
import {maDane,tydzien} from '../core/tydzien.js?v=1.67.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const zakres=m=>{const n=shift(m,6);return(pd(m).getMonth()===pd(n).getMonth()?pd(m).getDate():dshort(m))+'\u2013'+dshort(n)};
const gr=v=>v==null?v:v+'\u00a0g',kg=x=>{const v=d1(Math.abs(x));return(v==='0'?'':x<0?'−':'+')+v+'\u00a0kg'};
// w poniedziałek i wtorek nowy tydzień jest prawie pusty, więc otwiera się poprzedni
const start=()=>{const m=monday();return shift(m,2)>today()&&maDane(m)?shift(m,-7):m};
export function tydzHtml(k,strz){const x=tydzien(k||start()),{t,o}=x,w=(n,op,a,b)=>a==null&&b==null?'':`<div class="row"><div>${n}${op?`<small>${op}</small>`:''}</div><b>${a??'–'}</b><em>${b??'–'}</em></div>`;
  const lz=(a,b)=>a||b?[a,b]:[],W=w('Kalorie dziennie',t.kcal!=null&&'z '+pl(t.dni.length,'pełnego dnia','pełnych dni','pełnych dni'),t.kcal,o.kcal)+w('Białko dziennie','',gr(t.p),gr(o.p))+w('Treningi','',...lz(t.tr,o.tr))+
    w(t.basen&&o.basen?'Basen':'Cardio','',...lz(t.car,o.car))+w('Rekordy',esc(t.rek.length<5?t.rek.join(', '):t.rek.slice(0,3).join(', ')+' i '+pl(t.rek.length-3,'inne','inne','innych')),...lz(t.rek.length,o.rek.length))+w('Zmiana wagi','bez dziennych wahań',t.waga==null?null:kg(t.waga),o.waga==null?null:kg(o.waga));
  const L=(n,A)=>A.length?`<div class="fh">${n}</div><div class="card">${A.map(i=>`<div class="row"><div>${esc(i.n)}</div><b>${i.pr}%</b></div>`).join('')}</div>`:'';
  return`<div class="tyn"><button class="ib" data-a="tydz" data-k="${shift(x.mon,-7)}" aria-label="Tydzień wcześniej"${x.wstecz?'':' disabled'}>${strz}</button><b>${zakres(x.mon)}</b><button class="ib" data-a="tydz" data-k="${shift(x.mon,7)}" aria-label="Tydzień później"${x.dalej?'':' disabled'}>${strz}</button></div>`+
    (W?`<div class="card tyd"><div class="row tyg"><div></div><em>poprzedni</em></div>${W}</div>`:`<p class="cap">${x.je.length?'Średnia jest od dwóch pełnych dni.'+(x.je.includes(today())?' Dzisiejszy liczy się od jutra.':''):x.waga?'W tym tygodniu jest tylko waga.':'Brak wpisów w tym tygodniu.'}</p>`)+L('Skąd białko',x.bialko)+L('Skąd kalorie',x.kalorie)}
