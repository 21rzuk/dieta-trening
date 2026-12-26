/* Ekrany, arkusze, akcje (A) i start aplikacji. Rdzeń (liczenie, baza, trening) jest w core/, zapis danych w platform/store.js.
   Wersje w adresach importów (?v=) muszą być takie same jak VER: zmienia je tools/wersja.js. */
import {ago,badNum,d1,dlabel,dshort,e1,mmss,monday,nb,num,nz,pd,pl,r,r1,same,shift,today,uid,usd,yr,zl} from '../core/util.js?v=1.47.0';
import {DEF,KINDS,MEALS,S,active,adopt,blank,day,fixS,lastSet,setS,tot,wsorted} from '../core/state.js?v=1.47.0';
import {BASE,DBV,FORMATS,OFF_FIELDS,favId,favList,favOn,foodAlts,gkey,grp,grpd,isFav,jak,mineP,names,offFood,offTxt,pmatch,ppro,prepFor,prepLine,recents,short,unitsOf,when} from '../core/foods.js?v=1.47.0';
import {regula,typG} from '../core/miary.js?v=1.47.0';
import {dopelnij,zgadnij} from '../core/zgadnij.js?v=1.47.0';
import {BAR,BWX,CARDIO,EXLIB,LOADED,MAIN,NOBAR,PACKS,STEP,WD,WDL,WHY,whyT,zPlanu,alts,best,bigStep,cHabit,cardios,cdist,exNote,exReps,goalTxt,hitT,holdOn,jp,kg,lastSets,ld,mkEx,nextPlan,nextT,noKg,oddW,packD,plan12,range,regular,restFor,sedzR,routineEx,sessions,stepFor,tg,tgo,tgs,tgso,trainOnly,warm,cel,kdOf,week1,work} from '../core/trening.js?v=1.47.0';
import {cofnijNauke,ucz} from '../core/nauka.js?v=1.47.0';
import {pierwszy} from '../core/pierwszy.js?v=1.47.0';
import {DRUGI,INNY,naDrugi,plEx,wJezyku,wz} from '../core/jezyk.js?v=1.47.0';
import {ileNie,nieOd,odetnij,sily,wznow,zNie} from '../core/niezrobione.js?v=1.47.0';
import {naReke} from '../core/rece.js?v=1.47.0';
import * as SS from '../core/superseria.js?v=1.47.0';
import * as PT from './popraw-trening.js?v=1.47.0';
import {AIM,AI_SCHEMA,AI_SYS,SDKV,av,avTxt} from '../core/ai.js?v=1.47.0';
import {NOTE,SRWZ,TXT,WIEK,WZOD,bandOf,bandPocz,dayNo,fromProf,plan,powod,review,wiekOf,zTygodnia,zwyczaj} from '../core/cele.js?v=1.47.0';
import {kid,kupLista,kupione} from '../core/paragon.js?v=1.47.0';
import {MB,czytajZdjecie,kawalki,przygotuj,wPamieci} from '../platform/paragon-zdjecie.js?v=1.47.0';
import {etykieta,gdzie,kadr} from '../core/etykieta.js?v=1.47.0';
import {GRUPY,NOWE,nowsze} from '../core/nowosci.js?v=1.47.0';
import {rdzenie,szukaj} from '../core/szukaj.js?v=1.47.0';
const stem=w=>w.replace(/e?s$/,'');
const jednaSzt=(q,f)=>{const w=x=>nz(x).split(/[^a-z]+/)[0];return f.raz>1&&f.gs>=15&&w(q)===w(f.name)&&!/s$/.test(w(q))?f.gs:0}; // egg: jedno, eggs: tyle, co ostatnio
import {piec,piecUcz,pieczone} from '../core/piec.js?v=1.47.0';
import {miaraZ,uczMiary} from '../core/moje-miary.js?v=1.47.0';
import {ZlyPlik,czytaj,nazwy,okres,plany,zakres,zbuduj} from '../core/historia.js?v=1.47.0';
import {label,prosto,setTxt} from '../core/plyty.js?v=1.47.0';
import {jestPodaj,rozbierz,slad,spakuj} from '../core/podaj.js?v=1.47.0';
import {qr} from '../core/qr.js?v=1.47.0';
import * as PLY from './albumy.js?v=1.47.0';
import * as TR from './trening.js?v=1.47.0';
import {klockiInit,zakres as klZ,zmien} from './klocki.js?v=1.47.0';
import {drgIn,pas,pasInit,pasN} from './pas.js?v=1.47.0';
import {kes} from '../core/kesy.js?v=1.47.0';
import {kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ} from './kesy.js?v=1.47.0';
import {srednio,zwykle} from '../core/typowe.js?v=1.47.0';
import {calyDzien,karta,kartaInit,nastepnyPosilek,poprawki,popraw,wpiszProp,zestaw} from './karta.js?v=1.47.0';
import {pokazPrzes,przes,przesInit} from './przesun.js?v=1.47.0';
import {NATIVE,beforeUpdate,del,flushNow,loadLocal,lsGet,lsSet,persist,put,startStore,store,wipeAll} from '../platform/store.js?v=1.47.0';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={cam:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h4L9 5h6l1.5 2.5h4v11.5h-17z"/><circle cx="12" cy="13" r="3.6"/></svg>',mik:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v2M14 20h2M19 19h1v1"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z" fill="currentColor"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 11h16M8 3v4M16 3v4"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><path d="M10.0 5.3L10.2 2.6L13.8 2.6L14.0 5.3L15.3 5.8L17.4 4.1L19.9 6.6L18.2 8.7L18.7 10.0L21.4 10.2L21.4 13.8L18.7 14.0L18.2 15.3L19.9 17.4L17.4 19.9L15.3 18.2L14.0 18.7L13.8 21.4L10.2 21.4L10.0 18.7L8.7 18.2L6.6 19.9L4.1 17.4L5.8 15.3L5.3 14.0L2.6 13.8L2.6 10.2L5.3 10.0L5.8 8.7L4.1 6.6L6.6 4.1L8.7 5.8z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ok2:'<svg viewBox="0 0 24 24"><path d="M2 13l4 4 8.5-9M11 16l1.2 1L22 7.5"/></svg>',food:'<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 2-3 5-3 8h3zm0 8v10"/></svg>',gym:'<svg viewBox="0 0 24 24"><path d="M3 12h18M6 7v10M18 7v10M3 9.5v5M21 9.5v5"/></svg>',chart:'<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 15l4-5 3 3 4-6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',mi:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',st:'<svg class="st" viewBox="0 0 24 24" role="img" aria-label="Favorite"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',up:'<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',sh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 12v9h14v-9"/></svg>',go:'<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>'};

/* ---------- stan i zapis ----------
   Cały stan to jeden obiekt S. Po każdej zmianie zapisuje się od razu w dwóch miejscach
   pamięci urządzenia: localStorage (klucz fit.v1) i IndexedDB (baza fit). Przy starcie
   wygrywa nowsza kopia. Kształt danych: days[data]={items:[],weight}, foods, routines, workouts. */
const VER='1.47.0';
// zastrzeżenie zdrowotne: jedno zdanie na powitaniu (ZDRK), pełne na stałe w Ustawieniach (ZDR). Bez osobnego okna i „Rozumiem”: żaden przepis go nie wymaga.
// fit.zdr w localStorage, poza kopią: powitanie już było
const ZDRK='Szlif is a log, not medical advice. If you have a condition or an injury, or are pregnant, ask a doctor first.';
const ZDR=['This app helps you log food and workouts. It is not medical or dietary advice and does not replace a doctor, dietitian or trainer.',
  'Talk to a doctor before changing your diet or starting to train, especially if you have a medical condition, are pregnant or have had an injury.',
  'Calories and macros are approximate, and workout goals are calculated from your history. If something hurts, stop the exercise.'];
const KLOW='Below 1200 kcal a day, set your diet with a doctor or dietitian.';
// dane wydawcy do uzupełnienia przed wydaniem (na końcu, razem z regulaminem); te same pola są w polityka.html
const INFO={wydawca:'[PUBLISHER]',email:'[E-MAIL]'};
// teksty licencji dołączonych części, pokazywane w Ustawieniach
const LICS=[['barcode-detector, MIT','../vendor/LICENSE-barcode-detector.txt'],['zxing-wasm, MIT','../vendor/LICENSE-zxing-wasm.txt'],['ZXing-C++, Apache 2.0','../vendor/LICENSE-zxing-cpp.txt'],
  ['onnxruntime-web, MIT','../vendor/paragon/LICENSE-onnxruntime.txt'],['PaddleOCR (models), Apache 2.0','../vendor/paragon/LICENSE-modele.txt'],['TinyCLIP (model), MIT','../vendor/oko/LICENSE.txt'],['MediaPipe Pose, Apache 2.0','../vendor/poza/LICENSE.txt'],
  ['Anthropic SDK, Apache 2.0','../vendor/LICENSE-anthropic-sdk.txt'],['Anton, SIL OFL 1.1','../fonts/OFL-Anton.txt'],['Barlow, SIL OFL 1.1','../fonts/OFL-Barlow.txt'],['Barlow Condensed, SIL OFL 1.1','../fonts/OFL-Barlow-Condensed.txt']];
loadLocal(); // stan z localStorage od razu; IndexedDB i plik (aplikacja natywna) dochodzą w startStore
let warned=0;
function warn(){if(warned++)return;setTimeout(()=>toast('Can\'t save data on this device. Make a backup in Settings.'),0)}
function softRender(){const a=document.activeElement;if(!$('#shade').classList.contains('on')&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))render()}
let booted=0;const prevV=lsGet('fit.ver'); // numer wersji z poprzedniego uruchomienia
const storeReady=startStore({warn,adopted:()=>{if(booted)softRender()},prev:prevV===VER?null:prevV||''}); // w aplikacji natywnej plik jest czytany przed pierwszym rysowaniem
let lastDay=today();
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){whDrop();flushNow();stopScan();return}
  if(lastDay!==today()){if(cur===lastDay)cur=today();lastDay=today();softRender()}
  if(active()){closeStale();if(!active())softRender()}
  if(restEnd>Date.now()&&active())wake(true); // iOS zwalnia blokadę ekranu, gdy aplikacja schodzi w tło
  tick(); // licznik przerwy od razu aktualny po powrocie do aplikacji
});
addEventListener('pagehide',()=>{whDrop();flushNow()});

/* ---------- pomocnicze ---------- */
let tab='dieta',cur=today();
const mp=t=>`<span class="mp"><span><b class="p">P</b> ${r(t.p)}</span><span><b class="f">F</b> ${r(t.f)}</span><span><b class="c">C</b> ${r(t.c)}</span></span>`;
function closeStale(){ // trening bez ruchu od 4 godzin (zapomniane Zakończ): zapisuje zrobione serie z godziną ostatniej, z Cofnij
  const w=active();if(!w||w.keep)return;const la=lastSet(w);if(Date.now()-Math.max(w.start||0,la)<4*36e5)return;
  const full=JSON.parse(JSON.stringify(w)),back=()=>{S.workouts[full.id]={...full,keep:1};put('workouts',full.id);tab='trening';render()};
  odetnij(w);restEnd=0;lsSet('fit.rest',0);
  if(!w.ex.length){del('workouts',w.id);return toast('Removed the empty workout '+w.name+' of '+dshort(w.date),back)}
  w.end=la?la+12e4:w.start+Math.min(Date.now()-w.start,36e5);put('workouts',w.id);
  toast('Saved the unfinished workout '+w.name+(la?', last set '+ago(la):' of '+dshort(w.date)),back)}
/* Komunikat zasłania to, co pod nim, więc łapie dotyk na całej szerokości: stuknięcie w napis albo ruch palcem tylko go chowa. Gaśnie ćwierć sekundy (klasa ga)
   i tyle jeszcze trzyma dotyk, więc spóźnione albo podwójne stuknięcie nie trafia w rzecz, która była pod spodem. Palec na przycisku zatrzymuje znikanie. */
let tT;const tZa=ms=>{clearTimeout(tT);$('#toast').classList.remove('ga');tT=setTimeout(tKon,ms)},tKon=()=>{clearTimeout(tT);$('#toast').classList.add('ga');tT=setTimeout(()=>$('#toast').classList.remove('on','ga'),250)};
function toast(msg,undo,co){const t=$('#toast'),b=t.querySelector('button');t.classList.remove('pie');if($('#toastp'))$('#toastp').remove();t.querySelector('span').textContent=msg;b.hidden=!undo;b.textContent=co||'Undo';b.onclick=e=>{if(e.detail&&fresh(b))return;undo();t.classList.remove('on')};b.onpointerdown=()=>tZa(2000);t.classList.add('on');tZa(co?9000:undo?6000:2600)}
for(const n of['click','touchmove'])$('#toast').addEventListener(n,e=>{if(!e.target.closest('button')&&!(n==='click'&&fresh($('#toast'))))tKon()},{passive:true}); // fresh: drugie szybkie stuknięcie w przycisk, po którym komunikat wyjechał, jeszcze go nie chowa
/* Klawiatura telefonu zakrywa dół strony zamiast ją zmniejszyć. --kb i --kt: ile okna ubywa z dołu i z góry (style: body.kb). Miary są z visualViewport, a nie
   z getBoundingClientRect: gdy iPhone sam podjedzie stroną do pola, prostokąty na niej liczą się już od góry widocznej części i miejsce ubywałoby dwa razy.
   Pole w arkuszu dostaje kursor przez pisz(): arkusz najpierw robi miejsce na klawiaturę (jej wysokość pamięta fit.kb0 dla liter i fit.kb1 dla liczb), a dopiero potem
   ona wyjeżdża, więc iPhone nie ma czego przesuwać i nic nie skacze. Kto wejdzie w pole inaczej (strzałki nad klawiaturą, dyktowanie), dostaje to samo z miar.
   Układ kb jest tylko wtedy, gdy kursor stoi w polu, bo po schowaniu klawiatury Safari zostawia czasem widok o 24 px za niski (bugs.webkit.org 300523).
   Klasa pis: ktoś pisze. Strzałki ∧∨ nad klawiaturą iPhone wylicza w chwili wejścia w pole i wyszarza tę do pola, którego środek coś zasłania albo którego nie widać
   (sprawdzone na symulatorze, iOS 26). Dlatego już przed wejściem chwyty liczb przepuszczają palec (.pis .nbp), a widac() stawia na ekranie także sąsiednie pola. */
const POLE='textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=date])';
let pisz=(p,all)=>{p.focus();if(all)p.select()},kbSpr=()=>{};
if(window.visualViewport){const vv=visualViewport,bo=document.body,ram=top!==self,ip='switch'in HTMLInputElement.prototype&&!ram; // w ramce (podgląd) klawiatury nie widać w miarach, więc zostaje samo przewinięcie z iPhone'a
  let kon=0,raf=0,plan=0,y0=null,byl='',ost=null;
  const ch=()=>document.documentElement.clientHeight,pole=()=>{const a=document.activeElement;return a&&a.matches(POLE)&&vv.scale<1.01?a:null},mem=a=>'fit.kb'+(/numeric|decimal/.test(a.inputMode)?1:0),
    widac=(a,od)=>{const s=a.closest('#sheet');if(!s)return;const R=e=>e.getBoundingClientRect(),q=R(a),S=R(s),t=s.querySelector('.top'),g=(t?R(t).bottom:S.top)+(a.labels&&a.labels.length?30:6),d=S.bottom-82, // między nagłówkiem (z podpisem pola) a przyklejonym zapisem
        P=[...s.querySelectorAll(POLE)],i=P.indexOf(a),k=P.indexOf(od)>i?-1:1;let y0=q.top,y1=q.bottom; // po dwa sąsiednie pola, najpierw w stronę ruchu: całe, a gdy brakuje miejsca, choć do połowy
      for(const n of[k,2*k,-k,-2*k]){const b=P[i+n]&&R(P[i+n]),c=b&&b.top+b.height/2;if(b&&b.height)for(const y of n>0?[b.bottom,c+2]:[b.top,c-2])if(Math.max(y1,y)-Math.min(y0,y)<=d-g){y0=Math.min(y0,y);y1=Math.max(y1,y);break}}
      if(y1>d)s.scrollTop+=Math.max(0,Math.min(y1-d,q.top-g));else if(y0<g)s.scrollTop-=g-y0},
    uklad=(a,kb,kt)=>{const z=kb+' '+kt,od=ost;if(z===byl&&a===od&&bo.classList.contains('kb'))return;byl=z;ost=a;bo.style.setProperty('--kb',kb+'px');bo.style.setProperty('--kt',kt+'px');bo.classList.add('kb');widac(a,od)},
    kb=()=>{const a=pole(),h=Math.round(ch()-vv.height);bo.classList.toggle('pis',!!a&&(ram||h>60||performance.now()<plan));
      if(a&&h>60){plan=0;if(+lsGet(mem(a))!==h)lsSet(mem(a),h);const kt=Math.max(0,Math.round(vv.offsetTop));return uklad(a,Math.max(0,h-kt),kt)}
      if(a&&performance.now()<plan)return; // miejsce już czeka, klawiatura dopiero jedzie
      bo.classList.remove('kb');if(!a&&y0!==null){const y=y0;y0=null;if(Math.abs(scrollY-y)>1)scrollTo(0,y)}}, // strona pod arkuszem wraca tam, gdzie stała
    petla=()=>{raf=0;kb();if(performance.now()<kon)raf=requestAnimationFrame(petla)};
  kbSpr=(ms=700)=>{kon=Math.max(kon,performance.now()+ms);kb();if(!raf)raf=requestAnimationFrame(petla)}; // klawiatura i strona jadą chwilę, a zdarzenia nie zawsze przychodzą na koniec
  vv.addEventListener('resize',()=>kbSpr());vv.addEventListener('scroll',()=>kbSpr(300));
  document.addEventListener('focusin',e=>{if(!e.target.matches(POLE))return;if(y0===null&&e.target.closest('#sheet'))y0=scrollY;kbSpr(1200)});document.addEventListener('focusout',()=>setTimeout(kbSpr,60));
  if(ram){const f=pisz;pisz=(p,all)=>{bo.classList.add('pis');widac(p);f(p,all)}}
  if(ip){pisz=(p,all)=>{bo.classList.add('pis');if(p!==document.activeElement&&innerHeight>innerWidth&&p.closest('#sheet')){if(y0===null)y0=scrollY;
        if(ch()-vv.height>60)widac(p);else{plan=performance.now()+900;uklad(p,+lsGet(mem(p))||(ch()<800?[304,260]:[403,376])[+mem(p).slice(-1)],0)}}
      p.focus(p.closest('#sheet')?{preventScroll:true}:{});if(all)p.select();else if(!/numeric|decimal/.test(p.inputMode)){try{p.setSelectionRange(p.value.length,p.value.length)}catch(_){}p.scrollTop=p.scrollHeight}kbSpr(1300)};
    let k=null,jazda=-1e3;const sh=$('#sheet');sh.addEventListener('scroll',e=>{jazda=e.timeStamp},{passive:true});
    sh.addEventListener('touchstart',e=>{const t=e.touches[0];k=e.touches.length===1&&e.timeStamp-jazda>120?{x:t.clientX,y:t.clientY,t:e.timeStamp}:null},{passive:true}); // palec, który tylko zatrzymuje listę, nie wchodzi w pole
    sh.addEventListener('touchend',e=>{const q=k,t=e.changedTouches[0],l=e.target.closest('label,button'),p=e.target.closest(POLE)||l&&l.control;k=null;if(!q||!p||!p.matches(POLE)||p===document.activeElement||p.disabled||p.readOnly||e.defaultPrevented||!e.cancelable||e.timeStamp-q.t>450||Math.hypot(t.clientX-q.x,t.clientY-q.y)>10)return;
      e.preventDefault();if(fresh(p))return;pisz(p);gone(t.clientX,t.clientY)},{passive:false})}}
function sheet(title,html,extra,back,cls){stopScan();PLY.stop();$('#sheet').className=cls||'';$('#sheet').innerHTML=`<div class="top">${back!=null?`<button class="ib" data-a="settings"${back?` data-s="${back}"`:''} aria-label="Back">${IC.l}</button>`:''}<h2>${esc(title)}</h2>${extra||''}<button class="ib" data-a="close" aria-label="Close">${IC.x}</button></div>`+html;$('#shade').classList.add('on');$('#v').inert=true;$('#sheet').scrollTop=0;$('#toast').classList.remove('on');PLY.paint($('#sheet'));shut.t=performance.now()} // drugie stuknięcie, które czekało na koniec liczenia (paragon), nie trafia w to, co właśnie się pokazało
// Liczby niemożliwe (ujemne, litery, 99999 kg) nie wchodzą do zapisu. LIM: najwięcej, ile pole przyjmie; kg i powtórzenia nie mniej, niż daje koło, a powtórzenia tyle, żeby zmieściły się sekundy planka.
// wrong: [pole, nazwa, najwięcej, tekst do sprawdzenia, gdy inny niż w polu]; pierwsze złe pole dostaje obwódkę, wchodzi na ekran i jest w komunikacie.
const LIM={kg:999,r:600,g:5000,k100:950,kcal:10000,mac:1000,sets:30,min:600};
const unbad=()=>document.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
function wrong(l){const x=l.find(([el,,max,v])=>el&&badNum(v??el.value,max));if(!x)return false;
  x[0].setAttribute('aria-invalid','true');x[0].scrollIntoView({block:'center',behavior:calm()});toast(`Fix the number: ${x[1]} from 0 to ${x[2]}`);return true}
const goalBad=()=>wrong([[$('#sk'),'calories',LIM.kcal],[$('#sp'),'protein',LIM.mac]]);
const setBad=(ei,si)=>wrong(['w','r'].map(f=>[document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${si}"]`),f==='w'?'weight':'reps',f==='w'?LIM.kg:LIM.r]));
// Drugie szybkie stuknięcie w to samo miejsce nic nie robi, jeśli pod palcem jest już co innego: arkusz się zamknął, karta zniknęła, lista narysowała się od nowa.
// Ten sam przycisk (plus i minus, „+ seria”, strzałki dni) działa za każdym razem, choć po narysowaniu od nowa jest innym elementem, dlatego porównuje się data-*.
// gone: drugie stuknięcie ma nie działać, nawet gdy data-* są takie same: wiersze listy mają numery, a ptaszek serii i gwiazdka by się odznaczyły. fresh: liczba do przesuwania (pas-n) albo „Cofnij”, które właśnie wjechały pod palec. performance.now, bo zegar telefonu może się przestawić.
const shut={t:-1e3,x:0,y:0,k:''},gone=(x=shut.x,y=shut.y)=>Object.assign(shut,{t:performance.now(),x,y,k:null});
const dwaR=el=>!el?300:el.closest('.dz .pls,.dk [data-a=start]')?600:el.closest('.set.nx')?450:300; // na pulpicie Diety i na pulpicie treningu w miejsce zapisanej rzeczy wjeżdża następna, z takim samym ptaszkiem pod palcem: drugie stuknięcie czeka dłużej. „Start” stoi pod wierszami arkuszy, więc wolniejsze drugie stuknięcie zaczynało trening. Serie odhaczane jedna po drugiej co pół sekundy mają wejść wszystkie
const fresh=(el,m=20)=>{const q=el.getBoundingClientRect();return performance.now()-shut.t<dwaR(el)&&shut.x>q.left-m&&shut.x<q.right+m&&shut.y>q.top-m&&shut.y<q.bottom+m}; // m: tyle px obok też się liczy, bo palec nie trafia dwa razy w ten sam punkt
const close=()=>{if($('#shade').classList.contains('on'))gone();stopScan();PLY.stop();swapItem=null;parItem=null;ety=null;$('#shade').classList.remove('on');$('#v').inert=false;$('#sheet').innerHTML='';$('#sheet').className='';kbSpr()}; // inert: strzałka nad klawiaturą nie wejdzie w pole serii schowane pod arkuszem

/* ---------- widoki ---------- */
// Stuknięcie daty otwiera Kalendarz; w innym dniu obok stoi „Dziś”.
function head(){const d=cur===today();return`<div class="band di"><div class="bar"><h1><button data-a="kal">${esc(dlabel(cur))}<small>${dshort(cur)}${IC.cal}</small></button></h1>${d?'':'<button class="plw" data-a="today">Today</button>'}${zeb()}</div>`}
const gf=g=>String(g<10?r1(g):r(g)).replace(',','.'),gst=g=>g<=20?1:g<=60?5:10, // krok gramów: orzechy i oliwa drobniej, mięso i ryż po 10
  gsl=g=>[100,50,25,10,5,2,1].find(x=>x<=g/4)||1; // na liście dnia grubiej: najwyżej ćwierć porcji, zawsze okrągło. Ze 180 na 275 g to 4 skoki zamiast 10, a dokładne gramy są pod stuknięciem
const itm=id=>day(cur).items.find(i=>i.id===id);
function setG(i,g,m=1){const o={...i},k=cur;if(i.mj)i.mj=[i.mj[0],i.mj[1]*m];for(const x of['kcal','p','f','c'])i[x]=(o[x]||0)*g/o.g;i.g=g;put('days',k);render();return()=>{Object.assign(i,o);put('days',k);render()}}
/* Wpis z samych kalorii, bez gramów („700 kcal” z menu albo „Coś innego” na karcie): na liście palec zmienia kalorie, makro idzie za nimi. */
function setK(i,v){const g=grpOf(i),o=g.map(x=>({...x})),k=cur,m=v/i.kcal;for(const x of g)for(const q of['kcal','p','f','c'])x[q]=(x[q]||0)*m;put('days',k);render();return()=>{g.forEach((x,j)=>Object.assign(x,o[j]));put('days',k);render()}}
/* „pizza 700 kcal”: makro z pizzy, którą znamy (najpierw własne i jedzone, potem lista podstawowa), przeliczone na tyle kalorii. Dania, którego nie znamy, nie zgadujemy ze zwykłego posiłku:
   dostaje stałe proporcje. Zwykły posiłek liczy się tylko dla samego „700” i „obiad 700”: „obiad u mamy” to już nie to, co zwykle. */
const POSN=/^(sniad|obiad|kolac|lunch|posil|przek|breakfast|dinner|supper|snack|meal)[a-z]*$/;
function makroZ(n,v,meal=addMeal){if(!n||POSN.test(nz(n)))return srednio(meal,cur,v);
  const w=nz(n).split(/[^a-z]+/)[0],g=x=>stem(nz(x).replace(/^(kotlet|zupa) (?=[a-z])/,'').split(/[^a-z]+/)[0]),mi=MIASTO.test(nz(n));
  if(w.length>2){const f=szukaj(n,{moje:[...Object.values(S.foods),...recents(meal)].filter(f=>f.g>0&&!f.kc&&f.kcal>20),BASE}).L[0],m=f&&nz(f.name);
    if(f&&f.kcal>20&&!/przyprawa/.test(m)&&!(mi&&BASE.includes(f)&&f.kcal*f.g<3e4)&&(g(m)===g(n)||stem(m.split(/[^a-z]+/)[0])===stem(w)||mi&&m.split(/[^a-z]+/).some(x=>stem(x)===stem(w)))){const u=q=>r1((+f[q]||0)*v/f.kcal);return{kcal:v,p:u('p'),f:u('f'),c:u('c')}}} // danie z miasta poniżej 300 kcal w porcji to dodatek: przyprawa do tacos, bułka do burgera
  return srednio(meal,cur,v,1)}
/* Dyktowanie pisze „700 kalorii”, a czasem „osiemset kalorii” */
const SETKI={sto:100,dwieście:200,trzysta:300,czterysta:400,pięćset:500,sześćset:600,siedemset:700,osiemset:800,dziewięćset:900,tysiąc:1000},
  kalorie=s=>s.replace(/(^|\s)(sto|dwieście|trzysta|czterysta|pięćset|sześćset|siedemset|osiemset|dziewięćset|tysiąc)(\s+pięćdziesiąt)?(?=\s+(?:kcal|(?:kilo)?kalori))/gi,(_,a,b,c)=>a+(SETKI[b.toLowerCase()]+(c?50:0))).replace(/(\d)\s*(?:(?:kilo)?kalori[a-zęą]+|k?kal(?:or?)?(?![\p{L}]))/giu,'$1 kcal').replace(/^((?:na\s+)?(?:śniadanie|obiad|lunch|kolacj[aęi]|przekąsk[aęi]))\s+(\d{3,4})(?=\s*,|\s+(?:i|oraz|plus)\s)/i,'$1 $2 kcal'); // „śniadanie 350 i kawa”
function samoK(raw,meal=addMeal){const m=raw.match(/^(.*?)[\s,:=~]*(\d{2,4})(?:[.,]\d+)?\s*(k?cal\w*\.?)?$/i),v=m?+m[2]:0;if(!m||swapItem||parItem||v<30||v>5000||!m[3]&&(m[1]&&!POSN.test(nz(m[1]))||v<100))return null; // samo „700” i „obiad 700” też, ale wtedy zwykłe wyniki zostają pod spodem
  const n=m[1].replace(/\s*\b(za|ok\.?|około|jakieś|z)$/i,'').trim();return{name:n?n[0].toUpperCase()+n.slice(1,80):MEALS[meal],...makroZ(n,v,meal),kc:1,tylko:!!m[3]}}
function delI(it){const d=day(cur,1),g=grpOf(it),pos=g.map(i=>d.items.indexOf(i)),nm=g[0].name;d.items=d.items.filter(i=>!g.includes(i));put('days',cur);render();
  toast('Deleted: '+nm+(g.length>1?` (${g.length} pcs)`:''),()=>{g.forEach((i,j)=>d.items.splice(pos[j],0,i));put('days',d.id);render()})}
function x2(i){const d=day(cur,1),g=grpOf(i),n=g.length,nm=short(i.name); // dwa razy tyle: gramy, przy kilku sztukach sztuki, a przy wpisie bez gramów same kalorie i makro
  if(n>1){if(2*n>50)return toast('50 pieces max');const c=g.map(x=>({...x,id:uid()}));d.items.splice(d.items.indexOf(g[n-1])+1,0,...c);put('days',d.id);render();
    return toast(`${nm}: ${n} → ${2*n} pcs`,()=>{d.items=d.items.filter(x=>!c.includes(x));put('days',d.id);render()})}
  if(i.g>0){if(2*i.g>LIM.g)return toast(`${LIM.g} g max`);const a=gf(i.g),u=setG(i,2*i.g,2);return toast(`${nm}: ${a} → ${gf(i.g)} g`,u)}
  const o={...i};for(const x of['kcal','p','f','c'])i[x]=2*(o[x]||0);put('days',d.id);render();toast(`${nm}: ${r(o.kcal)} → ${r(i.kcal)} kcal`,()=>{Object.assign(i,o);put('days',d.id);render()})}
/* Pulpit Diety (grudzień 2026): na dole stoi jedna rzecz do zrobienia teraz, a pod nią wybór: waga i cztery posiłki, zawsze w tej samej kolejności i pod swoimi nazwami.
   Przed nimi najwyżej jedna rzecz ponadto (kolejka: dodatek). Nowa funkcja nie dostaje własnego miejsca na ekranie, tylko staje w tej kolejce. Budżetu pilnuje tests/budzet.js. */
let dkS=null,dkI=0; // wybrana zakładka pulpitu (null: wybiera aplikacja) i liczba produktów w tym posiłku, gdy ją wybrano: po dopisaniu wybór znów należy do aplikacji
const DKP=['Breakfast','Lunch','Dinner','Snack'],ileM=m=>day(cur).items.filter(i=>i.meal===m).length;
const wagi=()=>Object.keys(S.days).filter(k=>S.days[k].weight).sort(),nieWazy=()=>!wagi().length&&Object.keys(S.days).filter(k=>S.days[k].items.length).length>6,wazyS=()=>{const t=today();return wagi().filter(k=>k<t&&k>=shift(t,-7)).length>=3}; // waży się regularnie: rano waga jest pierwsza. nieWazy: tydzień wpisów i ani jednej wagi, więc nie zaczepiamy (wagę zapisze w Kalendarzu)
const wagaP=()=>{const w=day(today()).weight;if(!w&&!lastW())return dkBtn('data-a="wagaA"','+ Weight');return`<div class="pls row qa it">${wagi().length>1?`<button class="inne" data-a="wagaA">${IC.chart}Chart</button>`:''}${pas('wt',d1(w||lastW()),'kg')}${w?'':`<button class="btn" data-a="wSame">Save ${d1(lastW())}\u00a0kg</button>`}</div>`}; // wykres po lewej, żeby palec na liczbie nie dojeżdżał do brzegu ekranu
const mowB=()=>'';
const mowT=()=>'';
const okoB=()=>'';
const posilekP=m=>{const k=ileM(m)?'':karta(cur,m);return k?`<div class="pls dkm"><div class="naCz">${k}</div><div class="obok"><button class="inne" data-a="add" data-m="${m}" aria-label="${MEALS[m]}: something else">${IC.plus}${DKP[m]}</button>${okoB(m)}${mowB(m)}</div></div>`:`<div class="pls dkm"><button class="btn" data-a="add" data-m="${m}">+ ${DKP[m]}</button>${okoB(m)}${mowB(m)}</div>`};
const dkBtn=(a,t,x='')=>`<div class="pls"><button class="btn" ${a}>${t}</button>${x}</div>`,dkX=(a,l)=>`<button class="ib" ${a} aria-label="${l}">${IC.x}</button>`;
function dodatek(np){const gotowe=np<0; // pierwsza z tych rzeczy, które dziś mają sens; reszta czeka, aż ta zniknie. Kopia dopiero, gdy posiłki są wpisane, a nowa lista zakupów od 14 albo po posiłkach
  const ch=cHabit();if((gotowe||new Date().getHours()>=14)&&ch&&ch.ile>1&&ch.d===new Date().getDay()&&lsGet('fit.bas')!==today()&&!cardios().some(w=>w.date===today()))return{k:'swimming',n:ch.name,c:()=>dkBtn(`data-a="cQuick" data-n="${esc(ch.name)}"`,`Save: ${esc(ch.name)}, ${cmin||cPrev(ch.name)} min`,dkX('data-a="basX"','Skip'))}; // w dniu, w którym się go zwykle robi (od dwóch razy); rano nie zajmuje miejsca, a pominięty oddaje kolejkę zakupom
  if(gotowe&&kopiaT())return{k:'kopia',n:'Backup',c:()=>dkBtn('data-a="backup"','Save a backup',dkX('data-a="nagLater"','Later'))};
  if((gotowe||new Date().getHours()>=14)&&celStan().z)return{k:'cel',n:'Goal',c:()=>dkBtn('data-a="celP"',celPyt(celStan()))};
  if(gotowe&&revNow())return{k:'cel',n:'Goal',c:()=>dkBtn('data-a="kal"','See goal review')};
  return null}
function dietaP(){const dz=cur===today(),np=nastepnyPosilek(cur),D=dz&&dodatek(np),W=dz&&!nieWazy(),h=new Date().getHours();
  const Q=[...(D?[D]:[]),...(W?[{k:'waga',n:'Weight',i:wagi().length>1&&'Weight: chart and entry',c:wagaP}]:[]),...MEALS.map((n,m)=>({k:'m'+m,n,c:()=>posilekP(m)}))];
  if(/^m/.test(dkS||'')&&ileM(+dkS[1])>dkI)dkS=null;
  const p=D&&(D.k==='stol'||np<0)?D.k:W&&h<11&&!day(cur).weight&&wazyS()?'waga':'m'+(np<0?3:np),x=Q.find(q=>q.k===dkS)||Q.find(q=>q.k===p);
  return`<div class="dk">${x.c()}<div class="plb" role="group" aria-label="What to log">${Q.map(q=>`<button data-a="dkSel" data-k="${q.k}" aria-pressed="${q===x}" aria-label="${q.i||esc(q.n)}">${q.i?IC.chart:''}${esc(q.n)}</button>`).join('')}</div></div>`}
function saveWt(v){if(dkS==='waga')dkS=null;const k=today(),d=day(k,1),o=d.weight;d.weight=v;put('days',k);render();toast('Weight today: '+d1(v)+' kg',()=>{if(o)d.weight=o;else delete d.weight;put('days',k);render()})}
let cmin=0;const cPrev=n=>(cardios().filter(w=>w.name===n).sort((a,b)=>b.start-a.start)[0]||{min:45}).min;
const grpOf=i=>{const k=gkey(i),l=day(cur).items.filter(x=>gkey(x)===k);return l.includes(i)?l:[i]};
function rowItem(g){const i=g[0],n=g.length,t=tot(g);
  if(n===1&&i.g>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)}<b class="kc">${r(t.kcal)}</b></div>`; // gramy zmienia palec w bok (ui/pas.js), reszta wiersza otwiera porcję
  if(n===1&&i.kcal>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`;
  const row=`<button class="row" data-a="editItem" data-id="${esc(i.id)}"><div>${esc(i.name)}<small>${n>1?`<b class="nx">${n} ×</b> `:''}${i.g>0?r(i.g)+' g':''}</small></div>${n>4?`<span class="cnt">×${n}</span>`:''}<b>${r(t.kcal)}</b></button>`;
  return n>1?`<div class="stk">${row}${'<i aria-hidden="true"></i>'.repeat(Math.min(n,4)-1)}</div>`:row}
function vDieta(){
  const d=day(cur),t=tot(d.items),g=S.settings,hasK=g.kcal>0,C=2*Math.PI*56;
  // cel 0 = bez celu (nowa osoba bez profilu i bez własnego celu): w kole zjedzone kcal, obok białko bez liczby docelowej i „Policz cel kalorii”
  const bar=(n,l,v,goal)=>goal>0?`<div><div><span>${l}</span><span><b>${r(v)}</b> / ${goal} g</span></div><i><u style="width:${Math.min(100,v/goal*100)}%"></u></i></div>`:`<div><div><span>${l}</span><span><b>${r(v)}</b> g</span></div></div>`;
  // z celem (decyzja działu żywieniowego): kalorie jako pasmo (cel ± 5%, co najmniej ± 100 kcal), białko jako widełki
  // albo „co najmniej” przy własnym celu, tłuszcz i węglowodany małym drukiem; w kole: poniżej pasma ile brakuje do zapisanej liczby (jedna zasada, bo dół pasma myliła każda osoba w próbie), w pasmie „W celu”, wyżej ile ponad pasmo
  const cs=celStan(),[lo,hi]=hasK?(cs.band||g.band||bandOf(g.kcal)):[0,0],zone=!hasK?'':t.kcal<lo?'pod':t.kcal>hi?'nad':'w',prg=g.pr&&g.pr.length===2?g.pr:null;
  const pbar=()=>{const top=prg?prg[0]:g.p;if(!(top>0))return bar('p','Protein',t.p,0);return`<div><div><span>Protein</span><span><b>${r(t.p)}</b> / ${prg?prg[0]+'–'+prg[1]:g.p} g</span></div><i><u style="width:${Math.min(100,t.p/top*100)}%"></u></i></div>`};
  const mac=hasK?`${pbar()}<p class="m2">Fat <b>${r(t.f)}</b>${g.f>0?' / '+g.f:''} g · Carbs <b>${r(t.c)}</b>${g.c>0?' / '+g.c:''} g</p>`:`<button class="setg" data-a="setGoal">Work out a calorie goal</button>${bar('p','Protein',t.p,g.p)}`;
  const big=!hasK?`<b class="num">${r(t.kcal)}</b><span>kcal eaten</span>`:zone==='pod'?`<b class="num">${r(g.kcal-t.kcal)}</b><span>kcal to goal</span>`:zone==='w'?`<b class="ok">On target</b><span>${r(t.kcal)} kcal</span>`:`<b class="num">${r(t.kcal-hi)}</b><span>over goal</span>`;
  let h=head()+`<div class="sum"><button class="ring" data-a="setGoal"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="56" fill="none" stroke="#ffffff40" stroke-width="11"/>${hasK?`<circle cx="66" cy="66" r="56" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*(zone==='pod'?Math.min(1,t.kcal/g.kcal):1)} ${C}"/>`:''}</svg><div>${big}</div><span class="vh">${hasK?'Change calorie goal':'Work out a calorie goal'}</span></button><div class="mac${hasK?'':' nog'}">${mac}</div></div>${(c=>c&&`<div class="naCz">${c}</div>`)(calyDzien(cur))}</div>`; // „Cały dzień jak wczoraj” tylko w pusty dzień, tuż nad pulpitem
  const pod='';
  MEALS.forEach((m,mi)=>{const it=d.items.filter(i=>i.meal===mi);if(!it.length)return; // pusty posiłek nie zajmuje miejsca: czeka na pulpicie
    h+=`<div class="sec"><div class="sh"><h2>${m}</h2><span>${r(tot(it).kcal)} kcal</span><button class="ib shp" data-a="add" data-m="${mi}" aria-label="Add to: ${m}">${IC.plus}</button></div><div class="card">`+grpd(it).map(g=>przes(esc(g[0].id),rowItem(g))).join('')+`</div>${poprawki(cur,mi)}</div>`});
  return`<div class="dz${d.items.length||pod?'':' pusty'}">${h}${dietaP()}</div>`; // pusty: koło na cały ekran. Gdy coś pod nim stoi, góra jest mała jak przy wpisach, bo na iPhonie wiersz „Wigilia” chował się pod pulpitem
}
const kopiaT=()=>{const n=Object.values(S.days).filter(d=>d.items.length).length+Object.values(S.workouts).length;return!(n<5||Date.now()-(S.backupAt||0)<7*864e5||Date.now()<(S.nagAt||0))};
function nag(){
  if(!kopiaT())return'';
  return`<div class="sec"><div class="card nag">${S.backupAt?'Your last backup is over a week old.':'You don\'t have a backup yet.'}<div class="btns"><button class="btn sec2" data-a="nagLater">Later</button><button class="btn" data-a="backup">Back up</button></div></div></div>`;
}
function vTrening(){
  const a=active();if(a)return vWorkout(a);
  const nag1=trainOnly()?nag():''; // kto nie otwiera Diety, przypomnienie o kopii widzi tutaj
  return TR.gora(trSel,n=>cmin||cPrev(n),zeb(),klI,klC,mowT(),trZap)+nag1+TR.progres()+TR.historia();
}
let klI=null,klC=false; // rozwinięty klocek na plakacie; klC: rysowanie po zmianie klocka, krążki nie wjeżdżają od nowa
let trZap=null; // trening dopiero co powiedziany: stoi na plakacie, także gdy był za inny dzień
let trSel=null; // plan wybrany w pasku na dole Treningu; null: aplikacja sama pokazuje najbliższy
let ctype='Swimming',cday=0;
let wUndoFn=null;
function wsum(w,undo){ // podsumowanie zaraz po treningu: czas, serie, objętość, rekordy i co dalej
  const sets=w.ex.reduce((n,e)=>n+e.sets.length,0),vol=w.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0),min=Math.max(1,r((w.end-w.start)/60000)),bezC=w.end-w.start<6e4*3&&!lastSet(w); // wpisany po fakcie: czasu nie znamy
  const al=PLY.albumOf(w.id),prs=al?al.tracks.filter(t=>t.rec):w.ex.filter(e=>{const b=best(e.name,w.id),m=Math.max(0,...e.sets.filter(s=>!s.p&&num(s.w)>0).map(s=>e1(num(s.w),num(s.r))));return b>0&&m>b+.01});
  const wk=Object.values(S.workouts).filter(x=>x.end&&x.date>=monday()&&!x.kind).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length,nx=nextPlan();wUndoFn=undo;
  const ts=w.ex.filter(e=>e.tr!=null&&e.sets.some(s=>!s.p)).map(e=>{const x=work(e);return{e,x,ok:!!x&&hitT(x,e,ld(e.name)||0)&&!sily(w,e.name)}}),miss=ts.filter(t=>!t.ok);
  const prev=wsorted().find(x=>x.end&&x.id!==w.id&&!x.imp&&!x.kind&&same(x.name,w.name)&&x.start<w.start),pv=prev&&prev.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0);
  const cmp=pv>0&&vol>0?' Volume '+(vol>=pv?'+':'−')+Math.abs(r((vol/pv-1)*100))+'% vs the previous workout '+esc(w.name)+' ('+dshort(prev.date)+').':'';
  sheet('Workout saved',`<div class="card"><div class="stat${bezC?'':' s3'}">${bezC?'':`<div><b class="num">${min}</b><span>min</span></div>`}<div><b class="num">${sets}</b><span>${pl(sets,'set','sets','sets').replace(/^\d+ /,'')}</span></div><div><b class="num">${r(vol).toLocaleString('en')}</b><span>kg of volume</span></div></div><p class="cap">This week: ${pl(wk,'workout','workouts','workouts')}${plan?' of '+plan+' planned':''}.${nx?' Next: '+esc(nx)+'.':''}${cmp}</p></div>`+restaT(w)+naukaT(w)+
    (ts.length?`<div class="card" style="margin-top:10px"><div class="row"><div>Goals for today<small>${miss.length?'Where you fell short, the goal stays the same next time.':'They go up next time.'}</small></div><b class="num" style="font-size:28px">${ts.length-miss.length}/${ts.length}</b></div>${miss.map(t=>`<div class="row"><div>${esc(t.e.name)}<small>goal ${tgo(t.e.name,{w:t.e.tw,r:t.e.tr,why:t.e.why})}, ${sily(w,t.e.name)?'too tired':'done '+(t.x?tg(t.e.name,t.x.w,t.x.r):'nothing')}</small></div></div>`).join('')}</div>`:'')+
    (prs.length?`<div class="card" style="margin-top:10px">${prs.map(e=>`<div class="row"><div>New record<small>${esc(e.name)}</small></div>${e.top?`<b>${esc(setTxt(e.name,e.top.w,e.top.r))}</b>`:''}</div>`).join('')}</div>`:'')+
    (al?`<h3 class="fh" style="margin-top:20px">The album of this workout</h3>${PLY.big(al,1)}`:'')+
    `<button class="btn wide" style="margin-top:14px" data-a="close">Done</button><button class="btn ghost wide" data-a="wUndo">Back to workout</button>`)}
/* „Reszta jak w planie”: po Zakończ serie nieodhaczone, ale z kompletem liczb, wchodzą jednym stuknięciem. Dostają s.p, więc są w historii i kalendarzu,
   a celu nie podnoszą i rekordu nie robią (core/trening.js, zasada 9). wCaly: trening sprzed zakończenia, z którego się je bierze. */
let wCaly=null;
const zPl=n=>`Add ${pl(n,'set','sets','sets')} as planned`,zPlC=L=>esc([...new Set(L.map(x=>x.e))].map(e=>label(e.name)).join(', '));
// Co Szlif zmienił sam po tym treningu (core/nauka.js): wiersz z wartością przed i po oraz Cofnij, po którym więcej tego nie ruszy
let wNau=null;
function naukaT(w){if(!wNau||wNau.id!==w.id||!wNau.L.length)return'';const P=wNau.L.filter(x=>x.co==='p'),K=wNau.L.filter(x=>x.co==='k'),b=k=>`<button class="btn ghost" data-a="nauX" data-k="${k}">Undo</button>`,l=x=>esc(label(x.n));
  return`<div class="card tr-dop">${P.length?`<div class="row"><div>Rest now matches yours<small>${P.map(x=>`${l(x)} ${mmss(x.z)} → ${mmss(x.na)}`).join(', ')}</small></div>${b('p')}</div>`:''}${K.length?`<div class="row"><div>Weight steps now match yours<small>${K.map(x=>`${l(x)}: by ${kg(x.na)}\u00a0kg, was ${kg(x.z)}`).join(', ')}</small></div>${b('k')}</div>`:''}</div>`}
const zPlN=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.p).length,0);
const plW=w=>w.imp?null:(rutyny().find(x=>same(x.name,w.name))||{}).ex; // ćwiczenia planu, z którego był trening
const nieN=w=>esc([...new Set((w.nie||[]).map(e=>label(e.name)))].join(', '));
function restaT(w){const n=zPlN(w),N=ileNie(w),L=n||!wCaly||wCaly.id!==w.id?[]:zPlanu(wCaly),zs=N&&w.nie.every(e=>e.zs);
  return(n?`<div class="card tr-dop"><div class="row"><div>Added from the plan: ${pl(n,'set','sets','sets')}<small>They don't raise your target.</small></div><button class="btn ghost" data-a="zPlanuX">Undo</button></div></div>`:'')+
    (N?`<div class="card tr-dop"><div class="row"><div>Not ticked off: ${pl(N,'set','sets','sets')}<small>${nieN(w)}</small></div></div><div class="chips tr-nie">${L.length&&!zs?`<button data-a="zPlanu" aria-label="${zPl(L.length)}">Add ${L.length}</button>`:''}<button data-a="nieSil" data-id="${esc(w.id)}" aria-pressed="${!!zs}">Too tired</button><button data-a="editW" data-id="${esc(w.id)}">Fill in</button></div></div>`:'')}
/* Trening w toku: otwarte jest tylko bieżące ćwiczenie, a jego serie to jeden rząd kafelków. Pozostałe ćwiczenia mają po jednym wierszu.
   Odhacza się w jednym miejscu, na pulpicie (.set.nx), a „Zakończ” stoi pod listą. */
const serTx=TR.serTx;
/* Pierwszy ciężar na próbę (core/pierwszy.js): dopóki przy ćwiczeniu bez historii nie ma żadnych kilogramów, kafle i pole pokazują propozycję w przerywanej ramce.
   Do zapisu wchodzi dopiero z ptaszkiem, a pierwszy ruch kołem albo wpis zamienia ją w zwykłą liczbę. */
let prK='',prM={};const prop=e=>{const w=active();if(!w||e.tw!=null||!noKg(e.name,'')||e.sets.some(s=>!noKg(e.name,s.w)))return 0;
  const k=w.id+w.ex.reduce((n,x)=>n+x.sets.filter(s=>s.done).length,0);if(k!==prK){prK=k;prM={}}return prM[e.name+exReps(e)]??=lastSets(e.name,w.id)?0:pierwszy(e.name,exReps(e))};
const prBierz=(w,ei)=>{const e=w.ex[ei],q=prop(e);if(q)e.sets.forEach((s,j)=>{if(!s.done)setVal(w,ei,j,'w',kg(q))})};
const skP=(e,s)=>noKg(e.name,s.w)?prop(e)?kg(prop(e))+'\u00a0kg':'– kg':String(s.w??'').trim()===''?jp(e.name):(BWX.test(e.name)&&num(s.w)>0?'+':'')+cm(s.w)+'\u00a0kg',skA=(e,s,i)=>`Set ${i+1}: ${num(s.w)>0?cm(s.w)+' kg × ':''}${s.r===''?'–':s.r}${s.done?', done':''}`;
const sk=(e,ei,si,on)=>{const s=e.sets[si];return`<button class="sk${s.done?' ok':''}${on?' on':''}${prop(e)?' pr':''}" data-a="setSel" data-e="${ei}" data-s="${si}"${on?' aria-current="true"':''} aria-label="${esc(skA(e,s,si))}"><small data-p="w">${esc(skP(e,s))}</small><b data-p="r">${esc(s.r)||'–'}</b>${s.done?IC.ok:''}</button>`};
const WHYX=new Set(['reczny','ciaza','trzymaj','nowy','lzej','jakost','powrot','znowu','zakres','przerwa','trudniej']); // powód celu tylko wtedy, gdy to nie jest zwykły krok w górę
const wuT=e=>warm(e.name,num((e.sets.find(s=>!s.done)||e.sets[0]||{}).w)||prop(e),e.sets.some(s=>s.done));
const ssKl=(ex,i)=>{const j=SS.para(ex,i);return j<0?'':j>i?' tr-s1':' tr-s2'}; // klamra przy parze
function exRow(e,ei,L){const d=e.sets.filter(s=>s.done),k=d.length>0&&d.length===e.sets.length,s=e.sets.find(s=>!s.done)||e.sets[0]||{w:'',r:''};
  return`<button class="exz${k?' ok':''}${ssKl(L,ei)}" data-a="exOtw" data-e="${ei}"><span><b>${esc(label(e.name))}</b><small>${e.ss&&SS.para(L,ei)>=0?'superset · ':''}${k?serTx(e.name,d):d.length?`${d.length} of ${e.sets.length}`:pl(e.sets.length,'set','sets','sets')}</small></span>${k?IC.ok:`<i>${noKg(e.name,s.w)||!num(s.r)?'':tgs(e.name,num(s.w),s.r)}</i>${IC.go}`}</button>`}
function exOn(w,e,ei,si,soft){const l=lastSets(e.name,w.id),wu=wuT(e),s=e.sets[si],bwx=BWX.test(e.name),at=`data-e="${ei}" data-s="${si}"`,kon=e.sets.every(s=>s.done),zero=soft&&!noKg(e.name,''),q=prop(e),nr=naReke(e.name); // zero: puste kg znaczy tu „bez dociążenia”, więc widać 0, a nie prośbę o liczbę
  return`<div class="ex on"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, options"><span>${esc(e.name)}</span>${IC.dots}</button><p>${l?(nr?'Last time, per hand: ':'Last time ')+serTx(e.name,l):jp(e.name)==='s'?'First time':q?(nr?'Trial weight, per hand: leave 1–2 reps in reserve':'Trial weight: leave 1–2 reps in reserve'):(nr?'First time: enter the weight per hand and leave 1–2 reps in reserve':'First time: stop with 1–2 reps in reserve')}</p>${!l&&!exNote(e.name)&&prosto(e.name)?`<p class="nt tr-pr">${esc(prosto(e.name))}</p>`:''}`+
    (e.ss&&SS.para(w.ex,ei)>=0?`<p class="up">Superset with: ${esc(label(w.ex[SS.para(w.ex,ei)].name))}</p>`:'')+
    `${e.jak||WHYX.has(e.why)?`<p class="up">${esc(whyT(e))}</p>`:''}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<p class="wu" id="wu${ei}"${wu?'':' hidden'}>${wu}</p>`+
    `<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i,i===si)).join('')}${kon?`<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="One more set">${IC.plus}</button>`:''}</div>`+
    `<div class="set nx${s.done?' done':''}" ${at}><input inputmode="decimal" aria-label="${bwx?'Added weight in kg':nr?'Weight per hand in kg':'Weight in kg'}" placeholder="${q?kg(q):zero?'0':bwx?'+kg':'kg'}"${q?' class="z0 pr"':zero?' class="z0"':''} value="${esc(cm(s.w))}" data-f="w" ${at}><input inputmode="numeric" aria-label="${jp(e.name)==='s'?'Seconds':'Reps'}" placeholder="${jp(e.name)}" value="${esc(s.r)}" data-f="r" ${at}><button class="ok" data-a="tick" ${at} aria-label="Set done" aria-pressed="${!!s.done}">${IC.ok}</button>${soft?whIn(e,s):''}${dkT(e,ei,si)}</div>${soft&&!lsGet('fit.kolo')?`<p class="whh" id="whh">Another number? Tap the one next to it or slide your finger.</p>`:''}${!lsGet('fit.popr')&&!s.done&&e.sets.some(s=>s.done)?'<p class="whh">Wrong number? Tap the saved set.</p>':''}</div>`}
function vWorkout(w){
  const cur=curS(w),soft=coarse(),n=w.ex.reduce((n,e)=>n+e.sets.length,0),z=w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0); // bieżąca seria: jej liczby są kołami (na ekranie dotykowym)
  return`<div class="band"><div class="bar wbr"><h1 class="wn${TR.slowo(w.name)>11?' dl':''}">${TR.lam(w.name)}<small><span id="el"></span>${n?` · ${z} of ${pl(n,'sets','sets','sets')}`:''}</small></h1></div></div>`+
    w.ex.map((e,ei)=>cur&&cur[0]===ei?exOn(w,e,ei,cur[1],soft):exRow(e,ei,w.ex)).join('')+
    `<div class="sec btns wkb"><button class="btn ghost" data-a="exAdd">+ Exercise</button>${cur||!w.ex.length?`<button class="btn sec2" data-a="finish">Finish</button>`:''}</div>`+
    (cur||!w.ex.length?'':`<div class="sec fin"><button class="btn wide" data-a="finish">Finish workout</button></div>`)}
/* ---------- seria bez klawiatury ----------
   Na ekranie dotykowym dwie liczby bieżącej serii (pierwszej niezrobionej albo wybranej stuknięciem) są kołami (.wh, niżej): palec w górę dokłada, w dół
   odejmuje, a stuknięcie otwiera klawiaturę. Stuknięcie w kafelek innej serii robi z niej bieżącą. Suwaki pod serią
   (1.22.0 do 1.22.3) zniknęły, bo koło je zastąpiło. Zmiana kilogramów przechodzi na kolejne niezrobione serie z tą samą wartością, a powtórzenia
   zmieniają się tylko w tej jednej serii. */
const wKol=L=>{const t=e=>Math.min(...e.sets.map(s=>s.t||Infinity));return L.map((e,i)=>({e,i,t:t(e)})).sort((a,b)=>a.t-b.t||a.i-b.i).map(x=>x.e)}; // zapisany trening ma ćwiczenia w kolejności, w jakiej naprawdę były robione
let selS=null; // wybrana seria: {x: ćwiczenie (obiekt z treningu), s: numer, v: wynik zrobionej serii w chwili wybrania}
let odz=null; // seria odznaczona przed chwilą: {s, t: kiedy była zrobiona, v: jej wynik, at: kiedy odznaczona}
const wyn=s=>num(s.w)+'×'+num(s.r);
const coarse=()=>matchMedia('(pointer: coarse)').matches,cm=v=>String(v??'').replace(',','.'),nil=v=>String(v??'').trim()==='';
const curS=w=>{const i=selS?w.ex.indexOf(selS.x):-1;if(i>=0&&w.ex[i].sets[selS.s])return[i,selS.s];
  for(let e=0;e<w.ex.length;e++)if(w.ex[e].sets.some(s=>!s.done)){const k=(SS.nastepne(w.ex,e)||{i:e}).i;return[k,w.ex[k].sets.findIndex(s=>!s.done)]}return null};
const nextS=(w,ei)=>{const n=SS.nastepne(w.ex,ei),x=n?w.ex[n.i]:[w.ex[ei],...w.ex.slice(ei+1)].find(e=>e&&e.sets.some(s=>!s.done));return x?{x,s:x.sets.findIndex(s=>!s.done)}:null}; // po odhaczeniu: dalej to samo ćwiczenie, potem następne
function whR(e,f,v){ // koło: krok, wartość, od której rusza, i czy pole jest jeszcze puste (wtedy start: 40 kg sztangą, 10 kg hantlami, dół zakresu powtórzeń)
  const n=e.name;if(f==='r'){const none=nil(v);return{st:1,none,b:none?range(exReps(e)).lo||8:num(v)}}
  const st=stepFor(n),none=noKg(n,v),q=none?prop(e):0;return{st,none:none&&!q,b:q||none?q||(isBar(n)?40:st<=1?5:wz(/hantl|młotkow|Arnolda/i).test(n)?10:20):num(v)}}
const isBar=n=>BAR.test(n)&&!NOBAR.test(n);
const WHMX={w:999,r:100},whAt=(b,st,n)=>r((n>0?Math.floor(b/st+1e-9)*st+n*st:n<0?Math.ceil(b/st-1e-9)*st+n*st:b)*100)/100; // wartość n kroków od b, po wielokrotnościach kroku
const whNb=(e,f,v)=>{const R=whR(e,f,v),a=whAt(R.b,R.st,-1),z=whAt(R.b,R.st,1);return R.none?['',kg(R.b)]:[a<(f==='r'?1:0)?'':kg(a),z>WHMX[f]?'':kg(z)]}; // sąsiednie wartości w polu: mniejsza nad liczbą, większa pod nią
function wuSet(e,ei){ // rozgrzewka i krążki do nowego ciężaru
  const wu=$('#wu'+ei),x=wuT(e);if(wu&&wu.textContent!==x){wu.textContent=x;wu.hidden=!x}}
function setVal(w,ei,si,f,v,src){ // nowa wartość w serii; za kilogramami idą kolejne niezrobione serie z tą samą liczbą
  // za powtórzeniami tylko przy pierwszym razie, bo wtedy dół zakresu z planu to domysł. Z celem i w pustych seriach zmiana dotyczy jednej (decyzja z 1.22.2)
  const e=w.ex[ei],show=j=>{const s=e.sets[j],k=document.querySelector(`.sk[data-e="${ei}"][data-s="${j}"]`),el=document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${j}"]`);
    if(k){k.querySelector('[data-p=w]').textContent=skP(e,s);k.querySelector('[data-p=r]').textContent=s.r||'–';k.setAttribute('aria-label',skA(e,s,j))}if(el&&el!==src)el.value=cm(v)};
  let old=e.sets[si][f];if(f==='r'&&src){if(!num(v)&&num(old))src.dataset.ost=old;else if(!num(old))old=src.dataset.ost} // skasowana i wpisana od nowa liczba dalej wie, co było przed skasowaniem
  e.sets[si][f]=v;show(si);
  if(f==='w'||num(v)&&num(old)&&e.tw==null&&!lastSets(e.name,w.id))for(let j=si+1;j<e.sets.length;j++){const x=e.sets[j];if(x.done||String(x[f])!==String(old))break;x[f]=v;show(j)}
  if(f==='w')document.querySelectorAll('.ex.on .pr').forEach(x=>x.classList.remove('pr')); // to już nie propozycja
  if(f==='w'&&!wd)wuSet(e,ei); // przy kręceniu kołem dopiero po oderwaniu palca
  const g=document.querySelector(`.set.nx[data-e="${ei}"][data-s="${si}"] .wh[data-w="${f}"]`);if(g)whNb(e,f,v).forEach((t,i)=>{g.children[i].textContent=t})}
const qVal=(e,f,x)=>f==='r'?String(r(x)):x>0||LOADED.test(e.name)&&!BWX.test(e.name)?kg(x):''; // 0 kg przy masie ciała to puste pole
/* Na ekranie dotykowym bieżąca seria stoi na pulpicie nad nawigacją (.set.nx jest fixed), więc kg, powtórzenia i ptaszek są zawsze pod kciukiem, w tym samym miejscu.
   Na liście stoi za nią jej kafelek (.sk.on) z tymi samymi liczbami. Na czas pisania z klawiatury wiersz wraca do ćwiczenia (.pis), a na dół schodzi dopiero po dokończonym
   stuknięciu, żeby ptaszek nie uciekł spod palca między dotknięciem a kliknięciem. */
let pisD=0;const pisO=()=>document.querySelectorAll('.pis').forEach(e=>{if(!e.contains(document.activeElement)||document.activeElement.tagName!=='INPUT')e.classList.remove('pis')});
addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.pis'))pisD=1},true);for(const t of['pointerup','pointercancel'])addEventListener(t,()=>{if(pisD)setTimeout(()=>{pisD=0;pisO()},80)},true);
addEventListener('focusin',e=>{const r=e.target.tagName==='INPUT'&&e.target.closest('.set.nx');if(r&&coarse())r.classList.add('pis')});
addEventListener('focusout',()=>{if(!pisD)setTimeout(pisO)});
const allT=(e,ei,si)=>{const n=e.sets.filter(s=>!s.done).length;return e.sets[si].done||n<2?'':`<button class="all" data-a="tickAll" data-e="${ei}" aria-label="${esc(short(e.name))}: ${pl(n,'set done','sets done','sets done')}">${IC.ok2}Log ${n}</button>`}; // tyle serii zapisze jedno stuknięcie
const dkT=(e,ei,si)=>`<div class="dkt"><b>${esc(label(e.name))}</b><span>${e.sets[si].done?'Editing set '+(si+1):`Set ${si+1} of ${e.sets.length}`}</span>${allT(e,ei,si)}</div>`;
function moveS(ei,si){ // inna seria staje się bieżąca
  const w=active(),e=w&&w.ex[ei],c=w&&curS(w);if(!e||!e.sets[si]||c&&c[0]===ei&&c[1]===si)return false;
  const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(e.sets[si].done)lsSet('fit.popr','1');selS={x:e,s:si,v:e.sets[si].done?wyn(e.sets[si]):''};render();nxShow();return true}
const dolT=()=>Math.min(...['.dk','.set.nx','.fin','#rest','#nav'].flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!e.hidden&&(e.id||e.className==='dk'||getComputedStyle(e).position==='fixed')).map(e=>e.getBoundingClientRect().top)); // góra tego, co stoi na dole ekranu: pulpit, licznik przerwy, nawigacja
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
/* po stuknięciu karty z pulpitu widać, co się wpisało, i wiersz „Zamień:”: oba stają nad komunikatem, który leży nad pulpitem */
const tpzShow=()=>{const e=$('.tpz'),t=$('#toast');if(!e)return;const y=e.getBoundingClientRect().bottom+8-Math.min(dolT(),t.classList.contains('on')?t.getBoundingClientRect().top:1e9);if(y>0)scrollBy({top:y,behavior:calm()})};
function nxShow(){const k=document.querySelector('.ex.on');if(!k)return;const q=k.getBoundingClientRect(),g=parseFloat(getComputedStyle(k).scrollMarginTop)||0,over=q.bottom+14-dolT(); // otwarte ćwiczenie nad pulpitem i licznikiem przerwy
  const y=q.top<g?q.top-g:over>0?Math.min(over,q.top-g):0;if(Math.abs(y)>1)scrollBy({top:y,behavior:calm()})}
function askS(d,t){if(!moveS(+d.e,+d.s))nxShow();const g=document.querySelector(`.set.nx .wh[data-w="${t}"]`);if(g){g.classList.remove('ask');g.getBoundingClientRect();g.classList.add('ask')}} // brakuje liczby: pole miga dwa razy
function line(pts,fmt){ // pts: [{x:label,y:number,k:data}]
  const W=Math.min(innerWidth,560)-32,H=150,L=38,R=10,T=12,B=24;if(pts.length<2)return'';
  const ys=pts.map(p=>p.y),mn=Math.min(...ys),mx=Math.max(...ys),sp=(mx-mn)||1,lo=mn-sp*.15,hi=mx+sp*.15;
  const n=pts.length,X=i=>L+(W-L-R)*i/(n-1),Y=v=>T+(H-T-B)*(1-(v-lo)/(hi-lo));
  return`<svg class="ch" viewBox="0 0 ${W} ${H}"><line x1="${L}" x2="${W-R}" y1="${Y(mx)}" y2="${Y(mx)}" stroke="var(--line)"/><line x1="${L}" x2="${W-R}" y1="${Y(mn)}" y2="${Y(mn)}" stroke="var(--line)"/><text x="4" y="${Y(mx)+4}">${fmt(mx)}</text>${mx!==mn?`<text x="4" y="${Y(mn)+4}">${fmt(mn)}</text>`:''}<polyline fill="none" stroke="var(--accink)" stroke-width="2.5" stroke-linejoin="round" points="${pts.map((p,i)=>X(i)+','+Y(p.y)).join(' ')}"/>${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="${i===n-1?4.5:2.5}" fill="var(--accink)"/>`).join('')}<text x="${L}" y="${H-6}">${esc(pts[0].x)}</text><text x="${W-R}" y="${H-6}" text-anchor="end">${esc(pts[n-1].x)}</text></svg>`;
}
function retarget(e){ // cel na dziś od nowa (po zmianie kroku ciężaru albo „Trzymaj ciężar”); serie zmienione ręcznie zostają
  const reps=exReps(e),old=e.tw;if(!(range(reps).hi>0&&e.tr!=null))return'';const ne=mkEx(e.name,e.sets.length,reps);
  e.sets.forEach((s,i)=>{if(!s.done&&ne.sets[i]&&num(s.w)===old){s.w=ne.sets[i].w;s.r=ne.sets[i].r}});Object.assign(e,{note:ne.note,tw:ne.tw,tr:ne.tr,why:ne.why,jak:ne.jak});
  return ne.tw!=null?', goal today: '+tgo(e.name,{w:ne.tw,r:ne.tr,why:ne.why}):''}
const rfOpts=n=>{const y=today().slice(0,4),seen=new Set([today()]);return`<option value="${today()}">today (new workouts only)</option>`+sessions(n).filter(s=>!seen.has(s.date)&&seen.add(s.date)).slice(0,40).map(s=>`<option value="${s.date}">${dshort(s.date)}${s.date.slice(0,4)!==y?' '+s.date.slice(0,4):''}: ${tgs(n,s.w,s.r)}</option>`).join('')}; // do "Licz rekord od": dziś albo dzień któregoś treningu
/* Przegląd celu co 4 tygodnie (core/cele.js review): tylko dla celu ze wzoru (S.settings.band i prof.at), raz na 4 tygodnie.
   Okno 28 dni, pierwszy przegląd 7 + 28 dni po zmianie celu; „Poczekaj 4 tygodnie” i „OK” ustawiają prof.next. */
function revNow(){const g=S.settings,pr=g.prof||{};
  if(!(g.kcal>0)||!g.band||!pr.at||pr.preg||(pr.next&&today()<pr.next))return null;
  const due=[shift(pr.at,35),pr.next||''].sort().pop(),n0=dayNo(today())-dayNo(due);if(n0<0)return null;
  const T0=shift(today(),-(n0%7)); // wynik liczony raz na tydzień od terminu przeglądu, więc karta nie zmienia zdania z dnia na dzień
  const T=dayNo(T0),ws=[...Array(7)].map((_,i)=>day(shift(T0,-i)).weight).filter(x=>x>0),w=ws.length?ws.sort((a,b)=>a-b)[ws.length>>1]:lastW(); // mediana: jedna literówka w wadze nie zmienia celu
  if(!w)return null;if(pr.goal==='red'&&!pr.h&&w<WZOD[pr.sex])return{kind:'height',w};const P=fromProf(pr,w,new Date().getFullYear()),pl=plan(P);if(pl.blocked)return null;
  const days=[...Array(28)].map((_,i)=>{const k=shift(T0,i-27),x=S.days[k]||{},it=x.items||[];return{d:dayNo(k),w:x.weight>0?x.weight:null,kcal:it.length?tot(it).kcal:null}});
  const res=review({days,today:T,since:dayNo(pr.at)+7,prof:P,target:g.kcal,plannedRate:pl.rate});
  return['woda','info','bezzmian','propozycja'].includes(res.kind)?{...res,pl}:null}
const celNp=(np,k)=>{const g=S.settings,pr=g.prof;pr.k=+k.toFixed(3);pr.at=today();delete pr.next;delete pr.pocz;Object.assign(g,{kcal:np.kcal,p:np.pm,f:np.f,c:np.c,band:np.band,pr:np.p});put('settings','main');render();toast('New goal: '+np.kcal+' kcal')}; // przyjęta propozycja: nowy mnożnik i cel na nowo ze wzoru
const wlasny=(kcal,p)=>{const g=S.settings;if(kcal===g.kcal&&p===g.p)return{kcal,p,f:g.f,c:g.c};const f=kcal>0?r(kcal*.3/45)*5:0;return{kcal,p,f,c:kcal>0?Math.max(0,r((kcal-4*p-9*f)/20)*5):0}}; // z kalorii i białka wynika reszta: tłuszcz 30%, węglowodany to, co zostaje
const zaNisko=(P,k)=>{const mn=P.bmi<18.5?Math.round(P.est/50)*50:0;if(k<mn)toast(`With a BMI below 18.5 the goal can't be lower than your needs, which is about ${mn} kcal.`);return k<mn}; // przy niedowadze własny cel nie niżej niż zapotrzebowanie (zaokrąglone jak w propozycji)
/* Cel a własne wpisy (grudzień 2026). Bez celu: po 7 pełnych dniach jedno pytanie „Co dalej?”, „Bez celu” zamyka je na zawsze (zostaje „Policz cel kalorii”).
   Z celem ze wzoru: przez 14 dni „na początek” z szerszym pasmem (prof.pocz), a po 7 pełnych dniach poprawka, gdy wychodzi inaczej o co najmniej 100 kcal. */
function celStan(){const g=S.settings,pr=g.prof||{},y=new Date().getFullYear();
  if(!(g.kcal>0)){if(g.propNie||pr.preg||pr.by&&y-pr.by<19)return{};const z=zDni(10);return z.dosc?{z}:{}}
  if(!pr.pocz||!pr.at||dayNo(today())-dayNo(pr.at)>=14)return{};
  const P=fromProf(pr,lastW(),y),o=plan(P);if(o.blocked)return{};const z=zDni(10,pr.at),e=zTygodnia(o.est,z,pr.goal);if(!e)return{band:pr.pocz};
  const k=e/o.tdeeF,np=plan({...P,k});return Math.abs(np.kcal-g.kcal)<100?{}:{band:pr.pocz,np,k,z}}
const celPyt=c=>c.np?`Goal ${c.np.kcal} instead of ${S.settings.kcal}?`:`You eat ${r(c.z.sr/10)*10} kcal on average`,celPS=c=>sheet('Goal from your diary',`<p>You eat ${r(c.z.sr/10)*10} kcal on average. ${c.np?celPyt(c):'What next?'}</p><div class="btns" style="margin-top:14px">${c.np?'<button class="btn sec2" data-a="poczOk" data-v="0">Keep</button><button class="btn" data-a="poczOk" data-v="1">Change</button>':OBG.map(([k,t])=>`<button class="btn sec2" data-a="cel" data-g="${k}">${t}</button>`).join('')}</div>${c.np?'':'<button class="btn ghost wide" data-a="propNie">No goal</button>'}`);
const kgw=x=>d1(Math.abs(x))+'\u00a0kg';
const trendTxt=v=>{const a=v.slopeKgWk,pl=v.plannedKgWk,dir=Math.abs(a)<0.05?'is steady':(a<0?'is going down by ':'is going up by ')+kgw(a)+' a week';
  if(pl?Math.abs(a-pl)<=.1:Math.abs(a)<.05)return`Your weight ${dir}, as planned.`;
  return`Your weight ${dir}, and the plan assumes ${pl?(pl<0?'losing ':'gaining ')+kgw(pl)+' a week':'keeping your weight'}.`};
function revCard(v){if(!v)return'';
  const t=v.kind==='height'?`You are down to ${d1(v.w)}\u00a0kg. Add your height and we will check whether to keep losing.`:v.kind==='woda'?'Your weight has been jumping more in recent weeks than fat can explain: that\'s water, salt or glycogen. The goal stays, we\'ll check it in 4 weeks.'
    :v.kind==='info'?trendTxt(v)+' Log your meals for 4 weeks and the app will fit the goal to your numbers.'
    :v.kind==='bezzmian'?trendTxt(v)+(v.low?` The ${S.settings.kcal} kcal goal stays. ${TXT.dolna}`:powod(v,S.settings.kcal)||` The goal of ${S.settings.kcal} kcal fits, no change.`)
    :trendTxt(v)+(powod(v)||` We suggest ${v.to} instead of ${v.from} kcal.`)+((v.np.notes||[]).includes('podloga')?' '+TXT.dolna:'');
  return`<div class="sec"><div class="sh"><h2>Goal review</h2></div><div class="card nag"><p class="cap" style="padding:0">${t}</p><div class="btns">${v.kind==='height'?'<button class="btn sec2" data-a="cel">Add height</button>':v.kind==='propozycja'?'<button class="btn sec2" data-a="revOk">Accept</button><button class="btn sec2" data-a="revWait">Wait 4 weeks</button>':'<button class="btn sec2" data-a="revWait">OK</button>'}</div></div></div>`}
const wykW=()=>line(yr(wagi().slice(-60).map(k=>({x:dshort(k),y:S.days[k].weight,k}))),v=>d1(v));
const wagaZm=()=>{const L=wagi(),w=lastW(),o=L.length>1?r1(w)-r1(S.days[L.slice(-60)[0]].weight):0;return w?d1(w)+'\u00a0kg'+(L.length>1?' ('+(o>0?'+':'')+d1(o)+'\u00a0kg)':''):''};
const kalS=()=>sheet('Calendar',revCard(revNow())+regular()+ // pod datą na górze Diety; dni otwierają się stuknięciem
  `<div class="btns"><label class="btn sec2 inny">Another day<input type="date" id="dzien" value="${cur}" max="${shift(today(),365)}" aria-label="Pick another day"></label><button class="btn sec2" data-a="wagaA">${lastW()?'Weight '+wagaZm():'Save weight'}</button></div>`,'',null,'kal');
function render(){
  whDrop();$('#v').innerHTML=tab==='dieta'?vDieta():vTrening();
  $('#nav').innerHTML=[['dieta','Diet',IC.food],['trening','Workout',IC.gym]].map(t=>`<button data-a="tab" data-t="${t[0]}" aria-current="${tab===t[0]}">${t[2]}${t[1]}</button>`).join('');
  tick();upBar();zakl();PLY.paint($('#v'));
}
// zakładki na dole: wybrana jest cała na ekranie, z kawałkiem sąsiedniej (długa nazwa planu, „Większy tekst” na iPhonie)
function zakl(x){const b=$('.plb'),c=b&&b.querySelector('[aria-pressed=true]');if(!c)return;if(x)b.scrollLeft=x;const q=c.getBoundingClientRect(),v=q.left<40?q.left-60:q.right>innerWidth-40?Math.min(q.right-innerWidth+60,q.left-20):0;if(v)b.scrollLeft+=v}
let restEnd=+lsGet('fit.rest')||0,restLen=+lsGet('fit.restLen')||0,actx=null,resting=false,wl=null;
let wlp=false;
let ruch=0;addEventListener('pointerdown',()=>{ruch=Date.now();if(pc)try{actx=actx||new(window.AudioContext||window.webkitAudioContext);if(actx.state!=='running')actx.resume()}catch(e){}},true); // ostatni dotyk ekranu
async function wake(on){ // w czasie treningu ekran nie gaśnie, więc odliczanie zostaje na wierzchu (iOS 18.4+ także w aplikacji z ekranu początkowego)
  if(wlp)return;wlp=true;
  try{if(on&&S.settings.awake!==0&&'wakeLock' in navigator&&!document.hidden){if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}
    else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}finally{wlp=false}}
function beep(){try{if(!actx)return;const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.35)}catch(e){}}
/* Minutnik do piekarnika (core/piec.js). Strona na iPhonie nie działa w tle, więc dzwoni tylko wtedy, gdy Szlif jest na ekranie: dlatego ekran nie gaśnie.
   Kto chce odkładać telefon, składa raz skrót „Szlif minutnik” i od tej pory włącza się minutnik iPhone'a (fit.piecI). pc: {co, name, end, m} albo null. */
let pc=null;try{pc=JSON.parse(lsGet('fit.piec')||'null');if(!pc||!(Date.now()-pc.end<72e5))pc=null}catch(e){}
const pcD=()=>pc&&Date.now()>=pc.end,pcS=()=>lsSet('fit.piec',JSON.stringify(pc)),IOS=/iP(hone|ad|od)/.test(navigator.userAgent),aSes=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
const skrM=m=>'shortcuts://run-shortcut?name='+encodeURIComponent('Szlif minutnik')+'&input=text&text='+m;
function dzwon(){try{if(!actx)return;aSes('playback');actx.resume();[0,.22,.44].forEach(d=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+d;o.type='triangle';o.frequency.value=1175;g.gain.setValueAtTime(.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+.21)});if(navigator.vibrate)navigator.vibrate(300)}catch(e){}}
function piecT(){const e=$('#piec');if(!pc){e.hidden=true;return}
  const d=pc.end-Date.now(),k=d<=0,s=Math.abs(k?Math.floor(d/1000):Math.ceil(d/1000));e.hidden=false;e.classList.toggle('end',k);
  $('#piecl').textContent=pc.co;$('#piect').textContent=(k?'+':'')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#piecp').style.width=k?'0%':Math.min(100,d/pc.m/600)+'%';$('#piecm').hidden=k;$('#piecs').textContent=k?'Got it':'Stop';if(k&&d>-18e4)dzwon()}
/* propozycja w tym samym komunikacie, co „Dodano”: bez nowego ekranu, sama znika */
function piecP(L,txt){if(pc||cur!==today())return;const x=pieczone(L.map(i=>({name:i.name,kod:DB&&DB.L.some(f=>f.code&&f.name===i.name)||Object.values(S.foods).some(f=>f.code&&f.name===i.name)})),txt);if(!x)return;
  const b=document.createElement('button');b.id='toastp';$('#toast').append(b);b.textContent=`${x.m} min timer`;b.onclick=e=>{if(e.detail&&fresh(b))return;A.piecOn({n:x.name,co:x.co,m:x.m,s:x.s})};b.onpointerdown=()=>tZa(4000);$('#toast').classList.add('pie');tZa(15000)}
function tick(){
  const a=active(),el=$('#el');if(a&&el){const s=Math.floor((Date.now()-a.start)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  piecT();const left=Math.ceil((restEnd-Date.now())/1000),rb=$('#rest');
  const over=Date.now()-restEnd,end=!(left>0)&&!!a&&restEnd>0&&over<18e4; // po przerwie przez 3 minuty licznik czasu ponad przerwę
  if(left>0&&a){rb.hidden=false;rb.classList.remove('end');$('#restl').textContent='Rest';$('#restt').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');$('#restp').style.width=(restLen>0?Math.max(0,Math.min(100,(restEnd-Date.now())/restLen*100)):0)+'%'}
  else if(end){rb.hidden=false;rb.classList.add('end');$('#restl').textContent='Rest is over';$('#restt').textContent='+'+Math.floor(over/6e4)+':'+String(Math.floor(over/1e3)%60).padStart(2,'0');$('#restp').style.width='0%';if(resting)beep()}
  else{rb.hidden=true;rb.classList.remove('end');if(resting&&a&&restEnd)beep()}
  resting=left>0&&!!a;if(pc&&!rb.hidden){if(pcD())rb.hidden=true;else $('#piec').hidden=true}document.body.classList.toggle('resting',resting||end||!!pc);
  if(a&&(resting||Date.now()-Math.max(ruch,restEnd)<9e5)||pc&&Date.now()-pc.end<18e4){if(!wl||wl.released)wake(true)}else if(wl)wake(false); // kwadrans bez dotyku to zostawiony telefon; awake 0 (wyłączone w starszej wersji) dalej znaczy nie
}
setInterval(tick,1000);

/* ---------- aktualizacja ----------
   Przy otwarciu i powrocie do aplikacji (najwyżej co 10 minut) pytam serwer o numer wersji. Gdy jest nowsza, service worker pobiera
   komplet plików, a potem strona odświeża się sama, o ile niczego nie przerwie: bez trwającego treningu, otwartego arkusza i dotknięcia
   ekranu od otwarcia. Inaczej czeka pasek „Nowa wersja gotowa” z „Odśwież”; w trakcie treningu nie ma nawet paska.
   Stan i „Sprawdź teraz” są też w Ustawieniach → O aplikacji. Wpisy leżą w pamięci urządzenia (platform/store.js), poza plikami aplikacji. */
const up={v:'',dl:'',at:0,busy:0,err:0,no:'',touch:0}; // v: nowsza wersja gotowa, dl: nowsza jeszcze się pobiera, no: odświeżenie do tej wersji już raz nic nie dało
const vNew=(a,b)=>{const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++)if(+(x[i]||0)!==+(y[i]||0))return+(x[i]||0)>+(y[i]||0);return false};
const pageV=t=>(String(t).match(/ui\/app-en\.js\?v=(\d+\.\d+\.\d+)/)||[])[1]||'';
async function upGet(v){ // true, gdy cała nowa wersja jest w pamięci (albo nie ma service workera i strona i tak idzie z sieci)
  const g='serviceWorker' in navigator&&await navigator.serviceWorker.getRegistration();if(!g||!g.active)return true;g.update().catch(()=>{});
  for(let i=0;i<40;i++){const p=await caches.match('./'),c=p?pageV(await p.text()):'';if(c&&!vNew(v,c))return true;await new Promise(o=>setTimeout(o,500))}
  return false}
async function upCheck(force){
  if(NATIVE||up.busy||(!force&&Date.now()-up.at<6e5))return;up.busy=1;up.err=0;upDraw();
  try{const res=await fetch('./?u='+Date.now(),{cache:'no-store'}),v=res.ok?pageV(await res.text()):'';if(!v)throw new Error('brak numeru');up.at=Date.now();
    if(!vNew(v,VER))up.v=up.dl='';
    else{up.dl=v;upDraw();if(await upGet(v)){up.v=v;up.dl=''}else up.at=0}
  }catch(e){up.err=1}
  up.busy=0;upDraw();upAuto()}
function upAuto(){if(up.v&&up.v!==up.no&&!up.touch&&!document.hidden&&!active()&&!par&&!$('#sdz')&&!$('#shade').classList.contains('on'))upGo()} // par: niedokończone sprawdzanie paragonu jest tylko w pamięci strony
function upGo(){lsSet('fit.upd',up.v);flushNow();location.reload()}
function upBar(){const on=!!up.v&&!active(),nw=nwI>=0&&!on&&!active();$('#upd').hidden=!on;$('#nwp').hidden=!nw;if(nw){const n=nwL.length;$('#nwt').textContent=`What's new: ${nwI+1}\u00a0of\u00a0${n}`;$('#nwp [data-a=nwGo]').textContent=nwI+1<n?'Next':'Done'}document.body.classList.toggle('upd',on||nw)}
function upDraw(){upBar();const c=$('#verc');if(c)c.innerHTML=verCard()}
const verCard=()=>`<b>Version ${VER}</b>`+(NATIVE?'':`<p class="cap" style="padding:4px 0 0" role="status">${up.v?`New version ${up.v} is ready.${active()?' Your workout will stay as it is.':''}`:up.dl?`There is a new version ${up.dl}, downloading it.`:up.busy?'Checking for a newer version.':up.err?'Couldn\'t check, probably no internet.':up.at?`This is the latest version, checked at ${hm(up.at)}.`:''}</p><div class="btns">${up.v?'<button class="btn" data-a="upNow">Refresh now</button>':`<button class="btn sec2" data-a="upCheckNow"${up.busy?' disabled':''}>Check now</button>`}</div>`);
function upStart(){if(NATIVE)return;const t=lsGet('fit.upd');if(t){lsSet('fit.upd','');if(vNew(t,VER))up.no=t}
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{up.touch=1},{capture:true,passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;up.touch=0;if(up.v)upAuto();else upCheck()});
  if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(up.dl&&!up.busy)upCheck(true)});
  setTimeout(upCheck,1500);setInterval(()=>{if(!document.hidden)upCheck()},18e5)}

/* ---------- co nowego ----------
   Lista jest w core/nowosci.js i czeka w Ustawieniach. Po aktualizacji prowadzi do niej przycisk w komunikacie, a potem kropka przy zębatce, dopóki ktoś listy nie otworzy
   (fit.nowe: do której wersji nowości są obejrzane). „Pokaż” prowadzi prosto do rzeczy i podświetla ją, a pasek nad nawigacją idzie do następnej, więc całość można obejrzeć po kolei.
   Kto pierwszy raz uruchamia Szlif, nie widzi kropki: dla niego nowe jest wszystko. */
let nwOd=lsGet('fit.nowe')||(prevV?'0':VER),nwS=[],nwI=-1,nwL=[]; // nwS: rzeczy nowe w tej sesji, stoją na górze listy; nwI: która jest teraz pokazywana; nwL: kolejność z chwili stuknięcia „Pokaż”, bo włączenie próby przestawia listę i „Dalej” pomijałoby następną rzecz. Samo „Dalej” próby nie włącza, tylko jej własne „Pokaż”
if(!lsGet('fit.nowe')&&!prevV)lsSet('fit.nowe',VER);
const nwMa=x=>x.k!=='uwagi'||!!uwAdr(),nwOk=()=>{nwOd=VER;lsSet('fit.nowe',VER)},nwIl=()=>nowsze(nwOd).filter(nwMa).length;
const zeb=()=>{const n=nwIl();return`<button class="ib${n?' kro':''}" data-a="settings" aria-label="${n?'Settings, there is something new':'Settings'}">${IC.gear}</button>`};
const nwR=new Set,nwPr=x=>x.k==='sedzia'&&!S.settings.sedz,nwGr=g=>NOWE.filter(x=>x.g===g&&nwMa(x)&&!(nwS.length<10&&nwS.includes(x))).sort((a,b)=>nwPr(b)-nwPr(a)),nwIle=(g,L)=>nwR.has(g)||L.length<5?L.length:3; // lista rośnie z każdą wersją, więc starsze rzeczy w grupie czekają pod „Starsze” (nwR: grupy rozwinięte). nwPr: niewłączona próba stoi w grupie pierwsza, bo „Pokaż” jest jej jedynym włącznikiem
const nwKol=()=>[...(nwS.length<10?nwS:[]),...GRUPY.flatMap(([g])=>{const L=nwGr(g);return L.slice(0,nwIle(g,L))})].filter(x=>NWG[x.k]);
const nwRow=x=>`<div class="row"><div>${esc(x.t)}<small>${esc(x.o)}</small><small class="gdz">${esc(x.w)}</small></div>${NWG[x.k]?`<button class="btn sec2" data-a="nwGo" data-k="${x.k}">Show</button>`:''}</div>`;
const nwSek=(t,L,g)=>{const n=g?nwIle(g,L):L.length;return L.length?`<p class="fh">${t}</p><div class="card">${L.slice(0,n).map(nwRow).join('')}${n<L.length?`<button class="row" data-a="nwSt" data-g="${g}"><div>Older (${L.length-n})</div></button>`:''}</div>`:''};
const nwDod=()=>{const h=new Date().getHours();tab='dieta';cur=today();render();A.add({m:h<11?0:h<17?1:2})},nwSk=k=>{const b=lsGet('fit.skan')||'';nwDod();A.skan({k});lsSet('fit.skan',b)}; // samo oglądanie nie zmienia zapamiętanej zakładki skanowania
const nwDk=s=>{tab='dieta';cur=today();for(let m=0;m<4;m++){dkS='m'+m;render();if($(s))return s}dkS=null;render();return s}; // na pulpicie widać jeden posiłek naraz: wybiera pierwszy, przy którym to jest
// dokąd prowadzi „Pokaż”: otwiera miejsce i oddaje to, co ma się tam podświetlić
const NWG={
  pulpit(){dkS=null;tab='dieta';cur=today();render();return'#v .dk'},
  cel(){dkS=null;tab='dieta';cur=today();render();return'#v .ring'},
  karta(){return nwDk('#v [data-a=prop]')},
  oko(){return nwDk('#v [data-a=okoS]')},
  wlasny(){nwDod();A.newFood();return'#etn'},
  menu(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  etykieta(){nwSk('etykieta');return'#sheet label.btn'},
  palec(){nwDod();portion({...BASE.find(f=>kes(f).r==='pizza')});return'#sheet .kes'},
  porcje(){nwDod();portion({...BASE.find(f=>f.kcal===884)});return'#sheet .kes'}, // oliwa: łyżeczki zamiast 100 g
  mail(){tab='dieta';cur=today();render();return'#v prz-n'},
  trening(){trSel=null;tab='trening';render();scrollTo(0,0);return'#v .plk'},
  podaj(){tab='trening';render();const x=rutyny()[0];if(!x){A.trPlus();return'#sheet [data-a=podSkan]'}A.editR({id:x.id});return'#sheet [data-a=podaj]'}, // bez planu: miejsce, w którym odbiera się cudzy
  kciuk(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);return'#v .dk'},
  ruchomy(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);if($('.klk')){klI=0;klRys();return'#v .klk.on'}return'#v .plk'},
  plyty(){tab='trening';render();if(wsorted().some(w=>w.end&&!w.kind))A.histAll({v:'p'});return'#sheet .alb'},
  sila(){trSel=null;tab='trening';render();return'#v .pg'},
  liczby(){tab='dieta';cur=today();render();A.wagaA();return'#sheet .nbv'},
  sedzia(){if(!S.settings.sedz){S.settings.sedz=1;put('settings','main');toast('The Ref is on. In a workout: ⋯ next to an exercise')}return NWG.kciuk()}, // to jedyny włącznik: dopóki nikt nie sprawdził go na prawdziwych seriach, sam się nie pokazuje
  dokoncz(){tab='trening';render();const w=wsorted().find(w=>w.end&&!w.kind);if(w)A.editW({id:w.id});return $('#sheet .ewx .set:not(.done):not(.sethead)')?'#sheet .ewx .set:not(.done):not(.sethead)':'#sheet .tr-ewc'}, // ostatni trening: brakująca seria, a gdy żadnej nie brakuje, „+ Seria”
  piec(x){return NWG.menu(x)},
  rece(){const r=rutyny().find(r=>r.ex.some(e=>naReke(e.name)));klI=null;trSel=r?r.id:null;tab='trening';render();scrollTo(0,0);if(r&&$('.klk')){klI=klPl().ex.findIndex(e=>naReke(e.name));klRys()}return'#v .klk.on'},
  superseria(){NWG.ruchomy();return $('#v .klk.on [data-a=ssX]')?'#v .klk.on [data-a=ssX]':'#v .klk.on [data-a=ssOt]'},
  historia(){SET.dane();return'#sheet [data-a=hsNew]'},
  jezyk(){SET.info();return'#sheet [data-a=lang]'},
  uwagi(){A.settings();return'#sheet .uwr'},
};
function tu(el){const sh=$('#sheet'),w=sh.contains(el),q=el.getBoundingClientRect(); // w arkuszu przewija się sam arkusz: scrollIntoView na iPhonie rusza też stronę pod nim
  if(w){const s=sh.getBoundingClientRect();if(q.top<s.top+60||q.bottom>s.bottom-20)sh.scrollTop+=q.top-s.top-s.height/3}else scrollTo({top:scrollY+q.top-innerHeight/3,behavior:calm()});
  document.querySelectorAll('.tu').forEach(e=>e.classList.remove('tu'));el.classList.add('tu');setTimeout(()=>el.classList.remove('tu'),3e3)}

/* ---------- promocje z gazetek ----------
   Plik promocje.json leży obok aplikacji i aktualizuję go dwa razy w tygodniu. Dopasowanie do tego,
   co jesz, liczy się w telefonie: dziennik nigdzie nie wychodzi. */
let PROMO=null,promoAt=0,pf='';
try{PROMO=null}catch(e){}
async function loadPromo(){
  return;promoAt=Date.now();
  try{const res=await fetch('promocje.json',{cache:'no-cache'});if(!res.ok)throw 0;const j=await res.json();if(!j||!Array.isArray(j.items))throw 0;
    const ch=JSON.stringify(j)!==JSON.stringify(PROMO);PROMO=j;lsSet('fit.promo',JSON.stringify(j));if(ch&&tab==='dieta')softRender()}catch(e){promoAt=0}
}
function promos(){ // promocje aktualne i nadchodzące, z liczbą razy, gdy w ostatnich 30 dniach w dzienniku było coś pasującego, i z oznaczeniem ulubionych
  const t=today(),from=shift(t,-30),names=[],fv=favOn().map(f=>f.name);
  for(const k in S.days)if(k>=from&&k<=t)for(const i of S.days[k].items)names.push(i.name);
  return(PROMO&&PROMO.items||[]).filter(x=>x.to>=t).map(x=>({...x,hits:names.filter(n=>pmatch(x,n)).length,fav:fv.some(n=>pmatch(x,n))?1:0,pp:ppro(x)}));
}
function promoRow(x){
  const extra=[x.fav?'matches your favorites':'',x.pp?'about '+zl(x.pp)+' per 100 g of protein':'',x.hits?'jesz '+pl(x.hits,'time','times','times')+' a month':''].filter(Boolean).join(' · ');
  return`<div class="row"><div>${x.fav?IC.st:''}${nb(esc(x.n))}<small>${esc(x.s)} · ${when(x)}${x.cond?' · '+esc(x.cond):''}</small>${extra?`<small class="hot">${extra}</small>`:''}</div><div class="pp"><b>${zl(x.pr)}</b><small>per ${esc(x.u)}${offTxt(x)?' · '+offTxt(x):''}</small></div></div>`;
}
let DB=null,dbP=null;
function loadDB(){
  if(dbP)return dbP;
  dbP=fetch('../i18n/products-en.txt?v='+DBV).then(res=>{if(!res.ok)throw 0;return res.text()}).then(t=>{const L=[],C=new Map;
    for(const l of t.split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length<6)continue;const o={code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:'')),...(a[8]?{firma:nz(a[1].slice(a[1].lastIndexOf('('))+' '+a[7]),cala:+a[8]}:{}),src:''};L.push(o);if(o.code)C.set(o.code,o)}
    DB={L,C};if($('#fl'))flist();setTimeout(()=>rdzenie(BASE,L),300)}).catch(()=>{dbP=null});
  return dbP;
}

/* ---------- dodawanie jedzenia ---------- */
let cand=[],oncand=[],addMeal=0,pick=null,newCode='';let adl=[],KA=null,zd=null,okoW=null; // okoW: cofa naukę ze zdjęcia, gdy ktoś stuknie „Cofnij”; adl: id pozycji dodanych w tym otwarciu arkusza; KA: produkty dla zdania; zd: rozpoznany posiłek
// ilość poprawiona palcem zostaje na następny raz; zwraca cofnięcie
const uczM=L=>{const a=S.settings.mm,b=L.reduce((m,x)=>uczMiary(m,...x),a);if(b===a)return()=>{};S.settings.mm=b;put('settings','main');KA=null;return()=>{if(a)S.settings.mm=a;else delete S.settings.mm;put('settings','main');KA=null}};
function setFav(f,on,g){const id=favId(f.name);
  S.favs[id]=on?{name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:Math.max(1,r(g||f.g||100)),...(f.code?{code:f.code}:{})}:{...(S.favs[id]||{}),name:f.name,off:1};put('favs',id)}
let swapAlts=[],swapItem=null,parItem=null; // parItem: linia paragonu, dla której szukam produktu ręcznie
function swapBlock(i){swapAlts=foodAlts(i).slice(0,3);
  const n=grpOf(i).length;return`<div class="swap" style="margin-top:14px"><label>Swap for, same ${n>1?n+' × ':''}${r(i.g)} g</label><div class="chips">${swapAlts.map((a,j)=>`<button data-a="swapTo" data-j="${j}">${esc(short(a.name))}</button>`).join('')}<button class="more" data-a="swapAny">Search for another</button></div></div>`}
function doSwap(i,f){ // ta sama gramatura, makro z nowego produktu, przy kilku sztukach wszystkie; Cofnij przywraca poprzedni
  const k=cur,g=i.g||100,gs=grpOf(i),old=gs.map(x=>({name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c}));
  gs.forEach(x=>Object.assign(x,{name:f.name,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}));swapItem=null;put('days',k);close();render();
  toast('Swapped for: '+short(f.name),()=>{gs.forEach((x,j)=>Object.assign(x,old[j]));put('days',k);render()})}
const piecB=f=>{const x=piec(f.name,{kod:f.code||DB&&DB.L.some(y=>y.code&&y.name===f.name)});return x?`<button class="btn sec2 wide" data-a="piecOn" data-n="${esc(f.name)}" data-co="${x.co}" data-m="${x.m}" data-s="${x.s}">${x.m} min timer</button>${IOS?`<button class="btn ghost" data-a="piecI">${lsGet('fit.piecI')?'iPhone rings. Change':'Ring when locked'}</button>`:''}`:''};
function prepCard(f){const p=prepFor(f.name);
  if(!p)return'';
  return`<div class="card prep"><b>${p.own?'Your way':'Cooking'}</b>${p.ls.map(l=>`<p>${esc(prepLine(l))}</p>`).join('')}${p.x?`<p class="px">${esc(p.x)}</p>`:''}${p.own?'':'<p class="px">Typical values, the package may say otherwise.</p>'}${p.own?'<button class="btn ghost" data-a="prepDel">Remove my way</button>':''}${piecB(f)}</div>`} // własny: zapisany przed 1.38.0, gdy dało się przepisać czas z opakowania
const prepShow=()=>{const c=$('#sheet .prep');if(c)c.scrollIntoView({block:'nearest'})};
const favBtn=name=>{const on=isFav(name);return`<button class="ib fav" data-a="fav" aria-pressed="${on}" aria-label="${on?'Remove from favorites':'Add to favorites'}">${IC.star}</button>`};
/* danie z miasta, którego nikt nie waży: pod dwoma pierwszymi wynikami trzy liczby kalorii, wokół zwykłej porcji, i „Inna” na dokładną z menu. Gdy to danie już było jedzone, wystarczy tamta porcja. */
const MIASTO=/pizz|burger|kebab|ramen|pad thai|spaghetti|carbonar|burrit|gyros|falafel|risott|lasagn|lazani|zapiekan|(^| )(poke|pho|taco\w*|curry|sushi)( |$)|quesad|shawarm/;
const kcCh=L=>L.map(v=>`<button data-a="kcDod" data-v="${v}">${v}</button>`).join('')+'<button data-a="kcInna">Other</button>',
  kcRow=(q,w)=>{if(!w||swapItem||parItem||/\d/.test(q)||!MIASTO.test(q))return'';const f=cand[0],k=f&&BASE.includes(f)?f.kcal*f.g/100:0;if(f&&!f.n&&!k)return'';const s=k>400?r(k/100)*100-200:300;return`<div class="kcr"><p>Only know the kcal?</p><div class="chips">${kcCh([s,s+200,s+400])}</div></div>`};
const flPod=(el,g,k)=>{const s=el.parentNode.querySelector('#fl .qx small');if(s)s.textContent=`${gf(g)}\u00a0g · ${r(k)} kcal`}; // podpis produktu na liście idzie za porcją przesuniętą obok
const rowFood=(f,i,o)=>{const g=swapItem&&swapItem.g||f.g||100, // wiersz mówi to, co wpisze „+”, a przy zamianie to, co wyjdzie przy tych samych gramach
  b=`<div>${f.fav?IC.st:''}${esc(f.name)}${f.kup&&f.szuk?' <i class="kup">Bought</i>':''}<small>${f.kc?r(f.kcal)+' kcal · estimated macros':parItem?r(f.kcal)+' kcal per 100 g':`${gf(g)}\u00a0g · ${r(f.kcal*g/100)} kcal`}</small></div>`;
  return!o&&!swapItem&&!parItem?`<div class="row qa"><button class="qx" data-a="pick" data-i="${i}">${b}</button><button class="ib qadd" data-a="quick" data-i="${i}" aria-label="Add ${f.kc?r(f.kcal)+' kcal':gf(g)+' g'} now">${IC.plus}</button>${szukam()?'':drgIn()}</div>`
    :`<button class="row" data-a="pick" data-i="${i}"${o?' data-o="1"':''}>${b}</button>`};
const pobranie=()=>wPamieci().then(j=>{const m=$('#prm');if(m&&!j)m.textContent=` The first photo downloads up to ${MB} MB, then it works offline.`}); // tylko póki plików czytnika nie ma w telefonie
const skanTab=k=>`<div class="chips skt">${[['kod','Barcode'],['etykieta','Label']].map(([a,t])=>`<button data-a="skan" data-k="${a}" aria-pressed="${a===k}">${t}</button>`).join('')}</div>`;
const onlyKod=()=>{const b=$('#sheet [data-a=skan]');if(b)b.textContent='Scan code'}; // szukanie jednego produktu: bez paragonu
/* Drgnięcie przy stuknięciu: Android ma navigator.vibrate, a iPhone drga, gdy palec stuka w systemowy przełącznik. Dlatego na „+”, propozycjach
   i dużym przycisku paragonu leży na iPhonie niewidoczny przełącznik (hs-n w ui/pas.js), który stuknięcie oddaje przyciskowi tuż przed nim. */
const drgBtn=b=>SW?`<span class="hw">${b}${drgIn()}</span>`:b;
const drg=()=>{if(!SW)try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}};
const szukam=()=>!!(($('#q')||{}).value||'').trim(); // przy szukaniu klawiatura ma zostać na ekranie, więc „+” dostaje palec wprost, bez przełącznika
let kupAll=0; // „Pokaż wszystkie” w „Kupione ostatnio”
function addedBox(){const L=adl.map(itm).filter(Boolean);return L.length?`<p class="fh">Added</p><div class="card" style="margin-bottom:16px">${L.map(i=>`<div class="row qa it"><div class="qx">${esc(i.name)}</div>${i.g>0?pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)+`<b class="kc">${r(i.kcal)}</b>`:pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`).join('')}</div>`:''}
/* Rozbiór zdania nie może zatrzymać zwykłego szukania: gdy się wywróci, wyniki i tak się pokazują, a błąd trafia do konsoli */
const calo=(f,x)=>{try{return f()}catch(e){zd=null;setTimeout(()=>{throw e});return x}};
const zdBox=()=>'',popZ=()=>'',zdTyt=()=>0,porK=raw=>samoK(raw);
function flist(){
  const raw=kalorie(($('#q')?.value||'').trim()),pop=calo(()=>popZ(raw),'');if(pop){zd=null;cand=[];$('#fl').innerHTML=pop;$('#on').innerHTML='';return zdTyt()}
  const kc=calo(()=>porK(raw),null),q=nz(raw),rc=recents(addMeal),own=Object.values(S.foods).map(f=>({...f,src:'mine',own:1}));
  const fv=favList(rc),kup=parItem?[]:kupLista(addMeal).map(f=>({...f,fav:isFav(f.name)?1:0,szuk:q?1:0})),nk=q?0:kup.length>10&&!kupAll?8:kup.length; // kupione z paragonu: pierwsza grupa, przy szukaniu na początku
  const zb=kc?'':calo(()=>zdBox(raw),''),w=q&&!(zb&&zd.sam)?szukaj(raw,{moje:[...kup,...fv,...own,...rc],BASE,L:DB&&DB.L}):null,z=zb||(!kc&&w&&(!w.L.length||/\s\S/.test(raw)&&(!(w.s<33)||w.s>=25&&w.L.slice(0,3).every(f=>f.n)))?calo(()=>zdBox(raw,w),''):''),typo=w&&w.typo&&!z&&!kc&&(DB||!dbP),bylo=new Set;
  cand=w?w.typo&&!typo?[]:w.L:[...kup.slice(0,nk),...fv,...rc.slice(0,12),...own].filter(f=>{const n=nz(f.name);return!bylo.has(n)&&bylo.add(n)}).slice(0,60);
  if(kc)cand=[kc,...kc.tylko?[]:cand];
  cand=cand.map(f=>{if(f.n)return{...f,g:typG(f)};const s=q&&f.rc?jednaSzt(q,f,unitsOf(f.name)):0;return s?{...f,g:s}:f}); // w bazie porcji często nie ma; „jajko” po trzech jajkach to jedno, „jajka” to trzy
  const fromDB=q&&cand.some(f=>f.n),nf=q?0:nk+cand.slice(nk).filter(f=>f.fav).length,rows=(a,b)=>cand.slice(a,b).map((f,j)=>rowFood(f,a+j)).join('');
  if(z){$('#fl').innerHTML=`<div id="zdl">${z}</div>`+(cand.length&&!zd.sam&&!$('#sheet.mow')&&!(zd.length>1&&zd.every(x=>x.sure))?`<p class="fh">Or a single food</p><div class="card">${rows(0,cand.length)}</div>`:'');$('#on').innerHTML='';return zdTyt(1)} // posiłek na górze, zwykłe wyniki dalej pod nim
  zdTyt();
  $('#fl').innerHTML=(q?'':addedBox())+(nf?(nk?`<p class="fh">Bought recently</p><div class="card">${rows(0,nk)}${nk<kup.length?`<button class="row" data-a="kupAll"><div>Show all (${kup.length})</div></button>`:''}</div>`:'')+(nf>nk?`<p class="fh">Favorites</p><div class="card">${rows(nk,nf)}</div>`:'')+`${cand.length>nf?`<p class="fh">Recently eaten</p><div class="card">${rows(nf,cand.length)}</div>`:''}`
    :cand.length?(typo?`<p class="cap fhint">No exact match. Similar names:</p>`:'')+`<div class="card">${rows(0,2)}${kcRow(q,w)}${rows(2,cand.length)}</div>`:!q?'':`<div class="card"><div class="empty">${DB?'Not on this phone.'+(swapItem||parItem?'':` Roughly how many kcal?<div class="chips" style="justify-content:center">${kcCh([300,500,700,900])}</div>`):'<span class="spin"></span> Loading the food database'}</div></div>`);
  $('#on').innerHTML=(raw.length>1&&!kc?`<button class="btn sec2 wide" data-a="online">Search the online database</button>`:'')+(fromDB?`<p class="cap" style="padding-left:0">Data from Open Food Facts and other sources. Check it against the label.</p>`:'');
}
const par=null;
/* ---------- własny produkt ze zdjęcia etykiety ----------
   Zdjęcie czyta ten sam czytnik co paragon, liczby na 100 g wybiera core/etykieta.js. Na ekranie obok wycinka z tabelą, w kolejności z etykiety, żeby porównać jednym spojrzeniem. */
let ety=null,newName=''; // ety: {o: wynik, im: wycinek zdjęcia, nm: wpisana nazwa}; newName: nazwa z bazy albo z pola „Szukaj”
const ETY=[['ek','Calories','kcal','kcal',4.6],['ef','Fat','g','f',3.6],['ec','Carbs','g','c',3.6],['ep','Protein','g','p',3.6]];
const etyIn=(raz,cls='')=>`<label class="btn wide${cls}" for="etf" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">${raz}</label><input id="etf" type="file" accept="image/*" capture="environment" hidden>`,
  etyGal=()=>`<label class="btn ghost wide" for="etg" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">Choose from your photos</label><input id="etg" type="file" accept="image/*" hidden>`;
const etyRada='Take it up close and without glare, so that the nutrition table fills the frame.';
async function etyFoto(file){ // fit.ocr jak przy paragonie: zostaje, gdy aplikacja padnie w trakcie
  const nm=(($('#etn')||$('#fn')||{}).value||'').trim();sheet('Label','<div class="pfo" id="etz"></div><p class="cap" id="ets" role="status" style="padding-left:0"></p><div id="etb"></div>');
  const st=$('#ets'),fo=$('#etz'),im=new Image(),u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h};im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.append(im,document.createElement('i'));say('Reading the photo');lsSet('fit.ocr','1');
  let l=null,o=null;try{l=await kawalki(file,q=>{if(q.cz!=null)fo.style.setProperty('--cz',q.cz);say(q.mb!=null?`Downloading the reader: ${r(q.mb)} of ${r(q.z)} MB, only the first time`:`Reading the label: ${r(q.cz*100)}%`)},undefined,kadr,gdzie);o=etykieta(l)}catch(e){}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;
  if(o){ety={o,im:l.widok,nm};etyShow();drg();return}
  fo.hidden=true;newName=nm||newName;st.textContent=l?'I can\'t see a nutrition table with values per 100 g in this photo. '+etyRada:navigator.onLine===false?'The reader isn\'t downloaded yet and there\'s no internet. Try again later or type the numbers in.':'Couldn\'t read the photo. Try again or type the numbers in.';
  $('#etb').innerHTML=etyIn('Take the photo again')+etyGal()+'<button class="btn sec2 wide" data-a="newFood" data-k="1">Type it in</button>'}
const etyNazwa=()=>{const n='From a label, '+dshort(today())+' '+hm(Date.now());let i=1;while(Object.values(S.foods).some(f=>f.name===n+(i>1?` (${i})`:'')))i++;return n+(i>1?` (${i})`:'')}; // dwa zdjęcia w tej samej minucie to dwa produkty
const etyPor=n=>ety.o.porcje[0]||(n?regula(n,ety.o.kcal).g:100); // na opakowaniu nie ma porcji: zwykła z nazwy, jak przy produkcie wpisanym ręcznie
function etyShow(){const{o,im}=ety,ml=o.ml?'ml':'g',inne=parItem||swapItem,nm=ety.nm||newName,G=[...new Set([...o.porcje,100])]; // przy zamianie i paragonie liczy się tylko produkt, porcja jest już znana
  sheet(inne?'Label':'Add to: '+MEALS[addMeal],`<div class="etw" id="etw"></div><p class="cap" id="ett" style="padding-left:0" role="status">${o.spr.length?(o.spr.length>1?'The marked numbers are hard to read. Compare them with the photo.':'The marked number is hard to read. Compare it with the photo.'):`Per 100 ${ml}. Compare with the photo.`}</p><div class="mr">${ETY.map(([id,lab,u,k,w])=>`<div class="mrr${o.spr.includes(k)?' spr':''}"><label for="${id}">${lab}${o.spr.includes(k)?'<b>check</b>':''}</label>${nbx(id,nbFmt(id,o[k]),lab,u,w)}</div>`).join('')}</div>${inne?'':`<div class="mrr etg"><label for="eg">Portion</label>${nbx('eg',nbFmt('eg',etyPor(nm)),'Portion',ml,3.6)}</div>${o.porcje.length>1?`<div class="chips">${G.map(g=>`<button data-a="etySet" data-g="${g}">${g} ${ml}</button>`).join('')}</div>`:''}`}<label for="etn">Name, optional</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(nm)}" placeholder="e.g. Vanilla skyr">${etyIn('Take the photo again',' ghost')}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>`,'',null,'ety');
  if(im){im.setAttribute('role','img');im.setAttribute('aria-label','Table from the photo');$('#etw').append(im)}else $('#etw').hidden=true;etyUpd()}
/* ---------- własny produkt ----------
   Człowiek podaje nazwę (zwykle jest już z pola „Szukaj”) i ewentualnie kalorie. Resztę podpowiadają podobne produkty (core/zgadnij.js), a każda poprawka palcem dopasowuje to, czego nikt nie ruszył.
   Te same pola co przy zdjęciu etykiety, więc zapisuje je to samo etyAdd. ety: {wl: 1, nm, id: gdy poprawiam zapisany produkt, rec: liczby człowieka, z: podpowiedź} */
const RECK={ek:'kcal',ep:'p',ef:'f',ec:'c',eg:'g'};
let zgL=null;const zgBaza=()=>(zgL&&zgL.db===DB?zgL:zgL={db:DB,L:[...BASE,...(DB?DB.L:[])]}).L;
function wlShow(){const w=ety,inne=parItem||swapItem,rz=(id,lab,u,k)=>`<div class="mrr"><label for="${id}">${lab}</label>${nbx(id,'',lab,u,k,' ')}</div>`;
  sheet(w.id?'Edit food':'My own food',`<label for="etn">Name</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(w.nm)}" placeholder="e.g. Zucchini stew"><div id="wlp"><div class="mr">${inne||w.id?'':rz('eg','Portion','g',3.6)}${rz('ek','Calories per 100 g','kcal',4.6)}</div><button class="wlm" data-a="wlMak" id="wlb"></button><div class="mr" id="wlr"${w.id?'':' hidden'}>${ETY.slice(1).reverse().map(([id,lab,u,,k])=>rz(id,lab,u,k)).join('')}</div></div><p class="cap" id="ett" style="padding-left:0" role="status"></p>${w.id?'':etyIn('Take a photo of the label',' ghost')+'<p class="cap" id="prm" style="padding:0"></p>'}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>${w.id?`<button class="btn ghost wide" data-a="delFood" data-id="${esc(w.id)}">Delete this food from my list</button>`:''}`,'',null,'ety');
  wlLicz();if(!w.id)pobranie();if(!w.nm)pisz($('#etn'));if(!DB)loadDB().then(()=>{if(ety===w){w.dla=null;wlLicz()}})}
function wlLicz(src){const w=ety,n=$('#etn')&&$('#etn').value.trim();if(n==null)return;if(w.dla!==n){w.dla=n;w.z=n.length>1?zgadnij(n,zgBaza()):null}
  const z=w.z||{kcal:0,p:0,f:0,c:0,ile:0},o=dopelnij(z,w.rec),wie=o.kcal>0||w.rec.kcal!=null;w.o={porcje:[],kcal:o.kcal};o.g=w.rec.g??(z.ile?z.g:w.z?regula(n,wie?o.kcal:null).g:100);
  for(const[id,k]of Object.entries(RECK)){const el=$('#'+id);if(el&&id!==src&&w.rec[k]==null)el.value=id==='eg'||wie?nbFmt(id,o[k]):''}
  const T=['p','f','c'].map(k=>d1(num($('#e'+k).value)));$('#wlp').hidden=!n;$('#wlb').hidden=!wie||!$('#wlr').hidden;$('#wlb').innerHTML=`<span>Protein <b>${T[0]}</b> · fat <b>${T[1]}</b> · carbs <b>${T[2]}</b> g</span><u>Fix it</u>`; // bez nazwy widać samo pole na nazwę, a makro dopiero na prośbę
  $('#ett').textContent=w.id?'This changes future entries. Days already logged stay as they are.':!n?'':!z.ile?'I don\'t know anything similar. Enter the calories and I\'ll match the rest.':Object.keys(w.rec).some(k=>k!=='g')?'':z.pewne?'Guessed from similar foods.':'A guess, but similar foods vary a lot. Check the calories.';etyUpd()}
function etyUpd(id){if(!$('#eta'))return;if(id&&ety.wl){const el=$('#'+id);ety.rec[RECK[id]]=el.value.trim()?num(el.value):null;return wlLicz(id)}
  const m=id&&$('#'+id).closest('.spr');if(m){m.classList.remove('spr');m.querySelector('label b').remove()} // poprawiona liczba nie jest już „do sprawdzenia”
  if(m&&!$('#sheet .spr'))$('#ett').textContent=`Per 100 ${ety.o.ml?'ml':'g'}. Compare with the photo.`;
  const g=$('#eg')&&num($('#eg').value);document.querySelectorAll('[data-a=etySet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
  $('#eta').textContent=$('#eg')?`Add ${gf(g)} ${ety.o.ml?'ml':'g'} · ${r(num($('#ek').value)*g/100)} kcal`:ety.id?'Save':'Save food';if(ety.wl){const el=$('#eta');if(!$('#etn').value.trim())el.textContent='Enter a name';else if(!$('#ek').value.trim())el.textContent='Enter calories per 100 g'}}
const aiCfg=()=>{let o={};try{o=JSON.parse(lsGet('fit.ai')||'{}')||{}}catch(e){}return{key:typeof o.key==='string'?o.key:'',model:AIM[o.model]?o.model:'claude-opus-5-5'}};
let SDK=null,aiRes=null,aiFile=null,aiBusy=0;
const sdk=async()=>SDK||(SDK=(await import(new URL('vendor/anthropic-sdk.js?v='+SDKV,document.baseURI).href)).default);
function shrink(file){ // zdjęcie z telefonu: dłuższy bok najwyżej 1280 px, JPEG; większe nie poprawia oceny, a kosztuje więcej
  return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();
    i.onload=()=>{const k=Math.min(1,1280/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));
      c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82).split(',')[1])};
    i.onerror=()=>{URL.revokeObjectURL(u);rej({pl:'Can\'t open this photo. Pick another one.'})};i.src=u})}
async function aiAsk(content){ // jedno zapytanie do Claude; zwraca {items,note,cost,model} albo rzuca {pl: komunikat po polsku}
  const cfg=aiCfg();let E;
  try{E=await sdk()}catch(e){throw{pl:'Can\'t load the AI module. Check your internet connection and try again.'}}
  const client=new E({apiKey:cfg.key,dangerouslyAllowBrowser:true,maxRetries:1,timeout:120000});
  let m;
  try{ // fallbacks 'default': gdy model odmówi, serwer sam powtarza zapytanie na modelu zapasowym
    m=await client.beta.messages.create({model:cfg.model,max_tokens:8000,betas:['server-side-fallback-2026-07-01'],fallbacks:'default',
      system:AI_SYS,output_config:{effort:'medium',format:{type:'json_schema',schema:AI_SCHEMA}},messages:[{role:'user',content}]});
  }catch(e){
    throw{pl:e instanceof E.AuthenticationError?'The API key doesn\'t work. Check it in Settings.'
      :e instanceof E.PermissionDeniedError?'This key has no access to the selected model. Change the model or the key in Settings.'
      :e instanceof E.PaymentRequiredError?'Your API account is out of credit. Add credits in Claude Console.'
      :e instanceof E.RateLimitError?'Too many requests at once. Try again in a minute.'
      :e instanceof E.BadRequestError?'The server rejected the request'+(e.apiMessage?': '+e.apiMessage:'.')
      :e instanceof E.InternalServerError?'The AI server is overloaded right now. Try again in a moment.'
      :e instanceof E.APIConnectionError?'No connection to the AI server. Check your internet connection.'
      :e instanceof E.APIError?'AI server error ('+e.status+'). Try again in a moment.':'Couldn\'t calculate it. Try again.'}}
  if(m.stop_reason==='refusal')throw{pl:'The model declined to assess this meal. Try another photo or description.'};
  if(m.stop_reason==='max_tokens')throw{pl:'The answer didn\'t fit. Try again or describe fewer things at once.'};
  const t=(m.content||[]).find(b=>b.type==='text');let o;try{o=JSON.parse(t.text)}catch(e){throw{pl:'Can\'t read the answer. Try again.'}}
  const pr=AIM[m.model]||AIM[cfg.model],u=m.usage||{},tin=(u.input_tokens||0)+(u.cache_creation_input_tokens||0)+(u.cache_read_input_tokens||0);
  return{items:(Array.isArray(o.items)?o.items:[]).filter(x=>x&&x.name&&num(x.grams)>0).map(x=>{const g=num(x.grams);return{name:String(x.name).slice(0,80),g:r(g),k:num(x.kcal)/g,p:num(x.protein)/g,f:num(x.fat)/g,c:num(x.carbs)/g}}),
    note:String(o.note||''),cost:(tin*pr[2]+(u.output_tokens||0)*pr[3])/1e6,model:m.model||cfg.model}
}
function aiTot(){const el=$('#aitot');if(!el||!aiRes)return;const t=tot(aiRes.items.map(av));el.innerHTML=`<b>${r(t.kcal)} kcal</b>${mp(t)}`}
function aiCard(){const ai=aiCfg();
  return`<div class="card nag"><p class="cap" style="padding:0">Claude by Anthropic calculates the photo or description of a meal, using your own API key. You pay only for usage, usually a few cents per meal. The key stays on this phone and is not included in backups.</p><label for="aik">API key${ai.key?', saved (ends in '+esc(ai.key.slice(-4))+')':''}</label><input id="aik" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ai.key?'Leave empty to keep it':'sk-ant-…'}"><label for="aim">Model</label><select id="aim">${Object.entries(AIM).map(([k,v])=>`<option value="${k}"${k===ai.model?' selected':''}>${v[0]}, ${v[1]}</option>`).join('')}</select><div class="btns"><button class="btn sec2" data-a="aiSave">Save</button>${ai.key?'<button class="btn sec2" data-a="aiForget">Remove key</button>':''}</div><p class="cap" style="padding:8px 0 0">Get a key in <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener">Claude Console</a>: an account, some credit (a few dollars is enough) and preferably a spending limit.</p></div>`}
function aiShow(){const R=aiRes,mn=AIM[R.model]?AIM[R.model][0]:R.model;
  sheet('Result: '+MEALS[addMeal],R.items.length?`<div class="card">${R.items.map((x,i)=>`<div class="row"><div>${esc(x.name)}<small id="air${i}">${avTxt(av(x))}</small></div><span class="gw"><input class="gin" inputmode="decimal" aria-label="Grams: ${esc(x.name)}" data-ai="${i}" value="${x.g}">${pasN('ai',`data-i="${i}"`)}</span><span class="gu">g</span><button class="ib" data-a="aiDrop" data-i="${i}" aria-label="Remove: ${esc(x.name)}">${IC.x}</button></div>`).join('')}</div><div class="aitot" id="aitot"></div>${R.note?`<p class="cap" style="padding-left:0">${esc(R.note)}</p>`:''}<button class="btn wide" style="margin-top:6px" data-a="aiAdd">Add to: ${MEALS[addMeal]}</button><div class="btns" style="margin-top:8px"><button class="btn sec2" data-a="ai">Again</button></div><p class="cap" style="padding-left:0">This is an estimate, so correct the grams if you know better. Cost of this request: ${usd(R.cost)} (${esc(mn)}).</p>`
    :`<div class="empty">${R.n0?'The list is empty.':esc(R.note||'I can\'t see any food here.')}</div><button class="btn sec2 wide" data-a="ai">Try again</button>`);aiTot()}
/* Moja porcja: środkowa z pięciu ostatnich razy, więc jedna wyjątkowo duża jej nie zmienia. 0, gdy tego jeszcze nie jadłem.
   ½ · 1 · 1½ · 2 mojej porcji myli się w tygodniu mniej niż gramy na oko; na wagę kuchenną zostaje liczba w środku, palcem albo z klawiatury. */
function mojaP(n,bez){const l=n.toLowerCase(),o=[];for(const k of Object.keys(S.days).sort().reverse().slice(0,45))for(const i of S.days[k].items)if(o.length<5&&i.g>0&&(!bez||i.id!==bez.id)&&i.name.toLowerCase()===l)o.push(i.g);return o.sort((a,b)=>a-b)[o.length>>1]||0}
const MNP=[[.5,'½'],[1,'1'],[1.5,'1½'],[2,'2']],porG=x=>num(gf(pick.por*x));
const porHtml=g=>{const b=MNP.map(([x,t])=>`<button class="ib" data-a="pmul" data-x="${x}" aria-label="${t} of my portion, ${gf(pick.por*x)} g">${t}</button>`);
  return`<div class="nb zpo">${b[0]}${b[1]}<span class="nbv" style="--w:4ch"><input id="g" inputmode="decimal" autocomplete="off" value="${gf(g)}"><i>g</i>${pasN('nb','data-t="g" data-l="Grams" data-u="g"')}</span>${b[2]}${b[3]}</div>`};
function portion(f,edit,n0){
  
  if(swapItem&&!edit)return doSwap(swapItem,f);
  const n=n0||(edit?grpOf(edit).length:1),k=n<2?kes(f):null,m=mojaP(f.name,edit);pick={f,edit,n,por:m||f.g||100}; // jedna sztuka: jedzenie, które zjada się palcem, i ½ · 1 · 1½ · 2; kilka takich samych: gramy jednej i ile sztuk
  sheet(f.name,`${k?kesHtml():''}<label for="g" id="gl">${n>1?'Grams per piece':m||edit?`My portion: ${gf(pick.por)} g`:`Usual portion: ${gf(pick.por)} g`}</label>${n>1?nbx('g',gf(f.g||100),'Grams','g',4)+`<div class="szt"><label>Pieces</label><button class="ib" data-a="nset" data-n="-1" aria-label="One piece less">${IC.mi}</button><b id="nn" aria-live="polite">${n}</b><button class="ib" data-a="nset" data-n="1" aria-label="One piece more">${IC.plus}</button></div>`:porHtml(f.g||100)}${k&&!lsGet('fit.kes')?'':pasH()}${k?'<div class="kmk"><div id="pv"></div><b id="pk" hidden></b></div>':'<div class="card" style="margin:14px 0"><div class="row"><div id="pv"></div><b id="pk"></b></div></div>'}<div class="btns sbar" style="margin-top:${k?0:-10}px">${edit?'<button class="btn sec2" data-a="delItem">Delete</button>':''}<button class="btn" data-a="savePortion">${edit?'Save':'Add to: '+MEALS[addMeal]}</button></div>${edit?swapBlock(edit):''}${prepCard(f)}${!edit&&kupione().some(x=>x.id===kid(f.name))?'<button class="btn ghost wide" data-a="kupDel">Remove from bought</button>':''}${f.own&&!edit?`<button class="btn ghost wide" data-a="wlEdit" data-id="${esc(f.id)}">Edit this food</button>`:''}`,favBtn(f.name));
  if(k){kesStart($('#kes'),f,k,{g:num($('#g').value),wpis:!!edit,uzyte:!!lsGet('fit.kes'),hak:{dzw:()=>lsGet('fit.kesDzw')!=='0',pierwszy:()=>lsSet('fit.kes','1'),zmiana(g){$('#g').value=gf(g);pv()}}});kesAudio()}
  pv();
}
const scaled=()=>{const g=num($('#g').value),f=pick.f;return{g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
function pv(){if(!$('#pv'))return;const s=scaled(),n=pick.n||1;
  $('#pv').innerHTML=(n>1?`<span class="pn">${n} × ${r(s.g)} g</span>`:'')+mp({p:s.p*n,f:s.f*n,c:s.c*n});$('#pk').textContent=r(s.kcal*n)+' kcal';kesG(s.g);
  document.querySelectorAll('[data-a=pmul]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(porG(+b.dataset.x)-s.g)<.05)));
  document.querySelectorAll('[data-a=nset]').forEach(b=>b.disabled=n===(b.dataset.n<0?1:50))} // przy jednej sztuce minus nic by nie zrobił, więc jest wygaszony
function addItems(list){const d=day(cur,1);for(const x of list)d.items.push({id:uid(),meal:addMeal,name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c});put('days',cur)}
async function getJSON(url,soft){const c=new AbortController,t=setTimeout(()=>c.abort(),20000);try{const res=await fetch(url,{signal:c.signal});if(soft&&res.status===404)return null;if(!res.ok){const e=new Error('http');e.status=res.status;throw e}return await res.json()}finally{clearTimeout(t)}}

/* ---------- skaner kodów kreskowych ----------
   Używa wbudowanego BarcodeDetector, a gdy go nie ma (iPhone), czytnika z folderu vendor. */
let scan=null;
const loadScript=src=>new Promise((res,rej)=>{const el=document.createElement('script');el.src=src;el.onload=res;el.onerror=()=>{el.remove();rej(new Error('script'))};document.head.appendChild(el)});
async function detector(){
  if('BarcodeDetector' in window){try{if((await BarcodeDetector.getSupportedFormats()).includes('ean_13'))return new BarcodeDetector({formats:FORMATS})}catch(e){}}
  if(!window.BarcodeDetectionAPI){
    await loadScript('../vendor/barcode-detector.js'); // bez zapasowego CDN: gdy się nie wczyta, skaner prosi o wpisanie cyfr
    BarcodeDetectionAPI.prepareZXingModule({overrides:{locateFile:(path,prefix)=>path.endsWith('.wasm')?'../vendor/'+path:prefix+path}});
  }
  return new BarcodeDetectionAPI.BarcodeDetector({formats:FORMATS});
}
function stopScan(){if(!scan)return;try{scan.stream&&scan.stream.getTracks().forEach(t=>t.stop())}catch(e){}scan=null}
async function startScan(pod){ // pod: skaner z „Podaj”, bez kodów kreskowych
  const me=scan={stream:null},say=t=>{const el=$('#scst');if(el&&scan===me)el.textContent=t};
  try{
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('cam');
    me.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}});
    if(scan!==me){me.stream.getTracks().forEach(t=>t.stop());return}
    const v=$('#cam');v.srcObject=me.stream;await v.play().catch(()=>{});
    say('Loading the barcode reader');
    const det=await detector(),cel=pod?'Point the camera at the code on the other phone':'Point the camera at the barcode';say(cel);
    while(scan===me){
      if(v.readyState>=2){let out=[];try{out=await det.detect(v)}catch(e){}
        const hit=!pod&&out.find(x=>/^\d{8,14}$/.test(x.rawValue)),od=!parItem&&!swapItem&&out.find(x=>x.format==='qr_code');if(hit&&scan===me)return lookup(hit.rawValue);
        if(od&&scan===me){try{const o=await rozbierz(od.rawValue);if(scan===me){drg();return odbior(o)}}catch(e){say(e.message)}await new Promise(ok=>setTimeout(ok,900));say(cel)}}
      await new Promise(ok=>setTimeout(ok,180));
    }
  }catch(e){
    if(scan!==me)return;say(pod?(e&&e.message==='script'?'The code reader didn\'t load.':'No access to the camera.')+' Ask for a link and paste it below.':e&&e.message==='script'?'The barcode reader didn\'t load. Type the digits under the barcode.':'No access to the camera. Type the digits under the barcode.');
    const c=$('.cam');if(c)c.hidden=true;stopScan();
  }
}
async function lookup(code){
  stopScan();const st=$('#scst'),c=$('.cam'),inp=$('#code');if(c)c.hidden=true;if(inp)inp.value=code;
  if(st)st.innerHTML='<span class="spin"></span> Looking for product '+esc(code);
  try{
    const own=Object.values(S.foods).find(f=>f.code===code);let nm='',f=own?{...own,src:'mine',own:1}:null;
    if(!f){await loadDB();const d=DB&&DB.C.get(code);if(d)f={...d,g:typG(d)}}
    if(!f){const j=await getJSON('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields='+OFF_FIELDS,true);f=j&&j.product?offFood({...j.product,code}):null;if(f)f.g=typG(f);else if(j&&j.product)nm=String(j.product.product_name_pl||j.product.product_name||'').trim().slice(0,90)}
    if(!$('#scst'))return;
    if(f)return portion(f);
    newCode=code;newName=nm;sheet('Unknown barcode',`<p>${nm?`“${esc(nm)}” is in the database, but without nutrition values.`:`Code ${esc(code)} isn't in the database.`} Take a photo of the nutrition table, and the next scan will find the product by itself.</p><div style="margin-top:14px">${etyIn('Take a photo of the label')}${etyGal()}</div><div class="btns"><button class="btn sec2" data-a="scan">Scan again</button><button class="btn sec2" data-a="newFood" data-k="1">Type it in</button></div>`);
  }catch(e){if($('#scst'))$('#scst').textContent='The online database isn\'t responding. Check your internet connection and tap Search.'}
}

/* ---------- Podaj: z telefonu na telefon ----------
   Plan albo posiłek idzie kodem QR z ekranu na ekran (core/podaj.js, core/qr.js) albo tym samym w linku. Bez konta, serwera i sieci.
   podO: rzecz, którą ktoś właśnie podał i która czeka na „Biorę”; podL: link z tego, co podaję ja. */
let podO=null,podL='',podN=0,podBez=new Set;
const POSB=['breakfast','lunch','dinner','snacks'];
const pszt=t=>sheet('',t,'',undefined,'full pod');
async function podQr(o){ // kod na ekranie; podN pilnuje, żeby starszy, wolniej policzony kod nie wszedł na nowszy
  const n=++podN,k=await spakuj(o);if(n!==podN)return;podL=k.link;const c=$('#qrc'),q=qr(k.qr),b=$('#podb');if(!c)return;
  if(!q){c.hidden=true;return $('#podi').textContent='That\'s too much for one code. Send a link.'}
  const R=Math.min(3,devicePixelRatio||1),m=4,w=c.parentNode.clientWidth,s=Math.max(2,Math.floor(w*R/(q.n+2*m))),z=s*(q.n+2*m);c.hidden=false;c.width=c.height=z;c.style.width=c.style.height=z/R+'px';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);x.fillStyle='#000';
  for(let i=0;i<q.n;i++)for(let j=0;j<q.n;j++)if(q.d[i*q.n+j])x.fillRect((j+m)*s,(i+m)*s,s,s);if(b)b.disabled=false}
const podEk=(h,pod,wiersz)=>pszt(`<div class="wel"><h1>${h}</h1><div class="qrb"><canvas id="qrc" role="img" aria-label="Code to scan with the other phone"></canvas></div>${pod||''}<p class="pdi" id="podi">${wiersz||'The other person taps “+ Add”, “Scan”, “Barcode” and points the camera at this code. Without Szlif, the regular camera app is enough.'}</p><div class="btns"><button class="btn" id="podb" data-a="podLink" disabled>Send a link</button></div></div>`);
const rutyny=()=>{const k=x=>x.d==null?9:(x.d+6)%7;return Object.values(S.routines).filter(x=>x.ex.length).sort((a,b)=>k(a)-k(b)||(a.o||0)-(b.o||0))};
const podPosl=()=>{const L=MEALS.map((m,i)=>[m,i]).filter(([,i])=>day(cur).items.some(x=>x.meal===i));return L.length?`<p class="fh" style="margin-top:22px">Someone eating the same? Show a code</p><div class="chips">${L.map(([m,i])=>`<button data-a="podajJ" data-m="${i}">${m}</button>`).join('')}</div>`:''};
const podDni=()=>rutyny().filter(x=>!podBez.has(x.id)).map(x=>({name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex.map(e=>({name:e.name,sets:Math.max(1,r(num(e.sets))),reps:String(e.reps)}))}));
async function odbiorT(t){try{return odbior(await rozbierz(t))}catch(e){toast(e.message)}}
const nowy=()=>isNew()&&!lsGet('fit.zdr'),podStopka=()=>nowy()?`<p class="wz">${ZDRK}</p>`:'';
const naIkone=o=>o.link&&'standalone'in navigator&&!navigator.standalone?'<button class="btn ghost wide" data-a="podKopia">I already have Szlif on my home screen</button>':''; // Safari i ikona mają na iPhonie osobną pamięć
function odbior(o){podO=o;const n=nowy(),cz=n?'<p class="wk">Hi! This is Szlif.</p>':'';
  if(o.t==='plan')return pszt(`<div class="wel">${cz}<h1>For you: a plan</h1><div class="pdl">${o.dni.map(d=>`<div><b>${d.d!=null?WD[d.d]+' · ':''}${esc(d.name)}</b><span>${d.ex.map(e=>esc(e.name)+' '+esc(goalTxt(e.sets,e.reps))).join(', ')}</span></div>`).join('')}</div><button class="btn wide" data-a="podBierz">Take it</button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Not now</button>${podStopka()}</div>`);
  if(o.t==='jedz')return pszt(`<div class="wel">${cz}<h1>For you: ${POSB[o.m]}</h1><p class="pdm">My portion</p>${nbx('pod',100,'My portion','%',3.2)}<div class="pdl" id="podi2"></div><div class="chips">${MEALS.map((m,i)=>`<button data-a="podPos" data-m="${i}" aria-pressed="${i===o.m}">${m}</button>`).join('')}</div><button class="btn wide" data-a="podBierz" id="podk"></button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Not now</button>${podStopka()}</div>`),podPv();
}
function podPv(){const el=$('#pod');if(!el||!podO)return;const k=podP();$('#podi2').innerHTML=podO.it.map(i=>`<div class="pdw"><b>${esc(i.name)}</b><span>${i.g?gf(i.g*k)+' g':''}</span></div>`).join('');$('#podk').textContent='Take it · '+r(tot(podO.it).kcal*k)+' kcal'}
const podP=()=>{const v=num($('#pod').value);return Math.min(300,v>0?v:100)/100};
/* Link z # w adresie: raz przyjęty nie pyta drugi raz. W Safari na iPhonie zostaje w adresie, a manifest znika, żeby ikona dodana do ekranu początkowego zapamiętała cały adres razem z planem. */
const safari='standalone'in navigator&&!navigator.standalone;
const podSl=o=>{if(!o.link)return;try{sessionStorage.setItem('fit.pod',o.link)}catch(e){}lsSet('fit.pod',o.link);if(!safari)history.replaceState(null,'',location.pathname+location.search)};
function podStart(){if(!jestPodaj(location.hash))return false;const s=slad(location.hash);let b='';try{b=sessionStorage.getItem('fit.pod')}catch(e){}if(b===s||navigator.standalone&&lsGet('fit.pod')===s)return false;
  if(safari)document.querySelector('link[rel=manifest]')?.remove();
  rozbierz(location.hash).then(o=>odbior({...o,link:s})).catch(e=>{toast(e.message);if(nowy())A.ob()});return true}
addEventListener('hashchange',()=>podStart());

/* ---------- edytor planu ---------- */
/* Plan to lista klocków (ui/klocki.js) i każda zmiana zapisuje się od razu, na plakacie. Osobno zostają tylko nazwa i dzień (planSh) i lista ćwiczeń (klList).
   npl: nowy plan układany z listy, dopóki nie ma w nim ćwiczenia, nic się nie zapisuje; an: nazwa z partii, dopóki nikt jej nie zmieni. */
let npl=null;
const plId=()=>{const e=$('.pll');return e?e.dataset.id:''},klPl=()=>npl||S.routines[plId()];
const klRys=()=>{const p=$('.plb'),x=p?p.scrollLeft:0;klC=true;render();klC=false;const n=$('.plb');if(n)n.scrollLeft=x};
const klZap=x=>{SS.porzadek(x.ex);if(x.id&&S.routines[x.id])put('routines',x.id);klRys()};
const klCofnij=(txt,ids)=>{const st=ids.map(id=>[id,JSON.stringify(S.routines[id])]);return()=>toast(txt,()=>{for(const[id,j]of st){S.routines[id]=JSON.parse(j);put('routines',id)}klI=null;klRys()})}; // wołane przed zmianą, oddaje komunikat z „Cofnij”
const klNowy=n=>{for(const x of Object.values(S.routines)){const e=x.ex.find(e=>same(e.name,n));if(e)return{name:n,sets:e.sets,reps:e.reps}}return{name:n,sets:3,reps:MAIN.test(n)?'5-8':'8-12'}}; // to samo ćwiczenie w innym planie podpowiada serie i zakres
const NAZ=['Push','Pull','Leg day','Upper','Lower','Full body'];
const plNazwa=x=>{const c={g:0,p:0,n:0};for(const e of x.ex){const w=exKod(nz(e.name));if(w.includes('N'))c.n++;else if(w.includes('p'))c.p++;else if(w.includes('g'))c.g++}
  const n=c.n&&(c.g||c.p)?'Full body':c.n?'Leg day':c.g&&c.p?'Upper':c.p?'Pull':c.g?'Push':'Workout',Z=Object.values(S.routines).filter(y=>y.id!==x.id).map(y=>y.name);for(const k of['',' P',' C',' D',' E'])if(!Z.some(y=>same(y,n+k)))return n+k;return n};
const planSh=id=>{const x=S.routines[id];if(!x)return;sheet('Name and day',`<input id="rn" data-id="${esc(id)}" value="${esc(x.name)}" maxlength="60" aria-label="Plan name"><div class="chips">${NAZ.map(n=>`<button data-a="plNaz" data-id="${esc(id)}" data-n="${n}" aria-pressed="${x.name===n}">${n}</button>`).join('')}</div><h3 class="fh" style="margin-top:20px">Day of the week</h3><div class="chips dni">${[1,2,3,4,5,6,0].map(d=>`<button data-a="plDz" data-id="${esc(id)}" data-n="${d}" aria-pressed="${x.d===d}" aria-label="${WDL[d]}">${WD[d]}</button>`).join('')}<button data-a="plDz" data-id="${esc(id)}" data-n="" aria-pressed="${x.d==null}">No day</button></div><button class="btn ghost wide" style="margin-top:18px" data-a="podaj">${IC.qr}Share plan</button><div class="btns"><button class="btn sec2" data-a="delR" data-id="${esc(id)}">Delete plan</button><button class="btn" data-a="close">Done</button></div>`)};
const klOt=t=>{exE=null;exCz='';sheet(t,`<div id="klw"></div>`+exPick('Add','klWpis')+`<div class="btns sbar" id="klg"></div>`);klStan()};
const klStan=()=>{const x=klPl(),g=$('#klg');if(!g||!x)return;g.innerHTML=klZa!=null?'':`<button class="btn" data-a="klKon"${x.ex.length?'':' disabled'}>${npl?'Next':'Done'}${x.ex.length?' · '+pl(x.ex.length,'exercise','exercises','exercises'):''}</button>`;$('#klw').innerHTML=npl&&x.ex.length?`<p class="klw">${x.ex.map(e=>esc(label(e.name))).join(' · ')}</p>`:''};
let klZa=null; // numer zamienianego klocka albo null, gdy lista dokłada

/* ---------- historia z innej aplikacji ----------
   Plik CSV z Hevy, Strong albo FitNotes (core/historia.js): najpierw podsumowanie, jednostka, niepewne nazwy i plany do wzięcia, dopiero „Dodaj” coś zapisuje.
   Tego, co już jest w dzienniku, ten kod nie zmienia: dochodzą tylko nowe treningi (id od „h”) i nowe plany, a „Cofnij wczytanie” usuwa dokładnie je. */
let hs=null; // {P: wiersze, N: nazwy, lb: true, false albo null (nie wiadomo), open: rozwinięta nazwa, pl: {nazwa planu: czy brać}, all: czy lista rozwinięta}
const hsZ=()=>{const na=Object.fromEntries(hs.N.map(e=>[e.raw,e.n]));hs.W=zbuduj(hs.P,{lb:!!hs.lb,na},S.workouts);const jest=new Set(Object.values(S.routines).map(x=>nz(x.name).trim()));hs.R=plany(hs.W.nowe).filter(x=>!jest.has(nz(x.name).trim()));hs.R.forEach(x=>{hs.pl[x.name]??=!jest.size})};
const hsKeep=()=>{const y=$('#sheet').scrollTop;hsDraw();$('#sheet').scrollTop=y},hsE=k=>hs.N[+k];
async function hsPlik(we){try{const P=czytaj(we),zn=new Set([...Object.values(S.workouts).flatMap(w=>w.ex.map(e=>e.name)),...Object.values(S.routines).flatMap(x=>x.ex.map(e=>e.name))]);
    hs={P,N:nazwy(P,S.settings.imN||{},[...zn]),lb:P.jed?false:null,open:null,pl:{},all:false};hs.N.forEach(e=>{e.pyt=!e.sure});hsZ();hsShow();return true}
  catch(e){const t=e instanceof ZlyPlik?e.message:'Couldn\'t read this file.',m=$('#hsm');if(m){m.textContent=t;m.classList.add('bad')}else toast(t);return false}}
function hsShow(){sheet('History '+zA(hs.P.src),'<div id="hsb"></div>');hsDraw()}
function hsRow(e,i){const on=hs.open===i,q=e.pyt&&!e.sure&&!on,b=(n,t)=>`<button data-a="hsAlt" data-i="${i}" data-n="${esc(n)}">${esc(t)}</button>`;
  return`<div class="zpx${on?' on':''}"><button class="row" data-a="hsOpen" data-i="${i}" aria-expanded="${on}"><div>${esc(e.n)}<small>${e.n===e.raw?q?'separate in the file, similar to: '+esc(e.alt[0]):'name from the file':`„${esc(e.raw)}”${q?', check if this is it':''}`}</small></div><b class="zpn">${e.ile}×</b></button>`+
    (q?`<div class="chips zda">${e.kol?b(e.raw,'Keep separate')+b(e.alt[0],'Merge'):b(e.n,'Yes')+e.alt.map(a=>b(a,a)).join('')+b(e.raw,'Keep the file\'s name')}</div>`:'')+
    (on?`<div class="zpe"><label for="hsi">Exercise in Szlif</label><input id="hsi" data-hn="${i}" list="exl" value="${esc(e.n)}" maxlength="80" autocomplete="off"><datalist id="exl">${EXLIB.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div class="btns" style="margin-top:10px"><button class="btn sec2" data-a="hsAlt" data-i="${i}" data-n="${esc(e.raw)}">File's name</button><button class="btn" data-a="hsOpen" data-i="${i}">Done</button></div></div>`:'')+`</div>`}
function hsDraw(){const box=$('#hsb');if(!box)return;const{P,N,W,R}=hs,n=W.nowe.length,rok=k=>dshort(k)+' '+k.slice(0,4);
  if(!n){box.innerHTML=`<div class="card"><div class="empty">All workouts from this file are already in your log (${W.jest}). Nothing gets added and nothing changes.</div></div><button class="btn wide" style="margin-top:14px" data-a="close">Done</button>`;return}
  const pyt=N.map((e,i)=>[e,i]).filter(([e])=>e.pyt),resz=N.map((e,i)=>[e,i]).filter(([e])=>!e.pyt),wl=resz.filter(([e])=>e.n===e.raw&&!EXLIB.includes(e.n)).length;
  const uw=[P.rozg?`Warm-ups (${pl(P.rozg,'set','sets','sets')}) stay in the file, so they don't distort your goals.`:'',W.jest?`Already in your log: ${pl(W.jest,'workout','workouts','workouts')}, no duplicates.`:'',P.pom?`Skipped rows that can't be read: ${P.pom}.`:''].filter(Boolean);
  let q='';if(!P.jed){const m=P.W.reduce((a,x)=>x.w>a.w?x:a,P.W[0]),nm=(N.find(e=>e.raw===m.raw)||{n:m.raw}).n,ch=(v,t,x)=>`<button class="row" data-a="hsLb" data-v="${v}" aria-pressed="${hs.lb===!!v}"><div>${t}<small>${esc(nm)}: ${x}</small></div>${hs.lb===!!v?IC.ok:''}</button>`;
    q=`<h3 class="fh">What unit are the weights in?</h3><p class="cap" style="padding:0 0 8px">This file doesn't say if these are kilograms or pounds. Which one looks right?</p><div class="card hsq">${ch(0,'Kilograms',kg(m.w)+'\u00a0kg')}${ch(1,'Pounds',kg(m.w)+'\u00a0lb, which is '+kg(Math.round(m.w*.90718474)/2)+'\u00a0kg')}</div>`}
  box.innerHTML=`<div class="card"><div class="stat s3"><div><b class="num">${n}</b><span>${pl(n,'workout','workouts','workouts').replace(/^\d+ /,'')}</span></div><div><b class="num">${W.serie}</b><span>${pl(W.serie,'set','sets','sets').replace(/^\d+ /,'')}</span></div><div><b class="num">${N.length}</b><span>${pl(N.length,'exercise','exercises','exercises').replace(/^\d+ /,'')}</span></div></div><p class="cap">${rok(W.od)===rok(W.do)?rok(W.od):`From ${rok(W.od)} to ${rok(W.do)}, ${okres(W.od,W.do)}`}.${uw.length?' '+uw.join(' '):''}</p></div>${q}`+
    (pyt.length?`<h3 class="fh">Check ${pl(pyt.length,'name','names','names')}</h3><div class="card">${pyt.map(([e,i])=>hsRow(e,i)).join('')}</div>`:'')+
    (resz.length?`<details class="chg" id="hsd"${hs.all?' open':''}><summary>${pyt.length?'Other exercises':'Exercises from the file'} (${resz.length})</summary><p class="cap" style="padding:0 0 8px">With names from Szlif's list.${wl?` Under the file's name: ${wl}.`:''} Tap one to change it.</p><div class="card">${resz.map(([e,i])=>hsRow(e,i)).join('')}</div></details>`:'')+
    (R.length?`<h3 class="fh">Turn these into plans?</h3><p class="cap" style="padding:0 0 8px">Workouts repeated in the last 8 weeks of the file.</p><div class="card">${R.map((x,i)=>`<button class="row hsp" data-a="hsPl" data-i="${i}" aria-pressed="${!!hs.pl[x.name]}"><div>${esc(x.name)}<small>${x.d!=null?WD[x.d]+' · ':''}${esc(x.ex.map(e=>e.name).join(', '))}</small></div><i>${hs.pl[x.name]?IC.ok:''}</i></button>`).join('')}</div>`:'')+
    `<div class="btns sbar"><button class="btn" data-a="hsSave">Add ${pl(n,'workout','workouts','workouts')}</button></div>`;
  const d=$('#hsd');if(d)d.addEventListener('toggle',()=>{if(hs)hs.all=d.open})}
function hsCele(){ // najbliższy trening z planu, w którym jest coś z historii, a bez planów ostatni trening z pliku: od razu z policzonymi celami
  const t=new Date().getDay(),wk=x=>x.d==null?8:(x.d-t+7)%7,ma=e=>{const g=range(e.reps);return g.hi>0?nextT(e.name,g.lo,g.hi):null};
  for(const x of Object.values(S.routines).sort((a,b)=>wk(a)-wk(b)||(a.o||0)-(b.o||0))){const L=x.ex.map(e=>({n:e.name,t:ma(e)})).filter(e=>e.t);if(L.length)return{name:x.name+(x.d!=null?', '+WDL[x.d]:''),L}}
  const w=wsorted().find(w=>w.end&&!w.kind);if(!w)return null;return{name:w.name,L:w.ex.map(e=>{const x=work(e);return x&&{n:e.name,t:ma({name:e.name,reps:zakres(x.r)})}}).filter(e=>e&&e.t)}}
function hsPo(b){const c=hsCele(),n=b.w.length,pr=c&&c.L.some(e=>e.t.why==='przerwa');hsUn=b;
  sheet('Your history is in Szlif',`<div class="card"><div class="row"><div>Added ${pl(n,'workout','workouts','workouts')}${b.r.length?` and ${pl(b.r.length,'plan','plans','plans')}`:''}<small>Your earlier entries haven't changed.</small></div></div></div>`+
    (c&&c.L.length?`<h3 class="fh">Goals: ${esc(c.name)}</h3><div class="card">${c.L.map(e=>`<div class="row"><div>${esc(e.n)}<small>last time ${dshort(e.t.L.date)}: ${tg(e.n,e.t.L.w,e.t.L.r)}</small></div><b class="zpn">${tgo(e.n,e.t)}</b></div>`).join('')}</div><p class="cap" style="padding-left:0">${pr?'After a break of more than 6 weeks, goals start lighter. ':''}Based on your history.</p>`:'')+
    `<button class="btn wide" style="margin-top:14px" data-a="close">Done</button><button class="btn ghost wide" data-a="hsUndo">Undo import</button>`)}
let hsUn=null;const zA=x=>'from '+x; // „z Hevy”, ale „ze Strong”

/* ---------- Sędzia, próbna wersja ----------
   Telefon stoi, aparat patrzy, core/sedzia.js liczy pełne powtórzenia, a wynik wpada w serię tak, jakby ktoś ją odhaczył (A.tick), razem z przerwą.
   Domyślnie schowany: włącza go „Pokaż” w „Co nowego” (settings.sedz), a wtedy stoi w menu ⋯ przy ćwiczeniach, które umie ocenić (sedzR). Sam mówi za pierwszym razem, co robi z obrazem i ile pobierze.
   Ćwiczenie poznaje sam, ale tylko spośród tych z dzisiejszego treningu, z pierwszeństwem dla tego, przy którym ktoś go otworzył. Serię bez ciężaru zostawia do odhaczenia.
   Po powrocie „Cofnij” zdejmuje wszystko, co wpisał. */
let sedzCz=0;
function sedzOtw(ei){const w0=active(),e0=w0&&w0.ex[ei];if(sedzCz||$('#sdz')||!w0)return;sedzCz=1;
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume();speechSynthesis.speak(new SpeechSynthesisUtterance(' '))}catch(e){} // dźwięk i głos trzeba włączyć od razu przy stuknięciu
  const byl=new Map,p0=[restEnd,restLen];let ost=null; // byl: seria → powtórzenia sprzed Sędziego
  const gdzie=r=>{const w=active(),c=w&&curS(w),i=w?[w.ex.indexOf(e0),c?c[0]:-1,...w.ex.keys()].find(i=>i>=0&&sedzR(w.ex[i].name)===r&&w.ex[i].sets.some(s=>!s.done&&!byl.has(s))):undefined;return i===undefined?null:{i,e:w.ex[i],n:w.ex[i].sets.findIndex(s=>!s.done&&!byl.has(s))}};
  const kgs=s=>num(s.w)>0?kg(num(s.w))+'\u00a0kg':'',opis=g=>{if(!g)return'';const s=g.e.sets[g.n];return[g.e.name,`set ${g.n+1} of ${g.e.sets.length}`,kgs(s),num(s.r)?`target ${s.r}`:''].filter(Boolean).join(' · ')};
  const tekst=()=>{const{g,s,bez,n}=ost,co=`${g.e.name}: ${kgs(s)?kgs(s)+'\u00a0×\u00a0':''}${n}`;return!n?'Nothing logged.':bez?`${co}. The weight is missing: add it later and tick the set.`:`${co}. Logged, set ${g.n+1} of ${g.e.sets.length}.`};
  import('./sedzia.js?v=1.47.0').then(m=>{sedzCz=0;m.sedzia({ac:actx,znam:lsGet('fit.sedz')==='1',naStart(){lsSet('fit.sedz','1')},
    ruchy:[...new Set(w0.ex.map(e=>sedzR(e.name)).filter(Boolean))],celDla:r=>opis(gdzie(r)),teraz(){const w=active(),c=w&&curS(w),e=w&&w.ex.includes(e0)&&e0.sets.some(s=>!s.done)?e0:c&&w.ex[c[0]];return e?sedzR(e.name):null},
    naSerie(n,k){ost=null;const g=gdzie(k.ruch);if(!g)return{tekst:'All sets of this exercise are already done, so nothing is logged.'};
      const s=g.e.sets[g.n],r0=s.r,bez=noKg(g.e.name,s.w);s.r=String(n);
      if(bez){put('workouts',active().id);render()}else{g.e.okw=num(s.w);render();A.tick({e:String(g.i),s:String(g.n)});if(!s.done){s.r=r0;render();return{tekst:'This set couldn\'t be logged. Fix it in the workout.'}}}
      byl.set(s,r0);ost={g,s,bez,n,r0};const d=gdzie(k.ruch),c=curS(active());
      return{tekst:tekst(),wpisane:!bez,przerwa:restFor(g.e.name),nast:d?`Next: ${opis(d)}. Just start.`:c&&!active().ex[c[0]].sets[c[1]].done&&active().ex[c[0]]!==g.e?`Next up: ${active().ex[c[0]].name}.`:'That was the last set.'}},
    naZmiane(n){const w=active();if(!ost||!w)return;const{s,bez,r0}=ost;ost.n=n;s.r=n?String(n):r0;if(!bez){s.done=n>0;if(n)s.t??=Date.now();else{delete s.t;selS={x:ost.g.e,s:ost.g.n}}}n?byl.set(s,r0):byl.delete(s);put('workouts',w.id);render();return{tekst:tekst()}},
    naKoniec(){render();nxShow();if(byl.size)toast(`Ref: ${pl(byl.size,'set logged','sets logged','sets logged')}`,()=>{const w=active();if(!w)return;byl.forEach((r,s)=>{s.done=false;delete s.t;s.r=r});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})}})})
    .catch(()=>{sedzCz=0;toast('Couldn\'t load the Ref')})}

/* ---------- akcje ---------- */
/* ---------- Ustawienia w trzech sekcjach ----------
   Dieta (cele, cel ze wzoru, promocje, makro ze zdjęcia), Dane (zapis, kopia, usuwanie),
   O aplikacji (polityka prywatności, kontakt, zdrowie, źródła i licencje, wersja). Każda sekcja ma Wróć do menu. */
const dietTxt=g=>g.kcal>0?`${g.kcal} kcal · P ${g.p} · F ${g.f} · C ${g.c}`:'No calorie goal'+(g.p>0?` · protein ${g.p} g`:''); // podpis Diety w menu Ustawień
const hm=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')},ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let prvL=[];const prvAt=x=>dshort(ymd(x.at))+', '+hm(x.at),prvTxt=x=>(x.ver?'version '+x.ver+' · ':'')+pl(Object.values(x.o.days||{}).filter(d=>d&&(d.items&&d.items.length||d.weight)).length,'day','days','days')+' with entries, '+pl(Object.values(x.o.workouts||{}).filter(w=>w&&w.end).length,'workout','workouts','workouts');
// Prywatna strona na uwagi: adres leży tylko w tym telefonie (fit.uwagi), poza kopią danych. Dopisek po # mówi stronie, z jakiej wersji i zakładki jest uwaga.
const uwOk=v=>/^https:\/\/claude\.ai\/[\w/-]+$/.test(v),uwAdr=()=>{const v=lsGet('fit.uwagi')||'';return uwOk(v)?v:''};
const uwRow=()=>uwAdr()?`<a class="row uwr" style="color:inherit;text-decoration:none" href="${esc(uwAdr()+'#szlif-'+VER.replace(/\./g,'-')+'-'+tab)}" target="_blank" rel="noopener"><div>Send feedback<small>What's broken or annoying</small></div>${IC.go}</a>`:'';
const SET={
  uwagi(){sheet('Feedback page',`<label for="uwadr">Page address</label><input id="uwadr" type="url" inputmode="url" autocomplete="off" placeholder="https://claude.ai/…" value="${esc(uwAdr())}"><p class="cap" style="padding:6px 0 0">For people who have their own feedback page in Claude. The address stays on this phone, and “Send feedback” will appear in Settings.</p><button class="btn wide" data-a="uwZap">Save</button>`,'','zaaw')},
  dieta(){const g=S.settings,pr=g.prof;
    sheet('Diet',`<div class="card"><button class="row" data-a="setGoal" data-s="1"><div>Calorie goal<small>${g.kcal>0?`${g.kcal} kcal a day${g.p>0?` · protein ${g.p} g`:''}`:'No goal'}</small></div>${IC.go}</button></div>${pr&&pr.preg?`<p class="cap" style="padding:8px 0 0">${TXT.ciaza}</p>`:''}
`,'','')},
  dane(){const nd=Object.values(S.days).filter(d=>d.items.length||d.weight).length,nw=Object.values(S.workouts).filter(w=>w.end).length;
    sheet('Data',`<div class="card nag"><b>Backup</b><p class="cap" style="padding:4px 0 0">${store.ok?'':'Warning: saving on this device isn\'t working right now. Make a backup file. '}${S.backupAt?'Last: '+ago(S.backupAt):'Not made yet'}. On this phone: ${pl(nd,'day','days','days')} logged and ${pl(nw,'workout','workouts','workouts')}. Removing the icon deletes your entries.</p><div class="btns"><button class="btn sec2" data-a="backup">Back up</button><button class="btn sec2" data-a="imp">Load backup</button></div></div><div class="card" style="margin-top:12px"><button class="row" data-a="hsNew"><div>History from another app<small>Workouts from Hevy, Strong or FitNotes</small></div>${IC.go}</button>${[...new Set(Object.values(S.workouts).map(w=>w.imp).filter(x=>typeof x==='string'))].map(x=>`<div class="row"><div>Imported ${esc(zA(x))}<small>${pl(Object.values(S.workouts).filter(w=>w.imp===x).length,'workout','workouts','workouts')}</small></div><button class="btn sec2" data-a="hsDel" data-n="${esc(x)}">Delete</button></div>`).join('')}</div><div id="prv"></div><button class="btn ghost wide" style="margin-top:12px" data-a="wipeAsk">Delete all data</button>`,'','');
    beforeUpdate().then(L=>{const el=$('#prv');prvL=L;if(!el||!L.length)return; // kopie, które aplikacja odkłada sama przed aktualizacją
      el.innerHTML=`<div class="card nag" style="margin-top:12px"><b>Before updates</b><p class="cap" style="padding:4px 0 0">The last three backups Szlif made on its own.</p>${L.map((x,i)=>`<div class="row"><div>${esc(prvAt(x))}<small>${esc(prvTxt(x))}</small></div><button class="btn sec2" data-a="prvAsk" data-i="${i}">Restore</button></div>`).join('')}</div>`})},
  // rzeczy, które ustawia się raz i tylko z czymś własnym; w ślepej próbie nikt nie wiedział, czym są, więc stoją osobno
  zaaw(){sheet('Advanced',`<div class="card">${NATIVE?'':`<button class="row" data-a="aiOn"><div>Macros from a photo<small>${aiCfg().key?'API key saved':'With your own Anthropic API key'}</small></div>${IC.go}</button>`}<button class="row" data-a="settings" data-s="uwagi"><div>Feedback page<small>${uwAdr()?'Connected':'Not connected'}</small></div>${IC.go}</button></div>`,'','info')},
  info(){const em=INFO.email,mail=/^[^\s@\[]+@[^\s@]+$/.test(em);
    sheet('About',`<div class="card nag" id="verc" style="margin-bottom:12px">${verCard()}</div><div class="card"><button class="row" data-a="privacy"><div>Privacy policy (in Polish)</div>${IC.go}</button><button class="row" data-a="ob" data-demo="1"><div>Welcome screen</div>${IC.go}</button><button class="row" data-a="settings" data-s="zaaw"><div>Advanced</div>${IC.go}</button><button class="row" data-a="lang"><div>Wersja polska</div>${IC.go}</button><div class="row"><div>Contact<small>${mail?`<a href="mailto:${esc(em)}">${esc(em)}</a>`:esc(em)} · the app is provided by ${esc(INFO.wydawca)}</small></div></div></div>
<div class="card nag" style="margin-top:12px"><b>Health</b><p class="cap" style="padding:4px 0 0">${ZDR.join(' ')}</p></div><div class="card nag" style="margin-top:12px"><b>Data sources and licenses</b><p class="cap" style="padding:4px 0 0">Food database: <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, license <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>. The data is entered by users, so it may contain mistakes: compare it with the label.</p><p class="cap" style="padding:6px 0 0">Basic foods and household portions (piece, tablespoon, 250 ml cup): tables from <a href="https://fdc.nal.usda.gov" target="_blank" rel="noopener">USDA FoodData Central</a>, public domain (CC0), with names prepared for this app. These are average values, a specific product may differ.</p><button class="btn ghost wide" data-a="lic">License texts</button></div>`,'','');if(Date.now()-up.at>6e4)upCheck(true)}};
// polityka prywatności z pliku polityka.html (ta sama strona służy jako adres dla App Store)
async function privacyHtml(){const res=await fetch('../polityka.html',{cache:'no-cache'}).catch(()=>caches.match('../polityka.html'));if(!res||!res.ok)throw new Error('none');
  const m=new DOMParser().parseFromString(await res.text(),'text/html').querySelector('main');if(!m)throw new Error('none');
  m.querySelectorAll('script,style,iframe,object,embed').forEach(e=>e.remove());m.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});return m.innerHTML}

/* ---------- ekran powitalny i cel kalorii ----------
   Nowa osoba (bez wpisów, treningów i planów) przy pierwszym uruchomieniu wybiera tylko, od czego zacząć (A.ob). Cel jest osobno, pod „Policz cel kalorii” (A.cel):
   trzy stuknięcia i waga palcem, a gdy są już własne wpisy, liczy się głównie z nich (zwyczaj i zTygodnia w core/cele.js).
   Profil: S.settings.prof = {goal, sex, by, h, act, tr, preg, k, at, next, pocz}; h tylko, gdy znany, pocz: szersze pasmo na pierwsze 14 dni. */
const isNew=()=>!Object.keys(S.workouts).length&&!Object.keys(S.routines).length&&!Object.values(S.days).some(d=>d.items&&d.items.length||d.weight);
const OBG=[['red','Lose fat'],['utrz','Maintain'],['muscle gain','Gain']];
const SEXL=[['K','Woman'],['M','Man'],['X','Average of both']];
const lastW=()=>{const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();return k?S.days[k].weight:0};
// waga ciała inna o ponad 10% od ostatniej z wcześniejszego dnia: ta ostatnia waga, a gdy nie ma o co pytać, 0
const oddBw=v=>{const k=Object.keys(S.days).filter(k=>k<today()&&S.days[k].weight>0).sort().pop(),l=k?S.days[k].weight:0;return v>0&&l&&Math.abs(v-l)>l*.1?l:0};
const askBw=(v,l)=>sheet('Really '+d1(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">Your last weight was ${d1(l)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="wagaA" data-v="${v}">Fix it</button><button class="btn" data-a="saveW" data-ok="${v}">Yes, save</button></div>`);
const askW=(e,d,v,mx)=>sheet('Really '+kg(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">${esc(e.name)}: your most so far was ${BWX.test(e.name)?'+':''}${kg(mx)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="tickNo" data-e="${d.e}" data-s="${d.s}">Fix it</button><button class="btn" data-a="tickOk" data-e="${d.e}" data-s="${d.s}"${d.all?' data-all="1"':''}>Yes, save</button></div>`);
let ob=null; // klucze bez polskich słów, bo tools/en.js je przetłumaczy; arkusz celu: {goal, sex, age, by, w, h, act, tr, k, preg, z, own}; z: zwyczaj z własnych wpisów, own: liczba kcal wpisana ręcznie
const trN=()=>{const W=Object.values(S.workouts).filter(w=>w.end&&w.date>shift(today(),-28)).length;return Math.min(6,Math.max(Object.values(S.routines).filter(x=>x.d!=null).length,r(W/4)))}; // treningi w tygodniu: z planu albo z ostatnich 4 tygodni
const zDni=(n,od='')=>zwyczaj([...Array(n)].map((_,i)=>shift(today(),-1-i)).filter(k=>k>=od&&!day(k).stol).map(k=>tot(day(k).items).kcal)); // dni ze „Stołu” są szacowane, więc nie mówią, ile ktoś zwykle je
const oWzr=()=>ob.goal==='red'&&ob.sex&&ob.w>0&&ob.w<WZOD[ob.sex]; // bez wzrostu nie wiadomo, czy to nie niedowaga
function calcRead(){const v=id=>{const e=$('#'+id);return e?num(e.value):0};ob.w=r1(v('obw'));ob.h=oWzr()?r(v('obh')):ob.h0||r(v('obh'))}
const obBrak=()=>[!ob.goal&&'goal (e.g. lose fat)',!ob.sex&&'sex',!ob.age&&'age',!(ob.w>=30&&ob.w<=400)&&'weight',oWzr()&&!(ob.h>=100&&ob.h<=250)&&'height'].filter(Boolean);
function obBy(){const y=new Date().getFullYear(),a=y-(ob.by||0);return ob.by&&wiekOf(a)===ob.age&&!(ob.age==='18'&&a<19)?ob.by:y-WIEK.find(x=>x[0]===ob.age)[2]} // znany rok urodzenia zostaje, dopóki pasuje do przedziału
function calcRes(){const z=ob.z;if(ob.age==='17')return{blocked:'ponizej18'};if(ob.preg&&ob.sex!=='M')return{blocked:'ciaza'};if(obBrak().length)return{blocked:'brakprofilu'};
  const wz=ob.h>=100&&ob.h<=250,P=fromProf({goal:ob.goal,sex:ob.sex,by:obBy(),h:wz?ob.h:0,act:ob.act,tr:ob.tr,k:z?1:ob.k},ob.w,new Date().getFullYear()),o=plan(P),e=z&&zTygodnia(o.est,z),k=e?+(e/o.tdeeF).toFixed(3):P.k,x=e?plan({...P,k}):o;
  return{...x,k,wl:!!e,notes:x.notes.filter(n=>wz||!n.startsWith('bmi'))}}
function calcUpd(){calcRead();const o=calcRes(),bl=o.blocked,nie=bl==='ponizej18'||bl==='ciaza',z=ob.z,b=obBrak();if(!$('#obt'))return;
  $('#obhb').hidden=!oWzr();for(const id of['obw','obh'])$('#'+id).placeholder=nbStart(id); // na szaro zwykła waga i wzrost, od nich rusza palec
  $('#obk').hidden=!!bl&&!ob.own;$('#obs').hidden=!bl||nie||!!ob.own;$('#obz').textContent=nie?'Save without a goal':'Save';if(!ob.own)$('#sk').value=bl?'':o.kcal;
  const pas=bl||ob.own||o.wl||o.k!==1?0:bandPocz(o.kcal,o.floor),bia=bl?'':` Protein ${o.p[0]}–${o.p[1]} g.`,L=nie?[bl==='ciaza'?TXT.ciaza:TXT.ponizej18]:ob.own?['Your own number.']:bl?[]:
    [(!pas||!z||!z.ile?'':z.dosc?`You average ${r(z.sr/10)*10} kcal. That is too low for a goal, so we use the formula. `:`Not enough entries to base a goal on: ${z.ile} of 7 full days. `)+(o.wl?`From your diary: ${r(z.sr/10)*10} kcal a day on average.`:pas?`To start with, anywhere from ${pas[0]} to ${pas[1]} is good.`:'Based on your weight and entries.')+bia,...o.notes.map(n=>NOTE[n])];
  if(!nie&&(!bl||ob.own)){if(ob.goal==='red')L.push(TXT.red);L.push(TXT.dla)}$('#obt').innerHTML=L.map(x=>`<p class="cap">${x}</p>`).join('')}
// Liczby bez klawiatury (1.21.0, przegląd pól z 21 gru): duża liczba, którą można stuknąć i wpisać, − i + (przytrzymanie przyspiesza), suwak przy liczeniu celu
const NB={kk:{st:50,min:10,max:5000,snap:1},obh:{st:1,min:100,max:250},obw:{st:.5,min:30,max:400,dec:1,snap:1},wt:{st:.1,min:20,max:400,dec:1},sk:{st:50,min:0,max:9950,snap:1},sp:{st:5,min:0,max:995,snap:1},
 pod:{st:10,min:10,max:300,snap:1},g:{st:gst,min:1,max:5000,snap:1,dec:1},eg:{st:gst,min:1,max:5000,snap:1,dec:1},ek:{st:1,min:0,max:LIM.k100},ef:{st:.1,min:0,max:100,dec:1},ec:{st:.1,min:0,max:100,dec:1},ep:{st:.1,min:0,max:100,dec:1},cmin:{st:5,min:5,max:600,snap:1},cdist:{get st(){return ctype==='Swimming'?50:.5},get dec(){return ctype!=='Swimming'},min:0,get max(){return ctype==='Swimming'?30000:500},snap:1}};
const nbSt=(c,v)=>typeof c.st==='function'?c.st(v):c.st;
const DEFW={K:65,M:80,X:72},MAC0={sk:2000,sp:100};
const nbFmt=(id,v)=>id==='g'||id==='eg'?gf(v):NB[id].dec?d1(v):String(r(v));
const nbStart=id=>id==='wt'?lastW()||75:id==='obh'?SRWZ[ob&&ob.sex||'X']:id==='obw'?lastW()||DEFW[ob&&ob.sex||'X']:id==='g'?pick.f.g||100:id==='pod'?100:id==='cmin'?45:id==='cdist'?cLast()||(ctype==='Swimming'?1000:5):MAC0[id]||0; // start, gdy pole jest puste
const nbx=(id,v,lab,unit,w,ph)=>`<div class="nb"><button class="ib" data-a="nstep" data-t="${id}" data-n="-1" data-rep="1" aria-label="${lab}: less">${IC.mi}</button><span class="nbv" style="--w:${w}ch"><input id="${id}" inputmode="${NB[id].dec?'decimal':'numeric'}" autocomplete="off" value="${esc(v)}"${ph?` placeholder="${ph}"`:''}${id==='wt'?' aria-label="Weight today in kg"':id==='sk'?' aria-label="Goal in kcal a day"':id==='pod'?' aria-label="My portion in percent"':''}><i>${unit}</i>${pasN('nb',`data-t="${id}" data-l="${lab}" data-u="${unit}"`)}</span><button class="ib" data-a="nstep" data-t="${id}" data-n="1" data-rep="1" aria-label="${lab}: more">${IC.plus}</button></div>`;
// pod liczbą w „Cel kalorii”: przedział, który widać na Diecie, i ostrzeżenie przy bardzo niskim celu
function celMT(){const t=$('#zpt');if(!t)return;const g=S.settings,k=r(num($('#sk').value)),ten=k===g.kcal,na=ten&&celStan().band,[a,b]=na||ten&&g.band||bandOf(k),pr=g.pr&&r(num($('#sp').value))===g.p?g.pr:0;
  t.innerHTML=k>=800?`<p class="cap">${k<1200?KLOW:(na?`To start with, anywhere from ${a} to ${b} is good.`:`On target from ${a} to ${b} kcal.`)+(pr?` Protein ${pr[0]}–${pr[1]} g.`:'')}</p>`:''}
function nbSync(el){const id=el.id;if(id==='sk'||id==='sp')celMT();if(id==='g')pv();if(id==='pod')podPv();if(id==='eg'||ETY.some(q=>q[0]===id))etyUpd(id);if(id==='cdist')document.querySelectorAll('[data-a=cdSet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===num(el.value))));
  if(ob&&(id==='obw'||id==='obh'))calcUpd();if(ob&&id==='sk'){ob.own=num(el.value)>0;calcUpd()}}
const pasH=()=>lsGet('fit.zpr')||lsGet('fit.pas')==='9'?'':'<p class="cap zpr">Slide the number sideways, or tap and type.</p>',pasZn=()=>{lsSet('fit.zpr','1');document.querySelectorAll('.zpr').forEach(e=>e.remove())}; // jedno zdanie do pierwszego użycia (fit.pas 9: ktoś już przesunął liczbę gdzie indziej, ui/pas.js)
// basen i cardio: minuty i dystans palcem w bok albo − i +, pod spodem ostatni dystans i typowe
const cLast=()=>{const w=cardios().filter(w=>w.name===ctype&&w.m>0).sort((a,b)=>b.start-a.start)[0];return w?ctype==='Swimming'?r(w.m):r1(w.m/1000):0};
const cBody=()=>{const b=ctype==='Swimming',u=b?'m':'km',n=b?'Meters':'Kilometers',l=cLast();
  return`<div class="mr" style="margin-top:12px"><div class="mrr"><label for="cmin">Minutes</label>${nbx('cmin',cPrev(ctype),'Minutes','min',3.4)}</div><div class="mrr"><label for="cdist" id="cdl">${n}</label>${nbx('cdist','',n,u,4.4,'none')}</div></div><div class="chips">${[...new Set([l,...(b?[500,1000,1500,2000]:[3,5,10])])].filter(Boolean).map(x=>`<button data-a="cdSet" data-v="${x}" aria-pressed="false">${x===l?'recent ':''}${nbFmt('cdist',x)}\u00a0${u}</button>`).join('')}</div>`};
// przerwy w Ustawieniach: te same wartości co przy jednym ćwiczeniu
/* wybór ćwiczenia (dodaj, zamień): przy zamianie najpierw to, co na tę samą partię było już robione (cel policzy się z historii), potem podobne z biblioteki,
   dalej reszta historii i biblioteki; po literach zawęża, a słowa jak „biceps”, „ława” czy „RDL” też działają. Numer pierwszego pasującego wiersza to partia */
const EXW=[[/^(?!uginanie|wioslow).*(lawce|lawk|skosie$)/,'bench chest','Kg'],[/^(?!odwrotne).*rozpietki|pompki|krzyzow/,'chest dips','Kg'],[/zolniersk|hantli siedzac|arnold|landmine/,'shoulders delts','Bg'],[/wznosy/,'shoulders delts','Bg'],[/face pull|odwrotne/,'rear delts shoulders','Bp'],[/prostowanie ramion|francusk|poreczach/,'triceps dips','Rg'],[/uginanie (ramion|mlot|hantli|na modl)/,'biceps','Rp'],[/wioslow|podciag|sciagan|narciarz/,'back lats','Pp'],[/martwy|hip thrust/,'legs glutes hamstrings rdl','N'],[/plank|allahy|unoszenie nog/,'abs core','Z'],[/przysiad|suwnic|(prostowanie|uginanie) nog/,'legs quads squats','N'],[/palce/,'legs calves','N']];
const exG=n=>EXW.findIndex(([re])=>re.test(nz(plEx(n))));
let exE=null; // zamieniane ćwiczenie albo null przy dodawaniu
const exW=k=>EXW.filter(([re])=>re.test(nz(plEx(k)))),exSl=k=>exW(k).map(x=>x[1]).join(' '),exKod=k=>exW(k).map(x=>x[2]).join(''); // słowa do szukania i kod partii: K klatka, P plecy, N nogi, B barki, R ręce, Z brzuch; g i p to pchanie i ciągnięcie
const CZ=[['','All'],['K','Chest'],['P','Back'],['N','Leg day'],['P','Shoulders'],['R','Arms'],['Z','Core']];let exCz=''; // partia wybrana nad listą
let exDo='';const exList=()=>{const ew=exDo==='ewWpis',w=ew?PT.E:active()||{id:'',ex:(klPl()||{ex:[]}).ex},cz=exCz,q=nz(($('#xn')||{}).value).trim().split(/\s+/).filter(Boolean),m=new Map,put1=(n,t)=>{const k=nz(n);if(!m.has(k))m.set(k,{n,t})};
  const H=Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name));
  if(exE&&!q.length&&!cz){const al=alts(exE.name),g=exG(exE.name),pod=n=>al.some(a=>same(a,n));H.filter(n=>pod(n)||g>=0&&exG(n)===g).forEach(n=>put1(n,pod(n)?'similar':'same muscle group'));al.forEach(n=>put1(n,'similar'))}
  [...H,...EXLIB].forEach(n=>put1(n));
  const on=new Set(w.ex.map(e=>nz(e.name))),L=[...m.entries()].filter(([k])=>!on.has(k)&&(!cz||exKod(k).includes(cz))&&q.every(z=>(' '+k.replace(/[()]/g,' ')+' '+exSl(k)).includes(' '+z))).map(x=>x[1]).slice(0,q.length?12:cz?30:16);
  return L.length?`<div class="card">${L.map(({n,t})=>{const l=lastSets(n,w.id),b=l&&l.reduce((a,x)=>num(x.w)>num(a.w)||num(x.w)===num(a.w)&&num(x.r)>num(a.r)?x:a);return`<button class="row" data-a="${ew?'ewWez':exDo==='ssWpis'?'ssWez':active()?'exQuick':'klPick'}" data-n="${esc(n)}"${exE&&active()?` data-e="${w.ex.indexOf(exE)}"`:''}><div>${esc(n)}${t||b?`<small>${[t,b?'recent '+tg(n,num(b.w),esc(b.r)):''].filter(Boolean).join(' · ')}</small>`:''}</div>${IC.go}</button>`}).join('')}</div>`
    :`<p class="cap" style="padding-left:0">It's not on the list. Type the full name and tap the button below.</p>`};
const exCzH=()=>`<div class="czs" id="xcz">${CZ.map(([k,t])=>`<button data-a="exCzS" data-k="${k}" aria-pressed="${exCz===k}">${t}</button>`).join('')}</div>`;
const exCzU=k=>{exCz=k;const s=$('#xcz'),x=s.scrollLeft;s.outerHTML=exCzH();$('#xcz').scrollLeft=k?x:0};
/* Pole do mówienia rośnie razem z tekstem, a zaczyna od dwóch wierszy, bo przy otwartej klawiaturze lista pod nim ma na iPhonie jakieś 250 px. Nowe Safari robi to samo (field-sizing). */
const rosnie=t=>{if(CSS.supports('field-sizing','content'))return;t.style.height='0';t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
const exPick=(b,d)=>(exDo=d,`${exCzH()}<input id="xn" placeholder="Search or type your own" aria-label="Exercise name" autocomplete="off" autocorrect="off" enterkeyhint="done"><div id="xl" style="margin-top:12px">${exList()}</div><button class="btn wide" style="margin-top:12px" id="xb" hidden data-a="${d}"${exE&&active()?` data-e="${active().ex.indexOf(exE)}"`:''}>${b}</button>`);
let ssE=null;const ssL=()=>((ssE!=null?active():klPl())||{}).ex,ssI=()=>ssE??klI; // superseria: numer ćwiczenia w treningu albo null, gdy chodzi o klocek planu
const ssZap=(f,t)=>{if(ssE!=null){const w=active(),b=JSON.stringify(w.ex),x=w.ex[ssE],i=x.sets.findIndex(s=>!s.done);f();selS=i<0?null:{x,s:i};put('workouts',w.id);close();render();nxShow();return toast(t,()=>{const x=active();if(!x||x.id!==w.id)return;x.ex=JSON.parse(b);selS=null;put('workouts',x.id);render()})}
  const x=klPl(),e=x.ex[klI],c=klCofnij(t,[x.id]);f();klI=x.ex.indexOf(e);close();klZap(x);c()};
const ewZm=i=>{const s=PT.wpisz(i.dataset.ew,i.value.trim().replace(',','.')),r=i.closest('.set');if(s&&r){r.classList.toggle('done',!!s.done);r.querySelector('.ok').setAttribute('aria-pressed',!!s.done)}}; // liczby w „Popraw serie”
const wBox=(tw,lw)=>`<div class="wst">${nbx('wt',tw?d1(tw):lw?d1(lw):'','Weight today','kg',4.4,'kg')}<p class="cap" style="text-align:center;padding:4px 0 10px">${tw?'Today\'s is already saved.':lw?'Last weight':''}</p><button class="btn wide" data-a="saveW">Save weight</button></div>`;
const chip=(k,v,t)=>`<button data-a="obSet" data-k="${k}" data-v="${v}" aria-pressed="${String(ob[k])===String(v)}">${t}</button>`;
const A={
  skan(d){const k=d&&d.k||(parItem||swapItem?'kod':lsGet('fit.skan')||'kod');if(k==='kod')return A.scan();
    if(k==='etykieta'){newCode='';newName='';return sheet('Scan',skanTab(k)+etyIn('Take a photo of the label')+etyGal()+`<p class="cap" style="padding-left:0">${lsGet('fit.ocr')?'Reading the photo was interrupted last time. If it happens again, type the numbers in. ':''}${etyRada} The photo stays on your phone.<span id="prm"></span></p><button class="btn sec2 wide" data-a="newFood" data-k="1">Type it in</button>`),pobranie()}
    A.scan()},
  parFoto(){przygotuj().catch(()=>{})}, // czytnik rusza od razu, zanim zdjęcie będzie gotowe
  kupAll(){kupAll=1;flist()},
  kupDel(){const k=kid(pick.f.name),x=S.bought[k];if(!x)return;S.bought[k]={...x,off:1};put('bought',k);A.add({m:addMeal});toast('Removed from bought: '+x.name,()=>{S.bought[k]=x;put('bought',k);if($('#fl'))flist()})},
  dkSel(d){if(d.k==='waga'&&!lastW()){dkS=d.k;render();return A.wagaA()}const m=/^m/.test(d.k)?+d.k[1]:-1;if(m>=0&&!(ileM(m)?'':karta(cur,m))){dkS=d.k;dkI=ileM(m);render();return A.add({m})} // bez propozycji zakładka miałaby tylko „+”, więc od razu otwiera „Dodaj”
    dkS=d.k;dkI=/^m/.test(d.k)?ileM(+d.k[1]):0;render();const b=$('.dk [aria-pressed=true]');if(b)b.scrollIntoView({inline:'nearest',block:'nearest'})},
  kal(){kalS()},
  idz(d){close();cur=d.k;$('#toast').classList.remove('on');dkS=null;tab='dieta';render();scrollTo(0,0)},
  tab(d){if(tab!==d.t){trSel=null;dkS=null;$('#toast').classList.remove('on')}else if(d.t==='dieta'&&cur!==today())cur=today();tab=d.t;render();scrollTo(0,0)},
  day(d){dkS=null;$('#toast').classList.remove('on');cur=shift(cur,+d.n);render()},
  close,
  today(){dkS=null;cur=today();tab='dieta';render()}, // telefon otwiera kalendarz sam, komputer dopiero na prośbę
  add(d){addMeal=+d.m;newCode='';swapItem=null;parItem=null;kupAll=0;oncand=[];KA=null;if(!d.keep)adl=[];loadDB();sheet(MEALS[addMeal],`<input id="q" type="search" enterkeyhint="search" placeholder="Search foods" aria-label="Search for a food" autocomplete="off"><div class="btns" style="margin:10px 0"><button class="btn sec2" data-a="skan">Scan</button><button class="btn sec2" data-a="newFood">My own food</button>${aiCfg().key&&!NATIVE?'<button class="btn sec2" data-a="ai">Photo or description</button>':''}</div><div id="fl"></div><div id="on" style="margin-top:10px"></div>`);flist()},
  pick(d,el){if(!d.o&&cand[+d.i]&&cand[+d.i].kc)return A.quick(d,el);const q=$('#q')&&$('#q').value;portion({...(d.o?oncand:cand)[+d.i]});if(pick)pick.q=q},
  quick(d,el){const f=cand[+d.i];if(!f)return;if(swapItem)return doSwap(swapItem,f);const g=f.kc?0:f.g||100,dd=day(cur,1),il=f.kc?r(f.kcal)+' kcal':gf(g)+' g'; // jedno dotknięcie: ta sama porcja co ostatnio, arkusz zostaje otwarty
    addItems([f.kc?{name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c}:{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}]);const it=dd.items[dd.items.length-1];render();adl=[it.id,...adl];
    drg();const q=$('#q');if(q&&q.value){q.dataset.b=q.value;q.value='';pisz(q);flist();gone();const sq=q.dataset.b;toast('Added: '+f.name+', '+il,()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render();if($('#fl'))flist()}});return piecP([it],sq)} // z wyszukiwania: pole od razu wolne na następny produkt
    if(el.nextElementSibling)el.nextElementSibling.remove();el.outerHTML=pas('g',gf(g),'g',`data-id="${esc(it.id)}"`);el=document.querySelector(`#fl pas-n[data-id="${it.id}"]`);el.classList.add('nowe'); // z listy: w miejscu „+” staje porcja do poprawienia palcem
    toast('Added: '+f.name+', '+gf(g)+' g',()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render()}
      if(el&&el.isConnected){flPod(el,g,f.kcal*g/100);el.outerHTML=`<button class="ib qadd" data-a="quick" data-i="${d.i}" aria-label="Add ${r(g)} g right away">${IC.plus}</button>${drgIn()}`}});piecP([it])},
  kcDod(d,el){const p=$('#kin');if(!d.v&&wrong([[p,'calories',5000]]))return;const v=d.v||r(num(p.value));if(!(v>=30))return toast('Enter calories');
    const f=samoK($('#q').value.trim()+' '+v+' kcal');if(!f)return;cand=[f];A.quick({i:0},el)}, // nieznane danie: nazwa zostaje, kalorie jednym stuknięciem
  kcInna(d,el){el.parentNode.innerHTML='<input id="kin" inputmode="numeric" autocomplete="off" aria-label="Calories" placeholder="kcal"><button data-a="kcDod">Add</button>';pisz($('#kin'));gone()}, // dokładna liczba z menu, w miejscu trzech przybliżonych
  fav(d,el){const f=pick&&pick.f;if(!f)return;gone();const on=!isFav(f.name),id=favId(f.name);
    if(on&&pick.ulu){S.favs[id]=pick.ulu;put('favs',id)}else{pick.ulu=on?null:S.favs[id];setFav(f,on,num(($('#g')||{}).value)||f.g||100)}
    el.setAttribute('aria-pressed',String(on));el.setAttribute('aria-label',on?'Remove from favorites':'Add to favorites');render()}, // zmianę widać po gwiazdce, a komunikat leżałby na gramach; drugie stuknięcie oddaje ulubiony z jego dawną porcją, a nie z gramami z pola; render: karta promocji w Diecie od razu uwzględnia ulubione
  prepDel(){const m={...(S.settings.prep||{})};delete m[nz(pick.f.name)];S.settings.prep=m;put('settings','main');render();portion(pick.f,pick.edit,pick.n);prepShow()},
  pmul(d){$('#g').value=gf(pick.por*d.x);drg();pv()},
  kesD(){kesD()},kesT(){kesT()},kesZ(){lsSet('fit.kesDzw',lsGet('fit.kesDzw')==='0'?'1':'0');kesZ()},
  savePortion(){const s=scaled(),n=pick.n||1;if(wrong([[$('#g'),'grams',LIM.g]]))return;if(s.g<=0)return toast('Enter the amount in grams');
    if(pick.edit){const d=day(cur,1),g=grpOf(pick.edit);if(n===g.length)uczM([[g[0].name,g[0].mj,g[0].g,s.g]]);g.forEach(i=>Object.assign(i,s)); // ta sama porcja dla wszystkich sztuk
      for(let j=g.length;j<n;j++)d.items.push({...g[0],id:uid()});
      if(n<g.length){const rm=g.slice(n);d.items=d.items.filter(i=>!rm.includes(i))}
      put('days',cur)}
    else{const f=pick.f; // produkt z bazy online zostaje w telefonie, żeby następnym razem był pod ręką i bez internetu
      if(f.src==='online'&&!Object.values(S.foods).some(x=>(f.code&&x.code===f.code)||same(x.name,f.name))){const id=uid();S.foods[id]={id,u:Date.now(),name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:s.g,...(f.code?{code:f.code}:{})}}
      const dd=day(cur,1),n0=dd.items.length;addItems(Array.from({length:n},()=>({name:f.name,...s})));const added=dd.items.slice(n0);
      adl=[...added.map(i=>i.id),...adl];render();A.add({m:addMeal,keep:1});const q=$('#q');if(q)pisz(q); // arkusz „Dodaj” zostaje otwarty z polem szukania: następny produkt bez ponownego „+ Dodaj”
      toast('Added: '+f.name+', '+gf(s.g)+' g'+(n>1?' × '+n:''),()=>{okoW&&okoW();dd.items=dd.items.filter(i=>!added.includes(i));put('days',dd.id);render();if($('#fl'))flist()});return piecP(added,pick.q)}
    close();render()},
  nset(d){pick.n=Math.max(1,Math.min(50,(pick.n||1)+(+d.n)));$('#nn').textContent=pick.n;$('#gl').textContent=pick.n>1?'Grams per piece':'Amount in grams';pv()},
  kkSave(){const i=pick&&pick.edit;if(!i||wrong([[$('#kk'),'calories',5000]]))return;const v=num($('#kk').value);if(!(v>0))return toast('Enter calories');close();setK(i,v)},
  editItem(d){const i=day(cur).items.find(i=>i.id===d.id);if(!i)return;
    if(!(i.g>0)&&i.kcal>0){pick={f:i,edit:i,n:1};return sheet(i.name,`<label for="kk">Calories</label>${nbx('kk',String(r(i.kcal)),'Calories','kcal',5)}<div class="btns sbar" style="margin-top:14px"><button class="btn ghost" data-a="delItem">Delete</button><button class="btn" data-a="kkSave">Save</button></div>`)}
    const g=i.g||100;addMeal=i.meal;const na=v=>(v||0)/g*100;portion({name:i.name,g,kcal:na(i.kcal),p:na(i.p),f:na(i.f),c:na(i.c)},i)},
  delItem(){const i=pick.edit;close();delI(i)},
  startT(d){tab='trening';A.start(d)},
  promos(d){const L=promos();pf=d&&d.f||pf||(L.some(x=>x.hits||x.fav)?'dla':'bialko');
    const F={dla:'For you',bialko:'Cheapest protein',Lidl:'Lidl',Biedronka:'Biedronka',all:'All'},CAT=['meat','ryby','cold cuts','dairy','owoce','warzywa'],ci=x=>{const i=CAT.indexOf(x.cat);return i<0?9:i};
    const l=pf==='dla'?mineP(L):pf==='bialko'?L.filter(x=>x.pp).sort((a,b)=>a.pp-b.pp):L.filter(x=>pf==='all'||x.s===pf).sort((a,b)=>ci(a)-ci(b)||a.pr-b.pr);
    const src=(PROMO&&PROMO.sources||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.store)} leaflet</a>`).join(' · ');
    sheet('Deals',`<div class="chips" style="margin:0 0 10px">${Object.entries(F).map(([k,v])=>`<button data-a="promos" data-f="${k}" aria-pressed="${pf===k}">${v}</button>`).join('')}</div><div class="card">${l.length?l.map(promoRow).join(''):`<div class="empty">${pf==='dla'?'Once you log meals or add foods to your favorites, deals on the things you eat most will show up here.':'No deals in this group right now.'}</div>`}</div><p class="cap" style="padding-left:0">Prices copied from flyers${PROMO&&PROMO.updated?', as of '+dshort(PROMO.updated):''}. Your store may differ.${src?' Sources: '+src+'.':''}</p><button class="btn ghost wide" data-a="promoOff">Hide deals</button>`)},
  promoOff(){const inSet=$('#sheet .top h2')&&$('#sheet .top h2').textContent==='Diet';S.settings.promo=0;put('settings','main');close();render();if(inSet)SET.dieta();toast('Deals hidden. You can turn them on in Settings, in the Diet section.')},
  promoOn(){S.settings.promo=1;put('settings','main');close();render();toast('Deals are next to the shopping list')},
  prop:wpiszProp,pop:popraw,
  swapTo(d){const a=swapAlts[+d.j];if(a&&pick&&pick.edit)doSwap(pick.edit,a)},
  swapAny(){const i=pick&&pick.edit;if(!i)return;A.add({m:i.meal});swapItem=i;$('#sheet .top h2').textContent='Swap: '+short(i.name);onlyKod()},
  newFood(d){const q=$('#q');if(!(d&&d.k))newName=q&&!zd?q.value.trim().slice(0,90):''; // k: ze zdjęcia albo z kodu, nazwa już jest; inaczej to, co wpisane w „Szukaj”
    if(newName)newName=newName[0].toUpperCase()+newName.slice(1);ety={wl:1,nm:newName,rec:{}};wlShow()},
  wlEdit(d){const f=S.foods[d.id];if(!f)return;ety={wl:1,id:f.id,nm:f.name,rec:{kcal:r(f.kcal),p:f.p,f:f.f,c:f.c}};wlShow();for(const[id,k]of Object.entries(RECK))if($('#'+id))$('#'+id).value=nbFmt(id,ety.rec[k]);wlLicz()},
  wlMak(){$('#wlr').hidden=false;wlLicz()},
  etySet(d){$('#eg').value=nbFmt('eg',+d.g);etyUpd('eg')},
  etyAdd(){if(ety.wl)for(const i of['#etn','#ek'])if(!$(i).value.trim()){if(document.activeElement===$(i))toast($('#eta').textContent);return pisz($(i))}
    const v=k=>num($('#e'+k).value),kc=v('k'),p=v('p'),f=v('f'),c=v('c'),eg=$('#eg');
    if(wrong([[$('#ek'),'calories per 100 g',LIM.k100],[$('#ef'),'fat per 100 g',100],[$('#ec'),'carbs per 100 g',100],[$('#ep'),'protein per 100 g',100],...(eg?[[eg,'serving in grams',LIM.g]]:[])]))return;
    if(p+f+c>102)return toast('Protein, fat and carbs can add up to at most 100 g per 100 g of food');if(eg&&num(eg.value)<=0)return toast('Enter the amount in grams');
    const nm=$('#etn').value.trim();if(ety.id){const x=S.foods[ety.id];Object.assign(x,{u:Date.now(),name:nm,kcal:kc,p,f,c});ety=null;put('foods',x.id);return portion({...x,own:1})}
    const id=uid(),g=eg?num(eg.value):etyPor(nm),x=S.foods[id]={id,u:Date.now(),name:nm||etyNazwa(),kcal:kc||p*4+c*4+f*9,p,f,c,g,...(newCode?{code:newCode}:{})};newCode=newName='';ety=null;put('foods',id);
    if(!eg)return portion({...x,own:1}); // zamiana produktu albo linia paragonu
    const dd=day(cur,1),k=cur,it=(addItems([{name:x.name,g,kcal:x.kcal*g/100,p:p*g/100,f:f*g/100,c:c*g/100}]),dd.items[dd.items.length-1]);adl=[it.id,...adl];render();drg();A.add({m:addMeal,keep:1});
    toast('Added: '+x.name+', '+r(g)+' g',()=>{dd.items=dd.items.filter(i=>i!==it);put('days',k);delete S.foods[id];del('foods',id);render();if($('#fl')){KA=null;flist()}})},
  delFood(d){const f=S.foods[d.id];del('foods',d.id);close();toast('Food deleted: '+f.name,()=>{S.foods[d.id]=f;put('foods',d.id)})},
  async online(){
    const q=$('#q').value.trim(),box=$('#on');if(q.length<2)return;
    box.innerHTML='<div class="empty"><span class="spin"></span> Searching the online database</div>';
    try{
      const u=h=>'https://'+h+'.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=30&sort_by=unique_scans_n&fields='+OFF_FIELDS;
      let j=await getJSON(u('world'));
      if($('#on')!==box||$('#q').value.trim()!==q)return;
      oncand=((j&&j.products)||[]).map(offFood).filter(Boolean).slice(0,30).map(f=>({...f,g:typG(f)}));
      box.innerHTML=oncand.length?`<div class="card">${oncand.map((f,i)=>rowFood(f,i,1)).join('')}</div><p class="cap" style="padding-left:0">Data from the open Open Food Facts database. Compare the values with the label.</p>`:`<div class="empty">The online database doesn't know this product. Add it as your own food.</div>`;
    }catch(e){ // serwer Open Food Facts potrafi odmówić anonimowego szukania po nazwie (kod 503); szukanie po kodzie kreskowym działa niezależnie
      if($('#on')===box)box.innerHTML=`<div class="empty">${e&&e.status?'The online database is limiting name searches right now. Scan the product\'s barcode or add it as your own food.':'The online database isn\'t responding. Check your internet connection.'}</div><button class="btn sec2 wide" data-a="online">Try again</button>`}
  },
  scan(){newCode='';sheet('Scan',`${parItem||swapItem?'':skanTab('kod')}<div class="cam"><video id="cam" playsinline autoplay muted></video><i></i></div><p class="cap" id="scst" style="padding-left:0">Starting the camera</p><label for="code">Or type the digits under the barcode</label><div style="display:flex;gap:8px"><input id="code" inputmode="numeric" autocomplete="off" placeholder="e.g. 5000159407236"><button class="btn" data-a="codeGo">Search</button></div>${parItem||swapItem?'':podPosl()}`);startScan()},
  codeGo(){if(jestPodaj($('#code').value))return odbiorT($('#code').value);const c=$('#code').value.replace(/\D/g,'');if(c.length<8||c.length>14)return toast('A barcode has 8 to 14 digits');lookup(c)},
  podaj(){const L=rutyny();if(!L.length)return A.podSkan();podBez=new Set([...podBez].filter(id=>L.length>1&&L.some(x=>x.id===id)));if(podBez.size===L.length)podBez.clear();
    podEk('Share plan',L.length>1?`<div class="chips pdc">${L.map(x=>`<button data-a="podDz" data-id="${esc(x.id)}" aria-pressed="${!podBez.has(x.id)}">${esc(x.name)}</button>`).join('')}</div>`:`<p class="pdi">${esc(L[0].name)}</p>`);podQr({t:'plan',dni:podDni()})},
  podajJ(d){const it=day(cur).items.filter(i=>i.meal===+d.m);if(!it.length)return;podEk('Share '+POSB[+d.m],`<p class="pdi"><b>${esc(names(it))}</b> · ${r(tot(it).kcal)} kcal</p>`,'The other person taps “+ Add”, “Scan”, “Barcode” and points the camera at this code. Then they set their own portion.');
    podQr({t:'jedz',m:+d.m,it:it.map(i=>({name:i.name,g:num(i.g),kcal:i.kcal||0,p:i.p||0,f:i.f||0,c:i.c||0}))})},
  podDz(d){const n=rutyny().length;podBez.has(d.id)?podBez.delete(d.id):podBez.size<n-1&&podBez.add(d.id);document.querySelectorAll('#sheet [data-a=podDz]').forEach(b=>b.setAttribute('aria-pressed',String(!podBez.has(b.dataset.id))));podQr({t:'plan',dni:podDni()})},
  async podLink(){try{if(navigator.share)return await navigator.share({url:podL})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(podL);toast('Link copied')}catch(e){toast('The link couldn\'t be sent')}},
  podSkan(){pszt(`<div class="wel"><h1>Scan</h1><div class="cam"><video id="cam" playsinline autoplay muted></video></div><p class="pdi" id="scst" role="status">Starting the camera</p><button class="btn ghost wide" data-a="podWklej">I have a link, paste it</button></div>`);startScan(1)},
  async podWklej(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('The phone didn\'t allow pasting. Tap the link in the message.')}if(!jestPodaj(t))return toast('There\'s no Szlif link in the clipboard');odbiorT(t)},
  async podKopia(){try{await navigator.clipboard.writeText(location.href);toast('Copied. Open Szlif from its icon, tap “+ Add”, “Scan” and paste the link where you type the digits.')}catch(e){toast('The link couldn\'t be copied')}},
  podPos(d){podO.m=+d.m;document.querySelectorAll('#sheet [data-a=podPos]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===d.m)))},
  podNie(){const o=podO;if(o)podSl(o);podO=null;close();if(nowy())A.ob()},
  podBierz(){const o=podO,n=nowy();if(!o)return;let un,t;
    if(o.t==='plan'){const L=Object.values(S.routines),ids=[],zaj=new Set(L.map(x=>x.d).filter(d=>d!=null)),kl=e=>nz(e.name)+'|'+e.sets+'|'+e.reps;
      o.dni.forEach((x,i)=>{const ta=L.find(q=>same(q.name,x.name)&&q.ex.length===x.ex.length&&q.ex.every((e,j)=>kl(e)===kl(x.ex[j])));if(ta)return; // ten sam plan już jest
        let nm=x.name,j=2;while(Object.values(S.routines).some(q=>same(q.name,nm)))nm=x.name+' '+j++;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:nm,...(x.d!=null&&!zaj.has(x.d)?{d:x.d}:{}),ex:x.ex.map(e=>({...e}))};put('routines',id);ids.push(id)}); // dzień tygodnia zajęty przez własny plan zostaje przy nim
      tab='trening';t=ids.length?'Plan added: '+pl(ids.length,'workout','workouts','workouts'):'This plan is already on your list';un=ids.length&&(()=>{ids.forEach(id=>delete S.routines[id]);persist();render()})}
    else{const k=podP();cur=today();addMeal=o.m;const d=day(cur,1),a=d.items.length;addItems(o.it.map(i=>({name:i.name,g:r1(i.g*k),kcal:i.kcal*k,p:i.p*k,f:i.f*k,c:i.c*k})));const ids=d.items.slice(a).map(i=>i.id);
      tab='dieta';t=`Added ${POSB[o.m]}: ${r(tot(o.it).kcal*k)} kcal`;un=()=>{d.items=d.items.filter(i=>!ids.includes(i.id));put('days',d.id);render()}}
    podSl(o);podO=null;if(n)lsSet('fit.zdr',String(Date.now()));close();render();scrollTo(0,0);toast(t,un||undefined)},
  // trening
  prog(d){const e=routineEx().find(e=>same(e.name,d.n)),p=e&&plan12(e.name,e.lo,e.hi);if(!p)return;const w1=week1(e.name),st=stepFor(e.name);
    const bwx=BWX.test(e.name),main=MAIN.test(e.name),big=bigStep(e.name,p.w,st),nwk=p.out.find(o=>o.why==='nowy'),sk=kg(st)+'\u00a0kg';
    const row=(o,i)=>o.why==='dalej'?(p.out[i-1].why==='dalej'?'':`<div class="row"><div>Week ${i+1}${i<11?'–12':''}<small>from ${dshort(shift(w1,i*7))} · one more rep each week than last time</small></div><b>${tgso(e.name,o)}</b></div>`) // po nowym ciężarze jeden wiersz do końca rozpiski
      :`<div class="row"><div>Week ${i+1}<small>from ${dshort(shift(w1,i*7))}${i?(o.why==='nowy'?' · new weight':''):' · '+(p.jak?WHY.jak:WHY[o.why])}</small></div><b>${tgo(e.name,o)}</b>${o.why!=='nowy'&&o.w+p.o>0&&(!bwx||p.o)?`<em>max ${r(e1(o.w+p.o,o.r))}</em>`:''}</div>`;
    const rule=(main?`The rule: while you are getting back in shape, you add ${sk} each week at the same reps. After that, one more rep each week`:'The rule: one more rep each week')+
      (p.hold?`, up to ${e.hi}. You are holding the weight, so the kilograms don't go up by themselves (turn it off during a workout, in the ⋯ menu of the exercise).`:`, and after ${e.hi} reps ${sk} more${big?'':' and back to '+e.lo}.`+(nwk?` The jump from ${kg(nwk.w-st)} to ${kg(nwk.w)}\u00a0kg is over 20% of the weight, so then you do as many reps as you can, and from that result it's one more each week again.`:big?' That\'s a big jump (over 20% of the weight), so then you do as many reps as you can, and from that result it\'s one more each week again.':''))+
      '</p><p class="cap" style="padding-left:0">If something hurts or your form breaks down, stay with the lighter weight.',
      wiecej='The goal stays the same next time'+(main?', and getting back in shape slows down: for 4 workouts reps go up, not kilograms. Goal missed twice in a row: a lighter week, then back to the weight you had before it.':'. Goal missed twice in a row: the goal is your last result, without taking weight off.')+
      '</p><p class="cap" style="padding-left:0">The schedule is recalculated after every workout, so it always starts from your last result.'+(p.hold?'':' If you don\'t want more kilograms, turn on “Hold weight” during a workout, in the ⋯ menu of the exercise.');
    sheet(e.name,`<p class="cap" style="padding-left:0">${esc(e.day)}, ${goalTxt(e.sets,e.lo+'-'+e.hi)}. Last time ${dshort(p.L.date)}: ${tg(e.name,p.L.w,p.L.r)}.${p.rec?' Record: est. max '+r(p.rec)+'\u00a0kg'+(p.o?' with body weight ('+d1(p.o)+'\u00a0kg)':'')+'.':''}${bwx&&!p.o?' Save your body weight in Diet and I\'ll also calculate your way back to weighted reps.':''}</p><div class="card">${p.out.map(row).join('')}</div><p class="cap" style="padding-left:0">The goal applies to all working sets. ${rule}</p><details class="chg"><summary>If you miss the goal</summary><p class="cap" style="padding-left:0">${wiecej}</p></details>${MAIN.test(e.name)?(p.rf?`<p class="cap" style="padding-left:0">The record counts from ${p.rf===today()?'today':dshort(p.rf)+(p.rf.slice(0,4)!==today().slice(0,4)?' '+p.rf.slice(0,4):'')}, without older results.</p><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="0">Go back to the old record</button>`:p.rec?`<div class="rfx"><label for="rfd">Count the record from</label><select id="rfd">${rfOpts(e.name)}</select></div><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="1">Count the record from the selected day</button><p class="cap" style="padding-left:0">After an injury or a change of technique. Older results then stop counting towards goals.</p>`:''):''}`)},
  recFrom(d){const k=nz(d.n),rf={...(S.settings.rf||{})},v=($('#rfd')||{}).value||'';if(d.on==='1')rf[k]=/^\d{4}-\d\d-\d\d$/.test(v)&&v<=today()?v:today();else delete rf[k];S.settings.rf=rf;put('settings','main');render();A.prog({n:d.n});
    toast(d.on==='1'?'The record counts from '+(rf[k]===today()?'today':dshort(rf[k])):'The old record is back')},
  progAll(){sheet('Progress',TR.progresAll())},
  trSel(d){trSel=d.id;klI=null;const x=($('.plb')||{}).scrollLeft||0;render();zakl(x)},
  trPlus(){sheet('New plan',`<div class="card"><button class="row" data-a="editR"><div>Build it yourself<small>exercises, sets and reps</small></div>${IC.go}</button><button class="row" data-a="presets"><div>Ready-made plans<small>3 or 4 days a week, push, pull, legs</small></div>${IC.go}</button><button class="row" data-a="podSkan"><div>A plan from another phone<small>scan the code someone is showing you</small></div>${IC.go}</button></div>`)},
  presets(){sheet('Ready-made plans',TR.gotowe(4))},
  addPack(d){const p=PACKS[+d.i],nowe=[],D=packD(p,Object.keys(S.routines).length?null:new Date().getDay()); // pierwszy plan zaczyna się dziś, następny trzyma swoje dni
    p.days.forEach((x,i)=>{if(Object.values(S.routines).some(q=>same(q.name,x.name)))return;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:x.name,...(x.d!=null?{d:D[i]}:{}),ex:x.ex.map(e=>({name:e[0],sets:e[1],reps:e[2]}))};put('routines',id);nowe.push(id)});
    trSel=nowe[0]||(Object.values(S.routines).find(q=>same(q.name,p.days[0].name))||{}).id;klI=null;close();render();
    toast(nowe.length?'Plan added: '+pl(nowe.length,'workout','workouts','workouts'):'This plan is already on your list',nowe.length?()=>{for(const id of nowe)delete S.routines[id];persist();trSel=null;render()}:undefined)},
  hsNew(){tab='trening';render();
    sheet('History from another app',`<p class="cap" style="padding-left:0">Hevy, Strong or FitNotes. Goals are worked out from it right away.</p><label class="btn wide" for="hsf" style="margin:12px 0 0;font-size:17px;cursor:pointer">Choose a CSV file</label><input id="hsf" type="file" hidden><p class="cap" id="hsm" role="status" style="padding-left:0"></p><h3 class="fh">Where to get the file</h3><div class="card">${[['Hevy','Profile → Settings → Export & Import Data → Export Workouts'],['Strong','Settings → Export Strong Data (Android: Export Data)'],['FitNotes','Settings → Spreadsheet Export → Workout Export (Android)']].map(([a,b])=>`<div class="row"><div>${a}<small>${b}</small></div></div>`).join('')}</div><p class="cap" style="padding-left:0">Save the file in Files, come back here and choose it.</p>`)},
  hsOpen(d){const i=+d.i;hs.open=hs.open===i?null:i;hsZ();hsKeep();gone()},
  hsAlt(d){const e=hsE(d.i);e.n=d.n;e.sure=true;hs.open=null;hsZ();hsKeep();gone()},
  hsLb(d){hs.lb=d.v==='1';hsZ();hsKeep()},
  hsPl(d){const x=hs.R[+d.i];hs.pl[x.name]=!hs.pl[x.name];hsKeep()},
  hsSave(){if(hs.lb===null){$('.hsq').scrollIntoView({block:'center'});return toast('Choose if the weights are in kilograms or pounds')}
    const t=Date.now(),b={w:[],r:[],n:S.settings.imN},d={workouts:{},routines:{}};hsZ();
    for(const w of hs.W.nowe){d.workouts[w.id]={...w,u:t};b.w.push(w.id)}
    hs.R.filter(x=>hs.pl[x.name]).forEach((x,i)=>{const id=uid()+i;d.routines[id]={id,o:t+i,c:today(),u:t,name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex};b.r.push(id)});
    wJezyku(d);Object.assign(S.workouts,d.workouts);Object.assign(S.routines,d.routines);
    S.settings.imN={...b.n,...Object.fromEntries(hs.N.map(e=>[nz(e.raw),e.n]))};S.settings.u=t; // przy następnym pliku te same nazwy, także poprawione ręcznie
    persist();hs=null;tab='trening';render();hsPo(b)},
  hsUndo(){const b=hsUn;if(!b)return;hsUn=null;b.w.forEach(id=>delete S.workouts[id]);b.r.forEach(id=>delete S.routines[id]);if(b.n)S.settings.imN=b.n;else delete S.settings.imN;persist();close();render();toast('Undone. Your log is back to how it was before the import.')},
  hsDel(d){const L=Object.values(S.workouts).filter(w=>w.imp===d.n);L.forEach(w=>delete S.workouts[w.id]);persist();render();SET.dane();toast('Deleted '+pl(L.length,'workout','workouts','workouts')+' '+zA(d.n),()=>{L.forEach(w=>{S.workouts[w.id]=w});persist();render();if($('#sheet [data-a=imp]'))SET.dane()})},
  editR(d){if(d.id)return planSh(d.id);npl={name:'',ex:[]};klZa=null;klOt('New plan')}, // bez id: nowy plan z listy ćwiczeń
  plNaz(d){const x=S.routines[d.id];if(!x)return;x.name=d.n;put('routines',x.id);klRys();$('#rn').value=d.n;document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  plDz(d){const x=S.routines[d.id];if(!x)return;if(d.n==='')delete x.d;else x.d=+d.n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plDz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  delR(d){const x=S.routines[d.id];if(!x)return;del('routines',x.id);klI=null;close();render();toast('Plan deleted',()=>{S.routines[x.id]=x;put('routines',x.id);render()})},
  klOpen(d){const i=+d.i;klI=klI===i?null:i;klRys();const e=$('.klk.on');if(e){const q=e.getBoundingClientRect(),dol=dolT()-8;if(q.bottom>dol)scrollBy({top:Math.min(q.bottom-dol,q.top-10),behavior:'smooth'})}},
  klZam(d){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Swapped for: '+d.n,[x.id]);x.ex[klI]={...e,name:d.n};delete x.ex[klI].kg;delete x.ex[klI].kd;klZap(x);t()},
  klInne(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;klZa=klI;exE=e;exCz='';sheet('Swap: '+label(e.name),exPick('Swap','klWpis'))},
  klDel(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Deleted: '+label(e.name),[x.id]);x.ex.splice(klI,1);klI=null;klZap(x);t()},
  klAdd(){npl=null;klZa=null;klI=null;klRys();klOt('Add exercise')},
  klPick(d){if(klZa!=null){klI=klZa;klZa=null;close();return A.klZam({n:d.n})}const x=klPl();if(!x||x.ex.some(e=>same(e.name,d.n)))return;
    x.ex.push(klNowy(d.n));if(!npl)klZap(x);const q=$('#xn');if(q)q.value='';$('#xb').hidden=true;$('#xl').innerHTML=exList();klStan();gone();toast('Added: '+label(d.n))},
  klWpis(){const n=$('#xn').value.trim();if(!n)return toast('Enter the exercise name');const x=klPl();if(klZa==null&&x&&x.ex.some(e=>same(e.name,n)))return toast('This exercise is already in the plan');A.klPick({n})},
  klKon(){if(!npl)return close();const id=uid(),x={o:Date.now(),c:today(),...npl,id};x.name=plNazwa(x);npl=null;S.routines[id]=x;put('routines',id);trSel=id;klI=null;tab='trening';render();planSh(id)},
  pgSet(d){let w=TR.sledzone();const n=d.n;if(w.some(x=>same(x,n))){if(w.length<2)return toast('Keep at least one');w=w.filter(x=>!same(x,n))}else{if(w.length>=TR.PGN)return toast('No more than '+TR.PGN+'. Uncheck one first.');w=[...w,n]}S.settings.pgs=w;put('settings','main');render();const y=$('#sheet').scrollTop;A.progAll();$('#sheet').scrollTop=y;gone()},
  start(d){const x=d.id&&S.routines[d.id],id=uid();
    S.workouts[id]={id,date:today(),start:Date.now(),name:x?x.name:'Workout',ex:x?x.ex.map(e=>mkEx(e.name,+e.sets||1,e.reps,e)):[]};put('workouts',id);$('#toast').classList.remove('on');render();scrollTo(0,0);if(!x)A.exAdd()}, // „Plan dodany” z poprzedniego ekranu nie leży już na „Zakończ”
  /* Poprawka zrobionej serii nie rusza przerwy, która już leci. Dwie drogi: ptaszek zdjęty, liczba zmieniona i ptaszek z powrotem (odz), albo liczba zmieniona
     w zrobionej serii i ptaszek na potwierdzenie (selS.v). Ponowny ptaszek po dłuższej chwili to już nowa seria: ponad 20 s bez zmian w liczbach albo ponad minutę ze zmianą. */
  tick(d,el){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s],ok=()=>toast(restEnd>Date.now()?'Corrected, your rest keeps counting':'Corrected');
    if(s.done&&selS&&selS.x===e&&selS.s===+d.s&&selS.v&&selS.v!==wyn(s)&&num(s.r)&&!noKg(e.name,s.w)&&!badNum(s.w,LIM.kg)&&!badNum(s.r,LIM.r)){gone();selS=nextS(w,+d.e);const a=document.activeElement;if(a&&a.blur)a.blur();render();nxShow();return ok()}
    if(!s.done&&noKg(e.name,s.w)&&!prop(e)){askS(d,'w');return toast((coarse()?'Slide the kg field to set the weight':'Enter the weight')+(isBar(e.name)?'':' (0 if no weight)'))} // inaczej następny cel wyszedłby „masa ciała”
    if(!s.done&&!num(s.r)){askS(d,'r');return toast(jp(e.name)==='s'?'Set the seconds':coarse()?'Slide the reps field to set the reps':'Enter the reps')}
    if(!s.done)prBierz(w,+d.e); // dopiero gdy są powtórzenia: bez nich nic się nie zapisuje, więc ciężar na próbę zostaje propozycją
    if(!s.done&&(badNum(s.w,LIM.kg)||badNum(s.r,LIM.r))){moveS(+d.e,+d.s);setBad(+d.e,+d.s);return}
    if(!s.done&&!(num(s.w)<=e.okw)){const mx=oddW(e.name,num(s.w),e.tw);if(mx)return askW(e,d,num(s.w),mx)} // 185 zamiast 85: jedno pytanie na ćwiczenie, przy zwykłym ciężarze żadnego
    const pr=!s.done&&num(s.w)>0&&best(e.name,w.id)>0&&e1(num(s.w),num(s.r))>Math.max(best(e.name,w.id),...e.sets.filter(x=>x.done).map(x=>e1(num(x.w),num(x.r))),0)+.01;
    const po=!s.done&&!!odz&&odz.s===s&&Date.now()-odz.at<(odz.v===wyn(s)?2e4:6e4);if(s.done)odz={s,t:s.t,v:wyn(s),at:Date.now()};
    s.done=!s.done;gone();if(s.done)s.t=po&&odz.t||Date.now();else delete s.t;selS=s.done?nextS(w,+d.e):{x:e,s:+d.s};
    if(s.done&&selS&&selS.x===e&&nil(e.sets[selS.s].r))e.sets[selS.s].r=s.r; // następna seria bez powtórzeń zaczyna od zrobionych przed chwilą
    put('workouts',w.id);
    if(s.done){try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}if(!po){const j=SS.para(w.ex,+d.e);restLen=(SS.nastepne(w.ex,+d.e)||{}).bez?0:Math.max(restFor(e.name),j<0?0:restFor(w.ex[j].name))*1000;restEnd=restLen&&Date.now()+restLen;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);if(!restLen)tick()}wake(true);if(pr)toast('New record: '+e.name);else if(po)ok()}
    document.activeElement&&document.activeElement.blur&&document.activeElement.blur();render();
    const f=!curS(w)&&$('.fin');if(f&&!coarse())f.scrollIntoView({behavior:calm(),block:'center'});else nxShow()},
  tickOk(d){const w=active(),e=w&&w.ex[+d.e],s=e&&e.sets[+d.s];close();if(!s||s.done)return;e.okw=num(s.w);d.all?A.tickAll(d):A.tick(d)},
  tickNo(d){close();askS(d,'w')},
  tickAll(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;whDrop(); // reszta serii naraz, gdy ktoś wpisuje dopiero po ćwiczeniu; poprawki zostają pod palcem jak zawsze
    const L=e.sets.filter(s=>!s.done),at=s=>({e:d.e,s:String(e.sets.indexOf(s))}),v=s=>e1(num(s.w),num(s.r));if(!L.length)return;
    const miss=L.find(s=>noKg(e.name,s.w)&&!prop(e)||!num(s.r)||badNum(s.w,LIM.kg)||badNum(s.r,LIM.r));if(miss)return A.tick(at(miss)); // brakuje liczby albo jest niemożliwa: ten sam komunikat co przy jednej serii
    const pw=prop(e)&&L.map(s=>s.w);prBierz(w,+d.e);
    const h=L.reduce((a,s)=>num(s.w)>num(a.w)?s:a),mx=num(h.w)<=e.okw?0:oddW(e.name,num(h.w),e.tw);if(mx)return askW(e,{...at(h),all:1},num(h.w),mx); // jedno pytanie o najcięższą
    const pb=best(e.name,w.id),t=L.reduce((a,s)=>v(s)>v(a)?s:a),pr=num(t.w)>0&&pb>0&&v(t)>Math.max(pb,...e.sets.filter(s=>s.done).map(v),0)+.01;
    const p0=[restEnd,restLen];L.slice(0,-1).forEach(s=>{s.done=true;s.t=Date.now()});A.tick(at(L[L.length-1]));
    toast((pr?'New record! ':'')+e.name+': '+pl(L.length,'set saved','sets saved','sets saved'),()=>{L.forEach((s,i)=>{s.done=false;delete s.t;if(pw)s.w=pw[i]});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})},
  wSame(){const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();if(k)saveWt(S.days[k].weight)},
  cQuick(d){const min=cmin||cPrev(d.n),id=uid();cmin=0;S.workouts[id]={id,kind:'cardio',name:d.n,date:today(),start:Date.now()-min*6e4,end:Date.now(),min,ex:[]};put('workouts',id);render();gone();toast('Saved: '+d.n+', '+min+' min',()=>{del('workouts',id);render()})},
  setSel(d){moveS(+d.e,+d.s)},
  exOtw(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;const i=e.sets.findIndex(s=>!s.done);moveS(+d.e,i<0?e.sets.length-1:i)}, // zwinięte ćwiczenie: pierwsza niezrobiona seria, a w skończonym ostatnia, do poprawki
  setAdd(d){const w=active(),e=w.ex[+d.e],l=e.sets[e.sets.length-1];if(e.sets.every(s=>s.done))selS={x:e,s:e.sets.length};e.sets.push({w:l?l.w:'',r:l?l.r:'',done:false});put('workouts',w.id);render();nxShow()},
  exCzS(d){$('#xn').value='';$('#xb').hidden=true;exCzU(d.k);$('#xl').innerHTML=exList()}, // albo partia, albo szukanie: tekst zawsze szuka w całej liście
  exAdd(){exE=null;exCz='';sheet('Add exercise',exPick('Add','exSave'))},
  exQuick(d){$('#xn').value=d.n;d.e!=null?A.exSwapSave(d):A.exSave()},
  exNote(d){const w=active(),e=w.ex[+d.e];sheet('Note: '+e.name,`<textarea id="exn" aria-label="Note" rows="3" maxlength="200" placeholder="e.g. seat 4, wide grip">${esc(exNote(e.name))}</textarea><button class="btn wide" style="margin-top:12px" data-a="exNoteSave" data-e="${d.e}">Save</button>`)},
  exNoteSave(d){const w=active(),e=w.ex[+d.e],v=$('#exn').value.trim().slice(0,200),m={...(S.settings.exn||{})};if(v)m[nz(e.name)]=v;else delete m[nz(e.name)];S.settings.exn=m;put('settings','main');close();render();toast(v?'Note saved':'Note deleted')},
  exSwap(d){const w=active(),e=w.ex[+d.e],dn=e.sets.filter(s=>s.done).length;exE=e;exCz='';
    sheet('Swap: '+e.name,`${dn?`<p class="cap" style="padding-left:0">Finished sets (${dn}) stay with this exercise.</p>`:''}${exPick('Swap','exSwapSave')}`)},
  exSwapSave(d){const name=$('#xn').value.trim();if(!name)return toast('Enter the exercise name');const w=active(),i=+d.e,e=w.ex[i];if(!e)return close();
    if(same(name,e.name))return close();const before=JSON.parse(JSON.stringify(w.ex)),dn=e.sets.filter(s=>s.done),n=Math.max(1,e.sets.length-dn.length),reps=exReps(e),l=lastSets(name,w.id);
    const ne=range(reps).hi>0?mkEx(name,n,reps):{name,sets:[...Array(n)].map((_,i)=>{const x=l&&(l[i]||l[l.length-1]);return{w:x?x.w:'',r:x?x.r:'',done:false}})}; // bez zakresu jak przy dodawaniu: serie z ostatniego razu
    if(e.ss)ne.ss=e.ss;if(dn.length){e.sets=dn;delete e.ss;w.ex.splice(i+1,0,ne)}else w.ex[i]=ne;SS.porzadek(w.ex);
    selS={x:ne,s:0};put('workouts',w.id);close();render();nxShow();toast('Swapped for: '+name,()=>{w.ex=before;selS=null;put('workouts',w.id);render()})}, // na dole od razu nowe ćwiczenie, żeby ptaszek nie trafił w inne
  exSave(){const name=$('#xn').value.trim();if(!name)return toast('Enter the exercise name');const w=active(),l=lastSets(name,w.id);
    w.ex.push({name,sets:(l||[{w:'',r:''},{w:'',r:''},{w:'',r:''}]).map(s=>({w:s.w,r:s.r,done:false}))});put('workouts',w.id);close();render()},
  sedz(d){close();sedzOtw(+d.e)},
  exMenu(d){const w=active(),e=w.ex[+d.e];sheet(e.name,`<div class="btns" style="flex-direction:column"><button class="btn sec2" data-a="exSwap" data-e="${d.e}">Swap for another</button><button class="btn sec2" data-a="${e.ss?'ssX':'ssOt'}" data-e="${d.e}">${e.ss?'Split superset':'Superset'}</button><button class="btn sec2" data-a="exHold" data-e="${d.e}">Hold weight: ${holdOn(e.name)?'yes':'no'}</button><button class="btn sec2" data-a="exNote" data-e="${d.e}">${exNote(e.name)?'Edit note':'Add note'}</button>${S.settings.sedz&&sedzR(e.name)&&e.sets.some(s=>!s.done)?`<button class="btn sec2" data-a="sedz" data-e="${d.e}">The Ref (trial)</button>`:''}</div>`)},
  /* superseria: d.e to ćwiczenie trwającego treningu, a bez niego rozwinięty klocek planu */
  ssOt(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(!L||!L[i])return;const K=n=>exKod(nz(n)),k=K(L[i].name),p=/p/.test(k)?'g':/g/.test(k)?'p':'',w=e=>{const q=K(e.name);return p&&q.includes(p)?/R/.test(k)===/R/.test(q)?0:1:2};
    const o=L.map((e,j)=>({e,j})).filter(({e,j})=>j!==i&&!e.ss&&(ssE==null||e.sets.some(s=>!s.done))).sort((a,b)=>w(a.e)-w(b.e)||a.j-b.j);
    sheet('Superset: '+label(L[i].name),`<p class="cap" style="padding-left:0">Alternate the sets and rest only after both exercises.</p><div class="card">${o.map(({e,j})=>`<button class="row" data-a="ssZ" data-i="${j}"><div>${esc(label(e.name))}</div>${IC.go}</button>`).join('')}<button class="row" data-a="ssInne"><div>More exercises</div>${IC.go}</button></div>`)},
  ssZ(d){const L=ssL(),i=ssI(),a=L&&L[i],b=L&&L[+d.i];if(!a||!b)return close();ssZap(()=>SS.polacz(L,i,+d.i,uid()),'Superset: '+label(a.name)+' and '+label(b.name))},
  ssInne(){const L=ssL(),e=L&&L[ssI()];if(!e)return close();exE=null;exCz=/R/.test(exKod(nz(e.name)))?'R':'';sheet('Superset: '+label(e.name),exPick('Add','ssWpis'))},
  ssWpis(){const n=$('#xn').value.trim();if(!n)return toast('Enter the exercise name');A.ssWez({n})},
  ssWez(d){const L=ssL(),i=ssI(),a=L&&L[i],w=ssE!=null&&active();if(!a)return close();let j=L.findIndex(e=>same(e.name,d.n));if(j===i)return toast('That is the same exercise');
    ssZap(()=>{if(j<0){const k=klNowy(d.n),n=w?a.sets.length:+a.sets||3;j=L.push(w?mkEx(d.n,n,k.reps):{...k,sets:n})-1}SS.polacz(L,i,j,uid())},'Superset: '+label(a.name)+' and '+label(d.n))},
  ssX(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(L&&L[i])ssZap(()=>SS.rozlacz(L,i),'Superset split')},
  exHold(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const k=nz(e.name),m={...(S.settings.hold||{})}; // „Trzymaj ciężar”: kilogramy nie rosną same (settings.hold)
    if(m[k])delete m[k];else m[k]=1;S.settings.hold=m;put('settings','main');
    const msg=retarget(e);put('workouts',w.id);close();render();toast((m[k]?'Holding the weight: only reps go up':'The weight goes up by itself again')+msg)},
  finish(d,el){const w=active(),full=JSON.parse(JSON.stringify(w)),S0=w.ex.flatMap(e=>e.sets),n=S0.filter(s=>!s.done).length,L=n<S0.length?[]:zPlanu(w);
    if(el&&n&&n<S0.length&&!(performance.now()-konT<6e3)){konT=performance.now();return toast('Not ticked off: '+pl(n,'set','sets','sets')+'. Hold “Finish” or tap again')}konT=NaN;
    if(L.length)return sheet('Nothing ticked off',`<button class="btn sec2 wide tr-dop" data-a="zPlanuA">${zPl(L.length)}<small>${zPlC(L)}</small></button><button class="btn sec2 wide" style="margin-top:10px" data-a="zNic">Don't save this workout</button>`);
    A.zapisz(w,full)},
  zPlanuA(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)),1)},
  zNic(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)))},
  zPlanu(d,x){x=x===true;const f=wCaly,w=f&&S.workouts[f.id];if(!w||!w.end)return close();const b=x?new Set:new Set(zPlanu(f).map(q=>q.s)); // od nowa z całego treningu: kolejność serii i ćwiczeń zostaje
    w.ex=wKol(f.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done||b.has(s)).map(s=>s.done?{...s}:{...s,done:true,p:1})})).filter(e=>e.sets.length));zNie(w,nieOd(f.ex.map(e=>({...e,sets:e.sets.filter(s=>!b.has(s))}))));
    if(!w.ex.length)return A.wUndo();put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop,un=wUndoFn;wsum(w,un);sh.scrollTop=y;gone();if(!x)drg()},
  nieSil(d){const w=S.workouts[d.id];if(!w||!w.nie)return;const zs=!w.nie.every(e=>e.zs);w.nie=w.nie.map(({zs:_,...e})=>zs?{...e,zs:1}:e);put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y;gone()}, // cel tych ćwiczeń nie wyszedł, więc następnym razem zostaje
  nauX(d){if(!wNau)return;const L=wNau.L.filter(x=>x.co===d.k),w=S.workouts[wNau.id];cofnijNauke(L);wNau.L=wNau.L.filter(x=>x.co!==d.k);put('settings','main');render();if(w){const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y}toast('Kept as it was')},
  zPlanuX(){A.zPlanu(0,true)},
  zapisz(w,full,p){wCaly=full;odetnij(w);w.ex=wKol(w.ex);restEnd=0;
    if(!w.ex.length&&!p){del('workouts',w.id);render();return toast('A workout with no sets wasn\'t saved',()=>{S.workouts[full.id]=full;put('workouts',full.id);render()})}
    const la=lastSet(w);delete w.keep;w.end=la&&Date.now()-la>36e5?la+12e4:Date.now(); // Zakończ długo po ostatniej serii: czas treningu do niej
    put('workouts',w.id);const{rx,stp,nau}=S.settings;wNau={id:w.id,L:ucz(w)};const L=wNau.L.length;if(L)put('settings','main');
    wUndoFn=()=>{if(L){Object.assign(S.settings,{rx,stp,nau});put('settings','main')}S.workouts[full.id]=full;put('workouts',full.id);close();render()};if(p)return A.zPlanu();render();scrollTo(0,0);wsum(w,wUndoFn)},
  wUndo(){const f=wUndoFn;wUndoFn=null;if(f)f()},
  histAll(d){const p=!!d&&d.v==='p';sheet('Workout history',`<div class="chips" style="margin:0 0 14px"><button data-a="histAll" data-v="l" aria-pressed="${!p}">List</button><button data-a="histAll" data-v="p" aria-pressed="${p}">Covers</button></div>${p?`<p class="cap" style="padding:0 0 12px">Every workout is a cover and a track made from your sets. Tap to listen.</p>${PLY.shelf()}`:TR.historiaAll()}`)},
  grajP(d){PLY.play(d.id,toast);gone()},
  showW(d){const w=S.workouts[d.id];if(!w)return;if(w.kind)return sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</p><div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Delete</button></div>`);const al=PLY.albumOf(w.id);sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}${w.imp===true||w.imp===1?' · '+'copied from notes':[w.end-w.start>6e4&&r((w.end-w.start)/60000)+' min',w.imp&&esc(zA(w.imp)),zPlN(w)&&pl(zPlN(w),'set','sets','sets')+' from the plan'].filter(Boolean).map(x=>' · '+x).join('')}</p>${al?PLY.tracks(al,1):`<div class="card">${w.ex.map(e=>`<div class="row"><div>${esc(e.name)}<small>${naReke(e.name)?'per hand ':''}${e.sets.map(s=>tg(e.name,num(s.w),esc(s.r))).join(' · ')}</small></div></div>`).join('')}</div>`}${ileNie(w)?`<div class="card tr-dop"><button class="row" data-a="editW" data-id="${esc(w.id)}"><div>${w.nie.every(e=>e.zs)?'Too tired':'Not ticked off'}: ${pl(ileNie(w),'set','sets','sets')}<small>${nieN(w)}</small></div>${IC.go}</button></div>`:''}${!active()&&Date.now()-lastSet(w)<4*36e5?`<button class="btn sec2 wide" style="margin-top:12px" data-a="wWroc" data-id="${esc(w.id)}">Back to workout</button>`:''}<div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="editW" data-id="${esc(w.id)}">Edit sets</button><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Delete workout</button></div>${al?`<h3 class="fh" style="margin-top:24px">The album of this workout</h3>${PLY.big(al)}`:''}`)},
  editW(d){const w=S.workouts[d.id];if(!w)return;PT.otworz(w,plW(w));A.ewRys()},
  wWroc(d){const w=S.workouts[d.id];if(!w||!w.end||active())return close();const b=JSON.stringify(w);PT.otworz(w,plW(w));wznow(w,PT.E.ex);selS=null;put('workouts',w.id);close();render();scrollTo(0,0);toast('Workout resumed',()=>{S.workouts[w.id]=JSON.parse(b);put('workouts',w.id);render()})},
  ewRys(y){const w=S.workouts[PT.E.id];if(!w)return close();
    sheet('Edit: '+w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}</p>${PT.rysuj()}<button class="btn ghost wide" style="margin-top:10px" data-a="ewCw">+ Exercise</button><div class="sbar"><button class="btn wide" data-a="saveEW" data-id="${esc(w.id)}">Save changes</button></div>`);if(y!=null)$('#sheet').scrollTop=y},
  ewOk(d){const e=PT.E.ex[+d.e],s=e.sets[+d.s],b=s.done?'':PT.brak(e,s);if(b){pisz($(`[data-ew="${d.e}:${d.s}:${b}"]`),1);return toast(b==='w'?'Enter the weight':jp(e.name)==='s'?'Enter the seconds':'Enter the reps')}s.done=!s.done;gone();A.ewRys($('#sheet').scrollTop)},
  ewSer(d){PT.seriaNowa(+d.e);gone();A.ewRys($('#sheet').scrollTop)},
  ewSil(d){const e=PT.E.ex[+d.e];e.zs?delete e.zs:e.zs=1;gone();A.ewRys($('#sheet').scrollTop)},
  ewCw(){exE=null;exCz='';sheet('Add exercise',exPick('Add','ewWpis'))},
  ewWpis(){const n=$('#xn').value.trim();if(!n)return toast('Enter the exercise name');A.ewWez({n})},
  ewWez(d){const i=PT.dodaj(d.n);gone();A.ewRys();const x=document.querySelectorAll('.ewx')[i];if(x)x.scrollIntoView({block:'center'})},
  saveEW(d){const w=S.workouts[d.id];if(!w||!PT.E||PT.E.id!==w.id)return;
    if(wrong([...document.querySelectorAll('[data-ew]')].map(i=>[i,i.getAttribute('aria-label'),i.dataset.ew.endsWith('w')?LIM.kg:LIM.r])))return;
    const n=PT.wynik(w);if(!n.ex.length)return toast('Leave at least one set or delete the whole workout');
    S.workouts[w.id]=n;put('workouts',w.id);close();render();toast('Changes saved',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  cardio(d){const last=cardios().sort((a,b)=>b.start-a.start);ctype=d&&d.n||last[0]&&last[0].name||'Swimming';if(!CARDIO.includes(ctype))ctype='Swimming';cday=0;
    sheet('Swimming and cardio',`<div class="chips" style="margin-top:0">${CARDIO.map(t=>`<button data-a="ctype" data-n="${t}" aria-pressed="${t===ctype}">${t}</button>`).join('')}</div><div id="cbd">${cBody()}</div>
      <label>When</label><div class="chips"><button data-a="cday" data-v="0" aria-pressed="true">Today</button><button data-a="cday" data-v="-1" aria-pressed="false">Yesterday</button></div>
      <button class="btn wide" style="margin-top:14px" data-a="cardioSave">Save</button>`)},
  ctype(d){ctype=d.n;document.querySelectorAll('[data-a=ctype]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.n===ctype)));$('#cbd').innerHTML=cBody()},
  cdSet(d){const i=$('#cdist');i.value=num(i.value)===+d.v?'':nbFmt('cdist',+d.v);nbSync(i)}, // drugie stuknięcie w to samo czyści
  cday(d){cday=+d.v;document.querySelectorAll('[data-a=cday]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===cday)))},
  cardioSave(){if(wrong([[$('#cmin'),'minutes',LIM.min],[$('#cdist'),ctype==='Swimming'?'meters':'kilometers',ctype==='Swimming'?30000:500]]))return;const min=r(num($('#cmin').value));if(!(min>0&&min<=600))return toast('Enter the time in minutes');
    const dv=num($('#cdist').value),m=dv>0?(ctype==='Swimming'?r(dv):r(dv*1000)):0,date=shift(today(),cday),id=uid(),end=cday?+pd(date)+19*36e5:Date.now(); // wczoraj: umownie 19:00
    S.workouts[id]={id,kind:'cardio',name:ctype,date,start:end-min*6e4,end,min,...(m?{m}:{}),ex:[]};put('workouts',id);close();render();
    toast('Saved: '+ctype+', '+min+' min',()=>{del('workouts',id);render()})},
  delW(d){const w=S.workouts[d.id];del('workouts',w.id);close();render();toast('Workout deleted',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  restAdd(){if(restEnd<Date.now()){restEnd=Date.now();restLen=0}restEnd+=30000;restLen+=30000;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);tick()},
  restSkip(){restEnd=0;lsSet('fit.rest',0);tick()},
  piecOn(d){const m=+d.m;if(lsGet('fit.piecI')){$('#toast').classList.remove('on');location.href=skrM(m);return}
    try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}
    pc={co:d.co,name:d.n,m,end:Date.now()+m*6e4};pcS();close();tick();toast(`${d.co}: ${m} min at ${d.s}°C. It rings if Szlif stays on screen`,IOS?()=>A.piecI():null,'And when locked?');if(IOS)$('#toast').classList.add('pie')},
  piecM(d){if(!pc)return;const v=+d.v;if(v<0&&pc.end-Date.now()<=6e4)return;if(pcD()){pc.end=Date.now();aSes('auto')}pc.end+=v*6e4;pc.m=Math.max(1,pc.m+v);pcS();piecUcz(pc.name,pc.m);put('settings','main');tick()}, // poprawiony czas zostaje dla tego produktu
  piecS(){pc=null;lsSet('fit.piec','');aSes('auto');tick()},
  piecI(){const on=lsGet('fit.piecI');sheet('iPhone timer',`<p class="cap" style="padding:0 0 8px">Szlif can’t ring in the background. The iPhone timer can, even with the screen locked. Szlif starts it through a shortcut you build once:</p><ol class="kst"><li>In the Shortcuts app tap + and name the shortcut “Szlif minutnik”.</li><li>Search for “timer” and add the Clock action that starts it.</li><li>For the number of minutes choose Shortcut Input.</li></ol><a class="btn sec2 wide" href="${skrM(1)}">Try it for 1 minute</a><button class="btn wide" style="margin-top:10px" data-a="piecIz" data-v="${on?'':1}">${on?'Back to the timer in Szlif':'It works, use it'}</button>`)},
  piecIz(d){lsSet('fit.piecI',d.v);close();if(d.v&&pc){const m=Math.max(1,Math.round((pc.end-Date.now())/6e4));A.piecS();location.href=skrM(m)}else toast(d.v?'From now on the iPhone timer starts':'From now on Szlif counts down')},
  // postęp i ustawienia
  wagaA(e){const w=day(today()).weight;sheet('Weight',(wagi().length>1?`<div class="card wykW" style="margin-bottom:14px">${wykW()}</div>`:'')+wBox(w,lastW()));if(e&&e.v)$('#wt').value=d1(+e.v)},
  saveW(d){const v=d&&d.ok?+d.ok:num($('#wt').value);if(v<20||v>400)return toast('Enter your weight in kilograms');const lw=oddBw(v);if(lw&&!(d&&d.ok))return askBw(v,lw);close();saveWt(v)},
  uwZap(){const v=$('#uwadr').value.trim().split(/[?#]/)[0];if(v&&!uwOk(v))return toast('Paste the full address, starting with https://claude.ai/');lsSet('fit.uwagi',v);toast(v?'Address saved':'Address removed');A.settings()},
  nowe(d){for(const x of nowsze(nwOd))if(nwMa(x)&&!nwS.includes(x))nwS.push(x);nwOk();render();
    sheet('What\'s new',nwSek('New',nwS.length<10?nwS:[])+GRUPY.map(([g,t])=>nwSek(t,nwGr(g),g)).join(''),'',d&&d.u?'':null,'nws')},
  nwSt(d,el){const L=nwGr(d.g);nwR.add(d.g);el.outerHTML=L.slice(3).map(nwRow).join('');gone()},
  nwGo(d){if(d.k)nwL=nwKol().filter(x=>x.k===d.k||!nwPr(x));nwI=d.k?nwL.findIndex(x=>x.k===d.k):nwI+1;const x=nwL[nwI];close();$('#toast').classList.remove('on');if(!x)return A.nwEnd();const s=NWG[x.k](x),el=$(s);upBar();if(!el)return toast(x.b||x.w);tu(el);if(x.k==='mail')pokazPrzes(el)},
  nwEnd(){nwI=-1;upBar()},
  settings(d){const sec=d&&d.s;if(sec&&SET[sec])return SET[sec]();const g=S.settings;
    sheet('Settings',`<div class="card">${[['dieta','Diet',dietTxt(g)],
      ['dane','Data',(store.ok?'':'Saving is not working · ')+'Backup '+(S.backupAt?ago(S.backupAt):'not made yet')],
      ['info','About',`Version ${VER}${up.v?', newer one ready':up.at&&!up.dl?', up to date':''} · privacy`]].map(([k,t,x])=>`<button class="row" data-a="settings" data-s="${k}"><div>${t}<small>${esc(x)}</small></div>${IC.go}</button>`).join('')}<button class="row" data-a="nowe" data-u="1"><div>What's new<i class="krw"${nwIl()?'':' hidden'}></i>${nwIl()?`<small>${pl(nwIl(),'new thing','new things','new things')}</small>`:''}</div>${IC.go}</button>${uwRow()}</div>`)},
  ob(d){const demo=!!(d&&d.demo),z=demo?' data-demo="1"':''; // demo: podgląd z „O aplikacji”, niczego nie zapisuje. Bez pytań: cel jest pod „Policz cel kalorii”, plany w Treningu
    sheet('',`<div class="wel zpw"><div>${demo?'<p class="obs">Preview, nothing will be saved</p>':''}<h1>Training and macros. That's it.</h1><p>No account. Your entries stay on your phone.</p></div><button class="btn wide" data-a="obGo" data-t="dieta"${z}>Log a meal</button><button class="btn wide" data-a="obGo" data-t="trening"${z}>Start training</button>${demo?'':'<button class="btn ghost wide" data-a="lang">Wersja polska</button>'}<p class="wz">${ZDRK}</p></div>`,'',undefined,'full')},
  obGo(d){close();if(d.demo)return toast('That was a preview. Your data hasn\'t changed.');lsSet('fit.zdr',String(Date.now()));if(d.t==='trening'){tab='trening';render()}else nwDod()},
  cel(d){const pr=S.settings.prof||{},y=new Date().getFullYear(),w=lastW(),ma=S.settings.kcal>0; // „Policz cel kalorii”: trzy grupy po jednym stuknięciu i waga palcem; ruch jest z planu, wzrost tylko przy niskiej wadze, resztę poprawia własny tydzień
    ob={goal:d.g||pr.goal,sex:pr.sex,age:pr.by?wiekOf(y-pr.by):'',by:pr.by,h:pr.h||0,h0:pr.h||0,w:w||0,act:pr.act||'troche',tr:trN()||pr.tr||0,k:pr.k||1,preg:pr.preg||0,z:ma?null:zDni(10)};
    const grp=(l,k,L)=>`${l?`<label>${l}</label>`:''}<div class="chips zpc" role="group" aria-label="${l||'Goal'}">${L.map(([v,t])=>chip(k,v,t)).join('')}</div>`;
    sheet('Calorie goal',`${grp('','goal',OBG)}${grp('Sex, for the formula only','sex',SEXL)}${grp('Age','age',WIEK)}${ma||ob.preg||d.s?`<div id="obpg"${ob.sex==='M'?' hidden':''}>${grp('Pregnancy or breastfeeding','preg',[[0,'No'],[1,'Pregnant'],[2,'Breastfeeding']])}</div>`:''}<div class="mr"><div class="mrr"><label for="obw">Weight</label>${nbx('obw',w?d1(w):'','Weight','kg',4.4,' ')}</div><div class="mrr" id="obhb" hidden><label for="obh">Height</label>${nbx('obh',ob.h||'','Height','cm',3.4,' ')}</div></div>${pasH()}<div id="obk">${nbx('sk','','Goal','kcal a day',4.6,'?')}</div><div id="obt"></div><div class="sbar"><button class="btn wide" data-a="calcSave" id="obz">Save</button><button class="btn ghost wide" data-a="celM" id="obs">I have my own number</button></div>`);
    calcUpd()},
  nstep(d){const c=NB[d.t],el=$('#'+d.t);if(!c||!el)return;let v=num(el.value);const n=+d.n,lo=n<0&&v>0?Math.min(c.min,v):c.min; // szczypta albo łyżeczka ziół waży mniej niż 1 g: − nie może jej podnieść
    const st=nbSt(c,v);if(!(v>0)&&!ETY.some(q=>q[0]===d.t))v=nbStart(d.t)+(d.t==='obw'||d.t==='obh'?n*c.st:0);else v=c.snap?(n>0?Math.floor(v/st+1e-9)*st+st:Math.ceil(v/st-1e-9)*st-st):r1(v+st*n);
    el.value=nbFmt(d.t,Math.min(c.max,Math.max(lo,v)));nbSync(el)},
  obSet(d){ob[d.k]=d.k==='preg'?+d.v:d.v;ob.own=0;if(d.k==='sex'){const pg=$('#obpg');if(pg)pg.hidden=d.v==='M';if(d.v==='M')ob.preg=0}
    document.querySelectorAll('#sheet [data-a=obSet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(ob[b.dataset.k]))));calcUpd()}, // wszystkie grupy: płeć „mężczyzna” zeruje też odpowiedź o ciąży
  calcSave(){calcRead();const o=calcRes(),nie=o.blocked==='ponizej18'||o.blocked==='ciaza',k=nie?0:num($('#sk').value),g=S.settings,b=obBrak();if(!nie&&goalBad())return;
    if(!nie&&!(k>0))return toast('Still needed: '+b.join(', '));if(!nie&&k<800)return toast(TXT.k800);
    if(!o.blocked&&ob.h&&zaNisko(o,k))return;const lw=ob.w&&oddBw(ob.w);if(lw&&ob.okw!==ob.w){ob.okw=ob.w;return toast('Weight '+d1(ob.w)+'\u00a0kg? Last time it was '+d1(lw)+'\u00a0kg. Fix it or save again')}
    const pr={act:ob.act,tr:ob.tr},wz=!o.blocked&&Math.abs(k-o.kcal)<100;if(ob.goal)pr.goal=ob.goal;if(ob.sex)pr.sex=ob.sex;if(ob.age)pr.by=obBy();if(ob.h>=100&&ob.h<=250)pr.h=ob.h;
    if(ob.preg&&ob.sex!=='M')pr.preg=ob.preg;const m=o.blocked?ob.k:o.k;if(m!==1)pr.k=m; // osobisty mnożnik z przeglądu albo z własnego tygodnia
    if(nie)Object.assign(g,{kcal:0,p:0,f:0,c:0,band:null,pr:null});
    else if(o.blocked)Object.assign(g,wlasny(r(k),g.p),{band:null,pr:null});
    else{Object.assign(g,wz&&k===o.kcal?{kcal:k,p:o.pm,f:o.f,c:o.c}:wlasny(r(k),o.pm),{band:bandOf(r(k),o.floor),pr:o.p});if(wz){pr.at=today();if(o.k===1)pr.pocz=bandPocz(r(k),o.floor)}} // liczba zmieniona o 100 kcal lub więcej to własny cel: bez przeglądu i bez „na początek”
    g.prof=pr;put('settings','main');if(ob.w>=30&&ob.w<=400&&ob.w!==lastW()){day(today(),1).weight=ob.w;put('days',today())}
    ob=null;close();render();toast(nie?'Saved. No calorie goal, the diary and training work as usual':'Goal: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''))},
  async lang(){ // druga wersja językowa (en/): ten sam zapis danych, inny komplet plików; najpierw sprawdzam, czy da się ją otworzyć
    try{const res=await fetch(DRUGI+'?u='+Date.now(),{cache:'no-store'});if(!res.ok||!(await res.text()).includes('<html lang="'+INNY+'"'))throw 0}catch(e){return toast('I can\'t switch the language right now. Check your internet connection.')}
    naDrugi(S);persist();flushNow();location.href=DRUGI},
  privacy(){sheet('Privacy policy (in Polish)','<p class="cap" id="pvl" style="padding-left:0"><span class="spin"></span> Loading</p>','','info');
    privacyHtml().then(h=>{if($('#pvl'))sheet('Privacy policy (in Polish)',`<div class="doc">${h}</div>`,'','info')}).catch(()=>{if($('#pvl')){SET.info();toast('Can\'t open the policy without internet')}})},
  aiOn(){if(!NATIVE)sheet('Macros from a photo',aiCard(),'','zaaw')},
  prvAsk(d){const x=prvL[+d.i];if(!x)return;
    sheet('Restore entries?',`<p class="cap" style="padding-left:0">This brings back the state from ${esc(prvAt(x))}: ${esc(prvTxt(x))}. Entries made later will disappear, so if they matter, make a backup first.</p><div class="btns"><button class="btn sec2" data-a="backup">Back up</button><button class="btn" data-a="prvGo" data-i="${d.i}">Restore</button></div>`,'','dane')},
  prvGo(d){const x=prvL[+d.i];if(!x)return;const put1=o=>{setS(blank());adopt(o);persist();cur=today();close();render()},was=JSON.parse(JSON.stringify(S));
    put1(JSON.parse(JSON.stringify(x.o)));toast('Restored entries from '+prvAt(x),()=>put1(was))},
  upNow(){upGo()},
  upCheckNow(){upCheck(true)},
  wipeAsk(){sheet('Delete all data?',`<p class="cap" style="padding-left:0">Your whole diary, workouts, plans and settings will be deleted from this device${NATIVE?', including the daily copies in the Copies folder':''}. This can't be undone.</p><p class="cap" style="padding-left:0">Backup: ${S.backupAt?ago(S.backupAt):'not made yet'}.</p><div class="btns"><button class="btn sec2" data-a="backup">Back up</button><button class="btn" data-a="wipe">Delete everything</button></div>`)},
  async wipe(){ // wszystko z tego urządzenia: stan (localStorage fit.v1 i IndexedDB), klucz API, przerwa, zapamiętane promocje, potwierdzenie zastrzeżenia
    restEnd=0;restLen=0;try{wake(false)}catch(e){}
    await wipeAll(); // localStorage fit.*, IndexedDB, a w aplikacji natywnej pliki stanu i kopie dzienne
    setS(blank());cur=today();tab='dieta';close();render();tick();toast('All data deleted from this device')},
  lic(){sheet('License texts',`<div class="card">${LICS.map(([t],i)=>`<button class="row" data-a="licShow" data-i="${i}"><div>${esc(t)}</div></button>`).join('')}</div>`)},
  licShow(d){const[t,f]=LICS[+d.i]||[];if(!f)return;fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})
    .then(x=>sheet(t,`<pre class="lic">${esc(x)}</pre><button class="btn sec2 wide" data-a="lic">Back to the list</button>`)).catch(()=>toast('Can\'t open this file without internet'))},
  ai(){if(NATIVE)return;if(aiBusy)return toast('Still calculating the previous meal');const cfg=aiCfg();
    if(!cfg.key)return sheet('Photo or description',`<p class="cap" style="padding-left:0">Claude will calculate macros here from a photo of your plate or a description, e.g. “2 fried eggs and 2 slices of bread”. It uses your own API key: you pay only for usage, usually a few cents per meal.</p><button class="btn wide" data-a="aiOn">Enter the key in Settings</button>`);
    aiFile=null;
    sheet('Photo or description',`<label class="btn sec2 wide" for="aif" style="margin:0;font-size:16px">Take or choose a photo</label><input id="aif" type="file" accept="image/*" hidden><img id="aip" class="aiimg" alt="Selected photo" hidden><label for="ait">Description, optional with a photo but it improves the result</label><textarea id="ait" placeholder="e.g. 200 g of rice, pan-fried chicken breast, carrot salad"></textarea><button class="btn wide" style="margin-top:12px" data-a="aiGo">Calculate macros</button><p class="cap" id="aist" style="padding-left:0">${esc(AIM[cfg.model][0])}. The photo and description go to Anthropic with your key.</p>`)},
  async aiGo(){if(aiBusy)return;const txt=$('#ait').value.trim();if(!aiFile&&!txt)return toast('Add a photo or description');
    const st=$('#aist'),btn=document.querySelector('[data-a=aiGo]');aiBusy=1;btn.disabled=true;st.innerHTML='<span class="spin"></span> Calculating, usually 10 to 30 seconds';
    try{const content=[];if(aiFile)content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await shrink(aiFile)}});
      content.push({type:'text',text:txt?'Meal description: '+txt:'Calculate the macros of the meal in the photo.'});
      const res=await aiAsk(content);aiBusy=0;if($('#aist')!==st)return; // arkusz zamknięty w trakcie liczenia
      aiRes={...res,n0:res.items.length};aiShow();
    }catch(e){aiBusy=0;if($('#aist')===st){st.textContent=(e&&e.pl)||'Couldn\'t calculate it. Try again.';btn.disabled=false}}
  },
  aiDrop(d){aiRes.items.splice(+d.i,1);aiShow();gone()},
  aiAdd(){if(wrong([...document.querySelectorAll('[data-ai]')].map(i=>[i,'grams',LIM.g])))return;const l=aiRes.items.filter(x=>x.g>0).map(av);if(!l.length)return toast('The list is empty');
    addItems(l.map(x=>({...x,kcal:r(x.kcal),p:r1(x.p),f:r1(x.f),c:r1(x.c)})));aiRes=null;close();render();toast('Added: '+pl(l.length,'item','items','items'))},
  aiSave(){const o=aiCfg(),k=$('#aik').value.trim();if(k)o.key=k;o.model=$('#aim').value;
    if(!o.key)return toast('Paste your API key');if(o.key.length<20||/\s/.test(o.key))return toast('This doesn\'t look like an API key');
    lsSet('fit.ai',JSON.stringify(o));close();toast('Saved. You can calculate macros in Diet, under Add.')},
  aiForget(){try{localStorage.removeItem('fit.ai')}catch(e){}close();toast('Key removed from the phone')},
  setGoal(d){S.settings.kcal>0?A.celM():A.cel({s:d&&d.s})}, // koło na Diecie i wiersz w Ustawieniach: jest cel, więc od razu liczba do przesunięcia; nie ma, więc pytania
  celM(){const g=S.settings,k=g.kcal>0;ob=null;
    sheet('Calorie goal',`<div id="obk" class="zpz">${nbx('sk',k?g.kcal:'','Goal','kcal a day',4.6,'?')}</div>${pasH()}<div id="zpt"></div><div class="mr"><div class="mrr"><label for="sp">Protein</label>${nbx('sp',g.p>0?g.p:'','Protein','g',3.6,'?')}</div></div><div class="sbar"><button class="btn wide" data-a="saveS">Save</button></div><div class="btns zpg"><button class="btn ghost" data-a="cel" data-s="1">${k?'Recalculate':'Work it out for me'}</button>${k?'<button class="btn ghost" data-a="celN">No goal</button>':''}</div>`);
    celMT()},
  celN(){$('#sk').value=$('#sp').value='';A.saveS()},
  propNie(){close();S.settings.propNie=1;put('settings','main');render()},
  celP(){const c=celStan();if(c.z)celPS(c)},
  poczOk(d){close();const c=celStan(),pr=S.settings.prof;if(!pr)return;if(+d.v&&c.np)celNp(c.np,c.k);else{delete pr.pocz;put('settings','main');render()}},
  revOk(){close();const v=revNow();if(!v||v.kind!=='propozycja')return render();celNp(v.np,v.k)},
  revWait(){close();const pr=S.settings.prof;if(!pr)return;pr.next=shift(today(),28);put('settings','main');render()},
  saveS(){const o={},el=id=>$('#'+id),bylo=JSON.parse(JSON.stringify(S.settings)),cof=()=>{S.settings=bylo;put('settings','main');render()};let k=0;
    if(goalBad())return;
    if(el('sk')){k=num(el('sk').value);if(k>0&&k<800)return toast(TXT.k800);
      const pr=S.settings.prof||{},P=k>0&&pr.sex&&pr.by&&pr.h&&lastW()?plan(fromProf(pr,lastW(),new Date().getFullYear())):null;
      if(P&&!P.blocked&&zaNisko(P,k))return;
      const g=S.settings,p=r(num(el('sp').value));
      if(r(k)!==g.kcal||p!==g.p){if(g.kcal>0&&!k)o.propNie=1;Object.assign(o,wlasny(r(k),p),{band:null,pr:k&&p===g.p&&g.pr||null});if(g.prof){delete g.prof.at;delete g.prof.pocz}} // własny cel: pasmo ± 5%, bez przeglądu; widełki białka wynikają z masy ciała, nie z kalorii, więc zostają, dopóki ktoś nie zmieni samego białka
    }
    Object.assign(S.settings,o);put('settings','main');close();render();if(k!==bylo.kcal||k&&k<1200)toast(k?'Goal: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''):'No calorie goal',cof)},
  basX(){lsSet('fit.bas',today());dkS=null;render();gone();toast('Skipped for today',()=>{lsSet('fit.bas','');render()})},
  nagLater(){S.nagAt=Date.now()+3*864e5;persist();render()},
  async backup(){
    const json=JSON.stringify(S),name='szlif-'+today(),done=()=>{S.backupAt=Date.now();persist();close();render();toast('Backup ready. Keep it in Files or on a drive.')};
    for(const[ext,type]of[['.json','application/json'],['.txt','text/plain']]){
      try{const f=new File([json],name+ext,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return done()}}catch(e){if(e&&e.name==='AbortError')return}
    }
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();done()}
    catch(e){sheet('Backup',`<p class="cap" style="padding-left:0">Select all, copy and keep it in Notes.</p><textarea readonly style="min-height:200px">${esc(json)}</textarea>`)}
  },
  imp(){sheet('Load backup',`<label for="imf">Backup file</label><input id="imf" type="file"><label for="imt">Or paste the backup text</label><textarea id="imt" style="min-height:120px"></textarea><button class="btn wide" style="margin-top:12px" data-a="impGo">Load and merge with current data</button>`)},
  async impGo(){let f=$('#imf').files[0],t='';
    try{t=f?await f.text():$('#imt').value;const o=JSON.parse(t);if(!o||typeof o!=='object'||!KINDS.some(k=>o[k]&&typeof o[k]==='object'))throw 0;wJezyku(o);let n=0;
      for(const k of KINDS)for(const id of Object.keys(o[k]||{})){const a=S[k][id],b=o[k][id];if(b&&typeof b==='object'&&(!a||(b.u||0)>=(a.u||0))){S[k][id]=b;n++}}
      if(o.settings&&(o.settings.u||0)>=(S.settings.u||0))S.settings={...DEF,...('promo' in o.settings?{}:{promo:1}),...o.settings};
      fixS();persist();close();render();toast('Loaded '+pl(n,'entry','entries','entries'));
    }catch(e){if(/[,;\t]/.test(t.slice(0,300).split('\n')[0])&&!/^\s*[{[]/.test(t)&&await hsPlik(f?await f.arrayBuffer():t))return; // plik z treningami z innej aplikacji
      toast('This doesn\'t look like a backup')}
  }
};
let rep=null; // przytrzymanie − albo +: krok powtarza się coraz szybciej; klik po przytrzymaniu już nic nie dodaje
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-rep]');if(!b||e.button>0)return;if(rep)clearTimeout(rep.t);
  const o=rep={b,n:0,t:0},go=()=>{if(rep!==o||!b.isConnected)return;o.n++;A[b.dataset.a](b.dataset,b);o.t=setTimeout(go,o.n<6?150:60)};o.t=setTimeout(go,450)});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(rep)clearTimeout(rep.t)}));
/* „Zakończ”, gdy zostały nieodhaczone serie: jedno przytrzymanie zamiast jednego stuknięcia, żeby trening nie kończył się przypadkiem, a stuknięć nie przybyło. Stuknięcie mówi, ile serii zostało;
   drugie w ciągu 6 s też kończy (czytnik ekranu, klawiatura). Kończy oderwanie palca, a klik, który po nim przychodzi, łapie blokada drugiego stuknięcia (shut). */
let konT=NaN,trz=null;document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.wkb [data-a=finish]');trz=null;if(!b||e.button>0)return;trz={b,t:performance.now()};b.classList.add('tr-trz')});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{const o=trz;trz=null;if(!o)return;o.b.classList.remove('tr-trz');if(ev==='pointercancel'||performance.now()-o.t<500||!o.b.isConnected||document.elementFromPoint(e.clientX,e.clientY)!==o.b)return;
  Object.assign(shut,{t:performance.now()+300,x:e.clientX,y:e.clientY,k:''});setTimeout(()=>{if(active())A.finish()},60)}));
/* ---------- koło: palec w górę i w dół po liczbie ----------
   W bieżącej serii na kilogramach i powtórzeniach leży przezroczysty chwyt (.wh) z sąsiednimi wartościami. Palec w górę dokłada, w dół odejmuje po kroku
   ćwiczenia. Okienko z kręcącymi się liczbami stoi przez cały gest w jednym miejscu: nad wierszem, po stronie drugiej liczby, więc palec go nie zasłania
   (w 1.22.3 jechało za palcem i przeskakiwało, gdy brakowało miejsca). W trakcie gestu nic na stronie się nie przesuwa: rozgrzewka zmienia tekst i trening się
   zapisuje dopiero po oderwaniu palca, a otwarta klawiatura chowa się na końcu. Stuknięcie w dużą liczbę otwiera klawiaturę, w sąsiednią nad nią albo pod nią
   (górne i dolne 28 px) wybiera ją od razu, a przytrzymanie pokazuje okienko.
   Drgnięcie przy każdym kroku: Android ma navigator.vibrate. Safari go nie ma, ale iPhone drga, gdy palec przeciąga systemowy przełącznik (input switch)
   przez środek, więc w chwycie leży niewidoczny przełącznik i przy kroku przeskakuje na drugą stronę palca. WebKit śledzi go dopiero po ok. 0,2 s dotyku. */
const SW='switch'in HTMLInputElement.prototype;
let wd=null;
const whSw=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'',whIn=(e,s)=>['w','r'].map(f=>{const n=whNb(e,f,s[f]);return`<div class="wh" data-w="${f}" aria-hidden="true"><i>${n[0]}</i><i>${n[1]}</i><em${f==='w'&&naReke(e.name)?' class="tr-rk"':''}>${f==='r'?jp(e.name):BWX.test(e.name)?'+kg':naReke(e.name)?'kg per<br>hand':'kg'}</em>${whSw()}</div>`}).join('');
const whVal=(o,n)=>whAt(o.b,o.st,n),whSet=o=>{setVal(o.w,o.ei,o.si,o.f,qVal(o.e,o.f,whVal(o,o.n)));whTick(o)};
const whPx=(run,dy)=>{const a=Math.abs(run);return run*dy<0||a<48?24:a<168?15:9}; // droga palca na krok (px): dwa pierwsze kroki spokojnie, im dalej w jedną stronę, tym gęściej, a cofnięcie znów spokojnie
const whOb=(g,y)=>{const q=g.getBoundingClientRect(),k=y<q.top+28?0:y>q.bottom-28?1:-1;return k<0||!g.children[k].textContent?0:k?1:-1}; // -1, 1: stuknięta sąsiednia liczba, 0: duża albo sąsiedniej nie ma
const whT=(o,e)=>Array.from(e.changedTouches).find(t=>t.identifier===o.id);
document.addEventListener('touchstart',e=>{if(wd&&!Array.from(e.touches).some(t=>t.identifier===wd.id))whDrop();
  const t0=!wd&&e.target.closest?e.target:null,g=t0&&(t0.closest('.wh')||t0.matches('.set.nx.pis>input[data-f]')&&t0.parentNode.querySelector(`.wh[data-w=${t0.dataset.f}]`)),row=g&&g.closest('.set'),w=row&&active();if(!w)return; // przy klawiaturze koło przepuszcza palec do pola (strzałki ∧∨), więc ruch zaczyna się wtedy na samym polu
  const ei=+row.dataset.e,si=+row.dataset.s,x=w.ex[ei],s=x&&x.sets[si];if(!s)return;const f=g.dataset.w,{st,none,b}=whR(x,f,s[f]),t=e.changedTouches[0],k=1e-9;
  const o=wd={g,row,w,e:x,ei,si,f,b,st,none,id:t.identifier,y:t.clientY,t0:performance.now(),pos:0,run:0,n:0,on:0,ob:t0.closest('.wh')?whOb(g,t.clientY):0,
    lo:Math.ceil((f==='r'?1:0)/st-k)-Math.ceil(b/st-k),hi:Math.floor(WHMX[f]/st+k)-Math.floor(b/st+k)};o.ht=setTimeout(()=>{if(wd===o&&!o.on)whOpen(o)},260)},{passive:true});
document.addEventListener('touchmove',e=>{const o=wd,t=o&&whT(o,e);if(!t)return;let dy=o.y-t.clientY;
  if(!o.on){if(Math.abs(dy)<6)return;dy-=Math.sign(dy)*5;whOpen(o)} // do 6 px to jeszcze stuknięcie
  o.run+=o.run*dy<0?dy*5:dy;o.pos=Math.min(o.hi+.35,Math.max(o.lo-.35,o.pos+dy/whPx(o.run,dy)));
  const n=Math.min(o.hi,Math.max(o.lo,r(o.pos)));if(n!==o.n&&Math.abs(o.pos-o.n)>.6){o.n=n;whSet(o)} // ponad pół kroku: drżący palec nie przeskakuje tam i z powrotem
  o.y=t.clientY;whDraw(o)},{passive:true});
function whOpen(o){ // okienko: nad wierszem, a gdy tam brak miejsca, najwyżej pod paskiem stanu; w poziomie zaraz obok pola, od strony drugiej liczby
  clearTimeout(o.ht);o.on=1;const q=o.g.getBoundingClientRect(),d=o.dr=document.createElement('div'),vv=window.visualViewport;
  d.className='drum';d.setAttribute('aria-hidden','true');d.innerHTML=`<i>${o.f==='r'?jp(o.e.name):BWX.test(o.e.name)?'+kg':'kg'}</i>`+'<b></b>'.repeat(5);o.bs=d.querySelectorAll('b');
  const st=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0;d.style.left=r(o.f==='w'?q.right+6:q.left-138)+'px';d.style.top=r(Math.max((vv?vv.offsetTop:0)+st+6,q.top-166))+'px';
  document.body.append(d);o.in=o.row.querySelector(`input[data-f="${o.f}"]`);o.in.classList.add('dw');o.g.style.color='var(--bg)';if(o.none)whSet(o);whDraw(o)}
function whDraw(o){o.g.style.setProperty('--wy',(o.pos*18).toFixed(1)+'px');o.bs.forEach((b,j)=>{const i=o.n+j-2,a=i-o.pos,u=Math.abs(a);b.textContent=i<o.lo||i>o.hi?'':kg(whVal(o,i));b.style.transform=`translateY(${(a*46).toFixed(1)}px) scale(${(1-.52*Math.min(1,u)).toFixed(3)})`;b.style.opacity=(j===2?1:Math.max(0,Math.min(.5,.8-.4*u))).toFixed(2)})}
function whClose(o){ // koniec gestu: zapis, rozgrzewka do nowego ciężaru, klawiatura w dół
  clearTimeout(o.ht);clearTimeout(o.tt);wd=null;if(!o.on)return;const a=document.activeElement;
  o.in.classList.remove('dw');o.g.style.cssText='';put('workouts',o.w.id);if(a&&a.matches('.set input'))a.blur();if(o.f==='w')wuSet(o.e,o.ei);if(o.run&&!lsGet('fit.kolo')){lsSet('fit.kolo','1');const h=$('#whh');if(h)h.remove()}}
function whDrop(){const o=wd;if(!o)return;whClose(o);if(o.dr)o.dr.remove()} // ekran rysuje się od nowa pod palcem albo koniec dotyku nie dotarł
const whEnd=e=>{const o=wd;if(!o||!whT(o,e))return;const ob=!o.on&&e.type==='touchend'&&o.row.isConnected&&o.ob;
  if(ob){whOpen(o);o.dr.getBoundingClientRect();o.run=ob;if(!o.none){o.n=ob;whSet(o)}} // okienko obraca się o jeden krok i gaśnie, jak po ruchu palca; kliknięcie idzie dalej do przełącznika, żeby iPhone drgnął
  whClose(o);
  if(o.on){o.pos=o.n;o.dr.classList.add('off');whDraw(o);o.g.style.cssText='';setTimeout(()=>o.dr.remove(),320);if(!o.run&&e.cancelable)e.preventDefault()}
  else if(e.type==='touchend'&&o.row.isConnected){e.preventDefault();const i=o.row.querySelector(`input[data-f="${o.f}"]`);if(coarse()&&o.row.matches('.set.nx'))o.row.classList.add('pis');i.focus();i.select()} // z touchend iPhone też otwiera klawiaturę. Wiersz wraca na listę przed focus(), bo iPhone właśnie wtedy liczy, dokąd dosunąć stronę, i dosuwałby do miejsca na dole, którego już nie ma
  if(SW)setTimeout(()=>{const s=o.g.isConnected&&!(ob&&wd&&wd.g===o.g)&&o.g.querySelector('input');if(s)s.outerHTML=whSw()},ob?400:0)}; // świeży przełącznik na następny ruch
document.addEventListener('touchend',whEnd,{passive:false});document.addEventListener('touchcancel',whEnd);
function whTick(o){ // jedno drgnięcie
  if(!SW){try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}return}
  const s=o.g.querySelector('input'),left=o.t0+230-performance.now();if(!s)return;if(left>0){o.tt=o.tt||setTimeout(()=>{o.tt=0;if(wd===o)whTick(o)},left);return}
  o.sd=!o.sd;s.style.left=o.sd?'-300%':'300%';s.getBoundingClientRect()}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'),k=el?JSON.stringify(el.dataset):'',n=performance.now(); // e.detail 0 to klawiatura i czytnik ekranu
  if(e.target.id==='okf')return; // to samo stuknięcie, przekazane z aparatu na dole Diety
  if(e.detail){if(n-shut.t<dwaR(el)&&k!==shut.k&&Math.hypot(e.clientX-shut.x,e.clientY-shut.y)<20)return e.preventDefault();Object.assign(shut,{t:n,x:e.clientX,y:e.clientY,k})}
  if(e.target.id==='shade')return close();
  if(!el)return;if(rep&&rep.b===el&&rep.n){rep=null;return}rep=null;unbad();if(A[el.dataset.a])A[el.dataset.a](el.dataset,el);
  if(e.detail)shut.t=performance.now(); // liczone od końca rysowania: na wolnym telefonie drugie stuknięcie czeka w kolejce
});
document.addEventListener('input',e=>{
  const t=e.target;t.removeAttribute('aria-invalid');if(t.className==='mwq')rosnie(t);
  if(t.id==='rn'){const x=S.routines[t.dataset.id],n=t.value.trim();if(x&&n){x.name=n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))}return}
  if(t.dataset.hn!=null){const n=t.value.trim(),e=hs&&hsE(t.dataset.hn);if(n&&e){e.n=n;e.sure=true;t.closest('.zpx').querySelector('.row>div').firstChild.textContent=n}return}
  if(t.id==='q'){if(t.value)$('#toast').classList.remove('on');flist()}else if(t.id==='g')pv(); // komunikat o poprzednim produkcie nie zasłania nowych wyników
  else if(t.id==='etn'&&ety&&ety.wl)wlLicz('etn');
  else if(NB[t.id])nbSync(t,t);
  else if(t.id==='xn'){if(exCz&&t.value.trim())exCzU('');$('#xl').innerHTML=exList();$('#xb').hidden=!t.value.trim()}
  else if(t.dataset.ew)ewZm(t);
  else if(t.dataset.ai!=null){const x=aiRes&&aiRes.items[+t.dataset.ai];if(x){x.g=num(t.value);const el=$('#air'+t.dataset.ai);if(el)el.textContent=avTxt(av(x));aiTot()}}
  else if(t.dataset.f){const w=active(),f=t.dataset.f,v=t.value.replace(',','.'),s=w&&((w.ex[+t.dataset.e]||{}).sets||[])[+t.dataset.s];if(s&&!(s.done&&badNum(v,f==='w'?LIM.kg:LIM.r))){setVal(w,+t.dataset.e,+t.dataset.s,f,v,t);persist()}} // zrobiona seria jest już zapisem: zła liczba nie wchodzi do niego nawet na czas pisania
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.f){const w=active(),e=+t.dataset.e,s=+t.dataset.s,f=t.dataset.f;
    if(w&&w.ex[e]&&w.ex[e].sets[s]&&w.ex[e].sets[s].done&&setBad(e,s)){setVal(w,e,s,f,(t.dataset.was||'').replace(',','.'));t.removeAttribute('aria-invalid')} // zrobiona seria jest już zapisem: wraca poprzednia liczba
    t.dataset.was=t.value;if(w)put('workouts',w.id)}
  else if(t.id==='dzien'){if(/^20\d\d-\d\d-\d\d$/.test(t.value)){t.blur();A.idz({k:t.value})}}
  else if(t.id==='hsf'){const f=t.files&&t.files[0];t.value='';if(f)f.arrayBuffer().then(hsPlik)}
  else if(t.id==='etf'||t.id==='etg'){const f=t.files&&t.files[0];t.value='';if(f)etyFoto(f)}
  else if(t.id==='aif'){aiFile=t.files&&t.files[0]||null;const im=$('#aip');if(im){if(im.src)URL.revokeObjectURL(im.src);if(aiFile){im.src=URL.createObjectURL(aiFile);im.hidden=false}else{im.removeAttribute('src');im.hidden=true}}}
});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='q'){const mow=e.target.rows;if(mow)e.preventDefault();e.target.blur();if(!zd&&!mow)A.online()}else if(e.target.id==='code')A.codeGo();else if(e.target.id==='zkq')A.zkDop();else if(e.target.id==='kin')A.kcDod({},e.target)}); // cały posiłek jest już rozpoznany: „Szukaj” na klawiaturze tylko ją chowa
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.f)t.dataset.was=t.value; // liczba sprzed pisania
  if(t.matches&&t.matches('input[inputmode=numeric],input[inputmode=decimal]')){t.select();setTimeout(()=>{if(document.activeElement===t)try{t.select()}catch(_){}},0)}}); // stuknięcie w liczbę zaznacza ją: nowa wartość zastępuje starą bez kasowania
const inSh=el=>!!el.closest('#sheet'),wDif=v=>{const x=r1(v-lastW());return x?(x>0?'+':'−')+d1(Math.abs(x))+' kg':'no change'};
kesInit();
pasInit({
  g:{u:'g',min:1,max:2000,st:gsl,val:el=>(itm(el.dataset.id)||{}).g,name:el=>short(itm(el.dataset.id).name),side:(el,v)=>{const i=itm(el.dataset.id);return r((i.kcal||0)*v/i.g)+' kcal'},live(el,v){const i=itm(el.dataset.id),b=el.parentNode.querySelector('.kc');if(b&&i)b.textContent=r((i.kcal||0)*v/i.g);if(i)flPod(el,v,(i.kcal||0)*v/i.g)},
    save(el,v){pasZn();const i=itm(el.dataset.id),um=uczM([[i.name,i.mj,i.g,v]]),u=setG(i,v),s=inSh(el);toast(short(i.name)+': '+gf(v)+' g',()=>{u();um();if(s&&el.isConnected){el.querySelector('b').textContent=gf(i.g);const b=el.parentNode.querySelector('.kc');if(b)b.textContent=r(i.kcal);flPod(el,i.g,i.kcal)}})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id});const g=$('#g');if(g)pisz(g,1);gone(x,y)}}, // od razu klawiatura; ten dotyk nie przechodzi przez click, stąd gone
  kk:{u:'kcal',min:10,max:5000,st:()=>50,val:el=>r((itm(el.dataset.id)||{}).kcal),name:el=>short(itm(el.dataset.id).name),side:()=>'',save(el,v){const i=itm(el.dataset.id),u=setK(i,v),s=inSh(el);toast(short(i.name)+': '+r(v)+' kcal',()=>{u();if(s&&el.isConnected)el.querySelector('b').textContent=r(i.kcal)})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id});const g=$('#kk');if(g)pisz(g,1);gone(x,y)}},
  wt:{u:'kg',min:20,max:400,st:()=>.1,val:()=>lastW(),name:()=>'Weight today',side:(el,v)=>wDif(v),save(el,v){saveWt(v)},tap(el,x,y){if(fresh(el))return;A.wagaA();const w=$('#wt');if(w)w.focus();gone(x,y)}},
  nb:{of(el){const id=el.dataset.t,c=NB[id],i=$('#'+id),was=i.value,b=num(was)>0?num(was):nbStart(id); // duża liczba z − i +
    return{u:el.dataset.u,min:c.min,max:c.max,st:v=>nbSt(c,v),val:()=>b,name:()=>el.dataset.l,side:(_,v)=>id==='g'?r(pick.f.kcal*v/100*(pick.n||1))+' kcal':id==='eg'?r(num($('#ek').value)*v/100)+' kcal':id==='wt'&&lastW()?wDif(v):id==='pod'?r(tot(podO.it).kcal*v/100)+' kcal':'',live(_,v){i.value=v===b&&was?was:nbFmt(id,v);nbSync(i)},save(){pasZn()},tap(_,x,y){if(!fresh(el)){pasZn();pisz(i,1);gone(x,y)}}}}},
  ew:{of(el){const f=el.dataset.f,w=f.endsWith('w'),i=$(`input[data-ew="${f}"]`),was=i.value,b=num(was);
    return{u:w?'kg':'reps',min:0,max:w?LIM.kg:100,st:()=>+el.dataset.st,val:()=>b,name:()=>el.dataset.l,live(_,v){i.value=v===b?was:cm(Math.round(v*100)/100);ewZm(i)},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  ai:{of(el){const x=aiRes.items[+el.dataset.i],i=$(`[data-ai="${el.dataset.i}"]`),was=i.value,b=num(was)>0?num(was):100; // gramy w wyniku ze zdjęcia
    return{u:'g',min:1,max:LIM.g,st:gst,val:()=>b,name:()=>short(x.name),side:(_,v)=>r(x.k*v)+' kcal',live(_,v){i.value=v===b?was:gf(v);i.dispatchEvent(new Event('input',{bubbles:true}))},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  kl:{of(el){const f=el.dataset.f,x=klPl(),e=x&&x.ex[klI];if(!e)return{val:()=>-1}; // liczby klocka: serie, zakres powtórzeń i ciężar na najbliższy raz
    const z=klZ(e),t=cel(e),b=f==='s'?+e.sets||1:f==='lo'?z.lo:f==='hi'?z.hi:t?t.w:TR.gryf(e.name)?20:10,st=f==='w'?stepFor(e.name):1;
    const na=v=>{const n=zmien(e,f,v);if(f==='w')n.kd=kdOf(e.name);return n},pokaz=(n)=>{const c=cel(n),q=TR.wiersz(n,c),k=$('.klk.on');if(!k)return;k.querySelector('.plr b').textContent=q.cel.replace(/&#(\d+);/g,(m,a)=>String.fromCharCode(a));k.querySelector('.plr small').textContent=q.pod;
      const y=klZ(n);for(const g of['lo','hi'])if(g!==f)k.querySelector(`[data-f=${g}] b`).textContent=y[g];if(f==='w'&&TR.naGryf({...n,t:c})){const s=$('.szb');if(s){s.innerHTML=TR.szb({...n,t:c});s.closest('.plk').classList.add('cicho')}}};
    const save=(_,v)=>{x.ex[klI]=na(v);klZap(x)};
    return{u:f==='w'?'kg':f==='s'?'':'reps',min:f==='w'?0:1,max:f==='w'?LIM.kg:f==='s'?10:100,st:v=>f!=='w'&&f!=='s'&&v>=30?5:st,val:()=>b,name:()=>f==='s'?'Sets':f==='w'?label(e.name):'Reps '+(f==='lo'?'from':'to'),
      live(_,v){pokaz(v===b?e:na(v));if(v===b&&f==='w'&&!t)el.querySelector('b').textContent='–'},save,
      tap(_,px){if(fresh(el))return;const q=el.getBoundingClientRect(),d=px<q.left+q.width/2?-1:1,s=f!=='w'&&f!=='s'&&b+d>=30?5:st,v=f==='w'&&!t?b:Math.round((b+d*s)*100)/100;if(v>=this.min&&v<=this.max)save(_,v)}}}},
  min:{u:'min',min:5,max:600,st:()=>5,val:el=>+el.querySelector('b').textContent,name:()=>'Time',save(el,v){cmin=v;render()},tap(el,x,y){if(fresh(el))return;A.cardio({n:(cHabit()||{}).name});gone(x,y)}} // stuknięcie w minuty: cały arkusz, z dystansem
});
TR.bokInit(id=>{gone();A.trSel({id})});
{let g=null; // czarny pas Diety przesunięty w bok: dzień wcześniej albo później
  addEventListener('touchstart',e=>{const b=e.target.closest&&e.target.closest('.di'),t=e.touches[0];g=b&&e.touches.length===1&&t.clientX>=24?{b,x:t.clientX,y:t.clientY,dx:0,os:0}:null},{passive:true});
  addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.os){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<1.3*Math.abs(dy)){g=null;return}g.os=1}g.dx=dx;for(const c of g.b.children)c.style.transform=`translateX(${dx}px)`},{passive:true});
  const k=ok=>{const o=g;g=null;if(!o||!o.os)return;if(ok&&Math.abs(o.dx)>=64){gone();A.day({n:o.dx<0?1:-1});const n=$('.di');if(n&&calm()!=='auto')for(const c of n.children)c.animate([{transform:`translateX(${-Math.sign(o.dx)*innerWidth*.7}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}else for(const c of o.b.children){c.style.transition='transform .18s';c.style.transform=''}};
  addEventListener('touchend',()=>k(1));addEventListener('touchcancel',()=>k(0))}
klockiInit({
  miejsce(a,b){const x=S.routines[plId()];if(!x)return;SS.przenies(x.ex,a,b);klI=null;klZap(x)},
  plan(i,id){const x=S.routines[plId()],y=S.routines[id];if(!x||!y)return;const e=x.ex[i];if(y.ex.some(z=>same(z.name,e.name)))return toast(label(e.name)+' is already in “'+y.name+'”');
    const t=klCofnij(label(e.name)+' moved to “'+y.name+'”',[x.id,y.id]);x.ex.splice(i,1);delete e.ss;y.ex.push(e);put('routines',y.id);klI=null;klZap(x);t()}});
/* „Większy tekst” (Ustawienia iPhone'a, Ekran albo Dostępność): czcionka systemowa rośnie razem z tym ustawieniem (zwykła treść ma 17 px), a strona nie,
   więc mierzymy ją i powiększamy swoje teksty o tyle samo, do 135%. Zwykły rozmiar i inne telefony: nic się nie zmienia. */
function tekst(){let k=1;try{if(navigator.maxTouchPoints&&CSS.supports('font','-apple-system-body')){const e=document.createElement('i');e.id='sysf';e.style.cssText='font:-apple-system-body;-webkit-text-size-adjust:100%;position:absolute;visibility:hidden';document.body.append(e);k=Math.min(1.35,parseFloat(getComputedStyle(e).fontSize)/17||1);e.remove()}}catch(_){}
  const d=document.documentElement,on=k>1.04;d.classList.toggle('duzy',on);on?d.style.setProperty('--tx',r(k*100)+'%'):d.style.removeProperty('--tx')}
kartaInit({render,toast,gone,put,pokaz:tpzShow,znak:IC.ok});
przesInit({ // produkt na liście dnia jak mail: w lewo usuń, w prawo podwój
  l:{html:IC.x+'Delete',out:1,go(id,x,y){const i=itm(id);if(i)delI(i);gone(x,y)}},
  r:{html:'<b>×2</b>Double',go(id,x,y){const i=itm(id);if(!i)return;x2(i);gone(x,y);const e=[...document.querySelectorAll('#v prz-n')].find(e=>e.dataset.id===id),b=e&&e.querySelector('.gr');if(b)b.classList.add('nowe')}}
});
tekst();await storeReady;booted=1;closeStale();tab=active()||trainOnly()?'trening':'dieta';render();loadPromo();if(!podStart()&&!lsGet('fit.zdr')&&!active()&&isNew())A.ob();if(restEnd>Date.now()&&active())wake(true); // aplikacja otwarta w trakcie przerwy
if(prevV!==VER){lsSet('fit.ver',VER);if(S.savedAt&&!$('#toast').classList.contains('on'))nwIl()?toast('You now have Szlif '+VER,()=>A.nowe({}),'What\'s new'):toast('You now have Szlif '+VER+'. Your entries are in place.')}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tekst();loadPromo()}});
upStart();
if('serviceWorker' in navigator&&(location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))navigator.serviceWorker.register('sw.js').catch(()=>{});
