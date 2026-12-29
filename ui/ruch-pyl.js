/* ---------- produkt rozsypuje się w kropki ----------
   Usunięty produkt rozsypuje się w kropki, a „Cofnij” składa go z powrotem. */
import {bezLotu,calm,na,TAU} from './ruch.js?v=1.51.1';
const pyly=new Map(); // id → kiedy: tylko świeżo usunięte produkty składają się z powrotem
const swiezy=id=>{const t=pyly.get(id);return!!t&&performance.now()-t<2e4};
function ziarna(el){ // napisy wiersza, tak jak stoją na ekranie, w kropkach co 2 px
  const Q=el.getBoundingClientRect(),W=innerWidth,H=Math.ceil(Q.height),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true}),tw=document.createTreeWalker(el,4);let n;x.textBaseline='middle';
  while(n=tw.nextNode()){const e=n.parentElement;if(!n.textContent.trim()||e.closest('.pzp,[hidden],.vh'))continue;const g=document.createRange();g.selectNodeContents(n);const s=getComputedStyle(e);x.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;x.globalAlpha=1;const R=[...g.getClientRects()];if(!R.length)continue;
    if(R.length===1){x.fillText(n.textContent,R[0].left,R[0].top-Q.top+R[0].height/2);continue}let w='',y=R[0].top,i=0;for(const z of n.textContent.match(/\S+\s*|\s+/g)){g.setStart(n,i);g.setEnd(n,i+z.length);i+=z.length;const q=g.getClientRects()[0];if(q)x.fillText(z,q.left,q.top-Q.top+q.height/2)}}
  const d=x.getImageData(0,0,W,H).data,L=[];for(let y=0;y<H-1;y+=2)for(let X=0;X<W-1;X+=2){let s=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)s+=d[((y+a)*W+X+b)*4+3];if(s>300)L.push({x:X+1,y:Q.top+y+1,r:.6+s/1700})}return L}
function sypnij(L,kol,wstecz,T,kon){const c=document.createElement('canvas'),D=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.className='pyl';c.width=W*D;c.height=H*D;c.setAttribute('aria-hidden','true');document.body.append(c);const x=c.getContext('2d');x.scale(D,D);x.fillStyle=kol;
  for(const p of L){p.z=Math.random();p.o=(wstecz?p.x:W-p.x)/W*.3+p.z*.08;p.vx=-(60+190*p.z);p.vy=-(30+Math.random()*130)}const t0=performance.now();let koniec=0;const f=t=>{const u=Math.min(1,(t-t0)/T);x.clearRect(0,0,W,H);x.beginPath();
    for(const p of L){let k=Math.max(0,Math.min(1,((wstecz?1-u:u)-(wstecz?0:p.o))/.62));if(k>=1)continue;const s=k*.75,r=p.r*(1+k*1.3)*(1-k*k),X=p.x+p.vx*s,Y=p.y+p.vy*s+520*s*s;x.moveTo(X+r,Y);x.arc(X,Y,Math.max(0,r),0,TAU)}x.fill();if(u<1)requestAnimationFrame(f);else k()},k=()=>{if(koniec++)return;c.remove();kon&&kon()};requestAnimationFrame(f);setTimeout(k,T+400)}
export function pyl(el,go){if(calm())return false;const L=ziarna(el);if(!L.length)return false;const id=el.dataset.id,h=el.offsetHeight;pyly.set(id,performance.now());for(const e of el.children)e.style.visibility='hidden';sypnij(L,getComputedStyle(el).color,0,720);
  el.animate([{height:h+'px'},{height:'0px'}],{duration:230,delay:170,easing:'cubic-bezier(.3,0,.15,1)',fill:'both'});setTimeout(go,400);return true}
function wroc(){for(const el of document.querySelectorAll('#v prz-n')){const id=el.dataset.id;if(!swiezy(id)||calm())continue;const q=el.getBoundingClientRect();pyly.delete(id);bezLotu.add(id);setTimeout(()=>bezLotu.delete(id),900);if(q.bottom<0||q.top>innerHeight)continue;const L=ziarna(el);if(!L.length)continue;for(const e of el.children)e.style.visibility='hidden';sypnij(L,getComputedStyle(el).color,1,460,()=>{for(const e of el.children)e.style.visibility=''})}}
na('po',wroc);
