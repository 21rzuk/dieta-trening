/* ---------- przerwa na cały ekran ----------
   Telefon leży na ławce, a czas widać z drugiego końca sali. Minuty nad sekundami (gdy telefon stoi bokiem, obok siebie), a poniżej minuty same sekundy. Koniec przerwy: kropki rosną, aż ekran jest biały, i stoi na nim następna seria. */
import {Pole,calm,napis,$} from './ruch.js?v=1.66.0';
export const VER='1.66.0'; // porównuje ją ui/app.js (taSama)
let zeg=null;
export function zegar(z,ox,oy){ // z(): {ms: ile zostało, len: cała przerwa, nast: następna seria}; ox, oy: skąd kropki wychodzą
  if(zeg)return;const d=document.createElement('div'),P=new Pole({klasa:'zgp',pel:1,s:innerWidth<340?7:8,min:.6,max:5.3,kol:'#fff',k:12,tl:.62});d.id='zeg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Przerwa');
  d.innerHTML='<button class="zgx" aria-label="Zamknij zegar"></button><div class="zgn"><span></span><b></b></div><div class="zgd"><button data-a="restAdd">+30 s</button><button data-a="restSkip">Pomiń</button></div>';d.prepend(P.c);document.body.append(d);document.body.classList.add('zgo');
  zeg={d,P,z,s:null,fin:0,mow:t=>d.querySelector('.zgx').setAttribute('aria-label',t+'. Zamknij zegar')}; // mow: czas dla czytnika ekranu stoi na przycisku, bo na nim jest kursor, a rysunek z kropek jest dla niego niewidoczny
  P.rozmiar();if(!calm()){const T=performance.now();P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x*P.s-ox,y*P.s-oy)*.55;P.r.fill(0);
    d.animate([{clipPath:`circle(0 at ${ox}px ${oy}px)`},{clipPath:`circle(130vmax at ${ox}px ${oy}px)`}],{duration:420,easing:'cubic-bezier(.4,0,.5,1)'})}
  d.querySelector('.zgx').onclick=zamknij;d.querySelector('.zgx').focus({preventScroll:true});krok();zeg.iv=setInterval(krok,100)}
function krok(){const g=zeg;if(!g)return;const{ms,len,nast}=g.z(),s=Math.ceil(ms/1000),P=g.P;if(ms==null)return zamknij();
  if(s<=0){if(!g.fin){g.fin=performance.now();g.d.classList.add('koniec');g.d.querySelector('span').textContent='Teraz';g.mow('Koniec przerwy');if(calm())P.cel(()=>P.max*1.2);else{const T=performance.now();P.k=8;P.tl=1;P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x-P.K/2,y-P.R*.4)*7;P.cel(()=>P.max*1.25)}}else if(performance.now()-g.fin>6000)zamknij();return}
  if(g.fin){g.fin=0;g.s=null;g.d.classList.remove('koniec');P.k=12;P.tl=.62;P.od=null}
  const n=g.d.querySelector('.zgn');if(g.nast!==nast){g.nast=nast;n.querySelector('span').textContent=nast?nast[0]:'';n.querySelector('b').textContent=nast?nast[1]:''}
  if(!P.rozmiar()||g.s===s&&g.w===P.W+P.H*1e4)return;g.s=s;g.w=P.W+P.H*1e4;const mn=String(Math.floor(s/60)),se=String(s%60).padStart(2,'0'),M=s<60?[String(s)]:P.W>P.H?[mn+':'+se]:[mn,se],m=napis(P,M,0,n.offsetTop-8),cz=len>0?Math.min(1,ms/len):0;g.mow(`Zostało ${mn}:${se}`);
  if(P.od&&performance.now()>P.p0)P.od=null;P.p0=P.p0||performance.now()+900;
  P.cel((x,y,i)=>{const w=m[i];return w>.06?P.min+w*(P.max-P.min)*(.93+.07*Math.sin(x*.5+y*.33)):(y+.5)/P.R>1-cz?1.35:P.min}); // tło: drobne kropki opadają razem z czasem
  if(s<=5)P.fala(P.W/2,P.H*.45,.5)}
function zamknij(){const g=zeg;if(!g)return;zeg=null;clearInterval(g.iv);document.body.classList.remove('zgo');const t=$('#restt');if(t)t.focus&&t.focus({preventScroll:true});if(calm())return g.d.remove();g.d.style.pointerEvents='none';const a=g.d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.06)'}],{duration:200,easing:'ease-in',fill:'both'});a.onfinish=()=>g.d.remove();setTimeout(()=>g.d.remove(),300)}
