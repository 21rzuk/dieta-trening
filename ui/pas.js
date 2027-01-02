/* ---------- pas: palec w bok po liczbie ----------
   Liczby na liście, którą się przewija (gramy, waga, minuty). W pionie palec dalej przewija ekran, w bok zmienia liczbę: w prawo więcej, w lewo mniej,
   krok co PX. Nad wierszem stoi linijka z dużą liczbą, a wskaźnik idzie nad palcem. Przy krawędzi ekranu liczba idzie dalej sama.
   Stuknięcie bez ruchu to K.tap (zwykle klawiatura) albo kolysz(). Drgnięcie jak w kole treningu: Android vibrate, iPhone systemowy przełącznik pod palcem.
   Dotyk, który zaczyna się na przełączniku, WebKit w całości oddaje przełącznikowi i strona się wtedy nie przewija, więc na iPhonie ruch w pionie
   przewijamy sami, z rozpędem (pion). Gdzie przewija system, zdarzenia nie są już cancelable i ten kod milczy.
   K[rodzaj] = {val(el), st(v,el), min, max, u, name(el), side(el,v), live(el,v), save(el,v), tap(el,x,y)} albo {of(el)}, gdy zakres i krok zależą od pola; jed(v): jednostka odmieniana z liczbą
   pasN to ten sam chwyt, tylko przezroczysty: leży na zwykłym polu z liczbą (duża liczba z − i +, serie w „Popraw serie”).
   hs-n (drgIn) to samo drgnięcie przy zwykłym przycisku: niewidoczny przełącznik leży na nim, a stuknięcie przechodzi na przycisk tuż przed hs-n.
   Safari po ruchu palca i tak wysyła z przełącznika kliknięcie, dlatego koniec dotyku po ruchu jest odwoływany: lista się przewija, nic się nie naciska. */
import {lsGet,lsSet} from '../platform/store.js?v=1.68.0';
const PX=12,SW='switch'in HTMLInputElement.prototype,fm=x=>String(Math.round(x*100)/100).replace('.',',');
let K={},o=null,rz=0; // rz: numer rozpędu, każdy nowy dotyk go zatrzymuje
const swi=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'';
const at=n=>{const k=1e-9;return Math.round((n>0?Math.floor(o.b/o.st+k)*o.st+n*o.st:n<0?Math.ceil(o.b/o.st-k)*o.st+n*o.st:o.b)*100)/100}; // n kroków od startu, po wielokrotnościach kroku
export const pas=(k,v,u,at='')=>`<pas-n class="gr" data-k="${k}" ${at}>${swi()}<b>${v}</b><i>${u}</i></pas-n>`;
export const pasN=(k,at='')=>`<pas-n class="nbp" data-k="${k}" ${at} aria-hidden="true">${swi()}<b></b></pas-n>`;
export const drgIn=()=>SW?`<hs-n class="hs">${swi()}</hs-n>`:'';
/* Podpowiedź bez napisu: liczba z linijką sama kołysze się w bok i pokazuje po drodze krok więcej i krok mniej. Rusza tylko tam, gdzie ktoś patrzy: przy liczbie, która pojawiła się po jego stuknięciu
   (porcja w miejscu „+”, dodany posiłek). Liczby, którą ktoś sam wpisał, powiedział albo ustawił, nie rusza, bo wygląda to na zmianę wpisu. Raz na otwarcie aplikacji, najwyżej trzy razy, a po pierwszym przesunięciu nigdy. Pokazane liczby to napis z CSS (data-w): wartość w polu i we wpisie stoi.
   fit.pas: ile razy była pokazana, 9 = ktoś już przesunął. Przy „ogranicz ruch” nie ma jej wcale. Stuknięta liczba bez K.tap (Zakupy, Stół) kołysze się zawsze. */
let podp=0,pt=0,dot=0,recz=0;const wid=new Set(),sw=new Set(),swoje=new Set(),klucz=el=>el.dataset.k+'|'+(el.dataset.id||el.dataset.j||''); // wid: liczby już widziane, sw: nowe od ostatniego sprawdzenia, swoje: ustawione przez człowieka; recz: ostatni dotyk padł przy otwartym polu z liczbą
const umie=()=>{podp=1;if(lsGet('fit.pas')!=='9')lsSet('fit.pas','9')},kcal=el=>el.parentNode&&el.parentNode.querySelector('.kc'),stoj=el=>{if(!el.classList.contains('kol'))return;el.classList.remove('kol');for(const b of[el.querySelector('b'),kcal(el)])if(b)delete b.dataset.w};
export const swoja=k=>{swoje.add(k)}; // liczba, którą ktoś powiedział albo wpisał w zdaniu
function zaraz(el){const k=klucz(el),c=K[el.dataset.k];if(podp||!el.classList.contains('gr')||el.dataset.k==='kl')return;if(recz&&!wid.has(k)||c&&c.sam&&c.sam(el))swoje.add(k);if(dot&&!swoje.has(k)&&(!wid.has(k)||el.closest('#sheet')))sw.add(k);wid.add(k);if(sw.size){clearTimeout(pt);pt=setTimeout(pokaz,600)}} // klocki mają swoje − i +
function pokaz(){const n=+lsGet('fit.pas')||0,S=new Set(sw);sw.clear();if(podp||o||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(n>2){podp=1;return}
  for(const el of document.querySelectorAll('pas-n.gr')){if(!S.has(klucz(el)))continue;const q=el.getBoundingClientRect(),e=q.width&&q.top>=0&&q.bottom<=innerHeight&&document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);if(!e||!el.contains(e))continue; // zasłonięta arkuszem albo komunikatem się nie liczy
    if(kolysz(el,1e-9,()=>lsSet('fit.pas',String(Math.max(n+1,+lsGet('fit.pas')||0)))))return podp=1}}
function kolysz(el,od,po){let c=K[el.dataset.k];if(c&&c.of)c=c.of(el);const v=c&&c.val(el);if(!(v>=od)||el.classList.contains('kol'))return;const b=el.querySelector('b'),st=c.st(v,el),kc=c.side&&kcal(el), // kalorie obok idą razem z liczbą, inaczej wygląda to na błąd
    nr=el.nr=(el.nr||0)+1,za=(ms,f)=>setTimeout(()=>{if(el.nr===nr&&el.isConnected&&el.classList.contains('kol'))f()},ms),daj=w=>()=>{const x=Math.min(c.max,Math.max(c.min,w));b.dataset.w=fm(x);if(kc)kc.dataset.w=parseInt(c.side(el,x))};
  el.classList.add('kol');za(150,daj(Math.floor(v/st+1e-9)*st+st));za(630,daj(Math.ceil(v/st-1e-9)*st-st));za(1130,()=>{delete b.dataset.w;if(kc)delete kc.dataset.w});za(1430,()=>{stoj(el);po&&po()});return 1}
function buzz(){const p=o;if(!SW){try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}return}
  const s=p.el.querySelector('input'),left=p.t0+230-performance.now();if(!s)return;if(left>0){p.tt=p.tt||setTimeout(()=>{p.tt=0;if(o===p)buzz()},left);return} // WebKit śledzi przełącznik dopiero po ok. 0,2 s dotyku
  p.sd=!p.sd;s.style.left=p.sd?'-300%':'300%';s.getBoundingClientRect()}
function open(){const q=o.el.closest('.row,.nb,.set,.klg').getBoundingClientRect(),d=o.dr=document.createElement('div'),W=o.W=innerWidth,w=Math.min(W-12,540),l=(W-w)/2,top=q.top-96;d.className='pas';d.setAttribute('aria-hidden','true');
  d.style.cssText=`left:${l}px;width:${w}px;top:${top>56?top:q.bottom+8}px;--x0:${o.x0-l}px;--px:${PX}px`;d.innerHTML=`<div><span></span><b></b><em></em></div><u></u><s></s><i></i>`;d.querySelector('span').textContent=o.k.name(o.el);document.body.append(d);o.el.classList.add('on')}
function draw(){const v=at(o.n),d=o.dr;d.querySelector('b').textContent=fm(v)+' '+(o.k.jed?o.k.jed(v):o.k.u);d.querySelector('em').textContent=o.k.side?o.k.side(o.el,v):'';d.querySelector('i').style.transform=`translateX(${o.n*PX}px)`;
  const s=d.querySelector('s');s.style.cssText=o.n<0?`right:calc(100% - var(--x0));width:${-o.n*PX}px`:`left:var(--x0);width:${o.n*PX}px`;o.el.querySelector('b').textContent=fm(v);if(o.k.live)o.k.live(o.el,v)}
function step(n){n=Math.min(o.hi,Math.max(o.lo,n));if(n===o.n)return;o.n=n;draw();buzz()}
function edge(){const p=o;if(!p||!p.on)return;const e=p.x>p.W-14?1:p.x<14?-1:0;if(e){p.x0-=e*PX;p.dr.style.setProperty('--x0',(parseFloat(p.dr.style.getPropertyValue('--x0'))-e*PX)+'px');step(p.n+e)}p.et=setTimeout(edge,110)} // palec przy krawędzi: linijka jedzie pod nim dalej; W z chwili otwarcia, bo innerWidth w środku ruchu układa stronę
function down(el,x,y){let k=K[el.dataset.k];if(k&&k.of)k=k.of(el);const b=k&&k.val(el);if(o||!(b>=0))return;stoj(el);const st=k.st(b,el),e=1e-9;
  o={el,k,b,st,x,x0:x,y,n:0,on:0,t0:performance.now(),lo:Math.ceil(k.min/st-e)-Math.ceil(b/st-e),hi:Math.floor(k.max/st+e)-Math.floor(b/st+e)}}
function pion(y,ev){if(ev.cancelable)ev.preventDefault();o.sc.scrollTop=o.s0+o.y0-y;o.h.push([ev.timeStamp,y]);if(o.h.length>8)o.h.shift()}
function rozped(p,kon){const b=p.h[p.h.length-1];let a=p.h.find(q=>b[0]-q[0]<90);if(a===b)a=p.h[p.h.length-2]||b;let v=kon-b[0]<60&&b[0]>a[0]?(a[1]-b[1])/(b[0]-a[0]):0,s=p.sc.scrollTop,t=performance.now(); // px na ms
  if(Math.abs(v)<.1)return;v=Math.max(-5,Math.min(5,v));const id=++rz,krok=q=>{if(id!==rz)return;const d=Math.max(0,Math.min(40,q-t));t=q;s+=v*d;v*=.998**d;p.sc.scrollTop=s; // hamuje jak system: 0,2% na milisekundę
    if(Math.abs(p.sc.scrollTop-s)<3&&Math.abs(v)>.03)requestAnimationFrame(krok)};requestAnimationFrame(krok)}
function move(x,y,ev){if(!o)return;const dx=x-o.x0,dy=y-o.y;o.x=x;if(o.sc)return pion(y,ev);
  if(!o.on){if(Math.hypot(dx,dy)>10)o.far=1;
    if(SW&&ev&&ev.cancelable&&Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){o.sc=o.el.closest('#sheet')||document.scrollingElement;o.s0=o.sc.scrollTop;o.y0=o.y+Math.sign(dy)*Math.min(Math.abs(dy),36);o.h=[[o.e0,o.y]];return pion(y,ev)}
    if(o.hs||Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return;o.on=1;umie();o.x0+=Math.sign(dx)*5;open();draw();edge()}
  if(ev&&ev.cancelable)ev.preventDefault();
  const p=(x-o.x0)/PX;if(Math.abs(p-o.n)>.6)step(Math.round(p))}
function up(ok,kon){const p=o;if(!p)return;clearTimeout(p.tt);clearTimeout(p.et);const v=p.hs?0:at(p.n);o=null;
  if(SW)setTimeout(()=>{const s=p.el.isConnected&&p.el.querySelector('input');if(s)s.outerHTML=swi()}); // świeży przełącznik: stary po geście przechwytuje następne stuknięcie gdzie indziej
  if(p.sc){if(ok)rozped(p,kon)}else if(p.hs)return;
  else if(p.on){p.el.classList.remove('on');p.dr.classList.add('off');setTimeout(()=>p.dr.remove(),260);if(ok&&v!==p.b)p.k.save(p.el,v);else if(p.k.live){p.el.querySelector('b').textContent=fm(p.b);p.k.live(p.el,p.b)}}
  else if(ok&&!p.far){if(p.k.tap){swoje.add(klucz(p.el));p.k.tap(p.el,p.x0,p.y)}else kolysz(p.el,0)}}
export function pasInit(kinds){K=kinds;for(const t of['pointerdown','keydown'])addEventListener(t,()=>{dot=1;recz=+!!document.querySelector('#sheet input[inputmode]')},{passive:true,capture:true});addEventListener('touchstart',()=>{rz++},{passive:true,capture:true});
  const T=e=>[...e.changedTouches].find(t=>t.identifier===(o&&o.id)),ruch=e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},
    zgub=(t,e)=>{if(!o.sc&&!o.on&&Math.hypot(t.clientX-o.x0,t.clientY-o.y)>10)move(t.clientX,t.clientY,e)}; // zajęty telefon potrafi oddać sam początek i koniec dotyku: szybkie pociągnięcie to dalej przewinięcie, nie stuknięcie
  customElements.define('hs-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1;let q=[0,0],dal=-1e9; // dal: kiedy skończył się ruch, po którym kliknięcie się nie liczy
    this.addEventListener('touchstart',e=>{if(e.touches.length>1)return;if(o)up(0);const t=e.changedTouches[0],x=t.clientX,y=t.clientY;q=[x,y];o={el:this,hs:1,k:{},id:t.identifier,e0:e.timeStamp,x,x0:x,y,n:0,on:0}},{passive:true});
    this.addEventListener('touchmove',ruch,{passive:false});
    this.addEventListener('touchend',e=>{const t=T(e);if(!t)return;zgub(t,e);if(o.far){e.preventDefault();dal=e.timeStamp}up(1,e.timeStamp)},{passive:false});this.addEventListener('touchcancel',e=>{if(T(e)){e.preventDefault();dal=e.timeStamp;up(0)}});
    this.addEventListener('click',e=>{e.stopPropagation();const b=this.previousElementSibling;if(b&&!b.disabled&&e.timeStamp-dal>500)setTimeout(()=>b.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:q[0],clientY:q[1]})))})}}); // po drgnięciu, z miejscem palca, bo drugie szybkie stuknięcie jest po nim rozpoznawane
  customElements.define('pas-n',class extends HTMLElement{connectedCallback(){zaraz(this);if(this.r)return;this.r=1; // nasłuch na samej liczbie, nie na dokumencie: przewijanie reszty ekranu nie czeka na skrypt
    this.addEventListener('touchstart',e=>{if(e.touches.length>1)return;if(o)up(0);const t=e.changedTouches[0];down(this,t.clientX,t.clientY);if(o){o.id=t.identifier;o.e0=e.timeStamp}},{passive:true});
    this.addEventListener('touchmove',ruch,{passive:false});
    this.addEventListener('touchend',e=>{const t=T(e);if(!t)return;e.preventDefault();zgub(t,e);up(1,e.timeStamp)},{passive:false});this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;e.preventDefault();down(this,e.clientX,e.clientY); // mysz na komputerze
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);up(e.type==='pointerup')};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}})}
