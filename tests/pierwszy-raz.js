// Test: pierwsze otwarcie w życiu (docs/start.md). Powitanie widać, zanim dojdzie kod, przyciski dochodzą z kodem i nic nie skacze, a wszystkie części kodu pobierają się naraz.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/pierwszy-raz.js [light|dark]. Dane wymyślone.
process.env.TZ='Europe/Warsaw';
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),rok=require('./rok-dane'),R=path.join(__dirname,'..'),CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined),URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';
// na serwerze i pod 127.0.0.1 cały start to jeden plik, na localhost osobne (docs/start.md)
const RAZEM=!/\/\/localhost/.test(URL0),KOD=RAZEM?/ui\/start\.js/:/ui\/app\.js/,CZESC=RAZEM?KOD:/core\/cele\.js/,WIELE=RAZEM?/\.js/:/\/(core|ui)\/[a-m][^/]*\.js/;
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};

// 1. lista części w index.html to dokładnie to, co ui/app.js wczytuje przy starcie
{const jest=new Set,idz=f=>{if(jest.has(f))return;jest.add(f);for(const m of fs.readFileSync(path.join(R,f),'utf8').matchAll(/^\s*(?:import|export)\b[^;'"]*?from\s*'([^']+)'|^\s*import\s*'([^']+)'/gm))idz(path.posix.join(path.posix.dirname(f),(m[1]||m[2]).split('?')[0]))};
idz('ui/app.js');jest.delete('ui/app.js');const lista=new Set(((fs.readFileSync(path.join(R,'index.html'),'utf8').match(/const P='([^']+)'\.split/)||[])[1]||'').split(' ').map(f=>f+'.js')),brak=[...jest].filter(f=>!lista.has(f)),nad=[...lista].filter(f=>!jest.has(f));
ok(jest.size>20&&!brak.length&&!nad.length,`index.html pobiera od razu wszystkie ${jest.size} części startu`+(brak.length?', brakuje: '+brak.map(f=>f.slice(0,-3)).join(' '):'')+(nad.length?', niepotrzebne: '+nad.map(f=>f.slice(0,-3)).join(' '):''))}

(async()=>{const b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']}),stan=JSON.stringify(rok(Date.now(),{dni:20,treningi:4}));
// telefon, na którym kod czeka, aż test go puści
async function telefon(o={}){const c=await b.newContext({viewport:o.vp||{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'}),p=await c.newPage(),bl=[],naraz=[];let pusc,puszczony=new Promise(z=>pusc=z);p.setDefaultTimeout(9000);
  p.on('pageerror',e=>bl.push(e.message));await c.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.abort());
  if(o.ls){await p.goto(URL0+'manifest.webmanifest');await p.evaluate(l=>{for(const k in l)localStorage.setItem(k,l[k])},o.ls)}
  p.on('request',r=>{const m=r.url().match(/\/((?:core|ui|platform)\/[^?]+)\.js/);if(m)naraz.push(m[1])});await c.route(KOD,async r=>{await puszczony;await r.continue()});
  await p.goto(URL0+(o.hash||''),{waitUntil:'commit'});await p.waitForSelector('#okf',{state:'attached'});await p.waitForTimeout(500);return{c,p,bl,naraz,pusc}}
const ekran=p=>p.evaluate(()=>{const w=e=>e&&e.checkVisibility({visibilityProperty:true})&&e.getBoundingClientRect().height>0,h=document.querySelector('#sheet h1'),q=h&&h.getBoundingClientRect(),z=h&&h.nextElementSibling.getBoundingClientRect();
  return{on:document.querySelector('#shade').classList.contains('on'),h:w(h)?h.textContent:'',xy:q&&[q.x,q.y,q.width,q.height,z.y].map(x=>Math.round(x*2)/2).join(),guz:[...document.querySelectorAll('#sheet button')].filter(w).map(e=>e.textContent),wst:document.querySelector('#sheet').className}});

// zdanie o słabym internecie: [od razu, po 7 s] (animacje przesunięte, bez czekania)
const slaby=(p,co)=>p.evaluate(co=>{const s=()=>{const e=document.querySelector(co),x=e&&getComputedStyle(e,'::after');return x&&/Internet jest słaby/.test(x.content)?+x.opacity:-1},a=s();document.getAnimations().forEach(x=>{try{x.currentTime=7000}catch(e){}});return[a,s()].join()},co);
// 2. nowa osoba: napis przed kodem, potem przyciski w tym samym układzie
for(const vp of[{width:390,height:844},{width:320,height:568}]){const n=vp.width+' px: ',{c,p,bl,naraz,pusc}=await telefon({vp}),przed=await ekran(p);ok(/Trening i makro/.test(przed.h)&&!przed.guz.length,n+'powitanie widać, zanim dojdzie kod, a przycisków jeszcze nie ma');
const sl=await slaby(p,'.wst .wel>div');ok(sl==='0,0.7',n+'po 6 s pod napisem jest zdanie o słabym internecie ('+sl+')');
ok(RAZEM?naraz.join()==='ui/start':naraz.length>20,n+(RAZEM?'na kod idzie jedno pytanie: '+naraz:naraz.length+' części pobiera się, zanim doszedł ui/app.js'));
pusc();await p.waitForSelector('#sheet [data-a=obGo]');const po=await ekran(p);ok(po.guz.length>=3&&po.wst==='full','przyciski doszły: '+po.guz.filter(Boolean).join(', '));ok(po.h===przed.h&&po.xy===przed.xy,`napis stoi w tym samym miejscu (${przed.xy} i ${po.xy})`);
await p.waitForTimeout(400);await p.locator('#sheet [data-a=obGo][data-t=trening]').tap();await p.waitForTimeout(500);ok(!(await ekran(p)).on&&await p.locator('#nav [data-t=trening][aria-current=true]').count()===1,'„Zacznij trening” zamyka powitanie i otwiera Trening');
ok(!bl.length,n+'bez błędów '+bl.slice(0,2).join(' | '));await c.close()}

// 3. kto ma tu już wpisy albo przyszedł z linkiem, nie widzi powitania ani przez chwilę
for(const[n,o]of[['wpisy w telefonie',{ls:{'fit.v1':stan,'fit.zdr':'1'}}],['powitanie już było',{ls:{'fit.zdr':'1'}}],['link „Podaj”',{hash:'#p=abc'}]]){const{c,p,bl,naraz,pusc}=await telefon(o),przed=await ekran(p);ok(!przed.on&&!przed.h,n+': powitania nie ma');const sl=await slaby(p,'#v');ok(sl==='0,0.7',n+': po 6 s bez kodu zdanie o słabym internecie zamiast pustego ekranu ('+sl+')');pusc();await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(400);ok(await slaby(p,'#v')==='-1,-1',n+': po wczytaniu zdania nie ma');
if(o.ls)ok(!(await ekran(p)).on,n+': po wczytaniu też nie');await c.close()}

// 4. pamięć strony wyczyszczona, a wpisy zostały w bazie telefonu: powitanie znika samo i nie zasłania dziennika
{const{c,p,bl,pusc}=await telefon({ls:{'fit.v1':stan,'fit.zdr':'1'}});pusc();await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(1500);await p.evaluate(()=>localStorage.clear());await p.goto('about:blank');await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(600);
const e=await ekran(p),dni=await p.evaluate(()=>Object.keys((zapisane()).days||{}).length);ok(dni?!e.on:/Trening i makro/.test(e.h)&&e.guz.length>=3,dni?'wpisy wróciły z bazy telefonu, powitanie zeszło':'wpisów nie ma, jest zwykłe powitanie z przyciskami');ok(!bl.length,'bez błędów '+bl.slice(0,2).join(' | '));await c.close()}
// 5. pliki urywają się w trakcie: strona wczytuje się jeszcze raz sama, ale nie bez końca. „Jak Safari”: przeglądarka pamięta porażkę pliku i nie prosi o niego, dopóki nie przyjdzie przez fetch
await Promise.all([['jeden plik urwany trzy razy',3,CZESC],['jak Safari, jeden plik',-1,CZESC],['jak Safari, wiele plików',-1,WIELE],['co drugi plik urwany raz',1,WIELE],['sieci nie ma przez 4 s',0,/./],['plik, którego nie ma wcale',1e9,CZESC],['wpisy w telefonie i urwany plik',3,CZESC,{'fit.v1':stan,'fit.zdr':'1','fit.ver':(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1]}]].map(async([n,ile,re,ls])=>{
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'}),p=await c.newPage(),raz=new Map;let otw=0,nie=0,nr=0;await c.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.abort());
if(ls){await p.goto(URL0+'manifest.webmanifest');await p.evaluate(l=>{for(const k in l)localStorage.setItem(k,l[k])},ls)}
p.on('framenavigated',f=>{if(f===p.mainFrame())otw++});await c.route(u=>u.href.startsWith(URL0)&&re.test(u.pathname),r=>{const q=r.request(),k=q.url(),x=raz.get(k)||0;if(q.method()==='HEAD')return nie?r.abort('internetdisconnected'):r.continue();if(!ile){if(/\.js/.test(k)&&++nr===12){nie=1;setTimeout(()=>{nie=0},4000)}return nie?r.abort('internetdisconnected'):r.continue()}if(ile<0){if(q.resourceType()!=='fetch')return x>1?r.continue():r.abort('connectionreset');raz.set(k,x+1);return x?r.continue():r.abort('connectionreset')}raz.set(k,x+1);return x<ile?r.abort('connectionreset'):r.continue()});
await p.goto(URL0,{waitUntil:'commit'});if(ile>99){await p.waitForTimeout(8500);const g=[...raz.values()][0];ok(otw===1&&g>2&&g<8,`${n}: strona się nie wczytuje w kółko (wczytań: ${otw}), a o plik pyta co dwie sekundy (${g})`)}else{const t0=Date.now(),jest=await p.waitForSelector(ls?'#nav [aria-current=true]':'#sheet [data-a=obGo]',{timeout:15000}).then(()=>1,()=>0);ok(jest&&otw<5,`${n}: Szlif otwiera się sam po ${((Date.now()-t0)/1000).toFixed(1)} s, wczytań strony ${otw}`)}await c.close()}));
await b.close();console.log(fails?fails+' BŁĘDÓW':'Wszystko dobrze');process.exit(fails?1:0)})();
