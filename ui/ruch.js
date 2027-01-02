/* ---------- ruch: wspólny materiał ----------
   Jeden materiał w całej aplikacji: kropki z czarnego tła. Tu jest siatka kropek (Pole), litery z kropek (napis) i zdarzenia, na które czekają pliki ui/ruch-*.js.
   Każdy ruch jest osobno i można go wyjąć bez ruszania pozostałych: jego plik, wiersz importu w ui/app.js, wiersz w sw.js i jego style.
   Zdarzenia: „po” (ekran narysowany; {tab, cur}), „seria” (seria odhaczona; {ei, w, r, rek}), „fala” (coś uderzyło w pas; {el, m}).
   Kropki liczą się tylko wtedy, gdy coś się rusza: w spoczynku nie ma ani jednej klatki. Przy „ogranicz ruch” wszystko stoi od razu w stanie końcowym. */
export const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),TAU=Math.PI*2;
const Z={};export const na=(n,f)=>{(Z[n]=Z[n]||[]).push(f)},daj=(n,o)=>{for(const f of Z[n]||[])f(o)};
export const bezLotu=new Set(); // id produktów, które wracają na listę innym ruchem, więc ich kalorie nie lecą do koła

const stop=q=>q<.15?0:Math.round(q*8); // wielkość kropki, którą widać: co 1/8 px, tak jak gotowe znaczki
export class Pole{ // siatka kropek: każda ma promień r, prędkość v i cel t; sprężyna prowadzi r do t
  constructor(o){this.c=document.createElement('canvas');this.c.className=o.klasa;this.c.setAttribute('aria-hidden','true');Object.assign(this,{k:9,tl:.72,fale:[],W:0,H:0,n:0,raf:0,sy:0},o);this.x=this.c.getContext('2d')}
  rozmiar(){const W=this.c.clientWidth,H=this.c.clientHeight,d=Math.min(this.pel?2:3,devicePixelRatio||1);if(!W||!H)return false;if(W===this.W&&H===this.H)return true;
    const K=Math.ceil(W/this.s),R=Math.ceil(H/this.s),n=K*R,r=new Float32Array(n),v=new Float32Array(n);
    for(let y=0;y<R;y++)for(let x=0;x<K;x++)r[y*K+x]=x<this.K&&y<this.R?this.r[y*this.K+x]:this.n?this.min:0; // zmiana rozmiaru zostawia kropki, które już były
    Object.assign(this,{W,H,K,R,n,r,v,na:new Int16Array(n),X0:new Int16Array(R),X1:new Int16Array(R),t:new Float32Array(n).fill(this.min),od:null});this.d=d;this.wsz=1;this.c.width=W*d;this.c.height=H*d;this.x.setTransform(d,0,0,d,0,0);return true}
  cel(f){if(!this.rozmiar())return;for(let y=0,i=0;y<this.R;y++)for(let x=0;x<this.K;x++,i++)this.t[i]=f(x,y,i);calm()?this.stan():this.ruszaj()}
  fala(x,y,m=1){if(calm()||!this.W)return;this.fale.push({x,y,m,t:performance.now()});if(this.fale.length>5)this.fale.shift();this.ruszaj()}
  stan(){this.r.set(this.t);this.v.fill(0);this.wsz=1;this.rys(0)}
  ruszaj(){if(!this.raf){this.p=performance.now();this.raf=requestAnimationFrame(t=>this.klatka(t))}}
  klatka(T){this.raf=0;if(!this.c.isConnected)return;const dt=Math.min(.034,Math.max(.004,(T-this.p)/1000));this.p=T;let zyje=0;const K=this.K;const{r,v,t,n,od,na,X0,X1}=this;X0.fill(1e4);X1.fill(-1);const A=this.k*this.k*4,B=this.k*4*this.tl;
    for(let i=0;i<n;i++){if(od&&T<od[i]){zyje=1;continue}const d=t[i]-r[i];if(d<.01&&d>-.01&&v[i]<.05&&v[i]>-.05){if(r[i]===t[i]&&!v[i])continue;r[i]=t[i];v[i]=0}else{v[i]+=(d*A-v[i]*B)*dt;r[i]+=v[i]*dt;zyje=1}if(stop(r[i])===na[i])continue;const x=i%K,y=(i-x)/K;if(x<X0[y])X0[y]=x;if(x>X1[y])X1[y]=x}
    this.fale=this.fale.filter(f=>T-f.t<1100);if(this.fale.length||this.falo)this.wsz=1;this.falo=this.fale.length;if(!this.pel)this.wsz=1;if(this.wsz)this.rys(T);else this.pasy(T);if(zyje||this.fale.length)this.raf=requestAnimationFrame(t=>this.klatka(t))}
  pasy(T){const{X0,X1,R}=this;for(let y=0;y<R;y++){if(X1[y]<0)continue;let a=X0[y],b=X1[y],k=y;while(k+1<R&&X1[k+1]>=0){const c=Math.min(a,X0[k+1]),d=Math.max(b,X1[k+1]);if((d-c+1)*(k+2-y)>(b-a+1)*(k+1-y)+X1[k+1]-X0[k+1]+1+2*(d-c+8))break;a=c;b=d;k++}this.rys(T,a,b,y,k);y=k}} // osobny prostokąt na każde miejsce, w którym kropki widocznie się zmieniły
  znaczki(){const M=this.max*1.5,b=Math.ceil(M*this.d)*2+2,n=Math.ceil(M*8)+1,a=document.createElement('canvas');a.width=b*n;a.height=b;const c=a.getContext('2d');c.fillStyle=this.kol;for(let i=0;i<n;i++){c.beginPath();c.arc(b*i+b/2,b/2,i/8*this.d,0,TAU);c.fill()}this.zn={a,b,d:this.d};return this.zn} // gotowe kropki co 1/8 px: na całym ekranie wklejanie jest dużo tańsze niż rysowanie tysięcy kół
  rys(T,x0,x1,y0,y1){const{x:c,s,K,R,r,max,fale,na}=this,h=s/2,M=max*1.5,z=Math.ceil((M-h)/s);if(this.wsz){this.wsz=0;x0=y0=0;x1=K-1;y1=R-1}const ox0=x0,ox1=x1,oy0=y0,oy1=y1; // rysuje się tylko prostokąt, w którym coś się rusza
    const ax=Math.floor(x0*s+h-M-1),ay=Math.floor(y0*s+h-M-1),aw=Math.ceil((x1-x0)*s+2*M+3),ah=Math.ceil((y1-y0)*s+2*M+3);c.save();c.beginPath();c.rect(ax,ay,aw,ah);c.clip();c.clearRect(ax,ay,aw,ah);x0=Math.max(0,x0-2*z);y0=Math.max(0,y0-2*z);x1=Math.min(K-1,x1+2*z);y1=Math.min(R-1,y1+2*z);
    const N=this.pel&&(this.zn&&this.zn.d===this.d?this.zn:this.znaczki()),nb=N&&N.b/N.d;c.fillStyle=this.kol;c.beginPath();
    const F=fale.map(f=>{const a=(T-f.t)/1000;return{x:f.x,y:f.y,R:a*520,m:f.m*Math.max(0,1-a/1.1)*max*.75}}).filter(f=>f.R>=0);
    for(let y=y0;y<=y1;y++)for(let x=x0,i=y*K+x0;x<=x1;x++,i++){let q=r[i];if(y>=oy0&&y<=oy1&&x>=ox0&&x<=ox1)na[i]=stop(q);const X=x*s+h,Y=y*s+h;let dx=0,dy=0;
      for(const f of F){const a=X-f.x,b=Y-f.y,d=Math.sqrt(a*a+b*b)||1,u=(d-f.R)/34;if(u>-2.4&&u<2.4){const g=Math.exp(-u*u)*f.m;q+=g;dx+=a/d*g*1.6;dy+=b/d*g*1.6}} // fala powiększa kropki i rozpycha je na boki
      if(q<.15)continue;if(q>M)q=M;if(N){c.drawImage(N.a,Math.round(q*8)*N.b,0,N.b,N.b,X+dx-nb/2,Y+dy-nb/2,nb,nb);continue}c.moveTo(X+dx+q,Y+dy);c.arc(X+dx,Y+dy,q,0,TAU)}
    if(!N)c.fill();c.restore()}}

/* ---------- litery z kropek ---------- */
let plansza=null;
export const napis=(P,L,sr,dol)=>{ // jak bardzo litery zakrywają każdą kropkę (0–1); L: wiersze tekstu, dol: niżej niż tyle px litery nie schodzą, bo stoi tam co innego
  const k=L.join('|')+P.W+'x'+P.H+'d'+dol;if(plansza&&plansza.k===k)return plansza.m;const o=3,c=document.createElement('canvas');c.width=P.K*o;c.height=P.R*o;const x=c.getContext('2d',{willReadFrequently:true}),W=c.width,H=c.height*(sr?.6:dol?Math.min(.7,dol/P.H-.05):.7),y0=c.height*(sr?.2:.05),wys=H/L.length;x.fillStyle='#fff';x.textAlign='center';x.textBaseline='alphabetic';
  L.forEach((t,i)=>{x.font='400 100px Anton,Impact,sans-serif';const m=x.measureText(sr?t:t.replace(/\d/g,'0')),q=x.measureText('0'),h=q.actualBoundingBoxAscent,z=Math.min(W*.9/m.width,wys*.9/h);x.font=`400 ${100*z}px Anton,Impact,sans-serif`;x.fillText(t,W/2,y0+wys*i+(wys+h*z)/2)});
  const d=x.getImageData(0,0,c.width,c.height).data,m=new Float32Array(P.n);for(let y=0;y<P.R;y++)for(let X=0;X<P.K;X++){let s=0;for(let a=0;a<o;a++)for(let b=0;b<o;b++)s+=d[((y*o+a)*c.width+X*o+b)*4+3];m[y*P.K+X]=s/(255*o*o)}plansza={k,m};return m};
