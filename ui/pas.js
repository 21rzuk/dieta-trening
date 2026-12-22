/* ---------- pas: palec w bok po liczbie ----------
   Liczby na liście, którą się przewija (gramy, waga, minuty). W pionie palec dalej przewija ekran, w bok zmienia liczbę: w prawo więcej, w lewo mniej,
   krok co PX. Nad wierszem stoi nieruchoma linijka z dużą liczbą, a wskaźnik idzie dokładnie nad palcem. Przy krawędzi ekranu liczba idzie dalej sama.
   Stuknięcie bez ruchu to K.tap (zwykle klawiatura). Drgnięcie jak w kole treningu: Android vibrate, iPhone systemowy przełącznik pod palcem.
   K[rodzaj] = {val(el), st(v), min, max, u, name(el), side(el,v), live(el,v), save(el,v), tap(el)} */
const PX=12,SW='switch'in HTMLInputElement.prototype,fm=x=>String(Math.round(x*100)/100).replace('.',',');
let K={},o=null;
const at=n=>{const k=1e-9;return Math.round((n>0?Math.floor(o.b/o.st+k)*o.st+n*o.st:n<0?Math.ceil(o.b/o.st-k)*o.st+n*o.st:o.b)*100)/100}; // n kroków od startu, po wielokrotnościach kroku
export const pas=(k,v,u,at='')=>`<pas-n class="gr" data-k="${k}" ${at}>${SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':''}<b>${v}</b><i>${u}</i></pas-n>`;
function buzz(){const p=o;if(!SW){try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}return}
  const s=p.el.querySelector('input'),left=p.t0+230-performance.now();if(!s)return;if(left>0){p.tt=p.tt||setTimeout(()=>{p.tt=0;if(o===p)buzz()},left);return} // WebKit śledzi przełącznik dopiero po ok. 0,2 s dotyku
  p.sd=!p.sd;s.style.left=p.sd?'-300%':'300%';s.getBoundingClientRect()}
function open(){const q=o.el.closest('.row').getBoundingClientRect(),d=o.dr=document.createElement('div'),w=Math.min(innerWidth-12,540),l=(innerWidth-w)/2,top=q.top-96;d.className='pas';d.setAttribute('aria-hidden','true');
  d.style.cssText=`left:${l}px;width:${w}px;top:${top>56?top:q.bottom+8}px;--x0:${o.x0-l}px;--px:${PX}px`;d.innerHTML=`<div><span></span><b></b><em></em></div><u></u><s></s><i></i>`;d.querySelector('span').textContent=o.k.name(o.el);document.body.append(d);o.el.classList.add('on')}
function draw(){const v=at(o.n),d=o.dr;d.querySelector('b').textContent=fm(v)+' '+o.k.u;d.querySelector('em').textContent=o.k.side?o.k.side(o.el,v):'';d.querySelector('i').style.transform=`translateX(${o.n*PX}px)`;
  const s=d.querySelector('s');s.style.cssText=o.n<0?`right:calc(100% - var(--x0));width:${-o.n*PX}px`:`left:var(--x0);width:${o.n*PX}px`;o.el.querySelector('b').textContent=fm(v);if(o.k.live)o.k.live(o.el,v)}
function step(n){n=Math.min(o.hi,Math.max(o.lo,n));if(n===o.n)return;o.n=n;draw();buzz()}
function edge(){const p=o;if(!p||!p.on)return;const e=p.x>innerWidth-14?1:p.x<14?-1:0;if(e){p.x0-=e*PX;p.dr.style.setProperty('--x0',(parseFloat(p.dr.style.getPropertyValue('--x0'))-e*PX)+'px');step(p.n+e)}p.et=setTimeout(edge,110)} // palec przy krawędzi: linijka jedzie pod nim dalej
function down(el,x,y){const k=K[el.dataset.k];if(o||!k)return;const b=k.val(el),st=k.st(b),e=1e-9;
  o={el,k,b,st,x,x0:x,y,n:0,on:0,t0:performance.now(),lo:Math.ceil(k.min/st-e)-Math.ceil(b/st-e),hi:Math.floor(k.max/st+e)-Math.floor(b/st+e)}}
function move(x,y,ev){if(!o)return;const dx=x-o.x0;o.x=x;
  if(!o.on){if(Math.hypot(dx,y-o.y)>10)o.far=1;if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(y-o.y))return;o.on=1;o.x0+=Math.sign(dx)*5;open();draw();edge()}
  if(ev&&ev.cancelable)ev.preventDefault();
  const p=(x-o.x0)/PX;if(Math.abs(p-o.n)>.6)step(Math.round(p))}
function up(ok){const p=o;if(!p)return;clearTimeout(p.tt);clearTimeout(p.et);const v=at(p.n);o=null;
  if(p.on){p.el.classList.remove('on');p.dr.classList.add('off');setTimeout(()=>p.dr.remove(),260);if(ok&&v!==p.b)p.k.save(p.el,v);else if(p.k.live){p.el.querySelector('b').textContent=fm(p.b);p.k.live(p.el,p.b)}}
  else if(ok&&!p.far&&p.k.tap)p.k.tap(p.el)}
export function pasInit(kinds){K=kinds;
  customElements.define('pas-n',class extends HTMLElement{connectedCallback(){if(this.r)return;this.r=1; // nasłuch na samej liczbie, nie na dokumencie: przewijanie reszty ekranu nie czeka na skrypt
    const T=e=>[...e.changedTouches].find(t=>t.identifier===(o&&o.id));
    this.addEventListener('touchstart',e=>{if(o||e.touches.length>1)return;const t=e.changedTouches[0];down(this,t.clientX,t.clientY);if(o)o.id=t.identifier},{passive:true});
    this.addEventListener('touchmove',e=>{const t=T(e);if(t)move(t.clientX,t.clientY,e)},{passive:false});
    this.addEventListener('touchend',e=>{if(!T(e))return;e.preventDefault();up(1)},{passive:false});this.addEventListener('touchcancel',e=>{if(T(e))up(0)});
    this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;e.preventDefault();down(this,e.clientX,e.clientY); // mysz na komputerze
      const m=e=>move(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);up(e.type==='pointerup')};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
    this.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}})}
