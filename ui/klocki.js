/* ---------- klocki: ćwiczenia planu jako ruchome części ----------
   Klocek to ćwiczenie w planie: {name, sets, reps, kg?, kd?}. Zmienia się go tam, gdzie go widać (plakat w zakładce Trening), bez osobnego edytora:
   stuknięcie rozwija go w miejscu, liczby zmienia palec w bok (ui/pas.js) albo stuknięcie w − i + na ich końcach, uchwyt przesuwa klocek w planie
   albo przenosi go na inny plan w pasku na górze. Tu jest rysowanie i przeciąganie, zapis jest w ui/app.js (akcje kl…).
   Format planów jest ten sam co wcześniej: reps to dalej tekst („5-8”, „max”, „45 s”), więc stare plany działają bez przepisywania. */
import {BWX,LOADED,alts,cel,kg,range} from '../core/trening.js?v=1.46.0';
import {naReke} from '../core/rece.js?v=1.46.0';
import {nz} from '../core/util.js?v=1.46.0';
import {pas} from './pas.js?v=1.46.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const UCH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h.01M16 6h.01M8 12h.01M16 12h.01M8 18h.01M16 18h.01"/></svg>';
const kon=t=>(String(t).match(/^\s*\d+(?:\s*[-–]\s*\d+)?\s*([a-z].*)$/i)||[])[1]||''; // „45-60 s”: jednostka zostaje przy zmianie liczb
export const zakres=e=>{const{lo,hi}=range(e.reps);return hi>0?{lo:Math.max(1,lo),hi}:{lo:8,hi:12}};
export const repsZ=(e,lo,hi)=>{const k=kon(e.reps);return(lo===hi?String(lo):lo+'-'+hi)+(k&&!/^x\s*\d/i.test(k)?' '+k:'')};
export const zCiezarem=n=>LOADED.test(n)||BWX.test(n);
export const zmien=(e,f,v)=>{const x={...e},z=zakres(e); // nowa wersja klocka po zmianie jednej liczby
  if(f==='s')x.sets=v;else if(f==='lo')x.reps=repsZ(e,v,Math.max(v,z.hi));else if(f==='hi')x.reps=repsZ(e,Math.min(v,z.lo),v);else x.kg=v;return x};
const pole=(f,lab,v,u,cl='')=>`<label class="klf ${cl}"><span>${lab}</span>${pas('kl',v,u,`data-f="${f}"`)}</label>`;
export function klocek(e,i,{nazwa,pod,cel:c,brak},on,maja,pr){ // maja: nazwy, które już są w planie, więc nie ma ich w zamiennikach; pr: 1 albo 2, gdy to pierwsze albo drugie z superserii
  const z=zakres(e),t=on?cel(e):null,A=on?alts(e.name).filter(n=>!maja.has(nz(n))).slice(0,3):[];
  return`<div class="klk${on?' on':''}${pr?' tr-s'+pr:''}" data-i="${i}"><div class="klr"><button class="klu" data-i="${i}" aria-label="Przesuń: ${esc(nazwa)}. Strzałki w górę i w dół zmieniają kolejność">${UCH}</button><button class="plr" data-a="klOpen" data-i="${i}" aria-expanded="${!!on}"><span>${esc(nazwa)}<small>${pr===1?'superseria · ':''}${pod}</small></span><b${brak?' class="n"':''}>${c}</b></button></div>`+
    (on?`<div class="klp"><div class="klg">${pole('s','Serie',+e.sets||1,'')}${zCiezarem(e.name)?pole('w',naReke(e.name)?'Ciężar na rękę':'Ciężar',t?kg(t.w):'–','kg'):''}${pole('lo','Powtórzenia od',z.lo,'')}${pole('hi','Powtórzenia do',z.hi,'')}</div><p class="klt">Zamień na</p><div class="klz">${A.map(n=>`<button data-a="klZam" data-n="${esc(n)}">${esc(n)}</button>`).join('')}<button data-a="klInne">Inne z listy</button></div><div class="klb"><button class="plw" data-a="klDel">Usuń z planu</button>`+
      `<button class="plw" data-a="${e.ss?'ssX':'ssOt'}">${e.ss?'Rozłącz superserię':'Superseria'}</button>`+
      `<button class="plw" data-a="klOpen" data-i="${i}">Gotowe</button></div></div>`:'')+`</div>`}

/* ---------- przeciąganie za uchwyt ---------- */
let g=null,cb=null;
const S=()=>document.scrollingElement;
function start(u,e){const el=u.closest('.klk'),list=el.parentNode;list.classList.add('drg');el.classList.add('wez'); // rozwinięte pole chowa się na czas przesuwania
  const pb=document.querySelector('.plb'),inne=pb?[...pb.querySelectorAll('[data-a=trSel]')].filter(b=>b.dataset.id!=='cardio'&&b.getAttribute('aria-pressed')!=='true'):[];
  if(inne.length)pb.classList.add('cel'); // pasek planów stoi na dole, nad nawigacją
  const R=[...list.querySelectorAll('.klk')].map(x=>{const q=x.getBoundingClientRect();return{x,t:q.top+S().scrollTop,h:q.height}}),i=R.findIndex(r=>r.x===el);
  g={u,el,list,R,i,n:i,st:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0,pid:e.pointerId,x:e.clientX,y:e.clientY,pb:inne.length?pb:null,inne,cel:null,c0:R[i].t+R[i].h/2};
  try{u.setPointerCapture(e.pointerId)}catch(_){}rusz();g.raf=requestAnimationFrame(tik)}
function rusz(){const{el,R,i}=g,sy=S().scrollTop,Y=g.y+sy;let nad=null;
  if(g.pb){const q=g.pb.getBoundingClientRect();if(g.y>q.top-6){nad=g.inne.find(b=>{const r=b.getBoundingClientRect();return g.x>=r.left-3&&g.x<=r.right+3})||null;g.pas=1}else g.pas=0}
  if(nad!==g.cel){if(g.cel)g.cel.classList.remove('nad');if(nad){nad.classList.add('nad');drg()}g.cel=nad}
  let n=i;if(!g.pas){n=0;for(let k=0;k<R.length;k++)if(k!==i&&Y>R[k].t+R[k].h/2)n++}
  if(n!==g.n){g.n=n;drg()}
  R.forEach((r,k)=>{if(k!==i)r.x.style.transform=k>i&&k<=n?`translateY(${-R[i].h}px)`:k<i&&k>=n?`translateY(${R[i].h}px)`:''});
  el.style.transform=g.pas?`translateY(${g.pb.closest('.dk').getBoundingClientRect().top+sy-12-R[i].h-R[i].t}px)`:`translateY(${Y-g.c0}px)`}
const drg=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}};
function tik(){if(!g)return;const top=g.st,h=(document.querySelector('.dk')||document.querySelector('#nav')).getBoundingClientRect().top; // palec przy krawędzi przewija ekran albo pasek planów
  if(g.pas){const b=g.pb;b.scrollLeft+=g.x<36?-6:g.x>innerWidth-36?6:0;rusz()}
  else{const v=g.y<top+50?-7:g.y>h-50&&g.list.getBoundingClientRect().bottom>h-8?7:0;if(v){const a=S().scrollTop;S().scrollTop=a+v;if(S().scrollTop!==a)rusz()}}
  g.raf=requestAnimationFrame(tik)}
function koniec(ok){const o=g;if(!o)return;g=null;cancelAnimationFrame(o.raf);o.list.classList.remove('drg');o.el.classList.remove('wez');o.R.forEach(r=>r.x.style.transform='');
  if(o.pb){o.pb.classList.remove('cel');if(o.cel)o.cel.classList.remove('nad')}
  if(!ok)return;if(o.cel)cb.plan(o.i,o.cel.dataset.id);else if(!o.pas&&o.n!==o.i)cb.miejsce(o.i,o.n)}
export function klockiInit(c){cb=c;
  addEventListener('pointerdown',e=>{const u=e.target.closest&&e.target.closest('.klu');if(!u||e.button)return;if(g)return koniec(0);start(u,e)});
  addEventListener('pointermove',e=>{if(g&&e.pointerId===g.pid){g.x=e.clientX;g.y=e.clientY;rusz()}});
  addEventListener('pointerup',e=>{if(g&&e.pointerId===g.pid){g.x=e.clientX;g.y=e.clientY;rusz();koniec(1)}});addEventListener('pointercancel',e=>{if(g&&e.pointerId===g.pid)koniec(0)});
  addEventListener('keydown',e=>{const u=e.target.closest&&e.target.closest('.klu'),d=e.key==='ArrowUp'?-1:e.key==='ArrowDown'?1:0;if(!u||!d)return;e.preventDefault();const i=+u.dataset.i,n=document.querySelectorAll('.klk').length;if(i+d<0||i+d>=n)return;cb.miejsce(i,i+d);const b=document.querySelector(`.klu[data-i="${i+d}"]`);if(b)b.focus()})}
