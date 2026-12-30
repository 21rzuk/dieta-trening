// Test: komunikaty, gdy coś się nie uda. Każdy mówi, co się stało i co zrobić, a długi nie znika przed przeczytaniem. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/komunikaty.js [light|dark]   ZDJ=folder: zrzuty ekranów
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const url=process.env.URL0||'http://localhost:8123/',DZIS=new Date().toLocaleDateString('sv');
const DANE={settings:{setup:1,kcal:2200,p:140,f:70,c:250,u:1},days:{[DZIS]:{id:DZIS,items:[{id:'i1',meal:0,name:'Płatki owsiane',g:60,kcal:220,p:8,f:4,c:36}],u:1}},workouts:{},routines:{},foods:{},favs:{},savedAt:1};
(async()=>{const b=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']}),errs=[];
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block',timezoneId:'Europe/Warsaw',locale:'pl-PL'});
await c.addInitScript(s=>{localStorage.removeItem('fit.szkic');localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify(DANE));
await c.route(/openfoodfacts\.org/,r=>r.abort());
const nowa=async(przed)=>{const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>errs.push(e.message));if(przed)await p.addInitScript(przed);await p.goto(url);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(900);return p};
const tap=async(p,s,ms=600)=>{await p.locator(s).first().click();await p.waitForTimeout(ms)},tx=async(p,s)=>(await p.locator(s).first().innerText()).replace(/\s+/g,' ').trim(),widac=p=>p.evaluate(()=>document.querySelector('#toast').classList.contains('on')),zdj=async(p,n)=>{if(process.env.ZDJ)await p.screenshot({path:process.env.ZDJ+'/'+n+'.png'})};
const dane=async p=>{await tap(p,'[data-a=settings]');await tap(p,'#sheet [data-s=dane]')},kop=async(p,t)=>{await p.fill('#imt',t);await tap(p,'[data-a=impGo]',350);return tx(p,'#toast span')};

// 1. telefon nie zapisuje: komunikat z przyciskiem, który od razu robi kopię
{const p=await nowa(()=>{globalThis.psuj=0;const s=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(globalThis.psuj)throw new DOMException('pełno','QuotaExceededError');return s.call(this,k,v)};Object.defineProperty(globalThis,'indexedDB',{value:undefined})});
await p.evaluate(()=>{globalThis.psuj=1});await tap(p,'[data-a=settings]');await tap(p,'#sheet [data-s=dieta]');await tap(p,'#sheet .top [data-a=close]');
await tap(p,'#nav [data-t=trening]');await tap(p,'#nav [data-t=dieta]');
await p.evaluate(()=>document.querySelector('.fr, .it, [data-a=edit], [data-a=item]'));
if(!await widac(p)){await p.evaluate(async()=>{const v=document.querySelector('script[src*="app.js"]').src.split('v=')[1],m=await import('./platform/store.js?v='+v);m.persist()});await p.waitForTimeout(500)}
const t=await tx(p,'#toast');ok(/^Telefon nie zapisuje wpisów\. Zrób ich kopię, zanim zamkniesz Szlif Zrób kopię$/i.test(t),'nieudany zapis: '+t);await zdj(p,'1-zapis');
const[d]=await Promise.all([p.waitForEvent('download'),p.locator('#toast button').click()]);ok(/^szlif-\d{4}-\d\d-\d\d\.json$/.test(d.suggestedFilename()),'  przycisk od razu robi kopię '+d.suggestedFilename());await p.waitForTimeout(500);
await dane(p);ok(/Telefon nie zapisuje teraz wpisów\. Zrób ich kopię/.test(await tx(p,'#sheet')),'  to samo stoi w Ustawieniach › Dane');await p.close()}

// 2. wczytanie kopii: pusto, obcy tekst, ucięty plik
{const p=await nowa(),przed=await p.evaluate(()=>localStorage['fit.v1']);await dane(p);await tap(p,'#sheet [data-a=imp]');
ok(/^Najpierw wybierz plik albo wklej kopię$/.test(await kop(p,'  ')),'nic nie wybrano: mówi, co zrobić');
ok(/^To nie jest kopia ze Szlifu/.test(await kop(p,'lista zakupów')),'obcy tekst: to nie jest kopia ze Szlifu');await zdj(p,'2-obcy');
const t=await kop(p,JSON.stringify(DANE).slice(0,-60));ok(/uszkodzona, nic się nie zmieniło\. Wybierz inną$/.test(t),'ucięta kopia: '+t);await zdj(p,'3-ucieta');
await p.waitForTimeout(2700);ok(await widac(p),'  po trzech sekundach dalej ją widać');await p.waitForTimeout(2200);ok(!await widac(p),'  po pięciu już nie');
ok(await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['fit.v1']).days))===JSON.stringify(JSON.parse(przed).days),'  a wpisy są bez zmian');
ok(/^Najpierw/.test(await kop(p,'')),'krótki komunikat');await p.waitForTimeout(3300);ok(!await widac(p),'  znika po niecałych trzech sekundach');await p.close()}

// 3. bez internetu: szukanie w bazie, nieznany kod, pierwsze zdjęcie paragonu
{const p=await nowa();await p.evaluate(()=>{const e=document.querySelector('.plb [data-k=m1]');if(e&&e.getAttribute('aria-pressed')!=='true')e.click()});await tap(p,'.pls [data-a=add]');await p.fill('#q','qwertyzupa');await p.waitForSelector('#sheet [data-a=online]');await tap(p,'#sheet [data-a=online]',900);
ok(/^Baza online nie odpowiada\. Sprawdź internet\. Spróbuj ponownie$/i.test(await tx(p,'#on')),'baza online: co się stało i przycisk');await zdj(p,'4-baza');
await tap(p,'#sheet [data-a=online]',150);ok(await p.locator('#on .spin').count()===1,'  „Spróbuj ponownie”: widać, że szuka');await p.waitForTimeout(900);ok(/^Baza online dalej nie odpowiada\. Sprawdź internet\. Spróbuj ponownie$/i.test(await tx(p,'#on')),'  i mówi, że dalej nic: '+await tx(p,'#on'));
await tap(p,'#sheet [data-a=skan]');await p.fill('#code','5901234567899');await tap(p,'[data-a=codeGo]',1500);ok(/internet nie odpowiada/.test(await tx(p,'#sheet'))&&await p.locator('#sheet [data-a=newFood]').count()>0,'nieznany kod: internet albo wpisz ręcznie');await zdj(p,'5-kod');
await tap(p,'#sheet [data-a=kodZn]',150);ok(await p.locator('#scst .spin').count()===1,'  „Spróbuj ponownie”: widać, że szuka');await p.waitForTimeout(900);ok(/internet dalej nie odpowiada/.test(await tx(p,'#sheet'))&&!await widac(p),'  „Spróbuj ponownie” dalej bez internetu: mówi to w tym samym miejscu i nie zasłania przycisków');await zdj(p,'5b-kod');
await tap(p,'#sheet .top [data-a=close]');await c.route(/vendor\//,r=>r.abort());await tap(p,'.pls [data-a=add]');await tap(p,'[data-a=skan]');await tap(p,'[data-a=skan][data-k=paragon]');
await p.setInputFiles('#prf',__dirname+'/paragon-przyklad.jpg');await p.waitForFunction(()=>/internet/.test(document.querySelector('#prst').textContent),null,{timeout:30000}).catch(()=>{});const t=await tx(p,'#prst');ok(/^Do pierwszego zdjęcia potrzebny jest internet\. Połącz się i wybierz zdjęcie jeszcze raz\.$/.test(t),'paragon: '+t);await zdj(p,'6-paragon');await p.close()}
// 3a. sieć, która przyjęła pytanie i milczy (piwnica): tekst licencji mówi, że się wczytuje, a potem kończy się zdaniem
{const p=await nowa();await c.route(/LICENSE/,()=>{});await p.evaluate(()=>document.querySelector('[data-a=settings]').click());await p.waitForTimeout(500);await tap(p,'#sheet [data-a=settings][data-s=info]',500);await tap(p,'#sheet [data-a=lic]',500);await tap(p,'#sheet [data-a=licShow]',300);
ok(await p.locator('#lct .spin').count()===1,'licencja bez odpowiedzi sieci: widać, że się wczytuje');await p.waitForTimeout(6300);ok(await p.locator('#sheet [data-a=licShow]').count()>3&&/bez internetu/.test(await tx(p,'#toast')),'  po 6 s znowu lista i zdanie o internecie: '+await tx(p,'#toast'));await c.unroute(/LICENSE/);await p.close()}
// 3aa. komunikat z „Cofnij” w arkuszu, który cały mieści się na ekranie, nie leży na jego przycisku: spod niego nie dałoby się go wysunąć
{const p=await nowa(),lezy=s=>p.evaluate(s=>{const t=document.querySelector('#toast.on').getBoundingClientRect();return[...document.querySelectorAll('#sheet '+s)].some(e=>{const r=e.getBoundingClientRect();return r.bottom>t.top&&r.top<t.bottom})},s);await p.setViewportSize({width:375,height:667});await tap(p,'#nav [data-t=trening]');await tap(p,'[data-a=zpNew]');await p.fill('#zpt','push: ława 4x6, OHP 3x8, rozpiętki 3x12');await p.waitForTimeout(900);
await p.locator('#sheet .row',{hasText:'Wyciskanie sztangi na ławce'}).first().click();await p.waitForTimeout(400);await tap(p,'#sheet [data-a=zpDel]');ok(/^Usunięto ćwiczenie/.test(await tx(p,'#toast'))&&await p.locator('#sheet [data-a=zpAlt]').count()>1&&!await lezy('[data-a=zpAlt]')&&!await lezy('[data-a=zpSave]'),'„Usunięto ćwiczenie” nie zasłania „Tak” przy następnym ani „Zapisz”');await zdj(p,'8-plan');await p.close()}
// 3b. duża baza dochodzi po odpowiedzi z sieci: lista rysuje się jeszcze raz, a odpowiedź zostaje; inne słowa to znów sam przycisk
{const p=await nowa();let puść;const stop=new Promise(o=>{puść=o});await c.route(/produkty\.txt/,async r=>{await stop;await r.continue()});await p.reload();await p.waitForSelector('#nav [aria-current=true]');await p.evaluate(()=>{const e=document.querySelector('.plb [data-k=m1]');if(e&&e.getAttribute('aria-pressed')!=='true')e.click()});
await tap(p,'.pls [data-a=add]');await p.fill('#q','qwertyzupa');await p.waitForSelector('#sheet [data-a=online]');ok(/Wczytuję/.test(await tx(p,'#fl')),'duża baza jeszcze idzie');await tap(p,'#sheet [data-a=online]',900);const t=await tx(p,'#on');puść();await p.waitForFunction(()=>!/Wczytuję/.test(document.querySelector('#fl').innerText));await p.waitForTimeout(400);
ok(/^Baza online nie odpowiada/.test(t)&&await tx(p,'#on')===t,'  a gdy dojdzie, odpowiedź bazy online dalej stoi');await p.fill('#q','qwertyzupy');await p.waitForTimeout(600);ok(/^Szukaj w bazie online$/i.test(await tx(p,'#on')),'  po zmianie słów znowu sam przycisk');await c.unroute(/produkty\.txt/);await p.close()}
// 4. część aplikacji się nie wczytała: przycisk próbuje jeszcze raz, a wpisane słowa zostają i od razu działają
{const p=await nowa();await c.route(/ui\/rozumie\.js/,r=>r.abort());await p.evaluate(()=>{const e=document.querySelector('.plb [data-k=m1]');if(e&&e.getAttribute('aria-pressed')!=='true')e.click()});await tap(p,'.pls [data-a=add]');await p.fill('#q','dwa jajka');await p.waitForTimeout(700);
const t=await tx(p,'#toast');ok(/^Nie wczytała się część Szlifu\. Sprawdź internet Spróbuj ponownie$/i.test(t),'brakuje części: '+t);await zdj(p,'7-czesc');await tap(p,'#toast button',900);ok(await widac(p)&&/^Nie wczytała/.test(await tx(p,'#toast')),'  dalej bez internetu: to samo zdanie');
await c.unroute(/ui\/rozumie\.js/);await tap(p,'#toast button',1500);ok(await p.locator('#zdl .row').count()>0&&await p.inputValue('#q')==='dwa jajka','  z internetem: jeden przycisk i „dwa jajka” są na liście');await p.close()}
errs.splice(0,errs.length,...errs.filter(e=>!/dynamically imported/.test(e)));ok(!errs.length,'bez błędów '+errs.slice(0,2).join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.log('CRASH '+e.message);process.exit(1)});
