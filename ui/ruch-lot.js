/* ---------- kalorie lecą do koła ----------
   przed() zapamiętuje dzień sprzed rysowania, po() porównuje. Zmienia się tylko obraz: w kodzie strony od razu stoi prawdziwa liczba, a gdy leci arkusz „Dodaj”, wszystko czeka, aż go nie ma. */
import {bezLotu,calm,daj,na,$} from './ruch.js?v=1.52.0';
let palec=null,lot=0;addEventListener('pointerup',e=>{palec={x:e.clientX,y:e.clientY,t:performance.now()}},true);
export const czeka=()=>{const k=start&&$('#v .ring');return k&&k.getBoundingClientRect().bottom>40?1250:0}; // ile poczekać z przewijaniem, żeby było widać lot
let start=null; // stan sprzed pierwszej niepokazanej zmiany
const zbierz=()=>{const k=$('#v .ring');if(!k)return null;const c=k.querySelectorAll('circle')[1],b=k.querySelector('b.num'),u=$('#v .mac u');return{l:b?+b.textContent:null,d:c?parseFloat(c.getAttribute('stroke-dasharray')):0,u:u?parseFloat(u.style.width):0,ids:new Set([...document.querySelectorAll('#v prz-n')].map(e=>e.dataset.id))}};
export function przed(klucz){if(calm()){start=null;return}if(start&&start.klucz===klucz)return;const z=zbierz();start=z&&{...z,klucz}}
function po(klucz){if(!start)return;if(start.klucz!==klucz||!$('#v .ring')){start=null;return}if(!$('#shade').classList.contains('on'))setTimeout(graj,0)}
new MutationObserver(()=>{if(start&&!$('#shade').classList.contains('on'))setTimeout(graj,60)}).observe($('#shade'),{attributes:true,attributeFilter:['class']});
function graj(){const s=start;start=null;if(!s)return;const z=zbierz(),k=$('#v .ring');if(!z||!k||z.d===s.d&&z.l===s.l&&z.u===s.u)return;
  const c=k.querySelectorAll('circle')[1],b=k.querySelector('b.num'),u=$('#v .mac u'),nr=++lot,C=c&&c.getAttribute('stroke-dasharray').split(' ')[1],R=k.getBoundingClientRect();
  const nowe=[...document.querySelectorAll('#v prz-n')].filter(e=>!s.ids.has(e.dataset.id)&&!bezLotu.has(e.dataset.id)).slice(0,5),L=R.bottom>40?nowe:[];
  const rys=p=>{if(c)c.setAttribute('stroke-dasharray',(s.d+(z.d-s.d)*p)+' '+C);if(u)u.style.width=s.u+(z.u-s.u)*p+'%';if(b&&s.l!=null)p<1?b.dataset.w=Math.round(s.l+(z.l-s.l)*p):delete b.dataset.w};
  const licz=()=>{if(nr!==lot||!k.isConnected)return;const t0=performance.now(),T=620;const f=t=>{if(nr!==lot||!k.isConnected)return;const x=Math.min(1,Math.max(0,(t-t0)/T));rys(1-Math.pow(1-x,4));if(x<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  rys(0);if(!L.length){licz();if(z.d<s.d)daj('fala',{el:k,m:.5});return}
  let doszly=0;const H=innerHeight,dol=$('.dk')?$('.dk').getBoundingClientRect().top:H;
  L.forEach((e,i)=>{const w=(e.querySelector('.kc,.row>b')||e.querySelector('pas-n b')),q=w&&w.getBoundingClientRect(),widac=q&&q.top>R.bottom-40&&q.bottom<dol,x0=widac?q.left+q.width/2:palec?palec.x:innerWidth/2,y0=widac?q.top+q.height/2:palec?Math.min(palec.y,H-60):H-120; // wiersz schowany pod pulpitem: liczba rusza spod palca
    const n=document.createElement('b');n.className='lec';n.textContent=w?w.textContent:'';n.setAttribute('aria-hidden','true');document.body.append(n);
    const x1=R.left+R.width/2,y1=R.top+R.height/2,wx=(x0+x1)/2+(x0>x1?70:-70),wy=(y0+y1)/2,F=[];for(let j=0;j<=16;j++){const t=j/16,a=(1-t)*(1-t),m=2*t*(1-t),g=t*t;F.push({transform:`translate(${a*x0+m*wx+g*x1}px,${a*y0+m*wy+g*y1}px) translate(-50%,-50%) scale(${(1+.7*Math.sin(Math.PI*Math.min(1,t*1.25))*(t<.8)-.55*Math.max(0,t-.6)/.4).toFixed(3)}) rotate(${((x0>x1?-14:14)*Math.sin(Math.PI*t)).toFixed(1)}deg)`,opacity:t>.93?0:1})}
    const an=n.animate(F,{duration:560,delay:i*85,easing:'cubic-bezier(.45,.05,.6,1)',fill:'both'});let ok=0;const kon=()=>{if(ok++)return;n.remove();if(nr!==lot)return;if(!doszly++)licz();if(k.isConnected){daj('fala',{el:k,m:Math.min(1.3,.6+(+n.textContent||0)/700)});k.animate([{transform:'none'},{transform:'scale(1.07)'},{transform:'none'}],{duration:260,easing:'ease-out'})}};an.onfinish=kon;setTimeout(kon,700+i*85)})}
na('po',o=>po(o.tab+o.cur));
