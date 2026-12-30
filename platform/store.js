/* ---------- zapis danych ----------
   Przeglądarka (PWA): localStorage od razu przy każdej zmianie, IndexedDB jako zapas 300 ms później (jak do 1.14.0).
   Przy starcie wygrywa nowszy zapis (savedAt), więc utrata jednej kopii nie kasuje danych.
   Tekst do zapisu składa core/zapis.js: po roku wpisów zmienia się w nim tylko to, co ruszone.
   Gdy dziennik nie mieści się już w localStorage (5 MB na iPhonie), zostaje w IndexedDB, stara kopia znika, a klucz fit.brakm mówi następnemu startowi, że ma poczekać na IndexedDB.
   Inaczej stuknięcie tuż po otwarciu nadpisałoby dziennik starą kopią.
   Aplikacja natywna (Capacitor z wtyczką Filesystem): dochodzi plik stan.json w katalogu Library.
   Zapis idzie do stan.tmp.json, poprzedni stan.json zostaje jako stan.prev.json, potem tmp zostaje stan.json,
   więc przerwany zapis nie psuje danych (przy starcie wygrywa najnowszy poprawny z trzech plików).
   Gdy nowy stan jest dużo mniejszy od zapisanego (poniżej połowy, a stary ma ponad 20 KB), stary plik zostaje jako stan.duzy.json.
   Raz dziennie kopia w Documents/Kopie (widoczna w aplikacji Pliki po włączeniu UIFileSharingEnabled), zostaje 14 ostatnich.
   Do pliku nic nie trafia, zanim nie zostanie przeczytany, żeby starszy stan nie nadpisał nowszego.
   Library trafia do kopii iPhone'a w iCloud; bez kopii byłby katalog 'LIBRARY_NO_CLOUD' (decyzja przed wydaniem). */
import {S,adopt,setS} from '../core/state.js?v=1.61.3';
import {polacz} from '../core/kopia.js?v=1.61.3';
import {today} from '../core/util.js?v=1.61.3';
import {niezgodne,przygotuj,zapis,zmien} from '../core/zapis.js?v=1.61.3';

export const store={ok:true,persisted:false,ls:true,file:false};
export const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};

let idb=null,saveT=0,wiped=0,hooks={warn(){},adopted(){}};
const idbOpen=()=>new Promise((res,rej)=>{try{const q=indexedDB.open('fit',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});
const idbGet=k=>new Promise((res,rej)=>{const q=idb.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
const idbPut=(k,v)=>new Promise((res,rej)=>{const t=idb.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)});
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
function idbSave(json){if(idb)idbPut('state',json).then(()=>{if(!store.ls&&!wiped){lsDel('fit.v1');lsSet('fit.brakm','1')}}).catch(()=>{if(!store.ls&&!store.file){store.ok=false;hooks.warn()}})} // stara kopia znika dopiero, gdy nowa jest w IndexedDB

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
const KOMP=typeof location==='object'&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&!globalThis.POMIAR; // testy na komputerze sprawdzają każdy zapis; POMIAR: test szybkości, bez tego dodatku
let ost='',brudny=0; // ost: tekst ostatniego zapisu; brudny: coś zapisano od ostatniego porównania z prawdą
const doLs=()=>{store.ls=lsSet('fit.v1',ost=zapis(S));if(store.ls&&lsGet('fit.brakm'))lsDel('fit.brakm');return store.ls};
function sprawdz(){if(!brudny||wiped)return;brudny=0;const z=niezgodne(S);if(!z.length)return;doLs();if(KOMP)setTimeout(()=>{throw Error('zapis bez put: '+z.join(', '))})}
function flush(){clearTimeout(saveT);saveT=0;if(KOMP)sprawdz();idbSave(ost);fileSave()}
let wKol=0; // zapis czeka na koniec bieżącego stuknięcia: jedno stuknięcie to jeden zapis, choćby zmieniło trzy rzeczy. Kolejka mikrozadań rusza, zanim przeglądarka zrobi cokolwiek innego
function zrob(){if(!wKol)return;wKol=0;
  clearTimeout(saveT);saveT=setTimeout(flush,doLs()?300:0);
  store.ok=store.ls||!!idb||store.file;if(!store.ok)hooks.warn()}
export function flushNow(){zrob();sprawdz();if(saveT)flush();return chain} // przy wyjściu w tło i zamykaniu strony
/* Godzina zapisu zawsze rośnie, także gdy ktoś cofnie zegar w telefonie. Wygrywa nowszy zapis, więc bez tego po nagłym zamknięciu albo w drugiej karcie
   wracał stan sprzed cofnięcia, a ostatni wpis znikał. */
let szczyt=0;const po=(...a)=>Math.max(Date.now(),Math.max(0,...a.map(x=>+x||0))+1);
export function persist(){S.savedAt=szczyt=po(szczyt,S.savedAt);brudny=1;if(!wKol){wKol=1;queueMicrotask(zrob)}}
export const put=(kind,id)=>{if(kind==='settings')S.settings.u=po(S.settings.u);else{const x=S[kind][id];x.u=po(x.u);x.id=id;zmien(kind,x)}persist()};
export const del=(kind,id)=>{delete S[kind][id];persist()};

/* start: najpierw localStorage (od razu, bez czekania), potem IndexedDB i plik; nowszy zapis wygrywa */
let raw0=null; // zapis taki, jak go zostawiła poprzednia wersja
export function loadLocal(){raw0=lsGet('fit.v1');try{adopt(JSON.parse(raw0||'null'))}catch(e){}}
const kiedy=js=>+((/^"savedAt":(\d+)/.exec(js.slice(Math.max(0,js.lastIndexOf('"savedAt":'))))||[])[1]||0); // godzina zapisu bez czytania całości
const grzej=()=>{if(!wiped&&przygotuj(S))setTimeout(grzej,40)};
const newer=o=>o&&!wiped&&(o.savedAt||0)>(S.savedAt||0);
export function startStore(h){hooks={...hooks,...h};
  if(FS){fileReady=fileLoad().then(o=>{if(newer(o)){adopt(o);doLs();hooks.adopted()}store.file=true}).catch(()=>{});
    fileReady.then(()=>{if(S.savedAt&&!wiped)fileSave()})} // plik dostaje to, co nowsze w localStorage
  const brakm=!!lsGet('fit.brakm'),zIdb=idbOpen().then(async d=>{idb=d;let js=null,o=null,ten=0;try{js=await idbGet('state');ten=js&&S.savedAt&&kiedy(js)===S.savedAt;o=ten?null:JSON.parse(js||'null')}catch(e){} // ten: IndexedDB ma ten sam zapis, więc nie ma czego czytać ani pisać
    const nw=newer(o),s=nw?js:raw0;raw0=null;
    if(nw){adopt(o);doLs();hooks.adopted();fileSave()}
    else if(brakm&&o&&!wiped&&S.savedAt){setS(polacz(S,o).stan);persist();hooks.adopted()} // dziennik był tylko w IndexedDB, a ktoś zdążył coś wpisać, zanim się wczytała: jedno i drugie zostaje
    else if(S.savedAt&&!ten)idbSave(ost=zapis(S));
    if(hooks.prev!=null&&s)idbPut('przed',JSON.stringify([{ver:hooks.prev,at:Date.now(),s},...await prevList()].slice(0,3))).catch(()=>{})}).catch(()=>{});
  setTimeout(grzej,900);
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(p=>store.persisted=!!p).catch(()=>{});
  return brakm?Promise.race([zIdb,new Promise(k=>setTimeout(k,8000))]).then(()=>fileReady):fileReady} // brakm: dziennik jest tylko w IndexedDB, więc pierwszy ekran na nią czeka

/* Druga otwarta karta z tym samym dziennikiem (na Androidzie i komputerze ikona i przeglądarka mają wspólną pamięć). Każda trzyma cały stan u siebie, więc bez tego
   stuknięcie w starszej karcie nadpisałoby to, co wpisała nowsza. Karta bierze nowszy zapis, gdy tylko się pojawi, i jeszcze raz przy powrocie na ekran. */
function zInnej(){if(wiped||wKol)return;const js=lsGet('fit.v1');if(!js||kiedy(js)<=(S.savedAt||0))return;try{if(adopt(JSON.parse(js))){ost=js;hooks.adopted()}}catch(e){}}
if(typeof document==='object'&&typeof addEventListener==='function'){
  addEventListener('storage',e=>{if(e.key!=='fit.v1')return;if(e.newValue)zInnej();else setTimeout(()=>{if(!wiped&&S.savedAt&&!lsGet('fit.v1')&&!lsGet('fit.brakm'))location.reload()},600)}); // w drugiej karcie „Usuń wszystkie dane”
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)zInnej()})}

/* Kopie sprzed aktualizacji: pierwszy start nowej wersji (hooks.prev = numer poprzedniej, '' gdy nieznany) odkłada zapis taki,
   jak go zostawiła poprzednia, w IndexedDB pod kluczem przed: trzy ostatnie [{ver, at, s}]. Przywraca się je w Ustawieniach → Dane. */
async function prevList(){try{const L=JSON.parse(await idbGet('przed')||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
export async function beforeUpdate(){if(!idb)return[];return(await prevList()).map(x=>{try{const o=JSON.parse(x.s);return o&&typeof o==='object'?{ver:x.ver,at:x.at,o}:null}catch(e){return null}}).filter(Boolean)}

/* „Usuń wszystkie dane”: localStorage (klucze fit.*), IndexedDB, a w aplikacji natywnej też pliki stanu i kopie dzienne */
export async function wipeAll(){
  wiped=1;wKol=0;clearTimeout(saveT);saveT=0;lastLen=0;lastCopy='';
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('fit.'))localStorage.removeItem(k)}}catch(e){}
  try{const d=idb||await idbOpen();await new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)})}catch(e){}
  if(FS){await chain.catch(()=>{});
    for(const path of['stan.json','stan.tmp.json','stan.prev.json','stan.duzy.json'])await fsq('deleteFile',{path,directory:LIB}).catch(()=>{});
    await fsq('rmdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{})}
}
