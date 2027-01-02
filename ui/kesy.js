/* ---------- zjedz palcem ----------
   Zamiast wpisywać gramy, zjada się rysunek produktu: co zniknęło, to jest zjedzone, a gramy i kcal liczą się same.
   Który rysunek pasuje do produktu i ile waży część, mówi core/kesy.js, same rysunki są w ui/kesy-rys.js.
   Rysunek ma części (kawałki, kostki, kromki) albo jest jedną rzeczą jedzoną wzdłuż osi. cel[i]: ile części i ma być zjedzone (0 do 1), akt[i]: ile już zniknęło
   na ekranie; goni cel po jednym kęsie, dlatego stuknięcie w kawałek pizzy to cztery kęsy, a nie zniknięcie. Brzeg kęsa: FR (ząbki, fala, łyżka, nóż, skorupka).
   Na start jedzenie stoi całe, a zwykła porcja jest zaznaczona przerywaną linią i wpisana w gramy. Pierwszy dotyk zaczyna jedzenie od zera. Oddanie wszystkiego przywraca propozycję.
   Stuknięcie zjada albo oddaje całą część, pociągnięcie po częściach zjada każdą dotkniętą, a ruch w jednej części to tyle kęsów, jak głęboko jest palec.
   Drgnięcie na iPhonie jak w ui/pas.js: systemowy przełącznik pod palcem. */
export const VER='1.68.0'; // porównuje ją ui/app.js (taSama)
import {RYS} from './kesy-rys.js?v=1.68.0';
import {ileTo} from '../core/kesy.js?v=1.68.0';
const SW='switch'in HTMLInputElement.prototype,f1=x=>Math.round(x*10)/10,swi=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'';
const RAD=Math.PI/180,los=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
let Z=null,H={},SPOK=matchMedia('(prefers-reduced-motion:reduce)');

/* Brzeg tego, co zjedzone, w układzie części: u to miejsce na osi, w szerokość, s numer kęsa (inny kęs, inne ząbki) */
const luki=(u,w,s,ile,od,r)=>{const n=Math.max(2,Math.round(w/ile)),h=(w+20)/n,o=i=>i&&i<n?(los(s+1,i+3)-.5)*od:0;let d=`M-60 ${f1(-w/2-10)}L${f1(u)} ${f1(-w/2-10)}`;
  for(let i=1;i<=n;i++)d+=`A${f1(h*r)} ${f1(h*r)} 0 0 1 ${f1(u+o(i))} ${f1(-w/2-10+h*i)}`;return d+`L-60 ${f1(w/2+10)}Z`};
const FR={zab:(u,w,s)=>luki(u-4,w,s,22,11,.62),lyzka:(u,w,s)=>luki(u-9,w,s,58,14,.7),noz:(u,w)=>`M-60 ${-w/2-10}H${f1(u)}V${w/2+10}H-60Z`,
  zyg:(u,w,s)=>{let d=`M-60 ${-w/2-10}L${f1(u)} ${-w/2-10}`;for(let y=-w/2-4,i=0;y<w/2+10;y+=6,i++)d+=`L${f1(u+(i%2?-4:5)+los(s,i)*3)} ${f1(y)}`;return d+`L-60 ${w/2+10}Z`},
  fala:(u,w,s,a)=>{const h=w/2+10;let d=`M-60 ${-h}L${f1(u)} ${-h}`;for(let y=-h;y<h;y+=w/4)d+=`q${f1(a)} ${f1(w/16)} 0 ${f1(w/8)}q${f1(-a)} ${f1(w/16)} 0 ${f1(w/8)}`;return d+`L-60 ${h}Z`}};

/* ---------- dźwięk: krótkie trzaski złożone z szumu, bez plików ---------- */
let AC=null,BUF={};
const DZ={chrup:{n:13,t:.085,z:[.002,.007],hp:900,lp:7500,t0:150,g:.5},mlask:{n:6,t:.07,z:[.008,.02],hp:260,lp:2300,t0:110,g:.75},pstryk:{n:4,t:.012,z:[.0015,.004],hp:1500,lp:9000,t0:230,g:.8},skorupa:{n:9,t:.05,z:[.001,.003],hp:2400,lp:11000,t0:0,g:.5}};
function bufor(k,nr){const sr=AC.sampleRate,d=DZ[k],L=Math.round(sr*.2),b=AC.createBuffer(1,L,sr),x=b.getChannelData(0);
  if(k==='gul'){let f=0;const a=170+nr*26;for(let i=0;i<L;i++){const t=i/sr;f+=2*Math.PI*(a+(t<.075?t*3400:255-(t-.075)*900))/sr;x[i]=Math.sin(f)*Math.min(1,t/.008)*Math.exp(-t*24)*.6}return b}
  for(let j=0;j<d.n;j++){const s=Math.round(Math.pow(Math.random(),1.5)*d.t*sr),z=d.z[0]+Math.random()*(d.z[1]-d.z[0]),a=(.35+Math.random()*.65)*(j?1-.6*s/(d.t*sr):1);for(let i=s;i<Math.min(L,s+z*sr*6);i++)x[i]+=(Math.random()*2-1)*a*Math.exp(-(i-s)/(z*sr))}
  const lp=1-Math.exp(-2*Math.PI*d.lp/sr),hp=1-Math.exp(-2*Math.PI*d.hp/sr);let y=0,w=0,m=0;for(let i=0;i<L;i++){y+=lp*(x[i]-y);w+=hp*(y-w);x[i]=y-w+(d.t0?Math.sin(2*Math.PI*d.t0*i/sr)*Math.exp(-i/sr*70)*.35:0);m=Math.max(m,Math.abs(x[i]))}
  for(let i=0;i<L;i++)x[i]*=d.g/m;return b}
function graj(k){if(!AC||!H.dzw||!H.dzw())return;try{const n=Math.floor(Math.random()*4),b=(BUF[k]=BUF[k]||[])[n]||(BUF[k][n]=bufor(k,n)),s=AC.createBufferSource(),v=AC.createGain();s.buffer=b;s.playbackRate.value=.9+Math.random()*.2;v.gain.value=.5;s.connect(v);v.connect(AC.destination);s.start()}catch(_){}}
export function kesAudio(){if(H.dzw&&!H.dzw())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext);if(AC.state!=='running')AC.resume()}catch(_){}}
const cisza=()=>setTimeout(()=>{if(AC&&AC.state==='running'&&!document.querySelector('kes-y'))AC.suspend()},700); // po zamknięciu arkusza nic nie trzyma głośnika

/* ---------- rysowanie ----------
   Zjedzone wycina clipPath z regułą evenodd: wielki prostokąt minus kształt kęsów. Resztki (ości, skórka, papierek) leżą pod spodem w „pod”, więc same wychodzą na wierzch. */
const DEFS='<pattern id="ksr" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="2.5" cy="2.5" r="1.25" fill="#0a0a0a"/></pattern>';
const kaw=(c,r,a)=>(c.f||r.front)==='fala'?a*c.n:Math.ceil(a*c.n-1e-6); // ile kęsów widać przy stanie a
const luka=(c,r,a,amp=4)=>{const k=kaw(c,r,a);return'M-400 -400H800V800H-400Z'+(FR[c.f||r.front||'zab'])(k/c.n*c.d,c.w,k,amp)};
const klip=(c,i,r,a)=>`<clipPath id="ksm${NR}_${i}"><path clip-rule="evenodd" transform="translate(${c.o[0]} ${c.o[1]}) rotate(${f1(c.k)})" d="${luka(c,r,a)}"/></clipPath>`;
const wciecie=(a,i)=>a>=1?' style="display:none"':a>0?` clip-path="url(#ksm${NR}_${i})"`:'';
let NR=0; // każdy narysowany obrazek ma własne nazwy wycięć
function rysuj(r,st){NR++;const t=r.cz.map((c,i)=>`<g data-i="${i}"${wciecie(st[i],i)}>${c.s}</g>`);if(r.odTylu)t.reverse();
  return`<svg viewBox="0 0 360 176" aria-hidden="true"><defs>${DEFS}${r.cz.map((c,i)=>klip(c,i,r,st[i])).join('')}</defs>${r.pod}<g>${t.join('')}</g><g class="ksr">${r.ruch?r.ruch(st[0]):''}</g>${r.nad||''}<g class="ksp"></g><g class="kso"></g></svg>`}
export const obraz=(id,w,st)=>{const r=RYS[id](w);return rysuj(r,r.cz.map((_,i)=>st&&st[i]||0))}; // sam rysunek z podanym stanem części, do testów i podglądów

/* ---------- scena ----------
   Z: {el, sv, f, k (kes), r (rysunek), n, cel, akt, kto (kolejność zjadania), cale (ile całych już zjedzonych), prop (gramy propozycji, 0 = coś już wpisane), ost (gramy, które zna aplikacja), p (palec)} */
const DZWIEK={gul:/^(szklanka|piwo|kawa|wino|miska:zupa)/,pstryk:/^(czekolada|baton|kupka:(orzech|migdal|cukierek))/,skorupa:/^jajka/,mlask:/^(banan|jablko:(kula|kiwi)|ryba|filet|udko|stek|parowki|plastry|kostka|lyzka|talerz|miska:(ryz|kasza|makaron)|kubek|awokado|arbuz|pomidor|cytrus|paczek|sushi|ciasto|lody|miarka|kupka:(?!chips|popcorn|pestka))/};
const GL='<path d="M4 9v6h4l5 4V5L8 9z"/>',IKO={1:GL+'<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',0:GL+'<path d="m16.5 9.5 5 5m0-5-5 5"/>'};
const glos=()=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IKO[H.dzw()?1:0]}</svg>`;
export const kesHtml=()=>`<kes-y class="kes" id="kes" tabindex="0" role="slider" aria-valuemin="0"><div><b></b><span></span></div><p></p>${swi()}<button class="ksd" data-a="kesD" hidden>Dokładka</button><button class="kst" data-a="kesT" hidden></button><button class="ksz" data-a="kesZ" aria-label="Dźwięk jedzenia"></button></kes-y>`;
const suma=()=>Z.cel.reduce((a,b)=>a+b,0),pelna=()=>suma()>Z.n-1e-6,wGr=()=>(Z.cale*Z.n+suma())*Z.k.g,zao=g=>g<10?Math.round(g*10)/10:Math.round(g);
const $k=q=>Z.el.querySelector(q);

function postaw(wejscie){const s=$k('p');s.innerHTML=rysuj(Z.r,Z.akt);Z.sv=s.firstChild;Z.nr=NR;if(wejscie&&!SPOK.matches)Z.sv.classList.add('we');znak();guziki()}
export function kesStart(el,f,k,{g,wpis,uzyte,hak}){ // wpis: poprawiana pozycja (tyle już zjedzone), inaczej g to propozycja i jedzenie stoi całe
  H=hak;const r=RYS[k.r](k.w),n=r.cz.length;
  Z={el,f,k,r,n,cel:Array(n).fill(0),akt:Array(n).fill(0),czas:Array(n).fill(0),kto:r.kol?[...r.kol]:r.cz.map((_,i)=>i),cale:0,od:performance.now(),prop:wpis?0:g,start:g,ost:g,ok:[],drga:0,fala:0,dz:Object.keys(DZWIEK).find(x=>DZWIEK[x].test(k.r+':'+k.w))||'chrup',uzyte};
  el.setAttribute('aria-label','Zjedz palcem: '+f.name);el.querySelector('.ksz').innerHTML=glos();if(wpis)ustaw(g,1);postaw(1);pokaz();if(wpis)ruszaj()}
/* gramy zmienione gdzie indziej (pole z liczbą): rysunek dogania */
export function kesG(g){if(!Z||!Z.el.isConnected||Math.abs(g-Z.ost)<.05)return;Z.ost=g;Z.prop=0;ustaw(g);Z.cicho=1;znak();pokaz();guziki();ruszaj()}
function ustaw(g){const x=Math.max(0,g/Z.k.g);let c=Math.floor(x/Z.n+1e-6),t=x-c*Z.n;if(t<1e-6&&c>0){c--;t=Z.n} // równa liczba całości: ostatnia zostaje na scenie zjedzona
  if(c!==Z.cale){Z.cale=c;if(Z.sv){Z.akt.fill(0);postaw(1)}}
  const kol=Z.r.tryb==='os'?Z.kto:[...Z.kto].sort((a,b)=>(Z.cel[b]>0)-(Z.cel[a]>0));kol.forEach((i,j)=>{const v=Math.max(0,Math.min(1,t-j));if(v!==Z.cel[i]){Z.cel[i]=v;Z.czas[i]=j*22}})}

/* słowa i kcal nad jedzeniem: tam ich ręka nie zasłania */
function pokaz(){const p=Z.prop,g=p||wGr(),gotowe=Z.akt.every((a,i)=>a===Z.cel[i]),t=p?'Zwykle '+ileTo(Z.k,p,Z.n):!g?'Zjedz palcem':pelna()&&gotowe&&!Z.cale?Z.k.k:ileTo(Z.k,g,Z.n,Z.cale),b=$k('div b');
  const kc=Math.round(Z.f.kcal*zao(g)/100)+' kcal';if(b.textContent!==t)b.textContent=t;$k('div span').textContent=kc;Z.el.classList.toggle('pr',!!p);Z.el.classList.toggle('dl',t.length+kc.length>29);Z.el.setAttribute('aria-valuenow',zao(g));Z.el.setAttribute('aria-valuemax',zao((Z.cale+1)*Z.n*Z.k.g));Z.el.setAttribute('aria-valuetext',`${zao(g)} g, ${t}, ${kc}`)}
function guziki(){const d=$k('.ksd'),t=$k('.kst');d.hidden=!(pelna()&&!Z.prop&&!Z.p);t.hidden=!Z.cale;
  if(Z.cale){const n=Math.min(10,Z.cale);let s='';for(let i=0;i<n;i++)s+=i%5===4?`<path d="M${Math.floor(i/5)*38+2} 21 ${Math.floor(i/5)*38+29} 5"/>`:`<path d="M${i%5*7+Math.floor(i/5)*38+5} 3l1 20"/>`;t.innerHTML=`<svg viewBox="0 0 ${n>5?72:34} 26" width="${n>5?72:34}" height="26" aria-hidden="true">${s}</svg>`;t.setAttribute('aria-label',`Zjedzone w całości: ${Z.cale}. Cofnij jedno`)}}
/* propozycja: przerywana linia pokazuje, ile się zwykle zjada; znika przy pierwszym dotyku */
function znak(){const G=$k('.ksp');if(!G)return;if(!Z.prop){G.innerHTML='';return}
  const r=Z.r,c=r.cz[0],t=Math.min(Z.n,Z.prop/Z.k.g),L='fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="5 6"',K='fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"';let s='',d='';
  if(r.tryb==='os'){const u=r.x0+(r.x1-r.x0)*t/Z.n;if(r.pion){const x=c.o[0]+c.w/2+9;s=`<path ${L} d="M${x} ${r.x0}V${f1(u)}"/><path ${K} d="M${x-5} ${r.x0}h10M${x-5} ${f1(u)}h10"/>`;d=`M${c.o[0]} ${r.x0+6}V${f1(r.x0+(u-r.x0)*.7)}`}
    else{const y=Math.min(170,(Math.abs(c.k)===90?Math.max(c.o[1],c.o[1]+c.d*Math.sign(c.k)):c.o[1]+c.w/2)+5);s=`<path ${L} d="M${r.x0} ${y}H${f1(u)}"/><path ${K} d="M${r.x0} ${y-5}v10M${f1(u)} ${y-5}v10"/>`;d=`M${r.x0+6} ${c.o[1]}H${f1(r.x0+(u-r.x0)*.7)}`}}
  else if(r.tryb==='kat'){const w=360/Z.n,a0=c.k-w/2,a1=a0+w*Math.min(t,Z.n-.02),R=Math.min(r.R-1,87),P=(a,q)=>f1(r.cx+q*Math.cos(a*RAD))+' '+f1(r.cy+q*Math.sin(a*RAD)),b=a1-a0>180?1:0;s=`<path ${L} d="M${P(a0,R)}A${R} ${R} 0 ${b} 1 ${P(a1,R)}"/><path ${K} d="M${P(a0,R-6)}L${P(a0,R+5)}M${P(a1,R-6)}L${P(a1,R+5)}"/>`;const q=R*.6,e=a0+w*Math.min(3,t);d=`M${P(a0+w*.5,q)}A${f1(q)} ${f1(q)} 0 0 1 ${P(e-w*.5+1,q)}`}
  else if(r.tryb==='pole'&&Z.k.r!=='kupka'){Z.kto.slice(0,Math.max(1,Math.ceil(t-.3))).forEach(i=>{const q=r.cz[i];s+=`<rect ${L} x="-2" y="${f1(-q.w/2)}" width="${f1(q.d)}" height="${f1(q.w)}" rx="9" transform="translate(${q.o[0]} ${q.o[1]}) rotate(${f1(q.k)})"/>`});const a=r.cz[Z.kto[0]].h,b=r.cz[Z.kto[Math.min(Z.n,Math.max(1,Math.ceil(t-.3)))-1]].h;d=`M${a}L${b}`}
  else{const h=Z.kto.map(i=>r.cz[i].h),j=Math.min(Z.n,Math.max(1,Math.round(t))),x1=h[0][0]-10,x2=(j<Z.n?(h[j-1][0]+h[j][0])/2:h[j-1][0]+10),y=Z.k.r==='frytki'?4:170;s=`<path ${L} d="M${f1(x1)} ${y}H${f1(x2)}"/><path ${K} d="M${f1(x1)} ${y-4}v8M${f1(x2)} ${y-4}v8"/>`;const o=h.reduce((a,q)=>a+q[1],0)/h.length;d=`M${f1(x1+14)} ${f1(o+12)}Q${f1((x1+x2)/2)} ${f1(o-26)} ${f1(Math.max(x1+30,x2-8))} ${f1(o+8)}`}
  if(!Z.uzyte&&!SPOK.matches)s+=`<g opacity="0"><circle r="17" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width="2.5"/><circle r="17" fill="none" stroke="#0a0a0a" stroke-width="1"/><animateMotion path="${d}" dur="1.5s" begin="indefinite" repeatCount="3" keyPoints="0;0;1;1" keyTimes="0;.15;.8;1" calcMode="linear"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.8;1" dur="1.5s" begin="indefinite" repeatCount="3"/></g>`;
  G.innerHTML=s;setTimeout(()=>{if(G.isConnected)G.querySelectorAll('animate,animateMotion').forEach(a=>{try{a.beginElement()}catch(_){}})},700)}

/* ---------- kęsy ---------- */
const ruszaj=()=>{if(Z&&!Z.raf){Z.t=0;Z.raf=requestAnimationFrame(klatka)}};
function odswiez(i){const a=Z.akt[i],c=Z.r.cz[i],g=Z.sv.querySelector(`[data-i="${i}"]`);if(a>=1){g.style.display='none';return}g.style.display='';if(!a){g.removeAttribute('clip-path');return}
  Z.sv.querySelector(`#ksm${Z.nr}_${i} path`).setAttribute('d',luka(c,Z.r,a,1.2+Z.fala*5));g.setAttribute('clip-path',`url(#ksm${Z.nr}_${i})`)}
function kes1(i,je){const c=Z.r.cz[i],f=(c.f||Z.r.front)==='fala';if(!je)return;
  const t=performance.now();if(!Z.cicho&&t-(Z.td||0)>42){Z.td=t;graj(Z.dz==='skorupa'&&Z.akt[i]>.4?'mlask':Z.dz)}
  if(SPOK.matches||f)return;Z.drga=Math.min(1,Z.drga+.5);const u=kaw(c,Z.r,Z.akt[i])/c.n*c.d-4,s=Math.sin(c.k*RAD),q=Math.cos(c.k*RAD);
  for(let j=0;j<(c.n===1?3:5)&&Z.ok.length<40;j++){const v=(Math.random()-.5)*Math.min(c.w,70)*.8,x=c.n===1?c.h[0]:c.o[0]+u*q-v*s,y=c.n===1?c.h[1]:c.o[1]+u*s+v*q;Z.ok.push({x,y,a:(Math.random()-.5)*150,b:-40-Math.random()*110,r:1.1+Math.random()*2.3,t:0,k:Math.random()<.7?'#fff':'#9a9a9a'})}}
function klatka(t){const z=Z;if(!z)return;z.raf=0;if(!z.el.isConnected){Z=null;return}const dt=Math.min(48,z.t?t-z.t:16);z.t=t;let zyje=0,zm=0;
  z.r.cz.forEach((c,i)=>{const b=z.cel[i];let a=z.akt[i];if(a===b)return;zyje=1;
    if((c.f||z.r.front)==='fala'){const n0=Math.ceil(a*c.n),kr=dt/(z.p?380:620);a=b>a?Math.min(b,a+kr):Math.max(b,a-kr*1.6);z.akt[i]=a;z.fala=Math.min(1,z.fala+dt/160);if(b>=a&&Math.ceil(a*c.n)>n0)kes1(i,1);zm=1;return}
    if((z.czas[i]-=dt)>0)return;const je=b>a,k=je?Math.floor(a*c.n+1e-6)+1:Math.ceil(a*c.n-1e-6)-1;z.akt[i]=je?Math.min(b,k/c.n):Math.max(b,k/c.n);z.czas[i]=SPOK.matches?0:je?(z.n>1?58:46):24;odswiez(i);kes1(i,je);zm=1});
  if(z.fala>0||zm&&z.r.front==='fala'){z.r.cz.forEach((c,i)=>{if((c.f||z.r.front)==='fala')odswiez(i)});if(!zyje){z.fala=Math.max(0,z.fala-dt/500);if(z.fala)zyje=1}}
  if(zm&&z.r.ruch)z.sv.querySelector('.ksr').innerHTML=z.r.ruch(z.akt[0]);
  if(z.ok.length||z.sy){z.ok=z.ok.filter(o=>(o.t+=dt)<650&&(o.x+=o.a*dt/1e3,o.y+=o.b*dt/1e3,o.b+=dt*.52,1));z.sv.querySelector('.kso').innerHTML=z.ok.map(o=>`<circle cx="${f1(o.x)}" cy="${f1(o.y)}" r="${f1(o.r)}" fill="${o.k}"/>`).join('');z.sy=z.ok.length;if(z.sy)zyje=1}
  if(z.drga){z.drga=z.drga<.06?0:z.drga*Math.pow(.985,dt);z.sv.style.transform=z.drga?`translate(${f1((Math.random()-.5)*5*z.drga)}px,${f1((Math.random()-.5)*5*z.drga)}px)`:'';if(z.drga)zyje=1}
  if(zyje||z.fala)z.raf=requestAnimationFrame(klatka);else{z.cicho=0;pokaz();guziki()}}

/* ---------- palec ---------- */
function tyk(){const p=Z&&Z.p;if(!p)return;if(!SW){try{navigator.vibrate&&navigator.vibrate(9)}catch(_){}return} // jak buzz() w ui/pas.js: WebKit śledzi przełącznik dopiero po ok. 0,2 s dotyku
  const s=Z.el.querySelector(':scope>input'),zo=p.t0+230-performance.now();if(!s)return;if(zo>0){p.tt=p.tt||setTimeout(()=>{p.tt=0;if(Z&&Z.p===p)tyk()},zo);return}p.sd=!p.sd;s.style.left=p.sd?'-300%':'300%';s.getBoundingClientRect()}
const pkt=(x,y)=>{const b=Z.sv.getBoundingClientRect();return[(x-b.left)/b.width*360,(y-b.top)/b.height*176]};
const glab=(c,x,y)=>((x-c.o[0])*Math.cos(c.k*RAD)+(y-c.o[1])*Math.sin(c.k*RAD))/c.d; // jak głęboko w części jest palec: 0 pierwszy kęs, 1 koniec
function ktora(x,y){const r=Z.r;let b=-1,m=1e9;if(r.tryb==='kat'){const dx=x-r.cx,dy=y-r.cy,q=Math.hypot(dx,dy);if(q<7||q>r.R+22)return-1;const a=Math.atan2(dy,dx)/RAD;r.cz.forEach((c,i)=>{const d=Math.abs(((a-c.k)%360+540)%360-180);if(d<m){m=d;b=i}});return b}
  r.cz.forEach((c,i)=>{const d=Math.hypot(x-c.h[0],y-c.h[1]);if(d<m){m=d;b=i}});return m<(r.cz[b].r||30)+10?b:-1}
const wez=(i,v)=>{if(Math.abs(Z.cel[i]-v)<1e-6)return 0;const je=v>Z.cel[i];Z.cel[i]=v;if(Z.czas[i]<0)Z.czas[i]=0;if(je){Z.kto=Z.kto.filter(j=>j!==i);let q=0;while(q<Z.kto.length&&Z.cel[Z.kto[q]]>0)q++;if(Z.r.tryb!=='os')Z.kto.splice(q,0,i);else{Z.kto.push(i);Z.kto.sort((a,b)=>a-b)}}return 1};
const doMiary=t=>{const kr=Z.k.kr;if(!kr)return Math.round(t*Z.r.cz[0].n)/Z.r.cz[0].n;const g=Math.round(t*Z.k.g/kr)*kr;return g>=Z.k.g-kr*.4||t>.985?1:g/Z.k.g}; // rzecz jedzona wzdłuż: co kr gramów, a na końcu całość
function wzdluz(t){t=Math.max(0,Math.min(Z.n,t));if(Z.n===1)return wez(0,doMiary(t));const c=Z.r.cz[0].n,s=Math.round(t*c)/c;let z=0;for(let i=0;i<Z.n;i++)z|=wez(i,Math.max(0,Math.min(1,s-i)));return z}
const naOsi=(x,y)=>((Z.r.pion?y:x)-Z.r.x0)/(Z.r.x1-Z.r.x0)*Z.n;
function zacznij(){if(Z.prop){Z.prop=0;Z.uzyte=1;H.pierwszy&&H.pierwszy()}znak();$k('.ksd').hidden=true}
function zmiana(){const g=zao(wGr());pokaz();ruszaj();if(g!==Z.ost){Z.ost=g;H.zmiana(g)}}
function garsc(x,y,R,je,ile){const L=Z.r.cz.map((c,i)=>[Math.hypot(x-c.h[0],y-c.h[1]),i]).filter(([d,i])=>d<R&&(Z.cel[i]>0)!==je).sort((a,b)=>a[0]-b[0]).slice(0,ile);let z=0;for(const[,i]of L)z|=wez(i,je?1:0);return z}
function dol(x,y){if(!Z||Z.p||!Z.sv.getBoundingClientRect().width)return;const t=performance.now();Z.p={x0:x,y0:y,x,y,t0:t,ruch:0,je:null,pierw:-1,wcz:t-Z.od<350}}
function rusz(x,y){const p=Z&&Z.p;if(!p)return;if(!p.ruch){if(Math.hypot(x-p.x0,y-p.y0)<6)return;p.ruch=1;zacznij();[p.x,p.y]=[p.x0,p.y0]}
  let z=0;const[ax,ay]=pkt(p.x,p.y),[bx,by]=pkt(x,y),n=Z.r.tryb==='os'?1:Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/7));p.x=x;p.y=y;
  for(let s=1;s<=n;s++){const X=ax+(bx-ax)*s/n,Y=ay+(by-ay)*s/n;if(Z.r.tryb==='os'){z|=wzdluz(naOsi(X,Y));continue}
    if(Z.r.tryb==='gesty'){if(p.je===null){const bl=je=>Z.r.cz.some((c,i)=>Math.hypot(X-c.h[0],Y-c.h[1])<26&&(Z.cel[i]>0)!==je);p.je=bl(true)?true:bl(false)?false:null}if(p.je!==null)z|=garsc(X,Y,22,p.je,9);continue}
    const i=ktora(X,Y);if(i<0)continue;const c=Z.r.cz[i];if(p.pierw<0){p.pierw=i;p.je=Z.cel[i]<1;p.byl=Z.cel[i]}
    if(i===p.pierw&&!p.wiele){const u=glab(c,X,Y)*c.n;z|=wez(i,Math.max(p.je?1:0,Math.min(p.je?c.n:c.n-1,p.je?Math.ceil(u):Math.floor(u)))/c.n)}
    else{if(!p.wiele){p.wiele=1;if(!p.je&&Z.cel[i]<1){p.je=true;z|=wez(p.pierw,p.byl)}else z|=wez(p.pierw,p.je?1:0)}z|=wez(i,p.je?1:0)}} // ruch z pustego miejsca na jedzenie to dalej jedzenie
  if(z){tyk();zmiana()}}
/* stuknięcie w plastry ułożone jeden za drugim: w ten z przodu zjada jeden, w wystający z tyłu wszystkie do niego, a w puste miejsce oddaje ostatni */
function plaster(X){const c=Z.r.cz,a=Z.cel.findIndex(v=>v<1),L=q=>q.o[0]+2,P=q=>2*q.h[0]-L(q);if(a<0)return Z.n-1;if(X<L(c[a]))return Math.max(0,Math.ceil(suma())-1);const j=c.findIndex((q,i)=>i>=a&&X<=P(q));return(j<0?Z.n-1:j)+1}
function gora(ok,x,y){const p=Z&&Z.p;if(!p)return;clearTimeout(p.tt);
  if(!p.ruch&&p.wcz)ok=0; // drugie szybkie stuknięcie w wiersz listy trafia już w jedzenie, więc się nie liczy, a pociągnięcie tak
  if(ok&&p.ruch&&(x!==p.x||y!==p.y))rusz(x,y); // ostatni ruch bywa sklejony z podniesieniem palca
  if(ok&&!p.ruch){zacznij();const[X,Y]=pkt(x,y);let z=0; // stuknięcie
    if(Z.r.tryb==='os'){const t=naOsi(X,Y),j=Math.floor(t);if(Z.n===1)z=wzdluz(t);else z=wzdluz(plaster(X))}
    else if(Z.r.tryb==='gesty')z=garsc(X,Y,34,true,4)||garsc(X,Y,34,false,4);
    else{const i=ktora(X,Y);if(i>=0)z=wez(i,Z.cel[i]<1?1:0)}
    if(z&&!SW)try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}
  Z.p=null;if(!wGr()){Z.prop=Z.start;znak()}zmiana();if(Z.prop&&Z.ost!==Z.start){Z.ost=Z.start;H.zmiana(Z.start)}guziki();
  if(SW){const el=Z.el;setTimeout(()=>{const s=el.isConnected&&el.querySelector(':scope>input');if(s)s.outerHTML=swi()})}} // świeży przełącznik po każdym geście, jak w ui/pas.js

/* przyciski na scenie */
export function kesD(){if(!Z)return;Z.cale++;Z.cel.fill(0);Z.akt.fill(0);postaw(1);pokaz()}
export function kesT(){if(!Z||!Z.cale)return;Z.cale--;if(!wGr())Z.prop=Z.start;znak();zmiana();if(Z.prop){Z.ost=Z.start;H.zmiana(Z.start)}guziki()}
export function kesZ(){$k('.ksz').innerHTML=glos();kesAudio();graj(Z.dz)}
export function kesInit(){customElements.define('kes-y',class extends HTMLElement{disconnectedCallback(){cisza()}connectedCallback(){if(this.r)return;this.r=1;let id=null;const T=e=>[...e.changedTouches].find(t=>t.identifier===id),poza=e=>e.target.closest('button');
  this.addEventListener('touchstart',e=>{if(poza(e))return;if(e.touches.length>1){if(Z&&Z.p)gora(0);return}const t=e.changedTouches[0];id=t.identifier;dol(t.clientX,t.clientY)},{passive:true});
  this.addEventListener('touchmove',e=>{const t=T(e);if(!t||!Z||!Z.p)return;if(e.cancelable)e.preventDefault();rusz(t.clientX,t.clientY)},{passive:false});
  this.addEventListener('touchend',e=>{const t=T(e);if(!t||!Z||!Z.p)return;if(Z.p.ruch||!SW)e.preventDefault();kesAudio();gora(1,t.clientX,t.clientY);id=null},{passive:false}); // samo stuknięcie zostaje dla przełącznika: to on drga
  this.addEventListener('touchcancel',e=>{if(T(e)){gora(0);id=null}});
  this.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||poza(e))return;e.preventDefault();this.focus({preventScroll:true});dol(e.clientX,e.clientY);const m=e=>rusz(e.clientX,e.clientY),u=e=>{removeEventListener('pointermove',m);removeEventListener('pointerup',u);removeEventListener('pointercancel',u);gora(e.type==='pointerup',e.clientX,e.clientY)};addEventListener('pointermove',m);addEventListener('pointerup',u);addEventListener('pointercancel',u)});
  this.addEventListener('click',e=>{if(!poza(e)){e.stopPropagation();if(!SW)e.preventDefault()}});
  this.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d||!Z||e.target!==this)return;e.preventDefault();zacznij();const c=Z.r.cz[0],kr=Z.k.kr||Z.k.g/(Z.k.l?1:c.n);ustaw(Math.max(0,wGr()+d*kr));if(!wGr())Z.prop=Z.start;znak();zmiana();guziki()})}})}
