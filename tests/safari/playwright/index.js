// Testy proszą Playwrighta o Chrome, a dostają WebKit, silnik Safari. NODE_PATH pokazuje na tests/safari, prawdziwy Playwright leży w PW_PRAWDZIWY (tests/safari/bieg.js).
// WebKit nie ma narzędzi Chrome'a (CDP), którymi testy prowadzą palec i ustawiają wcięcia ekranu, więc robi to strona: udawany dotyk to prawdziwe zdarzenia touch i pointer, ale o przewijaniu decyduje ten plik, nie Safari.
const prawdziwy=require(process.env.PW_PRAWDZIWY),silnik=prawdziwy[process.env.SILNIK||'webkit'],WOLNO=new Set(['geolocation','notifications','clipboard-read']);

const palec=([typ,x,y,id,kiedy])=>{const g=window.__pocz?kiedy-__pocz:0,godz=e=>g>0?Object.defineProperty(e,'timeStamp',{value:g}):e,S=window.__palec=window.__palec||{nr:1},q=typ==='touchStart'||typ==='touchMove'?{x,y}:S.ost;
  // WebKit na Linuksie nie da się poprosić o obiekt Touch, więc zdarzenie jest zwykłe, a dotknięcia są zwykłymi obiektami z tymi samymi polami
  const T=()=>({identifier:S.id,target:S.cel,clientX:q.x,clientY:q.y,pageX:q.x+scrollX,pageY:q.y+scrollY,screenX:q.x,screenY:q.y,radiusX:5,radiusY:5,force:1});
  const dot=(n,sa,da)=>{const t=T(),e=new UIEvent(n,{bubbles:true,cancelable:da,composed:true,view:window}),p=v=>({value:v});Object.defineProperties(e,{touches:p(sa?[t]:[]),targetTouches:p(sa?[t]:[]),changedTouches:p([t])});S.cel.dispatchEvent(godz(e));return e.defaultPrevented};
  const wsk=n=>(S.lap||S.cel).dispatchEvent(godz(new PointerEvent(n,{bubbles:true,cancelable:true,composed:true,view:window,pointerId:S.nr,pointerType:'touch',isPrimary:true,clientX:q.x,clientY:q.y,button:n==='pointermove'?-1:0,buttons:n==='pointerup'||n==='pointercancel'?0:1})));
  // najbliższe miejsce, które przewija się w tę stronę, i czy touch-action pozwala
  const przewija=os=>{for(let e=S.cel;e&&e.nodeType===1;e=e.parentElement||(e.getRootNode().host)){const c=getComputedStyle(e),ta=c.touchAction||'auto';if(ta==='none'||ta==='pinch-zoom'||(os==='y'?/pan-(x|left|right)/.test(ta)&&!/pan-(y|up|down)/.test(ta):/pan-(y|up|down)/.test(ta)&&!/pan-(x|left|right)/.test(ta)))return null;
      const o=os==='y'?c.overflowY:c.overflowX;if(e!==document.body&&/auto|scroll/.test(o)&&(os==='y'?e.scrollHeight>e.clientHeight+1:e.scrollWidth>e.clientWidth+1))return e}return/hidden|clip/.test(getComputedStyle(document.documentElement)[os==='y'?'overflowY':'overflowX'])?null:document.scrollingElement};
  if(typ==='touchStart'){S.cel=document.elementFromPoint(x,y)||document.documentElement;S.p0=S.ost=q;S.id=id||0;S.nr++;S.lap=null;S.scr=null;S.ruch=S.wybrane=0;
    if(!Element.prototype.__lap){Element.prototype.__lap=Element.prototype.setPointerCapture;Element.prototype.setPointerCapture=function(n){if(n===S.nr)S.lap=this;else this.__lap(n)}}
    wsk('pointerdown');S.stop=dot('touchstart',1,true);return}
  if(!S.cel)return;
  if(typ==='touchMove'){const dx=x-S.p0.x,dy=y-S.p0.y,ox=S.ost.x-x,oy=S.ost.y-y;S.ost=q;if(S.scr){dot('touchmove',1,false);S.scr.scrollBy({left:S.os==='x'?ox:0,top:S.os==='y'?oy:0,behavior:'instant'});return}
    wsk('pointermove');const nie=dot('touchmove',1,true);if(nie)S.stop=1;if(Math.hypot(dx,dy)>10){S.ruch=1;if(!S.stop&&!S.wybrane){S.os=Math.abs(dx)>Math.abs(dy)?'x':'y';const s=przewija(S.os);if(s){S.scr=s;wsk('pointercancel')}else S.wybrane=1}}return}
  const cel=S.cel,koniec=()=>{S.cel=null};
  if(typ==='touchCancel'){if(!S.scr)wsk('pointercancel');dot('touchcancel',0,false);return koniec()}
  if(!S.scr)wsk('pointerup');const nie=dot('touchend',0,!S.scr);
  if(!S.scr&&!S.stop&&!nie&&!S.ruch&&cel.isConnected){const m=n=>cel.dispatchEvent(new MouseEvent(n,{bubbles:true,cancelable:true,composed:true,view:window,detail:1,clientX:q.x,clientY:q.y,button:0,buttons:n==='mousedown'?1:0}));m('mousemove');
    if(m('mousedown')){const f=cel.closest('input,select,textarea,button,[tabindex],a[href]');if(f&&f.matches('select,textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button])'))f.focus();else if(document.activeElement&&document.activeElement!==document.body&&!f)document.activeElement.blur()}m('mouseup');m('click')}
  koniec()};
const wciecia=i=>{const s=document.documentElement.style;for(const[k,v]of[['--st',i.top],['--sb',i.bottom]])s.setProperty(k,v+'px')};
const przewin=o=>{let e=document.elementFromPoint(o.x,o.y);while(e&&!(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;(e||document.scrollingElement).scrollBy({left:-(o.xDistance||0),top:-(o.yDistance||0),behavior:'instant'})};
const sesja=p=>({async send(m,a={}){const t=(a.touchPoints||[])[0]||{};
  if(m==='Input.dispatchTouchEvent')await p.evaluate(palec,[a.type,t.x,t.y,t.id,Date.now()]);else if(m==='Emulation.setSafeAreaInsetsOverride')await p.evaluate(wciecia,a.insets);else if(m==='Input.synthesizeScrollGesture')await p.evaluate(przewin,a);return{}},on(){},off(){},once(){},async detach(){}});

// Zdjęcie ekranu przy każdym błędzie: wiersz „FAIL” albo „CRASH” testu od razu prosi o zdjęcie ostatniej otwartej strony, zanim test zrobi następny krok. W logu to wiersze ##I
// Obok zdjęcia ostatnie dotknięcia, kliknięcia i kursor (##S) oraz to, na co skarżyła się strona
const strony=[],wToku=[],uwagi=[],pisz=console.log;let zdjec=0;
const slad=()=>{const L=window.__slad=[],k=e=>!e||!e.tagName?String(e&&e.nodeName||e):e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.dataset&&e.dataset.a?'[a='+e.dataset.a+']':typeof e.className==='string'&&e.className?'.'+e.className.split(' ')[0]:'');let ost='';
  for(const n of['touchstart','touchmove','touchend','touchcancel','pointerdown','pointerup','pointercancel','mousedown','mouseup','click','focusin','focusout'])addEventListener(n,e=>{const t=(e.changedTouches||[])[0]||e,w=n+' '+k(e.target);if(n==='touchmove'&&w===ost)return;ost=w;L.push(w+(t.clientX!==undefined?' '+Math.round(t.clientX)+','+Math.round(t.clientY):'')+' '+Math.round(performance.now())+(e.isTrusted?'':' udawane'));if(L.length>60)L.shift()},{capture:true,passive:true});
  window.__stan=()=>JSON.stringify({kursor:k(document.activeElement),arkusz:(document.querySelector('#shade.on #sheet h2')||{}).textContent,komunikat:(document.querySelector('#toast.on')||{}).textContent,pis:document.querySelectorAll('.pis').length,slad:L.slice(-24)})};
const zdjecie=()=>{const p=strony.filter(p=>!p.isClosed()).at(-1),n=++zdjec;if(!p||n>5)return;
  wToku.push(p.screenshot({type:'jpeg',quality:40,scale:'css',timeout:5000}).then(b=>pisz('##I '+n+' '+b.toString('base64')),()=>{}),Promise.race([p.evaluate(()=>window.__stan&&__stan()),new Promise(r=>setTimeout(r,4000))]).then(x=>pisz('##S '+n+' '+x+' '+uwagi.slice(-6).join(' ~ ')),()=>{}))};
if(process.env.SAF_ZDJ){console.log=(...a)=>{pisz(...a);if(/^\s*(FAIL|CRASH|BŁĄD)/.test(String(a[0])))zdjecie()};
  const wyjdz=process.exit.bind(process);process.exit=k=>{if(k&&!zdjec)zdjecie();Promise.race([Promise.allSettled(wToku),new Promise(r=>setTimeout(r,6000))]).then(()=>wyjdz(k))};
  process.on('uncaughtException',e=>{pisz(e&&e.stack||e);zdjecie();process.exit(1)});process.on('unhandledRejection',e=>{pisz(e&&e.stack||e);zdjecie();process.exit(1)})}
// Gdy service worker nie ma skąd wziąć pliku, WebKit pisze o tym jak o błędzie strony; Chrome pisze to samo tylko w konsoli service workera
const CISZEJ=/^(Response served by service worker is an error|Returned response is null|Cannot load |TypeError: Load failed$|\/localhost)/;
// Czego brakuje w WebKicie na Linuksie, a jest na iPhonie: konstruktory Touch i TouchEvent (używają ich testy) i liczba palców, po której aplikacja poznaje telefon
const brakuje=()=>{window.__pocz=performance.timeOrigin;try{new Touch({identifier:1,target:document.documentElement})}catch(e){window.Touch=function(o){Object.assign(this,o)};window.TouchEvent=function(n,o={}){const{touches=[],targetTouches=[],changedTouches=[],...r}=o,e=new UIEvent(n,r),p=v=>({value:v});return Object.defineProperties(e,{touches:p(touches),targetTouches:p(targetTouches),changedTouches:p(changedTouches)})}}
  if(!navigator.maxTouchPoints)Object.defineProperty(Navigator.prototype,'maxTouchPoints',{configurable:true,get:()=>5});
  // Stuknięcie w tło arkusza: iPhone wysyła kliknięcie (sprawdzone w symulatorze), WebKit na Linuksie dopiero wtedy, gdy ten element sam go słucha
  document.addEventListener('DOMContentLoaded',()=>{for(const e of document.querySelectorAll('#shade,#shade>i'))e.addEventListener('click',()=>{})})};

// Testy z podstawioną bazą online chodzą bez service workera, a to on trzyma pliki czytnika zdjęć: strona ma wiedzieć, że już je ma
// i nie ma na niego czekać (ready). Internetu nie da się im wtedy odebrać, więc sprawdzenia bez sieci nic tu nie mówią: pilnuje ich bez-sieci
const czytnik=()=>{if(window.ServiceWorkerContainer)Object.defineProperty(ServiceWorkerContainer.prototype,'ready',{configurable:true,get:()=>Promise.resolve({active:null,waiting:null,installing:null,update:async()=>{}})});if(!window.CacheStorage)return;const P=CacheStorage.prototype,m=P.match;P.match=function(u,o){return/vendor\/paragon/.test(String(u&&u.url||u))?Promise.resolve(new Response('')):m.call(this,u,o)}};
// Aparat: WebKit na Linuksie nie ma udawanego, a obrazu z płótna nie odtwarza. Strumień jest tu więc zwykłym obiektem, który pamięta, skąd brać obraz, i <video> oddaje go temu, kto rysuje klatkę.
// Obraz: klatka z pliku --use-file-for-fake-video-capture, zielone tło przy samym --use-fake-device-for-media-stream albo płótno testu (captureStream). O prawdziwym aparacie to nic nie mówi
const kamera=klatka=>{if(!window.HTMLVideoElement)return;const Z=new WeakMap,V=HTMLVideoElement.prototype,M=HTMLMediaElement.prototype,obraz=v=>(Z.get(v)||{}).__obraz;
  const strum=o=>{const t=Object.assign(new EventTarget,{kind:'video',label:'udawany',enabled:true,readyState:'live',stop(){this.readyState='ended'},getSettings:()=>({width:o.width,height:o.height}),getCapabilities:()=>({}),applyConstraints:async()=>{}});return Object.assign(new EventTarget,{active:true,__obraz:o,getTracks:()=>[t],getVideoTracks:()=>[t],getAudioTracks:()=>[]})};
  const so=Object.getOwnPropertyDescriptor(M,'srcObject'),pole=(P,n,f)=>{const d=Object.getOwnPropertyDescriptor(P,n);Object.defineProperty(P,n,{configurable:true,get(){const o=obraz(this);return o?f(o,this):d.get.call(this)}})},powiedz=(v,...n)=>setTimeout(()=>n.forEach(x=>v.dispatchEvent(new Event(x))),0);
  Object.defineProperty(M,'srcObject',{configurable:true,get(){return Z.get(this)||(so?so.get.call(this):null)},set(s){if(s&&s.__obraz){Z.set(this,s);powiedz(this,'loadedmetadata','loadeddata','canplay')}else{Z.delete(this);if(so)so.set.call(this,s)}}});
  pole(V,'videoWidth',o=>o.naturalWidth||o.width);pole(V,'videoHeight',o=>o.naturalHeight||o.height);pole(M,'readyState',o=>o.complete===false?0:4);pole(M,'paused',(o,v)=>!v.__gra);
  const gra=M.play,stoj=M.pause;M.play=function(){if(!obraz(this))return gra.call(this);this.__gra=1;powiedz(this,'play','playing');return Promise.resolve()};M.pause=function(){if(obraz(this))this.__gra=0;else stoj.call(this)};
  for(const K of[window.CanvasRenderingContext2D,window.OffscreenCanvasRenderingContext2D])if(K){const r=K.prototype.drawImage;K.prototype.drawImage=function(z,...a){return r.call(this,z instanceof HTMLVideoElement&&obraz(z)||z,...a)}}
  const mapa=window.createImageBitmap;if(mapa)window.createImageBitmap=(z,...a)=>mapa(z instanceof HTMLVideoElement&&obraz(z)||z,...a);
  HTMLCanvasElement.prototype.captureStream=function(){return strum(this)};
  const md=navigator.mediaDevices||{};Object.defineProperty(Navigator.prototype,'mediaDevices',{configurable:true,get:()=>md}); // zawsze ten sam obiekt: WebKit potrafi oddać świeży, bez tego, co podstawił test
  if(klatka===null)return;
  md.getUserMedia=async()=>{if(!klatka){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=640;c.height=480;x.fillStyle='#0a0';x.fillRect(0,0,640,480);return strum(c)}const i=new Image;i.src='data:image/jpeg;base64,'+klatka;await i.decode();return strum(i)}};
const klatka=(args=[])=>{const f=args.map(a=>a.match(/^--use-file-for-fake-video-capture=(.*)$/)).find(Boolean);if(f){const b=require('fs').readFileSync(f[1]),p=b.indexOf(Buffer.from([255,216,255])),k=b.indexOf(Buffer.from([255,217]),p);return b.subarray(p,k+2).toString('base64')}return args.includes('--use-fake-device-for-media-stream')?'':null};
const opcje=o=>{const x={...o};if(process.env.SAF_BEZSW)x.serviceWorkers='block';if(x.permissions&&silnik.name()!=='chromium')x.permissions=x.permissions.filter(p=>WOLNO.has(p));return x};
// Podstawiona odpowiedź z innego adresu: Chrome'owi Playwright sam dopisuje zgodę (CORS), WebKitowi nie
const zgoda=h=>typeof h!=='function'?h:h.__saf=h.__saf||((r,q)=>{const f=r.fulfill.bind(r);r.fulfill=(o={})=>f({...o,headers:{...(o.response&&!o.headers?o.response.headers():{}),'access-control-allow-origin':'*',...o.headers}});return h(r,q)});
const drogi=x=>{const r=x.route.bind(x),u=x.unroute.bind(x);x.route=(a,h,o)=>r(a,zgoda(h),o);x.unroute=(a,h)=>u(a,h&&(h.__saf||h));return x};
// Zegar ustawiany w chwili, gdy nowa karta jeszcze się otwiera
const zegar=c=>{const i=c.clock.install.bind(c.clock);c.clock.install=async o=>{for(let n=0;;n++)try{return await i(o)}catch(e){if(n>8||!/__pwClock/.test(e.message))throw e;for(const p of c.pages())await p.goto('about:blank').catch(()=>{})}}};
// WebKitowi Playwright skleja wszystkie skrypty startowe w jeden, więc wyjątek w pierwszym (localStorage na pustej karcie) zabiera też następne, na przykład zegar
const skrypty=x=>{const a=x.addInitScript.bind(x);x.addInitScript=(f,arg)=>typeof f==='function'?a({content:`try{(${f})(${arg===undefined?'undefined':JSON.stringify(arg)})}catch(e){if(location.href!=='about:blank')throw e}`}):a(f,arg);return x};
const ubierz=async(c,dotyk,kam=null)=>{skrypty(c);await c.addInitScript(kamera,kam);if(dotyk)await c.addInitScript(brakuje);if(process.env.SAF_BEZSW)await c.addInitScript(czytnik);if(process.env.SAF_ZDJ)await c.addInitScript(slad);c.on('page',p=>{strony.push(p);if(!process.env.SAF_ZDJ)return;const u=x=>{uwagi.push(String(x).slice(0,160));if(uwagi.length>40)uwagi.shift()};p.on('pageerror',e=>u('błąd: '+e.message));p.on('console',m=>/error|warning/.test(m.type())&&u(m.type()+': '+m.text()));p.on('requestfailed',r=>u('nie doszło: '+r.url().split('/').slice(3).join('/')+' '+(r.failure()||{}).errorText))});c.newCDPSession=async p=>sesja(p);drogi(c);zegar(c);const np=c.newPage.bind(c);c.newPage=async()=>{const p=skrypty(drogi(await np())),on=p.on.bind(p);p.on=(n,h)=>on(n,n==='pageerror'?e=>CISZEJ.test(e.message)||h(e):n==='console'?m=>CISZEJ.test(m.text())||h(m):h);return p};
  // Bez internetu: WebKit z Playwrighta nie wczyta wtedy strony nawet z pamięci service workera, więc zamiast tego milknie serwer (tests/safari/bieg.js). Wraca razem z zamknięciem tego telefonu, bo następny ma już mieć internet
  if(process.env.SAF_BEZSW)c.setOffline=async()=>{};else if(process.env.SAF_SIEC){let nie=false;const zam=c.close.bind(c);c.setOffline=async b=>{nie=b;await fetch(process.env.SAF_SIEC+(b?'nie':'jest'))};c.close=async o=>{if(nie)await c.setOffline(false);return zam(o)}}const g=c.grantPermissions.bind(c);c.grantPermissions=(l,o)=>g(l.filter(p=>WOLNO.has(p)),o);return c};
const przegladarka=(b,kam)=>{const nc=b.newContext.bind(b);b.newContext=async o=>ubierz(await nc(opcje(o)),o&&o.hasTouch,kam);b.newPage=async o=>{const c=await b.newContext(o),p=await c.newPage(),z=p.close.bind(p);p.close=async()=>{await z();await c.close()};return p};return b};
const start=o=>({headless:!(o&&o.headless===false),...(process.env.CHROME_SAFARI?{executablePath:process.env.CHROME_SAFARI}:{})});
module.exports={...prawdziwy,chromium:{...silnik,name:()=>silnik.name(),launch:async o=>przegladarka(await silnik.launch(start(o)),klatka(o&&o.args)),launchPersistentContext:async(d,o={})=>{const{args,executablePath,channel,headless,...r}=o;return ubierz(await silnik.launchPersistentContext(d,{...opcje(r),...start(o)}),o.hasTouch,klatka(args))}}};
