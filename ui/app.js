/* Ekrany, arkusze, akcje (A) i start aplikacji. Rdzeń (liczenie, baza, trening) jest w core/, zapis danych w platform/store.js.
   Wersje w adresach importów (?v=) muszą być takie same jak VER: zmienia je tools/wersja.js. */
import {ago,badNum,d1,dlabel,dshort,e1,mmss,monday,nb,num,nz,pd,pl,r,r1,same,shift,today,uid,usd,yr,zl} from '../core/util.js?v=1.38.0';
import {DEF,KINDS,MEALS,S,active,adopt,blank,day,fixS,lastSet,setS,tot,wsorted} from '../core/state.js?v=1.38.0';
import {BASE,DBV,FORMATS,OFF_FIELDS,PMETH,favId,favList,favOn,foodAlts,gkey,grp,grpd,isFav,jak,mineP,names,offFood,offTxt,pmatch,ppro,prepFor,prepLine,prepShort,recents,short,typoAlts,unitsOf,vocab,when} from '../core/foods.js?v=1.38.0';
import {bezGarnka,drabina,miary,regula,typG} from '../core/miary.js?v=1.38.0';
import {BAR,BWX,CARDIO,EXLIB,LOADED,MAIN,NOBAR,PACKS,STEP,WD,WDG,WDL,WHY,whyT,zPlanu,alts,best,bigStep,cHabit,cardios,cdist,doneWk,exNote,exReps,goalTxt,hitT,holdOn,kg,lastSets,ld,missed,mkEx,nextPlan,nextT,noKg,oddW,plan12,range,regular,restDef,restFor,sedzR,routineEx,sessions,stepDef,stepFor,tg,tgo,tgs,tgso,trainOnly,warm,cel,kdOf,week1,work} from '../core/trening.js?v=1.38.0';
import {DRUGI,INNY,naDrugi,wJezyku} from '../core/jezyk.js?v=1.38.0';
import {AIM,AI_SCHEMA,AI_SYS,SDKV,av,avTxt} from '../core/ai.js?v=1.38.0';
import {ACT,NOTE,TXT,bandOf,dayNo,fromProf,plan,review} from '../core/cele.js?v=1.38.0';
import {dataZakupow,dodajKupione,kid,kupLista,kupione,pozycje,sprawdz,zrzut,termin} from '../core/paragon.js?v=1.38.0';
import {MB,czytajZdjecie,kawalki,przygotuj,wPamieci} from '../platform/paragon-zdjecie.js?v=1.38.0';
import {etykieta,gdzie,kadr} from '../core/etykieta.js?v=1.38.0';
import {GRUPY,NOWE,nowsze} from '../core/nowosci.js?v=1.38.0';
import {indeks,posilek,zdanie} from '../core/zdanie.js?v=1.38.0';
import {lodowka,opis} from '../core/lodowka.js?v=1.38.0';
import {SEK,bialko,glowa,ilTxt,ile,iloscL,jedn,jm,lista,listaTxt,odhacz,pozycjeL,promo,promoTxt,sekcja,sklepy,wszystkieL,zamiana} from '../core/zakupy.js?v=1.38.0';
import {STOLY,dokladka,ileNa,jedS,poTrochu,potrawy,prawda,slowoStol,stan,swieto,ustaw,zaleglyStol} from '../core/stol.js?v=1.38.0';
import {planZ} from '../core/plan-zdanie.js?v=1.38.0';
import {ZlyPlik,czytaj,nazwy,okres,plany,zakres,zbuduj} from '../core/historia.js?v=1.38.0';
import {label,setTxt} from '../core/plyty.js?v=1.38.0';
import {jestPodaj,rozbierz,slad,spakuj} from '../core/podaj.js?v=1.38.0';
import {qr} from '../core/qr.js?v=1.38.0';
import * as PLY from './albumy.js?v=1.38.0';
import * as TR from './trening.js?v=1.38.0';
import {klockiInit,zakres as klZ,zmien} from './klocki.js?v=1.38.0';
import {drgIn,pas,pasInit,pasN} from './pas.js?v=1.38.0';
import {kes} from '../core/kesy.js?v=1.38.0';
import {kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ} from './kesy.js?v=1.38.0';
import {pokazPrzes,przes,przesInit} from './przesun.js?v=1.38.0';
import {NATIVE,beforeUpdate,del,flushNow,loadLocal,lsGet,lsSet,persist,put,startStore,store,wipeAll} from '../platform/store.js?v=1.38.0';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v2M14 20h2M19 19h1v1"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z" fill="currentColor"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 11h16M8 3v4M16 3v4"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ok2:'<svg viewBox="0 0 24 24"><path d="M2 13l4 4 8.5-9M11 16l1.2 1L22 7.5"/></svg>',food:'<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 2-3 5-3 8h3zm0 8v10"/></svg>',gym:'<svg viewBox="0 0 24 24"><path d="M3 12h18M6 7v10M18 7v10M3 9.5v5M21 9.5v5"/></svg>',chart:'<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 15l4-5 3 3 4-6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',mi:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',st:'<svg class="st" viewBox="0 0 24 24" role="img" aria-label="Ulubiony"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',up:'<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',sh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 12v9h14v-9"/></svg>',go:'<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>'};

/* ---------- stan i zapis ----------
   Cały stan to jeden obiekt S. Po każdej zmianie zapisuje się od razu w dwóch miejscach
   pamięci urządzenia: localStorage (klucz fit.v1) i IndexedDB (baza fit). Przy starcie
   wygrywa nowsza kopia. Kształt danych: days[data]={items:[],weight}, foods, routines, workouts. */
const VER='1.38.0';
// zastrzeżenie zdrowotne: raz przy pierwszym uruchomieniu (potwierdzenie w localStorage fit.zdr, poza kopią) i na stałe w Ustawieniach
const ZDR=['Aplikacja pomaga zapisywać jedzenie i treningi. Nie jest poradą medyczną ani dietetyczną i nie zastąpi lekarza, dietetyka ani trenera.',
  'Przed zmianą diety albo rozpoczęciem treningu skonsultuj się z lekarzem, zwłaszcza przy chorobach, w ciąży i po urazach.',
  'Kalorie i makro są orientacyjne, a cele treningowe to wyliczenia z Twojej historii. Gdy coś boli, przerwij ćwiczenie.'];
const KLOW='Poniżej 1200 kcal dziennie ustal dietę z lekarzem albo dietetykiem.';
// dane wydawcy do uzupełnienia przed wydaniem (na końcu, razem z regulaminem); te same pola są w polityka.html
const INFO={wydawca:'[WYDAWCA]',email:'[E-MAIL]'};
// teksty licencji dołączonych części, pokazywane w Ustawieniach
const LICS=[['barcode-detector, MIT','vendor/LICENSE-barcode-detector.txt'],['zxing-wasm, MIT','vendor/LICENSE-zxing-wasm.txt'],['ZXing-C++, Apache 2.0','vendor/LICENSE-zxing-cpp.txt'],
  ['onnxruntime-web, MIT','vendor/paragon/LICENSE-onnxruntime.txt'],['PaddleOCR (modele), Apache 2.0','vendor/paragon/LICENSE-modele.txt'],['MediaPipe Pose, Apache 2.0','vendor/poza/LICENSE.txt'],
  ['SDK Anthropic, Apache 2.0','vendor/LICENSE-anthropic-sdk.txt'],['Anton, SIL OFL 1.1','fonts/OFL-Anton.txt'],['Barlow, SIL OFL 1.1','fonts/OFL-Barlow.txt'],['Barlow Condensed, SIL OFL 1.1','fonts/OFL-Barlow-Condensed.txt']];
loadLocal(); // stan z localStorage od razu; IndexedDB i plik (aplikacja natywna) dochodzą w startStore
let warned=0;
function warn(){if(warned++)return;setTimeout(()=>toast('Nie mogę zapisać danych w pamięci urządzenia. Zrób kopię w Ustawieniach.'),0)}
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
const mp=t=>`<span class="mp"><span><b class="p">B</b> ${r(t.p)}</span><span><b class="f">T</b> ${r(t.f)}</span><span><b class="c">W</b> ${r(t.c)}</span></span>`;
function closeStale(){ // trening bez ruchu od 4 godzin (zapomniane Zakończ): zapisuje zrobione serie z godziną ostatniej, z Cofnij
  const w=active();if(!w||w.keep)return;const la=lastSet(w);if(Date.now()-Math.max(w.start||0,la)<4*36e5)return;
  const full=JSON.parse(JSON.stringify(w)),back=()=>{S.workouts[full.id]={...full,keep:1};put('workouts',full.id);tab='trening';render()};
  w.ex.forEach(e=>e.sets=e.sets.filter(s=>s.done));w.ex=w.ex.filter(e=>e.sets.length);restEnd=0;lsSet('fit.rest',0);
  if(!w.ex.length){del('workouts',w.id);return toast('Usunięty pusty trening '+w.name+' z '+dshort(w.date),back)}
  w.end=la?la+12e4:w.start+Math.min(Date.now()-w.start,36e5);put('workouts',w.id);
  toast('Zapisany niezakończony trening '+w.name+(la?', ostatnia seria '+ago(la):' z '+dshort(w.date)),back)}
let tT;function toast(msg,undo){const t=$('#toast'),b=t.querySelector('button');t.querySelector('span').textContent=msg;b.hidden=!undo;b.onclick=e=>{if(e.detail&&fresh(b))return;undo();t.classList.remove('on')};t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),undo?6000:2600)}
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
function sheet(title,html,extra,back,cls){stopScan();PLY.stop();$('#sheet').className=cls||'';$('#sheet').innerHTML=`<div class="top">${back!=null?`<button class="ib" data-a="settings"${back?` data-s="${back}"`:''} aria-label="Wróć">${IC.l}</button>`:''}<h2>${esc(title)}</h2>${extra||''}<button class="ib" data-a="close" aria-label="Zamknij">${IC.x}</button></div>`+html;$('#shade').classList.add('on');$('#v').inert=true;$('#sheet').scrollTop=0;$('#toast').classList.remove('on');PLY.paint($('#sheet'));shut.t=performance.now()} // drugie stuknięcie, które czekało na koniec liczenia (paragon), nie trafia w to, co właśnie się pokazało
// Liczby niemożliwe (ujemne, litery, 99999 kg) nie wchodzą do zapisu. LIM: najwięcej, ile pole przyjmie; kg i powtórzenia nie mniej, niż daje koło, a powtórzenia tyle, żeby zmieściły się sekundy planka.
// wrong: [pole, nazwa, najwięcej, tekst do sprawdzenia, gdy inny niż w polu]; pierwsze złe pole dostaje obwódkę, wchodzi na ekran i jest w komunikacie.
const LIM={kg:999,r:600,g:5000,k100:950,kcal:10000,mac:1000,sets:30,rest:3600,min:600};
const unbad=()=>document.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
function wrong(l){const x=l.find(([el,,max,v])=>el&&badNum(v??el.value,max));if(!x)return false;
  x[0].setAttribute('aria-invalid','true');x[0].scrollIntoView({block:'center',behavior:calm()});toast(`Popraw liczbę: ${x[1]} od 0 do ${x[2]}`);return true}
const goalBad=()=>wrong([[$('#sk'),'kalorie',LIM.kcal],[$('#sp'),'białko',LIM.mac],[$('#sf'),'tłuszcz',LIM.mac],[$('#sc'),'węglowodany',LIM.mac]]);
const setBad=(ei,si)=>wrong(['w','r'].map(f=>[document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${si}"]`),f==='w'?'ciężar':'powtórzenia',f==='w'?LIM.kg:LIM.r]));
// Drugie szybkie stuknięcie w to samo miejsce nic nie robi, jeśli pod palcem jest już co innego: arkusz się zamknął, karta zniknęła, lista narysowała się od nowa.
// Ten sam przycisk (plus i minus, „+ seria”, strzałki dni) działa za każdym razem, choć po narysowaniu od nowa jest innym elementem, dlatego porównuje się data-*.
// gone: drugie stuknięcie ma nie działać, nawet gdy data-* są takie same: wiersze listy mają numery, a ptaszek serii i gwiazdka by się odznaczyły. fresh: liczba do przesuwania (pas-n) albo „Cofnij”, które właśnie wjechały pod palec. performance.now, bo zegar telefonu może się przestawić.
const shut={t:-1e3,x:0,y:0,k:''},gone=(x=shut.x,y=shut.y)=>Object.assign(shut,{t:performance.now(),x,y,k:null});
const dwaR=el=>!el?300:el.closest('.dzp')?600:el.closest('.set.nx')?450:300; // na pasku „dziś” i na pulpicie treningu w miejsce zapisanej rzeczy wjeżdża następna, z takim samym ptaszkiem pod palcem: drugie stuknięcie czeka dłużej. Serie odhaczane jedna po drugiej co pół sekundy mają wejść wszystkie
const fresh=el=>{const q=el.getBoundingClientRect();return performance.now()-shut.t<dwaR(el)&&shut.x>q.left&&shut.x<q.right&&shut.y>q.top&&shut.y<q.bottom};
const close=()=>{if($('#shade').classList.contains('on'))gone();stopScan();PLY.stop();swapItem=null;parItem=null;ety=null;$('#shade').classList.remove('on');$('#v').inert=false;$('#sheet').innerHTML='';$('#sheet').className='';kbSpr()}; // inert: strzałka nad klawiaturą nie wejdzie w pole serii schowane pod arkuszem

/* ---------- widoki ---------- */
// Na dziś w tytule leży niewidoczne pole daty, więc stuknięcie otwiera kalendarz telefonu; w innym dniu stuknięcie w tytuł wraca do dziś.
function head(plain){return`<div class="band${plain?' plain':''}"><div class="bar"><button class="ib" data-a="day" data-n="-1" aria-label="Poprzedni dzień">${IC.l}</button><h1 data-a="today">${esc(dlabel(cur))}<small>${dshort(cur)}${cur===today()?IC.cal:' · wróć do dziś'}</small>${cur===today()?`<input type="date" id="dzien" value="${cur}" aria-label="Wybierz inny dzień">`:''}</h1><button class="ib" data-a="day" data-n="1" aria-label="Następny dzień">${IC.r}</button><button class="ib" data-a="settings" aria-label="Ustawienia">${IC.gear}</button></div>`}
const gf=g=>String(g<10?r1(g):r(g)).replace('.',','),gst=g=>g<=20?1:g<=60?5:10; // krok gramów: orzechy i oliwa drobniej, mięso i ryż po 10
const itm=id=>day(cur).items.find(i=>i.id===id);
function setG(i,g){const o={...i},k=cur;for(const x of['kcal','p','f','c'])i[x]=(o[x]||0)*g/o.g;i.g=g;put('days',k);render();return()=>{Object.assign(i,o);put('days',k);render()}}
function delI(it){const d=day(cur,1),g=grpOf(it),pos=g.map(i=>d.items.indexOf(i)),nm=g[0].name;d.items=d.items.filter(i=>!g.includes(i));put('days',cur);render();
  toast('Usunięto: '+nm+(g.length>1?` (${g.length} szt.)`:''),()=>{g.forEach((i,j)=>d.items.splice(pos[j],0,i));put('days',d.id);render()})}
function x2(i){const d=day(cur,1),g=grpOf(i),n=g.length,nm=short(i.name); // dwa razy tyle: gramy, przy kilku sztukach sztuki, a przy wpisie bez gramów same kalorie i makro
  if(n>1){if(2*n>50)return toast('Najwięcej 50 sztuk');const c=g.map(x=>({...x,id:uid()}));d.items.splice(d.items.indexOf(g[n-1])+1,0,...c);put('days',d.id);render();
    return toast(`${nm}: ${n} → ${2*n} szt.`,()=>{d.items=d.items.filter(x=>!c.includes(x));put('days',d.id);render()})}
  if(i.g>0){if(2*i.g>LIM.g)return toast(`Najwięcej ${LIM.g} g`);const a=gf(i.g),u=setG(i,2*i.g);return toast(`${nm}: ${a} → ${gf(i.g)} g`,u)}
  const o={...i};for(const x of['kcal','p','f','c'])i[x]=2*(o[x]||0);put('days',d.id);render();toast(`${nm}: ${r(o.kcal)} → ${r(i.kcal)} kcal`,()=>{Object.assign(i,o);put('days',d.id);render()})}
/* Pasek „dziś” nad posiłkami (grudzień 2026, „tniemy”): waga, trening, basen i niedokończone zakupy w jednym rzędzie zamiast osobnych kart, żeby śniadanie było od razu widać.
   Rzecz załatwiona znika z paska. Liczbę zmienia palec w bok, ptaszek zapisuje ją taką, jaka jest. Nowa rzecz na dziś dochodzi tutaj, a nie jako kolejna karta. */
const dzN=(l,v,b)=>`<div class="dzk"><small>${l}</small><span>${v}${b}</span></div>`,dzB=(l,t,a,ic)=>`<button class="dzk" ${a}><small>${l}</small><span><b>${t}</b><i aria-hidden="true">${ic}</i></span></button>`;
function wagaD(){ // dopóki dziś jej nie ma i dopóki ktoś się waży (ostatni pomiar do 14 dni wstecz)
  if(day(cur).weight)return'';const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();if(!k||k<shift(today(),-14))return'';
  const v=d1(S.days[k].weight);return dzN('Waga?',pas('wt',v,'kg'),`<button class="ib" data-a="wSame" aria-label="Waga bez zmian: ${v} kg">${IC.ok}</button>`)}
function pasek(){const L=[...trenD(),zakD()].filter(Boolean),w=wagaD();if(w)L.splice(1,0,w); // waga druga, nie przy brzegu ekranu: palec potrzebuje miejsca w obie strony
  return L.length?`<div class="sec"><div class="card"><div class="row dzp${L.length===4?' c4':''}">${L.join('')}</div></div></div>`:''}
function saveWt(v){const k=today(),d=day(k,1),o=d.weight;d.weight=v;put('days',k);render();toast('Waga na dziś: '+d1(v)+' kg',()=>{if(o)d.weight=o;else delete d.weight;put('days',k);render()})}
let cmin=0;const cPrev=n=>(cardios().filter(w=>w.name===n).sort((a,b)=>b.start-a.start)[0]||{min:45}).min;
const grpOf=i=>{const k=gkey(i),l=day(cur).items.filter(x=>gkey(x)===k);return l.includes(i)?l:[i]};
function rowItem(g){const i=g[0],n=g.length,t=tot(g),p=prepFor(i.name);
  if(n===1&&i.g>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}<small>B ${r(t.p)} · T ${r(t.f)} · W ${r(t.c)}</small>${p?`<small class="prt">${IC.clock}${esc(prepShort(p.ls[0]))}</small>`:''}</button>${pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)}<b class="kc">${r(t.kcal)}</b></div>`; // gramy zmienia palec w bok (ui/pas.js), reszta wiersza otwiera porcję
  const row=`<button class="row" data-a="editItem" data-id="${esc(i.id)}"><div>${esc(i.name)}<small>${n>1?`<b class="nx">${n} ×</b> `:''}${r(i.g)} g · B ${r(t.p)} · T ${r(t.f)} · W ${r(t.c)}</small>${p?`<small class="prt">${IC.clock}${esc(prepShort(p.ls[0]))}</small>`:''}</div>${n>4?`<span class="cnt">×${n}</span>`:''}<b>${r(t.kcal)}</b></button>`;
  return n>1?`<div class="stk">${row}${'<i aria-hidden="true"></i>'.repeat(Math.min(n,4)-1)}</div>`:row}
function vDieta(){
  const d=day(cur),t=tot(d.items),g=S.settings,hasK=g.kcal>0,C=2*Math.PI*56;
  // cel 0 = bez celu (nowa osoba bez profilu i bez własnego celu): w kole zjedzone kcal, obok białko bez liczby docelowej i „Ustaw cel”
  const bar=(n,l,v,goal)=>goal>0?`<div><div><span>${l}</span><span><b>${r(v)}</b> / ${goal} g</span></div><i><u style="width:${Math.min(100,v/goal*100)}%"></u></i></div>`:`<div><div><span>${l}</span><span><b>${r(v)}</b> g</span></div></div>`;
  // z celem (decyzja działu żywieniowego): kalorie jako pasmo (cel ± 5%, co najmniej ± 100 kcal), białko jako widełki
  // albo „co najmniej” przy własnym celu, tłuszcz i węglowodany małym drukiem; w kole: ile do pasma, „W celu” albo ile ponad
  const [lo,hi]=hasK?(g.band||bandOf(g.kcal)):[0,0],zone=!hasK?'':t.kcal<lo?'pod':t.kcal>hi?'nad':'w',prg=g.pr&&g.pr.length===2?g.pr:null,sw=swieto(cur),bez=zone==='nad'&&sw; // bez: w święto bez „ponad cel”, sama liczba
  const pbar=()=>{const top=prg?prg[0]:g.p;if(!(top>0))return bar('p','Białko',t.p,0);return`<div><div><span>Białko</span><span><b>${r(t.p)}</b> / ${prg?prg[0]+'–'+prg[1]:'min. '+g.p} g</span></div><i><u style="width:${Math.min(100,t.p/top*100)}%"></u></i></div>`};
  const mac=hasK?`${pbar()}<p class="m2">Tłuszcz <b>${r(t.f)}</b>${g.f>0?' / '+g.f:''} g · Węgl. <b>${r(t.c)}</b>${g.c>0?' / '+g.c:''} g</p><div><span>Zjedzone</span><span><b>${r(t.kcal)}</b>${bez?'':` / ${lo}–${hi}`}<small> kcal</small></span></div>`:`${bar('p','Białko',t.p,g.p)}<button class="setg" data-a="setGoal">Ustaw cel</button>`;
  const big=!hasK?`<b class="num">${r(t.kcal)}</b><span>kcal zjedzone</span>`:zone==='pod'?`<b class="num">${r(lo-t.kcal)}</b><span>kcal do celu</span>`:bez?`<b class="ok${sw.r.length>8?' dl':sw.r.length>6?' sr':''}">${sw.r}</b><span>${r(t.kcal)} kcal</span>`:zone==='w'?`<b class="ok">W celu</b><span>${r(t.kcal)} kcal</span>`:`<b class="num">${r(t.kcal-hi)}</b><span>kcal ponad cel</span>`;
  let h=head()+`<div class="sum"><div class="ring"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="56" fill="none" stroke="#ffffff40" stroke-width="11"/>${hasK?`<circle cx="66" cy="66" r="56" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*(zone==='pod'?Math.min(1,t.kcal/lo):1)} ${C}"/>`:''}</svg><div>${big}</div></div><div class="mac${hasK?'':' nog'}">${mac}</div></div></div>`;
  const y=day(shift(cur,-1));
  const zs=cur===today()&&zalStol(),[gora='',...dol]=(cur===today()?[zs,wagaCard(),pasek(),zs?'':stolRow()]:[stolRow()]).filter(Boolean);
  h+=nwCard()+gora; // nad posiłkami stoi tylko pierwsza rzecz z tej listy, reszta w tej samej kolejności pod posiłkami; pytanie o stół przed wagą, bo karta wagi liczy z niego pierogi
  if(!d.items.length&&y.items.length&&!y.stol)h+=`<div class="sec"><button class="btn sec2 wide prz" data-a="copyDay">Cały dzień ${jak(shift(cur,-1))} · ${r(tot(y.items).kcal)} kcal</button></div>`;
  const lod=cur===today()?lodNow():{L:[]};
  MEALS.forEach((m,mi)=>{
    const it=d.items.filter(i=>i.meal===mi),mt=tot(it);
    h+=`<div class="sec"><div class="sh"><h2>${m}</h2><span>${it.length?r(mt.kcal)+' kcal':''}</span></div>`+ // propozycje stoją poza kartą, przerywaną linią: w karcie jest tylko to, co wpisane
      (it.length?'':tpls(mi).map((t,j)=>`<button class="row tpl" data-a="tpl" data-m="${mi}" data-j="${j}"><div><b class="tl">${esc(t.label)}</b>${esc(names(t.it))}</div><b>${r(tot(t.it).kcal)}</b><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`).join(''))+
      (lod.m===mi?lod.L.map((t,j)=>`<button class="row tpl" data-a="zLod" data-m="${mi}" data-j="${j}"><div><b class="tl">Z lodówki${t.wcel?' · i jesteś w celu':g.p>0?' · '+r(t.p)+' g białka':''}</b>${t.it.map(i=>esc(opis(i))).join(' · ')}</div><b>${r(t.kcal)}</b><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`).join(''):'')+
      `<div class="card">`+grpd(it).map(g=>przes(esc(g[0].id),rowItem(g))).join('')+
      `<button class="row addrow" data-a="add" data-m="${mi}">+ Dodaj</button></div></div>`;
  });
  return h+dol.join('')+nag()+zakSek();
}
function nag(){
  const n=Object.values(S.days).filter(d=>d.items.length).length+Object.values(S.workouts).length;
  if(n<5||Date.now()-(S.backupAt||0)<7*864e5||Date.now()<(S.nagAt||0))return'';
  return`<div class="sec"><div class="card nag">${S.backupAt?'Ostatnia kopia zapasowa ma ponad tydzień.':'Nie masz jeszcze kopii zapasowej.'} Zajmuje kilka sekund i chroni Twoje wpisy.<div class="btns"><button class="btn sec2" data-a="nagLater">Później</button><button class="btn" data-a="backup">Zrób kopię</button></div></div></div>`;
}
function trenD(){ // plan z dniem tygodnia równym dzisiejszemu, jeszcze niezrobiony, w wolny dzień zaległy, do tego zwyczajowy basen
  if(active())return[];const wd=new Date().getDay(),W=Object.values(S.workouts),R=Object.values(S.routines),done=W.filter(w=>w.end&&w.date===today()),ch=cHabit();
  const L=R.filter(x=>x.d===wd&&!done.some(w=>same(w.name,x.name))).map(x=>[x,'Trening']),free=!R.some(x=>x.d===wd)&&!W.some(w=>w.date===today()&&!w.kind)&&!(ch&&ch.d===wd),m=free&&missed()[0];if(m)L.push([m,'Do nadrobienia']);
  return[...L.map(([x,l])=>dzB(l,esc(x.name),`data-a="startT" data-id="${esc(x.id)}" aria-label="${l}: ${esc(x.name)}, start"`,IC.play)),
    ch&&ch.d===wd&&!cardios().some(w=>w.date===today())?dzN(esc(ch.name)+'?',pas('min',cmin||cPrev(ch.name),'min'),`<button class="ib" data-a="cQuick" data-n="${esc(ch.name)}" aria-label="Zapisz: ${esc(ch.name)}">${IC.ok}</button>`):'']}
function vTrening(){
  const a=active();if(a)return vWorkout(a);
  const nag1=trainOnly()?nag():''; // kto nie otwiera Diety, przypomnienie o kopii widzi tutaj
  return TR.gora(trSel,n=>cmin||cPrev(n),`<button class="ib" data-a="settings" aria-label="Ustawienia">${IC.gear}</button>`,klI,klC)+nwCard()+nag1+TR.progres()+TR.historia();
}
let klI=null,klC=false; // rozwinięty klocek na plakacie; klC: rysowanie po zmianie klocka, krążki nie wjeżdżają od nowa
let trSel=null; // plan wybrany w pasku na dole Treningu; null: aplikacja sama pokazuje najbliższy
let ctype='Basen',cday=0;
let wUndoFn=null;
function wsum(w,undo){ // podsumowanie zaraz po treningu: czas, serie, objętość, rekordy i co dalej
  const sets=w.ex.reduce((n,e)=>n+e.sets.length,0),vol=w.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0),min=Math.max(1,r((w.end-w.start)/60000)),bezC=w.end-w.start<6e4*3&&!lastSet(w); // wpisany po fakcie: czasu nie znamy
  const al=PLY.albumOf(w.id),prs=al?al.tracks.filter(t=>t.rec):w.ex.filter(e=>{const b=best(e.name,w.id),m=Math.max(0,...e.sets.filter(s=>!s.p&&num(s.w)>0).map(s=>e1(num(s.w),num(s.r))));return b>0&&m>b+.01});
  const wk=Object.values(S.workouts).filter(x=>x.end&&x.date>=monday()&&!x.kind).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length,nx=nextPlan();wUndoFn=undo;
  const ts=w.ex.filter(e=>e.tr!=null&&e.sets.some(s=>!s.p)).map(e=>{const x=work(e);return{e,x,ok:!!x&&hitT(x,e,ld(e.name)||0)}}),miss=ts.filter(t=>!t.ok);
  const prev=wsorted().find(x=>x.end&&x.id!==w.id&&!x.imp&&!x.kind&&same(x.name,w.name)&&x.start<w.start),pv=prev&&prev.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0);
  const cmp=pv>0&&vol>0?' Objętość '+(vol>=pv?'+':'−')+Math.abs(r((vol/pv-1)*100))+'% względem poprzedniego treningu '+esc(w.name)+' ('+dshort(prev.date)+').':'';
  sheet('Trening zapisany',`<div class="card"><div class="stat${bezC?'':' s3'}">${bezC?'':`<div><b class="num">${min}</b><span>min</span></div>`}<div><b class="num">${sets}</b><span>${pl(sets,'seria','serie','serii').replace(/^\d+ /,'')}</span></div><div><b class="num">${r(vol).toLocaleString('pl')}</b><span>kg objętości</span></div></div><p class="cap">W tym tygodniu ${pl(wk,'trening','treningi','treningów')}${plan?' z '+plan+' w planie':''}.${nx?' Następny: '+esc(nx)+'.':''}${cmp}</p></div>`+restaT(w)+
    (ts.length?`<div class="card" style="margin-top:10px"><div class="row"><div>Cele na dziś<small>${miss.length?'Zrobione '+(ts.length-miss.length)+' z '+ts.length+'. Gdzie nie wyszło, następnym razem ten sam cel.':'Wszystkie zrobione ('+ts.length+' z '+ts.length+'). Następnym razem idą w górę.'}</small></div><b class="num" style="font-size:28px">${ts.length-miss.length}/${ts.length}</b></div>${miss.map(t=>`<div class="row"><div>${esc(t.e.name)}<small>cel ${tgo(t.e.name,{w:t.e.tw,r:t.e.tr,why:t.e.why})}, zrobione ${t.x?tg(t.e.name,t.x.w,t.x.r):'nic'}</small></div></div>`).join('')}</div>`:'')+
    (prs.length?`<div class="card" style="margin-top:10px">${prs.map(e=>`<div class="row"><div>Nowy rekord<small>${esc(e.name)}</small></div>${e.top?`<b>${esc(setTxt(e.name,e.top.w,e.top.r))}</b>`:''}</div>`).join('')}</div>`:'')+
    (al?`<h3 class="fh" style="margin-top:20px">Płyta z tego treningu</h3>${PLY.big(al,1)}`:'')+
    `<button class="btn wide" style="margin-top:14px" data-a="close">Gotowe</button><button class="btn ghost wide" data-a="wUndo">Cofnij zakończenie</button>`)}
/* „Reszta jak w planie”: po Zakończ serie nieodhaczone, ale z kompletem liczb, wchodzą jednym stuknięciem. Dostają s.p, więc są w historii i kalendarzu,
   a celu nie podnoszą i rekordu nie robią (core/trening.js, zasada 9). wCaly: trening sprzed zakończenia, z którego się je bierze. */
let wCaly=null;
const zPl=n=>`Dopisz ${pl(n,'serię','serie','serii')} jak w planie`,zPlC=L=>esc([...new Set(L.map(x=>x.e))].map(e=>label(e.name)).join(', '));
const zPlN=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.p).length,0);
function restaT(w){const n=zPlN(w),L=n||!wCaly||wCaly.id!==w.id?[]:zPlanu(wCaly);
  return n?`<div class="card tr-dop"><div class="row"><div>Dopisane z planu: ${pl(n,'seria','serie','serii')}<small>Nie podnoszą celu.</small></div><button class="btn ghost" data-a="zPlanuX">Cofnij</button></div></div>`
    :L.length?`<button class="btn wide tr-dop" data-a="zPlanu">${zPl(L.length)}<small>${zPlC(L)}</small></button>`:''}
/* Trening w toku: otwarte jest tylko bieżące ćwiczenie, a jego serie to jeden rząd kafelków. Pozostałe ćwiczenia mają po jednym wierszu.
   Odhacza się w jednym miejscu, na pulpicie (.set.nx), a „Zakończ” stoi pod listą. */
const serTx=(n,L)=>{const g=[];for(const s of L){const w=num(s.w)>0?(BWX.test(n)?'+':'')+kg(num(s.w)):'',l=g[g.length-1];if(l&&l.w===w)l.r.push(s.r);else g.push({w,r:[s.r]})}
  return g.map(x=>(x.w?x.w+'\u00a0×\u00a0':'')+x.r.join(', ')).join(' · ')}; // serie jednym ciągiem: 80 × 8, 8, 7 · 70 × 10
const skP=(e,s)=>noKg(e.name,s.w)?'– kg':String(s.w??'').trim()===''?'powt.':(BWX.test(e.name)&&num(s.w)>0?'+':'')+cm(s.w)+'\u00a0kg',skA=(e,s,i)=>`Seria ${i+1}: ${num(s.w)>0?cm(s.w)+' kg × ':''}${s.r===''?'–':s.r}${s.done?', zrobiona':''}`;
const sk=(e,ei,si,on)=>{const s=e.sets[si];return`<button class="sk${s.done?' ok':''}${on?' on':''}" data-a="setSel" data-e="${ei}" data-s="${si}"${on?' aria-current="true"':''} aria-label="${esc(skA(e,s,si))}"><small data-p="w">${esc(skP(e,s))}</small><b data-p="r">${esc(s.r)||'–'}</b>${s.done?IC.ok:''}</button>`};
const WHYX=new Set(['reczny','ciaza','trzymaj','nowy','lzej','jakost','powrot','znowu','zakres','przerwa','trudniej']); // powód celu tylko wtedy, gdy to nie jest zwykły krok w górę
const wuT=e=>warm(e.name,num((e.sets.find(s=>!s.done)||e.sets[0]||{}).w),e.sets.some(s=>s.done));
function exRow(e,ei){const d=e.sets.filter(s=>s.done),k=d.length>0&&d.length===e.sets.length,s=e.sets.find(s=>!s.done)||e.sets[0]||{w:'',r:''};
  return`<button class="exz${k?' ok':''}" data-a="exOtw" data-e="${ei}"><span><b>${esc(label(e.name))}</b><small>${k?serTx(e.name,d):d.length?`${d.length} z ${e.sets.length}`:pl(e.sets.length,'seria','serie','serii')}</small></span>${k?IC.ok:`<i>${noKg(e.name,s.w)||!num(s.r)?'':tgs(e.name,num(s.w),s.r)}</i>${IC.go}`}</button>`}
function exOn(w,e,ei,si,soft){const l=lastSets(e.name,w.id),wu=wuT(e),s=e.sets[si],bwx=BWX.test(e.name),at=`data-e="${ei}" data-s="${si}"`,kon=e.sets.every(s=>s.done);
  return`<div class="ex on"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, opcje"><span>${esc(e.name)}</span>${IC.dots}</button><p>${l?'Ostatnio '+serTx(e.name,l):'Pierwszy raz w dzienniku'}</p>${e.jak||WHYX.has(e.why)?`<p class="up">${esc(whyT(e))}</p>`:''}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<p class="wu" id="wu${ei}"${wu?'':' hidden'}>${wu}</p>`+
    `<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i,i===si)).join('')}${kon?`<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="Jeszcze jedna seria">${IC.plus}</button>`:''}</div>`+
    `<div class="set nx${s.done?' done':''}" ${at}><input inputmode="decimal" aria-label="${bwx?'Dociążenie w kg':'Ciężar w kg'}" placeholder="${bwx?'+kg':'kg'}" value="${esc(cm(s.w))}" data-f="w" ${at}><input inputmode="numeric" aria-label="Powtórzenia" placeholder="powt." value="${esc(s.r)}" data-f="r" ${at}><button class="ok" data-a="tick" ${at} aria-label="Seria zrobiona" aria-pressed="${!!s.done}">${IC.ok}</button>${soft?whIn(e,s):''}${dkT(e,ei,si)}</div>${soft&&!lsGet('fit.kolo')?`<p class="whh" id="whh">Na dole przesuń palcem po liczbie w górę albo w dół. Stuknięcie otwiera klawiaturę.</p>`:''}${!lsGet('fit.popr')&&!s.done&&e.sets.some(s=>s.done)?'<p class="whh">Pomyłka? Stuknij zapisaną serię.</p>':''}</div>`}
function vWorkout(w){
  const cur=curS(w),soft=coarse(),n=w.ex.reduce((n,e)=>n+e.sets.length,0),z=w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0); // bieżąca seria: jej liczby są kołami (na ekranie dotykowym)
  return`<div class="band"><div class="bar wbr"><h1 class="wn${TR.slowo(w.name)>11?' dl':''}">${TR.lam(w.name)}<small><span id="el"></span>${n?` · ${z} z ${pl(n,'serii','serii','serii')}`:''}</small></h1></div></div>`+
    w.ex.map((e,ei)=>cur&&cur[0]===ei?exOn(w,e,ei,cur[1],soft):exRow(e,ei)).join('')+
    `<div class="sec btns wkb"><button class="btn ghost" data-a="exAdd">+ Ćwiczenie</button>${cur||!w.ex.length?`<button class="btn sec2" data-a="finish">Zakończ</button>`:''}</div>`+
    (cur||!w.ex.length?'':`<div class="sec fin"><button class="btn wide" data-a="finish">Zakończ trening</button></div>`)}
/* ---------- seria bez klawiatury ----------
   Na ekranie dotykowym dwie liczby bieżącej serii (pierwszej niezrobionej albo wybranej stuknięciem) są kołami (.wh, niżej): palec w górę dokłada, w dół
   odejmuje, a stuknięcie otwiera klawiaturę. Stuknięcie w kafelek innej serii robi z niej bieżącą. Suwaki pod serią
   (1.22.0 do 1.22.3) zniknęły, bo koło je zastąpiło. Zmiana kilogramów przechodzi na kolejne niezrobione serie z tą samą wartością, a powtórzenia
   zmieniają się tylko w tej jednej serii. */
const wKol=L=>{const t=e=>Math.min(...e.sets.map(s=>s.t||Infinity));return L.map((e,i)=>({e,i,t:t(e)})).sort((a,b)=>a.t-b.t||a.i-b.i).map(x=>x.e)}; // zapisany trening ma ćwiczenia w kolejności, w jakiej naprawdę były robione
let selS=null; // wybrana seria: {x: ćwiczenie (obiekt z treningu), s: numer, v: wynik zrobionej serii w chwili wybrania}
let odz=null; // seria odznaczona przed chwilą: {s, t: kiedy była zrobiona, v: jej wynik, at: kiedy odznaczona}
const wyn=s=>num(s.w)+'×'+num(s.r);
const coarse=()=>matchMedia('(pointer: coarse)').matches,cm=v=>String(v??'').replace('.',','),nil=v=>String(v??'').trim()==='';
const curS=w=>{const i=selS?w.ex.indexOf(selS.x):-1;if(i>=0&&w.ex[i].sets[selS.s])return[i,selS.s];
  for(let e=0;e<w.ex.length;e++){const s=w.ex[e].sets.findIndex(s=>!s.done);if(s>=0)return[e,s]}return null};
const nextS=(w,ei)=>{const x=[w.ex[ei],...w.ex.slice(ei+1)].find(e=>e&&e.sets.some(s=>!s.done));return x?{x,s:x.sets.findIndex(s=>!s.done)}:null}; // po odhaczeniu: dalej to samo ćwiczenie, potem następne
function whR(e,f,v){ // koło: krok, wartość, od której rusza, i czy pole jest jeszcze puste (wtedy start: 40 kg sztangą, 10 kg hantlami, dół zakresu powtórzeń)
  const n=e.name;if(f==='r'){const none=nil(v);return{st:1,none,b:none?range(exReps(e)).lo||8:num(v)}}
  const st=stepFor(n),none=noKg(n,v);return{st,none,b:none?(isBar(n)?40:st<=1?5:/hantl|młotkow|Arnolda/i.test(n)?10:20):num(v)}}
const isBar=n=>BAR.test(n)&&!NOBAR.test(n);
const WHMX={w:999,r:100},whAt=(b,st,n)=>r((n>0?Math.floor(b/st+1e-9)*st+n*st:n<0?Math.ceil(b/st-1e-9)*st+n*st:b)*100)/100; // wartość n kroków od b, po wielokrotnościach kroku
const whNb=(e,f,v)=>{const R=whR(e,f,v),a=whAt(R.b,R.st,-1),z=whAt(R.b,R.st,1);return R.none?['',kg(R.b)]:[a<(f==='r'?1:0)?'':kg(a),z>WHMX[f]?'':kg(z)]}; // sąsiednie wartości w polu: mniejsza nad liczbą, większa pod nią
function wuSet(e,ei){ // rozgrzewka i krążki do nowego ciężaru
  const wu=$('#wu'+ei),x=wuT(e);if(wu&&wu.textContent!==x){wu.textContent=x;wu.hidden=!x}}
function setVal(w,ei,si,f,v,src){ // nowa wartość w serii; za kilogramami idą kolejne niezrobione serie z tym samym ciężarem, za powtórzeniami nic
  const e=w.ex[ei],old=e.sets[si][f],show=j=>{const s=e.sets[j],k=document.querySelector(`.sk[data-e="${ei}"][data-s="${j}"]`),el=document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${j}"]`);
    if(k){k.querySelector('[data-p=w]').textContent=skP(e,s);k.querySelector('[data-p=r]').textContent=s.r||'–';k.setAttribute('aria-label',skA(e,s,j))}if(el&&el!==src)el.value=cm(v)};
  e.sets[si][f]=v;show(si);
  if(f==='w')for(let j=si+1;j<e.sets.length;j++){const x=e.sets[j];if(x.done||String(x.w)!==String(old))break;x.w=v;show(j)}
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
const allT=(e,ei,si)=>{const n=e.sets.filter(s=>!s.done).length;return e.sets[si].done||n<2?'':`<button class="all" data-a="tickAll" data-e="${ei}" aria-label="${esc(short(e.name))}: ${pl(n,'seria zrobiona','serie zrobione','serii zrobionych')}">${IC.ok2}${n<e.sets.length?`jeszcze ${n}`:pl(n,'seria','serie','serii')}</button>`}; // liczba mówi, ile zapisze jedno stuknięcie
const dkT=(e,ei,si)=>`<div class="dkt"><b>${esc(label(e.name))}</b><span>${e.sets[si].done?'Poprawiasz serię '+(si+1):`Seria ${si+1} z ${e.sets.length}`}</span>${allT(e,ei,si)}</div>`;
function moveS(ei,si){ // inna seria staje się bieżąca
  const w=active(),e=w&&w.ex[ei],c=w&&curS(w);if(!e||!e.sets[si]||c&&c[0]===ei&&c[1]===si)return false;
  const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(e.sets[si].done)lsSet('fit.popr','1');selS={x:e,s:si,v:e.sets[si].done?wyn(e.sets[si]):''};render();nxShow();return true}
const dolT=()=>Math.min(...['.dk','.set.nx','.fin','#rest','#nav'].flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!e.hidden&&(e.id||e.className==='dk'||getComputedStyle(e).position==='fixed')).map(e=>e.getBoundingClientRect().top)); // góra tego, co stoi na dole ekranu: pulpit, licznik przerwy, nawigacja
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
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
  return ne.tw!=null?', cel na dziś: '+tgo(e.name,{w:ne.tw,r:ne.tr,why:ne.why}):''}
const rfOpts=n=>{const y=today().slice(0,4),seen=new Set([today()]);return`<option value="${today()}">dziś (tylko nowe treningi)</option>`+sessions(n).filter(s=>!seen.has(s.date)&&seen.add(s.date)).slice(0,40).map(s=>`<option value="${s.date}">${dshort(s.date)}${s.date.slice(0,4)!==y?' '+s.date.slice(0,4):''}: ${tgs(n,s.w,s.r)}</option>`).join('')}; // do "Licz rekord od": dziś albo dzień któregoś treningu
/* Przegląd celu co 4 tygodnie (core/cele.js review): tylko dla celu ze wzoru (S.settings.band i prof.at), raz na 4 tygodnie.
   Okno 28 dni, pierwszy przegląd 7 + 28 dni po zmianie celu; „Poczekaj 4 tygodnie” i „OK” ustawiają prof.next. */
function revNow(){const g=S.settings,pr=g.prof||{};
  if(!(g.kcal>0)||!g.band||!pr.at||pr.preg||(pr.next&&today()<pr.next))return null;
  const due=[shift(pr.at,35),pr.next||''].sort().pop(),n0=dayNo(today())-dayNo(due);if(n0<0)return null;
  const T0=shift(today(),-(n0%7)); // wynik liczony raz na tydzień od terminu przeglądu, więc karta nie zmienia zdania z dnia na dzień
  const T=dayNo(T0),ws=[...Array(7)].map((_,i)=>day(shift(T0,-i)).weight).filter(x=>x>0),w=ws.length?ws.sort((a,b)=>a-b)[ws.length>>1]:lastW(); // mediana: jedna literówka w wadze nie zmienia celu
  if(!w)return null;const P=fromProf(pr,w,new Date().getFullYear()),pl=plan(P);if(pl.blocked)return null;
  const days=[...Array(28)].map((_,i)=>{const k=shift(T0,i-27),x=S.days[k]||{},it=x.items||[];return{d:dayNo(k),w:x.weight>0?x.weight:null,kcal:it.length?tot(it).kcal:null}});
  const res=review({days,today:T,since:dayNo(pr.at)+7,prof:P,target:g.kcal,plannedRate:pl.rate});
  return['woda','info','bezzmian','propozycja'].includes(res.kind)?{...res,pl}:null}
const kgw=x=>d1(Math.abs(x))+'\u00a0kg';
const trendTxt=v=>{const a=v.slopeKgWk,pl=v.plannedKgWk,dir=Math.abs(a)<0.05?'stoi w miejscu':(a<0?'spada o ':'rośnie o ')+kgw(a)+' tygodniowo';
  return`Twoja waga ${dir}, a plan zakłada ${pl?(pl<0?'spadek o ':'wzrost o ')+kgw(pl)+' tygodniowo':'utrzymanie wagi'}.`};
function revCard(v){if(!v)return'';
  const t=v.kind==='woda'?'Waga w ostatnich tygodniach skacze bardziej, niż pozwala tłuszcz: to woda, sól albo glikogen. Cel zostaje, sprawdzimy go za 4 tygodnie.'
    :v.kind==='info'?trendTxt(v)+' Wpisuj posiłki przez 4 tygodnie, a aplikacja dopasuje cel do Twoich liczb.'
    :v.kind==='bezzmian'?trendTxt(v)+(v.low?` Cel ${S.settings.kcal} kcal zostaje. ${TXT.dolna}`:` Cel ${S.settings.kcal} kcal pasuje, zostaje bez zmian.`)
    :trendTxt(v)+` Proponujemy ${v.to} zamiast ${v.from} kcal.${(v.np.notes||[]).includes('podloga')?' '+TXT.dolna:''}`;
  return`<div class="sec"><div class="sh"><h2>Przegląd celu</h2></div><div class="card nag"><p class="cap" style="padding:0">${t}</p><div class="btns">${v.kind==='propozycja'?'<button class="btn sec2" data-a="revOk">Przyjmij</button><button class="btn sec2" data-a="revWait">Poczekaj 4 tygodnie</button>':'<button class="btn sec2" data-a="revWait">OK</button>'}</div></div></div>`}
function vPostep(){
  const wk=Object.keys(S.days).filter(k=>S.days[k].weight).sort(),wp=yr(wk.slice(-60).map(k=>({x:dshort(k),y:S.days[k].weight,k})));
  const lastW=wk.length?S.days[wk[wk.length-1]].weight:null,first=wp.length?wp[0].y:null;
  let h=`<div class="band plain"><div class="bar"><h1 style="text-align:left;padding-left:4px">Postęp</h1><button class="ib" data-a="settings" aria-label="Ustawienia">${IC.gear}</button></div></div>`;
  h+=nwCard()+revCard(revNow());
  h+=`<div class="sec"><div class="sh"><h2>Waga</h2><span>${lastW?d1(lastW)+'\u00a0kg'+(wp.length>1?' ('+(lastW-first>0?'+':'')+d1(lastW-first)+'\u00a0kg)':''):''}</span></div><div class="card">${line(wp,v=>d1(v))||`<div class="empty">Zapisz wagę w co najmniej dwóch dniach, a zobaczysz wykres.</div>`}${wBox(day(today()).weight,lastW)}</div></div>`; // waga pierwsza: niżej klawiatura zasłania „Zapisz wagę”, a ekran jest za krótki, żeby przewinąć
  h+=regular();
  return h;
}
function render(){
  whDrop();$('#v').innerHTML=tab==='dieta'?vDieta():tab==='trening'?vTrening():vPostep();
  $('#nav').innerHTML=[['dieta','Dieta',IC.food],['trening','Trening',IC.gym],['postep','Postęp',IC.chart]].map(t=>`<button data-a="tab" data-t="${t[0]}" aria-current="${tab===t[0]}">${t[2]}${t[1]}</button>`).join('');
  tick();upBar();PLY.paint($('#v'));
}
let restEnd=+lsGet('fit.rest')||0,restLen=+lsGet('fit.restLen')||0,actx=null,resting=false,wl=null;
let wlp=false;
async function wake(on){ // w czasie przerwy (albo całego treningu, gdy tak w Ustawieniach) ekran nie gaśnie, więc odliczanie zostaje na wierzchu (iOS 18.4+ także w aplikacji z ekranu początkowego)
  if(wlp)return;wlp=true;
  try{if(on&&S.settings.awake!==0&&'wakeLock' in navigator&&!document.hidden){if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}
    else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}finally{wlp=false}}
function beep(){try{if(!actx)return;const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.35)}catch(e){}}
function tick(){
  const a=active(),el=$('#el');if(a&&el){const s=Math.floor((Date.now()-a.start)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  const left=Math.ceil((restEnd-Date.now())/1000),rb=$('#rest');
  const over=Date.now()-restEnd,end=!(left>0)&&!!a&&restEnd>0&&over<18e4; // po przerwie przez 3 minuty licznik czasu ponad przerwę
  if(left>0&&a){rb.hidden=false;rb.classList.remove('end');$('#restl').textContent='Przerwa';$('#restt').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');$('#restp').style.width=(restLen>0?Math.max(0,Math.min(100,(restEnd-Date.now())/restLen*100)):0)+'%'}
  else if(end){rb.hidden=false;rb.classList.add('end');$('#restl').textContent='Koniec przerwy';$('#restt').textContent='+'+Math.floor(over/6e4)+':'+String(Math.floor(over/1e3)%60).padStart(2,'0');$('#restp').style.width='0%';if(resting)beep()}
  else{rb.hidden=true;rb.classList.remove('end');if(resting&&a&&restEnd)beep()}
  resting=left>0&&!!a;document.body.classList.toggle('resting',resting||end);
  if(a&&S.settings.awake===2){if(!wl||wl.released)wake(true)}else if(!resting&&!end&&wl)wake(false);
}
setInterval(tick,1000);

/* ---------- aktualizacja ----------
   Przy otwarciu i powrocie do aplikacji (najwyżej co 10 minut) pytam serwer o numer wersji. Gdy jest nowsza, service worker pobiera
   komplet plików, a potem strona odświeża się sama, o ile niczego nie przerwie: bez trwającego treningu, otwartego arkusza i dotknięcia
   ekranu od otwarcia. Inaczej czeka pasek „Nowa wersja gotowa” z „Odśwież”; w trakcie treningu nie ma nawet paska.
   Stan i „Sprawdź teraz” są też w Ustawieniach → O aplikacji. Wpisy leżą w pamięci urządzenia (platform/store.js), poza plikami aplikacji. */
const up={v:'',dl:'',at:0,busy:0,err:0,no:'',touch:0}; // v: nowsza wersja gotowa, dl: nowsza jeszcze się pobiera, no: odświeżenie do tej wersji już raz nic nie dało
const vNew=(a,b)=>{const x=a.split('.'),y=b.split('.');for(let i=0;i<3;i++)if(+(x[i]||0)!==+(y[i]||0))return+(x[i]||0)>+(y[i]||0);return false};
const pageV=t=>(String(t).match(/ui\/app\.js\?v=(\d+\.\d+\.\d+)/)||[])[1]||'';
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
function upBar(){const on=!!up.v&&!active(),nw=nwI>=0&&!on&&!active();$('#upd').hidden=!on;$('#nwp').hidden=!nw;if(nw){const n=nwKol().length;$('#nwt').textContent=`Co nowego: ${nwI+1}\u00a0z\u00a0${n}`;$('#nwp [data-a=nwGo]').textContent=nwI+1<n?'Dalej':'Koniec'}document.body.classList.toggle('upd',on||nw)}
function upDraw(){upBar();const c=$('#verc');if(c)c.innerHTML=verCard()}
const verCard=()=>`<b>Wersja ${VER}</b>`+(NATIVE?'':`<p class="cap" style="padding:4px 0 0" role="status">${up.v?`Nowa wersja ${up.v} jest gotowa.${active()?' Trening zostanie tak, jak jest.':''}`:up.dl?`Jest nowa wersja ${up.dl}, pobieram ją.`:up.busy?'Sprawdzam, czy jest nowsza.':up.err?'Nie udało się sprawdzić, pewnie brak internetu.':up.at?`To najnowsza wersja, sprawdzone o ${hm(up.at)}.`:''}</p><p class="cap" style="padding:6px 0 0">Szlif sprawdza to sam przy otwarciu i odświeża się, gdy nie trwa trening. Aktualizacja nie rusza wpisów.</p><div class="btns">${up.v?'<button class="btn" data-a="upNow">Odśwież teraz</button>':`<button class="btn sec2" data-a="upCheckNow"${up.busy?' disabled':''}>Sprawdź teraz</button>`}</div>`);
function upStart(){if(NATIVE)return;const t=lsGet('fit.upd');if(t){lsSet('fit.upd','');if(vNew(t,VER))up.no=t}
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{up.touch=1},{capture:true,passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;up.touch=0;if(up.v)upAuto();else upCheck()});
  if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(up.dl&&!up.busy)upCheck(true)});
  setTimeout(upCheck,1500);setInterval(()=>{if(!document.hidden)upCheck()},18e5)}

/* ---------- co nowego ----------
   Lista jest w core/nowosci.js. Karta stoi u góry każdej zakładki, dopóki ktoś jej nie otworzy albo nie schowa (fit.nowe: do której wersji nowości są obejrzane);
   w trakcie treningu jej nie ma. „Pokaż” prowadzi prosto do rzeczy i podświetla ją, a pasek nad nawigacją idzie do następnej, więc całość można obejrzeć po kolei.
   Kto pierwszy raz uruchamia Szlif, nie widzi karty: dla niego nowe jest wszystko. */
let nwOd=lsGet('fit.nowe')||(prevV?'0':VER),nwS=[],nwI=-1; // nwS: rzeczy nowe w tej sesji, stoją na górze listy; nwI: która jest teraz pokazywana
if(!lsGet('fit.nowe')&&!prevV)lsSet('fit.nowe',VER);
const nwMa=x=>x.k!=='uwagi'||!!uwAdr(),nwOk=()=>{nwOd=VER;lsSet('fit.nowe',VER)};
const nwR=new Set,nwGr=g=>NOWE.filter(x=>x.g===g&&nwMa(x)&&!(nwS.length<7&&nwS.includes(x))),nwIle=(g,L)=>nwR.has(g)||L.length<5?L.length:3; // lista rośnie z każdą wersją, więc starsze rzeczy w grupie czekają pod „Starsze” (nwR: grupy rozwinięte)
const nwKol=()=>[...(nwS.length<7?nwS:[]),...GRUPY.flatMap(([g])=>{const L=nwGr(g);return L.slice(0,nwIle(g,L))})].filter(x=>NWG[x.k]);
function nwCard(){const L=nowsze(nwOd).filter(nwMa),n=L.length;if(!n||active())return'';
  return`<div class="sec"><div class="nwk"><button class="nwo" data-a="nowe"><span class="fh">Co nowego</span>${L.slice(0,3).map(x=>`<b>${esc(x.t)}</b>`).join('')}${n>3?`<b>i jeszcze ${pl(n-3,'rzecz','rzeczy','rzeczy')}</b>`:''}<small>Stuknij, a pokażę, gdzie to jest</small></button><button class="ib" data-a="nwX" aria-label="Schowaj">${IC.x}</button></div></div>`}
const nwRow=x=>`<div class="row"><div>${esc(x.t)}<small>${esc(x.o)}</small><small class="gdz">${esc(x.w)}</small></div>${NWG[x.k]?`<button class="btn sec2" data-a="nwGo" data-k="${x.k}">Pokaż</button>`:''}</div>`;
const nwSek=(t,L,g)=>{const n=g?nwIle(g,L):L.length;return L.length?`<p class="fh">${t}</p><div class="card">${L.slice(0,n).map(nwRow).join('')}${n<L.length?`<button class="row" data-a="nwSt" data-g="${g}"><div>Starsze (${L.length-n})</div></button>`:''}</div>`:''};
const nwDod=()=>{const h=new Date().getHours();tab='dieta';cur=today();render();A.add({m:h<11?0:h<17?1:2})},nwSk=k=>{const b=lsGet('fit.skan')||'';nwDod();A.skan({k});lsSet('fit.skan',b)}; // samo oglądanie nie zmienia zapamiętanej zakładki skanowania
// dokąd prowadzi „Pokaż”: otwiera miejsce i oddaje to, co ma się tam podświetlić
const NWG={
  etykieta(){nwSk('etykieta');return'#sheet label.btn'},
  palec(){nwDod();portion({...BASE.find(f=>kes(f).r==='pizza')});return'#sheet .kes'},
  porcje(){nwDod();portion({...BASE.find(f=>f.kcal===884)});return'#sheet .kes'}, // oliwa: łyżeczki zamiast 100 g
  mail(){tab='dieta';cur=today();render();return'#v prz-n'},
  trening(){trSel=null;tab='trening';render();scrollTo(0,0);return'#v .plk'},
  podaj(){tab='trening';render();const x=rutyny()[0];if(!x){A.trPlus();return'#sheet [data-a=podSkan]'}A.editR({id:x.id});return'#sheet [data-a=podaj]'}, // bez planu: miejsce, w którym odbiera się cudzy
  kciuk(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);return'#v .dk'},
  ruchomy(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);if($('.klk')){klI=0;klRys();return'#v .klk.on'}return'#v .plk'},
  plyty(){tab='trening';render();if(wsorted().some(w=>w.end&&!w.kind))A.histAll({v:'p'});return'#sheet .alb'},
  pasek(){tab='dieta';cur=today();render();return'#v .dzp'},
  sila(){trSel=null;tab='trening';render();return'#v .pg'},
  liczby(){tab='postep';render();return'#v .wst .nbv'},
  sedzia(){SET.trening();return'#sedzK .btn'},
  historia(){SET.dane();return'#sheet [data-a=hsNew]'},
  jezyk(){SET.info();return'#sheet [data-a=lang]'},
  uwagi(){A.settings();return'#sheet .uwr'},
  // tylko po polsku (POLSKIE w core/nowosci.js)
  paragon(){nwSk('paragon');return'#sheet label.btn'},
  zdanie(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  lista(){tab='dieta';cur=today();render();return'#v [data-a=zak]'},
  lodowka(){tab='dieta';cur=today();render();return'#v [data-a=zLod]'},
  plan(){tab='trening';render();A.zpNew();return'#zpt'},
  stol(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'}, // ramka na polu: wyniki pod nim rysują się drugi raz, gdy wczyta się baza
  miejsca(x){return NWG.stol(x)},
  zamowienie(){return NWG.paragon()}
};
function tu(el){const sh=$('#sheet'),w=sh.contains(el),q=el.getBoundingClientRect(); // w arkuszu przewija się sam arkusz: scrollIntoView na iPhonie rusza też stronę pod nim
  if(w){const s=sh.getBoundingClientRect();if(q.top<s.top+60||q.bottom>s.bottom-20)sh.scrollTop+=q.top-s.top-s.height/3}else scrollTo({top:scrollY+q.top-innerHeight/3,behavior:calm()});
  document.querySelectorAll('.tu').forEach(e=>e.classList.remove('tu'));el.classList.add('tu');setTimeout(()=>el.classList.remove('tu'),3e3)}

/* ---------- promocje z gazetek ----------
   Plik promocje.json leży obok aplikacji i aktualizuję go dwa razy w tygodniu. Dopasowanie do tego,
   co jesz, liczy się w telefonie: dziennik nigdzie nie wychodzi. */
let PROMO=null,promoAt=0,pf='';
try{PROMO=JSON.parse(lsGet('fit.promo')||'null')}catch(e){}
async function loadPromo(){
  if(Date.now()-promoAt<36e5)return;promoAt=Date.now();
  try{const res=await fetch('promocje.json',{cache:'no-cache'});if(!res.ok)throw 0;const j=await res.json();if(!j||!Array.isArray(j.items))throw 0;
    const ch=JSON.stringify(j)!==JSON.stringify(PROMO);PROMO=j;lsSet('fit.promo',JSON.stringify(j));if(ch&&tab==='dieta')softRender()}catch(e){promoAt=0}
}
function promos(){ // promocje aktualne i nadchodzące, z liczbą razy, gdy w ostatnich 30 dniach w dzienniku było coś pasującego, i z oznaczeniem ulubionych
  const t=today(),from=shift(t,-30),names=[],fv=favOn().map(f=>f.name);
  for(const k in S.days)if(k>=from&&k<=t)for(const i of S.days[k].items)names.push(i.name);
  return(PROMO&&PROMO.items||[]).filter(x=>x.to>=t).map(x=>({...x,hits:names.filter(n=>pmatch(x,n)).length,fav:fv.some(n=>pmatch(x,n))?1:0,pp:ppro(x)}));
}
const promoFor=name=>{const t=today();return(PROMO&&PROMO.items||[]).find(x=>x.to>=t&&x.from<=shift(t,3)&&pmatch(x,name))};
function promoRow(x){
  const extra=[x.fav?'pasuje do ulubionych':'',x.pp?'ok. '+zl(x.pp)+' za 100 g białka':'',x.hits?'w Twoich posiłkach '+pl(x.hits,'raz','razy','razy')+' w ostatnim miesiącu':''].filter(Boolean).join(' · ');
  return`<div class="row"><div>${x.fav?IC.st:''}${nb(esc(x.n))}<small>${esc(x.s)} · ${when(x)}${x.cond?' · '+esc(x.cond):''}</small>${extra?`<small class="hot">${extra}</small>`:''}</div><div class="pp"><b>${zl(x.pr)}</b><small>za ${esc(x.u)}${offTxt(x)?' · '+offTxt(x):''}</small></div></div>`;
}
function promoCard(){ // [dopisek, karta]
  if(cur!==today()||!S.settings.promo)return null;const L=promos();if(!L.length)return null;
  const mine=mineP(L),top=mine.length?mine.slice(0,3):L.filter(x=>x.pp&&x.from<=today()).sort((a,b)=>a.pp-b.pp).slice(0,3);
  return top.length?[mine.length?'na to, co jesz':'najtańsze białko teraz',`<div class="card">${top.map(promoRow).join('')}<button class="row addrow" data-a="promos">Wszystkie promocje (${L.length})</button></div>`]:null;
}
function zakSek(){const z=zakCard(),p=promoCard();return z||p?`<div class="sec zks"><div class="sh"><h2>${z?'Zakupy':'Promocje'}</h2><span>${p?(z?'promocje ':'')+p[0]:''}</span></div>${z}${p?p[1]:''}</div>`:''} // lista i promocje w jednym miejscu
/* ---------- zakupy (core/zakupy.js) ----------
   Lista z tego, co zwykle się je. Odhaczone w sklepie jest od razu w „Kupione ostatnio”, więc paragon nie jest potrzebny. Niedokończona lista jest w pasku nad posiłkami,
   a propozycja nowej przerywaną linią na dole, razem z promocjami. */
const PR=()=>S.settings.promo&&PROMO&&PROMO.items||[];
const zkWid=()=>pozycjeL().filter(x=>x.t||x.ok||iloscL(x)>0),zkTrwa=()=>{const g=glowa();if(!g||shift(g.d,Math.max(g.dni,7))<today())return false;const L=zkWid();return L.length>0&&L.some(x=>!x.ok)};
let zkN=null; // propozycja nowej listy: liczona raz na dzień i po zmianie wpisów
function zkNowa(){const k=today()+S.savedAt;if(!zkN||zkN.key!==k)zkN={key:k,...lista()};return zkN}
function zakD(){if(!zkTrwa())return'';const L=zkWid(),n=L.filter(x=>x.ok).length;return dzB('Zakupy',`${n} z ${L.length}`,`data-a="zak" aria-label="Zakupy: ${n} z ${L.length} w koszyku"`,IC.r)}
function zakCard(){if(cur!==today()||zkTrwa())return'';const g=glowa();if(g&&shift(g.d,g.dni-1)>today())return'';
  const L=zkNowa().L.filter(x=>ile(x,7)>0).sort((a,b)=>b.cz-a.cz);if(L.length<4)return'';
  return`<button class="row tpl" data-a="zak"><div><b class="tl">Lista na tydzień</b>${L.slice(0,4).map(x=>esc(krotko(x.name))).join(' · ')}${L.length>4?' i '+(L.length-4)+' więcej':''}</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`}
const krotko=n=>short(n).replace(/ (surow[aey]|naturaln[aey]|such[aey]|biał[aey] such[aey])$/,'');
const zkIl=(x,dni)=>x.n!=null?x.n:ile(x,dni||glowa().dni),zkL=n=>String(Math.round(n*100)/100).replace('.',',');
function zkRow(x,teraz){const p=x.t?null:promo(x.name,PR()),mr=!x.t&&x.sek===2&&glowa().dni>4&&/^(drob|mieso|ryby)$/.test(grp(x.name))&&termin(x.name)<=4&&zkIl(x)*x.j.g>=500;
  return`<div class="row qa zk${x.ok?' ok':''}${teraz?' teraz':''}" data-id="${esc(x.id)}"><button class="qx" data-a="zkOk" data-id="${esc(x.id)}" aria-pressed="${!!x.ok}"><span class="ptk">${IC.ok}</span><span><span class="pn2">${esc(krotko(x.name))}</span>${p?`<small class="hot">${esc(promoTxt(p))}</small>`:''}${mr?'<small>część od razu zamroź</small>':''}</span></button>${drgIn()}${x.t?'':pas('zk',zkL(zkIl(x)),jm(x.j),`data-id="${esc(x.id)}"`)}</div>`}
const zkTyt=()=>{const L=zkWid(),n=L.filter(x=>x.ok).length;return n?`Zakupy ${n} z ${L.length}`:'Zakupy'};
let zkB=null,zkZ=null,zkNie=new Set; // propozycje: białko do celu i zamiana na mięso w promocji; zkNie: odrzucone albo już wzięte
function zakShow(top){const g=glowa();if(!g)return;const W=wszystkieL(),L=zkWid(),sk=sklepy(L.filter(x=>!x.t),PR()),kosz=L.filter(x=>x.ok).length,maja=new Set(L.map(x=>x.id)),y=top?0:$('#sheet').scrollTop;
  zkB=!kosz&&!zkNie.has('b')?bialko(g.dni,PR(),today(),maja):null;zkZ=!kosz&&!zkNie.has('z')?zamiana(L,PR()):null;
  const jest=pozycjeL().filter(x=>!x.t&&!x.ok&&!(iloscL(x)>0)),sz=W.filter(x=>x.m&&!x.kap),kap=W.filter(x=>x.m&&x.kap),chip=x=>`<button data-a="zkPlus" data-id="${esc(x.id)}">+ ${esc(krotko(x.name))}</button>`;
  const prop=(a,t,o,s)=>`<button class="row tpl" data-a="${a}"><div><b class="tl">${t}</b>${o}${s?`<small class="hot">${s}</small>`:''}</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`;
  sheet(zkTyt(),`<div class="card"><div class="row qa it"><div class="qx">Na ile dni<small>liczone z tego, co zwykle jesz</small></div>${pas('zkd',g.dni,g.dni===1?'dzień':'dni')}</div></div>`+
    `<p class="cap" id="zkc">${kosz&&kosz===L.length?'Wszystko w koszyku. Posiłki z tych rzeczy czekają już na Diecie.':kosz?'Odhaczone jest od razu w „Kupione ostatnio”. Paragon niepotrzebny.':sk.length?'Promocje na rzeczy z listy: '+sk.map(([s,n])=>esc(s)+' '+n).join(' · '):'Odhacz w sklepie, a paragon nie będzie potrzebny.'}</p>`+
    (zkB?prop('zkBialko',`Do celu brakuje ok. ${zkB.br} g białka dziennie`,esc(krotko(zkB.x.name))+' '+ilTxt(ile(zkB.x,g.dni),zkB.x.j),zkB.pr?esc(promoTxt(zkB.pr)):''):'')+
    (zkZ?prop('zkZam',`Zamiast: ${esc(krotko(zkZ.z.name))}`,esc(krotko(zkZ.x.name))+' '+ilTxt(iloscL(zkZ.x),zkZ.x.j),esc(promoTxt(zkZ.pr))):'')+
    SEK.map((s,i)=>{const a=L.filter(x=>x.sek===i);return a.length?`<p class="fh">${s}</p><div class="card zkk">${a.map(x=>zkRow(x)).join('')}</div>`:''}).join('')+
    `<div class="zkd"><input id="zkq" placeholder="Dopisz, np. papier toaletowy" autocomplete="off" enterkeyhint="done" aria-label="Dopisz do listy" maxlength="60"><button class="btn" data-a="zkDop">Dodaj</button></div>`+
    (sz.length?`<label>Sprawdź w domu, czy jest</label><div class="chips zkh">${sz.map(chip).join('')}</div>`:'')+(jest.length?`<label>Pewnie jeszcze masz</label><div class="chips zkh">${jest.map(chip).join('')}</div>`:'')+(kap.length?`<label>Zachcianki</label><div class="chips zkh">${kap.map(chip).join('')}</div>`:'')+
    `<button class="btn ghost wide" data-a="zkOd" style="margin-top:14px">Ułóż listę od nowa</button>`,`<button class="ib" data-a="zkWys" aria-label="Wyślij listę">${IC.sh}</button>`);
  if(y)$('#sheet').scrollTop=y}
function zkZrob(){const z=zkNowa();S.lista={_:{id:'_',d:today(),dni:(glowa()||{}).dni||7}};let o=0;for(const x of z.L)S.lista[x.id]={...x,o:o++};for(const x of z.moze)S.lista[x.id]={...x,m:1,o:o++};zkNie=new Set;persist()}
/* ---------- stół: święta i imprezy bez liczenia (core/stol.js) ----------
   W sam dzień cichy wiersz, następnego pytanie, a pod nim stół: talerz na potrawę, stuknięcie to zwykła porcja, następne to dokładka.
   Pusty talerz na końcu jest na to, czego na stole brakuje. Stół stoi w miejscu: zmienia się tylko stuknięty talerz i pasek na dole. */
let sT=null; // {k dzień, t rodzaj, o ostatnio stuknięta potrawa, wz potrawy dostawione z „Inne danie”, inne: rozwinięte}
const ST={zupa:'M3 11h18a9 9 0 0 1-18 0zM8.5 8c0-2 2-2 2-4M13.5 8c0-2 2-2 2-4',pierog:'M2.5 16a9.5 9.5 0 0 1 19 0zM6 12.6l1.6 1.3M9.6 10.2l.9 1.9M14.4 10.2l-.9 1.9M18 12.6l-1.6 1.3',ryba:'M2.5 12c4-6.5 10-6.5 14 0-4 6.5-10 6.5-14 0zM16.5 12L21.5 7.5v9zM7 11v.6M11 9.5c1 1.6 1 3.4 0 5',
  miska:'M3 12h18a9 8 0 0 1-18 0zM5.5 12c.3-3 2-4 3.5-3.5.5-2.4 4.5-2.4 5 0 2-.7 4 .5 4.5 3.5',rolada:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 12a1.6 1.6 0 1 1 1.7 1.7A3.8 3.8 0 1 1 9 9.7a5.9 5.9 0 1 1 8.6 5.6',ciasto:'M3 19v-6.5L14 6c4 0 7 3 7 6.5V19zM3 12.5h18M3 16h18',
  szklanka:'M6 3.5h12L16.5 20.5h-9zM6.6 9.5h10.8',kieliszek:'M7 3h10c.4 6-1.5 9-5 9s-5.4-3-5-9zM12 12v8M8 20.5h8',mieso:'M3.5 13.5C3.5 8 9 4.5 14 5s7 4 6 8.5-6 6.5-10.5 6.5-6-2.5-6-6.5zM14.5 9.2a1.7 1.7 0 1 0 .1 0',kielbasa:'M4 7a2.7 2.7 0 0 1 5.4 0c0 4.5 3 7.6 7.6 7.6a2.7 2.7 0 0 1 0 5.4C9.5 20 4 14.5 4 7z',
  jajko:'M12 3c4 0 6.5 6 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 9 8 3 12 3zM12 10.8a2.8 2.8 0 1 0 .1 0',paczek:'M12 3.5a8.5 8.5 0 1 0 .1 0M12 9.5a2.5 2.5 0 1 0 .1 0M7 9l1 .8M16 7.5l-.6 1M17 14l-1-.5M9 17l.5-1',chrust:'M3 7.5c7 0 11 9 18 9M3 16.5c7 0 11-9 18-9M3 7.5v9M21 7.5v9',chleb:'M6 19.5v-8C4 11 3.5 9.5 3.5 8.5 3.5 5.5 7 4 12 4s8.5 1.5 8.5 4.5c0 1-.5 2.5-2.5 3v8z',
  pizza:'M3.5 6C9 3 15 3 20.5 6L12 21.5zM10 9.5v.6M14 10.5v.6M12 14.5v.6',tort:'M4 20.5v-7h16v7zM6 13.5v-4h12v4M12 9.5V6M12 3v.6M4 17h16',piernik:'M12 20.5C4.5 15 3 11.5 3 8.7 3 6 5 4.5 7.3 4.5c2.2 0 3.9 1.3 4.7 3.3.8-2 2.5-3.3 4.7-3.3C19 4.5 21 6 21 8.7c0 2.8-1.5 6.3-9 11.8z',
  koreczek:'M12 2v20M7.5 5.5h9v4.5h-9zM7.5 14a4.5 3.2 0 1 0 9 0 4.5 3.2 0 1 0-9 0',mandarynka:'M12 7a7 7 0 1 0 .1 0M12 7c0-2.5 2-4 4.5-4 0 2.5-2 4-4.5 4zM9 12v.6M13 16v.6',oplatek:'M5 3.5h14v17H5zM12 7v10M8 9.5l8 5M16 9.5l-8 5'};
const stSvg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ST[n]||ST.miska}"/></svg>`;
const stP=()=>{const{L,I}=potrawy(sT.t);return[...L,...I.filter(x=>sT.wz.has(x.k)||ileNa(sT.k,sT.t,x))]},stX=n=>{const{L,I}=potrawy(sT.t);return[...L,...I].find(x=>x.k===n)};
const stIl=(x,v)=>zkL(v)+' '+jedS(x.u,v),stTyt=()=>{const s=stan(sT.k,sT.t),n=(swieto(sT.k)||{}).t===sT.t?swieto(sT.k).n:STOLY[sT.t].n;return s.n?s.n>s.z?`${n}: ${pl(s.n,'danie','dania','dań')}`:`${n} ${s.n} z ${s.z}`:n};
function stTal(x,teraz){const v=ileNa(sT.k,sT.t,x);
  return`<div class="tal${v?' on':''}${teraz?' teraz':''}"><button data-a="stTal" data-n="${esc(x.k)}" aria-pressed="${!!v}">${v?`<b>${zkL(v)}</b><i>${jedS(x.u,v)}</i>`:stSvg(x.ic)}<span>${esc(x.k)}</span></button>${drgIn()}</div>`}
function stKon(){const s=stan(sT.k,sT.t),w=sT.t==='wigilia';return w&&s.n>=12?'<b>12 z 12</b>Szczęście na cały rok załatwione':w?'Puste nakrycie, jak co roku. Na danie, którego tu nie ma.':'Czegoś brakuje? Dostaw talerz.'}
function stBar(){const x=sT.o&&stX(sT.o),v=x?ileNa(sT.k,sT.t,x):0,s=stan(sT.k,sT.t);
  return`<div class="card"><div class="row qa it">${v?`<div class="qx">${esc(x.k)}<small>${r(x.kcal*x.g*v/100)} kcal</small></div>${pas('st',zkL(v),jedS(x.u,v))}<button class="ib" data-a="stZdej" aria-label="Zdejmij ze stołu: ${esc(x.k)}">${IC.x}</button>`:`<div class="qx">Stuknij, co było na talerzu.<small>Drugie stuknięcie to dokładka.</small></div>`}</div></div>`+
    (s.n||sT.t!=='wigilia'?`<button class="btn wide" data-a="stGot">Gotowe${s.n?' · '+r(s.kcal)+' kcal':''}</button>`:`<button class="btn wide" data-a="stTroche">Wszystkiego po trochu</button>`)}
function stolShow(top){const{I}=potrawy(sT.t),y=top?0:$('#sheet').scrollTop,P=stP(),jest=new Set(P.map(x=>x.k));
  sheet(stTyt(),`<div class="stol">${P.map(x=>stTal(x)).join('')}<div class="tal pus"><button data-a="stInne" aria-expanded="${!!sT.inne}">${IC.plus}<span>Inne danie</span></button></div><p class="stk2">${stKon()}</p></div>`+
    (sT.inne?`<div class="chips sti">${I.filter(x=>!jest.has(x.k)).map(x=>`<button data-a="stPlus" data-n="${esc(x.k)}">${esc(x.k)}</button>`).join('')}<button class="more" data-a="stSzuk">Szukaj innego</button></div>`:'')+
    `<div class="sbar">${stBar()}</div>`,'',null,'sst');
  if(y)$('#sheet').scrollTop=y}
function stOdsw(x){const i=stP().findIndex(y=>y.k===x.k),el=document.querySelectorAll('#sheet .tal')[i]; // bez rysowania całego stołu: palec stuka dalej w to samo miejsce
  if(el)el.outerHTML=stTal(x,1);$('#sheet .stk2').innerHTML=stKon();$('#sheet .sbar').innerHTML=stBar();$('#sheet .top h2').textContent=stTyt();render();stSzcz()}
const stSzcz=()=>{const n=stan(sT.k,sT.t).n>=12,b=sT.t==='wigilia'&&n&&!sT.sz;sT.sz=n;if(b)$('#sheet').scrollTo({top:1e4,behavior:calm()})}; // dwunasta potrawa: wjeżdża napis pod stołem
const stUst=(x,v)=>{ustaw(sT.k,sT.t,x,v,uid);put('days',sT.k)};
const stW=(k,l,o,a='')=>`<div class="sec"><div class="row tpl qa"><button class="qx" data-a="stol" data-k="${k}"><b class="tl">${l}</b>${o}</button>${a||`<span class="tpp" aria-hidden="true">${IC.plus}</span>`}</div></div>`;
function zalStol(){const z=zaleglyStol(cur);return z&&!(swieto(cur)&&day(cur).stol)?stW(z.k,`${dlabel(z.k)} · ${z.n}`,STOLY[z.t].q+' Stuknij i zapisane.',`<button class="ib" data-a="stPom" data-k="${z.k}" aria-label="Pomiń">${IC.x}</button>`):''} // pytanie o wczorajszy stół
function stolRow(){const s=swieto(cur),w=stW; // ciche wiersze: dzisiejsze święto, zapisany stół
  if(s&&day(cur).stol){const q=stan(cur,s.t);return w(cur,`${s.n} · ${pl(q.n,'danie','dania','dań')}`,`${r(q.kcal)} kcal. Stuknij, żeby coś dopisać.`)}
  if(cur!==today())return s&&cur<today()?w(cur,s.n,STOLY[s.t].q):'';
  if(s&&Object.keys(S.days).some(k=>k>=shift(cur,-14)&&S.days[k].items.length))return w(cur,`Dziś · ${s.n}`,STOLY[s.t].d);
  const y=shift(cur,-1),b=day(y).stol&&swieto(y);return b?w(y,`Wczoraj · ${b.n} · ${r(stan(y,b.t).kcal)} kcal`,'Zapisane. Dziś zwykły dzień, nie ma czego odrabiać.'):''}
function stolSzuk(q){const t=slowoStol(q);return t&&!swapItem&&!parItem?`<button class="row tpl" data-a="stol" data-k="${cur}" data-t="${t}"><div><b class="tl">Cały stół: ${STOLY[t].n}</b>${STOLY[t].L.slice(0,4).join(' · ')} i więcej</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`:''}
function wagaCard(){if(cur!==today()||(S.settings.stol||{})['w'+cur])return'';const p=prawda(cur);if(!p)return'';const co=p.co==='Pierogi'?'pierogów':'pączków';
  return`<div class="sec"><div class="card waz"><button class="ib" data-a="stWaga" aria-label="Zamknij">${IC.x}</button><h3>+${d1(p.kg)}\u00a0kg. Spokojnie.</h3><p>Żeby to był tłuszcz, trzeba by zjeść ok. <b>${p.szt} ${co}</b> ponad potrzeby.${p.byl?` Było ich ${p.byl}.`:''}</p><p>${p.st.length&&p.tl<p.kg*.8?`${p.st.length>1?'Wszystkie te stoły razem':`Cały stół (${esc(p.st[0])})`} to najwyżej ${d1(Math.max(.1,Math.ceil(p.tl*10)/10))}\u00a0kg tłuszczu. Reszta`:'Większość'} to woda i jedzenie w drodze. Zwykle schodzi w kilka dni.</p>${p.kg>=2?'<small>Gdy do tego puchną nogi albo brakuje tchu, zadzwoń do lekarza.</small>':''}</div></div>`}
let DB=null,dbP=null;
function loadDB(){
  if(dbP)return dbP;
  dbP=fetch('produkty.txt?v='+DBV).then(res=>{if(!res.ok)throw 0;return res.text()}).then(t=>{const L=[],C=new Map;
    for(const l of t.split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length<6)continue;const o={code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:'')),...(a[8]?{firma:nz(a[1].slice(a[1].lastIndexOf('('))+' '+a[7]),cala:+a[8]}:{}),src:''};L.push(o);if(o.code)C.set(o.code,o)}
    DB={L,C};if($('#fl'))flist()}).catch(()=>{dbP=null});
  return dbP;
}

/* ---------- dodawanie jedzenia ---------- */
let cand=[],oncand=[],addMeal=0,pick=null,newCode='';let adl=[],KA=null,zd=null; // adl: id pozycji dodanych w tym otwarciu arkusza; KA: produkty dla zdania; zd: rozpoznany posiłek
const kandZ=()=>{const rc=recents(addMeal),seen=new Set,o=[];for(const f of[...rc,...kupLista(addMeal),...favList(rc),...Object.values(S.foods),...BASE]){const n=nz(f.name);if(!seen.has(n)&&f.g>0){seen.add(n);o.push({...f,units:unitsOf(f.name)})}}indeks(o);return o};
function setFav(f,on,g){const id=favId(f.name);
  S.favs[id]=on?{name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:Math.max(1,r(g||f.g||100)),...(f.code?{code:f.code}:{})}:{...(S.favs[id]||{}),name:f.name,off:1};put('favs',id)}
function tpls(meal){ // [{k, it, label}]: najpierw ostatni skład tego posiłku, potem najczęstszy inny z 14 dni
  const ks=Object.keys(S.days).filter(k=>k<cur&&!S.days[k].stol).sort().reverse().slice(0,30),m=new Map,d14=shift(cur,-14);
  for(const k of ks){const it=S.days[k].items.filter(i=>i.meal===meal&&i.g>0);if(!it.length)continue;
    const key=it.map(i=>nz(i.name)).sort().join('|');let x=m.get(key);if(!x)m.set(key,x={k,it,n:0});if(k>=d14)x.n++}
  const l=[...m.values()];if(!l.length)return[];
  const b=l.slice(1).filter(x=>x.n>=2).sort((x,y)=>y.n-x.n)[0];
  return[l[0],...(b?[b]:[])].map(x=>({...x,label:'J'+jak(x.k).slice(1)}))}
// Propozycje z kupionych rzeczy (core/lodowka.js) stoją tylko przy najbliższym posiłku: jedna, a gdy nie ma „Jak wczoraj”, dwie.
let lodL={L:[]};
function lodNow(){if(!kupione().length)return lodL={L:[]};const T=[0,1,2,3].map(m=>tpls(m).map(t=>t.it.map(i=>i.name)));lodL=lodowka({nie:T.flat()});const n=lodL.m<3&&!day(cur).items.some(i=>i.meal===lodL.m)?T[lodL.m].length:0;lodL.L=lodL.L.slice(0,n?1:2);return lodL}
let swapAlts=[],swapItem=null,parItem=null; // parItem: linia paragonu, dla której szukam produktu ręcznie
function swapBlock(i){swapAlts=foodAlts(i);
  const n=grpOf(i).length;return`<div class="swap"><label>Zamień na, te same ${n>1?n+' × ':''}${r(i.g)} g</label><div class="chips">${swapAlts.map((a,j)=>`<button data-a="swapTo" data-j="${j}">${esc(short(a.name))}</button>`).join('')}<button class="more" data-a="swapAny">Szukaj innego</button></div></div>`}
function doSwap(i,f){ // ta sama gramatura, makro z nowego produktu, przy kilku sztukach wszystkie; Cofnij przywraca poprzedni
  const k=cur,g=i.g||100,gs=grpOf(i),old=gs.map(x=>({name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c}));
  gs.forEach(x=>Object.assign(x,{name:f.name,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}));swapItem=null;put('days',k);close();render();
  toast('Zamienione na: '+short(f.name),()=>{gs.forEach((x,j)=>Object.assign(x,old[j]));put('days',k);render()})}
function prepCard(f){const p=prepFor(f.name);
  if(!p)return bezGarnka(f)?'':`<button class="btn ghost wide" data-a="prepEdit">+ Czas i temperatura przygotowania</button>`;
  return`<div class="card prep"><b>${p.own?'Twój sposób':'Przygotowanie'}</b>${p.ls.map(l=>`<p>${esc(prepLine(l))}</p>`).join('')}${p.x?`<p class="px">${esc(p.x)}</p>`:''}${p.own?'':'<p class="px">Typowe wartości, na opakowaniu może być inaczej.</p>'}<button class="btn ghost" data-a="prepEdit">${p.own?'Zmień':'Wpisz z opakowania'}</button></div>`}
let pmeth='Piekarnik';
const prepShow=()=>{const c=$('#sheet .prep');if(c)c.scrollIntoView({block:'nearest'})};
const favBtn=name=>{const on=isFav(name);return`<button class="ib fav" data-a="fav" aria-pressed="${on}" aria-label="${on?'Usuń z ulubionych':'Dodaj do ulubionych'}">${IC.star}</button>`};
const kiedyK=d=>d>=today()?'dziś':d===shift(today(),-1)?'wczoraj':dshort(d);
const rowFood=(f,i,o)=>{const pm=f.kup&&!f.szuk?null:promoFor(f.name),g=f.g||100, // kupione już są w domu: bez promocji
  opis=f.kup&&!f.szuk?`${r(g)}\u00a0g · ${r(f.kcal*g/100)} kcal · B ${r(f.p*g/100)} · kupione ${kiedyK(f.d)}`:`${r(f.kcal)} kcal · B ${d1(f.p)} · T ${d1(f.f)} · W ${d1(f.c)} na 100 g${o?'':`<span class="og"> · ${f.rc&&!f.kup?'ostatnio':'porcja'} ${gf(g)}\u00a0g</span>`}`,
  b=`<div>${f.fav?IC.st:''}${esc(f.name)}${f.kup&&f.szuk?' <i class="kup">Kupione</i>':''}<small>${opis}</small>${pm?`<small class="hot">Promocja: ${esc(pm.s)}, ${zl(pm.pr)} za ${esc(pm.u)}, ${when(pm)}</small>`:''}</div>`;
  return!o&&!swapItem&&!parItem?`<div class="row qa"><button class="qx" data-a="pick" data-i="${i}">${b}</button><button class="ib qadd" data-a="quick" data-i="${i}" aria-label="Dodaj od razu ${gf(g)} g">${IC.plus}</button>${szukam()?'':drgIn()}</div>`
    :`<button class="row" data-a="pick" data-i="${i}"${o?' data-o="1"':''}>${b}</button>`};
let voc=null,vocDB=0;
function findTypo(ws,mine,find){ // nic nie znaleziono: słowa bez trafień zamieniamy na podobne, a gdy to nie pomoże, wszystkie
  if(!voc||vocDB!==DB){vocDB=DB;const n=BASE.map(f=>nz(f.name)).concat(DB?DB.L.map(f=>f.n):[]);voc={n,w:vocab(n)}}
  const names=mine.concat(voc.n),words=[...new Set(vocab(mine).concat(voc.w))],al=ws.map(w=>typoAlts(w,words)),known=ws.map(w=>names.some(n=>n.includes(w)));
  const go=loose=>{const t=ws.map((w,i)=>known[i]&&!loose?[w]:[w,...al[i]]);
    return find(n=>t.every(a=>a.some(w=>n.includes(w))),f=>{const n=nz(f.name);return t[0].some(w=>n.startsWith(w))?0:1})};
  if(!ws.some((w,i)=>al[i].length))return[];
  const l=go(false);return l.length?l:go(true);
}
const pobranie=()=>wPamieci().then(j=>{const m=$('#prm');if(m&&!j)m.textContent=` Pierwsze zdjęcie pobierze czytnik (do ${MB} MB), potem działa bez internetu.`}); // tylko póki plików czytnika nie ma w telefonie
const skanTab=k=>`<div class="chips skt">${[['kod','Kod'],['paragon','Paragon'],['etykieta','Etykieta']].map(([a,t])=>`<button data-a="skan" data-k="${a}" aria-pressed="${a===k}">${t}</button>`).join('')}</div>`;
const onlyKod=()=>{const b=$('#sheet [data-a=skan]');if(b)b.textContent='Skanuj kod'}; // szukanie jednego produktu: bez paragonu
/* Drgnięcie przy stuknięciu: Android ma navigator.vibrate, a iPhone drga, gdy palec stuka w systemowy przełącznik. Dlatego na „+”, propozycjach
   i dużym przycisku paragonu leży na iPhonie niewidoczny przełącznik (hs-n w ui/pas.js), który stuknięcie oddaje przyciskowi tuż przed nim. */
const drgBtn=b=>SW?`<span class="hw">${b}${drgIn()}</span>`:b;
const drg=()=>{if(!SW)try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}};
const szukam=()=>!!(($('#q')||{}).value||'').trim(); // przy szukaniu klawiatura ma zostać na ekranie, więc „+” dostaje palec wprost, bez przełącznika
let kupAll=0; // „Pokaż wszystkie” w „Kupione ostatnio”
function addedBox(){const L=adl.map(itm).filter(Boolean);return L.length?`<p class="fh">Dodane</p><div class="card" style="margin-bottom:16px">${L.map(i=>`<div class="row qa it"><div class="qx">${esc(i.name)}</div>${pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)}<b class="kc">${r(i.kcal)}</b></div>`).join('')}</div>`:''}
function zdBox(raw){ // kilka produktów w jednym zdaniu (mikrofon na klawiaturze albo pisanie): lista do sprawdzenia i jedno „Dodaj”
  zd=null;if(raw.length<6||swapItem||parItem)return'';const res=zdanie(raw,KA||(KA=kandZ())),p=posilek(raw,res),q=nz(raw),jest=n=>{const i=n.indexOf(q);return i>=0&&!/[\p{L}\d%]/u.test(n[i+q.length]||'')};
  if(!p||p===1&&(BASE.some(f=>jest(nz(f.name)))||Object.values(S.foods).some(f=>jest(nz(f.name)))||DB&&DB.L.some(f=>jest(f.n))))return''; // „sos do spaghetti”, „pizza cztery sery”: jeden produkt o takiej nazwie, więc zwykłe szukanie
  res.forEach(x=>{if(!x.brak&&!x.sure)x.alt=foodAlts({name:x.name,meal:addMeal}).slice(0,3)});zd=res;return zdHtml()}
function zdHtml(){const L=zd.filter(x=>!x.brak),k=x=>x.kcal*x.g/100;if(!L.length)return'';
  return`<div class="card">${zd.map((x,j)=>x.brak?`<div class="row"><div>${esc(x.txt)}<small>nie znam, wyszukaj osobno</small></div></div>`:`<div class="row qa it"><div class="qx">${esc(x.name)}${x.sure?'':'<small>sprawdź, czy o to chodzi</small>'}</div>${pas('zd',gf(x.g),'g',`data-j="${j}"`)}<b class="kc">${r(k(x))}</b><button class="ib" data-a="zdDel" data-j="${j}" aria-label="Usuń: ${esc(x.name)}">${IC.x}</button></div>${x.sure||!x.alt?'':`<div class="chips zda">${x.alt.map((a,i)=>`<button data-a="zdAlt" data-j="${j}" data-i="${i}">${esc(short(a.name))}</button>`).join('')}</div>`}`).join('')}</div><div class="zds"><button class="btn wide" data-a="zdAdd">Dodaj ${pl(L.length,'produkt','produkty','produktów')} · ${r(L.reduce((a,x)=>a+k(x),0))} kcal</button></div>`}
function flist(){
  const raw=($('#q')?.value||'').trim(),z=zdBox(raw),q=nz(raw).replace(/\bkeczup/,'ketchup'),ws=q.split(/\s+/).filter(Boolean),rc=recents(addMeal),own=Object.values(S.foods).map(f=>({...f,src:'moje',own:1}));
  const fv=favList(rc),kup=parItem?[]:kupLista(addMeal).map(f=>({...f,fav:isFav(f.name)?1:0,szuk:q?1:0})),nk=q?0:kup.length>10&&!kupAll?8:kup.length; // kupione z paragonu: pierwsza grupa, przy szukaniu na początku
  const find=(hit,first)=>{const seen=new Set,pick=l=>l.filter(f=>{const n=nz(f.name);if(seen.has(n))return false;seen.add(n);return!q||hit(n)});
  let all=q?pick([...kup,...fv,...own,...rc]).sort((a,b)=>(b.kup||0)-(a.kup||0)||(b.fav||0)-(a.fav||0)||first(a)-first(b)).concat(pick(BASE).sort((a,b)=>first(a)-first(b))):pick([...kup.slice(0,nk),...fv,...rc.slice(0,12),...own]);
  if(q&&DB){const more=[];let fir=0;for(const f of DB.L){if(more.length>=40)break;if(hit(f.n)&&!seen.has(f.n)){
    if(f.firma&&!ws.some(w=>w.length>2&&f.firma.includes(w))&&++fir>12)continue; // „burger”, „chleb”: piekarnie i sieci nie wypychają produktów ze sklepów, chyba że szukasz firmy
    seen.add(f.n);more.push(f)}}all=all.concat(more.sort((a,b)=>first(a)-first(b)))}
  return all.slice(0,60)};
  cand=find(n=>ws.every(w=>n.includes(w)),f=>nz(f.name).startsWith(q)?0:1);
  const typo=q&&!z&&!cand.length&&(DB||!dbP);if(typo)cand=findTypo(ws,[...kup,...fv,...own,...rc].map(f=>nz(f.name)),find);
  cand=cand.map(f=>f.n?{...f,g:typG(f)}:f); // w bazie porcji często nie ma
  const fromDB=q&&cand.some(f=>f.n),nf=q?0:nk+cand.slice(nk).filter(f=>f.fav).length,rows=(a,b)=>cand.slice(a,b).map((f,j)=>rowFood(f,a+j)).join('');
  if(z){$('#fl').innerHTML=`<div id="zdl">${z}</div>`+(cand.length?`<p class="fh">Albo jeden produkt</p><div class="card">${rows(0,cand.length)}</div>`:'');$('#on').innerHTML='';return} // posiłek na górze, zwykłe wyniki dalej pod nim
  $('#fl').innerHTML=stolSzuk(raw)+(q?'':addedBox())+(nf?(nk?`<p class="fh">Kupione ostatnio</p><div class="card">${rows(0,nk)}${nk<kup.length?`<button class="row" data-a="kupAll"><div>Pokaż wszystkie (${kup.length})</div></button>`:''}</div>`:'')+(nf>nk?`<p class="fh">Ulubione</p><div class="card">${rows(nk,nf)}</div>`:'')+`${cand.length>nf?`<p class="fh">Ostatnio jedzone</p><div class="card">${rows(nf,cand.length)}</div>`:''}`
    :cand.length?(q||fv.length?'':`<p class="cap fhint">Stuknij produkt i gwiazdkę obok jego nazwy, a trafi do ulubionych na górze tej listy.</p>`)+(typo?`<p class="cap fhint">Nic nie pasuje dokładnie. Podobne nazwy:</p>`:'')+`<div class="card">${rows(0,cand.length)}</div>`:`<div class="card"><div class="empty">${q?(DB?'Nie mam tego w telefonie. Poszukaj w bazie online albo zeskanuj kod kreskowy.':'<span class="spin"></span> Wczytuję bazę produktów'):'Zacznij pisać nazwę produktu. Tu pojawią się też ulubione i ostatnio jedzone rzeczy.'}</div></div>`);
  $('#on').innerHTML=(raw.length>1?`<button class="btn sec2 wide" data-a="online">Szukaj w bazie online</button>`:'')+(fromDB?`<p class="cap" style="padding-left:0">Część wyników pochodzi z bazy Open Food Facts (licencja ODbL). Porównaj wartości z etykietą.</p>`:'');
}
/* ---------- paragon: zdjęcie albo wklejony tekst → sprawdzenie → „Kupione ostatnio” ----------
   par: niedokończone sprawdzanie, zostaje w pamięci po zamknięciu arkusza (nie trafia do zapisu). Wiersze nie zmieniają miejsca po stuknięciu. */
let par=null; // {L: linie ze sprawdz(), d: data zakupów, open: rozwinięta linia, pom: rozwinięte pominięte}
const parIle=()=>new Set(par.L.filter(l=>l.c>=0&&l.c!==null).map(l=>nz(l.m[l.c].name))).size;
const parDo=l=>l.sek==='spr'&&!l.ruszone,parZost=()=>par.L.filter(parDo).length,parNag=n=>n?'Do sprawdzenia: '+n:'Sprawdzone'; // parDo: linia czeka na spojrzenie
function parRow(l,i){const f=l.c>=0&&l.c!==null?l.m[l.c]:null,open=l.sek==='spr'||par.open===i,mi=f?r(f.kcal)+' kcal na 100 g':l.c===-1?'Pominięte':'Wybierz produkt';
  const chips=open?`<div class="chips prc">${l.m.map((x,j)=>drgBtn(`<button data-a="parSet" data-i="${i}" data-j="${j}" aria-pressed="${l.c===j}">${esc(short(x.name))} <small>${r(x.kcal)}</small></button>`)).join('')}<button class="more" data-a="parFind" data-i="${i}">Szukaj</button>${drgBtn(`<button class="more" data-a="parSet" data-i="${i}" data-j="-1" aria-pressed="${l.c===-1}">Pomiń</button>`)}</div>`:'';
  const t=`<i class="ptk" aria-hidden="true">${l.c===-1?'':IC.ok}</i><div>${esc(f?f.name:l.n)}<small>${f?`<span class="pn2">${esc(l.n)}</span> · `:''}${mi}</small></div>`;
  return`<div class="prw${l.c===-1?' off':''}${parDo(l)?' do':''}${l.ruszone?' rus':''}" id="pr${i}">${l.sek==='spr'?`<div class="row">${t}</div>`:`<button class="row" data-a="parOpen" data-i="${i}" aria-expanded="${open}">${t}<em>${open?'Zwiń':'Zmień'}</em></button>`}${chips}</div>`}
function parBtn(){const n=parIle(),b=$('#parok');if(b){b.textContent=n?`Dodaj do kupionych (${n})`:'Nic nie wybrano';b.disabled=!n}const h=$('#parn');if(h)h.textContent=parNag(parZost())}
function parShow(top){if(!par)return A.skan();const sh=$('#sheet'),y=top==null?sh.scrollTop:top,G=k=>par.L.map((l,i)=>l.sek===k?parRow(l,i):'').join(''),np=par.L.filter(l=>l.sek==='pom').length,spr=G('spr'),ok=G('ok');
  sheet('Sprawdź zakupy',`${spr?`<p class="fh" id="parn" role="status"></p><div class="card">${spr}</div>`:''}${ok?`<p class="fh">Rozpoznane</p><div class="card">${ok}</div>`:''}${np?`<button class="btn ghost wide" data-a="parPom" aria-expanded="${!!par.pom}">Pominięte: ${np}</button>${par.pom?`<div class="card">${G('pom')}</div>`:''}`:''}<button class="btn ghost wide" data-a="skan" data-k="paragon">Dołóż kolejny paragon</button><div class="prs"><button class="btn wide" id="parok" data-a="parAdd"></button>${drgIn()}</div>`,'',null,'par');
  parBtn();sh.scrollTop=y}
async function parPhoto(file){ // zdjęcie → tekst w telefonie; fit.ocr zostaje, gdy aplikacja padnie w trakcie (brak pamięci), wtedy podpowiadam wklejenie tekstu
  const st=$('#prst'),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h},lab=$('#prl');if(!st)return;if(lab)lab.hidden=true;$('#prw').hidden=true;say('Czytam zdjęcie');lsSet('fit.ocr','1');
  const fo=$('#prf2'),im=new Image(),u=URL.createObjectURL(file),bar=k=>fo.style.setProperty('--cz',k);im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.replaceChildren(im,document.createElement('i'));bar(0);fo.hidden=false;
  let t='',err=0;try{t=await czytajZdjecie(file,q=>{if(q.cz!=null)bar(q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam zdjęcie: ${r(q.cz*100)}%`)},undefined,zrzut)}catch(e){err=1}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;if(t&&await parRead(t))return;
  fo.hidden=true;if(lab)lab.hidden=false;$('#prw').hidden=false;st.textContent=err?(navigator.onLine===false?'Czytnik nie jest jeszcze pobrany, a nie ma internetu. Spróbuj później albo wklej tekst.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wklej tekst z paragonu.'):'Nie widzę produktów na tym zdjęciu. Zrób je z bliska, w dobrym świetle, tak żeby paragon wypełniał kadr.'}
const wpadaj=(box,co)=>{box.querySelectorAll(co).forEach((x,i)=>{if(i<14){x.style.setProperty('--i',i);x.classList.add('wp')}})}; // wiersze wpadają po kolei, tylko raz po wejściu
const parDraw=i=>{const el=$('#pr'+i);if(el)el.outerHTML=parRow(par.L[i],i);parBtn()};
function parPick(f){const i=parItem.i;parItem=null;if(!par||!par.L[i])return close();const l=par.L[i],k=l.m.findIndex(x=>nz(x.name)===nz(f.name));
  if(k>=0)l.c=k;else{l.m=[f,...l.m].slice(0,4);l.c=0}l.ruszone=1;parShow(par.y||0)}
async function parRead(t){ // tekst paragonu → ekran sprawdzenia; false, gdy nie ma w nim produktów
  if(!pozycje(t).length)return false;
  const st=$('#prst');if(st)st.innerHTML='<span class="spin"></span> Szukam produktów z paragonu';await loadDB();await new Promise(ok=>setTimeout(ok,30));
  if(!$('#prst'))return true; // arkusz zamknięty w trakcie
  const L=sprawdz(t,DB,par?par.L:[]);par={L:[...(par?par.L:[]),...L],d:dataZakupow(t)||(par?par.d:''),open:-1,pom:0};parShow(0);wpadaj($('#sheet'),'.prw');drg();return true}
/* ---------- własny produkt ze zdjęcia etykiety ----------
   Zdjęcie czyta ten sam czytnik co paragon, liczby na 100 g wybiera core/etykieta.js. Na ekranie obok wycinka z tabelą, w kolejności z etykiety, żeby porównać jednym spojrzeniem. */
let ety=null,newName=''; // ety: {o: wynik, im: wycinek zdjęcia, nm: wpisana nazwa}; newName: nazwa z bazy albo z pola „Szukaj”
const ETY=[['ek','Kalorie','kcal','kcal',4.6],['ef','Tłuszcz','g','f',3.6],['ec','Węglowodany','g','c',3.6],['ep','Białko','g','p',3.6]];
const etyIn=(raz,cls='')=>`<label class="btn wide${cls}" for="etf" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">${raz}</label><input id="etf" type="file" accept="image/*" capture="environment" hidden>`,
  etyGal=()=>`<label class="btn ghost wide" for="etg" data-a="parFoto" style="margin:0 0 8px;cursor:pointer">Wybierz z galerii</label><input id="etg" type="file" accept="image/*" hidden>`;
const etyRada='Zrób je z bliska i bez odblasku, tak żeby tabela wartości odżywczych wypełniała kadr.';
async function etyFoto(file){ // fit.ocr jak przy paragonie: zostaje, gdy aplikacja padnie w trakcie
  const nm=(($('#etn')||$('#fn')||{}).value||'').trim();sheet('Etykieta','<div class="pfo" id="etz"></div><p class="cap" id="ets" role="status" style="padding-left:0"></p><div id="etb"></div>');
  const st=$('#ets'),fo=$('#etz'),im=new Image(),u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML='<span class="spin"></span> '+h};im.alt='';im.onerror=()=>{fo.hidden=true};im.src=u;fo.append(im,document.createElement('i'));say('Czytam zdjęcie');lsSet('fit.ocr','1');
  let l=null,o=null;try{l=await kawalki(file,q=>{if(q.cz!=null)fo.style.setProperty('--cz',q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam etykietę: ${r(q.cz*100)}%`)},undefined,kadr,gdzie);o=etykieta(l)}catch(e){}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;
  if(o){ety={o,im:l.widok,nm};etyShow();drg();return}
  fo.hidden=true;newName=nm||newName;st.textContent=l?'Nie widzę tabeli wartości odżywczych na tym zdjęciu. '+etyRada:navigator.onLine===false?'Czytnik nie jest jeszcze pobrany, a nie ma internetu. Spróbuj później albo wpisz liczby.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wpisz liczby.';
  $('#etb').innerHTML=etyIn('Zrób zdjęcie jeszcze raz')+etyGal()+'<button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>'}
const etyNazwa=()=>{const n='Z etykiety, '+dshort(today())+' '+hm(Date.now());let i=1;while(Object.values(S.foods).some(f=>f.name===n+(i>1?` (${i})`:'')))i++;return n+(i>1?` (${i})`:'')}; // dwa zdjęcia w tej samej minucie to dwa produkty
const etyPor=n=>ety.o.porcje[0]||(n?regula(n,ety.o.kcal).g:100); // na opakowaniu nie ma porcji: zwykła z nazwy, jak przy produkcie wpisanym ręcznie
function etyShow(){const{o,im}=ety,ml=o.ml?'ml':'g',inne=parItem||swapItem,nm=ety.nm||newName,G=[...new Set([...o.porcje,100])]; // przy zamianie i paragonie liczy się tylko produkt, porcja jest już znana
  sheet(inne?'Etykieta':'Dodaj do: '+MEALS[addMeal],`<div class="etw" id="etw"></div><p class="cap" id="ett" style="padding-left:0" role="status">${o.spr.length?(o.spr.length>1?'Zaznaczonych liczb nie widać dobrze. Porównaj je ze zdjęciem.':'Zaznaczonej liczby nie widać dobrze. Porównaj ją ze zdjęciem.'):`Na 100 ${ml}. Porównaj ze zdjęciem.`}</p><div class="mr">${ETY.map(([id,lab,u,k,w])=>`<div class="mrr${o.spr.includes(k)?' spr':''}"><label for="${id}">${lab}${o.spr.includes(k)?'<b>sprawdź</b>':''}</label>${nbx(id,nbFmt(id,o[k]),lab,u,w)}</div>`).join('')}</div>${inne?'':`<div class="mrr etg"><label for="eg">Porcja</label>${nbx('eg',nbFmt('eg',etyPor(nm)),'Porcja',ml,3.6)}</div>${o.porcje.length>1?`<div class="chips">${G.map(g=>`<button data-a="etySet" data-g="${g}">${g} ${ml}</button>`).join('')}</div>`:''}`}<label for="etn">Nazwa, można pominąć</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(nm)}" placeholder="np. Skyr waniliowy">${etyIn('Zrób zdjęcie jeszcze raz',' ghost')}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>`,'',null,'ety');
  if(im){im.setAttribute('role','img');im.setAttribute('aria-label','Tabela ze zdjęcia');$('#etw').append(im)}else $('#etw').hidden=true;etyUpd()}
function etyUpd(id){if(!$('#eta'))return;const m=id&&$('#'+id).closest('.spr');if(m){m.classList.remove('spr');m.querySelector('label b').remove()} // poprawiona liczba nie jest już „do sprawdzenia”
  if(m&&!$('#sheet .spr'))$('#ett').textContent=`Na 100 ${ety.o.ml?'ml':'g'}. Porównaj ze zdjęciem.`;
  const g=$('#eg')&&num($('#eg').value);document.querySelectorAll('[data-a=etySet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
  $('#eta').textContent=$('#eg')?`Dodaj ${gf(g)} ${ety.o.ml?'ml':'g'} · ${r(num($('#ek').value)*g/100)} kcal`:'Zapisz produkt'}
const aiCfg=()=>{let o={};try{o=JSON.parse(lsGet('fit.ai')||'{}')||{}}catch(e){}return{key:typeof o.key==='string'?o.key:'',model:AIM[o.model]?o.model:'claude-opus-5-5'}};
let SDK=null,aiRes=null,aiFile=null,aiBusy=0;
const sdk=async()=>SDK||(SDK=(await import(new URL('vendor/anthropic-sdk.js?v='+SDKV,document.baseURI).href)).default);
function shrink(file){ // zdjęcie z telefonu: dłuższy bok najwyżej 1280 px, JPEG; większe nie poprawia oceny, a kosztuje więcej
  return new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();
    i.onload=()=>{const k=Math.min(1,1280/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));
      c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82).split(',')[1])};
    i.onerror=()=>{URL.revokeObjectURL(u);rej({pl:'Nie mogę otworzyć tego zdjęcia. Wybierz inne.'})};i.src=u})}
async function aiAsk(content){ // jedno zapytanie do Claude; zwraca {items,note,cost,model} albo rzuca {pl: komunikat po polsku}
  const cfg=aiCfg();let E;
  try{E=await sdk()}catch(e){throw{pl:'Nie mogę wczytać modułu AI. Sprawdź internet i spróbuj jeszcze raz.'}}
  const client=new E({apiKey:cfg.key,dangerouslyAllowBrowser:true,maxRetries:1,timeout:120000});
  let m;
  try{ // fallbacks 'default': gdy model odmówi, serwer sam powtarza zapytanie na modelu zapasowym
    m=await client.beta.messages.create({model:cfg.model,max_tokens:8000,betas:['server-side-fallback-2026-07-01'],fallbacks:'default',
      system:AI_SYS,output_config:{effort:'medium',format:{type:'json_schema',schema:AI_SCHEMA}},messages:[{role:'user',content}]});
  }catch(e){
    throw{pl:e instanceof E.AuthenticationError?'Klucz API nie działa. Sprawdź go w Ustawieniach.'
      :e instanceof E.PermissionDeniedError?'Ten klucz nie ma dostępu do wybranego modelu. Zmień model albo klucz w Ustawieniach.'
      :e instanceof E.PaymentRequiredError?'Na koncie API brakuje środków. Doładuj kredyty w Claude Console.'
      :e instanceof E.RateLimitError?'Za dużo zapytań naraz. Spróbuj za minutę.'
      :e instanceof E.BadRequestError?'Serwer odrzucił zapytanie'+(e.apiMessage?': '+e.apiMessage:'.')
      :e instanceof E.InternalServerError?'Serwer AI jest teraz przeciążony. Spróbuj za chwilę.'
      :e instanceof E.APIConnectionError?'Brak połączenia z serwerem AI. Sprawdź internet.'
      :e instanceof E.APIError?'Błąd serwera AI ('+e.status+'). Spróbuj za chwilę.':'Nie udało się policzyć. Spróbuj jeszcze raz.'}}
  if(m.stop_reason==='refusal')throw{pl:'Model odmówił oceny tego posiłku. Spróbuj innego zdjęcia albo opisu.'};
  if(m.stop_reason==='max_tokens')throw{pl:'Odpowiedź się nie zmieściła. Spróbuj jeszcze raz albo opisz mniej rzeczy naraz.'};
  const t=(m.content||[]).find(b=>b.type==='text');let o;try{o=JSON.parse(t.text)}catch(e){throw{pl:'Nie umiem odczytać odpowiedzi. Spróbuj jeszcze raz.'}}
  const pr=AIM[m.model]||AIM[cfg.model],u=m.usage||{},tin=(u.input_tokens||0)+(u.cache_creation_input_tokens||0)+(u.cache_read_input_tokens||0);
  return{items:(Array.isArray(o.items)?o.items:[]).filter(x=>x&&x.name&&num(x.grams)>0).map(x=>{const g=num(x.grams);return{name:String(x.name).slice(0,80),g:r(g),k:num(x.kcal)/g,p:num(x.protein)/g,f:num(x.fat)/g,c:num(x.carbs)/g}}),
    note:String(o.note||''),cost:(tin*pr[2]+(u.output_tokens||0)*pr[3])/1e6,model:m.model||cfg.model}
}
function aiTot(){const el=$('#aitot');if(!el||!aiRes)return;const t=tot(aiRes.items.map(av));el.innerHTML=`<b>${r(t.kcal)} kcal</b>${mp(t)}`}
function aiCard(){const ai=aiCfg();
  return`<div class="card nag" style="margin-top:12px"><b>Makro ze zdjęcia (AI)</b><p class="cap" style="padding:4px 0 0">Zdjęcie albo opis posiłku liczy Claude od Anthropic, na Twoim kluczu API. Płacisz tylko za użycie, zwykle kilka centów za posiłek. Klucz zostaje w tym telefonie i nie trafia do kopii.</p><label for="aik">Klucz API${ai.key?', zapisany (końcówka '+esc(ai.key.slice(-4))+')':''}</label><input id="aik" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ai.key?'Zostaw puste, żeby nie zmieniać':'sk-ant-…'}"><label for="aim">Model</label><select id="aim">${Object.entries(AIM).map(([k,v])=>`<option value="${k}"${k===ai.model?' selected':''}>${v[0]}, ${v[1]}</option>`).join('')}</select><div class="btns"><button class="btn sec2" data-a="aiSave">Zapisz</button>${ai.key?'<button class="btn sec2" data-a="aiForget">Usuń klucz</button>':''}</div><p class="cap" style="padding:8px 0 0">Klucz założysz w <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener">Claude Console</a>: konto, doładowanie kredytów (wystarczy kilka dolarów) i najlepiej limit wydatków.</p></div>`}
function aiShow(){const R=aiRes,mn=AIM[R.model]?AIM[R.model][0]:R.model;
  sheet('Wynik: '+MEALS[addMeal],R.items.length?`<div class="card">${R.items.map((x,i)=>`<div class="row"><div>${esc(x.name)}<small id="air${i}">${avTxt(av(x))}</small></div><span class="gw"><input class="gin" inputmode="decimal" aria-label="Gramy: ${esc(x.name)}" data-ai="${i}" value="${x.g}">${pasN('ai',`data-i="${i}"`)}</span><span class="gu">g</span><button class="ib" data-a="aiDrop" data-i="${i}" aria-label="Usuń: ${esc(x.name)}">${IC.x}</button></div>`).join('')}</div><div class="aitot" id="aitot"></div>${R.note?`<p class="cap" style="padding-left:0">${esc(R.note)}</p>`:''}<button class="btn wide" style="margin-top:6px" data-a="aiAdd">Dodaj do: ${MEALS[addMeal]}</button><div class="btns" style="margin-top:8px"><button class="btn sec2" data-a="ai">Jeszcze raz</button></div><p class="cap" style="padding-left:0">To szacunek, więc popraw gramy, jeśli wiesz lepiej. Koszt tego zapytania: ${usd(R.cost)} (${esc(mn)}).</p>`
    :`<div class="empty">${R.n0?'Lista jest pusta.':esc(R.note||'Nie widzę tu jedzenia.')}</div><button class="btn sec2 wide" data-a="ai">Spróbuj jeszcze raz</button>`);aiTot()}
/* porcje domowe (sztuka, kromka, łyżka, szklanka): stuknięcie wpisuje gramy, kolejne stuknięcie tej samej dodaje jeszcze jedną */
const gtxt=g=>(g<10?d1(g):r(g))+'\u00a0g';
const uChips=f=>{const u=miary(f);return u.length?`<div class="chips uch">${u.map(([l,g],j)=>`<button data-a="uset" data-j="${j}">${esc(l)} · ${gtxt(g)}</button>`).join('')}</div>`:''};
function portion(f,edit,n0){
  if(parItem&&!edit)return parPick(f);
  if(swapItem&&!edit)return doSwap(swapItem,f);
  const n=n0||(edit?grpOf(edit).length:1),k=n<2?kes(f):null;pick={f,edit,n}; // jedna sztuka: zamiast przycisków z miarami jedzenie, które zjada się palcem
  sheet(edit?'Zmień porcję':f.name,`${edit?`<p style="margin-bottom:4px">${esc(f.name)}</p>${swapBlock(edit)}`:''}${k?kesHtml():''}<label for="g" id="gl">${n>1?'Gramy na sztukę':'Ilość w gramach'}</label>${nbx('g',gf(f.g||100),'Gramy','g',4)}${k?'':`${uChips(f)}<div class="chips">${drabina(f,f.g).map(x=>`<button data-a="gset" data-g="${x}">${x} g</button>`).join('')}</div><div class="szt"><label>Sztuki</label><button class="ib" data-a="nset" data-n="-1" aria-label="O jedną sztukę mniej">${IC.mi}</button><b id="nn" aria-live="polite">${n}</b><button class="ib" data-a="nset" data-n="1" aria-label="O jedną sztukę więcej">${IC.plus}</button></div>`}${k?'<div class="kmk"><div id="pv"></div><b id="pk" hidden></b></div>':'<div class="card" style="margin:14px 0"><div class="row"><div id="pv"></div><b id="pk"></b></div></div>'}<div class="btns sbar" style="margin-top:${k?0:-10}px">${edit?'<button class="btn sec2" data-a="delItem">Usuń</button>':''}<button class="btn" data-a="savePortion">${edit?'Zapisz':'Dodaj do: '+MEALS[addMeal]}</button></div>${prepCard(f)}${!edit&&kupione().some(x=>x.id===kid(f.name))?'<button class="btn ghost wide" data-a="kupDel">Usuń z kupionych</button>':''}${f.own&&!edit?`<button class="btn ghost wide" data-a="delFood" data-id="${esc(f.id)}">Usuń produkt z mojej bazy</button>`:''}`,favBtn(f.name));
  if(k){kesStart($('#kes'),f,k,{g:num($('#g').value),wpis:!!edit,uzyte:!!lsGet('fit.kes'),hak:{dzw:()=>lsGet('fit.kesDzw')!=='0',pierwszy:()=>lsSet('fit.kes','1'),zmiana(g){$('#g').value=gf(g);pick.u=null;pv()}}});kesAudio()}
  pv();
}
const scaled=()=>{const g=num($('#g').value),f=pick.f;return{g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
function pv(){if(!$('#pv'))return;const s=scaled(),n=pick.n||1,u=pick.u,ut=u&&Math.abs(s.g-u.k*u.g)<0.05?(u.k>1?u.k+' × ':'')+u.l:'';
  $('#pv').innerHTML=(n>1||ut?`<span class="pn">${n>1?n+' × ':''}${ut?(n>1?'('+ut+')':ut+' · '+r(s.g)+' g'):r(s.g)+' g'}</span>`:'')+mp({p:s.p*n,f:s.f*n,c:s.c*n});$('#pk').textContent=r(s.kcal*n)+' kcal';kesG(s.g);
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
    await loadScript('vendor/barcode-detector.js'); // bez zapasowego CDN: gdy się nie wczyta, skaner prosi o wpisanie cyfr
    BarcodeDetectionAPI.prepareZXingModule({overrides:{locateFile:(path,prefix)=>path.endsWith('.wasm')?'vendor/'+path:prefix+path}});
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
    say('Ładuję czytnik kodów');
    const det=await detector(),cel=pod?'Nakieruj aparat na kod w drugim telefonie':'Nakieruj aparat na kod kreskowy';say(cel);
    while(scan===me){
      if(v.readyState>=2){let out=[];try{out=await det.detect(v)}catch(e){}
        const hit=!pod&&out.find(x=>/^\d{8,14}$/.test(x.rawValue)),od=!parItem&&!swapItem&&out.find(x=>x.format==='qr_code');if(hit&&scan===me)return lookup(hit.rawValue);
        if(od&&scan===me){try{const o=await rozbierz(od.rawValue);if(scan===me){drg();return odbior(o)}}catch(e){say(e.message)}await new Promise(ok=>setTimeout(ok,900));say(cel)}}
      await new Promise(ok=>setTimeout(ok,180));
    }
  }catch(e){
    if(scan!==me)return;say(pod?(e&&e.message==='script'?'Czytnik kodów się nie załadował.':'Nie mam dostępu do aparatu.')+' Poproś o link i wklej go niżej.':e&&e.message==='script'?'Czytnik kodów się nie załadował. Wpisz cyfry spod kodu.':'Nie mam dostępu do aparatu. Wpisz cyfry spod kodu.');
    const c=$('.cam');if(c)c.hidden=true;stopScan();
  }
}
async function lookup(code){
  stopScan();const st=$('#scst'),c=$('.cam'),inp=$('#code');if(c)c.hidden=true;if(inp)inp.value=code;
  if(st)st.innerHTML='<span class="spin"></span> Szukam produktu '+esc(code);
  try{
    const own=Object.values(S.foods).find(f=>f.code===code);let nm='',f=own?{...own,src:'moje',own:1}:null;
    if(!f){await loadDB();const d=DB&&DB.C.get(code);if(d)f={...d,g:typG(d)}}
    if(!f){const j=await getJSON('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields='+OFF_FIELDS,true);f=j&&j.product?offFood({...j.product,code}):null;if(f)f.g=typG(f);else if(j&&j.product)nm=String(j.product.product_name_pl||j.product.product_name||'').trim().slice(0,90)}
    if(!$('#scst'))return;
    if(f)return portion(f);
    newCode=code;newName=nm;sheet('Nie znam tego kodu',`<p>${nm?`„${esc(nm)}” jest w bazie, ale bez wartości odżywczych.`:`Kodu ${esc(code)} nie ma w bazie.`} Zrób zdjęcie tabeli z etykiety, a przy następnym skanie produkt znajdzie się sam.</p><div style="margin-top:14px">${etyIn('Zrób zdjęcie etykiety')}${etyGal()}</div><div class="btns"><button class="btn sec2" data-a="scan">Skanuj ponownie</button><button class="btn sec2" data-a="newFood" data-k="1">Wpisz ręcznie</button></div>`);
  }catch(e){if($('#scst'))$('#scst').textContent='Baza online nie odpowiada. Sprawdź internet i kliknij Szukaj.'}
}

/* ---------- Podaj: z telefonu na telefon ----------
   Plan albo posiłek idzie kodem QR z ekranu na ekran (core/podaj.js, core/qr.js) albo tym samym w linku. Bez konta, serwera i sieci.
   podO: rzecz, którą ktoś właśnie podał i która czeka na „Biorę”; podL: link z tego, co podaję ja. */
let podO=null,podL='',podN=0,podBez=new Set;
const POSB=['śniadanie','obiad','kolację','przekąski'];
const pszt=t=>sheet('',t,'',undefined,'full pod');
async function podQr(o){ // kod na ekranie; podN pilnuje, żeby starszy, wolniej policzony kod nie wszedł na nowszy
  const n=++podN,k=await spakuj(o);if(n!==podN)return;podL=k.link;const c=$('#qrc'),q=qr(k.qr),b=$('#podb');if(!c)return;
  if(!q){c.hidden=true;return $('#podi').textContent='To za dużo na jeden kod. Wyślij link.'}
  const R=Math.min(3,devicePixelRatio||1),m=4,w=c.parentNode.clientWidth,s=Math.max(2,Math.floor(w*R/(q.n+2*m))),z=s*(q.n+2*m);c.hidden=false;c.width=c.height=z;c.style.width=c.style.height=z/R+'px';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);x.fillStyle='#000';
  for(let i=0;i<q.n;i++)for(let j=0;j<q.n;j++)if(q.d[i*q.n+j])x.fillRect((j+m)*s,(i+m)*s,s,s);if(b)b.disabled=false}
const podEk=(h,pod,wiersz)=>pszt(`<div class="wel"><h1>${h}</h1><div class="qrb"><canvas id="qrc" role="img" aria-label="Kod do zeskanowania drugim telefonem"></canvas></div>${pod||''}<p class="pdi" id="podi">${wiersz||'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Bez Szlifu wystarczy zwykły aparat.'}</p><div class="btns"><button class="btn" id="podb" data-a="podLink" disabled>Wyślij link</button></div></div>`);
const rutyny=()=>{const k=x=>x.d==null?9:(x.d+6)%7;return Object.values(S.routines).filter(x=>x.ex.length).sort((a,b)=>k(a)-k(b)||(a.o||0)-(b.o||0))};
const podPosl=()=>{const L=MEALS.map((m,i)=>[m,i]).filter(([,i])=>day(cur).items.some(x=>x.meal===i));return L.length?`<p class="fh" style="margin-top:22px">Podaj komuś posiłek</p><div class="chips">${L.map(([m,i])=>`<button data-a="podajJ" data-m="${i}">${m}</button>`).join('')}</div>`:''};
const podDni=()=>rutyny().filter(x=>!podBez.has(x.id)).map(x=>({name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex.map(e=>({name:e.name,sets:Math.max(1,r(num(e.sets))),reps:String(e.reps)}))}));
async function odbiorT(t){try{return odbior(await rozbierz(t))}catch(e){toast(e.message)}}
const nowy=()=>isNew()&&!lsGet('fit.zdr'),podStopka=()=>nowy()?`<p class="wz">${ZDR.join(' ')}</p>`:'';
const naIkone=o=>o.link&&'standalone'in navigator&&!navigator.standalone?'<button class="btn ghost wide" data-a="podKopia">Mam już Szlif na ekranie początkowym</button>':''; // Safari i ikona mają na iPhonie osobną pamięć
function odbior(o){podO=o;const n=nowy(),cz=n?'<p class="wk">Cześć! Tu Szlif.</p>':'';
  if(o.t==='plan')return pszt(`<div class="wel">${cz}<h1>Dostajesz plan</h1><div class="pdl">${o.dni.map(d=>`<div><b>${d.d!=null?WD[d.d]+' · ':''}${esc(d.name)}</b><span>${d.ex.map(e=>esc(e.name)+' '+esc(goalTxt(e.sets,e.reps))).join(', ')}</span></div>`).join('')}</div><button class="btn wide" data-a="podBierz">Biorę</button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`);
  if(o.t==='jedz')return pszt(`<div class="wel">${cz}<h1>Dostajesz ${POSB[o.m]}</h1><p class="pdm">Moja porcja</p>${nbx('pod',100,'Moja porcja','%',3.2)}<div class="pdl" id="podi2"></div><div class="chips">${MEALS.map((m,i)=>`<button data-a="podPos" data-m="${i}" aria-pressed="${i===o.m}">${m}</button>`).join('')}</div><button class="btn wide" data-a="podBierz" id="podk"></button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`),podPv();
}
function podPv(){const el=$('#pod');if(!el||!podO)return;const k=podP();$('#podi2').innerHTML=podO.it.map(i=>`<div class="pdw"><b>${esc(i.name)}</b><span>${i.g?gf(i.g*k)+' g':''}</span></div>`).join('');$('#podk').textContent='Biorę · '+r(tot(podO.it).kcal*k)+' kcal'}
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
const klZap=x=>{if(x.id&&S.routines[x.id])put('routines',x.id);klRys()};
const klCofnij=(txt,ids)=>{const st=ids.map(id=>[id,JSON.stringify(S.routines[id])]);return()=>toast(txt,()=>{for(const[id,j]of st){S.routines[id]=JSON.parse(j);put('routines',id)}klI=null;klRys()})}; // wołane przed zmianą, oddaje komunikat z „Cofnij”
const klNowy=n=>{for(const x of Object.values(S.routines)){const e=x.ex.find(e=>same(e.name,n));if(e)return{name:n,sets:e.sets,reps:e.reps}}return{name:n,sets:3,reps:MAIN.test(n)?'5-8':'8-12'}}; // to samo ćwiczenie w innym planie podpowiada serie i zakres
const NAZ=['Push','Pull','Nogi','Góra','Dół','Całe ciało'];
const plNazwa=x=>{const c={g:0,p:0,n:0};for(const e of x.ex){const w=exKod(nz(e.name));if(w.includes('N'))c.n++;else if(w.includes('p'))c.p++;else if(w.includes('g'))c.g++}
  const n=c.n&&(c.g||c.p)?'Całe ciało':c.n?'Nogi':c.g&&c.p?'Góra':c.p?'Pull':c.g?'Push':'Trening',Z=Object.values(S.routines).filter(y=>y.id!==x.id).map(y=>y.name);for(const k of['',' B',' C',' D',' E'])if(!Z.some(y=>same(y,n+k)))return n+k;return n};
const planSh=id=>{const x=S.routines[id];if(!x)return;sheet('Nazwa i dzień',`<input id="rn" data-id="${esc(id)}" value="${esc(x.name)}" maxlength="60" aria-label="Nazwa planu"><div class="chips">${NAZ.map(n=>`<button data-a="plNaz" data-id="${esc(id)}" data-n="${n}" aria-pressed="${x.name===n}">${n}</button>`).join('')}</div><h3 class="fh" style="margin-top:20px">Dzień tygodnia</h3><div class="chips dni">${[1,2,3,4,5,6,0].map(d=>`<button data-a="plDz" data-id="${esc(id)}" data-n="${d}" aria-pressed="${x.d===d}" aria-label="${WDL[d]}">${WD[d]}</button>`).join('')}<button data-a="plDz" data-id="${esc(id)}" data-n="" aria-pressed="${x.d==null}">Bez dnia</button></div><button class="btn ghost wide" style="margin-top:18px" data-a="podaj">${IC.qr}Podaj plan</button><div class="btns"><button class="btn sec2" data-a="delR" data-id="${esc(id)}">Usuń plan</button><button class="btn" data-a="close">Gotowe</button></div>`)};
const klOt=t=>{exE=null;exCz='';sheet(t,`<div id="klw"></div>`+exPick('Dodaj','klWpis')+`<div class="btns sbar" id="klg"></div>`);klStan()};
const klStan=()=>{const x=klPl(),g=$('#klg');if(!g||!x)return;g.innerHTML=klZa!=null?'':`<button class="btn" data-a="klKon"${x.ex.length?'':' disabled'}>${npl?'Dalej':'Gotowe'}${x.ex.length?' · '+pl(x.ex.length,'ćwiczenie','ćwiczenia','ćwiczeń'):''}</button>`;$('#klw').innerHTML=npl&&x.ex.length?`<p class="klw">${x.ex.map(e=>esc(label(e.name))).join(' · ')}</p>`:''};
let klZa=null; // numer zamienianego klocka albo null, gdy lista dokłada

/* ---------- plan z tekstu ----------
   „Nowy plan”: jedno pole na zdanie z mikrofonu albo wklejone notatki, także kilka dni naraz. Czyta je core/plan-zdanie.js w telefonie, bez sieci,
   a pod polem od razu stoją gotowe dni. Poprawki (zp.fix) trzymają się ćwiczenia, więc zostają, gdy tekst rośnie dalej (dyktowanie). */
let zp=null;
const ZPR=['5-8','8-12','12-15','max'];
const zpF=k=>zp.fix[k]||(zp.fix[k]={}),zpE=k=>zp.dni.flatMap(d=>d.ex).find(e=>e.k===k),zpKeep=()=>{const y=$('#sheet').scrollTop;zpDraw();$('#sheet').scrollTop=y};
const zpSek=t=>t.replace(/^(\d+)(?:-(\d+))? min$/,(m,a,b)=>(b||a)>10?m:a*60+(b?'-'+b*60:'')+' s'); // „plank 3x1 min” to 60 s
function zpRead(){const o=planZ(zp.txt),ile={};zp.pom=o.pom;
  zp.dni=o.dni.map((d,i)=>({k:i,name:zp.naz[i]??(d.name||(d.wd!=null?WDL[d.wd]:o.dni.length>1?'Trening '+String.fromCharCode(65+i%26):'Trening')),wd:i in zp.wd?zp.wd[i]:d.wd,
    ex:d.ex.map(e=>{const b=i+'|'+nz(e.raw),k=b+'|'+(ile[b]=(ile[b]||0)+1),f=zp.fix[k]||{};
      return{k,raw:e.raw,name:f.name??e.name,sure:f.name!=null||e.sure,alt:e.alt,s:f.s??e.s??3,r:f.r??(e.czas?zpSek(e.czas):e.r??'8-12'),bez:f.s==null&&f.r==null&&e.s==null&&e.r==null&&!e.czas,del:f.del}}).filter(e=>!e.del)})).filter(d=>d.ex.length)}
function zpDraw(){const box=$('#zpl');if(!box)return;zpRead();const D=zp.dni,L=D.flatMap(d=>d.ex),n=L.length,bez=L.filter(e=>e.bez).length;
  if(!n){box.innerHTML=`<p class="cap" style="padding-left:0">${zp.txt.trim().length>3?'Nie widzę tu jeszcze ćwiczeń. Napisz nazwę i liczby, np. „ława 4x6”.':'Mikrofon jest na klawiaturze. Możesz też wkleić cały plan z notatek, kilka dni naraz.'}</p><button class="btn sec2 wide" style="margin-top:6px" data-a="editR">Ułóż ręcznie</button>`;return}
  box.innerHTML=(bez?`<p class="cap" style="padding:10px 0 0">${bez===n?'W tekście nie ma serii ani powtórzeń, wstawione jest':'Gdzie nie było liczb, wstawione jest'} 3 × 8–12.</p>`:'')+
    D.map(d=>`<div class="zpd"><div class="zph"><input data-zn="${d.k}" value="${esc(d.name)}" maxlength="60" aria-label="Nazwa planu"><select data-zw="${d.k}" aria-label="Dzień tygodnia"><option value="">Bez dnia</option>${[1,2,3,4,5,6,0].map(w=>`<option value="${w}"${d.wd===w?' selected':''}>${WDL[w]}</option>`).join('')}</select></div><div class="card">${d.ex.map(zpRow).join('')}</div></div>`).join('')+
    (zp.pom.length?`<p class="cap" style="padding-left:0">Pominięte: ${esc(zp.pom.map(x=>x.length>60?x.slice(0,60)+'…':x).join('; '))}</p>`:'')+
    `<div class="btns sbar"><button class="btn" data-a="zpSave">Zapisz ${D.length>1?pl(D.length,'dzień','dni','dni')+' · ':''}${pl(n,'ćwiczenie','ćwiczenia','ćwiczeń')}</button></div>`}
function zpRow(e){const on=zp.open===e.k,k=esc(e.k),R=ZPR.includes(e.r)?ZPR:[e.r,...ZPR];
  return`<div class="zpx${on?' on':''}"><button class="row" data-a="zpOpen" data-k="${k}" aria-expanded="${on}"><div>${esc(e.name)}${e.sure?'':`<small>„${esc(e.raw)}”, sprawdź, czy o to chodzi</small>`}</div><b class="zpn">${esc(goalTxt(e.s,e.r))}</b></button>`+
    (!e.sure&&e.alt.length&&!on?`<div class="chips zda"><button data-a="zpAlt" data-k="${k}" data-n="${esc(e.name)}">Tak</button>${e.alt.map(a=>`<button data-a="zpAlt" data-k="${k}" data-n="${esc(a)}">${esc(a)}</button>`).join('')}</div>`:'')+
    (on?`<div class="zpe"><div class="szt"><label>Serie</label><button class="ib" data-a="zpSer" data-k="${k}" data-n="-1" aria-label="Mniej serii">−</button><b>${e.s}</b><button class="ib" data-a="zpSer" data-k="${k}" data-n="1" aria-label="Więcej serii">+</button></div><div class="chips" role="group" aria-label="Powtórzenia">${R.map(x=>`<button data-a="zpRep" data-k="${k}" data-n="${esc(x)}" aria-pressed="${x===e.r}">${esc(x.replace('-','–'))}</button>`).join('')}</div><label for="zpi">Ćwiczenie</label><input id="zpi" data-zx="${k}" list="exl" value="${esc(e.name)}" maxlength="80" autocomplete="off"><datalist id="exl">${EXLIB.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div class="btns" style="margin-top:10px"><button class="btn sec2" data-a="zpDel" data-k="${k}">Usuń</button><button class="btn" data-a="zpOpen" data-k="${k}">Gotowe</button></div></div>`:'')+`</div>`}
function zpPole(t){const d=t.dataset; // pisanie w polach tego arkusza; true: pole było stąd
  if(t.id==='zpt'){zp.txt=t.value;zpDraw()}
  else if(d.zn!=null){zp.naz[d.zn]=t.value;zp.dni.find(x=>x.k===+d.zn).name=t.value}
  else if(d.zw!=null){const w=t.value===''?null:+t.value;zp.wd[d.zw]=w;zp.dni.find(x=>x.k===+d.zw).wd=w}
  else if(d.zx!=null){const n=t.value.trim();if(n){zpF(d.zx).name=n;zpE(d.zx).name=n;t.closest('.zpx').querySelector('.row>div').textContent=n}}
  else return false;
  return true}

/* ---------- historia z innej aplikacji ----------
   Plik CSV z Hevy, Strong albo FitNotes (core/historia.js): najpierw podsumowanie, jednostka, niepewne nazwy i plany do wzięcia, dopiero „Dodaj” coś zapisuje.
   Tego, co już jest w dzienniku, ten kod nie zmienia: dochodzą tylko nowe treningi (id od „h”) i nowe plany, a „Cofnij wczytanie” usuwa dokładnie je. */
let hs=null; // {P: wiersze, N: nazwy, lb: true, false albo null (nie wiadomo), open: rozwinięta nazwa, pl: {nazwa planu: czy brać}, all: czy lista rozwinięta}
const hsZ=()=>{const na=Object.fromEntries(hs.N.map(e=>[e.raw,e.n]));hs.W=zbuduj(hs.P,{lb:!!hs.lb,na},S.workouts);const jest=new Set(Object.values(S.routines).map(x=>nz(x.name).trim()));hs.R=plany(hs.W.nowe).filter(x=>!jest.has(nz(x.name).trim()));hs.R.forEach(x=>{hs.pl[x.name]??=!jest.size})};
const hsKeep=()=>{const y=$('#sheet').scrollTop;hsDraw();$('#sheet').scrollTop=y},hsE=k=>hs.N[+k];
async function hsPlik(we){try{const P=czytaj(we),zn=new Set([...Object.values(S.workouts).flatMap(w=>w.ex.map(e=>e.name)),...Object.values(S.routines).flatMap(x=>x.ex.map(e=>e.name))]);
    hs={P,N:nazwy(P,S.settings.imN||{},[...zn]),lb:P.jed?false:null,open:null,pl:{},all:false};hs.N.forEach(e=>{e.pyt=!e.sure});hsZ();hsShow();return true}
  catch(e){const t=e instanceof ZlyPlik?e.message:'Nie udało się odczytać tego pliku.',m=$('#hsm');if(m){m.textContent=t;m.classList.add('bad')}else toast(t);return false}}
function hsShow(){sheet('Historia '+zA(hs.P.src),'<div id="hsb"></div>');hsDraw()}
function hsRow(e,i){const on=hs.open===i,q=e.pyt&&!e.sure&&!on,b=(n,t)=>`<button data-a="hsAlt" data-i="${i}" data-n="${esc(n)}">${esc(t)}</button>`;
  return`<div class="zpx${on?' on':''}"><button class="row" data-a="hsOpen" data-i="${i}" aria-expanded="${on}"><div>${esc(e.n)}<small>${e.n===e.raw?q?'w pliku osobno, podobne do: '+esc(e.alt[0]):'nazwa z pliku':`„${esc(e.raw)}”${q?', sprawdź, czy o to chodzi':''}`}</small></div><b class="zpn">${e.ile}×</b></button>`+
    (q?`<div class="chips zda">${e.kol?b(e.raw,'Zostaw osobno')+b(e.alt[0],'Połącz'):b(e.n,'Tak')+e.alt.map(a=>b(a,a)).join('')+b(e.raw,'Zostaw nazwę z pliku')}</div>`:'')+
    (on?`<div class="zpe"><label for="hsi">Ćwiczenie w Szlifie</label><input id="hsi" data-hn="${i}" list="exl" value="${esc(e.n)}" maxlength="80" autocomplete="off"><datalist id="exl">${EXLIB.map(n=>`<option value="${esc(n)}">`).join('')}</datalist><div class="btns" style="margin-top:10px"><button class="btn sec2" data-a="hsAlt" data-i="${i}" data-n="${esc(e.raw)}">Nazwa z pliku</button><button class="btn" data-a="hsOpen" data-i="${i}">Gotowe</button></div></div>`:'')+`</div>`}
function hsDraw(){const box=$('#hsb');if(!box)return;const{P,N,W,R}=hs,n=W.nowe.length,rok=k=>dshort(k)+' '+k.slice(0,4);
  if(!n){box.innerHTML=`<div class="card"><div class="empty">Wszystkie treningi z tego pliku masz już w dzienniku (${W.jest}). Nic nie dochodzi i nic się nie zmienia.</div></div><button class="btn wide" style="margin-top:14px" data-a="close">Gotowe</button>`;return}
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
function hsPo(b){const c=hsCele(),n=b.w.length,pr=c&&c.L.some(e=>e.t.why==='przerwa');hsUn=b;
  sheet('Historia jest w Szlifie',`<div class="card"><div class="row"><div>Doszło ${pl(n,'trening','treningi','treningów')}${b.r.length?` i ${pl(b.r.length,'plan','plany','planów')}`:''}<small>Twoje wcześniejsze wpisy są bez zmian.</small></div></div></div>`+
    (c&&c.L.length?`<h3 class="fh">Cele: ${esc(c.name)}</h3><div class="card">${c.L.map(e=>`<div class="row"><div>${esc(e.n)}<small>ostatnio ${dshort(e.t.L.date)}: ${tg(e.n,e.t.L.w,e.t.L.r)}</small></div><b class="zpn">${tgo(e.n,e.t)}</b></div>`).join('')}</div><p class="cap" style="padding-left:0">${pr?'Po przerwie dłuższej niż 6 tygodni cele zaczynają się lżej. ':''}Policzone z Twojej historii. Po każdym treningu przeliczą się same.</p>`:'')+
    `<button class="btn wide" style="margin-top:14px" data-a="close">Gotowe</button><button class="btn ghost wide" data-a="hsUndo">Cofnij wczytanie</button>`)}
let hsUn=null;const zA=x=>(x==='Strong'?'ze ':'z ')+x; // „z Hevy”, ale „ze Strong”

/* ---------- Sędzia, próbna wersja ----------
   Telefon stoi, aparat patrzy, core/sedzia.js liczy pełne powtórzenia, a wynik wpada w serię tak, jakby ktoś ją odhaczył (A.tick), razem z przerwą.
   Domyślnie schowany: włącza się go w Ustawieniach (settings.sedz), a wtedy stoi w menu ⋯ przy ćwiczeniach, które umie ocenić (sedzR).
   Ćwiczenie poznaje sam, ale tylko spośród tych z dzisiejszego treningu, z pierwszeństwem dla tego, przy którym ktoś go otworzył. Serię bez ciężaru zostawia do odhaczenia.
   Po powrocie „Cofnij” zdejmuje wszystko, co wpisał. proba: z Ustawień, tylko do wypróbowania. */
const sedzKarta=()=>`<b>Sędzia (próbna wersja)</b><p class="cap" style="padding:4px 0 0">Stawiasz telefon, a aparat liczy powtórzenia i wpisuje serię. Może się pomylić, wynik poprawisz. Obraz nie wychodzi z telefonu. Przy pierwszym użyciu pobiera się 15 MB.${S.settings.sedz?' W treningu znajdziesz go w menu ⋯ przy ćwiczeniu.':''}</p><div class="btns">${S.settings.sedz?'<button class="btn sec2" data-a="sedzTest">Wypróbuj</button><button class="btn sec2" data-a="sedzOff">Wyłącz</button>':'<button class="btn sec2" data-a="sedzOn">Włącz</button>'}</div>`;
const sedzPrz=n=>{S.settings.sedz=n;put('settings','main');const k=$('#sedzK');if(k)k.innerHTML=sedzKarta()}; // sama karta, żeby nie zgubić niezapisanych przerw obok
let sedzCz=0;
function sedzOtw(proba,ei){const w0=active(),e0=w0&&w0.ex[ei];if(sedzCz||$('#sdz')||!w0&&!proba)return;sedzCz=1;
  try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume();speechSynthesis.speak(new SpeechSynthesisUtterance(' '))}catch(e){} // dźwięk i głos trzeba włączyć od razu przy stuknięciu
  const byl=new Map,p0=[restEnd,restLen];let ost=null; // byl: seria → powtórzenia sprzed Sędziego
  const gdzie=r=>{const w=active(),c=w&&curS(w),i=w?[w.ex.indexOf(e0),c?c[0]:-1,...w.ex.keys()].find(i=>i>=0&&sedzR(w.ex[i].name)===r&&w.ex[i].sets.some(s=>!s.done&&!byl.has(s))):undefined;return i===undefined?null:{i,e:w.ex[i],n:w.ex[i].sets.findIndex(s=>!s.done&&!byl.has(s))}};
  const kgs=s=>num(s.w)>0?kg(num(s.w))+'\u00a0kg':'',opis=g=>{if(!g)return'';const s=g.e.sets[g.n];return[g.e.name,`seria ${g.n+1} z ${g.e.sets.length}`,kgs(s),num(s.r)?`cel ${s.r}`:''].filter(Boolean).join(' · ')};
  const tekst=()=>{const{g,s,bez,n}=ost,co=`${g.e.name}: ${kgs(s)?kgs(s)+'\u00a0×\u00a0':''}${n}`;return!n?'Nic nie wpisane.':bez?`${co}. Brakuje ciężaru: wpisz go potem i odhacz serię.`:`${co}. Wpisane, seria ${g.n+1} z ${g.e.sets.length}.`};
  import('./sedzia.js?v=1.38.0').then(m=>{sedzCz=0;m.sedzia({ac:actx,proba,znam:!proba&&lsGet('fit.sedz')==='1',naStart(){lsSet('fit.sedz','1')},...proba?{}:{
    ruchy:[...new Set(w0.ex.map(e=>sedzR(e.name)).filter(Boolean))],celDla:r=>opis(gdzie(r)),teraz(){const w=active(),c=w&&curS(w),e=w&&w.ex.includes(e0)&&e0.sets.some(s=>!s.done)?e0:c&&w.ex[c[0]];return e?sedzR(e.name):null},
    naSerie(n,k){ost=null;const g=gdzie(k.ruch);if(!g)return{tekst:'Wszystkie serie tego ćwiczenia są już zrobione, więc nic nie wpisuję.'};
      const s=g.e.sets[g.n],r0=s.r,bez=noKg(g.e.name,s.w);s.r=String(n);
      if(bez){put('workouts',active().id);render()}else{g.e.okw=num(s.w);render();A.tick({e:String(g.i),s:String(g.n)});if(!s.done){s.r=r0;render();return{tekst:'Tej serii nie dało się wpisać. Popraw ją w treningu.'}}}
      byl.set(s,r0);ost={g,s,bez,n,r0};const d=gdzie(k.ruch),c=curS(active());
      return{tekst:tekst(),wpisane:!bez,przerwa:restFor(g.e.name),nast:d?`Następna: ${opis(d)}. Po prostu zacznij.`:c&&!active().ex[c[0]].sets[c[1]].done&&active().ex[c[0]]!==g.e?`Dalej ${active().ex[c[0]].name}.`:'To była ostatnia seria.'}},
    naZmiane(n){const w=active();if(!ost||!w)return;const{s,bez,r0}=ost;ost.n=n;s.r=n?String(n):r0;if(!bez){s.done=n>0;if(n)s.t??=Date.now();else{delete s.t;selS={x:ost.g.e,s:ost.g.n}}}n?byl.set(s,r0):byl.delete(s);put('workouts',w.id);render();return{tekst:tekst()}},
    naKoniec(){render();nxShow();if(byl.size)toast(`Sędzia: ${pl(byl.size,'seria wpisana','serie wpisane','serii wpisanych')}`,()=>{const w=active();if(!w)return;byl.forEach((r,s)=>{s.done=false;delete s.t;s.r=r});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})}}})})
    .catch(()=>{sedzCz=0;toast('Nie udało się wczytać Sędziego')})}

/* ---------- akcje ---------- */
/* ---------- Ustawienia w czterech sekcjach ----------
   Dieta (cele, cel ze wzoru, promocje, makro ze zdjęcia), Trening (przerwy, ekran), Dane (zapis, kopia, usuwanie),
   O aplikacji (polityka prywatności, kontakt, zdrowie, źródła i licencje, wersja). Każda sekcja ma Wróć do menu. */
const AWK=['Gaśnie jak zwykle','Nie gaśnie w czasie przerwy','Nie gaśnie przez cały trening'];
const dietTxt=g=>g.kcal>0?`${g.kcal} kcal · B ${g.p} · T ${g.f} · W ${g.c}`:'Bez celu kalorii'+(g.p>0?` · białko ${g.p} g`:''); // podpis Diety w menu Ustawień
const hm=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')},ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let prvL=[];const prvAt=x=>dshort(ymd(x.at))+', '+hm(x.at),prvTxt=x=>(x.ver?'wersja '+x.ver+' · ':'')+pl(Object.values(x.o.days||{}).filter(d=>d&&(d.items&&d.items.length||d.weight)).length,'dzień','dni','dni')+' z wpisami, '+pl(Object.values(x.o.workouts||{}).filter(w=>w&&w.end).length,'trening','treningi','treningów');
let aiOpen=0; // karta klucza API widoczna po „Makro ze zdjęcia” (albo gdy klucz już jest)
// Prywatna strona na uwagi: adres leży tylko w tym telefonie (fit.uwagi), poza kopią danych. Dopisek po # mówi stronie, z jakiej wersji i zakładki jest uwaga.
const uwOk=v=>/^https:\/\/claude\.ai\/[\w/-]+$/.test(v),uwAdr=()=>{const v=lsGet('fit.uwagi')||'';return uwOk(v)?v:''};
const uwRow=()=>uwAdr()?`<a class="row uwr" style="color:inherit;text-decoration:none" href="${esc(uwAdr()+'#szlif-'+VER.replace(/\./g,'-')+'-'+tab)}" target="_blank" rel="noopener"><div>Zgłoś uwagę<small>Co się zepsuło albo wkurza</small></div>${IC.go}</a>`:'';
const SET={
  uwagi(){sheet('Strona na uwagi',`<label for="uwadr">Adres strony</label><input id="uwadr" type="url" inputmode="url" autocomplete="off" placeholder="https://claude.ai/…" value="${esc(uwAdr())}"><p class="cap" style="padding:6px 0 0">Dla osób, które mają własną stronę na uwagi w Claude. Adres zostaje w tym telefonie, a w Ustawieniach pojawi się „Zgłoś uwagę”.</p><button class="btn wide" data-a="uwZap">Zapisz</button>`,'','info')},
  dieta(){const g=S.settings,pr=g.prof;
    sheet('Dieta',`<p class="cap" style="padding-left:0">Dzienne cele. Zostaw puste, jeśli nie liczysz kalorii.</p>${macRows(['kcal','p','f','c'].map(k=>g[k]>0?g[k]:''),'brak')}<div class="chips" style="margin-top:8px"><button data-a="calcOpen">Policz ze wzoru</button><button data-a="kcalFromMacros">Policz kcal z makro</button></div>${pr&&pr.h?`<p class="cap" style="padding:8px 0 0">${esc(profTxt(pr))}</p>`:''}${g.kcal>0?`<p class="cap" style="padding:8px 0 0">Na ekranie pasmo ${(g.band||bandOf(g.kcal)).join('–')} kcal${g.pr?', białko '+g.pr[0]+'–'+g.pr[1]+' g':g.p>0?', białko co najmniej '+g.p+' g':''}.${g.band?' Cel ze wzoru; co 4 tygodnie Postęp porówna go z wagą i dziennikiem.':''}</p>`:''}${pr&&pr.preg?`<p class="cap" style="padding:8px 0 0">${TXT.ciaza}</p>`:''}${g.kcal>0&&g.kcal<1200?`<p class="cap" style="padding:8px 0 0">${KLOW}</p>`:''}<button class="btn wide" style="margin-top:14px" data-a="saveS">Zapisz</button>
<div class="card nag" style="margin-top:18px"><b>Promocje z gazetek</b><p class="cap" style="padding:4px 0 0">Wybrane promocje Lidla i Biedronki w Diecie, najpierw na to, co jesz. Lista jest aktualizowana ręcznie, więc ceny mogą być nieaktualne.</p><div class="btns">${g.promo?'<button class="btn sec2" data-a="promos">Zobacz promocje</button><button class="btn sec2" data-a="promoOff">Ukryj</button>':'<button class="btn sec2" data-a="promoOn">Pokazuj promocje w Diecie</button>'}</div></div>
${NATIVE?'':aiCfg().key||aiOpen?aiCard():`<div class="card nag" style="margin-top:12px"><b>Makro ze zdjęcia</b><p class="cap" style="padding:4px 0 0">Dla osób z własnym kluczem API Anthropic: Claude liczy makro ze zdjęcia talerza albo z opisu.</p><div class="btns"><button class="btn sec2" data-a="aiOn">Włącz</button></div></div>`}`,'','')},
  trening(){const g=S.settings;
    sheet('Trening',`<p class="cap" style="padding-left:0">Ile trwa przerwa między seriami</p><label>Ciężkie (ława, przysiad)</label>${rstCh('srm',+g.restM)}<label>Pozostałe ćwiczenia</label>${rstCh('sr',+g.rest)}<p class="cap" style="padding:6px 0 0">Inną przerwę dla jednego ćwiczenia ustawisz w treningu, w jego menu (⋯).</p><label for="saw" style="margin-top:12px">Ekran w czasie treningu</label><select id="saw">${[1,2,0].map(v=>`<option value="${v}"${(g.awake===0?0:g.awake===2?2:1)===v?' selected':''}>${AWK[v]}</option>`).join('')}</select><button class="btn wide" style="margin-top:14px" data-a="saveS">Zapisz</button><div class="card nag" id="sedzK" style="margin-top:18px">${sedzKarta()}</div>`,'','')},
  dane(){const nd=Object.values(S.days).filter(d=>d.items.length||d.weight).length,nw=Object.values(S.workouts).filter(w=>w.end).length;
    sheet('Dane',`<div class="card nag"><b>Twoje dane</b><p class="cap" style="padding:4px 0 0">${store.ok?'Zapisują się w tym urządzeniu od razu po każdej zmianie.':'Uwaga: zapis w pamięci urządzenia teraz nie działa. Zrób kopię do pliku.'} Masz ${pl(nd,'dzień','dni','dni')} z wpisami, ${pl(nw,'trening','treningi','treningów')} i ${pl(Object.keys(S.foods).length,'własny produkt','własne produkty','własnych produktów')}. Ostatni zapis: ${S.savedAt?ago(S.savedAt):'jeszcze nic nie wpisano'}.</p><p class="cap" style="padding:6px 0 0">Kopia zapasowa: ${S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona'}. Przyda się, gdy zmienisz telefon albo usuniesz ikonę aplikacji.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn sec2" data-a="imp">Wczytaj kopię</button></div></div><div class="card" style="margin-top:12px"><button class="row" data-a="hsNew"><div>Historia z innej aplikacji<small>Treningi z Hevy, Strong albo FitNotes</small></div>${IC.go}</button>${[...new Set(Object.values(S.workouts).map(w=>w.imp).filter(x=>typeof x==='string'))].map(x=>`<div class="row"><div>Wczytane ${esc(zA(x))}<small>${pl(Object.values(S.workouts).filter(w=>w.imp===x).length,'trening','treningi','treningów')}</small></div><button class="btn sec2" data-a="hsDel" data-n="${esc(x)}">Usuń</button></div>`).join('')}</div><div id="prv"></div><button class="btn ghost wide" style="margin-top:12px" data-a="wipeAsk">Usuń wszystkie dane</button>`,'','');
    beforeUpdate().then(L=>{const el=$('#prv');prvL=L;if(!el||!L.length)return; // kopie, które aplikacja odkłada sama przed aktualizacją
      el.innerHTML=`<div class="card nag" style="margin-top:12px"><b>Sprzed aktualizacji</b><p class="cap" style="padding:4px 0 0">Przy każdej nowej wersji Szlif sam odkłada kopię wpisów. Zostają trzy ostatnie, tylko w tym urządzeniu.</p>${L.map((x,i)=>`<div class="row"><div>${esc(prvAt(x))}<small>${esc(prvTxt(x))}</small></div><button class="btn sec2" data-a="prvAsk" data-i="${i}">Przywróć</button></div>`).join('')}</div>`})},
  info(){const em=INFO.email,mail=/^[^\s@\[]+@[^\s@]+$/.test(em);
    sheet('O aplikacji',`<div class="card nag" id="verc" style="margin-bottom:12px">${verCard()}</div><div class="card"><button class="row" data-a="privacy"><div>Polityka prywatności<small>Co zapisuje aplikacja i z czym się łączy</small></div>${IC.go}</button><button class="row" data-a="ob" data-demo="1"><div>Ekran powitalny<small>Podgląd tego, co widzi nowa osoba. Nic się nie zapisze.</small></div>${IC.go}</button><button class="row" data-a="settings" data-s="uwagi"><div>Strona na uwagi<small>${uwAdr()?'Podłączona':'Niepodłączona'}</small></div>${IC.go}</button><button class="row" data-a="lang"><div>English version<small>Ta sama aplikacja po angielsku, z tymi samymi wpisami</small></div>${IC.go}</button><div class="row"><div>Kontakt<small>${mail?`<a href="mailto:${esc(em)}">${esc(em)}</a>`:esc(em)} · aplikację udostępnia ${esc(INFO.wydawca)}</small></div></div></div>
<div class="card nag" style="margin-top:12px"><b>Zdrowie</b><p class="cap" style="padding:4px 0 0">${ZDR.join(' ')}</p></div><div class="card nag" style="margin-top:12px"><b>Źródła danych i licencje</b><p class="cap" style="padding:4px 0 0">Baza produktów: <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, licencja <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>. Dane wpisują użytkownicy, więc mogą mieć błędy: porównuj je z etykietą.</p><p class="cap" style="padding:6px 0 0">Piekarnie i sieci z gotowym jedzeniem (nazwa firmy w nawiasie): wartości ze stron tych firm. Szlif nie jest z nimi powiązany.</p><p class="cap" style="padding:6px 0 0">Podstawowe produkty i porcje domowe (sztuka, łyżka, szklanka): tabele <a href="https://fdc.nal.usda.gov" target="_blank" rel="noopener">USDA FoodData Central</a>, domena publiczna (CC0), nazwy po polsku przygotowane do tej aplikacji. To średnie wartości, konkretny produkt może się różnić.</p><p class="cap" style="padding:6px 0 0">Czytnik kodów: barcode-detector i zxing-wasm (MIT), ZXing-C++ (Apache 2.0). Czytnik paragonów i etykiet: onnxruntime-web (MIT), modele PaddleOCR (Apache 2.0). Makro ze zdjęcia: SDK Anthropic (Apache 2.0). Fonty Anton, Barlow i Barlow Condensed: SIL Open Font License 1.1.</p><button class="btn ghost wide" data-a="lic">Teksty licencji</button></div>`,'','');if(Date.now()-up.at>6e4)upCheck(true)}};
// polityka prywatności z pliku polityka.html (ta sama strona służy jako adres dla App Store)
async function privacyHtml(){const res=await fetch('polityka.html',{cache:'no-cache'}).catch(()=>caches.match('polityka.html'));if(!res||!res.ok)throw new Error('brak');
  const m=new DOMParser().parseFromString(await res.text(),'text/html').querySelector('main');if(!m)throw new Error('brak');
  m.querySelectorAll('script,style,iframe,object,embed').forEach(e=>e.remove());m.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});return m.innerHTML}

/* ---------- ekran powitalny i cel ze wzoru ----------
   Nowa osoba (bez wpisów, treningów i planów) przy pierwszym uruchomieniu: 1) cel i zastrzeżenie zdrowotne,
   2) dane do propozycji kalorii i makro (wzór działu żywieniowego w core/cele.js), 3) gotowy plan albo „Później”.
   Każdy krok da się pominąć. Profil idzie do S.settings.prof = {goal, sex, by, h, act, tr}, waga do dzisiejszego dnia.
   Ten sam arkusz liczy cel z Ustawień (Dieta, „Policz ze wzoru”). Po przejściu albo pominięciu fit.zdr jest potwierdzone. */
const isNew=()=>!Object.keys(S.workouts).length&&!Object.keys(S.routines).length&&!Object.values(S.days).some(d=>d.items&&d.items.length||d.weight);
const OBG=[['red','Schudnąć','redukcja'],['utrz','Utrzymać wagę','i budować siłę'],['masa','Przybrać na masie','więcej mięśni']];
const SEXL=[['K','Kobieta'],['M','Mężczyzna'],['X','Średnia z obu']];
const ACTL=[['siedze','Głównie siedzę'],['troche','Trochę chodzę'],['nogi','Dużo na nogach'],['fizycznie','Praca fizyczna']];
const lastW=()=>{const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();return k?S.days[k].weight:0};
// waga ciała inna o ponad 10% od ostatniej z wcześniejszego dnia: ta ostatnia waga, a gdy nie ma o co pytać, 0
const oddBw=v=>{const k=Object.keys(S.days).filter(k=>k<today()&&S.days[k].weight>0).sort().pop(),l=k?S.days[k].weight:0;return v>0&&l&&Math.abs(v-l)>l*.1?l:0};
const askBw=(v,l)=>sheet('Na pewno '+d1(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">Ostatnio waga wynosiła ${d1(l)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="close">Popraw</button><button class="btn" data-a="saveW" data-ok="${v}">Tak, zapisz</button></div>`);
const askW=(e,d,v,mx)=>sheet('Na pewno '+kg(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">${esc(e.name)}: dotąd najwięcej było ${BWX.test(e.name)?'+':''}${kg(mx)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="tickNo" data-e="${d.e}" data-s="${d.s}">Popraw</button><button class="btn" data-a="tickOk" data-e="${d.e}" data-s="${d.s}"${d.all?' data-all="1"':''}>Tak, zapisz</button></div>`);
const profTxt=pr=>['Cel: '+(OBG.find(x=>x[0]===pr.goal)||['','Utrzymać wagę'])[1].toLowerCase(),pr.by?pl(new Date().getFullYear()-pr.by,'rok','lata','lat'):'',pr.h?pr.h+' cm':'',ACT[pr.act]?(ACTL.find(x=>x[0]===pr.act)||[])[1].toLowerCase():'',pr.tr!=null?pl(pr.tr,'trening','treningi','treningów')+' w tygodniu':'',pr.preg===1?'ciąża':pr.preg===2?'karmienie piersią':''].filter(Boolean).join(' · ');
let ob=null; // arkusz celu: {from:'ob'|'set', demo, goal, sex, by, h, w, act, tr}
const OBN=5; // kroki po powitaniu: cel, o Tobie, ruch, wynik, plan
const obTop=n=>`<div class="obt"><div class="dots" role="img" aria-label="Krok ${n} z ${OBN}">${[...Array(OBN)].map((_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</div>${ob&&ob.demo?'<span>Podgląd, nic się nie zapisze</span>':''}</div>`;
function calcRead(){const v=id=>{const e=$('#'+id);return e?e.value:null},a=v('obage'),b=v('obh'),c=v('obw');
  if(a!=null)ob.by=new Date().getFullYear()-r(num(a));if(b!=null)ob.h=r(num(b));if(c!=null)ob.w=r1(num(c))}
function calcRes(){const y=new Date().getFullYear();
  if(!ob.sex||!(ob.by>=y-110&&ob.by<=y-5)||!(ob.h>=100&&ob.h<=250)||!(ob.w>=30&&ob.w<=400))return{blocked:'brakprofilu'};
  return plan(fromProf({sex:ob.sex,by:ob.by,h:ob.h,act:ob.act,tr:ob.tr||0,goal:ob.goal||'utrz',k:ob.k||1,preg:ob.sex==='M'?0:ob.preg||0},ob.w,y))}
function calcUpd(){calcRead();const o=calcRes(),el=$('#obp');if(!el)return;
  if(o.blocked){el.innerHTML=`<p class="cap obn">${o.blocked==='ponizej18'?TXT.ponizej18:o.blocked==='ciaza'?TXT.ciaza:TXT.brak}</p>`;return}
  el.innerHTML=`<div class="card nag prop"><b>Propozycja: ${o.kcal} kcal dziennie</b><p class="cap" style="padding:4px 0 8px">Białko ${o.p[0]}–${o.p[1]} g, tłuszcz ${o.f} g, węglowodany ${o.c} g. Każdą liczbę możesz poprawić.</p>${macRows([o.kcal,o.pm,o.f,o.c])}${o.notes.map(n=>`<p class="cap" style="padding:8px 0 0">${NOTE[n]}</p>`).join('')}<p class="cap" style="padding:8px 0 0">${TXT.start}${o.goal==='red'?' '+TXT.red:''}</p></div>`}
// Liczby bez klawiatury (1.21.0, przegląd pól z 21 gru): duża liczba, którą można stuknąć i wpisać, − i + (przytrzymanie przyspiesza), suwak przy liczeniu celu
const NB={obage:{st:1,min:5,max:110},obh:{st:1,min:100,max:250},obw:{st:.1,min:30,max:400,dec:1,rs:.5},wt:{st:.1,min:20,max:400,dec:1},sk:{st:50,min:0,max:9950,snap:1},sp:{st:5,min:0,max:995,snap:1},sf:{st:5,min:0,max:995,snap:1},sc:{st:5,min:0,max:1995,snap:1},
 pod:{st:10,min:10,max:300,snap:1},g:{st:gst,min:1,max:5000,snap:1,dec:1},eg:{st:gst,min:1,max:5000,snap:1,dec:1},ek:{st:1,min:0,max:LIM.k100},ef:{st:.1,min:0,max:100,dec:1},ec:{st:.1,min:0,max:100,dec:1},ep:{st:.1,min:0,max:100,dec:1},cmin:{st:5,min:5,max:600,snap:1},cdist:{get st(){return ctype==='Basen'?50:.5},get dec(){return ctype!=='Basen'},min:0,get max(){return ctype==='Basen'?30000:500},snap:1}};
const nbSt=(c,v)=>typeof c.st==='function'?c.st(v):c.st;
const SLR={obage:[14,90],obh:[140,210],obw:[40,160]},DEFH={K:165,M:178,X:172},DEFW={K:65,M:80,X:72},HNOTE={K:'średnio u kobiet',M:'średnio u mężczyzn',X:'średnio'},MAC0={sk:2000,sp:100,sf:70,sc:250};
const MAC=[['sk','kcal','kcal',4.6],['sp','Białko','g',3.6],['sf','Tłuszcz','g',3.6],['sc','Węglowodany','g',3.6]];
const nbFmt=(id,v)=>id==='g'||id==='eg'?gf(v):NB[id].dec?d1(v):String(r(v));
const nbStart=id=>id==='wt'?lastW()||75:id==='obage'?30:id==='obh'?DEFH[ob&&ob.sex||'X']:id==='obw'?lastW()||DEFW[ob&&ob.sex||'X']:id==='g'?pick.f.g||100:id==='pod'?100:id==='cmin'?45:id==='cdist'?cLast()||(ctype==='Basen'?1000:5):MAC0[id]||0; // start, gdy pole jest puste
const nbx=(id,v,lab,unit,w,ph)=>`<div class="nb"><button class="ib" data-a="nstep" data-t="${id}" data-n="-1" data-rep="1" aria-label="${lab}: mniej">${IC.mi}</button><span class="nbv" style="--w:${w}ch"><input id="${id}" inputmode="${NB[id].dec?'decimal':'numeric'}" autocomplete="off" value="${esc(v)}"${ph?` placeholder="${ph}"`:''}${id==='wt'?' aria-label="Waga dziś w kg"':''}><i>${unit}</i>${SLR[id]?'':pasN('nb',`data-t="${id}" data-l="${lab}" data-u="${unit}"`)}</span><button class="ib" data-a="nstep" data-t="${id}" data-n="1" data-rep="1" aria-label="${lab}: więcej">${IC.plus}</button></div>`;
const pcOf=rg=>r((rg.value-rg.min)/(rg.max-rg.min)*100)+'%';
const slc=(id,lab,v,note,unit,w)=>{const[a,b]=SLR[id],c=Math.min(b,Math.max(a,v));
  return`<div class="sl"><div class="slh"><label for="${id}">${lab}</label><small id="${id}n">${note}</small></div>${nbx(id,nbFmt(id,v),lab,unit,w)}<div class="rg"><input type="range" id="${id}r" data-sl="${id}" min="${a}" max="${b}" step="${NB[id].rs||NB[id].st}" value="${c}" style="--pc:${r((c-a)/(b-a)*100)}%" aria-label="${lab}, suwak"></div></div>`};
function bodyF(){const y=new Date().getFullYear(),sx=ob.sex||'X',lw=lastW();ob.aD=ob.aD??!ob.by;ob.hD=ob.hD??!ob.h;ob.wD=ob.wD??!(ob.w||lw); // aD/hD/wD: wartość startowa, nikt jej jeszcze nie ruszył
  return slc('obage','Wiek',ob.by?y-ob.by:30,ob.aD?'ustaw swój':'','lat',3)+slc('obh','Wzrost',ob.h||DEFH[sx],ob.hD?HNOTE[sx]:'','cm',3.4)+slc('obw','Waga',ob.w||lw||DEFW[sx],ob.wD?'ustaw swoją':!ob.w&&lw?'z ostatniego ważenia':'','kg',4.4)}
function nbSync(el,src){const id=el.id,rg=$('#'+id+'r');if(id==='g')pv();if(id==='pod')podPv();if(id==='eg'||ETY.some(q=>q[0]===id))etyUpd(id);if(id==='cdist')document.querySelectorAll('[data-a=cdSet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===num(el.value))));
  if(rg){if(src!==rg){const v=num(el.value);if(v>0)rg.value=v}rg.style.setProperty('--pc',pcOf(rg))}
  if(ob&&SLR[id]){const k={obage:'aD',obh:'hD',obw:'wD'}[id];if(ob[k]){ob[k]=0;const n=$('#'+id+'n');if(n)n.textContent=''}calcUpd()}}
function nbSex(){const sx=ob.sex||'X';for(const[id,k,D,N]of[['obh','hD',DEFH,HNOTE],['obw','wD',DEFW,null]]){const el=$('#'+id);if(!el||!ob[k])continue;
  el.value=nbFmt(id,D[sx]);const rg=$('#'+id+'r');if(rg){rg.value=D[sx];rg.style.setProperty('--pc',pcOf(rg))}if(N){const n=$('#'+id+'n');if(n)n.textContent=N[sx]}}}
const macRows=(vals,ph)=>`<div class="mr">${MAC.map(([id,l,u,w],i)=>`<div class="mrr"><label for="${id}">${l}</label>${nbx(id,vals[i],l,u,w,ph)}</div>`).join('')}</div>`;
// basen i cardio: minuty i dystans palcem w bok albo − i +, pod spodem ostatni dystans i typowe
const cLast=()=>{const w=cardios().filter(w=>w.name===ctype&&w.m>0).sort((a,b)=>b.start-a.start)[0];return w?ctype==='Basen'?r(w.m):r1(w.m/1000):0};
const cBody=()=>{const b=ctype==='Basen',u=b?'m':'km',n=b?'Metry':'Kilometry',l=cLast();
  return`<div class="mr" style="margin-top:12px"><div class="mrr"><label for="cmin">Minuty</label>${nbx('cmin',cPrev(ctype),'Minuty','min',3.4)}</div><div class="mrr"><label for="cdist" id="cdl">${n}</label>${nbx('cdist','',n,u,4.4,'brak')}</div></div><div class="chips">${[...new Set([l,...(b?[500,1000,1500,2000]:[3,5,10])])].filter(Boolean).map(x=>`<button data-a="cdSet" data-v="${x}" aria-pressed="false">${x===l?'ostatnio ':''}${nbFmt('cdist',x)}\u00a0${u}</button>`).join('')}</div>`};
// przerwy w Ustawieniach: te same wartości co przy jednym ćwiczeniu
const RST=[60,90,120,150,180,240,300],rstCh=(id,v)=>`<input id="${id}" type="hidden" value="${v}"><div class="chips">${[...new Set([...RST,v])].sort((a,b)=>a-b).map(x=>`<button data-a="rstSet" data-k="${id}" data-n="${x}" aria-pressed="${x===v}">${mmss(x)}</button>`).join('')}</div>`;
// przygotowanie: typowe stopnie, moc i czas do stuknięcia, pola zostają na wszystko inne
const PST=[['Piekarnik','180°C','200°C','220°C'],['Airfryer','180°C','190°C','200°C'],['Patelnia','mały ogień','średni ogień','mocny ogień'],['Gotowanie','osolony wrzątek'],['Mikrofala','600 W','800 W','1000 W'],['Grill','średni ogień','mocny ogień']],PDT=['5 min','10 min','15 min','20 min','25 min','30 min','40 min'];
const prepCh=()=>[['pst',(PST.find(x=>x[0]===pmeth)||[]).slice(1)],['pdt',pmeth==='Mikrofala'?['30 s','1 min','2 min','3 min','5 min']:PDT]].map(([id,L])=>L.length?`<div class="chips">${L.map(x=>`<button data-a="prepSet" data-k="${id}" data-v="${x}" aria-pressed="${($('#'+id)||{}).value===x}">${x}</button>`).join('')}</div>`:'').join('');
const prepUpd=()=>{const e=$('#pch');if(e)e.innerHTML=prepCh()};
/* wybór ćwiczenia (dodaj, zamień): przy zamianie najpierw to, co na tę samą partię było już robione (cel policzy się z historii), potem podobne z biblioteki,
   dalej reszta historii i biblioteki; po literach zawęża, a słowa jak „biceps”, „ława” czy „RDL” też działają. Numer pierwszego pasującego wiersza to partia */
const EXW=[[/^(?!uginanie|wioslow).*(lawce|lawk|skosie$)/,'lawa klatka','Kg'],[/^(?!odwrotne).*rozpietki|pompki|krzyzow/,'klatka dipy','Kg'],[/zolniersk|hantli siedzac|arnold|landmine/,'barki','Bg'],[/wznosy/,'barki','Bg'],[/face pull|odwrotne/,'tyl barku barki','Bp'],[/prostowanie ramion|francusk|poreczach/,'triceps dipy','Rg'],[/uginanie (ramion|mlot|hantli|na modl)/,'biceps','Rp'],[/wioslow|podciag|sciagan|narciarz/,'plecy grzbiet','Pp'],[/martwy|hip thrust/,'nogi posladki tyl uda rdl mc','N'],[/plank|allahy|unoszenie nog/,'brzuch','Z'],[/przysiad|suwnic|(prostowanie|uginanie) nog/,'nogi uda siady','N'],[/palce/,'nogi lydki','N']];
const exG=n=>EXW.findIndex(([re])=>re.test(nz(n)));
let exE=null; // zamieniane ćwiczenie albo null przy dodawaniu
const exW=k=>EXW.filter(([re])=>re.test(k)),exSl=k=>exW(k).map(x=>x[1]).join(' '),exKod=k=>exW(k).map(x=>x[2]).join(''); // słowa do szukania i kod partii: K klatka, P plecy, N nogi, B barki, R ręce, Z brzuch; g i p to pchanie i ciągnięcie
const CZ=[['','Wszystkie'],['K','Klatka'],['P','Plecy'],['N','Nogi'],['B','Barki'],['R','Ręce'],['Z','Brzuch']];let exCz=''; // partia wybrana nad listą
const exList=()=>{const w=active()||{id:'',ex:(klPl()||{ex:[]}).ex},cz=exCz,q=nz(($('#xn')||{}).value).trim().split(/\s+/).filter(Boolean),m=new Map,put1=(n,t)=>{const k=nz(n);if(!m.has(k))m.set(k,{n,t})};
  const H=Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name));
  if(exE&&!q.length&&!cz){const al=alts(exE.name),g=exG(exE.name),pod=n=>al.some(a=>same(a,n));H.filter(n=>pod(n)||g>=0&&exG(n)===g).forEach(n=>put1(n,pod(n)?'podobne':'ta sama partia'));al.forEach(n=>put1(n,'podobne'))}
  [...H,...EXLIB].forEach(n=>put1(n));
  const on=new Set(w.ex.map(e=>nz(e.name))),L=[...m.entries()].filter(([k])=>!on.has(k)&&(!cz||exKod(k).includes(cz))&&q.every(z=>(' '+k.replace(/[()]/g,' ')+' '+exSl(k)).includes(' '+z))).map(x=>x[1]).slice(0,q.length?12:cz?30:16);
  return L.length?`<div class="card">${L.map(({n,t})=>{const l=lastSets(n,w.id),b=l&&l.reduce((a,x)=>num(x.w)>num(a.w)||num(x.w)===num(a.w)&&num(x.r)>num(a.r)?x:a);return`<button class="row" data-a="${active()?'exQuick':'klPick'}" data-n="${esc(n)}"${exE&&active()?` data-e="${w.ex.indexOf(exE)}"`:''}><div>${esc(n)}${t||b?`<small>${[t,b?'ostatnio '+tg(n,num(b.w),esc(b.r)):''].filter(Boolean).join(' · ')}</small>`:''}</div>${IC.go}</button>`}).join('')}</div>`
    :`<p class="cap" style="padding-left:0">Nie ma go na liście. Wpisz pełną nazwę i stuknij przycisk niżej.</p>`};
const exCzH=()=>`<div class="czs" id="xcz">${CZ.map(([k,t])=>`<button data-a="exCzS" data-k="${k}" aria-pressed="${exCz===k}">${t}</button>`).join('')}</div>`;
const exCzU=k=>{exCz=k;const s=$('#xcz'),x=s.scrollLeft;s.outerHTML=exCzH();$('#xcz').scrollLeft=k?x:0};
const exPick=(b,d)=>`${exCzH()}<input id="xn" placeholder="Szukaj albo wpisz własne" aria-label="Nazwa ćwiczenia" autocomplete="off" autocorrect="off" enterkeyhint="done"><div id="xl" style="margin-top:12px">${exList()}</div><button class="btn wide" style="margin-top:12px" id="xb" hidden data-a="${d}"${exE&&active()?` data-e="${active().ex.indexOf(exE)}"`:''}>${b}</button>`;
const wBox=(tw,lw)=>`<div class="wst">${nbx('wt',tw?d1(tw):lw?d1(lw):'','Waga dziś','kg',4.4,'kg')}<p class="cap" style="text-align:center;padding:4px 0 10px">${tw?'Dzisiejsza waga jest zapisana. Zmień i zapisz, żeby poprawić.':lw?'Na start ostatnia waga. Stuknij − albo + i zapisz.':'Wpisz wagę albo stuknij + i zapisz.'}</p><button class="btn wide" data-a="saveW">Zapisz wagę</button></div>`;
const chip=(k,v,t)=>`<button data-a="obSet" data-k="${k}" data-v="${v}" aria-pressed="${String(ob[k])===String(v)}">${t}</button>`;
const A={
  skan(d){const k=d&&d.k||(parItem||swapItem?'kod':lsGet('fit.skan')||'kod');if(k==='kod')return A.scan();
    if(k==='etykieta'){newCode='';newName='';return sheet('Skanuj',skanTab(k)+etyIn('Zrób zdjęcie etykiety')+etyGal()+`<p class="cap" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wpisz liczby ręcznie. ':''}Kalorie i makro przepiszą się same. ${etyRada} Zdjęcie nie opuszcza telefonu.<span id="prm"></span></p><button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>`),pobranie()}
    lsSet('fit.skan',k);loadDB();const n=par?par.L.length:0;
    sheet('Skanuj',`${skanTab('paragon')}${n?`<button class="btn wide" style="margin-bottom:10px" data-a="parBack">Wróć do sprawdzania (${n})</button>`:''}<div id="prl"><label class="btn wide" for="prf" data-a="parFoto" style="margin:0 0 8px;font-size:17px;cursor:pointer">Zrób albo wybierz zdjęcie</label></div><input id="prf" type="file" accept="image/*" hidden><div id="prw"><button class="btn sec2 wide" data-a="parPaste">Wklej tekst z paragonu</button></div><div id="prbox"></div><div class="pfo" id="prf2" hidden></div><p class="cap" id="prst" role="status" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wklej tekst z paragonu.':''}</p><p class="cap" style="padding-left:0">Może to być paragon albo zrzut ekranu z zamówieniem, na przykład z Jusha. Produkty trafią do „Kupione ostatnio” w Dodaj. Zdjęcie nie opuszcza telefonu, zapisują się tylko nazwy produktów i data.<span id="prm"></span></p><details class="cap" style="padding-left:0"><summary>Jak skopiować tekst ze zdjęcia</summary>Otwórz zdjęcie paragonu w Zdjęciach, przytrzymaj palec na tekście, zaznacz całość i stuknij Kopiuj. Potem wróć tu i wklej.</details>`);
    pobranie()},
  parFoto(){przygotuj().catch(()=>{})}, // czytnik rusza od razu, zanim zdjęcie będzie gotowe
  parBack(){if(par)parShow(0)},
  async parPaste(){let t='';try{t=await navigator.clipboard.readText()}catch(e){}
    if(!$('#prbox'))return;if(t&&await parRead(t))return;
    $('#prbox').innerHTML=`<label for="prt">Wklej tutaj tekst z paragonu</label><textarea id="prt"></textarea><button class="btn wide" style="margin-top:8px" data-a="parGo">Czytaj</button>`;
    $('#prst').textContent=t?'W skopiowanym tekście nie widzę produktów.':'';pisz($('#prt'))},
  async parGo(){const t=$('#prt').value.trim();if(!t)return toast('Najpierw wklej tekst');if(!await parRead(t)&&$('#prst'))$('#prst').textContent='Nie widzę tu nazw produktów. Zaznacz na zdjęciu cały paragon i skopiuj jeszcze raz.'},
  parOpen(d){const i=+d.i,o=par.open;par.open=o===i?-1:i;if(o>=0&&o!==i)parDraw(o);parDraw(i);gone()},
  parSet(d){const l=par.L[+d.i];const bylo=parZost();l.c=+d.j;l.ruszone=1;drg();parDraw(+d.i);const el=$('#pr'+d.i);el.classList.add('teraz');
    if(bylo&&!parZost()){const b=$('#parok');b.classList.remove('bum');b.offsetWidth;b.classList.add('bum')}},
  parFind(d){const i=+d.i;par.y=$('#sheet').scrollTop;const n=par.L[i].n;A.add({m:addMeal});parItem={i};$('#sheet .top h2').textContent='Z paragonu: '+n;$('#sheet [data-a=newFood]').insertAdjacentHTML('afterend','<button data-a="parBack2">Wróć do paragonu</button>');onlyKod();flist();pisz($('#q'))},
  parBack2(){parItem=null;parShow(par&&par.y||0)},
  parPom(){par.pom=!par.pom;parShow();gone()},
  parAdd(){if(!par||!parIle())return;const b={...S.bought},m={...S.par},was=par,n=dodajKupione(par.L,par.d);persist();par=null;drg();A.add({m:addMeal});wpadaj($('#fl .card'),'.row');
    toast('Dodano do kupionych: '+pl(n,'produkt','produkty','produktów'),()=>{S.bought=b;S.par=m;persist();par=was;parShow(0)})},
  kupAll(){kupAll=1;flist()},
  kupDel(){const k=kid(pick.f.name),x=S.bought[k];if(!x)return;S.bought[k]={...x,off:1};put('bought',k);A.add({m:addMeal});toast('Usunięto z kupionych: '+x.name,()=>{S.bought[k]=x;put('bought',k);if($('#fl'))flist()})},
  tab(d){if(tab!==d.t)trSel=null;tab=d.t;render();scrollTo(0,0)},
  day(d){cur=shift(cur,+d.n);render()},
  close,
  today(){if(cur!==today()){cur=today();render()}else if(!coarse())try{$('#dzien').showPicker()}catch(_){}}, // telefon otwiera kalendarz sam, komputer dopiero na prośbę
  add(d){addMeal=+d.m;newCode='';swapItem=null;parItem=null;kupAll=0;oncand=[];KA=null;if(!d.keep)adl=[];loadDB();sheet('Dodaj do: '+MEALS[addMeal],`<input id="q" type="search" enterkeyhint="search" placeholder="Szukaj albo powiedz cały posiłek" aria-label="Szukaj produktu" autocomplete="off"><div class="btns" style="margin:10px 0"><button class="btn sec2" data-a="skan">Skanuj kod, paragon, etykietę</button>${aiCfg().key&&!NATIVE?'<button class="btn sec2" data-a="ai">Zdjęcie lub opis</button>':''}</div><div class="chips" style="margin:0 0 10px"><button data-a="newFood">Własny produkt</button></div><div id="fl"></div><div id="on" style="margin-top:10px"></div>`);flist()},
  pick(d){portion({...(d.o?oncand:cand)[+d.i]})},
  quick(d,el){const f=cand[+d.i];if(!f)return;if(parItem)return parPick(f);if(swapItem)return doSwap(swapItem,f);const g=f.g||100,dd=day(cur,1); // jedno dotknięcie: ta sama porcja co ostatnio, arkusz zostaje otwarty
    addItems([{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}]);const it=dd.items[dd.items.length-1];render();adl=[it.id,...adl];
    drg();const q=$('#q');if(q&&q.value){q.value='';pisz(q);flist();gone();return toast('Dodano: '+f.name+', '+gf(g)+' g',()=>{const ix=dd.items.indexOf(it);if(ix>=0){dd.items.splice(ix,1);put('days',dd.id);render();if($('#fl'))flist()}})} // z wyszukiwania: pole od razu wolne na następny produkt
    if(el.nextElementSibling)el.nextElementSibling.remove();el.outerHTML=pas('g',gf(g),'g',`data-id="${esc(it.id)}"`);el=document.querySelector(`#fl pas-n[data-id="${it.id}"]`);el.classList.add('nowe'); // z listy: w miejscu „+” staje porcja do poprawienia palcem
    toast('Dodano: '+f.name+', '+gf(g)+' g',()=>{const ix=dd.items.indexOf(it);if(ix>=0){dd.items.splice(ix,1);put('days',dd.id);render()}
      if(el&&el.isConnected)el.outerHTML=`<button class="ib qadd" data-a="quick" data-i="${d.i}" aria-label="Dodaj od razu ${r(g)} g">${IC.plus}</button>${drgIn()}`})},
  zdDel(d){zd.splice(+d.j,1);gone();if(zd.some(x=>!x.brak))$('#zdl').innerHTML=zdHtml();else{$('#q').value='';flist()}},
  zdAlt(d){const x=zd[+d.j],a=x&&x.alt[+d.i];if(!a)return;Object.assign(x,{name:a.name,kcal:a.kcal,p:a.p,f:a.f,c:a.c,sure:true});$('#zdl').innerHTML=zdHtml()},
  zdAdd(){const L=zd.filter(x=>!x.brak),za=L.find(x=>!(x.g>0&&x.g<=LIM.g));if(za)return toast(`Popraw liczbę: ${short(za.name)} od 0 do ${LIM.g}\u00a0g`);const dd=day(cur,1),k=cur,o=[];for(const x of L){const n=x.n>1&&x.n%1===0&&!x.ch?x.n:1,g=x.g/n;for(let j=0;j<n;j++){const i={id:uid(),meal:addMeal,name:x.name,g,kcal:x.kcal*g/100,p:x.p*g/100,f:x.f*g/100,c:x.c*g/100};o.push(i);dd.items.push(i)}}
    put('days',k);zd=null;close();render();toast('Dodano: '+pl(L.length,'produkt','produkty','produktów'),()=>{dd.items=dd.items.filter(i=>!o.includes(i));put('days',k);render()})},
  fav(d,el){const f=pick&&pick.f;if(!f)return;gone();const on=!isFav(f.name),g=num(($('#g')||{}).value)||f.g||100,id=favId(f.name),was=S.favs[id];
    const upd=()=>{if(!el.isConnected)return;const v=isFav(f.name);el.setAttribute('aria-pressed',String(v));el.setAttribute('aria-label',v?'Usuń z ulubionych':'Dodaj do ulubionych')};
    setFav(f,on,g);upd();render();toast(on?'Dodano do ulubionych':'Usunięto z ulubionych',()=>{if(on)setFav(f,false);else{S.favs[id]=was;put('favs',id)}upd();render()})}, // Cofnij oddaje ulubiony z jego porcją, a nie z gramami z pola; render: karta promocji w Diecie od razu uwzględnia ulubione
  prepEdit(){const f=pick.f,o=(S.settings.prep||{})[nz(f.name)]||{},t=prepFor(f.name),l=t&&!t.own?t.ls[0]:{};
    pick.f={...f,g:num(($('#g')||{}).value)||f.g};pmeth=o.m||(PMETH.includes(l.m)?l.m:'Piekarnik');
    sheet('Przygotowanie: '+f.name,`<p class="cap" style="padding-left:0">Przepisz z opakowania. Pokaże się przy tym produkcie zamiast typowych wartości.</p><div class="chips">${PMETH.map(m=>`<button data-a="pmeth" data-n="${m}" aria-pressed="${m===pmeth}">${m}</button>`).join('')}</div><div class="g2" style="margin-top:4px"><div><label for="pst">Stopnie albo moc</label><input id="pst" value="${esc(o.s||'')}" placeholder="${esc(/°C|W$/.test(l.s||'')?l.s:'np. 200°C')}"></div><div><label for="pdt">Czas</label><input id="pdt" value="${esc(o.d||'')}" placeholder="${esc(l.d?String(l.d).split(', ')[0]:'np. 12–14 min')}"></div></div><div id="pch"></div><label for="pxt">Uwagi, można pominąć</label><input id="pxt" maxlength="80" value="${esc(o.x||'')}" placeholder="np. środkowa półka, obrócić w połowie"><div class="sbar"><button class="btn wide" data-a="prepSave">Zapisz</button></div>${o.m?'<button class="btn ghost wide" data-a="prepDel">Usuń mój sposób</button>':''}<button class="btn ghost wide" data-a="prepBack">Wróć</button>`);prepUpd()},
  pmeth(d){pmeth=d.n;document.querySelectorAll('#sheet [data-a=pmeth]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===pmeth));prepUpd()},
  prepSet(d){const i=$('#'+d.k);i.value=i.value===d.v?'':d.v;prepUpd()},
  prepSave(){let st=$('#pst').value.trim(),d=$('#pdt').value.trim();const x=$('#pxt').value.trim().slice(0,80);if(!st&&!d)return toast('Wpisz czas albo temperaturę');
    st=st.replace(/^(\d+)\s*(°\s*c?|st(opni)?\.?|c)?$/i,(a,n,u)=>pmeth==='Mikrofala'&&!u?n+' W':n+'°C').replace(/^(\d+)\s*w(at)?$/i,'$1 W');
    d=d.replace(/(\d)\s*-\s*(\d)/g,'$1–$2').replace(/^([\d–]+)$/,'$1 min');
    const m={...(S.settings.prep||{})};m[nz(pick.f.name)]={m:pmeth,s:st,d,x};S.settings.prep=m;put('settings','main');render();portion(pick.f,pick.edit,pick.n);prepShow()},
  prepDel(){const m={...(S.settings.prep||{})};delete m[nz(pick.f.name)];S.settings.prep=m;put('settings','main');render();portion(pick.f,pick.edit,pick.n);prepShow()},
  prepBack(){portion(pick.f,pick.edit,pick.n)},
  gset(d){$('#g').value=d.g;pv()},
  kesD(){kesD()},kesT(){kesT()},kesZ(){lsSet('fit.kesDzw',lsGet('fit.kesDzw')==='0'?'1':'0');kesZ()},
  uset(d){const[l,g]=miary(pick.f)[+d.j]||[];if(!g)return;const u=pick.u,k=u&&u.l===l&&Math.abs(num($('#g').value)-u.k*g)<0.05?u.k+1:1;
    pick.u={l,g,k};$('#g').value=String(r1(k*g)).replace('.',',');pv()},
  savePortion(){const s=scaled(),n=pick.n||1;if(wrong([[$('#g'),'gramy',LIM.g]]))return;if(s.g<=0)return toast('Podaj ilość w gramach');
    if(pick.edit){const d=day(cur,1),g=grpOf(pick.edit);g.forEach(i=>Object.assign(i,s)); // ta sama porcja dla wszystkich sztuk
      for(let j=g.length;j<n;j++)d.items.push({...g[0],id:uid()});
      if(n<g.length){const rm=g.slice(n);d.items=d.items.filter(i=>!rm.includes(i))}
      put('days',cur)}
    else{const f=pick.f; // produkt z bazy online zostaje w telefonie, żeby następnym razem był pod ręką i bez internetu
      if(f.src==='online'&&!Object.values(S.foods).some(x=>(f.code&&x.code===f.code)||same(x.name,f.name))){const id=uid();S.foods[id]={id,u:Date.now(),name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:s.g,...(f.code?{code:f.code}:{})}}
      const dd=day(cur,1),n0=dd.items.length;addItems(Array.from({length:n},()=>({name:f.name,...s})));const added=dd.items.slice(n0);
      adl=[...added.map(i=>i.id),...adl];render();A.add({m:addMeal,keep:1});const q=$('#q');if(q)pisz(q); // arkusz „Dodaj” zostaje otwarty z polem szukania: następny produkt bez ponownego „+ Dodaj”
      return toast('Dodano: '+f.name+', '+gf(s.g)+' g'+(n>1?' × '+n:''),()=>{dd.items=dd.items.filter(i=>!added.includes(i));put('days',dd.id);render();if($('#fl'))flist()})}
    close();render()},
  nset(d){pick.n=Math.max(1,Math.min(50,(pick.n||1)+(+d.n)));$('#nn').textContent=pick.n;$('#gl').textContent=pick.n>1?'Gramy na sztukę':'Ilość w gramach';pv()},
  editItem(d){const i=day(cur).items.find(i=>i.id===d.id);if(!i)return;const g=i.g||100;addMeal=i.meal;const na=v=>(v||0)/g*100;portion({name:i.name,g,kcal:na(i.kcal),p:na(i.p),f:na(i.f),c:na(i.c)},i)},
  delItem(){const i=pick.edit;close();delI(i)},
  startT(d){tab='trening';A.start(d)},
  promos(d){const L=promos();pf=d&&d.f||pf||(L.some(x=>x.hits||x.fav)?'dla':'bialko');
    const F={dla:'Dla Ciebie',bialko:'Najtańsze białko',Lidl:'Lidl',Biedronka:'Biedronka',all:'Wszystkie'},CAT=['mięso','ryby','wędliny','nabiał','owoce','warzywa'],ci=x=>{const i=CAT.indexOf(x.cat);return i<0?9:i};
    const l=pf==='dla'?mineP(L):pf==='bialko'?L.filter(x=>x.pp).sort((a,b)=>a.pp-b.pp):L.filter(x=>pf==='all'||x.s===pf).sort((a,b)=>ci(a)-ci(b)||a.pr-b.pr);
    const src=(PROMO&&PROMO.sources||[]).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">gazetka ${esc(s.store)}</a>`).join(' · ');
    sheet('Promocje',`<div class="chips" style="margin:0 0 10px">${Object.entries(F).map(([k,v])=>`<button data-a="promos" data-f="${k}" aria-pressed="${pf===k}">${v}</button>`).join('')}</div><div class="card">${l.length?l.map(promoRow).join(''):`<div class="empty">${pf==='dla'?'Gdy zaczniesz wpisywać posiłki albo dodasz produkty do ulubionych, zbiorę tu promocje na rzeczy, które jesz najczęściej.':'Nie ma teraz promocji w tej grupie.'}</div>`}</div><p class="cap" style="padding-left:0">Ceny przepisane z gazetek Lidla i Biedronki${PROMO&&PROMO.updated?', stan na '+dshort(PROMO.updated):''}. Wiele z nich działa tylko z aplikacją sklepu, a oferta może się różnić między sklepami. Cena za 100 g białka jest orientacyjna.${src?' Źródła: '+src+'.':''}</p><button class="btn ghost wide" data-a="promoOff">Nie pokazuj promocji w Diecie</button>`)},
  promoOff(){const inSet=$('#sheet .top h2')&&$('#sheet .top h2').textContent==='Dieta';S.settings.promo=0;put('settings','main');close();render();if(inSet)SET.dieta();toast('Promocje ukryte. Włączysz je w Ustawieniach, w sekcji Dieta.')},
  promoOn(){S.settings.promo=1;put('settings','main');close();render();toast('Promocje będą widoczne w Diecie')},
  tpl(d){const m=+d.m,t=tpls(m)[+d.j];if(!t)return;const dd=day(cur,1),ids=[];
    for(const x of t.it){const id=uid();ids.push(id);dd.items.push({...x,id,meal:m})}put('days',cur);render();
    toast(MEALS[m]+' '+t.label.toLowerCase()+': '+pl(ids.length,'produkt','produkty','produktów'),()=>{dd.items=dd.items.filter(i=>!ids.includes(i.id));put('days',dd.id);render()})},
  zLod(d){const t=lodL.L[+d.j],m=lodL.m;if(!t)return;const dd=day(cur,1),n0=dd.items.length;addMeal=m;addItems(t.it);const ids=dd.items.slice(n0).map(i=>i.id);render();gone();
    toast(MEALS[m]+' z lodówki: '+pl(ids.length,'produkt','produkty','produktów'),()=>{dd.items=dd.items.filter(i=>!ids.includes(i.id));put('days',dd.id);render()})},
  zak(){if(!zkTrwa())zkZrob();zakShow(1);render()},
  stol(d){const k=d.k||cur,t=d.t||(swieto(k)||{}).t;if(!STOLY[t])return;sT={k,t,o:'',wz:new Set,inne:0,sz:stan(k,t).n>=12};stolShow(1)},
  stTal(d){const x=stX(d.n);if(!x)return;const v=ileNa(sT.k,sT.t,x);if(v>=50)return;stUst(x,dokladka(x,v));sT.o=x.k;drg();stOdsw(x)},
  stZdej(){const x=stX(sT.o);if(!x)return;const v=ileNa(sT.k,sT.t,x),t=sT;stUst(x,0);stOdsw(x);gone();toast('Zdjęte: '+x.k,()=>{if(sT!==t)return;stUst(x,v);stOdsw(x)})},
  stTroche(){const t=sT,L=potrawy(sT.t).L;for(const x of L)ustaw(sT.k,sT.t,x,poTrochu(x),uid);put('days',sT.k);sT.o='';stolShow();$('#sheet .stol').classList.add('po');drg();gone();render();stSzcz();
    toast('Na talerzu: '+pl(L.length,'danie','dania','dań'),()=>{if(sT!==t)return;for(const x of L)ustaw(t.k,t.t,x,0,uid);put('days',t.k);stolShow();render()})},
  stInne(){sT.inne=!sT.inne;stolShow();gone();if(sT.inne)$('.sti').scrollIntoView({block:'center',behavior:calm()})},
  stPlus(d){const x=stX(d.n);if(!x)return;sT.wz.add(x.k);stUst(x,x.t);sT.o=x.k;sT.inne=0;stolShow();gone();drg();render();stSzcz()},
  stSzuk(){const{k,t}=sT;cur=k;close();render();A.add({m:STOLY[t].m});const q=$('#q');if(q)pisz(q)},
  stGot(){close();render()},
  stPom(d){const z=S.settings.stol={...S.settings.stol};z[d.k]=1;persist();render();gone();toast('Pominięte. Dzień zostaje, jaki jest.',()=>{delete z[d.k];persist();render()})},
  stWaga(){S.settings.stol={...S.settings.stol,['w'+today()]:1};persist();render();gone()},
  zkOk(d,el){const x=S.lista[d.id];if(!x)return;odhacz(x,!x.ok);persist();drg();gone();const w=el.closest('.zk');w.outerHTML=zkRow(x,x.ok);$('#sheet .top h2').textContent=zkTyt();const L=zkWid();
    $('#zkc').textContent=L.every(x=>x.ok)?'Wszystko w koszyku. Posiłki z tych rzeczy czekają już na Diecie.':'Odhaczone jest od razu w „Kupione ostatnio”. Paragon niepotrzebny.';render()},
  zkPlus(d){const x=S.lista[d.id];if(!x)return;delete x.m;if(!(iloscL(x)>0))x.n=x.j.m>1&&x.j.g>1?6:Math.max(x.j.st,x.j.g===1?200:0);persist();zakShow();gone();toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(x),x.j))},
  zkBialko(){if(!zkB)return;const x=zkB.x,o=S.lista[x.id],z=o?{...o}:null;zkNie.add('b');S.lista[x.id]=o?{...o,m:0,n:iloscL(o)+ile(x,glowa().dni)}:{...x,o:Object.keys(S.lista).length};persist();zakShow();gone();
    toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(S.lista[x.id]),x.j),()=>{if(z)S.lista[x.id]=z;else delete S.lista[x.id];zkNie.delete('b');persist();zakShow()})},
  zkZam(){if(!zkZ)return;const{z,x}=zkZ;zkNie.add('z');delete S.lista[z.id];S.lista[x.id]={...x,o:z.o};persist();zakShow();gone();toast(krotko(z.name)+' → '+krotko(x.name),()=>{delete S.lista[x.id];S.lista[z.id]=z;zkNie.delete('z');persist();zakShow()})},
  zkDop(){const q=$('#zkq'),v=q.value.trim().replace(/\s+/g,' ');if(!v)return pisz(q);const n=nz(v),f=[...recents(0),...favOn(),...BASE].find(f=>nz(f.name)===n||nz(krotko(f.name))===n),o=Object.keys(S.lista).length;
    if(f){const id=kid(f.name),x=S.lista[id];if(x){delete x.m;if(!(iloscL(x)>0))x.n=x.j.st}else{const j=jedn(f);S.lista[id]={id,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:f.g,gd:0,dom:0,j,n:j.m>1&&j.g>1?j.m:j.g===1?Math.max(j.st,200):j.st,sek:sekcja(f.name),o}}}
    else S.lista['t:'+n]={id:'t:'+n,name:v[0].toUpperCase()+v.slice(1),t:1,sek:5,o};
    persist();zakShow();pisz($('#zkq'))},
  async zkWys(){const text=listaTxt();try{if(navigator.share)return await navigator.share({text})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);toast('Lista skopiowana')}catch(e){toast('Nie udało się wysłać listy')}},
  zkOd(){const b=S.lista;zkZrob();zakShow(1);gone();toast('Lista ułożona od nowa',()=>{S.lista=b;persist();zakShow(1)})},
  swapTo(d){const a=swapAlts[+d.j];if(a&&pick&&pick.edit)doSwap(pick.edit,a)},
  swapAny(){const i=pick&&pick.edit;if(!i)return;A.add({m:i.meal});swapItem=i;$('#sheet .top h2').textContent='Zamień: '+short(i.name);onlyKod()},
  copyDay(){const d=day(cur,1);for(const x of day(shift(cur,-1)).items)d.items.push({...x,id:uid()});put('days',cur);render();toast('Skopiowano jadłospis',()=>{d.items=[];put('days',d.id);render()})},
  newFood(d){const q=$('#q');if(!(d&&d.k))newName=q&&!zd?q.value.trim().slice(0,90):''; // k: ze zdjęcia albo z kodu, nazwa już jest; inaczej to, co wpisane w „Szukaj”
    if(newName)newName=newName[0].toUpperCase()+newName.slice(1);const f=!(d&&d.k);
    sheet('Własny produkt',`${f?etyIn('Zrób zdjęcie etykiety')+etyGal()+'<p class="cap" style="padding:0 0 12px">Kalorie i makro przepiszą się same. Zdjęcie nie opuszcza telefonu.<span id="prm"></span></p>':''}<label for="fn">${f?'Albo wpisz: nazwa':'Nazwa'}</label><input id="fn" value="${esc(newName)}" placeholder="np. Skyr waniliowy"><p class="cap" style="padding:10px 0 0">Wartości na 100 g, z etykiety</p><div class="g4"><div><label for="fk">kcal</label><input id="fk" inputmode="decimal"></div><div><label for="fp">Białko</label><input id="fp" inputmode="decimal"></div><div><label for="ff">Tłuszcz</label><input id="ff" inputmode="decimal"></div><div><label for="fc">Węgl.</label><input id="fc" inputmode="decimal"></div></div><label for="fg">Typowa porcja w gramach</label><input id="fg" inputmode="decimal" placeholder="${newName?regula(newName,null).g:100}"><button class="btn wide" style="margin-top:14px" data-a="saveFood">Zapisz i dodaj</button>`);if(f)pobranie()},
  etySet(d){$('#eg').value=nbFmt('eg',+d.g);etyUpd('eg')},
  etyAdd(){const v=k=>num($('#e'+k).value),kc=v('k'),p=v('p'),f=v('f'),c=v('c'),eg=$('#eg');
    if(wrong([[$('#ek'),'kalorie na 100 g',LIM.k100],[$('#ef'),'tłuszcz na 100 g',100],[$('#ec'),'węglowodany na 100 g',100],[$('#ep'),'białko na 100 g',100],...(eg?[[eg,'porcja w gramach',LIM.g]]:[])]))return;
    if(p+f+c>102)return toast('Białko, tłuszcz i węglowodany to razem najwyżej 100 g w 100 g produktu');if(eg&&num(eg.value)<=0)return toast('Podaj ilość w gramach');
    const id=uid(),nm=$('#etn').value.trim(),g=eg?num(eg.value):etyPor(nm),x=S.foods[id]={id,u:Date.now(),name:nm||etyNazwa(),kcal:kc||p*4+c*4+f*9,p,f,c,g,...(newCode?{code:newCode}:{})};newCode=newName='';ety=null;put('foods',id);
    if(!eg)return portion({...x,own:1}); // zamiana produktu albo linia paragonu
    const dd=day(cur,1),k=cur,it=(addItems([{name:x.name,g,kcal:x.kcal*g/100,p:p*g/100,f:f*g/100,c:c*g/100}]),dd.items[dd.items.length-1]);adl=[it.id,...adl];render();drg();A.add({m:addMeal,keep:1});
    toast('Dodano: '+x.name+', '+r(g)+' g',()=>{dd.items=dd.items.filter(i=>i!==it);put('days',k);delete S.foods[id];del('foods',id);render();if($('#fl')){KA=null;flist()}})},
  saveFood(){const name=$('#fn').value.trim();if(!name)return toast('Podaj nazwę produktu');
    if(wrong([[$('#fk'),'kalorie na 100 g',LIM.k100],[$('#fp'),'białko na 100 g',100],[$('#ff'),'tłuszcz na 100 g',100],[$('#fc'),'węglowodany na 100 g',100],[$('#fg'),'porcja w gramach',LIM.g]]))return;
    const p=num($('#fp').value),f=num($('#ff').value),c=num($('#fc').value),id=uid();if(p+f+c>102)return toast('Białko, tłuszcz i węglowodany to razem najwyżej 100 g w 100 g produktu'); // 2 g zapasu na zaokrąglenia z etykiety
    S.foods[id]={id,name,kcal:num($('#fk').value)||p*4+c*4+f*9,p,f,c,g:num($('#fg').value)||num($('#fg').placeholder)||100,...(newCode?{code:newCode}:{})};newCode='';put('foods',id);portion({...S.foods[id],own:1})},
  delFood(d){const f=S.foods[d.id];del('foods',d.id);close();toast('Usunięto produkt: '+f.name,()=>{S.foods[d.id]=f;put('foods',d.id)})},
  async online(){
    const q=$('#q').value.trim(),box=$('#on');if(q.length<2)return;
    box.innerHTML='<div class="empty"><span class="spin"></span> Szukam w bazie online</div>';
    try{
      const u=h=>'https://'+h+'.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=30&sort_by=unique_scans_n&fields='+OFF_FIELDS;
      let j=await getJSON(u('pl'));if(!j||!(j.products||[]).length)j=await getJSON(u('world'));
      if($('#on')!==box||$('#q').value.trim()!==q)return;
      oncand=((j&&j.products)||[]).map(offFood).filter(Boolean).slice(0,30).map(f=>({...f,g:typG(f)}));
      box.innerHTML=oncand.length?`<div class="card">${oncand.map((f,i)=>rowFood(f,i,1)).join('')}</div><p class="cap" style="padding-left:0">Dane z otwartej bazy Open Food Facts. Porównaj wartości z etykietą.</p>`:`<div class="empty">Baza online nie zna tego produktu. Dodaj go jako własny produkt.</div>`;
    }catch(e){ // serwer Open Food Facts potrafi odmówić anonimowego szukania po nazwie (kod 503); szukanie po kodzie kreskowym działa niezależnie
      if($('#on')===box)box.innerHTML=`<div class="empty">${e&&e.status?'Baza online ogranicza teraz szukanie po nazwie. Zeskanuj kod kreskowy produktu albo dodaj go jako własny.':'Baza online nie odpowiada. Sprawdź internet.'}</div><button class="btn sec2 wide" data-a="online">Spróbuj ponownie</button>`}
  },
  scan(){newCode='';if(!parItem&&!swapItem)lsSet('fit.skan','kod');sheet('Skanuj',`${parItem||swapItem?'':skanTab('kod')}<div class="cam"><video id="cam" playsinline autoplay muted></video><i></i></div><p class="cap" id="scst" style="padding-left:0">Uruchamiam aparat</p><label for="code">Albo wpisz cyfry spod kodu</label><div style="display:flex;gap:8px"><input id="code" inputmode="numeric" autocomplete="off" placeholder="np. 5900512300108"><button class="btn" data-a="codeGo">Szukaj</button></div>${parItem||swapItem?'':podPosl()}`);startScan()},
  codeGo(){if(jestPodaj($('#code').value))return odbiorT($('#code').value);const c=$('#code').value.replace(/\D/g,'');if(c.length<8||c.length>14)return toast('Kod ma od 8 do 14 cyfr');lookup(c)},
  podaj(){const L=rutyny();if(!L.length)return A.podSkan();podBez=new Set([...podBez].filter(id=>L.length>1&&L.some(x=>x.id===id)));if(podBez.size===L.length)podBez.clear();
    podEk('Podaj plan',L.length>1?`<div class="chips pdc">${L.map(x=>`<button data-a="podDz" data-id="${esc(x.id)}" aria-pressed="${!podBez.has(x.id)}">${esc(x.name)}</button>`).join('')}</div>`:`<p class="pdi">${esc(L[0].name)}</p>`);podQr({t:'plan',dni:podDni()})},
  podajJ(d){const it=day(cur).items.filter(i=>i.meal===+d.m);if(!it.length)return;podEk('Podaj '+POSB[+d.m],`<p class="pdi"><b>${esc(names(it))}</b> · ${r(tot(it).kcal)} kcal</p>`,'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Potem ustawia swoją porcję.');
    podQr({t:'jedz',m:+d.m,it:it.map(i=>({name:i.name,g:num(i.g),kcal:i.kcal||0,p:i.p||0,f:i.f||0,c:i.c||0}))})},
  podDz(d){const n=rutyny().length;podBez.has(d.id)?podBez.delete(d.id):podBez.size<n-1&&podBez.add(d.id);document.querySelectorAll('#sheet [data-a=podDz]').forEach(b=>b.setAttribute('aria-pressed',String(!podBez.has(b.dataset.id))));podQr({t:'plan',dni:podDni()})},
  async podLink(){try{if(navigator.share)return await navigator.share({url:podL})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(podL);toast('Link skopiowany')}catch(e){toast('Nie udało się wysłać linku')}},
  podSkan(){pszt(`<div class="wel"><h1>Skanuj</h1><div class="cam"><video id="cam" playsinline autoplay muted></video></div><p class="pdi" id="scst" role="status">Uruchamiam aparat</p><button class="btn ghost wide" data-a="podWklej">Mam link, wklej</button></div>`);startScan(1)},
  async podWklej(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('Telefon nie dał wkleić. Stuknij link w wiadomości.')}if(!jestPodaj(t))return toast('W schowku nie ma linku ze Szlifu');odbiorT(t)},
  async podKopia(){try{await navigator.clipboard.writeText(location.href);toast('Skopiowane. Otwórz Szlif z ikony, stuknij „+ Dodaj”, „Skanuj” i wklej link tam, gdzie wpisuje się cyfry.')}catch(e){toast('Nie udało się skopiować linku')}},
  podPos(d){podO.m=+d.m;document.querySelectorAll('#sheet [data-a=podPos]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===d.m)))},
  podNie(){const o=podO;if(o)podSl(o);podO=null;close();if(nowy())A.ob()},
  podBierz(){const o=podO,n=nowy();if(!o)return;let un,t;
    if(o.t==='plan'){const L=Object.values(S.routines),ids=[],zaj=new Set(L.map(x=>x.d).filter(d=>d!=null)),kl=e=>nz(e.name)+'|'+e.sets+'|'+e.reps;
      o.dni.forEach((x,i)=>{const ta=L.find(q=>same(q.name,x.name)&&q.ex.length===x.ex.length&&q.ex.every((e,j)=>kl(e)===kl(x.ex[j])));if(ta)return; // ten sam plan już jest
        let nm=x.name,j=2;while(Object.values(S.routines).some(q=>same(q.name,nm)))nm=x.name+' '+j++;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:nm,...(x.d!=null&&!zaj.has(x.d)?{d:x.d}:{}),ex:x.ex.map(e=>({...e}))};put('routines',id);ids.push(id)}); // dzień tygodnia zajęty przez własny plan zostaje przy nim
      tab='trening';t=ids.length?'Dodano: '+pl(ids.length,'trening','treningi','treningów'):'Ten plan masz już na liście';un=ids.length&&(()=>{ids.forEach(id=>delete S.routines[id]);persist();render()})}
    else{const k=podP();cur=today();addMeal=o.m;const d=day(cur,1),a=d.items.length;addItems(o.it.map(i=>({name:i.name,g:r1(i.g*k),kcal:i.kcal*k,p:i.p*k,f:i.f*k,c:i.c*k})));const ids=d.items.slice(a).map(i=>i.id);
      tab='dieta';t=`Dodano ${POSB[o.m]}: ${r(tot(o.it).kcal*k)} kcal`;un=()=>{d.items=d.items.filter(i=>!ids.includes(i.id));put('days',d.id);render()}}
    podSl(o);podO=null;if(n)lsSet('fit.zdr',String(Date.now()));close();render();scrollTo(0,0);toast(t,un||undefined)},
  // trening
  prog(d){const e=routineEx().find(e=>same(e.name,d.n)),p=e&&plan12(e.name,e.lo,e.hi);if(!p)return;const w1=week1(e.name),st=stepFor(e.name);
    const bwx=BWX.test(e.name),main=MAIN.test(e.name),big=bigStep(e.name,p.w,st),nwk=p.out.find(o=>o.why==='nowy'),sk=kg(st)+'\u00a0kg';
    const row=(o,i)=>o.why==='dalej'?(p.out[i-1].why==='dalej'?'':`<div class="row"><div>Tydzień ${i+1}${i<11?'–12':''}<small>od ${dshort(shift(w1,i*7))} · co tydzień o jedno powtórzenie więcej niż ostatnio</small></div><b>${tgso(e.name,o)}</b></div>`) // po nowym ciężarze jeden wiersz do końca rozpiski
      :`<div class="row"><div>Tydzień ${i+1}<small>od ${dshort(shift(w1,i*7))}${i?(o.why==='nowy'?' · nowy ciężar':''):' · '+(p.jak?WHY.jak:WHY[o.why])}</small></div><b>${tgo(e.name,o)}</b>${o.why!=='nowy'&&o.w+p.o>0&&(!bwx||p.o)?`<em>maks ${r(e1(o.w+p.o,o.r))}</em>`:''}</div>`;
    const rule=(main?`Zasada: dopóki wracasz do dawnej formy, co tydzień dokładasz ${sk} przy tych samych powtórzeniach. Potem co tydzień jedno powtórzenie więcej`:'Zasada: co tydzień jedno powtórzenie więcej')+
      (p.hold?`, aż do ${e.hi}. Trzymasz ciężar, więc kilogramy same nie rosną (wyłączysz to na treningu w menu ⋯ przy ćwiczeniu).`:`, a po ${e.hi} powtórzeniach ${sk} więcej${big?'':' i znowu '+e.lo}.`+(nwk?` Skok z ${kg(nwk.w-st)} na ${kg(nwk.w)}\u00a0kg to ponad 20% ciężaru, więc wtedy robisz tyle powtórzeń, ile dasz radę, i od tego wyniku znowu co tydzień o jedno więcej.`:big?' To duży skok (ponad 20% ciężaru), więc wtedy robisz tyle powtórzeń, ile dasz radę, i od tego wyniku znowu co tydzień o jedno więcej.':''))+
      '</p><p class="cap" style="padding-left:0">To wyliczenie, nie zalecenie trenera: gdy coś boli albo technika się sypie, zostań przy lżejszym ciężarze.',
      wiecej='Następnym razem cel jest ten sam'+(main?', a wracanie do formy zwalnia: przez 4 treningi rosną powtórzenia, nie kilogramy. Dwa razy z rzędu bez celu: lżejszy tydzień, a po nim powrót do ciężaru sprzed niego.':'. Dwa razy z rzędu bez celu: cel to Twój ostatni wynik, bez zdejmowania ciężaru.')+
      '</p><p class="cap" style="padding-left:0">Rozpiska przelicza się po każdym treningu, więc zawsze startuje od Twojego ostatniego wyniku.'+(p.hold?'':' Gdy nie chcesz więcej kilogramów, włącz na treningu „Trzymaj ciężar” w menu ⋯ przy ćwiczeniu.');
    sheet(e.name,`<p class="cap" style="padding-left:0">${esc(e.day)}, ${goalTxt(e.sets,e.lo+'-'+e.hi)}. Ostatnio ${dshort(p.L.date)}: ${tg(e.name,p.L.w,p.L.r)}.${p.rec?' Rekord: szacowany maks '+r(p.rec)+'\u00a0kg'+(p.o?' z masą ciała ('+d1(p.o)+'\u00a0kg)':'')+'.':''}${bwx&&!p.o?' Zapisz wagę ciała w Postępie, a policzę też powrót do dawnej formy z obciążeniem.':''}</p><div class="card">${p.out.map(row).join('')}</div><p class="cap" style="padding-left:0">Cel dotyczy wszystkich serii roboczych. ${rule}</p><details class="chg"><summary>Gdy cel nie wyjdzie</summary><p class="cap" style="padding-left:0">${wiecej}</p></details>${MAIN.test(e.name)?(p.rf?`<p class="cap" style="padding-left:0">Rekord liczy się od ${p.rf===today()?'dziś':dshort(p.rf)+(p.rf.slice(0,4)!==today().slice(0,4)?' '+p.rf.slice(0,4):'')}, bez starszych wyników.</p><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="0">Wróć do dawnego rekordu</button>`:p.rec?`<div class="rfx"><label for="rfd">Licz rekord od</label><select id="rfd">${rfOpts(e.name)}</select></div><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="1">Licz rekord od wybranego dnia</button><p class="cap" style="padding-left:0">Po zmianie techniki albo po kontuzji wybierz pierwszy trening w nowym stylu. Starsze wyniki nie będą wtedy ciągnąć celów do dawnych ciężarów.</p>`:''):''}`)},
  recFrom(d){const k=nz(d.n),rf={...(S.settings.rf||{})},v=($('#rfd')||{}).value||'';if(d.on==='1')rf[k]=/^\d{4}-\d\d-\d\d$/.test(v)&&v<=today()?v:today();else delete rf[k];S.settings.rf=rf;put('settings','main');render();A.prog({n:d.n});
    toast(d.on==='1'?'Rekord liczy się od '+(rf[k]===today()?'dziś':dshort(rf[k])):'Wrócił dawny rekord')},
  progAll(){sheet('Progres',TR.progresAll())},
  trSel(d){trSel=d.id;klI=null;const x=($('.plb')||{}).scrollLeft||0;render();const b=$('.plb'),c=b&&b.querySelector('[aria-pressed=true]');if(!c)return;b.scrollLeft=x;const q=c.getBoundingClientRect(),v=q.left<40?q.left-60:q.right>innerWidth-40?q.right-innerWidth+60:0;if(v)b.scrollLeft=x+v}, // wybrany dzień cały na ekranie, z kawałkiem następnego
  trPlus(){sheet('Nowy plan',`<div class="card"><button class="row" data-a="zpNew"><div>Powiedz albo wklej swój plan<small>jedno zdanie albo całe notatki</small></div>${IC.go}</button><button class="row" data-a="presets"><div>Gotowe plany<small>3 albo 4 dni w tygodniu, push, pull, legs</small></div>${IC.go}</button><button class="row" data-a="podSkan"><div>Plan z drugiego telefonu<small>zeskanuj kod, który ktoś Ci pokazuje</small></div>${IC.go}</button></div>`)},
  presets(){sheet('Gotowe plany',`<p class="cap" style="padding-left:0">Jedna zasada dla każdego planu: kończ serię z zapasem 1 lub 2 powtórzeń. Gdy we wszystkich seriach zrobisz górną liczbę powtórzeń, aplikacja następnym razem sama zaproponuje ${String(STEP).replace('.',',')}\u00a0kg więcej.</p>`+
    PACKS.map((p,i)=>`<div class="card nag" style="margin-top:12px"><b>${esc(p.name)}</b><p class="cap" style="padding:4px 0 8px">${esc(p.info)}</p>${p.days.map(d=>`<div class="pk"><b>${d.d!=null?WD[d.d]+' · ':''}${esc(d.name)}</b><small>${d.ex.map(e=>esc(e[0])+' '+esc(goalTxt(e[1],e[2]))).join(', ')}</small></div>`).join('')}<div class="btns"><button class="btn" data-a="addPack" data-i="${i}">Dodaj ten plan</button></div></div>`).join(''))},
  addPack(d){const p=PACKS[+d.i];let n=0;
    p.days.forEach((x,i)=>{if(Object.values(S.routines).some(q=>same(q.name,x.name)))return;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex.map(e=>({name:e[0],sets:e[1],reps:e[2]}))};put('routines',id);n++});
    close();render();toast(n?'Dodano: '+pl(n,'trening','treningi','treningów'):'Ten plan masz już na liście')},
  zpNew(){zp={txt:'',dni:[],pom:[],fix:{},naz:{},wd:{},open:null};
    sheet('Nowy plan',`<label for="zpt">Powiedz, wpisz albo wklej plan</label><textarea id="zpt" rows="3" autocomplete="off" placeholder="np. push: ława 4x6, OHP 3x8, rozpiętki 3x12"></textarea><div id="zpl"></div>`);zpDraw();
    const t=$('#zpt');t.addEventListener('paste',()=>setTimeout(()=>{if(zp&&zp.dni.length)t.blur()},60));pisz(t)}, // po wklejeniu klawiatura się chowa, żeby było widać gotowe dni
  zpOpen(d){const t=$('#zpt');if(t===document.activeElement)t.blur();zp.open=zp.open===d.k?null:d.k;zpKeep();gone()},
  zpAlt(d){zpF(d.k).name=d.n;zpKeep();gone()},
  zpSer(d){const e=zpE(d.k);zpF(d.k).s=Math.min(LIM.sets,Math.max(1,e.s+ +d.n));zpKeep()},
  zpRep(d){zpF(d.k).r=d.n;zpKeep()},
  zpDel(d){zpF(d.k).del=1;zp.open=null;zpKeep();gone();toast('Usunięto ćwiczenie',()=>{if(!zp)return;delete zpF(d.k).del;zpKeep()})},
  zpSave(){const ids=[],jest=n=>Object.values(S.routines).some(q=>same(q.name,n));
    zp.dni.forEach((x,i)=>{const b=x.name.trim()||'Trening';let n=b,j=2;while(jest(n))n=b+' '+j++;const id=uid()+i; // plan o tej nazwie już jest: „Push 2”
      S.routines[id]={id,o:Date.now()+i,c:today(),name:n,...(x.wd!=null?{d:x.wd}:{}),ex:x.ex.map(e=>({name:e.name,sets:e.s,reps:e.r}))};put('routines',id);ids.push(id)});
    zp=null;close();render();toast('Dodano: '+pl(ids.length,'trening','treningi','treningów'),()=>{ids.forEach(id=>del('routines',id));render()})},
  hsNew(){if(ob&&ob.demo)return A.obEnd();if(ob)A.obEnd({},null,1);tab='trening';render(); // z powitania: reszta powitania jest już niepotrzebna
    sheet('Historia z innej aplikacji',`<p class="cap" style="padding-left:0">Treningi z Hevy, Strong albo FitNotes wejdą do Historii, a cele policzą się z nich od razu. Plik nie opuszcza telefonu.</p><label class="btn wide" for="hsf" style="margin:12px 0 0;font-size:17px;cursor:pointer">Wybierz plik CSV</label><input id="hsf" type="file" hidden><p class="cap" id="hsm" role="status" style="padding-left:0"></p><h3 class="fh">Skąd wziąć plik</h3><div class="card">${[['Hevy','Profile → Settings → Export & Import Data → Export Workouts'],['Strong','Settings → Export Strong Data (Android: Export Data)'],['FitNotes','Settings → Spreadsheet Export → Workout Export (Android)']].map(([a,b])=>`<div class="row"><div>${a}<small>${b}</small></div></div>`).join('')}</div><p class="cap" style="padding-left:0">Zapisz plik w Plikach, wróć tutaj i go wybierz.</p>`)},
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
    persist();hs=null;tab='trening';render();hsPo(b)},
  hsUndo(){const b=hsUn;if(!b)return;hsUn=null;b.w.forEach(id=>delete S.workouts[id]);b.r.forEach(id=>delete S.routines[id]);if(b.n)S.settings.imN=b.n;else delete S.settings.imN;persist();close();render();toast('Cofnięte. Dziennik jest taki jak przed wczytaniem.')},
  hsDel(d){const L=Object.values(S.workouts).filter(w=>w.imp===d.n);L.forEach(w=>delete S.workouts[w.id]);persist();render();SET.dane();toast('Usunięto '+pl(L.length,'trening','treningi','treningów')+' '+zA(d.n),()=>{L.forEach(w=>{S.workouts[w.id]=w});persist();render();if($('#sheet [data-a=imp]'))SET.dane()})},
  editR(d){if(d.id)return planSh(d.id);npl={name:'',ex:[]};klZa=null;klOt('Nowy plan')}, // bez id: nowy plan z listy ćwiczeń
  plNaz(d){const x=S.routines[d.id];if(!x)return;x.name=d.n;put('routines',x.id);klRys();$('#rn').value=d.n;document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  plDz(d){const x=S.routines[d.id];if(!x)return;if(d.n==='')delete x.d;else x.d=+d.n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plDz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===d.n))},
  delR(d){const x=S.routines[d.id];if(!x)return;del('routines',x.id);klI=null;close();render();toast('Usunięto plan',()=>{S.routines[x.id]=x;put('routines',x.id);render()})},
  klOpen(d){const i=+d.i;klI=klI===i?null:i;klRys();const e=$('.klk.on');if(e){const q=e.getBoundingClientRect(),dol=dolT()-8;if(q.bottom>dol)scrollBy({top:Math.min(q.bottom-dol,q.top-10),behavior:'smooth'})}},
  klZam(d){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Zamienione na: '+d.n,[x.id]);x.ex[klI]={...e,name:d.n};delete x.ex[klI].kg;delete x.ex[klI].kd;klZap(x);t()},
  klInne(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;klZa=klI;exE=e;exCz='';sheet('Zamień: '+label(e.name),exPick('Zamień','klWpis'))},
  klDel(){const x=klPl(),e=x&&x.ex[klI];if(!e)return;const t=klCofnij('Usunięto: '+label(e.name),[x.id]);x.ex.splice(klI,1);klI=null;klZap(x);t()},
  klAdd(){npl=null;klZa=null;klI=null;klRys();klOt('Dodaj ćwiczenie')},
  klPick(d){if(klZa!=null){klI=klZa;klZa=null;close();return A.klZam({n:d.n})}const x=klPl();if(!x||x.ex.some(e=>same(e.name,d.n)))return;
    x.ex.push(klNowy(d.n));if(!npl)klZap(x);const q=$('#xn');if(q)q.value='';$('#xb').hidden=true;$('#xl').innerHTML=exList();klStan();gone();toast('Dodane: '+label(d.n))},
  klWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');const x=klPl();if(klZa==null&&x&&x.ex.some(e=>same(e.name,n)))return toast('To ćwiczenie już jest w planie');A.klPick({n})},
  klKon(){if(!npl)return close();const id=uid(),x={o:Date.now(),c:today(),...npl,id};x.name=plNazwa(x);npl=null;S.routines[id]=x;put('routines',id);trSel=id;klI=null;tab='trening';render();planSh(id)},
  pgSet(d){let w=TR.sledzone();const n=d.n;if(w.some(x=>same(x,n))){if(w.length<2)return toast('Zostaw choć jedno');w=w.filter(x=>!same(x,n))}else{if(w.length>=TR.PGN)return toast('Najwyżej '+TR.PGN+'. Najpierw odznacz jedno.');w=[...w,n]}S.settings.pgs=w;put('settings','main');render();const y=$('#sheet').scrollTop;A.progAll();$('#sheet').scrollTop=y;gone()},
  start(d){const x=d.id&&S.routines[d.id],id=uid();
    S.workouts[id]={id,date:today(),start:Date.now(),name:x?x.name:'Trening',ex:x?x.ex.map(e=>mkEx(e.name,+e.sets||1,e.reps,e)):[]};put('workouts',id);render();scrollTo(0,0);if(!x)A.exAdd()},
  /* Poprawka zrobionej serii nie rusza przerwy, która już leci. Dwie drogi: ptaszek zdjęty, liczba zmieniona i ptaszek z powrotem (odz), albo liczba zmieniona
     w zrobionej serii i ptaszek na potwierdzenie (selS.v). Ponowny ptaszek po dłuższej chwili to już nowa seria: ponad 20 s bez zmian w liczbach albo ponad minutę ze zmianą. */
  tick(d,el){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s],ok=()=>toast(restEnd>Date.now()?'Poprawione, przerwa liczy się dalej':'Poprawione');
    if(s.done&&selS&&selS.x===e&&selS.s===+d.s&&selS.v&&selS.v!==wyn(s)&&num(s.r)&&!noKg(e.name,s.w)&&!badNum(s.w,LIM.kg)&&!badNum(s.r,LIM.r)){gone();selS=nextS(w,+d.e);const a=document.activeElement;if(a&&a.blur)a.blur();render();nxShow();return ok()}
    if(!s.done&&noKg(e.name,s.w)){askS(d,'w');return toast((coarse()?'Ustaw ciężar palcem w polu kg':'Wpisz ciężar')+(isBar(e.name)?'':' (0, gdy bez ciężaru)'))} // inaczej następny cel wyszedłby „masa ciała”
    if(!s.done&&!num(s.r)){askS(d,'r');return toast(coarse()?'Ustaw powtórzenia palcem w polu powt.':'Wpisz liczbę powtórzeń')}
    if(!s.done&&(badNum(s.w,LIM.kg)||badNum(s.r,LIM.r))){moveS(+d.e,+d.s);setBad(+d.e,+d.s);return}
    if(!s.done&&!(num(s.w)<=e.okw)){const mx=oddW(e.name,num(s.w),e.tw);if(mx)return askW(e,d,num(s.w),mx)} // 185 zamiast 85: jedno pytanie na ćwiczenie, przy zwykłym ciężarze żadnego
    const pr=!s.done&&num(s.w)>0&&best(e.name,w.id)>0&&e1(num(s.w),num(s.r))>Math.max(best(e.name,w.id),...e.sets.filter(x=>x.done).map(x=>e1(num(x.w),num(x.r))),0)+.01;
    const po=!s.done&&!!odz&&odz.s===s&&Date.now()-odz.at<(odz.v===wyn(s)?2e4:6e4);if(s.done)odz={s,t:s.t,v:wyn(s),at:Date.now()};
    s.done=!s.done;gone();if(s.done)s.t=po&&odz.t||Date.now();else delete s.t;selS=s.done?nextS(w,+d.e):{x:e,s:+d.s};
    if(s.done&&selS&&selS.x===e&&nil(e.sets[selS.s].r))e.sets[selS.s].r=s.r; // następna seria bez powtórzeń zaczyna od zrobionych przed chwilą
    put('workouts',w.id);
    if(s.done){try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}if(!po){restLen=restFor(e.name)*1000;restEnd=Date.now()+restLen;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen)}wake(true);if(pr)toast('Nowy rekord: '+e.name);else if(po)ok()}
    document.activeElement&&document.activeElement.blur&&document.activeElement.blur();render();
    const f=!curS(w)&&$('.fin');if(f&&!coarse())f.scrollIntoView({behavior:calm(),block:'center'});else nxShow()},
  tickOk(d){const w=active(),e=w&&w.ex[+d.e],s=e&&e.sets[+d.s];close();if(!s||s.done)return;e.okw=num(s.w);d.all?A.tickAll(d):A.tick(d)},
  tickNo(d){close();askS(d,'w')},
  tickAll(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;whDrop(); // reszta serii naraz, gdy ktoś wpisuje dopiero po ćwiczeniu; poprawki zostają pod palcem jak zawsze
    const L=e.sets.filter(s=>!s.done),at=s=>({e:d.e,s:String(e.sets.indexOf(s))}),v=s=>e1(num(s.w),num(s.r));if(!L.length)return;
    const miss=L.find(s=>noKg(e.name,s.w)||!num(s.r)||badNum(s.w,LIM.kg)||badNum(s.r,LIM.r));if(miss)return A.tick(at(miss)); // brakuje liczby albo jest niemożliwa: ten sam komunikat co przy jednej serii
    const h=L.reduce((a,s)=>num(s.w)>num(a.w)?s:a),mx=num(h.w)<=e.okw?0:oddW(e.name,num(h.w),e.tw);if(mx)return askW(e,{...at(h),all:1},num(h.w),mx); // jedno pytanie o najcięższą
    const pb=best(e.name,w.id),t=L.reduce((a,s)=>v(s)>v(a)?s:a),pr=num(t.w)>0&&pb>0&&v(t)>Math.max(pb,...e.sets.filter(s=>s.done).map(v),0)+.01;
    const p0=[restEnd,restLen];L.slice(0,-1).forEach(s=>{s.done=true;s.t=Date.now()});A.tick(at(L[L.length-1]));
    toast((pr?'Nowy rekord! ':'')+e.name+': '+pl(L.length,'seria zapisana','serie zapisane','serii zapisanych'),()=>{L.forEach(s=>{s.done=false;delete s.t});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})},
  wSame(){const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();if(k)saveWt(S.days[k].weight)},
  cQuick(d){const min=cmin||cPrev(d.n),id=uid();cmin=0;S.workouts[id]={id,kind:'cardio',name:d.n,date:today(),start:Date.now()-min*6e4,end:Date.now(),min,ex:[]};put('workouts',id);render();toast('Zapisano: '+d.n+', '+min+' min',()=>{del('workouts',id);render()})},
  setSel(d){moveS(+d.e,+d.s)},
  exOtw(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;const i=e.sets.findIndex(s=>!s.done);moveS(+d.e,i<0?e.sets.length-1:i)}, // zwinięte ćwiczenie: pierwsza niezrobiona seria, a w skończonym ostatnia, do poprawki
  setAdd(d){const w=active(),e=w.ex[+d.e],l=e.sets[e.sets.length-1];if(e.sets.every(s=>s.done))selS={x:e,s:e.sets.length};e.sets.push({w:l?l.w:'',r:l?l.r:'',done:false});put('workouts',w.id);render();nxShow()},
  exCzS(d){$('#xn').value='';$('#xb').hidden=true;exCzU(d.k);$('#xl').innerHTML=exList()}, // albo partia, albo szukanie: tekst zawsze szuka w całej liście
  exAdd(){exE=null;exCz='';sheet('Dodaj ćwiczenie',exPick('Dodaj','exSave'))},
  exQuick(d){$('#xn').value=d.n;d.e!=null?A.exSwapSave(d):A.exSave()},
  exNote(d){const w=active(),e=w.ex[+d.e];sheet('Notatka: '+e.name,`<p class="cap" style="padding-left:0">Pokaże się przy tym ćwiczeniu w każdym treningu, np. ustawienie siedziska, chwyt albo wskazówka do techniki.</p><textarea id="exn" aria-label="Notatka" rows="3" maxlength="200" placeholder="np. siedzisko 4, chwyt szeroki">${esc(exNote(e.name))}</textarea><button class="btn wide" style="margin-top:12px" data-a="exNoteSave" data-e="${d.e}">Zapisz</button>`)},
  exNoteSave(d){const w=active(),e=w.ex[+d.e],v=$('#exn').value.trim().slice(0,200),m={...(S.settings.exn||{})};if(v)m[nz(e.name)]=v;else delete m[nz(e.name)];S.settings.exn=m;put('settings','main');close();render();toast(v?'Notatka zapisana':'Notatka usunięta')},
  exSwap(d){const w=active(),e=w.ex[+d.e],dn=e.sets.filter(s=>s.done).length;exE=e;exCz='';
    sheet('Zamień: '+e.name,`<p class="cap" style="padding-left:0">${dn?`Zrobione serie (${dn}) zostają przy tym ćwiczeniu, a pozostałe przejdą na nowe.`:'Na przykład gdy sprzęt jest zajęty.'} Cel na nowe ćwiczenie policzy się z jego historii.</p>${exPick('Zamień','exSwapSave')}`)},
  exSwapSave(d){const name=$('#xn').value.trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),i=+d.e,e=w.ex[i];if(!e)return close();
    if(same(name,e.name))return close();const before=JSON.parse(JSON.stringify(w.ex)),dn=e.sets.filter(s=>s.done),n=Math.max(1,e.sets.length-dn.length),reps=exReps(e),l=lastSets(name,w.id);
    const ne=range(reps).hi>0?mkEx(name,n,reps):{name,sets:[...Array(n)].map((_,i)=>{const x=l&&(l[i]||l[l.length-1]);return{w:x?x.w:'',r:x?x.r:'',done:false}})}; // bez zakresu jak przy dodawaniu: serie z ostatniego razu
    if(dn.length){e.sets=dn;w.ex.splice(i+1,0,ne)}else w.ex[i]=ne;
    put('workouts',w.id);close();render();toast('Zamienione na: '+name,()=>{w.ex=before;put('workouts',w.id);render()})},
  exSave(){const name=$('#xn').value.trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),l=lastSets(name,w.id);
    w.ex.push({name,sets:(l||[{w:'',r:''},{w:'',r:''},{w:'',r:''}]).map(s=>({w:s.w,r:s.r,done:false}))});put('workouts',w.id);close();render()},
  sedz(d){close();sedzOtw(0,+d.e)},
  sedzTest(){close();sedzOtw(1)},
  sedzOn(){sedzPrz(1);toast('Sędzia włączony. W treningu: ⋯ przy ćwiczeniu')},
  sedzOff(){sedzPrz(0);toast('Sędzia wyłączony')},
  exMenu(d){const w=active(),e=w.ex[+d.e];sheet(e.name,`<div class="btns" style="flex-direction:column">${S.settings.sedz&&sedzR(e.name)&&e.sets.some(s=>!s.done)?`<button class="btn sec2" data-a="sedz" data-e="${d.e}">Sędzia (próba): policz serię</button>`:''}<button class="btn sec2" data-a="exSwap" data-e="${d.e}">Zamień na inne</button><button class="btn sec2" data-a="exHold" data-e="${d.e}">Trzymaj ciężar: ${holdOn(e.name)?'tak':'nie'}</button><button class="btn sec2" data-a="exNote" data-e="${d.e}">${exNote(e.name)?'Zmień notatkę':'Dodaj notatkę'}</button><button class="btn sec2" data-a="exRest" data-e="${d.e}">Przerwa po serii: ${mmss(restFor(e.name))}</button><button class="btn sec2" data-a="exStep" data-e="${d.e}">Krok ciężaru: ${kg(stepFor(e.name))}\u00a0kg</button></div>`)},
  exRest(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const c=restFor(e.name),own=(S.settings.rx||{})[nz(e.name)]>0;
    sheet('Przerwa: '+e.name,`<p class="cap" style="padding-left:0">Ile odpoczywać po każdej serii tego ćwiczenia. Zapamiętane na kolejne treningi, a w trakcie przerwy dalej działa +30 s.</p><div class="chips">${[60,90,120,150,180,240,300].map(x=>`<button data-a="exRestSet" data-e="${d.e}" data-n="${x}" aria-pressed="${x===c}">${mmss(x)}</button>`).join('')}</div>${own?`<button class="btn ghost wide" style="margin-top:10px" data-a="exRestSet" data-e="${d.e}" data-n="0">Jak w Ustawieniach (${mmss(restDef(e.name))})</button>`:''}`)},
  exRestSet(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const n=+d.n,m={...(S.settings.rx||{})};
    if(n>0&&n!==restDef(e.name))m[nz(e.name)]=n;else delete m[nz(e.name)];S.settings.rx=m;put('settings','main');close();render();toast('Przerwa po serii: '+mmss(restFor(e.name))+(m[nz(e.name)]?'':' (z Ustawień)'))},
  exStep(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const c=stepFor(e.name),own=((S.settings.stp||{})[nz(e.name)]||0)>0;
    sheet('Krok ciężaru: '+e.name,`<p class="cap" style="padding-left:0">O ile aplikacja podnosi ciężar w tym ćwiczeniu, np. 5 kg, gdy wyciąg ma tylko takie płytki, albo 2 kg przy hantlach co 2 kg. Cel na dziś przeliczy się od razu.</p><div class="chips">${[1,1.25,2,2.5,5].map(x=>`<button data-a="exStepSet" data-e="${d.e}" data-n="${x}" aria-pressed="${x===c}">${kg(x)}\u00a0kg</button>`).join('')}</div>${own?`<button class="btn ghost wide" style="margin-top:10px" data-a="exStepSet" data-e="${d.e}" data-n="0">Domyślny (${kg(stepDef(e.name))}\u00a0kg)</button>`:''}`)},
  exStepSet(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const n=+d.n,m={...(S.settings.stp||{})};
    if(n>0&&n!==stepDef(e.name))m[nz(e.name)]=n;else delete m[nz(e.name)];S.settings.stp=m;put('settings','main');
    const msg=retarget(e);put('workouts',w.id);close();render();toast('Krok ciężaru: '+kg(stepFor(e.name))+'\u00a0kg'+msg)},
  exHold(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const k=nz(e.name),m={...(S.settings.hold||{})}; // „Trzymaj ciężar”: kilogramy nie rosną same (settings.hold)
    if(m[k])delete m[k];else m[k]=1;S.settings.hold=m;put('settings','main');
    const msg=retarget(e);put('workouts',w.id);close();render();toast((m[k]?'Trzymasz ciężar: rosną tylko powtórzenia':'Ciężar znowu rośnie sam')+msg)},
  finish(){const w=active(),full=JSON.parse(JSON.stringify(w)),L=w.ex.some(e=>e.sets.some(s=>s.done))?[]:zPlanu(w);
    if(L.length)return sheet('Nic nie odhaczone',`<button class="btn wide tr-dop" data-a="zPlanuA">${zPl(L.length)}<small>${zPlC(L)}</small></button><button class="btn ghost wide" data-a="zNic">Nie zapisuj treningu</button>`);
    A.zapisz(w,full)},
  zPlanuA(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)),1)},
  zNic(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)))},
  zPlanu(d,x){x=x===true;const f=wCaly,w=f&&S.workouts[f.id];if(!w||!w.end)return close();const b=x?new Set:new Set(zPlanu(f).map(q=>q.s)); // od nowa z całego treningu: kolejność serii i ćwiczeń zostaje
    w.ex=wKol(f.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done||b.has(s)).map(s=>s.done?{...s}:{...s,done:true,p:1})})).filter(e=>e.sets.length));
    if(!w.ex.length)return A.wUndo();put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop,un=wUndoFn;wsum(w,un);sh.scrollTop=y;gone();if(!x)drg()},
  zPlanuX(){A.zPlanu(0,true)},
  zapisz(w,full,p){wCaly=full;w.ex.forEach(e=>e.sets=e.sets.filter(s=>s.done));w.ex=wKol(w.ex.filter(e=>e.sets.length));restEnd=0;
    if(!w.ex.length&&!p){del('workouts',w.id);render();return toast('Trening bez serii nie został zapisany',()=>{S.workouts[full.id]=full;put('workouts',full.id);render()})}
    const la=lastSet(w);delete w.keep;w.end=la&&Date.now()-la>36e5?la+12e4:Date.now(); // Zakończ długo po ostatniej serii: czas treningu do niej
    put('workouts',w.id);wUndoFn=()=>{S.workouts[full.id]=full;put('workouts',full.id);close();render()};if(p)return A.zPlanu();render();scrollTo(0,0);wsum(w,wUndoFn)},
  wUndo(){const f=wUndoFn;wUndoFn=null;if(f)f()},
  histAll(d){const p=!!d&&d.v==='p';sheet('Historia treningów',`<div class="chips" style="margin:0 0 14px"><button data-a="histAll" data-v="l" aria-pressed="${!p}">Lista</button><button data-a="histAll" data-v="p" aria-pressed="${p}">Okładki</button></div>${p?`<p class="cap" style="padding:0 0 12px">Szlif robi z każdego treningu płytę: okładkę i utwór z Twoich serii, na pamiątkę. Stuknij, żeby posłuchać.</p>${PLY.shelf()}`:TR.historiaAll()}`)},
  grajP(d){PLY.play(d.id,toast);gone()},
  showW(d){const w=S.workouts[d.id];if(!w)return;if(w.kind)return sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</p><div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń</button></div>`);const al=PLY.albumOf(w.id);sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)} · ${w.imp===true||w.imp===1?'przepisane z notatek':[w.end-w.start>6e4&&r((w.end-w.start)/60000)+' min',w.imp&&esc(zA(w.imp)),zPlN(w)&&pl(zPlN(w),'seria','serie','serii')+' z planu'].filter(Boolean).join(' · ')}</p>${al?PLY.tracks(al,1):`<div class="card">${w.ex.map(e=>`<div class="row"><div>${esc(e.name)}<small>${e.sets.map(s=>tg(e.name,num(s.w),esc(s.r))).join(' · ')}</small></div></div>`).join('')}</div>`}<div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="editW" data-id="${esc(w.id)}">Popraw serie</button><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń trening</button></div>${al?`<h3 class="fh" style="margin-top:24px">Płyta z tego treningu</h3>${PLY.big(al)}`:''}`)},
  editW(d){const w=S.workouts[d.id];if(!w)return;
    sheet('Popraw: '+w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}. Przesuń liczbę palcem w bok albo stuknij i wpisz. Zero powtórzeń usuwa serię. Cele na kolejne treningi przeliczą się od poprawionych wyników.</p>`+
      w.ex.map((e,ei)=>`<div class="ex ewx"><h3><span>${esc(e.name)}</span></h3><div class="set sethead"><span>#</span><span>${BWX.test(e.name)?'+kg':'kg'}</span><span>powt.</span><span></span></div>${e.sets.map((s,si)=>`<div class="set"><span>${si+1}</span><input inputmode="decimal" aria-label="${esc(e.name)}, seria ${si+1}: ciężar" value="${esc(String(s.w).replace('.',','))}" data-ew="${ei}:${si}:w"><input inputmode="numeric" aria-label="${esc(e.name)}, seria ${si+1}: powtórzenia" value="${esc(s.r)}" data-ew="${ei}:${si}:r"><span></span>${['w','r'].map(f=>pasN('ew',`data-f="${ei}:${si}:${f}" data-l="Seria ${si+1}, ${esc(short(e.name))}" data-st="${f==='w'?stepFor(e.name):1}"`)).join('')}</div>`).join('')}</div>`).join('')+
      `<div class="sbar"><button class="btn wide" data-a="saveEW" data-id="${esc(w.id)}">Zapisz zmiany</button></div>`)},
  saveEW(d){const w=S.workouts[d.id];if(!w)return;
    if(wrong([...document.querySelectorAll('[data-ew]')].map(i=>[i,i.getAttribute('aria-label'),i.dataset.ew.endsWith('w')?LIM.kg:LIM.r])))return;
    const old=JSON.parse(JSON.stringify(w));
    document.querySelectorAll('[data-ew]').forEach(i=>{const[ei,si,f]=i.dataset.ew.split(':'),x=w.ex[+ei]&&w.ex[+ei].sets[+si];if(!x)return;const v=i.value.trim().replace(',','.');if(num(v)!==num(x[f]))delete x.p;x[f]=v}); // poprawiona ręką seria przestaje być dopisana z planu
    w.ex.forEach(e=>e.sets=e.sets.filter(x=>num(x.r)>0));w.ex=w.ex.filter(e=>e.sets.length);
    if(!w.ex.length){S.workouts[w.id]=old;return toast('Zostaw choć jedną serię albo usuń cały trening')}
    put('workouts',w.id);close();render();toast('Zapisano zmiany',()=>{S.workouts[old.id]=old;put('workouts',old.id);render()})},
  cardio(d){const last=cardios().sort((a,b)=>b.start-a.start);ctype=d&&d.n||last[0]&&last[0].name||'Basen';if(!CARDIO.includes(ctype))ctype='Basen';cday=0;
    sheet('Basen i cardio',`<div class="chips" style="margin-top:0">${CARDIO.map(t=>`<button data-a="ctype" data-n="${t}" aria-pressed="${t===ctype}">${t}</button>`).join('')}</div><div id="cbd">${cBody()}</div>
      <label>Kiedy</label><div class="chips"><button data-a="cday" data-v="0" aria-pressed="true">Dziś</button><button data-a="cday" data-v="-1" aria-pressed="false">Wczoraj</button></div>
      <button class="btn wide" style="margin-top:14px" data-a="cardioSave">Zapisz</button><p class="cap" style="padding-left:0">Basen i inne cardio widać w kalendarzu Regularności (Postęp), osobno od treningów z planu.</p>`)},
  ctype(d){ctype=d.n;document.querySelectorAll('[data-a=ctype]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.n===ctype)));$('#cbd').innerHTML=cBody()},
  cdSet(d){const i=$('#cdist');i.value=num(i.value)===+d.v?'':nbFmt('cdist',+d.v);nbSync(i)}, // drugie stuknięcie w to samo czyści
  cday(d){cday=+d.v;document.querySelectorAll('[data-a=cday]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===cday)))},
  cardioSave(){if(wrong([[$('#cmin'),'minuty',LIM.min],[$('#cdist'),ctype==='Basen'?'metry':'kilometry',ctype==='Basen'?30000:500]]))return;const min=r(num($('#cmin').value));if(!(min>0&&min<=600))return toast('Podaj czas w minutach');
    const dv=num($('#cdist').value),m=dv>0?(ctype==='Basen'?r(dv):r(dv*1000)):0,date=shift(today(),cday),id=uid(),end=cday?+pd(date)+19*36e5:Date.now(); // wczoraj: umownie 19:00
    S.workouts[id]={id,kind:'cardio',name:ctype,date,start:end-min*6e4,end,min,...(m?{m}:{}),ex:[]};put('workouts',id);close();render();
    toast('Zapisano: '+ctype+', '+min+' min',()=>{del('workouts',id);render()})},
  delW(d){const w=S.workouts[d.id];del('workouts',w.id);close();render();toast('Usunięto trening',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  restAdd(){if(restEnd<Date.now()){restEnd=Date.now();restLen=0}restEnd+=30000;restLen+=30000;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);tick()},
  restSkip(){restEnd=0;lsSet('fit.rest',0);tick();wake(false)},
  // postęp i ustawienia
  saveW(d){const v=d&&d.ok?+d.ok:num($('#wt').value);if(v<20||v>400)return toast('Podaj wagę w kilogramach');const lw=oddBw(v);if(lw&&!(d&&d.ok))return askBw(v,lw);if(d&&d.ok)close();day(today(),1).weight=v;put('days',today());render();toast('Waga zapisana')},
  uwZap(){const v=$('#uwadr').value.trim().split(/[?#]/)[0];if(v&&!uwOk(v))return toast('Wklej cały adres, od https://claude.ai/');lsSet('fit.uwagi',v);toast(v?'Adres zapisany':'Adres usunięty');A.settings()},
  nowe(d){for(const x of nowsze(nwOd))if(nwMa(x)&&!nwS.includes(x))nwS.push(x);nwOk();render();
    sheet('Co nowego',nwSek('Nowe',nwS.length<7?nwS:[])+GRUPY.map(([g,t])=>nwSek(t,nwGr(g),g)).join('')+'<p class="cap" style="padding-left:0">Ta lista jest zawsze w Ustawieniach.</p>','',d&&d.u?'':null,'nws')},
  nwSt(d,el){const L=nwGr(d.g);nwR.add(d.g);el.outerHTML=L.slice(3).map(nwRow).join('');gone()},
  nwX(){nwOk();render();toast('Znajdziesz to w Ustawieniach, „Co nowego”')},
  nwGo(d){const K=nwKol();nwI=d.k?K.findIndex(x=>x.k===d.k):nwI+1;const x=K[nwI];close();$('#toast').classList.remove('on');if(!x)return A.nwEnd();const s=NWG[x.k](x),el=$(s);upBar();if(!el)return toast(x.b||x.w);tu(el);if(x.k==='mail')pokazPrzes(el)},
  nwEnd(){nwI=-1;upBar()},
  settings(d){const sec=d&&d.s;if(sec&&SET[sec])return SET[sec]();const g=S.settings;
    sheet('Ustawienia',`<div class="card">${[['dieta','Dieta',dietTxt(g)+(g.promo?' · promocje':'')],
      ['trening','Trening',`Przerwy ${mmss(g.restM)} i ${mmss(g.rest)} · ${AWK[g.awake===0?0:g.awake===2?2:1].toLowerCase()}`],
      ['dane','Dane',(store.ok?'Zapis działa':'Zapis nie działa')+' · kopia '+(S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona')],
      ['info','O aplikacji',`Wersja ${VER}${up.v?', gotowa nowsza':up.at&&!up.dl?', najnowsza':''} · prywatność · kontakt · licencje`]].map(([k,t,x])=>`<button class="row" data-a="settings" data-s="${k}"><div>${t}<small>${esc(x)}</small></div>${IC.go}</button>`).join('')}<button class="row" data-a="nowe" data-u="1"><div>Co nowego<small>Co doszło i gdzie to jest</small></div>${IC.go}</button>${uwRow()}</div>`)},
  ob(d){ob={from:'ob',demo:!!(d&&d.demo)}; // demo: podgląd z Ustawień (O aplikacji) dla osoby z danymi, niczego nie zapisuje
    // najpierw powitanie i co daje aplikacja, potem po jednym pytaniu na ekran; każdy krok da się pominąć
    sheet('',`<div class="wel">${ob.demo?'<p class="obs">Podgląd, nic się nie zapisze</p>':''}<p class="wk">Cześć! Tu Szlif.</p><h1>Jedzenie i trening w jednym miejscu</h1><div class="wl"><p>${IC.food}<span><b>Szybki dziennik.</b> Wyszukaj produkt, zeskanuj kod albo powtórz wczorajszy posiłek.</span></p><p>${IC.gym}<span><b>Trening z planem.</b> Ciężar na dziś, przerwa między seriami i rekordy.</span></p><p>${IC.chart}<span><b>Twoje dane u Ciebie.</b> Bez konta, wszystko zostaje w telefonie.</span></p></div><button class="btn wide" data-a="obStart">Zaczynamy</button><button class="btn ghost wide" data-a="obEnd">Pomiń i przejdź do aplikacji</button>${ob.demo?'':'<button class="btn ghost wide" data-a="lang">English version</button>'}<p class="wz">${ZDR.join(' ')}</p></div>`,'',undefined,'full')},
  obStart(){sheet('Co chcesz osiągnąć?',`${obTop(1)}<div class="card">${OBG.map(([k,t,x])=>`<button class="row" data-a="obGoal" data-g="${k}"><div>${t}<small>${x}</small></div>${IC.go}</button>`).join('')}<button class="row" data-a="obPlan"><div>Nie liczę kalorii<small>tylko trening, cel ustawisz kiedyś w Ustawieniach</small></div>${IC.go}</button></div>`)},
  obMe(){const y=new Date().getFullYear(),w=ob.w||lastW()||'';
    sheet('Policzmy Twój cel',`${obTop(2)}<p class="cap" style="padding-left:0">Wystarczą cztery rzeczy. Zostają w telefonie.</p><label>Płeć do wzoru</label><div class="chips">${SEXL.map(([k,t])=>chip('sex',k,t)).join('')}</div><p class="cap" style="padding:6px 0 0">Wzór różni się o około 170 kcal dziennie. Tylko do tego służy ta odpowiedź.</p>${bodyF()}<div class="sbar"><button class="btn wide" data-a="obMove">Dalej</button><button class="btn ghost wide" data-a="obPlan">Pomiń, bez celu kalorii</button></div>`)},
  obMove(){calcRead();const y=new Date().getFullYear(),miss=[!ob.sex&&'płeć',!(ob.by>=y-110&&ob.by<=y-5)&&'wiek',!(ob.h>=100&&ob.h<=250)&&'wzrost',!(ob.w>=30&&ob.w<=400)&&'wagę'].filter(Boolean);
    if(miss.length)return toast('Uzupełnij: '+miss.join(', ')+'. Albo pomiń ten krok.');
    ob.act=ob.act||'troche';
    sheet('Ile się ruszasz?',`${obTop(3)}<label>Poza treningiem</label><div class="chips">${ACTL.map(([k,t])=>chip('act',k,t)).join('')}</div><label>Treningi w tygodniu</label><div class="chips">${[0,1,2,3,4,5,6].map(n=>chip('tr',n,n)).join('')}</div><button class="btn wide" style="margin-top:18px" data-a="obRes">Pokaż mój cel</button><button class="btn ghost wide" data-a="obPlan">Pomiń, bez celu kalorii</button>`)},
  obRes(){calcRead();const o=calcRes();
    if(o.blocked)return sheet('Cel kalorii',`${obTop(4)}<p class="zdr">${o.blocked==='ponizej18'?TXT.ponizej18:TXT.brak}</p>${o.blocked==='ponizej18'?'<button class="btn wide" data-a="calcSave">Dalej</button>':'<button class="btn wide" data-a="obMe">Wróć do danych</button><button class="btn ghost wide" data-a="obPlan">Pomiń, bez celu kalorii</button>'}`);
    sheet('Twój cel na start',`${obTop(4)}<div class="res"><b>${o.kcal}</b><span>kcal dziennie</span></div><p class="rm">Białko ${o.p[0]}–${o.p[1]} g · tłuszcz ${o.f} g · węglowodany ${o.c} g</p>${o.notes.map(n=>`<p class="cap" style="padding:8px 0 0">${NOTE[n]}</p>`).join('')}<p class="cap" style="padding:8px 0 0">${TXT.start}${o.goal==='red'?' '+TXT.red:''}</p><details class="chg"><summary>Zmień liczby</summary>${macRows([o.kcal,o.pm,o.f,o.c])}</details><button class="btn wide" style="margin-top:14px" data-a="calcSave">Zapisz cel</button><button class="btn ghost wide" data-a="obPlan">Pomiń, bez celu kalorii</button><p class="cap" style="padding:10px 0 0">${TXT.dla}</p>`)},
  obGoal(d){ob.goal=d.g;if(!ob.demo){S.settings.prof={...(S.settings.prof||{}),goal:d.g};put('settings','main')}A.obMe()},
  calcOpen(){const pr=S.settings.prof||{};ob={from:'set',...pr,goal:pr.goal||'utrz',preg:pr.preg||0};A.calc()},
  calc(){ob.act=ob.act||'troche';const set=ob.from==='set',y=new Date().getFullYear(),w=ob.w||lastW()||'';
    sheet(set?'Cel ze wzoru':'Cel kalorii',`${set?'':obTop(2)}<p class="cap" style="padding-left:0">Każde pole można pominąć. Dane służą tylko do tej propozycji i zostają w telefonie.</p>${set?`<label>Cel</label><div class="chips">${OBG.map(([k,t])=>chip('goal',k,t)).join('')}</div>`:''}<label>Płeć do wzoru na kalorie</label><div class="chips">${SEXL.map(([k,t])=>chip('sex',k,t)).join('')}</div><p class="cap" style="padding:6px 0 0">Wzór różni się o około 170 kcal dziennie. Tylko do tego służy ta odpowiedź.</p>${set?`<div id="obpg"${ob.sex==='M'?' hidden':''}><label>Ciąża lub karmienie piersią</label><div class="chips">${[[0,'Nie'],[1,'Ciąża'],[2,'Karmię']].map(([v,t])=>chip('preg',v,t)).join('')}</div></div>`:''}${bodyF()}<label>Ruch poza treningiem</label><div class="chips">${ACTL.map(([k,t])=>chip('act',k,t)).join('')}</div><label>Treningi w tygodniu</label><div class="chips">${[0,1,2,3,4,5,6].map(n=>chip('tr',n,n)).join('')}</div><div id="obp"></div><p class="cap" style="padding:8px 0 0">${TXT.dla}</p><div class="sbar"><button class="btn wide" data-a="calcSave">${set?'Zapisz cel':'Dalej'}</button>${set?'':'<button class="btn ghost wide" data-a="obPlan">Pomiń</button>'}</div>`,'',set?'dieta':undefined);
    calcUpd()},
  nstep(d){const c=NB[d.t],el=$('#'+d.t);if(!c||!el)return;let v=num(el.value);const n=+d.n,lo=n<0&&v>0?Math.min(c.min,v):c.min; // szczypta albo łyżeczka ziół waży mniej niż 1 g: − nie może jej podnieść
    const st=nbSt(c,v);if(!(v>0)&&!ETY.some(q=>q[0]===d.t))v=nbStart(d.t);else v=c.snap?(n>0?Math.floor(v/st+1e-9)*st+st:Math.ceil(v/st-1e-9)*st-st):r1(v+st*n);
    el.value=nbFmt(d.t,Math.min(c.max,Math.max(lo,v)));nbSync(el)},
  obSet(d){ob[d.k]=d.k==='tr'||d.k==='preg'?+d.v:d.v;if(d.k==='sex'){const pg=$('#obpg');if(pg)pg.hidden=d.v==='M';if(d.v==='M')ob.preg=0;nbSex()}
    document.querySelectorAll('#sheet [data-a=obSet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(ob[b.dataset.k]))));calcUpd()}, // wszystkie grupy: płeć „mężczyzna” zeruje też odpowiedź o ciąży
  calcSave(){if(goalBad())return;calcRead();const lw=ob.demo?0:oddBw(ob.w);if(lw&&ob.okw!==ob.w){ob.okw=ob.w;return toast('Waga '+d1(ob.w)+'\u00a0kg? Ostatnio było '+d1(lw)+'\u00a0kg. Popraw ją albo zapisz jeszcze raz')}
    const o=calcRes(),pr={goal:ob.goal||'utrz'};
    if(ob.demo){if(!o.blocked&&$('#sk')&&num($('#sk').value)<800)return toast(TXT.k800);return A.obPlan()} // podgląd: bez zapisu
    for(const k of ['sex','act'])if(ob[k])pr[k]=ob[k];if(ob.tr!=null)pr.tr=ob.tr;const y=new Date().getFullYear();if(ob.by>=y-110&&ob.by<=y-5)pr.by=ob.by;if(ob.h>=100&&ob.h<=250)pr.h=ob.h;
    if(ob.k&&ob.k!==1)pr.k=ob.k;if(ob.preg&&ob.sex!=='M')pr.preg=ob.preg; // osobisty mnożnik z przeglądu zostaje; ciąża tylko z profilu
    let k=0;if(!o.blocked&&$('#sk')){k=num($('#sk').value);if(k<800)return toast(TXT.k800);const p=r(num($('#sp').value));
      Object.assign(S.settings,{kcal:r(k),p,f:r(num($('#sf').value)),c:r(num($('#sc').value)),band:bandOf(r(k),o.floor),pr:p===o.pm?o.p:null});if(Math.abs(r(k)-o.kcal)<100)pr.at=today()} // liczba zmieniona o 100 kcal lub więcej to własny cel, więc bez przeglądu
    else if(o.blocked==='ciaza'||o.blocked==='ponizej18')Object.assign(S.settings,{kcal:0,p:0,f:0,c:0,band:null,pr:null}); // bez celu kalorii
    S.settings.prof=pr;put('settings','main');
    if(ob.w>=30&&ob.w<=400&&ob.w!==lastW()){day(today(),1).weight=ob.w;put('days',today())}
    if(ob.from==='ob')return A.obPlan();
    ob=null;render();SET.dieta();toast(k?'Nowy cel: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''):o.blocked==='ciaza'||o.blocked==='ponizej18'?'Zapisano. Bez celu kalorii, dziennik i trening działają normalnie.':'Zapisano dane. Cel bez zmian.')},
  obPlan(){sheet('Wybierz plan',`${obTop(5)}<p class="cap" style="padding-left:0">Gotowy plan na start. Zmienisz go albo dodasz własny w zakładce Trening.</p><div class="card"><button class="row" data-a="hsNew"><div>Mam historię w innej aplikacji<small>Hevy, Strong albo FitNotes: treningi, plany i cele od razu</small></div>${IC.go}</button></div>`+
    PACKS.map((p,i)=>`<div class="card nag" style="margin-top:12px"><b>${esc(p.name)}</b><p class="cap" style="padding:4px 0 0">${esc(p.info)}</p><div class="btns"><button class="btn sec2" data-a="obPack" data-i="${i}">Wybieram</button></div></div>`).join('')+
    `<button class="btn ghost wide" style="margin-top:10px" data-a="obEnd">Później</button>`)},
  obPack(d){if(ob&&ob.demo)return A.obEnd();A.addPack(d);tab='trening';A.obEnd({}, null, 1)},
  obEnd(d,el,quiet){const demo=ob&&ob.demo;if(!demo)lsSet('fit.zdr',String(Date.now()));ob=null;close();render();
    if(demo)toast('To był podgląd. Twoje dane są bez zmian.');else if(!quiet)toast('Gotowe. Zacznij od pierwszego posiłku albo treningu.')},
  async lang(){ // druga wersja językowa (en/): ten sam zapis danych, inny komplet plików; najpierw sprawdzam, czy da się ją otworzyć
    try{const res=await fetch(DRUGI+'?u='+Date.now(),{cache:'no-store'});if(!res.ok||!(await res.text()).includes('<html lang="'+INNY+'"'))throw 0}catch(e){return toast('Nie mogę teraz zmienić języka. Sprawdź internet.')}
    naDrugi(S);persist();flushNow();location.href=DRUGI},
  privacy(){sheet('Polityka prywatności','<p class="cap" id="pvl" style="padding-left:0"><span class="spin"></span> Wczytuję</p>','','info');
    privacyHtml().then(h=>{if($('#pvl'))sheet('Polityka prywatności',`<div class="doc">${h}</div>`,'','info')}).catch(()=>{if($('#pvl')){SET.info();toast('Nie mogę otworzyć polityki bez internetu')}})},
  aiOn(){if(NATIVE)return;aiOpen=1;SET.dieta();setTimeout(()=>{const k=$('#aik');if(k)k.scrollIntoView({block:'center'})},60)},
  zdr(){sheet('Ważne',ZDR.map(t=>`<p class="zdr">${t}</p>`).join('')+`<button class="btn wide" style="margin-top:6px" data-a="zdrOk">Rozumiem</button>`)},
  zdrOk(){lsSet('fit.zdr',String(Date.now()));close()},
  prvAsk(d){const x=prvL[+d.i];if(!x)return;
    sheet('Przywrócić wpisy?',`<p class="cap" style="padding-left:0">Wróci stan z ${esc(prvAt(x))}: ${esc(prvTxt(x))}. Wpisy zrobione później znikną, więc jeśli są ważne, najpierw zrób kopię.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn" data-a="prvGo" data-i="${d.i}">Przywróć</button></div>`,'','dane')},
  prvGo(d){const x=prvL[+d.i];if(!x)return;const put1=o=>{setS(blank());adopt(o);persist();cur=today();close();render()},was=JSON.parse(JSON.stringify(S));
    put1(JSON.parse(JSON.stringify(x.o)));toast('Przywrócone wpisy z '+prvAt(x),()=>put1(was))},
  upNow(){upGo()},
  upCheckNow(){upCheck(true)},
  wipeAsk(){sheet('Usunąć wszystkie dane?',`<p class="cap" style="padding-left:0">Z tego urządzenia znikną posiłki, pomiary wagi, treningi, plany, ulubione, kupione rzeczy, własne produkty, ${NATIVE?'ustawienia i kopie dzienne z folderu Kopie':'ustawienia i klucz API'}. Tego nie da się cofnąć.</p><p class="cap" style="padding-left:0">Kopia zapasowa: ${S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona'}. Żeby zachować wpisy, najpierw zrób kopię.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn" data-a="wipe">Usuń wszystko</button></div>`)},
  async wipe(){ // wszystko z tego urządzenia: stan (localStorage fit.v1 i IndexedDB), klucz API, przerwa, zapamiętane promocje, potwierdzenie zastrzeżenia
    restEnd=0;restLen=0;try{wake(false)}catch(e){}
    await wipeAll(); // localStorage fit.*, IndexedDB, a w aplikacji natywnej pliki stanu i kopie dzienne
    setS(blank());cur=today();tab='dieta';close();render();tick();toast('Wszystkie dane usunięte z tego urządzenia')},
  lic(){sheet('Teksty licencji',`<div class="card">${LICS.map(([t],i)=>`<button class="row" data-a="licShow" data-i="${i}"><div>${esc(t)}</div></button>`).join('')}</div>`)},
  licShow(d){const[t,f]=LICS[+d.i]||[];if(!f)return;fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})
    .then(x=>sheet(t,`<pre class="lic">${esc(x)}</pre><button class="btn sec2 wide" data-a="lic">Wróć do listy</button>`)).catch(()=>toast('Nie mogę otworzyć tego pliku bez internetu'))},
  ai(){if(NATIVE)return;if(aiBusy)return toast('Jeszcze liczę poprzedni posiłek');const cfg=aiCfg();
    if(!cfg.key)return sheet('Zdjęcie lub opis',`<p class="cap" style="padding-left:0">Tu Claude policzy makro ze zdjęcia talerza albo z opisu, np. „2 jajka sadzone i 2 kromki chleba”. Działa na Twoim kluczu API: płacisz tylko za użycie, zwykle kilka centów za posiłek.</p><button class="btn wide" data-a="aiOn">Wpisz klucz w Ustawieniach</button>`);
    aiFile=null;
    sheet('Zdjęcie lub opis',`<label class="btn sec2 wide" for="aif" style="margin:0;font-size:16px">Zrób albo wybierz zdjęcie</label><input id="aif" type="file" accept="image/*" hidden><img id="aip" class="aiimg" alt="Wybrane zdjęcie" hidden><label for="ait">Opis, przy zdjęciu nieobowiązkowy, ale poprawia wynik</label><textarea id="ait" placeholder="np. 200 g ryżu, pierś z kurczaka z patelni, surówka z marchewki"></textarea><button class="btn wide" style="margin-top:12px" data-a="aiGo">Policz makro</button><p class="cap" id="aist" style="padding-left:0">${esc(AIM[cfg.model][0])}. Zdjęcie i opis idą do Anthropic przez Twój klucz.</p>`)},
  async aiGo(){if(aiBusy)return;const txt=$('#ait').value.trim();if(!aiFile&&!txt)return toast('Dodaj zdjęcie albo opis');
    const st=$('#aist'),btn=document.querySelector('[data-a=aiGo]');aiBusy=1;btn.disabled=true;st.innerHTML='<span class="spin"></span> Liczę, zwykle 10 do 30 sekund';
    try{const content=[];if(aiFile)content.push({type:'image',source:{type:'base64',media_type:'image/jpeg',data:await shrink(aiFile)}});
      content.push({type:'text',text:txt?'Opis posiłku: '+txt:'Policz makro posiłku ze zdjęcia.'});
      const res=await aiAsk(content);aiBusy=0;if($('#aist')!==st)return; // arkusz zamknięty w trakcie liczenia
      aiRes={...res,n0:res.items.length};aiShow();
    }catch(e){aiBusy=0;if($('#aist')===st){st.textContent=(e&&e.pl)||'Nie udało się policzyć. Spróbuj jeszcze raz.';btn.disabled=false}}
  },
  aiDrop(d){aiRes.items.splice(+d.i,1);aiShow();gone()},
  aiAdd(){if(wrong([...document.querySelectorAll('[data-ai]')].map(i=>[i,'gramy',LIM.g])))return;const l=aiRes.items.filter(x=>x.g>0).map(av);if(!l.length)return toast('Lista jest pusta');
    addItems(l.map(x=>({...x,kcal:r(x.kcal),p:r1(x.p),f:r1(x.f),c:r1(x.c)})));aiRes=null;close();render();toast('Dodano: '+pl(l.length,'pozycja','pozycje','pozycji'))},
  aiSave(){const o=aiCfg(),k=$('#aik').value.trim();if(k)o.key=k;o.model=$('#aim').value;
    if(!o.key)return toast('Wklej klucz API');if(o.key.length<20||/\s/.test(o.key))return toast('To nie wygląda na klucz API');
    lsSet('fit.ai',JSON.stringify(o));close();toast('Zapisano. Makro policzysz w Diecie, w Dodaj.')},
  aiForget(){try{localStorage.removeItem('fit.ai')}catch(e){}close();toast('Klucz usunięty z telefonu')},
  setGoal(){SET.dieta()}, // „Ustaw cel” z paska Diety, gdy celu nie ma
  revOk(){const v=revNow();if(!v||v.kind!=='propozycja')return render();const np=v.np,pr=S.settings.prof; // przyjęcie przeglądu: nowy mnożnik i cel na nowo ze wzoru
    pr.k=v.k;pr.at=today();delete pr.next;Object.assign(S.settings,{kcal:np.kcal,p:np.pm,f:np.f,c:np.c,band:np.band,pr:np.p});put('settings','main');render();toast('Nowy cel: '+np.kcal+' kcal')},
  revWait(){const pr=S.settings.prof;if(!pr)return;pr.next=shift(today(),28);put('settings','main');render()},
  kcalFromMacros(){const k=r(num($('#sp').value)*4+num($('#sc').value)*4+num($('#sf').value)*9);if(!k)return toast('Najpierw wpisz białko, tłuszcz i węglowodany');$('#sk').value=k;toast(`Z makro wychodzi ${k} kcal`)},
  saveS(){const o={},el=id=>$('#'+id);let k=0;
    if(goalBad()||wrong([[el('srm'),'sekundy przerwy',LIM.rest],[el('sr'),'sekundy przerwy',LIM.rest]]))return;
    if(el('sk')){k=num(el('sk').value);if(k>0&&k<800)return toast(TXT.k800);
      const pr=S.settings.prof||{},P=k>0&&pr.sex&&pr.by&&pr.h&&lastW()?plan(fromProf(pr,lastW(),new Date().getFullYear())):null;
      const mn=P&&!P.blocked&&P.bmi<18.5?Math.round(P.est/50)*50:0; // przy niedowadze własny cel nie niżej niż zapotrzebowanie (zaokrąglone jak w propozycji)
      if(k>0&&k<mn)return toast(`Przy BMI poniżej 18,5 cel nie może być niższy niż zapotrzebowanie, czyli około ${mn} kcal.`);
      const nk={kcal:r(k),p:r(num(el('sp').value)),f:r(num(el('sf').value)),c:r(num(el('sc').value))};
      if(['kcal','p','f','c'].some(x=>nk[x]!==S.settings[x])){Object.assign(o,nk,{band:null,pr:null});if(S.settings.prof)delete S.settings.prof.at} // własny cel: pasmo ± 5%, białko „co najmniej”, bez przeglądu
    }
    if(el('sr'))Object.assign(o,{rest:Math.max(10,r(num(el('sr').value))||90),restM:Math.max(10,r(num(el('srm').value))||150)});
    if(el('saw'))o.awake=[0,1,2].includes(+el('saw').value)?+el('saw').value:1;
    Object.assign(S.settings,o);put('settings','main');close();render();if(k&&k<1200)toast('Zapisano. '+KLOW)},
  rstSet(d,el){$('#'+d.k).value=d.n;el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===el)))},
  nagLater(){S.nagAt=Date.now()+3*864e5;persist();render()},
  async backup(){
    const json=JSON.stringify(S),name='szlif-'+today(),done=()=>{S.backupAt=Date.now();persist();close();render();toast('Kopia gotowa. Trzymaj ją w Plikach albo na dysku.')};
    for(const[ext,type]of[['.json','application/json'],['.txt','text/plain']]){
      try{const f=new File([json],name+ext,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return done()}}catch(e){if(e&&e.name==='AbortError')return}
    }
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();done()}
    catch(e){sheet('Kopia danych',`<p class="cap" style="padding-left:0">Zaznacz całość, skopiuj i zachowaj w Notatkach.</p><textarea readonly style="min-height:200px">${esc(json)}</textarea>`)}
  },
  imp(){sheet('Wczytaj kopię',`<label for="imf">Plik z kopią</label><input id="imf" type="file"><label for="imt">Albo wklej treść kopii</label><textarea id="imt" style="min-height:120px"></textarea><button class="btn wide" style="margin-top:12px" data-a="impGo">Wczytaj i połącz z obecnymi danymi</button>`)},
  async impGo(){let f=$('#imf').files[0],t='';
    try{t=f?await f.text():$('#imt').value;const o=JSON.parse(t);if(!o||typeof o!=='object'||!KINDS.some(k=>o[k]&&typeof o[k]==='object'))throw 0;wJezyku(o);let n=0;
      for(const k of KINDS)for(const id of Object.keys(o[k]||{})){const a=S[k][id],b=o[k][id];if(b&&typeof b==='object'&&(!a||(b.u||0)>=(a.u||0))){S[k][id]=b;n++}}
      if(o.settings&&(o.settings.u||0)>=(S.settings.u||0))S.settings={...DEF,...('promo' in o.settings?{}:{promo:1}),...o.settings};
      fixS();persist();close();render();toast('Wczytano '+pl(n,'wpis','wpisy','wpisów'));
    }catch(e){if(/[,;\t]/.test(t.slice(0,300).split('\n')[0])&&!/^\s*[{[]/.test(t)&&await hsPlik(f?await f.arrayBuffer():t))return; // plik z treningami z innej aplikacji
      toast('To nie wygląda na kopię danych')}
  }
};
let rep=null; // przytrzymanie − albo +: krok powtarza się coraz szybciej; klik po przytrzymaniu już nic nie dodaje
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-rep]');if(!b||e.button>0)return;if(rep)clearTimeout(rep.t);
  const o=rep={b,n:0,t:0},go=()=>{if(rep!==o||!b.isConnected)return;o.n++;A[b.dataset.a](b.dataset,b);o.t=setTimeout(go,o.n<6?150:60)};o.t=setTimeout(go,450)});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(rep)clearTimeout(rep.t)}));
// Suwaki: palec łapie cały pasek, nie tylko kółko (iPhone poza kółkiem reaguje różnie), a kółko przesuwa się o tyle, o ile palec.
// Stuknięcie obok kółka to jeden krok w tę stronę: przypadkowe dotknięcie nie przestawi ciężaru o pół skali. Przewijanie w pionie nic nie zmienia.
const RGT=28;let rgd=null; // RGT: szerokość kółka z CSS
const rgOut=(t,ev)=>t.dispatchEvent(new Event(ev,{bubbles:true}));
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.rg');rgd=null;if(!b||!e.isPrimary||e.button>0)return;
  const t=b.querySelector('input');rgd={t,b,id:e.pointerId,x:e.clientX,y:e.clientY,v:+t.value,on:0}});
document.addEventListener('pointermove',e=>{const o=rgd;if(!o||e.pointerId!==o.id||!o.t.isConnected)return;
  if(!o.on){const dx=e.clientX-o.x;if(Math.abs(dx)<6||Math.abs(dx)<=Math.abs(e.clientY-o.y))return;o.on=1;o.x=e.clientX;try{o.b.setPointerCapture(o.id)}catch(_){}
    if(o.t.classList.contains('nil'))rgOut(o.t,'input');return}
  const t=o.t,was=t.value;t.value=o.v+(e.clientX-o.x)/(t.clientWidth-RGT)*(t.max-t.min);if(t.value!==was)rgOut(t,'input')});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(rgd&&rgd.on&&e.pointerId===rgd.id&&rgd.t.isConnected)rgOut(rgd.t,'change')}));
function rgTap(b,x){const t=b.querySelector('input'),q=t.getBoundingClientRect(),d=x-(q.left+RGT/2+(t.value-t.min)/(t.max-t.min)*(q.width-RGT)),nil=t.classList.contains('nil');
  if(!nil&&Math.abs(d)<=RGT/2)return;if(!nil)t.value=+t.value+Math.sign(d)*t.step;rgOut(t,'input');rgOut(t,'change')}
/* ---------- koło: palec w górę i w dół po liczbie ----------
   W bieżącej serii na kilogramach i powtórzeniach leży przezroczysty chwyt (.wh) z sąsiednimi wartościami. Palec w górę dokłada, w dół odejmuje po kroku
   ćwiczenia. Okienko z kręcącymi się liczbami stoi przez cały gest w jednym miejscu: nad wierszem, po stronie drugiej liczby, więc palec go nie zasłania
   (w 1.22.3 jechało za palcem i przeskakiwało, gdy brakowało miejsca). W trakcie gestu nic na stronie się nie przesuwa: rozgrzewka zmienia tekst i trening się
   zapisuje dopiero po oderwaniu palca, a otwarta klawiatura chowa się na końcu. Krótkie stuknięcie bez ruchu otwiera klawiaturę, przytrzymanie pokazuje okienko.
   Drgnięcie przy każdym kroku: Android ma navigator.vibrate. Safari go nie ma, ale iPhone drga, gdy palec przeciąga systemowy przełącznik (input switch)
   przez środek, więc w chwycie leży niewidoczny przełącznik i przy kroku przeskakuje na drugą stronę palca. WebKit śledzi go dopiero po ok. 0,2 s dotyku. */
const SW='switch'in HTMLInputElement.prototype;
let wd=null;
const whSw=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'',whIn=(e,s)=>['w','r'].map(f=>{const n=whNb(e,f,s[f]);return`<div class="wh" data-w="${f}" aria-hidden="true"><i>${n[0]}</i><i>${n[1]}</i><em>${f==='r'?'powt.':BWX.test(e.name)?'+kg':'kg'}</em>${whSw()}</div>`}).join('');
const whVal=(o,n)=>whAt(o.b,o.st,n),whSet=o=>{setVal(o.w,o.ei,o.si,o.f,qVal(o.e,o.f,whVal(o,o.n)));whTick(o)};
const whPx=(run,dy)=>{const a=Math.abs(run);return run*dy<0||a<48?24:a<168?15:9}; // droga palca na krok (px): dwa pierwsze kroki spokojnie, im dalej w jedną stronę, tym gęściej, a cofnięcie znów spokojnie
const whT=(o,e)=>Array.from(e.changedTouches).find(t=>t.identifier===o.id);
document.addEventListener('touchstart',e=>{if(wd&&!Array.from(e.touches).some(t=>t.identifier===wd.id))whDrop();
  const g=!wd&&e.target.closest&&e.target.closest('.wh'),row=g&&g.closest('.set'),w=row&&active();if(!w)return;
  const ei=+row.dataset.e,si=+row.dataset.s,x=w.ex[ei],s=x&&x.sets[si];if(!s)return;const f=g.dataset.w,{st,none,b}=whR(x,f,s[f]),t=e.changedTouches[0],k=1e-9;
  const o=wd={g,row,w,e:x,ei,si,f,b,st,none,id:t.identifier,y:t.clientY,t0:performance.now(),pos:0,run:0,n:0,on:0,
    lo:Math.ceil((f==='r'?1:0)/st-k)-Math.ceil(b/st-k),hi:Math.floor(WHMX[f]/st+k)-Math.floor(b/st+k)};o.ht=setTimeout(()=>{if(wd===o&&!o.on)whOpen(o)},260)},{passive:true});
document.addEventListener('touchmove',e=>{const o=wd,t=o&&whT(o,e);if(!t)return;let dy=o.y-t.clientY;
  if(!o.on){if(Math.abs(dy)<6)return;dy-=Math.sign(dy)*5;whOpen(o)} // do 6 px to jeszcze stuknięcie
  o.run+=o.run*dy<0?dy*5:dy;o.pos=Math.min(o.hi+.35,Math.max(o.lo-.35,o.pos+dy/whPx(o.run,dy)));
  const n=Math.min(o.hi,Math.max(o.lo,r(o.pos)));if(n!==o.n&&Math.abs(o.pos-o.n)>.6){o.n=n;whSet(o)} // ponad pół kroku: drżący palec nie przeskakuje tam i z powrotem
  o.y=t.clientY;whDraw(o)},{passive:true});
function whOpen(o){ // okienko: nad wierszem, a gdy tam brak miejsca, najwyżej pod paskiem stanu; w poziomie zaraz obok pola, od strony drugiej liczby
  clearTimeout(o.ht);o.on=1;const q=o.g.getBoundingClientRect(),d=o.dr=document.createElement('div'),vv=window.visualViewport;
  d.className='drum';d.setAttribute('aria-hidden','true');d.innerHTML=`<i>${o.f==='r'?'powt.':BWX.test(o.e.name)?'+kg':'kg'}</i>`+'<b></b>'.repeat(5);o.bs=d.querySelectorAll('b');
  const st=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--st'))||0;d.style.left=r(o.f==='w'?q.right+6:q.left-138)+'px';d.style.top=r(Math.max((vv?vv.offsetTop:0)+st+6,q.top-166))+'px';
  document.body.append(d);o.in=o.row.querySelector(`input[data-f="${o.f}"]`);o.in.classList.add('dw');o.g.style.color='var(--bg)';if(o.none)whSet(o);whDraw(o)}
function whDraw(o){o.g.style.setProperty('--wy',(o.pos*18).toFixed(1)+'px');o.bs.forEach((b,j)=>{const i=o.n+j-2,a=i-o.pos,u=Math.abs(a);b.textContent=i<o.lo||i>o.hi?'':kg(whVal(o,i));b.style.transform=`translateY(${(a*46).toFixed(1)}px) scale(${(1-.52*Math.min(1,u)).toFixed(3)})`;b.style.opacity=(j===2?1:Math.max(0,Math.min(.5,.8-.4*u))).toFixed(2)})}
function whClose(o){ // koniec gestu: zapis, rozgrzewka do nowego ciężaru, klawiatura w dół
  clearTimeout(o.ht);clearTimeout(o.tt);wd=null;if(!o.on)return;const a=document.activeElement;
  o.in.classList.remove('dw');o.g.style.cssText='';put('workouts',o.w.id);if(a&&a.matches('.set input'))a.blur();if(o.f==='w')wuSet(o.e,o.ei);if(o.run&&!lsGet('fit.kolo')){lsSet('fit.kolo','1');const h=$('#whh');if(h)h.remove()}}
function whDrop(){const o=wd;if(!o)return;whClose(o);if(o.dr)o.dr.remove()} // ekran rysuje się od nowa pod palcem albo koniec dotyku nie dotarł
const whEnd=e=>{const o=wd;if(!o||!whT(o,e))return;whClose(o);
  if(o.on){o.pos=o.n;o.dr.classList.add('off');whDraw(o);o.g.style.cssText='';setTimeout(()=>o.dr.remove(),320);if(!o.run&&e.cancelable)e.preventDefault()}
  else if(e.type==='touchend'&&o.row.isConnected){e.preventDefault();const i=o.row.querySelector(`input[data-f="${o.f}"]`);if(coarse()&&o.row.matches('.set.nx'))o.row.classList.add('pis');i.focus();i.select()} // z touchend iPhone też otwiera klawiaturę. Wiersz wraca na listę przed focus(), bo iPhone właśnie wtedy liczy, dokąd dosunąć stronę, i dosuwałby do miejsca na dole, którego już nie ma
  if(SW)setTimeout(()=>{const s=o.g.isConnected&&o.g.querySelector('input');if(s)s.outerHTML=whSw()})}; // świeży przełącznik na następny ruch
document.addEventListener('touchend',whEnd,{passive:false});document.addEventListener('touchcancel',whEnd);
function whTick(o){ // jedno drgnięcie
  if(!SW){try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}return}
  const s=o.g.querySelector('input'),left=o.t0+230-performance.now();if(!s)return;if(left>0){o.tt=o.tt||setTimeout(()=>{o.tt=0;if(wd===o)whTick(o)},left);return}
  o.sd=!o.sd;s.style.left=o.sd?'-300%':'300%';s.getBoundingClientRect()}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-a]'),k=el?JSON.stringify(el.dataset):'',n=performance.now(); // e.detail 0 to klawiatura i czytnik ekranu
  if(e.detail){if(n-shut.t<dwaR(el)&&k!==shut.k&&Math.hypot(e.clientX-shut.x,e.clientY-shut.y)<20)return;Object.assign(shut,{t:n,x:e.clientX,y:e.clientY,k})}
  if(e.target.id==='shade')return close();
  const g=e.target.closest('.rg');if(g){if(!(rgd&&rgd.on))rgTap(g,e.clientX);rgd=null;return}
  if(!el)return;if(rep&&rep.b===el&&rep.n){rep=null;return}rep=null;unbad();if(A[el.dataset.a])A[el.dataset.a](el.dataset,el);
  if(e.detail)shut.t=performance.now(); // liczone od końca rysowania: na wolnym telefonie drugie stuknięcie czeka w kolejce
});
document.addEventListener('input',e=>{
  const t=e.target;t.removeAttribute('aria-invalid');
  if(zp&&zpPole(t))return;
  if(t.id==='rn'){const x=S.routines[t.dataset.id],n=t.value.trim();if(x&&n){x.name=n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))}return}
  if(t.dataset.hn!=null){const n=t.value.trim(),e=hs&&hsE(t.dataset.hn);if(n&&e){e.n=n;e.sure=true;t.closest('.zpx').querySelector('.row>div').firstChild.textContent=n}return}
  if(t.id==='q'){if(t.value)$('#toast').classList.remove('on');flist()}else if(t.id==='g')pv(); // komunikat o poprzednim produkcie nie zasłania nowych wyników
  else if(t.dataset.sl){const el=$('#'+t.dataset.sl);if(el){el.value=nbFmt(el.id,+t.value);nbSync(el,t)}}
  else if(t.id==='fn'||t.id==='fk')$('#fg').placeholder=$('#fn').value.trim()?regula($('#fn').value,$('#fk').value?num($('#fk').value):null).g:100; // porcja z nazwy: oliwa 10 g, chleb 35 g
  else if(NB[t.id])nbSync(t,t);
  else if(t.id==='pst'||t.id==='pdt')prepUpd();
  else if(t.id==='xn'){if(exCz&&t.value.trim())exCzU('');$('#xl').innerHTML=exList();$('#xb').hidden=!t.value.trim()}
  else if(t.dataset.ai!=null){const x=aiRes&&aiRes.items[+t.dataset.ai];if(x){x.g=num(t.value);const el=$('#air'+t.dataset.ai);if(el)el.textContent=avTxt(av(x));aiTot()}}
  else if(t.dataset.f){const w=active();if(w){setVal(w,+t.dataset.e,+t.dataset.s,t.dataset.f,t.value.replace(',','.'),t);persist()}}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.f){const w=active(),e=+t.dataset.e,s=+t.dataset.s,f=t.dataset.f;
    if(w&&w.ex[e]&&w.ex[e].sets[s]&&w.ex[e].sets[s].done&&setBad(e,s)){setVal(w,e,s,f,(t.dataset.was||'').replace(',','.'));t.removeAttribute('aria-invalid')} // zrobiona seria jest już zapisem: wraca poprzednia liczba
    t.dataset.was=t.value;if(w)put('workouts',w.id)}
  else if(t.id==='dzien'){if(/^20\d\d-\d\d-\d\d$/.test(t.value)){cur=t.value;t.blur();render()}}
  else if(t.id==='hsf'){const f=t.files&&t.files[0];t.value='';if(f)f.arrayBuffer().then(hsPlik)}
  else if(t.id==='etf'||t.id==='etg'){const f=t.files&&t.files[0];t.value='';if(f)etyFoto(f)}
  else if(t.id==='prf'){const f=t.files&&t.files[0];t.value='';if(f)parPhoto(f)}
  else if(t.id==='aif'){aiFile=t.files&&t.files[0]||null;const im=$('#aip');if(im){if(im.src)URL.revokeObjectURL(im.src);if(aiFile){im.src=URL.createObjectURL(aiFile);im.hidden=false}else{im.removeAttribute('src');im.hidden=true}}}
});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='q'){e.target.blur();if(!zd)A.online()}else if(e.target.id==='code')A.codeGo();else if(e.target.id==='zkq')A.zkDop()}); // cały posiłek jest już rozpoznany: „Szukaj” na klawiaturze tylko ją chowa
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.f)t.dataset.was=t.value; // liczba sprzed pisania
  if(t.matches&&t.matches('input[inputmode=numeric],input[inputmode=decimal]')){t.select();setTimeout(()=>{if(document.activeElement===t)try{t.select()}catch(_){}},0)}}); // stuknięcie w liczbę zaznacza ją: nowa wartość zastępuje starą bez kasowania
const inSh=el=>!!el.closest('#sheet'),wDif=v=>{const x=r1(v-lastW());return x?(x>0?'+':'−')+d1(Math.abs(x))+' kg':'bez zmian'};
const zkX=el=>S.lista[el.dataset.id];
kesInit();
pasInit({
  g:{u:'g',min:1,max:2000,st:gst,val:el=>(itm(el.dataset.id)||{}).g,name:el=>short(itm(el.dataset.id).name),side:(el,v)=>{const i=itm(el.dataset.id);return r((i.kcal||0)*v/i.g)+' kcal'},live(el,v){const i=itm(el.dataset.id),b=el.parentNode.querySelector('.kc');if(b&&i)b.textContent=r((i.kcal||0)*v/i.g)},
    save(el,v){const i=itm(el.dataset.id),u=setG(i,v),s=inSh(el);toast(short(i.name)+': '+gf(v)+' g',()=>{u();if(s&&el.isConnected){el.querySelector('b').textContent=gf(i.g);const b=el.parentNode.querySelector('.kc');if(b)b.textContent=r(i.kcal)}})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id});const g=$('#g');if(g)pisz(g,1);gone(x,y)}}, // od razu klawiatura; ten dotyk nie przechodzi przez click, stąd gone
  zd:{u:'g',min:1,max:2000,st:gst,val:el=>zd[+el.dataset.j].g,name:el=>short(zd[+el.dataset.j].name),side:(el,v)=>r(zd[+el.dataset.j].kcal*v/100)+' kcal',live(el,v){el.parentNode.querySelector('.kc').textContent=r(zd[+el.dataset.j].kcal*v/100)},save(el,v){Object.assign(zd[+el.dataset.j],{g:v,ch:1});$('#zdl').innerHTML=zdHtml()}},
  wt:{u:'kg',min:20,max:400,st:()=>.1,val:()=>lastW(),name:()=>'Waga dziś',side:(el,v)=>wDif(v),save(el,v){saveWt(v)},tap(el,x,y){if(fresh(el))return;tab='postep';render();const w=$('#wt');if(w){w.scrollIntoView({block:'center'});w.focus()}gone(x,y)}},
  nb:{of(el){const id=el.dataset.t,c=NB[id],i=$('#'+id),was=i.value,b=num(was)>0?num(was):nbStart(id); // duża liczba z − i +
    return{u:el.dataset.u,min:c.min,max:c.max,st:v=>nbSt(c,v),val:()=>b,name:()=>el.dataset.l,side:(_,v)=>id==='g'?r(pick.f.kcal*v/100*(pick.n||1))+' kcal':id==='eg'?r(num($('#ek').value)*v/100)+' kcal':id==='wt'&&lastW()?wDif(v):id==='pod'?r(tot(podO.it).kcal*v/100)+' kcal':'',live(_,v){i.value=v===b?was:nbFmt(id,v);nbSync(i)},save(){},tap(_,x,y){if(!fresh(el)){pisz(i,1);gone(x,y)}}}}},
  ew:{of(el){const f=el.dataset.f,w=f.endsWith('w'),i=$(`input[data-ew="${f}"]`),was=i.value,b=num(was);
    return{u:w?'kg':'powt.',min:0,max:w?LIM.kg:100,st:()=>+el.dataset.st,val:()=>b,name:()=>el.dataset.l,live(_,v){i.value=v===b?was:cm(Math.round(v*100)/100)},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  ai:{of(el){const x=aiRes.items[+el.dataset.i],i=$(`[data-ai="${el.dataset.i}"]`),was=i.value,b=num(was)>0?num(was):100; // gramy w wyniku ze zdjęcia
    return{u:'g',min:1,max:LIM.g,st:gst,val:()=>b,name:()=>short(x.name),side:(_,v)=>r(x.k*v)+' kcal',live(_,v){i.value=v===b?was:gf(v);i.dispatchEvent(new Event('input',{bubbles:true}))},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  kl:{of(el){const f=el.dataset.f,x=klPl(),e=x&&x.ex[klI];if(!e)return{val:()=>-1}; // liczby klocka: serie, zakres powtórzeń i ciężar na najbliższy raz
    const z=klZ(e),t=cel(e),b=f==='s'?+e.sets||1:f==='lo'?z.lo:f==='hi'?z.hi:t?t.w:TR.gryf(e.name)?20:10,st=f==='w'?stepFor(e.name):1;
    const na=v=>{const n=zmien(e,f,v);if(f==='w')n.kd=kdOf(e.name);return n},pokaz=(n)=>{const c=cel(n),q=TR.wiersz(n,c),k=$('.klk.on');if(!k)return;k.querySelector('.plr b').textContent=q.cel.replace(/&#(\d+);/g,(m,a)=>String.fromCharCode(a));k.querySelector('.plr small').textContent=q.pod;
      const y=klZ(n);for(const g of['lo','hi'])if(g!==f)k.querySelector(`[data-f=${g}] b`).textContent=y[g];if(f==='w'&&TR.naGryf({...n,t:c})){const s=$('.szb');if(s){s.innerHTML=TR.szb({...n,t:c});s.closest('.plk').classList.add('cicho')}}};
    const save=(_,v)=>{x.ex[klI]=na(v);klZap(x)};
    return{u:f==='w'?'kg':f==='s'?'':'powt.',min:f==='w'?0:1,max:f==='w'?LIM.kg:f==='s'?10:100,st:v=>f!=='w'&&f!=='s'&&v>=30?5:st,val:()=>b,name:()=>f==='s'?'Serie':f==='w'?label(e.name):'Powtórzenia '+(f==='lo'?'od':'do'),
      live(_,v){pokaz(v===b?e:na(v));if(v===b&&f==='w'&&!t)el.querySelector('b').textContent='–'},save,
      tap(_,px){const q=el.getBoundingClientRect(),d=px<q.left+q.width/2?-1:1,s=f!=='w'&&f!=='s'&&b+d>=30?5:st,v=f==='w'&&!t?b:Math.round((b+d*s)*100)/100;if(v>=this.min&&v<=this.max)save(_,v)}}}},
  zk:{u:'',min:0,max:5000,st:(v,el)=>zkX(el).j.st,val:el=>iloscL(zkX(el)),name:el=>krotko(zkX(el).name),side:(el,v)=>v?(zkX(el).j.u==='g'||zkX(el).j.u==='kg'?'':'ok. '+gf(v*zkX(el).j.g)+' g'):'nie kupuję',
    save(el,v){const x=zkX(el),o={n:x.n,b:x.b};x.n=v;if(x.ok&&S.bought[x.id]&&v>0){S.bought[x.id].q=r(v*x.j.g);S.bought[x.id].u=Date.now()}persist();if(v)return;if(x.ok)odhacz(x,0);persist();zakShow();render();toast('Bez: '+krotko(x.name),()=>{x.n=o.n;persist();zakShow();render()})}},
  zkd:{u:'dni',min:1,max:14,st:()=>1,val:()=>glowa().dni,name:()=>'Zakupy na',live(el,v){for(const e of document.querySelectorAll('#sheet pas-n[data-k=zk]')){const x=zkX(e);if(x&&x.n==null&&!x.ok)e.querySelector('b').textContent=zkL(ile(x,v))}},save(el,v){glowa().dni=v;persist();zakShow();render()}},
  st:{of(el){const x=stX(sT.o);return{jed:v=>jedS(x.u,v),u:'',min:0,max:50,st:()=>x.st,val:()=>ileNa(sT.k,sT.t,x),name:()=>x.k,side:(_,v)=>r(x.kcal*x.g*v/100)+' kcal',live(_,v){el.querySelector('i').textContent=jedS(x.u,v)},
    save(_,v){stUst(x,v);stOdsw(x)}}}},
  min:{u:'min',min:5,max:600,st:()=>5,val:el=>+el.querySelector('b').textContent,name:()=>'Czas',save(el,v){cmin=v;render()},tap(el,x,y){if(fresh(el))return;A.cardio({n:(cHabit()||{}).name});gone(x,y)}} // stuknięcie w minuty: cały arkusz, z dystansem
});
TR.bokInit(id=>{gone();A.trSel({id})});
klockiInit({
  miejsce(a,b){const x=S.routines[plId()];if(!x)return;const[e]=x.ex.splice(a,1);x.ex.splice(b,0,e);klI=null;klZap(x)},
  plan(i,id){const x=S.routines[plId()],y=S.routines[id];if(!x||!y)return;const e=x.ex[i];if(y.ex.some(z=>same(z.name,e.name)))return toast(label(e.name)+' już jest w „'+y.name+'”');
    const t=klCofnij(label(e.name)+' przeniesione do „'+y.name+'”',[x.id,y.id]);x.ex.splice(i,1);y.ex.push(e);put('routines',y.id);klI=null;klZap(x);t()}});
/* „Większy tekst” (Ustawienia iPhone'a, Ekran albo Dostępność): czcionka systemowa rośnie razem z tym ustawieniem (zwykła treść ma 17 px), a strona nie,
   więc mierzymy ją i powiększamy swoje teksty o tyle samo, do 135%. Zwykły rozmiar i inne telefony: nic się nie zmienia. */
function tekst(){let k=1;try{if(navigator.maxTouchPoints&&CSS.supports('font','-apple-system-body')){const e=document.createElement('i');e.id='sysf';e.style.cssText='font:-apple-system-body;-webkit-text-size-adjust:100%;position:absolute;visibility:hidden';document.body.append(e);k=Math.min(1.35,parseFloat(getComputedStyle(e).fontSize)/17||1);e.remove()}}catch(_){}
  const d=document.documentElement,on=k>1.04;d.classList.toggle('duzy',on);on?d.style.setProperty('--tx',r(k*100)+'%'):d.style.removeProperty('--tx')}
przesInit({ // produkt na liście dnia jak mail: w lewo usuń, w prawo podwój
  l:{html:IC.x+'Usuń',out:1,go(id,x,y){const i=itm(id);if(i)delI(i);gone(x,y)}},
  r:{html:'<b>×2</b>Podwój',go(id,x,y){const i=itm(id);if(!i)return;x2(i);gone(x,y);const e=[...document.querySelectorAll('#v prz-n')].find(e=>e.dataset.id===id),b=e&&e.querySelector('.gr');if(b)b.classList.add('nowe')}}
});
tekst();await storeReady;booted=1;closeStale();tab=active()||trainOnly()?'trening':'dieta';render();loadPromo();if(!podStart()&&!lsGet('fit.zdr')&&!active())(isNew()?A.ob():A.zdr());if(restEnd>Date.now()&&active())wake(true); // aplikacja otwarta w trakcie przerwy
if(prevV!==VER){lsSet('fit.ver',VER);if(S.savedAt&&!$('#toast').classList.contains('on'))toast('Masz teraz Szlif '+VER+'. Wpisy są na miejscu.')}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tekst();loadPromo()}});
upStart();
if('serviceWorker' in navigator&&(location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))navigator.serviceWorker.register('sw.js').catch(()=>{});
