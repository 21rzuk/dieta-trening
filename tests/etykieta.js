// Test: własny produkt ze zdjęcia etykiety. Najpierw same reguły (core/etykieta.js) na zmyślonych tabelach, potem czytnik i ekran w przeglądarce.
// etykieta-przyklad.jpg to wygięta „puszka”, etykieta-blysk.jpg ma błysk na białku. Marki i liczby wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/etykieta.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light',fs=require('fs'),path=require('path');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};

/* tabela(wiersze, x kolumn): kawałki takie, jakie oddaje czytnik; wiersz co 40 pikseli, litery 26 */
const kaw=(t,x,y,o={})=>({t,x:x+t.length*6.5,y,w:t.length*13,h:26,kat:0,p:.99,...o});
const tabela=(w,X=[20,420,620])=>w.flatMap((q,i)=>q.map((t,j)=>t&&kaw(t,X[j],100+i*40)).filter(Boolean));
const N=['Wartość odżywcza','Wartość energetyczna','Tłuszcz','w tym kwasy nasycone','Węglowodany','w tym cukry','Białko','Sól'];
const zl=(a,b)=>N.map((n,i)=>b?[n,a[i],b[i]]:[n,a[i]]);
const SKYR=['w 100 g','318 kJ / 75 kcal','0,2 g','0,1 g','8,7 g','8,1 g','9,6 g','0,11 g'],SKYRP=['w porcji 150 g','477 kJ / 113 kcal','0,3 g','0,2 g','13 g','12 g','14 g','0,17 g'];

(async()=>{
const{etykieta,kadr,gdzie}=await import('file://'+path.join(__dirname,'../core/etykieta.js'));
const spr=(n,l,w,por)=>{const o=etykieta(l),q=o&&[o.kcal,o.p,o.f,o.c].join(' ');ok(q===w&&(!por||o.porcje[0]===por),`${n}: ${q}${o?(o.pewne?' pewne':' do sprawdzenia: '+o.spr):''}${por?', porcja '+o.porcje[0]:''}`);return o||{}};
ok(spr('dwie kolumny, brana jest ta na 100 g',tabela(zl(SKYR,SKYRP)),'75 9.6 0.2 8.7',150).pewne,'i wynik jest pewny');
spr('kolumna porcji stoi pierwsza',tabela(zl(SKYRP,SKYR)),'75 9.6 0.2 8.7');
spr('zgubione przecinki i „9” zamiast „g”',tabela(zl(['w 100 g','318 kJ / 75 kcal','02 g','01g','8,79','8,1 g','9,6 9','0,11 g'])),'75 9.6 0.2 8.7');
spr('czytnik nie odczytał nazwy białka',tabela(zl(SKYR,SKYRP)).filter(r=>r.t!=='Białko'),'75 9.6 0.2 8.7');
ok(etykieta(tabela(zl(['w 100 ml',...SKYR.slice(1)]))).ml===1,'napój: wartości na 100 ml');
const zd=['Wartość odżywcza w 100 g: wartość energetyczna 1916 kJ/458 kcal;','tłuszcz 21 g, w tym kwasy tłuszczowe nasycone 7,4 g; węglowodany 42 g,','w tym cukry 12 g; białko 22 g; sól 0,48 g. Wartość odżywcza w 45 g:','wartość energetyczna 862 kJ/206 kcal; tłuszcz 9,5 g; węglowodany 19 g;','białko 9,9 g; sól 0,22 g.'].map((t,i)=>kaw(t,20,100+i*40));
spr('etykieta bez tabeli, zdanie o 100 g i o batonie',zd,'458 22 21 42',45);
const bl=spr('błysk na białku: brakująca liczba z kolumny porcji',tabela(zl(['w 100 g','1859 kJ / 443 kcal','15 g','1,8 g','62 g','19 g','','0,05 g'],['w porcji 50 g','930 kJ / 222 kcal','7,5 g','0,9 g','31 g','9,5 g','5,5 g','0,03 g'])),'443 11 15 62',50);
ok(!bl.pewne&&bl.spr.join()==='p','do sprawdzenia tylko białko');
const zle=etykieta(tabela(zl(['w 100 g','318 kJ / 75 kcal','30 g','0,1 g','8,7 g','8,1 g','9,6 g','0,11 g'])));ok(!zle||!zle.pewne,'liczby, które nie składają się w kalorie, nie są pewne');
const EN=['Typical values','Energy','Fat','of which saturates','Carbohydrate','of which sugars','Protein','Salt'];ok(spr('angielska etykieta',tabela(EN.map((n,i)=>[n,(i?SKYR[i]:'per 100 g').replace(',','.')])),'75 9.6 0.2 8.7').pewne,'i też jest pewna');
ok(etykieta(tabela([['Nutrition Facts'],['Serving size 2/3 cup (55g)'],['Amount per serving'],['Calories','230'],['Total Fat 8g','10%'],['Saturated Fat 1g','5%'],['Total Carbohydrate 37g','13%'],['Total Sugars 12g'],['Protein 3g']]))===null,'etykieta z USA ma wartości na porcję, więc nie wpisują się jako te na 100 g');
ok(etykieta([])===null&&etykieta(['PARAGON FISKALNY','Skyr 1 x3,99 3,99C','Razem 3,99'].map((t,i)=>kaw(t,20,100+i*40)))===null,'puste zdjęcie i paragon to nie etykieta');
ok(kadr(tabela(zl(SKYR)),900,500)===null&&(k=>k&&k.w<.9&&k.h<.9)(kadr(tabela(zl(['w 100 g','','30 g','','8,7 g','','9,6 g',''])).map(r=>({...r,x:r.x+900,y:r.y+900})),3000,3000)),'drugie czytanie z bliska tylko wtedy, gdy wynik jest niepewny');
const g=gdzie(tabela(zl(SKYR,SKYRP)));ok(g.x-g.w/2<20&&g.x+g.w/2>520&&g.y-g.h/2<130&&g.y+g.h/2>350,'wycinek do porównania obejmuje nazwy, kolumnę 100 g i wiersze od energii po białko');

/* ---------- aplikacja ---------- */
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme});
let baza=null;await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>baza?r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(baza)}):r.fulfill({status:404,body:''}));
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
const nowa=async()=>{await p.goto(URL0);await p.evaluate(()=>{localStorage.clear();localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',JSON.stringify({settings:{promo:0},days:{'2026-01-01':{id:'2026-01-01',items:[]}},savedAt:Date.now()}))});await p.reload();await p.waitForTimeout(500)};
const S=()=>p.evaluate(()=>{const s=JSON.parse(localStorage['fit.v1']),d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return{foods:Object.values(s.foods||{}),items:((s.days||{})[k]||{items:[]}).items}});
const tap=async s=>{await posilek(p,s);await p.waitForTimeout(320);await p.locator(s).first().tap()},val=async()=>(await Promise.all(['ek','ep','ef','ec'].map(i=>p.inputValue('#'+i)))).join(' '),foto=(id,f)=>p.setInputFiles(id,f),czekaj=()=>p.waitForSelector('#eta',{timeout:60000});
await nowa();
// własny produkt: nazwa z pola „Szukaj”, zdjęcie, jedno „Dodaj”
await tap('[data-a=add][data-m="1"]');await p.fill('#q','ciecierzyca dwa koty');await tap('[data-a=newFood]');ok(await p.inputValue('#etn')==='Ciecierzyca dwa koty','nazwa wpisana w „Szukaj” przechodzi do własnego produktu');
ok(await p.getAttribute('#etf','capture')==='environment'&&!await p.locator('#etg').count(),'zdjęcie etykiety otwiera od razu aparat');
const t0=Date.now();await foto('#etf',__dirname+'/etykieta-przyklad.jpg');await czekaj();ok(await val()==='124 7,2 2,4 15','wygięta puszka: '+await val()+' ('+(Date.now()-t0)+' ms z pobraniem czytnika)');
ok(await p.locator('#etw canvas').evaluate(c=>c.width>500&&c.getBoundingClientRect().width>200)&&!await p.locator('#sheet .spr').count(),'obok wycinek zdjęcia, nic nie jest zaznaczone');
ok(await p.inputValue('#eg')==='120'&&/^Dodaj 120 g · 149 kcal$/.test(await p.locator('#eta').textContent()),'porcja z opakowania, suma na przycisku');
await tap('#eta');await p.waitForTimeout(300);let s=await S();ok(s.items.length===1&&s.items[0].meal===1&&s.items[0].g===120&&Math.round(s.items[0].kcal)===149&&s.foods.length===1&&s.foods[0].kcal===124&&s.foods[0].name==='Ciecierzyca dwa koty','jedno „Dodaj” zapisuje produkt i wpisuje go do dnia');
ok(await p.locator('#fl').isVisible()&&(await p.locator('#fl').textContent()).includes('Ciecierzyca dwa koty'),'arkusz „Dodaj” zostaje otwarty, produkt jest pod ręką');
await p.locator('#toast button').tap();await p.waitForTimeout(200);s=await S();ok(!s.items.length&&!s.foods.length,'„Cofnij” usuwa i wpis, i produkt');
// nieznany kod: zdjęcie, niepewna liczba, poprawka
baza={status:1,product:{product_name_pl:'Granola Kukułka',nutriments:{}}};await tap('[data-a=skan]');await p.fill('#code','2000000000015');await tap('[data-a=codeGo]');await p.waitForFunction(()=>/Nie znam/.test(document.querySelector('#sheet h2').textContent));
ok(/Granola Kukułka.*bez wartości/.test(await p.locator('#sheet').textContent()),'kod bez wartości odżywczych: widać nazwę z bazy');
await foto('#etf',__dirname+'/etykieta-blysk.jpg');await czekaj();ok(await p.inputValue('#ek')==='443','„kJ/443” i „kcal” w dwóch liniach: '+await p.inputValue('#ek')+' kcal');ok(await p.inputValue('#ep')==='11'&&await p.locator('#sheet .spr').count()===1&&await p.locator('.spr #ep').count()===1,'błysk na białku: zaznaczone tylko białko, podpowiedź 11 g');
ok(await p.inputValue('#etn')==='Granola Kukułka','nazwa z bazy jest już wpisana');
await tap('[data-a=nstep][data-t=ep][data-n="1"]');ok(await p.inputValue('#ep')==='11,1'&&!await p.locator('#sheet .spr').count(),'poprawiona liczba nie jest już zaznaczona');
await p.fill('#ep','140');await tap('#eta');ok(await p.locator('#ep[aria-invalid]').count()===1&&!(await S()).foods.length,'liczba niemożliwa nie wchodzi do zapisu');
await p.fill('#ep','11');await p.fill('#eg','60');await tap('#eta');await p.waitForTimeout(300);s=await S();ok(s.foods[0].code==='2000000000015'&&s.foods[0].p===11&&s.foods[0].g===60&&s.items[0].g===60,'produkt zapisany z kodem i porcją');
await tap('[data-a=skan]');await p.fill('#code','2000');await tap('[data-a=codeGo]');ok(await p.locator('label[for=code]').textContent()==='Kod ma od 8 do 14 cyfr'&&!await p.locator('#toast.on').count()&&await p.evaluate(()=>document.activeElement.id)==='code','za krótki kod: napis nad polem, a nie komunikat na nim');
await p.fill('#code','2000000000015');await tap('[data-a=codeGo]');await p.waitForSelector('#g');ok(await p.inputValue('#g')==='60','następny skan tego kodu znajduje produkt');
// bez nazwy, z zera i ze zdjęciem bez tabeli
await nowa();await tap('[data-a=add][data-m="0"]');await tap('[data-a=skan]');await tap('.skt [data-k=etykieta]');
const pusty=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=c.height=300;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,300,300);return c.toDataURL('image/png').split(',')[1]});
await foto('#etf',{name:'a.png',mimeType:'image/png',buffer:Buffer.from(pusty,'base64')});await p.waitForFunction(()=>/Nie widzę tabeli/.test(document.querySelector('#ets').textContent),null,{timeout:30000});ok(await p.locator('label[for=etf]').isVisible()&&await p.locator('[data-a=newFood]').isVisible(),'zdjęcie bez tabeli: można powtórzyć albo wpisać ręcznie');
await foto('#etg',{name:'b.txt',mimeType:'image/jpeg',buffer:Buffer.from('to nie zdjęcie')});await p.waitForFunction(()=>/Nie udało się/.test(document.querySelector('#ets').textContent),null,{timeout:30000});ok(await p.evaluate(()=>!localStorage['fit.ocr']),'zepsuty plik: komunikat, znacznik czytania wyczyszczony');
await foto('#etf',__dirname+'/etykieta-przyklad.jpg');await czekaj();await tap('#eta');await p.waitForTimeout(300);s=await S();ok(/^Z etykiety, \d+ \S+ \d+:\d\d$/.test(s.foods[0].name)&&s.items[0].meal===0,'bez nazwy: „'+s.foods[0].name+'”');
await tap('[data-a=newFood]');await foto('#etf',__dirname+'/etykieta-blysk.jpg');await czekaj();await p.evaluate(()=>{const b=document.querySelector('#eta'),q=b.getBoundingClientRect(),k=()=>document.elementFromPoint(q.left+20,q.top+20).dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,detail:1,clientX:q.left+20,clientY:q.top+20}));k();setTimeout(k,60)});await p.waitForTimeout(600);s=await S();ok(s.items.length===2&&s.foods.length===2&&s.foods[0].name!==s.foods[1].name,'dwa szybkie stuknięcia dodają raz, a dwa produkty bez nazwy mają różne nazwy');await p.locator('#toast button').tap();
// na etykiecie nie ma porcji: zwykła z nazwy
await p.fill('#q','skyr próbny');await tap('[data-a=newFood]');await foto('#etf',__dirname+'/etykieta-mala.jpg');await czekaj();ok(await val()==='75 9,6 0,2 8,7'&&await p.inputValue('#eg')==='150','bez porcji na etykiecie podpowiedź z nazwy: skyr '+await p.inputValue('#eg')+' g');
await tap('#sheet [data-a=close]');await tap('[data-a=add][data-m="0"]');
// zamiana produktu z listy dnia
await tap('#sheet [data-a=close]');await tap('[data-a=editItem]');await tap('[data-a=swapAny]');await tap('[data-a=newFood]');await foto('#etf',__dirname+'/etykieta-blysk.jpg');await czekaj();ok(await p.locator('#eg').count()===0&&await p.locator('#eta').textContent()==='Zapisz produkt','zamiana: bez pytania o porcję');
await p.fill('#etn','Granola próbna');await tap('#eta');await p.waitForTimeout(300);s=await S();ok(s.items.length===1&&s.items[0].name==='Granola próbna'&&s.items[0].g===120,'zamiana: nowy produkt, stara porcja');
// angielska wersja: ten sam czytnik, angielskie napisy
await p.goto(URL0+'en/');await p.waitForTimeout(500);await tap('[data-a=add][data-m="1"]');await tap('#sheet [data-a=skan]');ok((await p.locator('.skt button').allTextContents()).join()==='Barcode,Label','po angielsku: kod i etykieta, bez paragonu');
await tap('.skt [data-k=etykieta]');await foto('#etf',__dirname+'/etykieta-przyklad.jpg');await czekaj();ok(await val()==='124 7.2 2.4 15'&&await p.locator('#eta').textContent()==='Add 120 g · 149 kcal'&&await p.locator('#ett').textContent()==='Per 100 g. Compare with the photo.','po angielsku liczby z kropką i angielskie napisy');
await tap('#eta');await p.waitForTimeout(300);ok(/^From a label, /.test((await S()).foods.pop().name),'i zapis: '+(await S()).foods.pop().name);
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));
await b.close();console.log(fails?`\nFAILED: ${fails}`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
