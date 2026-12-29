/* ---------- przesun: wiersz listy przesuwany palcem jak mail ----------
   Pierwsze przesunięcie odsłania pole z boku (w lewo „Usuń”, w prawo „Podwój”), drugie w tę samą stronę albo stuknięcie w pole wykonuje. Przesunięcie z powrotem,
   stuknięcie w wiersz albo dotyk gdziekolwiek indziej zamyka. Pion zostaje systemowi (touch-action:pan-y), więc lista przewija się jak zwykle, a gramy (pas-n) mają swój gest.
   Płynność: pole leży nieruchomo pod wierszem, a rusza się tylko transform wiersza i podpisu, więc przeglądarka niczego nie układa od nowa. Po puszczeniu ruch przejmuje
   sprężyna z prędkością palca (jedz), policzona z góry i oddana jako animacja przeglądarce; palec może ją złapać w locie (gdzie). Wysokość zmienia się tylko przy usuwaniu.
   Bez drgnięcia na iPhonie: przełącznik, który drga, zabiera przewijanie i stuknięcia (patrz ui/pas.js), a wiersz zajmuje cały ekran.
   Pola powstają dopiero przy ruchu palca. przesInit({l:{html,go(id,x,y),out}, r:{...}}): out = wiersz wyjeżdża za ekran i zwija się przed go; bez out go działa od razu,
   a wiersz narysowany od nowa wraca z miejsca, w którym był stary. */
import {pyl} from './ruch-pyl.js?v=1.51.1';
const SZ=92,DRUGI=44,W0=.024; // szerokość odsłoniętego pola, droga drugiego przesunięcia, sztywność sprężyny (1/ms)
let K={},g=null,ot=null; // g: trwający gest, ot: odsłonięty wiersz {el,s}, s = -1 w lewo, 1 w prawo
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,tx=x=>`translateX(${x}px)`;
export const przes=(id,html)=>`<prz-n data-id="${id}">${html}</prz-n>`;
const rusza=el=>[el.firstElementChild,...el.querySelectorAll(':scope>.pzp>span')];
const gdzie=el=>el.sp?el.sp.f(performance.now()-el.sp.t0):el.x||0; // gdzie wiersz jest teraz, także w trakcie ruchu
function stop(el){if(!el.sp)return;clearTimeout(el.sp.tm);el.sp.an.forEach(a=>a.cancel());el.sp=null}
function strona(el,s){for(const b of el.querySelectorAll(':scope>.pzp'))b.style.visibility=+b.dataset.s===s?'visible':''} // widać tylko pole z tej strony
function ustaw(el,x){el.x=x;strona(el,Math.sign(x));for(const e of rusza(el))e.style.transform=x?tx(x):''}
function jedz(el,cel,v=0){const od=gdzie(el),a=od-cel,q=v+W0*a,z=Math.sign(a);stop(el); // sprężyna bez drgań: rusza z prędkością palca v (px na ms) i nie przejeżdża za cel, więc nie mignie pole z drugiej strony
  const f=t=>{const d=(a+q*t)*Math.exp(-W0*t);return d*z<=0?cel:cel+d};let T=0;while(T<600&&Math.abs(f(T)-cel)>.4)T+=8;
  if(calm()||T<16){ustaw(el,cel);return 0}
  ustaw(el,cel);strona(el,Math.sign(cel||od));const k=[];for(let t=0;t<T;t+=8)k.push({transform:tx(f(t))});k.push({transform:tx(cel)});
  el.sp={f:t=>t<T?f(t):cel,t0:performance.now(),an:rusza(el).map(e=>e.animate(k,T)),tm:setTimeout(()=>{el.sp=null;ustaw(el,cel)},T)};return T}
function pola(el){if(el.querySelector(':scope>.pzp'))return;for(const s of[-1,1]){const b=document.createElement('button');b.type='button';b.className='pzp '+(s<0?'l':'r');b.dataset.s=s;b.innerHTML=`<span><i>${K[s<0?'l':'r'].html}</i></span>`;el.append(b)}}
const znak=(el,go)=>el.classList.toggle('go',!!go);
function zamknij(el,v){if(ot&&ot.el===el)ot=null;el.classList.remove('ot','trz');znak(el);jedz(el,0,v)}
function odslon(el,s,v){if(ot&&ot.el!==el)zamknij(ot.el);ot={el,s};el.classList.remove('trz');el.classList.add('ot');znak(el);jedz(el,s*SZ,v)}
function wykonaj(el,s,x,y,v=0){const k=K[s<0?'l':'r'],id=el.dataset.id;if(el.classList.contains('kon'))return;ot=null;el.classList.remove('trz','ot');
  if(!k.out){const od=gdzie(el);znak(el);k.go(id,x,y);const n=el.isConnected?el:[...document.querySelectorAll('prz-n')].find(e=>e.dataset.id===id);if(!n)return;
    if(n!==el){pola(n);ustaw(n,od)}jedz(n,0,Math.min(0,v*s)*s);return}
  el.classList.add('kon');znak(el,1);if(calm())return k.go(id,x,y);
  if(s<0&&pyl(el,()=>k.go(id,x,y)))return;
  const T=jedz(el,s*el.offsetWidth,s*Math.max(1.4,v*s)),h=el.offsetHeight,zw=T*.45;el.animate([{height:h+'px'},{height:'0px'}],{duration:210,delay:zw,easing:'cubic-bezier(.3,0,.15,1)',fill:'both'});setTimeout(()=>k.go(id,x,y),zw+210)}
/* pokaz z „Co nowego”: wiersz sam odsłania najpierw jedno, potem drugie pole. Dotyk w dowolnym miejscu go kończy, a niczego nie usuwa ani nie podwaja. */
let nrP=0;
export async function pokazPrzes(el){const n=++nrP,cz=ms=>new Promise(r=>setTimeout(r,ms));pola(el);
  for(const s of[-1,1]){await cz(500);if(n!==nrP||!el.isConnected)return;odslon(el,s);await cz(1100);if(n!==nrP||!ot||ot.el!==el)return;zamknij(el)}}
function down(el,t,x,y,id){nrP++;if(el.classList.contains('kon')||t.closest('pas-n'))return;const s=ot&&ot.el===el?ot.s:0,q=el.getBoundingClientRect();
  g={el,s,x0:x,y0:y,x,on:0,go:0,pole:s<0?x>q.right-SZ:s>0&&x<q.left+SZ,id,h:[[performance.now(),x]]}} // pole: palec stoi na odsłoniętym polu
const opor=n=>innerWidth*(1-1/(n*.55/innerWidth+1)); // za szerokością pola wiersz idzie coraz ciężej, jak lista w iOS za końcem
function move(x,y,ev){if(!g)return;const dx=x-g.x0,dy=y-g.y0;
  if(!g.on){if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)||ev&&ev.cancelable===false){g=null;return}if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(dy))return; // cancelable false: system już przewija listę
    g.on=1;g.x0+=Math.sign(dx)*6;pola(g.el);g.b=gdzie(g.el);stop(g.el);g.el.classList.add('trz');if(ot&&ot.el!==g.el)zamknij(ot.el)}
  if(ev&&ev.cancelable)ev.preventDefault();
  const n=performance.now();g.x=x;g.h.push([n,x]);while(g.h.length>2&&n-g.h[0][0]>90)g.h.shift();
  let p=g.b+x-g.x0;if(g.s){if(p*g.s<0)p=0}else if(Math.abs(p)>SZ)p=Math.sign(p)*(SZ+opor(Math.abs(p)-SZ));
  const go=g.s&&(x-g.x0)*g.s>DRUGI?1:0;if(go&&!g.go)try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}
  if(go!==g.go)znak(g.el,go);g.go=go;ustaw(g.el,p)}
function up(ok){const q=g;g=null;if(!q)return 0;const{el,s}=q;
  if(!q.on){if(!s||!ok)return 0;if(q.pole)wykonaj(el,s,q.x0,q.y0);else zamknij(el);return 1} // stuknięcie w odsłonięty wiersz
  const a=q.h[0],b=q.h[q.h.length-1],v=performance.now()-b[0]<60&&b[0]>a[0]?Math.max(-4,Math.min(4,(b[1]-a[1])/(b[0]-a[0]))):0,p=el.x,z=p+v*150,d=(q.x-q.x0)*s; // z: dokąd wiersz dojechałby z rozpędu; to ono decyduje, nie samo miejsce palca
  if(!ok)s?odslon(el,s):zamknij(el);
  else if(!s){const k=Math.sign(p);z*k>SZ*.5?odslon(el,k,v):zamknij(el,v)}
  else if(q.go&&v*s>-.2||d>16&&d+v*s*150>SZ*.75)wykonaj(el,s,q.x,q.y0,v);
  else if(z*s<SZ*.7)zamknij(el,v);else odslon(el,s,v);
  return 1}
export function przesInit(kinds){K=kinds;
  const obok=e=>{nrP++;if(ot&&!ot.el.isConnected)ot=null;if(ot&&!ot.el.contains(e.target))zamknij(ot.el)};addEventListener('touchstart',obok,{passive:true,capture:true});addEventListener('pointerdown',obok,true);
  customElements.define('prz-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1;let zjedz=0;const T=e=>g&&g.el===this&&[...e.changedTouches].find(t=>t.identifier===g.id);
    this.addEventListener('touchstart',e=>{if(e.touches.length>1){if(g)up(0);return}const t=e.changedTouches[0];down(this,e.target,t.clientX,t.clientY,t.identifier)},{passive:true});
    this.addEventListener('touchmove',e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},{passive:false});
    this.addEventListener('touchend',e=>{if(T(e)&&up(1)&&e.cancelable)e.preventDefault()},{passive:false}); // po przesunięciu nie ma kliknięcia w wiersz
    this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down(this,e.target,e.clientX,e.clientY); // mysz na komputerze
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);if(up(e.type==='pointerup')){zjedz=1;setTimeout(()=>{zjedz=0})}};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{const b=e.target.closest('.pzp');if(!zjedz&&!b)return;e.preventDefault();e.stopPropagation();if(!zjedz&&b)wykonaj(this,+b.dataset.s,e.clientX,e.clientY)},true)}})} // klawiatura i czytnik ekranu
