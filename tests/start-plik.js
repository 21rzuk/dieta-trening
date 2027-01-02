// Test: jeden plik startu (docs/start.md, „Jeden plik startu”). ui/start.js jest złożony z obecnych źródeł, na 127.0.0.1 (tak jak na serwerze) Szlif otwiera się tylko z niego,
// części wczytywane po stuknięciu biorą z niego ten sam stan, także bez sieci, a na localhost i na starym iPhonie dalej idą osobne pliki.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/start-plik.js [light|dark]. Dane wymyślone.
process.env.TZ='Europe/Warsaw';
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),rok=require('./rok-dane'),R=path.join(__dirname,'..'),CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined),PORT=new URL(process.env.URL0||'http://localhost:8123/').port,scheme=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{globalThis.localStorage={getItem:()=>null,setItem(){}};
// 1. plik i źródła
const{zloz}=await import('../tools/start.mjs'),z=await zloz(R),V=(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],P=(fs.readFileSync(path.join(R,'index.html'),'utf8').match(/const P='([^']+)'\.split/)||[])[1].split(' ').map(f=>f+'.js');
ok(fs.readFileSync(path.join(R,'ui/start.js'),'utf8')===z.kod,'ui/start.js jest złożony z obecnych źródeł (jeśli nie: node tools/start.mjs)');
ok([...z.moduly].sort().join()===['ui/app.js',...P].sort().join(),'w pliku są dokładnie te moduły, które index.html ma na liście P ('+z.moduly.length+')');
const{BASE,unitsOf}=await import('../core/foods.js?v='+V),skrot=JSON.stringify(BASE.map(f=>[f,unitsOf(f.name)]));
const b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']}),stan=JSON.stringify(rok(Date.now(),{dni:20,treningi:4}));
async function telefon(host,o={}){const u=`http://${host}:${PORT}/`,c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:o.sw?'allow':'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'}),p=await c.newPage(),bl=[],js=[];p.setDefaultTimeout(9000);
  await c.route(x=>/openfoodfacts\.org/.test(x.hostname),r=>r.abort());p.on('pageerror',e=>bl.push(e.message));if(o.bezMapy)await c.route(x=>x.pathname==='/',async r=>{const w=await r.fetch();await r.fulfill({response:w,body:(await w.text()).replace('document.head.append(m);','')})});
  await p.goto(u+'manifest.webmanifest');await p.evaluate(([s,V])=>{localStorage['fit.v1']=s;localStorage['fit.zdr']='1';localStorage['fit.ver']=V;localStorage['fit.nowe']=V},[stan,V]);if(o.stary)await c.addInitScript(()=>{HTMLScriptElement.supports=t=>t==='module'||t==='classic'});
  p.on('request',r=>{const m=r.url().match(/\/((?:core|ui|platform)\/[^?]+\.js)/);if(m)js.push(m[1])});await p.goto(u);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);return{c,p,bl,js,u}}
const ile=p=>p.evaluate(()=>{const S=zapisane(),d=Object.values(S.days).sort((a,b)=>a.id<b.id?1:-1)[0];return d.items.map(i=>i.name).join()});
// mówi zdanie o jedzeniu i dodaje je; potem zdanie o treningu i Ustawienia: trzy różne części wczytywane po stuknięciu
async function wpisz(p){await p.locator('[data-a=mow]:visible').first().tap();await p.waitForSelector('#q');await p.fill('#q','dwie bułki z szynką i kawa');await p.locator('[data-a=zdAdd]').tap();await p.waitForTimeout(500);return ile(p)}

// 2. serwer: jeden plik, a reszta po stuknięciu z tym samym stanem
{const{c,p,bl,js,u}=await telefon('127.0.0.1',{sw:1});ok(js.join()==='ui/start.js','na 127.0.0.1 przy otwarciu idzie jeden plik kodu: '+js.join(' ').slice(0,120));
const ten=await p.evaluate(async V=>{const m=await import('/core/foods.js?v='+V);return JSON.stringify(m.BASE.map(f=>[f,m.unitsOf(f.name)]))},V);ok(ten===skrot,'gotowa lista produktów i porcji w pliku jest taka sama jak złożona ze spisów ('+BASE.length+')');
ok(/Bułka/.test(await wpisz(p)),'zdanie dopisuje jedzenie do dziennika, który widać na ekranie');
const dwa=js.filter(f=>f==='ui/app.js'||P.includes(f));ok(js.length>5&&!dwa.length,'części po stuknięciu ('+(js.length-1)+') nie pobierają drugi raz niczego ze startu '+dwa.join(' '));
await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(600);
const k=await p.evaluate(async()=>(await(await caches.open('dieta-trening-v2')).keys()).map(r=>new URL(r.url).pathname.slice(1)));ok(k.includes('ui/start.js')&&!k.includes('core/cele.js')&&k.includes('core/zdanie.js')&&k.includes('ui/ustawienia.js'),'w pamięci telefonu leży plik startu i części po stuknięciu, bez modułów, z których on powstał ('+k.length+' plików)');
// bez sieci: otwarcie i części, których jeszcze nikt nie otwierał
await c.setOffline(true);js.length=0;await p.reload();await p.waitForSelector('#nav [aria-current=true]');ok(js[0]==='ui/start.js','bez sieci otwiera się z pamięci');
ok((await wpisz(p)).split('Bułka').length>2,'bez sieci drugie zdanie dopisuje się do tego samego dnia');
await p.locator('[data-t=trening]').first().tap();await p.waitForTimeout(300);
const wsz=await p.evaluate(async V=>{const k=(await(await caches.open('dieta-trening-v2')).keys()).map(r=>r.url).filter(u=>/\/(core|ui|platform)\/[^/]+\.js/.test(u)),zle=[];for(const u of k)try{await import(u)}catch(e){zle.push(u.split('/').pop()+' '+e.message)}return{n:k.length,zle}},V);ok(wsz.n>40&&!wsz.zle.length,'bez sieci wczytuje się każda z '+wsz.n+' części '+wsz.zle.slice(0,2).join(' | '));
ok(!bl.length,'bez błędów '+bl.slice(0,2).join(' | '));await c.close()}

// 3. urwany plik startu: strona wczytuje się sama jeszcze raz
{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),p=await c.newPage();let n=0;await c.route(/ui\/start\.js/,r=>++n<3?r.abort('connectionreset'):r.continue());await p.goto(`http://127.0.0.1:${PORT}/`,{waitUntil:'commit'});ok(await p.waitForSelector('#sheet [data-a=obGo]',{timeout:15000}).then(()=>1,()=>0),'urwany plik startu: Szlif otwiera się sam, prób '+n);await c.close()}

// 4. localhost i iPhone sprzed iOS 16.4: osobne pliki jak dotąd
for(const[n,h,o]of[['localhost','localhost',{}],['przeglądarka bez mapy importów','127.0.0.1',{stary:1}]]){const{c,p,bl,js}=await telefon(h,o);ok(!js.includes('ui/start.js')&&js.filter(f=>P.includes(f)).length===P.length&&js.includes('ui/app.js'),n+': osobne pliki, '+js.length);ok(/Bułka/.test(await wpisz(p))&&!bl.length,n+': zdanie działa '+bl.slice(0,2).join(' | '));await c.close()}
// 5. mapa importów nie zadziałała, choć przeglądarka mówi, że ją zna: części po stuknięciu się nie wczytują, a drugi dziennik obok pierwszego nie powstaje
// Safari do 18.4 za drugim razem oddaje moduł, który się nie uruchomił, zamiast powtórzyć błąd. Dziennika w środku wtedy nie ma, a „Spróbuj ponownie” mówi to samo co pierwsze stuknięcie
{const{c,p,js}=await telefon('127.0.0.1',{bezMapy:1}),przed=await ile(p),napis=()=>p.locator('#toast').innerText().then(x=>x.split('\n')[0]);await p.locator('[data-a=mow]:visible').first().tap();await p.waitForSelector('#toast.on');const t=[await napis()];
const drugi=await p.evaluate(V=>import('/core/state.js?v='+V).then(m=>{try{return'jest dziennik: '+typeof m.S}catch(e){return'nie ma w nim dziennika'}},e=>e.message),V);await p.evaluate(()=>{document.querySelector('#toast span').textContent=''});await p.locator('#toast button').tap();await p.waitForFunction(()=>document.querySelector('#toast span').textContent);t.push(await napis());
ok(js[0]==='ui/start.js'&&t.every(x=>/Nie wczytała się część/.test(x))&&/drugi dziennik|nie ma w nim/.test(drugi)&&await ile(p)===przed,'bez działającej mapy: „'+t.join('”, drugi raz „')+'”, '+drugi);await c.close()}
await b.close();console.log(fails?fails+' BŁĘDÓW':'Wszystko dobrze');process.exit(fails?1:0)})();
