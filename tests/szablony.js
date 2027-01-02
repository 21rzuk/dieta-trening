// Test: posiłek jak ostatnio jednym dotknięciem i podmiana składnika (ta sama gramatura). Dane z poprzednich dni są wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/szablony.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const DZIS=new Date(2026,10,18,12,0); // środa: w poniedziałek „wczoraj” to weekend i pierwsza propozycja jest inna
const D=n=>{const d=new Date(DZIS);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let n=0;const it=(meal,name,g,k,p,f,c)=>({id:'t'+(n++),meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100});
const A=()=>[it(0,'Płatki owsiane',60,370,13,7,60),it(0,'Skyr naturalny',150,64,12,0,4),it(0,'Orzechy włoskie',30,654,15,65,14),it(0,'Banan',120,89,1.1,0.3,23)];
const B=()=>[it(0,'Chleb żytni',80,230,6,1.5,46),it(0,'Jajko',112,143,12.5,9.7,0.7),it(0,'Pomidor',100,18,0.9,0.2,3.9)];
const OB=()=>[it(1,'Ryż biały suchy',70,350,7,0.7,78),it(1,'Pierś z kurczaka surowa',150,110,23,1.5,0),it(1,'Brokuł',200,34,2.8,0.4,7)];
const day=(k,items)=>({id:k,items});
const SEED={settings:{},days:{[D(-1)]:day(D(-1),[...A(),...OB()]),[D(-2)]:day(D(-2),B()),[D(-3)]:day(D(-3),B()),[D(-4)]:day(D(-4),A())},foods:{},routines:{},workouts:{},favs:{},savedAt:+DZIS};
const kcal=l=>Math.round(l.reduce((s,x)=>s+x.kcal,0));
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(SEED));
await ctx.addInitScript(()=>localStorage.setItem('fit.zdr','1')); // zastrzeżenie zdrowotne potwierdzone
const p=await ctx.newPage();await p.clock.setFixedTime(DZIS);const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto((process.env.URL0||'http://localhost:8123/'));await p.waitForTimeout(600);
const shot=n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`});
const tap=require('./stuk')(p);
const today=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{items:[]}).items,D(0));
const txt=async s=>(await p.locator(s).first().innerText()).replace(/\u00a0/g,' ');
const zamk=async()=>{if(await p.locator('#shade.on').count()){await p.locator('#sheet .top [data-a=close]').click();await p.waitForTimeout(350)}},wyb=async i=>{await zamk();await require('./stuk').propozycje(p,i);await p.waitForTimeout(150)},prop=p.locator('#sheet [data-a=prop]');

// 1. pusty dzień: cały dzień jak wczoraj na głównym ekranie, propozycje posiłku na górze jego listy
const all=[...A(),...OB()],t0=prop,cd=p.locator('.tpd'),czysc=x=>x.replace(/\u00a0/g,' ');
await require('./stuk').posilek(p,0);ok(await p.locator('#v [data-a=prop]:not([data-m=d])').count()===0&&await p.locator('.dk .pls>*').count()===3,'na głównym ekranie nie ma propozycji: „+ Śniadanie”, aparat i mikrofon');
await wyb(0);ok(await t0.count()===2&&await p.locator('#fl>.tpk').count()===1,'śniadanie: dwie propozycje');
ok(czysc(await t0.nth(0).innerText()).includes('Płatki, skyr, orzechy, banan')&&/Płatki owsiane · Skyr naturalny · Orzechy włoskie · Banan/.test(await t0.nth(0).getAttribute('aria-label'))&&(await t0.nth(0).locator('.tl').innerText()).toLowerCase()==='jak wczoraj','pierwsza: „Jak wczoraj” z listą produktów');
ok((await t0.nth(0).locator('.tk b').evaluate(e=>e.firstChild.textContent))===String(kcal(A())),'śniadanie: kalorie propozycji');
ok((await t0.nth(1).locator('.tl').innerText()).toLowerCase()==='jak przedwczoraj'&&(await t0.nth(1).innerText()).includes('Chleb, jajko, pomidor'),'druga: „Jak przedwczoraj”');
ok(await cd.count()===1&&czysc(await cd.textContent())===`Cały dzień jak wczoraj · ${kcal(all)} kcal`,'na głównym ekranie jeden wiersz „Cały dzień jak wczoraj” z kaloriami całego dnia');
ok(await t0.evaluateAll(l=>l.every(e=>getComputedStyle(e).borderTopStyle==='dashed'&&!e.closest('.card'))),'propozycje są obwiedzione przerywaną linią i stoją poza kartą z wpisami');
await p.waitForFunction(()=>{const y=document.querySelector('#sheet').getBoundingClientRect().y,s=window.byl===y;window.byl=y;return s},null,{polling:100}); // arkusz jeszcze wjeżdża, na wolnej maszynie nawet po pół sekundy
const[q0,q1,gora,lista]=await t0.evaluateAll(l=>[...l,document.querySelector('#sheet .btns'),document.querySelector('#fl>.card')].map(e=>e.getBoundingClientRect().toJSON()));
ok(q0.y===q1.y&&Math.abs(q0.width-q1.width)<1&&q0.x>=16&&q1.x+q1.width<=374&&q1.x>q0.x+q0.width,'obie widać naraz, obok siebie, równej szerokości '+[q0,q1].map(q=>[q.x,q.y,q.width].map(n=>Math.round(n*10)/10).join(' ')).join(' | '));
ok(q0.y>=gora.y+gora.height&&q0.y+q0.height<=lista.y&&q0.y+q0.height<844*.6,'stoją na górze listy, pod „Skanuj” i nad produktami, i widać je bez przewijania '+[gora.y+gora.height,q0.y,q0.y+q0.height,lista.y].map(n=>Math.round(n*10)/10).join(' '));
await p.fill('#q','jaj');await p.waitForTimeout(150);const przyS=await prop.count();await p.fill('#q','');await p.waitForTimeout(150);ok(!przyS&&await prop.count()===2,'przy szukaniu znikają, po skasowaniu wracają');
const ilP=[];for(const i of[1,2,3,0]){await wyb(i);ilP.push(await prop.count())}ok(ilP.join()==='1,0,0,2','obiad ma jedną propozycję, kolacja i przekąski żadnej');
await shot('30-tpl');await zamk();
await p.evaluate(()=>document.querySelector('#toast').classList.add('on'));await p.locator('#toast span').tap();await p.waitForTimeout(350);ok(await p.locator('#toast').isHidden()&&!(await today()).length,'stuknięcie w komunikat, który leży na tym wierszu, tylko go chowa');
await cd.tap();await p.waitForTimeout(150);ok((await today()).length===7&&await p.locator('.tpz').count()===0,'Cały dzień jak wczoraj: 7 pozycji, bez poprawek');
await p.locator('#toast button').click();await p.waitForTimeout(400);ok((await today()).length===0&&await cd.count()===1,'Cofnij: dzień znowu pusty');await p.waitForTimeout(350);await wyb(0);

// 2. jedno dotknięcie: śniadanie jak wczoraj
await t0.nth(0).click();await p.waitForTimeout(150);let t=await today();
ok(t.length===4&&t.every(i=>i.meal===0)&&t.map(i=>i.name).join(',')==='Płatki owsiane,Skyr naturalny,Orzechy włoskie,Banan','jednym dotknięciem całe śniadanie (4 produkty, te same gramy)');
ok(await p.locator('#shade.on').count()===0&&await p.locator('.tpz').count()===1,'lista się zamyka, a pod śniadaniem stoi wiersz „Zamień:”');
ok((await txt('#toast span'))==='Śniadanie jak wczoraj: 4 produkty','komunikat: Śniadanie jak wczoraj: 4 produkty');
ok(await p.locator('.dk [data-k=m0][aria-pressed=true]').count()===0&&await cd.count()===0,'po dodaniu pasek przechodzi do następnego posiłku, a „Cały dzień” znika');
await shot('31-tpl-added');
await p.locator('#toast button').click();await p.waitForTimeout(400);ok((await today()).length===0&&await p.locator('.tpz').count()===0,'Cofnij usuwa całe śniadanie');await wyb(0);ok(await t0.count()===2,'a na liście propozycje wracają');
await t0.nth(0).click();await p.waitForTimeout(400);
await p.locator('.sec [data-a=add][data-m="0"]').click();await p.waitForTimeout(150);ok(await prop.count()===0,'przy posiłku z wpisami lista jest bez propozycji');await zamk();

// 3. podmiana składnika: te same gramy, inna grupa produktów nie wchodzi
await p.locator('[data-a=editItem]',{hasText:'Orzechy włoskie'}).click();await p.waitForSelector('#sheet .swap');
const chips=await p.locator('#sheet .swap .chips button').allInnerTexts();
ok((await txt('#sheet .swap label')).toLowerCase()==='zamień na, te same 30 g','arkusz porcji: „Zamień na, te same 30 g”');
ok(chips.slice(0,3).join(',')==='Migdały,Orzechy nerkowca,Orzeszki ziemne'&&chips[3]==='Szukaj innego','orzechy: zamienniki to inne orzechy, na końcu „Szukaj innego” ('+chips.join(', ')+')');
await shot('32-swap');
await p.setViewportSize({width:375,height:667});await p.waitForTimeout(100);
const bb=await p.locator('#sheet .zpo').boundingBox(),zb=await p.locator('#sheet .sbar').boundingBox();ok(bb&&bb.y+bb.height<=zb.y&&zb.y+zb.height<=690,'iPhone SE: porcję i „Zapisz” widać bez przewijania');await shot('32b-swap-se');
const zap=await p.evaluate(async()=>{const s=document.querySelector('#sheet'),b=s.querySelector('[data-a=savePortion]'),w=()=>{const r=b.getBoundingClientRect();return r.bottom<=innerHeight&&b.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))},o=[s.scrollHeight>s.clientHeight+20,w()];
  s.scrollTop=1e5;await new Promise(requestAnimationFrame);const l=s.lastElementChild,q=l.getBoundingClientRect();o.push(w(),q.bottom<=innerHeight&&l.contains(document.elementFromPoint(q.left+q.width/2,q.bottom-10)));s.scrollTop=0;return o});
ok(zap.every(Boolean),'iPhone SE: „Zapisz” widać od razu, a po przewinięciu także to, co jest pod nim '+zap);
await p.setViewportSize({width:390,height:844});
await p.locator('#sheet [data-a=swapTo]',{hasText:'Migdały'}).click();await p.waitForTimeout(150);t=await today();let x=t.find(i=>i.name==='Migdały');
ok(x&&x.g===30&&Math.abs(x.kcal-579*0.3)<0.01&&Math.abs(x.p-21*0.3)<0.01&&!t.some(i=>i.name==='Orzechy włoskie')&&t.indexOf(x)===2,'Migdały zamiast orzechów: 30 g, makro z migdałów, ta sama pozycja na liście');
ok((await txt('#toast span'))==='Zamienione na: Migdały','komunikat: Zamienione na: Migdały');await shot('33-swapped');
await p.locator('#toast button').click();await p.waitForTimeout(150);t=await today();ok(t[2].name==='Orzechy włoskie'&&Math.abs(t[2].kcal-654*0.3)<0.01,'Cofnij przywraca orzechy włoskie');

// 4. szukaj innego: wybrany produkt podmienia pozycję z tą samą gramaturą
await p.locator('[data-a=editItem]',{hasText:'Orzechy włoskie'}).click();await tap('#sheet [data-a=swapAny]');
ok((await txt('#sheet .top h2')).toLowerCase()==='zamień: orzechy włoskie','„Szukaj innego” otwiera wyszukiwarkę z tytułem Zamień');
await p.fill('#q','pistac');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});await shot('34-swap-search');
await p.locator('#fl [data-a=pick]',{hasText:'Pistacje'}).first().click();await p.waitForTimeout(150);t=await today();x=t[2];
ok(x.name==='Pistacje'&&x.g===30&&Math.abs(x.kcal-560*0.3)<0.01&&t.length===4&&await p.locator('#sheet .top').count()===0,'z wyszukiwarki: Pistacje 30 g w miejscu orzechów, bez dodatkowej pozycji');

// 5. stan produktu: suchy ryż nie zamienia się na ugotowany ani na ziemniaki
await wyb(1);await prop.first().click();await p.waitForTimeout(150);
await p.locator('[data-a=editItem]',{hasText:'Ryż biały suchy'}).click();await p.waitForSelector('#sheet .swap');
const rc=await p.locator('#sheet .swap .chips button').allInnerTexts();
ok(rc.length===4&&rc.includes('Kasza gryczana sucha')&&!rc.some(c=>/ugotowan|Ziemniaki/.test(c)),'suchy ryż: zamienniki tylko suche kasze i makaron ('+rc.join(', ')+')');
await tap('[data-a=close]');
await p.locator('[data-a=editItem]',{hasText:'Pierś z kurczaka surowa'}).click();await p.waitForSelector('#sheet .swap');
const mc=await p.locator('#sheet .swap .chips button').allInnerTexts();
ok(mc.includes('Filet z indyka')&&!mc.some(c=>/pieczon|z ryżem|Nuggets/.test(c)),'surowa pierś: zamienniki surowe mięso drobiowe, bez pieczonej i gotowych dań ('+mc.join(', ')+')');
await tap('[data-a=close]');
// 6. pozycja spoza grup: tylko „Szukaj innego”
await p.evaluate(k=>{const S=JSON.parse(localStorage['fit.v1']);S.days[k].items.push({id:'zz',meal:3,name:'Cukier',g:5,kcal:20,p:0,f:0,c:5});S.savedAt+=9;localStorage['fit.v1']=JSON.stringify(S)},D(0)); // zegar tu stoi, a godzina zapisu zawsze rośnie
await p.reload();await p.waitForTimeout(600);
await p.locator('[data-a=editItem]',{hasText:'Cukier'}).click();await p.waitForSelector('#sheet .swap');
ok((await p.locator('#sheet .swap .chips button').allInnerTexts()).join(',')==='Szukaj innego','produkt bez grupy (cukier): tylko „Szukaj innego”');
await tap('[data-a=close]');
// 7. krótkie nazwy na karcie: przyimek ani sam przymiotnik nie zostaje na końcu
{const X=await p.evaluate(async()=>{const{krotka}=await import(new URL('ui/karta.js',location.href)),{BASE}=await import(new URL('core/foods.js',location.href));return{zle:BASE.flatMap(f=>[2,3].map(n=>krotka(f.name,n))).filter(x=>!x||/ (z|ze|na|w|we|po|de|do|bez|od|pod|dla|typu)$/.test(x)),L:[['Ryba po grecku',2],['Fasolka po bretońsku z kiełbasą',3],['Kotlet de volaille',2],['Mleko bez laktozy 2%',2],['Frytki do pieczenia (placki tarte) mrożone',2],['Grzane wino',3],['Biała kiełbasa (bratwurst) pieczona',3],['Czerwone porzeczki',3],['Pierś z kurczaka pieczona',3],['Masło orzechowe',3],['Cola zero',3],['Big Mac (McDonald\'s)',3],['Kanapka z kurczakiem (Lubaszka)',3],['Ryż i Strips Teriyaki (KFC)',3],['Tortilla proteinowa z burgerem z batata i mozzarellą (Green Caffè Nero)',3],['Kotlet babci Zosi',3],['Hot dog z kabanosem (Caffe MOYA)',3],['Kajzerka z szynką i serem (Piekarnia Putka)',3],['7 Days',3],['Pierś z kurczaka (Cedrob)',2]].map(a=>krotka(...a)).join(', ')}});
 ok(!X.zle.length,'żadna krótka nazwa nie kończy się przyimkiem '+X.zle.slice(0,5));ok(X.L==='Ryba po grecku, Fasolka po bretońsku, Kotlet de volaille, Mleko, Frytki, Grzane wino, Biała kiełbasa, Czerwone porzeczki, Kurczak, Masło orzechowe, Cola zero, Big Mac, Kanapka z kurczakiem, Ryż i Strips, Tortilla proteinowa, Kotlet babci Zosi, Hot dog, Kajzerka z szynką, 7 Days, Kurczak',X.L)}
ok(!errs.length,'brak błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
console.log(fails?`${fails} FAILED`:'ALL PASSED');await b.close();process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(2)});
