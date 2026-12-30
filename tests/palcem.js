// Test skrótów wpisu jedzenia i wagi: liczby przesuwane palcem w bok (gramy, waga, minuty basenu; ui/pas.js), cały posiłek jednym zdaniem i „+” przy każdym wyniku szukania.
// Dotyk idzie przez CDP, więc działa touch-action jak na telefonie. Dane wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/palcem.js [light|dark]
require('./dzien'); // „dziś” także wtedy, gdy test idzie nocą
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let u=0;const F=(meal,name,g,k,p,f,c)=>({id:'d'+(++u),meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100});
const dz=()=>[F(0,'Skyr naturalny',150,64,12,0,4),F(0,'Banan',120,89,1.1,.3,23),F(0,'Migdały',30,579,21,50,22),F(1,'Pierś z kurczaka surowa',150,110,23,1.5,0),F(1,'Ryż biały suchy',80,360,7,.6,79),F(1,'Brokuł',150,34,2.8,.4,7),F(3,'Twaróg półtłusty',200,133,18,4.7,3.7)];
const PL=[['Wyciskanie sztangi na ławce',3,'5-8',80,7],['Wznosy bokiem',3,'12-15',10,13]];
const wo=n=>{const t=Date.now()-n*864e5;return{id:'w'+n,date:D(-n),start:t-36e5,end:t,name:'Push',ex:PL.map(e=>({name:e[0],sets:[...Array(e[1])].map(()=>({w:String(e[3]),r:String(e[4]),done:true}))}))}};
const cr=n=>({id:'c'+n,kind:'cardio',name:'Basen',date:D(-n),start:Date.now()-n*864e5,end:Date.now()-n*864e5+27e5,min:45,ex:[]});
const seed={settings:{kcal:2600,p:170,f:80,c:300,promo:0},days:{[D(-2)]:{id:D(-2),items:dz(),weight:85.2},[D(-1)]:{id:D(-1),items:dz(),weight:84.9}},foods:{},favs:{},routines:{r1:{id:'r1',name:'Push',d:new Date().getDay(),ex:PL.map(e=>({name:e[0],sets:e[1],reps:e[2]}))}},workouts:{w7:wo(7),w14:wo(14),c7:cr(7),c14:cr(14)},savedAt:1};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed));await ctx.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);
const cdp=await ctx.newCDPSession(p),T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]}),wait=(n=150)=>p.waitForTimeout(n);
const shot=n=>p.screenshot({path:`${__dirname}/zrzuty/palcem-${scheme}-${n}.png`}),st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),dzis=async()=>(await st()).days[D(0)]||{items:[]};
const K=n=>Math.sign(n)*(Math.abs(n)*12+7); // droga palca na n kroków
async function pull(l,dx,dy=0,name){await l.evaluate(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight-150||q.top<110)e.scrollIntoView({block:'center'})});await wait(80);
  const q=await l.boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;await p.waitForFunction(([x,y])=>!document.elementFromPoint(x,y).closest('#toast'),[x,y]); // komunikat łapie dotyk: kto go ma nad liczbą, czeka, aż zniknie
  await T('touchStart',x,y);for(let i=1;i<=12;i++)await T('touchMove',x+dx*i/12,y+dy*i/12);if(name){await wait(120);await shot(name)}await T('touchEnd');await wait(120)}
const undo=async()=>{await p.locator('#toast button').tap();await wait()},toast=async()=>(await p.locator('#toast').textContent()).replace(/\u00a0/g,' ');
// waga
const wt=p.locator('pas-n[data-k=wt]'),naWage=async()=>{if(!await wt.count())await p.locator('.dk [data-k=waga]').tap();await wait()};await naWage();ok((await wt.innerText()).replace(/\s/g,'').startsWith('84,9'),'waga na pulpicie, z ostatnim pomiarem');await shot('1-dzien');
await pull(wt,K(-5),0,'2-waga');ok((await dzis()).weight===84.4&&!await wt.count(),'waga 5 kroków w lewo: 84,4 kg zapisane, pulpit wraca do posiłku');await undo();ok(!(await dzis()).weight,'Cofnij: wagi znowu nie ma');await naWage();
await pull(wt,4,0);ok(!(await dzis()).weight,'drgnięcie palca o 4 px nic nie zapisuje');if(await p.locator('#shade.on').count())await p.locator('#sheet [data-a=close]').first().tap();await naWage();
await p.locator('[data-a=wSame]').tap();await wait();ok((await dzis()).weight===84.9,'„Bez zmian”: waga z ostatniego dnia');
// basen
await p.locator('#nav [data-t=trening]').tap();await wait();if(!await p.locator('pas-n[data-k=min]').count())await p.locator('[data-a=trSel]',{hasText:'Basen'}).tap();await wait();await pull(p.locator('pas-n[data-k=min]'),K(3));await p.locator('[data-a=cQuick]').tap();await wait();ok(Object.values((await st()).workouts).some(w=>w.kind&&w.date===D(0)&&w.min===60),'basen: 45 → 60 min palcem i zapis');await p.locator('#nav [data-t=dieta]').tap();await wait();
// gramy na liście dnia
if(await p.locator('.dk [data-k=m0][aria-pressed=false]').count())await p.locator('.dk [data-k=m0]').tap();await wait();await p.locator('.tpd').tap();await wait();const it=async n=>(await dzis()).items.find(i=>i.name.startsWith(n)),chip=n=>p.locator('#v .row.it',{hasText:n}).locator('pas-n').first();
await pull(chip('Pierś'),K(2),0,'3-gramy');let x=await it('Pierś');ok(x.g===200&&Math.abs(x.kcal-220)<.1&&Math.abs(x.p-46)<.1,'kurczak 150 → 200 g dwoma skokami, kalorie i białko przeliczone');ok((await toast()).includes('200 g'),'komunikat z Cofnij');
await undo();x=await it('Pierś');ok(x.g===150&&Math.abs(x.kcal-165)<.1,'Cofnij: 150 g');await pull(chip('Migdały'),K(-1));ok((await it('Migdały')).g===25,'migdały 30 → 25 g: mniejszy krok przy małych porcjach');
const sy=await p.evaluate(()=>scrollY);await pull(chip('Brokuł'),2,-120);ok((await it('Brokuł')).g===150&&await p.evaluate(()=>scrollY)>sy,'palec w górę na liczbie przewija ekran, gramy bez zmian');
await chip('Twaróg').tap();await wait();ok(await p.evaluate(()=>document.activeElement.id==='g'&&document.activeElement.selectionEnd===3),'stuknięcie w gramy: od razu klawiatura');await p.locator('#sheet .top [data-a=close]').tap();
await p.locator('#v [data-a=editItem]',{hasText:'Banan'}).tap();await wait();ok(await p.locator('#sheet [data-a=swapAny]').count()===1,'stuknięcie w nazwę: arkusz porcji jak dotąd');await p.locator('#sheet .top [data-a=close]').tap();await wait();
// cały posiłek zdaniem
const q=p.locator('#q'),pisz=async t=>{await q.fill(t);await wait(200)},meal=async m=>(await dzis()).items.filter(i=>i.meal===m).map(i=>i.name+' '+Math.round(i.g)),fl=()=>p.locator('#fl').innerText();
await posilek(p,2);await p.locator('[data-a=add][data-m="2"]').tap();await wait();await q.tap();await p.waitForFunction(()=>/Wczytuję/.test(document.querySelector('#fl').textContent)===false);await wait(600);
await pisz('dwa jajka, chleb z masłem i banan');await shot('4-zdanie');ok(await p.locator('#zdl pas-n').count()===4&&/Dodaj 4 produkty/i.test(await fl()),'zdanie z podglądu: 4 produkty i jedno „Dodaj”');
await p.locator('#zdl [data-a=zdDel]').first().tap();await wait();ok(await p.locator('#zdl pas-n').count()===3,'krzyżyk usuwa jedną pozycję');
await pisz('kurczak 180 ryż 100 brokuły 150');await pull(p.locator('#zdl pas-n').nth(1),K(2));ok((await p.locator('#zdl pas-n b').allInnerTexts()).join()==='180,150,150','gramy w zdaniu można poprawić palcem');
await p.locator('[data-a=zdAdd]').tap();await wait();const m2=await meal(2);ok(m2.length===3&&m2.join().includes('180')&&m2.filter(x=>String(x).includes('150')).length===2&&!await p.locator('#shade.on').count(),'„Dodaj” zapisuje wszystko naraz: '+m2.join(', '));await undo();ok((await meal(2)).length===0,'Cofnij usuwa cały posiłek');
await posilek(p,2);await p.locator('[data-a=add][data-m="2"]').tap();await q.tap();for(const t of['ser żółty','sos do spaghetti','pizza cztery sery','kurczak z ryżem','serek wejski']){await pisz(t);ok(!await p.locator('#zdl').count()&&await p.locator('#fl [data-a=pick]').count()>0,`„${t}”: zwykłe wyniki szukania`)}
await pisz('serek wejski');ok((await fl()).includes('Podobne nazwy'),'literówka: podpowiedzi podobnych nazw zostają');
await pisz('jabłko i banan');ok(await p.locator('#zdl pas-n').count()===2&&(!await p.locator('#fl .fh').count()||(await fl()).toLowerCase().includes('albo jeden produkt')),'„jabłko i banan”: posiłek, a pod nim produkty o takiej nazwie');await shot('5-zdanie-i-wyniki');await p.locator('#sheet .top [data-a=close]').tap();
// „+” przy każdym wyniku
await posilek(p,2);await p.locator('[data-a=add][data-m="2"]').tap();await q.tap();await pisz('jabł');await p.locator('#fl [data-a=quick]').first().tap();await wait();
ok(await q.inputValue()===''&&(await p.locator('#fl .fh').first().textContent())==='Dodane'&&(await meal(2)).length===1,'„+” przy wyniku: produkt dodany, pole wolne na następny, lista „Dodane” na górze');const g0=(await dzis()).items.find(i=>i.meal===2).g;
await pull(p.locator('#fl pas-n').first(),K(2));const kr=[100,50,25,10,5,2,1].find(x=>x<=g0/4);ok((await dzis()).items.find(i=>i.meal===2).g===Math.floor(g0/kr)*kr+2*kr,'gramy dodanego produktu palcem bez wychodzenia z arkusza');await shot('6-dodane');
const n0=(await meal(2)).length;await p.locator('#fl [data-a=quick]').first().tap();await wait();ok((await meal(2)).length===n0+1&&await p.locator('#fl .row.qa pas-n').count()>=2,'„+” na liście ostatnio jedzonych: w tym miejscu gramy do poprawienia');
await p.locator('#sheet .top [data-a=close]').tap();
// koło kg i powtórzeń (w pionie) i pas (w bok) nie wchodzą sobie w drogę
await p.evaluate(()=>scrollTo(0,0));await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start][data-id=r1]').tap();await wait(250);
ok(await p.locator('#v pas-n').count()===0&&await p.locator('#v .wh').count()===2,'w treningu są tylko koła kg i powtórzeń');const w0=async()=>Object.values((await st()).workouts).find(w=>!w.end&&!w.kind).ex[0].sets[0],a0=await w0();
await pull(p.locator('.wh[data-w=w]').first(),60,0);ok((await w0()).w===a0.w&&!await p.locator('.pas').count(),'palec w bok na kole nic nie zmienia');await pull(p.locator('.wh[data-w=w]').first(),0,-60);ok(parseFloat((await w0()).w)>parseFloat(a0.w),'palec w górę na kole dalej dokłada kilogramy');
// iPhone: dotyk zaczęty na systemowym przełączniku nie przewija strony, a na końcu WebKit sam wysyła z niego kliknięcie (tu udają to dwa nasłuchy), więc listę przewija ui/pas.js
const c2=await b.newContext({viewport:{width:390,height:700},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block'});await c2.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
await c2.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);Object.defineProperty(HTMLInputElement.prototype,'switch',{value:false,writable:true});
  addEventListener('touchstart',e=>{if(e.target.matches('input[switch]'))e.preventDefault()},{passive:false,capture:true});
  addEventListener('touchend',e=>{if(e.target.matches('input[switch]')&&!e.defaultPrevented)e.target.click()})},JSON.stringify({...seed,days:{...seed.days,[D(0)]:{id:D(0),items:dz()}}}));
const p2=await c2.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto(URL0);await p2.waitForSelector('#nav [aria-current=true]');await p2.waitForTimeout(500);
const cd2=await c2.newCDPSession(p2),T2=(type,x,y)=>cd2.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]}),Y=()=>p2.evaluate(()=>scrollY),SY=()=>p2.evaluate(()=>document.querySelector('#sheet').scrollTop),dz2=()=>p2.evaluate(d=>JSON.parse(localStorage['fit.v1']).days[d],D(0));
const pull2=async(l,dx,dy)=>{const q=await l.boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;await T2('touchStart',x,y);for(let i=1;i<=10;i++){await T2('touchMove',x+dx*i/10,y+dy*i/10);await p2.waitForTimeout(16)}await T2('touchEnd')};
const g2=n=>p2.locator('#v .row.it',{hasText:n}).locator('pas-n').first();await g2('Migdały').evaluate(e=>{e.scrollIntoView({block:'center'});e.querySelector('input').stary=1});await p2.waitForTimeout(100);
const s0=await Y(),d0=JSON.stringify(await dz2());await pull2(g2('Migdały'),4,-150);const s1=await Y();await p2.waitForTimeout(700);const s2=await Y();
ok(s1-s0>110&&s2>s1+20&&JSON.stringify(await dz2())===d0,`iPhone: palec w górę na gramach przewija listę (${Math.round(s1-s0)} px i jeszcze ${Math.round(s2-s1)} px rozpędu), gramy bez zmian`);
ok(await g2('Migdały').evaluate(e=>!e.querySelector('input').stary),'iPhone: po geście pod liczbą leży świeży przełącznik, więc następne stuknięcie nie przepada');
await p2.evaluate(()=>new Promise(r=>{let y=-1;const f=()=>{if(scrollY===y)return r();y=scrollY;setTimeout(f,100)};f()}));await g2('Banan').evaluate(e=>e.scrollIntoView({block:'center'}));await p2.waitForTimeout(100);const s3=await Y(); // najpierw koniec rozpędu z poprzedniego gestu, trwa do 2,5 s
await pull2(g2('Banan'),K(2),6);await p2.waitForTimeout(150);ok((await dz2()).items[1].g===150&&Math.abs(await Y()-s3)<5,`iPhone: palec w bok dalej zmienia gramy (${(await dz2()).items[1].g}), strona stoi (${s3}, ${await Y()})`);
await p2.addStyleTag({content:'#fl{padding-bottom:600px}'});await posilek(p2,3);await p2.locator('[data-a=add][data-m="3"]').tap();for(let i=0;i<4;i++){const q=p2.locator('#fl [data-a=quick]').nth(1);await q.evaluate(e=>e.scrollIntoView({block:'center'}));await q.tap({force:true});await p2.waitForTimeout(80)} // na „+” leży przełącznik z drgnięciem, stuknięcie oddaje przyciskowi
const s4=await Y();await pull2(p2.locator('#fl .row.qa pas-n').last(),0,-120);await p2.waitForTimeout(500);ok(await SY()>80&&await Y()===s4,'iPhone: w arkuszu palec na gramach przewija arkusz, nie stronę pod nim');
// zajęty telefon oddaje czasem sam początek i koniec dotyku, bez ruchów pośrodku, a przełącznik i tak wysyła kliknięcie: to dalej przewinięcie
const zgub=(l,dx,dy)=>l.evaluate((e,[dx,dy])=>{const q=e.getBoundingClientRect(),x=q.x+q.width/2,y=q.y+q.height/2,T=(t,x,y)=>{const a=new Touch({identifier:7,target:e,clientX:x,clientY:y}),v=new TouchEvent(t,{bubbles:true,cancelable:true,touches:t==='touchend'?[]:[a],changedTouches:[a]});e.dispatchEvent(v)};
  T('touchstart',x,y);T('touchend',x+dx,y+dy);e.click()},[dx,dy]);
await p2.evaluate(()=>{document.querySelector('#sheet').scrollTop=0});const plus=p2.locator('#fl .hs input').first();await plus.evaluate(e=>e.scrollIntoView({block:'center'}));await p2.waitForTimeout(500);const n5=(await dz2()).items.length,s5=await SY();
await zgub(plus,0,-180);await p2.waitForTimeout(500);ok((await dz2()).items.length===n5&&await SY()>s5+100,`iPhone: szybkie pociągnięcie ze zgubionymi ruchami przewija arkusz (${Math.round(await SY()-s5)} px), a „+” nie dodaje produktu`);
const plus2=p2.locator('#fl .hs input').first();await plus2.evaluate(e=>e.scrollIntoView({block:'center'}));await p2.waitForTimeout(700);await zgub(plus2,0,0);await p2.waitForTimeout(300);ok((await dz2()).items.length===n5+1,'iPhone: zwykłe stuknięcie w „+” zaraz potem dodaje produkt');
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
