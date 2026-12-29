/* ---------- arkusz: wjeżdża i daje się ściągnąć w dół ----------
   #mpo to niewidoczny wybór posiłku na całej nazwie w „Dodaj”: stuknięcie go otwiera, a pociągnięcie w dół ściąga arkusz jak wszędzie. */
import {calm,$} from './ruch.js?v=1.56.0';
export let arkInit;
{const shade=$('#shade'),sh=$('#sheet');let byl=false,g=null,zam=()=>{};
new MutationObserver(()=>{const on=shade.classList.contains('on');if(on&&!byl&&!calm()&&!document.body.classList.contains('kb')){sh.animate([{transform:'translateY(48%)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'});shade.animate([{backgroundColor:'#0000'},{}],{duration:200})}if(!on)czysc();byl=on}).observe(shade,{attributes:true,attributeFilter:['class']});
const czysc=()=>{g=null;sh.style.transform='';sh.style.transition='';shade.style.background=''};
sh.addEventListener('touchstart',e=>{const t=e.touches[0];g=e.touches.length===1&&!document.body.classList.contains('kb')&&sh.scrollTop<=0&&!e.target.closest('input,textarea,select:not(#mpo),pas-n,prz-n,hs-n,.kes,.stos canvas,.mwb')?{x:t.clientX,y:t.clientY,on:0,h:[]}:null;if(g&&sh.style.transition){sh.style.transition=''}},{passive:true});
sh.addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.on){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)||dy<-4||sh.scrollTop>0||!e.cancelable){g=null;return}if(dy>0&&dy>=Math.abs(dx))e.preventDefault();if(dy<8)return;g.on=1;g.y=t.clientY}
  e.preventDefault();const y=Math.max(0,t.clientY-g.y);g.d=y;g.h.push([e.timeStamp,t.clientY]);while(g.h.length>2&&e.timeStamp-g.h[0][0]>90)g.h.shift();sh.style.transform=`translateY(${y}px)`;shade.style.background=`rgba(0,0,0,${(.73*(1-Math.min(1,y/sh.offsetHeight))).toFixed(3)})`},{passive:false});
const pusc=e=>{const q=g;g=null;if(!q||!q.on)return;if(e.cancelable)e.preventDefault();const a=q.h[0],b=q.h[q.h.length-1],v=b&&b[0]>a[0]&&e.timeStamp-b[0]<70?(b[1]-a[1])/(b[0]-a[0]):0,H=sh.offsetHeight,out=e.type==='touchend'&&q.d+v*190>H*.38;
  if(calm()){czysc();if(out)zam();return}const T=out?Math.max(110,Math.min(240,(H-q.d)/Math.max(1.6,v))):320;sh.style.transition=`transform ${T}ms ${out?'cubic-bezier(.3,.2,.7,1)':'cubic-bezier(.2,1.25,.4,1)'}`;shade.style.transition=`background ${T}ms`;sh.style.transform=out?'translateY(102%)':'none';shade.style.background=out?'#0000':'';
  setTimeout(()=>{shade.style.transition='';if(out){zam();czysc()}else if(!g)czysc()},T)};
sh.addEventListener('touchend',pusc,{passive:false});sh.addEventListener('touchcancel',pusc);
arkInit=f=>{zam=f}}
