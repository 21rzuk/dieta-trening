/* ---------- ruch ----------
   Jeden materiał w całej aplikacji: kropki z czarnego tła. Do tej pory były nieruchomym wzorem w CSS, tutaj są żywe i coś znaczą:
   - Dieta: sięgają tak wysoko, jak pełny jest dzień; przy przesuwaniu dnia palcem poziom przechodzi w poziom sąsiedniego dnia,
   - przerwa w treningu: poziom opada razem z czasem, a po stuknięciu w czas te same kropki układają się w cyfry na cały ekran,
   - dotknięcie, dodany produkt i zapisana seria puszczają po nich falę.
   Do tego kalorie lecą z wiersza do koła (kcal) i sztanga, na którą wskakują krążki (sztanga).
   Kropki liczą się tylko wtedy, gdy coś się rusza: w spoczynku nie ma ani jednej klatki. Przy „ogranicz ruch” wszystko stoi od razu w stanie końcowym.
   Moduł nie zna stanu aplikacji: poziomy i napisy dostaje od ui/app.js. */
export const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),TAU=Math.PI*2;
export class Pole{ // siatka kropek: każda ma promień r, prędkość v i cel t; sprężyna prowadzi r do t
  constructor(o){this.c=document.createElement('canvas');this.c.className=o.klasa;this.c.setAttribute('aria-hidden','true');Object.assign(this,{k:9,tl:.72,fale:[],W:0,H:0,n:0,raf:0,sy:0},o);this.x=this.c.getContext('2d')}
  rozmiar(){const W=this.c.clientWidth,H=this.c.clientHeight,d=Math.min(this.pel?2:3,devicePixelRatio||1);if(!W||!H)return false;if(W===this.W&&H===this.H)return true;
    const K=Math.ceil(W/this.s),R=Math.ceil(H/this.s),n=K*R,r=new Float32Array(n),v=new Float32Array(n);
    for(let y=0;y<R;y++)for(let x=0;x<K;x++)r[y*K+x]=x<this.K&&y<this.R?this.r[y*this.K+x]:this.n?this.min:0; // zmiana rozmiaru zostawia kropki, które już były
    Object.assign(this,{W,H,K,R,n,r,v,t:new Float32Array(n).fill(this.min),od:null});this.d=d;this.wsz=1;this.c.width=W*d;this.c.height=H*d;this.x.setTransform(d,0,0,d,0,0);return true}
  cel(f){if(!this.rozmiar())return;for(let y=0,i=0;y<this.R;y++)for(let x=0;x<this.K;x++,i++)this.t[i]=f(x,y,i);calm()?this.stan():this.ruszaj()}
  fala(x,y,m=1){if(calm()||!this.W)return;this.fale.push({x,y,m,t:performance.now()});if(this.fale.length>5)this.fale.shift();this.ruszaj()}
  stan(){this.r.set(this.t);this.v.fill(0);this.wsz=1;this.rys(0)}
  ruszaj(){if(!this.raf){this.p=performance.now();this.raf=requestAnimationFrame(t=>this.klatka(t))}}
  klatka(T){this.raf=0;if(!this.c.isConnected)return;const dt=Math.min(.034,Math.max(.004,(T-this.p)/1000));this.p=T;let zyje=0,x0=1e4,x1=-1,y0=1e4,y1=-1;const K=this.K;const{r,v,t,n,od}=this,A=this.k*this.k*4,B=this.k*4*this.tl;
    for(let i=0;i<n;i++){if(od&&T<od[i]){zyje=1;continue}const d=t[i]-r[i];if(d<.01&&d>-.01&&v[i]<.05&&v[i]>-.05){if(r[i]===t[i]&&!v[i])continue;r[i]=t[i];v[i]=0}else{v[i]+=(d*A-v[i]*B)*dt;r[i]+=v[i]*dt;zyje=1}const x=i%K,y=(i-x)/K;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    this.fale=this.fale.filter(f=>T-f.t<1100);if(this.fale.length||this.falo)this.wsz=1;this.falo=this.fale.length;if(this.wsz||x1>=0)this.rys(T,x0,x1,y0,y1);if(zyje||this.fale.length)this.raf=requestAnimationFrame(t=>this.klatka(t))}
  znaczki(){const M=this.max*1.5,b=Math.ceil(M*this.d)*2+2,n=Math.ceil(M*8)+1,a=document.createElement('canvas');a.width=b*n;a.height=b;const c=a.getContext('2d');c.fillStyle=this.kol;for(let i=0;i<n;i++){c.beginPath();c.arc(b*i+b/2,b/2,i/8*this.d,0,TAU);c.fill()}this.zn={a,b,d:this.d};return this.zn} // gotowe kropki co 1/8 px: na całym ekranie wklejanie jest dużo tańsze niż rysowanie tysięcy kół
  rys(T,x0,x1,y0,y1){const{x:c,s,K,R,r,max,fale}=this,h=s/2,M=max*1.5,z=Math.ceil((M-h)/s);if(this.wsz){this.wsz=0;x0=y0=0;x1=K-1;y1=R-1} // rysuje się tylko prostokąt, w którym coś się rusza
    const ax=Math.floor(x0*s+h-M-1),ay=Math.floor(y0*s+h-M-1),aw=Math.ceil((x1-x0)*s+2*M+3),ah=Math.ceil((y1-y0)*s+2*M+3);c.save();c.beginPath();c.rect(ax,ay,aw,ah);c.clip();c.clearRect(ax,ay,aw,ah);x0=Math.max(0,x0-2*z);y0=Math.max(0,y0-2*z);x1=Math.min(K-1,x1+2*z);y1=Math.min(R-1,y1+2*z);
    const N=this.pel&&(this.zn&&this.zn.d===this.d?this.zn:this.znaczki()),nb=N&&N.b/N.d;c.fillStyle=this.kol;c.beginPath();
    const F=fale.map(f=>{const a=(T-f.t)/1000;return{x:f.x,y:f.y,R:a*520,m:f.m*Math.max(0,1-a/1.1)*max*.75}}).filter(f=>f.R>=0);
    for(let y=y0;y<=y1;y++)for(let x=x0,i=y*K+x0;x<=x1;x++,i++){let q=r[i];const X=x*s+h,Y=y*s+h;let dx=0,dy=0;
      for(const f of F){const a=X-f.x,b=Y-f.y,d=Math.sqrt(a*a+b*b)||1,u=(d-f.R)/34;if(u>-2.4&&u<2.4){const g=Math.exp(-u*u)*f.m;q+=g;dx+=a/d*g*1.6;dy+=b/d*g*1.6}} // fala powiększa kropki i rozpycha je na boki
      if(q<.15)continue;if(q>M)q=M;if(N){c.drawImage(N.a,Math.round(q*8)*N.b,0,N.b,N.b,X+dx-nb/2,Y+dy-nb/2,nb,nb);continue}c.moveTo(X+dx+q,Y+dy);c.arc(X+dx,Y+dy,q,0,TAU)}
    if(!N)c.fill();c.restore()}}

/* ---------- raster w czarnym pasie ---------- */
const ras=new Pole({klasa:'ras',s:7,min:1,max:3.1,kol:'rgba(255,255,255,.2)'});let poz=0;
const poziom=(p,ch=0)=>{poz=p;ras.cel((x,y)=>{const Y=(y+.5)/ras.R,g=1-p+Math.sin(x*.21+ch)*.035*(p>0&&p<1);const u=(Y-g)*ras.R/3.2;return ras.min+(u<=0?0:u>=1?1:u)*(1.9)})}; // miękka krawędź na trzy rzędy, lekko pofalowana
export function wstaw(p){ // po każdym narysowaniu ekranu: ta sama tablica wraca do nowego paska, więc kropki płyną dalej, zamiast zaczynać od nowa
  const b=$('#v .band:not(.plain)');if(!b){return}b.classList.add('zr');b.prepend(ras.c);poziom(Math.max(0,Math.min(1,p)))}
export const ustawPoziom=p=>{if(ras.c.isConnected&&Math.abs(p-poz)>.004)poziom(Math.max(0,Math.min(1,p)))};
export const przeciag=(a,b,k,dx)=>{if(ras.c.isConnected&&!calm())poziom(a+(b-a)*Math.min(1,k),dx*.03)}; // palec przesuwa dzień: poziom idzie do sąsiedniego dnia
export function falaZ(el,m=1){const q=el&&el.getBoundingClientRect(),b=ras.c.isConnected&&ras.c.getBoundingClientRect();if(q&&b)ras.fala(q.left+q.width/2-b.left,q.top+q.height/2-b.top,m)}
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.band.zr');if(b){const q=ras.c.getBoundingClientRect();ras.fala(e.clientX-q.left,e.clientY-q.top,.55)}},true);
addEventListener('resize',()=>{if(ras.c.isConnected)poziom(poz)});

/* ---------- kalorie lecą do koła ----------
   przed() zapamiętuje dzień sprzed rysowania, po() porównuje. Zmienia się tylko obraz: w kodzie strony od razu stoi prawdziwa liczba, a gdy leci arkusz „Dodaj”, wszystko czeka, aż go nie ma. */
let palec=null,lot=0;addEventListener('pointerup',e=>{palec={x:e.clientX,y:e.clientY,t:performance.now()}},true);
export const czeka=()=>{const k=start&&$('#v .ring');return k&&k.getBoundingClientRect().bottom>40?1250:0}; // ile poczekać z przewijaniem, żeby było widać lot
let pomin=()=>false;export const pominInit=f=>{pomin=f}; // produkt złożony z kropek nie leci drugi raz
let start=null; // stan sprzed pierwszej niepokazanej zmiany
const zbierz=()=>{const k=$('#v .ring');if(!k)return null;const c=k.querySelectorAll('circle')[1],b=k.querySelector('b.num'),u=$('#v .mac u');return{l:b?+b.textContent:null,d:c?parseFloat(c.getAttribute('stroke-dasharray')):0,u:u?parseFloat(u.style.width):0,ids:new Set([...document.querySelectorAll('#v prz-n')].map(e=>e.dataset.id))}};
export function przed(klucz){if(calm()){start=null;return}if(start&&start.klucz===klucz)return;const z=zbierz();start=z&&{...z,klucz}}
export function po(klucz){if(!start)return;if(start.klucz!==klucz||!$('#v .ring')){start=null;return}if(!$('#shade').classList.contains('on'))setTimeout(graj,0)}
new MutationObserver(()=>{if(start&&!$('#shade').classList.contains('on'))setTimeout(graj,60)}).observe($('#shade'),{attributes:true,attributeFilter:['class']});
function graj(){const s=start;start=null;if(!s)return;const z=zbierz(),k=$('#v .ring');if(!z||!k||z.d===s.d&&z.l===s.l&&z.u===s.u)return;
  const c=k.querySelectorAll('circle')[1],b=k.querySelector('b.num'),u=$('#v .mac u'),nr=++lot,C=c&&c.getAttribute('stroke-dasharray').split(' ')[1],R=k.getBoundingClientRect();
  const nowe=[...document.querySelectorAll('#v prz-n')].filter(e=>!s.ids.has(e.dataset.id)&&!pomin(e.dataset.id)).slice(0,5),L=R.bottom>40?nowe:[];
  const rys=p=>{if(c)c.setAttribute('stroke-dasharray',(s.d+(z.d-s.d)*p)+' '+C);if(u)u.style.width=s.u+(z.u-s.u)*p+'%';if(b&&s.l!=null)p<1?b.dataset.w=Math.round(s.l+(z.l-s.l)*p):delete b.dataset.w};
  const licz=()=>{if(nr!==lot||!k.isConnected)return;const t0=performance.now(),T=620;const f=t=>{if(nr!==lot||!k.isConnected)return;const x=Math.min(1,Math.max(0,(t-t0)/T));rys(1-Math.pow(1-x,4));if(x<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  rys(0);if(!L.length){licz();if(z.d<s.d)falaZ(k,.5);return}
  let doszly=0;const H=innerHeight,dol=$('.dk')?$('.dk').getBoundingClientRect().top:H;
  L.forEach((e,i)=>{const w=(e.querySelector('.kc,.row>b')||e.querySelector('pas-n b')),q=w&&w.getBoundingClientRect(),widac=q&&q.top>R.bottom-40&&q.bottom<dol,x0=widac?q.left+q.width/2:palec?palec.x:innerWidth/2,y0=widac?q.top+q.height/2:palec?Math.min(palec.y,H-60):H-120; // wiersz schowany pod pulpitem: liczba rusza spod palca
    const n=document.createElement('b');n.className='lec';n.textContent=w?w.textContent:'';n.setAttribute('aria-hidden','true');document.body.append(n);
    const x1=R.left+R.width/2,y1=R.top+R.height/2,wx=(x0+x1)/2+(x0>x1?70:-70),wy=(y0+y1)/2,F=[];for(let j=0;j<=16;j++){const t=j/16,a=(1-t)*(1-t),m=2*t*(1-t),g=t*t;F.push({transform:`translate(${a*x0+m*wx+g*x1}px,${a*y0+m*wy+g*y1}px) translate(-50%,-50%) scale(${(1+.7*Math.sin(Math.PI*Math.min(1,t*1.25))*(t<.8)-.55*Math.max(0,t-.6)/.4).toFixed(3)}) rotate(${((x0>x1?-14:14)*Math.sin(Math.PI*t)).toFixed(1)}deg)`,opacity:t>.93?0:1})}
    const an=n.animate(F,{duration:560,delay:i*85,easing:'cubic-bezier(.45,.05,.6,1)',fill:'both'});let ok=0;const kon=()=>{if(ok++)return;n.remove();if(nr!==lot)return;if(!doszly++)licz();if(k.isConnected){falaZ(k,Math.min(1.3,.6+(+n.textContent||0)/700));k.animate([{transform:'none'},{transform:'scale(1.07)'},{transform:'none'}],{duration:260,easing:'ease-out'})}};an.onfinish=kon;setTimeout(kon,700+i*85)})}

/* ---------- sztanga pod kciukiem ----------
   Koniec gryfu z bliska: to, co trzeba założyć na jedną stronę. Krążki, które się nie zmieniają, stoją, a nowe wjeżdżają na gryf i dobijają do poprzednich. */
const TAL={25:[92,30],20:[92,26],15:[80,24],10:[66,22],5:[50,20],2.5:[40,18],1.25:[32,17]},PL=Object.keys(TAL).map(Number).sort((a,b)=>b-a),pol=x=>String(x).replace('.',',');
const krazki=w=>{let x=(w-20)/2;const L=[];if(!(x>=0))return null;for(const p of PL)while(x>=p-1e-9&&L.length<14){L.push(p);x-=p}return x>1e-6?null:L}; // null: takiego ciężaru nie da się złożyć
const opis=w=>{const L=krazki(w);return L?L.length?pol((w-20)/2)+' kg na stronę':'Sam gryf':''};
const tal=p=>`<i data-p="${p}" style="height:calc(${TAL[p][0]}px*var(--z,1));--b:${TAL[p][1]}px"><u>${pol(p)}</u></i>`;
export const sztanga=(ei,w)=>{const L=krazki(w)||[];return`<div class="sztg" data-e="${ei}" data-w="${w}" role="img" aria-label="Sztanga: ${opis(w)}${L.length?' ('+L.map(pol).join(' + ')+')':''}"><div class="szk"><s></s><em></em><span>${L.map(tal).join('')}</span></div><p>${opis(w)}</p></div>`};
export function zaloz(ei,w){const e=document.querySelector(`.sztg[data-e="${ei}"]`);if(!e||+e.dataset.w===w)return;const L=krazki(w);if(!L)return; // w połowie drogi między krążkami zostaje ostatni ciężar, który da się założyć
  e.dataset.w=w;e.setAttribute('aria-label','Sztanga: '+opis(w)+(L.length?' ('+L.map(pol).join(' + ')+')':''));e.querySelector('p').textContent=opis(w);const S=e.querySelector('span'),M=[...S.children].filter(x=>!x.dataset.off);let k=0;while(k<L.length&&k<M.length&&+M[k].dataset.p===L[k])k++;
  const cicho=calm();M.slice(k).forEach(x=>{if(cicho)return x.remove();x.dataset.off=1;x.style.left=x.offsetLeft+'px';x.style.top=x.offsetTop+'px';x.classList.add('zj');const a=x.animate([{transform:'none',opacity:1},{transform:'translateX(120px) rotate(9deg)',opacity:0}],{duration:200,easing:'cubic-bezier(.5,0,.9,.6)',fill:'both'});a.onfinish=()=>x.remove();setTimeout(()=>x.remove(),300)});
  L.slice(k).forEach((p,i)=>{S.insertAdjacentHTML('beforeend',tal(p));if(cicho)return;S.lastElementChild.animate([{transform:'translateX(150px)',opacity:0},{transform:'translateX(0)',opacity:1,offset:.62},{transform:'translateX(5px)',offset:.78},{transform:'none'}],{duration:340,delay:i*55,easing:'cubic-bezier(.3,.1,.4,1)',fill:'backwards'})})}
export function podnies(ei){ // zapisana seria: sztanga idzie w górę i spada, a uderzenie rozchodzi się po kropkach
  const e=document.querySelector(`.sztg[data-e="${ei}"] .szk`)||null;if(calm())return;
  if(e)e.animate([{transform:'none'},{transform:'translateY(-16px) rotate(-1.2deg)',offset:.38,easing:'cubic-bezier(.6,0,1,.7)'},{transform:'translateY(3px)',offset:.68},{transform:'translateY(-3px)',offset:.82},{transform:'none'}],{duration:460,easing:'cubic-bezier(.2,.8,.4,1)'});
  setTimeout(()=>{if(ras.c.isConnected)ras.fala(ras.W/2,ras.H+10,1.3)},e?300:0)}

/* ---------- przerwa na cały ekran ----------
   Telefon leży na ławce, a czas widać z drugiego końca sali. Minuty nad sekundami, a poniżej minuty same sekundy. Koniec przerwy: kropki rosną, aż ekran jest biały, i stoi na nim następna seria. */
let zeg=null,plansza=null;
export const napis=(P,L,sr)=>{ // jak bardzo litery zakrywają każdą kropkę (0–1); L: wiersze tekstu
  const k=L.join('|')+P.W+'x'+P.H;if(plansza&&plansza.k===k)return plansza.m;const o=3,c=document.createElement('canvas');c.width=P.K*o;c.height=P.R*o;const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height*(sr?.6:.7),y0=c.height*(sr?.2:.05),wys=H/L.length;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';
  L.forEach((t,i)=>{x.font='400 100px Anton,Impact,sans-serif';const m=x.measureText(sr?t:t.replace(/\d/g,'0')),q=x.measureText('0'),h=q.actualBoundingBoxAscent,z=Math.min(W*.9/m.width,wys*.9/h);x.font=`400 ${100*z}px Anton,Impact,sans-serif`;x.fillText(t,W/2,y0+wys*i+(wys+h*z)/2)});
  const d=x.getImageData(0,0,c.width,c.height).data,m=new Float32Array(P.n);for(let y=0;y<P.R;y++)for(let X=0;X<P.K;X++){let s=0;for(let a=0;a<o;a++)for(let b=0;b<o;b++)s+=d[((y*o+a)*c.width+X*o+b)*4+3];m[y*P.K+X]=s/(255*o*o)}plansza={k,m};return m};
export const zegarOn=()=>!!zeg;
export function zegar(z,ox,oy){ // z(): {ms: ile zostało, len: cała przerwa, nast: następna seria}; ox, oy: skąd kropki wychodzą
  if(zeg)return;const d=document.createElement('div'),P=new Pole({klasa:'zgp',pel:1,s:innerWidth<340?7:8,min:.6,max:5.3,kol:'#fff',k:12,tl:.62});d.id='zeg';d.setAttribute('role','dialog');d.setAttribute('aria-label','Przerwa');
  d.innerHTML='<button class="zgx" aria-label="Zamknij zegar"></button><div class="zgn"><span></span><b></b></div><div class="zgd"><button data-a="restAdd">+30 s</button><button data-a="restSkip">Pomiń</button></div>';d.prepend(P.c);document.body.append(d);document.body.classList.add('zgo');
  zeg={d,P,z,s:null,fin:0};P.rozmiar();if(!calm()){const T=performance.now();P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x*P.s-ox,y*P.s-oy)*.55;P.r.fill(0);
    d.animate([{clipPath:`circle(0 at ${ox}px ${oy}px)`},{clipPath:`circle(130vmax at ${ox}px ${oy}px)`}],{duration:420,easing:'cubic-bezier(.4,0,.5,1)'})}
  d.querySelector('.zgx').onclick=zamknij;d.querySelector('.zgx').focus({preventScroll:true});krok();zeg.iv=setInterval(krok,100)}
function krok(){const g=zeg;if(!g)return;const{ms,len,nast}=g.z(),s=Math.ceil(ms/1000),P=g.P;if(ms==null)return zamknij();
  if(s<=0){if(!g.fin){g.fin=performance.now();g.d.classList.add('koniec');g.d.querySelector('span').textContent='Teraz';if(calm())P.cel(()=>P.max*1.2);else{const T=performance.now();P.k=8;P.tl=1;P.od=new Float32Array(P.n);for(let y=0,i=0;y<P.R;y++)for(let x=0;x<P.K;x++,i++)P.od[i]=T+Math.hypot(x-P.K/2,y-P.R*.4)*7;P.cel(()=>P.max*1.25)}}else if(performance.now()-g.fin>6000)zamknij();return}
  if(g.fin){g.fin=0;g.s=null;g.d.classList.remove('koniec');P.k=12;P.tl=.62;P.od=null}
  const n=g.d.querySelector('.zgn');if(g.nast!==nast){g.nast=nast;n.querySelector('span').textContent=nast?nast[0]:'';n.querySelector('b').textContent=nast?nast[1]:''}
  if(!P.rozmiar()||g.s===s&&g.w===P.W+P.H*1e4)return;g.s=s;g.w=P.W+P.H*1e4;const M=s>=60?[String(Math.floor(s/60)),String(s%60).padStart(2,'0')]:[String(s)],m=napis(P,M),cz=len>0?Math.min(1,ms/len):0;
  if(P.od&&performance.now()>P.p0)P.od=null;P.p0=P.p0||performance.now()+900;
  P.cel((x,y,i)=>{const w=m[i];return w>.06?P.min+w*(P.max-P.min)*(.93+.07*Math.sin(x*.5+y*.33)):(y+.5)/P.R>1-cz?1.35:P.min}); // tło: drobne kropki opadają razem z czasem
  if(s<=5)P.fala(P.W/2,P.H*.45,.5)}
export function zamknij(){const g=zeg;if(!g)return;zeg=null;clearInterval(g.iv);document.body.classList.remove('zgo');const t=$('#restt');if(t)t.focus&&t.focus({preventScroll:true});if(calm())return g.d.remove();g.d.style.pointerEvents='none';const a=g.d.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(1.06)'}],{duration:200,easing:'ease-in',fill:'both'});a.onfinish=()=>g.d.remove();setTimeout(()=>g.d.remove(),300)}
