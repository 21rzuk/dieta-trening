/* ---------- historia z innej aplikacji ----------
   Plik CSV z Hevy, Strong albo FitNotes (core/historia.js): najpierw podsumowanie, jednostka, niepewne nazwy i plany do wzięcia, dopiero „Dodaj” coś zapisuje.
   Tego, co już jest w dzienniku, ten kod nie zmienia: dochodzą tylko nowe treningi (id od „h”) i nowe plany, a „Cofnij wczytanie” usuwa dokładnie je. */
import {EXLIB,WD,WDL,kg,nextT,range,tg,tgo,work} from '../core/trening.js?v=1.61.3';
import {dshort,nz,pl,today,uid} from '../core/util.js?v=1.61.3';
import {S,wsorted} from '../core/state.js?v=1.61.3';
import {wJezyku} from '../core/jezyk.js?v=1.61.3';
import {persist} from '../platform/store.js?v=1.61.3';
import {ZlyPlik,czytaj,nazwy,okres,plany,zakres,zbuduj} from '../core/historia.js?v=1.61.3';
import {$} from './ruch.js?v=1.61.3';
export const VER='1.61.3'; // porównuje ją ui/app.js (taSama)
let IC,close,esc,gone,naTrening,render,sheet,toast,zA;export const init=u=>{({IC,close,esc,gone,naTrening,render,sheet,toast,zA}=u)}; // z ui/app.js
let hsUn=null;
let hs=null; // {P: wiersze, N: nazwy, lb: true, false albo null (nie wiadomo), open: rozwinięta nazwa, pl: {nazwa planu: czy brać}, all: czy lista rozwinięta}
const hsZ=()=>{const na=Object.fromEntries(hs.N.map(e=>[e.raw,e.n]));hs.W=zbuduj(hs.P,{lb:!!hs.lb,na},S.workouts);const jest=new Set(Object.values(S.routines).map(x=>nz(x.name).trim()));hs.R=plany(hs.W.nowe).filter(x=>!jest.has(nz(x.name).trim()));hs.R.forEach(x=>{hs.pl[x.name]??=!jest.size})};
const hsKeep=()=>{const y=$('#sheet').scrollTop;hsDraw();$('#sheet').scrollTop=y},hsE=k=>hs.N[+k];
export async function hsPlik(we){try{const P=czytaj(we),zn=new Set([...Object.values(S.workouts).flatMap(w=>w.ex.map(e=>e.name)),...Object.values(S.routines).flatMap(x=>x.ex.map(e=>e.name))]);
    hs={P,N:nazwy(P,S.settings.imN||{},[...zn]),lb:P.jed?false:null,open:null,pl:{},all:false};hs.N.forEach(e=>{e.pyt=!e.sure});hsZ();hsShow();return true}
  catch(e){const t=e instanceof ZlyPlik?e.message:'Nie udało się odczytać tego pliku. Pobierz go jeszcze raz z tamtej aplikacji.',m=$('#hsm');if(m){m.textContent=t;m.classList.add('bad')}else toast(t);return false}}
function hsShow(){sheet('Historia '+zA(hs.P.src),'<div id="hsb"></div>');hsDraw()}
function hsRow(e,i){const on=hs.open===i,q=e.pyt&&!e.sure&&!on,b=(n,t)=>`<button data-a="hsAlt" data-i="${i}" data-n="${esc(n)}">${esc(t)}</button>`;
  return`<div class="zpx${on?' on':''}"><button class="row" data-a="hsOpen" data-i="${i}" aria-expanded="${on}"><div>${esc(e.n)}<small>${e.n===e.raw?q?'w pliku osobno, podobne do: '+esc(e.alt[0]):'nazwa z pliku':`„${esc(e.raw)}”${q?', sprawdź, czy o to chodzi':''}`}</small></div><b class="zpn">${e.ile}×</b></button>`+
    (q?`<div class="chips zda">${e.kol?b(e.raw,'Zostaw osobno')+b(e.alt[0],'Połącz'):b(e.n,'Tak')+e.alt.map(a=>b(a,a)).join('')+b(e.raw,'Zostaw nazwę z pliku')}</div>`:'')+
    (on?`<div class="zpe"><label for="hsi">Ćwiczenie w Szlifie</label><input id="hsi" data-hn="${i}" list="exl" value="${esc(e.n)}" maxlength="80" autocomplete="off"><datalist id="exl">${EXLIB.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div class="btns" style="margin-top:10px"><button class="btn sec2" data-a="hsAlt" data-i="${i}" data-n="${esc(e.raw)}">Nazwa z pliku</button><button class="btn" data-a="hsOpen" data-i="${i}">Gotowe</button></div></div>`:'')+`</div>`}
function hsDraw(){const box=$('#hsb');if(!box)return;const{P,N,W,R}=hs,n=W.nowe.length,rok=k=>dshort(k)+' '+k.slice(0,4);
  if(!n){box.innerHTML=`<div class="card"><div class="empty">Wszystkie treningi z tego pliku (${W.jest}) masz już w dzienniku.</div></div><button class="btn wide" style="margin-top:14px" data-a="close">Gotowe</button>`;return}
  const pyt=N.map((e,i)=>[e,i]).filter(([e])=>e.pyt),resz=N.map((e,i)=>[e,i]).filter(([e])=>!e.pyt),wl=resz.filter(([e])=>e.n===e.raw&&!EXLIB.includes(e.n)).length;
  const uw=[P.rozg?`Rozgrzewki (${pl(P.rozg,'seria','serie','serii')}) zostają w pliku, żeby nie psuły celów.`:'',W.jest?`Już w dzienniku: ${pl(W.jest,'trening','treningi','treningów')}, bez dublowania.`:'',P.pom?`Pominięte wiersze, których nie da się odczytać: ${P.pom}.`:''].filter(Boolean);
  let q='';if(!P.jed){const m=P.W.reduce((a,x)=>x.w>a.w?x:a,P.W[0]),nm=(N.find(e=>e.raw===m.raw)||{n:m.raw}).n,ch=(v,t,x)=>`<button class="row" data-a="hsLb" data-v="${v}" aria-pressed="${hs.lb===!!v}"><div>${t}<small>${esc(nm)}: ${x}</small></div>${hs.lb===!!v?IC.ok:''}</button>`;
    q=`<h3 class="fh">W czym są ciężary?</h3><p class="cap" style="padding:0 0 8px">Ten plik nie mówi, czy to kilogramy, czy funty. Które brzmi znajomo?</p><div class="card hsq">${ch(0,'Kilogramy',kg(m.w)+'\u00a0kg')}${ch(1,'Funty',kg(m.w)+'\u00a0lb, czyli '+kg(Math.round(m.w*.90718474)/2)+'\u00a0kg')}</div>`}
  box.innerHTML=`<div class="card"><div class="stat s3"><div><b class="num">${n}</b><span>${pl(n,'trening','treningi','treningów').replace(/^\d+ /,'')}</span></div><div><b class="num">${W.serie}</b><span>${pl(W.serie,'seria','serie','serii').replace(/^\d+ /,'')}</span></div><div><b class="num">${N.length}</b><span>${pl(N.length,'ćwiczenie','ćwiczenia','ćwiczeń').replace(/^\d+ /,'')}</span></div></div><p class="cap">${rok(W.od)===rok(W.do)?rok(W.od):`Od ${rok(W.od)} do ${rok(W.do)}, ${okres(W.od,W.do)}`}.${uw.length?' '+uw.join(' '):''}</p></div>${q}`+
    (pyt.length?`<h3 class="fh">Sprawdź ${pl(pyt.length,'nazwę','nazwy','nazw')}</h3><div class="card">${pyt.map(([e,i])=>hsRow(e,i)).join('')}</div>`:'')+
    (resz.length?`<details class="chg" id="hsd"${hs.all?' open':''}><summary>${pyt.length?'Pozostałe ćwiczenia':'Ćwiczenia z pliku'} (${resz.length})</summary><p class="cap" style="padding:0 0 8px">Z polskimi nazwami z listy Szlifu.${wl?` Pod nazwą z pliku: ${wl}.`:''} Stuknij, żeby zmienić.</p><div class="card">${resz.map(([e,i])=>hsRow(e,i)).join('')}</div></details>`:'')+
    (R.length?`<h3 class="fh">Zrobić z tego plany?</h3><p class="cap" style="padding:0 0 8px">Treningi powtarzane w ostatnich 8 tygodniach pliku.</p><div class="card">${R.map((x,i)=>`<button class="row hsp" data-a="hsPl" data-i="${i}" aria-pressed="${!!hs.pl[x.name]}"><div>${esc(x.name)}<small>${x.d!=null?WD[x.d]+' · ':''}${esc(x.ex.map(e=>e.name).join(', '))}</small></div><i>${hs.pl[x.name]?IC.ok:''}</i></button>`).join('')}</div>`:'')+
    `<div class="btns sbar"><button class="btn" data-a="hsSave">Dodaj ${pl(n,'trening','treningi','treningów')}</button></div>`;
  const d=$('#hsd');if(d)d.addEventListener('toggle',()=>{if(hs)hs.all=d.open})}
function hsCele(){ // najbliższy trening z planu, w którym jest coś z historii, a bez planów ostatni trening z pliku: od razu z policzonymi celami
  const t=new Date().getDay(),wk=x=>x.d==null?8:(x.d-t+7)%7,ma=e=>{const g=range(e.reps);return g.hi>0?nextT(e.name,g.lo,g.hi):null};
  for(const x of Object.values(S.routines).sort((a,b)=>wk(a)-wk(b)||(a.o||0)-(b.o||0))){const L=x.ex.map(e=>({n:e.name,t:ma(e)})).filter(e=>e.t);if(L.length)return{name:x.name+(x.d!=null?', '+WDL[x.d].toLowerCase():''),L}}
  const w=wsorted().find(w=>w.end&&!w.kind);if(!w)return null;return{name:w.name,L:w.ex.map(e=>{const x=work(e);return x&&{n:e.name,t:ma({name:e.name,reps:zakres(x.r)})}}).filter(e=>e&&e.t)}}
function hsPo(b){const c=hsCele(),n=b.w.length,pr=c&&c.L.some(e=>e.t.why==='przerwa'||e.t.why==='poprz');hsUn=b;
  sheet('Historia jest w Szlifie',`<div class="card"><div class="row"><div>Doszło ${pl(n,'trening','treningi','treningów')}${b.r.length?` i ${pl(b.r.length,'plan','plany','planów')}`:''}<small>Twoje wcześniejsze wpisy są bez zmian.</small></div></div></div>`+
    (c&&c.L.length?`<h3 class="fh">Cele: ${esc(c.name)}</h3><div class="card">${c.L.map(e=>`<div class="row"><div>${esc(e.n)}<small>ostatnio ${dshort(e.t.L.date)}: ${tg(e.n,e.t.L.w,e.t.L.r)}</small></div><b class="zpn">${tgo(e.n,e.t)}</b></div>`).join('')}</div><p class="cap" style="padding-left:0">${pr?'Po dłuższej przerwie cele zaczynają się lżej. ':''}Policzone z Twojej historii.</p>`:'')+
    `<button class="btn wide" style="margin-top:14px" data-a="close">Gotowe</button><button class="btn ghost wide" data-a="hsUndo">Cofnij wczytanie</button>`)}
export function hsWpis(t){const n=t.value.trim(),e=hs&&hsE(t.dataset.hn);if(n&&e){e.n=n;e.sure=true;t.closest('.zpx').querySelector('.row>div').firstChild.textContent=n}}
export const akcje={
  hsNew(){naTrening();render();
    sheet('Historia z innej aplikacji',`<p class="cap" style="padding-left:0">Hevy, Strong albo FitNotes. Cele policzą się z niej od razu.</p><label class="btn wide" for="hsf" style="margin:12px 0 0;font-size:17px;cursor:pointer">Wybierz plik CSV</label><input id="hsf" type="file" hidden><p class="cap" id="hsm" role="status" style="padding-left:0"></p><h3 class="fh">Skąd wziąć plik</h3><div class="card">${[['Hevy','Profile → Settings → Export & Import Data → Export Workouts'],['Strong','Settings → Export Strong Data (Android: Export Data)'],['FitNotes','Settings → Spreadsheet Export → Workout Export (Android)']].map(([a,b])=>`<div class="row"><div>${a}<small>${b}</small></div></div>`).join('')}</div><p class="cap" style="padding-left:0">Zapisz plik w Plikach, wróć tutaj i go wybierz.</p>`)},
  hsOpen(d){const i=+d.i;hs.open=hs.open===i?null:i;hsZ();hsKeep();gone()},
  hsAlt(d){const e=hsE(d.i);e.n=d.n;e.sure=true;hs.open=null;hsZ();hsKeep();gone()},
  hsLb(d){hs.lb=d.v==='1';hsZ();hsKeep()},
  hsPl(d){const x=hs.R[+d.i];hs.pl[x.name]=!hs.pl[x.name];hsKeep()},
  hsSave(){if(hs.lb===null){$('.hsq').scrollIntoView({block:'center'});return toast('Wybierz, czy ciężary są w kilogramach, czy w funtach')}
    const t=Date.now(),b={w:[],r:[],n:S.settings.imN},d={workouts:{},routines:{}};hsZ();
    for(const w of hs.W.nowe){d.workouts[w.id]={...w,u:t};b.w.push(w.id)}
    hs.R.filter(x=>hs.pl[x.name]).forEach((x,i)=>{const id=uid()+i;d.routines[id]={id,o:t+i,c:today(),u:t,name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex};b.r.push(id)});
    wJezyku(d);Object.assign(S.workouts,d.workouts);Object.assign(S.routines,d.routines);
    S.settings.imN={...b.n,...Object.fromEntries(hs.N.map(e=>[nz(e.raw),e.n]))};S.settings.u=t; // przy następnym pliku te same nazwy, także poprawione ręcznie
    persist();hs=null;naTrening();render();hsPo(b)},
  hsUndo(){const b=hsUn;if(!b)return;hsUn=null;b.w.forEach(id=>delete S.workouts[id]);b.r.forEach(id=>delete S.routines[id]);if(b.n)S.settings.imN=b.n;else delete S.settings.imN;persist();close();render();toast('Cofnięte. Dziennik jest taki jak przed wczytaniem.')}
};
