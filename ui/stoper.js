/* Stoper w ćwiczeniach na sekundy: na pulpicie treningu w miejscu dużego ptaszka stoi „Start”, a w czasie serii cały pasek to jeden przycisk z licznikiem.
   Stuknięcie w trakcie 3 sekund na ułożenie się odwołuje, a potem kończy serię i wpisuje tyle sekund, ile naprawdę minęło. Kto ruszy sekundy palcem albo z klawiatury,
   dostaje z powrotem ptaszek (reczne). Liczenie: core/stoper.js. Podpięcie: stoperInit w ui/app.js. */
import {PRZYG,faza,sygnal,wazny} from '../core/stoper.js?v=1.68.0';
import {active} from '../core/state.js?v=1.68.0';
import {lsGet,lsSet} from '../platform/store.js?v=1.68.0';
let st=null,reka=null,o={},iv=0;try{st=JSON.parse(lsGet('fit.stoper')||'null')}catch(e){} // st zostaje po odświeżeniu strony w połowie serii
const zap=()=>lsSet('fit.stoper',st?JSON.stringify(st):''),bieg=()=>{if(!iv)iv=setInterval(rys,200)};
export const stoperInit=x=>{o=x;if(st)bieg()}; // {IC, beep, ekran(): rysuje od nowa, stop(st, sek): koniec serii}
export const gdzieS=w=>{if(st&&!wazny(st,w,Date.now())){st=null;zap()}return st?[st.e,st.s]:null}; // seria, przy której biegnie stoper
export const zgas=()=>{if(st){st=null;zap()}};
// ktoś stuka inną serię: „Ustaw się” się odwołuje, bo nic jeszcze nie policzono, a gdy stoper liczy, seria zostaje i pasek mruga, bo najpierw trzeba stuknąć „Koniec”
export const trzyma=()=>{if(!st)return false;if(faza(st,Date.now()).odl){zgas();return false}const el=document.querySelector('.tr-sto');if(el){el.classList.remove('tr-mru');el.getBoundingClientRect();el.classList.add('tr-mru')}return true};
export const reczne=s=>{if(reka===s)return;reka=s;const b=document.querySelector('.set.nx [data-a=stoS]');if(b&&s){b.dataset.a='tick';b.className='ok';b.setAttribute('aria-label','Seria zrobiona');b.innerHTML=o.IC.ok}}; // sekundy z ręki: ptaszek
export const startB=(s,at)=>reka===s?'':`<button class="ok tr-go" data-a="stoS" ${at} aria-label="Start stopera">${o.IC.play}</button>`;
const stan=()=>{const f=faza(st,Date.now());return f.odl?['Ustaw się',f.odl,'Anuluj',0]:[st.cel?`Cel ${st.cel} s`:'Czas',f.sek+' s','Koniec',st.cel>0&&f.sek>=st.cel]};
export const pasek=()=>{const[a,b,c,k]=stan();return`<button class="tr-sto${k?' po':''}" data-a="stoK"><small>${a}</small><b class="num">${b}</b><small>${c}</small></button>`};
export function rys(){if(!gdzieS(active())){clearInterval(iv);iv=0;if(document.querySelector('.tr-sto'))o.ekran();return} // tylko liczby, bez rysowania ekranu od nowa
  const s=sygnal(st,Date.now());if(s){st.z=1;zap();if(s==='teraz')o.beep()}
  const el=document.querySelector('.tr-sto');if(!el)return;const[a,b,c,k]=stan(),x=el.children;[a,b,c].forEach((t,i)=>{if(x[i].textContent!==String(t))x[i].textContent=t});el.classList.toggle('po',!!k)}
export function rusz(x){st={...x,t0:Date.now()+PRZYG*1000};reka=null;zap();bieg()}
export function koniec(){if(!st)return;const f=faza(st,Date.now()),x=st;if(f.odl===PRZYG&&x.t0-Date.now()>PRZYG*1000-600)return; // drugie szybkie stuknięcie w „Start” jeszcze niczego nie odwołuje
  zgas();o.stop(x,f.sek||0)}
