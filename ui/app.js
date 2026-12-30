/* Ekrany, arkusze, akcje (A) i start aplikacji. Rdzeń (liczenie, baza, trening) jest w core/, zapis danych w platform/store.js.
   Wersje w adresach importów (?v=) muszą być takie same jak VER: zmienia je tools/wersja.js. */
import {ago,badNum,d1,dlabel,dshort,e1,mmss,monday,nb,num,nz,pd,pl,r,r1,same,shift,today,uid} from '../core/util.js?v=1.58.0';
import {MEALS,S,active,adopt,blank,day,fixS,kolej,lastSet,setS,tot,wsorted} from '../core/state.js?v=1.58.0';
import {BASE,DBV,FORMATS,OFF_FIELDS,favId,favList,favOn,foodAlts,gkey,grp,grpd,isFav,jak,names,offFood,prepFor,prepLine,recents,short,unitsOf} from '../core/foods.js?v=1.58.0';
import {naRaz,regula,typG} from '../core/miary.js?v=1.58.0';
import {dopelnij,zgadnij} from '../core/zgadnij.js?v=1.58.0';
import {BAR,BWX,CARDIO,EXLIB,LOADED,MAIN,NOBAR,PACKS,WD,WDL,WHY,sekT,whyT,zPlanu,alts,best,bigStep,cHabit,cardios,cdist,exNote,exReps,goalTxt,hitT,holdOn,jp,kg,lastSets,ld,mkEx,nextPlan,nextT,noKg,oddW,packD,plan12,range,regular,restFor,sedzR,routineEx,sessions,stepFor,tg,tgo,tgs,tgso,trainOnly,warm,cel,kdOf,week1,work} from '../core/trening.js?v=1.58.0';
import {cofnijNauke,ucz} from '../core/nauka.js?v=1.58.0';
import {pierwszy} from '../core/pierwszy.js?v=1.58.0';
import {DRUGI,INNY,naDrugi,wJezyku} from '../core/jezyk.js?v=1.58.0';
import {ileNie,nieOd,odetnij,sily,wznow,zNie} from '../core/niezrobione.js?v=1.58.0';
import {naReke} from '../core/rece.js?v=1.58.0';
import {PARTIE,kod as exKod,partie} from '../core/miesnie.js?v=1.58.0';
import {szukajCw} from '../core/szukaj-cw.js?v=1.58.0';
import * as PAR from './partie.js?v=1.58.0';
import * as SS from '../core/superseria.js?v=1.58.0';
import * as RU from './ruch.js?v=1.58.0';
import {arkInit} from './ruch-arkusz.js?v=1.58.0';
import {NOTE,SRWZ,TXT,WIEK,WZOD,bandOf,bandPocz,dayNo,fromProf,plan,powod,review,wiekOf,zTygodnia,zwyczaj} from '../core/cele.js?v=1.58.0';
import {kid,kupLista,kupione,termin} from '../core/kupione.js?v=1.58.0';
import {SEK,bialko,glowa,ilTxt,ile,iloscL,jedn,jm,lista,listaTxt,nietknieta,odhacz,pozycjeL,sekcja,wszystkieL} from '../core/zakupy.js?v=1.58.0';
import {STOLY,dokladka,ileNa,jedS,poTrochu,potrawy,prawda,slowoStol,stan,swieto,ustaw,zaleglyStol} from '../core/stol.js?v=1.58.0';
import {piec,piecUcz,pieczone} from '../core/piec.js?v=1.58.0';
import {miaraZ,uczMiary} from '../core/moje-miary.js?v=1.58.0';
import {dopisz,naStale,naucz as uczTl} from '../core/tluszcz.js?v=1.58.0';
import {dodaj as doKawy,naucz as uczKawy,zmien as kawaZm} from '../core/napoje.js?v=1.58.0';
import {label,prosto,setTxt} from '../core/plyty.js?v=1.58.0';
import {jestPodaj,rozbierz,slad,spakuj} from '../core/podaj.js?v=1.58.0';
import * as PLY from './albumy.js?v=1.58.0';
import * as TR from './trening.js?v=1.58.0';
import {klockiInit,zakres as klZ,zmien} from './klocki.js?v=1.58.0';
import {drgIn,pas,pasInit,pasN,swoja} from './pas.js?v=1.58.0';
import {srednio,zwykle} from '../core/typowe.js?v=1.58.0';
import {calyDzien,karta,kartaInit,nastepnyPosilek,poprawki,popraw,wpiszProp,zestaw} from './karta.js?v=1.58.0';
import {gdzieS,koniec as stoK,pasek as stoP,reczne,rusz as stoR,startB,stoperInit,trzyma as stoT,zgas as stoX} from './stoper.js?v=1.58.0';
import {pokazPrzes,przes,przesInit} from './przesun.js?v=1.58.0';
import {polacz,toKopia} from '../core/kopia.js?v=1.58.0';
import {NATIVE,beforeUpdate,del,flushNow,loadLocal,lsGet,lsSet,persist,put,startStore,store,wipeAll} from '../platform/store.js?v=1.58.0';
/* Rzadkie części wczytują się po stuknięciu, które ich potrzebuje, a nazwy stąd dostają wartość dopiero wtedy. Dzięki temu przy otwarciu jest o połowę mniej kodu.
   Kto sięga po taką nazwę w nowym miejscu, zaczyna od rozum().then(…), aparat(), histor() albo zKes(…). Bez internetu działa tak samo: wszystkie pliki trzyma sw.js. */
const taSama=m=>{if(m.VER!==VER)throw Error('część z wersji '+m.VER);return m}; // na serwerze może już leżeć nowsza: dwóch wersji nie wolno mieszać, bo każda miałaby własne dane
const potem=(plik,wez)=>{let p=null;const ja=()=>{if(p)return p;const wolno=setTimeout(()=>toast('Wolna sieć, jeszcze wczytuję'),4000);return p=plik().then(m=>wez(taSama(m))).finally(()=>clearTimeout(wolno)).catch(e=>{p=null;if(up.v)toast('Jest nowa wersja. Odśwież i spróbuj jeszcze raz',upGo,'Odśwież');else toast('Nie wczytała się część Szlifu. Sprawdź internet',()=>ja().then(()=>$('#fl')?flist():toast('Już jest, stuknij jeszcze raz'),()=>{}),'Spróbuj ponownie');throw e})};return ja};
let DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane,zMenu,mowa,powtorki,sklad,poprawkaZ,bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe,przepis,jedna,oczysc,rozdaj,zJaj,ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto,czastki,naPotem,bezGadki,gadka,notka,slysze,niePokarm,rzadka,zwykle1,planZ,baza,robota,gotowe,wTle,slowoZ,szukaj,TZ;
let ROZ=0;const rozum=potem(()=>import('./rozumie.js?v=1.58.0'),m=>{({DANIE,dniZ,dzienZ,jednaSzt,kandydaci,nazwySieci,nicZj,posilek,przymiotnik,stem,wDaniu,alty,zamiastListy,zdanie,znane,zMenu,mowa,powtorki,sklad,poprawkaZ,bezNazwy,garnek,resztki,nazwaGarnka,resztkiZ,potoczne,saNotatki,surowe,przepis,jedna,oczysc,rozdaj,zJaj,ROZN,ROZW,ALE,odejmij,zamienNa,prosciej,jakTamto,czastki,naPotem,bezGadki,gadka,notka,slysze,niePokarm,rzadka,zwykle1,planZ,baza,robota,gotowe,wTle,slowoZ,szukaj,TZ}=m);const D0=dzienZ;dzienZ=(t,p)=>{const D=D0(t,p);return D&&S.settings.ds===0?D.map(d=>d.m===4?{...d,m:3}:d):D};ROZ=1}); // wpisane i podyktowane zdania; ROZ: już są. Kto wyłączył drugie śniadanie, ma je w przekąskach
let dataZakupow,dodajKupione,pozycje,sprawdz,zrzut,MB,czytajZdjecie,kawalki,przygotuj,wPamieci,etykieta,gdzie,kadr,naTekst,wybierz,zTekstu,zapisz,OKO;
const aparat=potem(()=>import('./aparat.js?v=1.58.0'),m=>{({dataZakupow,dodajKupione,pozycje,sprawdz,zrzut,MB,czytajZdjecie,kawalki,przygotuj,wPamieci,etykieta,gdzie,kadr,naTekst,wybierz,zTekstu,zapisz,OKO}=m)});
let ZlyPlik,czytaj,nazwy,okres,plany,zakres,zbuduj;
const kodQr=potem(()=>import('../core/qr.js?v=1.58.0'),m=>m.qr); // rysowanie kodu do „Podaj”
const histor=potem(()=>import('../core/historia.js?v=1.58.0'),m=>{({ZlyPlik,czytaj,nazwy,okres,plany,zakres,zbuduj}=m)});
let wykW,tydzHtml,dlaczego;const liczby=potem(()=>import('./liczby.js?v=1.58.0'),m=>{({wykW,tydzHtml,dlaczego}=m)}); // wykres wagi, „Tydzień”, siła a jedzenie
let GRUPY,NOWE,nowsze;const nowosci=potem(()=>import('../core/nowosci.js?v=1.58.0'),m=>{({GRUPY,NOWE,nowsze}=m)}); // „Co nowego”: po aktualizacji i na życzenie
let zegar,stos;const zegM=potem(()=>import('./ruch-zegar.js?v=1.58.0'),m=>{({zegar}=m)}),stosM=potem(()=>import('./ruch-stos.js?v=1.58.0'),m=>{({stos}=m)}); // przerwa na cały ekran i krążki po treningu
const ruchP=()=>setTimeout(()=>{for(const f of['zegar','stos'])import(`./ruch-${f}.js?v=1.58.0`).catch(()=>{})},900); // w tle po odhaczonej serii, żeby zegar i krążki ruszyły od razu
const stosH=(id,vol)=>`<div class="stos" data-id="${id}"><canvas aria-hidden="true"></canvas><p><b>${r(vol).toLocaleString('pl')}</b><span>kg razem</span></p></div>`;
let sladOtw,sladyInit,bezSladow,saSlady;const sladow=potem(()=>import('./slady.js?v=1.58.0'),m=>{({otworz:sladOtw,sladyInit,bezSladow,saSlady}=m);Object.assign(A,m.akcje);sladStart()}); // „Dzień z telefonu”
let PT=null;const popr=potem(()=>import('./popraw-trening.js?v=1.58.0'),m=>{PT=m}),zPT=f=>PT?f():void popr().then(f,()=>{}); // „Popraw serie” i „Wróć do treningu”
let jak3;const opisy=potem(()=>import('../core/jak-cwiczenie.js?v=1.58.0'),m=>{jak3=m.jak});
let kes,kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ;
let KES=0,kesP=null;const kesy=()=>kesP||(kesP=Promise.all([import('../core/kesy.js?v=1.58.0'),import('./kesy.js?v=1.58.0')]).then(([a,m])=>{taSama(a);taSama(m);kes=a.kes;({kesAudio,kesD,kesG,kesHtml,kesInit,kesStart,kesT,kesZ}=m);kesInit();KES=1}).catch(()=>{kesP=null})),zKes=f=>KES?f():void kesy().then(f); // „Zjedz palcem”: gdy się nie wczyta, porcja działa bez rysunku
addEventListener('pointerdown',e=>{if(!KES&&e.target.closest&&e.target.closest('pas-n[data-k=g],[data-a=editItem],[data-a=pick]'))kesy()},{passive:true,capture:true}); // rysunek rusza już przy dotknięciu produktu, więc na ogół jest, zanim palec się podniesie
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const IC={cam:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h4L9 5h6l1.5 2.5h4v11.5h-17z"/><circle cx="12" cy="13" r="3.6"/></svg>',mik:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3M20 14v2M14 20h2M19 19h1v1"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z" fill="currentColor"/></svg>',cal:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 11h16M8 3v4M16 3v4"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',l:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',r:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.6"/><path d="M10.0 5.3L10.2 2.6L13.8 2.6L14.0 5.3L15.3 5.8L17.4 4.1L19.9 6.6L18.2 8.7L18.7 10.0L21.4 10.2L21.4 13.8L18.7 14.0L18.2 15.3L19.9 17.4L17.4 19.9L15.3 18.2L14.0 18.7L13.8 21.4L10.2 21.4L10.0 18.7L8.7 18.2L6.6 19.9L4.1 17.4L5.8 15.3L5.3 14.0L2.6 13.8L2.6 10.2L5.3 10.0L5.8 8.7L4.1 6.6L6.6 4.1L8.7 5.8z"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',ok2:'<svg viewBox="0 0 24 24"><path d="M2 13l4 4 8.5-9M11 16l1.2 1L22 7.5"/></svg>',food:'<svg viewBox="0 0 24 24"><path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 2-3 5-3 8h3zm0 8v10"/></svg>',gym:'<svg viewBox="0 0 24 24"><path d="M3 12h18M6 7v10M18 7v10M3 9.5v5M21 9.5v5"/></svg>',chart:'<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16M8 15l4-5 3 3 4-6"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',mi:'<svg viewBox="0 0 24 24"><path d="M5 12h14"/></svg>',star:'<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',st:'<svg class="st" viewBox="0 0 24 24" role="img" aria-label="Ulubiony"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17.1l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z"/></svg>',up:'<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',sh:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5M5 12v9h14v-9"/></svg>',go:'<svg class="go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',dots:'<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/></svg>'};

/* ---------- stan i zapis ----------
   Cały stan to jeden obiekt S. Po każdej zmianie zapisuje się od razu w dwóch miejscach
   pamięci urządzenia: localStorage (klucz fit.v1) i IndexedDB (baza fit). Przy starcie
   wygrywa nowsza kopia. Kształt danych: days[data]={items:[],weight}, foods, routines, workouts. */
const VER='1.58.0';if(globalThis.szlif)throw Error('stoi już inna wersja');globalThis.szlif=VER; // index.html
// zastrzeżenie zdrowotne: jedno zdanie na powitaniu (ZDRK), pełne na stałe w Ustawieniach (ZDR). Bez osobnego okna i „Rozumiem”: żaden przepis go nie wymaga.
// fit.zdr w localStorage, poza kopią: powitanie już było
const ZDRK='Szlif to dziennik, nie porada medyczna. Przy chorobie, ciąży albo urazie najpierw zapytaj lekarza.';
const ZDR=['Aplikacja pomaga zapisywać jedzenie i treningi. Nie jest poradą medyczną ani dietetyczną i nie zastąpi lekarza, dietetyka ani trenera.',
  'Przed zmianą diety albo rozpoczęciem treningu skonsultuj się z lekarzem, zwłaszcza przy chorobach, w ciąży i po urazach.',
  'Kalorie i makro są orientacyjne, a cele treningowe to wyliczenia z Twojej historii. Gdy coś boli, przerwij ćwiczenie.'];
const KLOW='Poniżej 1200 kcal dziennie ustal dietę z lekarzem albo dietetykiem.';
// dane wydawcy do uzupełnienia przed wydaniem (na końcu, razem z regulaminem); te same pola są w polityka.html. Dopóki nie ma adresu, w Ustawieniach nie ma wiersza „Kontakt”
const INFO={wydawca:'[WYDAWCA]',email:'[E-MAIL]'};
// teksty licencji dołączonych części, pokazywane w Ustawieniach
const LICS=[['barcode-detector, MIT','vendor/LICENSE-barcode-detector.txt'],['zxing-wasm, MIT','vendor/LICENSE-zxing-wasm.txt'],['ZXing-C++, Apache 2.0','vendor/LICENSE-zxing-cpp.txt'],
  ['onnxruntime-web, MIT','vendor/paragon/LICENSE-onnxruntime.txt'],['PaddleOCR (modele), Apache 2.0','vendor/paragon/LICENSE-modele.txt'],['TinyCLIP (model), MIT','vendor/oko/LICENSE.txt'],['MediaPipe Pose, Apache 2.0','vendor/poza/LICENSE.txt'],
  ['Anton, SIL OFL 1.1','fonts/OFL-Anton.txt'],['Barlow, SIL OFL 1.1','fonts/OFL-Barlow.txt'],['Barlow Condensed, SIL OFL 1.1','fonts/OFL-Barlow-Condensed.txt']];
for(const k of['fit.ai','fit.promo'])try{localStorage.removeItem(k)}catch(e){} // klucz API i ceny z gazetek z wersji do 1.47.0: tych funkcji już nie ma
loadLocal(); // stan z localStorage od razu; IndexedDB i plik (aplikacja natywna) dochodzą w startStore
let warned=0;
function warn(){if(warned++)return;setTimeout(()=>toast('Telefon nie zapisuje wpisów. Zrób ich kopię, zanim zamkniesz Szlif',()=>A.backup(),'Zrób kopię'),0)}
function softRender(){const a=document.activeElement;if(!$('#shade').classList.contains('on')&&!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)))render()}
let booted=0;const prevV=lsGet('fit.verpl')||lsGet('fit.ver'); // numer z poprzedniego uruchomienia. Angielska kopia ma swój w fit.ver: przy wspólnym każda zmiana języka wyglądałaby jak aktualizacja i wypychała prawdziwe kopie „przed aktualizacją”
const storeReady=startStore({warn,adopted:()=>{if(booted){if($('#sheet .zpw')&&!isNew())close();softRender()}},prev:prevV===VER?null:prevV||''}); // w aplikacji natywnej plik jest czytany przed pierwszym rysowaniem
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
  odetnij(w);restEnd=0;lsSet('fit.rest',0);
  if(!w.ex.length){del('workouts',w.id);return toast('Usunięty pusty trening '+w.name+' z '+dshort(w.date),back)}
  w.end=la?la+12e4:w.start+Math.min(Date.now()-w.start,36e5);put('workouts',w.id);
  toast('Zapisany niezakończony trening '+w.name+(la?', ostatnia seria '+ago(la):' z '+dshort(w.date)),back)}
/* Komunikat zasłania to, co pod nim, więc łapie dotyk na całej szerokości: stuknięcie w napis albo ruch palcem tylko go chowa. Gaśnie ćwierć sekundy (klasa ga)
   i tyle jeszcze trzyma dotyk, więc spóźnione albo podwójne stuknięcie nie trafia w rzecz, która była pod spodem. Palec na przycisku zatrzymuje znikanie. */
let tT;const tZa=ms=>{clearTimeout(tT);$('#toast').classList.remove('ga');tT=setTimeout(tKon,ms)},tKon=()=>{clearTimeout(tT);$('#toast').classList.add('ga');tT=setTimeout(()=>$('#toast').classList.remove('on','ga'),250)};
function toast(msg,undo,co){const t=$('#toast'),b=t.querySelector('button');t.classList.remove('pie');if($('#toastp'))$('#toastp').remove();t.querySelector('span').textContent=msg;b.hidden=!undo;b.textContent=co||'Cofnij';b.onclick=e=>{if(e.detail&&fresh(b))return;undo();t.classList.remove('on')};b.onpointerdown=()=>tZa(2000);t.classList.add('on');tZa(co?9000:undo?6000:Math.max(2600,msg.length*65))}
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
    kb=()=>{const a=pole(),h=a?Math.round(ch()-vv.height):0; // bez pola nie ma czego mierzyć, a pomiar zmusza przeglądarkę do układania strony w środku stuknięcia
      bo.classList.toggle('pis',!!a&&(ram||h>60||performance.now()<plan));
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
const LIM={kg:999,r:600,g:5000,k100:950,kcal:10000,mac:1000,sets:30,min:600};
const unbad=()=>document.querySelectorAll('[aria-invalid]').forEach(x=>x.removeAttribute('aria-invalid'));
function wrong(l){const x=l.find(([el,,max,v])=>el&&badNum(v??el.value,max));if(!x)return false;
  x[0].setAttribute('aria-invalid','true');x[0].scrollIntoView({block:'center',behavior:calm()});toast(`Popraw liczbę: ${x[1]} od 0 do ${x[2]}`);return true}
const goalBad=()=>wrong([[$('#sk'),'kalorie',LIM.kcal],[$('#sp'),'białko',LIM.mac]]);
const setBad=(ei,si)=>wrong(['w','r'].map(f=>[document.querySelector(`input[data-f="${f}"][data-e="${ei}"][data-s="${si}"]`),f==='w'?'ciężar':'powtórzenia',f==='w'?LIM.kg:LIM.r]));
// Drugie szybkie stuknięcie w to samo miejsce nic nie robi, jeśli pod palcem jest już co innego: arkusz się zamknął, karta zniknęła, lista narysowała się od nowa.
// Ten sam przycisk (plus i minus, „+ seria”, strzałki dni) działa za każdym razem, choć po narysowaniu od nowa jest innym elementem, dlatego porównuje się data-*.
// gone: drugie stuknięcie ma nie działać, nawet gdy data-* są takie same: wiersze listy mają numery, a ptaszek serii i gwiazdka by się odznaczyły. fresh: liczba do przesuwania (pas-n) albo „Cofnij”, które właśnie wjechały pod palec. performance.now, bo zegar telefonu może się przestawić.
const shut={t:-1e3,p:-1e3,x:0,y:0,k:''},gone=(x=shut.x,y=shut.y)=>Object.assign(shut,{t:performance.now(),p:performance.now(),x,y,k:null});
let dot=0;document.addEventListener('touchstart',e=>{dot=e.timeStamp},{capture:true,passive:true}); // kiedy palec naprawdę dotknął: klik na zajętej stronie przychodzi później, a dotyk ma swoją godzinę (symulator iPhone'a, 29 gru)
/* Ptaszek zaraz po ptaszku: odstęp liczony między dotknięciami palca, nie od końca rysowania. Pierwszy ptaszek po włączeniu telefonu uruchamia dźwięk i trwa nawet pół sekundy, a wtedy następna seria, odhaczona po 0,8 s, ginęła.
   Dotknięcie, zanim ekran się zmienił albo do 0,2 s potem, to dalej drugie stuknięcie w to samo: palec nie mógł jeszcze zobaczyć następnej serii. */
const zaSzybko=(el,n,p)=>shut.tk&&el&&el.closest('.set.nx')?p-shut.p<450||p-shut.t<200:n-shut.t<dwaR(el)||p-shut.p<300;
const dwaR=el=>!el?300:el.closest('.dz .pls,.dk [data-a=start]')?600:el.closest('.set.nx')?450:300; // na pulpicie Diety i na pulpicie treningu w miejsce zapisanej rzeczy wjeżdża następna, z takim samym ptaszkiem pod palcem: drugie stuknięcie czeka dłużej. „Start” stoi pod wierszami arkuszy, więc wolniejsze drugie stuknięcie zaczynało trening. Serie odhaczane jedna po drugiej co pół sekundy mają wejść wszystkie
const fresh=(el,m=20)=>{const q=el.getBoundingClientRect();return performance.now()-shut.t<dwaR(el)&&shut.x>q.left-m&&shut.x<q.right+m&&shut.y>q.top-m&&shut.y<q.bottom+m}; // m: tyle px obok też się liczy, bo palec nie trafia dwa razy w ten sam punkt
const close=()=>{if($('#shade').classList.contains('on'))gone();stopScan();PLY.stop();swapItem=null;parItem=null;ety=null;oko=null;$('#shade').classList.remove('on');$('#v').inert=false;$('#sheet').innerHTML='';$('#sheet').className='';kbSpr()}; // inert: strzałka nad klawiaturą nie wejdzie w pole serii schowane pod arkuszem

/* ---------- widoki ---------- */
// Stuknięcie daty otwiera Kalendarz; w innym dniu obok stoi „Dziś”.
function head(){const d=cur===today();return`<div class="band di"><div class="bar"><h1><button data-a="kal">${esc(dlabel(cur))}<small>${dshort(cur)}${IC.cal}</small></button></h1>${d?'':'<button class="plw" data-a="today">Dziś</button>'}${zeb()}</div>`}
const gf=g=>String(g<10?r1(g):r(g)).replace('.',','),gst=g=>g<=20?1:g<=60?5:10, // krok gramów: orzechy i oliwa drobniej, mięso i ryż po 10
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
  toast('Usunięto: '+nm+(g.length>1?` (${g.length} szt.)`:''),()=>{g.forEach((i,j)=>d.items.splice(pos[j],0,i));put('days',d.id);render()})}
function x2(i){const d=day(cur,1),g=grpOf(i),n=g.length,nm=short(i.name); // dwa razy tyle: gramy, przy kilku sztukach sztuki, a przy wpisie bez gramów same kalorie i makro
  if(n>1){if(2*n>50)return toast('Najwięcej 50 sztuk');const c=g.map(x=>({...x,id:uid()}));d.items.splice(d.items.indexOf(g[n-1])+1,0,...c);put('days',d.id);render();
    return toast(`${nm}: ${n} → ${2*n} szt.`,()=>{d.items=d.items.filter(x=>!c.includes(x));put('days',d.id);render()})}
  if(i.g>0){if(2*i.g>LIM.g)return toast(`Najwięcej ${LIM.g} g`);const a=gf(i.g),u=setG(i,2*i.g,2);return toast(`${nm}: ${a} → ${gf(i.g)} g`,u)}
  const o={...i};for(const x of['kcal','p','f','c'])i[x]=2*(o[x]||0);put('days',d.id);render();toast(`${nm}: ${r(o.kcal)} → ${r(i.kcal)} kcal`,()=>{Object.assign(i,o);put('days',d.id);render()})}
/* Pulpit Diety (grudzień 2026): na dole stoi jedna rzecz do zrobienia teraz, a pod nią wybór: waga i cztery posiłki, zawsze w tej samej kolejności i pod swoimi nazwami.
   Przed nimi najwyżej jedna rzecz ponadto (kolejka: dodatek). Nowa funkcja nie dostaje własnego miejsca na ekranie, tylko staje w tej kolejce. Budżetu pilnuje tests/budzet.js. */
let dkS=null,dkI=0; // dkS: wybrana zakładka pulpitu (null: wybiera aplikacja, '': pasek zwinięty, zostają same zakładki). dkI: liczba produktów w tym posiłku, gdy ją wybrano, bo po dopisaniu wybór znów należy do aplikacji
let zaC=-1e3,zaK='';const dwaZ=k=>{const n=performance.now(),z=n-zaC<400&&zaK===k;if(!z){zaC=n;zaK=k}return z}; // szybkie podwójne stuknięcie zakładki (tu i w Treningu) to jedno stuknięcie, inaczej pasek zwinąłby się i od razu rozwinął
const DKP=['Śniadanie','Obiad','Kolacja','Przekąska','Drugie śniadanie'],ileM=m=>day(cur).items.filter(i=>i.meal===m).length;
const wagi=()=>Object.keys(S.days).filter(k=>S.days[k].weight).sort(),nieWazy=()=>!wagi().length&&Object.keys(S.days).filter(k=>S.days[k].items.length).length>6,wazyS=()=>{const t=today();return wagi().filter(k=>k<t&&k>=shift(t,-7)).length>=3}; // waży się regularnie: rano waga jest pierwsza. nieWazy: tydzień wpisów i ani jednej wagi, więc nie zaczepiamy (wagę zapisze w Kalendarzu)
const wDz=()=>cur<today()?cur:today(),wRef=()=>{const k=Object.keys(S.days).filter(k=>k<=wDz()&&S.days[k].weight).sort().pop();return k?S.days[k].weight:lastW()}; // waga zapisuje się na dzień, który widać, a na przyszłym na dziś; wRef: ostatnia do tego dnia
const wagaP=()=>{const w=day(wDz()).weight;if(!w&&!lastW())return dkBtn('data-a="wagaA"','+ Waga');return`<div class="pls row qa it">${wagi().length>1?`<button class="inne" data-a="wagaA">${IC.chart}Wykres</button>`:''}${pas('wt',d1(w||wRef()),'kg')}${w?'':`<button class="btn" data-a="wSame">Zapisz ${d1(wRef())}\u00a0kg</button>`}</div>`}; // wykres po lewej, żeby palec na liczbie nie dojeżdżał do brzegu ekranu
/* Co można powiedzieć: jeden szary przykład w pustym polu. Po każdym zapisie następny pokazuje coś nowego (cały dzień, garnek dla rodziny, słabsza ostatnia seria, reszta planu), a po trzech zapisach nie ma żadnego.
   „Na przykład” zostaje: w ślepej próbie samo zdanie w cudzysłowie dawało mniej pewności, że nic tu jeszcze nie wpisano. Przykład musi się rozpoznać od razu i bez „sprawdź”, także u kogoś bez historii (tests/przyklady.js). „Reszta jak w planie” tylko wtedy, gdy plan na dziś ma już ciężary. */
const PRZ={q:[['dwa jajka i kawa z mlekiem','rosół i pierogi ruskie','dwie kanapki z szynką','banan i skyr','kanapka z serem i jabłko'],'rano dwa jajka, na obiad pierogi','kilo ziemniaków i schabowy na cztery osoby'],
  tzq:['ława 5 serii po 8, sto kilo','ława 5 serii po 8, sto kilo, ostatnia na 6','wczoraj przysiad 4 serie po 6, sto kilo']},PRZ_PLAN=['jak w planie, tylko ława ostatnia na 6','ława 5 serii po 8, sto kilo, reszta jak w planie'],
  przN=id=>+lsGet('fit.prz.'+id)||0,przDalej=id=>lsSet('fit.prz.'+id,String(przN(id)+1)),
  planOk=()=>PRZ_PLAN.find(t=>{const o=ROZ&&calo(()=>TZ.lista(TZ.nowy(t,trSel),t),null);return!!o&&o.L.length>1&&o.L.every(x=>x.sure&&!x.brak&&!x.brakR)}),
  przyk=id=>{const n=przN(id),p=PRZ[id][n],t=id==='q'&&!n?p[addMeal]:id==='tzq'&&n===2&&planOk()||p;return t?`Na przykład: „${t.replace(/ (z|i|na|po|5|4) /g,' $1\u00a0')}”`:' '};
const mowB=(m,x='')=>`<button class="ib mwb" data-a="mow" data-m="${m}"${x} aria-label="Powiedz, co było">${IC.mik}</button>`,mowP={t:'',at:0,n:0},ileW=()=>Object.values(S.days).reduce((a,d)=>a+(d.items?d.items.length:0),0); // mowP: podyktowane i niedodane czeka 10 minut, gdy arkusz zamknie się przypadkiem albo ktoś cofnie zapis; mówienie stoi pod prawym kciukiem przy każdym posiłku
const mowT=()=>`<button class="ib mwb" data-a="tzMow" aria-label="Powiedz zrobiony trening">${IC.mik}</button>`; // trening zrobiony bez telefonu, mówiony po powrocie: ui/zdanie-trening.js
const okoB=m=>`<label class="ib mwb" role="button" for="okf" data-a="okoS" data-m="${m}" aria-label="Zrób zdjęcie jedzenia">${IC.cam}</label>`; // samo pole (#okf) stoi w index.html, poza ekranem: gdyby ekran przerysował się przy otwartym aparacie, zdjęcie by przepadło
const posilekP=m=>`<div class="pls"><button class="btn${m===4?' dl':''}" data-a="add" data-m="${m}">+ ${DKP[m]}</button>${okoB(m)}${mowB(m)}</div>`; // propozycje posiłku stoją na górze listy, którą otwiera „+”
const propL=()=>oko||swapItem||parItem||$('#sheet.mow')||ileM(addMeal)?'':karta(cur,addMeal);
const dkBtn=(a,t,x='')=>`<div class="pls"><button class="btn${t.length>24&&t[0]!=='<'?' dl':''}" ${a}>${t}</button>${x}</div>`,dkX=(a,l)=>`<button class="ib" ${a} aria-label="${l}">${IC.x}</button>`;
function dodatek(np){const gotowe=np<0; // pierwsza z tych rzeczy, które dziś mają sens; reszta czeka, aż ta zniknie. Kopia dopiero, gdy posiłki są wpisane, a nowa lista zakupów od 14 albo po posiłkach
  const zs=!(swieto(cur)&&day(cur).stol)&&zaleglyStol(cur);
  if(zs)return{k:'stol',n:'Stół',c:()=>dkBtn(`data-a="stol" data-k="${zs.k}"`,`<span>Co było na talerzu?<small>${esc(zs.n)}</small></span>`,dkX(`data-a="stPom" data-k="${zs.k}"`,'Pomiń')+okoB(gotowe?3:np)+mowB(gotowe?3:np,' data-dz="1"'))}; // pytanie o wczorajszy stół stoi przed posiłkami, więc aparat i mikrofon na dzisiejsze jedzenie zostają obok
  const trwa=zkTrwa(),lista=()=>{const L=zkWid(),n=L.filter(x=>x.ok).length;return{k:'zak',n:'Zakupy',c:()=>dkBtn('data-a="zak"',`Lista zakupów${n?` · ${n} z ${L.length}`:''}`)}};
  if(trwa&&!gotowe)return lista(); // zaczęta stoi pierwsza do wieczora; jeden nieodhaczony wiersz chowałby inaczej kopię, basen i przegląd celu przez cały tydzień
  const ch=cHabit();if((gotowe||new Date().getHours()>=14)&&ch&&ch.ile>1&&ch.d===new Date().getDay()&&lsGet('fit.bas')!==today()&&!cardios().some(w=>w.date===today()))return{k:'basen',n:ch.name,c:()=>dkBtn(`data-a="cQuick" data-n="${esc(ch.name)}"`,`Zapisz: ${esc(ch.name)}, ${cmin||cPrev(ch.name)} min`,dkX('data-a="basX"','Pomiń'))}; // w dniu, w którym się go zwykle robi (od dwóch razy); rano nie zajmuje miejsca, a pominięty oddaje kolejkę zakupom
  if(gotowe&&kopiaT())return{k:'kopia',n:'Kopia',c:()=>dkBtn('data-a="backup"','Zapisz kopię wpisów',dkX('data-a="nagLater"','Później'))};
  if((gotowe||new Date().getHours()>=14)&&celStan().z)return{k:'cel',n:'Cel',c:()=>dkBtn('data-a="celP"',celPyt(celStan()))};
  if(gotowe&&revNow())return{k:'cel',n:'Cel',c:()=>dkBtn('data-a="kal"','Zobacz przegląd celu')};
  if(trwa)return lista();
  return(gotowe||new Date().getHours()>=14||dkS==='zak')&&zakCard()?{k:'zak',n:'Zakupy',c:()=>dkBtn('data-a="zak"','Ułóż listę zakupów')}:null}
function dietaP(){const dz=cur===today(),np=nastepnyPosilek(cur),D=dz&&dodatek(np),W=cur<=today()&&!nieWazy(),h=new Date().getHours();
  const Q=[...(D?[D]:[]),...(W?[{k:'waga',n:'Waga',i:wagi().length>1&&'Waga: wykres i zapis',c:wagaP}]:[]),...kolej(cur).map(m=>({k:'m'+m,n:m===4?'Drugie':MEALS[m],l:MEALS[m],c:()=>posilekP(m)})),...(dz&&S.settings.slad?[{k:'tel',n:'Telefon',c:()=>dkBtn('data-a="slady"','Wklej notatkę')}]:[])];
  if(/^m/.test(dkS||'')&&ileM(+dkS[1])>dkI)dkS=null;
  const p=D&&(D.k==='stol'||np<0)?D.k:W&&dz&&h<11&&!day(cur).weight&&wazyS()&&lsGet('fit.wagZ')!==today()?'waga':'m'+(np<0?3:np),x=dkS===''?null:Q.find(q=>q.k===dkS)||Q.find(q=>q.k===p); // kto zwinął dziś wagę, tego rano już nie zaczepia
  return`<div class="dk${x?'':' zw'}">${x?x.c():''}<div class="plb" role="group" aria-label="Co zapisać">${Q.map(q=>`<button data-a="dkSel" data-k="${q.k}" aria-pressed="${q===x}" aria-label="${q.i||esc(q.l||q.n)}">${q.i?IC.chart:''}${esc(q.n)}</button>`).join('')}</div></div>`}
function saveWt(v){if(dkS==='waga')dkS=null;const k=wDz(),d=day(k,1),o=d.weight;d.weight=v;put('days',k);render();toast((k===today()?'Waga na dziś: ':'Waga, '+dzienN(k).toLowerCase()+': ')+d1(v)+' kg',()=>{if(o)d.weight=o;else delete d.weight;put('days',k);render()})}
let cmin=0;const cPrev=n=>(cardios().filter(w=>w.name===n).sort((a,b)=>b.start-a.start)[0]||{min:45}).min;
const grpOf=i=>{const k=gkey(i),l=day(cur).items.filter(x=>gkey(x)===k);return l.includes(i)?l:[i]};
function rowItem(g){const i=g[0],n=g.length,t=tot(g);
  if(n===1&&i.g>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)}<b class="kc">${r(t.kcal)}</b></div>`; // gramy zmienia palec w bok (ui/pas.js), reszta wiersza otwiera porcję
  if(n===1&&i.kcal>0)return`<div class="row qa it"><button class="qx" data-a="editItem" data-id="${esc(i.id)}">${esc(i.name)}</button>${pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`;
  const row=`<button class="row" data-a="editItem" data-id="${esc(i.id)}"><div>${esc(i.name)}<small>${n>1?`<b class="nx">${n} ×</b> `:''}${i.g>0?r(i.g)+' g':''}</small></div>${n>4?`<span class="cnt">×${n}</span>`:''}<b>${r(t.kcal)}</b></button>`;
  return n>1?`<div class="stk">${row}${'<i aria-hidden="true"></i>'.repeat(Math.min(n,4)-1)}</div>`:row}
function vDieta(){
  const d=day(cur),t=tot(d.items),g=S.settings,hasK=g.kcal>0,C=2*Math.PI*56;
  // cel 0 = bez celu (nowa osoba bez profilu i bez własnego celu): w kole zjedzone kcal, obok białko bez liczby docelowej i „Ustaw cel kalorii”
  const bar=(n,l,v,goal)=>goal>0?`<div><div><span>${l}</span><span><b>${r(v)}</b> / ${goal} g</span></div><i><u style="width:${Math.min(100,v/goal*100)}%"></u></i></div>`:`<div><div><span>${l}</span><span><b>${r(v)}</b> g</span></div></div>`;
  // z celem (decyzja działu żywieniowego): kalorie jako pasmo (cel ± 5%, co najmniej ± 100 kcal), białko jako widełki
  // albo „co najmniej” przy własnym celu, tłuszcz i węglowodany małym drukiem; w kole: poniżej pasma ile brakuje do zapisanej liczby (jedna zasada, bo dół pasma myliła każda osoba w próbie), w pasmie „W celu”, wyżej ile ponad pasmo
  const cs=celStan(),[lo,hi]=hasK?(cs.band||g.band||bandOf(g.kcal)):[0,0],zone=!hasK?'':t.kcal<lo?'pod':t.kcal>hi?'nad':'w',prg=g.pr&&g.pr.length===2?g.pr:null,sw=swieto(cur),bez=zone==='nad'&&sw; // bez: w święto bez „ponad cel”, sama liczba
  const pbar=()=>{const top=prg?prg[0]:g.p;if(!(top>0))return bar('p','Białko',t.p,0);return`<div><div><span>Białko</span><span><b>${r(t.p)}</b> / ${prg?prg[0]+'–'+prg[1]:g.p} g</span></div><i><u style="width:${Math.min(100,t.p/top*100)}%"></u></i></div>`};
  const mac=hasK?`${pbar()}<p class="m2"><em>Tłuszcz <b>${r(t.f)}</b>${g.f>0?' / '+g.f:''} g</em> <em>Węgl. <b>${r(t.c)}</b>${g.c>0?' / '+g.c:''} g</em></p>`:`<button class="setg" data-a="setGoal">Ustaw cel kalorii</button>${bar('p','Białko',t.p,g.p)}`;
  const big=!hasK?`<b class="num">${r(t.kcal)}</b><span>kcal zjedzone</span>`:zone==='pod'?`<b class="num">${r(g.kcal-t.kcal)}</b><span>kcal do celu</span>`:bez?`<b class="ok${sw.r.length>8?' dl':sw.r.length>6?' sr':''}">${sw.r}</b><span>${r(t.kcal)} kcal</span>`:zone==='w'?`<b class="ok">W celu</b><span>${r(t.kcal)} kcal</span>`:`<b class="num">${r(t.kcal-hi)}</b><span>ponad cel</span>`;
  let h=head()+`<div class="sum"><button class="ring" data-a="setGoal"><svg viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="56" fill="none" stroke="#ffffff40" stroke-width="11"/>${hasK?`<circle cx="66" cy="66" r="56" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*(zone==='pod'?Math.min(1,t.kcal/g.kcal):1)} ${C}"/>`:''}</svg><div>${big}</div><span class="vh">${hasK?'Zmień cel kalorii':'Policz cel kalorii'}</span></button><div class="mac${hasK?'':' nog'}">${mac}</div></div>${(c=>c&&`<div class="naCz">${c}</div>`)(calyDzien(cur))}</div>`; // „Cały dzień jak wczoraj” tylko w pusty dzień, tuż nad pulpitem
  const pod=(cur===today()?wagaCard():'')+(cur===today()&&zaleglyStol(cur)?'':stolRow());h+=pod; // dzisiejsze święto albo karta po skoku wagi
  kolej(cur).forEach(mi=>{const m=MEALS[mi],it=d.items.filter(i=>i.meal===mi);if(!it.length)return; // pusty posiłek nie zajmuje miejsca: czeka na pulpicie
    h+=`<div class="sec"><div class="sh"><h2>${m}</h2><span>${r(tot(it).kcal)} kcal</span><button class="ib shp" data-a="add" data-m="${mi}" aria-label="Dopisz: ${m}">${IC.plus}</button></div><div class="card">`+grpd(it).map(g=>przes(esc(g[0].id),rowItem(g))).join('')+`</div>${poprawki(cur,mi)}</div>`});
  return`<div class="dz${d.items.length||pod?'':' pusty'}">${h}${zakLink()}${dietaP()}</div>`; // pusty: koło na cały ekran. Gdy coś pod nim stoi, góra jest mała jak przy wpisach, bo na iPhonie wiersz „Wigilia” chował się pod pulpitem
}
const kopiaT=()=>{const n=Object.values(S.days).filter(d=>d.items.length).length+Object.values(S.workouts).length;return!(n<5||Date.now()-(S.backupAt||0)<7*864e5||Date.now()<(S.nagAt||0))};
function nag(){
  if(!kopiaT())return'';
  return`<div class="sec"><div class="card nag">${S.backupAt?'Ostatnia kopia zapasowa ma ponad tydzień.':'Nie masz jeszcze kopii zapasowej.'}<div class="btns"><button class="btn sec2" data-a="nagLater">Później</button><button class="btn" data-a="backup">Zrób kopię</button></div></div></div>`;
}
function vTrening(){
  const a=active();if(a)return vWorkout(a);
  const nag1=trainOnly()?nag():''; // kto nie otwiera Diety, przypomnienie o kopii widzi tutaj
  return TR.gora(trSel,n=>cmin||cPrev(n),zeb(),klI,klC,mowT(),trZap,trZw)+nag1+TR.progres(PAR.partieB())+TR.historia();
}
let klI=null,klC=false; // rozwinięty klocek na plakacie; klC: rysowanie po zmianie klocka, krążki nie wjeżdżają od nowa
let trZap=null; // trening dopiero co powiedziany: stoi na plakacie, także gdy był za inny dzień
let trSel=null; // plan wybrany w pasku na dole Treningu; null: aplikacja sama pokazuje najbliższy
let trZw=null; // plan, przy którym pasek ze „Start” i mikrofonem jest zwinięty. Przy innym planie pasek stoi rozwinięty, także gdy aplikacja sama pokaże inny
let ctype='Basen',cday=0;
let wUndoFn=null;
function wsum(w,undo){ // podsumowanie zaraz po treningu: czas, serie, objętość, rekordy i co dalej
  const sets=w.ex.reduce((n,e)=>n+e.sets.length,0),vol=w.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0),min=Math.max(1,r((w.end-w.start)/60000)),bezC=w.end-w.start<6e4*3&&!lastSet(w); // wpisany po fakcie: czasu nie znamy
  const al=PLY.albumOf(w.id),prs=al?al.tracks.filter(t=>t.rec):w.ex.filter(e=>{const b=best(e.name,w.id),m=Math.max(0,...e.sets.filter(s=>!s.p&&num(s.w)>0).map(s=>e1(num(s.w),num(s.r))));return b>0&&m>b+.01});
  const wk=Object.values(S.workouts).filter(x=>x.end&&x.date>=monday()&&!x.kind).length,plan=Object.values(S.routines).filter(x=>x.d!=null).length,nx=nextPlan();wUndoFn=undo;
  const ts=w.ex.filter(e=>e.tr!=null&&e.sets.some(s=>!s.p)).map(e=>{const x=work(e);return{e,x,ok:!!x&&(e.why==='poprz'||hitT(x,e,ld(e.name)||0))&&!sily(w,e.name)}}),miss=ts.filter(t=>!t.ok);
  const zest=x=>[...new Set(x.ex.filter(e=>e.sets.length).map(e=>nz(e.name)))].sort().join('|'); // kg porównuje się tylko z treningiem z tych samych ćwiczeń
  const prev=wsorted().find(x=>x.end&&x.id!==w.id&&!x.imp&&!x.kind&&same(x.name,w.name)&&x.start<w.start),pv=prev&&zest(prev)===zest(w)&&prev.ex.reduce((n,e)=>n+e.sets.reduce((m,s)=>m+num(s.w)*num(s.r),0),0);
  const pr=pv>0&&vol>0&&!ileNie(w)?r((vol/pv-1)*100):0,cmp=Math.abs(pr)>4?` O ${Math.abs(pr)}% ${pr>0?'więcej':'mniej'} kg niż „${esc(w.name)}” ${dshort(prev.date)}.`:'';
  sheet('Trening zapisany',(vol>0?stosH(esc(w.id),vol):'')+`<div class="card"><div class="stat${bezC||vol>0?'':' s3'}">${bezC?'':`<div><b class="num">${min}</b><span>min</span></div>`}<div><b class="num">${sets}</b><span>${pl(sets,'seria','serie','serii').replace(/^\d+ /,'')}</span></div>${vol>0?'':'<div><b class="num">0</b><span>kg razem</span></div>'}</div><p class="cap">${wk?`Trening ${wk}${plan>=wk?' z '+plan:''} w tym tygodniu.`:''}${nx?' Następny: '+esc(nx)+'.':''}${cmp}${PAR.lezyT(w)}</p></div>`+restaT(w)+naukaT(w)+
    (ts.length?`<div class="card tr-ce" style="margin-top:10px"><div class="row"><div>Cele${miss.length?'':'<small>Następnym razem będą wyższe.</small>'}</div><b class="num" style="font-size:28px">${ts.length-miss.length}/${ts.length}</b></div>${miss.map(t=>`<div class="row"><div>${esc(t.e.name)}<small>cel ${tgo(t.e.name,{w:t.e.tw,r:t.e.tr,why:t.e.why})}, ${sily(w,t.e.name)?'zabrakło sił':'zrobione '+(t.x?tg(t.e.name,t.x.w,t.x.r):'nic')}</small></div></div>`).join('')}</div>`:'')+
    (prs.length?`${prs[1]?'<h3 class="fh" style="margin-top:20px">Nowe rekordy</h3><div class="card">':'<div class="card" style="margin-top:10px">'}${prs.map(e=>`<div class="row"><div>${prs[1]?esc(e.name):`Nowy rekord<small>${esc(e.name)}</small>`}</div>${e.top?`<b>${esc(setTxt(e.name,e.top.w,e.top.r))}</b>`:''}</div>`).join('')}</div>`:'')+
    (al?`<h3 class="fh" style="margin-top:20px">Płyta z tego treningu</h3>${PLY.big(al,1)}`:'')+
    `<button class="btn ghost wide" data-a="wUndo">Wróć do treningu</button><div class="sbar"><button class="btn wide" data-a="close">Gotowe</button></div>`);
  if(vol>0){const rk=new Set;for(const e of w.ex){const b=best(e.name,w.id),L=e.sets.filter(s=>!s.p&&num(s.w)>0),m=Math.max(0,...L.map(s=>e1(num(s.w),num(s.r))));if(b>0&&m>b+.01)rk.add(L.find(s=>e1(num(s.w),num(s.r))===m))}
    const L=w.ex.flatMap(e=>e.sets.map(s=>({w:num(s.w),r:num(s.r),rek:rk.has(s)})));stosM().then(()=>stos(w.id,L),()=>{})}
  if(miss.length)liczby().then(()=>{const e=$('#sheet .tr-ce'),z=e&&dlaczego(w);if(z)e.insertAdjacentHTML('beforeend',`<p class="cap tr-dl">${esc(z)}</p>`)},()=>{})}
/* „Reszta jak w planie”: po Zakończ serie nieodhaczone, ale z kompletem liczb, wchodzą jednym stuknięciem. Dostają s.p, więc są w historii i kalendarzu,
   a celu nie podnoszą i rekordu nie robią (core/trening.js, zasada 9). wCaly: trening sprzed zakończenia, z którego się je bierze. */
let wCaly=null;
const zPl=n=>`Dopisz ${pl(n,'serię','serie','serii')} jak w planie`,zPlC=L=>esc([...new Set(L.map(x=>x.e))].map(e=>label(e.name)).join(', '));
// Co Szlif zmienił sam po tym treningu (core/nauka.js): wiersz z wartością przed i po oraz Cofnij, po którym więcej tego nie ruszy
let wNau=null;
function naukaT(w){if(!wNau||wNau.id!==w.id||!wNau.L.length)return'';const P=wNau.L.filter(x=>x.co==='p'),K=wNau.L.filter(x=>x.co==='k'),b=k=>`<button class="btn ghost" data-a="nauX" data-k="${k}">Cofnij</button>`,l=x=>esc(label(x.n));
  return`<div class="card tr-dop">${P.length?`<div class="row"><div>Przerwa taka, jak robisz<small>${P.map(x=>`${l(x)} ${mmss(x.z)} → ${mmss(x.na)}`).join(', ')}</small></div>${b('p')}</div>`:''}${K.length?`<div class="row"><div>Skok ciężaru taki, jak robisz<small>${K.map(x=>`${l(x)} ${kg(x.z)} → ${kg(x.na)}\u00a0kg`).join(', ')}</small></div>${b('k')}</div>`:''}</div>`}
const zPlN=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.p).length,0);
const plW=w=>w.imp?null:(rutyny().find(x=>same(x.name,w.name))||{}).ex; // ćwiczenia planu, z którego był trening
const nieN=w=>esc([...new Set((w.nie||[]).map(e=>label(e.name)))].join(', '));
const nieSk=w=>'Następnym razem ten sam cel'+(w.nie.some(e=>{const g=range(exReps(e)),t=nextT(e.name,g.lo,g.hi);return t&&/lzej|jakost/.test(t.why)})?' albo lżej.':'.'); // co zmienia „Zabrakło sił”
function restaT(w){const n=zPlN(w),N=ileNie(w),L=n||!wCaly||wCaly.id!==w.id?[]:zPlanu(wCaly),zs=N&&w.nie.every(e=>e.zs);
  return(n?`<div class="card tr-dop"><div class="row"><div>Dopisane z planu: ${pl(n,'seria','serie','serii')}</div><button class="btn ghost" data-a="zPlanuX">Cofnij</button></div></div>`:'')+
    (N?`<div class="card tr-dop"><div class="row"><div>Nieodhaczone: ${pl(N,'seria','serie','serii')}<small>${nieN(w)}<br>${zs?nieSk(w):'Pominięte? Nic nie stukaj.'}</small></div></div><div class="chips tr-nie">${L.length&&!zs?`<button data-a="zPlanu" aria-label="${zPl(L.length)}">${N===1?'Zrobiona':L.length<N?'Zrobione '+L.length:'Zrobione'}</button>`:''}<button data-a="nieSil" data-id="${esc(w.id)}" aria-pressed="${!!zs}">Zabrakło sił</button><button data-a="editW" data-id="${esc(w.id)}">Wpisz liczby</button></div></div>`:'')}
/* Trening w toku: otwarte jest tylko bieżące ćwiczenie, a jego serie to jeden rząd kafelków. Pozostałe ćwiczenia mają po jednym wierszu.
   Odhacza się w jednym miejscu, na pulpicie (.set.nx), a „Zakończ” stoi pod listą. */
const serTx=TR.serTx;
/* Pierwszy ciężar na próbę (core/pierwszy.js): dopóki przy ćwiczeniu bez historii nie ma żadnych kilogramów, kafle i pole pokazują propozycję w przerywanej ramce.
   Do zapisu wchodzi dopiero z ptaszkiem, a pierwszy ruch kołem albo wpis zamienia ją w zwykłą liczbę. */
let prK='',prM={};const prop=e=>{const w=active();if(!w||e.tw!=null||!noKg(e.name,'')||e.sets.some(s=>!noKg(e.name,s.w)))return 0;
  const k=w.id+w.ex.reduce((n,x)=>n+x.sets.filter(s=>s.done).length,0);if(k!==prK){prK=k;prM={}}return prM[e.name+exReps(e)]??=lastSets(e.name,w.id)?0:pierwszy(e.name,exReps(e))};
const prBierz=(w,ei)=>{const e=w.ex[ei],q=prop(e);if(q)e.sets.forEach((s,j)=>{if(!s.done)setVal(w,ei,j,'w',kg(q))})};
const skP=(e,s)=>noKg(e.name,s.w)?prop(e)?kg(prop(e))+'\u00a0kg':'– kg':String(s.w??'').trim()===''?jp(e.name):(BWX.test(e.name)&&num(s.w)>0?'+':'')+cm(s.w)+'\u00a0kg',skA=(e,s,i)=>`Seria ${i+1}: ${num(s.w)>0?cm(s.w)+' kg × ':''}${s.r===''?'–':s.r}${s.done?', zrobiona':''}`;
const sk=(e,ei,si,on)=>{const s=e.sets[si];return`<button class="sk${s.done?' ok':''}${on?' on':''}${prop(e)?' pr':''}" data-a="setSel" data-e="${ei}" data-s="${si}"${on?' aria-current="true"':''} aria-label="${esc(skA(e,s,si))}"><small data-p="w">${esc(skP(e,s))}</small><b data-p="r">${esc(s.r)||'–'}</b>${s.done?IC.ok:''}</button>`};
const WHYX=new Set(['reczny','ciaza','trzymaj','nowy','lzej','jakost','powrot','znowu','zakres','przerwa','postoj','poprz','zprz','trudniej']); // powód celu tylko wtedy, gdy to nie jest zwykły krok w górę
const wuT=e=>warm(e.name,num((e.sets.find(s=>!s.done)||e.sets[0]||{}).w)||prop(e),e.sets.some(s=>s.done));
const ssKl=(ex,i)=>{const j=SS.para(ex,i);return j<0?'':j>i?' tr-s1':' tr-s2'}; // klamra przy parze
function exRow(e,ei,L){const d=e.sets.filter(s=>s.done),k=d.length>0&&d.length===e.sets.length,s=e.sets.find(s=>!s.done)||e.sets[0]||{w:'',r:''};
  return`<button class="exz${k?' ok':''}${ssKl(L,ei)}" data-a="exOtw" data-e="${ei}"><span><b>${esc(label(e.name))}</b><small>${e.ss&&SS.para(L,ei)>=0?'superseria · ':''}${k?serTx(e.name,d):d.length?`${d.length} z ${e.sets.length}`:pl(e.sets.length,'seria','serie','serii')}</small></span>${k?IC.ok:`<i>${noKg(e.name,s.w)||!num(s.r)?'':tgs(e.name,num(s.w),s.r)}</i>${IC.go}`}</button>`}
let osX=null; // ćwiczenie z rozwiniętym „Ostatnio”
/* Zrobione ćwiczenie po stuknięciu tylko się rozwija: kafle z wynikami i „Ostatnio”. Bieżąca seria na pulpicie zostaje ta sama, a poprawianie zaczyna dopiero stuknięcie kafla.
   Zwija je następna zapisana albo odznaczona seria (podK), wybranie innej serii i otwarcie innego ćwiczenia. */
let pod=null,podK=0;const zrS=w=>w.ex.reduce((n,e)=>n+e.sets.filter(s=>s.done).length,0);
const exPod=(w,e,ei)=>`<div class="ex pod"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, opcje"><span>${esc(e.name)}</span>${IC.dots}</button>${PAR.ostatnioH(e.name,w.id,naReke(e.name),osX===e.name)}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i)).join('')}<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="Jeszcze jedna seria">${IC.plus}</button></div><p class="whh">Zrobione. Żeby poprawić, stuknij serię.</p></div>`;
function exOn(w,e,ei,si,soft){const l=lastSets(e.name,w.id),wu=wuT(e),s=e.sets[si],bwx=BWX.test(e.name),at=`data-e="${ei}" data-s="${si}"`,kon=e.sets.every(s=>s.done),zero=soft&&!noKg(e.name,''),q=prop(e),nr=naReke(e.name),stoI=!!gdzieS(w); // zero: puste kg znaczy tu „bez dociążenia”, więc widać 0, a nie prośbę o liczbę
  return`<div class="ex on"><button class="exn" data-a="exMenu" data-e="${ei}" aria-label="${esc(e.name)}, opcje"><span>${esc(e.name)}</span>${IC.dots}</button>${l?PAR.ostatnioH(e.name,w.id,nr,osX===e.name):`<p>${jp(e.name)==='s'?'Pierwszy raz':q?(nr?'Ciężar na próbę, na jedną rękę: zostaw siły na 1–2 powtórzenia':'Ciężar na próbę: zostaw siły na 1–2 powtórzenia'):(nr?'Pierwszy raz: ciężar na jedną rękę, zostaw siły na 1–2 powtórzenia':'Pierwszy raz: zostaw siły na 1–2 powtórzenia')}</p>`}${!l&&!exNote(e.name)&&prosto(e.name)?`<p class="nt tr-pr">${esc(prosto(e.name))}</p>`:''}`+
    (e.ss&&SS.para(w.ex,ei)>=0?`<p class="up">Superseria z: ${esc(label(w.ex[SS.para(w.ex,ei)].name))}</p>`:'')+
    `${e.jak||WHYX.has(e.why)?`<p class="up">${esc(whyT(e,e.name))}</p>`:''}${exNote(e.name)?`<p class="nt">${esc(exNote(e.name))}</p>`:''}<p class="wu" id="wu${ei}"${wu?'':' hidden'}>${wu}</p>`+
    `<div class="ser">${e.sets.map((_,i)=>sk(e,ei,i,i===si)).join('')}${kon?`<button class="sk pl" data-a="setAdd" data-e="${ei}" aria-label="Jeszcze jedna seria">${IC.plus}</button>`:''}</div>`+
    `${stoI?`<div class="set nx" ${at}>${stoP()}${dkT(e,ei,si,1)}</div>`:`<div class="set nx${s.done?' done':''}" ${at}><input inputmode="decimal" aria-label="${bwx?'Dociążenie w kg':nr?'Ciężar na jedną rękę w kg':'Ciężar w kg'}" placeholder="${q?kg(q):zero?'0':bwx?'+kg':'kg'}"${q?' class="z0 pr"':zero?' class="z0"':''} value="${esc(cm(s.w))}" data-f="w" ${at}><input inputmode="numeric" aria-label="${jp(e.name)==='s'?'Sekundy':'Powtórzenia'}" placeholder="${jp(e.name)}" value="${esc(s.r)}" data-f="r" ${at}>${jp(e.name)==='s'&&!s.done&&startB(s,at)||`<button class="ok" data-a="tick" ${at} aria-label="Seria zrobiona" aria-pressed="${!!s.done}">${IC.ok}</button>`}${soft?whIn(e,s):''}${dkT(e,ei,si)}</div>`}${soft&&!stoI&&!lsGet('fit.kolo')?`<p class="whh" id="whh">${!zero&&!q&&noKg(e.name,s.w)?'Ustaw kg: stuknij liczbę albo przesuń palcem.':'Inna liczba? Stuknij sąsiednią albo przesuń palcem.'}</p>`:''}${!s.done&&e.sets.some(s=>s.done)&&!lsGet('fit.popr')&&Object.values(S.workouts).filter(w=>w.end&&!w.kind&&!w.imp).length<3?'<p class="whh">Pomyłka? Stuknij zapisaną serię.</p>':''}</div>`}
function vWorkout(w){
  const cur=curS(w),soft=coarse(),n=w.ex.reduce((n,e)=>n+e.sets.length,0),z=zrS(w); if(z!==podK)pod=null; // bieżąca seria: jej liczby są kołami (na ekranie dotykowym)
  return`<div class="band"><div class="bar wbr"><h1 class="wn${TR.slowo(w.name)>11?' dl':''}">${TR.lam(w.name)}<small><span id="el"></span>${n?` · ${z} z ${pl(n,'serii','serii','serii')}`:''}</small></h1></div></div>`+
    w.ex.map((e,ei)=>cur&&cur[0]===ei?exOn(w,e,ei,cur[1],soft):pod===e?exPod(w,e,ei):exRow(e,ei,w.ex)).join('')+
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
const curS=w=>{const b=gdzieS(w);if(b)return b;const i=selS?w.ex.indexOf(selS.x):-1;if(i>=0&&w.ex[i].sets[selS.s])return[i,selS.s];
  for(let e=0;e<w.ex.length;e++)if(w.ex[e].sets.some(s=>!s.done)){const k=(SS.nastepne(w.ex,e)||{i:e}).i;return[k,w.ex[k].sets.findIndex(s=>!s.done)]}return null};
const nextS=(w,ei)=>{const n=SS.nastepne(w.ex,ei),x=n?w.ex[n.i]:[w.ex[ei],...w.ex.slice(ei+1)].find(e=>e&&e.sets.some(s=>!s.done));return x?{x,s:x.sets.findIndex(s=>!s.done)}:null}; // po odhaczeniu: dalej to samo ćwiczenie, potem następne
function whR(e,f,v){ // koło: krok, wartość, od której rusza, i czy pole jest jeszcze puste (wtedy start: 40 kg sztangą, 10 kg hantlami, dół zakresu powtórzeń)
  const n=e.name;if(f==='r'){const none=nil(v);return{st:1,none,b:none?range(exReps(e)).lo||8:num(v)}}
  const st=stepFor(n),none=noKg(n,v),q=none?prop(e):0;return{st,none:none&&!q,b:q||none?q||(isBar(n)?40:st<=1?5:/hantl|młotkow|Arnolda/i.test(n)?10:20):num(v)}}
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
  e.sets[si][f]=v;show(si);if(f==='r')reczne(e.sets[si]);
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
addEventListener('focusin',e=>{const r=e.target.tagName==='INPUT'&&e.target.closest('.set.nx');if(r&&coarse())r.classList.add('pis');
  if(r&&e.target.dataset.f==='r'){const w=active(),x=w&&w.ex[+r.dataset.e];if(x)reczne(x.sets[+r.dataset.s])}}); // przy ćwiczeniu na czas klawiatura w sekundach oddaje ptaszek zamiast „Start”
addEventListener('focusout',e=>{if(!pisD)setTimeout(pisO);const t=e.target;if(t.closest('.zdg'))setTimeout(()=>{if(t.isConnected&&zd&&!$('.zdg input:focus'))zdRys()},350)}); // 350 ms: stuknięcie w „Dodaj”, które wyszło z pola, musi zastać ten sam przycisk
let zegO=null;const zegN=(a,b)=>zegO&&zegO[0]===a&&zegO[1]===b?zegO:zegO=[a,b]; // ta sama para, dopóki nic się nie zmieni
const allT=(e,ei,si)=>{const n=e.sets.filter(s=>!s.done).length;return e.sets[si].done||n<2?'':`<button class="all" data-a="tickAll" data-e="${ei}" aria-label="${esc(short(e.name))}: ${pl(n,'seria zrobiona','serie zrobione','serii zrobionych')}">${IC.ok2}Zapisz ${n}</button>`}; // tyle serii zapisze jedno stuknięcie
const dkT=(e,ei,si,bez)=>`<div class="dkt"><b>${esc(label(e.name))}</b><span>${e.sets[si].done?'Poprawiasz serię '+(si+1):`Seria ${si+1} z ${e.sets.length}`}</span>${bez?'':allT(e,ei,si)}</div>`; // bez: w trakcie stopera jest tylko jeden przycisk
function moveS(ei,si){ // inna seria staje się bieżąca
  const w=active(),e=w&&w.ex[ei],c=w&&curS(w);if(!e||!e.sets[si]||c&&c[0]===ei&&c[1]===si||gdzieS(w)&&stoT())return false;
  const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(e.sets[si].done)lsSet('fit.popr','1');selS={x:e,s:si,v:e.sets[si].done?wyn(e.sets[si]):''};pod=null;render();nxShow();return true}
const dolT=()=>Math.min(...['.dk','.set.nx','.fin','#rest','#nav'].flatMap(s=>[...document.querySelectorAll(s)]).filter(e=>!e.hidden&&(e.id||e.matches('.dk')||getComputedStyle(e).position==='fixed')).map(e=>e.getBoundingClientRect().top)); // góra tego, co stoi na dole ekranu: pulpit, licznik przerwy, nawigacja
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
/* po stuknięciu karty z pulpitu widać, co się wpisało, i wiersz „Zamień:”: oba stają nad komunikatem, który leży nad pulpitem */
const tpzShow=()=>{const e=$('.tpz'),t=$('#toast');if(!e)return;const y=e.getBoundingClientRect().bottom+8-Math.min(dolT(),t.classList.contains('on')?t.getBoundingClientRect().top:1e9);if(y>0)scrollBy({top:y,behavior:calm()})};
function nxShow(){const k=document.querySelector('.ex.pod')||document.querySelector('.ex.on');if(!k)return;const q=k.getBoundingClientRect(),g=parseFloat(getComputedStyle(k).scrollMarginTop)||0,over=q.bottom+14-dolT(); // otwarte ćwiczenie nad pulpitem i licznikiem przerwy
  const y=q.top<g?q.top-g:over>0?Math.min(over,q.top-g):0;if(Math.abs(y)>1)scrollBy({top:y,behavior:calm()})}
function askS(d,t){if(!moveS(+d.e,+d.s))nxShow();const g=document.querySelector(`.set.nx .wh[data-w="${t}"]`);if(g){g.classList.remove('ask');g.getBoundingClientRect();g.classList.add('ask')}} // brakuje liczby: pole miga dwa razy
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
  if(!w)return null;if(pr.goal==='red'&&!pr.h&&w<WZOD[pr.sex])return{kind:'wzrost',w};const P=fromProf(pr,w,new Date().getFullYear()),pl=plan(P);if(pl.blocked)return null;
  const days=[...Array(28)].map((_,i)=>{const k=shift(T0,i-27),x=S.days[k]||{},it=x.items||[];return{d:dayNo(k),w:x.weight>0?x.weight:null,kcal:it.length?tot(it).kcal:null}});
  const res=review({days,today:T,since:dayNo(pr.at)+7,prof:P,target:g.kcal,plannedRate:pl.rate});
  return['woda','info','bezzmian','propozycja'].includes(res.kind)?{...res,pl}:null}
const celNp=(np,k)=>{const g=S.settings,pr=g.prof;pr.k=+k.toFixed(3);pr.at=today();delete pr.next;delete pr.pocz;Object.assign(g,{kcal:np.kcal,p:np.pm,f:np.f,c:np.c,band:np.band,pr:np.p});put('settings','main');render();toast('Nowy cel: '+np.kcal+' kcal')}; // przyjęta propozycja: nowy mnożnik i cel na nowo ze wzoru
const wlasny=(kcal,p)=>{const g=S.settings;if(kcal===g.kcal&&p===g.p)return{kcal,p,f:g.f,c:g.c};const f=kcal>0?r(kcal*.3/45)*5:0;return{kcal,p,f,c:kcal>0?Math.max(0,r((kcal-4*p-9*f)/20)*5):0}}; // z kalorii i białka wynika reszta: tłuszcz 30%, węglowodany to, co zostaje
const zaNisko=(P,k)=>{const mn=P.bmi<18.5?Math.round(P.est/50)*50:0;if(k<mn)toast(`Przy BMI poniżej 18,5 cel nie może być niższy niż zapotrzebowanie, czyli około ${mn} kcal.`);return k<mn}; // przy niedowadze własny cel nie niżej niż zapotrzebowanie (zaokrąglone jak w propozycji)
/* Cel a własne wpisy (grudzień 2026). Bez celu: po 7 pełnych dniach jedno pytanie „Co dalej?”, „Bez celu” zamyka je na zawsze (zostaje „Ustaw cel kalorii”).
   Z celem ze wzoru: przez 14 dni „na początek” z szerszym pasmem (prof.pocz), a po 7 pełnych dniach poprawka, gdy wychodzi inaczej o co najmniej 100 kcal. */
function celStan(){const g=S.settings,pr=g.prof||{},y=new Date().getFullYear();
  if(!(g.kcal>0)){if(g.propNie||pr.preg||pr.by&&y-pr.by<19)return{};const z=zDni(10);return z.dosc?{z}:{}}
  if(!pr.pocz||!pr.at||dayNo(today())-dayNo(pr.at)>=14)return{};
  const P=fromProf(pr,lastW(),y),o=plan(P);if(o.blocked)return{};const z=zDni(10,pr.at),e=zTygodnia(o.est,z,pr.goal);if(!e)return{band:pr.pocz};
  const k=e/o.tdeeF,np=plan({...P,k});return Math.abs(np.kcal-g.kcal)<100?{}:{band:pr.pocz,np,k,z}}
const celPyt=c=>c.np?`Cel ${c.np.kcal} zamiast ${S.settings.kcal}?`:`Jesz średnio ${r(c.z.sr/10)*10} kcal`,celPS=c=>sheet('Cel z Twoich wpisów',`<p>Jesz średnio ${r(c.z.sr/10)*10} kcal. ${c.np?celPyt(c):'Co dalej?'}</p><div class="btns" style="margin-top:14px">${c.np?'<button class="btn sec2" data-a="poczOk" data-v="0">Zostaw</button><button class="btn" data-a="poczOk" data-v="1">Zmień</button>':OBG.map(([k,t])=>`<button class="btn sec2" data-a="cel" data-g="${k}">${t}</button>`).join('')}</div>${c.np?'':'<button class="btn ghost wide" data-a="propNie">Bez celu</button>'}`);
const kgw=x=>d1(Math.abs(x))+'\u00a0kg';
const trendTxt=v=>{const a=v.slopeKgWk,pl=v.plannedKgWk,dir=Math.abs(a)<0.05?'stoi w miejscu':(a<0?'spada o ':'rośnie o ')+kgw(a)+' tygodniowo';
  if(pl?Math.abs(a-pl)<=.1:Math.abs(a)<.05)return`Twoja waga ${dir}, zgodnie z planem.`;
  return`Twoja waga ${dir}, a plan zakłada ${pl?(pl<0?'spadek o ':'wzrost o ')+kgw(pl)+' tygodniowo':'utrzymanie wagi'}.`};
function revCard(v){if(!v)return'';
  const t=v.kind==='wzrost'?`Ważysz już ${d1(v.w)}\u00a0kg. Podaj wzrost, a policzymy, czy dalej chudnąć.`:v.kind==='woda'?'Waga w ostatnich tygodniach skacze bardziej, niż pozwala tłuszcz: to woda, sól albo glikogen. Cel zostaje, sprawdzimy go za 4 tygodnie.'
    :v.kind==='info'?trendTxt(v)+' Wpisuj posiłki przez 4 tygodnie, a aplikacja dopasuje cel do Twoich liczb.'
    :v.kind==='bezzmian'?trendTxt(v)+(v.low?` Cel ${S.settings.kcal} kcal zostaje. ${TXT.dolna}`:powod(v,S.settings.kcal)||` Cel ${S.settings.kcal} kcal pasuje, zostaje bez zmian.`)
    :trendTxt(v)+(powod(v)||` Proponujemy ${v.to} zamiast ${v.from} kcal.`)+((v.np.notes||[]).includes('podloga')?' '+TXT.dolna:'');
  return`<div class="sec"><div class="sh"><h2>Przegląd celu</h2></div><div class="card nag"><p class="cap" style="padding:0">${t}</p><div class="btns">${v.kind==='wzrost'?'<button class="btn sec2" data-a="cel">Podaj wzrost</button>':v.kind==='propozycja'?'<button class="btn sec2" data-a="revOk">Przyjmij</button><button class="btn sec2" data-a="revWait">Poczekaj 4 tygodnie</button>':'<button class="btn sec2" data-a="revWait">OK</button>'}</div></div></div>`}
const zakresW=()=>{const P=wagi().filter(k=>k<=today()).slice(-60),od=shift(today(),-182),N=P.filter(k=>k>=od);return N.length>1?N:P}; // 60 ostatnich ważeń z pół roku; kto waży się rzadziej, widzi wszystkie
const wagaZm=()=>{const L=zakresW(),w=lastW(),o=L.length>1?r1(w)-r1(S.days[L[0]].weight):0;return w?d1(w)+'\u00a0kg'+(L.length>1?' ('+(o>0?'+':'')+d1(o)+'\u00a0kg)':''):''};
const kalS=()=>sheet('Kalendarz',revCard(revNow())+regular(IC.go)+ // pod datą na górze Diety; dni otwierają się stuknięciem
  `<div class="btns"><label class="btn sec2 inny">Inny dzień<input type="date" id="dzien" value="${cur}" max="${shift(today(),365)}" aria-label="Wybierz inny dzień"></label><button class="btn sec2" data-a="wagaA">${lastW()?'Waga '+wagaZm():'Zapisz wagę'}</button></div>`,'',null,'kal');
function render(){
  whDrop();$('#v').innerHTML=tab==='dieta'?vDieta():vTrening();
  $('#nav').innerHTML=[['dieta','Dieta',IC.food],['trening','Trening',IC.gym]].map(t=>`<button data-a="tab" data-t="${t[0]}" aria-current="${tab===t[0]}">${t[2]}${t[1]}</button>`).join('');
  tick();upBar();zakl();PLY.paint($('#v'));RU.daj('po',{tab,cur});
}
// zakładki na dole: wybrana jest cała na ekranie, z kawałkiem sąsiedniej (długa nazwa planu, „Większy tekst” na iPhonie); stuknięta (st) przesuwa się tylko o tyle, ile była ucięta, żeby nie uciekła spod palca przed drugim stuknięciem
function zakl(x,st){const b=$('.plb'),c=b&&b.querySelector('[aria-expanded],[aria-pressed=true]');if(b&&x!=null)b.scrollLeft=x;if(!c)return;const r=b.getBoundingClientRect(),q=c.getBoundingClientRect(),l=q.left-r.left,p=q.right-r.right,[m,k,g]=st?[0,2,0]:[40,60,20],v=l<m?l-k:p>-m?Math.min(p+k,l-g):0;if(v)b.scrollLeft+=v}
let restEnd=+lsGet('fit.rest')||0,restLen=+lsGet('fit.restLen')||0,actx=null,resting=false,wl=null;
let wlp=false;
let ruch=0;addEventListener('pointerdown',()=>{ruch=Date.now();if(pc)try{actx=actx||new(window.AudioContext||window.webkitAudioContext);if(actx.state!=='running')actx.resume()}catch(e){}},true); // ostatni dotyk ekranu
async function wake(on){ // w czasie treningu ekran nie gaśnie, więc odliczanie zostaje na wierzchu (iOS 18.4+ także w aplikacji z ekranu początkowego)
  if(wlp)return;wlp=true;
  try{if(on&&S.settings.awake!==0&&'wakeLock' in navigator&&!document.hidden){if(!wl||wl.released)wl=await navigator.wakeLock.request('screen')}
    else if(!on&&wl){const w=wl;wl=null;await w.release()}}catch(e){wl=null}finally{wlp=false}}
// Pierwsze uruchomienie dźwięku zatrzymuje stronę na iPhonie na 0,4–1,1 s: najpierw rysuje się odhaczona seria, dopiero potem dźwięk, bo inaczej ginie następny ptaszek.
// Zwłoka ma być krótka: Safari uznaje stuknięcie za zgodę na dźwięk tylko przez sekundę.
const dzwP=()=>setTimeout(()=>{try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}},60);
// iPhone wstrzymuje dźwięk, gdy Szlif jest w tle: ton zlecony wtedy zagrałby dopiero po powrocie, nawet półtorej minuty po czasie. Spóźniony sygnał lepiej pominąć, bo pasek i tak mówi „Koniec +0:24”.
const cicho=()=>document.hidden&&(IOS||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)); // iPad przedstawia się jako Mac
function ton(){const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+.35)}
function beep(){try{if(!actx||cicho())return;if(actx.state==='running')return ton();const t=Date.now();Promise.resolve(actx.resume()).then(()=>{if(actx.state==='running'&&Date.now()-t<1e3&&!cicho())ton()}).catch(()=>{})}catch(e){}}
/* Minutnik do piekarnika (core/piec.js). Strona na iPhonie nie działa w tle, więc dzwoni tylko wtedy, gdy Szlif jest na ekranie: dlatego ekran nie gaśnie.
   Kto chce odkładać telefon, składa raz skrót „Szlif minutnik” i od tej pory włącza się minutnik iPhone'a (fit.piecI). pc: {co, name, end, m} albo null. */
let pc=null;try{pc=JSON.parse(lsGet('fit.piec')||'null');if(!pc||!(Date.now()-pc.end<72e5))pc=null}catch(e){}
const pcD=()=>pc&&Date.now()>=pc.end,pcS=()=>lsSet('fit.piec',JSON.stringify(pc)),IOS=/iP(hone|ad|od)/.test(navigator.userAgent),aSes=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch(e){}};
const skrM=m=>'shortcuts://run-shortcut?name='+encodeURIComponent('Szlif minutnik')+'&input=text&text='+m;
function dzwon(){try{if(!actx||cicho())return;aSes('playback');if(actx.state!=='running'){actx.resume().catch(()=>{});return} // po powrocie z innej aplikacji dźwięk bywa wstrzymany: dzwonki odłożone na później zagrałyby wszystkie naraz
  [0,.22,.44].forEach(d=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+d;o.type='triangle';o.frequency.value=1175;g.gain.setValueAtTime(.6,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+.21)});if(navigator.vibrate)navigator.vibrate(300)}catch(e){}}
function piecT(){const e=$('#piec');if(!pc){e.hidden=true;return}
  const d=pc.end-Date.now(),k=d<=0,s=Math.abs(k?Math.floor(d/1000):Math.ceil(d/1000));e.hidden=false;e.classList.toggle('end',k);
  $('#piecl').textContent=pc.co;$('#piect').textContent=(k?'+':'')+Math.floor(s/60)+':'+String(s%60).padStart(2,'0');$('#piecp').style.width=k?'0%':Math.min(100,d/pc.m/600)+'%';$('#piecm').hidden=k;$('#piecs').textContent=k?'Mam':'Stop';if(k&&d>-18e4)dzwon()}
/* propozycja w tym samym komunikacie, co „Dodano”: bez nowego ekranu, sama znika */
function piecP(L,txt){if(pc||cur!==today())return;const x=pieczone(L.map(i=>({name:i.name,get kod(){return DB&&DB.L.some(f=>f.code&&f.name===i.name)||Object.values(S.foods).some(f=>f.code&&f.name===i.name)}})),txt);if(!x)return;
  const b=document.createElement('button');b.id='toastp';$('#toast').append(b);b.textContent=`Minutnik ${x.m} min`;b.onclick=e=>{if(e.detail&&fresh(b))return;A.piecOn({n:x.name,co:x.co,m:x.m,s:x.s})};b.onpointerdown=()=>tZa(4000);$('#toast').classList.add('pie');tZa(15000)}
function tick(){
  const a=active(),el=$('#el');if(a&&el){const s=Math.floor((Date.now()-a.start)/1000);el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  piecT();const left=Math.ceil((restEnd-Date.now())/1000),rb=$('#rest');
  const over=Date.now()-restEnd,end=!(left>0)&&!!a&&restEnd>0&&over<18e4; // po przerwie przez 3 minuty licznik czasu ponad przerwę
  if(left>0&&a){rb.hidden=false;rb.classList.remove('end');$('#restl').textContent='Przerwa';$('#restt').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');$('#restp').style.width=(restLen>0?Math.max(0,Math.min(100,(restEnd-Date.now())/restLen*100)):0)+'%'}
  else if(end){rb.hidden=false;rb.classList.add('end');$('#restl').textContent='Koniec';$('#restt').textContent='+'+Math.floor(over/6e4)+':'+String(Math.floor(over/1e3)%60).padStart(2,'0');$('#restp').style.width='0%';if(resting&&over<3e3)beep()} // po powrocie z innej aplikacji pierwszy taki obrót przychodzi długo po końcu
  else{rb.hidden=true;rb.classList.remove('end')}
  resting=left>0&&!!a;if(pc&&!rb.hidden){if(pcD())rb.hidden=true;else $('#piec').hidden=true}document.body.classList.toggle('resting',resting||end||!!pc);
  if(a&&(resting||Date.now()-Math.max(ruch,restEnd)<9e5)||pc&&Date.now()-pc.end<18e4){if(!wl||wl.released)wake(true)}else if(wl)wake(false); // kwadrans bez dotyku to zostawiony telefon; awake 0 (wyłączone w starszej wersji) dalej znaczy nie
}
setInterval(tick,1000);

stoperInit({IC,beep(){beep()},ekran(){render()},stop(x,sek){const w=active(),s=w&&w.ex[x.e].sets[x.s];if(!s||!sek){render();return nxShow()}s.r=String(sek);reczne(s);render();A.tick({e:String(x.e),s:String(x.s)})}}); // sekundy z zegara, a dalej jak ptaszek: przerwa i następna seria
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
const naCzas=ms=>{const c=new AbortController;setTimeout(()=>c.abort(),ms);return c.signal}; // sieć, która przyjęła pytanie i milczy, też się kończy
const dobierz=()=>{const s=navigator.serviceWorker&&navigator.serviceWorker.controller;if(s)s.postMessage({typ:'dobierz',baza:new URL('produkty.txt?v='+DBV,location.href).href})}; // sieć jest: sw.js dociąga w tle, czego jeszcze nie ma
async function upCheck(force){
  if(NATIVE||up.busy||(!force&&Date.now()-up.at<6e5))return;up.busy=1;up.err=0;upDraw();
  try{const res=await fetch('./?u='+Date.now(),{cache:'no-store',signal:naCzas(12e3)}),v=res.ok?pageV(await res.text()):'';if(!v)throw new Error('brak numeru');up.at=Date.now();
    if(!vNew(v,VER)){up.v=up.dl='';dobierz()}
    else{up.dl=v;upDraw();if(await upGet(v)){up.v=v;up.dl=''}else up.at=0}
  }catch(e){up.err=1}
  up.busy=0;upDraw();upAuto()}
function upAuto(){if(up.v&&up.v!==up.no&&!up.touch&&!document.hidden&&!active()&&!par&&!$('#sdz')&&!$('#shade').classList.contains('on'))upGo()} // par: niedokończone sprawdzanie paragonu jest tylko w pamięci strony
function upGo(){lsSet('fit.upd',up.v);flushNow();location.reload()}
function upBar(){const on=!!up.v&&!active(),nw=nwI>=0&&!on&&!active();$('#upd').hidden=!on;$('#nwp').hidden=!nw;if(nw){const n=nwL.length;$('#nwt').textContent=`Co nowego: ${nwI+1}\u00a0z\u00a0${n}`;$('#nwp [data-a=nwGo]').textContent=nwI+1<n?'Dalej':'Koniec'}document.body.classList.toggle('upd',on||nw)}
function upDraw(){upBar();const c=$('#verc');if(c)c.innerHTML=verCard()}
const verCard=()=>`<b>Wersja ${VER}</b>`+(NATIVE?'':`<p class="cap" style="padding:4px 0 0" role="status">${up.v?`Nowa wersja ${up.v} jest gotowa.${active()?' Trening zostanie tak, jak jest.':''}`:up.dl?`Jest nowa wersja ${up.dl}, pobieram ją.`:up.busy?'Sprawdzam, czy jest nowsza.':up.err?'Nie udało się sprawdzić, pewnie brak internetu.':up.at?`To najnowsza wersja, sprawdzone o ${hm(up.at)}.`:''}</p><div class="btns">${up.v?'<button class="btn" data-a="upNow">Odśwież teraz</button>':`<button class="btn sec2" data-a="upCheckNow"${up.busy?' disabled':''}>Sprawdź teraz</button>`}</div>`);
function upStart(){if(NATIVE)return;const t=lsGet('fit.upd');if(t){lsSet('fit.upd','');if(vNew(t,VER))up.no=t}
  ['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{up.touch=1},{capture:true,passive:true}));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;up.touch=0;if(up.v)upAuto();else upCheck()});
  if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(up.dl&&!up.busy)upCheck(true);else if(up.at)dobierz()});
  setTimeout(upCheck,1500);setInterval(()=>{if(!document.hidden)upCheck()},18e5)}

/* ---------- co nowego ----------
   Lista jest w core/nowosci.js i czeka w Ustawieniach. Po aktualizacji prowadzi do niej przycisk w komunikacie, a potem kropka przy zębatce, dopóki ktoś listy nie otworzy
   (fit.nowe: do której wersji nowości są obejrzane). „Pokaż” prowadzi prosto do rzeczy i podświetla ją, a pasek nad nawigacją idzie do następnej, więc całość można obejrzeć po kolei.
   Kto pierwszy raz uruchamia Szlif, nie widzi kropki: dla niego nowe jest wszystko. */
let nwOd=lsGet('fit.nowe')||(prevV?'0':VER),nwS=[],nwI=-1,nwL=[]; // nwS: rzeczy nowe w tej sesji, stoją na górze listy; nwI: która jest teraz pokazywana; nwL: kolejność z chwili stuknięcia „Pokaż”, bo włączenie próby przestawia listę i „Dalej” pomijałoby następną rzecz. Samo „Dalej” próby nie włącza, tylko jej własne „Pokaż”
if(!lsGet('fit.nowe')&&!prevV)lsSet('fit.nowe',VER);
const nwMa=x=>x.k!=='uwagi'||!!uwAdr(),nwOk=()=>{nwOd=VER;lsSet('fit.nowe',VER)},nwIl=()=>NOWE?nowsze(nwOd).filter(nwMa).length:0; // lista dochodzi zaraz po otwarciu, ale tylko dopóki jest w niej coś nieobejrzanego (koniec pliku)
const zeb=()=>{const n=nwIl();return`<button class="ib${n?' kro':''}" data-a="settings" aria-label="${n?'Ustawienia, są nowości':'Ustawienia'}">${IC.gear}</button>`};
const nwR=new Set,nwPr=x=>x.k==='sedzia'&&!S.settings.sedz,nwGr=g=>NOWE.filter(x=>x.g===g&&nwMa(x)&&!(nwS.length<10&&nwS.includes(x))).sort((a,b)=>nwPr(b)-nwPr(a)),nwIle=(g,L)=>nwR.has(g)||L.length<5?L.length:3; // lista rośnie z każdą wersją, więc starsze rzeczy w grupie czekają pod „Starsze” (nwR: grupy rozwinięte). nwPr: niewłączona próba stoi w grupie pierwsza, bo „Pokaż” jest jej jedynym włącznikiem
const nwKol=()=>[...(nwS.length<10?nwS:[]),...GRUPY.flatMap(([g])=>{const L=nwGr(g);return L.slice(0,nwIle(g,L))})].filter(x=>NWG[x.k]);
const nwRow=x=>`<div class="row"><div>${esc(x.t)}<small>${esc(x.o)}</small><small class="gdz">${esc(x.w)}</small></div>${NWG[x.k]?`<button class="btn sec2" data-a="nwGo" data-k="${x.k}">Pokaż</button>`:''}</div>`;
const nwSek=(t,L,g)=>{const n=g?nwIle(g,L):L.length;return L.length?`<p class="fh">${t}</p><div class="card">${L.slice(0,n).map(nwRow).join('')}${n<L.length?`<button class="row" data-a="nwSt" data-g="${g}"><div>Starsze (${L.length-n})</div></button>`:''}</div>`:''};
const nwDod=m=>{const n=nastepnyPosilek();tab='dieta';cur=today();render();A.add({m:m??(n<0?3:n)})},nwSk=k=>{const b=lsGet('fit.skan')||'';nwDod();A.skan({k});lsSet('fit.skan',b)}; // samo oglądanie nie zmienia zapamiętanej zakładki skanowania
const nwDk=s=>{tab='dieta';cur=today();for(let m=0;m<4;m++){dkS='m'+m;render();if($(s))return s}dkS=null;render();return s}; // na pulpicie widać jeden posiłek naraz: wybiera pierwszy, przy którym to jest
const nwProp=s=>{for(const m of[0,1,2,3]){nwDod(m);if($(s))return s}close();return s}; // propozycje stoją na liście pustego posiłku
// dokąd prowadzi „Pokaż”: otwiera miejsce i oddaje to, co ma się tam podświetlić
const NWG={
  pulpit(){dkS=null;tab='dieta';cur=today();render();return'#v .dk'},
  cel(){dkS=null;tab='dieta';cur=today();render();return'#v .ring'},
  karta(){return nwProp('#fl [data-a=prop]')},
  oko(){return nwDk('#v [data-a=okoS]')},
  wlasny(){nwDod();A.newFood();return'#etn'},
  menu(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  etykieta(){nwSk('etykieta');return'#sheet label.btn'},
  async palec(){nwDod();await kesy();portion({...BASE.find(f=>kes(f).r==='pizza')});return'#sheet .kes'},
  async porcje(){nwDod();await kesy();portion({...BASE.find(f=>f.kcal===884)});return'#sheet .kes'}, // oliwa: łyżeczki zamiast 100 g
  mail(){tab='dieta';cur=today();render();return'#v prz-n'},
  trening(){trSel=null;tab='trening';render();scrollTo(0,0);return'#v .plk'},
  podaj(){tab='trening';render();const x=rutyny()[0];if(!x){A.trPlus();return'#sheet [data-a=podSkan]'}A.editR({id:x.id});return'#sheet [data-a=podaj]'}, // bez planu: miejsce, w którym odbiera się cudzy
  kciuk(){trSel=trZw=klI=null;tab='trening';render();scrollTo(0,0);return'#v .dk'},
  ruchomy(){trSel=null;klI=null;tab='trening';render();scrollTo(0,0);if($('.klk')){klI=0;klRys();return'#v .klk.on'}return'#v .plk'},
  plyty(){tab='trening';render();if(wsorted().some(w=>w.end&&!w.kind))A.histAll({v:'p'});return'#sheet .alb'},
  sila(){trSel=null;tab='trening';render();return'#v .pg'},
  trend(){tab='dieta';cur=today();render();A.wagaA();return'#sheet .wykW'},
  tydzien(){tab='dieta';cur=today();render();kalS();return'#sheet button.stat'},
  liczby(){tab='dieta';cur=today();render();A.wagaA();return'#sheet .nbv'},
  sedzia(){if(!S.settings.sedz){S.settings.sedz=1;put('settings','main');toast('Sędzia włączony. W treningu: ⋯ przy ćwiczeniu')}return NWG.kciuk()}, // to jedyny włącznik: dopóki nikt nie sprawdził go na prawdziwych seriach, sam się nie pokazuje
  async dokoncz(){tab='trening';render();const w=wsorted().find(w=>w.end&&!w.kind);if(w){await popr();A.editW({id:w.id})}return $('#sheet .ewx .set:not(.done):not(.sethead)')?'#sheet .ewx .set:not(.done):not(.sethead)':'#sheet .tr-ewc'}, // ostatni trening: brakująca seria, a gdy żadnej nie brakuje, „+ Seria”
  piec(x){return NWG.menu(x)},
  rece(){const r=rutyny().find(r=>r.ex.some(e=>naReke(e.name)));klI=null;trSel=r?r.id:null;tab='trening';render();scrollTo(0,0);if(r&&$('.klk')){klI=klPl().ex.findIndex(e=>naReke(e.name));klRys()}return'#v .klk.on'},
  superseria(){NWG.ruchomy();return $('#v .klk.on [data-a=ssX]')?'#v .klk.on [data-a=ssX]':'#v .klk.on [data-a=ssOt]'},
  historia(){SET.dane();return'#sheet [data-a=hsNew]'},
  jezyk(){SET.info();return'#sheet [data-a=lang]'},
  uwagi(){A.settings();return'#sheet .uwr'},
  // tylko po polsku (POLSKIE w core/nowosci.js)
  przenies(){tab='dieta';cur=today();render();const i=day(cur).items[0];if(i)A.editItem({id:i.id,juz:1});return'#sheet .prz'},
  wagadn(){tab='dieta';cur=shift(today(),-1);dkS='waga';render();return'#v .dk'},
  partie(){NWG.trening();return'#v [data-a=seriePt]'},
  sciagnij(){nwDod();return'#sheet .top'},
  drugie(){SET.dieta();return'#sheet [data-a=dsT]'},
  przepis(){nwDod();return'#q'},
  tytul(){nwDod();return'#sheet h2'},
  slady(){SET.slady();return'#sheet [data-a=slady]'},
  zwin(){return NWG.pulpit()+' [aria-pressed=true]'},
  paragon(){nwSk('paragon');return'#sheet label.btn'},
  mow(){return nwDk('#v [data-a=mow]')},
  trmow(){NWG.kciuk();return'#v [data-a=tzMow]'},
  cardio(){return NWG.trmow()},
  ssmow(){return NWG.trmow()},
  inaczej(){return NWG.trmow()},
  dania(x){return NWG.stol(x)},
  zwykle(x){return NWG.zdanie(x)},
  spr(x){return NWG.zdanie(x)},
  resztki(x){return NWG.zdanie(x)},
  kuchnia(x){return NWG.zdanie(x)},
  zdanie(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'},
  dni(x){return NWG.zdanie(x)},
  lista(){tab='dieta';cur=today();dkS='zak';render();return'#v [data-a=zak]'},
  lodowka(){return nwProp('#fl [data-z=lod]')},
  plan(){tab='trening';render();A.zpNew();return'#zpt'},
  stol(x){nwDod();const q=$('#q');q.value=x.q;q.dispatchEvent(new Event('input',{bubbles:true}));return'#q'}, // ramka na polu: wyniki pod nim rysują się drugi raz, gdy wczyta się baza
  miejsca(x){return NWG.stol(x)},
  zamowienie(){return NWG.paragon()}
};
function tu(el){const sh=$('#sheet'),w=sh.contains(el),q=el.getBoundingClientRect(); // w arkuszu przewija się sam arkusz: scrollIntoView na iPhonie rusza też stronę pod nim
  if(w){const s=sh.getBoundingClientRect();if(q.top<s.top+60||q.bottom>s.bottom-20)sh.scrollTop+=q.top-s.top-s.height/3}else scrollTo({top:scrollY+q.top-innerHeight/3,behavior:calm()});
  document.querySelectorAll('.tu').forEach(e=>e.classList.remove('tu'));el.classList.add('tu');setTimeout(()=>el.classList.remove('tu'),3e3)}

/* ---------- zakupy (core/zakupy.js) ----------
   Lista z tego, co zwykle się je. Odhaczone w sklepie jest od razu w „Kupione ostatnio”, więc paragon nie jest potrzebny. Niedokończona lista stoi na pulpicie Diety,
   a propozycja nowej od 14 albo po wpisaniu posiłków (dodatek). */
// lista w trakcie stoi na pulpicie pierwsza; tylko otwarta i nietknięta najwyżej do jutra, potem wraca na swoje miejsce w kolejce
const zkWid=()=>pozycjeL().filter(x=>x.t||x.ok||iloscL(x)>0),zkTrwa=()=>{const g=glowa();if(!g||shift(g.d,nietknieta()?1:Math.max(g.dni,7))<today())return false;const L=zkWid();return L.length>0&&L.some(x=>!x.ok)};
let zkN=null; // propozycja nowej listy: liczona raz na dzień i po zmianie wpisów
function zkNowa(){const k=today()+S.savedAt;if(!zkN||zkN.key!==k)zkN={key:k,...lista()};return zkN}
let zkJ='';const zkJest=()=>{const k=today()+'|'+Object.keys(S.days).length;if(zkJ!==k&&zkNowa().L.length)zkJ=k;return zkJ===k}; // czy jest z czego ułożyć listę: gdy raz jest, to do końca dnia, więc nie liczy się przy każdym wpisie
const zakLink=()=>cur===today()&&(dodatek(nastepnyPosilek(cur))||{}).k!=='zak'&&(zkWid().length||zkJest())?'<button class="zkl" data-a="zak">Lista zakupów</button>':''; // na końcu dnia, bo tam jej szukają; gdy stoi na pulpicie albo nie ma z czego jej ułożyć, znika
function zakCard(){if(cur!==today()||zkTrwa())return false;const g=glowa();if(g&&!nietknieta()&&zkWid().length&&shift(g.d,g.dni-1)>today())return false;
  const L=zkNowa().L.filter(x=>ile(x,7)>0).sort((a,b)=>b.cz-a.cz);return L.length>=4}
const krotko=n=>short(n).replace(/ (surow[aey]|naturaln[aey]|such[aey]|biał[aey] such[aey])$/,'');
const zkIl=(x,dni)=>x.n!=null?x.n:ile(x,dni||glowa().dni),zkL=n=>String(Math.round(n*100)/100).replace('.',',');
function zkRow(x,teraz){const mr=!x.t&&x.sek===2&&glowa().dni>4&&/^(drob|mieso|ryby)$/.test(grp(x.name))&&termin(x.name)<=4&&zkIl(x)*x.j.g>=500;
  return`<div class="row qa zk${x.ok?' ok':''}${teraz?' teraz':''}" data-id="${esc(x.id)}"><button class="qx" data-a="zkOk" data-id="${esc(x.id)}" aria-pressed="${!!x.ok}"><span class="ptk">${IC.ok}</span><span><span class="pn2">${esc(krotko(x.name))}</span>${mr?'<small>część od razu zamroź</small>':''}</span></button>${drgIn()}${x.t?'':pas('zk',zkL(zkIl(x)),jm(x.j),`data-id="${esc(x.id)}"`)}</div>`}
const zkTyt=()=>{const L=zkWid(),n=L.filter(x=>x.ok).length;return n?`Zakupy ${n} z ${L.length}`:'Zakupy'};
const zkRusz=()=>{const g=glowa();if(g)delete g.sw}; // odhaczenie, ilość i dopisana rzecz widać w samej liście (nietknieta w core/zakupy.js), resztę zmian trzeba zaznaczyć
let zkB=null,zkNie=0; // propozycja białka do celu; zkNie: już wzięta
function zakShow(top){const g=glowa();if(!g)return;const W=wszystkieL(),L=zkWid(),kosz=L.filter(x=>x.ok).length,maja=new Set(L.map(x=>x.id)),y=top?0:$('#sheet').scrollTop;
  zkB=!kosz&&!zkNie?bialko(g.dni,today(),maja):null;
  const jest=pozycjeL().filter(x=>!x.t&&!x.ok&&!(iloscL(x)>0)),sz=W.filter(x=>x.m&&!x.kap),kap=W.filter(x=>x.m&&x.kap),chip=x=>`<button data-a="zkPlus" data-id="${esc(x.id)}">+ ${esc(krotko(x.name))}</button>`;
  sheet(zkTyt(),`<div class="card"><div class="row qa it"><div class="qx">Na ile dni</div>${pas('zkd',g.dni,g.dni===1?'dzień':'dni')}</div></div>`+
    `<p class="cap" id="zkc">${!W.length?'Po kilku dniach wpisów lista ułoży się sama.':kosz&&kosz===L.length?'Wszystko w koszyku. Posiłki z tych rzeczy czekają na Diecie.':kosz?'Paragon niepotrzebny.':'Odhacz w sklepie. Paragon niepotrzebny.'}</p>`+
    (zkB?`<button class="row tpl" data-a="zkBialko"><div><b class="tl">Do celu brakuje ok. ${zkB.br} g białka dziennie</b>${esc(krotko(zkB.x.name))} ${ilTxt(ile(zkB.x,g.dni),zkB.x.j)}</div><span class="tpp" aria-hidden="true">${IC.plus}</span></button>`:'')+
    SEK.map((s,i)=>{const a=L.filter(x=>x.sek===i);return a.length?`<p class="fh">${s}</p><div class="card zkk">${a.map(x=>zkRow(x)).join('')}</div>`:''}).join('')+
    `<div class="zkd"><input id="zkq" placeholder="Dopisz, np. papier toaletowy" autocomplete="off" enterkeyhint="done" aria-label="Dopisz do listy" maxlength="60"><button class="btn" data-a="zkDop">Dodaj</button></div>`+
    (sz.length?`<label>Sprawdź w domu, czy jest</label><div class="chips zkh">${sz.map(chip).join('')}</div>`:'')+(jest.length?`<label>Pewnie jeszcze masz</label><div class="chips zkh">${jest.map(chip).join('')}</div>`:'')+(kap.length?`<label>Zachcianki</label><div class="chips zkh">${kap.map(chip).join('')}</div>`:'')+
    `${W.length?'<button class="btn ghost wide" data-a="zkOd" style="margin-top:14px">Ułóż listę od nowa</button>':''}`,`<button class="ib" data-a="zkWys" aria-label="Wyślij listę">${IC.sh}</button>`);
  if(y)$('#sheet').scrollTop=y}
function zkZrob(){const z=zkNowa();S.lista={_:{id:'_',d:today(),dni:(glowa()||{}).dni||7,sw:1}};let o=0;for(const x of z.L)S.lista[x.id]={...x,o:o++};for(const x of z.moze)S.lista[x.id]={...x,m:1,o:o++};zkNie=0;persist()}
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
const stTyt=()=>{const s=stan(sT.k,sT.t),n=(swieto(sT.k)||{}).t===sT.t?swieto(sT.k).n:STOLY[sT.t].n;return s.n?s.n>s.z?`${n}: ${pl(s.n,'danie','dania','dań')}`:`${n} ${s.n} z ${s.z}`:n};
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
  dbP=Promise.all([fetch('produkty.txt?v='+DBV).then(res=>{if(!res.ok)throw 0;return res.text()}),rozum()]).then(([t])=>new Promise(ok=>wTle(baza(t),ok,()=>grzN&&$('#sheet.mow,#tzq')&&!gotowe(KA)))).then(x=>{
    DB=x;if($('#fl')&&$('#q')&&$('#q').value.trim())mowZ?mowTrwa():$('#sheet.mow')?kiedy():flist();rozgrzej()}).catch(()=>{dbP=null});
  return dbP;
}
/* Rozumienie zdań szykuje się w tle: docs/start.md */
let grzN=0,mowi=0; // robota idzie; od kiedy ktoś mówi
const proba=t=>{const z=zd;try{zdBox(t)}finally{zd=z}};
const rozgrzej=(od=300)=>{if(grzN)return;if(!ROZ)return void rozum().then(()=>rozgrzej(0),()=>{});grzN=1;setTimeout(()=>wTle(robota(u=>KA=KA||(u?kandZ():null),zdP,oJedz,proba),()=>{grzN=0;if(mowi>0)mowi=0;if($('#q,#tzq')&&!gotowe(KA))rozgrzej()},pisze=>!mowi&&(mowZ||pisze),1),od)};
/* true: jeszcze nie gotowe, f przyjdzie samo, najwyżej po 4 s */
const poczeka=f=>{if(!ROZ)return rozum().then(f,()=>{}),true;const a=performance.now();if(mowi<0||gotowe(KA)){if(mowi>0)mowi=0;return false}if(mowi&&a-mowi>4000){mowi=-1;return false}mowi=mowi||a;rozgrzej(0);clearTimeout(mowZ);mowZ=setTimeout(()=>{mowZ=0;if($('#q,#tzq'))f();else mowi=0},40);return true},
  kiedy=()=>{if($('#fl')&&$('#q')&&!poczeka(kiedy))flist()};

/* ---------- dodawanie jedzenia ---------- */
let cand=[],oncand=[],onQ='',addMeal=0,pick=null,newCode='';let adl=[],KA=null,zd=null,okoW=null; // okoW: cofa naukę ze zdjęcia, gdy ktoś stuknie „Cofnij”; onQ: słowa, o które pytano bazę online; adl: id pozycji dodanych w tym otwarciu arkusza; KA: produkty dla zdania (zostają, dopóki nic się nie zapisze: kaK); zd: rozpoznany posiłek
const kaK=()=>S.savedAt+'|'+addMeal+'|'+today();let kaKl='';const kandZ=()=>{kaKl=kaK();const rc=recents(addMeal,i=>i.gar).map(naRaz);return kandydaci([...rc,...kupLista(addMeal),...favList(rc),...Object.values(S.foods),...BASE],unitsOf,S.settings.mm)};
// ilość poprawiona palcem zostaje na następny raz; zwraca cofnięcie
// tłuszcz dopisany do kanapki i patelni: usunięty nie wraca, zmieniona ilość zostaje
const uczN=(L,t,dop)=>{const a=S.settings.np,b=dop?kawaZm(a,dop,0):uczKawy(L,t,a);if(JSON.stringify(b)===JSON.stringify(a))return()=>{};S.settings.np=b;put('settings','main');return()=>{if(a)S.settings.np=a;else delete S.settings.np;put('settings','main')}}; // cukier do kawy: tylko ten, o którym ktoś sam powiedział
const uczT=(L,zd,t)=>{const a=S.settings.tl,c=L.reduce((m,[d,g])=>naStale(m,d,g),a),b=zd?uczTl(zd,t,c):c;if(b===a)return()=>{};S.settings.tl=b;put('settings','main');return()=>{if(a)S.settings.tl=a;else delete S.settings.tl;put('settings','main')}};
const uczM=L=>{const a=S.settings.mm,b=L.reduce((m,x)=>uczMiary(m,...x),a);if(b===a)return()=>{};S.settings.mm=b;put('settings','main');KA=null;return()=>{if(a)S.settings.mm=a;else delete S.settings.mm;put('settings','main');KA=null}};
function setFav(f,on,g){const id=favId(f.name);
  S.favs[id]=on?{name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:Math.max(1,r(g||f.g||100)),...(f.code?{code:f.code}:{})}:{...(S.favs[id]||{}),name:f.name,off:1};put('favs',id)}
let swapAlts=[],swapItem=null,parItem=null; // parItem: linia paragonu, dla której szukam produktu ręcznie
function swapBlock(i){swapAlts=foodAlts(i).slice(0,3);
  const n=grpOf(i).length;return`<div class="swap" style="margin-top:14px"><label>Zamień na, te same ${n>1?n+' × ':''}${r(i.g)} g</label><div class="chips">${swapAlts.map((a,j)=>`<button data-a="swapTo" data-j="${j}">${esc(short(a.name))}</button>`).join('')}<button class="more" data-a="swapAny">Szukaj innego</button></div></div>`}
function doSwap(i,f){ // ta sama gramatura, makro z nowego produktu, przy kilku sztukach wszystkie; Cofnij przywraca poprzedni
  const k=cur,g=i.g||100,gs=grpOf(i),old=gs.map(x=>({name:x.name,kcal:x.kcal,p:x.p,f:x.f,c:x.c}));
  gs.forEach(x=>Object.assign(x,{name:f.name,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}));swapItem=null;put('days',k);close();render();
  toast('Zamienione na: '+short(f.name),()=>{gs.forEach((x,j)=>Object.assign(x,old[j]));put('days',k);render()})}
const piecB=f=>{const x=piec(f.name,{kod:f.code||DB&&DB.L.some(y=>y.code&&y.name===f.name)});return x?`<button class="btn sec2 wide" data-a="piecOn" data-n="${esc(f.name)}" data-co="${x.co}" data-m="${x.m}" data-s="${x.s}">Minutnik ${x.m} min</button>${IOS?`<button class="btn ghost" data-a="piecI">${lsGet('fit.piecI')?'Dzwoni iPhone. Zmień':'Ma dzwonić przy zablokowanym'}</button>`:''}`:''};
function prepCard(f){const p=prepFor(f.name);
  if(!p)return'';
  return`<div class="card prep"><b>${p.own?'Twój sposób':'Przygotowanie'}</b>${p.ls.map(l=>`<p>${esc(prepLine(l))}</p>`).join('')}${p.x?`<p class="px">${esc(p.x)}</p>`:''}${p.own?'':'<p class="px">Typowe wartości, na opakowaniu może być inaczej.</p>'}${p.own?'<button class="btn ghost" data-a="prepDel">Usuń mój sposób</button>':''}${piecB(f)}</div>`} // własny: zapisany przed 1.38.0, gdy dało się przepisać czas z opakowania
const prepShow=()=>{const c=$('#sheet .prep');if(c)c.scrollIntoView({block:'nearest'})};
const favBtn=name=>{const on=isFav(name);return`<button class="ib fav" data-a="fav" aria-pressed="${on}" aria-label="${on?'Usuń z ulubionych':'Dodaj do ulubionych'}">${IC.star}</button>`};
/* danie z miasta, którego nikt nie waży: pod dwoma pierwszymi wynikami trzy liczby kalorii, wokół zwykłej porcji, i „Inna” na dokładną z menu. Gdy to danie już było jedzone, wystarczy tamta porcja. */
const MIASTO=/pizz|burger|kebab|ramen|pad thai|spaghetti|carbonar|burrit|gyros|falafel|risott|lasagn|lazani|zapiekan|(^| )(poke|pho|taco\w*|curry|sushi)( |$)|quesad|shawarm/;
const kcCh=L=>L.map(v=>`<button data-a="kcDod" data-v="${v}">${v}</button>`).join('')+'<button data-a="kcInna">Inna</button>',
  kcRow=(q,w)=>{if(!w||swapItem||parItem||/\d/.test(q)||!MIASTO.test(q))return'';const f=cand[0],k=f&&BASE.includes(f)?f.kcal*f.g/100:0;if(f&&!f.n&&!k)return'';const s=k>400?r(k/100)*100-200:300;return`<div class="kcr"><p>Znasz tylko kcal?</p><div class="chips">${kcCh([s,s+200,s+400])}</div></div>`};
const flPod=(el,g,k)=>{const s=el.parentNode.querySelector('#fl .qx small');if(s)s.textContent=`${gf(g)}\u00a0g · ${r(k)} kcal`}; // podpis produktu na liście idzie za porcją przesuniętą obok
const rowFood=(f,i,o)=>{const g=swapItem&&swapItem.g||f.g||100, // wiersz mówi to, co wpisze „+”, a przy zamianie to, co wyjdzie przy tych samych gramach
  b=`<div>${f.fav?IC.st:''}${esc(f.name)}${f.kup&&f.szuk?' <i class="kup">Kupione</i>':''}<small>${f.kc?r(f.kcal)+' kcal · makro orientacyjne':parItem?r(f.kcal)+' kcal na 100 g':`${gf(g)}\u00a0g · ${r(f.kcal*g/100)} kcal`}</small></div>`;
  return!o&&!swapItem&&!parItem?`<div class="row qa"><button class="qx" data-a="pick" data-i="${i}">${b}</button><button class="ib qadd" data-a="quick" data-i="${i}" aria-label="Dodaj od razu ${f.kc?r(f.kcal)+' kcal':gf(g)+' g'}">${IC.plus}</button>${szukam()?'':drgIn()}</div>`
    :`<button class="row" data-a="pick" data-i="${i}"${o?' data-o="1"':''}>${b}</button>`};
const brakP=async o=>{try{return!await(o?o.wPamieci():wPamieci())}catch(e){return true}}; // zdjęcie się nie udało, bo pliki czytnika nie doszły
const pobranie=()=>aparat().then(()=>wPamieci()).then(j=>{const m=$('#prm');if(m&&!j)m.textContent=` Przy pierwszym zdjęciu pobierze się do ${MB} MB, potem działa bez internetu.`}); // tylko póki plików czytnika nie ma w telefonie
const skanTab=k=>`<div class="chips skt">${[['kod','Kod'],['paragon','Paragon'],['etykieta','Etykieta']].map(([a,t])=>`<button data-a="skan" data-k="${a}" aria-pressed="${a===k}">${t}</button>`).join('')}</div>`;
const onlyKod=()=>{const b=$('#sheet [data-a=skan]');if(b)b.textContent='Skanuj kod';$('#mpo')?.remove()}; // szukanie jednego produktu: bez paragonu
/* Drgnięcie przy stuknięciu: Android ma navigator.vibrate, a iPhone drga, gdy palec stuka w systemowy przełącznik. Dlatego na „+”, propozycjach
   i dużym przycisku paragonu leży na iPhonie niewidoczny przełącznik (hs-n w ui/pas.js), który stuknięcie oddaje przyciskowi tuż przed nim. */
const drgBtn=b=>SW?`<span class="hw">${b}${drgIn()}</span>`:b;
const drg=()=>{if(!SW)try{if(navigator.vibrate)navigator.vibrate(8)}catch(_){}};
const szukam=()=>!!(($('#q')||{}).value||'').trim(); // przy szukaniu klawiatura ma zostać na ekranie, więc „+” dostaje palec wprost, bez przełącznika
let kupAll=0; // „Pokaż wszystkie” w „Kupione ostatnio”
function addedBox(){const L=adl.map(itm).filter(Boolean);return L.length?`<p class="fh">Dodane</p><div class="card" style="margin-bottom:16px">${L.map(i=>`<div class="row qa it"><div class="qx">${esc(i.name)}</div>${i.g>0?pas('g',gf(i.g),'g',`data-id="${esc(i.id)}"`)+`<b class="kc">${r(i.kcal)}</b>`:pas('kk',r(i.kcal),'kcal',`data-id="${esc(i.id)}"`)}</div>`).join('')}</div>`:''}
/* Rozbiór zdania nie może zatrzymać zwykłego szukania: gdy się wywróci, wyniki i tak się pokazują, a błąd trafia do konsoli */
const calo=(f,x)=>{try{return f()}catch(e){zd=null;setTimeout(()=>{throw e});return x}};
const zSieci2=(w,zdSl='')=>{if(!DB)return w;const n=nazwySieci(w,DB.F||(DB.F=DB.L.filter(f=>f.firma)),typG),o=n.map(x=>x.brak||x.kc||w.includes(x)||!niePokarm(x.txt,x.name,zdSl)?x:grZ(x));o.siec=n.siec;o.zest=n.zest;return o}; // siec: samo „burger z maka” to burger z McDonald's, a nie lista burgerów; „big mac i frytki”: rzeczy z sieci są tylko w dużej liście
/* „nie, trzy jajka” po zapisie: jeden przycisk zmienia to, co już stoi na liście */
let popW=null,popNie='';
const popZ=raw=>{popW=raw===popNie||raw.length<6||swapItem||parItem?null:poprawkaZ(raw,day(cur).items,t=>{KA=KA||kandZ();return zdP(t)});if(!popW)return'';const{stara:a,na:b}=popW,il=x=>x.g?`${gf(x.g)}\u00a0g`:`${r(x.kcal)}\u00a0kcal`;
  return`<div class="card"><div class="row"><div>${esc(b&&b.name!==a.name?`${short(a.name)} → ${short(b.name)}`:short(a.name))}<small>${popW.tak?`${il(a)}, tyle już jest na liście`:b?`było ${il(a)}, będzie ${il(b)}`:`${il(a)} · ${r(a.kcal)} kcal`}</small></div>${b?`<b class="kc">${r(b.kcal)}</b>`:''}</div></div><div class="zds"><button class="btn wide" data-a="popZap">${popW.tak?'Zostaw':b?'Popraw wpis':'Usuń wpis'}</button><button class="btn sec2 wide" style="margin-top:8px" data-a="popNowe">To coś nowego</button></div>`};
const grZ=x=>({brak:1,txt:x.txt,ob:x.ob,od:x.od,kan:x.kan,meal:x.meal,k:x.k}); // samo słowo, bez produktu
// „mniam”, „akurat”, „posiłek”: nie ma tu jedzenia, więc nie ma czego szukać ani o co pytać. „Ryż dziki” to nie dzik, a „ciemnego” z „ciemnego razowca” należy do chleba
const bezSlow=(w,s='')=>{const t=nz(s),o=w.map(x=>x.brak||x.kc||!niePokarm(x.txt,x.name,s)?x:grZ(x)).filter((x,i,L)=>!x.brak||x.nic||(x.gr||x.szt)&&!/^(jedn[ao]|jeden)$/i.test(x.txt)||!(gadka(x.txt)||zwykle1(x.txt)||L[i+1]&&!L[i+1].brak&&niePokarm(x.txt)&&t.includes(nz(x.txt)+' '+nz(L[i+1].txt)))).map(x=>x.brak&&!x.nic&&!x.gr&&!x.szt?{...x,txt:bezGadki(x.txt)}:x);o.siec=w.siec;o.zest=w.zest;return o};
const zdP=s=>{const c=czastki(mowa(s));return c.zmien(bezSlow(powtorki(sklad(zMenu(c.txt,t=>zdanie(t,KA),BASE),c.txt),c.txt),c.txt))}; // sklad: danie i jego składniki liczą się raz; pizza czytana z menu to jedna pizza z dodatkami
const jedz=s=>{if(s.trim().length<6||/(^|[^a-z])(seri[aei]|powt|nogi|trening|cwicz|silown)/.test(nz(s)))return false;KA=KA||kandZ();const L=zdP(s),n=L.filter(x=>!x.brak&&x.sure).length;return n>1||n===1&&L.length===1}; // powiedziane przy treningu, a to jedzenie; „trzy serie” w połowie zdania to nie trzy sery
/* „to samo co wczoraj”, „jak wczoraj i banan”, „jak wczoraj, tylko bez chleba”, „cały dzień jak przedwczoraj”: pozycje tego posiłku z tamtego dnia, a reszta zdania dalej jak zwykle */
const WCZ=/^(?:(?:bylo|zjadl[ae]m|jadl[ae]m|mial[ea]m|znowu|znow|dzis|dzisiaj|dokladnie) +)*((?:caly dzien|wszystko) +)?(?:(?:to|tak)(?: samo)? +(?:co|jak)|to +z|jak) +(przed)?wczoraj(?:(?:[ ,]*(?:tylko|ale)?[ ,]*(bez) +| *(?:,|\+| i | plus | oraz ) *)(.+))?$/;
const rdz1=n=>stem(nz(n).split(/[^a-z]+/).find(w=>w.length>2)||'');
// „wczorajszy obiad”, „na kolację obiad z wczoraj”: to, co było wczoraj na obiad, tym razem w otwartym albo nazwanym posiłku
const ZWCZ=/^(?:(?:zjadl[ae]m|jadl[ae]m|mial[ea]m|byl[aoy]?|dzis|dzisiaj|znowu|znow) +)*(?:na (sniadanie|obiad|kolacje) +)?(?:reszt\w+ +(?:ze? +)?)?(?:(przed)?wczorajsz[a-z]+ +(sniadani|obiad|kolac)[a-z]*|(sniadani|obiad|kolac)[a-z]* +ze? +(przed)?wczoraj)$/,KT_POS={s:0,o:1,k:2};
// „jak zwykle”, „to co zawsze i kawa”, „moje stałe śniadanie”, „cały dzień jak zwykle”. „Jak zwykle kawa” to po prostu kawa.
const ZWK=/^(?:(?:bylo|byl[ay]?|zjadl[ae]m|jadl[ae]m|mial[ea]m|znowu|znow|dzis|dzisiaj) +)*((?:caly dzien|wszystko) +)?(?:standardow[oe]|zwykl[ey]$|(?:(?:(?:to|tak)(?: samo)?,? +)?(?:co|jak)|po) +(?:zwykle|zawsze|codziennie|co ?dzien|staremu))(?:(?:[ ,]*(?:tylko|ale)[ ,]*(bez) +|[ ,]+(bez) +|(?: *,)? *(?:\+| i | a potem | potem | a do tego | do tego | plus | oraz ) *)(.+))?$/,
  ZWP=/(^|[,;.] *|(?:^|[ ,])na )(?:(?:moj[ea]?|to|swoj[ea]?) +)*(?:zwykł[eya]|stał[eya]|standardow[eya]|typow[eya]|normaln[eya]|codzienn[eya]) +(śniadani[ea]|obiad|kolacj[aeę])(?=[.!]*$|,| (?:i|a potem|potem|plus|oraz|bez|a) )/gi,zwNa=s=>s.normalize('NFC').replace(/^(?:(?:no|wpisz|dodaj|zapisz)(?: mi)?,? +)+(?=(?:to|tak|co|jak|mo[jy]|na|zwykł|stał|standard|typow|normaln|codzien|śniad|obiad|kolacj)[a-zęął]*(?: |$))/i,'').replace(ZWP,'$1$2 jak zwykle');
/* pozycje najczęstszego zestawu; zwA: drugi zwykły zestaw do podmiany jednym stuknięciem (A.zdZw) */
const zPoz=(it,meal)=>{const o=[];for(const i of it){const y=o.find(x=>x.name===i.name&&x.i.g===i.g);if(y){y.g+=i.g;y.n++;continue}const u=q=>(+i[q]||0)*100/i.g;o.push({i,meal,name:i.name,g:i.g,n:1,kc:0,kcal:u('kcal'),p:u('p'),f:u('f'),c:u('c'),sure:true})}return o};
const zwPoz=meal=>{const Z=zwykle(meal,cur);if(!Z.length)return[];const[a,b]=Z.map(z=>zPoz(z.it,meal).map(x=>({...x,zw:1})));a[0].zwA=b;return a};
// To samo z różnicą: „to co wczoraj tylko zamiast banana jabłko”, „jak zwykle, ale surówki nie było” (core/roznica.js)
const prosc=t=>{if(!/wczoraj|zwykle|zawsze|codzien|staremu|co wiecz|co ran|co dnia|oddał|zostawił|odpuści|skończył|zepsuł|darował|znowu|znów|nie |zamiast |miejsce |miał|identyczn|bez |zabrakł/i.test(t))return t;KA=KA||kandZ();const p=prosciej(t,w=>stem(w),jednaR);return zGarn(p,addMeal,1)?p:jakTamto(p,x=>zdanie(x,KA).some(z=>!z.brak),addMeal)};
const jednaR=t=>{const z=zdanie(t,KA);return z.length===1&&!z[0].brak&&(z[0].name||true)}; // nazwa z listy, gdy to jedno jedzenie
function rozniSie(s,meal){const n=nz(s),m=n.match(ROZW);if(!m||!ROZN.test(m[3])&&!ALE.test(m[3])||/^\S+ *$/.test(m[3]))return null;
  const L=/wczoraj/.test(n.slice(0,-m[3].length))?wczPoz(shift(cur,m[2]?-2:-1),m[1]?-1:meal):m[1]&&!/staremu/.test(n)?kolej(cur).flatMap(x=>zwPoz(x)):zwPoz(meal);if(!L.length)return null;L.forEach(x=>{x.zwA=null});
  return rozZ(L,s.slice(-m[3].length),meal,/wczoraj/.test(n)?'Wczoraj':MEALS[meal])}
const rozZ=(L,ko,meal,nikt)=>odejmij(L,ko,meal,nikt,{stem,rdz1,zd:t=>zdanie(t,KA),jednaR,zCz});
function wczPoz(d,zM,do_=-1){const o=[];for(const i of day(d).items){if(zM>=0&&i.meal!==zM||!(i.kcal>=0))continue;const ml=do_>=0?do_:i.meal,y=o.find(x=>x.meal===ml&&x.name===i.name&&x.i.g===i.g&&x.i.kcal===i.kcal);if(y){if(!y.kc){y.g+=i.g;y.n++}else o.push({...y});continue}
    const g=i.g>0?i.g:100,u=q=>(+i[q]||0)*100/g;o.push({i,meal:ml,name:i.name,g,n:1,kc:i.g>0?0:1,kcal:u('kcal'),p:u('p'),f:u('f'),c:u('c'),sure:true})}return o}
function jakWczoraj(t,meal){const s=t.trim().replace(/[.!]+$/,''),rz=rozniSie(s,meal),zk=nz(s).match(ZWK);if(rz)return rz;if(zk){const L=zk[1]?kolej(cur).flatMap(m=>zwPoz(m)):zwPoz(meal),b=zk[2]||zk[3];
    if(b)L.forEach(x=>{x.zwA=null});return zReszta(s,L.length?L:[{brak:1,nic:2,meal,txt:MEALS[meal]}],b,b&&!L.length?'':zk[4],meal,MEALS[meal])}
  const gw=zGarn(s,meal);if(gw)return gw;
  const z=nz(s).match(ZWCZ),m=z?[,,z[2]||z[5]]:nz(s).match(WCZ);if(!m)return null;const d=shift(cur,m[2]?-2:-1),zM=z?KT_POS[(z[3]||z[4])[0]]:meal;if(z&&z[1])meal=KT_POS[z[1][0]];const o=wczPoz(d,m[1]?-1:zM,z?meal:-1);
  if(!o.length)o.push({brak:1,nic:1,meal,txt:m[2]?'Przedwczoraj':'Wczoraj'});
  return zReszta(s,o,m[3],m[4],meal,m[2]?'Przedwczoraj':'Wczoraj')}
/* „resztki z obiadu”, „wczorajsze leczo i chleb” (resztki w core/kuchnia.js): ten sam garnek, te same gramy. Danie po nazwie tylko wtedy, gdy garnek tak nazwano; sp: bez zdania w środku */
let zK='';const zGarn=(s,meal,sp)=>resztkiZ(s,meal,sp,{dzien:d=>day(shift(zK||cur,-d)).items,stem,MEALS,zCz,rozZ,dalej,danie:n=>/^(dania|drob|mieso|ryby)$/.test(grp(n))&&!/^(salatk|surowk|kanapk|tost)/.test(nz(n))||/lasagn|leczo| z sos|kielbas|kaszank/.test(nz(n))}),dalej=t=>dniZ(t)||dzienZ(t),naD=(k,f)=>{zK=k||'';try{return f()}finally{zK=''}}; // naD: dzień, o którym mowa („wczoraj na kolację resztki z obiadu” to wczorajszy obiad)
/* koniec zdania po „jak wczoraj” i „jak zwykle”: „bez chleba”, „i banan” */
function zReszta(s,o,bez,kon,meal,nikt='Wczoraj'){let c=kon?s.slice(-kon.length):'',L=o;if(bez){c=c.split(/\s*(?:,|\+|\s(?:i|oraz|ani|plus)\s)\s*/i).filter((x,j)=>{const n=nz(x).replace(/^bez /,''),w=[rdz1(n),...zdanie(n,KA).filter(z=>z.name).map(z=>rdz1(z.name))],zo=L.filter(q=>!q.name||!nz(q.name).split(/[^a-z]+/).some(y=>y.length>2&&w.includes(stem(y)))),ten=zo.length<L.length;L=zo;return j&&!ten&&!/^bez /.test(nz(x))}).join(', ')} // „bez chleba i masła, za to z bananem”: co było wczoraj, wypada, reszta dochodzi
  return[...L,...c?zCz(c,meal):L.length?[]:[{brak:1,nic:1,meal,txt:nikt}]]}
/* „burrito”, „sprite”, „sos pieczarkowy”: czego zdanie nie zna, tego szuka zwykłe szukanie; pierwszy wynik prosi o sprawdzenie, a obok stoją następne */
const RODZAJ=/^(jogurt|skyr|serek|serki|ser|piw|parowk|platk|sok|baton|woda|lod|chips|napoj|kabanos|szynk|czekolad|waf|ciast|cukier|zelk|mlek|masl|kawa|makaron|chleb|zup|musli|granol|energet|shake|szejk|pierog|pierozk|nugget|tortil|hummus|ketchup|kefir|budyn|keks|paluszk|orzesz|twaro|smietan|dzem|kielbas|ryz|kasz|bocz|pasztet|tunczyk|losos|majonez|musztard|olej|oliw|poledwic|salami|ogork|fasol|kukurydz|passat|frytk)/,
  maWsz=(name,q)=>{const N=nz(name).split(/[^a-z]+/).map(stem);return nz(q).split(/[^a-z]+/).every(w=>w.length<3||N.includes(stem(w)))},
  zSzuk=(t,x0,oba,mar)=>{const m=nz(t).replace(/\b(7 up|7 days|4 move|3 bit)/,x=>x.replace(' ','')).match(/^(?:(\d{1,2}|dwa|dwie|trzy|cztery|piec|szesc|osiem) )?(.*?(?:[a-z]{3}|7up).*?)(?: (?:\d{1,2}|jedna|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|kilka))?(?: (sztuk\w*|szt|kawal\w*|paczk\w|puszk\w|butelk\w|porcj\w))?$/);if(!m||/^owoc\S*$|slodki/.test(m[2])||!oba&&(niePokarm(t)||!x0&&DB&&rzadka(m[2],DB)&&!BASE.some(f=>nz(f.name)===m[2])))return null;
    const n=m[1]?+m[1]||{dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6,osiem:8}[m[1]]:1,s=szukaj(m[2],{moje:[],BASE,L:DB&&DB.L,ile:x0?30:4,dosl:1});if(s.typo||!s.L.length||!(s.s<33))return null;
    const g0=f=>/^paczk/.test(m[3])&&/chips|lay|cheeto|dorito|pringles|crunchips/.test(nz(f.name))?140:f.n?typG(f):f.g,sam=!/ /.test(m[2])&&przymiotnik(m[2]),krotka=f=>(nz(f.name).replace(/\(.*/,'').match(/[a-z]{3,}/g)||[]).length<m[2].split(' ').length+2,
      L0=s.L.filter(f=>!/^[a-z]{4,} light$/.test(m[2])||nz(f.name).includes(stem(m[2].split(' ')[0]))).map(f=>({name:f.name,g:(n>3?1:n)*g0(f),kcal:f.kcal,p:f.p,f:f.f,c:f.c})),L=oba?L0.filter(f=>maWsz(f.name,m[2])&&krotka(f)).slice(0,3):x0?L0.filter(f=>f.kcal>x0.kcal/(/^piw/.test(nz(x0.name))&&!BEZ_ALK.test(nz(t))?1.3:3)&&f.kcal<x0.kcal*3):sam?L0.filter(f=>stem(nz(f.name).split(/[^a-z]+/)[0])===stem(m[2])):L0;if(!L.length)return null;
    // „chleb wasa” to Wasa, a nie wasabi; „ser hochland” ma kalorie sera, a nie serka topionego (sam „serek” albo „baton” nie mówi jeszcze, jaki); „skyr piątnica” to najpierw „Skyr naturalny (Piątnica)”
    const blisko=f=>{const d=x0&&!/^(serek|twarog|baton|ciast|wafel|cukier)/.test(nz(x0.name))?Math.abs(f.kcal-x0.kcal)/(x0.kcal||1):0;return(maWsz(f.name,mar||m[2])?0:9)+(d<=.12?1:d<=.35?2:3)-(x0&&nz(f.name).replace(/ \(.*/,'')===nz(x0.name)?1:0)};if(!oba){L.sort((a,b)=>blisko(a)-blisko(b));L.length=Math.min(L.length,4)} // „piwo żywiec” to nie woda Żywiec Zdrój, „piwo lech” to nie Lech Free, a samo „zimne” to nie nóżki w galarecie
    const il=x0&&x0.il?{g:x0.g}:{};return{...L[0],...il,n:x0&&x0.il?x0.n:n>3?1:n,sure:false,szuk:1,inne:L.slice(1).map(f=>({...f,...il})),txt:t}},
  /* „sprite 500 ml”, „dwa kinder bueno”, „skyr piątnica 200 g”: ilość powiedziana przy nieznanej nazwie. Szuka się samej nazwy (kan), a ilość wraca potem. Rzecz do 60 g to sztuka; przy większej „dziesięć” to raczej nie dziesięć opakowań. */
  sama=x=>x.gr||x.szt?x.kan:x.txt,zIl=(f,x)=>{if(!x.gr&&!x.szt)return f;const gr=x.gr||(x.szt>4&&SMAR.test(nz(f.name))?x.szt:0),n=gr||x.szt>3&&f.g>60?1:x.szt,g=a=>gr||Math.max(1,Math.round(a*n));return{...f,g:g(f.g),n,ilz:1,inne:(f.inne||[]).map(a=>({...a,g:g(a.g)}))}},
  zIlosc=(x,y)=>{if(!y.ilt)return x;const z=zdanie(goly(x.txt)+' '+y.ilt,KA),q=z.length===1&&!z[0].brak?z[0]:y.gr?{g:y.gr,n:1}:null;return q?{...x,...q,ob:x.ob,nac:x.nac,pl:x.pl,txt:x.txt,il:true}:x},
  naBulke=(f,x,k)=>k&&x.ob==='z'&&f.g>30?{...f,g:Math.round(30*k)}:f; // „kanapka z almette”: porcja na chleb, a nie całe opakowanie
const SMAR=/\b(serek|almette|philadelphia|twaroz|maslo|lurpak|krem|nutella|past|hummus|dzem|konfitur|powidl|miod|majonez|ketchup|musztard|sos|pesto)/; // „chleb z almette 10” to 10 g, a nie dziesięć porcji
const BEZ_ALK=/bezalk|\bfree\b|\b0[.,]0/,goly=t=>t.replace(/^(?:(?:\d+|dwa|dwie|trzy|cztery|pięć|jeden|jedna|jedno|mały|mała|małe|duży|duża|duże|pół|puszka|puszkę|paczka|paczkę|butelka|butelkę|szklanka|szklankę|g|ml|gram\S*)\s+)+/i,''),zBrak=w=>{w=sklejD(w);const o=[],daj=(y,x)=>o.push(x.odw||x.za?{...y,odw:x.odw,za:x.za}:y),pol=(f,x)=>x.pl?{...f,g:Math.max(1,Math.round(f.g*x.pl)),n:1}:f;for(let i=0;i<w.length;i++){const x=w[i],y=w[i+1];
  // „jogurt activia”, „piwo lech”: rodzaj i marka to jeden produkt; gdy marki nie ma w bazie, zostaje zwykły, z prośbą o sprawdzenie
  const co=RODZAJ.test(nz(goly(x.txt)))?goly(x.txt):RODZAJ.test(x.kan||'')?x.kan:'';
  if(!x.brak&&y&&y.brak&&(y.ob===1||y.ob===2)&&co){const x1=zIlosc(x,y),t=y.ilt?y.kan:y.txt,f=zSzuk(co+' '+t,x1,0,t)||zSzuk(t,x1);if(y.ob===1||f&&maWsz(f.name,x.kan+' '+t)){daj(pol({...f?x1.il?f:x.nac?{...f,g:/^ser(ek|ki)/.test(nz(x.name))?Math.round(30*x.nac):x.g}:f:x1,sure:false,ilz:x1.il?1:0,txt:x.txt+' '+y.txt},y),x);i++;continue}}
  // „wiejska kiełbasa”, „panierowany kalafior”: przymiotnik spoza listy; duża baza może znać całość, a gdy nie zna, zostaje zwykłe jedzenie z prośbą o sprawdzenie
  if(!x.brak&&x.okr){const f=zSzuk(goly(x.txt),x,1);daj(f?{...x.il?f:x.nac&&f.g>60?{...f,g:Math.min(f.g,x.g>60?50:x.g)}:pol(f,x),inne:[{name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c},...f.inne],txt:x.txt}:x,x);continue}
  if(!x.brak||x.nic){o.push(x);continue}
  let f=null,k=0;const od=x.za&&o.filter(q=>q.odw===x.za).pop(),ro=od&&goly(od.txt).split(' ')[0]; // „piwo tyskie, nie, jednak żywiec” to piwo Żywiec, a nie woda
  if(ro&&RODZAJ.test(nz(ro))){f=zSzuk(ro+' '+sama(x));if(f&&!maWsz(f.name,ro+' '+sama(x)))f=null}
  if(!f&&y&&y.ob==='z'&&!y.il){f=zSzuk(sama(x)+' z '+y.txt);if(f)k=1}
  f=f||zSzuk(/^bowl$/i.test(x.txt)?'poke bowl':sama(x))||(x.rz?zSzuk(x.rz):null);if(f&&x.za&&przymiotnik(nz(sama(x)))&&nz(f.name).split(/[^a-z]+/)[0]!==nz(sama(x)))f=null; // „piwo, nie, ciemne” to nie ciemna czekolada
  if(!f){o.push(x);continue}
  const wSrodku=n=>n&&n.ob==='z'&&(!n.il||/ (kawalek|porcja|talerz|miska)$/.test(nz(n.txt)))&&(maWsz(f.name,n.txt)||(DANIE.test(nz(x.txt))||DANIE.test(nz(f.name)))&&wDaniu(nz(f.name),nz(n.txt)));while(wSrodku(w[i+k+1]))k++; // „poke bowl z łososiem i awokado”
  daj(pol(x.gr||x.szt?zIl(f,x):naBulke(f,x,x.nac),x),x);i+=k}
  return o.filter(q=>!q.odw||!o.some(n=>n.za===q.odw&&!n.brak))}; // „twix, nie, jednak snickers”: twix znika, gdy snickers się znalazł
/* Danie, które zna tylko szukanie (szuk), a czytnik zdań rozcina: „bitki” i „schabowe”, „klopsiki” i „szwedzkie”. Sklejone pasuje do nazwy z listy, więc to jedno danie. */
const szukD=t=>{const s=stem(nz(t).split(/[^a-z]+/)[0]);return BASE.find(f=>f.szuk&&stem(nz(f.name).split(/[^a-z]+/)[0])===s&&maWsz(f.name,t))},
  sklejD=w=>{const o=[];for(let i=0;i<w.length;i++){const x=w[i],y=w[i+1],f=y&&y.ob===1&&(x.brak||y.brak)&&!x.nic&&!y.il&&!y.pl&&!x.kc&&!y.kc&&szukD(goly(x.txt)+' '+y.txt);if(f){o.push({brak:true,ob:x.ob,txt:x.txt+' '+y.txt,kan:nz(goly(x.txt)+' '+y.txt),szt:x.szt||(x.il?x.n:0),gr:x.gr,pl:x.pl,za:x.za});i++}else o.push(x)}return o},
/* „bitki wołowe z kaszą”, „ratatuj z ryżem”: takie danie i osobna rzecz, której w nim nie ma, to dwa wiersze, a nie lista z samym daniem. Do zupy osobno jest pieczywo. */
  daniaZ=(raw,zn)=>zn.length>1&&zn.every(x=>!x.brak)&&/ (z|ze|i|oraz|plus) |,|\+/.test(nz(raw))&&BASE.some(f=>f.szuk&&f.name===zn[0].name)&&maWsz(zn[0].name,goly(zn[0].txt))&&(!/^zup/.test(nz(zn[0].name))||/ i |,/.test(nz(raw))||/^(chleb|bulk|bagiet|grzank|ziemniak|jajk)/.test(nz(zn[1].name)))&&!BASE.some(f=>maWsz(f.name,raw));
/* jeden posiłek z opowiadania: jak wczoraj, same kalorie („obiad 700 kcal”) albo zwykłe zdanie */
function zCz(t,meal){const w=jakWczoraj(t,meal);if(w)return w;t=t.replace(/([^\s,]),? +jak +(?:zwykle|zawsze|co ?dzie[nń])(?=[\s,.!]*$)/i,'$1'); // „kawa jak zwykle” to kawa
 
  const o=[],zd1=s=>{if(/[\p{L}\d]/u.test(s))for(const x of zBrak(zSieci2(zdP(s),s)))o.push({...x,meal})};let reszta=t,m; // „pizza 700 kcal, cola”: 700 to kalorie pizzy, a nie gramy
  while(m=reszta.match(/^(.*?\d[\s\d]*k?cal[a-z]*\.?)(?![\p{L}\d])\s*(?:[,;.+]|(?:i|oraz|plus|a)(?=\s)|$)?/iu)){
    let s=m[1],i=Math.max(s.lastIndexOf(','),s.lastIndexOf(';'),s.lastIndexOf('+'));if(!/\d/.test(s.slice(0,i)))i=-1;const przed=s.slice(0,Math.max(i,0));s=s.slice(i+1).trim();
    const y=s.match(/^(.*\d.*) (?:i|oraz|plus) (.*)$/i),k=samoK(y?y[2]:s,meal);if(!k||!k.tylko)break; // „skyr 150 g i pizza 700 kcal”
    let nz1='';if(/^\d/.test(s)&&/[a-z.]$/i.test(m[0].trim())){const n=reszta.slice(m[0].length).match(/^(?!(?:z|za|w|na|u|i|oraz|plus|a)\s)\p{L}[^,;+\d]*?(?=\s*(?:[,;+]|\s(?:i|oraz|plus)\s|$))/iu);if(n){nz1=n[0].trim();m[0]+=n[0]}} // „100 kcal banan”
    if(nz1)Object.assign(k,samoK(nz1+' '+s,meal));
    zd1(przed);if(y)zd1(y[1]);o.push({...k,name:/^(U|W|Na) /.test(k.name)?MEALS[meal]+' '+k.name[0].toLowerCase()+k.name.slice(1):k.name,meal,g:100,sure:true});reszta=reszta.slice(m[0].length)}
  zd1(reszta);if(!o.length&&resztki(t))o.push({brak:1,meal,txt:t.trim()});return o} // „resztki z wczoraj”, a wczoraj nie było garnka: niech będzie widać, że tego nie ma na liście
/* „wczoraj na obiad kebab”, „…, a dziś owsianka”: kawałki zdania z dniem, do którego trafią; null, gdy wszystko dotyczy otwartego dnia */
const inneDni=raw=>{const W=!swapItem&&!parItem&&raw.length>5&&dniZ(naPotem(raw));if(!W)return null;KA=KA||kandZ();if(zGarn(raw,addMeal,1))return null;const L=W.map(w=>({txt:w.txt,k:w.dz===null?cur:shift(today(),w.dz)}));return L.some(w=>w.k!==cur)?L:null},
  bezPos=k=>(k>today()?[0,1,2]:[2,1]).find(m=>!day(k).items.some(i=>i.meal===m))??3, // „wczoraj zjadłem pizzę”: brakująca kolacja, potem brakujący obiad
  dzienN=k=>dlabel(k)+(k<shift(today(),-1)||k>shift(today(),1)?', '+dshort(k):'');
const porK=raw=>{if(!/\d/.test(raw))return null;raw=notka(raw);if(inneDni(raw))return null;const D=dzienZ(raw);if(!D&&/\d.*\d\s*k?cal/i.test(raw)&&!swapItem&&!parItem){KA=KA||kandZ();if(zCz(raw,addMeal).length>1)return null}return!D||D.length<2&&D[0].m===addMeal&&!/^\d/.test(D[0].txt)?samoK(raw):D.length<2&&D[0].m===addMeal?samoK(D[0].txt):null}; // „na obiad 700 kcal” przy kolacji trafia do obiadu
/* Gotowanie („gotuję dwa filety i cztery bułki na cztery osoby”) i notatki ze skrótu „Szlif” (core/kuchnia.js). zd.gar: garnki po numerze x.q, każdy z {na, moje, z}; na: 0 znaczy, że ktoś powiedział „dla rodziny”
   i trzeba raz wskazać, ile to osób (potem pamięta fit.osob). Zanim to wiadomo, „Dodaj” nie ma, bo do dnia trafiłby cały garnek. */
const konc=(a,b)=>{const A=short(a).split(' '),B=short(b).split(' ');let n=0; // podpowiedź pod „Pierś z kurczaka pieczona” to samo „smażona”: powtórzony początek nazwy tylko zajmuje miejsce
  while(n<A.length&&nz(A[n])===nz(B[n]||''))n++;if(n===A.length)return A.join(' ');while(n&&/^(na|ze?|we?|do|po|od|bez|i|dla|pod|o)$/i.test(A[n-1]))n--;return A.slice(n).join(' ')};
const zdInne=x=>{const w=x.kan||goly(x.txt||x.name),s=szukaj(w,{moje:[],BASE,L:DB&&DB.L,ile:8}),byl=new Set([nz(short(x.name))]),nowe=a=>{const n=nz(short(a.name));return a.kcal>=0&&!byl.has(n)&&byl.add(n)}; // co jeszcze mogło być na myśli: poprzedni wybór, propozycje, to samo słowo w bazie, podobne jedzenie
  const L=[...s.typo?[]:s.L.map(f=>({name:f.name,g:x.il?x.g:f.n?typG(f):f.g,n:x.il?x.n:1,kcal:f.kcal,p:f.p,f:f.f,c:f.c})),...foodAlts({name:x.name,meal:x.meal??addMeal})],su=a=>/ (surow|such[aey])/.test(nz(a.name));
  return[...x.byl||[],...x.alt||[],...x.inne||[],...L.filter(a=>!su(a)),...L.filter(su)].filter(nowe).slice(0,5)}; // surowe i suche na końcu: na talerzu leży już ugotowane
const ILE_T=/\d|(^| )(dw|trzy|czter|piec|szesc|siedem|osiem|pol |poltor|jeden|jedna|jedno)/,duzo=L=>L.filter(x=>x.il).length>1&&L.reduce((a,x)=>a+(x.brak?0:x.kcal*x.g/100),0)>1200;
/* Wklejony przepis (core/przepis.js): cały garnek i liczba porcji z tekstu, a liczy się jedna porcja. Czego nie zrozumiał albo co nie ma ilości, stoi na dole jako niepoliczone. */
let przM=['',null];const przZ=t=>{if(!ROZ||!t||swapItem||parItem)return null;if(przM[0]!==t)przM=[t,calo(()=>przepis(t),null)];return przM[1]};
function przBox(o,t){KA=KA||kandZ();const L=[],ta=n=>BASE.find(f=>f.name===n);for(const x of o.L){let f=x.name&&ta(x.name),g=x.g;if(x.szuk){const z=calo(()=>zCz(x.szuk,addMeal),[]);if(z.length===1&&!z[0].brak&&z[0].sure&&!z[0].kc&&/\d/.test(x.szuk)){f=surowe(z[0],BASE);g=f.g}}
    const p=f&&L.find(y=>y.name===(x.jako||f.name));if(p){p.g+=g;p.txt+=', '+x.txt}else L.push(f?{txt:x.txt,name:x.jako||f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g,n:1,sure:true,inne:[],il:true,gr:1,q:0,...x.jad?{jad:1}:{}}:{txt:x.txt.replace(/^[\s•*·–—-]+/,''),brak:true,q:0})}
  if(!L.some(x=>!x.brak))return'';let P=L;if(L.some(x=>/^Olej|^Smalec/.test(x.name)&&x.g>200))P=oczysc(L,t,BASE);zd=rozdaj(P,o.na||1,{por:1});alty(zd,1);zd.raw=t;zd.sam=zd.prz=true;zd.gar={0:{na:o.na,moje:1,z:1/(o.na||1),t,o:true,por:true}};return zdHtml()}
let garN=0; // numer garnka w karcie
/* Jeden garnek to jeden posiłek: „na obiad kilogram ziemniaków na cztery osoby, na kolację dwa tosty” dzieli tylko obiad (d: to już sam kawałek). Bez podanych ilości nie ma czego dzielić, więc nie ma też pytania. */
function garRozb(t,k,m,gar,d){const D0=d?null:dzienZ(t,k!==cur?1:0);if(D0&&D0.length>1)return D0.flatMap(x=>garRozb(x.txt,k,x.m>=0?x.m:m,gar,1));
  const G=garnek(t),s=G?G.txt:t,rs=resztki(s),D=!(rs&&(!rs.op&&!(rs.kon&&dalej(rs.kon))||naD(k,()=>zGarn(s,m,1))))&&dzienZ(s,k!==cur?1:0)||[{m,txt:s}],q=garN++,na0=G?G.na:0;
  let L=bezNazwy(D.flatMap(d=>naD(k,()=>zCz(d.txt,d.m>=0?d.m:m))).map(x=>({...x,k,q,...G?{gr:1}:{},il:x.il||!x.brak&&(ILE_T.test(nz(x.txt))||zJaj(x,s)||na0>1&&jedna(x))})),s);
  if(G)L=L.map(x=>x.brak||x.kc||x.il?x:na0>1&&/^pizza/.test(nz(x.name))?{...x,g:x.g*1.6,il:true}:G.moje!==1&&!G.czesc?{...x,g:Math.round(x.g*G.moje),n:1}:x); // „pizza na dwie osoby” to pół całej pizzy, a „zjadłem dwie porcje” lasagne to dwie
  if(!G)L=doKawy(dopisz(L,t,BASE,S.settings.tl),t,S.settings.np);
  const na=G?na0||(G.wie?+lsGet('fit.osob')||0:1):1,P=G?zGarnka(L,t):L;
  if(!L.some(x=>x.il)||na===1&&(G&&G.wie||!duzo(P)))return P;
  gar[q]={na,moje:G?G.moje:1,z:1,t,o:!!G,por:!!(G&&(G.wag||G.czesc))||/porcj|talerz/.test(nz(t)),wag:G&&G.wag};if(!na)return P;gar[q].z=gar[q].moje/na;return rozdaj(P,na,{...gar[q],z:1})}
// surowe, bez kości i bez oleju, który zostaje na patelni
const zGarnka=(L,t)=>oczysc(L.map(x=>x.ch?x:surowe(x,BASE)),t,BASE);
// skrót na iPhonie zbiera obiad i trening do jednych notatek: po zapisaniu jednego od razu otwiera się drugie
const JE=/(^|[^a-z])(kcal|kalori\w*|gram\w*|deko|dag|ml|litr\w*|sniadani\w*|obiad\w*|kolacj\w*|posilk\w*|posilek|przekask\w*|lunch\w*|deser\w*|podwieczor\w*|dokladk\w*|resztk\w*|(z|na)?jad\w*|zjem|jem|jesc|wypi\w*|pije|pic|pilem|pilam)(?![a-z])/, // jedzenie, choć nie wiadomo jakie: „obiad u mamy”, „300 kalorii”
  oJedz=t=>{KA=KA||kandZ();const A=zCz(t,0),cale=A.every(x=>!x.brak),ile=n=>(nz(n).replace(/\(.*/,'').match(/[a-z]{3,}/g)||[]).length,L=A.filter(x=>!x.brak&&(!x.szuk||cale&&goly(x.txt).length>3&&ile(goly(x.txt))*3>=ile(x.name)&&maWsz(x.name,goly(x.txt))));return L.some(x=>x.sure)?2:L.length||JE.test(nz(t))?1:0},zNot=raw=>TZ.zNotatek(raw,oJedz),notO=()=>S.settings.kuch!==undefined||S.settings.kuchT!==undefined;
function dalejN(raw,tr){const N=zNot(raw),T=N.tr[0],n=nastepnyPosilek();if(T&&(tr||!N.jedz.length))A.tzMow({...T,not:raw});else if(N.jedz.length){A.add({m:n<0?3:n});$('#q').value=raw;flist()}else return 0;return 1} // tr: najpierw trening; 0: wszystko już zapisane
const JUZN='Te notatki są już zapisane';
function kuchBox(raw){if(swapItem||parItem)return null;KA=KA||kandZ();const gar={};let L;garN=0;
  if(saNotatki(raw)){const{jedz:N,tr}=zNot(raw);L=N.flatMap(n=>garRozb(n.txt,n.k,n.m,gar));if(!N.length||tr.length&&!L.some(x=>!x.brak)){zd=[];zd.sam=true;return tr.length?obcy('To brzmi jak trening.','notTr','Zapisz w treningu'):'<div class="card"><div class="empty">Te notatki są już w dzienniku.</div></div>'}L.ts=N.reduce((a,n)=>n.ts>a?n.ts:a,'');if(tr.length)L.not=raw}
  else{const W=inneDni(raw)||[{txt:raw,k:cur}];if(!zdPot&&!W.some(w=>garnek(w.txt)))return null;L=W.flatMap(w=>garRozb(w.txt,w.k,w.k===cur?addMeal:bezPos(w.k),gar));
    const rs=W.length===1&&W[0].k!==cur&&L.some(x=>!x.brak)&&/(?:^|[ ,])dzi(?:ś|siaj)(?: (?:na|z?jadł[ae]m|śniadanie|obiad|kolację))* (?:resztę|resztki|to samo)(?: na (?:śniadanie|obiad|kolację))?[.!]*$/iu.exec(raw),rm=rs&&/ (ś|o|k)(?:niad|biad|olac)/i.exec(rs[0]);if(rs)L=[...L,...L.filter(x=>!x.brak).map(x=>({...x,k:cur,meal:rm?{ś:0,o:1,k:2}[rm[1]]:addMeal}))]} // „wczoraj gotowałem…, a dziś zjadłem resztę”: druga taka sama porcja
  if(!L.some(x=>!x.brak))return null;alty(L,gar);zd=L;zd.raw=raw;zd.gar=gar;zd.sam=true;return zdHtml()}
const garUw=x=>{const n=nz(x.name),t=x.n>1&&x.n%1===0&&x.g>0&&!x.ch&&!x.kc?`${x.n} × ${gf(x.g/x.n)} g`:x.dop?'dopisane':x.cs?x.cs>1?'z dokładką':'bez reszty':x.wsi?'tyle wsiąka':!x.jad?'':/^ziemniak/.test(n)?'bez obierek':/^(skrzydel|udk|podudz|zeberk)/.test(n)?'bez kości':'';return t&&`<small>${t}</small>`}; // dlaczego z kilograma na cztery osoby jest 200 g, a nie 250
const garMoje=()=>zd.gar&&zd.every(x=>x.brak||(zd.gar[x.q]||{}).na>1); // cała karta to garnek na kilka osób: przycisk mówi, że gramy są już podzielone
const garHtml=q=>{const g=zd.gar&&zd.gar[q];if(!g)return'';if(g.wag)return`<div class="gar"><p>Twoje ${gf(g.wag[0])} z ${gf(g.wag[1])} g</p></div>`;const N=[1,2,3,4,5,6];if(zd.prz&&!g.na)N.push(8,10,12);if(g.na>6)N.push(g.na);return`<div class="gar"><p>${g.moje!==1?`Na ile porcji? Jesz ${d1(g.moje)}`:g.por?'Na ile porcji?':'Dla ilu osób?'}</p><div class="chips">${N.map(n=>`<button data-a="zdNa" data-q="${q}" data-n="${n}" aria-pressed="${g.na===n}">${n}</button>`).join('')}</div></div>`};
const zdrowe=n=>{KA=KA||kandZ();return!DB||slowoZ(DB.L,n)||znane(n,KA)}; // słowo z jakiejś nazwy, więc telefon dobrze usłyszał
function zdBox(raw,nic){ // nic: wyniki zwykłego szukania, gdy jest puste albo niepewne; wtedy starczy jedno danie, które zdanie zna („sałatka z fetą”, „spaghetti z sosem bolońskim”). Kilka produktów w jednym zdaniu (mikrofon na klawiaturze albo pisanie): lista do sprawdzenia i jedno „Dodaj”
  zd=null;if(raw.length<6&&!zdPot||swapItem||parItem)return'';if(nicZj(raw)){zd=[];zd.sam=true;return'<div class="card"><div class="empty">Nic do zapisania.</div></div>'}raw=naPotem(zwNa(potoczne(prosc(saNotatki(raw)?raw:notka(raw)))));if(/mieni/i.test(raw)&&!/(jak|co) (przed)?(wczoraj|zwykle)/i.test(raw)){KA=KA||kandZ();raw=zamienNa(raw,w=>stem(w),jednaR)}let zle=[];if($('#sheet.mow')||/\S\s+\S+\s+\S/.test(raw)){const y=slysze(raw,zdrowe);raw=y.t;zle=y.nowe}KA=KA||kandZ();const rk=resztki(raw),rg=rk&&!(rk.kon&&garnek(raw))&&zGarn(raw,addMeal,1),kb=rg?null:kuchBox(raw);if(kb!==null)return kb;const W=rg?null:inneDni(raw),D=rg?[{m:addMeal,txt:raw},0]:W?W.flatMap(w=>(dzienZ(w.txt,1)||[{m:-1,txt:w.txt}]).map(d=>({...d,k:w.k}))):dzienZ(raw)||(jakWczoraj(raw,addMeal)||/\d\s*k?cal/i.test(raw)&&zCz(raw,addMeal).some(x=>x.kc)?[{m:addMeal,txt:raw},0]:null);if(D)D.forEach(d=>{if(d&&/^\d{3,4}\.?$/.test(d.txt))d.txt=parseInt(d.txt)+' kcal'}); // „śniadanie 400, obiad kebab 700 kcal, kolacja 500”
  const dop=L=>doKawy(dopisz(L,raw,BASE,S.settings.tl),raw,S.settings.np),res=D?D.flatMap(d=>d?naD(d.k,()=>zCz(d.txt,d.m>=0?d.m:d.k&&d.k!==cur?bezPos(d.k):addMeal)).map(x=>d.k?{...x,k:d.k}:x):[]):zSieci2(zdP(raw),raw),zn=D?res:zBrak(res),dwie=!D&&zn.length===1&&zn[0].ilz||!D&&$('#sheet.mow')&&/,| i | oraz | plus |\+/.test(raw)&&zn.length>1&&zn.some(x=>!x.brak)||!D&&(/,| i | oraz | plus |\+/.test(raw)||res.some((x,i)=>i&&x.ob==='z')&&/^(chleb|bulk|bajg|tost)/.test(nz(res[0].name||'')))&&res.length>1&&res.some(x=>x.brak)&&zn.length>1&&zn.every(x=>!x.brak)&&!res.some(x=>x.brak&&/^\S+ow[aey]$/.test(x.txt))||!D&&daniaZ(raw,zn),p=D?res.some(x=>!x.brak||x.nic)?W||D.length>1?2:1:0:res.some(x=>x.pz||x.cs)||zn.some(x=>x.za&&!x.brak)?2:posilek(raw,res)||(dwie||$('#sheet.mow')&&res.length>1&&res.every(x=>!x.brak)&&res.some(x=>x.sure)&&!res.some((x,i)=>i&&(x.ob==='z'||res.findIndex(y=>y.name===x.name)<i))?1:0),q=nz(raw),jest=n=>{const i=n.indexOf(q);return i>=0&&!/[\p{L}\d%]/u.test(n[i+q.length]||'')};
  if((nic?!zamiastListy(raw,res,nic):!p)||p===1&&(BASE.some(f=>jest(nz(f.name)))||Object.values(S.foods).some(f=>jest(nz(f.name)))||!nic&&DB&&DB.L.some(f=>jest(f.n))))return''; // „sos do spaghetti”, „pizza cztery sery”: jeden produkt o takiej nazwie, więc zwykłe szukanie
  const zt=dop(zn);if(zle.length)zt.forEach(x=>{if(!x.brak&&zle.some(w=>nz(x.txt||'').split(/[^a-z]+/).includes(w)))x.sl=1,x.sure=false});alty(zt);zd=zt;zd.raw=raw;zd.sam=D&&p>1;if(!D){zt.forEach(x=>{x.q=0;x.il=x.il||!x.brak&&ILE_T.test(nz(x.txt))});if(duzo(zt))zd.gar={0:{na:1,moje:1,z:1,t:raw}}}return zdHtml()}
const gd=x=>(x.k||cur)+'|'+(x.meal??addMeal);
/* Tytuł „Dodaj” to wybór posiłku: niewidoczny <select> na nagłówku, więc wpisany tekst zostaje. Nie ma go przy zamianie i paragonie, ani gdy posiłek nazwało samo zdanie. */
const mpo=()=>`<select id="mpo" aria-label="Posiłek">${kolej(cur).map(m=>`<option value="${m}"${m===addMeal?' selected':''}>${MEALS[m]}</option>`).join('')}</select>`;
function mpZm(m){const h=$('#sheet h2'),t=MEALS[m];if($('#zdl'))for(const x of zd)if(x.meal===addMeal)x.meal=m;addMeal=m;KA=null;h.dataset.t=h.textContent=/^Dziś, /.test(h.dataset.t||h.textContent)?'Dziś, '+t.toLowerCase():t;flist()}
function zdTyt(jest){ // tytuł okna mówi, dokąd to trafi: „na kolację dwa jajka” w oknie „Obiad” to „Kolacja”, a kilka posiłków naraz to dzień
  const h=$('#sheet h2'),mp=$('#mpo');if(!h||parItem||swapItem)return;h.dataset.t??=h.textContent;const M=jest?[...new Set(zd.map(gd))]:[],D=[...new Set(M.map(m=>m.split('|')[0]))],[k,m]=(M[0]||'').split('|');
  const zw=!M.length||M.length===1&&M[0]===cur+'|'+addMeal;if(mp)mp.hidden=!zw;h.textContent=zw?h.dataset.t:M.length===1?(k!==cur?dzienN(k)+' · ':'')+MEALS[m]:D.length>2?'Kilka dni':D.map(dzienN).join(' i ')}
const zdG=(j,v)=>{const x=zd[+j];if(!x)return;if(x.g0)x.g0*=v/x.g;if(!x.alt||/ilość/.test(x.spr))x.sure=true;Object.assign(x,{gp:x.gp||x.g,g:v,ch:1,pw:1})}, // nowa ilość rzeczy z listy
  zdWpis=el=>{const v=num(el.value),x=zd&&zd[+el.dataset.j];if(!x||!(v>0))return;if(v>LIM.g)return void(el.value=gf(x.g));zdG(el.dataset.j,v);el.closest('.row').querySelector('.kc').textContent=r(x.kcal*v/100);zdPam();const b=$('#zdl [data-a=zdAdd]');if(b)b.textContent=zdDod()}; // wpisywane gramy liczą się od razu, a lista rysuje się na nowo dopiero po wyjściu z pola, bo inaczej znikałoby pod palcem
/* Poprawki zostają, gdy ktoś dopisze coś do zdania. Wiersz z tego samego kawałka tekstu (kl: kawałek, nazwa, który z takich samych) bierze dotychczasową ilość i zamianę, usunięty nie wraca, a wybrana liczba osób się nie cofa.
   Poprawka żyje, dopóki jej kawałek stoi w tekście albo ktoś tylko dopisuje na końcu. Gdy z kawałka jest jeden wiersz, nazwa może być już inna (doszła duża baza). zdZm: {W: poprawione wiersze, w tym usunięte (x: 0), na: liczba osób na garnek}. */
let zdZm=null;
const zdKl=()=>{const n={};for(const x of zd){const f=nz(x.txt||''),k=f+'|'+x.name;n[k]=(n[k]||0)+1;x.kl??=[f,x.name,n[k]]}return f=>zd.filter(x=>x.kl&&x.kl[0]===f).length},
  zdPam=(usu,na)=>{const a=nz(zd.txt||''),P=zdZm=zdZm||{W:new Map,na:{}},wez=(x,co)=>x.kl&&P.W.set(x.kl.join('|'),{x:co,a,kl:x.kl,sam:x.kl[0]&&zd.filter(y=>y!==x&&y.kl&&y.kl[0]===x.kl[0]).length===0});for(const x of zd)if(x.pw)wez(x,x);if(usu)wez(usu,0);if(na)P.na[na]={n:zd.gar[na].na,a}},
  zdZyje=t=>{if(!zdZm)return;const T=nz(t),od=e=>T.startsWith(e.a);if(!T){zdZm=null;return}for(const[k,e]of zdZm.W)if(!od(e)&&!(e.kl[0]&&T.split(e.kl[0]).length>e.kl[2]))zdZm.W.delete(k);for(const q in zdZm.na)if(!od(zdZm.na[q]))delete zdZm.na[q]},
  zdOs=(q,n)=>{const g=zd.gar[q],o=zd;let L=o.filter(x=>x.q==q),i=0;if(n>1&&!g.o){L=zGarnka(L,g.t);g.o=true}L=rozdaj(L,n,{...g,z:g.z});Object.assign(g,{na:n,z:g.moje/n});o.forEach((x,j)=>{if(x.q==q){o[j]=L[i++];if(!x.alt)o[j].sure=true}})};
function zdZost(){const ile=zdKl();if(!zdZm||zd.prz)return 0;let b=0;for(const q in zdZm.na)if((zd.gar||{})[q]&&zd.gar[q].na!==zdZm.na[q].n){zdOs(q,zdZm.na[q].n);b=1}
  const W=x=>x.kl&&(zdZm.W.get(x.kl.join('|'))||[...zdZm.W.values()].find(e=>e.sam&&e.kl[0]===x.kl[0]&&ile(x.kl[0])===1)),zost=zd.some(x=>!x.brak&&W(x)?.x!==0); // gdyby po usunięciu nic nie zostało, lista stoi, jak była
  for(let i=zd.length;i--;){const x=zd[i],e=W(x);if(!e)continue;if(e.x){if((e.x.g0==null)!==(x.g0==null)||e.x.cz!==x.cz)continue;zd[i]={...e.x,k:x.k,meal:x.meal,q:x.q,kl:x.kl};b=1}else if(zost){zd.splice(i,1);b=1}}
  return b}
const zdRys=()=>{zd.popr=1;zdPam();$('#zdl').innerHTML=zdHtml();zdTyt(1)}; // tylko po stuknięciu na liście, więc od tej chwili są w niej czyjeś poprawki
const zwHtml=m=>{const j=zd.findIndex(x=>x.zwA&&gd(x)===m),b=j<0?null:zd[j].zwA;return b?`<div class="chips zda"><button data-a="zdZw" data-j="${j}">Albo: ${esc(zestaw(b))} · ${r(b.reduce((a,x)=>a+x.kcal*x.g/100,0))} kcal</button></div>`:''}; // drugi zwykły zestaw
// czego Szlif nie zna: jedna linijka na dole, a kalorie dopiero po stuknięciu w słowo
const nieRoz=m=>{const L=zd.map((x,j)=>x.brak&&!x.nic&&!x.otw&&gd(x)===m?`<button data-a="zdBr" data-j="${j}">${esc(x.txt)}</button>`:'').join('');return L&&`<div class="chips zda nrz"><span>${zd.prz?'Niepoliczone:':'Nie rozumiem:'}</span>${L}</div>`};
const zdDod=()=>{const L=zd.filter(x=>!x.brak);return`Dodaj ${garMoje()?'swoją porcję':pl(L.length,'produkt','produkty','produktów')} · ${r(L.reduce((a,x)=>a+x.kcal*x.g/100,0))} kcal`};
function zdHtml(){const L=zd.filter(x=>!x.brak),k=x=>x.kcal*x.g/100;if(!L.length&&!zd.some(x=>x.nic))return'';
  const M=[...new Set(zd.map(gd))],dzien=M.length>1,inny=zd.some(x=>x.k&&x.k!==cur); // „na śniadanie…, na obiad…”: każdy posiłek pod swoją nazwą, a przy innym dniu także z dniem; jeden posiłek ma nazwę w tytule okna
  return M.map(m=>`${dzien?`<p class="fh">${inny?dzienN(m.split('|')[0])+' · ':''}${MEALS[m.split('|')[1]]}</p>`:''}${zd.gar?[...new Set(zd.filter(x=>gd(x)===m).map(x=>x.q))].map(garHtml).join(''):''}<div class="card">${zd.map((x,j)=>gd(x)!==m||x.brak&&!x.nic&&!x.otw?'':x.brak?`<div class="row"><div>${esc(x.txt)}<small>${x.nic===2?'jeszcze nie wiem, co zwykle jesz':x.nic===3?'nie było tego osobno w tamtym posiłku':x.nic?'nic tu nie ma':'nie znam, ile to mniej więcej kcal?'}</small></div></div>${x.nic?'':`<div class="chips zda">${[100,200,300,500,700].map(v=>`<button data-a="zdKc" data-j="${j}" data-v="${v}">${v}</button>`).join('')}</div>`}`:`<div class="row qa it">${x.kc?`<div class="qx">${esc(x.name)}</div>`:`<button class="qx" data-a="zdIn" data-j="${j}" aria-expanded="${!x.sure&&!!x.alt||!!x.inn}">${esc(x.name)}${x.sure||x.cs&&/ilość/.test(x.spr)?garUw(x):'<small>'+x.spr+'</small>'}</button>${pas('zd',gf(x.g),'g',`data-j="${j}"`)}`}<b class="kc">${r(k(x))}</b><button class="ib" data-a="zdDel" data-j="${j}" aria-label="Usuń: ${esc(x.name)}">${IC.x}</button></div>${x.sure&&!x.inn||!x.alt?x.sure||!x.ile?'':`<div class="chips zda">${x.ile.map(v=>`<button data-a="zdIl" data-j="${j}" data-v="${v}">${v} g</button>`).join('')}</div>`:`<div class="chips zda">${x.alt.map((a,i)=>`<button data-a="zdAlt" data-j="${j}" data-i="${i}" aria-label="${esc(short(a.name))}">${esc(konc(a.name,x.name))}</button>`).join('')}</div>`}`).join('')}${zwHtml(m)}${nieRoz(m)}</div>`).join('')+(L.length&&!Object.values(zd.gar||{}).some(g=>!g.na)?`<div class="zds">${zd.not?potemH('trening z tych notatek'):zdPot?potemH('trening',zdPot):''}<button class="btn wide" data-a="zdAdd">${zdDod()}</button></div>`:'')}
/* Dyktowanie wpada słowo po słowie. Urwana końcówka („…i dwa”, „…z”), rzecz niepewna i zwykłe wyniki szukania czekają na chwilę ciszy, żeby lista nie migała tym, czego nikt nie powiedział.
   mowZ: zegar ciszy; mowL: tekst, z którego jest lista na ekranie. Po ciszy końcówka wraca, chyba że to sama liczba, z którą nic nie da się zrobić. */
const LICZ=/\d+([.,]\d+)?|pół|półtor[aej]j?|jed(en|n[aąeo]|nego|nej)|dw(a|ie|óch|adzieścia)|trz(y|ech)|czter(y|ech)|pi[ęe](ć|ciu)|sze[śs](ć|ciu)|siedem|siedmiu|osiem|ośmiu|dziewi[ęe](ć|ciu)|dziesi[ęe](ć|ciu)|sto/iu,URWANE=RegExp(`(^|[\\s,])(${LICZ.source}|z|ze|i|na|do|w|we|po|a|ale|nie|oraz|bez|od|dla)[\\s,.]*$`,'iu'),bezU=t=>{while(URWANE.test(t))t=t.replace(URWANE,'');return t.trim()};
let mowZ=0,mowL='',zdPot='';const mowJ=()=>{const v=$('#q').value,m=$('#sheet.mow')&&!saNotatki(v)&&!przZ(v.trim())?TZ.mieszane(v,oJedz):null;zdPot=m?m.tr:'';return m?m.jedz:v},mowCo=trwa=>{const t=mowJ().trim(),u=przZ(t)?t:bezU(t);if(trwa||!LICZ.test(t.slice(u.length)))return u;const z0=zd,ok=calo(()=>zdBox(kalorie(t)),'')&&!zd.some(x=>x.brak&&!bezU(x.txt));zd=z0;return ok?t:u},mowTrwa=()=>{if(!$('#sheet.mow'))return;if(poczeka(mowTrwa)){if(ROZ&&!bezU($('#q').value.trim())){zd=null;cand=[];$('#fl').innerHTML=$('#on').innerHTML=''}return}flist(1);mowZ=setTimeout(()=>{mowZ=0;if($('#sheet.mow')){if(!$('#zdl')||mowCo()!==mowL)flist();pewne('#fl','zdAdd')}},700)},
  pewne=(l,a)=>{const b=$(`${l} [data-a=${a}]`);if(b&&!b.disabled&&!$(l+' .zda'))b.classList.add('bum')}; // cisza i nic do sprawdzenia: przycisk podskakuje raz, czyli „zrozumiane, możesz dodać”
/* Zdjęcie jedzenia: model w telefonie podaje pięć najbliższych dań, jedno stuknięcie wpisuje. oko: {v: wektor zdjęcia, L: nazwy}; póki trwa liczenie, v jest puste.
   Wskazane danie zostaje w pamięci jako wektor (fit.oko), więc przy podobnym zdjęciu od razu jest na górze. Samo zdjęcie nigdzie się nie zapisuje. */
let oko=null,okoM=0;
const okoL=()=>{const rc=recents(addMeal),W=[...rc,...Object.values(S.foods).map(f=>({...f,src:'moje',own:1})),...BASE],o=[];for(const n of oko.L){const q=nz(n),f=W.find(x=>nz(x.name)===q&&!x.kc);if(f)o.push({...f,g:f.g||typG(f)});if(o.length>4)break}return o};
function okoUcz(n){okoW=null;if(!oko||!oko.v||!$('#shade.on'))return;const b=lsGet('fit.oko')||'';lsSet('fit.oko',naTekst(zapisz(zTekstu(b),oko.v,n)));okoW=()=>{lsSet('fit.oko',b);okoW=null}}
async function okoFoto(file){
  A.add({m:okoM});const my=oko={v:null,L:[]},q=$('#q');let nowy=false;try{await aparat();nowy=!await OKO.wPamieci()}catch(e){}if(oko!==my||!q.isConnected)return;
  $('#sheet .top h2').textContent='Co to jest?';$('#sheet .btns').remove();q.placeholder='Coś innego? Wpisz';
  q.insertAdjacentHTML('beforebegin','<div class="pfo okz" id="okz"></div><p class="cap" id="oks" role="status" style="padding-left:0"></p>');flist();
  const st=$('#oks'),fo=$('#okz'),im=new Image,u=URL.createObjectURL(file),say=h=>{if(st.isConnected)st.innerHTML=h?'<span class="spin"></span> '+h:''};im.alt='Twoje zdjęcie';im.onerror=()=>{fo.hidden=true};im.onload=()=>URL.revokeObjectURL(u);im.src=u;fo.append(im);say('Patrzę');
  let v=null;try{v=await OKO.wektor(file,nowy?(a,z)=>say(a==null?'Patrzę':`Pobieram rozpoznawanie: ${r(a)} z ${r(z)} MB, tylko za pierwszym razem`):a=>{})}catch(e){}
  if(oko!==my)return;if(!v){oko=null;st.textContent=await brakP(OKO)?'Do pierwszego zdjęcia potrzebny jest internet. Wpisz albo powiedz, co to.':'Nie udało się obejrzeć zdjęcia. Wpisz albo powiedz, co to.';return flist()}
  const {W,nazwy}=await OKO.opisy(),jest=new Set;for(let i=0;i<60;i++)for(const x of day(shift(today(),-i)).items)jest.add(nz(x.name));
  const w=wybierz(v,W,nazwy,{jadl:n=>jest.has(nz(n)),znane:zTekstu(lsGet('fit.oko'))});if(oko!==my)return;
  my.v=v;my.L=w.nic?[]:w.L;st.textContent=w.nic==='paragon'?'To wygląda na paragon. Wczytasz go w Dodaj › Skanuj.':w.nic==='etykieta'?'To wygląda na etykietę. Wczytasz ją w Dodaj › Skanuj.':w.nic?'Nie widzę tu jedzenia. Wpisz albo powiedz, co to.':'';flist();if(!w.nic)drg()}
function flist(trwa){ // trwa: ktoś jeszcze mówi
  if(!ROZ&&$('#q')?.value.trim())return void rozum().then(()=>{if($('#fl')&&$('#q'))flist()},()=>{});
  clearTimeout(mowZ);mowZ=0;const mow=$('#sheet.mow'),zd0=zd,cand0=cand,txt=mow&&ROZ?mowCo(trwa):($('#q')?.value||'').trim();
  zdZyje(txt);if(!mow)zdPot='';const prz=przZ(txt);if(mow&&txt&&!prz&&!zdPot&&!saNotatki($('#q').value)&&TZ.czyTrening($('#q').value)){zd=null;cand=[];$('#on').innerHTML='';$('#fl').innerHTML=obcy('To brzmi jak trening.','mowTr','Zapisz w treningu');return zdTyt()} // mikrofon wygląda na obu zakładkach tak samo, więc łatwo powiedzieć nie temu
  if(mow&&!txt){zd=null;cand=[];$('#fl').innerHTML=$('#on').innerHTML='';return zdTyt()}
  if(zd?.popr&&zd.txt===txt&&$('#zdl'))return $('.zdg input:focus')?0:zdRys(); // ten sam tekst: poprawiona lista zostaje, gdy dojdzie duża baza albo zmieni się posiłek
  if(prz){const h=przBox(prz,txt);if(h){cand=[];mowL=zd.txt=txt;$('#q').style.maxHeight='96px';$('#fl').innerHTML=`<div id="zdl">${h}</div>`;$('#on').innerHTML='';return zdTyt(1)}}
  const raw=kalorie(txt),pop=zdPot||!raw?'':calo(()=>popZ(raw),'');if(pop){zd=null;cand=[];mowL=txt;$('#fl').innerHTML=pop;$('#on').innerHTML='';return zdTyt()}
  if(trwa&&!zdPot&&/^(na )?(drugie śniadanie|śniadanie|obiad|kolacj[ęa]|przekąsk[ęi]|podwieczorek|lunch|deser)$/i.test(raw))return; // „na śniadanie…”: jedzenie dopiero padnie
  const kc=zdPot||!raw||saNotatki(raw)?null:calo(()=>porK(raw),null),q=nz(raw),rc=recents(addMeal,null,q||parItem||swapItem?'':cur).map(naRaz),own=Object.values(S.foods).map(f=>({...f,src:'moje',own:1}));
  const fv=favList(rc),kup=parItem?[]:kupLista(addMeal).map(f=>({...f,fav:isFav(f.name)?1:0,szuk:q?1:0})),nk=q?0:kup.length>10&&!kupAll?8:kup.length; // kupione z paragonu: pierwsza grupa, przy szukaniu na początku
  const zb=kc||!raw?'':calo(()=>zdBox(raw),''),w=q&&!(zb&&(zd.sam||mow))?szukaj(raw,{moje:[...kup,...fv,...own,...rc],BASE,L:DB&&DB.L}):null,z=zb||(!kc&&w&&(!w.L.length||/\s\S/.test(raw)&&(!(w.s<33)||w.s>=25&&w.L.slice(0,3).every(f=>f.n)))?calo(()=>zdBox(raw,w),''):''),typo=w&&w.typo&&!z&&!kc&&(DB||!dbP),bylo=new Set;
  cand=w?w.typo&&!typo?[]:w.L:zb?[]:[...kup.slice(0,nk),...fv,...rc.slice(0,12),...own].filter(f=>{const n=nz(f.name);return!bylo.has(n)&&bylo.add(n)}).slice(0,60);
  if(kc)cand=[kc,...kc.tylko?[]:cand];
  cand=cand.map(f=>{if(f.n)return{...f,g:typG(f)};const s=q&&f.rc?jednaSzt(q,f,unitsOf(f.name)):0;return s?{...f,g:s}:f}); // w bazie porcji często nie ma; „jajko” po trzech jajkach to jedno, „jajka” to trzy
  if(oko&&!q&&!parItem&&!swapItem){cand=okoL();$('#on').innerHTML='';$('#fl').innerHTML=addedBox()+(cand.length?`<div class="card">${cand.map((f,i)=>rowFood(f,i)).join('')}</div>`:'');return}
  const fromDB=q&&cand.some(f=>f.n),nf=q?0:nk+cand.slice(nk).filter(f=>f.fav).length,rows=(a,b)=>cand.slice(a,b).map((f,j)=>rowFood(f,a+j)).join('');
  if(trwa&&(!z||zd.length&&(zd.at(-1).brak||!zd.at(-1).sure))){zd=zd0;cand=cand0;return} // zostaje to, co już widać
  if(z){mowL=zd.txt=txt;$('#fl').innerHTML=`<div id="zdl">${zdZost()?zdHtml():z}</div>`+(cand.length&&!zd.sam&&!$('#sheet.mow')&&!(zd.length>1&&zd.every(x=>x.sure))?`<p class="fh">Albo jeden produkt</p><div class="card">${rows(0,cand.length)}</div>`:'');$('#on').innerHTML='';return zdTyt(1)} // posiłek na górze, zwykłe wyniki dalej pod nim
  zdTyt();
  $('#fl').innerHTML=stolSzuk(raw)+(q?'':addedBox()+propL())+(nf?(nk?`<p class="fh">Kupione ostatnio</p><div class="card">${rows(0,nk)}${nk<kup.length?`<button class="row" data-a="kupAll"><div>Pokaż wszystkie (${kup.length})</div></button>`:''}</div>`:'')+(nf>nk?`<p class="fh">Ulubione</p><div class="card">${rows(nk,nf)}</div>`:'')+`${cand.length>nf?`<p class="fh">Ostatnio jedzone</p><div class="card">${rows(nf,cand.length)}</div>`:''}`
    :cand.length?(typo?`<p class="cap fhint">Nic nie pasuje dokładnie. Podobne nazwy:</p>`:'')+`<div class="card">${rows(0,2)}${kcRow(q,w)}${rows(2,cand.length)}</div>`:!q?'':`<div class="card"><div class="empty">${DB?'Nie mam tego w telefonie.'+(swapItem||parItem?'':` Ile to mniej więcej kcal?<div class="chips" style="justify-content:center">${kcCh([300,500,700,900])}</div>`):'<span class="spin"></span> Wczytuję bazę produktów'}</div></div>`);
  if(onQ!==txt||!$('#on .empty,#on .card'))$('#on').innerHTML=(raw.length>1&&!kc?`<button class="btn sec2 wide" data-a="online">Szukaj w bazie online</button>`:'')+(fromDB?`<p class="cap" style="padding-left:0">Dane między innymi z Open Food Facts. Sprawdź z etykietą.</p>`:'');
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
  let t='',err=0;try{await aparat();t=await czytajZdjecie(file,q=>{if(q.cz!=null)bar(q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam zdjęcie: ${r(q.cz*100)}%`)},undefined,zrzut)}catch(e){err=1}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;if(t&&await parRead(t))return;
  fo.hidden=true;if(lab)lab.hidden=false;$('#prw').hidden=false;st.textContent=err?(await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i wybierz zdjęcie jeszcze raz.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wklej tekst z paragonu.'):'Nie widzę produktów na tym zdjęciu. Zrób je z bliska i w dobrym świetle.'}
const wpadaj=(box,co)=>{box.querySelectorAll(co).forEach((x,i)=>{if(i<14){x.style.setProperty('--i',i);x.classList.add('wp')}})}; // wiersze wpadają po kolei, tylko raz po wejściu
const parDraw=i=>{const el=$('#pr'+i);if(el)el.outerHTML=parRow(par.L[i],i);parBtn()};
function parPick(f){const i=parItem.i;parItem=null;if(!par||!par.L[i])return close();const l=par.L[i],k=l.m.findIndex(x=>nz(x.name)===nz(f.name));
  if(k>=0)l.c=k;else{l.m=[f,...l.m].slice(0,4);l.c=0}l.ruszone=1;parShow(par.y||0)}
async function parRead(t){ // tekst paragonu → ekran sprawdzenia; false, gdy nie ma w nim produktów
  await aparat();if(!pozycje(t).length)return false;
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
  let l=null,o=null;try{await aparat();l=await kawalki(file,q=>{if(q.cz!=null)fo.style.setProperty('--cz',q.cz);say(q.mb!=null?`Pobieram czytnik: ${r(q.mb)} z ${r(q.z)} MB, tylko za pierwszym razem`:`Czytam etykietę: ${r(q.cz*100)}%`)},undefined,kadr,gdzie);o=etykieta(l)}catch(e){}
  URL.revokeObjectURL(u);lsSet('fit.ocr','');if(!st.isConnected)return;
  if(o){ety={o,im:l.widok,nm};etyShow();drg();return}
  fo.hidden=true;newName=nm||newName;st.textContent=l?'Nie widzę tabeli na tym zdjęciu. '+etyRada:await brakP()?'Do pierwszego zdjęcia potrzebny jest internet. Połącz się i spróbuj jeszcze raz albo wpisz liczby.':'Nie udało się odczytać zdjęcia. Spróbuj jeszcze raz albo wpisz liczby.';
  $('#etb').innerHTML=etyIn('Zrób zdjęcie jeszcze raz')+etyGal()+'<button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>'}
const etyNazwa=()=>{const n='Z etykiety, '+dshort(today())+' '+hm(Date.now());let i=1;while(Object.values(S.foods).some(f=>f.name===n+(i>1?` (${i})`:'')))i++;return n+(i>1?` (${i})`:'')}; // dwa zdjęcia w tej samej minucie to dwa produkty
const etyPor=n=>ety.o.porcje[0]||(n?regula(n,ety.o.kcal).g:100); // na opakowaniu nie ma porcji: zwykła z nazwy, jak przy produkcie wpisanym ręcznie
function etyShow(){const{o,im}=ety,ml=o.ml?'ml':'g',inne=parItem||swapItem,nm=ety.nm||newName,G=[...new Set([...o.porcje,100])]; // przy zamianie i paragonie liczy się tylko produkt, porcja jest już znana
  sheet(inne?'Etykieta':'Dodaj do: '+MEALS[addMeal],`<div class="etw" id="etw"></div><p class="cap" id="ett" style="padding-left:0" role="status">${o.spr.length?(o.spr.length>1?'Zaznaczonych liczb nie widać dobrze. Porównaj je ze zdjęciem.':'Zaznaczonej liczby nie widać dobrze. Porównaj ją ze zdjęciem.'):`Na 100 ${ml}. Porównaj ze zdjęciem.`}</p><div class="mr">${ETY.map(([id,lab,u,k,w])=>`<div class="mrr${o.spr.includes(k)?' spr':''}"><label for="${id}">${lab}${o.spr.includes(k)?'<b>sprawdź</b>':''}</label>${nbx(id,nbFmt(id,o[k]),lab,u,w)}</div>`).join('')}</div>${inne?'':`<div class="mrr etg"><label for="eg">Porcja</label>${nbx('eg',nbFmt('eg',etyPor(nm)),'Porcja',ml,3.6)}</div>${o.porcje.length>1?`<div class="chips">${G.map(g=>`<button data-a="etySet" data-g="${g}">${g} ${ml}</button>`).join('')}</div>`:''}`}<label for="etn">Nazwa, można pominąć</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(nm)}" placeholder="np. Skyr waniliowy">${etyIn('Zrób zdjęcie jeszcze raz',' ghost')}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>`,'',null,'ety');
  if(im){im.setAttribute('role','img');im.setAttribute('aria-label','Tabela ze zdjęcia');$('#etw').append(im)}else $('#etw').hidden=true;etyUpd()}
/* ---------- własny produkt ----------
   Człowiek podaje nazwę (zwykle jest już z pola „Szukaj”) i ewentualnie kalorie. Resztę podpowiadają podobne produkty (core/zgadnij.js), a każda poprawka palcem dopasowuje to, czego nikt nie ruszył.
   Te same pola co przy zdjęciu etykiety, więc zapisuje je to samo etyAdd. ety: {wl: 1, nm, id: gdy poprawiam zapisany produkt, rec: liczby człowieka, z: podpowiedź} */
const RECK={ek:'kcal',ep:'p',ef:'f',ec:'c',eg:'g'};
let zgL=null;const zgBaza=()=>(zgL&&zgL.db===DB?zgL:zgL={db:DB,L:[...BASE,...(DB?DB.L:[])]}).L;
function wlShow(){const w=ety,inne=parItem||swapItem,rz=(id,lab,u,k)=>`<div class="mrr"><label for="${id}">${lab}</label>${nbx(id,'',lab,u,k,' ')}</div>`;
  sheet(w.id?'Popraw produkt':'Własny produkt',`<label for="etn">Nazwa</label><input id="etn" maxlength="90" autocomplete="off" value="${esc(w.nm)}" placeholder="np. Leczo z cukinią"><div id="wlp"><div class="mr">${inne||w.id?'':rz('eg','Porcja','g',3.6)}${rz('ek','Kalorie na 100 g','kcal',4.6)}</div><button class="wlm" data-a="wlMak" id="wlb"></button><div class="mr" id="wlr"${w.id?'':' hidden'}>${ETY.slice(1).reverse().map(([id,lab,u,,k])=>rz(id,lab,u,k)).join('')}</div></div><p class="cap" id="ett" style="padding-left:0" role="status"></p>${w.id?'':etyIn('Zrób zdjęcie etykiety',' ghost')+'<p class="cap" id="prm" style="padding:0"></p>'}<div class="sbar"><button class="btn wide" data-a="etyAdd" id="eta"></button>${drgIn()}</div>${w.id?`<button class="btn ghost wide" data-a="delFood" data-id="${esc(w.id)}">Usuń produkt z mojej bazy</button>`:''}`,'',null,'ety');
  wlLicz();if(!w.id)pobranie();if(!w.nm)pisz($('#etn'));if(!DB)loadDB().then(()=>{if(ety===w){w.dla=null;wlLicz()}})}
function wlLicz(src){const w=ety,n=$('#etn')&&$('#etn').value.trim();if(n==null)return;if(w.dla!==n){w.dla=n;w.z=n.length>1?zgadnij(n,zgBaza()):null}
  const z=w.z||{kcal:0,p:0,f:0,c:0,ile:0},o=dopelnij(z,w.rec),wie=o.kcal>0||w.rec.kcal!=null;w.o={porcje:[],kcal:o.kcal};o.g=w.rec.g??(z.ile?z.g:w.z?regula(n,wie?o.kcal:null).g:100);
  for(const[id,k]of Object.entries(RECK)){const el=$('#'+id);if(el&&id!==src&&w.rec[k]==null)el.value=id==='eg'||wie?nbFmt(id,o[k]):''}
  const T=['p','f','c'].map(k=>d1(num($('#e'+k).value)));$('#wlp').hidden=!n;$('#wlb').hidden=!wie||!$('#wlr').hidden;$('#wlb').innerHTML=`<span>Białko <b>${T[0]}</b> · tłuszcz <b>${T[1]}</b> · węgl. <b>${T[2]}</b> g</span><u>Popraw</u>`; // bez nazwy widać samo pole na nazwę, a makro dopiero na prośbę
  $('#ett').textContent=w.id?'Zmiana dotyczy następnych wpisów. Dni już zapisane zostają bez zmian.':!n?'':!z.ile?'Nie znam nic podobnego. Podaj kalorie, resztę dopasuję.':Object.keys(w.rec).some(k=>k!=='g')?'':z.pewne?'Zgadnięte z podobnych produktów.':'Zgadnięte, ale podobne rzeczy bardzo się różnią. Sprawdź kalorie.';etyUpd()}
function etyUpd(id){if(!$('#eta'))return;if(id&&ety.wl){const el=$('#'+id);ety.rec[RECK[id]]=el.value.trim()?num(el.value):null;return wlLicz(id)}
  const m=id&&$('#'+id).closest('.spr');if(m){m.classList.remove('spr');m.querySelector('label b').remove()} // poprawiona liczba nie jest już „do sprawdzenia”
  if(m&&!$('#sheet .spr'))$('#ett').textContent=`Na 100 ${ety.o.ml?'ml':'g'}. Porównaj ze zdjęciem.`;
  const g=$('#eg')&&num($('#eg').value);document.querySelectorAll('[data-a=etySet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.g===g)));
  $('#eta').textContent=$('#eg')?`Dodaj ${gf(g)} ${ety.o.ml?'ml':'g'} · ${r(num($('#ek').value)*g/100)} kcal`:ety.id?'Zapisz':'Zapisz produkt';if(ety.wl){const el=$('#eta');if(!$('#etn').value.trim())el.textContent='Podaj nazwę';else if(!$('#ek').value.trim())el.textContent='Podaj kalorie na 100 g'}}
/* Moja porcja: środkowa z pięciu ostatnich razy, więc jedna wyjątkowo duża jej nie zmienia. 0, gdy tego jeszcze nie jadłem.
   ½ · 1 · 1½ · 2 mojej porcji myli się w tygodniu mniej niż gramy na oko; na wagę kuchenną zostaje liczba w środku, palcem albo z klawiatury. */
function mojaP(n,bez){const l=n.toLowerCase(),o=[];for(const k of Object.keys(S.days).sort().reverse().slice(0,45))for(const i of S.days[k].items)if(o.length<5&&i.g>0&&(!bez||i.id!==bez.id)&&i.name.toLowerCase()===l)o.push(i.g);return o.sort((a,b)=>a-b)[o.length>>1]||0}
const MNP=[[.5,'½'],[1,'1'],[1.5,'1½'],[2,'2']],porG=x=>num(gf(pick.por*x));
const porHtml=g=>{const b=MNP.map(([x,t])=>`<button class="ib" data-a="pmul" data-x="${x}" aria-label="${t} mojej porcji, ${gf(pick.por*x)} g">${t}</button>`);
  return`<div class="nb zpo">${b[0]}${b[1]}<span class="nbv" style="--w:4ch"><input id="g" inputmode="decimal" autocomplete="off" value="${gf(g)}"><i>g</i>${pasN('nb','data-t="g" data-l="Gramy" data-u="g"')}</span>${b[2]}${b[3]}</div>`};
function portion(f,edit,n0){
  if(parItem&&!edit)return parPick(f);
  if(swapItem&&!edit)return doSwap(swapItem,f);
  const n=n0||(edit?grpOf(edit).length:1),k=n<2&&KES?kes(f):null,m=mojaP(f.name,edit);pick={f,edit,n,por:m||f.g||100}; // jedna sztuka: jedzenie, które zjada się palcem, i ½ · 1 · 1½ · 2; kilka takich samych: gramy jednej i ile sztuk
  sheet(f.name,`${k?kesHtml():''}<label for="g" id="gl">${n>1?'Gramy na sztukę':m||edit?`Moja porcja: ${gf(pick.por)} g`:`Zwykła porcja: ${gf(pick.por)} g`}</label>${n>1?nbx('g',gf(f.g||100),'Gramy','g',4)+`<div class="szt"><label>Sztuki</label><button class="ib" data-a="nset" data-n="-1" aria-label="O jedną sztukę mniej">${IC.mi}</button><b id="nn" aria-live="polite">${n}</b><button class="ib" data-a="nset" data-n="1" aria-label="O jedną sztukę więcej">${IC.plus}</button></div>`:porHtml(f.g||100)}${k&&!lsGet('fit.kes')?'':pasH()}${k?'<div class="kmk"><div id="pv"></div><b id="pk" hidden></b></div>':'<div class="card" style="margin:14px 0"><div class="row"><div id="pv"></div><b id="pk"></b></div></div>'}<div class="btns sbar" style="margin-top:${k?0:-10}px">${edit?'<button class="btn sec2" data-a="delItem">Usuń</button>':''}<button class="btn" data-a="savePortion">${edit?'Zapisz':'Dodaj do: '+MEALS[addMeal]}</button></div>${edit?przH(edit)+swapBlock(edit):''}${prepCard(f)}${!edit&&kupione().some(x=>x.id===kid(f.name))?'<button class="btn ghost wide" data-a="kupDel">Usuń z kupionych</button>':''}${f.own&&!edit?`<button class="btn ghost wide" data-a="wlEdit" data-id="${esc(f.id)}">Popraw ten produkt</button>`:''}`,favBtn(f.name));
  if(k){kesStart($('#kes'),f,k,{g:num($('#g').value),wpis:!!edit,uzyte:!!lsGet('fit.kes'),hak:{dzw:()=>lsGet('fit.kesDzw')!=='0',pierwszy:()=>lsSet('fit.kes','1'),zmiana(g){$('#g').value=gf(g);pv()}}});kesAudio()}
  pv();
}
const jutroN=k=>k===today()?'Jutro':shift(k,1)===today()?'Dziś':'Następny dzień';
const calyN=['Całe śniadanie','Cały obiad','Cała kolacja','Wszystkie przekąski','Całe drugie śniadanie'];
const przH=e=>`<div class="prz" style="margin-top:14px"><label>Przenieś do</label><div class="chips">${kolej(cur).map(i=>i===e.meal?'':`<button data-a="przen" data-m="${i}">${MEALS[i]}</button>`).join('')}<button data-a="przen" data-m="w">${cur===today()?'Wczoraj':shift(cur,-1)===today()?'Dziś':'Dzień wcześniej'}</button><button data-a="przen" data-m="j">${jutroN(cur)}: kopia</button>${day(cur).items.filter(i=>i.meal===e.meal).length>grpOf(e).length?'<button class="more" data-a="przC" aria-pressed="false">'+calyN[e.meal]+'</button>':''}</div></div>`; // „Jutro” robi kopię, posiłek i „Wczoraj” przenoszą
const scaled=()=>{const g=num($('#g').value),f=pick.f;return{g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}};
function pv(){if(!$('#pv'))return;const s=scaled(),n=pick.n||1;
  $('#pv').innerHTML=(n>1?`<span class="pn">${n} × ${r(s.g)} g</span>`:'')+mp({p:s.p*n,f:s.f*n,c:s.c*n});$('#pk').textContent=r(s.kcal*n)+' kcal';if(KES)kesG(s.g);
  document.querySelectorAll('[data-a=pmul]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(porG(+b.dataset.x)-s.g)<.05)));
  document.querySelectorAll('[data-a=nset]').forEach(b=>b.disabled=n===(b.dataset.n<0?1:50))} // przy jednej sztuce minus nic by nie zrobił, więc jest wygaszony
function addItems(list){okoUcz(list[0].name);const d=day(cur,1);for(const x of list)d.items.push({id:uid(),meal:addMeal,name:x.name,g:x.g,kcal:x.kcal,p:x.p,f:x.f,c:x.c});put('days',cur)}
async function getJSON(url,soft,ms=20000){const c=new AbortController,t=setTimeout(()=>c.abort(),ms);try{const res=await fetch(url,{signal:c.signal});if(soft&&res.status===404)return null;if(!res.ok){const e=new Error('http');e.status=res.status;throw e}return await res.json()}finally{clearTimeout(t)}}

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
function kodBezSieci(code){newCode=code;newName='';sheet('Nie znam tego kodu',`<p id="scst">Kodu ${esc(code)} nie ma w telefonie, a internet nie odpowiada.</p><div class="btns" style="margin-top:14px"><button class="btn" data-a="kodZn" data-c="${esc(code)}">Spróbuj ponownie</button><button class="btn sec2" data-a="newFood" data-k="1">Wpisz ręcznie</button></div>`)}
async function lookup(code){
  stopScan();const st=$('#scst'),c=$('.cam'),inp=$('#code');if(c)c.hidden=true;if(inp)inp.value=code;
  if(st)st.innerHTML='<span class="spin"></span> Szukam produktu '+esc(code);
  try{
    const own=Object.values(S.foods).find(f=>f.code===code);let nm='',f=own?{...own,src:'moje',own:1}:null;
    if(!f){await Promise.race([loadDB(),new Promise(ok=>setTimeout(ok,8000))]);const d=DB&&DB.C.get(code);if(d)f={...d,g:typG(d)}}
    if(!f){const j=await getJSON('https://world.openfoodfacts.org/api/v2/product/'+code+'.json?fields='+OFF_FIELDS,true,10000);f=j&&j.product?offFood({...j.product,code}):null;if(f)f.g=typG(f);else if(j&&j.product)nm=String(j.product.product_name_pl||j.product.product_name||'').trim().slice(0,90)}
    if(f&&!KES)await kesy();
    if(!$('#scst'))return;
    if(f)return portion(f);
    newCode=code;newName=nm;sheet('Nie znam tego kodu',`<p>${nm?`„${esc(nm)}” jest w bazie, ale bez wartości odżywczych.`:`Kodu ${esc(code)} nie ma w bazie.`} Zrób zdjęcie tabeli z etykiety, a przy następnym skanie produkt znajdzie się sam.</p><div style="margin-top:14px">${etyIn('Zrób zdjęcie etykiety')}${etyGal()}</div><div class="btns"><button class="btn sec2" data-a="scan">Skanuj ponownie</button><button class="btn sec2" data-a="newFood" data-k="1">Wpisz ręcznie</button></div>`);
  }catch(e){if($('#scst'))kodBezSieci(code)}
}

/* ---------- Podaj: z telefonu na telefon ----------
   Plan albo posiłek idzie kodem QR z ekranu na ekran (core/podaj.js, core/qr.js) albo tym samym w linku. Bez konta, serwera i sieci.
   podO: rzecz, którą ktoś właśnie podał i która czeka na „Biorę”; podL: link z tego, co podaję ja. */
let podO=null,podL='',podN=0,podBez=new Set;
const POSB=['śniadanie','obiad','kolację','przekąski','drugie śniadanie'];
const pszt=t=>sheet('',t,'',undefined,'full pod');
async function podQr(o){ // kod na ekranie; podN pilnuje, żeby starszy, wolniej policzony kod nie wszedł na nowszy
  const n=++podN,[k,qr]=await Promise.all([spakuj(o),kodQr().catch(()=>0)]);if(n!==podN)return;podL=k.link;const c=$('#qrc'),q=qr&&qr(k.qr),b=$('#podb');if(!c)return;if(b)b.disabled=false; // link jest gotowy także wtedy, gdy kod się nie mieści
  if(!q){c.hidden=true;return $('#podi').textContent=(qr?'To za dużo na jeden kod.':'Kod się nie wczytał.')+' Wyślij link.'}
  const R=Math.min(3,devicePixelRatio||1),m=4,w=c.parentNode.clientWidth,s=Math.max(2,Math.floor(w*R/(q.n+2*m))),z=s*(q.n+2*m);c.hidden=false;c.width=c.height=z;c.style.width=c.style.height=z/R+'px';const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,z,z);x.fillStyle='#000';
  for(let i=0;i<q.n;i++)for(let j=0;j<q.n;j++)if(q.d[i*q.n+j])x.fillRect((j+m)*s,(i+m)*s,s,s)}
const podEk=(h,pod,wiersz)=>pszt(`<div class="wel"><h1>${h}</h1><div class="qrb"><canvas id="qrc" role="img" aria-label="Kod do zeskanowania drugim telefonem"></canvas></div>${pod||''}<p class="pdi" id="podi">${wiersz||'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Bez Szlifu wystarczy zwykły aparat.'}</p><div class="btns"><button class="btn" id="podb" data-a="podLink" disabled>Wyślij link</button></div></div>`);
const robione=w=>w.ex.filter(e=>e.sets.some(s=>s.done));
const rutyny=()=>{const k=x=>x.d==null?9:(x.d+6)%7;return Object.values(S.routines).filter(x=>x.ex.length).sort((a,b)=>k(a)-k(b)||(a.o||0)-(b.o||0))};
const podPosl=()=>{const L=kolej(cur).map(i=>[MEALS[i],i]).filter(([,i])=>day(cur).items.some(x=>x.meal===i));return L.length?`<p class="fh" style="margin-top:22px">Ktoś je to samo? Pokaż kod</p><div class="chips">${L.map(([m,i])=>`<button data-a="podajJ" data-m="${i}">${m}</button>`).join('')}</div>`:''};
const podDni=()=>rutyny().filter(x=>!podBez.has(x.id)).map(x=>({name:x.name,...(x.d!=null?{d:x.d}:{}),ex:x.ex.map(e=>({name:e.name,sets:Math.max(1,r(num(e.sets))),reps:String(e.reps)}))}));
async function odbiorT(t){try{return odbior(await rozbierz(t))}catch(e){toast(e.message)}}
const nowy=()=>isNew()&&!lsGet('fit.zdr'),podStopka=()=>nowy()?`<p class="wz">${ZDRK}</p>`:'';
const naIkone=o=>o.link&&'standalone'in navigator&&!navigator.standalone?'<button class="btn ghost wide" data-a="podKopia">Mam już Szlif na ekranie początkowym</button>':''; // Safari i ikona mają na iPhonie osobną pamięć
function odbior(o){podO=o;const n=nowy(),cz=n?'<p class="wk">Cześć! Tu Szlif.</p>':'';
  if(o.t==='plan')return pszt(`<div class="wel">${cz}<h1>Dostajesz plan</h1><div class="pdl">${o.dni.map(d=>`<div><b>${d.d!=null?WD[d.d]+' · ':''}${esc(d.name)}</b><span>${d.ex.map(e=>esc(e.name)+' '+esc(goalTxt(e.sets,e.reps))).join(', ')}</span></div>`).join('')}</div><button class="btn wide" data-a="podBierz">Biorę</button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`);
  if(o.t==='jedz')return pszt(`<div class="wel">${cz}<h1>Dostajesz ${POSB[o.m]}</h1><p class="pdm">Moja porcja</p>${nbx('pod',100,'Moja porcja','%',3.2)}<div class="pdl" id="podi2"></div><div class="chips">${[0,4,1,2,3].filter(i=>i!==4||S.settings.ds||o.m===4).map(i=>`<button data-a="podPos" data-m="${i}" aria-pressed="${i===o.m}">${MEALS[i]}</button>`).join('')}</div><button class="btn wide" data-a="podBierz" id="podk"></button>${naIkone(o)}<button class="btn ghost wide" data-a="podNie">Nie teraz</button>${podStopka()}</div>`),podPv();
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
const klZap=x=>{SS.porzadek(x.ex);if(x.id&&S.routines[x.id])put('routines',x.id);klRys()};
const klCofnij=(txt,ids)=>{const st=ids.map(id=>[id,JSON.stringify(S.routines[id])]);return()=>toast(txt,()=>{for(const[id,j]of st){S.routines[id]=JSON.parse(j);put('routines',id)}klI=null;klRys()})}; // wołane przed zmianą, oddaje komunikat z „Cofnij”
const klNowy=n=>{for(const x of Object.values(S.routines)){const e=x.ex.find(e=>same(e.name,n));if(e)return{name:n,sets:e.sets,reps:e.reps}}return{name:n,sets:3,reps:MAIN.test(n)?'5-8':'8-12'}}; // to samo ćwiczenie w innym planie podpowiada serie i zakres
const NAZ=['Push','Pull','Nogi','Góra','Dół','Całe ciało'];
const plNazwa=x=>{const c={g:0,p:0,n:0};for(const e of x.ex){const w=exKod(e.name);if(w.includes('N'))c.n++;else if(w.includes('p'))c.p++;else if(w.includes('g'))c.g++}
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
function zpDraw(){const box=$('#zpl');if(!box)return;if(!ROZ)return void rozum().then(zpDraw,()=>{});zpRead();const D=zp.dni,L=D.flatMap(d=>d.ex),n=L.length,bez=L.filter(e=>e.bez).length;
  if(!n){box.innerHTML=`<p class="cap" style="padding-left:0">${zp.txt.trim().length>3?'Nie widzę tu jeszcze ćwiczeń. Napisz nazwę i liczby, np. „ława 4x6”.':'Mikrofon jest na klawiaturze. Może być kilka dni naraz.'}</p><button class="btn sec2 wide" style="margin-top:6px" data-a="editR">Ułóż ręcznie</button>`;return}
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
async function hsPlik(we){try{await histor();const P=czytaj(we),zn=new Set([...Object.values(S.workouts).flatMap(w=>w.ex.map(e=>e.name)),...Object.values(S.routines).flatMap(x=>x.ex.map(e=>e.name))]);
    hs={P,N:nazwy(P,S.settings.imN||{},[...zn]),lb:P.jed?false:null,open:null,pl:{},all:false};hs.N.forEach(e=>{e.pyt=!e.sure});hsZ();hsShow();return true}
  catch(e){const t=ZlyPlik&&e instanceof ZlyPlik?e.message:'Nie udało się odczytać tego pliku. Pobierz go jeszcze raz z tamtej aplikacji.',m=$('#hsm');if(m){m.textContent=t;m.classList.add('bad')}else toast(t);return false}}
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
let hsUn=null;const zA=x=>(x==='Strong'?'ze ':'z ')+x; // „z Hevy”, ale „ze Strong”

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
  const kgs=s=>num(s.w)>0?kg(num(s.w))+'\u00a0kg':'',opis=g=>{if(!g)return'';const s=g.e.sets[g.n];return[g.e.name,`seria ${g.n+1} z ${g.e.sets.length}`,kgs(s),num(s.r)?`cel ${s.r}`:''].filter(Boolean).join(' · ')};
  const tekst=()=>{const{g,s,bez,n}=ost,co=`${g.e.name}: ${kgs(s)?kgs(s)+'\u00a0×\u00a0':''}${n}`;return!n?'Nic nie wpisane.':bez?`${co}. Brakuje ciężaru: wpisz go potem i odhacz serię.`:`${co}. Wpisane, seria ${g.n+1} z ${g.e.sets.length}.`};
  import('./sedzia.js?v=1.58.0').then(m=>{sedzCz=0;m.sedzia({ac:actx,znam:lsGet('fit.sedz')==='1',naStart(){lsSet('fit.sedz','1')},
    ruchy:[...new Set(w0.ex.map(e=>sedzR(e.name)).filter(Boolean))],celDla:r=>opis(gdzie(r)),teraz(){const w=active(),c=w&&curS(w),e=w&&w.ex.includes(e0)&&e0.sets.some(s=>!s.done)?e0:c&&w.ex[c[0]];return e?sedzR(e.name):null},
    naSerie(n,k){ost=null;const g=gdzie(k.ruch);if(!g)return{tekst:'Wszystkie serie tego ćwiczenia są już zrobione, więc nic nie wpisuję.'};
      const s=g.e.sets[g.n],r0=s.r,bez=noKg(g.e.name,s.w);s.r=String(n);
      if(bez){put('workouts',active().id);render()}else{g.e.okw=num(s.w);render();A.tick({e:String(g.i),s:String(g.n)});if(!s.done){s.r=r0;render();return{tekst:'Tej serii nie dało się wpisać. Popraw ją w treningu.'}}}
      byl.set(s,r0);ost={g,s,bez,n,r0};const d=gdzie(k.ruch),c=curS(active());
      return{tekst:tekst(),wpisane:!bez,przerwa:restFor(g.e.name),nast:d?`Następna: ${opis(d)}. Po prostu zacznij.`:c&&!active().ex[c[0]].sets[c[1]].done&&active().ex[c[0]]!==g.e?`Dalej ${active().ex[c[0]].name}.`:'To była ostatnia seria.'}},
    naZmiane(n){const w=active();if(!ost||!w)return;const{s,bez,r0}=ost;ost.n=n;s.r=n?String(n):r0;if(!bez){s.done=n>0;if(n)s.t??=Date.now();else{delete s.t;selS={x:ost.g.e,s:ost.g.n}}}n?byl.set(s,r0):byl.delete(s);put('workouts',w.id);render();return{tekst:tekst()}},
    naKoniec(){render();nxShow();if(byl.size)toast(`Sędzia: ${pl(byl.size,'seria wpisana','serie wpisane','serii wpisanych')}`,()=>{const w=active();if(!w)return;byl.forEach((r,s)=>{s.done=false;delete s.t;s.r=r});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})}})})
    .catch(()=>{sedzCz=0;toast('Sędzia się nie wczytał. Sprawdź internet i spróbuj jeszcze raz')})}

/* ---------- akcje ---------- */
/* ---------- Ustawienia w trzech sekcjach ----------
   Dieta (cele, cel ze wzoru), Dane (zapis, kopia, usuwanie),
   O aplikacji (polityka prywatności, kontakt, zdrowie, źródła i licencje, wersja). Każda sekcja ma Wróć do menu. */
const dietTxt=g=>g.kcal>0?`${g.kcal} kcal · B ${g.p} · T ${g.f} · W ${g.c}`:'Bez celu kalorii'+(g.p>0?` · białko ${g.p} g`:''); // podpis Diety w menu Ustawień
const hm=t=>{const d=new Date(t);return d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')},ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let prvL=[];const prvAt=x=>dshort(ymd(x.at))+', '+hm(x.at),prvTxt=x=>(x.ver?'wersja '+x.ver+' · ':'')+pl(Object.values(x.o.days||{}).filter(d=>d&&(d.items&&d.items.length||d.weight)).length,'dzień','dni','dni')+' z wpisami, '+pl(Object.values(x.o.workouts||{}).filter(w=>w&&w.end).length,'trening','treningi','treningów');
// Prywatna strona na uwagi: adres leży tylko w tym telefonie (fit.uwagi), poza kopią danych. Dopisek po # mówi stronie, z jakiej wersji i zakładki jest uwaga.
const uwOk=v=>/^https:\/\/claude\.ai\/[\w/-]+$/.test(v),uwAdr=()=>{const v=lsGet('fit.uwagi')||'';return uwOk(v)?v:''};
const uwRow=()=>uwAdr()?`<a class="row uwr" style="color:inherit;text-decoration:none" href="${esc(uwAdr()+'#szlif-'+VER.replace(/\./g,'-')+'-'+tab)}" target="_blank" rel="noopener"><div>Zgłoś uwagę<small>Co się zepsuło albo wkurza</small></div>${IC.go}</a>`:'';
const SKROT=''; // adres podpisanego skrótu „Szlif” (źródło: kuchnia/skrot/buduj.py w plikach projektu); dopóki pusty, ekranu „Mów bez otwierania” nie ma w Ustawieniach
const SET={
  uwagi(){sheet('Strona na uwagi',`<label for="uwadr">Adres strony</label><input id="uwadr" type="url" inputmode="url" autocomplete="off" placeholder="https://claude.ai/…" value="${esc(uwAdr())}"><p class="cap" style="padding:6px 0 0">Dla osób, które mają własną stronę na uwagi w Claude. Adres zostaje w tym telefonie, a w Ustawieniach pojawi się „Zgłoś uwagę”.</p><button class="btn wide" style="margin-top:12px" data-a="uwZap">Zapisz</button>`,'','info')},
  slady(){sheet('Dzień z telefonu',`<div class="card nag"><p style="margin:0">iPhone sam zapisuje w notatce „Ślady”, gdzie płacisz i kiedy otwierasz MultiSport. Szlif układa z tego dzień, a Ty go zatwierdzasz.</p></div>
<ol class="kst"><li>W aplikacji Shortcuts, w Automation, ustaw Wallet. Dodaj akcję Text: Current Date, Merchant, Amount. Pod nią Append to Note z tym tekstem.</li><li>Tak samo ustaw App: MultiSport, Is Opened. W Text wstaw Current Date i słowo MultiSport.</li><li>Wieczorem otwórz notatkę „Ślady”, zaznacz wszystko i skopiuj.</li></ol><button class="btn wide" data-a="slady">Wklej notatkę</button>${S.settings.slad?'<button class="btn ghost wide" data-a="sladOff">Wyłącz i zapomnij zakupy</button>':''}<p class="cap" style="padding-left:0">Nazwy są z iPhone’a po angielsku. Notatka zostaje u Ciebie, Szlif nigdzie jej nie wysyła.</p>`,'','')},
  kuchnia(){const on=S.settings.kuch!==undefined;sheet('Mów bez otwierania',`<div class="card nag"><p style="margin:0">Mówisz do telefonu, a Szlif zostaje zamknięty. Wieczorem wklejasz cały dzień naraz.</p></div>
<ol class="kst"><li>Dodaj skrót „Szlif”.<a class="btn sec2 wide" href="${SKROT}">Pobierz skrót</a></li><li>Ustaw go pod przyciskiem czynności, pod stuknięciem w tył telefonu albo na ekranie blokady.</li><li>Uruchom go i powiedz: „dwa filety i cztery bułki na cztery osoby” albo „ława 5x8 100 kilo”.</li><li>Wieczorem w Szlifie: Dodaj › Podyktowane.</li></ol><button class="btn wide" data-a="kuchOn">${on?'Gotowe':'Pokaż przycisk „Podyktowane”'}</button>${on?'<button class="btn ghost wide" data-a="kuchOff">Schowaj przycisk</button>':''}<p class="cap" style="padding-left:0">Mowę na tekst zamienia Apple. Notatki leżą w pliku kuchnia.txt, zwykle w Twoim iCloud, i tam je usuwasz.</p>`,'','dieta')},
  dieta(){const g=S.settings,pr=g.prof;
    sheet('Dieta',`<div class="card"><button class="row" data-a="setGoal" data-s="1"><div>Cel kalorii<small>${g.kcal>0?`${g.kcal} kcal dziennie${g.p>0?` · białko ${g.p} g`:''}`:'Bez celu'}</small></div>${IC.go}</button>${SKROT?`<button class="row" data-a="settings" data-s="kuchnia"><div>Mów bez otwierania<small>Skrót na iPhone’a</small></div>${IC.go}</button>`:''}<button class="row" data-a="settings" data-s="slady"><div>Dzień z telefonu<small>Płatności i MultiSport, wersja próbna</small></div>${IC.go}</button></div><div class="card" style="margin-top:12px"><button class="row" data-a="dsT" aria-pressed="${!!g.ds}"><div>Drugie śniadanie<small>Osobny posiłek przed obiadem</small></div><b>${g.ds?'Tak':'Nie'}</b></button></div>${pr&&pr.preg?`<p class="cap" style="padding:8px 0 0">${TXT.ciaza}</p>`:''}
`,'','')},
  dane(){const nd=Object.values(S.days).filter(d=>d.items.length||d.weight).length,nw=Object.values(S.workouts).filter(w=>w.end).length;
    sheet('Dane',`<div class="card nag"><b>Kopia zapasowa</b><p class="cap" style="padding:4px 0 0">${store.ok?'':'Telefon nie zapisuje teraz wpisów. Zrób ich kopię, zanim zamkniesz Szlif. '}${S.backupAt?'Ostatnia: '+ago(S.backupAt):'Jeszcze nie zrobiona'}. W telefonie ${pl(nd,'dzień','dni','dni')} z wpisami i ${pl(nw,'trening','treningi','treningów')}. Usunięcie ikony kasuje wpisy.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn sec2" data-a="imp">Wczytaj kopię</button></div></div><div class="card" style="margin-top:12px"><button class="row" data-a="hsNew"><div>Historia z innej aplikacji<small>Treningi z Hevy, Strong albo FitNotes</small></div>${IC.go}</button>${[...new Set(Object.values(S.workouts).map(w=>w.imp).filter(x=>typeof x==='string'))].map(x=>`<div class="row"><div>Wczytane ${esc(zA(x))}<small>${pl(Object.values(S.workouts).filter(w=>w.imp===x).length,'trening','treningi','treningów')}</small></div><button class="btn sec2" data-a="hsDel" data-n="${esc(x)}">Usuń</button></div>`).join('')}</div><div id="prv"></div><button class="btn ghost wide" style="margin-top:12px" data-a="wipeAsk">Usuń wszystkie dane</button>`,'','');
    beforeUpdate().then(L=>{const el=$('#prv');prvL=L;if(!el||!L.length)return; // kopie, które aplikacja odkłada sama przed aktualizacją
      el.innerHTML=`<div class="card nag" style="margin-top:12px"><b>Sprzed aktualizacji</b><p class="cap" style="padding:4px 0 0">Trzy ostatnie kopie, które Szlif zrobił sam.</p>${L.map((x,i)=>`<div class="row"><div>${esc(prvAt(x))}<small>${esc(prvTxt(x))}</small></div><button class="btn sec2" data-a="prvAsk" data-i="${i}">Przywróć</button></div>`).join('')}</div>`})},
  info(){const em=INFO.email,mail=/^[^\s@\[]+@[^\s@]+$/.test(em);
    sheet('O aplikacji',`<div class="card nag" id="verc" style="margin-bottom:12px">${verCard()}</div><div class="card"><button class="row" data-a="privacy"><div>Polityka prywatności</div>${IC.go}</button><button class="row" data-a="ob" data-demo="1"><div>Ekran powitalny</div>${IC.go}</button><button class="row" data-a="settings" data-s="uwagi"><div>Dla zaawansowanych</div>${IC.go}</button><button class="row" data-a="lang"><div>English version</div>${IC.go}</button>${mail?`<div class="row"><div>Kontakt<small><a href="mailto:${esc(em)}">${esc(em)}</a> · aplikację udostępnia ${esc(INFO.wydawca)}</small></div></div>`:''}</div>
<div class="card nag" style="margin-top:12px"><b>Zdrowie</b><p class="cap" style="padding:4px 0 0">${ZDR.join(' ')}</p></div><div class="card nag" style="margin-top:12px"><b>Źródła danych i licencje</b><p class="cap" style="padding:4px 0 0">Baza produktów: <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a>, licencja <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener">ODbL 1.0</a>. Dane wpisują użytkownicy, więc mogą mieć błędy: porównuj je z etykietą.</p><p class="cap" style="padding:6px 0 0">Piekarnie i sieci z gotowym jedzeniem (nazwa firmy w nawiasie): wartości ze stron tych firm. Szlif nie jest z nimi powiązany.</p><p class="cap" style="padding:6px 0 0">Podstawowe produkty i porcje domowe (sztuka, łyżka, szklanka): tabele <a href="https://fdc.nal.usda.gov" target="_blank" rel="noopener">USDA FoodData Central</a>, domena publiczna (CC0), nazwy po polsku przygotowane do tej aplikacji. To średnie wartości, konkretny produkt może się różnić.</p><button class="btn ghost wide" data-a="lic">Teksty licencji</button></div>`,'','');if(Date.now()-up.at>6e4)upCheck(true)}};
// polityka prywatności z pliku polityka.html (ta sama strona służy jako adres dla App Store)
async function privacyHtml(){const res=await fetch('polityka.html',{cache:'no-cache'}).catch(()=>caches.match('polityka.html'));if(!res||!res.ok)throw new Error('brak');
  const m=new DOMParser().parseFromString(await res.text(),'text/html').querySelector('main');if(!m)throw new Error('brak');
  m.querySelectorAll('script,style,iframe,object,embed').forEach(e=>e.remove());m.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'});return m.innerHTML}

/* ---------- ekran powitalny i cel kalorii ----------
   Nowa osoba (bez wpisów, treningów i planów) przy pierwszym uruchomieniu wybiera tylko, od czego zacząć (A.ob). Cel jest osobno, pod „Ustaw cel kalorii” (A.cel):
   trzy stuknięcia i waga palcem, a gdy są już własne wpisy, liczy się głównie z nich (zwyczaj i zTygodnia w core/cele.js).
   Profil: S.settings.prof = {goal, sex, by, h, act, tr, preg, k, at, next, pocz}; h tylko, gdy znany, pocz: szersze pasmo na pierwsze 14 dni. */
const isNew=()=>!Object.keys(S.workouts).length&&!Object.keys(S.routines).length&&!Object.values(S.days).some(d=>d.items&&d.items.length||d.weight);
const OBG=[['red','Schudnąć'],['utrz','Utrzymać'],['masa','Przybrać']];
const SEXL=[['K','Kobieta'],['M','Mężczyzna'],['X','Średnia z obu']];
const lastW=()=>{const k=Object.keys(S.days).filter(k=>S.days[k].weight).sort().pop();return k?S.days[k].weight:0};
// waga ciała inna o ponad 10% od ostatniej z wcześniejszego dnia: ta ostatnia waga, a gdy nie ma o co pytać, 0
const oddBw=v=>{const k=Object.keys(S.days).filter(k=>k<wDz()&&S.days[k].weight>0).sort().pop(),l=k?S.days[k].weight:0;return v>0&&l&&Math.abs(v-l)>l*.1?l:0};
const askBw=(v,l)=>sheet('Na pewno '+d1(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">Ostatnio waga wynosiła ${d1(l)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="wagaA" data-v="${v}">Popraw</button><button class="btn" data-a="saveW" data-ok="${v}">Tak, zapisz</button></div>`);
const askW=(e,d,v,mx)=>sheet('Na pewno '+kg(v)+'\u00a0kg?',`<p class="cap" style="padding-left:0">${esc(e.name)}: dotąd najwięcej było ${BWX.test(e.name)?'+':''}${kg(mx)}\u00a0kg.</p><div class="btns"><button class="btn sec2" data-a="tickNo" data-e="${d.e}" data-s="${d.s}">Popraw</button><button class="btn" data-a="tickOk" data-e="${d.e}" data-s="${d.s}"${d.all?' data-all="1"':''}>Tak, zapisz</button></div>`);
let ob=null; // klucze bez polskich słów, bo tools/en.js je przetłumaczy; arkusz celu: {goal, sex, age, by, w, h, act, tr, k, preg, z, own}; z: zwyczaj z własnych wpisów, own: liczba kcal wpisana ręcznie
const trN=()=>{const W=Object.values(S.workouts).filter(w=>w.end&&w.date>shift(today(),-28)).length;return Math.min(6,Math.max(Object.values(S.routines).filter(x=>x.d!=null).length,r(W/4)))}; // treningi w tygodniu: z planu albo z ostatnich 4 tygodni
const zDni=(n,od='')=>zwyczaj([...Array(n)].map((_,i)=>shift(today(),-1-i)).filter(k=>k>=od&&!day(k).stol).map(k=>tot(day(k).items).kcal)); // dni ze „Stołu” są szacowane, więc nie mówią, ile ktoś zwykle je
const oWzr=()=>ob.goal==='red'&&ob.sex&&ob.w>0&&ob.w<WZOD[ob.sex]; // bez wzrostu nie wiadomo, czy to nie niedowaga
function calcRead(){const v=id=>{const e=$('#'+id);return e?num(e.value):0};ob.w=r1(v('obw'));ob.h=oWzr()?r(v('obh')):ob.h0||r(v('obh'))}
const obBrak=()=>[!ob.goal&&'cel (np. schudnąć)',!ob.sex&&'płeć',!ob.age&&'wiek',!(ob.w>=30&&ob.w<=400)&&'wagę',oWzr()&&!(ob.h>=100&&ob.h<=250)&&'wzrost'].filter(Boolean);
function obBy(){const y=new Date().getFullYear(),a=y-(ob.by||0);return ob.by&&wiekOf(a)===ob.age&&!(ob.age==='18'&&a<19)?ob.by:y-WIEK.find(x=>x[0]===ob.age)[2]} // znany rok urodzenia zostaje, dopóki pasuje do przedziału
function calcRes(){const z=ob.z;if(ob.age==='17')return{blocked:'ponizej18'};if(ob.preg&&ob.sex!=='M')return{blocked:'ciaza'};if(obBrak().length)return{blocked:'brakprofilu'};
  const wz=ob.h>=100&&ob.h<=250,P=fromProf({goal:ob.goal,sex:ob.sex,by:obBy(),h:wz?ob.h:0,act:ob.act,tr:ob.tr,k:z?1:ob.k},ob.w,new Date().getFullYear()),o=plan(P),e=z&&zTygodnia(o.est,z),k=e?+(e/o.tdeeF).toFixed(3):P.k,x=e?plan({...P,k}):o;
  return{...x,k,wl:!!e,notes:x.notes.filter(n=>wz||!n.startsWith('bmi'))}}
function calcUpd(){calcRead();const o=calcRes(),bl=o.blocked,nie=bl==='ponizej18'||bl==='ciaza',z=ob.z,b=obBrak();if(!$('#obt'))return;
  $('#obhb').hidden=!oWzr();for(const id of['obw','obh'])$('#'+id).placeholder=nbStart(id); // na szaro zwykła waga i wzrost, od nich rusza palec
  $('#obk').hidden=!!bl&&!ob.own;$('#obs').hidden=!bl||nie||!!ob.own;$('#obz').textContent=nie?'Zapisz bez celu':'Zapisz';if(!ob.own)$('#sk').value=bl?'':o.kcal;
  const pas=bl||ob.own||o.wl||o.k!==1?0:bandPocz(o.kcal,o.floor),bia=bl?'':` Białko ${o.p[0]}–${o.p[1]} g.`,L=nie?[bl==='ciaza'?TXT.ciaza:TXT.ponizej18]:ob.own?['Twoja liczba.']:bl?[]:
    [(!pas||!z||!z.ile?'':z.dosc?`Jesz średnio ${r(z.sr/10)*10} kcal. To za mało na cel, więc liczymy ze wzoru. `:`Za mało wpisów, żeby liczyć z nich cel: ${z.ile} z 7 pełnych dni. `)+(o.wl?`Z Twoich wpisów: średnio ${r(z.sr/10)*10} kcal dziennie.`:pas?`Na początek dobrze jest między ${pas[0]} a ${pas[1]}.`:'Policzone z Twojej wagi i wpisów.')+bia,...o.notes.map(n=>NOTE[n])];
  if(!nie&&(!bl||ob.own)){if(ob.goal==='red')L.push(TXT.red);L.push(TXT.dla)}$('#obt').innerHTML=L.map(x=>`<p class="cap">${x}</p>`).join('')}
// Liczby bez klawiatury (1.21.0, przegląd pól z 21 gru): duża liczba, którą można stuknąć i wpisać, − i + (przytrzymanie przyspiesza), suwak przy liczeniu celu
const NB={kk:{st:50,min:10,max:5000,snap:1},obh:{st:1,min:100,max:250},obw:{st:.5,min:30,max:400,dec:1,snap:1},wt:{st:.1,min:20,max:400,dec:1},sk:{st:50,min:0,max:9950,snap:1},sp:{st:5,min:0,max:995,snap:1},
 pod:{st:10,min:10,max:300,snap:1},g:{st:gst,min:1,max:5000,snap:1,dec:1},eg:{st:gst,min:1,max:5000,snap:1,dec:1},ek:{st:1,min:0,max:LIM.k100},ef:{st:.1,min:0,max:100,dec:1},ec:{st:.1,min:0,max:100,dec:1},ep:{st:.1,min:0,max:100,dec:1},cmin:{st:5,min:5,max:600,snap:1},cdist:{get st(){return ctype==='Basen'?50:.5},get dec(){return ctype!=='Basen'},min:0,get max(){return ctype==='Basen'?30000:500},snap:1}};
const nbSt=(c,v)=>typeof c.st==='function'?c.st(v):c.st;
const DEFW={K:65,M:80,X:72},MAC0={sk:2000,sp:100};
const nbFmt=(id,v)=>id==='g'||id==='eg'?gf(v):NB[id].dec?d1(v):String(r(v));
const nbStart=id=>id==='wt'?wRef()||75:id==='obh'?SRWZ[ob&&ob.sex||'X']:id==='obw'?lastW()||DEFW[ob&&ob.sex||'X']:id==='g'?pick.f.g||100:id==='pod'?100:id==='cmin'?45:id==='cdist'?cLast()||(ctype==='Basen'?1000:5):MAC0[id]||0; // start, gdy pole jest puste
const nbx=(id,v,lab,unit,w,ph)=>`<div class="nb"><button class="ib" data-a="nstep" data-t="${id}" data-n="-1" data-rep="1" aria-label="${lab}: mniej">${IC.mi}</button><span class="nbv" style="--w:${w}ch"><input id="${id}" inputmode="${NB[id].dec?'decimal':'numeric'}" autocomplete="off" value="${esc(v)}"${ph?` placeholder="${ph}"`:''}${id==='wt'?' aria-label="Waga dziś w kg"':id==='sk'?' aria-label="Cel w kcal dziennie"':id==='pod'?' aria-label="Moja porcja w procentach"':''}><i>${unit}</i>${pasN('nb',`data-t="${id}" data-l="${lab}" data-u="${unit}"`)}</span><button class="ib" data-a="nstep" data-t="${id}" data-n="1" data-rep="1" aria-label="${lab}: więcej">${IC.plus}</button></div>`;
// pod liczbą w „Cel kalorii”: przedział, który widać na Diecie, i ostrzeżenie przy bardzo niskim celu
function celMT(){const t=$('#zpt');if(!t)return;const g=S.settings,k=r(num($('#sk').value)),ten=k===g.kcal,na=ten&&celStan().band,[a,b]=na||ten&&g.band||bandOf(k),pr=g.pr&&r(num($('#sp').value))===g.p?g.pr:0;
  t.innerHTML=k>=800?`<p class="cap">${k<1200?KLOW:(na?`Na początek dobrze jest między ${a} a ${b}.`:`W celu od ${a} do ${b} kcal.`)+(pr?` Białko ${pr[0]}–${pr[1]} g.`:'')}</p>`:''}
function nbSync(el){const id=el.id;if(id==='sk'||id==='sp')celMT();if(id==='g')pv();if(id==='pod')podPv();if(id==='eg'||ETY.some(q=>q[0]===id))etyUpd(id);if(id==='cdist')document.querySelectorAll('[data-a=cdSet]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===num(el.value))));
  if(ob&&(id==='obw'||id==='obh'))calcUpd();if(ob&&id==='sk'){ob.own=num(el.value)>0;calcUpd()}}
const pasH=()=>lsGet('fit.zpr')||lsGet('fit.pas')==='9'?'':'<p class="cap zpr">Przesuń liczbę palcem w bok albo stuknij i wpisz.</p>',pasZn=()=>{lsSet('fit.zpr','1');document.querySelectorAll('.zpr').forEach(e=>e.remove())}; // jedno zdanie do pierwszego użycia (fit.pas 9: ktoś już przesunął liczbę gdzie indziej, ui/pas.js)
// basen i cardio: minuty i dystans palcem w bok albo − i +, pod spodem ostatni dystans i typowe
const cLast=()=>{const w=cardios().filter(w=>w.name===ctype&&w.m>0).sort((a,b)=>b.start-a.start)[0];return w?ctype==='Basen'?r(w.m):r1(w.m/1000):0};
const cBody=()=>{const b=ctype==='Basen',u=b?'m':'km',n=b?'Metry':'Kilometry',l=cLast();
  return`<div class="mr" style="margin-top:12px"><div class="mrr"><label for="cmin">Minuty</label>${nbx('cmin',cPrev(ctype),'Minuty','min',3.4)}</div><div class="mrr"><label for="cdist" id="cdl">${n}</label>${nbx('cdist','',n,u,4.4,'brak')}</div></div><div class="chips">${[...new Set([l,...(b?[500,1000,1500,2000]:[3,5,10])])].filter(Boolean).map(x=>`<button data-a="cdSet" data-v="${x}" aria-pressed="false">${x===l?'ostatnio ':''}${nbFmt('cdist',x)}\u00a0${u}</button>`).join('')}</div>`};
// przerwy w Ustawieniach: te same wartości co przy jednym ćwiczeniu
/* wybór ćwiczenia (dodaj, zamień): przy zamianie najpierw to, co na tę samą partię było już robione (cel policzy się z historii), potem podobne z biblioteki,
   dalej reszta historii i biblioteki; po literach zawęża, a słowa jak „biceps”, „ława” czy „RDL” też działają. Numer pierwszego pasującego wiersza to partia */
let exE=null; // zamieniane ćwiczenie albo null przy dodawaniu
const CZ=[['','Wszystkie'],['K','Klatka'],['P','Plecy'],['N','Nogi'],['B','Barki'],['R','Ręce'],['Z','Brzuch']];let exCz=''; // partia wybrana nad listą
/* Bez tekstu i bez partii: najpierw robione, potem po trzy z każdej partii i „Więcej”. Partia: robione, potem cała biblioteka. Tekst: core/szukaj-cw.js, wybacza literówkę. */
const exH=()=>Object.values(S.workouts).filter(x=>x.end&&!x.kind).sort((a,b)=>b.start-a.start).flatMap(x=>x.ex.map(e=>e.name)); // zrobione ćwiczenia od ostatniego
// Trzy zamienniki od razu w menu ćwiczenia: podobne, które już ktoś robił, potem reszta podobnych, a na końcu inne zrobione na tę samą partię. Pełna lista jest pod „Inne z listy”
const zamN=(n,ex)=>{const H=exH(),al=alts(n),g=(partie(n)||{}).g,jest=new Set(ex.map(e=>nz(e.name))),m=new Map;for(const x of[...H.filter(x=>al.some(a=>same(a,x))),...al,...H.filter(x=>g&&(partie(x)||{}).g===g)]){const k=nz(x);if(!jest.has(k)&&!m.has(k))m.set(k,x)}return[...m.values()].slice(0,3)};
let exDo='';const exList=()=>{const ew=exDo==='ewWpis',w=ew?PT.E:active()||{id:'',ex:(klPl()||{ex:[]}).ex},cz=exCz,q=(($('#xn')||{}).value||'').trim(),on=new Set(w.ex.map(e=>nz(e.name))),uniq=L=>{const m=new Map;for(const n of L){const k=nz(n);if(!on.has(k)&&!m.has(k))m.set(k,n)}return[...m.values()]};
  const H=uniq(exH()),L=uniq([...H,...EXLIB]),B=L.slice(H.length),cg=n=>exKod(n)[0]||'';
  const row=(n,t)=>{const l=lastSets(n,w.id),b=l&&l.reduce((a,x)=>num(x.w)>num(a.w)||num(x.w)===num(a.w)&&num(x.r)>num(a.r)?x:a);return`<button class="row" data-a="${ew?'ewWez':exDo==='ssWpis'?'ssWez':active()?'exQuick':'klPick'}" data-n="${esc(n)}"${exE&&active()?` data-e="${w.ex.indexOf(exE)}"`:''}><div>${esc(n)}${t||b?`<small>${[t,b?'ostatnio '+tg(n,num(b.w),esc(b.r)):''].filter(Boolean).join(' · ')}</small>`:''}</div>${IC.go}</button>`};
  const kar=(h,L,w='')=>L.length?`${h?`<h3 class="fh">${h}</h3>`:''}<div class="card">${L.map(x=>row(...[].concat(x))).join('')}${w}</div>`:'';
  if(q){const O=szukajCw(q,L,H.length).slice(0,12);return O.length?kar('',O):`<p class="cap" style="padding-left:0">Nie ma na liście. Dodaj pod własną nazwą.</p>`}
  if(cz){const w=n=>exKod(n).includes(cz),P=PARTIE.filter(p=>p[2]===cz),b=B.filter(w);return kar('',H.filter(w))+(P.length<2?kar(H.some(w)?'Inne':'',b):P.map(([k,n])=>kar(n,b.filter(x=>(partie(x)||{}).g===k))).join('')+kar('Inne',b.filter(x=>!P.some(p=>p[0]===(partie(x)||{}).g))))}
  const al=exE?alts(exE.name):[],g=exE&&(partie(exE.name)||{}).g,pod=n=>al.some(a=>same(a,n)),ta=n=>!!g&&(partie(n)||{}).g===g,Z=exE?uniq([...H.filter(n=>pod(n)||ta(n)),...al,...(al.length?[]:EXLIB.filter(ta).slice(0,8))]).slice(0,12):[],W=new Set(Z);
  return kar('',Z.map(n=>[n,pod(n)?'podobne':'ta sama partia']))+kar(Z.length?'Robione':'',H.filter(n=>!W.has(n)).slice(0,8))+
    CZ.slice(1).map(([k,t])=>{const b=B.filter(n=>cg(n)===k&&!W.has(n));return kar(t,b.slice(0,3),b.length>3?`<button class="row addrow" data-a="exCzS" data-k="${k}">Więcej (${b.length-3})</button>`:'')}).join('')};
const exCzH=()=>`<div class="czs" id="xcz">${CZ.map(([k,t])=>`<button data-a="exCzS" data-k="${k}" aria-pressed="${exCz===k}">${t}</button>`).join('')}</div>`;
const exCzU=k=>{exCz=k;const s=$('#xcz'),x=s.scrollLeft;s.outerHTML=exCzH();$('#xcz').scrollLeft=k?x:0};
/* Pole do mówienia rośnie razem z tekstem, a zaczyna od dwóch wierszy, bo przy otwartej klawiaturze lista pod nim ma na iPhonie jakieś 250 px. Nowe Safari robi to samo (field-sizing). */
const rosnie=t=>{if(CSS.supports('field-sizing','content'))return;t.style.height='0';t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
const obcy=(t,a,b)=>`<div class="card"><div class="empty">${t}</div></div><div class="btns sbar"><button class="btn" data-a="${a}">${b}</button></div>`;
const potemH=(co,t)=>`<span class="ptm">Potem ${co}${t?': '+esc(t):''}</span>`; // nad przyciskiem: druga połowa zdania o jedzeniu i o treningu czeka na swoją kolej
const tzCisza=()=>{if($('#tzl .zpx'))TZ.cisza($('#tzq').value)}; // lista stoi i zapadła cisza: to, co padnie potem, może ją poprawiać
let tzW=null,tzT='',tzN=null,tzJe='';const tzRys=zyje=>{let v=tzT=$('#tzq').value;if(!ROZ){rozum().then(()=>{if($('#tzq'))tzRys(zyje)},()=>{});return null}tzJe='';if(!v.trim())tzN=null;if(saNotatki(v)){tzT='';if(!dalejN(v,1)){$('#tzq').value='';toast(JUZN)}return null}const M=TZ.mieszane(v,oJedz);if(M){tzJe=M.jedz;v=M.tr}const o=v.trim()?(tzW=TZ.nowy(v,trSel),TZ.lista(tzW,v)):null,pot=(M?potemH('jedzenie',M.jedz):'')+(o&&(+lsGet('fit.mow')||0)<3?TZ.podpP(o):'');if(zyje&&o){const n=document.createElement('div');n.innerHTML=TZ.rysuj(o,pot);const N=[...n.querySelectorAll('.zpx>.row,.tr-uw,[data-a=tzNowy]')];$('#tzl').querySelectorAll('.zpx>.row,.tr-uw,[data-a=tzNowy]').forEach((e,i)=>{e.innerHTML=N[i].innerHTML;e.disabled=N[i].disabled});return o}$('#tzl').innerHTML=o?TZ.rysuj(o,pot):jedz(v)?obcy('To brzmi jak jedzenie.','mowJe','Dodaj w diecie'):v.trim().length>12?'<p class="cap" style="padding-left:0">Jeszcze nic nie rozumiem. Potrzebne są ćwiczenie, serie i ciężar.</p>':!v&&notO()?'<div class="btns"><button class="btn sec2" data-a="kuchW">Podyktowane</button></div>':'';return o}; // tzT: tekst zostaje, gdy arkusz zamknie się przypadkiem; tzN: {ts, not} notatek ze skrótu, z których jest ten tekst; zyje: ktoś pisze w polu na liście, więc pola zostają, zmieniają się tylko liczby obok
const tzMowi=()=>{const q=$('#tzq');if(!q)return;tzT=q.value;if(poczeka(tzMowi))return;tzRys();const L=$('#tzl');if(!L)return;L.classList.add('trwa');clearTimeout(mowZ);mowZ=setTimeout(()=>{mowZ=0;L.classList.remove('trwa');tzCisza();pewne('#tzl','tzNowy')},700)};
const exPick=(b,d)=>(exDo=d,`${exCzH()}<input id="xn" placeholder="Szukaj albo wpisz własne" aria-label="Nazwa ćwiczenia" autocomplete="off" autocorrect="off" enterkeyhint="done"><div id="xl" style="margin-top:12px">${exList()}</div><button class="btn wide" style="margin-top:12px" id="xb" hidden data-a="${d}"${exE&&active()?` data-e="${active().ex.indexOf(exE)}"`:''}>${b}</button>`);
let ssE=null;const ssL=()=>((ssE!=null?active():klPl())||{}).ex,ssI=()=>ssE??klI; // superseria: numer ćwiczenia w treningu albo null, gdy chodzi o klocek planu
const ssZap=(f,t)=>{if(ssE!=null){const w=active(),b=JSON.stringify(w.ex),x=w.ex[ssE],i=x.sets.findIndex(s=>!s.done);f();selS=i<0?null:{x,s:i};put('workouts',w.id);close();render();nxShow();return toast(t,()=>{const x=active();if(!x||x.id!==w.id)return;x.ex=JSON.parse(b);selS=null;put('workouts',x.id);render()})}
  const x=klPl(),e=x.ex[klI],c=klCofnij(t,[x.id]);f();klI=x.ex.indexOf(e);close();klZap(x);c()};
const ewZm=i=>{const s=PT.wpisz(i.dataset.ew,i.value.trim().replace(',','.')),r=i.closest('.set');if(s&&r){r.classList.toggle('done',!!s.done);r.querySelector('.ok').setAttribute('aria-pressed',!!s.done)}}; // liczby w „Popraw serie”
const wNaz=()=>wDz()===today()?'Waga dziś':'Waga, '+dzienN(wDz()).toLowerCase();
const wBox=(tw,lw)=>`<div class="wst">${nbx('wt',tw?d1(tw):lw?d1(lw):'',wNaz(),'kg',4.4,'kg')}<p class="cap" style="text-align:center;padding:4px 0 10px">${tw?wDz()===today()?'Dzisiejsza jest już zapisana.':'Już zapisana.':lw?'Ostatnia waga':''}${wagi().length<2?`${tw?' ':lw?'. ':''}Wykres po drugim ważeniu.`:''}</p><button class="btn wide" data-a="saveW">Zapisz wagę</button></div>`;
const chip=(k,v,t)=>`<button data-a="obSet" data-k="${k}" data-v="${v}" aria-pressed="${String(ob[k])===String(v)}">${t}</button>`;
const A={
  skan(d){const k=d&&d.k||(parItem||swapItem?'kod':lsGet('fit.skan')||'kod');if(k==='kod')return A.scan();
    if(k==='etykieta'){newCode='';newName='';return sheet('Skanuj',skanTab(k)+etyIn('Zrób zdjęcie etykiety')+etyGal()+`<p class="cap" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wpisz liczby ręcznie. ':''}${etyRada} Zdjęcie zostaje w telefonie.<span id="prm"></span></p><button class="btn sec2 wide" data-a="newFood" data-k="1">Wpisz ręcznie</button>`),pobranie()}
    lsSet('fit.skan',k);loadDB();const n=par?par.L.length:0;
    sheet('Skanuj',`${skanTab('paragon')}${n?`<button class="btn wide" style="margin-bottom:10px" data-a="parBack">Wróć do sprawdzania (${n})</button>`:''}<div id="prl"><label class="btn wide" for="prf" data-a="parFoto" style="margin:0 0 8px;font-size:17px;cursor:pointer">Zrób albo wybierz zdjęcie</label></div><input id="prf" type="file" accept="image/*" hidden><div id="prw"><button class="btn sec2 wide" data-a="parPaste">Wklej tekst z paragonu</button></div><div id="prbox"></div><div class="pfo" id="prf2" hidden></div><p class="cap" id="prst" role="status" style="padding-left:0">${lsGet('fit.ocr')?'Ostatnio czytanie zdjęcia zostało przerwane. Jeśli to się powtórzy, wklej tekst z paragonu.':''}</p><p class="cap" style="padding-left:0">Paragon albo zrzut ekranu zamówienia. Zdjęcie zostaje w telefonie.<span id="prm"></span></p><details class="cap" style="padding-left:0"><summary>Jak skopiować tekst ze zdjęcia</summary>Otwórz zdjęcie paragonu w Zdjęciach, przytrzymaj palec na tekście, zaznacz całość i stuknij Kopiuj. Potem wróć tu i wklej.</details>`);
    pobranie()},
  parFoto(){aparat().then(()=>przygotuj()).catch(()=>{})}, // czytnik rusza od razu, zanim zdjęcie będzie gotowe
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
  /* Zakładka tylko przełącza pasek nad zakładkami i nigdy sama nie otwiera listy ani zapisu: stuknięta pierwszy raz pokazuje swój pasek, jeszcze raz go zwija. Listę otwiera dopiero przycisk w pasku albo „+” przy posiłku. */
  dkSel(d,el){if(dwaZ(d.k))return;const x=($('.plb')||{}).scrollLeft||0,z=el.getAttribute('aria-pressed')==='true';if(d.k==='waga')lsSet('fit.wagZ',z?today():'');
    dkS=z?'':d.k;dkI=/^m/.test(dkS)?ileM(+d.k[1]):0;render();zakl(x,el);const b=$('.dk [aria-pressed=true]');if(b)b.scrollIntoView({inline:'nearest',block:'nearest'})},
  kal(){kalS()},
  tydz(d){return liczby().then(()=>sheet('Tydzień',tydzHtml(d&&d.k,IC.l)),()=>{})}, // kafel z liczbami w Kalendarzu
  idz(d){close();cur=d.k;$('#toast').classList.remove('on');dkS=dkS&&null;tab='dieta';render();scrollTo(0,0)},
  tab(d){if(tab!==d.t){trSel=trZw=dkS=null;$('#toast').classList.remove('on')}else if(d.t==='dieta'&&cur!==today())cur=today();tab=d.t;render();scrollTo(0,0)},
  day(d){dkS=dkS&&null;$('#toast').classList.remove('on');cur=shift(cur,+d.n);render()}, // dkS&&null: wybór zakładki należał do tamtego dnia, a zwinięty pasek ('') zostaje zwinięty także na następnym
  close(d,el){if(el&&el.closest('.top')){if($('#tzq')){const N=tzN,t=tzT,ts0=S.settings.kuchT;tzT='';tzN=null;TZ&&TZ.czysc();if(N){S.settings.kuchT=N.ts;put('settings','main');close();return toast('Pominięty trening z notatek',()=>{S.settings.kuchT=ts0||'';put('settings','main');A.tzMow({...N,t})})}}if($('#sheet.mow'))mowP.t=''}close()}, // krzyżyk to świadome „nie”: podyktowane znika, żeby nowe zdanie nie kleiło się do starego; po przypadkowym zamknięciu (tło, przeciągnięcie) czeka
  today(){dkS=null;cur=today();tab='dieta';render()}, // telefon otwiera kalendarz sam, komputer dopiero na prośbę
  add(d,el){addMeal=+d.m;newCode='';swapItem=null;parItem=null;kupAll=0;oncand=[];if(kaKl!==kaK())KA=null;if(!d.keep){adl=[];oko=null}loadDB();rozgrzej();sheet(MEALS[addMeal],`<input id="q" type="search" enterkeyhint="search" placeholder="Szukaj albo powiedz cały posiłek" aria-label="Szukaj produktu" autocomplete="off"><div class="btns" style="margin:10px 0"><button class="btn sec2" data-a="skan">Skanuj</button><button class="btn sec2" data-a="newFood">Własny produkt</button>${notO()?'<button class="btn sec2" data-a="kuchW">Podyktowane</button>':''}</div><div id="fl"></div><div id="on" style="margin-top:10px"></div>`,mpo());$('#q').addEventListener('paste',e=>{const t=e.clipboardData?.getData('text/plain')||'',q=e.target;if((t.match(/\n\s*\S/g)||[]).length<3||q.value.trim())return; // pole jednowierszowe skleiłoby wiersze przepisu
      e.preventDefault();rozum().then(()=>{if($('#q')!==q)return;if(przZ(t.trim()))return A.mow({m:addMeal,t:t.trim()});q.value=t.replace(/\s*\n\s*/g,' ').trim();flist()},()=>{})});flist();if(el&&!$('#fl .tpk')&&!cand.some(f=>f.cm||f.fav||f.src==='kupione'))pisz($('#q'))}, // nic, co pasuje do tego posiłku: od razu klawiatura
  /* Mówienie: od razu duże pole i klawiatura, a na niej mikrofon iPhone'a. Własnego mikrofonu nie ma, bo rozpoznawanie mowy w aplikacji z ikony na iPhonie zawodzi (WebKit 225298 i 321436), a to z klawiatury działa. */
  okoS(d){okoM=+d.m;aparat().then(()=>OKO.przygotuj()).catch(()=>{})}, // model wczytuje się już w czasie celowania
  mow(d){A.add({m:d.m});const q=$('#q'),t=document.createElement('textarea'),n=+lsGet('fit.mow')||0;t.id='q';t.className='mwq';t.rows=2;t.autocomplete='off';t.enterKeyHint='done';t.placeholder=przyk('q');t.setAttribute('aria-label','Powiedz, co było');
    $('#sheet').className='mow';$('#sheet .btns').remove();if(d.dz){const h=$('#sheet h2');h.dataset.t=h.textContent='Dziś, '+MEALS[addMeal].toLowerCase()}q.replaceWith(t);if(n<3)t.insertAdjacentHTML('afterend','<p class="mwh">Stuknij mikrofon na klawiaturze i mów</p>');t.value=d.t||(mowP.n===ileW()&&Date.now()-mowP.at<6e5?mowP.t:'');if(t.value){rosnie(t);kiedy()}if(!d.t)pisz(t)},
  async pick(d,el){const f=(d.o?oncand:cand)[+d.i],q=$('#q');if(!f)return;if(!d.o&&f.kc)return A.quick(d,el);if(!KES){await kesy();if(q&&!q.isConnected)return}portion({...f});if(pick)pick.q=q&&q.value}, // produkt brany przed czekaniem: lista może się w tym czasie przerysować
  quick(d,el){const f=cand[+d.i];if(!f)return;if(parItem)return parPick(f);if(swapItem)return doSwap(swapItem,f);const g=f.kc?0:f.g||100,dd=day(cur,1),il=f.kc?r(f.kcal)+' kcal':gf(g)+' g'; // jedno dotknięcie: ta sama porcja co ostatnio, arkusz zostaje otwarty
    addItems([f.kc?{name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c}:{name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}]);const it=dd.items[dd.items.length-1];render();adl=[it.id,...adl];
    drg();const q=$('#q');if(q&&q.value){q.dataset.b=q.value;q.value='';pisz(q);flist();gone();const sq=q.dataset.b;toast('Dodano: '+f.name+', '+il,()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render();if($('#fl'))flist()}});return piecP([it],sq)} // z wyszukiwania: pole od razu wolne na następny produkt
    if(el.nextElementSibling)el.nextElementSibling.remove();el.outerHTML=pas('g',gf(g),'g',`data-id="${esc(it.id)}"`);el=document.querySelector(`#fl pas-n[data-id="${it.id}"]`);el.classList.add('nowe'); // z listy: w miejscu „+” staje porcja do poprawienia palcem
    toast('Dodano: '+f.name+', '+gf(g)+' g',()=>{const ix=dd.items.indexOf(it);if(ix>=0){okoW&&okoW();dd.items.splice(ix,1);put('days',dd.id);render()}
      if(el&&el.isConnected){flPod(el,g,f.kcal*g/100);el.outerHTML=`<button class="ib qadd" data-a="quick" data-i="${d.i}" aria-label="Dodaj od razu ${r(g)} g">${IC.plus}</button>${drgIn()}`}});piecP([it])},
  kcDod(d,el){const p=$('#kin');if(!d.v&&wrong([[p,'kalorie',5000]]))return;const v=d.v||r(num(p.value));if(!(v>=30))return toast('Podaj kalorie');if(!ROZ)return void rozum().then(()=>A.kcDod({v},el));
    const f=samoK($('#q').value.trim()+' '+v+' kcal');if(!f)return;cand=[f];A.quick({i:0},el)}, // nieznane danie: nazwa zostaje, kalorie jednym stuknięciem
  kcInna(d,el){el.parentNode.innerHTML='<input id="kin" inputmode="numeric" autocomplete="off" aria-label="Kalorie" placeholder="kcal"><button data-a="kcDod">Dodaj</button>';pisz($('#kin'));gone()}, // dokładna liczba z menu, w miejscu trzech przybliżonych
  zdDel(d){const[x]=zd.splice(+d.j,1),L=zd;if(x&&x.kl)zdPam(x);if(x&&x.dop){const u=x.dop.co?uczN(0,0,x.dop):uczT([[x.dop,0]]);toast({m:'Masła już nie dopiszę',o:'Oleju już nie dopiszę',k:'Do kawy już tego nie dopiszę',h:'Do herbaty już tego nie dopiszę'}[x.dop.r],()=>{u();if(zd===L&&$('#zdl')){L.splice(+d.j,0,x);if(zdZm&&x.kl)zdZm.W.delete(x.kl.join('|'));zdRys()}})}gone();if(zd.some(x=>!x.brak))zdRys();else{$('#q').value='';flist()}},
  zdZw(d){const x=zd[+d.j],b=x&&x.zwA;if(!b)return;const g=gd(x),a=zd.filter(y=>y.zw&&gd(y)===g).map(y=>({...y,zwA:null})),n=b.map((y,i)=>({...y,k:x.k,zwA:i?null:a}));for(let i=zd.length-1;i>=0;i--)if(zd[i].zw&&gd(zd[i])===g)zd.splice(i,1);zd.splice(+d.j,0,...n);zdRys()}, // drugi zwykły zestaw zamiast pierwszego, rzeczy dopowiedziane zostają
  zdNa(d){const n=+d.n;if(n>1&&!zd.prz)lsSet('fit.osob',n);zdOs(d.q,n);zdPam(0,d.q);zdRys()},
  zdAlt(d){const x=zd[+d.j],a=x&&x.alt[+d.i];if(!a)return;const{name,g,n,kcal,p,f,c}=x;Object.assign(x,{byl:[{name,g,n,kcal,p,f,c},...(x.byl||[]).filter(b=>b.name!==a.name)],name:a.name,g:zd.gar&&x.il||x.ch?x.g:a.g||x.g,n:a.g?a.n||n:n,kcal:a.kcal,p:a.p,f:a.f,c:a.c,sure:true,inn:0,gp:0,pw:1});zdRys()},
  zdIl(d){zdG(d.j,+d.v);zdRys()},
  zdIn(d){const x=zd[+d.j];if(!x)return;x.inn=x.sure&&x.inn?0:1;if(x.inn)x.alt=zdInne(x);if(x.inn&&!x.alt.length){x.inn=0;return toast('Nie znam nic podobnego. Usuń i powiedz inaczej')}zdRys()}, // stuknięta nazwa: czym zamienić, jak na liście dnia
  zdBr(d){zd[+d.j].otw=1;zdRys()},
  zdKc(d){const x=zd[+d.j],m=x.meal??addMeal,k=samoK(x.txt+' '+d.v+' kcal',m);if(!k)return;zd[+d.j]={...k,meal:m,k:x.k,g:100,sure:true,pw:1,kl:x.kl,txt:x.txt};zdRys()}, // nieznana rzecz w zdaniu: jedno stuknięcie w kalorie zamiast osobnego szukania
  popNowe(){popNie=kalorie($('#q').value.trim());flist()},
  popZap(){if(!popW)return;if(popW.tak){popW=null;return close()}const{ids,na,stara}=popW,d=day(cur,1),byly=d.items,i=byly.findIndex(x=>ids.includes(x.id));popW=null;if(i<0)return flist(); // „Cofnij” oddaje starą listę
    const L=byly.filter(x=>!ids.includes(x.id)),{mj,g,name}=byly[i],um=na&&na.name===name&&ids.length===1&&na.g?uczM([[name,mj,g,na.g]]):()=>{};if(na)L.splice(byly.slice(0,i).filter(x=>!ids.includes(x.id)).length,0,{id:uid(),...na,...mj&&na.name===name&&ids.length===1?{mj}:{}});d.items=L;put('days',d.id);close();render();
    toast((na?'Poprawiono: ':'Usunięto: ')+short(na?na.name:stara.name),()=>{day(cur,1).items=byly;put('days',cur);um();render()})},
  zdAdd(){const pot=zdPot;if(mowZ){if(!zd.prz&&bezU(mowJ())!==mowL)return flist();clearTimeout(mowZ);mowZ=0}if($('#sheet.mow')){lsSet('fit.mow',String((+lsGet('fit.mow')||0)+1));przDalej('q')}const L=zd.filter(x=>!x.brak),za=L.find(x=>!(x.g>0&&x.g<=LIM.g));if(za)return toast(`Popraw liczbę: ${short(za.name)} od 0 do ${LIM.g}\u00a0g`);const o=[],dni=new Set,um=uczM(L.filter(x=>x.gp&&!x.dop).map(x=>[x.name,miaraZ(x),x.gp,x.g])),ut=uczT(L.filter(x=>x.gp&&x.dop&&!x.dop.co).map(x=>[x.dop,x.g]),L,zd.raw||''),un=uczN(L,zd.raw||'');for(const x of L){const k=x.k||cur,dd=day(k,1),n=x.n>1&&x.n%1===0&&!x.ch?x.n:1,g=x.g/n,mj=miaraZ(x);for(let j=0;j<n;j++){const i={id:uid(),meal:x.meal??addMeal,name:x.name,...x.kc?{}:{g},...x.gr||x.cz<1?{gar:nazwaGarnka((zd.gar&&zd.gar[x.q]||{}).t||'')||1}:x.i&&x.i.gar?{gar:x.i.gar}:{},...mj?{mj:[mj[0],mj[1]/n]}:{},kcal:x.kcal*g/100,p:x.p*g/100,f:x.f*g/100,c:x.c*g/100};if(x.il)swoja('g|'+i.id);o.push(i);dd.items.push(i)}dni.add(k)}
    const ds1=S.settings.ds===undefined&&o.some(i=>i.meal===4);if(ds1){S.settings.ds=1;put('settings','main')} // powiedziane raz dostaje własne miejsce
    for(const k of dni)put('days',k);const[k1]=dni,raw=zd.raw||'',ts0=S.settings.kuch,ts=zd.ts,not=zd.not;if(ts){S.settings.kuch=ts;put('settings','main')}zd=null;close();render();if(not)dalejN(not);else if(pot)A.tzMow({t:pot});toast((dni.size<2&&k1!==cur?dzienN(k1)[0].toUpperCase()+dzienN(k1).slice(1)+': dodano ':'Dodano: ')+pl(L.length,'produkt','produkty','produktów'),()=>{for(const k of dni){const dd=day(k,1);dd.items=dd.items.filter(i=>!o.includes(i));put('days',k)}um();ut();un();if(ds1){delete S.settings.ds;put('settings','main')}if(ts){S.settings.kuch=ts0||'';put('settings','main')}render()});if(!ts&&k1===today())piecP(o,raw)},
  async slady(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('Nie wkleiło się. Stuknij jeszcze raz i wybierz „Wklej”')}try{await sladow()}catch(e){return}if(!saSlady(t))return toast('Najpierw skopiuj całą notatkę „Ślady”');await Promise.all([loadDB(),rozum()]);KA=null;if(!S.settings.slad){S.settings.slad={r:{},ok:[]};put('settings','main');render()}const w=sladOtw(t);if(w!==true)toast(w)},
  async kuchW(){let t='';try{t=await navigator.clipboard.readText();await Promise.all([sladow(),rozum()]);t=bezSladow(t)}catch(e){return toast('Nie wkleiło się. Stuknij jeszcze raz i wybierz „Wklej”')}if(!saNotatki(t))return toast('Nie ma czego wkleić. Powiedz coś do skrótu Szlif');const q=$('#q');if(!q||!zNot(t).jedz.length){if(dalejN(t,!q))return;if(!q)return toast(JUZN)}q.value=t;flist()},
  notTr(){dalejN($('#q').value,1)},
  fav(d,el){const f=pick&&pick.f;if(!f)return;gone();const on=!isFav(f.name),id=favId(f.name);
    if(on&&pick.ulu){S.favs[id]=pick.ulu;put('favs',id)}else{pick.ulu=on?null:S.favs[id];setFav(f,on,num(($('#g')||{}).value)||f.g||100)}
    el.setAttribute('aria-pressed',String(on));el.setAttribute('aria-label',on?'Usuń z ulubionych':'Dodaj do ulubionych');render()}, // zmianę widać po gwiazdce, a komunikat leżałby na gramach; drugie stuknięcie oddaje ulubiony z jego dawną porcją, a nie z gramami z pola
  prepDel(){const m={...(S.settings.prep||{})};delete m[nz(pick.f.name)];S.settings.prep=m;put('settings','main');render();portion(pick.f,pick.edit,pick.n);prepShow()},
  pmul(d){$('#g').value=gf(pick.por*d.x);drg();pv()},
  kesD(){kesD()},kesT(){kesT()},kesZ(){lsSet('fit.kesDzw',lsGet('fit.kesDzw')==='0'?'1':'0');kesZ()},
  savePortion(){const s=scaled(),n=pick.n||1;if(wrong([[$('#g'),'gramy',LIM.g]]))return;if(s.g<=0)return toast('Podaj ilość w gramach');
    if(pick.edit){const d=day(cur,1),g=grpOf(pick.edit);if(n===g.length)uczM([[g[0].name,g[0].mj,g[0].g,s.g]]);g.forEach(i=>Object.assign(i,s)); // ta sama porcja dla wszystkich sztuk
      for(let j=g.length;j<n;j++)d.items.push({...g[0],id:uid()});
      if(n<g.length){const rm=g.slice(n);d.items=d.items.filter(i=>!rm.includes(i))}
      put('days',cur)}
    else{const f=pick.f; // produkt z bazy online zostaje w telefonie, żeby następnym razem był pod ręką i bez internetu
      if(f.src==='online'&&!Object.values(S.foods).some(x=>(f.code&&x.code===f.code)||same(x.name,f.name))){const id=uid();S.foods[id]={id,u:Date.now(),name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g:s.g,...(f.code?{code:f.code}:{})}}
      const dd=day(cur,1),n0=dd.items.length;addItems(Array.from({length:n},()=>({name:f.name,...s})));const added=dd.items.slice(n0);
      adl=[...added.map(i=>i.id),...adl];render();A.add({m:addMeal,keep:1});const q=$('#q');if(q)pisz(q); // arkusz „Dodaj” zostaje otwarty z polem szukania: następny produkt bez ponownego „+ Dodaj”
      toast('Dodano: '+f.name+', '+gf(s.g)+' g'+(n>1?' × '+n:''),()=>{okoW&&okoW();dd.items=dd.items.filter(i=>!added.includes(i));put('days',dd.id);render();if($('#fl'))flist()});return piecP(added,pick.q)}
    close();render()},
  nset(d){pick.n=Math.max(1,Math.min(50,(pick.n||1)+(+d.n)));$('#nn').textContent=pick.n;$('#gl').textContent=pick.n>1?'Gramy na sztukę':'Ilość w gramach';pv()},
  kkSave(){const i=pick&&pick.edit;if(!i||wrong([[$('#kk'),'kalorie',5000]]))return;const v=num($('#kk').value);if(!(v>0))return toast('Podaj kalorie');close();setK(i,v)},
  editItem(d){const i=day(cur).items.find(i=>i.id===d.id);if(!i)return;
    if(!(i.g>0)&&i.kcal>0){pick={f:i,edit:i,n:1};return sheet(i.name,`<label for="kk">Kalorie</label>${nbx('kk',String(r(i.kcal)),'Kalorie','kcal',5)}<div class="btns sbar" style="margin-top:14px"><button class="btn ghost" data-a="delItem">Usuń</button><button class="btn" data-a="kkSave">Zapisz</button></div>${przH(i)}`)}
    const g=i.g||100;addMeal=i.meal;const na=v=>(v||0)/g*100,f=()=>portion({name:i.name,g,kcal:na(i.kcal),p:na(i.p),f:na(i.f),c:na(i.c)},i);d.juz?f():zKes(f)}, // juz: iPhone wysuwa klawiaturę tylko w tym samym stuknięciu, więc na rysunek nie czekamy
  delItem(){const i=pick.edit;close();delI(i)},
  przC(d,el){el.setAttribute('aria-pressed',String(el.getAttribute('aria-pressed')!=='true'))},
  przen(d){const e=pick.edit,D=day(cur,1),k=cur,g0=$('#g'),g=g0?num(g0.value):0,u=e&&pick.n===1&&e.g>0&&g>0&&g<=LIM.g&&g!==num(gf(e.g))?setG(e,g,2):null, // gramy zmienione przed przeniesieniem idą razem z rzeczą
      cp=$('#sheet [data-a=przC][aria-pressed=true]'),L=cp?D.items.filter(i=>i.meal===e.meal):grpOf(e),co=cp?MEALS[e.meal]:short(e.name),m0=e.meal;close();
    if(d.m==='j'){const j=shift(k,1),J=day(j,1),N=L.map(i=>({...i,id:uid()}));J.items.push(...N);put('days',j);render();return toast(`Skopiowane na ${jutroN(k).toLowerCase()}: ${cp?co.toLowerCase():co}`,()=>{J.items=J.items.filter(i=>!N.includes(i));put('days',j);if(u)u();render()})}
    if(d.m==='w'){const j=shift(k,-1),J=day(j,1),P=D.items.slice();D.items=D.items.filter(i=>!L.includes(i));J.items.push(...L);put('days',k);put('days',j);render();return toast(`${co} → ${dzienN(j)}`,()=>{J.items=J.items.filter(i=>!L.includes(i));D.items=P;put('days',j);put('days',k);if(u)u();render()})}
    for(const i of L)i.meal=+d.m;put('days',k);render();toast(`${co} → ${MEALS[+d.m]}`,()=>{for(const i of L)i.meal=m0;put('days',k);if(u)u();render()})},
  startT(d){tab='trening';A.start(d)},
  kuchOn(){if(S.settings.kuch===undefined){S.settings.kuch='';put('settings','main');toast('Przycisk jest w „Dodaj”')}close();render()},
  sladOff(){const s=S.settings.slad,z=()=>{put('settings','main');render()};delete S.settings.slad;close();z();toast('Dzień z telefonu wyłączony',()=>{S.settings.slad=s;z()})},
  kuchOff(){delete S.settings.kuch;delete S.settings.kuchT;put('settings','main');close();render()},
  prop:wpiszProp,pop:popraw,
  zak(){const g=glowa();if(nietknieta()&&zkNowa().L.length||!zkTrwa()&&!(g&&shift(g.d,g.dni-1)>today()&&zkWid().length))zkZrob();zakShow(1);render()},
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
  zkPlus(d){const x=S.lista[d.id];if(!x)return;zkRusz();delete x.m;if(!(iloscL(x)>0))x.n=x.j.m>1&&x.j.g>1?6:Math.max(x.j.st,x.j.g===1?200:0);persist();zakShow();gone();toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(x),x.j))},
  zkBialko(){if(!zkB)return;zkRusz();const x=zkB.x,o=S.lista[x.id],z=o?{...o}:null;zkNie=1;S.lista[x.id]=o?{...o,m:0,n:iloscL(o)+ile(x,glowa().dni)}:{...x,o:Object.keys(S.lista).length};persist();zakShow();gone();
    toast('Na liście: '+krotko(x.name)+' '+ilTxt(iloscL(S.lista[x.id]),x.j),()=>{if(z)S.lista[x.id]=z;else delete S.lista[x.id];zkNie=0;persist();zakShow()})},
  zkDop(){const q=$('#zkq'),v=q.value.trim().replace(/\s+/g,' ');if(!v)return pisz(q);const n=nz(v),f=[...recents(0),...favOn(),...BASE].find(f=>nz(f.name)===n||nz(krotko(f.name))===n),o=Object.keys(S.lista).length;
    if(f){const id=kid(f.name),x=S.lista[id];if(x){delete x.m;if(!(iloscL(x)>0))x.n=x.j.st}else{const j=jedn(f);S.lista[id]={id,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:f.g,gd:0,dom:0,j,n:j.m>1&&j.g>1?j.m:j.g===1?Math.max(j.st,200):j.st,sek:sekcja(f.name),o}}}
    else S.lista['t:'+n]={id:'t:'+n,name:v[0].toUpperCase()+v.slice(1),t:1,sek:5,o};
    persist();zakShow();pisz($('#zkq'))},
  async zkWys(){zkRusz();persist();const text=listaTxt();try{if(navigator.share)return await navigator.share({text})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);toast('Lista skopiowana')}catch(e){toast('Nie udało się wysłać listy')}},
  zkOd(){const b=S.lista;zkZrob();zakShow(1);gone();toast('Lista ułożona od nowa',()=>{S.lista=b;persist();zakShow(1)})},
  swapTo(d){const a=swapAlts[+d.j];if(a&&pick&&pick.edit)doSwap(pick.edit,a)},
  swapAny(){const i=pick&&pick.edit;if(!i)return;A.add({m:i.meal});swapItem=i;$('#sheet .top h2').textContent='Zamień: '+short(i.name);onlyKod()},
  newFood(d){const q=$('#q');if(!(d&&d.k))newName=q&&!zd?q.value.trim().slice(0,90):''; // k: ze zdjęcia albo z kodu, nazwa już jest; inaczej to, co wpisane w „Szukaj”
    if(newName)newName=newName[0].toUpperCase()+newName.slice(1);ety={wl:1,nm:newName,rec:{}};wlShow()},
  wlEdit(d){const f=S.foods[d.id];if(!f)return;ety={wl:1,id:f.id,nm:f.name,rec:{kcal:r(f.kcal),p:f.p,f:f.f,c:f.c}};wlShow();for(const[id,k]of Object.entries(RECK))if($('#'+id))$('#'+id).value=nbFmt(id,ety.rec[k]);wlLicz()},
  wlMak(){$('#wlr').hidden=false;wlLicz()},
  etySet(d){$('#eg').value=nbFmt('eg',+d.g);etyUpd('eg')},
  etyAdd(){if(ety.wl)for(const i of['#etn','#ek'])if(!$(i).value.trim()){if(document.activeElement===$(i))toast($('#eta').textContent);return pisz($(i))}
    const v=k=>num($('#e'+k).value),kc=v('k'),p=v('p'),f=v('f'),c=v('c'),eg=$('#eg');
    if(wrong([[$('#ek'),'kalorie na 100 g',LIM.k100],[$('#ef'),'tłuszcz na 100 g',100],[$('#ec'),'węglowodany na 100 g',100],[$('#ep'),'białko na 100 g',100],...(eg?[[eg,'porcja w gramach',LIM.g]]:[])]))return;
    if(p+f+c>102)return toast('Białko, tłuszcz i węglowodany to razem najwyżej 100 g w 100 g produktu');if(eg&&num(eg.value)<=0)return toast('Podaj ilość w gramach');
    const nm=$('#etn').value.trim();if(ety.id){const x=S.foods[ety.id];Object.assign(x,{u:Date.now(),name:nm,kcal:kc,p,f,c});ety=null;put('foods',x.id);return zKes(()=>portion({...x,own:1}))}
    const id=uid(),g=eg?num(eg.value):etyPor(nm),x=S.foods[id]={id,u:Date.now(),name:nm||etyNazwa(),kcal:kc||p*4+c*4+f*9,p,f,c,g,...(newCode?{code:newCode}:{})};newCode=newName='';ety=null;put('foods',id);
    if(!eg)return zKes(()=>portion({...x,own:1})); // zamiana produktu albo linia paragonu
    const dd=day(cur,1),k=cur,it=(addItems([{name:x.name,g,kcal:x.kcal*g/100,p:p*g/100,f:f*g/100,c:c*g/100}]),dd.items[dd.items.length-1]);adl=[it.id,...adl];render();drg();A.add({m:addMeal,keep:1});
    toast('Dodano: '+x.name+', '+r(g)+' g',()=>{dd.items=dd.items.filter(i=>i!==it);put('days',k);delete S.foods[id];del('foods',id);render();if($('#fl')){KA=null;flist()}})},
  delFood(d){const f=S.foods[d.id];del('foods',d.id);close();toast('Usunięto produkt: '+f.name,()=>{S.foods[d.id]=f;put('foods',d.id)})},
  async online(){
    const q=$('#q').value.trim(),box=$('#on');if(q.length<2)return;onQ=q;
    box.innerHTML='<div class="empty"><span class="spin"></span> Szukam w bazie online</div>';const wolno=setTimeout(()=>{const e=$('#on .empty');if($('#on')===box&&e&&$('#on .spin'))e.append('. Internet jest słaby, to potrwa')},6000);
    try{
      const u=h=>'https://'+h+'.openfoodfacts.org/cgi/search.pl?search_terms='+encodeURIComponent(q)+'&search_simple=1&action=process&json=1&page_size=30&sort_by=unique_scans_n&fields='+OFF_FIELDS;
      const moje=()=>$('#on')===box&&$('#q').value.trim()===q,pyt=async h=>{for(let i=0;;i++)try{return await getJSON(u(h))}catch(e){if(!(e.status===429||e.status>=500)||i>1||!moje())throw e;await new Promise(z=>setTimeout(z,2000));if(!moje())throw e}}; // odmowa przy tłoku (503) zwykle mija po chwili, więc Szlif pyta sam jeszcze dwa razy
      let j=await pyt('pl');if(!j||!(j.products||[]).length)j=await pyt('world');
      if($('#on')!==box||$('#q').value.trim()!==q)return;
      oncand=((j&&j.products)||[]).map(offFood).filter(Boolean).slice(0,30).map(f=>({...f,g:typG(f)}));
      box.innerHTML=oncand.length?`<div class="card">${oncand.map((f,i)=>rowFood(f,i,1)).join('')}</div><p class="cap" style="padding-left:0">Dane z otwartej bazy Open Food Facts. Porównaj wartości z etykietą.</p>`:`<div class="empty">Baza online też go nie zna. Dodaj własny produkt.</div>`;
    }catch(e){ // serwer Open Food Facts potrafi odmówić anonimowego szukania po nazwie (kod 503); szukanie po kodzie kreskowym działa niezależnie
      if($('#on')===box)box.innerHTML=`<div class="empty">${e&&e.status?'Baza online nie szuka teraz po nazwie. Zeskanuj kod albo dodaj własny produkt.':'Baza online nie odpowiada. Sprawdź internet.'}</div>${e&&e.status?'<button class="btn wide" data-a="scan">Skanuj kod</button>':''}<button class="btn sec2 wide" data-a="online">Spróbuj ponownie</button>`}finally{clearTimeout(wolno)}
  },
  scan(){newCode='';if(!parItem&&!swapItem)lsSet('fit.skan','kod');sheet('Skanuj',`${parItem||swapItem?'':skanTab('kod')}<div class="cam"><video id="cam" playsinline autoplay muted></video><i></i></div><p class="cap" id="scst" style="padding-left:0">Uruchamiam aparat</p><label for="code">Albo wpisz cyfry spod kodu</label><div style="display:flex;gap:8px"><input id="code" inputmode="numeric" autocomplete="off" placeholder="np. 5900512300108"><button class="btn" data-a="codeGo">Szukaj</button></div>${parItem||swapItem?'':podPosl()}`);startScan()},
  kodZn(d){lookup(d.c)},
  codeGo(){if(jestPodaj($('#code').value))return odbiorT($('#code').value);const c=$('#code').value.replace(/\D/g,'');if(c.length<8||c.length>14)return toast('Kod ma od 8 do 14 cyfr');lookup(c)},
  podaj(){const L=rutyny();if(!L.length)return A.podSkan();podBez=new Set([...podBez].filter(id=>L.length>1&&L.some(x=>x.id===id)));if(podBez.size===L.length)podBez.clear();
    podEk('Podaj plan',L.length>1?`<div class="chips pdc">${L.map(x=>`<button data-a="podDz" data-id="${esc(x.id)}" aria-pressed="${!podBez.has(x.id)}">${esc(x.name)}</button>`).join('')}</div>`:`<p class="pdi">${esc(L[0].name)}</p>`);podQr({t:'plan',dni:podDni()})},
  podajJ(d){const it=day(cur).items.filter(i=>i.meal===+d.m);if(!it.length)return;podEk('Podaj '+POSB[+d.m],`<p class="pdi"><b>${esc(names(it))}</b> · ${r(tot(it).kcal)} kcal</p>`,'Druga osoba stuka „+ Dodaj”, „Skanuj”, „Kod” i celuje w ten kod. Potem ustawia swoją porcję.');
    podQr({t:'jedz',m:+d.m,it:it.map(i=>({name:i.name,g:num(i.g),kcal:i.kcal||0,p:i.p||0,f:i.f||0,c:i.c||0}))})},
  podDz(d){const n=rutyny().length;podBez.has(d.id)?podBez.delete(d.id):podBez.size<n-1&&podBez.add(d.id);document.querySelectorAll('#sheet [data-a=podDz]').forEach(b=>b.setAttribute('aria-pressed',String(!podBez.has(b.dataset.id))));podQr({t:'plan',dni:podDni()})},
  async podLink(){try{if(navigator.share)return await navigator.share({url:podL})}catch(e){if(e&&e.name==='AbortError')return}try{await navigator.clipboard.writeText(podL);toast('Link skopiowany')}catch(e){toast('Nie wysłało się. Pokaż drugiej osobie ten kod')}},
  podSkan(){pszt(`<div class="wel"><h1>Skanuj</h1><div class="cam"><video id="cam" playsinline autoplay muted></video></div><p class="pdi" id="scst" role="status">Uruchamiam aparat</p><button class="btn ghost wide" data-a="podWklej">Mam link, wklej</button></div>`);startScan(1)},
  async podWklej(){let t='';try{t=await navigator.clipboard.readText()}catch(e){return toast('Telefon nie dał wkleić. Stuknij link w wiadomości.')}if(!jestPodaj(t))return toast('W schowku nie ma linku ze Szlifu');odbiorT(t)},
  async podKopia(){try{await navigator.clipboard.writeText(location.href);toast('Skopiowane. Otwórz Szlif z ikony, potem „+ Dodaj”, „Skanuj” i wklej link w pole na cyfry.')}catch(e){toast('Nie skopiowało się. Skopiuj adres strony z przeglądarki')}},
  podPos(d){podO.m=+d.m;document.querySelectorAll('#sheet [data-a=podPos]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===d.m)))},
  podNie(){const o=podO;if(o)podSl(o);podO=null;close();if(nowy())A.ob()},
  podBierz(){const o=podO,n=nowy();if(!o)return;let un,t;
    if(o.t==='plan'){const L=Object.values(S.routines),ids=[],zaj=new Set(L.map(x=>x.d).filter(d=>d!=null)),kl=e=>nz(e.name)+'|'+e.sets+'|'+e.reps;
      o.dni.forEach((x,i)=>{const ta=L.find(q=>same(q.name,x.name)&&q.ex.length===x.ex.length&&q.ex.every((e,j)=>kl(e)===kl(x.ex[j])));if(ta)return; // ten sam plan już jest
        let nm=x.name,j=2;while(Object.values(S.routines).some(q=>same(q.name,nm)))nm=x.name+' '+j++;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:nm,...(x.d!=null&&!zaj.has(x.d)?{d:x.d}:{}),ex:x.ex.map(e=>({...e}))};put('routines',id);ids.push(id)}); // dzień tygodnia zajęty przez własny plan zostaje przy nim
      tab='trening';t=ids.length?'Plan dodany: '+pl(ids.length,'trening','treningi','treningów'):'Ten plan masz już na liście';un=ids.length&&(()=>{ids.forEach(id=>delete S.routines[id]);persist();render()})}
    else{const k=podP();cur=today();addMeal=o.m;const d=day(cur,1),a=d.items.length;addItems(o.it.map(i=>({name:i.name,g:r1(i.g*k),kcal:i.kcal*k,p:i.p*k,f:i.f*k,c:i.c*k})));const ids=d.items.slice(a).map(i=>i.id);
      tab='dieta';t=`Dodano ${POSB[o.m]}: ${r(tot(o.it).kcal*k)} kcal`;un=()=>{d.items=d.items.filter(i=>!ids.includes(i.id));put('days',d.id);render()}}
    podSl(o);podO=null;if(n)lsSet('fit.zdr',String(Date.now()));close();render();scrollTo(0,0);toast(t,un||undefined)},
  // trening
  prog(d){const e=routineEx().find(e=>same(e.name,d.n)),p=e&&plan12(e.name,e.lo,e.hi);if(!p)return;const w1=week1(e.name),st=stepFor(e.name);
    const bwx=BWX.test(e.name),main=MAIN.test(e.name),big=bigStep(e.name,p.w,st),nwk=p.out.find(o=>o.why==='nowy'),sk=kg(st)+'\u00a0kg',sek=jp(e.name)==='s',jeden=sek?'trochę dłużej':'o jedno więcej';
    const kon=p.out.findIndex((o,i)=>i>0&&p.out.slice(i).every(x=>x.w===o.w&&x.r===o.r&&x.why===o.why)),plask=kon>0&&kon<11&&['trzymaj','ciaza','trudniej'].includes(p.out[kon].why); // od tego tygodnia cel się nie zmienia: jeden wiersz zamiast kilku takich samych
    const row=(o,i)=>plask&&i>kon?'':o.why==='dalej'?(p.out[i-1].why==='dalej'?'':`<div class="row"><div>od ${dshort(shift(w1,i*7))}<small>co tydzień ${sek?'trochę dłużej':'o jedno powtórzenie więcej'} niż ostatnio</small></div><b>${tgso(e.name,o)}</b></div>`) // po nowym ciężarze jeden wiersz do końca rozpiski
      :`<div class="row"><div>od ${dshort(shift(w1,i*7))}${(t=>t?`<small>${t}</small>`:'')(!i?whyT({...p,...p.out[0]},e.name):o.why==='nowy'?'nowy ciężar':plask&&i===kon?(o.why==='trudniej'?'dalej tyle samo albo trudniejsza wersja':'i dalej tyle samo'):i===1&&p.po?WHY[o.why]:'')}</div><b>${tgo(e.name,o)}</b>${o.why!=='nowy'&&o.w+p.o>0&&(!bwx||p.o)&&!sek?`<em>maks ${r(e1(o.w+p.o,o.r))}</em>`:''}</div>`;
    const gora=sek?`po ${e.hi} sekundach`:`po ${e.hi} powtórzeniach`,co='Co tydzień '+(!sek?'jedno powtórzenie więcej':Math.min(e.lo,p.out[0].r)>=30?'o 5 sekund dłużej':'o 2 sekundy dłużej'+(e.hi>30?', a od 30 sekund o 5':'')),
      rule=p.stoi&&!p.hold&&!p.nw?(p.out.every(o=>o.w===p.out[0].w&&o.r===p.out[0].r)?`Ciężar i ${sek?'czas':'powtórzenia'} zostają takie same.`:`Ciężar stoi, a ${sek?`czas rośnie najwyżej do ${e.hi} sekund`:`powtórzenia rosną najwyżej do ${e.hi}`}.`):p.stoi||p.nw?co+`, aż do ${e.hi}${sek?' sekund':''}.`+(p.nw?' Potem trudniejsza wersja'+(sek?'.':' albo wolniejszy ruch.'):''):(main?`Dopóki wracasz do dawnej formy, co tydzień dokładasz ${sk} przy tych samych powtórzeniach. Potem c`+co.slice(1):co)+
      `, a ${gora} ${sk} więcej${big?'':' i znowu '+(sek?sekT(e.lo):e.lo)}.`+(big&&!nwk?` To duży skok (ponad 20% ciężaru), więc wtedy robisz ${sek?'tyle sekund':'tyle powtórzeń'}, ile dasz radę, i od tego wyniku znowu co tydzień ${jeden}.`:''),
      uw=(p.hold&&!p.nw?'Trzymasz ciężar, więc kilogramy same nie rosną (wyłączysz to na treningu w menu ⋯ przy ćwiczeniu).</p><p class="cap" style="padding-left:0">':p.stoi&&!p.nw?'W ciąży kilogramy same nie rosną.</p><p class="cap" style="padding-left:0">':nwk?`Skok z ${kg(nwk.w-st)} na ${kg(nwk.w)}\u00a0kg to ponad 20% ciężaru, więc wtedy robisz ${sek?'tyle sekund':'tyle powtórzeń'}, ile dasz radę, i od tego wyniku znowu co tydzień ${jeden}.</p><p class="cap" style="padding-left:0">`:'')+`Gdy coś boli albo technika się sypie, zostań przy ${p.nw?'łatwiejszej wersji':'lżejszym ciężarze'}.`,
      wiecej='Gdy cel nie wyjdzie, następnym razem jest ten sam'+(main?(p.stoi||p.nw?'':', a wracanie do formy zwalnia: przez 4 treningi rosną powtórzenia, nie kilogramy')+(p.nw?'. Dwa razy z rzędu bez celu: lżejszy tydzień.':'. Dwa razy z rzędu bez celu: lżejszy tydzień, a po nim powrót do ciężaru sprzed niego.'):'. Dwa razy z rzędu bez celu: cel to Twój ostatni wynik'+(p.nw?'.':', bez zdejmowania ciężaru.'))+
      '</p><p class="cap" style="padding-left:0">Rozpiska przelicza się po każdym treningu, więc zawsze startuje od Twojego ostatniego wyniku.'+(p.stoi||p.nw?'':' Gdy nie chcesz więcej kilogramów, włącz na treningu „Trzymaj ciężar” w menu ⋯ przy ćwiczeniu.');
    sheet(e.name,`<p class="cap" style="padding-left:0">${esc(e.day)}, ${goalTxt(e.sets,e.lo+'-'+e.hi)}.${p.rec?' Rekord: szacowany maks '+r(p.rec)+'\u00a0kg'+(p.o?' z masą ciała ('+d1(p.o)+'\u00a0kg)':'')+'.':''}${bwx&&!p.o?' Zapisz wagę ciała w Diecie, a policzę też powrót do dawnej formy z obciążeniem.':''}</p>${PAR.dawniejH(e.name)}${PAR.ostatnieH(e.name)}<h3 class="fh" style="margin-top:20px">Cele na 12 tygodni</h3><div class="card">${p.out.map(row).join('')}</div><p class="cap" style="padding-left:0">${uw}</p><details class="chg"><summary>Skąd te cele</summary><p class="cap" style="padding-left:0">Cel dotyczy wszystkich serii roboczych. ${rule}</p><p class="cap" style="padding-left:0">${wiecej}</p></details>${MAIN.test(e.name)?(p.rf?`<p class="cap" style="padding-left:0">Rekord liczy się od ${p.rf===today()?'dziś':dshort(p.rf)+(p.rf.slice(0,4)!==today().slice(0,4)?' '+p.rf.slice(0,4):'')}, bez starszych wyników.</p><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="0">Wróć do dawnego rekordu</button>`:p.rec?`<div class="rfx"><label for="rfd">Licz rekord od</label><select id="rfd">${rfOpts(e.name)}</select></div><button class="btn ghost wide" data-a="recFrom" data-n="${esc(e.name)}" data-on="1">Licz rekord od wybranego dnia</button><p class="cap" style="padding-left:0">Po kontuzji albo zmianie techniki. Starsze wyniki przestają się wtedy liczyć do celów.</p>`:''):''}`)},
  recFrom(d){const k=nz(d.n),rf={...(S.settings.rf||{})},v=($('#rfd')||{}).value||'';if(d.on==='1')rf[k]=/^\d{4}-\d\d-\d\d$/.test(v)&&v<=today()?v:today();else delete rf[k];S.settings.rf=rf;put('settings','main');render();A.prog({n:d.n});
    toast(d.on==='1'?'Rekord liczy się od '+(rf[k]===today()?'dziś':dshort(rf[k])):'Wrócił dawny rekord')},
  progAll(){sheet('Progres',TR.progresAll())},
  seriePt(){sheet('Serie na partię',PAR.partieH())},
  ostat(d,el){osX=osX===d.n?null:d.n;const w=active(),b=el||$('.ost');if(!w||!b)return;const n=document.createElement('div');n.innerHTML=PAR.ostatnioH(d.n,w.id,naReke(d.n),osX===d.n);const[x,l]=n.children;if(b.nextElementSibling&&b.nextElementSibling.matches('.osl'))b.nextElementSibling.remove();b.setAttribute('aria-expanded',x.getAttribute('aria-expanded'));b.firstElementChild.innerHTML=x.firstElementChild.innerHTML;if(l)b.after(l)}, // przycisk zostaje ten sam: podmieniony tracił fokus, a po jego oddaniu dostawał ramkę
  trSel(d,el){const zw=!!$('.tr .zw');if(el&&dwaZ(d.id))return;
    if(el&&el.hasAttribute('aria-expanded')){trZw=zw?null:d.id;return klRys()} // trening z plakatu stuknięty jeszcze raz zwija pasek ze „Start” i mikrofonem (zostaje mały „Start” w rzędzie dni), następne stuknięcie go rozwija
    trSel=d.id;trZw=zw&&!el?d.id:null;klI=null;const x=($('.plb')||{}).scrollLeft||0;render();zakl(x,el)}, // bez el: plakat przesunięty palcem, zwinięty pasek zostaje zwinięty
  trPlus(){sheet('Nowy plan',`<div class="card"><button class="row" data-a="zpNew"><div>Powiedz albo wklej swój plan<small>jedno zdanie albo całe notatki</small></div>${IC.go}</button><button class="row" data-a="presets"><div>Gotowe plany<small>od 3 do 6 dni w tygodniu</small></div>${IC.go}</button><button class="row" data-a="podSkan"><div>Plan z drugiego telefonu<small>zeskanuj kod, który ktoś Ci pokazuje</small></div>${IC.go}</button></div>`)},
  presets(){sheet('Gotowe plany',TR.gotowe(4))},
  addPack(d){const p=PACKS[+d.i],nowe=[],D=packD(p,Object.keys(S.routines).length?null:new Date().getDay()); // pierwszy plan zaczyna się dziś, następny trzyma swoje dni
    const ma=x=>Object.values(S.routines).find(q=>same(q.name,x.name)||x.s&&same(q.name,x.s));p.days.forEach((x,i)=>{if(ma(x))return;const id=uid()+i;S.routines[id]={id,o:Date.now()+i,c:today(),name:x.name,...(x.d!=null?{d:D[i]}:{}),ex:x.ex.map(e=>({name:e[0],sets:e[1],reps:e[2]}))};put('routines',id);nowe.push(id)});
    trSel=nowe[0]||(ma(p.days[0])||{}).id;klI=null;close();render();
    toast(nowe.length?'Plan dodany: '+pl(nowe.length,'trening','treningi','treningów'):'Ten plan masz już na liście',nowe.length?()=>{for(const id of nowe)delete S.routines[id];persist();trSel=null;render()}:undefined)},
  zpNew(){zp={txt:'',dni:[],pom:[],fix:{},naz:{},wd:{},open:null};
    sheet('Nowy plan',`<label for="zpt">Powiedz, wpisz albo wklej plan</label><textarea id="zpt" rows="3" autocomplete="off" placeholder="np. poniedziałek: ława 4x6, przysiad 3x8"></textarea><div id="zpl"></div>`);zpDraw();
    const t=$('#zpt');t.addEventListener('paste',()=>setTimeout(()=>{if(zp&&zp.dni.length)t.blur()},60));pisz(t)}, // po wklejeniu klawiatura się chowa, żeby było widać gotowe dni
  zpOpen(d){const t=$('#zpt');if(t===document.activeElement)t.blur();zp.open=zp.open===d.k?null:d.k;zpKeep();gone()},
  zpAlt(d){zpF(d.k).name=d.n;zpKeep();gone()},
  zpSer(d){const e=zpE(d.k);zpF(d.k).s=Math.min(LIM.sets,Math.max(1,e.s+ +d.n));zpKeep()},
  zpRep(d){zpF(d.k).r=d.n;zpKeep()},
  zpDel(d){zpF(d.k).del=1;zp.open=null;zpKeep();gone();toast('Usunięto ćwiczenie',()=>{if(!zp)return;delete zpF(d.k).del;zpKeep()})},
  zpSave(){const ids=[],jest=n=>Object.values(S.routines).some(q=>same(q.name,n));
    zp.dni.forEach((x,i)=>{const b=x.name.trim()||'Trening';let n=b,j=2;while(jest(n))n=b+' '+j++;const id=uid()+i; // plan o tej nazwie już jest: „Push 2”
      S.routines[id]={id,o:Date.now()+i,c:today(),name:n,...(x.wd!=null?{d:x.wd}:{}),ex:x.ex.map(e=>({name:e.name,sets:e.s,reps:e.r}))};put('routines',id);ids.push(id)});
    zp=null;close();render();toast('Plan dodany: '+pl(ids.length,'trening','treningi','treningów'),()=>{ids.forEach(id=>del('routines',id));render()})},
  hsNew(){tab='trening';render();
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
    persist();hs=null;tab='trening';render();hsPo(b)},
  hsUndo(){const b=hsUn;if(!b)return;hsUn=null;b.w.forEach(id=>delete S.workouts[id]);b.r.forEach(id=>delete S.routines[id]);if(b.n)S.settings.imN=b.n;else delete S.settings.imN;persist();close();render();toast('Cofnięte. Dziennik jest taki jak przed wczytaniem.')},
  dsT(){S.settings.ds=S.settings.ds?0:1;put('settings','main');render();SET.dieta();gone()}, // wpisy z drugiego śniadania zostają w swoich dniach także po wyłączeniu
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
    S.workouts[id]={id,date:today(),start:Date.now(),name:x?x.name:'Trening',ex:x?x.ex.map(e=>mkEx(e.name,+e.sets||1,e.reps,e)):[]};put('workouts',id);$('#toast').classList.remove('on');render();scrollTo(0,0);if(!x)A.exAdd()}, // „Plan dodany” z poprzedniego ekranu nie leży już na „Zakończ”
  /* Poprawka zrobionej serii nie rusza przerwy, która już leci. Dwie drogi: ptaszek zdjęty, liczba zmieniona i ptaszek z powrotem (odz), albo liczba zmieniona
     w zrobionej serii i ptaszek na potwierdzenie (selS.v). Ponowny ptaszek po dłuższej chwili to już nowa seria: ponad 20 s bez zmian w liczbach albo ponad minutę ze zmianą. */
  tick(d,el){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s],ok=()=>toast(restEnd>Date.now()?'Poprawione, przerwa liczy się dalej':'Poprawione');
    if(s.done&&selS&&selS.x===e&&selS.s===+d.s&&selS.v&&selS.v!==wyn(s)&&num(s.r)&&!noKg(e.name,s.w)&&!badNum(s.w,LIM.kg)&&!badNum(s.r,LIM.r)){gone();selS=nextS(w,+d.e);const a=document.activeElement;if(a&&a.blur)a.blur();render();nxShow();return ok()}
    if(!s.done&&noKg(e.name,s.w)&&!prop(e)){askS(d,'w');return toast((coarse()?'Ustaw ciężar palcem w polu kg':'Wpisz ciężar')+(isBar(e.name)?'':' (0, gdy bez ciężaru)'))} // inaczej następny cel wyszedłby „masa ciała”
    if(!s.done&&!num(s.r)){askS(d,'r');return toast(jp(e.name)==='s'?'Ustaw, ile sekund':coarse()?'Ustaw powtórzenia palcem w polu powt.':'Wpisz liczbę powtórzeń')}
    if(!s.done&&(badNum(s.w,LIM.kg)||badNum(s.r,LIM.r))){moveS(+d.e,+d.s);setBad(+d.e,+d.s);return}
    if(!s.done)prBierz(w,+d.e); // dopiero gdy są dobre powtórzenia: bez nich nic się nie zapisuje, więc ciężar na próbę zostaje propozycją
    if(!s.done&&!(num(s.w)<=e.okw)){const mx=oddW(e.name,num(s.w),e.tw);if(mx)return askW(e,d,num(s.w),mx)} // 185 zamiast 85: jedno pytanie na ćwiczenie, przy zwykłym ciężarze żadnego
    const pr=!s.done&&num(s.w)>0&&best(e.name,w.id)>0&&e1(num(s.w),num(s.r))>Math.max(best(e.name,w.id),...e.sets.filter(x=>x.done).map(x=>e1(num(x.w),num(x.r))),0)+.01;
    const po=!s.done&&!!odz&&odz.s===s&&Date.now()-odz.at<(odz.v===wyn(s)?2e4:6e4);if(s.done)odz={s,t:s.t,v:wyn(s),at:Date.now()};
    s.done=!s.done;gone();if(s.done)s.t=po&&odz.t||Date.now();else delete s.t;selS=s.done?nextS(w,+d.e):{x:e,s:+d.s};
    if(s.done&&selS&&selS.x===e&&nil(e.sets[selS.s].r))e.sets[selS.s].r=s.r; // następna seria bez powtórzeń zaczyna od zrobionych przed chwilą
    put('workouts',w.id);
    if(s.done){dzwP();if(!po){const j=SS.para(w.ex,+d.e);restLen=!w.ex.some(x=>x.sets.some(s=>!s.done))||(SS.nastepne(w.ex,+d.e)||{}).bez?0:Math.max(restFor(e.name),j<0?0:restFor(w.ex[j].name))*1000;restEnd=restLen&&Date.now()+restLen;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);if(!restLen)tick()}wake(true);if(pr)toast('Nowy rekord: '+e.name);else if(po)ok()}
    document.activeElement&&document.activeElement.blur&&document.activeElement.blur();render();if(s.done){RU.daj('seria',{ei:+d.e,w:num(s.w),r:num(s.r),rek:pr});ruchP()}
    const f=!curS(w)&&$('.fin');if(f&&!coarse())f.scrollIntoView({behavior:calm(),block:'center'});else nxShow()},
  // stoper w ćwiczeniach na sekundy (ui/stoper.js): Start w miejscu ptaszka, a drugie stuknięcie wpisuje prawdziwy czas
  stoS(d){const w=active(),e=w.ex[+d.e],s=e.sets[+d.s];if(noKg(e.name,s.w)&&!prop(e))return A.tick(d);
    dzwP();stoR({id:w.id,n:e.name,e:+d.e,s:+d.s,cel:num(s.r)});restEnd=0;lsSet('fit.rest',0);wake(true);render();nxShow()},
  stoK(){stoK()},
  tickOk(d){const w=active(),e=w&&w.ex[+d.e],s=e&&e.sets[+d.s];close();if(!s||s.done)return;e.okw=num(s.w);d.all?A.tickAll(d):A.tick(d)},
  tickNo(d){close();askS(d,'w')},
  tickAll(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;whDrop(); // reszta serii naraz, gdy ktoś wpisuje dopiero po ćwiczeniu; poprawki zostają pod palcem jak zawsze
    const L=e.sets.filter(s=>!s.done),at=s=>({e:d.e,s:String(e.sets.indexOf(s))}),v=s=>e1(num(s.w),num(s.r));if(!L.length)return;
    const miss=L.find(s=>noKg(e.name,s.w)&&!prop(e)||!num(s.r)||badNum(s.w,LIM.kg)||badNum(s.r,LIM.r));if(miss)return A.tick(at(miss)); // brakuje liczby albo jest niemożliwa: ten sam komunikat co przy jednej serii
    const pw=prop(e)&&L.map(s=>s.w);prBierz(w,+d.e);
    const h=L.reduce((a,s)=>num(s.w)>num(a.w)?s:a),mx=num(h.w)<=e.okw?0:oddW(e.name,num(h.w),e.tw);if(mx)return askW(e,{...at(h),all:1},num(h.w),mx); // jedno pytanie o najcięższą
    const pb=best(e.name,w.id),t=L.reduce((a,s)=>v(s)>v(a)?s:a),pr=num(t.w)>0&&pb>0&&v(t)>Math.max(pb,...e.sets.filter(s=>s.done).map(v),0)+.01;
    const p0=[restEnd,restLen];L.slice(0,-1).forEach(s=>{s.done=true;s.t=Date.now()});A.tick(at(L[L.length-1]));
    toast((pr?'Nowy rekord! ':'')+e.name+': '+pl(L.length,'seria zapisana','serie zapisane','serii zapisanych'),()=>{L.forEach((s,i)=>{s.done=false;delete s.t;if(pw)s.w=pw[i]});[restEnd,restLen]=p0;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);selS=null;put('workouts',w.id);render()})},
  wSame(){const w=wRef();if(w)saveWt(w)},
  cQuick(d){const min=cmin||cPrev(d.n),id=uid();cmin=0;S.workouts[id]={id,kind:'cardio',name:d.n,date:today(),start:Date.now()-min*6e4,end:Date.now(),min,ex:[]};put('workouts',id);render();gone();toast('Zapisano: '+d.n+', '+min+' min',()=>{del('workouts',id);render()})},
  setSel(d){moveS(+d.e,+d.s)},
  exOtw(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return;const i=e.sets.findIndex(s=>!s.done);if(i>=0||!e.sets.length)return moveS(+d.e,Math.max(i,0)); // zwinięte ćwiczenie: pierwsza niezrobiona seria
    const a=document.activeElement;if(a&&a.matches('.set input'))a.blur();if(selS&&selS.x.sets[selS.s]?.done)selS=null;pod=e;podK=zrS(w);render();nxShow()}, // a skończone tylko pokazuje wyniki
  setAdd(d){const w=active(),e=w.ex[+d.e],l=e.sets[e.sets.length-1];if(e.sets.every(s=>s.done))selS={x:e,s:e.sets.length};e.sets.push({w:l?l.w:'',r:l?l.r:'',done:false});put('workouts',w.id);render();nxShow()},
  exCzS(d){$('#xn').value='';$('#xb').hidden=true;exCzU(d.k);$('#xl').innerHTML=exList();if(d.k)$('#sheet').scrollTop=0}, // albo partia, albo szukanie: tekst zawsze szuka w całej liście
  exAdd(){exE=null;exCz='';sheet('Dodaj ćwiczenie',exPick('Dodaj','exSave'))},
  /* Zrobiony trening mówiony po powrocie: duże pole, klawiatura z mikrofonem, a pod polem rośnie lista serii. Jak A.mow na Diecie. d.t: gotowy tekst, na przykład notatka ze skrótu. */
  tzMow(d){TZ&&TZ.czysc();sheet('Powiedz trening',`<textarea id="tzq" class="mwq" rows="2" autocomplete="off" enterkeyhint="done" aria-label="Co było na treningu" placeholder="${przyk('tzq')}"></textarea>${(+lsGet('fit.mow')||0)<3?'<p class="mwh">Stuknij mikrofon na klawiaturze i mów</p>':''}<div id="tzl"></div>`,'',null,'tr-mow');const q=$('#tzq');if(d&&d.t)tzN=d.ts?d:null;q.value=d&&d.t||tzT;const dalej=()=>{const o=tzRys();tzCisza();if(tzN&&o&&o.L.length+o.C.length&&[...o.L,...o.C].every(x=>x.ten)){S.settings.kuchT=tzN.ts;put('settings','main')}};if(ROZ)dalej();else rozum().then(()=>{if($('#tzq')===q){q.placeholder=przyk('tzq');dalej()}},()=>{});rozgrzej();if(q.value)rosnie(q);if(!(d&&d.t))pisz(q)},
  tzNowy(){const o=tzRys();if(!o||!o.ile&&!o.cile&&!o.pz)return;const x=TZ.nowyZapis(tzW,o),je=tzJe,t0=je?TZ.mieszane(tzT,oJedz).tr:tzT,N=tzN,ts0=S.settings.kuchT;TZ.czysc();tzT='';tzN=null;if(N){S.settings.kuchT=N.ts;put('settings','main')}lsSet('fit.mow',String((+lsGet('fit.mow')||0)+1));przDalej('tzq');for(const c of x.cid)put('workouts',c);if(x.id){put('workouts',x.id);trZap=x.id;trSel=(Object.values(S.routines).find(q=>q.name===x.name)||{}).id||null}close();render();if(N&&N.not)dalejN(N.not,1);else if(je){const n=nastepnyPosilek();cur=today();A.mow({m:n<0?3:n,t:je})}
    toast(x.tx||(x.pr?'Nowy rekord: '+x.pr+'. ':'')+(x.przed?'Dopisane do: ':'Zapisane: ')+x.name+(x.id?', '+pl(o.ile,'seria','serie','serii')+(x.co?', '+x.co:''):''),()=>{for(const c of x.cid)del('workouts',c);if(x.przed){S.workouts[x.id]=x.przed;put('workouts',x.id)}else if(x.id)del('workouts',x.id);if(N){S.settings.kuchT=ts0||'';put('settings','main')}const nast=$('#tzq');if(!nast){tzT=t0;tzN=N}render();if(nast&&N)A.tzMow({...N,t:t0})})}, // po „Cofnij” zdanie czeka w polu, więc poprawia się słowo, a nie mówi od nowa
  mowTr(){const t=$('#q').value;mowP.t='';A.tzMow({t})},
  mowJe(){const t=tzT,n=nastepnyPosilek();tzT='';cur=today();A.mow({m:n<0?3:n,t})},
  tzP(d){TZ.popraw(d.k,d.b!=null?{byl:!!d.b}:d.n?{name:d.n}:d.o?{odc:d.o}:{kg:+d.w});const y=$('#sheet').scrollTop;tzRys();$('#sheet').scrollTop=y;gone()},
  exQuick(d){$('#xn').value=d.n;d.e!=null?A.exSwapSave(d):A.exSave()},
  jakCw(d){const n=active().ex[+d.e].name;opisy().then(()=>{const o=jak3(n);if(o)sheet(n,`<div class="jkc"><p>${esc(o[0])}</p><p>${esc(o[1])}</p><p><b>Częsty błąd:</b> ${esc(o[2])}</p></div>`)}).catch(()=>{})},
  exNote(d){const w=active(),e=w.ex[+d.e];sheet('Notatka: '+e.name,`<textarea id="exn" aria-label="Notatka" rows="3" maxlength="200" placeholder="np. siedzisko 4, chwyt szeroki">${esc(exNote(e.name))}</textarea><button class="btn wide" style="margin-top:12px" data-a="exNoteSave" data-e="${d.e}">Zapisz</button>`)},
  exNoteSave(d){const w=active(),e=w.ex[+d.e],v=$('#exn').value.trim().slice(0,200),m={...(S.settings.exn||{})};if(v)m[nz(e.name)]=v;else delete m[nz(e.name)];S.settings.exn=m;put('settings','main');close();render();toast(v?'Notatka zapisana':'Notatka usunięta')},
  exSwap(d){const w=active(),e=w.ex[+d.e],dn=e.sets.filter(s=>s.done).length;exE=e;exCz='';
    sheet('Zamień: '+e.name,`${dn?`<p class="cap" style="padding-left:0">Zrobione serie (${dn}) zostają przy tym ćwiczeniu.</p>`:''}${exPick('Zamień','exSwapSave')}`)},
  exSwapSave(d){const name=(d.n||$('#xn').value).trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),i=+d.e,e=w.ex[i];if(!e)return close();
    if(same(name,e.name))return close();const before=JSON.parse(JSON.stringify(w.ex)),dn=e.sets.filter(s=>s.done),n=Math.max(1,e.sets.length-dn.length),reps=exReps(e),l=lastSets(name,w.id);
    const ne=range(reps).hi>0?mkEx(name,n,reps):{name,sets:[...Array(n)].map((_,i)=>{const x=l&&(l[i]||l[l.length-1]);return{w:x?x.w:'',r:x?x.r:'',done:false}})}; // bez zakresu jak przy dodawaniu: serie z ostatniego razu
    if(e.ss)ne.ss=e.ss;if(dn.length){e.sets=dn;delete e.ss;w.ex.splice(i+1,0,ne)}else w.ex[i]=ne;SS.porzadek(w.ex);
    selS={x:ne,s:0};put('workouts',w.id);close();render();nxShow();toast((Object.values(S.routines).some(r=>r.name===w.name)?'Tylko na dziś: ':'Zamienione na: ')+name,()=>{w.ex=before;selS=null;put('workouts',w.id);render()})}, // na dole od razu nowe ćwiczenie, żeby ptaszek nie trafił w inne
  exSave(){const name=$('#xn').value.trim();if(!name)return toast('Podaj nazwę ćwiczenia');const w=active(),l=lastSets(name,w.id);
    w.ex.push({name,sets:(l||[{w:'',r:''},{w:'',r:''},{w:'',r:''}]).map(s=>({w:s.w,r:s.r,done:false}))});put('workouts',w.id);close();render()},
  sedz(d){close();sedzOtw(+d.e)},
  exMenu(d){const w=active(),e=w.ex[+d.e];sheet(e.name,`<div class="swap"><label>Zamień na</label><div class="chips">${zamN(e.name,w.ex).map(n=>`<button data-a="exSwapSave" data-e="${d.e}" data-n="${esc(n)}" aria-label="Zamień na: ${esc(n)}">${esc(label(n))}</button>`).join('')}<button class="more" data-a="exSwap" data-e="${d.e}">Inne z listy</button></div></div><div class="btns" style="flex-direction:column;margin-top:16px">${EXLIB.some(x=>same(Array.isArray(x)?x[0]:x.name||x,e.name))?`<button class="btn sec2" data-a="jakCw" data-e="${d.e}">Jak to zrobić</button>`:''}<button class="btn sec2" data-a="${e.ss?'ssX':'ssOt'}" data-e="${d.e}">${e.ss?'Rozłącz superserię':'Superseria'}</button><button class="btn sec2" data-a="exHold" data-e="${d.e}">Trzymaj ciężar: ${holdOn(e.name)?'tak':'nie'}</button><button class="btn sec2" data-a="exNote" data-e="${d.e}">${exNote(e.name)?'Zmień notatkę':'Dodaj notatkę'}</button>${S.settings.sedz&&sedzR(e.name)&&e.sets.some(s=>!s.done)?`<button class="btn sec2" data-a="sedz" data-e="${d.e}">Sędzia (próba)</button>`:''}</div>`)},
  /* superseria: d.e to ćwiczenie trwającego treningu, a bez niego rozwinięty klocek planu */
  ssOt(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(!L||!L[i])return;const K=n=>exKod(n),k=K(L[i].name),p=/p/.test(k)?'g':/g/.test(k)?'p':'',w=e=>{const q=K(e.name);return p&&q.includes(p)?/R/.test(k)===/R/.test(q)?0:1:2};
    const o=L.map((e,j)=>({e,j})).filter(({e,j})=>j!==i&&!e.ss&&(ssE==null||e.sets.some(s=>!s.done))).sort((a,b)=>w(a.e)-w(b.e)||a.j-b.j);
    sheet('Superseria: '+label(L[i].name),`<p class="cap" style="padding-left:0">Serie na zmianę, przerwa dopiero po obu ćwiczeniach.</p><div class="card">${o.map(({e,j})=>`<button class="row" data-a="ssZ" data-i="${j}"><div>${esc(label(e.name))}</div>${IC.go}</button>`).join('')}<button class="row" data-a="ssInne"><div>Inne z listy</div>${IC.go}</button></div>`)},
  ssZ(d){const L=ssL(),i=ssI(),a=L&&L[i],b=L&&L[+d.i];if(!a||!b)return close();ssZap(()=>SS.polacz(L,i,+d.i,uid()),'Superseria: '+label(a.name)+' i '+label(b.name))},
  ssInne(){const L=ssL(),e=L&&L[ssI()];if(!e)return close();exE=null;exCz=/R/.test(exKod(e.name))?'R':'';sheet('Superseria: '+label(e.name),exPick('Dodaj','ssWpis'))},
  ssWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');A.ssWez({n})},
  ssWez(d){const L=ssL(),i=ssI(),a=L&&L[i],w=ssE!=null&&active();if(!a)return close();let j=L.findIndex(e=>same(e.name,d.n));if(j===i)return toast('To jest to samo ćwiczenie');
    ssZap(()=>{if(j<0){const k=klNowy(d.n),n=w?a.sets.length:+a.sets||3;j=L.push(w?mkEx(d.n,n,k.reps):{...k,sets:n})-1}SS.polacz(L,i,j,uid())},'Superseria: '+label(a.name)+' i '+label(d.n))},
  ssX(d){ssE=d.e!=null?+d.e:null;const L=ssL(),i=ssI();if(L&&L[i])ssZap(()=>SS.rozlacz(L,i),'Superseria rozłączona')},
  exHold(d){const w=active(),e=w&&w.ex[+d.e];if(!e)return close();const k=nz(e.name),m={...(S.settings.hold||{})}; // „Trzymaj ciężar”: kilogramy nie rosną same (settings.hold)
    if(m[k])delete m[k];else m[k]=1;S.settings.hold=m;put('settings','main');
    const msg=retarget(e);put('workouts',w.id);close();render();toast((m[k]?'Trzymasz ciężar: '+(jp(e.name)==='s'?'rośnie tylko czas':'rosną tylko powtórzenia'):'Ciężar znowu rośnie sam')+msg)},
  finish(d,el){const w=active();if(w&&gdzieS(w))stoK();const full=JSON.parse(JSON.stringify(w)),S0=w.ex.flatMap(e=>e.sets),n=S0.filter(s=>!s.done).length,L=n<S0.length?[]:zPlanu(w); // stoper w trakcie: „Zakończ” kończy też jego serię, inaczej sekundy by przepadły
    if(el&&n&&n<S0.length&&!(performance.now()-konT<6e3)){konT=performance.now();return toast('Nieodhaczone: '+pl(n,'seria','serie','serii')+'. Przytrzymaj „Zakończ” albo stuknij jeszcze raz')}konT=NaN;
    if(L.length)return sheet('Nic nie odhaczone',`<button class="btn sec2 wide tr-dop" data-a="zPlanuA">${zPl(L.length)}<small>${zPlC(L)}</small></button><button class="btn sec2 wide" style="margin-top:10px" data-a="zNic">Nie zapisuj treningu</button>`);
    A.zapisz(w,full)},
  zPlanuA(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)),1)},
  zNic(){close();const w=active();if(w)A.zapisz(w,JSON.parse(JSON.stringify(w)))},
  zPlanu(d,x){x=x===true;const f=wCaly,w=f&&S.workouts[f.id];if(!w||!w.end)return close();const b=x?new Set:new Set(zPlanu(f).map(q=>q.s)); // od nowa z całego treningu: kolejność serii i ćwiczeń zostaje
    w.ex=wKol(f.ex.map(e=>({...e,sets:e.sets.filter(s=>s.done||b.has(s)).map(s=>s.done?{...s}:{...s,done:true,p:1})})).filter(e=>e.sets.length));zNie(w,nieOd(f.ex.map(e=>({...e,sets:e.sets.filter(s=>!b.has(s))}))));
    if(!w.ex.length)return A.wUndo();put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop,un=wUndoFn;wsum(w,un);sh.scrollTop=y;gone();if(!x)drg()},
  nieSil(d){const w=S.workouts[d.id];if(!w||!w.nie)return;const zs=!w.nie.every(e=>e.zs);w.nie=w.nie.map(({zs:_,...e})=>zs?{...e,zs:1}:e);put('workouts',w.id);render();const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y;gone()}, // cel tych ćwiczeń nie wyszedł, więc następnym razem zostaje
  nauX(d){if(!wNau)return;const L=wNau.L.filter(x=>x.co===d.k),w=S.workouts[wNau.id];cofnijNauke(L);wNau.L=wNau.L.filter(x=>x.co!==d.k);put('settings','main');render();if(w){const sh=$('#sheet'),y=sh.scrollTop;wsum(w,wUndoFn);sh.scrollTop=y}toast('Zostaje jak było')},
  zPlanuX(){A.zPlanu(0,true)},
  zapisz(w,full,p){stoX();wCaly=full;odetnij(w);w.ex=wKol(w.ex);restEnd=0;
    if(!w.ex.length&&!p){del('workouts',w.id);render();return toast('Trening bez serii nie został zapisany',()=>{S.workouts[full.id]=full;put('workouts',full.id);render()})}
    const la=lastSet(w);delete w.keep;w.end=la&&Date.now()-la>36e5?la+12e4:Date.now(); // Zakończ długo po ostatniej serii: czas treningu do niej
    put('workouts',w.id);const{rx,stp,nau}=S.settings;wNau={id:w.id,L:ucz(w)};const L=wNau.L.length;if(L)put('settings','main');
    wUndoFn=()=>{if(L){Object.assign(S.settings,{rx,stp,nau});put('settings','main')}S.workouts[full.id]=full;put('workouts',full.id);close();render()};if(p)return A.zPlanu();render();scrollTo(0,0);wsum(w,wUndoFn)},
  wUndo(){const f=wUndoFn;wUndoFn=null;if(f)f()},
  histAll(d){const p=!!d&&d.v==='p';sheet('Historia treningów',`<div class="chips" style="margin:0 0 14px"><button data-a="histAll" data-v="l" aria-pressed="${!p}">Lista</button><button data-a="histAll" data-v="p" aria-pressed="${p}">Okładki</button></div>${p?`<p class="cap" style="padding:0 0 12px">Każdy trening to okładka i utwór z Twoich serii. Stuknij, żeby posłuchać.</p>${PLY.shelf()}`:TR.historiaAll()}`)},
  grajP(d){PLY.play(d.id,toast);gone()},
  showW(d){const w=S.workouts[d.id];if(!w)return;if(w.kind)return sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)} · ${w.min}\u00a0min${w.m?' · '+cdist(w):''}</p><div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń</button></div>`);const al=PLY.albumOf(w.id);sheet(w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}${w.imp===true||w.imp===1?' · '+'przepisane z notatek':[w.end-w.start>6e4&&r((w.end-w.start)/60000)+' min',w.imp&&esc(zA(w.imp)),zPlN(w)&&pl(zPlN(w),'seria','serie','serii')+' z planu'].filter(Boolean).map(x=>' · '+x).join('')}</p>${al?PLY.tracks(al,1):`<div class="card">${w.ex.map(e=>`<div class="row"><div>${esc(e.name)}<small>${naReke(e.name)?'na rękę ':''}${e.sets.map(s=>tg(e.name,num(s.w),esc(s.r))).join(' · ')}</small></div></div>`).join('')}</div>`}${ileNie(w)?`<div class="card tr-dop"><button class="row" data-a="editW" data-id="${esc(w.id)}"><div>${w.nie.every(e=>e.zs)?'Zabrakło sił':'Nieodhaczone'}: ${pl(ileNie(w),'seria','serie','serii')}<small>${nieN(w)}</small></div>${IC.go}</button></div>`:''}${!active()&&Date.now()-lastSet(w)<4*36e5?`<button class="btn sec2 wide" style="margin-top:12px" data-a="wWroc" data-id="${esc(w.id)}">Wróć do treningu</button>`:!active()&&robione(w).length&&!rutyny().some(x=>same(x.name,w.name))?`<button class="btn wide" style="margin-top:12px" data-a="jeszcze" data-id="${esc(w.id)}">Zrób jeszcze raz</button>`:''}<div class="btns" style="margin-top:12px"><button class="btn sec2" data-a="editW" data-id="${esc(w.id)}">Popraw serie</button><button class="btn sec2" data-a="delW" data-id="${esc(w.id)}">Usuń trening</button></div>${al?`<h3 class="fh" style="margin-top:24px">Płyta z tego treningu</h3>${PLY.big(al)}`:''}`)},
  editW(d){const w=S.workouts[d.id];if(w)zPT(()=>{PT.otworz(w,plW(w));A.ewRys()})},
  wWroc(d){zPT(()=>{const w=S.workouts[d.id];if(!w||!w.end||active())return close();const b=JSON.stringify(w);PT.otworz(w,plW(w));wznow(w,PT.E.ex);selS=null;put('workouts',w.id);close();render();scrollTo(0,0);toast('Trening trwa dalej',()=>{S.workouts[w.id]=JSON.parse(b);put('workouts',w.id);render()})})},
  ewRys(y){const w=S.workouts[PT.E.id];if(!w)return close();
    sheet('Popraw: '+w.name,`<p class="cap" style="padding-left:0">${esc(dlabel(w.date))}, ${dshort(w.date)}</p>${PT.rysuj()}<button class="btn ghost wide" style="margin-top:10px" data-a="ewCw">+ Ćwiczenie</button><div class="sbar"><button class="btn wide" data-a="saveEW" data-id="${esc(w.id)}">Zapisz zmiany</button></div>`);if(y!=null)$('#sheet').scrollTop=y},
  ewOk(d){const e=PT.E.ex[+d.e],s=e.sets[+d.s],b=s.done?'':PT.brak(e,s);if(b){pisz($(`[data-ew="${d.e}:${d.s}:${b}"]`),1);return toast(b==='w'?'Wpisz ciężar':jp(e.name)==='s'?'Wpisz, ile sekund':'Wpisz liczbę powtórzeń')}s.done=!s.done;gone();A.ewRys($('#sheet').scrollTop)},
  ewSer(d){PT.seriaNowa(+d.e);gone();A.ewRys($('#sheet').scrollTop)},
  ewSil(d){const e=PT.E.ex[+d.e];e.zs?delete e.zs:e.zs=1;gone();A.ewRys($('#sheet').scrollTop)},
  ewCw(){exE=null;exCz='';sheet('Dodaj ćwiczenie',exPick('Dodaj','ewWpis'))},
  ewWpis(){const n=$('#xn').value.trim();if(!n)return toast('Podaj nazwę ćwiczenia');A.ewWez({n})},
  ewWez(d){const i=PT.dodaj(d.n);gone();A.ewRys();const x=document.querySelectorAll('.ewx')[i];if(x)x.scrollIntoView({block:'center'})},
  saveEW(d){const w=S.workouts[d.id];if(!w||!PT.E||PT.E.id!==w.id)return;
    if(wrong([...document.querySelectorAll('[data-ew]')].map(i=>[i,i.getAttribute('aria-label'),i.dataset.ew.endsWith('w')?LIM.kg:LIM.r])))return;
    const n=PT.wynik(w);if(!n.ex.length)return toast('Zostaw choć jedną serię albo usuń cały trening');
    S.workouts[w.id]=n;put('workouts',w.id);close();render();toast('Zapisano zmiany',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  cardio(d){const last=cardios().sort((a,b)=>b.start-a.start);ctype=d&&d.n||last[0]&&last[0].name||'Basen';if(!CARDIO.includes(ctype))ctype='Basen';cday=0;
    sheet('Basen i cardio',`<div class="chips" style="margin-top:0">${CARDIO.map(t=>`<button data-a="ctype" data-n="${t}" aria-pressed="${t===ctype}">${t}</button>`).join('')}</div><div id="cbd">${cBody()}</div>
      <label>Kiedy</label><div class="chips"><button data-a="cday" data-v="0" aria-pressed="true">Dziś</button><button data-a="cday" data-v="-1" aria-pressed="false">Wczoraj</button></div>
      <button class="btn wide" style="margin-top:14px" data-a="cardioSave">Zapisz</button>`)},
  ctype(d){ctype=d.n;document.querySelectorAll('[data-a=ctype]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.n===ctype)));$('#cbd').innerHTML=cBody()},
  cdSet(d){const i=$('#cdist');i.value=num(i.value)===+d.v?'':nbFmt('cdist',+d.v);nbSync(i)}, // drugie stuknięcie w to samo czyści
  cday(d){cday=+d.v;document.querySelectorAll('[data-a=cday]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.v===cday)))},
  cardioSave(){if(wrong([[$('#cmin'),'minuty',LIM.min],[$('#cdist'),ctype==='Basen'?'metry':'kilometry',ctype==='Basen'?30000:500]]))return;const min=r(num($('#cmin').value));if(!(min>0&&min<=600))return toast('Podaj czas w minutach');
    const dv=num($('#cdist').value),m=dv>0?(ctype==='Basen'?r(dv):r(dv*1000)):0,date=shift(today(),cday),id=uid(),end=cday?+pd(date)+19*36e5:Date.now(); // wczoraj: umownie 19:00
    S.workouts[id]={id,kind:'cardio',name:ctype,date,start:end-min*6e4,end,min,...(m?{m}:{}),ex:[]};put('workouts',id);close();render();
    toast('Zapisano: '+ctype+', '+min+' min',()=>{del('workouts',id);render()})},
  jeszcze(d){const w=S.workouts[d.id];if(!w||active())return;const L=robione(w),id=uid();S.workouts[id]={id,date:today(),start:Date.now(),name:w.name,ex:L.map(e=>{const z=e.sets.filter(s=>s.done),q=exReps(e),l=lastSets(e.name)||z;return range(q).hi>0?mkEx(e.name,z.length,q):{name:e.name,sets:z.map((_,i)=>{const s=l[i]||l[l.length-1];return{w:s.w,r:s.r,done:false}})}})};put('workouts',id);close();tab='trening';$('#toast').classList.remove('on');render();scrollTo(0,0)}, // te same ćwiczenia i liczba serii, ciężary liczy ten sam cel co w planie, a bez zakresu powtórzeń są takie jak w „Ostatnio”
  delW(d){const w=S.workouts[d.id];del('workouts',w.id);close();render();toast('Usunięto trening',()=>{S.workouts[w.id]=w;put('workouts',w.id);render()})},
  restAdd(){if(restEnd<Date.now()){restEnd=Date.now();restLen=0}restEnd+=30000;restLen+=30000;lsSet('fit.rest',restEnd);lsSet('fit.restLen',restLen);tick()},
  async zegar(d,el){const q=el.getBoundingClientRect();try{await zegM()}catch(e){return}zegar(()=>{const w=active(),c=w&&curS(w);if(!w||!restEnd)return{ms:null};if(!c)return{ms:restEnd-Date.now(),len:restLen,nast:null};const e=w.ex[c[0]],s=e.sets[c[1]];
    return{ms:restEnd-Date.now(),len:restLen,nast:zegN(short(e.name),(num(s.w)?kg(num(s.w))+' × ':'')+(s.r||'?'))}},q.left+q.width/2,q.top+q.height/2)},
  restSkip(){restEnd=0;lsSet('fit.rest',0);tick()},
  piecOn(d){const m=+d.m;if(lsGet('fit.piecI')){$('#toast').classList.remove('on');location.href=skrM(m);return}
    try{actx=actx||new(window.AudioContext||window.webkitAudioContext);actx.resume()}catch(e){}
    pc={co:d.co,name:d.n,m,end:Date.now()+m*6e4};pcS();close();tick();toast(`${d.co}: ${m} min w ${d.s}°C. Zadzwoni, gdy Szlif zostanie na ekranie`,IOS?()=>A.piecI():null,'A przy zablokowanym?');if(IOS)$('#toast').classList.add('pie')},
  piecM(d){if(!pc)return;const v=+d.v;if(v<0&&pc.end-Date.now()<=6e4)return;if(pcD()){pc.end=Date.now();aSes('auto')}pc.end+=v*6e4;pc.m=Math.max(1,pc.m+v);pcS();piecUcz(pc.name,pc.m);put('settings','main');tick()}, // poprawiony czas zostaje dla tego produktu
  piecS(){pc=null;lsSet('fit.piec','');aSes('auto');tick()},
  piecI(){const on=lsGet('fit.piecI');sheet('Minutnik iPhone’a',`<p class="cap" style="padding:0 0 8px">Szlif w tle nie może zadzwonić. Minutnik iPhone’a może, także przy zablokowanym ekranie. Szlif włączy go przez skrót, który składasz raz:</p><ol class="kst"><li>W aplikacji Skróty stuknij + i nazwij skrót „Szlif minutnik”.</li><li>Wyszukaj „minutnik” (po angielsku „Start Timer”) i dodaj czynność Zegara, która go włącza.</li><li>W miejscu liczby minut wybierz dane wejściowe skrótu (po angielsku „Shortcut Input”).</li></ol><a class="btn sec2 wide" href="${skrM(1)}">Wypróbuj na 1 minutę</a><button class="btn wide" style="margin-top:10px" data-a="piecIz" data-v="${on?'':1}">${on?'Wróć do minutnika w Szlifie':'Działa, używaj go'}</button>`)},
  piecIz(d){lsSet('fit.piecI',d.v);close();if(d.v&&pc){const m=Math.max(1,Math.round((pc.end-Date.now())/6e4));A.piecS();location.href=skrM(m)}else toast(d.v?'Od teraz włącza się minutnik iPhone’a':'Od teraz odlicza Szlif')},
  // postęp i ustawienia
  wagaA(e){const w=day(wDz()).weight;sheet(wDz()===today()?'Waga':wNaz(),(wagi().length>1?`<div class="card wykW" style="margin-bottom:14px;min-height:170px"></div>`:'')+wBox(w,wRef()));if(e&&e.v)$('#wt').value=d1(+e.v);if(wagi().length>1)liczby().then(()=>{const b=$('#sheet .wykW');if(b)b.innerHTML=wykW(zakresW())},()=>{})},
  saveW(d){const v=d&&d.ok?+d.ok:num($('#wt').value);if(v<20||v>400)return toast('Podaj wagę w kilogramach');const lw=oddBw(v);if(lw&&!(d&&d.ok))return askBw(v,lw);close();saveWt(v)},
  uwZap(){const v=$('#uwadr').value.trim().split(/[?#]/)[0];if(v&&!uwOk(v))return toast('Wklej cały adres, od https://claude.ai/');lsSet('fit.uwagi',v);toast(v?'Adres zapisany':'Adres usunięty');A.settings()},
  async nowe(d){await nowosci();for(const x of nowsze(nwOd))if(nwMa(x)&&!nwS.includes(x))nwS.push(x);nwOk();render();
    sheet('Co nowego',nwSek('Nowe',nwS.length<10?nwS:[])+GRUPY.map(([g,t])=>nwSek(t,nwGr(g),g)).join(''),'',d&&d.u?'':null,'nws')},
  nwSt(d,el){const L=nwGr(d.g);nwR.add(d.g);el.outerHTML=L.slice(3).map(nwRow).join('');gone()},
  async nwGo(d){if(d.k)nwL=nwKol().filter(x=>x.k===d.k||!nwPr(x));nwI=d.k?nwL.findIndex(x=>x.k===d.k):nwI+1;const x=nwL[nwI];close();$('#toast').classList.remove('on');if(!x)return A.nwEnd();const s=await NWG[x.k](x),el=$(s);upBar();if(!el)return toast(x.b||x.w);tu(el);if(x.k==='mail')pokazPrzes(el)},
  nwEnd(){nwI=-1;upBar()},
  settings(d){const sec=d&&d.s;if(sec&&SET[sec])return SET[sec]();const g=S.settings;
    sheet('Ustawienia',`<div class="card">${[['dieta','Dieta',dietTxt(g)],
      ['dane','Dane',(store.ok?'':'Zapis nie działa · ')+'Kopia '+(S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona')],
      ['info','O aplikacji',`Wersja ${VER}${up.v?', gotowa nowsza':up.at&&!up.dl?', najnowsza':''} · prywatność`]].map(([k,t,x])=>`<button class="row" data-a="settings" data-s="${k}"><div>${t}<small>${esc(x)}</small></div>${IC.go}</button>`).join('')}<button class="row" data-a="nowe" data-u="1"><div>Co nowego<i class="krw"${nwIl()?'':' hidden'}></i>${nwIl()?`<small>${pl(nwIl(),'nowa rzecz','nowe rzeczy','nowych rzeczy')}</small>`:''}</div>${IC.go}</button>${uwRow()}</div>`)},
  ob(d){const demo=!!(d&&d.demo),z=demo?' data-demo="1"':''; // demo: podgląd z „O aplikacji”, niczego nie zapisuje. Bez pytań: cel jest pod „Ustaw cel kalorii”, plany w Treningu
    sheet('',`<div class="wel zpw"><div>${demo?'<p class="obs">Podgląd, nic się nie zapisze</p>':''}<h1>Trening i makro. Wystarczy.</h1><p>Bez konta. Wpisy zostają w telefonie.</p></div><button class="btn wide" data-a="obGo" data-t="dieta"${z}>Zapisz posiłek</button><button class="btn wide" data-a="obGo" data-t="trening"${z}>Zacznij trening</button>${demo?'':'<button class="btn ghost wide" data-a="lang">English version</button>'}<p class="wz">${ZDRK}</p></div>`,'',undefined,'full')},
  obGo(d){close();if(d.demo)return toast('To był podgląd. Twoje dane są bez zmian.');lsSet('fit.zdr',String(Date.now()));if(d.t==='trening'){tab='trening';render()}else nwDod()},
  cel(d){const pr=S.settings.prof||{},y=new Date().getFullYear(),w=lastW(),ma=S.settings.kcal>0; // „Ustaw cel kalorii”: trzy grupy po jednym stuknięciu i waga palcem; ruch jest z planu, wzrost tylko przy niskiej wadze, resztę poprawia własny tydzień
    ob={goal:d.g||pr.goal,sex:pr.sex,age:pr.by?wiekOf(y-pr.by):'',by:pr.by,h:pr.h||0,h0:pr.h||0,w:w||0,act:pr.act||'troche',tr:trN()||pr.tr||0,k:pr.k||1,preg:pr.preg||0,z:ma?null:zDni(10)};
    const grp=(l,k,L)=>`${l?`<label>${l}</label>`:''}<div class="chips zpc" role="group" aria-label="${l||'Cel'}">${L.map(([v,t])=>chip(k,v,t)).join('')}</div>`;
    sheet('Cel kalorii',`${grp('','goal',OBG)}${grp('Płeć, tylko do wzoru','sex',SEXL)}${grp('Wiek','age',WIEK)}${ma||ob.preg||d.s?`<div id="obpg"${ob.sex==='M'?' hidden':''}>${grp('Ciąża lub karmienie piersią','preg',[[0,'Nie'],[1,'Ciąża'],[2,'Karmię']])}</div>`:''}<div class="mr"><div class="mrr"><label for="obw">Waga</label>${nbx('obw',w?d1(w):'','Waga','kg',4.4,' ')}</div><div class="mrr" id="obhb" hidden><label for="obh">Wzrost</label>${nbx('obh',ob.h||'','Wzrost','cm',3.4,' ')}</div></div>${pasH()}<div id="obk">${nbx('sk','','Cel','kcal dziennie',4.6,'?')}</div><div id="obt"></div><div class="sbar"><button class="btn wide" data-a="calcSave" id="obz">Zapisz</button><button class="btn ghost wide" data-a="celM" id="obs">Wpisz własne kcal</button></div>`);
    calcUpd()},
  nstep(d){const c=NB[d.t],el=$('#'+d.t);if(!c||!el)return;let v=num(el.value);const n=+d.n,lo=n<0&&v>0?Math.min(c.min,v):c.min; // szczypta albo łyżeczka ziół waży mniej niż 1 g: − nie może jej podnieść
    const st=nbSt(c,v);if(!(v>0)&&!ETY.some(q=>q[0]===d.t))v=nbStart(d.t)+(d.t==='obw'||d.t==='obh'?n*c.st:0);else v=c.snap?(n>0?Math.floor(v/st+1e-9)*st+st:Math.ceil(v/st-1e-9)*st-st):r1(v+st*n);
    el.value=nbFmt(d.t,Math.min(c.max,Math.max(lo,v)));nbSync(el)},
  obSet(d){ob[d.k]=d.k==='preg'?+d.v:d.v;ob.own=0;if(d.k==='sex'){const pg=$('#obpg');if(pg)pg.hidden=d.v==='M';if(d.v==='M')ob.preg=0}
    document.querySelectorAll('#sheet [data-a=obSet]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(ob[b.dataset.k]))));calcUpd()}, // wszystkie grupy: płeć „mężczyzna” zeruje też odpowiedź o ciąży
  calcSave(){calcRead();const o=calcRes(),nie=o.blocked==='ponizej18'||o.blocked==='ciaza',k=nie?0:num($('#sk').value),g=S.settings,b=obBrak();if(!nie&&goalBad())return;
    if(!nie&&!(k>0))return toast('Podaj jeszcze: '+b.join(', '));if(!nie&&k<800)return toast(TXT.k800);
    if(!o.blocked&&ob.h&&zaNisko(o,k))return;const lw=ob.w&&oddBw(ob.w);if(lw&&ob.okw!==ob.w){ob.okw=ob.w;return toast('Waga '+d1(ob.w)+'\u00a0kg? Ostatnio było '+d1(lw)+'\u00a0kg. Popraw ją albo zapisz jeszcze raz')}
    const pr={act:ob.act,tr:ob.tr},wz=!o.blocked&&Math.abs(k-o.kcal)<100;if(ob.goal)pr.goal=ob.goal;if(ob.sex)pr.sex=ob.sex;if(ob.age)pr.by=obBy();if(ob.h>=100&&ob.h<=250)pr.h=ob.h;
    if(ob.preg&&ob.sex!=='M')pr.preg=ob.preg;const m=o.blocked?ob.k:o.k;if(m!==1)pr.k=m; // osobisty mnożnik z przeglądu albo z własnego tygodnia
    if(nie)Object.assign(g,{kcal:0,p:0,f:0,c:0,band:null,pr:null});
    else if(o.blocked)Object.assign(g,wlasny(r(k),g.p),{band:null,pr:null});
    else{Object.assign(g,wz&&k===o.kcal?{kcal:k,p:o.pm,f:o.f,c:o.c}:wlasny(r(k),o.pm),{band:bandOf(r(k),o.floor),pr:o.p});if(wz){pr.at=today();if(o.k===1)pr.pocz=bandPocz(r(k),o.floor)}} // liczba zmieniona o 100 kcal lub więcej to własny cel: bez przeglądu i bez „na początek”
    g.prof=pr;put('settings','main');if(ob.w>=30&&ob.w<=400&&ob.w!==lastW()){day(today(),1).weight=ob.w;put('days',today())}
    ob=null;close();render();toast(nie?'Bez celu kalorii':'Cel: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''))},
  async lang(){ // druga wersja językowa (en/): ten sam zapis danych, inny komplet plików; najpierw sprawdzam, czy da się ją otworzyć
    try{const res=await fetch(DRUGI+'?u='+Date.now(),{cache:'no-store'});if(!res.ok||!(await res.text()).includes('<html lang="'+INNY+'"'))throw 0}catch(e){return toast('Nie mogę teraz zmienić języka. Sprawdź internet.')}
    naDrugi(S);persist();flushNow();location.href=DRUGI},
  privacy(){sheet('Polityka prywatności','<p class="cap" id="pvl" style="padding-left:0"><span class="spin"></span> Wczytuję</p>','','info');
    privacyHtml().then(h=>{if($('#pvl'))sheet('Polityka prywatności',`<div class="doc">${h}</div>`,'','info')}).catch(()=>{if($('#pvl')){SET.info();toast('Nie mogę otworzyć polityki bez internetu')}})},
  prvAsk(d){const x=prvL[+d.i];if(!x)return;
    sheet('Przywrócić wpisy?',`<p class="cap" style="padding-left:0">Wróci stan z ${esc(prvAt(x))}: ${esc(prvTxt(x))}. Wpisy zrobione później znikną, więc jeśli są ważne, najpierw zrób kopię.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn" data-a="prvGo" data-i="${d.i}">Przywróć</button></div>`,'','dane')},
  prvGo(d){const x=prvL[+d.i];if(!x)return;const put1=o=>{setS(blank());adopt(o);persist();cur=today();close();render()},was=JSON.parse(JSON.stringify(S));
    put1(JSON.parse(JSON.stringify(x.o)));toast('Przywrócone wpisy z '+prvAt(x),()=>put1(was))},
  upNow(){upGo()},
  upCheckNow(){upCheck(true)},
  wipeAsk(){sheet('Usunąć wszystkie dane?',`<p class="cap" style="padding-left:0">Z tego urządzenia zniknie cały dziennik, treningi, plany i ustawienia${NATIVE?', także kopie dzienne z folderu Kopie':''}. Tego nie da się cofnąć.</p><p class="cap" style="padding-left:0">Kopia zapasowa: ${S.backupAt?ago(S.backupAt):'jeszcze nie zrobiona'}.</p><div class="btns"><button class="btn sec2" data-a="backup">Zrób kopię</button><button class="btn" data-a="wipe">Usuń wszystko</button></div>`)},
  async wipe(){ // wszystko z tego urządzenia: stan (localStorage fit.v1 i IndexedDB), przerwa, potwierdzenie zastrzeżenia
    restEnd=0;restLen=0;try{wake(false)}catch(e){}
    await wipeAll(); // localStorage fit.*, IndexedDB, a w aplikacji natywnej pliki stanu i kopie dzienne
    setS(blank());cur=today();tab='dieta';close();render();tick();toast('Wszystkie dane usunięte z tego urządzenia')},
  lic(){sheet('Teksty licencji',`<div class="card">${LICS.map(([t],i)=>`<button class="row" data-a="licShow" data-i="${i}"><div>${esc(t)}</div></button>`).join('')}</div>`)},
  licShow(d){const[t,f]=LICS[+d.i]||[];if(!f)return;fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.text()})
    .then(x=>sheet(t,`<pre class="lic">${esc(x)}</pre><button class="btn sec2 wide" data-a="lic">Wróć do listy</button>`)).catch(()=>toast('Nie mogę otworzyć tego pliku bez internetu'))},
  setGoal(d){S.settings.kcal>0?A.celM():A.cel({s:d&&d.s})}, // koło na Diecie i wiersz w Ustawieniach: jest cel, więc od razu liczba do przesunięcia; nie ma, więc pytania
  celM(){const g=S.settings,k=g.kcal>0;ob=null;
    sheet('Cel kalorii',`<div id="obk" class="zpz">${nbx('sk',k?g.kcal:'','Cel','kcal dziennie',4.6,'?')}</div>${pasH()}<div id="zpt"></div><div class="mr"><div class="mrr"><label for="sp">Białko</label>${nbx('sp',g.p>0?g.p:'','Białko','g',3.6,'?')}</div></div><div class="sbar"><button class="btn wide" data-a="saveS">Zapisz</button></div><div class="btns zpg"><button class="btn ghost" data-a="cel" data-s="1">${k?'Policz od nowa':'Policz za mnie'}</button>${k?'<button class="btn ghost" data-a="celN">Bez celu</button>':''}</div>`);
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
    Object.assign(S.settings,o);put('settings','main');close();render();if(k!==bylo.kcal||k&&k<1200)toast(k?'Cel: '+r(k)+' kcal'+(k<1200?'. '+KLOW:''):'Bez celu kalorii',cof)},
  basX(){lsSet('fit.bas',today());dkS=null;render();gone();toast('Pominięte na dziś',()=>{lsSet('fit.bas','');render()})},
  nagLater(){S.nagAt=Date.now()+3*864e5;persist();render()},
  async backup(){
    const json=JSON.stringify(S),name='szlif-'+today(),done=()=>{S.backupAt=Date.now();persist();close();render();toast('Kopia gotowa. Trzymaj ją w Plikach albo na dysku.')};
    for(const[ext,type]of[['.json','application/json'],['.txt','text/plain']]){
      try{const f=new File([json],name+ext,{type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return done()}}catch(e){if(e&&e.name==='AbortError')return}
    }
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));a.download=name+'.json';document.body.appendChild(a);a.click();a.remove();done()}
    catch(e){sheet('Kopia danych',`<p class="cap" style="padding-left:0">Zaznacz całość, skopiuj i zachowaj w Notatkach.</p><textarea readonly style="min-height:200px">${esc(json)}</textarea>`)}
  },
  imp(){sheet('Wczytaj kopię',`<label class="btn sec2 wide" for="imf" id="imn" style="margin:0;font-size:17px;cursor:pointer">Wybierz plik z kopią</label><input id="imf" type="file" hidden><label for="imt">Albo wklej treść kopii</label><textarea id="imt" style="min-height:120px"></textarea><button class="btn wide" style="margin-top:12px" data-a="impGo">Wczytaj i połącz z obecnymi danymi</button>`)},
  async impGo(){let f=$('#imf').files[0],t='';
    try{t=f?await f.text():$('#imt').value;if(!t.trim())return toast(f?'Ten plik jest pusty. Wybierz inną kopię':'Najpierw wybierz plik albo wklej kopię');const o=JSON.parse(t);if(!toKopia(o))throw 0;
      const{stan,n}=polacz(S,wJezyku(o)),was=JSON.stringify(S),po=x=>{setS(x);fixS();persist();render()}; // najpierw całość na boku, potem jedna zamiana i jeden zapis: przerwanie w środku nie zostawia połowy
      po(stan);close();toast('Wczytano '+pl(n,'wpis','wpisy','wpisów'),()=>po(JSON.parse(was)));
    }catch(e){if(/[,;\t]/.test(t.slice(0,300).split('\n')[0])&&!/^\s*[{[]/.test(t)&&await hsPlik(f?await f.arrayBuffer():t))return; // plik z treningami z innej aplikacji
      toast(/^\s*\{/.test(t)?'Ta kopia jest uszkodzona, nic się nie zmieniło. Wybierz inną':'To nie jest kopia ze Szlifu. Wybierz plik „szlif” z datą')}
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
const whSw=()=>SW?'<input type="checkbox" switch tabindex="-1" aria-hidden="true">':'',whIn=(e,s)=>['w','r'].map(f=>{const n=whNb(e,f,s[f]);return`<div class="wh" data-w="${f}" aria-hidden="true"><i>${n[0]}</i><i>${n[1]}</i><em${f==='w'&&naReke(e.name)?' class="tr-rk"':''}>${f==='r'?jp(e.name):BWX.test(e.name)?'+kg':naReke(e.name)?'kg na<br>rękę':'kg'}</em>${whSw()}</div>`}).join('');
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
const whEnd=e=>{const o=wd,t=o&&whT(o,e);if(!t)return;
  if(!o.on&&e.type==='touchend'&&shut.k!==''&&performance.now()-shut.t<dwaR(o.g)&&Math.hypot(t.clientX-shut.x,t.clientY-shut.y)<20){whClose(o);if(e.cancelable)e.preventDefault();return} // drugie szybkie stuknięcie w „Start” albo „Koniec” stopera: pod palcem stoi już koło serii. k '' to stuknięcie w samo koło, tam drugie ma działać
  const ob=!o.on&&e.type==='touchend'&&o.row.isConnected&&o.ob;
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
  const el=e.target.closest('[data-a]'),k=el?JSON.stringify(el.dataset):'',n=performance.now(),p=dot>0&&dot<=n&&n-dot<5e3?dot:n;dot=0; // e.detail 0 to klawiatura i czytnik ekranu
  if(e.target.id==='okf')return; // to samo stuknięcie, przekazane z aparatu na dole Diety
  if(e.detail){if(zaSzybko(el,n,p)&&k!==shut.k&&Math.hypot(e.clientX-shut.x,e.clientY-shut.y)<20)return e.preventDefault();Object.assign(shut,{t:n,p,x:e.clientX,y:e.clientY,k,tk:el&&el.dataset.a==='tick'})}
  if(e.target.id==='shade')return odsun();
  if(!el)return;if(rep&&rep.b===el&&rep.n){rep=null;return}rep=null;unbad();if(A[el.dataset.a])A[el.dataset.a](el.dataset,el);
  if(e.detail){shut.t=performance.now();shut.p=p} // t liczone od końca rysowania: na wolnym telefonie drugie stuknięcie czeka w kolejce
});
document.addEventListener('input',e=>{
  const t=e.target;t.removeAttribute('aria-invalid');if(t.className==='mwq')rosnie(t);
  if(zp&&zpPole(t))return;
  if(t.id==='rn'){const x=S.routines[t.dataset.id],n=t.value.trim();if(x&&n){x.name=n;put('routines',x.id);klRys();document.querySelectorAll('[data-a=plNaz]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===n))}return}
  if(t.dataset.hn!=null){const n=t.value.trim(),e=hs&&hsE(t.dataset.hn);if(n&&e){e.n=n;e.sure=true;t.closest('.zpx').querySelector('.row>div').firstChild.textContent=n}return}
  if(t.id==='q'){if(t.rows)Object.assign(mowP,{t:t.value,at:Date.now(),n:ileW()});if(t.value)$('#toast').classList.remove('on');t.rows?mowTrwa():flist()}else if(t.id==='g')pv(); // komunikat o poprzednim produkcie nie zasłania nowych wyników
  else if(t.closest('.zdg'))zdWpis(t);
  else if(t.id==='etn'&&ety&&ety.wl)wlLicz('etn');
  else if(NB[t.id])nbSync(t,t);
  else if(t.id==='tzq')tzMowi();else if(t.dataset.tz){TZ.popraw(t.dataset.k,{[t.dataset.tz]:num(t.value)||0});tzRys(1)} // ostrzeżenia czekają na chwilę ciszy
  else if(t.id==='xn'){if(exCz&&t.value.trim())exCzU('');$('#xl').innerHTML=exList();$('#xb').hidden=!t.value.trim()}
  else if(t.dataset.ew)ewZm(t);
  else if(t.dataset.f){const w=active(),f=t.dataset.f,v=t.value.replace(',','.'),s=w&&((w.ex[+t.dataset.e]||{}).sets||[])[+t.dataset.s];if(s&&!(s.done&&badNum(v,f==='w'?LIM.kg:LIM.r))){setVal(w,+t.dataset.e,+t.dataset.s,f,v,t);persist()}} // zrobiona seria jest już zapisem: zła liczba nie wchodzi do niego nawet na czas pisania
});
$('#okf').addEventListener('cancel',()=>OKO&&OKO.zwolnij()); // aparat zamknięty bez zdjęcia: model oddaje pamięć od razu
document.addEventListener('change',e=>{if(e.target.id==='mpo')return mpZm(+e.target.value);
  const t=e.target;
  if(t.dataset.f){const w=active(),e=+t.dataset.e,s=+t.dataset.s,f=t.dataset.f;
    if(w&&w.ex[e]&&w.ex[e].sets[s]&&w.ex[e].sets[s].done&&setBad(e,s)){setVal(w,e,s,f,(t.dataset.was||'').replace(',','.'));t.removeAttribute('aria-invalid')} // zrobiona seria jest już zapisem: wraca poprzednia liczba
    t.dataset.was=t.value;if(w)put('workouts',w.id)}
  else if(t.id==='dzien'){if(/^20\d\d-\d\d-\d\d$/.test(t.value)){t.blur();A.idz({k:t.value})}}
  else if(t.id==='imf'){const f=t.files&&t.files[0];$('#imn').textContent=f?f.name:'Wybierz plik z kopią'}
  else if(t.id==='hsf'){const f=t.files&&t.files[0];t.value='';if(f)f.arrayBuffer().then(hsPlik)}
  else if(t.id==='okf'){const f=t.files&&t.files[0];t.value='';if(f)okoFoto(f)}
  else if(t.id==='etf'||t.id==='etg'){const f=t.files&&t.files[0];t.value='';if(f)etyFoto(f)}
  else if(t.id==='prf'){const f=t.files&&t.files[0];t.value='';if(f)parPhoto(f)}
});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='q'){const mow=e.target.rows;if(mow)e.preventDefault();e.target.blur();if(!zd&&!mow)A.online()}else if(e.target.id==='code')A.codeGo();else if(e.target.id==='zkq')A.zkDop();else if(e.target.id==='tzq'||e.target.dataset.tz){e.preventDefault();e.target.blur()}else if(e.target.id==='kin')A.kcDod({},e.target);else if(e.target.closest('.zdg'))e.target.blur()}); // cały posiłek jest już rozpoznany: „Szukaj” na klawiaturze tylko ją chowa
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset&&t.dataset.f)t.dataset.was=t.value; // liczba sprzed pisania
  if(t.matches&&t.matches('input[inputmode=numeric],input[inputmode=decimal]')){t.select();setTimeout(()=>{if(document.activeElement===t)try{t.select()}catch(_){}},0)}}); // stuknięcie w liczbę zaznacza ją: nowa wartość zastępuje starą bez kasowania
const inSh=el=>!!el.closest('#sheet'),wDif=v=>{const x=r1(v-r1(wRef()));return x?(x>0?'+':'−')+d1(Math.abs(x))+' kg':'bez zmian'};
const zkX=el=>S.lista[el.dataset.id];
pasInit({
  g:{u:'g',min:1,max:2000,st:gsl,val:el=>(itm(el.dataset.id)||{}).g,name:el=>short(itm(el.dataset.id).name),side:(el,v)=>{const i=itm(el.dataset.id);return r((i.kcal||0)*v/i.g)+' kcal'},live(el,v){const i=itm(el.dataset.id),b=el.parentNode.querySelector('.kc');if(b&&i)b.textContent=r((i.kcal||0)*v/i.g);if(i)flPod(el,v,(i.kcal||0)*v/i.g)},
    save(el,v){pasZn();const i=itm(el.dataset.id),um=uczM([[i.name,i.mj,i.g,v]]),u=setG(i,v),s=inSh(el);toast(short(i.name)+': '+gf(v)+' g',()=>{u();um();if(s&&el.isConnected){el.querySelector('b').textContent=gf(i.g);const b=el.parentNode.querySelector('.kc');if(b)b.textContent=r(i.kcal);flPod(el,i.g,i.kcal)}})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id,juz:1});const g=$('#g');if(g)pisz(g,1);gone(x,y)}}, // od razu klawiatura; ten dotyk nie przechodzi przez click, stąd gone
  zd:{u:'g',min:1,max:2000,st:gsl,sam:el=>{const x=zd[+el.dataset.j];return x&&x.il},val:el=>zd[+el.dataset.j].g,name:el=>short(zd[+el.dataset.j].name),side:(el,v)=>r(zd[+el.dataset.j].kcal*v/100)+' kcal',live(el,v){el.parentNode.querySelector('.kc').textContent=r(zd[+el.dataset.j].kcal*v/100)},save(el,v){A.zdIl({j:el.dataset.j,v})},
    tap(el,x,y){const j=el.dataset.j,q=zd[+j];if(!q||fresh(el))return;zd.popr=1;el.outerHTML=`<span class="zdg"><input data-j="${j}" inputmode="decimal" autocomplete="off" aria-label="Gramy: ${esc(q.name)}" value="${gf(q.g)}"><i>g</i></span>`;pisz($(`.zdg [data-j="${j}"]`),1);gone(x,y)}},
  kk:{u:'kcal',min:10,max:5000,st:()=>50,val:el=>r((itm(el.dataset.id)||{}).kcal),name:el=>short(itm(el.dataset.id).name),side:()=>'',save(el,v){const i=itm(el.dataset.id),u=setK(i,v),s=inSh(el);toast(short(i.name)+': '+r(v)+' kcal',()=>{u();if(s&&el.isConnected)el.querySelector('b').textContent=r(i.kcal)})},
    tap(el,x,y){if(fresh(el))return;A.editItem({id:el.dataset.id});const g=$('#kk');if(g)pisz(g,1);gone(x,y)}},
  wt:{u:'kg',min:20,max:400,st:()=>.1,val:()=>wRef(),name:wNaz,side:(el,v)=>wDif(v),live(el,v){const b=el.parentNode.querySelector('[data-a=wSame]');el.querySelector('b').textContent=d1(v);if(b)b.innerHTML=v===wRef()?`Zapisz ${d1(v)}\u00a0kg`:`${d1(v)}\u00a0kg<small>Puść i zapisz</small>`},save(el,v){saveWt(v)},tap(el,x,y){if(fresh(el))return;A.wagaA();const w=$('#wt');if(w)w.focus();gone(x,y)}},
  nb:{of(el){const id=el.dataset.t,c=NB[id],i=$('#'+id),was=i.value,b=num(was)>0?num(was):nbStart(id); // duża liczba z − i +
    return{u:el.dataset.u,min:c.min,max:c.max,st:v=>nbSt(c,v),val:()=>b,name:()=>el.dataset.l,side:(_,v)=>id==='g'?r(pick.f.kcal*v/100*(pick.n||1))+' kcal':id==='eg'?r(num($('#ek').value)*v/100)+' kcal':id==='wt'&&lastW()?wDif(v):id==='pod'?r(tot(podO.it).kcal*v/100)+' kcal':'',live(_,v){i.value=v===b&&was?was:nbFmt(id,v);nbSync(i)},save(){pasZn()},tap(_,x,y){if(!fresh(el)){pasZn();pisz(i,1);gone(x,y)}}}}},
  ew:{of(el){const f=el.dataset.f,w=f.endsWith('w'),i=$(`input[data-ew="${f}"]`),was=i.value,b=num(was);
    return{u:w?'kg':'powt.',min:0,max:w?LIM.kg:100,st:()=>+el.dataset.st,val:()=>b,name:()=>el.dataset.l,live(_,v){i.value=v===b?was:cm(Math.round(v*100)/100);ewZm(i)},save(){},tap(){if(!fresh(el))pisz(i,1)}}}},
  kl:{of(el){const f=el.dataset.f,x=klPl(),e=x&&x.ex[klI];if(!e)return{val:()=>-1}; // liczby klocka: serie, zakres powtórzeń i ciężar na najbliższy raz
    const z=klZ(e),t=cel(e),b=f==='s'?+e.sets||1:f==='lo'?z.lo:f==='hi'?z.hi:t?t.w:TR.gryf(e.name)?20:10,st=f==='w'?stepFor(e.name):1;
    const na=v=>{const n=zmien(e,f,v);if(f==='w')n.kd=kdOf(e.name);return n},pokaz=(n)=>{const c=cel(n),q=TR.wiersz(n,c),k=$('.klk.on');if(!k)return;k.querySelector('.plr b').innerHTML=q.cel;k.querySelector('.plr small').textContent=q.pod;
      const y=klZ(n);for(const g of['lo','hi'])if(g!==f)k.querySelector(`[data-f=${g}] b`).textContent=y[g];if(f==='w'&&TR.naGryf({...n,t:c})){const s=$('.szb');if(s){s.innerHTML=TR.szb({...n,t:c});s.closest('.plk').classList.add('cicho')}}};
    const save=(_,v)=>{x.ex[klI]=na(v);klZap(x)};
    return{u:f==='w'?'kg':f==='s'?'':'powt.',min:f==='w'?0:1,max:f==='w'?LIM.kg:f==='s'?10:100,st:v=>f!=='w'&&f!=='s'&&v>=30?5:st,val:()=>b,name:()=>f==='s'?'Serie':f==='w'?label(e.name):'Powtórzenia '+(f==='lo'?'od':'do'),
      live(_,v){pokaz(v===b?e:na(v));if(v===b&&f==='w'&&!t)el.querySelector('b').textContent='–'},save,
      tap(_,px){if(fresh(el))return;const q=el.getBoundingClientRect(),d=px<q.left+q.width/2?-1:1,s=f!=='w'&&f!=='s'&&b+d>=30?5:st,v=f==='w'&&!t?b:Math.round((b+d*s)*100)/100;if(v>=this.min&&v<=this.max)save(_,v)}}}},
  zk:{u:'',min:0,max:5000,st:(v,el)=>zkX(el).j.st,val:el=>iloscL(zkX(el)),name:el=>krotko(zkX(el).name),side:(el,v)=>v?(zkX(el).j.u==='g'||zkX(el).j.u==='kg'?'':'ok. '+gf(v*zkX(el).j.g)+' g'):'nie kupuję',
    save(el,v){const x=zkX(el),o={...x},k=S.bought[x.id]&&{...S.bought[x.id]};x.n=v;if(x.ok&&S.bought[x.id]&&v>0){S.bought[x.id].q=r(v*x.j.g);S.bought[x.id].u=Date.now()}persist();if(v)return;if(x.ok)odhacz(x,0);persist();zakShow();render();toast('Bez: '+krotko(x.name),()=>{delete x.n;Object.assign(x,o);if(o.ok&&k)S.bought[x.id]=k;persist();zakShow();render()})}}, // Cofnij oddaje też ptaszek i to, co było w „Kupione”
  zkd:{u:'dni',min:1,max:14,st:()=>1,val:()=>glowa().dni,name:()=>'Zakupy na',live(el,v){for(const e of document.querySelectorAll('#sheet pas-n[data-k=zk]')){const x=zkX(e);if(x&&x.n==null&&!x.ok)e.querySelector('b').textContent=zkL(ile(x,v))}},save(el,v){glowa().dni=v;persist();zakShow();render()}},
  st:{of(el){const x=stX(sT.o);return{jed:v=>jedS(x.u,v),u:'',min:0,max:50,st:()=>x.st,val:()=>ileNa(sT.k,sT.t,x),name:()=>x.k,side:(_,v)=>r(x.kcal*x.g*v/100)+' kcal',live(_,v){el.querySelector('i').textContent=jedS(x.u,v)},
    save(_,v){stUst(x,v);stOdsw(x)}}}},
  min:{u:'min',min:5,max:600,st:()=>5,val:el=>+el.querySelector('b').textContent,name:()=>'Czas',save(el,v){cmin=v;render()},tap(el,x,y){if(fresh(el))return;A.cardio({n:(cHabit()||{}).name});gone(x,y)}} // stuknięcie w minuty: cały arkusz, z dystansem
});
TR.bokInit(id=>{gone();A.trSel({id})});
{let g=null; // czarny pas Diety przesunięty w bok: dzień wcześniej albo później
  addEventListener('touchstart',e=>{const b=e.target.closest&&e.target.closest('.di'),t=e.touches[0];g=b&&e.touches.length===1&&t.clientX>=24?{b,x:t.clientX,y:t.clientY,dx:0,os:0}:null},{passive:true});
  addEventListener('touchmove',e=>{if(!g)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;if(!g.os){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<1.3*Math.abs(dy)){g=null;return}g.os=1}g.dx=dx;for(const c of g.b.children)c.style.transform=`translateX(${dx}px)`},{passive:true});
  const k=ok=>{const o=g;g=null;if(!o||!o.os)return;if(ok&&Math.abs(o.dx)>=64){gone();A.day({n:o.dx<0?1:-1});const n=$('.di');if(n&&calm()!=='auto')for(const c of n.children)c.animate([{transform:`translateX(${-Math.sign(o.dx)*innerWidth*.7}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}else for(const c of o.b.children){c.style.transition='transform .18s';c.style.transform=''}};
  addEventListener('touchend',()=>k(1));addEventListener('touchcancel',()=>k(0))}
klockiInit({
  miejsce(a,b){const x=S.routines[plId()];if(!x)return;SS.przenies(x.ex,a,b);klI=null;klZap(x)},
  plan(i,id){const x=S.routines[plId()],y=S.routines[id];if(!x||!y)return;const e=x.ex[i];if(y.ex.some(z=>same(z.name,e.name)))return toast(label(e.name)+' już jest w „'+y.name+'”');
    const t=klCofnij(label(e.name)+' przeniesione do „'+y.name+'”',[x.id,y.id]);x.ex.splice(i,1);delete e.ss;y.ex.push(e);put('routines',y.id);klI=null;klZap(x);t()}});
/* „Większy tekst” (Ustawienia iPhone'a, Ekran albo Dostępność): czcionka systemowa rośnie razem z tym ustawieniem (zwykła treść ma 17 px), a strona nie,
   więc mierzymy ją i powiększamy swoje teksty o tyle samo, do 135%. Zwykły rozmiar i inne telefony: nic się nie zmienia. */
function tekst(){let k=1;try{if(navigator.maxTouchPoints&&CSS.supports('font','-apple-system-body')){const e=document.createElement('i');e.id='sysf';e.style.cssText='font:-apple-system-body;-webkit-text-size-adjust:100%;position:absolute;visibility:hidden';document.body.append(e);k=Math.min(1.35,parseFloat(getComputedStyle(e).fontSize)/17||1);e.remove()}}catch(_){}
  const d=document.documentElement,on=k>1.04;d.classList.toggle('duzy',on);on?d.style.setProperty('--tx',r(k*100)+'%'):d.style.removeProperty('--tx')}
const sladDz=k=>k===today()&&S.routines[trSel]||Object.values(S.routines).find(q=>q.d===pd(k).getDay())||null,sladTr=(k,id)=>{const p=id?S.routines[id]:sladDz(k);if(!p||!p.ex.length||Object.values(S.workouts).some(w=>w.date===k&&!w.kind))return null;
  const ile=Math.round((pd(today())-pd(k))/864e5),t=(ile?ile+' dni temu, ':'')+p.ex[0].name+' jak w planie, reszta jak w planie';TZ.czysc();const w=TZ.nowy(t,p.id),o=TZ.lista(w,t);return o.ile?{name:w.name,ile:o.ile,w,o}:null};
const sladStart=()=>sladyInit({sheet,close:()=>close(),render,toast,dzien:dzienN,znak:IC.ok,zapisz:()=>put('settings','main'),trening:sladTr,
  zdanie(t,m){addMeal=m;KA=kandZ();return zCz(potoczne(t),m).filter(x=>!x.brak&&x.g>0&&x.g<=LIM.g).flatMap(x=>{const n=x.n>1&&x.n%1===0&&!x.ch?x.n:1,g=x.g/n;return Array.from({length:n},()=>({name:x.name,...x.kc?{}:{g},kcal:x.kcal*g/100,p:x.p*g/100,f:x.f*g/100,c:x.c*g/100}))})}, // sztuki osobno, jak w zdAdd
  propozycje:x=>({zabka:['hot dog z parówką z Żabki','kawa latte','kanapka z kurczakiem'],mcdonalds:['Big Mac','cheeseburger','frytki średnie']})[x.kl]||(/kebab/i.test(x.nazwa)?['kebab w bułce','kebab w tortilli','kebab na talerzu']:/pizz/i.test(x.nazwa)?['pizza margherita','pizza pepperoni','pół pizzy']:/kaw|cafe|coffee/i.test(x.nazwa)?['kawa latte','cappuccino','sernik']:['woda 500 ml','kawa latte','kanapka z serem']),
  wpisz(it,k,m){const dd=day(k,1),n=it.map(i=>({...i,id:uid(),meal:m}));dd.items.push(...n);put('days',k);return()=>{const e=day(k,1);e.items=e.items.filter(i=>!n.some(x=>x.id===i.id));put('days',k)}},
  bylTrening:k=>Object.values(S.workouts).some(w=>w.date===k&&w.end&&!w.kind),
  waga(v,k){const d=day(k,1),o=d.weight;d.weight=v;put('days',k);return()=>{const e=day(k,1);if(o)e.weight=o;else delete e.weight;put('days',k)}},
  jakisTrening:k=>Object.values(S.workouts).some(w=>w.date===k), // także trwający i basen: wtedy MultiSport o nic nie pyta
  treningi(k){const d=sladDz(k),R=Object.values(S.routines).filter(q=>q.ex.length).sort((a,b)=>(b===d)-(a===d)||(a.o||0)-(b.o||0)).slice(0,5).map(q=>({n:q.name,id:q.id})),c={};for(const w of cardios())c[w.name]=(c[w.name]||0)+1;const C=(Object.keys(c).length?Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,2):['Basen']).map(n=>({n,min:cPrev(n)})),h=cHabit();
    return h&&h.ile>1&&h.d===pd(k).getDay()?[...C.sort((a,b)=>(b.n===h.name)-(a.n===h.name)),...R]:[...R,...C]},
  zapiszCar(c,k,m){const id=uid(),st=pd(k).getTime()+m*6e4;S.workouts[id]={id,kind:'cardio',name:c.name,date:k,start:st,end:st+c.min*6e4,min:c.min,ex:[]};put('workouts',id);return()=>del('workouts',id)},
  zapiszTr(k,id){const t=sladTr(k,id);if(!t)return()=>{};const x=TZ.nowyZapis(t.w,t.o);TZ.czysc();put('workouts',x.id);return()=>del('workouts',x.id)}});
// Arkusz zamknięty tłem albo palcem, czyli może przypadkiem: posiłek wpisany w „Dodaj” wraca jednym stuknięciem. Krzyżyk to świadome „nie”, a podyktowane pamięta mowP
const odsun=()=>{const q=$('#q'),t=q&&$('#zdl')&&!$('#sheet.mow')&&!swapItem&&!parItem&&zd&&zd.length?q.value:'',m=addMeal,k=cur;close();if(t)toast('Posiłek nie jest zapisany',()=>{tab='dieta';cur=k;render();A.add({m});$('#q').value=t;flist()},'Wróć')};
arkInit(()=>{odsun();shut.t=shut.p=-1e3}); // po ściągnięciu palcem nie ma drugiego stuknięcia, a ten sam przycisk ma od razu otworzyć arkusz jeszcze raz
kartaInit({render,toast,gone,close,put,pokaz:tpzShow,szukaj:i=>{pick={edit:i};A.swapAny()},znak:IC.ok});
przesInit({ // produkt na liście dnia jak mail: w lewo usuń, w prawo podwój
  l:{html:IC.x+'Usuń',out:1,go(id,x,y){const i=itm(id);if(i)delI(i);gone(x,y)}},
  r:{html:'<b>×2</b>Podwój',go(id,x,y){const i=itm(id);if(!i)return;x2(i);gone(x,y);const e=[...document.querySelectorAll('#v prz-n')].find(e=>e.dataset.id===id),b=e&&e.querySelector('.gr');if(b)b.classList.add('nowe')}}
});
tekst();await storeReady;booted=1;if($('#sheet.wst')){$('#sheet').className='';$('#sheet').innerHTML='';$('#shade').classList.remove('on')}closeStale();tab=active()||trainOnly()?'trening':'dieta';render();if(!podStart()&&!lsGet('fit.zdr')&&!active()&&isNew())A.ob();if(restEnd>Date.now()&&active())wake(true); // aplikacja otwarta w trakcie przerwy
if(prevV!==VER)lsSet('fit.verpl',VER);
(nwOd===VER?Promise.resolve():nowosci()).then(()=>{const z=$('#v [data-a=settings]');if(nwIl()&&z)z.outerHTML=zeb();
  if(prevV!==VER&&S.savedAt&&!$('#toast').classList.contains('on'))nwIl()?toast('Masz teraz Szlif '+VER,()=>A.nowe({}),'Co nowego'):toast('Masz teraz Szlif '+VER+'. Wpisy są na miejscu.')},()=>{});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tekst()});
upStart();
if('serviceWorker' in navigator&&(location.protocol==='https:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)))navigator.serviceWorker.register('sw.js').catch(()=>{});
