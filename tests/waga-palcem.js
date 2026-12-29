// Waga na pulpicie Diety: w trakcie przesuwania przycisk obok mówi tę samą liczbę co linijka i że puszczenie zapisuje; przerwany gest niczego nie zapisuje. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/waga-palcem.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},nb=s=>s.replace(/\u00a0/g,' ');
(async()=>{
const ST=await import('../core/state.js?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1]),Z='2026-11-18';
ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{kcal:2300,p:140,f:75,c:260});for(const[d,w]of[['2026-11-15',79.9],['2026-11-17',79.45]])s.days[d]={id:d,items:[],weight:w};const dane=JSON.stringify({...s,savedAt:1});
const br=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),args:['--no-sandbox']}),errs=[];
for(const width of[320,390]){
 const c=await br.newContext({viewport:{width,height:width<350?568:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});await c.addInitScript(x=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.pas','9');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',x)},dane);
 const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(2026,10,18,8,0)});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(9000);
 if(!await p.locator('[data-a=wSame]').count()){await p.locator('.dk [data-k=waga]').tap();await p.clock.runFor(700)}
 const cd=await c.newCDPSession(p),T=(type,x,y)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y}]}),btn=async()=>nb(await p.locator('[data-a=wSame]').textContent()),waga=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{}).weight,Z);
 const pole=await p.locator('.dk pas-n[data-k=wt]').boundingBox(),x=pole.x+pole.width/2,y=pole.y+pole.height/2,do_=async n=>{for(let i=1;i<=10;i++)await T('touchMove',x+(-5-12*n)*i/10,y);await p.clock.runFor(50)};
 ok(await btn()==='Zapisz 79,5 kg',width+': przed ruchem przycisk zapisuje ostatnią wagę');
 const h0=await p.evaluate(()=>document.querySelector('.dk').getBoundingClientRect().height);
 await T('touchStart',x,y);await do_(3);const lin=nb(await p.locator('.pas').textContent()),b=await btn();
 ok(b==='79,2 kgPuść i zapisz'&&/79,2 kg/.test(lin),`${width}: w trakcie ruchu linijka i przycisk mówią to samo: „${b}”, „${lin}”`);ok(/−0,3 kg/.test(lin),width+': różnica od liczby, którą widać (79,5 − 79,2 = 0,3)');
 const m=await p.evaluate(()=>{const e=document.querySelector('[data-a=wSame]'),q=e.getBoundingClientRect();return{h:document.querySelector('.dk').getBoundingClientRect().height,wyst:e.scrollWidth>e.clientWidth||e.scrollHeight>e.clientHeight||q.right>innerWidth}});ok(m.h===h0&&!m.wyst,width+': napis mieści się, pulpit nie skacze');
 await p.screenshot({path:`${__dirname}/zrzuty/waga-palcem-${width}-${arg}.png`});
 await T('touchCancel');await p.clock.runFor(400);ok(await btn()==='Zapisz 79,5 kg'&&nb(await p.locator('.dk pas-n[data-k=wt] b').textContent())==='79,5'&&await waga()===undefined,width+': przerwany gest niczego nie zapisuje i przycisk wraca');
 await T('touchStart',x,y);await do_(3);await T('touchEnd');await p.clock.runFor(400);ok(await waga()===79.2&&/79,2/.test(await p.locator('#toast').textContent()),width+': puszczenie palca zapisuje 79,2 i mówi to');
 await c.close()}
ok(!errs.length,'bez błędów strony '+errs.join());await br.close();console.log(fails?fails+' błędów':'wszystko dobrze');process.exit(fails?1:0)})();
