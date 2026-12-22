// Test całej aplikacji na ekranie wielkości iPhone'a. Baza Open Food Facts i aparat są podstawione.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/walkthrough.js [light|dark]
// Potrzebny Playwright i Chrome (zmienna CHROME wskazuje plik przeglądarki).
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),os=require('os');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',CAM=path.join(__dirname,'kod-kreskowy.mjpeg');
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
const URL0='http://localhost:8123/';
const P=(code,name,brand,kcal,p,f,c,sq)=>({code,product_name:name,brands:brand,serving_quantity:sq,nutriments:{'energy-kcal_100g':kcal,proteins_100g:p,fat_100g:f,carbohydrates_100g:c}});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-video-capture='+CAM]});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true,permissions:['camera'],acceptDownloads:true});
await ctx.addInitScript(()=>localStorage.setItem('fit.zdr','1')); // zastrzeżenie zdrowotne potwierdzone (sprawdza je tests/ustawienia.js)
const offCalls=[];let offline=false;
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),route=>{
  if(offline)return route.abort();const u=new URL(route.request().url());offCalls.push(u.hostname+u.pathname);
  const json=o=>route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(o)});
  if(u.pathname.includes('search.pl')&&u.searchParams.get('search_terms')==='blokada')return route.fulfill({status:503,contentType:'text/html',headers:{'access-control-allow-origin':'*'},body:'<html>login</html>'});
  if(u.pathname.includes('search.pl'))return json({count:3,products:[P('5900001','Skyr naturalny','Piątnica',64,12,0,4.1,150),P('5900002','Skyr pitny wanilia','Piątnica, Inna',71,8.5,0,9,330),{code:'x',product_name:'Bez wartości'}]});
  if(u.pathname.includes('5900512300108'))return json({status:1,product:P('5900512300108','Mleko łaciate 2%','Mlekpol',50,3.2,2,4.7,250)});
  return route.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'});
});
const aiReqs=[];let aiMode='ok';
const AIOUT={items:[{name:'Jajko sadzone',grams:100,kcal:196,protein:13.6,fat:15,carbs:0.8},{name:'Chleb żytni',grams:70,kcal:170,protein:5.5,fat:1.2,carbs:33}],note:'Najmniej pewny jest tłuszcz do smażenia.'};
await ctx.route(u=>u.hostname==='api.anthropic.com',route=>{const q=route.request(),cors={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'POST, OPTIONS'};
  if(q.method()==='OPTIONS')return route.fulfill({status:204,headers:cors});
  aiReqs.push({url:q.url(),h:q.headers(),body:q.postDataJSON()});
  if(aiMode==='401')return route.fulfill({status:401,contentType:'application/json',headers:cors,body:JSON.stringify({type:'error',error:{type:'authentication_error',message:'invalid x-api-key'}})});
  return route.fulfill({status:200,contentType:'application/json',headers:cors,body:JSON.stringify({id:'msg_test',type:'message',role:'assistant',model:'claude-opus-5-5',content:[{type:'text',text:JSON.stringify(AIOUT)}],stop_reason:'end_turn',stop_sequence:null,usage:{input_tokens:1800,output_tokens:900}})});
});
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const PROMO={updated:D(0),sources:[{store:'Lidl',url:'https://www.lidl.pl/'}],items:[
  {s:'Biedronka',n:'Jaja M, 30 szt.',cat:'nabiał',pr:14.99,u:'opak.',g:1500,off:20,from:D(-1),to:D(2),m:[143,12.5,9.7,0.7],k:['jaj']},
  {s:'Lidl',n:'Filet z piersi kurczaka',cat:'mięso',pr:12.99,u:'kg',g:1000,off:47,from:D(0),to:D(3),cond:'z Lidl Plus',m:[110,23,1.5,0],k:['piers z kurcz','filet z kurcz']},
  {s:'Lidl',n:'Banany',cat:'owoce',pr:2.99,u:'kg',g:1000,off:57,from:D(1),to:D(1),m:[89,1.1,0.3,23],k:['banan']},
  {s:'Lidl',n:'Mleko UHT 3,2% 1 l',cat:'nabiał',pr:1.99,u:'szt.',g:1000,off:40,from:D(-1),to:D(2),m:[61,3.2,3.2,4.7],k:['mleko','mleka']},
  {s:'Lidl',n:'Stara promocja',cat:'owoce',pr:1,u:'kg',from:D(-5),to:D(-1),k:['jablk']}]};
await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(PROMO)}));
await ctx.route(u=>/jsdelivr/.test(u.hostname),r=>{console.log('CDN requested (unexpected)');r.abort()});
// Screen Wake Lock podstawiony, żeby sprawdzić, kiedy aplikacja trzyma ekran włączony
await ctx.addInitScript(()=>{window.__wl=[];Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async t=>{__wl.push('req:'+t);const o={released:false,async release(){o.released=true;__wl.push('rel')},addEventListener(){}};return o}}})});
const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|ERR_INTERNET_DISCONNECTED|status of 503/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto(URL0);await p.waitForTimeout(500);
const shot=n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`});
const tap=require('./stuk')(p);
const porzuc=async()=>{await tap('[data-a=finish]');await p.waitForTimeout(500);if(await p.locator('[data-a=zNic]').count())await tap('[data-a=zNic]')}; // trening bez żadnej odhaczonej serii: „Nie zapisuj treningu”
const items=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']).days);
await shot('01-empty');
// 1. produkt z wbudowanej bazy
await tap('[data-a=add][data-m="0"]');await p.fill('#q','jaj');await tap('[data-a=pick]');await p.fill('#g','168');await tap('[data-a=savePortion]');await p.waitForTimeout(150);
ok((await p.locator('#sheet .top h2').textContent())==='Dodaj do: Śniadanie'&&await p.evaluate(()=>document.activeElement&&document.activeElement.id)==='q'&&(await p.locator('#toast').textContent()).includes('Dodano: ')&&Object.values(await items()).reduce((a,d)=>a+d.items.length,0)===1,'po dodaniu arkusz „Dodaj” zostaje otwarty z polem szukania, z komunikatem i cofnięciem');
await tap('#sheet [data-a=close]');
// 2. baza online
await tap('[data-a=add][data-m="3"]');await p.fill('#q','skyr');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=4,null,{timeout:15000});
ok(/Open Food Facts/.test(await p.locator('#on').innerText()),'duża baza produktów w telefonie podpowiada produkty ze sklepów');await shot('02-search');await tap('[data-a=online]');await p.waitForSelector('[data-o]');await shot('03-online');
ok(await p.locator('[data-o]').count()===2,'online: 2 produkty z wartościami, 1 odrzucony');
await tap('[data-o]');ok((await p.inputValue('#g'))==='150','online: porcja z bazy 150 g');await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});
await tap('[data-a=add][data-m="3"]');await p.fill('#q','blokada');await tap('[data-a=online]');await p.waitForSelector('#on [data-a=online]');ok((await p.locator('#on .empty').innerText()).replace(/\u00a0/g,' ').includes('ogranicza'),'online: odmowa serwera pokazana wprost');await tap('[data-a=close]');
// 3. skaner z kamery
await tap('[data-a=add][data-m="0"]');await tap('[data-a=skan]');await p.waitForTimeout(250);await shot('04-scan');
await p.waitForSelector('#g',{timeout:20000});ok((await p.locator('#sheet h2').innerText()).replace(/\u00a0/g,' ').length>2&&!offCalls.some(c=>c.includes('5900512300108')),'skaner: kod z kamery rozpoznany i znaleziony w bazie w telefonie, bez internetu');await shot('05-scanned');
await p.fill('#g','250');await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});
// 3b. czytnik z folderu vendor się nie wczytał: komunikat i pole na cyfry, bez zapasowego CDN (jsDelivr usunięty w 1.18.2)
{const cr=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:true,permissions:['camera'],serviceWorkers:'block'});
  await cr.addInitScript(()=>localStorage.setItem('fit.zdr','1'));let cdn=0;
  await cr.route(u=>/jsdelivr/.test(u.hostname),r=>{cdn++;r.abort()});await cr.route(u=>u.pathname.endsWith('/vendor/barcode-detector.js'),r=>r.abort());
  const pr=await cr.newPage();pr.on('pageerror',e=>errs.push('PAGEERRR '+e.message));await pr.goto(URL0);
  await pr.locator('[data-a=add][data-m="0"]').first().click();await pr.locator('[data-a=skan]').first().click();
  await pr.waitForFunction(()=>/nie załadował/.test(document.querySelector('#scst').textContent),null,{timeout:15000});
  ok(cdn===0&&await pr.locator('.cam').isHidden()&&await pr.locator('#code').count()===1,'czytnik kodów się nie wczytał: komunikat i pole na cyfry, bez zapasowego CDN');
  await cr.close()}
// 4. przeglądarka bez aparatu: komunikat, kod wpisany ręcznie, nieznany kod -> własny produkt -> drugi raz znajduje lokalnie
const bc=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const cc=await bc.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await cc.addInitScript(()=>localStorage.setItem('fit.zdr','1')); // zastrzeżenie zdrowotne potwierdzone (sprawdza je tests/ustawienia.js)
await cc.route(u=>/openfoodfacts\.org/.test(u.hostname),route=>{const u=new URL(route.request().url());offCalls.push('nocam'+u.pathname);
  if(u.pathname.includes('29000000000123'))return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({status:1,product:P('29000000000123','Mleko łaciate 2%','Mlekpol',50,3.2,2,4.7,250)})});
  route.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'})});
const pc=await cc.newPage();pc.on('pageerror',e=>errs.push('PAGEERRC '+e.message));await pc.goto(URL0);const tapc=require('./stuk')(pc);
await tapc('[data-a=add][data-m="1"]');await tapc('[data-a=skan]');await pc.waitForFunction(()=>/aparatu/.test(document.querySelector('#scst').textContent));
await pc.screenshot({path:`${OUT}/${scheme}-06a-nocam.png`});ok(await pc.locator('.cam').isHidden(),'bez aparatu: komunikat i ręczne wpisanie kodu');
await pc.fill('#code','29000000000123');await tapc('[data-a=codeGo]');await pc.waitForSelector('#g');ok((await pc.locator('#sheet h2').textContent()).replace(/\u00a0/g,' ').includes('Mleko'),'kod spoza bazy w telefonie znaleziony w bazie online');await tapc('[data-a=close]');
await tapc('[data-a=add][data-m="1"]');await tapc('[data-a=skan]');await pc.waitForFunction(()=>/aparatu/.test(document.querySelector('#scst').textContent));
await pc.fill('#code','20012345');await tapc('[data-a=codeGo]');await pc.waitForSelector('[data-a=newFood]');await pc.screenshot({path:`${OUT}/${scheme}-06-unknown.png`});
await tapc('[data-a=newFood]');await pc.fill('#fn','Pierogi domowe');await pc.fill('#fk','190');await pc.fill('#fp','6');await pc.fill('#ff','5');await pc.fill('#fc','30');await pc.fill('#fg','250');await tapc('[data-a=saveFood]');await tapc('[data-a=savePortion]');await pc.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});
const n0=offCalls.length;await tapc('[data-a=add][data-m="2"]');await tapc('[data-a=skan]');await pc.fill('#code','20012345');await tapc('[data-a=codeGo]');await pc.waitForSelector('#g');
ok(offCalls.length===n0&&(await pc.locator('#sheet h2').textContent()).replace(/\u00a0/g,' ').includes('Pierogi'),'kod własnego produktu znaleziony w telefonie bez internetu');await tapc('[data-a=savePortion]');await pc.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});
await bc.close();
await p.waitForTimeout(2800);await shot('07-diet');
let d=await items();const today=Object.keys(d)[0];ok(d[today].items.length===3,'3 pozycje w dzienniku: '+d[today].items.map(i=>i.name).join(', '));
const promoSec=p.locator('.sec',{has:p.locator('h2',{hasText:'Promocje'})});
ok(await promoSec.count()===0,'promocje domyślnie wyłączone u nowej osoby');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=promoOn]');await p.waitForTimeout(300);
ok((await promoSec.innerText()).replace(/\u00a0/g,' ').includes('na to, co jesz')&&(await promoSec.locator('.row').first().innerText()).replace(/\u00a0/g,' ').includes('Jaja'),'promocje: na górze to, co jesz (jajka)');
await p.locator('[data-a=promos]').first().click();ok(await p.locator('#sheet .card .row').count()===1,'promocje: zakładka Dla Ciebie (jajka; masło marki Mlekovita nie łapie promocji na mleko)');
await tap('[data-a=promos][data-f=bialko]');ok((await p.locator('#sheet .card .row').first().innerText()).replace(/\u00a0/g,' ').includes('kurczaka'),'promocje: najtańsze białko na górze');await shot('07b-promos');
await tap('[data-a=promos][data-f=all]');ok(await p.locator('#sheet .card .row').count()===4,'promocje: przeterminowane ukryte, przyszłe widoczne');await tap('[data-a=close]');
await tap('[data-a=add][data-m="1"]');await p.fill('#q','piers kurcz');ok((await p.locator('#fl .row').first().innerText()).replace(/\u00a0/g,' ').includes('Promocja: Lidl'),'promocja widoczna przy produkcie w wyszukiwarce, szukanie bez polskich znaków');
await p.fill('#q','zolty');ok((await p.locator('#fl .row').first().innerText()).replace(/\u00a0/g,' ').includes('żółty'),'szukanie bez polskich znaków');
await p.fill('#q','skyr mlekovita');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});ok(!(await p.locator('#fl').innerText()).includes('Promocja'),'promocja na mleko nie przykleja się do marki Mlekovita');
await p.fill('#q','mleko');ok((await p.locator('#fl').innerText()).includes('Promocja: Lidl'),'promocja na mleko widoczna przy mleku');await tap('[data-a=close]');
// 4b. ostatnio jedzone: najpierw to, co zwykle trafia do tego posiłku, z porcją z ostatniego razu; dodanie jednym dotknięciem
await tap('[data-a=add][data-m="3"]');const r0=(await p.locator('#fl .row').first().innerText()).replace(/\u00a0/g,' ');
ok(r0.includes('Skyr')&&r0.includes('ostatnio 150 g'),'ostatnio jedzone: w Przekąskach najpierw skyr, z porcją 150 g');
await tap('#fl [data-a=quick]');await p.waitForTimeout(200);d=await items();
ok(d[today].items.length===4&&await p.locator('#sheet').isVisible()&&await p.locator('#fl .row.qa pas-n').count()===1,'szybkie dodanie: pozycja w dzienniku, lista zostaje otwarta, w miejscu „+” gramy do przesuwania');await shot('07c-quick');
await p.locator('#toast button').click();await p.waitForTimeout(150);d=await items();ok(d[today].items.length===3&&await p.locator('#fl pas-n').count()===0,'szybkie dodanie: Cofnij usuwa pozycję');await tap('[data-a=close]');
// 4c. ulubione: gwiazdka w arkuszu porcji, lista Ulubione na górze, szybkie dodanie, promocje na ulubione
await tap('[data-a=add][data-m="0"]');await p.fill('#q','skyr');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});
ok(await p.locator('#fl .fhint').count()===0,'podpowiedź o gwiazdce tylko bez wpisanego tekstu');await p.fill('#q','');ok(await p.locator('#fl .fhint').count()===1,'podpowiedź o gwiazdce, gdy nie ma jeszcze ulubionych');
await p.fill('#q','skyr');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});
await p.locator('#fl [data-a=pick]').first().click();await p.waitForSelector('#g');const favName=(await p.locator('#sheet h2').textContent()).trim();
await p.fill('#g','150');await tap('#sheet [data-a=fav]');
ok(await p.getAttribute('#sheet [data-a=fav]','aria-pressed')==='true'&&(await p.locator('#toast span').textContent())==='Dodano do ulubionych','gwiazdka dodaje produkt do ulubionych ('+favName+')');await shot('07d-star');await tap('[data-a=close]');
await tap('[data-a=add][data-m="1"]');
ok((await p.locator('#fl .fh').first().textContent())==='Ulubione'&&(await p.locator('#fl .row').first().textContent()).includes(favName)&&await p.locator('#fl .row').first().locator('.st').count()===1&&await p.locator('#fl .fhint').count()===0,'ulubione na górze listy, z gwiazdką');await shot('07e-favs');
let d0=(await items())[today].items.length;await tap('#fl [data-a=quick]');await p.waitForTimeout(200);let dq=(await items())[today].items,lq=dq[dq.length-1];
ok(dq.length===d0+1&&lq.name===favName&&lq.meal===1&&lq.g>0,'ulubiony produkt dodany jednym dotknięciem ('+(lq&&lq.g)+' g)');
await p.locator('#toast button').click();await p.waitForTimeout(150);ok((await items())[today].items.length===d0,'Cofnij usuwa szybko dodany ulubiony');
await p.fill('#q','sky');ok((await p.locator('#fl .row').first().textContent()).includes(favName)&&await p.locator('#fl .row').first().locator('.st').count()===1,'w wyszukiwaniu ulubione są pierwsze');
await p.fill('#q','banan');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});await p.locator('#fl [data-a=pick]').first().click();await p.waitForSelector('#g');await tap('#sheet [data-a=fav]');await tap('[data-a=close]');
await p.locator('[data-a=promos]').first().click();await tap('#sheet [data-a=promos][data-f=dla]');
ok(await p.locator('#sheet .card .row').count()===2&&(await p.locator('#sheet .card .row').first().textContent()).includes('Banany')&&(await p.locator('#sheet .card .row').first().textContent()).includes('pasuje do ulubionych')&&await p.locator('#sheet .card .row').first().locator('.st').count()===1,'promocja na ulubiony produkt na górze Dla Ciebie, z gwiazdką');await shot('07f-promo-fav');await tap('[data-a=close]');
ok((await promoSec.locator('.row').first().textContent()).includes('Banany'),'karta Promocje w Diecie: najpierw promocje na ulubione');
await tap('[data-a=add][data-m="1"]');await p.fill('#q','banan');await p.locator('#fl .row').first().locator('[data-a=pick]').click();await p.waitForSelector('#g');
ok(await p.getAttribute('#sheet [data-a=fav]','aria-pressed')==='true','ulubiony produkt ma zaznaczoną gwiazdkę');await tap('#sheet [data-a=fav]');
ok(await p.getAttribute('#sheet [data-a=fav]','aria-pressed')==='false'&&(await p.locator('#toast span').textContent())==='Usunięto z ulubionych','druga gwiazdka usuwa z ulubionych');await tap('[data-a=close]');
await p.locator('[data-a=promos]').first().click();await tap('#sheet [data-a=promos][data-f=dla]');ok(await p.locator('#sheet .card .row').count()===1,'po usunięciu z ulubionych promocja znika z Dla Ciebie');await tap('[data-a=close]');
// 4d. przygotowanie: typowy czas i temperatura przy produkcie i w liście posiłków; własny sposób z opakowania ma pierwszeństwo
const nbs=x=>String(x).replace(/\u00a0/g,' '),CH='Pierś z kurczaka surowa',chRow=()=>p.locator('[data-a=editItem]',{hasText:CH});
await tap('[data-a=add][data-m="1"]');await p.fill('#q','pierś z kurczaka surowa');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});
await p.locator('#fl [data-a=pick]',{hasText:CH}).first().click();await p.waitForSelector('#g');const pt=nbs(await p.locator('#sheet .prep').textContent());
ok(pt.includes('Przygotowanie')&&pt.includes('Piekarnik · 200°C · 20–25 min')&&pt.includes('Patelnia · średni ogień')&&pt.includes('W środku min. 74°C')&&pt.includes('na opakowaniu może być inaczej'),'przy surowej piersi z kurczaka typowy czas i temperatura (piekarnik, patelnia, airfryer) i temperatura w środku');await shot('07g-prep');
await p.fill('#g','200');await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});await p.waitForTimeout(150);
ok(nbs(await chRow().locator('small.prt').textContent())==='Piekarnik 200°C · 20–25 min','w liście posiłków pod produktem krótko: Piekarnik 200°C · 20–25 min');await shot('07h-prep-row');
await chRow().click();await tap('#sheet .prep [data-a=prepEdit]');await tap('#sheet [data-a=pmeth][data-n=Airfryer]');await p.fill('#pst','190');await p.fill('#pdt','18');await p.fill('#pxt','obrócić w połowie');await shot('07i-prep-edit');await tap('[data-a=prepSave]');await p.waitForTimeout(150);
const pown=await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['fit.v1']).settings.prep));
ok(pown==='{"piers z kurczaka surowa":{"m":"Airfryer","s":"190°C","d":"18 min","x":"obrócić w połowie"}}'&&nbs(await p.locator('#sheet .prep').textContent()).includes('Twój sposóbAirfryer · 190°C · 18 min · obrócić w połowie'),'własny sposób z opakowania: 190 → 190°C, 18 → 18 min, zapisany przy produkcie');await shot('07j-prep-own');
await tap('[data-a=close]');ok(nbs(await chRow().locator('small.prt').textContent())==='Airfryer 190°C · 18 min','w liście posiłków własny sposób zamiast typowego');
await chRow().click();await tap('#sheet .prep [data-a=prepEdit]');await tap('[data-a=prepDel]');await p.waitForTimeout(150);
ok(nbs(await p.locator('#sheet .prep').textContent()).includes('Piekarnik · 200°C')&&(await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['fit.v1']).settings.prep)))==='{}','Usuń mój sposób: wraca typowy');
await tap('[data-a=delItem]');await p.waitForTimeout(150);ok(await chRow().count()===0,'pozycja usunięta, dziennik jak przed testem');
await tap('[data-a=add][data-m="1"]');await p.fill('#q','banan');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});await p.locator('#fl [data-a=pick]').first().click();await p.waitForSelector('#g');
ok(await p.locator('#sheet .prep').count()===0&&nbs(await p.locator('#sheet [data-a=prepEdit]').textContent())==='+ Czas i temperatura przygotowania','produkt bez gotowania (banan): tylko przycisk do własnego wpisu');await tap('[data-a=close]');
// 5. trening
await tap('[data-t=trening]');await tap('[data-a=presets]');await shot('08a-packs');await tap('[data-a=addPack][data-i="0"]');const plan=n=>p.locator('.plb button',{hasText:n}).click();ok(await p.locator('.plb [data-a=trSel]:not([data-id=cardio])').count()===4&&await p.locator('.dk [data-a=start]').count()===1,'gotowy plan dodaje 4 treningi, a na plakacie jest jeden');await shot('08b-plans');await plan('Push');ok(/push/i.test(await p.locator('.plk h2').textContent()),'stuknięcie planu w pasku pokazuje go na plakacie');await tap('[data-a=start][data-id]');
ok(await p.locator('.ex').count()===1&&(await p.locator('.sk [data-p=r]').allTextContents()).join()==='5,5,5,5'&&await p.locator('.exz').count()>=3,'otwarte jest tylko pierwsze ćwiczenie: cztery serie po 5 z planu, reszta to po jednym wierszu');
await p.locator('[data-a=tick]').click();ok(await p.locator('.sk.ok').count()===0&&(await p.locator('#toast').textContent()).includes('Ustaw ciężar'),'ława bez kilogramów: prośba o ciężar zamiast serii „masa ciała”');
await p.locator('input[data-f=w]').fill('80');await p.locator('[data-a=tick]').click();
ok(/^2:[23]\d$/.test(await p.locator('#restt').innerText()),'przerwa po serii na ławce: 2:30 (ciężkie ćwiczenie)');
ok((await p.evaluate(()=>__wl.join(',')))==='req:screen'&&parseFloat(await p.locator('#restp').evaluate(e=>e.style.width))>90,'w czasie przerwy ekran nie gaśnie, pasek postępu przerwy');
await p.waitForTimeout(500);await p.locator('input[data-f=w]').fill('82,5');await p.locator('[data-a=tick]').click();await shot('08-workout');
// 6. trwałość: przeładowanie w trakcie treningu
await p.waitForTimeout(600);await p.reload();await p.waitForTimeout(500);
ok(await p.locator('[data-a=finish]').count()===1,'po ponownym otwarciu aplikacja wraca do trwającego treningu');
ok(await p.locator('.sk.ok').count()===2,'zrobione serie przetrwały przeładowanie');
await tap('[data-a=finish]');await p.waitForTimeout(600);
ok((await p.evaluate(()=>__wl.slice(-1)[0]))==='rel','po treningu blokada ekranu zwolniona');
ok((await p.locator('#sheet h2').textContent())==='Trening zapisany'&&(await p.locator('#sheet .stat').textContent()).includes('serie'),'po treningu podsumowanie: czas, serie, objętość');await shot('08c-summary');
// 7. localStorage wyczyszczony -> dane wracają z IndexedDB
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForTimeout(700);
d=await items();ok(d&&d[today]&&d[today].items.length===3,'po utracie localStorage dane wracają z IndexedDB');
await tap('[data-t=trening]');ok(await p.locator('[data-a=showW]').count()===1,'trening jest w historii');
ok((await p.locator('.plb button',{hasText:'Push'}).textContent()).replace(/\u00a0/g,' ').includes('zrobiony w tym tygodniu'),'plan zrobiony w tym tygodniu jest oznaczony');
// 8. offline
await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);
offline=true;await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
ok(await p.locator('[data-a=add]').count()===4,'aplikacja otwiera się bez internetu');
await tap('[data-a=add][data-m="0"]');await p.fill('#q','mleko');ok(await p.locator('#fl [data-a=pick]').count()>=3,'bez internetu działa wbudowana baza i własne produkty');
await tap('[data-a=online]');await p.waitForSelector('#on [data-a=online]');ok((await p.locator('#on .empty').innerText()).replace(/\u00a0/g,' ').includes('nie odpowiada'),'bez internetu baza online pokazuje jasny komunikat');await shot('09-offline');await tap('[data-a=close]');
await ctx.setOffline(false);offline=false;
// 9. kopia zapasowa i wczytanie na "nowym telefonie"
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dane]');await shot('10-settings');
const [dl]=await Promise.all([p.waitForEvent('download'),tap('[data-a=backup]')]);const file=path.join(os.tmpdir(),'dieta-trening-kopia.json');await dl.saveAs(file);
const bk=JSON.parse(fs.readFileSync(file,'utf8'));ok(bk.days[today].items.length===3&&Object.keys(bk.workouts).length===1,'kopia zawiera dziennik i trening ('+dl.suggestedFilename()+')');
ok(Object.values(bk.favs||{}).filter(x=>!x.off).length===1&&Object.values(bk.favs).some(x=>x.off),'kopia zawiera ulubione (z zapamiętanym odznaczeniem)');
const ctx2=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme});await ctx2.addInitScript(()=>localStorage.setItem('fit.zdr','1'));const p2=await ctx2.newPage();p2.on('pageerror',e=>errs.push('PAGEERR2 '+e.message));
await p2.goto(URL0);await p2.locator('[data-a=settings]').first().click();await p2.locator('[data-a=settings][data-s=dane]').click();await p2.locator('[data-a=imp]').click();await p2.setInputFiles('#imf',file);await p2.locator('[data-a=impGo]').click();await p2.waitForTimeout(400);
ok(await p2.locator('[data-a=editItem]').count()===3,'kopia wczytana na czystym urządzeniu');ok(await p2.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).favs||{}).filter(x=>!x.off).length)===1,'ulubione wczytane z kopii');await ctx2.close();
const nb1=s=>s.replace(/\u00a0/g,' ');
// 9b. progresja: komplet powtórzeń -> następnym razem 2,5 kg więcej
await tap('[data-t=trening]');await plan('Push');await tap('[data-a=start][data-id]');
for(let i=0;i<4;i++){await p.locator('input[data-f=w]').fill('100');await p.locator('input[data-f=r]').fill('8');await p.locator('[data-a=tick]').click();await p.waitForTimeout(500);}
await tap('[data-a=finish]');await p.waitForTimeout(300);ok((await p.locator('#sheet').innerText()).includes('Nowy rekord'),'podsumowanie: nowy rekord na ławce');
const sm=(await p.locator('#sheet').textContent()).replace(/\u00a0/g,' ');ok(sm.includes('Cele na dziś')&&sm.includes('1/1')&&sm.includes('względem poprzedniego treningu Push'),'podsumowanie: zrobione cele i objętość względem poprzedniego treningu');await shot('12a-summary-goals');
await tap('[data-a=wUndo]');ok(await p.locator('[data-a=finish]').count()===1&&nb1(await p.locator('.exz.ok small').innerText())==='100 × 8, 8, 8, 8','podsumowanie: Cofnij zakończenie wraca do treningu');
await tap('[data-a=finish]');await p.waitForTimeout(300);await tap('[data-a=close]');await plan('Push');await tap('[data-a=start][data-id]');
ok((await p.locator('input[data-f=w]').first().inputValue())==='102,5'&&(await p.locator('input[data-f=r]').first().inputValue())==='5','po komplecie powtórzeń aplikacja proponuje 2,5 kg więcej i dół zakresu');
ok(await p.locator('.ex p.up').count()===0&&nb1(await p.locator('.ex p').first().innerText())==='Ostatnio 100 × 8, 8, 8, 8','zwykły krok w górę nie potrzebuje objaśnienia: widać ostatni wynik i nowe serie');await shot('12-progression');
// krok ciężaru dla ćwiczenia (np. wyciąg z płytkami co 5 kg): cel na dziś przelicza się od razu, Domyślny wraca
const nb0=s=>s.replace(/\u00a0/g,' ');
await p.locator('[data-a=exMenu][data-e="0"]').click();ok(nb0(await p.locator('#sheet [data-a=exStep]').textContent())==='Krok ciężaru: 2,5 kg','menu ćwiczenia: krok ciężaru (ława domyślnie 2,5 kg)');
await tap('#sheet [data-a=exStep]');await p.locator('#sheet [data-a=exStepSet][data-n="5"]').click();await p.waitForTimeout(150);
ok((await p.locator('input[data-f=w]').first().inputValue())==='105'&&nb1((await p.locator('.sk').allTextContents()).join())==='105 kg5,105 kg5,105 kg5,105 kg5','krok 5 kg: cel na dziś od razu 105 kg × 5 we wszystkich seriach');
await p.locator('[data-a=exMenu][data-e="0"]').click();await tap('#sheet [data-a=exStep]');await shot('12f-step');await p.waitForTimeout(450);await p.locator('#sheet [data-a=exStepSet][data-n="0"]').click();await p.waitForTimeout(150);
ok((await p.locator('input[data-f=w]').first().inputValue())==='102,5'&&await p.evaluate(()=>Object.keys(JSON.parse(localStorage['fit.v1']).settings.stp||{}).length)===0,'Domyślny krok: cel znowu 102,5 kg');
// „Trzymaj ciężar” w menu ćwiczenia (dział treningowy, 21 gru): cel na dziś bez dokładania kilogramów, drugie stuknięcie wraca do zwykłego celu
await p.locator('[data-a=exMenu][data-e="0"]').click();ok(nb0(await p.locator('#sheet [data-a=exHold]').textContent())==='Trzymaj ciężar: nie','menu ćwiczenia: Trzymaj ciężar (domyślnie nie)');await shot('12g-hold-menu');
await tap('#sheet [data-a=exHold]');await p.waitForTimeout(150);
ok((await p.locator('input[data-f=w]').first().inputValue())==='100'&&(await p.locator('input[data-f=r]').first().inputValue())==='8'&&nb0(await p.locator('.ex p.up').first().textContent()).includes('trzymasz ciężar')&&await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).settings.hold['wyciskanie sztangi na lawce'])===1,'Trzymaj ciężar: cel na dziś 100 kg × 8 zamiast 102,5 kg');await shot('12h-hold-on');
await p.locator('[data-a=exMenu][data-e="0"]').click();ok(nb0(await p.locator('#sheet [data-a=exHold]').textContent())==='Trzymaj ciężar: tak','menu pokazuje włączone trzymanie ciężaru');await tap('#sheet [data-a=exHold]');await p.waitForTimeout(150);
ok((await p.locator('input[data-f=w]').first().inputValue())==='102,5'&&(await p.locator('input[data-f=r]').first().inputValue())==='5'&&await p.evaluate(()=>Object.keys(JSON.parse(localStorage['fit.v1']).settings.hold||{}).length)===0,'Trzymaj ciężar wyłączone: cel znowu 102,5 kg × 5');
const nb=s=>s.replace(/\u00a0/g,' '),wu=async()=>nb(await p.locator('#wu0').textContent()),setRow=i=>p.locator('.sk').nth(i);
ok(await p.locator('#wu0').isVisible()&&await wu()==='Rozgrzewka: gryf × 10, 50 × 5, 70 × 3, 85 × 2. Na stronę gryfu: 41,25 kg (25 + 15 + 1,25).','pod ławką rozgrzewka i ciężar na stronę gryfu (102,5 kg)');
ok(await p.locator('.set.nx').count()===1&&await setRow(0).evaluate(e=>e.classList.contains('on')),'następna seria do zrobienia jest wyróżniona');
await p.locator('input[data-f=w]').fill('105');
ok(nb((await p.locator('.sk [data-p=w]').allTextContents()).join())==='105 kg,105 kg,105 kg,105 kg'&&(await wu()).endsWith('Na stronę gryfu: 42,5 kg (25 + 15 + 2,5).'),'zmiana ciężaru w pierwszej serii przechodzi na kolejne i przelicza rozgrzewkę');
await p.locator('[data-a=tick]').click();ok(await setRow(1).evaluate(e=>e.classList.contains('on'))&&!(await setRow(0).evaluate(e=>e.classList.contains('on'))),'po odhaczeniu wyróżniona jest kolejna seria');
await p.evaluate(()=>localStorage.setItem('fit.rest',String(Date.now()-7000)));await p.reload();await p.waitForTimeout(1300);
ok(await p.locator('#rest.end').isVisible()&&(await p.locator('#restl').textContent())==='Koniec przerwy'&&/^\+0:(0[7-9]|1\d)$/.test(await p.locator('#restt').textContent()),'po przerwie pasek mówi, że to koniec, i liczy czas ponad przerwę');await shot('12b-rest-end');
// zamiana ćwiczenia w trakcie: zrobiona seria zostaje, reszta idzie na nowe ćwiczenie; Cofnij
const exN=await p.locator('.ex,.exz').count(),alt=p.locator('#sheet [data-a=exQuick]',{hasText:'Wyciskanie hantli na ławce'});
await p.locator('[data-a=exMenu][data-e="0"]').click();await tap('[data-a=exSwap]');ok(await alt.count()===1,'zamiana ćwiczenia: podpowiedzi podobnych ćwiczeń');await shot('12c-swap');
await alt.click();await p.waitForTimeout(200);ok(await p.locator('.ex,.exz').count()===exN+1&&await p.locator('.exn span').textContent()==='Wyciskanie hantli na ławce'&&nb(await p.locator('.exz').first().locator('small').textContent())==='105 × 5'&&(await p.locator('.sk [data-p=r]').allTextContents()).join()==='5,5,5','zamiana w trakcie ćwiczenia: zrobiona seria zostaje, 3 pozostałe przechodzą na nowe z tym samym zakresem');
await tap('#toast button');await p.waitForTimeout(200);ok(await p.locator('.ex,.exz').count()===exN&&await p.locator('.sk').count()===4,'Cofnij przywraca ćwiczenie sprzed zamiany');
// po ostatniej serii ćwiczenia otwiera się następne
for(const i of [1,2,3]){await p.waitForTimeout(650);await tap(`[data-a=tick][data-e="0"][data-s="${i}"]`)}await p.waitForTimeout(900); // ptaszek na dole stoi w miejscu: przez 0,6 s drugie stuknięcie nic nie robi
ok(await p.locator('.ex.on').evaluate(e=>{const q=e.getBoundingClientRect();return q.top>=0&&q.bottom<=innerHeight})&&await p.locator('.set.nx').getAttribute('data-e')==='1'&&await p.locator('.exz.ok').count()===1,'po ostatniej serii otwiera się następne ćwiczenie, całe na ekranie, a skończone zwija się do wiersza');
// notatka do ćwiczenia zostaje przy nim
await p.locator('[data-a=exMenu][data-e="1"]').click();await tap('[data-a=exNote]');await p.fill('#exn','chwyt na szerokość barków');await tap('[data-a=exNoteSave]');await p.waitForTimeout(150);
ok((await p.locator('.ex.on p.nt').textContent())==='chwyt na szerokość barków','notatka do ćwiczenia widoczna pod celem');
// przerwa ustawiona dla jednego ćwiczenia zostaje zapamiętana, "Jak w Ustawieniach" ją kasuje
const rxs=()=>p.evaluate(()=>JSON.stringify(JSON.parse(localStorage['fit.v1']).settings.rx||{}));
await p.locator('[data-a=exMenu][data-e="1"]').click();const rl0=nb(await p.locator('#sheet [data-a=exRest]').textContent());await tap('#sheet [data-a=exRest]');
ok(await p.locator('#sheet [data-a=exRestSet][aria-pressed=true]').count()===1,'arkusz przerwy pokazuje obecną przerwę ćwiczenia ('+rl0+')');
await p.locator('#sheet [data-a=exRestSet][data-n="180"]').click();await p.waitForTimeout(150);
await p.locator('input[data-f=w][data-e="1"][data-s="0"]').fill('30');await tap('[data-a=tick][data-e="1"][data-s="0"]');
ok(/^"[^"]+":180}$/.test((await rxs()).slice(1))&&/^(3:00|2:59)$/.test(await p.locator('#restt').textContent()),'przerwa 3:00 dla ćwiczenia zapisana i użyta po jego serii');
await p.waitForTimeout(500);await tap('.sk[data-e="1"][data-s="0"]');await tap('[data-a=tick][data-e="1"][data-s="0"]');await p.locator('input[data-f=w][data-e="1"][data-s="0"]').fill('');
await p.locator('[data-a=exMenu][data-e="1"]').click();ok(nb(await p.locator('#sheet [data-a=exRest]').textContent())==='Przerwa po serii: 3:00','menu ćwiczenia pokazuje jego przerwę');
await tap('#sheet [data-a=exRest]');await shot('12e-rest-per-exercise');await p.locator('#sheet [data-a=exRestSet][data-n="0"]').click();await p.waitForTimeout(150);
ok((await rxs())==='{}','Jak w Ustawieniach: własna przerwa ćwiczenia usunięta');
// gdy wszystko zrobione: karta z Zakończ trening, a po ostatniej serii ekran sam do niej przewija
await p.evaluate(()=>{const s=JSON.parse(localStorage['fit.v1']),a=Object.values(s.workouts).find(w=>!w.end);a.ex=a.ex.slice(0,1);localStorage['fit.v1']=JSON.stringify({...s,savedAt:Date.now()+1e9})});await p.reload();await p.waitForTimeout(600);
ok(await p.locator('.fin').count()===1&&await p.locator('.set.nx').count()===0&&await p.locator('[data-a=finish]').count()===1,'wszystko zrobione: zamiast serii stoi jeden duży przycisk „Zakończ trening”');
await tap('.exz[data-e="0"]');await tap('[data-a=tick][data-e="0"][data-s="3"]');ok(await p.locator('.fin').count()===0,'odznaczona seria chowa kartę końca');
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await tap('[data-a=tick][data-e="0"][data-s="3"]');await p.waitForTimeout(900);
const fr=await p.locator('.fin').evaluate(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight});ok(fr,'po ostatniej serii ekran przewija do Zakończ trening');await shot('12d-finish-card');
await tap('[data-a=finish]');await tap('#sheet [data-a=close]');await p.waitForTimeout(400);await p.locator('[data-a=showW]').first().click();await tap('[data-a=delW]');await p.waitForTimeout(400);
await plan('Push');await tap('.klx [data-a=editR]');ok(await p.inputValue('#rn')==='Push'&&await p.locator('[data-a=plDz][data-n="1"]').getAttribute('aria-pressed')==='true','nazwa i dzień planu');await shot('13-editor');await tap('#sheet .btns [data-a=close]');await p.waitForTimeout(350);
const kn=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).routines).find(r=>r.name==='Push').ex.map(e=>e.name)),k0=await kn();await p.locator('.klk[data-i="0"] .klu').focus();await p.keyboard.press('ArrowDown');await p.waitForTimeout(100);const k1=await kn();
ok(k1[0]===k0[1]&&k1[1]===k0[0]&&k1.length===k0.length,'plan: zmiana kolejności ćwiczeń strzałką na uchwycie');await p.keyboard.press('ArrowUp');await p.waitForTimeout(100);ok((await kn()).join()===k0.join(),'i z powrotem');
await p.locator('[data-a=showW]').first().click();const wid=await p.locator('[data-a=editW]').getAttribute('data-id');await tap('[data-a=editW]');
ok(await p.locator('[data-ew]').count()===8,'poprawianie zapisanego treningu: ciężar i powtórzenia każdej serii');
await p.fill('[data-ew="0:3:r"]','7');await p.fill('[data-ew="0:2:r"]','0');await shot('13b-edit');await tap('[data-a=saveEW]');await p.waitForTimeout(300);
const wsets=()=>p.evaluate(id=>JSON.parse(localStorage['fit.v1']).workouts[id].ex[0].sets.map(s=>s.w+'x'+s.r).join(','),wid);
ok(await wsets()==='100x8,100x8,100x7','poprawione serie zapisane, seria z 0 powtórzeń usunięta');
await tap('#toast button');await p.waitForTimeout(300);ok(await wsets()==='100x8,100x8,100x8,100x8','Cofnij przywraca serie sprzed poprawki');
// 10. reszta ekranów
await tap('[data-t=postep]');await p.fill('#wt','84,6');await tap('[data-a=saveW]');await shot('11-progress');
ok((await p.locator('.stat b').first().innerText()).replace(/\u00a0/g,' ')==='1'&&await p.locator('.cal i.f').count()===1&&await p.locator('.cal i.w').count()===1,'regularność: seria dni, kalendarz z jedzeniem i treningiem');
await tap('[data-t=trening]');await plan('Pull');await tap('.klx [data-a=editR]');await tap(`[data-a=plDz][data-n="${new Date().getDay()}"]`);await tap('#sheet .btns [data-a=close]');await p.waitForTimeout(350);
await tap('[data-t=dieta]');await tap('[data-a=startT]');ok((await p.locator('.band h1').textContent()).replace(/\u00a0/g,' ').includes('Pull'),'trening w pasku na ekranie Dieta uruchamia trening z planu');await shot('14-today');await porzuc();
// 11. historia z notatek i progres: OHP 63x5 dwa miesiące temu, teraz 50x8 -> odbudowa formy, cel 52,5 x 8;
//     podciąganie +20x5 dwa miesiące temu, teraz 8,7,6 bez obciążenia, waga ciała 84,6 -> odbudowa z dociążeniem +2,5 x 6
const hist={workouts:{n1:{id:'n1',date:D(-60),start:Date.now()-60*864e5,end:Date.now()-60*864e5+36e5,imp:1,name:'Push',u:1,ex:[{name:'Wyciskanie żołnierskie (OHP)',sets:[{w:'63',r:'5',done:true},{w:'63',r:'5',done:true},{w:'63',r:'5',done:true}]},{name:'Podciąganie na drążku',sets:[{w:'20',r:'5',done:true},{w:'20',r:'5',done:true}]}]},
  n2:{id:'n2',date:D(-5),start:Date.now()-5*864e5,end:Date.now()-5*864e5+36e5,imp:1,name:'Push',u:1,ex:[{name:'Wyciskanie żołnierskie (OHP)',sets:[{w:'40',r:'8',done:true},{w:'50',r:'8',done:true},{w:'50',r:'8',done:true}]},{name:'Podciąganie na drążku',sets:[{w:'',r:'8',done:true},{w:'',r:'7',done:true},{w:'',r:'6',done:true}]},{name:'Wznosy bokiem',sets:[{w:'4',r:'15',done:true},{w:'4',r:'15',done:true},{w:'4',r:'15',done:true}]}]},
  c1:{id:'c1',kind:'cardio',name:'Basen',date:D(-7),start:Date.now()-7*864e5,end:Date.now()-7*864e5+27e5,min:45,ex:[],u:1}}};
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dane]');await tap('[data-a=imp]');await p.fill('#imt',JSON.stringify(hist));await tap('[data-a=impGo]');await p.waitForTimeout(300);
await tap('[data-t=trening]');await tap('[data-a=histAll]');ok((await p.locator('#sheet [data-a=showW]').filter({hasText:'z notatek'}).count())===2,'treningi z notatek w historii, bez wymyślonego czasu');await tap('[data-a=close]');
const ohp=p.locator('.pg',{hasText:'OHP'});ok(await ohp.count()===1,'karta Progres pokazuje ćwiczenia z historią');await shot('15-progress-card');
await ohp.click();ok(await p.locator('#sheet .row').count()===12&&(await p.locator('#sheet .row b').first().innerText()).replace(/\u00a0/g,' ')==='52,5 kg × 8','rozpiska na 12 tygodni zaczyna od odbudowy formy (52,5 kg × 8)');await shot('16-progress-plan');
await tap('[data-a=recFrom]');ok((await p.locator('#sheet .row b').first().innerText()).replace(/\u00a0/g,' ')==='52,5 kg × 5'&&(await p.locator('#sheet').textContent()).includes('Rekord liczy się od'),'Licz rekord od dziś: zwykła progresja bez ciągnięcia do dawnego rekordu (52,5 kg × 5)');await shot('16b-record-reset');
await tap('[data-a=recFrom]');ok((await p.locator('#sheet .row b').first().innerText()).replace(/\u00a0/g,' ')==='52,5 kg × 8','Wróć do dawnego rekordu: znowu odbudowa (52,5 kg × 8)');
ok(await p.locator('#rfd option').count()===3,'Licz rekord od: do wyboru dziś i dni obu treningów z OHP');
await p.selectOption('#rfd',D(-5));await tap('[data-a=recFrom]');
ok(await p.evaluate(()=>(JSON.parse(localStorage['fit.v1']).settings.rf||{})['wyciskanie zolnierskie (ohp)'])===D(-5)&&(await p.locator('#sheet').textContent()).includes('Rekord liczy się od'),'rekord liczony od wybranego treningu (np. pierwszego po zmianie techniki)');await shot('16c-record-from-day');
await tap('[data-a=recFrom]');await tap('[data-a=close]');
const pu=p.locator('.pg[data-n="Podciąganie na drążku"]');ok(await pu.count()===1&&(await pu.innerText()).replace(/\u00a0/g,' ').includes('6 powt.'),'karta Progres: podciąganie bez obciążenia');
await pu.click();ok((await p.locator('#sheet').innerText()).replace(/\u00a0/g,' ').includes('z masą ciała (84,6 kg)')&&(await p.locator('#sheet .row b').first().innerText()).replace(/\u00a0/g,' ')==='+2,5 kg × 6','podciąganie: rekord z wagą ciała i odbudowa z dociążeniem (+2,5 kg × 6)');await tap('[data-a=close]');
// wznosy 4 kg × 15 przy kroku 1 kg: skok o 25%, więc nowy ciężar 5 kg „ile dasz radę”, a dalej rozpiska bez zgadywania powtórzeń
ok(await p.locator('#v .pg',{hasText:'Wznosy'}).count()===0,'na Treningu tylko główne boje, wznosy są w „Wszystkie ćwiczenia”');await tap('[data-a=progAll]');await p.waitForTimeout(350);const wz=p.locator('#sheet .pg',{hasText:'Wznosy bokiem'});ok(await wz.count()===1&&nb(await wz.innerText()).includes('4 × 15')&&nb(await wz.locator('b.now').innerText())==='5 kg','karta Progres: wznosy 4 kg × 15, za 12 tygodni 5 kg');
await wz.click();const wzr=p.locator('#sheet .row');ok(await wzr.count()===2&&nb(await wzr.nth(0).locator('b').innerText())==='5 kg × ile dasz radę'&&nb(await wzr.nth(1).innerText()).includes('Tydzień 2–12')&&nb(await p.locator('#sheet').innerText()).includes('Skok z 4 na 5 kg to ponad 20% ciężaru'),'rozpiska wznosów: 5 kg „ile dasz radę”, potem jeden wiersz do końca');await shot('16d-new-weight');await tap('[data-a=close]');
await plan('Pull');await tap('[data-a=start][data-id]');ok(await p.locator('input[data-f=w]').getAttribute('aria-label')==='Dociążenie w kg'&&(await p.locator('input[data-f=w]').first().inputValue())==='2,5','podciąganie w treningu: pole na dociążenie i cel z dociążeniem');await porzuc();
await plan('Push');await tap('[data-a=start][data-id]');ok(nb(await p.locator('.exz').first().innerText()).includes('52,5 × '),'trening podpowiada cel z rozpiski: '+nb(await p.locator('.exz').first().innerText()).replace(/\n/g,', '));
await p.locator('.exz',{hasText:'Wznosy bokiem'}).first().click();const wzx=p.locator('.ex.on');ok((await wzx.locator('input[data-f=w]').first().inputValue())==='5'&&(await wzx.locator('input[data-f=r]').first().inputValue())===''&&nb(await wzx.locator('p.up').innerText()).includes('każdy wynik jest dobry'),'trening: wznosy z nowym ciężarem 5 kg, powtórzenia do wpisania po serii');await shot('16e-new-weight-workout');await porzuc();
await tap('[data-t=postep]');ok(await p.locator('#pex').count()===0&&await p.locator('.bars').count()===0&&await p.locator('.cal').count()===1&&await p.locator('#wt').count()===1,'Postęp: kalendarz i waga, siła jest w Treningu');await shot('17-strength');
// 11b. basen: tydzień temu w ten sam dzień tygodnia -> przypomnienie w Diecie, zapis, historia, kalendarz
await tap('[data-t=dieta]');const nudge=p.locator('.dzk',{hasText:'Basen?'});ok(await nudge.count()===1,'w dniu basenu Dieta przypomina o zapisaniu basenu');
await nudge.locator('pas-n').click();ok((await p.inputValue('#cmin'))==='45'&&(await p.locator('#sheet [data-a=ctype][aria-pressed=true]').textContent())==='Basen','arkusz basenu podpowiada ostatni czas (45 min)');
await p.fill('#cmin','50');await p.fill('#cdist','1500');await shot('18-cardio');await tap('[data-a=cardioSave]');await p.waitForTimeout(300);
const cws=await p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>w.kind==='cardio').map(w=>w.name+':'+w.min+':'+(w.m||0)).sort().join(','));
ok(cws==='Basen:45:0,Basen:50:1500'&&await nudge.count()===0,'basen zapisany (50 min, 1500 m), przypomnienie znika');
await tap('[data-t=trening]');ok((await p.locator('[data-a=showW]',{hasText:'Basen'}).first().textContent()).replace(/\u00a0/g,' ').includes('50 min · 1500 m')&&(await p.locator('.plb button',{hasText:'Basen'}).textContent()).includes('zrobiony w tym tygodniu'),'basen w historii i na liście planów');
await tap('[data-t=postep]');ok(await p.locator('.cal i.c').count()>=1&&(await p.locator('.stat').first().textContent()).replace(/\u00a0/g,' ').includes('i 1 × basen'),'basen w kalendarzu Regularności i w liczniku tygodnia');await shot('19-regularity-cardio');
// 11c. Ustawienia: ekran nie gaśnie przez cały trening, nie tylko w przerwie
await tap('[data-t=trening]');await tap('[data-a=settings]');await tap('[data-a=settings][data-s=trening]');ok(await p.locator('#saw option').count()===3&&(await p.inputValue('#saw'))==='1','Ustawienia: ekran w czasie treningu, domyślnie nie gaśnie w przerwie');
await p.selectOption('#saw','2');await tap('[data-a=saveS]');const wl0=await p.evaluate(()=>__wl.length);
await tap('[data-a=start][data-id]');await p.waitForTimeout(1300);ok((await p.evaluate(n=>__wl.slice(n).join(','),wl0))==='req:screen','opcja "przez cały trening": ekran nie gaśnie od startu, jeszcze przed pierwszą przerwą');
await porzuc();await p.waitForTimeout(1300);ok((await p.evaluate(()=>__wl.slice(-1)[0]))==='rel','po porzuceniu treningu ekran znowu może zgasnąć');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=trening]');await p.selectOption('#saw','1');await tap('[data-a=saveS]');
// 11d. plan, którego dzień w tym tygodniu minął bez treningu: "do nadrobienia" na liście planów, a w wolny dzień w Diecie (zegar: środa)
const ctx3=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme});await ctx3.clock.setFixedTime(new Date(2026,11,16,10,0,0));
await ctx3.addInitScript(()=>localStorage.setItem('fit.zdr','1')); // zastrzeżenie zdrowotne potwierdzone (sprawdza je tests/ustawienia.js)
const p3=await ctx3.newPage();p3.on('pageerror',e=>errs.push('PAGEERR3 '+e.message));await p3.goto(URL0);await p3.waitForTimeout(400);
const R3=(id,name,d)=>({id,name,d,u:1,ex:[{name:'Wiosłowanie sztangą',sets:3,reps:'6-10'},{name:'Face pull',sets:3,reps:'12-15'}]}),mon=new Date(2026,11,14,18).getTime();
const imp3=async o=>{await p3.locator('[data-a=settings]').first().click();await p3.locator('[data-a=settings][data-s=dane]').click();await p3.locator('[data-a=imp]').click();await p3.fill('#imt',JSON.stringify(o));await p3.locator('[data-a=impGo]').click();await p3.waitForTimeout(300)};
await imp3({routines:{r1:R3('r1','Push',1),r2:R3('r2','Pull',2),r3:R3('r3','Nogi',5)},workouts:{w1:{id:'w1',date:'2026-12-14',start:mon,end:mon+36e5,name:'Push',u:1,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'100',r:'6',done:true}]}]}}});
const td3=p3.locator('.dzk',{hasText:'Pull'});ok(await td3.count()===1&&(await td3.textContent()).replace(/\u00a0/g,' ').includes('Do nadrobienia'),'w wolny dzień Dieta podpowiada plan, który w tym tygodniu przepadł (Pull z wtorku)');await p3.screenshot({path:`${OUT}/${scheme}-20-missed-diet.png`});
await p3.locator('[data-t=trening]').click();const rw3=n=>p3.locator('.plb button',{hasText:n}).textContent();ok(/do nadrobienia z wtorku/i.test(await p3.locator('.plk').textContent()),'w wolny dzień na plakacie jest zaległy trening');
ok((await rw3('Pull')).includes('do nadrobienia')&&(await rw3('Push')).includes('zrobiony w tym tygodniu')&&!(await rw3('Nogi')).includes('do nadrobienia'),'lista planów: Pull do nadrobienia, Push zrobiony, Nogi jeszcze przed nami');await p3.screenshot({path:`${OUT}/${scheme}-20b-missed-plans.png`});
await p3.locator('[data-t=dieta]').click();await td3.click();ok((await p3.locator('.band h1').textContent()).includes('Pull'),'Start przy planie do nadrobienia uruchamia ten trening');await p3.locator('[data-a=finish]').click();await p3.waitForTimeout(600);if(await p3.locator('[data-a=zNic]').count())await p3.locator('[data-a=zNic]').click();
const tue=new Date(2026,11,15,18).getTime();await imp3({workouts:{w2:{id:'w2',date:'2026-12-15',start:tue,end:tue+36e5,name:'Plecy i barki',u:1,ex:[{name:'Wiosłowanie sztangą',sets:[{w:'60',r:'8',done:true}]}]}}});
await p3.locator('[data-t=dieta]').click();ok(await td3.count()===0,'trening tego dnia pod inną nazwą też się liczy: nic do nadrobienia');
await ctx3.close();
// 11e. zapomniane Zakończ: trening bez ruchu od 4 godzin zapisuje się sam z godziną ostatniej serii; Cofnij zostawia go otwartego
const t5=Date.now()-5*36e5;await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dane]');await tap('[data-a=imp]');
await p.fill('#imt',JSON.stringify({workouts:{st1:{id:'st1',date:D(0),start:t5-36e5,name:'Pull',u:Date.now(),ex:[{name:'Wiosłowanie sztangą',sets:[{w:'60',r:'8',done:true,t:t5-18e5},{w:'60',r:'8',done:true,t:t5},{w:'60',r:'8',done:false}]}]}}}));await tap('[data-a=impGo]');await p.waitForTimeout(300);
await p.reload();await p.waitForTimeout(700);const st=await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).workouts.st1);
ok(st&&st.end===t5+12e4&&st.ex[0].sets.length===2&&(await p.locator('#toast').textContent()).includes('Zapisany niezakończony trening Pull, ostatnia seria')&&await p.locator('[data-a=finish]').count()===0,'zapomniane Zakończ: po 4 godzinach trening zapisany z godziną ostatniej serii, bez niezrobionej serii');await shot('21-stale-saved');
await tap('#toast button');await p.waitForTimeout(200);ok(await p.locator('[data-a=finish]').count()===1&&await p.locator('.sk.ok').count()===2,'Cofnij przywraca otwarty trening');
await p.reload();await p.waitForTimeout(600);ok(await p.locator('[data-a=finish]').count()===1,'po Cofnij trening zostaje otwarty także po ponownym otwarciu aplikacji');
await tap('[data-a=finish]');await p.waitForTimeout(300);ok((await p.locator('#sheet .stat b').first().textContent())==='62'&&!('keep' in await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).workouts.st1)),'Zakończ długo po ostatniej serii: czas treningu liczony do niej (62 min)');await tap('[data-a=close]');
// 12. makro ze zdjęcia lub opisu (Claude podstawiony)
await tap('[data-t=dieta]');await tap('[data-a=add][data-m="2"]');
ok(await p.locator('#sheet [data-a=ai]').count()===0,'AI bez klucza: w Dodaj nie ma „Zdjęcie lub opis”');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=aiOn]');
const KEY='sk-ant-test-'+'0'.repeat(24);await p.fill('#aik',KEY);await tap('[data-a=aiSave]');
ok(!(await p.evaluate(k=>(localStorage.getItem('fit.v1')||'').includes(k),KEY))&&(await p.evaluate(()=>JSON.parse(localStorage.getItem('fit.ai')).model))==='claude-opus-5-5','klucz API tylko w fit.ai, nie w danych ani kopii; domyślnie Opus 5.5');
await tap('[data-a=add][data-m="2"]');await tap('[data-a=ai]');await p.fill('#ait','2 jajka sadzone i kromka chleba');await tap('[data-a=aiGo]');
await p.waitForSelector('#aitot',{timeout:20000});const rq=aiReqs[aiReqs.length-1];
ok(rq&&/\/v1\/messages/.test(rq.url)&&rq.h['authorization']==='Bearer '+KEY&&(rq.h['anthropic-beta']||'').includes('server-side-fallback-2026-07-01')&&rq.h['anthropic-dangerous-direct-browser-access']==='true','AI: zapytanie przez SDK z kluczem i fallbackiem');
ok(rq&&rq.body.model==='claude-opus-5-5'&&rq.body.fallbacks==='default'&&rq.body.output_config.format.type==='json_schema'&&rq.body.output_config.effort==='medium'&&rq.body.messages[0].content[0].text.includes('jajka')&&!('thinking' in rq.body),'AI: model, wynik w schemacie JSON, effort medium, opis w treści');
ok(await p.locator('#sheet [data-ai]').count()===2&&(await p.locator('#aitot').innerText()).replace(/\u00a0/g,' ').includes('366 kcal')&&(await p.locator('#sheet').innerText()).replace(/\u00a0/g,' ').includes('ok. 0,03 USD'),'AI: wynik z dwiema pozycjami, sumą i kosztem');
await p.locator('#sheet [data-ai="1"]').fill('140');ok((await p.locator('#air1').innerText()).replace(/\u00a0/g,' ').startsWith('340 kcal')&&(await p.locator('#aitot').innerText()).replace(/\u00a0/g,' ').includes('536 kcal'),'AI: zmiana gramów przelicza pozycję i sumę');await shot('19-ai-result');
{const q=await p.locator('#sheet [data-k=ai][data-i="1"]').boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2,bok=async n=>{const d=n*12+Math.sign(n)*5;await p.mouse.move(x,y);await p.mouse.down();for(let j=1;j<=8;j++)await p.mouse.move(x+d*j/8,y);await p.mouse.up();await p.waitForTimeout(80);return[await p.locator('#sheet [data-ai="1"]').inputValue(),(await p.locator('#air1').innerText()).replace(/\u00a0/g,' ')]};
const a=await bok(2),b=await bok(-2);ok(a[0]==='160'&&a[1].startsWith('389 kcal')&&b[0]==='140'&&b[1].startsWith('340 kcal'),'AI: gramy palcem w bok przeliczają pozycję: '+[a,b].join(' | '))}
await tap('#sheet [data-a=aiDrop][data-i="0"]');ok(await p.locator('#sheet [data-ai]').count()===1&&(await p.locator('#aitot').innerText()).replace(/\u00a0/g,' ').includes('340 kcal'),'AI: usunięcie pozycji');
await tap('[data-a=aiAdd]');ok(await p.locator('[data-a=editItem]',{hasText:'Chleb żytni'}).count()===1&&(await p.locator('.row.it',{hasText:'Chleb żytni'}).locator('pas-n').innerText()).replace(/\s+/g,' ').includes('140 g'),'AI: pozycja trafia do Kolacji z poprawionymi gramami');
const big=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=3000;c.height=2000;const x=c.getContext('2d');x.fillStyle='#e8d5b0';x.fillRect(0,0,3000,2000);x.fillStyle='#c0392b';x.beginPath();x.arc(1500,1000,700,0,7);x.fill();return c.toDataURL('image/jpeg',.8).split(',')[1]});
await tap('[data-a=add][data-m="2"]');await tap('[data-a=ai]');await p.setInputFiles('#aif',{name:'talerz.jpg',mimeType:'image/jpeg',buffer:Buffer.from(big,'base64')});await p.waitForTimeout(300);
ok(await p.locator('#aip').isVisible(),'AI: podgląd wybranego zdjęcia');await shot('18-ai-sheet');await tap('[data-a=aiGo]');await p.waitForSelector('#aitot',{timeout:20000});
const im=aiReqs[aiReqs.length-1].body.messages[0].content[0],dim=im.type==='image'?await p.evaluate(async d=>{const i=new Image();i.src='data:image/jpeg;base64,'+d;await i.decode();return[i.naturalWidth,i.naturalHeight]},im.source.data):[0,0];
ok(im.type==='image'&&im.source.media_type==='image/jpeg'&&dim[0]===1280&&dim[1]===853,'AI: zdjęcie zmniejszone do 1280 px i wysłane jako JPEG ('+dim.join('×')+')');await tap('[data-a=close]');
aiMode='401';await tap('[data-a=add][data-m="2"]');await tap('[data-a=ai]');await p.fill('#ait','banan');await tap('[data-a=aiGo]');
await p.waitForFunction(()=>/Klucz API nie działa/.test((document.querySelector('#aist')||{}).textContent||''),null,{timeout:20000}).then(()=>ok(true,'AI: zły klucz daje jasny komunikat'),()=>ok(false,'AI: zły klucz daje jasny komunikat'));await tap('[data-a=close]');aiMode='ok';for(let i=errs.length-1;i>=0;i--)if(/status of 401/.test(errs[i]))errs.splice(i,1); // 401 był celowy
const nonGray=[]; // wygląd 1.6.0: czerń, biel i szarości, bez żadnego koloru
for(const t of ['dieta','trening','postep']){await tap(`[data-t=${t}]`);await p.waitForTimeout(200);
  nonGray.push(...await p.evaluate(()=>{const out=[],rx=/rgba?\(([^)]+)\)/g;
    for(const el of document.querySelectorAll('body *')){const cs=getComputedStyle(el);
      const v=[cs.color,cs.backgroundColor,cs.borderTopColor,cs.borderBottomColor,cs.borderLeftColor,cs.borderRightColor,cs.boxShadow,cs.backgroundImage,cs.fill,cs.stroke,cs.outlineColor].join(' ');
      for(const m of v.matchAll(rx)){const [r,g,b]=m[1].split(/[\s,\/]+/).map(Number);if(Math.max(r,g,b)-Math.min(r,g,b)>3)out.push((el.getAttribute('class')||el.tagName)+': '+m[0])}}
    return out}));}
ok(nonGray.length===0&&await p.getAttribute('meta[name=theme-color]','content')==='#000000'&&/Anton/.test(await p.evaluate(()=>getComputedStyle(document.querySelector('.bar h1')).fontFamily)),'wygląd czarno-biały: same odcienie szarości, nagłówki krojem Anton'+(nonGray.length?': '+[...new Set(nonGray)].slice(0,5).join(' ; '):''));
ok(!(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)),'brak poziomego przewijania');
console.log('OFF calls:',offCalls.join(' | '));
ok(errs.length===0,'brak błędów w konsoli'+(errs.length?': '+errs.join(' ; '):''));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e.message.slice(0,900));process.exit(1)});
