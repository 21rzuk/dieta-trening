// Test: kg i powtórzenia bez klawiatury (od 1.22.0). Suwaki pod bieżącą serią: przeciąganie palcem, − i +, przytrzymanie, przejście na następną serię,
// stuknięcie w inną serię bez klawiatury, przewijanie nad suwakiem i zapis. Dotyk idzie przez CDP, więc działa touch-action jak na telefonie.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/serie.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const EX=[['Wyciskanie sztangi na ławce',4,'5–8'],['Podciąganie na drążku',3,'6–10'],['Uginanie z hantlami',3,'10–15'],['Brzuszki na maszynie',3,'10–15']];
const seed=hist=>{const ws={};if(hist){const d=new Date(Date.now()-3*864e5);ws.h={id:'h',name:'Góra A',date:dk(d),start:+d-4e6,end:+d,ex:[{name:EX[0][0],goal:'4 × 5–8',sets:[1,2,3,4].map(()=>({w:61.25,r:7,done:true,t:+d}))}]}}
  return{settings:{kcal:0,p:0,f:0,c:0},days:{},foods:{},routines:{a:{id:'a',name:'Góra A',d:1,o:0,c:'2026-11-01',ex:EX.map(([name,sets,reps])=>({name,sets,reps}))}},workouts:ws,favs:{},savedAt:1}};
(async()=>{
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const open=async(s,touch=true)=>{const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
  await ctx.addInitScript(s=>{if(s){localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)}},s&&JSON.stringify(s));
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
  const cdp=touch&&await ctx.newCDPSession(p),pt=(x,y)=>[{x:Math.round(x),y:Math.round(y)}];
  const swipe=async(x0,y0,x1,y1,n=14)=>{await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(x0,y0)});for(let i=1;i<=n;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n)});await p.waitForTimeout(16)}
    await p.waitForTimeout(120);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(400)}; // palec staje przed oderwaniem, a stuknięcie zaraz po ruchu Chrome bierze za zatrzymanie przewijania
  const I=(f,e,s)=>p.locator(`input[data-f=${f}][data-e="${e}"][data-s="${s}"]`),col=(f,e)=>p.locator(`input[data-f=${f}][data-e="${e}"]`).evaluateAll(a=>a.map(x=>x.value).join(' '));
  const at=()=>p.evaluate(()=>{const r=document.querySelector('.set.nx'),q=document.querySelector('#qs');return r?r.dataset.e+':'+r.dataset.s+(q&&q.previousElementSibling===r&&document.querySelectorAll('.qs').length===1?'':' BEZ SUWAKÓW'):'brak'});
  const R=f=>p.locator(`#qs [data-q=${f}]`).evaluate(i=>{const r=i.getBoundingClientRect(),w=r.width-28;return{v:+i.value,min:+i.min,max:+i.max,st:+i.step,nil:i.classList.contains('nil'),x:r.left+14+(i.value-i.min)/(i.max-i.min)*w,y:r.top+r.height/2,l:r.left,r:r.right,w}});
  const st=(f,n)=>p.locator(`#qs [data-a=sStep][data-f=${f}][data-n="${n}"]`),tick=(e,s)=>p.locator(`[data-a=tick][data-e="${e}"][data-s="${s}"]`),saved=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end));
  const seen=()=>p.evaluate(()=>{const q=document.querySelector('#qs').getBoundingClientRect(),r=document.querySelector('#rest'),n=(r.hidden?document.querySelector('#nav'):r).getBoundingClientRect();return q.top>=0&&q.bottom<=n.top});
  const toast=()=>p.locator('#toast').textContent();
  return{ctx,p,cdp,swipe,I,col,at,R,st,tick,saved,seen,toast}};
// 1. pierwszy trening bez historii: puste kg, suwaki od razu pod pierwszą serią
{const{ctx,p,swipe,I,col,at,R,st,tick,saved,seen,toast}=await open(seed(0));
await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start][data-id]').first().tap();await p.waitForTimeout(150);
ok(await at()==='0:0','suwaki są pod pierwszą serią');
let k=await R('w'),rr=await R('r');ok(k.nil&&k.v===40&&k.min===20&&k.st===2.5&&!rr.nil&&rr.v===5,'sztanga bez historii: suwak kg pusty, start od 40 kg, powtórzenia z planu (5)');
await tick(0,0).tap();ok(await p.locator('.set.done').count()===0&&(await toast()).includes('Ustaw ciężar pod serią')&&!(await toast()).includes('0, gdy'),'bez kilogramów seria się nie zapisze: „Ustaw ciężar pod serią”');
await st('w',1).tap();ok(await col('w',0)==='40 40 40 40','pierwsze + ustawia 40 kg we wszystkich seriach');
await st('w',1).tap();ok(await col('w',0)==='42,5 42,5 42,5 42,5'&&(await R('w')).v===42.5&&!(await R('w')).nil,'drugie + dokłada krok 2,5 kg, suwak idzie razem');
await st('w',-1).tap();ok(await col('w',0)==='40 40 40 40','− odejmuje krok');
await p.waitForTimeout(400);ok((await saved()).ex[0].sets.every(s=>num(s.w)===40),'ciężar jest zapisany');
// przeciąganie z dowolnego miejsca paska: kółko przesuwa się o tyle, o ile palec, bez skoku pod palec
k=await R('w');await swipe(k.l+k.w*.55,k.y,k.l+k.w*.55+61,k.y);let k2=await R('w');const want=k.v+(61-6-61/14)/k.w*(k.max-k.min);
ok(k2.v>k.v+10&&Math.abs(k2.v-want)<=5&&await col('w',0)===Array(4).fill(kg(k2.v)).join(' '),`przeciągnięcie o 61 px od środka paska: z ${kg(k.v)} na ${kg(k2.v)} kg w całym ćwiczeniu, bez skoku pod palec`);
await swipe(k2.x,k2.y,k2.l-40,k2.y);ok((await R('w')).v===20&&await col('w',0)==='20 20 20 20','przeciągnięcie w lewo do końca: 20 kg (pusty gryf)');
// stuknięcie obok kółka to jeden krok, w kółko nic
k=await R('w');await p.touchscreen.tap(k.r-20,k.y);ok((await R('w')).v===22.5,'stuknięcie daleko po prawej: tylko jeden krok w górę (22,5 kg)');
k=await R('w');await p.touchscreen.tap(k.x,k.y);ok((await R('w')).v===22.5,'stuknięcie w kółko nic nie zmienia');
// przewijanie w pionie z palcem na suwaku
const y0=await p.evaluate(()=>scrollY);k=await R('w');await swipe(k.l+k.w*.7,k.y,k.l+k.w*.7+8,k.y-220);await p.waitForTimeout(300);const y1=await p.evaluate(()=>scrollY);
ok(y1>y0+60&&(await R('w')).v===22.5,`przewijanie palcem po suwaku przewija ekran (${y1-y0} px), a ciężar zostaje`);await p.evaluate(()=>scrollTo(0,0));
// przytrzymanie +
{const c=await st('w',1).boundingBox(),v=(await R('w')).v;await p.mouse.move(c.x+22,c.y+22);await p.mouse.down();await p.waitForTimeout(1100);await p.mouse.up();const n=((await R('w')).v-v)/2.5;ok(n>=4&&n<=12,`przytrzymane + powtarza krok (${n} razy w ok. 1 s)`)}
// powtórzenia: suwak do końca i dalej plusem
rr=await R('r');await swipe(rr.x,rr.y,rr.r+60,rr.y);ok((await R('r')).v===20&&await col('r',0)==='20 5 5 5','powtórzenia: suwak do końca to 20, tylko w tej serii');
await st('r',1).tap();ok((await R('r')).v===21&&(await R('r')).max>21&&await col('r',0)==='21 5 5 5','+ na końcu skali idzie dalej (21), a suwak się poszerza');
await swipe((await R('r')).x,rr.y,rr.l-60,rr.y);ok((await R('r')).v===1,'powtórzenia: najmniej 1');
for(let i=0;i<5;i++)await st('r',1).tap();ok(await col('r',0)==='6 5 5 5'&&await col('w',0)===Array(4).fill(await I('w',0,0).inputValue()).join(' '),'pięć razy +: 6 powtórzeń w tej serii, następne zostają przy 5, a kilogramy są wspólne');
// odhaczenie: suwaki przechodzą pod następną serię i nie chowają się pod licznikiem przerwy
while((await R('w')).v>60)await st('w',-1).tap();while((await R('w')).v<60)await st('w',1).tap();
await tick(0,0).tap();await p.waitForTimeout(500);ok(await at()==='0:1'&&await p.locator('.set.done').count()===1&&await p.locator('#rest').isVisible()&&await seen(),'po odhaczeniu suwaki są pod drugą serią, nad licznikiem przerwy');
await st('w',1).tap();ok(await col('w',0)==='60 62,5 62,5 62,5','kilogramy: zmiana w drugiej serii idzie na kolejne, a zrobiona zostaje (60)');
await st('r',1).tap();await st('r',1).tap();await p.waitForTimeout(350);ok(await col('r',0)==='6 7 5 5'&&(await saved()).ex[0].sets.map(s=>num(s.r)).join(' ')==='6 7 5 5','powtórzenia: zmiana w drugiej serii zostaje tylko w niej, też w zapisie');
await tick(0,1).tap();await p.waitForTimeout(500);await tick(0,2).tap();await p.waitForTimeout(600);ok(await at()==='0:3'&&await seen(),'czwarta seria: suwaki dalej widoczne nad licznikiem przerwy');
// poprawka zrobionej serii: pierwsze stuknięcie w liczbę tylko przenosi suwaki
await I('w',0,0).tap();await p.waitForTimeout(400);ok(await at()==='0:0'&&await p.evaluate(()=>document.activeElement.tagName)!=='INPUT','stuknięcie w liczbę innej serii przenosi suwaki bez klawiatury');
await st('w',-1).tap();await p.waitForTimeout(350);ok(await col('w',0)==='57,5 62,5 62,5 62,5'&&(await saved()).ex[0].sets[0].done===true&&num((await saved()).ex[0].sets[0].w)===57.5,'poprawiona zrobiona seria (57,5 kg) dalej jest zrobiona');
await I('w',0,0).tap();await p.waitForTimeout(150);ok(await p.evaluate(()=>document.activeElement.dataset.f+document.activeElement.dataset.s+document.activeElement.inputMode)==='w0decimal','drugie stuknięcie w liczbę otwiera klawiaturę');
await p.keyboard.type('58,5');ok(await I('w',0,0).inputValue()==='58,5'&&(await R('w')).v===57.5||(await R('w')).v===60,'wpisana liczba zastępuje starą, a suwak idzie za nią');await p.evaluate(()=>document.activeElement.blur());
await I('w',0,0).tap();await p.waitForTimeout(150);await p.keyboard.type('16');await p.evaluate(()=>document.activeElement.blur());k=await R('w');ok(k.v===15||k.v===17.5,'ciężar poniżej skali suwaka ją poszerza, dalej po wielokrotnościach kroku ('+k.min+' do '+k.max+')');
await st('w',1).tap();ok(await I('w',0,0).inputValue()==='17,5','+ po wpisanych 16 kg daje 17,5');
await I('w',0,0).tap();await p.waitForTimeout(150);await p.keyboard.type('58,5');await p.evaluate(()=>document.activeElement.blur());
await p.locator('[data-a=setSel][data-e="0"][data-s="3"]').tap();ok(await at()==='0:3','stuknięcie w numer serii przenosi suwaki');
await p.reload();await p.waitForSelector('#qs');ok(await at()==='0:3'&&await col('w',0)==='58,5 62,5 62,5 62,5','po ponownym otwarciu wszystko jest na miejscu, suwaki pod następną serią');
await tick(0,3).tap();await p.waitForTimeout(900);ok(await at()==='1:0'&&await seen(),'po ostatniej serii suwaki są w następnym ćwiczeniu');
// dodatkowa seria w skończonym ćwiczeniu
await p.locator('[data-a=setAdd][data-e="0"]').tap();await p.waitForTimeout(500);ok(await at()==='0:4'&&await seen()&&await I('w',0,4).inputValue()==='62,5','dodatkowa seria: suwaki od razu pod nią, z ostatnim ciężarem');
await p.locator('[data-a=setDel][data-e="0"]').tap();await p.waitForTimeout(100);ok(await at()==='1:0','po usunięciu dodatkowej serii suwaki wracają do następnego ćwiczenia');
// masa ciała: dociążenie od 0, puste pole przechodzi
k=await R('w');ok(!k.nil&&k.min===0&&k.v===0&&k.max===50,'podciąganie: suwak dociążenia od 0 do 50 kg');
await st('w',1).tap();await st('w',1).tap();ok(await col('w',1)==='5 5 5','podciąganie: dociążenie 5 kg');await st('w',-1).tap();await st('w',-1).tap();ok(await col('w',1)==='  ','0 kg dociążenia to puste pole');
await tick(1,0).tap();await p.waitForTimeout(300);ok(await p.locator('.set.done').count()===5&&await at()==='1:1','seria z masą ciała zapisuje się bez kilogramów');
// hantle: 0 kg można ustawić suwakiem
await p.locator('[data-a=setSel][data-e="2"][data-s="0"]').tap();await p.waitForTimeout(400);k=await R('w');ok(await at()==='2:0'&&k.nil&&k.min===0&&k.v===10,'hantle bez historii: start od 10 kg');
await tick(2,0).tap();ok((await toast()).includes('0, gdy bez ciężaru')&&await p.locator('.set.done').count()===5,'hantle bez kilogramów: prośba o ciężar (0, gdy bez ciężaru)');
await p.waitForTimeout(400);k=await R('w');await swipe(k.x,k.y,k.l-60,k.y);ok(await col('w',2)==='0 0 0'&&!(await R('w')).nil,'suwak do zera: wpisane 0 kg');
ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'nic nie wystaje poza ekran');
await p.screenshot({path:'/tmp/serie-'+scheme+'.png'});await ctx.close()}
// 2. z historią cel na dziś jest już wpisany: jedno stuknięcie na serię
{const{ctx,p,col,at,R,tick,st}=await open(seed(1));
await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start][data-id]').first().tap();await p.waitForTimeout(150);
const w0=await I0(p),k=await R('w');ok(w0==='61,25'&&await col('w',0)==='61,25 61,25 61,25 61,25'&&!k.nil,'z historią: kilogramy i powtórzenia celu są wpisane');
await tick(0,0).tap();await p.waitForTimeout(200);ok(await p.locator('.set.done').count()===1&&await at()==='0:1','jedno stuknięcie zapisuje serię');
await st('w',1).tap();ok((await col('w',0)).startsWith('61,25 62,5 62,5'),'+ z ciężaru spoza kroku idzie do najbliższej wielokrotności (62,5 kg)');await ctx.close()}
// 2b. nowe ćwiczenie bez powtórzeń: po odhaczeniu następna seria zaczyna od zrobionych, a zmiana w niej dotyczy tylko jej
{const{ctx,p,col,at,R,tick,st}=await open(seed(0));
await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start]:not([data-id])').tap();await p.fill('#xn','Wyciskanie na maszynie');await p.locator('[data-a=exSave]').tap();await p.waitForTimeout(200);
ok(await col('r',0)==='  '&&(await R('r')).nil,'nowe ćwiczenie: powtórzenia puste we wszystkich seriach');
await st('w',1).tap();for(let i=0;i<4;i++)await st('r',1).tap();const a=await col('r',0);ok(/^\d+  $/.test(a),'powtórzenia wpisują się tylko w pierwszej serii ('+a.trim()+')');
await tick(0,0).tap();await p.waitForTimeout(300);const n=+a.trim();ok(await at()==='0:1'&&await col('r',0)===n+' '+n+' ','po odhaczeniu druga seria zaczyna od tej samej liczby, trzecia czeka pusta');
await st('r',-1).tap();ok(await col('r',0)===n+' '+(n-1)+' ','w drugiej serii o jedno mniej: pierwsza i trzecia bez zmian');await ctx.close()}
// 3. komputer z klawiaturą: pola działają jak dawniej
{const{ctx,p,I,col,at}=await open(seed(0),false);
await p.click('#nav [data-t=trening]');await p.click('[data-a=start][data-id]');await I('w',0,0).fill('50');await I('r',0,2).click();
ok(await at()==='0:2'&&await p.evaluate(()=>document.activeElement.dataset.f+document.activeElement.dataset.s)==='r2','bez dotyku: kliknięcie w pole innej serii od razu je otwiera, suwaki idą za nim');
await p.keyboard.type('7');ok(await col('r',0)==='5 5 7 5'&&await col('w',0)==='50 50 50 50','wpisywanie z klawiatury bez zmian');await ctx.close()}
// 4. suwaki przy liczeniu celu: ten sam chwyt
{const{ctx,p,swipe}=await open(null);
await p.locator('#sheet .btn').first().tap();await p.waitForTimeout(250);await p.locator('#sheet [data-a]',{hasText:/masę|budować|utrzym/i}).first().tap().catch(()=>{});await p.waitForTimeout(250);
const g=async()=>p.locator('#obhr').evaluate(i=>{const r=i.getBoundingClientRect();return{v:+i.value,l:r.left,r:r.right,y:r.top+r.height/2,w:r.width}});
if(await p.locator('#obhr').count()){await p.locator('#obhr').scrollIntoViewIfNeeded();let a=await g();await swipe(a.l+a.w*.8,a.y,a.l+a.w*.8-70,a.y);let c=await g();ok(c.v<a.v-8&&c.v>a.v-22&&await p.inputValue('#obh')===String(c.v),`wzrost: przeciągnięcie z dowolnego miejsca (${a.v} na ${c.v} cm)`);
  await p.touchscreen.tap(c.r-8,c.y);ok((await g()).v===c.v+1,'wzrost: stuknięcie obok kółka to 1 cm')}else ok(false,'nie widać suwaka wzrostu w powitaniu');await ctx.close()}
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.log('CRASH '+e.message);process.exit(1)});
function num(v){return parseFloat(String(v??'').replace(',','.'))||0}
function kg(v){return String(Math.round(v*100)/100).replace('.',',')}
function I0(p){return p.locator('input[data-f=w][data-e="0"][data-s="0"]').inputValue()}
