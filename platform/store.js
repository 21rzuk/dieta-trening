/* ---------- zapis danych ---------- opis: docs/zapis-danych.md
   Przeglądarka (PWA): stuknięcie zapisuje samą zmianę (dopiski, core/zapis.js) od razu w dwóch miejscach: localStorage (fit.z) i IndexedDB (z). Cały dziennik (fit.v1 i state) zapisuje się przy wyjściu z aplikacji.
   Safari oddaje localStorage na dysk dopiero po pół sekundy, a IndexedDB od razu, więc po nagłym końcu jedno bywa starsze od drugiego. Start bierze nowszą całość i nakłada na nią dopiski z obu miejsc.
   Gdy dziennik nie mieści się już w localStorage (5 MB na iPhonie), całość zostaje w IndexedDB, a klucz fit.brakm mówi następnemu startowi, że ma na nią poczekać.
   Dopóki nie wiadomo, co leży w telefonie (brak fit.v1, a IndexedDB jeszcze nie odpowiedziała), zapisują się same dopiski: całość przykryłaby dziennik, którego jeszcze nie widać.
   Aplikacja natywna (Capacitor z wtyczką Filesystem): dochodzi plik stan.json w katalogu Library (w kopii iPhone'a w iCloud) i kopia raz dziennie w Documents/Kopie. Do pliku nic nie trafia, zanim nie zostanie przeczytany. */
import {S,adopt,blank,odczyt,setS} from '../core/state.js?v=1.66.0';
import {polacz} from '../core/kopia.js?v=1.66.0';
import {today} from '../core/util.js?v=1.66.0';
import {bezZmian,dopiski,kiedy,naloz,roznice,spisane,zapis,zmiana,zmianaWszystkiego} from '../core/zapis.js?v=1.66.0';

export const store={ok:true,persisted:false,ls:true,file:false};
export const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, lsSet=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}};

let idb=null,saveT=0,wiped=0,hooks={warn(){},adopted(){}};
const idbOpen=()=>new Promise((res,rej)=>{try{const q=indexedDB.open('fit',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});
const idbGet=(d,...L)=>new Promise((res,rej)=>{const t=d.transaction('kv'),q=L.map(k=>t.objectStore('kv').get(k));t.oncomplete=()=>res(q.map(x=>x.result));t.onerror=t.onabort=()=>rej(t.error)});
const idbPut=w=>new Promise((res,rej)=>{const t=idb.transaction('kv','readwrite'),o=t.objectStore('kv');for(const k in w)o.put(w[k],k);t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)});
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const klopot=()=>{if(!store.ls&&!store.file){store.ok=false;hooks.warn()}};
function idbSave(json){if(idb)idbPut({state:json,z:'{"savedAt":'+kiedy(json)+'}'}).then(()=>{if(store.ls||wiped)return;lsDel('fit.v1');lsSet('fit.brakm','1');if(kiedy(json)===S.savedAt){spisane();zOst=null;lsDel('fit.z')}}).catch(klopot)} // stara całość i dopiski znikają dopiero, gdy nowa jest w IndexedDB. Puste z mówi, że całość zapisała wersja, która zna dopiski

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
let cala=0,znana=0,zOst=null,koniec=0; // cala: następny zapis ma być całością; znana: wiadomo, co już leży w telefonie; zOst: dopiski zapisane albo przeczytane przez tę kartę; koniec: druga karta usunęła dane, ta zaraz wczyta się od nowa
const czytaj=t=>{try{return JSON.parse(t)}catch(e){return null}};
const dopisz=()=>{const t=dopiski(S);if(idb)idbPut({z:t}).catch(klopot);if(!lsSet('fit.z',t))return false;zOst=t;return true};
function calosc(){cala=0;const t=zapis(S);if(store.ls=lsSet('fit.v1',t)){czas0=S.savedAt;spisane();zOst=null;lsDel('fit.z');if(lsGet('fit.brakm'))lsDel('fit.brakm')}idbSave(t);if(FS)plik();return store.ls}
const flush=()=>{clearTimeout(saveT);saveT=0;fileSave()},plik=()=>{clearTimeout(saveT);saveT=setTimeout(flush,300)};
const zKarty=()=>{const z=lsGet('fit.z');if(z===zOst)return 0;zOst=z;return z?doloz(czytaj(z)):0}; // dopiski, które zapisała druga karta: dochodzą do moich, zanim moje je przykryją
let wKol=0; // zapis czeka na koniec bieżącego stuknięcia: jedno stuknięcie to jeden zapis, choćby zmieniło trzy rzeczy. Kolejka mikrozadań rusza, zanim przeglądarka zrobi cokolwiek innego
function zrob(){if(!wKol||koniec)return;wKol=0;const obce=zKarty();
  if(cala&&!znana){zmianaWszystkiego(S,1);cala=0}
  let ok=!cala&&dopisz();if(ok){if(FS)plik()}else if(znana)ok=calosc();
  store.ok=ok||!!idb||store.file||!znana;if(!store.ok)hooks.warn();if(KOMP)sprawdz();if(obce)hooks.adopted()}
export function flushNow(){zrob();zInnej();if(znana&&!koniec&&(cala||!bezZmian()))calosc();if(saveT)flush();return chain} // przy wyjściu w tło i zamykaniu strony
const zTelefonu=()=>{const o=czytaj(lsGet('fit.v1'))||blank();naloz(o,czytaj(lsGet('fit.z')));return odczyt(o)}; // to, co wróciłoby po nagłym końcu w tej chwili
if(LOKAL)globalThis.zapisane=zTelefonu; // odczyt dla testów
function sprawdz(){if(wiped||!znana||!store.ls||lsGet('fit.brakm'))return;const r=roznice(zTelefonu(),S);if(r.length){calosc();setTimeout(()=>{throw Error('zapis bez put: '+r.join(', '))})}}
/* Godzina zapisu zawsze rośnie, także gdy ktoś cofnie zegar w telefonie. Wygrywa nowszy zapis, więc bez tego ostatni wpis znikał. */
let szczyt=0;const po=(...a)=>Math.max(Date.now(),Math.max(0,...a.map(x=>+x||0))+1);
const ruszone=()=>{S.savedAt=szczyt=po(szczyt,S.savedAt);if(!wKol){wKol=1;queueMicrotask(zrob)}};
/* Kto wie, co zmienił, mówi to: put('workouts',id), del('days',dzień), put('settings'), put('lista') dla całego rodzaju. Zapisuje się tylko to.
   persist() znaczy „zmieniło się coś jeszcze” i zapisuje całość, więc nie dla tego, co zdarza się przy każdym stuknięciu. */
export function persist(){cala=1;ruszone()}
export const put=(kind,id)=>{const ust=kind==='settings',x=ust||id==null?S[kind]:S[kind][id];if(ust)id=null;else if(id!=null)x.id=id;if(ust||id!=null)x.u=po(x.u,S.savedAt);zmiana(kind,id,0,!znana);ruszone()}; // ustawienia to jeden wpis, także w put('settings','main'). S.savedAt: dzień usunięty i zaczęty od nowa jest późniejszy od dawnego także po cofnięciu zegara
export const del=(kind,id)=>{delete S[kind][id];ruszone();zmiana(kind,id,S.savedAt,!znana)};

/* start: najpierw localStorage (od razu, bez czekania), potem IndexedDB i plik; nowszy zapis wygrywa */
let raw0=null,czas0=0,czasLs=0,z0=null; // całość z localStorage, taka, jak ją zostawiła poprzednia wersja; jej godzina; ostatnia godzina, którą localStorage pamięta; dopiski, które tam leżały
/* Dopiski, których w S jeszcze nie ma, wpis po wpisie. Te spod „?” ktoś wpisał, zanim było widać dziennik, więc łączą się z nim jak kopia z innego telefonu: jabłko dochodzi do śniadania. */
const doloz=z=>{if(!z)return 0;const k={...S},L=naloz(k,z,!znana);if(L.length)adopt(k);
  if(znana&&z['?']){const T=blank(),M=naloz(T,{savedAt:z.savedAt,'?':z['?']},1).filter(x=>!x[2]);if(M.length){const w=polacz(odczyt(T),S).stan;setS({...S,...w,savedAt:Math.max(S.savedAt||0,w.savedAt||0)});for(const[r,id]of M)L.push([r,id])}}
  for(const x of L)zmiana(...x);return L.length};
/* Całość zapisała wersja, która dopisków nie zna (starsza albo angielska), a ktoś wpisał w niej coś tego samego dnia. Jej dzień jest późniejszy, ale tamtych rzeczy nie widział, więc dochodzą do niego, zamiast z nim przegrać. */
const dolacz=z=>{const D=z&&z.days||{},K=Object.keys(D).filter(k=>S.days[k]&&S.days[k].u>D[k].u);if(!K.length)return 0;let n=0;const I=new Set(Object.values(S.days).flatMap(d=>d.items.map(i=>i.id)));
  for(const k of K){const x=D[k],a=S.days[k],b=(x.items||[]).filter(i=>!I.has(i.id));if(b.length||Object.keys(x).some(p=>!(p in a))){S.days[k]={...x,...a,items:[...b,...a.items]};put('days',k);n++}}
  return n};
export function loadLocal(){raw0=lsGet('fit.v1');const o=czytaj(raw0);if(adopt(o)){znana=1;czas0=S.savedAt||0}zOst=lsGet('fit.z');z0=czytaj(zOst);if(doloz(z0)&&raw0)raw0=zapis(S);czasLs=S.savedAt||0}
const newer=o=>o&&!wiped&&(o.savedAt||0)>(S.savedAt||0);
/* Co dała IndexedDB: całość (js) i dopiski (zb). Bierze nowszą całość i późniejsze dopiski: każde mają wszystko od całości, więc wcześniejsze mogłyby już tylko przywrócić coś usuniętego.
   Dopiski starsze od całości obok siebie: zapisała ją starsza wersja albo angielska, które ich nie znają, więc też dochodzą, a w tym samym dniu rzecz po rzeczy (dolacz). Na końcu to, co ktoś wpisał, zanim baza odpowiedziała (moje). */
function zBazy(js,zb,brakm){
  const t=js?kiedy(js):0,o=t>czas0?czytaj(js):null,z=czytaj(zb),tz=z&&z.savedAt||0,tl=z0&&z0.savedAt||0,moje=szczyt&&!bezZmian()?czytaj(dopiski(S)):null;let s=raw0,n=0;raw0=null;znana=1;
  if(o){setS(odczyt(o));spisane();s=js}
  if(o||tz>czasLs||tz<t&&tz>tl)n=doloz(z);
  if(o&&tl>=tz)n+=doloz(z0);
  if(moje&&(o||n))n+=doloz(moje);
  if(tz<t&&t>=czas0)n+=dolacz(tl>tz?z0:z);z0=null;
  if(o&&!brakm)calosc();else{if(!o&&S.savedAt&&t!==czas0)idbSave(zapis(S));if(!bezZmian())dopisz()} // oba miejsca mają to samo
  if(o||n){if(n)s=zapis(S);hooks.adopted()}
  return s} // dziennik do odłożenia przed aktualizacją
const zlacz=d=>{idb=d;d.onclose=()=>{idb=null;idbOpen().then(x=>{zlacz(x);if(znana&&!wiped)idbSave(zapis(S))}).catch(()=>{})}}; // iPhone potrafi zerwać połączenie, gdy Szlif leży w tle
export function startStore(h){hooks={...hooks,...h};
  if(FS){fileReady=fileLoad().then(o=>{if(newer(o)){adopt(o);calosc();hooks.adopted()}store.file=true}).catch(()=>{});
    fileReady.then(()=>{if(S.savedAt&&!wiped)fileSave()})} // plik dostaje to, co nowsze w localStorage
  const brakm=!!lsGet('fit.brakm'),zIdb=idbOpen().then(async d=>{let L=[];try{L=await idbGet(d,'state','z')}catch(e){if(brakm)return} // jest dziennik, ale nie dał się przeczytać: dalej same dopiski
    if(wiped)return;zlacz(d);const s=zBazy(L[0],L[1],brakm);
    if(hooks.prev!=null&&s)idbPut({przed:JSON.stringify([{ver:hooks.prev,at:Date.now(),s},...await prevList()].slice(0,3))}).catch(()=>{})}).catch(()=>{if(!brakm)znana=1});
  if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().then(p=>store.persisted=!!p).catch(()=>{});
  return brakm?Promise.race([zIdb,new Promise(k=>setTimeout(k,8000))]).then(()=>fileReady):fileReady} // brakm: dziennik jest tylko w IndexedDB, więc pierwszy ekran na nią czeka

/* Druga otwarta karta z tym samym dziennikiem (na Androidzie i komputerze ikona i przeglądarka mają wspólną pamięć). Karta bierze od niej nowsze rzeczy, gdy tylko się pojawią, i jeszcze raz przy powrocie na ekran i przy wyjściu. */
function zInnej(){if(wiped||wKol||koniec)return;const js=lsGet('fit.v1');let n=0;
  if(js&&kiedy(js)>(S.savedAt||0)){const moje=bezZmian()?null:czytaj(dopiski(S)),obca=zOst&&lsGet('fit.z')===zOst;if(adopt(czytaj(js))){spisane();n=1;if(moje){doloz(moje);if(obca)dolacz(moje)}}} // obca: kto zna dopiski, po zapisaniu całości je usuwa
  if(zKarty()||n)hooks.adopted()}
if(typeof document==='object'&&typeof addEventListener==='function'){
  addEventListener('storage',e=>{if(e.key!=='fit.v1'&&e.key!=='fit.z')return;if(e.newValue)zInnej();else setTimeout(()=>{if(!wiped&&S.savedAt&&!['fit.v1','fit.z','fit.brakm'].some(lsGet)){koniec=1;location.reload()}},600)}); // w drugiej karcie „Usuń wszystkie dane”
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)zInnej()})}

/* Kopie sprzed aktualizacji: pierwszy start nowej wersji (hooks.prev = numer poprzedniej, '' gdy nieznany) odkłada zapis taki,
   jak go zostawiła poprzednia, w IndexedDB pod kluczem przed: trzy ostatnie [{ver, at, s}]. Przywraca się je w Ustawieniach → Dane. */
async function prevList(){try{const L=JSON.parse((await idbGet(idb,'przed'))[0]||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
export async function beforeUpdate(){if(!idb)return[];return(await prevList()).map(x=>{try{const o=JSON.parse(x.s);return o&&typeof o==='object'?{ver:x.ver,at:x.at,o}:null}catch(e){return null}}).filter(Boolean)}

/* „Usuń wszystkie dane”: localStorage (klucze fit.*), IndexedDB, a w aplikacji natywnej też pliki stanu i kopie dzienne */
export async function wipeAll(){
  wiped=znana=1;wKol=cala=0;zOst=null;spisane();clearTimeout(saveT);saveT=0;lastLen=0;lastCopy='';
  try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith('fit.'))localStorage.removeItem(k)}}catch(e){}
  try{const d=idb||await idbOpen();await new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=()=>res();t.onerror=t.onabort=()=>rej(t.error)})}catch(e){}
  if(FS){await chain.catch(()=>{});
    for(const path of['stan.json','stan.tmp.json','stan.prev.json','stan.duzy.json'])await fsq('deleteFile',{path,directory:LIB}).catch(()=>{});
    await fsq('rmdir',{path:KOPIE,directory:DOC,recursive:true}).catch(()=>{})}
}
