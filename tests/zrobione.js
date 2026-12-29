// Test: stuknięcie zrobionego ćwiczenia pokazuje wyniki, a niczego nie poprawia. Poprawianie zaczyna dopiero stuknięcie kafla serii. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zrobione.js [light|dark]   (SHOT=folder zapisuje zrzuty)
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',TH=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const L=['Wyciskanie sztangi na ławce','Wiosłowanie sztangą','Uginanie ramion z hantlami'],W=[80,60,12],T=Date.now(),h=(id,n)=>({id,name:'Test',date:dk(new Date(T-n*864e5)),start:T-n*864e5-36e5,end:T-n*864e5,ex:L.map((name,i)=>({name,reps:'5-8',sets:[1,2,3].map(()=>({w:String(W[i]),r:'6',done:true}))}))});
const seed={settings:{},days:{},foods:{},favs:{},savedAt:1,routines:{a:{id:'a',name:'Test',d:1,o:0,c:'2026-01-01',ex:L.map(name=>({name,sets:3,reps:'5-8'}))}},
  workouts:{h1:h('h1',3),h2:h('h2',7),t:{id:'t',name:'Test',date:dk(new Date()),start:T-12e5,ex:L.map((name,i)=>({name,reps:'5-8',sets:[7,7,6].map((r,j)=>({w:String(W[i]),r:String(r),...(i?{done:false}:{done:true,t:T-9e5+j*1e5})}))}))}}};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
for(const[w,h0]of[[390,844],[320,568]]){console.log(`== ${w}×${h0} ${TH}`);
const ctx=await b.newContext({viewport:{width:w,height:h0},hasTouch:true,isMobile:true,colorScheme:TH,serviceWorkers:'block',deviceScaleFactor:process.env.SHOT?2:1});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
const tap=async s=>{await p.locator(s).first().tap();await p.waitForTimeout(350)},n=s=>p.locator(s).count(),nb=s=>s.replace(/\u00a0/g,' '),tx=async s=>nb(await p.locator(s).first().innerText());
const dane=()=>p.evaluate(()=>JSON.stringify(Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(x=>!x.end).ex)),pulpit=()=>tx('.set.nx .dkt'),cale=()=>p.locator('.ex.pod').evaluate(e=>{const q=e.getBoundingClientRect(),d=document.querySelector('.set.nx,.fin').getBoundingClientRect();return q.top>=0&&q.bottom<=d.top+1});
if(!await n('.exz'))await tap('#nav button:nth-child(2)');
const d0=await dane(),p0=await pulpit();
await tap('.exz.ok');if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}/zrobione-${w}-${TH}.png`});
ok(await n('.ex.pod .sk.ok')===3&&await n('.ex.pod .ost')===1&&await cale(),'zrobione ćwiczenie pokazuje trzy wyniki i „Ostatnio”, całe nad pulpitem');
ok(await pulpit()===p0&&!/Poprawiasz/i.test(await tx('#app,body'))&&await n('.sk.on')===1&&await n('.ex.pod .sk.on')===0,'na pulpicie dalej ta sama seria do zrobienia: '+p0.replace(/\n/g,' '));
await tap('.ex.pod .ost');ok(await n('.ex.pod .osl li')>=2,'„Ostatnio” rozwija wcześniejsze wyniki');ok(await dane()===d0,'samo oglądanie niczego nie zmienia w danych');
await tap('.ex.pod .sk >> nth=2');ok(/Poprawiasz serię 3/i.test(await pulpit())&&await n('.ex.pod')===0&&await n('.ex.on')===1,'drugie stuknięcie, w kafel: „Poprawiasz serię 3”');
await tap('.exz >> nth=0');ok(await pulpit()===p0,'inne ćwiczenie: znowu seria do zrobienia');
await tap('.exz.ok');await tap('.set.nx [data-a=tick]');ok(await n('.ex.pod')===0&&JSON.parse(await dane())[1].sets[0].done===true,'ptaszek działa przy otwartych wynikach: zapisuje bieżącą serię i zwija wyniki');
await tap('.exz.ok');await tap('.ex.pod .pl');ok(/Seria 4 z 4/i.test(await pulpit()),'plus przy zrobionym ćwiczeniu dokłada czwartą serię');
await ctx.close();
const c2=await b.newContext({viewport:{width:w,height:h0},hasTouch:true,isMobile:true,colorScheme:TH,serviceWorkers:'block'}),s2=JSON.parse(JSON.stringify(seed));s2.workouts.t.ex.forEach(e=>e.sets.forEach(q=>{q.done=true;q.t=T-5e5}));
await c2.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(s2));const q=await c2.newPage();q.on('pageerror',e=>errs.push(e.message));await q.goto(URL0);await q.waitForSelector('#nav [aria-current=true]');if(!await q.locator('.exz').count())await q.locator('#nav button').nth(1).tap();
await q.waitForSelector('.exz.ok');await q.locator('.exz.ok').nth(1).tap();await q.waitForTimeout(350);ok(await q.locator('.ex.pod .sk.ok').count()===3&&await q.locator('.fin [data-a=finish]').count()===1&&!await q.locator('.set.nx').count(),'po całym treningu: wyniki widać, a „Zakończ trening” zostaje na miejscu');
await q.locator('.exz.ok').first().tap();await q.waitForTimeout(350);ok(await q.locator('.ex.pod').count()===1&&/Wyciskanie/i.test(await q.locator('.ex.pod .exn').innerText()),'otwarte są wyniki jednego ćwiczenia naraz');await c2.close()}
ok(!errs.length,'bez błędów'+(errs.length?': '+errs.join('; '):''));await b.close();console.log(fails?`${fails} nie przeszło`:'Wszystko przeszło');process.exit(fails?1:0)})();
