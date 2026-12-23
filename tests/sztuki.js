// Test: te same produkty w posiłku jako jeden wiersz ze sztukami (2–4 jak stos kart, od 5 liczba), sztuki w arkuszu porcji. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/sztuki.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let n=0;const it=(meal,name,g,k,p,f,c)=>({id:'t'+(n++),meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100});
const JP='Jogurt pitny waniliowy',jp=()=>it(0,JP,350,88,6.6,2.3,10);
const TODAY=()=>[jp(),jp(),it(0,'Pizza proteinowa',320,251,18.8,5.3,30.6),it(0,'Orzechy włoskie',50,654,15,65,14)];
const YDAY=()=>[it(1,'Jajko',56,143,12.5,9.7,0.7),it(1,'Jajko',56,143,12.5,9.7,0.7),it(1,'Jajko',56,143,12.5,9.7,0.7),it(1,'Pomidor',100,18,0.9,0.2,3.9)];
const SEED={settings:{},days:{[D(0)]:{id:D(0),items:TODAY()},[D(-1)]:{id:D(-1),items:YDAY()}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()};
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({updated:D(0),sources:[],items:[]})}));
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(SEED));
await ctx.addInitScript(()=>localStorage.setItem('fit.zdr','1')); // zastrzeżenie zdrowotne potwierdzone
const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto('http://localhost:8123/');await p.waitForTimeout(600);
const shot=n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`});
const tap=require('./stuk')(p);
const items=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{items:[]}).items,D(0));
const txt=async s=>(await p.locator(s).first().innerText()).replace(/\u00a0/g,' ');
const sec=i=>p.locator('.sec').filter({has:p.locator(`[data-a=add][data-m="${i}"]`)});
const jrow=()=>p.locator('[data-a=editItem]',{hasText:JP});
const jn=async()=>(await items()).filter(i=>i.name===JP);
const zjedzone=async()=>Number((await p.locator('.ring .num').innerText()).replace(/\D/g,'')); // bez celu w kole są zjedzone kcal
const sum=async()=>Math.round((await items()).reduce((s,x)=>s+x.kcal,0));

// 1. dwa takie same jogurty: jeden wiersz, stos z jedną kartą pod spodem, 2 × 350 g, kalorie razem
const s0=sec(0);
ok(await s0.locator('[data-a=editItem]').count()===3,'śniadanie: 4 pozycje w danych, 3 wiersze na ekranie');
ok(await s0.locator('.stk').count()===1&&await s0.locator('.stk i').count()===1,'dwa jogurty: jeden wiersz jak stos (jedna karta pod spodem)');
const r1=(await jrow().innerText()).replace(/\u00a0/g,' ');
ok(/2 × 350 g$/m.test(r1)&&(await jrow().locator(':scope > b').innerText())==='616','wiersz: „2 × 350 g” i 616 kcal razem ('+r1.replace(/\n/g,' | ')+')');
ok(await jrow().locator('.cnt').count()===0,'przy 2 sztukach bez liczby z boku');
ok(await s0.locator('.stk').count()===1&&!(await p.locator('[data-a=editItem]',{hasText:'Pizza proteinowa'}).innerText()).includes('×'),'pojedynczy produkt wygląda jak dotąd');
ok((await s0.locator('.sh span').innerText()).replace(/\D/g,'')===String(Math.round(2*308+803.2+327)),'suma śniadania liczy obie sztuki');
ok(await zjedzone()===await sum(),'Zjedzone na górze liczy wszystkie sztuki');
await shot('50-dwie-sztuki');

// 2. arkusz porcji: sztuki, gramy na sztukę, podgląd razem
await jrow().click();await p.waitForSelector('#nn');
ok((await txt('#gl')).toLowerCase()==='gramy na sztukę','arkusz: „Gramy na sztukę”, gdy jest więcej niż jedna');
ok((await txt('#nn'))==='2'&&(await txt('#pk'))==='616 kcal'&&(await txt('#pv')).toLowerCase().includes('2 × 350 g'),'arkusz: 2 sztuki, podgląd „2 × 350 g” i 616 kcal');
ok((await txt('#sheet .swap label')).toLowerCase()==='zamień na, te same 2 × 350 g','zamiana: „te same 2 × 350 g”');
await tap('#sheet [data-a=nset][data-n="1"]');ok((await txt('#nn'))==='3'&&(await txt('#pk'))==='924 kcal','plus: 3 sztuki, 924 kcal');await shot('51-arkusz-sztuki');
await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});await p.waitForTimeout(150);
ok((await jn()).length===3&&await jrow().count()===1&&await s0.locator('.stk i').count()===2,'po zapisie 3 jogurty w danych, dalej jeden wiersz, dwie karty pod spodem');
ok(new Set((await items()).map(i=>i.id)).size===(await items()).length,'nowe sztuki mają własne identyfikatory');

// 3. pięć sztuk: liczba z boku, stos nie rośnie ponad cztery karty
await jrow().click();await p.waitForSelector('#nn');await tap('#sheet [data-a=nset][data-n="1"]');await tap('#sheet [data-a=nset][data-n="1"]');await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});await p.waitForTimeout(150);
ok((await jn()).length===5&&(await jrow().locator('.cnt').innerText())==='×5'&&await s0.locator('.stk i').count()===3,'5 sztuk: znaczek ×5, pod spodem trzy karty');
ok((await jrow().locator(':scope > b').innerText())==='1540'&&await zjedzone()===await sum(),'5 sztuk: 1540 kcal i zgodna suma dnia');
await shot('52-piec-sztuk');

// 4. zmiana gramów dotyczy wszystkich sztuk, minus zdejmuje sztuki
await jrow().click();await p.waitForSelector('#nn');await p.fill('#g','300');await p.dispatchEvent('#g','input');
for(let j=0;j<3;j++)await tap('#sheet [data-a=nset][data-n="-1"]');
ok((await txt('#nn'))==='2'&&(await txt('#pk'))===Math.round(2*264)+' kcal','minus: 2 sztuki po 300 g w podglądzie');
await tap('[data-a=savePortion]');await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});await p.waitForTimeout(150);let J=await jn();
ok(J.length===2&&J.every(i=>i.g===300&&Math.round(i.kcal)===264)&&(await jrow().innerText()).replace(/\u00a0/g,' ').includes('2 × 300 g'),'po zapisie 2 sztuki, obie po 300 g');
await jrow().click();await p.waitForSelector('#nn');await tap('#sheet [data-a=nset][data-n="-1"]');
ok((await txt('#nn'))==='1'&&await p.locator('#sheet [data-a=nset][data-n="-1"]').isDisabled()&&(await txt('#gl')).toLowerCase()==='ilość w gramach','minus nie schodzi poniżej 1 sztuki (przycisk wygaszony), napis wraca na „Ilość w gramach”');await tap('[data-a=close]');

// 5. zamiana: wszystkie sztuki naraz, Cofnij przywraca obie
await jrow().click();await p.waitForSelector('#sheet .swap');const alt=(await p.locator('#sheet [data-a=swapTo]').first().innerText()).trim();
await tap('#sheet [data-a=swapTo]');await p.waitForTimeout(150);let it2=await items();
ok(it2.filter(i=>i.name.startsWith(alt)).length===2&&(await jn()).length===0,'zamiana na „'+alt+'”: obie sztuki zamienione, te same 300 g');
await p.locator('#toast button').click();await p.waitForTimeout(150);ok((await jn()).length===2,'Cofnij przywraca obie sztuki jogurtu');

// 6. usuwanie całego wiersza i Cofnij na te same miejsca
const before=(await items()).map(i=>i.id).join(',');
await jrow().click();await p.waitForSelector('#nn');await tap('#sheet [data-a=delItem]');await p.waitForTimeout(150);
ok((await jn()).length===0&&(await txt('#toast span'))==='Usunięto: '+JP+' (2 szt.)','Usuń zdejmuje cały wiersz: „Usunięto: … (2 szt.)”');
await p.locator('#toast button').click();await p.waitForTimeout(150);ok((await items()).map(i=>i.id).join(',')===before,'Cofnij wstawia obie sztuki na stare miejsca');

// 7. trzy razy „+” to trzy sztuki w jednym wierszu, a trzy sztuki zjedzone z rysunku to jeden wpis
const zam=async()=>{await p.evaluate(()=>{const b=document.querySelector('#sheet [data-a=close]');if(b)b.click()});await p.waitForTimeout(350)},jaj=async()=>(await items()).filter(i=>i.meal===2&&i.name==='Jajko');
await tap('[data-a=add][data-m="2"]');for(let j=0;j<3;j++){await p.fill('#q','jajko');await p.waitForTimeout(400);await tap('#fl [data-a=quick]');await p.waitForTimeout(400)}await zam();
const eg=await jaj(),g1=eg[0].g,er=sec(2).locator('[data-a=editItem]',{hasText:'Jajko'});
ok(eg.length===3&&await er.count()===1&&(await er.innerText()).replace(/\u00a0/g,' ').includes('3 × '+g1+' g')&&await sec(2).locator('.stk i').count()===2,'Kolacja: trzy razy „+”, jeden wiersz „3 ×”');
await er.click();await p.waitForSelector('#nn');await tap('#sheet [data-a=delItem]');await p.waitForTimeout(350);
await tap('[data-a=add][data-m="2"]');await p.fill('#q','jajko');await p.waitForTimeout(400);await p.locator('#fl [data-a=pick]',{hasText:'Jajko'}).first().click();await p.waitForSelector('#sheet .kes');await p.waitForTimeout(500);
ok(!await p.locator('#sheet .szt,#sheet .uch').count()&&/^(moja|zwykła) porcja: \d+\sg$/i.test(await txt('#gl')),'nowy produkt: rysunek bez przycisków ze sztukami, porcja w gramach');
const jj=await p.locator('.kes p svg').boundingBox(),kes=async()=>(await p.locator('.kes>div').innerText()).replace(/\s+/g,' ').toLowerCase();for(const x of[78,134,190]){await p.touchscreen.tap(jj.x+x/360*jj.width,jj.y+52/176*jj.height);await p.waitForTimeout(150)}await p.waitForTimeout(700);
ok(await kes()===`3 jajka ${Math.round(1.43*3*g1)} kcal`&&Number(await p.inputValue('#g'))===3*g1,'trzy stuknięcia w trzy jajka: „'+await kes()+'”, '+await p.inputValue('#g')+' g');await shot('53a-jajka');
await tap('[data-a=savePortion]');await p.waitForTimeout(400);await zam();const je=await jaj();ok(je.length===1&&je[0].g===3*g1,'jeden wpis: '+3*g1+' g');
await er.click();await p.waitForSelector('#sheet .kes');await p.waitForTimeout(900);ok((await kes()).startsWith('3 jajka'),'poprawianie wpisu: dalej 3 jajka');await zam();

// 8. „Jak wczoraj” w pustym obiedzie: 3× Jajko zamiast trzech nazw
await p.locator('.dk [data-k=m1]').click();const t1=p.locator('.dk [data-a=prop]').first();ok((await t1.innerText()).includes('3× Jajko, pomidor')&&(await t1.getAttribute('aria-label')).includes('3× Jajko · Pomidor'),'szablon: „3× Jajko, pomidor”');
await t1.click();await p.waitForTimeout(150);ok(await sec(1).locator('.stk').count()===1&&(await items()).filter(i=>i.meal===1&&i.name==='Jajko').length===3,'po „Jak wczoraj” trzy jajka w jednym wierszu');

// 9. galeria do podglądu: 2, 3, 4 i 7 sztuk
await p.evaluate(([k,JP])=>{const S=JSON.parse(localStorage['fit.v1']);const mk=(name,g,k100,p,f,c,n)=>Array.from({length:n},(_,j)=>({id:name+j,meal:0,name,g,kcal:k100*g/100,p:p*g/100,f:f*g/100,c:c*g/100}));
  S.days[k].items=[...mk(JP,350,88,6.6,2.3,10,2),...mk('Jajko',56,143,12.5,9.7,0.7,3),...mk('Wafle ryżowe',10,387,8,3,81,4),...mk('Kostka czekolady gorzkiej',6,546,7.8,43,46,7)];S.savedAt=Date.now()+1e6;localStorage['fit.v1']=JSON.stringify(S)},[D(0),JP]);
await p.reload();await p.waitForTimeout(600);
ok(await sec(0).locator('.stk').count()===4&&await sec(0).locator('.cnt').count()===1&&(await sec(0).locator('.cnt').innerText())==='×7','galeria: cztery stosy, liczba tylko przy 7 sztukach');
await sec(0).scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,-60));await p.waitForTimeout(100);await shot('53-stosy');

// 10. góra ekranu przy wcięciu iPhone'a (pasek stanu i wyspa): nagłówek pod paskiem, czarne tło pod zegarem przy przewijaniu
await p.addStyleTag({content:':root{--st:59px}'});await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(100);
const top=await p.evaluate(()=>({h1:document.querySelector('.band h1').getBoundingClientRect().top,bk:parseFloat(getComputedStyle(document.body,'::before').height),bg:getComputedStyle(document.body,'::before').backgroundColor}));
ok(top.h1>=59&&top.bk===59&&top.bg==='rgb(0, 0, 0)','wcięcie 59 px: dzień i strzałki pod paskiem stanu, czarne tło paska ('+JSON.stringify(top)+')');await shot('54-gora-wciecie');
await p.evaluate(()=>scrollTo(0,140));await p.waitForTimeout(100);await shot('55-gora-przewinieta');

ok(errs.length===0,'bez błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();console.log(fails?`\n${fails} FAIL`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e);process.exit(2)});
