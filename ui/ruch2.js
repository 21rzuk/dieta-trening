/* ---------- ruch, druga runda ----------
   stos: po treningu każda seria spada jako krążek, wielki jak jej ciężar razy powtórzenia, a licznik kilogramów rośnie z każdym uderzeniem. Krążki można łapać i rzucać.
   rekord: nowy rekord na sekundę układa się z kropek na cały ekran. pyl: usunięty produkt rozsypuje się w kropki, „Cofnij” składa go z powrotem.
   Arkusz wjeżdża i daje się ściągnąć palcem w dół, a kreska pod zakładką przeciąga się na drugą stronę. Każda część jest osobno i nie zna stanu aplikacji. */
import {Pole,calm,napis} from './ruch.js?v=1.51.1';
const $=s=>document.querySelector(s),TAU=Math.PI*2,kg=x=>String(Math.round(x*100)/100).replace('.',',');

/* ---------- stos krążków ---------- */
let st=null; // {id, B: krążki, suma, ...}: podsumowanie rysowane drugi raz (np. „Zabrakło sił”) nie zaczyna spadania od nowa
export const stosHtml=(id,vol)=>`<div class="stos" data-id="${id}"><canvas aria-hidden="true"></canvas><p><b>${Math.round(vol).toLocaleString('pl')}</b><span>kg objętości</span></p></div>`;
export function stos(id,serie){ // serie: [{w, r, rek}] w kolejności treningu
  const d=$('.stos');if(!d)return;const c=d.querySelector('canvas'),x=c.getContext('2d'),W=c.clientWidth,H=c.clientHeight,D=Math.min(3,devicePixelRatio||1),lb=d.querySelector('b'),L=serie.filter(s=>s.w>0&&s.r>0).slice(0,60);if(!W||!L.length)return;
  c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);const stary=st&&st.id===id&&st.n===L.length?st:null;if(st)st.stop=1;
  if(!stary){const m=L.map(s=>Math.sqrt(s.w*s.r)),pole=m.reduce((a,q)=>a+q*q,0),k=Math.sqrt(W*H*.36/(Math.PI*pole));let nr=0;
    st={id,n:L.length,B:L.map((s,i)=>{const R=Math.max(13,Math.min(H*.23,m[i]*k));return{R,w:s.w,v:s.w*s.r,rek:s.rek,x:R+(W-2*R)*((i*.618+.2)%1),y:-R-10-i*46,vx:((i*7)%5-2)*18,vy:0,a:(i%7-3)*.2,va:((i*3)%5-2)*.8,m:R*R,hit:0}}),suma:0,widac:0}}
  else st={...stary,stop:0,chw:null};
  const g=st,B=g.B,all=B.reduce((a,b)=>a+b.v,0),kol=getComputedStyle(d);let p=performance.now(),cisza=0,raf=0;
  const rys=()=>{x.clearRect(0,0,W,H);for(const b of B){x.save();x.translate(b.x,b.y);x.rotate(b.a);x.fillStyle=b.rek?'#000':'#fff';x.beginPath();x.arc(0,0,b.R-.8,0,TAU);x.fill();x.strokeStyle=b.rek?'#fff':'#000';x.lineWidth=b.rek?3:1.5;x.beginPath();x.arc(0,0,b.rek?b.R-2:b.R*.86,0,TAU);x.stroke();
      const f=Math.min(b.R*.74,b.R*1.9/Math.max(2,kg(b.w).length));x.fillStyle=b.rek?'#fff':'#000';x.font=`400 ${f}px Anton,Impact,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(kg(b.w),0,f*.06);x.restore()}};
  const licz=()=>{lb.textContent=Math.round(g.suma>=all-.5?all:g.widac).toLocaleString('pl')};
  const uderz=(b,v)=>{if(!b.hit&&b.y>0){b.hit=1;g.suma+=b.v}b.va*=.96};
  const krok=h=>{for(const b of B){b.vy+=1500*h;if(g.chw&&g.chw.b===b){b.vx+=((g.chw.x-b.x)*190-b.vx*22)*h;b.vy+=((g.chw.y-b.y)*190-b.vy*22-1500)*h}b.x+=b.vx*h;b.y+=b.vy*h;b.a+=b.va*h;
      if(b.x<b.R){b.x=b.R;b.vx=Math.abs(b.vx)*.35}if(b.x>W-b.R){b.x=W-b.R;b.vx=-Math.abs(b.vx)*.35}if(b.y>H-b.R){b.y=H-b.R;uderz(b);b.vy=Math.abs(b.vy)>60?-b.vy*.28:0;b.va+=(b.vx/b.R-b.va)*.25;b.vx*=.985}}
    for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i],b=B[j],dx=b.x-a.x,dy=b.y-a.y,R=a.R+b.R;if(dx>R||dx<-R||dy>R||dy<-R)continue;const d2=dx*dx+dy*dy;if(d2>=R*R||!d2)continue;const l=Math.sqrt(d2),nx=dx/l,ny=dy/l,o=(R-l)*.8,M=a.m+b.m;
      a.x-=nx*o*b.m/M;a.y-=ny*o*b.m/M;b.x+=nx*o*a.m/M;b.y+=ny*o*a.m/M;if(a.hit)uderz(b);if(b.hit)uderz(a);const v=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(v<0){const e=v<-80?1.25:1,I=-v*e*a.m*b.m/M;a.vx-=I*nx/a.m;a.vy-=I*ny/a.m;b.vx+=I*nx/b.m;b.vy+=I*ny/b.m;
        const t=(b.vx-a.vx)*-ny+(b.vy-a.vy)*nx;a.va+=t*.03/a.R;b.va+=t*.03/b.R;const q=t*.06*Math.min(a.m,b.m)/M;a.vx+=-ny*q;a.vy+=nx*q;b.vx-=-ny*q;b.vy-=nx*q}}
    for(const b of B){b.vx*=.998;b.va*=.99}};
  const kl=T=>{raf=0;if(g.stop||!c.isConnected)return;const dt=Math.min(.034,(T-p)/1000);p=T;for(let i=0;i<4;i++)krok(dt/4);g.widac+=(g.suma-g.widac)*Math.min(1,dt*9);let e=0;for(const b of B)e=Math.max(e,Math.abs(b.vx)+Math.abs(b.vy)*.6);rys();licz();
    cisza=e<26&&!g.chw&&g.suma>=all-.5&&all-g.widac<1?cisza+dt:0;if(cisza<.6)raf=requestAnimationFrame(kl);else licz()};
  const start=()=>{cisza=0;if(!raf){p=performance.now();raf=requestAnimationFrame(kl)}};
  if(calm()&&!stary){for(let i=0;i<2400;i++)krok(1/240);g.suma=g.widac=all;rys();licz()}else if(stary&&g.suma>=all-.5){g.widac=all;rys();licz()}else{lb.textContent='0';start()}
  document.fonts&&document.fonts.ready.then(()=>{if(c.isConnected&&!raf)rys()});
  const gdzie=e=>{const q=c.getBoundingClientRect();return{x:e.clientX-q.left,y:e.clientY-q.top}};
  c.onpointerdown=e=>{const q=gdzie(e);let n=null,m=26;for(const b of B){const l=Math.hypot(b.x-q.x,b.y-q.y)-b.R;if(l<m){m=l;n=b}}if(!n)return;g.chw={b:n,...q};try{c.setPointerCapture(e.pointerId)}catch(_){}start()};
  c.onpointermove=e=>{if(!g.chw)return;const q=gdzie(e);g.chw.x=Math.max(0,Math.min(W,q.x));g.chw.y=Math.max(-30,Math.min(H,q.y));start()};c.onpointerup=c.onpointercancel=()=>{g.chw=null;start()}}

/* ---------- nowy rekord ---------- */
export function rekord(w,r,el){if(calm()||$('#rek'))return;const q=el&&el.getBoundingClientRect(),ox=q?q.left+q.width/2:innerWidth/2,oy=q?q.top+q.height/2:innerHeight,d=document.createElement('div'),P=new Pole({klasa:'zgp',pel:1,s:8,min:0,max:5.3,kol:'#fff',k:12,tl:.62});d.id='rek';d.setAttribute('aria-hidden','true');d.append(P.c);
  const dol=Math.min(innerHeight,...[$('.set.nx'),$('#rest')].filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect().top).filter(y=>y>innerHeight*.4));d.style.bottom=innerHeight-dol+'px'; // przyciski serii i przerwy zostają na wierzchu i działają cały czas
  document.body.append(d);P.rozmiar();
  const fala=()=>{const T=performance.now();P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x*P.s-ox,y*P.s-oy)*.42};
  d.animate([{clipPath:`circle(0 at ${ox}px ${oy}px)`},{clipPath:`circle(130vmax at ${ox}px ${oy}px)`}],{duration:340,easing:'cubic-bezier(.4,0,.5,1)'});
  const m=napis(P,['REKORD',kg(w),'× '+r],1);fala();P.cel((x,y,i)=>m[i]>.06?m[i]*P.max:.7);const t1=setTimeout(()=>P.fala(P.W/2,P.H/2,1.2),620);
  let ko=0;const koniec=()=>{if(ko++)return;clearTimeout(t1);const a=d.animate([{clipPath:`circle(130vmax at ${ox}px ${oy}px)`},{clipPath:`circle(0 at ${ox}px ${oy}px)`}],{duration:300,easing:'cubic-bezier(.5,0,.8,.5)',fill:'both'});a.onfinish=()=>d.remove();setTimeout(()=>d.remove(),400)};
  d.onclick=koniec;setTimeout(koniec,1650)}

/* ---------- produkt rozsypuje się w kropki ---------- */
const pyly=new Map(),wraca=new Set(); // id → kiedy: tylko świeżo usunięte produkty składają się z powrotem; wraca: składają się teraz, więc ich kalorie nie lecą do koła
const swiezy=id=>{const t=pyly.get(id);return!!t&&performance.now()-t<2e4};export const zPylu=id=>swiezy(id)||wraca.has(id);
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
export function wroc(){for(const el of document.querySelectorAll('#v prz-n')){const id=el.dataset.id;if(!swiezy(id)||calm())continue;const q=el.getBoundingClientRect();pyly.delete(id);wraca.add(id);setTimeout(()=>wraca.delete(id),900);if(q.bottom<0||q.top>innerHeight)continue;const L=ziarna(el);if(!L.length)continue;for(const e of el.children)e.style.visibility='hidden';sypnij(L,getComputedStyle(el).color,1,460,()=>{for(const e of el.children)e.style.visibility=''})}}

/* ---------- arkusz: wjeżdża i daje się ściągnąć w dół ---------- */
export let arkInit;
{const shade=$('#shade'),sh=$('#sheet');let byl=false,g=null,zam=()=>{};
new MutationObserver(()=>{const on=shade.classList.contains('on');if(on&&!byl&&!calm()&&!document.body.classList.contains('kb')){sh.animate([{transform:'translateY(48%)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'});shade.animate([{backgroundColor:'#0000'},{}],{duration:200})}if(!on)czysc();byl=on}).observe(shade,{attributes:true,attributeFilter:['class']});
const czysc=()=>{g=null;sh.style.transform='';sh.style.transition='';shade.style.background=''};
sh.addEventListener('touchstart',e=>{const t=e.touches[0];g=e.touches.length===1&&!document.body.classList.contains('kb')&&sh.scrollTop<=0&&!e.target.closest('input,textarea,select,pas-n,prz-n,hs-n,.kes,.stos canvas,.mwb')?{x:t.clientX,y:t.clientY,on:0,h:[]}:null;if(g&&sh.style.transition){sh.style.transition=''}},{passive:true});
sh.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.on){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)||dy<-4||sh.scrollTop>0||!e.cancelable){g=null;return}if(dy>0&&dy>=Math.abs(dx))e.preventDefault();if(dy<8)return;g.on=1;g.y=t.clientY}
  e.preventDefault();const y=Math.max(0,t.clientY-g.y);g.d=y;g.h.push([e.timeStamp,t.clientY]);while(g.h.length>2&&e.timeStamp-g.h[0][0]>90)g.h.shift();sh.style.transform=`translateY(${y}px)`;shade.style.background=`rgba(0,0,0,${(.73*(1-Math.min(1,y/sh.offsetHeight))).toFixed(3)})`},{passive:false});
const pusc=e=>{const q=g;g=null;if(!q||!q.on)return;if(e.cancelable)e.preventDefault();const a=q.h[0],b=q.h[q.h.length-1],v=b&&b[0]>a[0]&&e.timeStamp-b[0]<70?(b[1]-a[1])/(b[0]-a[0]):0,H=sh.offsetHeight,out=e.type==='touchend'&&q.d+v*190>H*.38;
  if(calm()){czysc();if(out)zam();return}const T=out?Math.max(110,Math.min(240,(H-q.d)/Math.max(1.6,v))):320;sh.style.transition=`transform ${T}ms ${out?'cubic-bezier(.3,.2,.7,1)':'cubic-bezier(.2,1.25,.4,1)'}`;shade.style.transition=`background ${T}ms`;sh.style.transform=out?'translateY(102%)':'none';shade.style.background=out?'#0000':'';
  setTimeout(()=>{shade.style.transition='';if(out){zam();czysc()}else if(!g)czysc()},T)};
sh.addEventListener('touchend',pusc,{passive:false});sh.addEventListener('touchcancel',pusc);
arkInit=f=>{zam=f}}

/* ---------- kreska pod zakładką ---------- */
let zakB=null;
export function kreska(t){const b=$('#nav [aria-current=true]');if(!b)return;if(zakB&&zakB.t!==t&&!calm()){const x=b.getBoundingClientRect(),d=zakB.x-(x.left+x.width/2);b.animate([{transform:`translateX(${d}px)`},{transform:`translateX(${d/2}px) scaleX(${(Math.abs(d)/26).toFixed(2)})`,offset:.42},{transform:'none'}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::after'});const s=b.querySelector('svg');if(s)s.animate([{transform:'translateY(5px) scale(.86)'},{transform:'translateY(-3px) scale(1.08)',offset:.6},{transform:'none'}],{duration:320,easing:'ease-out'})}
  const x=b.getBoundingClientRect();zakB={t,x:x.left+x.width/2}}
