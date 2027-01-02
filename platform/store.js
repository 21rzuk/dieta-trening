/* ---------- zapis danych ----------
   Przeglądarka (PWA): stuknięcie od razu dopisuje do localStorage samą zmianę (fit.z), a cały dziennik (fit.v1 i IndexedDB) zapisuje się przy wyjściu z aplikacji. Jedno i drugie składa core/zapis.js, opis: docs/zapis-danych.md.
   Start bierze całość i nakłada na nią dopiski, które zostały po nagłym końcu. Z dwóch całości wygrywa nowsza (savedAt), więc utrata jednej nie kasuje danych.
   Gdy dziennik nie mieści się już w localStorage (5 MB na iPhonie), całość zostaje w IndexedDB, stara znika, a klucz fit.brakm mówi następnemu startowi, że ma poczekać na IndexedDB.
   Dopóki nie wiadomo, co leży w telefonie (brak fit.v1, a IndexedDB jeszcze nie odpowiedziała), zapisują się same dopiski: całość przykryłaby dziennik, którego jeszcze nie widać.
   Aplikacja natywna (Capacitor z wtyczką Filesystem): dochodzi plik stan.json w katalogu Library.
   Zapis idzie do stan.tmp.json, poprzedni stan.json zostaje jako stan.prev.json, potem tmp zostaje stan.json,
   więc przerwany zapis nie psuje danych (przy starcie wygrywa najnowszy poprawny z trzech plików).
   Gdy nowy stan jest dużo mniejszy od zapisanego (poniżej połowy, a stary ma ponad 20 KB), stary plik zostaje jako stan.duzy.json.
   Raz dziennie kopia w Documents/Kopie (widoczna w aplikacji Pliki po włączeniu UIFileSharingEnabled), zostaje 14 ostatnich.
   Do pliku nic nie trafia, zanim nie zostanie przeczytany, żeby starszy stan nie nadpisał nowszego.
   Library trafia do kopii iPhone'a w iCloud; bez kopii byłby katalog 'LIBRARY_NO_CLOUD' (decyzja przed wydaniem). */
import {S,adopt,blank,odczyt,setS} from '../core/state.js?v=1.66.0';
import {polacz} from '../core/kopia.js?v=1.66.0';
import {today} from '../core/util.js?v=1.66.0';
import {bezZmian,dopiski,kiedy,naloz,roznice,spisane,zapis,zmiana,zmianaWszystkiego} from '../core/zapis.js?v=1.66.0';

export const store={ok:true,persisted:false,ls:true,file:false};
export const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};

let idb=null,saveT=0,wiped=0,hooks={warn(){},adopted(){}};
const idbOpen=()=>new Promise((res,rej)=>{try{const q=indexedDB.open('fit',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});
const idbGet=k=>new Promise((res,rej)=>{const q=idb.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
const idbPut=(k,v)=>new Promise((res,rej)=>{const t=idb.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)});
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
function idbSave(json){if(idb)idbPut('state',json).then(()=>{if(store.ls||wiped)return;lsDel('fit.v1');lsSet('fit.brakm','1');if(kiedy(json)===S.savedAt){spisane();zOst=null;lsDel('fit.z')}}).catch(()=>{if(!store.ls&&!store.file){store.ok=false;hooks.warn()}})} // stara całość i dopiski znikają dopiero, gdy nowa jest w IndexedDB

/* plik w aplikacji natywnej */
const FS=(()=>{try{const C=globalThis.Capacitor;return C&&C.isNativePlatform&&C.isNativePlatform()&&C.Plugins&&C.Plugins.Filesystem||null}catch(e){return null}})();
/* aplikacja natywna (Capacitor); w niej nie ma makro ze zdjęcia, zgodnie z polityką prywatności (punkt 4) */
export const NATIVE=(()=>{try{const C=globalThis.Capacitor;return!!(C&&C.isNativePlatform&&C.isNativePlatform())}catch(e){return false}})();
const LIB='LIBRARY',DOC='DOCUMENTS',U8='utf8',KOPIE='Kopie',KEEP=14;
let lastLen=0,lastCopy=lsGet('fit.copy')||'',fileReady=Promise.resolve(),chain=Promise.resolve();
const fsq=(f,o)=>FS[f](o);
async function fileLoad(){let best=null; // najnowszy poprawny z: stan.json, stan.tmp.json (przerwany zapis), stan.prev.json
  for(const path of['stan.json','stan.tmp.json','stan.prev.json']){try{const r=await fsq('readFile',{path,directory:LIB,encoding:U8}),o=JSON.parse(r.data);
    if(path==='stan.json')lastLen=r.data.length;if(o&&typeof o==='object'&&(!best||(o.savedAt||0)>(best.savedAt||0)))best=o}catch(e){}}
  return best}
async function fileWrite(json){
  await fsq('writeFile',{path:'stan.tmp.json',data:json,directory:LIB,encoding:U8});
  if(lastLen>20000&&json.length<lastLen/2){await fsq('deleteFile',{path:'stan.duzy.json',directory:LIB}).catch(()=>{});
    await fsq('copy',{from:'stan.json',to:'stan.duzy.json',directory:LIB,toDirectory:LIB}).catch(()=>{})}
  await fsq('deleteFile',{path:'stan.prev.json',directory:LIB}).catch(()=>{});
  await fsq('rename',{from:'stan.json',to:'stan.prev.json',directory:LIB,toDirectory:LIB}).catch(()=>{}); // przy pierwszym zapisie stan.json jeszcze nie ma
  await fsq('rename',{from:'stan.tmp.json',to:'stan.json',directory:LIB,toDirectory:LIB});
  lastLen=json.length;store.file=true;
  const d=today();if(lastCopy===d)return;
  await fsq('mkdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{});
  await fsq('writeFile',{path:KOPIE+'/szlif-'+d+'.json',data:json,directory:DOC,encoding:U8});
  lastCopy=d;lsSet('fit.copy',d);
  const r=await fsq('readdir',{path:KOPIE,directory:DOC}).catch(()=>null);
  const old=((r&&r.files)||[]).map(f=>typeof f==='string'?f:f.name).filter(n=>/^szlif-\d{4}-\d\d-\d\d\.json$/.test(n)).sort().slice(0,-KEEP);
  for(const n of old)await fsq('deleteFile',{path:KOPIE+'/'+n,directory:DOC}).catch(()=>{});
}
function fileSave(){if(!FS)return chain;
  chain=chain.then(()=>fileReady).then(()=>fileWrite(JSON.stringify(S))).catch(()=>{store.file=false;if(!store.ls&&!idb){store.ok=false;hooks.warn()}});
  return chain}

/* zapis po każdej zmianie */
const LOKAL=typeof location==='object'&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname),KOMP=LOKAL&&!globalThis.POMIAR; // na komputerze testy porównują po każdym zapisie to, co leży w telefonie, z tym, co widać; POMIAR: test szybkości, bez tego dodatku
let ost='',cala=0,znana=0,zOst=null,koniec=0; // ost: całość, której nie ma jeszcze w IndexedDB; cala: następny zapis ma być całością; znana: wiadomo, co już leży w telefonie; zOst: dopiski zapisane albo przeczytane przez tę kartę; koniec: druga karta usunęła dane, ta zaraz wczyta się od nowa
const czytaj=t=>{try{return JSON.parse(t)}catch(e){return null}};
const dopisz=()=>{const t=dopiski(S);if(!lsSet('fit.z',t))return false;zOst=t;return true};
function calosc(){cala=0;ost=zapis(S);store.ls=lsSet('fit.v1',ost);if(store.ls){spisane();zOst=null;lsDel('fit.z');if(lsGet('fit.brakm'))lsDel('fit.brakm')}return store.ls}
function flush(){clearTimeout(saveT);saveT=0;if(idb&&ost){idbSave(ost);ost=''}fileSave()}
const potem=ms=>{clearTimeout(saveT);saveT=setTimeout(flush,ms)};
const zKarty=()=>{const z=lsGet('fit.z');if(z===zOst)return 0;zOst=z;return z?doloz(czytaj(z)):0}; // dopiski, które zapisała druga karta: dochodzą do moich, zanim moje je przykryją
let wKol=0; // zapis czeka na koniec bieżącego stuknięcia: jedno stuknięcie to jeden zapis, choćby zmieniło trzy rzeczy. Kolejka mikrozadań rusza, zanim przeglądarka zrobi cokolwiek innego
function zrob(){if(!wKol||koniec)return;wKol=0;const obce=zKarty();
  if(cala&&!znana){zmianaWszystkiego(S,1);cala=0}
  let ok=!cala&&dopisz();if(ok){if(FS)potem(300)}else if(znana){ok=calosc();potem(ok?300:0)}
  store.ok=ok||!!idb||store.file||!znana;if(!store.ok)hooks.warn();if(KOMP)sprawdz();if(obce)hooks.adopted()}
export function flushNow(){zrob();zInnej();if(znana&&!koniec&&(cala||!bezZmian()))calosc();if(saveT||ost)flush();return chain} // przy wyjściu w tło i zamykaniu strony
const zTelefonu=()=>{const o=czytaj(lsGet('fit.v1'))||blank();naloz(o,czytaj(lsGet('fit.z')));return odczyt(o)}; // to, co wróciłoby po nagłym końcu w tej chwili
if(LOKAL)globalThis.zapisane=zTelefonu; // odczyt dla testów
function sprawdz(){if(wiped||!znana||!store.ls||lsGet('fit.brakm'))return;const r=roznice(zTelefonu(),S);if(r.length){calosc();setTimeout(()=>{throw Error('zapis bez put: '+r.join(', '))})}}
/* Godzina zapisu zawsze rośnie, także gdy ktoś cofnie zegar w telefonie. Wygrywa nowszy zapis, więc bez tego po nagłym zamknięciu albo w drugiej karcie
   wracał stan sprzed cofnięcia, a ostatni wpis znikał. */
let szczyt=0;const po=(...a)=>Math.max(Date.now(),Math.max(0,...a.map(x=>+x||0))+1);
const ruszone=()=>{S.savedAt=szczyt=po(szczyt,S.savedAt);if(!wKol){wKol=1;queueMicrotask(zrob)}};
/* Kto wie, co zmienił, mówi to: put('workouts',id), del('days',dzień), put('settings'), put('lista') dla całego rodzaju. Zapisuje się tylko to.
   persist() znaczy „zmieniło się coś jeszcze” i zapisuje całość, więc nie dla tego, co zdarza się przy każdym stuknięciu. */
export function persist(){cala=1;ruszone()}
export const put=(kind,id)=>{const ust=kind==='settings',x=ust||id==null?S[kind]:S[kind][id];if(ust)id=null;else if(id!=null)x.id=id;if(ust||id!=null)x.u=po(x.u,S.savedAt);zmiana(kind,id,0,!znana);ruszone()}; // ustawienia to jeden wpis, także w put('settings','main'). S.savedAt: dzień usunięty i zaczęty od nowa jest późniejszy od dawnego także po cofnięciu zegara
export const del=(kind,id)=>{delete S[kind][id];ruszone();zmiana(kind,id,S.savedAt,!znana)};

/* start: najpierw localStorage (od razu, bez czekania), potem IndexedDB i plik; nowszy zapis wygrywa */
let raw0=null,czas0=0; // zapis taki, jak go zostawiła poprzednia wersja, i jego godzina
/* Dopiski, których w S jeszcze nie ma. Powstały na całym dzienniku, więc powtarzają się na nim wpis po wpisie. Te spod „?” ktoś wpisał, zanim było go widać, i dlatego łączą się z nim jak kopia z innego telefonu: jabłko dochodzi do śniadania. */
const doloz=z=>{if(!z)return 0;const k={...S},L=naloz(k,z,!znana);if(L.length)adopt(k);
  if(znana&&z['?']){const T=blank(),M=naloz(T,{savedAt:z.savedAt,'?':z['?']},1).filter(x=>!x[2]);if(M.length){const w=polacz(odczyt(T),S).stan;setS({...S,...w,savedAt:Math.max(S.savedAt||0,w.savedAt||0)});for(const[r,id]of M)L.push([r,id])}}
  for(const x of L)zmiana(...x);return L.length};
export function loadLocal(){raw0=lsGet('fit.v1');const o=czytaj(raw0);if(adopt(o)){znana=1;czas0=S.savedAt||0}zOst=lsGet('fit.z');if(zOst&&doloz(czytaj(zOst))&&raw0)raw0=zapis(S)}
const newer=o=>o&&!wiped&&(o.savedAt||0)>(S.savedAt||0);
function zBazy(js,brakm){ // co dała IndexedDB
  const ten=js&&czas0&&kiedy(js)===czas0,o=js&&!ten?czytaj(js):null,nw=newer(o),moje=bezZmian()?null:czytaj(dopiski(S));let s=nw?js:raw0;raw0=null; // s: dziennik do odłożenia przed aktualizacją
  if(!znana){znana=1; // w localStorage nie było całości
    if(o&&moje){setS(odczyt(o));spisane();doloz(moje);s=zapis(S);persist()} // dopiski z ostatniego razu i to, co ktoś zdążył wpisać, zanim dziennik się wczytał
    else if(o){adopt(o);if(!brakm)calosc()}
    if(o)hooks.adopted()}
  else if(nw){adopt(o);if(moje)doloz(moje);calosc();hooks.adopted();fileSave()}
  else if(S.savedAt&&!ten)idbSave(zapis(S));
  return s}
export function startStore(h){hooks={...hooks,...h};
  if(FS){fileReady=fileLoad().then(o=>{if(newer(o)){adopt(o);calosc();hooks.adopted()}store.file=true}).catch(()=>{});
    fileReady.then(()=>{if(S.savedAt&&!wiped)fileSave()})} // plik dostaje to, co nowsze w localStorage
  const brakm=!!lsGet('fit.brakm'),zIdb=idbOpen().then(async d=>{idb=d;let js=null;try{js=await idbGet('state')}catch(e){if(brakm)return} // jest dziennik, ale nie dał się przeczytać: dalej same dopiski
    if(wiped)return;const s=zBazy(js,brakm);if(ost&&!saveT)flush(); // ktoś wyszedł, zanim baza się otworzyła
    if(hooks.prev!=null&&s)idbPut('przed',JSON.stringify([{ver:hooks.prev,at:Date.now(),s},...await prevList()].slice(0,3))).catch(()=>{})}).catch(()=>{if(!brakm)znana=1});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(p=>store.persisted=!!p).catch(()=>{});
  return brakm?Promise.race([zIdb,new Promise(k=>setTimeout(k,8000))]).then(()=>fileReady):fileReady} // brakm: dziennik jest tylko w IndexedDB, więc pierwszy ekran na nią czeka

/* Druga otwarta karta z tym samym dziennikiem (na Androidzie i komputerze ikona i przeglądarka mają wspólną pamięć). Każda trzyma cały stan u siebie, więc bez tego
   stuknięcie w starszej karcie nadpisałoby to, co wpisała nowsza. Karta bierze nowsze rzeczy, gdy tylko się pojawią, i jeszcze raz przy powrocie na ekran i przy wyjściu. */
function zInnej(){if(wiped||wKol||koniec)return;const js=lsGet('fit.v1');let n=0;
  if(js&&kiedy(js)>(S.savedAt||0)){const moje=bezZmian()?null:czytaj(dopiski(S));if(adopt(czytaj(js))){spisane();n=1;if(moje)doloz(moje)}}
  if(zKarty()||n)hooks.adopted()}
if(typeof document==='object'&&typeof addEventListener==='function'){
  addEventListener('storage',e=>{if(e.key!=='fit.v1'&&e.key!=='fit.z')return;if(e.newValue)zInnej();else setTimeout(()=>{if(!wiped&&S.savedAt&&!['fit.v1','fit.z','fit.brakm'].some(lsGet)){koniec=1;location.reload()}},600)}); // w drugiej karcie „Usuń wszystkie dane”
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)zInnej()})}

/* Kopie sprzed aktualizacji: pierwszy start nowej wersji (hooks.prev = numer poprzedniej, '' gdy nieznany) odkłada zapis taki,
   jak go zostawiła poprzednia, w IndexedDB pod kluczem przed: trzy ostatnie [{ver, at, s}]. Przywraca się je w Ustawieniach → Dane. */
async function prevList(){try{const L=JSON.parse(await idbGet('przed')||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
export async function beforeUpdate(){if(!idb)return[];return(await prevList()).map(x=>{try{const o=JSON.parse(x.s);return o&&typeof o==='object'?{ver:x.ver,at:x.at,o}:null}catch(e){return null}}).filter(Boolean)}

/* „Usuń wszystkie dane”: localStorage (klucze fit.*), IndexedDB, a w aplikacji natywnej też pliki stanu i kopie dzienne */
export async function wipeAll(){
  wiped=znana=1;wKol=cala=0;ost='';zOst=null;spisane();clearTimeout(saveT);saveT=0;lastLen=0;lastCopy='';
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('fit.'))localStorage.removeItem(k)}}catch(e){}
  try{const d=idb||await idbOpen();await new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)})}catch(e){}
  if(FS){await chain.catch(()=>{});
    for(const path of['stan.json','stan.tmp.json','stan.prev.json','stan.duzy.json'])await fsq('deleteFile',{path,directory:LIB}).catch(()=>{});
    await fsq('rmdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{})}
}
