/* ---------- stos krążków ----------
   Po treningu każda seria spada jako krążek, wielki jak jej ciężar razy powtórzenia, a licznik kilogramów rośnie z każdym uderzeniem. Krążki można łapać i rzucać. */
import {calm,$,TAU} from './ruch.js?v=1.52.0';
const kg=x=>String(Math.round(x*100)/100).replace('.',',');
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
  const licz=()=>{lb.textContent=Math.round(all-g.widac<1?all:g.widac).toLocaleString('pl')};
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
