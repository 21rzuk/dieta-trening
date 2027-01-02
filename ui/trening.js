/* Zakładka Trening poza trwającym treningiem: najbliższy trening na plakacie (sztanga z krążkami na dziś, cele, Start),
   progres od głównych bojów i historia jako zwykła lista. Tylko rysowanie: akcje są w ui/app.js, liczenie w core/trening.js.
   Plan w pasku na dole: stuknięcie pokazuje go na plakacie (akcja trSel), a bez stuknięcia wybiera go domyslny(). */
import {S,wsorted} from '../core/state.js?v=1.68.0';
import {dlabel,dshort,e1,monday,num,nz,pd,pl,r,same,today} from '../core/util.js?v=1.68.0';
import {bylo,BAR,BWX,MAIN,NOBAR,PACKO,PACKS,PLATES,cel,WD,WDG,WDL,cHabit,cardios,cdist,domyslny,doneWk,goalTxt,jp,kg,missed,nextT,packD,plan12,plany,wkP,range,routineEx,tgs,tgso,trwaPrz} from '../core/trening.js?v=1.68.0';
import {label,prosto,setTxt} from '../core/plyty.js?v=1.68.0';
import {albumOf,count} from './albumy.js?v=1.68.0';
import {pas} from './pas.js?v=1.68.0';
import {para} from '../core/superseria.js?v=1.68.0';
import {ileNie} from '../core/niezrobione.js?v=1.68.0';
import {klocek} from './klocki.js?v=1.68.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nb=s=>String(s).replace(/ /g,'\u00a0');
// nazwa planu dużymi literami: po ukośniku i plusie wolno zejść do nowej linii, a od długości najdłuższego słowa zależy wielkość liter
export const lam=s=>esc(s).replace(/[\/+]/g,'$&<wbr>'),slowo=s=>Math.max(...String(s).split(/[\s\/+-]+/).map(x=>x.length));
const GO='<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',OK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>',PLUS='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>';

/* ---------- sztanga z boku: krążki na dziś ---------- */
const TAL={25:[78,13],20:[78,11],15:[66,9],10:[54,8],5:[42,7],2.5:[32,5],1.25:[25,4]};
export function sztanga(w){ // gryf 20 kg, krążki od największego; wjeżdżają po kolei
  let x=(w-20)/2;const L=[];for(const p of PLATES)while(x>=p-1e-9){L.push(p);x-=p}
  const sum=L.reduce((s,p)=>s+TAL[p][1]+2,0),k=Math.min(1.5,74/(sum||1));let o=84,g='';
  L.forEach((p,i)=>{const[h,b]=TAL[p],q=b*k;g+=`<g class="tal" style="--i:${i}"><rect x="${(170+o).toFixed(1)}" y="${42-h/2}" width="${q.toFixed(1)}" height="${h}" rx="1.5"/></g><g class="tal l" style="--i:${i}"><rect x="${(170-o-q).toFixed(1)}" y="${42-h/2}" width="${q.toFixed(1)}" height="${h}" rx="1.5"/></g>`;o+=q+2*k});
  return`<svg class="szg" viewBox="0 0 340 84" aria-hidden="true"><path d="M2 39h78v6H2zM260 39h78v6h-78zM80 40.5h180v3H80zM78 33h4v18h-4zM258 33h4v18h-4z"/>${g}</svg>`}

/* ---------- plakat ---------- */
export const serTx=(n,L)=>{const g=[];for(const s of L){const w=num(s.w)>0?(BWX.test(n)?'+':'')+kg(num(s.w)):'',l=g[g.length-1];if(l&&l.w===w)l.r.push(s.r);else g.push({w,r:[s.r]})}
  return g.map(x=>(x.w?x.w+'\u00a0×\u00a0':'')+x.r.join(', ')).join(' · ')}; // serie jednym ciągiem: 80 × 8, 8, 7 · 70 × 10
/* Zapisany trening stoi na plakacie swojego planu zamiast sztangi, bo szuka się go właśnie tutaj, a krążki są już niepotrzebne: dzisiejszy, dopiero co powiedziany za inny dzień (zap)
   i ten z tego tygodnia, gdy plan ma stały dzień. Plan bez stałego dnia może wypaść drugi raz w tygodniu, więc zostaje przy nim sztanga. Trening spoza planów widać na plakacie domyślnym (sam). */
const dzis=(x,zap,sam)=>{const L=wsorted().filter(w=>w.end&&!w.kind&&!w.imp),d=w=>w.date===today()||w.id===zap;return x&&L.find(w=>same(w.name,x.name)&&(d(w)||x.d!=null&&w.date>=monday()))||(sam||!x)&&L.find(w=>d(w)&&(!x||!plany().some(q=>same(q.name,w.name))))||null};
const zrob=w=>{const n=w.ex.length-3;return`<button class="tr-zr" data-a="showW" data-id="${esc(w.id)}"><span><small>${w.date===today()?'Zapisane dziś':'Zapisane: '+esc(dlabel(w.date))+', '+dshort(w.date)}</small>${w.ex.slice(0,n>1?3:4).map(e=>`<span>${esc(label(e.name))} <b>${esc(serTx(e.name,e.sets))}</b></span>`).join('')}${n>1?`<small>+ ${cw(n)}</small>`:''}${(w.nie||[]).some(e=>!e.zs)?`<small>Nieodhaczone: ${ser(ileNie(w))}</small>`:''}</span>${GO}</button>`};
const roz=(n,t)=>{const L=t.L;if(!L)return'Twój ciężar na start';if(t.jak)return'';const d=t.w-L.w; // zmiana względem ostatniego razu, krótko
  if(t.why==='przerwa'||t.why==='poprz')return'lżej po przerwie';if(t.why==='lzej')return'lżejszy tydzień';
  if(d>1e-6)return'+'+nb(kg(d)+' kg');if(d<-1e-6)return'−'+nb(kg(-d)+' kg');
  return t.r>L.r?'+'+nb((t.r-L.r)+' '+jp(n)):t.r<L.r?'−'+nb((L.r-t.r)+' '+jp(n)):''}; // ten sam cel co ostatnio nie potrzebuje opisu
const ser=n=>pl(n,'seria','serie','serii'),cw=n=>pl(n,'ćwiczenie','ćwiczenia','ćwiczeń');
const tasma=(x,now)=>{const zr=doneWk(x.name);return x.d===now&&!zr?'Dziś':zr?'Zrobiony w tym tygodniu':missed().some(m=>m.id===x.id)?'Do nadrobienia z '+WDG[x.d]:x.d!=null&&!(wkP(x)<(now+6)%7&&trwaPrz()&&x.id===domyslny())?((x.d-now+7)%7===1?'Jutro':WDL[x.d]):'Następny w kolejce'}; // po przerwie dzień, który minął, nie jest zaległy
export const gryf=n=>BAR.test(n)&&!NOBAR.test(n),naGryf=e=>e.t&&e.t.w>=20&&BAR.test(e.name)&&!NOBAR.test(e.name);
const swiezy=()=>!wsorted().some(w=>w.end&&!w.kind); // przed pierwszym treningiem wszystko jest pierwszy raz, więc pod ćwiczeniami nie ma o czym pisać
const slowem=e=>{const m=/^\s*(\d+)\s*(?:[-–]\s*(\d+))?\s*$/.exec(e.reps),n=+e.sets||1;return m?`<i>${ser(n)} po</i>${m[1]}${m[2]?'–'+m[2]:''} <i>${jp(e.name)==='s'?'s':m[2]||m[1]!=='1'?'razy':'raz'}</i>`:esc(goalTxt(e.sets,e.reps))}; // „4 × 6–10” nic nie mówi komuś, kto idzie pierwszy raz
export const wiersz=(e,t)=>{const s=ser(+e.sets||1); // opis klocka: nazwa, serie ze zmianą i cel na dziś
  return t?{nazwa:label(e.name),pod:[s,t.why==='nowy'?'nowy ciężar, ile dasz radę':roz(e.name,t)].filter(Boolean).join(' · '),cel:tgso(e.name,t)}:{nazwa:label(e.name),pod:esc(prosto(e.name))||(swiezy()?'':'pierwszy raz'),cel:swiezy()?slowem(e):esc(goalTxt(e.sets,e.reps)),brak:1}};
export const szb=e=>`${sztanga(e.t.w)}<p>${esc(label(e.name))}: ${e.t.w>20?'na stronę <b>'+nb(kg((e.t.w-20)/2)+' kg')+'</b>':'sam gryf'}</p>`;
function plakat(x,now,on,cicho,zr){ // on: rozwinięty klocek (jego ciężar stoi na sztandze), cicho: bez wjazdu krążków przy samych zmianach
  const E=x.ex.map(e=>({...e,t:cel(e)})),b=on!=null&&E[on]&&naGryf(E[on])?E[on]:E.find(naGryf),maja=new Set(x.ex.map(e=>nz(e.name)));
  return`<div class="plk${cicho?' cicho':''}" data-cal><p class="plt"><i>${zr&&same(zr.name,x.name)&&zr.date===today()?'Zrobiony dziś':tasma(x,now)}</i><span>${ser(x.ex.reduce((n,e)=>n+(+e.sets||1),0))}</span></p><h2 class="${x.name.length>12||slowo(x.name)>10?'dl':''}">${lam(x.name)}</h2>`+
    (zr?zrob(zr):b?`<div class="szb">${szb(b)}</div>`:'')+
    (zr?'<p class="tr-nast">Następnym razem</p>':'')+`<div class="pll" data-id="${esc(x.id)}">${E.map((e,i)=>{const j=para(E,i);return klocek(e,i,wiersz(e,e.t),on===i,maja,j<0?0:j>i?1:2)}).join('')}</div><div class="klx"><button class="kla" data-a="klAdd">${PLUS}Dodaj ćwiczenie</button><button class="ib" data-a="editR" data-id="${esc(x.id)}" aria-label="Nazwa i dzień: ${esc(x.name)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/></svg></button></div></div>`}
const cardioN=()=>{const ch=cHabit(),l=cardios().sort((a,b)=>b.start-a.start)[0];return ch?ch.name:l?l.name:'Basen'};
function plakatC(now){ // basen albo inne cardio: minuty i zapis są na pulpicie
  const ch=cHabit(),l=cardios().sort((a,b)=>b.start-a.start)[0],n=cardioN(),tu=cardios().some(w=>w.date===today());
  return`<div class="plk"><p class="plt"><i>${tu?'Zrobione dziś':ch&&ch.d===now?'Dziś':ch?WDL[ch.d]:'Cardio'}</i><span>${l?'ostatnio '+dshort(l.date)+', '+l.min+'\u00a0min'+(l.m?', '+cdist(l):''):'zapisz po wszystkim'}</span></p><h2>${esc(n)}</h2>`+
    `<button class="plw" data-a="cardio" data-n="${esc(n)}">Dystans, inny dzień albo inne cardio</button></div>`}
/* gotowe plany: ile dni, nazwa i które to dni; jedno stuknięcie dodaje plan i stawia na plakacie jego pierwszy trening. Bez planów (od = dzisiejszy dzień tygodnia) plan zaczyna się dziś */
export const gotowe=(ile,od)=>PACKO.slice(0,ile).map((i,n)=>{const p=PACKS[i],D=packD(p,od);return`<button class="tr-gp" data-a="addPack" data-i="${i}"><i>${p.ile}</i><span><b>${esc(p.name)}</b><small>${n?'':'najprostszy · '}${D[0]==null?'po kolei, bez stałych dni':D.map(d=>d===od?'dziś':WD[d].toLowerCase()).join(', ')}</small></span></button>`}).join('');
/* pulpit: wszystko, czego się używa, stoi na dole w zasięgu kciuka (Start albo minuty i zapis, pod nim dni). Trzyma się nad nawigacją, dopóki widać plakat (position:sticky), a przy Progresie i Historii odjeżdża razem z nim. */
const pulpit=(x,sel,min,dni,mow,zw)=>`<div class="dk${zw?' zw':''}">`+(zw?'':x?`<div class="pls"><button class="btn" data-a="start" data-id="${esc(x.id)}"${x.ex.length?'':' disabled'}>Start</button>${mow}</div>`:sel==='cardio'?(n=>`<div class="pls row qa it">${pas('min',min(n),'min')}<button class="btn" data-a="cQuick" data-n="${esc(n)}">Zapisz</button></div>`)(cardioN()):`<div class="pls"><button class="btn b2" data-a="zpNew">Mam swój plan</button><button class="btn b2" data-a="start">Bez planu</button>${mow}</div>`)+dni+`</div>`;
export function gora(sel,min,gear,on,cicho,mow='',zap,zw){ // czarny pas: tytuł, plakat wybranego treningu i pulpit z paskiem planów; zw: plan, którego pasek jest zwinięty
  const rs=plany(),now=new Date().getDay(),ms=new Set(missed().map(x=>x.id)),ch=cHabit(),cd=cardios(),ct=cd.some(w=>w.date===today());
  const sam=sel==='cardio'?!cd.length:!rs.some(x=>x.id===sel);if(sam)sel=domyslny(rs);const zwi=!!sel&&zw===sel; // zwinięty: żaden dzień nie jest już biały (aria-expanded mówi, który stoi na plakacie), a „Start” zostaje jako mały przycisk na końcu rzędu dni
  const tab=(id,d,bez,n,done,miss)=>`<button data-a="trSel" data-id="${esc(id)}" aria-pressed="${sel===id&&!zwi}"${sel===id?` aria-expanded="${!zwi}"`:''} class="${miss?'ms':''}" aria-label="${d===now?'Dziś':d!=null?WDL[d]:bez}: ${esc(n)}${done?', zrobiony w tym tygodniu':miss?', do nadrobienia':''}"><small>${d===now?'Dziś':d!=null?WD[d]:bez}${done?OK:''}</small>${(n+'').length>16?`<span class="dl">${esc(n)}</span>`:esc(n)}</button>`;
  const T=rs.map(x=>({w:wkP(x),h:tab(x.id,x.d,'Plan',x.name,doneWk(x.name),ms.has(x.id))}));
  if(cd.length)T.push( /* basen ma jedno miejsce: przed pierwszym wpisem odnośnik niżej, potem zakładkę */{w:ch?(ch.d+6)%7+.5:9.5,h:tab('cardio',ch?ch.d:null,'Cardio',ch?ch.name:'Basen',ch?doneC():ct,false)});
  const x=rs.find(x=>x.id===sel);
  return`<div class="band tr"><div class="bar"><h1 style="text-align:left;padding-left:4px">Trening</h1>${gear}</div>`+
    (x?plakat(x,now,on,cicho,dzis(x,zap,sam)):sel==='cardio'?plakatC(now):`<div class="plk">${(z=>z?zrob(z):'')(dzis(null,zap))}<h2 class="dl">Wybierz plan</h2><p class="plo">Szlif policzy ciężary na każdy następny raz.</p></div><div class="tr-gps">${gotowe(3,now)}</div>`)+
    `<div class="plf">${x||sel==='cardio'?'<button class="plw" data-a="start">Bez planu</button>':''}${cd.length?'':'<button class="plw" data-a="cardio">Basen albo cardio</button>'}</div>`+
    pulpit(x,sel,min,T.length?`<div class="dnr"><div class="plb">${T.sort((a,b)=>a.w-b.w).map(t=>t.h).join('')}</div>${zwi&&x&&x.ex.length?`<button data-a="start" data-id="${esc(x.id)}" class="pl1 pst">Start</button>`:`<button data-a="trPlus" class="pl1" aria-label="Dodaj plan">${PLUS}</button>`}</div>`:'',mow,!!T.length&&zwi)+`</div>`}
const doneC=()=>cardios().some(w=>w.date>=monday());

/* ---------- progres: najpierw główne boje ---------- */
const BOJE=[/sztangi na ławce/i,/Przysiad ze/i,/^Martwy ciąg$/i,/OHP|żołniersk/i,/Podciąganie na drążku/i,/Wiosłowanie sztangą/i,/rumuński/i,/skosie/i];
const boj=n=>{const i=BOJE.findIndex(re=>re.test(n));return i<0?MAIN.test(n)?BOJE.length:99:i};
const lista=()=>routineEx().map((e,i)=>({...e,i,b:boj(e.name)})).filter(e=>e.hi>0&&bylo(e.name,e.lo,e.hi)).sort((a,b)=>a.b-b.b||a.i-b.i); // rozpiska (p) dopiero przy rysowaniu wiersza
function pasek(e){ // wypełnione: ostatni wynik, kreskowane: 12 tygodni, kreska: rekord (wszystko jako szacowany maks)
  const p=e.p,z=p.out[11],o=p.o,rec=p.rec,cur=p.L.rec,cel=z.w+o>0?e1(z.w+o,Math.max(1,z.r)):0;if(!(rec>0&&cur>0))return{b:'',t:''};
  const mx=Math.max(rec,cel,cur),pr=x=>(x/mx*100).toFixed(1)+'%',ile=Math.min(100,Math.floor(cur/rec*100+1e-6));
  return{b:`<i class="pgb" aria-hidden="true">${cel>cur?`<s style="width:${pr(cel)}"></s>`:''}<u style="width:${pr(Math.min(cur,mx))}"></u><em style="left:${pr(Math.min(rec,mx))}"></em></i>`,t:ile>=100?'':ile+'% rekordu'}}
const wierszP=e=>{const p=e.p=plan12(e.name,e.lo,e.hi),q=pasek(e);return`<button class="row pg" data-a="prog" data-n="${esc(e.name)}" aria-label="${esc(label(e.name))}${q.t?', '+q.t.replace(/<[^>]*>/g,''):''}: teraz ${tgs(e.name,p.L.w,p.L.r)}, za 12 tygodni ${tgso(e.name,p.out[11])}"><div><span class="pnz">${esc(label(e.name))}${q.t?`<small>${q.t}</small>`:''}</span><span class="pgl"><b>${tgs(e.name,p.L.w,p.L.r)}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg><b class="now">${tgso(e.name,p.out[11])}</b></span>${q.b}</div></button>`};
/* śledzone ćwiczenia: wybrane przez człowieka (settings.pgs, najwyżej 5) albo, dopóki nic nie wybierze, główne boje */
export const PGN=5;
const sledz=L=>{const w=S.settings.pgs;if(Array.isArray(w)){const o=w.map(n=>L.find(e=>same(e.name,n))).filter(Boolean);if(o.length)return o}const g=L.filter(e=>e.b<99);return(g.length>2?g:L).slice(0,PGN)};
export const sledzone=()=>sledz(lista()).map(e=>e.name);
export function progres(part=''){const L=lista();if(!L.length)return part&&`<div class="sec"><div class="sh"><h2>Progres</h2></div><div class="card">${part}</div></div>`;const W=sledz(L); // part: wiersz „Serie na partię”, gdy jest co pokazać
  return`<div class="sec"><div class="sh"><h2>Progres</h2><span>za 12 tygodni</span></div><div class="card">${W.map(wierszP).join('')}<button class="row addrow" data-a="progAll" aria-label="Wszystkie (${L.length}): progres">Wszystkie (${L.length})</button>${part}</div></div>`}
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l6 6L20 6"/></svg>';
export function progresAll(){const L=lista(),W=sledz(L),on=new Set(W.map(e=>e.name)),k=(t,l)=>l.length?`<h3 class="fh">${t}</h3><div class="card">${l.map(e=>`<div class="pgw"><button class="pgk" data-a="pgSet" data-n="${esc(e.name)}" aria-pressed="${on.has(e.name)}" aria-label="Śledź: ${esc(label(e.name))}"><i>${PIN}</i></button>${wierszP(e)}</div>`).join('')}</div>`:'';
  return k('Śledzone',W)+`<p class="cap" style="padding-left:0">Na ekranie Trening najwyżej ${PGN}.</p>`+k('Pozostałe',L.filter(e=>!on.has(e.name)))}

/* ---------- historia: lista ---------- */
const MS=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
const zrodlo=w=>w.imp?typeof w.imp==='string'?(w.imp==='Strong'?'ze ':'z ')+w.imp:'z notatek':'';
function wierszH(w){
  const d=pd(w.date),data=`<span class="hd"><b>${d.getDate()}</b>${MS[d.getMonth()]}</span>`,at=`class="row hw1" data-a="showW" data-id="${esc(w.id)}"`;
  if(w.kind)return`<button ${at}>${data}<div><strong>${esc(w.name)}</strong><small>${w.min}\u00a0min${w.m?' · '+cdist(w):''}</small></div>${GO}</button>`;
  const a=albumOf1(w.id),n=w.ex.reduce((n,e)=>n+e.sets.length,0),T=a?a.tracks.slice(0,2):[];
  const min=!w.imp||typeof w.imp==='string'?r((w.end-w.start)/6e4):0;
  return`<button ${at}>${data}<div><strong>${esc(w.name)}</strong>${T.length?`<span class="hx">${T.map(t=>esc(label(t.name))+' '+nb(esc(setTxt(t.name,t.top.w,t.top.r)))).join(', ')}</span>`:''}<small>${[ser(n),min>1&&min+'\u00a0min',esc(zrodlo(w))].filter(Boolean).join(' · ')}</small></div>${GO}</button>`}
let A1=null;const albumOf1=id=>A1?A1(id):albumOf(id);
const zPlyt=f=>{count();A1=id=>albumOf(id,1);try{return f()}finally{A1=null}}; // płyty liczą się raz na całą listę
export function historia(){return zPlyt(()=>{const L=wsorted().filter(w=>w.end);
  return`<div class="sec"><div class="sh"><h2>Historia</h2></div>`+(L.length?`<div class="card">${L.slice(0,5).map(wierszH).join('')}<button class="row addrow" data-a="histAll" aria-label="Wszystkie (${L.length}): historia">Wszystkie (${L.length})</button></div>`
    :`<div class="card"><div class="empty">Tu będą Twoje treningi.</div><button class="row" data-a="hsNew"><div>Mam historię w innej aplikacji<small>Hevy, Strong albo FitNotes</small></div>${GO}</button></div>`)+`</div>`})}
const MIES=['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
export function historiaAll(od,ile){return zPlyt(()=>{const g={};for(const w of wsorted().filter(w=>w.end).slice(od,ile))(g[w.date.slice(0,7)]??=[]).push(w);
  return Object.entries(g).map(([k,l])=>`<h3 class="fh">${MIES[+k.slice(5)-1]} ${k.slice(0,4)}</h3><div class="card">${l.map(wierszH).join('')}</div>`).join('')})}

/* ---------- plakat przesuwany w bok: następny albo poprzedni dzień, bez sięgania do paska ---------- */
export function bokInit(wybierz){let g=null;
  const dni=()=>[...document.querySelectorAll('.plb [data-a=trSel]')],cicho=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('touchstart',e=>{const p=e.target.closest&&e.target.closest('.plk');g=null;if(!p||e.touches.length>1||e.target.closest('.klu,.klp,pas-n'))return;const t=e.touches[0],D=dni(),i=D.findIndex(b=>b.hasAttribute('aria-expanded'));if(t.clientX<24||i<0)return;g={p,x:t.clientX,y:t.clientY,i,D,os:0,dx:0}},{passive:true});
  addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.os){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<1.3*Math.abs(dy)){g=null;return}g.os=1}
    g.dx=dx;g.n=g.i+(dx<0?1:-1);g.p.style.transform=`translateX(${g.D[g.n]?dx:dx/5}px)`;g.D.forEach((b,k)=>b.classList.toggle('nad',k===g.n&&Math.abs(dx)>=64))},{passive:true});
  const koniec=ok=>{const o=g;g=null;if(!o||!o.os)return;o.D.forEach(b=>b.classList.remove('nad'));const b=o.D[o.n],s=Math.sign(o.dx);
    if(!ok||!b||Math.abs(o.dx)<64){o.p.style.transition=cicho()?'':'transform .18s';o.p.style.transform='';return}
    wybierz(b.dataset.id);const n=document.querySelector('.plk');if(n&&!cicho())n.animate([{transform:`translateX(${-s*innerWidth*.7}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})};
  addEventListener('touchend',()=>koniec(1));addEventListener('touchcancel',()=>koniec(0))}
