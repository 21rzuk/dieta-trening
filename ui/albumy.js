/* Treningi jako płyty: okładki w Historii, okładka z utworem po treningu i w szczegółach treningu.
   Same liczenie i tytuły są w core/plyty.js. Rysowanie (okladki.js) wczytuje się przy pierwszej okładce, a muzyka (tasma.js i bit11.mp3)
   dopiero po „Graj”, więc start aplikacji na nic z tego nie czeka. Dźwięk nigdy nie rusza sam. */
import {naReke} from '../core/rece.js?v=1.68.0';
import {S,wsorted} from '../core/state.js?v=1.68.0';
import {dlabel,dshort,num,pl} from '../core/util.js?v=1.68.0';
import {cdist} from '../core/trening.js?v=1.68.0';
import {dyskografia,order,setTxt} from '../core/plyty.js?v=1.68.0';
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>',STOP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h12v12H6z"/></svg>';

/* ---------- dane ---------- */
let A={},D=null,opc='',K=[]; // D: dyskografia, K: z czego się składa, po jednym wpisie na trening
// Masa do podciągania to pierwsza zapisana waga, a nie ostatnia: dzięki temu tytuły starych płyt nie zmieniają się po każdym ważeniu.
const firstBw=()=>{let m='';for(const k in S.days)if((!m||k<m)&&num(S.days[k].weight)>0)m=k;return m?num(S.days[m].weight):0};
// Zakończony trening zmienia się tylko przez put, a ono zmienia w.u. Płyta zależy od wcześniejszych, więc liczą się od nowa tylko te od pierwszej zmienionej.
export function count(){const bw=firstBw(),o=bw+JSON.stringify(S.settings.rf||{}),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind&&w.date).sort(order),k=W.map(w=>w.id+'.'+(w.u||0)+'.'+w.ex.length);
  if(!D||o!==opc){D=dyskografia({bw,reset:S.settings.rf||{}});opc=o;K=[];A={}}
  let i=0;while(i<K.length&&K[i]===k[i])i++;
  while(K.length>i){const a=D.cofnij();if(a)delete A[a.id];K.pop()}
  for(;i<W.length;i++){const a=D.dodaj(W[i]);if(a)A[a.id]=a;K.push(k[i])}
  return D.out.length}
export const albumOf=(id,bez)=>{if(!bez)count();return A[id]||null};

/* ---------- okładki ---------- */
let draw=null,loading=null;const done=new Map;
const load=()=>loading??=import('./okladki.js?v=1.68.0').then(async m=>{await m.ready();draw=m.cover}).catch(()=>{loading=null}); // bez sieci i bez pamięci: zostaje czarny kwadrat z tytułem
const px=el=>Math.round(el.clientWidth*Math.min(devicePixelRatio||1,3));
function put(el){const a=A[el.dataset.cv];if(!a||!el.clientWidth)return;const n=px(el),k=[a.id,a.nr,a.title,a.reps,a.kg,a.rec,n].join('|');
  let c=done.get(k);if(!c||c.isConnected&&c.parentNode!==el){c=document.createElement('canvas');draw(c,a,n);done.set(k,c);if(done.size>12)done.delete(done.keys().next().value)}
  if(c.parentNode!==el)el.replaceChildren(c)}
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const e of es)if(!e.target.isConnected)io.unobserve(e.target);else if(e.isIntersecting)put(e.target);else e.target.replaceChildren()},{rootMargin:'500px'}):null; // długa historia: poza ekranem płótna są zwalniane
export function paint(root){const l=[...root.querySelectorAll('[data-cv]')];if(!l.length)return;
  const go=()=>l.forEach(el=>{if(!el.isConnected)return;if(io&&l.length>8)io.observe(el);else put(el)});draw?go():load().then(()=>draw&&go())}
const box=a=>`<span class="cv" data-cv="${esc(a.id)}"><b>${esc(a.title)}</b></span>`;

/* ---------- Historia ---------- */
const when=w=>{const l=dlabel(w.date),d=dshort(w.date);return esc(/^(Dziś|Wczoraj)$/.test(l)?l:d)};
export function tile(w){const at=`class="alb" data-a="showW" data-id="${esc(w.id)}"`;
  if(w.kind)return`<button ${at}><span class="cv car"><b>${w.m?cdist(w):w.min+'\u00a0min'}</b></span><b>${esc(w.name)}</b><small>${when(w)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</small></button>`;
  const a=A[w.id],n=w.ex.reduce((n,e)=>n+e.sets.length,0);
  return`<button ${at}${a?` aria-label="${esc(w.name)}, ${when(w)}, płyta ${esc(a.title)}"`:''}>${a?box(a):'<span class="cv"></span>'}<b>${esc(w.name)}</b><small>${when(w)} · ${pl(n,'seria','serie','serii')}${w.imp?typeof w.imp==='string'?' · '+(w.imp==='Strong'?'ze ':'z ')+esc(w.imp):' · z notatek':''}</small></button>`}
export function shelf(){ // cała historia, miesiąc po miesiącu
  count();const M=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'],g={};
  for(const w of wsorted())if(w.end)(g[w.date.slice(0,7)]??=[]).push(w);
  return Object.entries(g).map(([k,l])=>`<h3 class="fh">${M[+k.slice(5)-1]} ${k.slice(0,4)}</h3><div class="albs">${l.map(tile).join('')}</div>`).join('')}

/* ---------- okładka z „Graj” i lista serii ---------- */
export const big=(a,isNew)=>`<div class="lp${isNew?' new':''}">${box(a)}<div class="lpb"><button class="gpl" data-a="grajP" data-id="${esc(a.id)}" aria-label="Graj płytę ${esc(a.title)}">${PLAY}</button><p><b>Płyta ${a.nr}</b>${esc(a.sub)}</p><i><u class="gp"></u></i></div></div>`;
export const tracks=(a,bez)=>`<div class="card">${a.tracks.map((t,i)=>`<div class="row"><div>${esc(t.name)}${t.rec&&!bez?' <b class="okc">Rekord</b>':''}<small class="ses">${naReke(t.name)?'na rękę ':''}${t.sets.map((s,j,L)=>{const r=p=>p&&p.w===s.w;let x=setTxt(t.name,s.w,s.r);if(r(L[j-1]))x=x.replace(/^.* × /,'');if(r(L[j+1]))x=x.replace(/ (powt\.|s)$/,'');return(j?r(L[j-1])?', ':' · ':'')+`<span data-k="${i}-${j}">${esc(x).replace(/ /g,'\u00a0')}</span>`}).join('')}</small></div></div>`).join('')}</div>`;

/* ---------- muzyka ---------- */
let au=null,bit=null,bitT=0,now=null,tok=0,raf=0;const mem=new Map;
function silence(){ // 50 ms ciszy: play() w chwili dotknięcia odblokowuje dźwięk na iPhonie, zanim utwór się policzy
  const b=new Uint8Array(844),v=new DataView(b.buffer),s=(o,t)=>[...t].forEach((c,i)=>b[o+i]=c.charCodeAt(0));
  s(0,'RIFF');v.setUint32(4,836,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,800,true);
  return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
let quiet;
async function song(a){const k=a.id+'|'+a.reps+'|'+a.kg+'|'+a.sets;if(mem.has(k))return mem.get(k);
  const T=await import('./tasma.js?v=1.68.0');
  bit??=(async()=>{const q=await fetch('bit11.mp3?v=1');if(!q.ok)throw new Error('bit '+q.status);return T.loadBit(new File([await q.blob()],'bit11.mp3'))})();
  let b;try{b=await bit}catch(e){bit=null;throw e}
  const x=await T.flip(b,a);x.url=URL.createObjectURL(x.blob);mem.set(k,x);
  if(mem.size>4){const o=mem.keys().next().value;URL.revokeObjectURL(mem.get(o).url);mem.delete(o)}
  clearTimeout(bitT);bitT=setTimeout(()=>{bit=null},12e4); // rozpakowany bit to ok. 20 MB: po 2 minutach znika z pamięci
  return x}
const btn=(h,l)=>{const b=$('.lp .gpl');if(b){b.innerHTML=h;if(l)b.setAttribute('aria-label',l)}};
const media=(k,f)=>{try{navigator.mediaSession.setActionHandler(k,f)}catch(e){}};
export function stop(){tok++;cancelAnimationFrame(raf);if(!now)return;now=null;au.pause();
  try{navigator.mediaSession.metadata=null}catch(e){}media('play',null);media('pause',null);
  btn(PLAY,'Graj');document.querySelectorAll('.ses .on').forEach(x=>x.classList.remove('on'));const i=$('.lp .gp');if(i)i.style.width=0}
export async function play(id,toast){
  if(now){const same=now===id;stop();if(same)return}
  const a=A[id];if(!a)return;const my=++tok;now=id;
  au??=new Audio;au.onended=null; // koniec chwili ciszy to jeszcze nie koniec utworu
 
  au.src=quiet??=silence();au.play().catch(()=>{});btn('<span class="spin"></span>','Przygotowuję utwór, dotknij, żeby przerwać');
  try{const x=await song(a);if(my!==tok)return;au.onended=stop;au.src=x.url;
    const c=document.querySelector(`.lp [data-cv="${CSS.escape(id)}"] canvas`);
    if(navigator.mediaSession&&window.MediaMetadata){navigator.mediaSession.metadata=new MediaMetadata({title:a.title,artist:'Szlif',album:'Płyta '+a.nr,...(c?{artwork:[{src:c.toDataURL('image/jpeg',.85),sizes:c.width+'x'+c.width,type:'image/jpeg'}]}:{})});media('play',()=>au.play());media('pause',()=>au.pause())}
    await au.play().catch(async e=>{if(e.name==='NotSupportedError')await new Promise(r=>setTimeout(r,400));if(my!==tok||e.name!=='NotSupportedError')throw e;au.load();return au.play()}); // zaraz po chwili ciszy silnik Safari co trzeci raz odmawia (22 z 69 prób), a ten sam utwór wczytany jeszcze raz gra (1 odmowa na 28)
    if(my!==tok)return;btn(STOP,'Zatrzymaj');step(x)}
  catch(e){if(my!==tok)return;stop();toast(e instanceof TypeError||/^bit /.test(e.message)?'Pierwsze odtworzenie potrzebuje internetu':'Dźwięk nie ruszył. Dotknij Graj jeszcze raz.')}}
function step(x){const t=au.currentTime,i=$('.lp .gp');if(i)i.style.width=Math.min(100,t/x.sec*100)+'%';
  let ev=null;for(const e of x.events)if(e.t<=t+.03)ev=e;const k=ev?ev.track+'-'+ev.set:'';
  document.querySelectorAll('.ses span').forEach(s=>s.classList.toggle('on',s.dataset.k===k));
  raf=requestAnimationFrame(()=>step(x))}
