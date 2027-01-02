/* Arkusz „Dzień z telefonu” (core/slad.js): lista zdarzeń, które telefon zapisał sam, z tym, co z nich wynika. Znany ślad ma od razu treść, nieznany pyta „Co to było?”, a „Zapisz” wpisuje całość naraz.
   sladyInit({zdanie(tekst, posiłek): rzeczy, propozycje(nazwa miejsca, posiłek), trening(k, id planu): {name, ile} albo null, treningi(k): [{n, id} albo {n, min}], jakisTrening(k), zapiszTr(k, id), zapiszCar({name, min}, k, minuta): cofnij, wpisz(rzeczy, k, m): cofnij, zapisz, waga(kg, k): cofnij, bylTrening(k), dzien(k): „Wczoraj”, sheet, close, render, toast}) raz na starcie.
   otworz(tekst): czyta notatkę i otwiera arkusz; gdy nie ma o co pytać, oddaje zdanie, dlaczego. Akcje: sladPr, sladOk, sladZm, sladRazy, sladOdrz, sladNie, sladZap. */
import {pl,r,shift,today} from '../core/util.js?v=1.64.0';
import {S,day,tot} from '../core/state.js?v=1.64.0';
import {naucz,slady,swieze,wie} from '../core/slad.js?v=1.64.0';
import {reguly} from '../core/reguly.js?v=1.64.0';
import {names,short} from '../core/foods.js?v=1.64.0';
export {bezSladow,saSlady} from '../core/slad.js?v=1.64.0';
export const VER='1.64.0'; // porównuje ją ui/app.js (taSama)
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let U={},L=[];const teraz=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
// w kopii wczytanej z pliku może tu być cokolwiek
const ob=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},st=()=>{const s=ob(S.settings.slad);return{r:ob(s.r),ok:Array.isArray(s.ok)?s.ok.filter(x=>typeof x==='string'):[],h:Object.fromEntries(Object.entries(ob(s.h)).filter(([,v])=>Array.isArray(v)))}};
const godz=m=>Math.floor(m/60)%24+':'+String(m%60).padStart(2,'0');
const co=it=>names(it.map(i=>({...i,name:short(i.name)})));
// ten sam posiłek wpisany już ręcznie nie wchodzi drugi raz
const jest=(x,it)=>{const D=new Set(day(x.k).items.filter(i=>i.meal===x.m).map(i=>i.name));return it.length>0&&it.every(i=>D.has(i.name))};
function rozpoznaj(x){if(x.t==='multi'){x.pyta=true;return x} // otwarta aplikacja nie dowodzi treningu: zawsze jedno pytanie
  if(x.t==='miejsce'){const t=/si[łl]own|trening|gym|klub/i.test(x.co)?U.trening(x.k):null;x.tr=t;x.on=!!t;return x}
  if(x.t==='waga'){x.juz=!!day(x.k).weight;x.on=!x.juz;return x}
  if(x.t==='regula')return x;
  if(x.t==='nak'||x.t==='ekran'){x.it=U.zdanie(x.co,x.m);x.on=!!x.it.length;x.pyta=!x.it.length}
  else{const w=wie(x,st().r);x.it=w.co==='zna'?w.it:[];x.zna=w.co==='zna';x.pyta=w.co==='pyta';x.obok=w.co==='nie';x.on=x.zna;x.inne=w.inne||[]}
  if(x.on&&jest(x,x.it)){x.on=false;x.juz=1}return x}
export function otworz(tekst){const T=today(),W=slady(tekst,st().ok,T).map(rozpoznaj),ma=x=>x.t==='multi'&&U.jakisTrening(x.k);L=W.filter(x=>!ma(x)&&(x.t!=='miejsce'||x.tr));
  for(const x of L)if(x.t==='multi'&&x.k===T&&teraz()-x.min<60){x.pyta=false;x.czeka=godz(x.min+60)} // trening pewnie jeszcze trwa
  if(L.every(x=>x.czeka))return L.length?`Jest ślad z MultiSportu. Wklej notatkę po ${L[0].czeka}, a zapytam o trening`:W.some(ma)?'MultiSport: trening z tego dnia już jest':'Nie ma nowych śladów';
  // reguły odkryte z historii: tylko na dziś, niezaznaczone, bo telefon ich nie widział
  const h=st().h,mj={...h,[T]:[...(h[T]||[]),...L.filter(x=>x.k===T&&x.t==='plac').map(({kl,nazwa})=>({kl,nazwa}))]},sw=new Set(L.flatMap(x=>x.k===T&&x.it||[]).map(i=>i.name));
  for(const q of reguly(T,S.days,{trening:k=>U.bylTrening(k)||k===T&&L.some(x=>x.tr&&x.k===T),miejsca:mj}))if(!sw.has(q.it.name)&&!st().ok.includes(T+'|r|'+q.it.name)){const{id,meal,...i}=q.it;L.push({id:T+'|r|'+q.it.name,k:T,g:'',t:'regula',it:[i],m:q.m,opis:q.opis,tak:q.tak,z:q.z,on:false})}
  L.sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);U.sheet('Dzień z telefonu','<div id="slL"></div>','',null,'slady');rys();return true}
const ilo=x=>(x.it||[]).flatMap(i=>Array.from({length:x.razy||1},()=>({...i})));
const proby=(x,j)=>(x.ids&&x.ids.length>1?`<button class="slr" data-a="sladRazy" data-j="${j}">${x.razy>1?`Osobne zakupy, liczę ${x.razy} razy`:`${pl(x.ids.length,'próba','próby','prób')} kartą, liczę raz`}</button>`:'')+(x.przed?`<button class="slr" data-a="sladOdrz" data-j="${j}">Karta odrzucona</button>`:'');
const wal=t=>{const m=/[€$£]|zł|kč|[a-z]{3}/i.exec(t||'');return m?'\u00a0'+({pln:'zł',eur:'€',usd:'$',gbp:'£'}[m[0].toLowerCase()]||m[0]):''};
const zrodlo=x=>x.t==='miejsce'?`${x.g}–${x.do} · Siłownia`:x.t==='nak'?`${x.g} · Naklejka`:x.t==='ekran'?`${x.g} · Zrzut zamówienia`:x.t==='waga'?`${x.g} · Waga`:x.t==='regula'?`${esc(x.opis)} · ${x.tak} z ${x.z} razy`:`${x.g} · ${esc(x.nazwa)}${x.gr!=null?' · '+(x.gr/100).toFixed(2).replace('.',',')+wal(x.x):''}`;
function wiersz(x,j){const ptak=`<button class="slp" data-a="sladOk" data-j="${j}" aria-pressed="${!!x.on}" aria-label="Zapisz: ${esc(x.tr?x.tr.name:x.t==='waga'?`waga ${String(x.kg).replace('.',',')} kg`:x.car?x.car.name:x.it?.length?co(x.it):'')}"><i aria-hidden="true">${x.on?U.znak:''}</i></button>`;
  if(x.t==='miejsce')return`<div class="slw"><div><small>${zrodlo(x)}</small><b>${esc(x.tr.name)}, jak w planie</b></div><span class="slk">${pl(x.tr.ile,'seria','serie','serii')}</span>${ptak}</div>`;
  if(x.t==='waga')return`<div class="slw"><div><small>${zrodlo(x)}${x.juz?' · już wpisana':''}</small><b>${String(x.kg).replace('.',',')} kg</b></div>${ptak}</div>`;
  if(x.t==='multi'){const T=`${x.g} · MultiSport`;
    if(x.czeka)return`<div class="slw ob"><div><small>${T}</small><span>O trening zapytam po ${x.czeka}</span></div></div>`;
    if(x.obok)return`<button class="slw ob" data-a="sladZm" data-j="${j}"><div><small>${T}</small><span>Bez treningu</span></div></button>`;
    if(!x.pyta)return`<div class="slw"><button data-a="sladZm" data-j="${j}"><small>${T}</small><b>${esc(x.tr?x.tr.name+', jak w planie':x.car.name)}</b></button><span class="slk">${x.tr?pl(x.tr.ile,'seria','serie','serii'):x.car.min+' min'}</span>${ptak}</div>`;
    x.op=U.treningi(x.k);return`<div class="slw pyt"><div><small>${T}</small><b>Co było na treningu?</b><div class="chips">${x.op.map((o,i)=>`<button data-a="sladPr" data-j="${j}" data-v="t${i}">${esc(o.n)}</button>`).join('')}</div><button class="sln" data-a="sladNie" data-j="${j}">Nie było treningu</button></div></div>`}
  if(x.pyta){const P=U.propozycje(x,x.m).slice(0,3);return`<div class="slw pyt"><div><small>${zrodlo(x)}</small>${proby(x,j)}<b>Co to było?</b><div class="chips">${[...x.inne.map((it,i)=>[co(it),'i'+i]),...P.map((n,i)=>[n,'p'+i])].slice(0,3).map(([t,v])=>`<button data-a="sladPr" data-j="${j}" data-v="${v}" aria-label="${esc(t[0].toUpperCase()+t.slice(1))}: ${esc(x.nazwa||x.co)}, ${x.g}">${esc(t[0].toUpperCase()+t.slice(1))}</button>`).join('')}</div>
    <form class="slf" data-j="${j}"><input enterkeyhint="done" autocomplete="off" value="${esc(x.txt||'')}" placeholder="Albo powiedz po swojemu" aria-label="Co to było: ${esc(x.nazwa||x.co)}"></form>${x.t==='plac'?`<button class="sln" data-a="sladNie" data-j="${j}" aria-label="To nie jedzenie: ${esc(x.nazwa||x.co)}, ${x.g}">To nie jedzenie</button>`:''}</div></div>`}
  if(x.obok)return`<button class="slw ob" data-a="sladZm" data-j="${j}"><div><small>${zrodlo(x)}</small><span>${x.odrz?'Karta odrzucona':x.rodz==='sklep'?'Zakupy':'Nie jedzenie'}, nie liczę</span></div></button>`;
  return`<div class="slw"><div class="sld"><button data-a="${x.t==='nak'||x.t==='regula'?'sladOk':'sladZm'}" data-j="${j}"><small>${zrodlo(x)}${x.zna?' · jak ostatnio':x.juz?' · już jest w dzienniku':''}</small><b>${esc(co(x.it))}${x.razy>1?' ×'+x.razy:''}</b></button>${proby(x,j)}</div><span class="slk">${r(tot(ilo(x)).kcal)} kcal</span>${ptak}</div>`}
function rys(){const e=document.querySelector('#slL');if(!e)return;const dni=[...new Set(L.map(x=>x.k))];
  e.innerHTML=dni.map(k=>(dni.length>1||k!==today()?`<p class="fh">${U.dzien(k)}</p>`:'')+`<div class="card">${L.map((x,j)=>x.k===k?wiersz(x,j):'').join('')}</div>`).join('')+'<div id="slZ" class="sbar"></div>';dol()}
// przycisk pod listą osobno, bo zmienia się też przy pisaniu; „Dalej” najpierw pokazuje, co wyszło z wpisanych słów
const pisane=()=>L.filter(x=>x.pyta&&(x.txt||'').trim());
function dol(){const e=document.querySelector('#slZ');if(!e)return;const Z=L.filter(x=>x.on),J=Z.flatMap(ilo),T=Z.filter(x=>x.tr||x.car).length,G=L.some(x=>!x.pyta&&!x.czeka&&x.t!=='regula'),q=L.filter(x=>x.pyta).length,P=pisane().length;
  e.innerHTML=P?'<button class="btn wide" data-a="sladZap">Dalej</button>':`<button class="btn wide" data-a="sladZap"${Z.length||G?'':' disabled'}>${Z.length?'Zapisz'+(J.length?` · ${r(tot(J).kcal)} kcal`:'')+(T?`${J.length?' i':' ·'} trening`:''):G?'Gotowe':'Nic do zapisania'}</button>${q&&(Z.length||G)?`<p class="cap">${pl(q,'pytanie poczeka','pytania poczekają','pytań poczeka')} do następnego razu.</p>`:''}`}
const NIEZ='Nie znam tego. Powiedz inaczej',wez=(x,it)=>{x.it=it.map(({id,meal,...i})=>i);x.txt='';x.pyta=x.obok=x.zna=false;x.on=true};
function odp(x,it){if(!it.length)return U.toast(NIEZ);wez(x,it);rys()}
export const akcje={
  sladPr(d){const x=L[+d.j];if(x.t==='multi'){const o=x.op[+d.v.slice(1)];x.tr=o.id?U.trening(x.k,o.id):null;x.car=o.id?null:{name:o.n,min:o.min};if(o.id&&!x.tr)return U.toast('Nie znam jeszcze ciężarów z tego planu');x.trId=o.id;x.pyta=false;x.on=true;return rys()}odp(x,d.v[0]==='i'?x.inne[+d.v.slice(1)]:U.zdanie(U.propozycje(x,x.m)[+d.v.slice(1)],x.m))},
  sladOk(d){const x=L[+d.j];x.on=!x.on;rys()},
  sladZm(d){const x=L[+d.j];if(x.t==='nak'||x.t==='regula')return;x.pyta=true;x.on=false;x.obok=false;x.odrz=0;x.nigdy=0;x.inne=x.it&&x.it.length?[x.it]:x.inne||[];rys()},
  sladRazy(d){const x=L[+d.j];x.razy=x.razy>1?1:x.ids.length;rys()},
  sladOdrz(d){const x=L[+d.j];x.pyta=false;x.obok=true;x.on=false;x.odrz=1;rys()},
  sladNie(d){const x=L[+d.j];x.pyta=false;x.obok=true;x.on=false;if(x.t==='multi')x.odrz=1;else x.nigdy=1;rys()},
  sladZap(){const P=pisane();if(P.length){let zle=0;for(const x of P){const it=U.zdanie(x.txt.trim(),x.m);it.length?wez(x,it):zle=1}rys();return zle&&U.toast(NIEZ)}
    const s0=JSON.parse(JSON.stringify(st())),Z=L.filter(x=>x.on),cof=[];let s={r:s0.r,ok:s0.ok,h:{...s0.h}};for(const x of L)if(x.t==='plac'&&!x.pyta&&!x.odrz&&x.kl!=='?'){const H=s.h[x.k]||[];if(!H.some(y=>y.kl===x.kl))s.h[x.k]=[...H,{kl:x.kl,nazwa:x.nazwa}]}for(const k of Object.keys(s.h))if(k<shift(today(),-60))delete s.h[k];
    for(const x of L){if(x.pyta||x.czeka)continue;if(x.nigdy)s.r=naucz(s.r,x,null);else if(x.on&&x.t==='plac')s.r=naucz(s.r,x,x.it);s.ok=[...s.ok,...(x.ids||[x.id])]}
    for(const x of Z)cof.push(x.t==='waga'?U.waga(x.kg,x.k):x.car?U.zapiszCar(x.car,x.k,x.min):x.tr?U.zapiszTr(x.k,x.trId):U.wpisz(ilo(x),x.k,x.m));s.ok=swieze(s.ok,today());S.settings.slad=s;U.zapisz();U.close();U.render();
    U.toast(Z.length?'Zapisane: '+pl(Z.length,'rzecz','rzeczy','rzeczy'):'Gotowe, nic nie dopisane',()=>{cof.reverse().forEach(f=>f());S.settings.slad=s0;U.zapisz();U.render()})}};
export function sladyInit(u){U=u;document.addEventListener('input',e=>{const f=e.target.closest('.slf');if(f){L[+f.dataset.j].txt=e.target.value;dol()}});document.addEventListener('submit',e=>{const f=e.target.closest('.slf');if(!f)return;e.preventDefault();const t=f.querySelector('input').value.trim(),x=L[+f.dataset.j];if(t)odp(x,U.zdanie(t,x.m))})}
