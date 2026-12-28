/* Arkusz „Dzień z telefonu” (core/slad.js): lista zdarzeń, które telefon zapisał sam, z tym, co z nich wynika. Znany ślad ma od razu treść, nieznany pyta „Co to było?”, a „Zapisz” wpisuje całość naraz.
   sladyInit({zdanie(tekst, posiłek): rzeczy, propozycje(nazwa miejsca, posiłek), trening(k, id planu): {name, ile} albo null, treningi(k): [{n, id} albo {n, min}], jakisTrening(k), zapiszTr(k, id), zapiszCar({name, min}, k, minuta): cofnij, wpisz(rzeczy, k, m): cofnij, zapisz, waga(kg, k): cofnij, bylTrening(k), sheet, close, render, toast}) raz na starcie.
   otworz(tekst): czyta notatki i otwiera arkusz; false, gdy nie ma nic nowego. Akcje: sladPr, sladOk, sladZm, sladRazy, sladOdrz, sladNie, sladZap. */
import {pl,r,shift,today} from '../core/util.js?v=1.50.0';
import {S,day,tot} from '../core/state.js?v=1.50.0';
import {naucz,slady,swieze,wie} from '../core/slad.js?v=1.50.0';
import {reguly} from '../core/reguly.js?v=1.50.0';
import {names,short} from '../core/foods.js?v=1.50.0';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let U={},L=[];const teraz=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const st=()=>S.settings.slad||(S.settings.slad={r:{},ok:[]});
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
export function otworz(tekst){L=slady(tekst,st().ok,today()).map(rozpoznaj)
    .filter(x=>x.t==='multi'?!U.jakisTrening(x.k)&&(x.k!==today()||teraz()-x.min>=60):x.t!=='miejsce'||x.tr);if(!L.length)return false;
  // reguły odkryte z historii: tylko na dziś, niezaznaczone, bo telefon ich nie widział
  const T=today(),h=st().h||{},mj={...h,[T]:[...(h[T]||[]),...L.filter(x=>x.k===T&&x.t==='plac').map(({kl,nazwa})=>({kl,nazwa}))]},sw=new Set(L.flatMap(x=>x.k===T&&x.it||[]).map(i=>i.name));
  for(const q of reguly(T,S.days,{trening:k=>U.bylTrening(k)||k===T&&L.some(x=>x.tr&&x.k===T),miejsca:mj}))if(!sw.has(q.it.name)&&!st().ok.includes(T+'|r|'+q.it.name)){const{id,meal,...i}=q.it;L.push({id:T+'|r|'+q.it.name,k:T,g:'',t:'regula',it:[i],m:q.m,opis:q.opis,tak:q.tak,z:q.z,on:false})}
  L.sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:0);U.sheet('Dzień z telefonu','<div id="slL"></div>','',null,'slady');rys();return true}
const ilo=x=>(x.it||[]).flatMap(i=>Array.from({length:x.razy||1},()=>({...i})));
const proby=(x,j)=>(x.ids&&x.ids.length>1?`<button class="slr" data-a="sladRazy" data-j="${j}">${x.razy>1?`Osobne zakupy, liczę ${x.razy} razy`:`${pl(x.ids.length,'próba','próby','prób')} kartą, liczę raz`}</button>`:'')+(x.przed?`<button class="slr" data-a="sladOdrz" data-j="${j}">Karta odrzucona</button>`:'');
const zrodlo=x=>x.t==='miejsce'?`${x.g}–${x.do} · Siłownia`:x.t==='nak'?`${x.g} · Naklejka`:x.t==='ekran'?`${x.g} · Zrzut zamówienia`:x.t==='waga'?`${x.g} · Waga`:x.t==='regula'?`${x.opis} · ${x.tak} z ${x.z} razy`:`${x.g} · ${esc(x.nazwa)}${x.gr!=null?' · '+(x.gr/100).toFixed(2).replace('.',',')+(/€|eur/i.test(x.x)?' €':/\$|usd/i.test(x.x)?' $':/£|gbp/i.test(x.x)?' £':' zł'):''}`;
function wiersz(x,j){const ptak=`<button class="slp" data-a="sladOk" data-j="${j}" aria-pressed="${!!x.on}" aria-label="Zapisz to"><i aria-hidden="true">${x.on?U.znak:''}</i></button>`;
  if(x.t==='miejsce')return`<div class="slw"><div><small>${zrodlo(x)}</small><b>${esc(x.tr.name)}, jak w planie</b></div><span class="slk">${pl(x.tr.ile,'seria','serie','serii')}</span>${ptak}</div>`;
  if(x.t==='waga')return`<div class="slw"><div><small>${zrodlo(x)}${x.juz?' · już wpisana':''}</small><b>${String(x.kg).replace('.',',')} kg</b></div>${ptak}</div>`;
  if(x.t==='multi'){const T=`${x.g} · MultiSport`;
    if(x.obok)return`<button class="slw ob" data-a="sladZm" data-j="${j}"><div><small>${T}</small><span>Bez treningu</span></div></button>`;
    if(!x.pyta)return`<div class="slw"><button data-a="sladZm" data-j="${j}"><small>${T}</small><b>${esc(x.tr?x.tr.name+', jak w planie':x.car.name)}</b></button><span class="slk">${x.tr?pl(x.tr.ile,'seria','serie','serii'):x.car.min+' min'}</span>${ptak}</div>`;
    x.op=U.treningi(x.k);return`<div class="slw pyt"><div><small>${T}</small><b>Co było na treningu?</b><div class="chips">${x.op.map((o,i)=>`<button data-a="sladPr" data-j="${j}" data-v="t${i}">${esc(o.n)}</button>`).join('')}</div><button class="sln" data-a="sladNie" data-j="${j}">Nie byłem</button></div></div>`}
  if(x.pyta){const P=U.propozycje(x,x.m).slice(0,3);return`<div class="slw pyt"><div><small>${zrodlo(x)}</small>${proby(x,j)}<b>Co to było?</b><div class="chips">${[...x.inne.map((it,i)=>[co(it),'i'+i]),...P.map((n,i)=>[n,'p'+i])].slice(0,3).map(([t,v])=>`<button data-a="sladPr" data-j="${j}" data-v="${v}">${esc(t[0].toUpperCase()+t.slice(1))}</button>`).join('')}</div>
    <form class="slf" data-j="${j}"><input enterkeyhint="done" autocomplete="off" placeholder="Albo powiedz po swojemu" aria-label="Co kupiłeś: ${esc(x.nazwa||x.co)}"></form>${x.t==='plac'?`<button class="sln" data-a="sladNie" data-j="${j}">To nie jedzenie</button>`:''}</div></div>`}
  if(x.obok)return`<button class="slw ob" data-a="sladZm" data-j="${j}"><div><small>${zrodlo(x)}</small><span>${x.odrz?'Karta odrzucona':x.rodz==='sklep'?'Zakupy':'Nie jedzenie'}, nie liczę</span></div></button>`;
  return`<div class="slw"><div class="sld"><button data-a="sladZm" data-j="${j}"><small>${zrodlo(x)}${x.zna?' · jak ostatnio':x.juz?' · już jest w dzienniku':''}</small><b>${esc(co(x.it))}${x.razy>1?' ×'+x.razy:''}</b></button>${proby(x,j)}</div><span class="slk">${r(tot(ilo(x)).kcal)} kcal</span>${ptak}</div>`}
function rys(){const e=document.querySelector('#slL');if(!e)return;let k='',h='';L.forEach((x,j)=>{if(x.k!==k){k=x.k;const T=today();if(k!==T||L.some(y=>y.k!==k))h+=`<h3 class="fh">${k===T?'Dziś':k===shift(T,-1)?'Wczoraj':k.slice(8)+'.'+k.slice(5,7)}</h3>`}h+=wiersz(x,j)});
  const Z=L.filter(x=>x.on),J=Z.flatMap(ilo),T=Z.filter(x=>x.tr||x.car).length,G=L.some(x=>!x.pyta&&!(x.t==='regula')),q=L.filter(x=>x.pyta).length;
  e.innerHTML=`<div class="card">${h}</div><button class="btn wide" data-a="sladZap"${Z.length||G?'':' disabled'}>${Z.length?'Zapisz'+(J.length?` · ${r(tot(J).kcal)} kcal`:'')+(T?`${J.length?' i':' ·'} trening`:''):G?'Gotowe':'Nic do zapisania'}</button>${q&&Z.length?`<p class="cap">${pl(q,'pytanie poczeka','pytania poczekają','pytań poczeka')} do następnego razu.</p>`:''}`}
function odp(x,it){if(!it.length)return U.toast('Nie znam tego. Powiedz inaczej');x.it=it.map(({id,meal,...i})=>i);x.pyta=false;x.obok=false;x.zna=false;x.on=true;x.nowe=1;rys()}
export const akcje={
  sladPr(d){const x=L[+d.j];if(x.t==='multi'){const o=x.op[+d.v.slice(1)];x.tr=o.id?U.trening(x.k,o.id):null;x.car=o.id?null:{name:o.n,min:o.min};if(o.id&&!x.tr)return U.toast('Nie znam jeszcze ciężarów z tego planu');x.trId=o.id;x.pyta=false;x.on=true;return rys()}odp(x,d.v[0]==='i'?x.inne[+d.v.slice(1)]:U.zdanie(U.propozycje(x,x.m)[+d.v.slice(1)],x.m))},
  sladOk(d){const x=L[+d.j];x.on=!x.on;rys()},
  sladZm(d){const x=L[+d.j];if(x.t==='nak'||x.t==='regula')return;x.pyta=true;x.on=false;x.obok=false;x.odrz=0;x.nigdy=0;x.inne=x.it&&x.it.length?[x.it]:x.inne||[];rys()},
  sladRazy(d){const x=L[+d.j];x.razy=x.razy>1?1:x.ids.length;rys()},
  sladOdrz(d){const x=L[+d.j];x.pyta=false;x.obok=true;x.on=false;x.odrz=1;rys()},
  sladNie(d){const x=L[+d.j];x.pyta=false;x.obok=true;x.on=false;if(x.t==='multi')x.odrz=1;else x.nigdy=1;rys()},
  sladZap(){const s0=JSON.parse(JSON.stringify(st())),Z=L.filter(x=>x.on),cof=[];let s={r:s0.r,ok:s0.ok,h:{...s0.h}};for(const x of L)if(x.t==='plac'&&!x.pyta&&!x.odrz&&x.kl!=='?'){const H=s.h[x.k]||[];if(!H.some(y=>y.kl===x.kl))s.h[x.k]=[...H,{kl:x.kl,nazwa:x.nazwa}]}for(const k of Object.keys(s.h))if(k<shift(today(),-60))delete s.h[k];
    for(const x of L){if(x.pyta)continue;if(x.nigdy)s.r=naucz(s.r,x,null);else if(x.on&&x.t==='plac')s.r=naucz(s.r,x,x.it);s.ok=[...s.ok,...(x.ids||[x.id])]}
    for(const x of Z)cof.push(x.t==='waga'?U.waga(x.kg,x.k):x.car?U.zapiszCar(x.car,x.k,x.min):x.tr?U.zapiszTr(x.k,x.trId):U.wpisz(ilo(x),x.k,x.m));s.ok=swieze(s.ok,today());S.settings.slad=s;U.zapisz();U.close();U.render();
    U.toast(Z.length?'Zapisane: '+pl(Z.length,'rzecz','rzeczy','rzeczy'):'Gotowe, nic nie dopisane',()=>{cof.reverse().forEach(f=>f());S.settings.slad=s0;U.zapisz();U.render()})}};
export function sladyInit(u){U=u;document.addEventListener('submit',e=>{const f=e.target.closest('.slf');if(!f)return;e.preventDefault();const t=f.querySelector('input').value.trim(),x=L[+f.dataset.j];if(t)odp(x,U.zdanie(t,x.m))})}
