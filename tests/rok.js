// Rok zmyślonych wpisów (tests/rok-dane.js: 365 dni, 191 treningów, 5299 rzeczy) na telefonie spowolnionym 4 razy:
// otwarcie poniżej sekundy, każdy zapis poniżej 100 ms, dziennik najwyżej w połowie miejsca, które iPhone daje stronie (5 MB),
// a gdy miejsca zabraknie, nic nie ginie, także przy stuknięciu tuż po otwarciu.
// Na wolniejszym albo zajętym komputerze progi rosną tyle razy, ile razy dłużej trwa wzorcowa robota (W0 ms).
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/rok.js [light|dark]
const {chromium}=require('playwright'),rok=require('./rok-dane'),URL0=process.env.URL0||'http://localhost:8123/',MIEJSCE=5e6,W0=45;
let zle=0;const ok=(x,t)=>{console.log((x?'ok   ':'FAIL ')+t);if(!x)zle++};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}).catch(()=>chromium.launch());
const nowy=async(stan,o={})=>{const c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,serviceWorkers:'block',colorScheme:process.argv[2]==='dark'?'dark':'light'}),p=await c.newPage();p.bledy=[];p.on('pageerror',e=>p.bledy.push(e.message));p.setDefaultTimeout(15000);
  await p.addInitScript(({s,o})=>{if(o.szybko)window.POMIAR=1;localStorage.setItem('fit.nowe','999');localStorage.setItem('fit.zdr','1');
    const si=Storage.prototype.setItem;if(!localStorage['bylo']){si.call(localStorage,'bylo','1');si.call(localStorage,'fit.v1',s)}
    if(o.pelno)Storage.prototype.setItem=function(k,v){if(k==='fit.v1'&&v.length>+(this.getItem('limit')||o.pelno))throw new DOMException('pełno','QuotaExceededError');return si.call(this,k,v)};
    window.__t={ev:[],gotowe:0};const chk=()=>{if(document.querySelector('#nav [aria-current=true]')&&document.querySelector('.dz .plb')){__t.gotowe=performance.now();new MessageChannel().port1.close();return}requestAnimationFrame(chk)};requestAnimationFrame(chk);
    new PerformanceObserver(l=>{for(const e of l.getEntries())if(e.interactionId)__t.ev.push(e.processingEnd-e.processingStart)}).observe({type:'event',durationThreshold:16,buffered:true})},{s:JSON.stringify(stan),o});
  return p};
const T=(p,s)=>p.locator(s).first().tap(),stan=p=>p.evaluate(()=>zapisane()),wyjdz=async p=>{await p.evaluate(()=>dispatchEvent(new Event('pagehide')));await p.waitForTimeout(400)}, // całość zapisuje się przy wyjściu z aplikacji
  idb=p=>p.evaluate(()=>new Promise(k=>{const q=indexedDB.open('fit',1);q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('state');g.onsuccess=()=>k(JSON.parse(g.result||'null'))}})),
  zam=async p=>{if(await p.evaluate(()=>document.querySelector('#shade').classList.contains('on')))await T(p,'#sheet [data-a=close]');await p.waitForTimeout(450)},
  tab=async(p,k)=>{if(!await p.locator(`.plb [data-k=${k}][aria-pressed=true]`).count())await T(p,`.plb [data-k=${k}]`);await p.waitForTimeout(350)};

/* 1. szybkość i miejsce */
const S=rok(Date.now()),p=await nowy(S,{szybko:1});await p.goto(URL0);await p.waitForSelector('.dz .plb');await p.waitForTimeout(1500);
const cd=await p.context().newCDPSession(p);await cd.send('Emulation.setCPUThrottlingRate',{rate:4});
const wzor=()=>p.evaluate(()=>{const L=[];for(let j=0;j<3;j++){const a=performance.now();let m=new Map,s=0;for(let i=0;i<60000;i++){const k='k'+(i*7919%20011);m.set(k,(m.get(k)||0)+i);s+=k.length}L.push(performance.now()-a);if(s<0)break}return Math.min(...L)});
let raz=1;const skala=async()=>{const w=await wzor();raz=Math.max(1,w/W0);return w};console.log('     wzorcowa robota:',Math.round(await skala()),'ms');
const otw=[];for(let i=0;i<3;i++){await p.reload();await p.waitForFunction(()=>window.__t&&__t.gotowe);otw.push(await p.evaluate(()=>Math.round(__t.gotowe)));await p.waitForTimeout(2200)}
await skala();ok(Math.min(...otw)<1000*raz,`otwarcie: ${otw.join(', ')} ms`);
const krok=async(nazwa,ile,f)=>{const L=[];await skala();for(let i=0;i<ile;i++){const g=await f(i);await p.waitForTimeout(500);await p.evaluate(()=>{__t.ev=[]});await g();await p.waitForTimeout(650);L.push(Math.round(await p.evaluate(()=>Math.max(0,...__t.ev))))}
  ok(Math.min(...L)<100*raz,`${nazwa}: ${L.join(', ')} ms`)};
const cof=async()=>{if(await p.locator('#toast.on button').count()){await T(p,'#toast button').catch(()=>{});await p.waitForTimeout(500)}};
await krok('waga',3,async()=>{await cof();await tab(p,'waga');return()=>T(p,'[data-a=wSame]')});
await krok('cały posiłek jak wczoraj',3,async()=>{await cof();await zam(p);await tab(p,'m2');await T(p,'.pls [data-a=add]');await p.waitForSelector('#sheet [data-a=prop]');return()=>T(p,'#sheet [data-a=prop]')});
await krok('Cofnij',1,async()=>()=>T(p,'#toast button'));
await krok('produkt jednym stuknięciem',3,async i=>{await zam(p);await tab(p,'m1').catch(()=>{});await T(p,'.pls [data-a=add], [data-a=add][data-m="1"]');await p.waitForTimeout(400);await p.locator('#q').focus();await p.keyboard.insertText(['kurczak','ryż','banan'][i]);await p.waitForSelector('#sheet [data-a=quick]');return()=>T(p,'#sheet [data-a=quick]')});
await zam(p);await krok('powiedziane zdanie',3,async i=>{await zam(p);await tab(p,'m3');await T(p,'.pls [data-a=mow]');await p.waitForTimeout(400);await p.locator('#q').focus();await p.keyboard.insertText(['dwa jajka i chleb z masłem','jogurt i banan','makaron i sok'][i]);await p.waitForSelector('#sheet [data-a=zdAdd]');await p.waitForTimeout(900);return()=>T(p,'#sheet [data-a=zdAdd]')});
await zam(p);await T(p,'#nav [data-t=trening]');await p.waitForTimeout(700);await T(p,'.dk [data-a=start]');await p.waitForTimeout(700);
await krok('odhaczona seria',3,async()=>()=>T(p,'[data-a=tick]:not([aria-pressed=true])'));
await cd.send('Emulation.setCPUThrottlingRate',{rate:1});
await wyjdz(p);const t=await p.evaluate(()=>localStorage.getItem('fit.v1')),k=JSON.parse(t);
ok(t.length<MIEJSCE/2&&!/[^\x00-\x7f]/.test(t),`miejsce: ${(t.length/1e6).toFixed(2)} MB z ${MIEJSCE/1e6}, same znaki ASCII (na iPhonie bajt na znak)`);
ok(Object.keys(k.days).length>=Object.keys(S.days).length&&Object.keys(k.workouts).length===Object.keys(S.workouts).length+1,`po wszystkim cały rok jest na miejscu: ${Object.keys(k.days).length} dni, ${Object.keys(k.workouts).length} treningów`);
ok(!p.bledy.length,'bez błędów '+p.bledy.join(' | '));await p.context().close();

/* 2. zabrakło miejsca na całość: przechodzi do IndexedDB i nic nie ginie, a stuknięcia dalej zapisują się od razu jako dopiski */
const M=rok(Date.now(),{dni:40,treningi:15}),dl=JSON.stringify(M).length,q=await nowy(M,{pelno:Math.round(dl*.4)});await q.goto(URL0);await q.waitForSelector('.dz .plb');await q.waitForTimeout(1200);
const dni=Object.keys(M.days).length,dzis=new Date().toLocaleDateString('sv'),ileDzis=s=>((s.days[dzis]||{}).items||[]).length,wpisz=async(p,m,co)=>{await tab(p,'m'+m).catch(()=>{});await T(p,`.pls [data-a=add], [data-a=add][data-m="${m}"]`);await p.waitForTimeout(300);await p.locator('#q').focus();await p.keyboard.insertText(co);await p.waitForSelector('#sheet [data-a=quick]');await T(p,'#sheet [data-a=quick]');await p.waitForTimeout(700)};
const n0=ileDzis(await idb(q)||M);await wpisz(q,1,'banan');ok(ileDzis(await stan(q))===n0+1,'brak miejsca: wpis jest zapisany od razu');await wyjdz(q);
let I=await idb(q);ok(I&&Object.keys(I.days).length>=dni&&ileDzis(I)===n0+1,`  po wyjściu całość jest w IndexedDB (${Object.keys(I.days).length} dni)`);
ok(await q.evaluate(()=>localStorage.getItem('fit.v1')===null&&localStorage.getItem('fit.brakm')==='1'),'  stara kopia zniknęła, znacznik został');
await q.reload();await q.waitForSelector('.dz .plb');await wpisz(q,2,'jabłko'); // od razu po otwarciu
await wyjdz(q);I=await idb(q);ok(Object.keys(I.days).length>=dni&&ileDzis(I)===n0+2&&Object.keys(I.workouts).length===Object.keys(M.workouts).length,'stuknięcie tuż po otwarciu dopisuje się do całego dziennika');
await q.evaluate(()=>{Object.getPrototypeOf(localStorage).setItem.call(localStorage,'limit','99999999')});await q.reload();await q.waitForSelector('.dz .plb');await wpisz(q,3,'kefir');await wyjdz(q);
const L=await stan(q);ok(L&&Object.keys(L.days).length>=dni&&ileDzis(L)===n0+3&&await q.evaluate(()=>localStorage.getItem('fit.brakm')===null),'gdy miejsce wraca, dziennik wraca do localStorage, a znacznik znika');
await q.reload();await q.waitForSelector('.dz .plb');ok(ileDzis(await stan(q))===n0+3,'i zostaje po ponownym otwarciu');
ok(!q.bledy.length,'bez błędów '+q.bledy.join(' | '));
console.log(zle?'FAILED '+zle:'ALL PASSED');await b.close();process.exit(zle?1:0)})().catch(e=>{console.log('CRASH',e.message);process.exit(1)});
