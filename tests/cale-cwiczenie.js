// Test: podwójny ptaszek nad seriami (całe ćwiczenie jednym stuknięciem), ekran, który nie gaśnie w trakcie treningu, i poprawka zrobionej serii,
// która nie rusza trwającej przerwy. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/cale-cwiczenie.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const B='Wyciskanie sztangi na ławce',P='Podciąganie na drążku',H='Uginanie ramion z hantlami',N='Hip thrust',d3=new Date(Date.now()-3*864e5);
const ex=[[B,85],[P,5],[H,10]].map(([name,w])=>({name,reps:'5-8',sets:[1,2,3].map(()=>({w:String(w),r:'6',done:true}))}));
const seed={settings:{},days:{},foods:{},favs:{},savedAt:1,routines:{a:{id:'a',name:'Test',d:1,o:0,c:'2026-01-01',ex:[B,P,H,N].map(name=>({name,sets:3,reps:'5-8'}))}},
  workouts:{h:{id:'h',name:'Test',date:dk(d3),start:+d3-36e5,end:+d3,ex}}};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);
  window.wl=[];Object.defineProperty(navigator,'wakeLock',{configurable:true,value:{request:async()=>{const o={released:false,release:async()=>{o.released=true;wl.push(['off',Date.now()])}};wl.push(['on',Date.now()]);return o}}})},JSON.stringify(seed));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install();await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
const wait=()=>p.clock.runFor(900),open=()=>p.locator('#shade.on').count(),toast=async()=>(await p.locator('#toast').textContent()).replace(/\u00a0/g,' ');
const act=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end)),done=async e=>(await act()).ex[e].sets.map(s=>s.done?1:0).join('');
const otw=async(e,s)=>{const w=p.locator(`.exz[data-e="${e}"]`);if(await w.count())await w.evaluate(x=>x.click());const k=p.locator(`.sk[data-e="${e}"][data-s="${s}"]:not(.on)`);if(s!=null&&await k.count())await k.evaluate(x=>x.click())}; // seria e:s staje się bieżąca
const set=async(f,e,s,v)=>{await otw(e,s);await p.locator(`input[data-f=${f}][data-e="${e}"][data-s="${s}"]`).evaluate((i,v)=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))},v)};
const all=async e=>{await otw(e);await p.locator(`[data-a=tickAll][data-e="${e}"]`).tap();await wait()},one=async(e,s)=>{await otw(e,s);await p.locator(`[data-a=tick][data-e="${e}"][data-s="${s}"]`).tap();await wait()},undo=async()=>{await p.locator('#toast button').tap();await wait()};
await p.locator('#nav [data-t=trening]').tap();await p.locator('[data-a=start][data-id]').first().tap();await wait();
// całe ćwiczenie
const q=await p.locator('[data-a=tickAll]').first().boundingBox();ok(q.width>=40&&q.height>=30,`podwójny ptaszek obok ptaszka, na pulpicie: ${Math.round(q.width)} × ${Math.round(q.height)} px i większe pole dotyku`);
const w0=(await act()).ex[0].sets.map(s=>s.w+'×'+s.r).join();await all(0);
ok(await done(0)==='111'&&await done(1)==='000','jedno stuknięcie: wszystkie serie tylko tego ćwiczenia');ok((await act()).ex[0].sets.map(s=>s.w+'×'+s.r).join()===w0,'ciężary i powtórzenia bez zmian');
ok((await toast()).includes(B+': 3 serie zapisane'),'komunikat: '+await toast());ok(!await p.locator('#rest').isHidden(),'przerwa ruszyła jak po zwykłej serii');ok(await p.locator('[data-a=tickAll][data-e="0"]').count()===0,'po odhaczeniu podwójny ptaszek znika');
await p.screenshot({path:__dirname+'/zrzuty/cale-cwiczenie.png'});
await undo();ok(await done(0)==='000'&&await p.locator('#rest').isHidden(),'Cofnij: serie i przerwa jak przed stuknięciem');
await one(0,0);await all(0);ok(await done(0)==='111'&&(await toast()).includes('2 serie zapisane'),'po jednej serii: reszta naraz');await undo();ok(await done(0)==='100','Cofnij zostawia serię odhaczoną wcześniej');
await one(0,1);ok(await p.locator('[data-a=tickAll][data-e="0"]').count()===0,'została jedna seria: wystarczy zwykły ptaszek');
// brak liczby i podejrzany ciężar: to samo co przy zwykłym ptaszku
await set('r',3,1,'');await set('w',3,0,'100');await all(3);ok(await done(3)==='000'&&/powt/.test(await toast()),'pusta liczba powtórzeń: nic niezapisane, podpowiedź');
await set('r',1,0,'6');await set('w',1,0,'60');await all(1);ok(await open()&&await done(1)==='000','podciąganie +60 kg: pytanie „na pewno?”, nic niezapisane');
await p.locator('#sheet [data-a=tickNo]').tap();await wait();ok(await done(1)==='000'&&!await open(),'„Popraw”: bez zapisu');
await all(1);await p.locator('#sheet [data-a=tickOk]').tap();await wait();ok(await done(1)==='111'&&!await open(),'„Tak, zapisz”: jedno pytanie, wszystkie serie zapisane');
await set('w',2,0,'12,5');await all(2);ok(await done(2)==='111'&&(await toast()).startsWith('Nowy rekord!'),'rekord w pierwszej z równych serii też jest ogłoszony');
await p.evaluate(()=>{wl.length=0});
// ekran: nie gaśnie przez cały trening, a puszcza dopiero kwadrans po przerwie bez dotyku (zostawiony telefon)
await one(3,0).catch(()=>{});await set('r',3,0,'6');await set('w',3,0,'100');if(await done(3)==='000')await one(3,0);const t0=await p.evaluate(()=>Date.now()),end=await p.evaluate(()=>+localStorage['fit.rest']);
await p.clock.runFor(end-t0+6e4);ok(await p.evaluate(()=>!wl.some(x=>x[0]==='off')),'minutę po przerwie ekran nadal świeci (trwa seria)');
await p.clock.runFor(6e5);ok(await p.evaluate(()=>!wl.some(x=>x[0]==='off')),'i jedenaście minut po niej też (ktoś czeka na sprzęt)');
await p.clock.runFor(3e5);const off=await p.evaluate(()=>(wl.find(x=>x[0]==='off')||[])[1]);ok(off-end>=899e3&&off-end<=903e3,`zostawiony telefon: blokada puszcza ${Math.round((off-end)/1000)} s po przerwie`);
// poprawka zrobionej serii: przerwa, która już leci, zostaje
const rest=()=>p.evaluate(()=>+localStorage['fit.rest']),s3=async i=>(await act()).ex[3].sets[i],nx=()=>p.evaluate(()=>{const r=document.querySelectorAll('.set.nx');return r.length===1?r[0].dataset.e+':'+r[0].dataset.s:'brak'});
await set('w',3,1,'100');await set('r',3,1,'6');await one(3,1);const r1=await rest(),t1=(await s3(1)).t;await p.clock.runFor(2e4);
await one(3,1);ok(!(await s3(1)).done&&await rest()===r1,'zdjęty ptaszek nie rusza przerwy');await set('w',3,1,'97,5');await p.clock.runFor(8e3);await one(3,1);
ok((await s3(1)).done&&(await s3(1)).w==='97.5'&&(await s3(1)).t===t1&&await rest()===r1&&/przerwa liczy się dalej/.test(await toast()),'mniejszy ciężar i ptaszek z powrotem: ta sama przerwa, ta sama godzina serii ('+await toast()+')');
await one(3,1);await p.clock.runFor(5e3);await one(3,1);ok(await rest()===r1,'ptaszek zdjęty przez pomyłkę i od razu wrócony: ta sama przerwa');
await one(3,1);await p.clock.runFor(4e4);await one(3,1);const r2=await rest();ok(r2>r1+3e4,'ptaszek po 40 s bez zmian to nowa seria, więc nowa przerwa');
await one(3,1);await set('r',3,1,'7');await p.clock.runFor(8e4);await one(3,1);const r3=await rest();ok(r3>r2+6e4,'ptaszek po 80 s ze zmianą to też nowa seria');
await otw(3,0);await wait();await set('w',3,0,'95');await one(3,0);
ok((await s3(0)).done&&(await s3(0)).w==='95'&&await rest()===r3&&await nx()==='3:2','zrobiona seria poprawiona bez zdejmowania ptaszka: ptaszek tylko potwierdza, dalej następna seria ('+await nx()+')');
await otw(3,0);await wait();await one(3,0);ok(!(await s3(0)).done&&await rest()===r3,'bez zmiany liczb ptaszek dalej odznacza serię');
await p.clock.runFor(3e4);await all(3);ok(await done(3)==='111'&&await rest()>r3,'reszta ćwiczenia naraz: nowa przerwa');await undo();ok(await rest()===r3&&await done(3)==='010','Cofnij oddaje przerwę sprzed podwójnego ptaszka');
// komunikat i przerwa nie ruszają strony ani nie leżą na „Zakończ”
const gdzie=()=>p.evaluate(()=>{const g=s=>{const e=document.querySelector(s);return e&&e.getBoundingClientRect()},z=g('[data-a=finish]'),k=g('#toast.on'),r=g('#rest:not([hidden])');return{z:Math.round(z.top),zd:Math.round(z.bottom),kg:k&&Math.round(k.top),kd:k&&Math.round(k.bottom),r:r&&Math.round(r.top)}}),dol=async()=>{await p.evaluate(()=>scrollTo(0,1e6));await p.waitForTimeout(80)};
await all(3);await dol();const g1=await gdzie();await p.clock.runFor(9e3);await p.waitForTimeout(80);const g2=await gdzie();ok(g1.kg&&!g2.kg&&g1.zd<=g1.kg&&g1.z===g2.z,'dół strony: „Zakończ” nad komunikatem i w tym samym miejscu, gdy komunikat zniknie: '+JSON.stringify([g1,g2]));
await one(0,0);await all(0);const g3=await gdzie();ok(await p.locator('.fin').count()===1&&g3.kd&&g3.r&&g3.kd<=g3.r&&g3.r<g3.z,'po ostatniej serii: komunikat nad przerwą, przerwa nad „Zakończ trening”: '+JSON.stringify(g3));
await p.locator('#rest [data-a=restSkip]').tap();await p.waitForTimeout(80);const g4=await gdzie();ok(g4.kd&&!g4.r&&g4.kd<=g4.z,'bez przerwy komunikat też nie zasłania „Zakończ trening”: '+JSON.stringify(g4));
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));
console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
