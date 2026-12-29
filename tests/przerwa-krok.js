// Test: po trzech treningach Szlif sam zmienia przerwę i krok ciężaru, mówi o tym w podsumowaniu, a Cofnij oddaje to, co było (liczenie: tests/nauka.js).
// Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/przerwa-krok.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const F='Face pull',H='Uginanie ramion z hantlami',T=n=>new Date(Date.now()-n*864e5);
// dwa treningi: face pull z odpoczynkiem ok. 2:30 (licznik 1:30), hantle 12 kg (krok 2,5 kg)
const W=n=>{const d=T(n);let t=+d-36e5;const L=(w,r,od)=>[0,1,2].map(()=>({w:String(w),r:String(r),done:true,t:t+=(od+15+3*r)*1e3}));return{id:'h'+n,name:'Test',date:dk(d),start:+d-36e5,end:+d,ex:[{name:F,reps:'12-15',sets:L(15,12,150)},{name:H,reps:'8-12',sets:L(12,9,90)}]}};
const seed={settings:{},days:{},foods:{},favs:{},savedAt:1,routines:{a:{id:'a',name:'Test',d:1,o:0,c:'2026-01-01',ex:[{name:F,sets:3,reps:'12-15'},{name:H,sets:3,reps:'8-12'}]}},workouts:{h7:W(7),h3:W(3)}};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install();await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
const wait=(ms=900)=>p.clock.runFor(ms),nb=s=>s.replace(/\u00a0/g,' '),tap=async s=>{await p.locator(s).first().tap();await wait()},ark=async()=>nb(await p.locator('#sheet').innerText()),st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']).settings);
await tap('#nav [data-t=trening]');await tap('[data-a=start][data-id]');
for(let i=0;i<3;i++){await tap('.set.nx [data-a=tick]');if(!i)ok(/^1:(30|29)$/.test(await p.locator('#restt').textContent()),'trzeci trening: licznik jeszcze 1:30');await wait(195e3)}
await tap('[data-a=exMenu]');ok((await p.locator('#sheet .btns button').count())<=4&&!/Przerwa|Krok/i.test(await ark()),'menu ćwiczenia bez przerwy i kroku');await tap('#sheet [data-a=close]');
{const f=p.locator('input[data-f=w]').first();await f.evaluate(i=>{i.value='12';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))});await tap('[data-a=tickAll]')}
await p.evaluate(()=>scrollTo(0,9999));await tap('[data-a=finish]');let t=await ark(),s=await st();
ok(/Nowa przerwa\s+Tyle odpoczywasz: Face pull 1:30 → 2:(15|30|45)/.test(t)&&s.rx['face pull']>=135,'przerwa: '+(t.match(/Face pull 1:30.*/)||[''])[0]);
ok(/Nowy skok ciężaru\s+Tak dokładasz: Biceps hantlami 2,5 → 2 kg/.test(t)&&Object.values(s.stp).join()==='2','krok: '+(t.match(/Biceps hantlami 2,5.*/)||[''])[0]);
ok(/O \d+% (więcej|mniej) kg niż „Test” /.test(t)&&/Nowe rekordy\s+Face pull/i.test(t),'komplet serii: kilogramy obok poprzedniego takiego treningu, a dwa rekordy pod jednym nagłówkiem');
await p.screenshot({path:__dirname+'/zrzuty/przerwa-krok.png'});
await tap('[data-a=nauX][data-k=p]');t=await ark();s=await st();ok(!/Nowa przerwa/.test(t)&&/Nowy skok ciężaru/.test(t)&&!s.rx['face pull']&&Object.values(s.stp).join()==='2','Cofnij przy przerwie zostawia krok');
await tap('[data-a=wUndo]');s=await st();ok(!Object.keys(s.stp||{}).length&&!Object.keys(s.nau||{}).length,'„Cofnij zakończenie” oddaje też krok');
await p.evaluate(()=>scrollTo(0,9999));await tap('[data-a=finish]');await tap('#sheet [data-a=close]');await p.evaluate(()=>scrollTo(0,0));await tap('[data-a=start][data-id]');await tap('.set.nx [data-a=tick]');s=await st();
ok(new RegExp('^'+Math.floor(s.rx['face pull']/60)+':').test(await p.locator('#restt').textContent())&&s.rx['face pull']>90,'następny trening: licznik od razu '+await p.locator('#restt').textContent());
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));
console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
