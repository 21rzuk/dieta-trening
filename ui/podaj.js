/* ---------- Podaj: z telefonu na telefon ----------
   Plan albo posiłek idzie kodem QR z ekranu na ekran (core/podaj.js, core/qr.js) albo tym samym w linku. Bez konta, serwera i sieci.
   podO: rzecz, którą ktoś właśnie podał i która czeka na „Biorę”; podL: link z tego, co podaję ja. */
import {num,nz,pl,r,r1,same,today,uid} from '../core/util.js?v=1.66.0';
import {MEALS,S,day,tot} from '../core/state.js?v=1.66.0';
import {names} from '../core/foods.js?v=1.66.0';
import {WD,goalTxt} from '../core/trening.js?v=1.66.0';
import {lsGet,lsSet,persist,put} from '../platform/store.js?v=1.66.0';
import {jestPodaj,rozbierz,slad,spakuj} from '../core/podaj.js?v=1.66.0';
import {$} from './ruch.js?v=1.66.0';
export {rozbierz};
export const VER='1.66.0'; // porównuje ją ui/app.js (taSama)
let ZDRK,close,esc,gf,isNew,kodQr,naTrening,nbx,posilekNa,pusto,render,rutyny,sheet,startScan,toast; // z ui/app.js
export const init=u=>{({ZDRK,close,esc,gf,isNew,naTrening,nbx,posilekNa,pusto,render,rutyny,sheet,startScan,toast}=u);kodQr=u.potem(()=>import('../core/qr.js?v=1.66.0'),m=>m.qr)};
let podO=null,podL='',podN=0,podBez=new Set;
const POSB=['śniadanie','obiad','kolację','przekąski','drugie śniadanie'];
const pszt=t=>sheet('',t.replace('<h1>','<h1 id="sht">'),'',undefined,'full pod');
async function podQr(o){ // kod na ekranie; podN pilnuje, żeby starszy, wolniej policzony kod nie wszedł na nowszy
  const n=++podN,[k,qr]=await Promise.all([spakuj(o),kodQr().catch(()=>0)]);if(n!==podN)return;podL=k.link;const c=$('#qrc'),q=qr&&qr(k.qr),b=$('#podb');if(!c)return;if(b)b.disabled=false; // link jest gotowy także wtedy, gdy kod się nie mieści
  if(!q){c.hidden=true;return $('#podi').textContent=(qr?'To za dużo na jeden kod.':'Kod się nie wczytał.')+' Wyślij link.'}
  const R=Math.min(3,devicePixelRatio||1),m=4,w=c.parentNode.clientWidth,s=Math.max(2,Math.floor(w*R/(q.n+2*m))),z=s*(q.n+2*m);c.hidden=false;c.width=c.height=z;c.style.width=c.style.height=z/R+'px';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);x.fillStyle='#000';
  for(let i=0;i<q.n;i++)for(let j=0;j<q.n;j++)if(q.d[i*q.n+j])x.fillRect((j+m)*s,(i+m)*s,s,s)}
const podEk=(h,pod,wiersz)=>pszt(`<div class="wel"><h1>${h}</h1><div class="qrb"><canvas id="qrc" role="img" aria-label="Kod do zeskanowania drugim telefonem"></canvas></div>${pod||''}<p class="pdi" id="podi">${wiersz||'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Bez Szlifu wystarczy zwykły aparat.'}</p><div class="btns"><button class="btn" id="podb" data-a="podLink" disabled>Wyślij link</button></div></div>`);
const podDni=()=>rutyny().filter(x=>!podBez.has(x.id)).map(x=>({name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex.map(e=>({name:e.name,sets:Math.max(1,r(num(e.sets))),reps:String(e.reps)}))}));
export async function odbiorT(t){try{return odbior(await rozbierz(t))}catch(e){toast(e.message)}}
const nowy=()=>isNew()&&!lsGet('fit.zdr'),podStopka=()=>nowy()?`<p class="wz">${ZDRK}</p>`:'';
const naIkone=o=>o.link&&'standalone'in navigator&&!navigator.standalone?'<button class="btn ghost wide" data-a="podKopia">Mam już Szlif na ekranie początkowym</button>':''; // Safari i ikona mają na iPhonie osobną pamięć
export function odbior(o){podO=o;const n=nowy(),cz=n?'<p class="wk">Cześć! Tu Szlif.</p>':'';
  if(o.t==='plan')return pszt(`<div class="wel">${cz}<h1>Dostajesz plan</h1><div class="pdl">${o.dni.map(d=>`<div><b>${d.d!=null?WD[d.d]+' · ':''}${esc(d.name)}</b><span>${d.ex.map(e=>esc(e.name)+' '+esc(goalTxt(e.sets,e.reps))).join(', ')}</span></div>`).join('')}</div><button class="btn wide" data-a="podBierz">Biorę</button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`);
  if(o.t==='jedz')return pszt(`<div class="wel">${cz}<h1>Dostajesz ${POSB[o.m]}</h1><p class="pdm">Moja porcja</p>${nbx('pod',100,'Moja porcja','%',3.2)}<div class="pdl" id="podi2"></div><div class="chips">${[0,4,1,2,3].filter(i=>i!==4||S.settings.ds||o.m===4).map(i=>`<button data-a="podPos" data-m="${i}" aria-pressed="${i===o.m}">${MEALS[i]}</button>`).join('')}</div><button class="btn wide" data-a="podBierz" id="podk"></button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`),podPv();
}
export function podPv(){const el=$('#pod');if(!el||!podO)return;const k=podP();$('#podi2').innerHTML=podO.it.map(i=>`<div class="pdw"><b>${esc(i.name)}</b><span>${i.g?gf(i.g*k)+' g':''}</span></div>`).join('');$('#podk').textContent='Biorę · '+r(tot(podO.it).kcal*k)+' kcal'}
const podP=()=>{const v=num($('#pod').value);return Math.min(300,v>0?v:100)/100};
export const podKc=v=>r(tot(podO.it).kcal*v/100)+' kcal'; // napis przy liczbie przesuwanej palcem
/* Link z # w adresie: raz przyjęty nie pyta drugi raz. W Safari na iPhonie zostaje w adresie, a manifest znika, żeby ikona dodana do ekranu początkowego zapamiętała cały adres razem z planem. */
const safari='standalone'in navigator&&!navigator.standalone;
const podSl=o=>{if(!o.link)return;try{sessionStorage.setItem('fit.pod',o.link)}catch(e){}lsSet('fit.pod',o.link);if(!safari)history.replaceState(null,'',location.pathname+location.search)};
export function podStart(){ // true: w adresie jest coś do odebrania
  if(!jestPodaj(location.hash))return false;const s=slad(location.hash);let b='';try{b=sessionStorage.getItem('fit.pod')}catch(e){}if(b===s||navigator.standalone&&lsGet('fit.pod')===s)return false;
  if(safari)document.querySelector('link[rel=manifest]')?.remove();
  rozbierz(location.hash).then(o=>odbior({...o,link:s})).catch(e=>{toast(e.message);if(nowy())pusto()});return true}
export function podaj(){const L=rutyny();if(!L.length)return podSkan();podBez=new Set([...podBez].filter(id=>L.length>1&&L.some(x=>x.id===id)));if(podBez.size===L.length)podBez.clear();
  podEk('Podaj plan',L.length>1?`<div class="chips pdc">${L.map(x=>`<button data-a="podDz" data-id="${esc(x.id)}" aria-pressed="${!podBez.has(x.id)}">${esc(x.name)}</button>`).join('')}</div>`:`<p class="pdi">${esc(L[0].name)}</p>`);podQr({t:'plan',dni:podDni()})}
export function podajJ(k,m){ // posiłek m z dnia k
  const it=day(k).items.filter(i=>i.meal===m);if(!it.length)return;podEk('Podaj '+POSB[m],`<p class="pdi"><b>${esc(names(it))}</b> · ${r(tot(it).kcal)} kcal</p>`,'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Potem ustawia swoją porcję.');
  podQr({t:'jedz',m:m,it:it.map(i=>({name:i.name,g:num(i.g),kcal:i.kcal||0,p:i.p||0,f:i.f||0,c:i.c||0}))})}
export function podSkan(){pszt(`<div class="wel"><h1>Skanuj</h1><div class="cam"><video id="cam" playsinline autoplay muted></video></div><p class="pdi" id="scst" role="status">Uruchamiam aparat</p><button class="btn ghost wide" data-a="podWklej">Mam link, wklej</button></div>`);startScan(1)}
export const akcje={
  podDz(d){const n=rutyny().length;podBez.has(d.id)?podBez.delete(d.id):podBez.size<n-1&&podBez.add(d.id);document.querySelectorAll('#sheet [data-a=podDz]').forEach(b=>b.setAttribute('aria-pressed',String(!podBez.has(b.dataset.id))));podQr({t:'plan',dni:podDni()})},
  async podLink(){try{if(navigator.share)return await navigator.share({url:podL})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(podL);toast('Link skopiowany')}catch(e){toast('Nie wysłało się. Pokaż drugiej osobie ten kod')}},
  async podWklej(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('Telefon nie dał wkleić. Stuknij link w wiadomości.')}if(!jestPodaj(t))return toast('W schowku nie ma linku ze Szlifu');odbiorT(t)},
  async podKopia(){try{await navigator.clipboard.writeText(location.href);toast('Skopiowane. Otwórz Szlif z ikony, potem „+ Dodaj”, „Skanuj” i wklej link w pole na cyfry.')}catch(e){toast('Nie skopiowało się. Skopiuj adres strony z przeglądarki')}},
  podPos(d){podO.m=+d.m;document.querySelectorAll('#sheet [data-a=podPos]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===d.m)))},
  podNie(){const o=podO;if(o)podSl(o);podO=null;close();if(nowy())pusto()},
  podBierz(){const o=podO,n=nowy();if(!o)return;let un,t;
    if(o.t==='plan'){const L=Object.values(S.routines),ids=[],zaj=new Set(L.map(x=>x.d).filter(d=>d!=null)),kl=e=>nz(e.name)+'|'+e.sets+'|'+e.reps;
      o.dni.forEach((x,i)=>{const ta=L.find(q=>same(q.name,x.name)&&q.ex.length===x.ex.length&&q.ex.every((e,j)=>kl(e)===kl(x.ex[j])));if(ta)return; // ten sam plan już jest
        let nm=x.name,j=2;while(Object.values(S.routines).some(q=>same(q.name,nm)))nm=x.name+' '+j++;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:nm,...(x.d!=null&&!zaj.has(x.d)?{d:x.d}:{}),ex:x.ex.map(e=>({...e}))};put('routines',id);ids.push(id)}); // dzień tygodnia zajęty przez własny plan zostaje przy nim
      naTrening();t=ids.length?'Plan dodany: '+pl(ids.length,'trening','treningi','treningów'):'Ten plan masz już na liście';un=ids.length&&(()=>{ids.forEach(id=>delete S.routines[id]);persist();render()})}
    else{const k=podP(),[d,ids]=posilekNa(o.m,o.it.map(i=>({name:i.name,g:r1(i.g*k),kcal:i.kcal*k,p:i.p*k,f:i.f*k,c:i.c*k})));
      t=`Dodano ${POSB[o.m]}: ${r(tot(o.it).kcal*k)} kcal`;un=()=>{d.items=d.items.filter(i=>!ids.includes(i.id));put('days',d.id);render()}}
    podSl(o);podO=null;if(n)lsSet('fit.zdr',String(Date.now()));close();render();scrollTo(0,0);toast(t,un||undefined)},
};
