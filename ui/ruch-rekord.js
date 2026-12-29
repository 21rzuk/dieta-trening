/* ---------- nowy rekord ----------
   Na sekundę układa się z kropek nad pulpitem serii. Nie może zasłaniać jego przycisków: kto odhacza szybko, trafiałby w rekord zamiast w ptaszek. */
import {Pole,calm,na,napis,$} from './ruch.js?v=1.52.0';
const kg=x=>String(Math.round(x*100)/100).replace('.',',');
function rekord(w,r,el){if(calm()||$('#rek'))return;const q=el&&el.getBoundingClientRect(),ox=q?q.left+q.width/2:innerWidth/2,oy=q?q.top+q.height/2:innerHeight,d=document.createElement('div'),P=new Pole({klasa:'',pel:1,s:8,min:0,max:5.3,kol:'#fff',k:12,tl:.62});d.id='rek';d.setAttribute('aria-hidden','true');d.append(P.c);
  const dol=Math.min(innerHeight,...[$('.set.nx'),$('#rest')].filter(e=>e&&!e.hidden).map(e=>e.getBoundingClientRect().top).filter(y=>y>innerHeight*.4));d.style.bottom=innerHeight-dol+'px'; // przyciski serii i przerwy zostają na wierzchu i działają cały czas
  document.body.append(d);P.rozmiar();
  const fala=()=>{const T=performance.now();P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x*P.s-ox,y*P.s-oy)*.42};
  d.animate([{clipPath:`circle(0 at ${ox}px ${oy}px)`},{clipPath:`circle(130vmax at ${ox}px ${oy}px)`}],{duration:340,easing:'cubic-bezier(.4,0,.5,1)'});
  const m=napis(P,['REKORD',kg(w),'× '+r],1);fala();P.cel((x,y,i)=>m[i]>.06?m[i]*P.max:.7);const t1=setTimeout(()=>P.fala(P.W/2,P.H/2,1.2),620);
  let ko=0;const koniec=()=>{if(ko++)return;clearTimeout(t1);const a=d.animate([{clipPath:`circle(130vmax at ${ox}px ${oy}px)`},{clipPath:`circle(0 at ${ox}px ${oy}px)`}],{duration:300,easing:'cubic-bezier(.5,0,.8,.5)',fill:'both'});a.onfinish=()=>d.remove();setTimeout(()=>d.remove(),400)};
  d.onclick=koniec;setTimeout(koniec,1650)}
na('seria',o=>{if(o.rek)rekord(o.w,o.r,$('.set.nx [data-a=tick]'))});
