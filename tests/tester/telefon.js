// Udawany telefon: otwiera aplikację z danymi wymyślonej osoby i zegarem, który stoi (zegar.js). Strony są używane ponownie, każda zaczyna od czystej pamięci.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),http=require('http'),{pathToFileURL}=require('url'),zegar=require('./zegar'),strona=require('./strona'),iphone=require('./iphone'),{iso}=require('./osoby');
const spij=ms=>new Promise(r=>setTimeout(r,ms)),TYP={html:'text/html',js:'text/javascript',mjs:'text/javascript',json:'application/json',css:'text/css',txt:'text/plain',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm',png:'image/png',jpg:'image/jpeg',webmanifest:'application/manifest+json'};
// własny serwer z plikami trzymanymi w pamięci: nie trzeba nic uruchamiać, a wersję wybiera się folderem
const serwer=folder=>new Promise(ok=>{const pam=new Map(),s=http.createServer((q,o)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(folder,path.normalize(u));let b=pam.get(f);
  if(!b)try{if(!f.startsWith(folder))throw 0;pam.set(f,b=fs.readFileSync(f))}catch(e){o.writeHead(404,{'content-type':'text/html'});return o.end('<!DOCTYPE html>nie ma takiego pliku')}o.writeHead(200,{'content-type':(TYP[f.split('.').pop()]||'application/octet-stream')+';charset=utf-8','content-length':b.length,'cache-control':'max-age=3600'});o.end(b)});s.listen(0,'127.0.0.1',()=>ok({url:`http://localhost:${s.address().port}/`,stop:()=>s.close()}))});

// Sieć widziana przez aplikację: promocje, baza online i makro ze zdjęcia oddają zawsze to samo, reszta świata nie odpowiada
const siec=promo=>{const f=window.fetch.bind(window),J=o=>new Response(JSON.stringify(o),{status:200,headers:{'content-type':'application/json'}});
  window.fetch=async(a,o)=>{const u=new URL(a&&a.url||a,location.href);if(u.pathname.endsWith('/promocje.json'))return J(promo);if(u.origin===location.origin||/^(data|blob):/.test(u.protocol))return f(a,o);if(/anthropic\.com$/.test(u.host))return J({id:'msg_1',type:'message',role:'assistant',model:'claude-opus-5-5',stop_reason:'end_turn',usage:{input_tokens:1500,output_tokens:300},content:[{type:'text',text:JSON.stringify({items:[{name:'Ryż z kurczakiem',grams:350,kcal:520,protein:38,fat:12,carbs:64},{name:'Surówka',grams:100,kcal:60,protein:1,fat:4,carbs:6}],note:'Najmniej pewny jest olej.'})}]});
    if(!/openfoodfacts/.test(u.host))throw new TypeError('Failed to fetch');    return J({status:1,count:1,products:[{code:'5900001',product_name:'Skyr naturalny',brands:'Piątnica',nutriments:{'energy-kcal_100g':64,proteins_100g:12,fat_100g:0,carbohydrates_100g:4.1}}]})}};
const promo=now=>{const D=n=>{const d=new Date(now);d.setDate(d.getDate()+n);return iso(d)};return{updated:D(0),sources:[{store:'Lidl',url:'https://www.lidl.pl/'}],items:[
  {s:'Biedronka',n:'Jaja M, 30 szt.',cat:'nabiał',pr:14.99,u:'opak.',g:1500,off:20,from:D(-1),to:D(2),m:[143,12.5,9.7,.7],k:['jaj']},{s:'Lidl',n:'Filet z piersi kurczaka',cat:'mięso',pr:12.99,u:'kg',g:1000,off:47,from:D(0),to:D(3),cond:'z Lidl Plus',m:[110,23,1.5,0],k:['piers z kurcz']}]}};

// Aparat włącza się od razu i widzi czarny ekran, a czytnik kodów niczego w nim nie znajduje; przy o.aparat===false telefon odmawia dostępu
const aparat=jest=>{if(!navigator.mediaDevices)return;navigator.mediaDevices.getUserMedia=async()=>{if(!jest)throw new DOMException('brak zgody','NotAllowedError');const c=document.createElement('canvas');c.width=1280;c.height=720;c.getContext('2d').fillRect(0,0,1280,720);return c.captureStream(0)};
  HTMLVideoElement.prototype.play=async()=>{};window.BarcodeDetector=class{static async getSupportedFormats(){return['ean_13','qr_code']}async detect(){return[]}}};

module.exports=async function telefon({url,folder,start='',tekst=0}){ // start: podkatalog z inną wersją językową („en/”); tekst: rozmiar z Ustawień iPhone'a › Większy tekst w px (17 to zwykły)
  const srv=url?{url,stop(){}}:await serwer(folder),URL0=srv.url+start,exe=[process.env.CHROME,'/usr/bin/google-chrome'].find(x=>x&&fs.existsSync(x)),wolne=new Map();
  const b=await chromium.launch({...(exe?{executablePath:exe}:{}),args:['--no-sandbox','--no-proxy-server','--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE '+new URL(URL0).hostname]}); // żadne zapytanie nie wychodzi poza ten komputer
  const APP=((await(await fetch(URL0)).text()).match(/src="(ui\/app[^"?]*\.js)/)||[])[1]||'ui/app.js',T={URL0,wersja:((await(await fetch(URL0+APP)).text()).match(/VER='([^']+)'/)||[])[1],otwarc:0,spij,en:start==='en/'}; // wersja angielska ma ui/app-en.js
  // angielska przy wczytaniu tłumaczy nazwy z naszych list, więc osoba dostaje dane przepisane tą samą funkcją: bez tego każde „Cofnij” wyglądałoby na zmianę nazw
  const jezyk=T.en&&!url?await import(pathToFileURL(path.join(folder,start,'core/jezyk.js')).href):{wJezyku:x=>x}
  // cały kod ekranów badanej wersji (główny plik i wszystko, co wczytuje): z niego wiadomo, jakie przyciski w ogóle istnieją i które tytuły arkuszy są stałe
  const kod=new Map(),wez=async u=>{const k=u.split('?')[0];if(kod.has(k))return;kod.set(k,'');const t=await(await fetch(u)).text();kod.set(k,t);await Promise.all([...t.matchAll(/(?:from|import\()\s*'(\.\.?\/[^']+\.js[^']*)'/g)].map(m=>wez(new URL(m[1],u).href)))};await wez(URL0+APP);T.kod=[...kod.values()].join('\n');
  const ui=[...kod].filter(([k])=>/\/ui\//.test(k)).map(x=>x[1]).join('\n'),posilki=((T.kod.match(/MEALS=\[([^\]]+)\]/)||[])[1]||'').match(/[^',]+/g)||[],napisy=[...ui.matchAll(/'([A-ZĄĆĘŁŃÓŚŹŻ][^'\\\n]{1,60})'/g)].map(m=>m[1]).filter(t=>!posilki.includes(t)),tytuly={cale:[...new Set(napisy.filter(t=>!/ $/.test(t)))],poczatki:[...new Set(napisy.filter(t=>/[^ ] $/.test(t)&&t.length>4))]};
  // o: osoba z osoby.js (ekran, tryb, stan, iphone, now: chwila, w której wszystko się dzieje, ls: inne wpisy w pamięci telefonu, safari: otwarte w przeglądarce, nie z ikony)
  async function nowy(o){const ctx=await b.newContext({viewport:{width:o.ekran[0],height:o.ekran[1]},deviceScaleFactor:1.5,colorScheme:o.tryb,hasTouch:true,isMobile:true,serviceWorkers:'block',acceptDownloads:true,locale:'pl-PL'});
    await ctx.addInitScript(zegar,o.now);await ctx.addInitScript(siec,promo(o.now));await ctx.addInitScript(aparat,o.aparat!==false);await ctx.addInitScript(t=>{window.__TYT=t},tytuly);await ctx.addInitScript(strona);if(o.safari)await ctx.addInitScript(()=>Object.defineProperty(Navigator.prototype,'standalone',{value:false,configurable:true}));if(o.iphone)await ctx.addInitScript(iphone,o.iphone);
    if(tekst)await ctx.addInitScript(px=>{const m=CSS.supports.bind(CSS),g=getComputedStyle.bind(window);CSS.supports=(...a)=>a[1]==='-apple-system-body'||m(...a);window.getComputedStyle=(e,p)=>e.id==='sysf'?{fontSize:px+'px'}:g(e,p)},tekst); // Chrome nie zna czcionki systemowej iPhone'a, a aplikacja właśnie ją mierzy
    const stan=typeof o.stan==='string'?o.stan:o.stan&&JSON.stringify({savedAt:o.now-6e4,...jezyk.wJezyku(structuredClone(o.stan))}); // tekst: zapis dokładnie taki, jaki jest (uszkodzony)
    await ctx.addInitScript(({stan,ls})=>{if(sessionStorage.__juz||location.pathname.endsWith('/pusta-strona'))return;sessionStorage.__juz=1;for(const k in ls)localStorage[k]=ls[k];if(stan)localStorage['fit.v1']=stan},{stan,ls:{...(o.nowa?{}:{'fit.zdr':'1','fit.ver':T.wersja,'fit.nowe':T.wersja}),...o.ls}});
    const p=await ctx.newPage();p.o=o;p.bledy=[];p.siec=0;p.on('request',()=>p.siec++);p.on('requestfinished',()=>p.siec--);p.on('requestfailed',()=>p.siec--);
    p.on('pageerror',e=>p.bledy.push(e.message.split('\n')[0]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|favicon|Failed to load resource|^INFO:/.test(m.text()))p.bledy.push(m.text().split('\n')[0])});
    p.on('dialog',d=>d.dismiss());p.on('filechooser',()=>p.plikow++);ctx.on('page',x=>{if(x!==p)x.close().catch(()=>{})});return p}
  // czeka, aż aplikacja stanie na ekranie, a sieć ucichnie
  T.jest=async p=>{for(let n=0,i=0;i<1500;i++){if(p.siec<=0&&await p.evaluate(()=>!!window.__T&&__T.jest()).catch(()=>false)){if(++n>1)break}else n=0;await spij(5)}await T.krok(p,60)};
  T.otworz=async o=>{const L=wolne.get(o)||[];let p=L.pop();if(p){await p.goto(URL0+'pusta-strona');await p.evaluate(()=>new Promise((ok,zle)=>{localStorage.clear();sessionStorage.clear();const q=indexedDB.deleteDatabase('fit');q.onsuccess=ok;q.onerror=zle})); // najpierw wychodzimy z aplikacji: zamykana dopisuje jeszcze swój stan
      const v=p.viewportSize();if(v.width!==o.ekran[0]||v.height!==o.ekran[1])await p.setViewportSize({width:o.ekran[0],height:o.ekran[1]})}else p=await nowy(o);
    T.otwarc++;p.siec=p.plikow=0;p.bledy.length=0;await p.goto(URL0+(o.sciezka||''));await T.jest(p);return p};
  T.zamknij=async p=>{if(p.isClosed())return;wolne.has(p.o)?wolne.get(p.o).push(p):wolne.set(p.o,[p])};
  T.odNowa=async p=>{await p.reload();await T.jest(p)}; // zamknięcie aplikacji i ponowne otwarcie, z tą samą pamięcią
  T.wroc=async p=>{await p.goto(URL0);await T.jest(p)};
  // czas aplikacji idzie o ms do przodu; to, co naprawdę trwa (plik z internetu, czytanie zdjęcia), dostaje tyle czasu, ile potrzebuje
  T.krok=async(p,ms=640)=>{for(let i=0;i<1200;i++){const kreci=await p.evaluate(async ms=>{await __Z.idz(ms);return __T.kreci()},ms);if(!kreci&&p.siec<=0)return;ms=20;await spij(kreci?50:5)}};
  T.czytaj=async p=>JSON.parse(await p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return localStorage['fit.v1']||'{}'})); // pagehide każe aplikacji od razu dopisać to, co czeka na zapis (suwaki), jak przy schowaniu jej do tła
  // prawdziwy dotyk w punkcie
  T.dotknij=async(p,x,y,ms=90)=>{const n=await p.evaluate(()=>[__T.klik,__T.dotyk]);await p.touchscreen.tap(x,y);await p.evaluate(n=>__T.poDotyku(n),n).catch(()=>{});await T.krok(p,ms)};
  T.stop=async()=>{await b.close();srv.stop()};return T};
