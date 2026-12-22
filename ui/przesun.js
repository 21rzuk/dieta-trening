/* ---------- przesun: wiersz listy przesuwany palcem jak mail ----------
   Pierwsze przesunięcie odsłania pole z boku (w lewo „Usuń”, w prawo „Podwój”), drugie w tę samą stronę albo stuknięcie w pole wykonuje. Przesunięcie z powrotem,
   stuknięcie w wiersz albo dotyk gdziekolwiek indziej zamyka. Pion zostaje systemowi (touch-action:pan-y), więc lista przewija się jak zwykle, a gramy (pas-n) mają swój gest.
   Bez drgnięcia na iPhonie: przełącznik, który drga, zabiera przewijanie i stuknięcia (patrz ui/pas.js), a wiersz zajmuje cały ekran.
   Pola powstają dopiero przy ruchu palca. przesInit({l:{html,go(id,x,y),out}, r:{...}}): out = wiersz wyjeżdża za ekran i zwija się przed go. */
const SZ=92,DRUGI=44,MS=190; // szerokość odsłoniętego pola, droga drugiego przesunięcia, czas ruchu w ms
let K={},g=null,ot=null; // g: trwający gest, ot: odsłonięty wiersz {el,s}, s = -1 w lewo, 1 w prawo
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const przes=(id,html)=>`<prz-n data-id="${id}">${html}</prz-n>`;
function ustaw(el,x,go){const c=el.firstElementChild;c.style.transform=x?`translateX(${x}px)`:'';
  for(const b of el.querySelectorAll(':scope>.pzp')){const on=Math.sign(x)===+b.dataset.s;b.style.width=(on?Math.abs(x):0)+'px';b.classList.toggle('go',!!(on&&go))}}
function pola(el){if(el.querySelector(':scope>.pzp'))return;for(const s of[-1,1]){const b=document.createElement('button');b.type='button';b.className='pzp '+(s<0?'l':'r');b.dataset.s=s;b.innerHTML=`<span>${K[s<0?'l':'r'].html}</span>`;el.append(b)}el.offsetWidth} // offsetWidth: pola mają już szerokość 0, zanim ruszy animacja
function zamknij(el){el.classList.remove('ot','trz');ustaw(el,0);if(ot&&ot.el===el)ot=null}
function odslon(el,s){if(ot&&ot.el!==el)zamknij(ot.el);ot={el,s};el.classList.remove('trz');el.classList.add('ot');ustaw(el,s*SZ)}
function wykonaj(el,s,x,y){const k=K[s<0?'l':'r'],id=el.dataset.id;if(el.classList.contains('kon'))return;ot=null;el.classList.remove('trz','ot');el.classList.add('kon');
  const go=()=>k.go(id,x,y);if(calm())return go();
  if(!k.out){ustaw(el,0);return setTimeout(go,MS)}
  ustaw(el,s*el.offsetWidth,1);el.style.height=el.offsetHeight+'px';setTimeout(()=>{el.style.height='0px'},MS*.7);setTimeout(go,MS*1.7)}
function down(el,t,x,y,id){if(el.classList.contains('kon')||t.closest('pas-n'))return;const s=ot&&ot.el===el?ot.s:0;g={el,s,x0:x,y0:y,x,on:0,go:0,pole:t.closest('.pzp'),id,h:[[performance.now(),x]]}}
function move(x,y,ev){if(!g)return;const dx=x-g.x0,dy=y-g.y0;
  if(!g.on){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){g=null;return}if(Math.abs(dx)<8||Math.abs(dx)<=Math.abs(dy))return;g.on=1;g.x0+=Math.sign(dx)*8;pola(g.el);g.el.classList.add('trz');if(ot&&ot.el!==g.el)zamknij(ot.el)}
  if(ev&&ev.cancelable)ev.preventDefault();
  g.x=x;g.h.push([performance.now(),x]);if(g.h.length>6)g.h.shift();
  let p=g.s*SZ+x-g.x0;if(!g.s){const n=Math.abs(p)-SZ;if(n>0)p=Math.sign(p)*(SZ+n*.25)}else if(p*g.s<0)p=0; // za szerokością pola pierwszy ruch stawia opór
  const go=g.s&&(x-g.x0)*g.s>DRUGI?1:0;if(go&&!g.go)try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}
  g.go=go;g.p=p;ustaw(g.el,p,go)}
function up(ok,ev){const q=g;g=null;if(!q)return 0;const{el,s}=q;
  if(!q.on){if(!s||!ok)return 0;if(q.pole)wykonaj(el,+q.pole.dataset.s,q.x0,q.y0);else zamknij(el);return 1} // stuknięcie w odsłonięty wiersz
  const a=q.h[0],b=q.h[q.h.length-1],v=performance.now()-b[0]<80&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0,d=q.x-q.x0; // px na ms: szybkie machnięcie wystarczy krótsze
  if(!ok)s?odslon(el,s):zamknij(el);
  else if(!s){const k=Math.sign(q.p);Math.abs(q.p)>SZ*.5&&v*k>-.3||Math.abs(q.p)>16&&v*k>.35?odslon(el,k):zamknij(el)}
  else if((q.go&&v*s>-.3)||(d*s>16&&v*s>.35))wykonaj(el,s,q.x,q.y0);
  else if(d*s<-20)zamknij(el);else odslon(el,s);
  return 1}
export function przesInit(kinds){K=kinds;
  const obok=e=>{if(ot&&!ot.el.isConnected)ot=null;if(ot&&!ot.el.contains(e.target))zamknij(ot.el)};addEventListener('touchstart',obok,{passive:true,capture:true});addEventListener('pointerdown',obok,true);
  customElements.define('prz-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1;let zjedz=0;const T=e=>g&&g.el===this&&[...e.changedTouches].find(t=>t.identifier===g.id);
    this.addEventListener('touchstart',e=>{if(e.touches.length>1){if(g)up(0);return}const t=e.changedTouches[0];down(this,e.target,t.clientX,t.clientY,t.identifier)},{passive:true});
    this.addEventListener('touchmove',e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},{passive:false});
    this.addEventListener('touchend',e=>{if(T(e)&&up(1)&&e.cancelable)e.preventDefault()},{passive:false}); // po przesunięciu nie ma kliknięcia w wiersz
    this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down(this,e.target,e.clientX,e.clientY); // mysz na komputerze
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);if(up(e.type==='pointerup')){zjedz=1;setTimeout(()=>{zjedz=0})}};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{const b=e.target.closest('.pzp');if(!zjedz&&!b)return;e.preventDefault();e.stopPropagation();if(!zjedz&&b)wykonaj(this,+b.dataset.s,e.clientX,e.clientY)},true)}})} // klawiatura i czytnik ekranu
