// Test aktualizacji: stara wersja otwarta w telefonie, na serwerze pojawia się nowa. Serwer testowy udaje GitHub Pages (max-age=600)
// i podaje pliki z repozytorium, a jako „nową wersję” te same pliki z numerem 9.9.9. Sprawdza, że aplikacja odświeża się sama, nie przerywa
// treningu ani pisania, nie wpada w pętlę, dane zostają, a bez sieci zawsze otwiera się komplet z jednej wersji. Strona otwiera się z pamięci, więc nie czeka na wolny serwer,
// a otwarta stara strona doczytuje rzadkie części (ui/app.js, „potem”) tylko ze swojej wersji.
// node tests/aktualizacja.js (własny serwer, port 8131)
const http=require('http'),fs=require('fs'),path=require('path');
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const ROOT=path.join(__dirname,'..'),VER=fs.readFileSync(path.join(ROOT,'ui','app.js'),'utf8').match(/const VER='([\d.]+)'/)[1],NEXT='9.9.9',PORT=8131,URL0=`http://localhost:${PORT}/`;
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.txt':'text/plain; charset=utf-8','.png':'image/png','.woff2':'font/woff2','.wasm':'application/wasm'};
let next=0,broken=null,wolno=0,nav=0,socks=new Set,srv; // next: serwer podaje nową wersję (1 to NEXT, tekst to inny numer); wolno: tyle ms czeka każda odpowiedź; broken: wzór adresów, które się nie pobierają; nav: ile razy strona się wczytała
const start=()=>new Promise(res=>{srv=http.createServer((q,s)=>{
  const u=new URL(q.url,URL0);if(broken&&broken.test(q.url)){s.writeHead(503);return s.end()}
  let f=path.join(ROOT,decodeURIComponent(u.pathname));if(f.endsWith(path.sep))f+='index.html';
  setTimeout(()=>fs.readFile(f,(e,b)=>{if(e){s.writeHead(404);return s.end()}
    if(next&&/(index\.html|sw\.js|[\\/](ui|core|platform)[\\/][\w-]+\.js)$/.test(f))b=Buffer.from(b.toString('utf8').split(VER).join(next===1?NEXT:next));
    s.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream','Cache-Control':'max-age=600'});s.end(b)}),wolno)}).listen(PORT,res);
  srv.on('connection',c=>{socks.add(c);c.on('close',()=>socks.delete(c))})});
const stop=()=>new Promise(res=>{socks.forEach(c=>c.destroy());srv.close(res)});
const D=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),TD=D(new Date());
const seed=w=>({settings:{kcal:2000,p:140,f:70,c:200,promo:0},days:{[TD]:{id:TD,items:[{id:'i1',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}],weight:80.4}},foods:{},routines:{},favs:{},
  workouts:{w0:{id:'w0',date:'2026-12-14',start:Date.parse('2026-12-14T17:00:00'),end:Date.parse('2026-12-14T18:00:00'),name:'Góra A',ex:[{name:'Wiosłowanie sztangą',sets:[{w:'60',r:'8',done:true}]}]},...(w?{w1:w}:{})},savedAt:Date.now()});
const run=()=>({id:'w1',date:TD,start:Date.now()-6e5,name:'Góra A',ex:[{name:'Wiosłowanie sztangą',goal:'2 × 6–8',reps:'6-8',sets:[{w:'60',r:'8',done:true,t:Date.now()-3e5},{w:'60',r:'8',done:false}]}]});
(async()=>{
  await start();const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const errs=[];
  const open=async s=>{next=0;broken=null;wolno=0; // osobny telefon: czyste dane, service worker i pamięć podręczna
    const c=await b.newContext({viewport:{width:390,height:844}});await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(s));
    const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('domcontentloaded',()=>nav++);await p.goto(URL0);await p.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:15000});await p.waitForTimeout(1900);return{c,p}};
  const ver=p=>p.evaluate(()=>document.querySelector('script[type=module]').getAttribute('src').split('?v=')[1]);
  const state=p=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('fit.v1'));delete s.savedAt;return JSON.stringify(s)});
  // powrót do aplikacji z tła po ponad 10 minutach: zegar do przodu, karta ukryta i znowu widoczna
  const resume=p=>p.evaluate(()=>{const n=Date.now;const o=(window.__skok=(window.__skok||0)+7e5);if(!window.__now)window.__now=n;Date.now=()=>window.__now.call(Date)+o;
    const h=v=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>v});document.dispatchEvent(new Event('visibilitychange'))};h(true);h(false)}).catch(()=>{});
  const cached=(p,v)=>p.evaluate(async v=>{const k=(await(await caches.open('dieta-trening-v2')).keys()).map(x=>new URL(x.url)),m=k.filter(u=>/\/(ui|core|platform)\//.test(u.pathname)).map(u=>u.search).filter(x=>!v||x==='?v='+v);const t=await(await caches.match('./')).text();return{n:m.length,v:[...new Set(m)].join(','),page:(t.match(/app\.js\?v=([\d.]+)/)||[])[1]}},v);
  const gotowa=async p=>{await p.waitForFunction(async v=>{const r=await caches.match('./');return r&&(await r.text()).includes('?v='+v)},NEXT,{timeout:20000}).catch(()=>{});await p.waitForTimeout(900)}; // nowa wersja jest w całości w pamięci telefonu
  const NMOD=fs.readFileSync(path.join(ROOT,'sw.js'),'utf8').match(/const MODS = \[([^\]]*)\]/)[1].match(/'/g).length/2;

  // 1. nic nowego: w O aplikacji „To najnowsza wersja”
  {const{c,p}=await open(seed());
    let q=await cached(p);ok(q.n===NMOD&&q.v==='?v='+VER&&q.page===VER,'w pamięci komplet '+VER+' ('+q.n+' modułów i strona)');
    ok(!await p.locator('#toast.on').count(),'pierwsze uruchomienie, nic nowego do pokazania: bez komunikatu');
    await p.locator('[data-a=settings]').first().click();ok(/najnowsza/.test(await p.locator('[data-a=settings][data-s=info]').textContent()),'Ustawienia: przy O aplikacji „najnowsza”');
    await p.locator('[data-a=settings][data-s=info]').click();
    await p.waitForFunction(()=>/To najnowsza wersja, sprawdzone o \d+:\d\d/.test(document.querySelector('#verc').textContent),null,{timeout:5000}).catch(()=>{});
    ok(new RegExp('Wersja '+VER.replace(/\./g,'\\.')+'.*To najnowsza wersja, sprawdzone o').test(await p.locator('#verc').textContent()),'O aplikacji: numer wersji i „To najnowsza wersja, sprawdzone o …”');
    // nowa wersja przy otwartym arkuszu: bez samoczynnego odświeżenia, przycisk w karcie
    next=1;const n0=nav;await p.locator('[data-a=upCheckNow]').click();await p.waitForSelector('#verc [data-a=upNow]',{timeout:20000});
    ok(nav===n0&&(await p.locator('#verc').textContent()).includes('Nowa wersja '+NEXT+' jest gotowa'),'„Sprawdź teraz”: nowa wersja gotowa, bez odświeżania pod otwartym arkuszem');
    q=await cached(p,NEXT);ok(q.n===NMOD&&q.page===NEXT,'przed odświeżeniem w pamięci jest już komplet '+NEXT+' ('+q.n+' modułów i strona)');
    const s0=await state(p);await p.locator('#verc [data-a=upNow]').click();await p.waitForTimeout(1500);
    ok(await ver(p)===NEXT&&await state(p)===s0,'„Odśwież teraz”: działa '+NEXT+', wpisy bez zmian');
    ok(!await p.locator('#toast.on').count(),'po aktualizacji bez nowości cisza, numer jest w O aplikacji');
    // kopia sprzed aktualizacji i jej przywrócenie
    await p.locator('[data-a=settings]').first().click();await p.locator('[data-a=settings][data-s=dane]').click();await p.waitForSelector('#prv [data-a=prvAsk]',{timeout:5000}).catch(()=>{});
    ok((await p.locator('#prv').textContent()).includes('wersja '+VER)&&/1 dzień z wpisami, 1 trening/.test(await p.locator('#prv').textContent()),'Dane: kopia sprzed aktualizacji z numerem wersji i liczbą wpisów');
    await p.locator('#sheet [data-a=close]').click();
    await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('fit.v1'));s.days={};s.workouts={};s.savedAt=Date.now()+1;localStorage.setItem('fit.v1',JSON.stringify(s))});await p.reload();await p.waitForTimeout(900);
    ok(await p.locator('text=Skyr naturalny').count()===0,'(wpisy usunięte na próbę)');
    await p.locator('[data-a=settings]').first().click();await p.locator('[data-a=settings][data-s=dane]').click();await p.waitForSelector('#prv [data-a=prvAsk]');await p.locator('#prv [data-a=prvAsk]').first().click();await p.locator('[data-a=prvGo]').click();await p.waitForTimeout(500);
    ok(await p.locator('text=Skyr naturalny').count()>0&&(await p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')).workouts.w0.ex[0].sets[0].w))==='60','„Przywróć”: jedzenie i treningi wracają z kopii');
    await c.close()}

  // 2. powrót do aplikacji z tła: odświeża się sama, dane zostają, bez sieci otwiera się nowa wersja
  {const{c,p}=await open(seed());const s0=await state(p);await p.evaluate(()=>caches.open('dieta-trening-v2').then(c=>c.put('core/dawny.js?v=1.0.0',new Response(''))));next=1;const n0=nav;await resume(p);await p.waitForFunction(v=>{const s=document.querySelector('script[type=module]');return s&&s.getAttribute('src').endsWith(v)&&document.querySelector('#nav button')},NEXT,{timeout:20000}).catch(()=>{});await p.waitForTimeout(2500);
    ok(await ver(p)===NEXT&&nav===n0+1,'powrót z tła: aplikacja sama się odświeżyła ('+(nav-n0)+' raz)');ok(await state(p)===s0,'wpisy bajt w bajt te same');
    const q=await cached(p,NEXT),st=await cached(p,VER),w=await cached(p);ok(q.n===NMOD&&st.n===NMOD&&w.n===2*NMOD,'w pamięci komplet '+NEXT+', obok komplet poprzedniej wersji dla stron jeszcze otwartych, a starszych modułów nie ma ('+w.v+')');
    ok(await p.locator('#upd').isHidden(),'po odświeżeniu bez paska');
    await stop();await p.reload().catch(()=>{});await p.waitForSelector('text=Skyr naturalny',{timeout:15000}).catch(()=>{});
    ok(await ver(p).catch(()=>'')===NEXT&&await p.locator('text=Skyr naturalny').count()>0,'bez sieci otwiera się '+NEXT+' z wpisami');await start();await c.close()}

  // 3. trwa trening: ani odświeżenia, ani paska; po zakończeniu też cisza, a nowa wersja wchodzi przy następnym powrocie
  {const{c,p}=await open(seed(run()));next=1;const n0=nav;await resume(p);await p.waitForFunction(async v=>{const r=await caches.match('./');return r&&(await r.text()).includes('?v='+v)},NEXT,{timeout:20000});await p.waitForTimeout(1500);
    ok(nav===n0&&await ver(p)===VER&&await p.locator('#upd').isHidden()&&await p.locator('.sk').count()>1,'w trakcie treningu nic się nie odświeża i nie ma paska');
    await p.locator('[data-a=tick]').click();await p.waitForTimeout(200);await p.locator('[data-a=finish]').first().click();await p.waitForTimeout(400);
    const cl=p.locator('#sheet [data-a=close]');if(await cl.count())await cl.first().click();await p.waitForTimeout(200);
    ok(await p.locator('#upd').isHidden()&&nav===n0,'po zakończeniu dalej cicho: bez paska i bez odświeżenia');
    await resume(p);await p.waitForTimeout(1800);
    ok(await ver(p)===NEXT&&await p.evaluate(()=>{const w=JSON.parse(localStorage.getItem('fit.v1')).workouts.w1;return!!w.end&&w.ex[0].sets.length===2}),'następny powrót: '+NEXT+', trening zapisany z obiema seriami');await c.close()}

  // 4. ktoś już dotyka ekranu: ani odświeżenia, ani paska; nowa wersja wchodzi przy następnym powrocie
  {const{c,p}=await open(seed());next=1;const n0=nav;await resume(p);await p.mouse.click(200,400);await gotowa(p);
    ok(nav===n0&&await ver(p)===VER&&await p.locator('#upd').isHidden(),'po dotknięciu ekranu nic się nie odświeża i nic nie zaczepia');await resume(p);await p.waitForTimeout(1800);ok(nav===n0+1&&await ver(p)===NEXT,'a następny powrót otwiera '+NEXT);await c.close()}

  // 5. nowa wersja nie pobiera się w całości: zostaje komplet starej, także bez sieci
  {const{c,p}=await open(seed());next=1;broken=/core\/foods\.js/;await resume(p);await p.waitForTimeout(5000);
    const q=await cached(p);ok(q.n===NMOD&&q.v==='?v='+VER&&q.page===VER&&await ver(p)===VER&&await p.locator('#upd').isHidden(),'niepełne pobranie: w pamięci dalej komplet '+VER+', bez paska');
    await stop();await p.reload().catch(()=>{});await p.waitForSelector('text=Skyr naturalny',{timeout:15000}).catch(()=>{});
    ok(await ver(p).catch(()=>'')===VER&&await p.locator('text=Skyr naturalny').count()>0,'bez sieci po niepełnym pobraniu działa '+VER);await start();await c.close()}

  // 6. odświeżenie nic nie dało (serwer raz podaje nową, raz starą stronę): bez pętli
  {const{c,p}=await open(seed());next=1;await p.route('**/*',r=>r.continue());const n0=nav;
    await p.evaluate(()=>{const f=window.fetch;window.fetch=(u,o)=>String(u).startsWith('./?u=')?Promise.resolve(new Response('<script src="ui/app.js?v=9.9.10">')):f(u,o)});
    await p.evaluate(()=>{const g=caches.match.bind(caches);caches.match=async u=>u==='./'?new Response('<script src="ui/app.js?v=9.9.10">'):g(u)});next=0;await resume(p);await p.waitForTimeout(3000);
    ok(nav===n0+1&&await ver(p)===VER,'nieudane odświeżenie: jedna próba, bez pętli ('+(nav-n0)+')');
    await p.evaluate(()=>{const f=window.fetch;window.fetch=(u,o)=>String(u).startsWith('./?u=')?Promise.resolve(new Response('<script src="ui/app.js?v=9.9.10">')):f(u,o);const g=caches.match.bind(caches);caches.match=async u=>u==='./'?new Response('<script src="ui/app.js?v=9.9.10">'):g(u)});await resume(p);await p.waitForSelector('#upd:not([hidden])',{timeout:9000}).catch(()=>{});ok(await p.locator('#upd').isVisible()&&nav===n0+1,'dopiero wtedy stoi pasek „Nowa wersja gotowa” z „Odśwież”');await c.close()}

  // 7. bez internetu przy sprawdzaniu: aplikacja działa dalej, w karcie jest o tym zdanie
  {const{c,p}=await open(seed());await stop();await p.locator('[data-a=settings]').first().click();await p.locator('[data-a=settings][data-s=info]').click();await p.locator('[data-a=upCheckNow]').click();await p.waitForTimeout(600);
    ok(/Nie udało się sprawdzić/.test(await p.locator('#verc').textContent()),'bez sieci: „Nie udało się sprawdzić”');await start();await c.close()}

  // 8. stara strona, której nikt nie odświeżył, doczytuje zdania ze swojej wersji, choć na serwerze i w pamięci jest już nowa
  const zdanie=async p=>{if(!await p.locator('.pls [data-a=add]').count())await p.locator('.plb [data-k=m1]').click();await p.locator('.pls [data-a=add]').click();await p.locator('#q').fill('dwa jajka i chleb')},obce=(p,v)=>p.evaluate(v=>performance.getEntriesByType('resource').map(x=>x.name).filter(n=>/\/(ui|core|platform)\//.test(n)&&n.includes('?v='+v)).length,v);
  {const{c,p}=await open(seed());next=1;const n0=nav;await resume(p);await p.keyboard.press('Shift');await gotowa(p);await zdanie(p);await p.waitForSelector('#zdl .row',{timeout:9000}).catch(()=>{});
    ok(nav===n0&&await p.locator('#zdl .row').count()===2&&await obce(p,NEXT)===0,'stara strona po pobraniu nowej wersji: „dwa jajka i chleb” działa, z kodu '+VER+', ani jednego pliku z '+NEXT);
    // następna wersja: moduły sprzed dwóch wersji znikają z pamięci
    await p.locator('#sheet [data-a=close]').click();await p.waitForTimeout(300);await p.locator('[data-a=settings]').first().click();await p.locator('[data-a=settings][data-s=info]').click();next='9.9.10';await p.locator('#verc [data-a=upNow]').click();await p.waitForTimeout(1500);ok(await ver(p)===NEXT,'„Odśwież teraz” w O aplikacji: '+NEXT);
    await resume(p);await p.waitForFunction(()=>document.querySelector('script[type=module]').getAttribute('src').endsWith('9.9.10'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(800);const w=await cached(p);ok(await ver(p)==='9.9.10'&&!w.v.includes(VER)&&w.n===2*NMOD,'po dwóch wersjach z pamięci znika najstarsza ('+w.v+')');await c.close()}
  // 9. części tej wersji już nie ma ani w pamięci, ani na serwerze: zamiast mieszać wersje, prośba o odświeżenie
  {const{c,p}=await open(seed());next=1;await resume(p);await p.keyboard.press('Shift');await gotowa(p);await p.evaluate(async v=>{const c=await caches.open('dieta-trening-v2');for(const k of await c.keys())if(k.url.includes('?v='+v))await c.delete(k)},VER);
    await zdanie(p);await p.waitForFunction(()=>/Jest nowa wersja/.test(document.querySelector('#toast').textContent),null,{timeout:9000}).catch(()=>{});const t=await p.locator('#toast').textContent();ok(/Jest nowa wersja/.test(t)&&/Odśwież/.test(t)&&await obce(p,NEXT)===0,'brak części starej wersji: „Jest nowa wersja, Odśwież”, a nowy kod nie miesza się ze starym');
    await p.locator('#toast button').click();await p.waitForTimeout(1500);ok(await ver(p)===NEXT&&await p.locator('text=Skyr naturalny').count()>0,'„Odśwież” otwiera '+NEXT+' z wpisami');await c.close()}
  // 10. słaby zasięg: serwer odpowiada po 5 s, a strona i tak jest od razu
  {const{c,p}=await open(seed());wolno=5000;const t=Date.now();await p.reload({waitUntil:'commit'});await p.waitForSelector('#v >> text=Skyr naturalny',{timeout:15000});const ms=Date.now()-t;ok(ms<2000,'wolny serwer: dziennik na ekranie po '+ms+' ms');wolno=0;await c.close()}

  ok(errs.length===0,'bez błędów JS'+(errs.length?': '+errs.slice(0,3).join(' | '):''));
  await b.close();await stop();console.log(fails?`\n${fails} FAIL`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e);process.exit(2)});
