/* Serie na partię w ostatnich 7 dniach (góra arkusza „Progres”) i ostatnie treningi ćwiczenia pod „Ostatnio …”. Tylko rysowanie, liczenie: core/miesnie.js i core/ostatnie.js. */
import {dshort,today} from '../core/util.js?v=1.64.0';
import {tydzien,lezy} from '../core/miesnie.js?v=1.64.0';
import {ostatnie,dawniej} from '../core/ostatnie.js?v=1.64.0';
import {BWX,kg,tgs} from '../core/trening.js?v=1.64.0';
import {serTx} from './trening.js?v=1.64.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),pol=x=>String(Math.round(x));
const wiersze=()=>tydzien().map(x=>({...x,z:x.zw==null?0:Math.round(x.zw)})).filter(x=>x.ile>0||x.z>0);
export const partieB=()=>wiersze().length?'<button class="row addrow" data-a="seriePt">Serie na partię</button>':''; // wiersz w sekcji Progres na Treningu
export function partieH(){ // pełny pasek: ostatnie 7 dni, kreska: zwykle (średnia z 4 wcześniejszych tygodni)
  const L=wiersze();
  const mx=Math.max(...L.map(x=>Math.max(Math.round(x.ile),x.z))),pr=x=>(x/mx*100).toFixed(1)+'%';
  return`<p class="fh">Ostatnie 7 dni</p><div class="card ptg">${L.map(x=>`<div class="row"><span>${x.n}</span><i class="pgb" aria-hidden="true"><u style="width:${pr(Math.round(x.ile))}"></u>${x.z?`<em style="left:${pr(x.z)}"></em>`:''}</i><b>${pol(x.ile)}</b><small>${x.z?'zwykle '+x.z:''}</small></div>`).join('')}</div>`}
export const lezyT=w=>{const z=lezy(w);return z?` ${z.n}: ostatnio ${z.ile} dni temu, zwykle co ${z.zw}.`:''};
const rok=d=>dshort(d)+(d.slice(0,4)===today().slice(0,4)?'':' '+d.slice(0,4));
export const wierszeO=(n,L)=>`<ul class="osl">${L.map(x=>`<li><span>${rok(x.date)}</span><b>${esc(serTx(n,x.sets))}</b></li>`).join('')}</ul>`;
const STR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg>';
/* „Ostatnio 80 × 8, 8, 7” w trwającym treningu. Gdy treningów z tym ćwiczeniem było więcej, to przycisk: rozwinięty zamiast jednego wyniku pokazuje pięć, po jednym w wierszu. */
export function ostatnioH(n,skip,naReke,on){const L=ostatnie(n,skip);if(!L.length)return'';const t='Ostatnio'+(naReke?' na rękę':'');
  if(L.length<2)return`<p>${t}${naReke?':':''} ${esc(serTx(n,L[0].sets))}</p>`;
  return`<button class="ost" data-a="ostat" data-n="${esc(n)}" aria-expanded="${!!on}"><span>${on?t:t+(naReke?': ':' ')+esc(serTx(n,L[0].sets))}</span>${STR}</button>${on?wierszeO(n,L):''}`}
export const dawniejH=n=>{const x=dawniej(n);if(!x||ostatnie(n).some(o=>o.date===x.byl.date))return''; /* tamten trening jest na liście tuż pod spodem */ const R=x.byl.r===x.jest.r&&x.byl.w>0&&x.jest.w>0&&!BWX.test(n),t=s=>R?kg(s.w)+'\u00a0kg':tgs(n,s.w,s.r),a=t(x.byl),b=t(x.jest); /* te same powtórzenia: wystarczą kilogramy */ return`<p class="dwn">${['Miesiąc','Dwa miesiące','Trzy miesiące'][x.mies-1]} temu <b>${esc(a)}</b>, teraz ${a===b?'tyle samo':`<b>${esc(b)}</b>`}</p>`};
export const ostatnieH=n=>{const L=ostatnie(n);return L.length?wierszeO(n,L):''};
