// Udawany telefon: otwiera aplikację z danymi wymyślonej osoby i zegarem, który stoi (zegar.js). Strony są używane ponownie, każda zaczyna od czystej pamięci.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),http=require('http'),{pathToFileURL}=require('url'),zegar=require('./zegar'),strona=require('./strona'),iphone=require('./iphone'),wpisy=require('./wpisy'),{iso}=require('./osoby');
// Aplikacja otwarta z ikony sięga pod zegar i wyspę na górze i pod kreskę na dole [px]. Chrome tych wcięć nie ma, więc ekran jest w nim wyższy, niż na telefonie
const WCIECIA=(w,h)=>h>=850?[59,34]:h>=844?[47,34]:h>=800?[50,34]:[20,0];
const UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'; // część przycisków (dzwonek minutnika) jest tylko na iPhonie
const spij=ms=>new Promise(r=>setTimeout(r,ms)),TYP={html:'text/html',js:'text/javascript',mjs:'text/javascript',json:'application/json',css:'text/css',txt:'text/plain',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json'};
// własny serwer z plikami trzymanymi w pamięci: nie trzeba nic uruchamiać, a wersję wybiera się folderem
// mala: z dużej bazy produktów zostaje co dwudziesty wiersz. Wczytanie całej trwa trzy razy dłużej niż otwarcie aplikacji, a przy zwiedzaniu ekranów jest obojętne, ile rzeczy jest na liście
const obetnij=b=>Buffer.from(b.toString('utf8').split('\n').filter((l,i)=>i<200||i%20===0||l.startsWith('5900951311505')).join('\n'));
// stara: telefon z nagłówkiem x-stara dostaje pliki starszej wersji, dopóki aplikacja się nie zaktualizuje (T.nowaWersja)
const serwer=(folder,mala,stara)=>new Promise(ok=>{const pam=new Map(),s=http.createServer((q,o)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const kat=q.headers['x-stara']?stara:folder,f=path.join(kat,path.normalize(u));let b=pam.get(f);
  if(!b)try{if(!f.startsWith(kat))throw 0;b=fs.readFileSync(f);pam.set(f,b=mala&&f.endsWith('/produkty.txt')?obetnij(b):b)}catch(e){o.writeHead(404,{'content-type':'text/html'});return o.end('<!DOCTYPE html>nie ma takiego pliku')}o.writeHead(200,{'content-type':(TYP[f.split('.').pop()]||'application/octet-stream')+';charset=utf-8','content-length':b.length,'cache-control':stara?'no-store':'max-age=3600'});o.end(b)});s.listen(0,'127.0.0.1',()=>ok({url:`http://localhost:${s.address().port}/`,stop:()=>s.close()}))});

// Sieć widziana przez aplikację: baza online oddaje zawsze to samo, reszta świata nie odpowiada; o.siec===false: nie odpowiada nikt
const siec=jest=>{const f=window.fetch.bind(window),J=o=>new Response(JSON.stringify(o),{status:200,headers:{'content-type':'application/json'}});
  window.fetch=async(a,o)=>{const u=new URL(a&&a.url||a,location.href);if(u.origin===location.origin||/^(data|blob):/.test(u.protocol))return f(a,o);
    if(!jest||!/openfoodfacts/.test(u.host))throw new TypeError('Failed to fetch');    return J({status:1,count:1,products:[{code:'5900001',product_name:'Skyr naturalny',brands:'Piątnica',nutriments:{'energy-kcal_100g':64,proteins_100g:12,fat_100g:0,carbohydrates_100g:4.1}}]})}};

// Aparat włącza się od razu i widzi czarny ekran, a czytnik kodów niczego w nim nie znajduje; przy o.aparat===false telefon odmawia dostępu
const aparat=jest=>{if(!navigator.mediaDevices)return;navigator.mediaDevices.getUserMedia=async()=>{if(!jest)throw new DOMException('brak zgody','NotAllowedError');const c=document.createElement('canvas');c.width=1280;c.height=720;c.getContext('2d').fillRect(0,0,1280,720);return c.captureStream(0)};
  HTMLVideoElement.prototype.play=async()=>{};window.BarcodeDetector=class{static async getSupportedFormats(){return['ean_13','qr_code']}async detect(){return[]}}};

// Schowek: przycisk „Wklej…” dostaje to, co ktoś by dla niego skopiował (wpisy.js, schowek), każdy inny pusty tekst. o.schowek: {przycisk: inny tekst} albo false, gdy telefon nie pozwala wkleić
const schowek=T=>{let a='';addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a]');a=b?b.dataset.a:''},true);
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async()=>{},readText:async()=>{if(T===false)throw new DOMException('brak zgody','NotAllowedError');return T[a]||''}}})};

module.exports=async function telefon({url,folder,stara='',start='',tekst=0,mala=0}){ // start: podkatalog z inną wersją językową („en/”); tekst: rozmiar z Ustawień iPhone'a › Większy tekst w px (17 to zwykły)
  const srv=url?{url,stop(){}}:await serwer(folder,mala,stara),URL0=srv.url+start,exe=[process.env.CHROME,'/usr/bin/google-chrome'].find(x=>x&&fs.existsSync(x)),wolne=new Map();
  const b=await chromium.launch({...(exe?{executablePath:exe}:{}),args:['--no-sandbox','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE '+new URL(URL0).hostname]}); // żadne zapytanie nie wychodzi poza ten komputer
  const APP=((await(await fetch(URL0)).text()).match(/src="(ui\/app[^"?]*\.js)/)||[])[1]||'ui/app.js',T={URL0,wersja:((await(await fetch(URL0+APP)).text()).match(/VER='([^']+)'/)||[])[1],otwarc:0,spij,en:start==='en/'},zStara=stara?{headers:{'x-stara':'1'}}:{};if(stara)T.stara=((await(await fetch(URL0+APP,zStara)).text()).match(/VER='([^']+)'/)||[])[1]; // wersja angielska ma ui/app-en.js
  // angielska przy wczytaniu tłumaczy nazwy z naszych list, więc osoba dostaje dane przepisane tą samą funkcją: bez tego każde „Cofnij” wyglądałoby na zmianę nazw
  const jezyk=T.en&&!url?await import(pathToFileURL(path.join(folder,start,'core/jezyk.js')).href):{wJezyku:x=>x}
  // cały kod ekranów badanej wersji (główny plik i wszystko, co wczytuje): z niego wiadomo, jakie przyciski w ogóle istnieją i które tytuły arkuszy są stałe
  const kod=new Map(),wez=async u=>{const k=u.split('?')[0];if(kod.has(k))return;kod.set(k,'');const t=await(await fetch(u)).text();kod.set(k,t);await Promise.all([...t.matchAll(/(?:from|import\()\s*'(\.\.?\/[^']+\.js[^']*)'/g)].map(m=>wez(new URL(m[1],u).href)))};await wez(URL0+APP);T.kod=[...kod.values()].join('\n');
  const ui=[...kod].filter(([k])=>/\/ui\//.test(k)).map(x=>x[1]).join('\n'),posilki=((T.kod.match(/MEALS=\[([^\]]+)\]/)||[])[1]||'').match(/[^',]+/g)||[],napisy=[...ui.matchAll(/'([A-ZĄĆĘŁŃÓŚŹŻ][^'\\\n]{1,60})'/g)].map(m=>m[1]).filter(t=>!posilki.includes(t)),tytuly={cale:[...new Set(napisy.filter(t=>!/ $/.test(t)))],poczatki:[...new Set(napisy.filter(t=>/[^ ] $/.test(t)&&t.length>4))]};
  // o: osoba z osoby.js (ekran, tryb, stan, iphone, now: chwila, w której wszystko się dzieje, ls: inne wpisy w pamięci telefonu, safari: otwarte w przeglądarce, nie z ikony)
  async function nowy(o){const ctx=await b.newContext({viewport:{width:o.ekran[0],height:o.ekran[1]},deviceScaleFactor:1.5,colorScheme:o.tryb,hasTouch:true,isMobile:true,serviceWorkers:'block',acceptDownloads:true,locale:'pl-PL',userAgent:UA,...(T.stara?{extraHTTPHeaders:zStara.headers}:{})}),W=T.stara||T.wersja;
    await ctx.addInitScript(zegar,o.now);await ctx.addInitScript(siec,o.siec!==false);await ctx.addInitScript(aparat,o.aparat!==false);await ctx.addInitScript(schowek,o.schowek===false?false:{...wpisy.schowek(o.now),...o.schowek});await ctx.addInitScript(t=>{window.__TYT=t},tytuly);await ctx.addInitScript(strona);if(o.safari)await ctx.addInitScript(()=>Object.defineProperty(Navigator.prototype,'standalone',{value:false,configurable:true}));if(o.iphone)await ctx.addInitScript(iphone,o.iphone);
    if(tekst)await ctx.addInitScript(px=>{const m=CSS.supports.bind(CSS),g=getComputedStyle.bind(window);CSS.supports=(...a)=>a[1]==='-apple-system-body'||m(...a);window.getComputedStyle=(e,p)=>e.id==='sysf'?{fontSize:px+'px'}:g(e,p)},tekst); // Chrome nie zna czcionki systemowej iPhone'a, a aplikacja właśnie ją mierzy
    const stan=typeof o.stan==='string'?o.stan:o.stan&&JSON.stringify({savedAt:o.now-6e4,...jezyk.wJezyku(structuredClone(o.stan))}); // tekst: zapis dokładnie taki, jaki jest (uszkodzony)
    await ctx.addInitScript(({stan,ls})=>{if(sessionStorage.__juz)return;localStorage.clear();indexedDB.deleteDatabase('fit');sessionStorage.__juz=1;for(const k in ls)localStorage[k]=ls[k];if(stan)localStorage['fit.v1']=stan},{stan,ls:{...(o.nowa?{}:{'fit.zdr':'1','fit.ver':W,'fit.nowe':W}),...o.ls}});
    const p=await ctx.newPage();p.o=o;p.bledy=[];p.wToku=new Set();p.on('request',r=>{if(r.isNavigationRequest()&&r.frame()===p.mainFrame())p.wToku.clear();p.wToku.add(r)});for(const z of['requestfinished','requestfailed'])p.on(z,r=>p.wToku.delete(r)); // przerwane przeładowaniem nie zawsze dostają swój koniec
    p.on('pageerror',e=>p.bledy.push(e.message.split('\n')[0]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|favicon|Failed to load resource|^INFO:/.test(m.text()))p.bledy.push(m.text().split('\n')[0])});
    p.on('dialog',d=>d.dismiss());p.on('filechooser',()=>p.plikow++);ctx.on('page',x=>{if(x!==p)x.close().catch(()=>{})});return p}
  // wcięcia ustawia się po każdym wczytaniu strony i po każdej zmianie rozmiaru; w Safari ekran kończy się na paskach przeglądarki
  T.wciecia=async p=>{const v=p.viewportSize(),[g,d]=p.o.safari?[0,0]:WCIECIA(v.width,v.height);p.cdp=p.cdp||await p.context().newCDPSession(p);await p.cdp.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:g,topMax:g,bottom:d,bottomMax:d}});await p.evaluate(g=>{if(window.__T)__T.zegar=g},g).catch(()=>{})};
  T.rozmiar=async(p,width,height)=>{await p.setViewportSize({width,height});await T.wciecia(p)};
  // czeka, aż aplikacja stanie na ekranie, a sieć ucichnie
  T.jest=async p=>{await T.wciecia(p);for(let n=0,i=0;i<1500;i++){if(!p.wToku.size&&await p.evaluate(()=>!!window.__T&&__T.jest()).catch(()=>false)){if(++n>1)break}else n=0;await spij(5)}await T.krok(p,60)};
  T.otworz=async o=>{const L=wolne.get(o)||[];let p=L.pop();if(p){await p.evaluate(()=>sessionStorage.clear()); // następne wczytanie zaczyna od czystej pamięci (skrypt wyżej). Zamykana aplikacja dopisuje jeszcze swój stan, dlatego czyści dopiero nowa strona
      const v=p.viewportSize();if(v.width!==o.ekran[0]||v.height!==o.ekran[1])await p.setViewportSize({width:o.ekran[0],height:o.ekran[1]});if((o.sciezka||'').includes('#'))await p.goto('about:blank')}else p=await nowy(o); // ten sam adres z # przeglądarka uznaje za przewinięcie strony i nie otwiera aplikacji od nowa
    T.otwarc++;p.wToku.clear();p.plikow=0;p.bledy.length=0;await p.goto(URL0+(o.sciezka||''));await T.jest(p);return p};
  T.zamknij=async p=>{if(p.isClosed())return;wolne.has(p.o)?wolne.get(p.o).push(p):wolne.set(p.o,[p])};
  T.odNowa=async p=>{await p.reload();await T.jest(p)}; // zamknięcie aplikacji i ponowne otwarcie, z tą samą pamięcią
  T.nowaWersja=async p=>{await p.context().setExtraHTTPHeaders({});await T.odNowa(p)}; // aktualizacja: te same wpisy, następne otwarcie już z plikami nowej wersji
  T.wroc=async p=>{await p.goto(URL0);await T.jest(p)};
  // czas aplikacji idzie o ms do przodu; to, co naprawdę trwa (plik z internetu, czytanie zdjęcia), dostaje tyle czasu, ile potrzebuje
  // coś się wczytywało: ekran stoi potem jeszcze 0,4 s. Bez tego palec trafiał w arkusz 20 ms po otwarciu, a aplikacja takiego stuknięcia celowo nie bierze (człowiek nie mógł jeszcze zobaczyć przycisku)
  T.krok=async(p,ms=640)=>{const od=Date.now();for(let i=0;i<1200;i++){const kreci=await p.evaluate(async ms=>{await __Z.idz(ms);return __T.kreci()},ms);if(!kreci&&!p.wToku.size){if(!i||ms===400)return;ms=400;continue}if(!kreci&&Date.now()-od>1e4){console.log(`${p.o.id}: bez odpowiedzi od 10 s, idę dalej: ${[...p.wToku].map(r=>r.url()).join(', ').slice(0,300)}`);p.wToku.clear();return}ms=20;await spij(kreci?50:5)}};
  T.czytaj=async p=>JSON.parse(await p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return localStorage['fit.v1']||'{}'})); // pagehide każe aplikacji od razu dopisać to, co czeka na zapis (suwaki), jak przy schowaniu jej do tła
  // prawdziwy dotyk w punkcie
  // rowno: czas idzie dokładnie o ms, także gdy coś się jeszcze wczytuje. Bez tego drugie szybkie stuknięcie wypadało po 400 ms zamiast po 120, a tak wolne ma już prawo wybrać coś nowego
  T.dotknij=async(p,x,y,ms=90,rowno)=>{const n=await p.evaluate(()=>[__T.klik,__T.dotyk]);await p.touchscreen.tap(x,y);await p.evaluate(n=>__T.poDotyku(n),n).catch(()=>{});if(rowno)await p.evaluate(ms=>__Z.idz(ms),ms);else await T.krok(p,ms)};
  let koniec=false;T.stop=async()=>{koniec=true;await b.close();srv.stop()};b.on('disconnected',()=>{if(koniec)return;console.log('Przeglądarka zamknęła się w trakcie, wynik jest niepełny.');process.exit(1)});return T};
