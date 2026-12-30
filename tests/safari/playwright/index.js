// Testy proszą Playwrighta o Chrome, a dostają WebKit, silnik Safari. NODE_PATH pokazuje na tests/safari, prawdziwy Playwright leży w PW_PRAWDZIWY (tests/safari/bieg.js).
// WebKit nie ma narzędzi Chrome'a (CDP), którymi testy prowadzą palec i ustawiają wcięcia ekranu, więc robi to strona: udawany dotyk to prawdziwe zdarzenia touch i pointer, ale o przewijaniu decyduje ten plik, nie Safari.
const prawdziwy=require(process.env.PW_PRAWDZIWY),silnik=prawdziwy[process.env.SILNIK||'webkit'],WOLNO=new Set(['geolocation','notifications','clipboard-read']);

const palec=([typ,x,y,id])=>{const S=window.__palec=window.__palec||{nr:1},q=typ==='touchStart'||typ==='touchMove'?{x,y}:S.ost;
  // WebKit na Linuksie nie da się poprosić o obiekt Touch, więc zdarzenie jest zwykłe, a dotknięcia są zwykłymi obiektami z tymi samymi polami
  const T=()=>({identifier:S.id,target:S.cel,clientX:q.x,clientY:q.y,pageX:q.x+scrollX,pageY:q.y+scrollY,screenX:q.x,screenY:q.y,radiusX:5,radiusY:5,force:1});
  const dot=(n,sa,da)=>{const t=T(),e=new UIEvent(n,{bubbles:true,cancelable:da,composed:true,view:window}),p=v=>({value:v});Object.defineProperties(e,{touches:p(sa?[t]:[]),targetTouches:p(sa?[t]:[]),changedTouches:p([t])});S.cel.dispatchEvent(e);return e.defaultPrevented};
  const wsk=n=>(S.lap||S.cel).dispatchEvent(new PointerEvent(n,{bubbles:true,cancelable:true,composed:true,view:window,pointerId:S.nr,pointerType:'touch',isPrimary:true,clientX:q.x,clientY:q.y,button:n==='pointermove'?-1:0,buttons:n==='pointerup'||n==='pointercancel'?0:1}));
  // najbliższe miejsce, które przewija się w tę stronę, i czy touch-action pozwala
  const przewija=os=>{for(let e=S.cel;e&&e.nodeType===1;e=e.parentElement||(e.getRootNode().host)){const c=getComputedStyle(e),ta=c.touchAction||'auto';if(ta==='none'||ta==='pinch-zoom'||(os==='y'?/pan-(x|left|right)/.test(ta)&&!/pan-(y|up|down)/.test(ta):/pan-(y|up|down)/.test(ta)&&!/pan-(x|left|right)/.test(ta)))return null;
      const o=os==='y'?c.overflowY:c.overflowX;if(e!==document.body&&/auto|scroll/.test(o)&&(os==='y'?e.scrollHeight>e.clientHeight+1:e.scrollWidth>e.clientWidth+1))return e}return document.scrollingElement};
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
    if(m('mousedown')){const f=cel.closest('input,select,textarea,button,[tabindex],a[href]');if(f&&f.matches('input,select,textarea'))f.focus();else if(document.activeElement&&document.activeElement!==document.body&&!f)document.activeElement.blur()}m('mouseup');m('click')}
  koniec()};
const wciecia=i=>{const s=document.documentElement.style;for(const[k,v]of[['--st',i.top],['--sb',i.bottom]])s.setProperty(k,v+'px')};
const przewin=o=>{let e=document.elementFromPoint(o.x,o.y);while(e&&!(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY)))e=e.parentElement;(e||document.scrollingElement).scrollBy({left:-(o.xDistance||0),top:-(o.yDistance||0),behavior:'instant'})};
const sesja=p=>({async send(m,a={}){const t=(a.touchPoints||[])[0]||{};
  if(m==='Input.dispatchTouchEvent')await p.evaluate(palec,[a.type,t.x,t.y,t.id]);else if(m==='Emulation.setSafeAreaInsetsOverride')await p.evaluate(wciecia,a.insets);else if(m==='Input.synthesizeScrollGesture')await p.evaluate(przewin,a);return{}},on(){},off(){},once(){},async detach(){}});

const opcje=o=>{const x={...o};if(x.permissions&&silnik.name()!=='chromium')x.permissions=x.permissions.filter(p=>WOLNO.has(p));return x};
// Podstawiona odpowiedź z innego adresu: Chrome'owi Playwright sam dopisuje zgodę (CORS), WebKitowi nie
const zgoda=h=>typeof h!=='function'?h:h.__saf=h.__saf||((r,q)=>{const f=r.fulfill.bind(r);r.fulfill=(o={})=>f({...o,headers:{...(o.response&&!o.headers?o.response.headers():{}),'access-control-allow-origin':'*',...o.headers}});return h(r,q)});
const drogi=x=>{const r=x.route.bind(x),u=x.unroute.bind(x);x.route=(a,h,o)=>r(a,zgoda(h),o);x.unroute=(a,h)=>u(a,h&&(h.__saf||h));return x};
// Zegar ustawiany w chwili, gdy nowa karta jeszcze się otwiera
const zegar=c=>{const i=c.clock.install.bind(c.clock);c.clock.install=async o=>{for(let n=0;;n++)try{return await i(o)}catch(e){if(n>8||!/__pwClock/.test(e.message))throw e;await new Promise(r=>setTimeout(r,150))}}};
const ubierz=c=>{c.newCDPSession=async p=>sesja(p);drogi(c);zegar(c);const np=c.newPage.bind(c);c.newPage=async()=>drogi(await np());
  // Bez internetu: WebKit z Playwrighta nie wczyta wtedy strony nawet z pamięci service workera, więc zamiast tego milknie serwer (tests/safari/bieg.js)
  if(process.env.SAF_SIEC)c.setOffline=async b=>{await fetch(process.env.SAF_SIEC+(b?'nie':'jest'))};const g=c.grantPermissions.bind(c);c.grantPermissions=(l,o)=>g(l.filter(p=>WOLNO.has(p)),o);return c};
const przegladarka=b=>{const nc=b.newContext.bind(b);b.newContext=async o=>ubierz(await nc(opcje(o)));b.newPage=async o=>{const c=await b.newContext(o),p=await c.newPage(),z=p.close.bind(p);p.close=async()=>{await z();await c.close()};return p};return b};
const start=o=>({headless:!(o&&o.headless===false),...(process.env.CHROME_SAFARI?{executablePath:process.env.CHROME_SAFARI}:{})});
module.exports={...prawdziwy,chromium:{...silnik,name:()=>silnik.name(),launch:async o=>przegladarka(await silnik.launch(start(o))),launchPersistentContext:async(d,o={})=>{const{args,executablePath,channel,headless,...r}=o;return ubierz(await silnik.launchPersistentContext(d,{...opcje(r),...start(o)}))}}};
