// Test: paragon → „Kupione ostatnio”. Najpierw rdzeń w Node (linie, skróty, terminy), potem przejście w przeglądarce: wklejony tekst,
// sprawdzenie, poprawka, dodanie, „+”, Cofnij, pamięć poprawek, kopia i wygasanie. Paragony i zakupy są zmyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/paragon.js [light|dark]
require('./dzien'); // „dziś” także wtedy, gdy test idzie nocą
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const PAR=`SKLEP TESTOWY SP. Z O.O.
00-001 WARSZAWA UL. ZMYŚLONA 1
NIP 0000000000
PARAGON FISKALNY
SerekWiejski200g C 1 x2,99 2,99C
JogNaturalny400g C 2 x3,49 6,98C
OPUST -1,00C
5,98
Banany luz C 0,850 x5,99 5,09C
MigdałyŁusk200g C 1 x9,99 9,99C
Zorblax Kwiku 90g B 1 x4,00 4,00B
Płyn do naczyń 1l A 1 x6,99 6,99A
SUMA PTU 3,10
SUMA PLN 34,04
KARTA 34,04
${D(-1)} 12:00`;
(async()=>{
/* rdzeń */
const V=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8').match(/const V = '([^']+)'/)[1],imp=f=>import(pathToFileURL(path.join(__dirname,'..',f)).href+'?v='+V);
const P=await imp('core/paragon.js');
// słownik nazw z kas wskazuje produkty po nazwie: po zmianie nazwy w bazie wpis przestałby działać po cichu
const {NAZWY}=await imp('core/paragon-nazwy.js'),{nz}=await imp('core/util.js');
const LP=fs.readFileSync(path.join(__dirname,'../produkty.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')).filter(a=>a.length>=6).map(a=>({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:''))}));
const IX=P.indeks(P.listy({L:LP})),brak=NAZWY.split('\n').map(l=>l.split('|')[0]).filter(n=>!IX.N.has(n));
ok(!brak.length,'słownik nazw: każdy produkt jest w bazie '+brak.join(', '));
const traf=n=>{const m=P.dopasuj(n,IX,1)[0];return m?nz(m.f.name):''};
for(const[n,re]of[['MigdKalif200g',/^migdaly kalifornijskie/],['Limetki szt.',/^limonka/],['Guma Orbit 14g',/^guma do zucia bez cukru/],['Napój Cola Zero 1l',/zero/],['Cebula czerwona luz',/^cebula/]])ok(re.test(traf(n)),'skrót „'+n+'” → '+traf(n));
ok(P.nieJedzenie('Płyn d/naczyń 1l')&&!P.nieJedzenie('Płynny miód')&&!P.nieJedzenie('Sadzone jajko'),'chemia osobno, miód i jajko zostają');
ok(P.pozycje(PAR).join('|')==='SerekWiejski200g|JogNaturalny400g|Banany luz|MigdałyŁusk200g|Zorblax Kwiku 90g|Płyn do naczyń 1l','linie: 6 produktów bez rabatu, podatku i płatności');
const wiersze=PAR.split('\n'),naz=P.pozycje(PAR);
const osobno=[...wiersze.slice(0,4),...naz,'SUMA PLN','2,99C','6,98C','5,09C','9,99C','4,00B','6,99A','34,04'].join('\n');
ok(P.pozycje(osobno).join('|')===naz.join('|'),'nazwy i ceny w osobnych blokach (tekst skopiowany z iPhone\'a)');
ok(P.pozycje('Lista: kup coś\n12,00').length<=1&&P.pozycje('').length===0,'pusty tekst: nic');
ok(P.dataZakupow(PAR)===D(-1),'data zakupów z paragonu');
ok(P.termin('Pierś z kurczaka surowa')===4&&P.termin('Jogurt naturalny')===10&&P.termin('Banan')===7&&P.termin('Mieszanka warzyw mrożona')===60,'jak długo rzecz zostaje na liście');
ok(P.nieJedzenie('Płyn do naczyń 1l')&&!P.nieJedzenie('Płatki owsiane'),'nie-jedzenie');
ok(P.klucz('Pistacje Prażone')===P.klucz('P1stacje Praż0ne'),'klucz pamięci znosi pomyłki czytnika');
/* przeglądarka */
const scheme=process.argv[2]||'light',b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',body:'{"status":0}'}));
const it=(name,g,k)=>({id:'t'+name,meal:0,name,g,kcal:k*g/100,p:5,f:1,c:4});
const SEED={settings:{},days:{[D(-1)]:{id:D(-1),items:[it('Owsianka testowa',300,100)]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()};
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')},JSON.stringify(SEED));
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto((process.env.URL0||'http://localhost:8123/'));await p.waitForTimeout(600);
const tap=require('./stuk')(p),stan=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),shot=n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`});
const h2=()=>p.locator('#sheet .top h2').innerText(),kup=async()=>Object.values((await stan()).bought||{}).filter(x=>!x.off).map(x=>x.name);
const wklej=async t=>{await tap('[data-a=parPaste]');await p.fill('#prt',t);await tap('[data-a=parGo]')};
await tap('[data-a=add][data-m="0"]');await tap('[data-a=skan]');
ok(await p.locator('.skt [data-k=kod][aria-pressed=true]').count()===1&&await p.locator('#cam').count()===1,'„Skanuj kod lub paragon”: najpierw kod kreskowy');
await tap('.skt [data-k=paragon]');ok(await p.locator('#cam').count()===0,'zakładka Paragon: aparat wyłączony');await shot('60-paragon');
await wklej('123\n4,56');ok(/Nie widzę/.test(await p.locator('#prst').innerText()),'tekst bez produktów: komunikat zamiast pustego ekranu');
await p.fill('#prt',PAR);await tap('[data-a=parGo]');await p.waitForSelector('#parok',{timeout:15000});
const sek=async t=>p.locator('.fh',{hasText:t}).evaluate(e=>e.nextElementSibling.innerText).catch(()=>'');
const roz=await sek('Rozpoznane'),spr=await sek('Do sprawdzenia');
ok(/wiejski/i.test(roz)&&/banan/i.test(roz)&&/migda/i.test(roz)&&/jogurt/i.test(roz),'rozpoznane: serek, banany, migdały, jogurt');
ok(/Zorblax/.test(spr),'nieznana nazwa w „Do sprawdzenia”');
ok(/Pominięte: 1/i.test(await p.locator('[data-a=parPom]').innerText()),'płyn do naczyń pominięty');
await shot('61-sprawdz');
ok(await p.evaluate(()=>{const a=document.querySelector('#parok').getBoundingClientRect();return a.bottom<=innerHeight&&a.top>0}),'przycisk zapisu widoczny bez przewijania');
// rozwinięcie nie przesuwa wiersza (po tym, jak wiersze wpadną na miejsce)
await p.waitForTimeout(900);
const y0=(await p.locator('[data-a=parOpen]').first().boundingBox()).y;await tap('[data-a=parOpen]');await p.waitForTimeout(50);
ok(Math.abs((await p.locator('[data-a=parOpen]').first().boundingBox()).y-y0)<1&&await p.locator('.prc').count()>=2,'stuknięcie rozwija propozycje, wiersz stoi w miejscu');
await shot('62-propozycje');await tap('[data-a=parOpen]');
// ręczne wyszukanie dla nieznanej nazwy
await p.locator('.prw',{hasText:'Zorblax'}).locator('[data-a=parFind]').click();
ok(/Zorblax/i.test(await h2()),'„Szukaj”: zwykłe okno Dodaj z nazwą z paragonu');
await p.fill('#q','ciastka maślane');await tap('#fl [data-a=pick]');
ok(/Ciastka maślane/.test(await p.locator('.prw',{hasText:'Zorblax'}).innerText())&&await h2()&&await p.locator('#parok').count()===1,'wybrany produkt wraca na ekran sprawdzenia');
ok(await p.locator('.prw.rus .pn2',{hasText:'Zorblax'}).count()===1&&await p.locator('.prw.do').count()===0&&/sprawdzone/i.test(await p.locator('#parn').innerText()),'sprawdzona linia skreślona, licznik do sprawdzenia pusty');
// zamknięcie nie gubi pracy
await tap('[data-a=close]');await tap('[data-a=add][data-m="0"]');await tap('[data-a=skan]');ok(await p.locator('[data-a=parBack]').count()===1,'zamknięte sprawdzanie: „Wróć do sprawdzania”');await tap('[data-a=parBack]');
ok(/\(5\)/.test(await p.locator('#parok').innerText()),'do dodania 5 produktów');
await tap('#parok');
ok((await p.locator('#fl .fh').first().innerText()).toLowerCase()==='kupione ostatnio'&&(await kup()).length===5,'„Kupione ostatnio” na górze Dodaj, 5 produktów');
await shot('63-kupione');
let s=await stan();const X=Object.values(s.bought);
ok(X.every(x=>x.d===D(-1)&&x.x>x.d)&&!JSON.stringify(s).includes('34,04')&&!JSON.stringify(s).includes('NIP'),'zapisana data zakupów i termin, bez treści paragonu');
ok(Object.keys(s.par).length===1&&Object.values(s.par)[0].f.name==='Ciastka maślane','pamięć tylko dla poprawionej linii');
await tap('#toast button');ok((await kup()).length===0&&await p.locator('#parok').count()===1,'Cofnij: lista pusta, wraca sprawdzanie');await tap('#parok');
// jedno stuknięcie dodaje do posiłku, rzecz zostaje na liście
await tap('#fl [data-a=quick]');s=await stan();ok(s.days[D(0)].items.length===1&&Object.keys(s.bought).length===5,'„+” dodaje do posiłku, rzecz zostaje na liście (bez ilości)');
await p.fill('#q','banan');ok(/kupione/i.test(await p.locator('#fl .row').first().innerText()),'szukanie: kupione na początku z plakietką');
await tap('#fl [data-a=pick]');await tap('[data-a=kupDel]');ok(!(await kup()).some(n=>/banan/i.test(n)),'„Usuń z kupionych” w oknie porcji');
await tap('#toast button');ok((await kup()).length===5,'Cofnij usunięcie');
// drugi raz ten sam paragon z pomyłką czytnika: pamięć
await tap('[data-a=skan]');await wklej(PAR.replace('Zorblax Kwiku','Zorb1ax Kwiku'));await p.waitForSelector('#parok');
ok(/Zorb1ax/.test(await sek('Rozpoznane'))&&!/Zorb1ax/.test(await sek('Do sprawdzenia')),'następnym razem poprawiona nazwa jest rozpoznana');
await p.locator('.prw',{hasText:'Zorb1ax'}).locator('[data-a=parOpen]').click();await p.locator('.prw',{hasText:'Zorb1ax'}).locator('[data-j="-1"]').click();
ok(/\(4\)/.test(await p.locator('#parok').innerText()),'Pomiń: o jeden mniej');await tap('#parok');
// wygasanie, kopia, usunięcie danych
await p.evaluate(d=>{const s=JSON.parse(localStorage['fit.v1']);for(const k in s.bought)s.bought[k].x=d;s.savedAt=Date.now()+1e6;localStorage['fit.v1']=JSON.stringify(s)},D(-1));
await ctx.addInitScript(()=>{});await p.evaluate(()=>indexedDB.deleteDatabase('fit'));await p.reload();await p.waitForTimeout(500);
await tap('[data-a=add][data-m="0"]');ok(!/kupione ostatnio/i.test(await p.locator('#fl').innerText()),'po terminie znikają same');
// iPhone: niewidoczny przełącznik nad przyciskiem (drgnięcie) przekazuje stuknięcie dalej, dokładnie raz
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push('PAGEERR '+e.message));await p2.addInitScript(()=>Object.defineProperty(HTMLInputElement.prototype,'switch',{value:false,writable:true}));
await p2.goto(p.url());await p2.waitForTimeout(500);await posilek(p2,0);await p2.locator('[data-a=add][data-m="0"]').click();await p2.locator('[data-a=skan]').click();if(await p2.locator('.skt [data-k=paragon]').getAttribute('aria-pressed')!=='true')await p2.locator('.skt [data-k=paragon]').click();
await p2.evaluate(()=>{navigator.clipboard.readText=async()=>''});await p2.locator('[data-a=parPaste]').click();await p2.fill('#prt',PAR);await p2.waitForTimeout(340);await p2.locator('[data-a=parGo]').click();await p2.waitForSelector('#parok');await p2.waitForTimeout(900);
await p2.locator('.prs .hs').tap();await p2.waitForTimeout(600);const ile=()=>p2.evaluate(d=>(JSON.parse(localStorage['fit.v1']).days[d]||{items:[]}).items.length,D(0)),i0=await ile();
await p2.locator('.row.qa>.hs').first().tap();await p2.waitForTimeout(200);ok(await ile()===i0+1&&await p2.locator('#fl pas-n').count()===1&&await p2.locator('#fl pas-n+.hs').count()===0,'z przełącznikiem iPhone’a: „Dodaj do kupionych” i „+” działają, jedna pozycja na stuknięcie');
// Safari: dotyk na przełączniku nie przewija sam, a po ruchu i tak klika (CheckboxSwitch.cpp). Udaję to: preventDefault na touchstart i sztuczne kliknięcie po touchend, jeśli nikt go nie odwołał
await p2.evaluate(()=>{document.addEventListener('touchend',e=>{if(e.target.matches('.hs input')&&!e.defaultPrevented)e.target.click()});addEventListener('touchstart',e=>{if(e.target.matches('.hs input'))e.preventDefault()},{passive:false})});
const cd=await ctx.newCDPSession(p2),gest=async(sel,dy)=>{const q=await p2.locator(sel).boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2,T=(type,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
  await T('touchStart',y);for(let i=1;i<=6&&dy;i++){await T('touchMove',y+dy*i/6);await p2.waitForTimeout(16)}await T('touchEnd');await p2.waitForTimeout(700)},top=()=>p2.evaluate(()=>document.querySelector('#sheet').scrollTop);
await p2.evaluate(()=>{document.querySelector('#sheet').style.maxHeight='500px'});
const i1=await ile(),t0=await top();await p2.evaluate(()=>{document.querySelector('.row.qa:nth-child(2)>.hs').firstChild.dataset.stary=1});await gest('.row.qa:nth-child(2)>.hs',-120);ok(await ile()===i1&&await top()>t0+90,'palec zaczyna na „+” i przesuwa: lista się przewija, nic się nie dodaje');ok(await p2.locator('.hs [data-stary]').count()===0,'po geście przełącznik jest nowy');
await p2.evaluate(()=>document.querySelector('.row.qa:nth-child(3)>.hs').scrollIntoView({block:'center'}));
await gest('.row.qa:nth-child(3)>.hs',0);ok(await ile()===i1+1,'stuknięcie bez ruchu dodaje raz');
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e);process.exit(2)});
