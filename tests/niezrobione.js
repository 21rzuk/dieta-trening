// Test: serie, których nie odhaczono przed „Zakończ”: zostają przy treningu, dają się uzupełnić także po ponownym otwarciu aplikacji, a „Zabrakło sił” zatrzymuje cel. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/niezrobione.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const SR=new Date(2026,11,26,18),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),T=n=>{const d=new Date(SR);d.setDate(d.getDate()+n);return d};
const LA='Wyciskanie sztangi na ławce',WZ='Wznosy bokiem',BI='Uginanie ramion z hantlami',TR='Prostowanie ramion na wyciągu';
const W=(id,n,name,ex)=>[id,{id,name,date:iso(T(n)),start:+T(n)-36e5,end:+T(n),ex:ex.map(([name,w,r])=>({name,sets:[1,2,3].map(()=>({w:String(w),r:String(r),done:true}))}))}];
const DANE={settings:{kcal:0,p:0,f:0,c:0,promo:0},days:{},foods:{},favs:{},routines:{a:{id:'a',name:'Góra',d:6,o:1,c:'2026-11-01',ex:[[LA,3,'5-8'],[WZ,3,'12-15'],[BI,3,'10-12'],[TR,3,'10-12']].map(([name,sets,reps])=>({name,sets,reps}))}},workouts:Object.fromEntries([W('w1',-7,'Góra',[[LA,80,8],[WZ,9,13],[BI,12.5,10]])])};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],url=process.env.URL0||'http://localhost:8123/';
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});await c.clock.install({time:SR});
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify(DANE));
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));const wait=(ms=650)=>p.waitForTimeout(ms),tap=async s=>{await p.locator(s).first().click();await wait()},jest=s=>p.locator(s).count(),tx=async s=>(await p.locator(s).first().textContent()).replace(/\u00a0/g,' ');
const otw=async()=>{await p.goto(url);await wait(300);await p.click('#nav [data-t=trening]');await wait(200)},trening=()=>p.evaluate(()=>{const W=Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>w.id!=='w1'&&!w.kind);return W[W.length-1]}),pisz=async(s,v)=>{await p.locator(s).evaluate((i,v)=>{i.focus();i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.blur()},v);await wait(150)};
await otw();await tap('.dk [data-a=start]');for(let i=0;i<3;i++)await tap('.set.nx .ok');
await tap('.set.nx .ok');
await tap('.wkb [data-a=finish]');ok(!(await trening()).end&&/Nieodhaczone: 8 serii\. Przytrzymaj/.test(await tx('#toast')),'jedno stuknięcie w „Zakończ” przy brakujących seriach nie kończy treningu, tylko mówi, ile ich zostało');
const trzymaj=async ms=>{await p.locator('.wkb [data-a=finish]').scrollIntoViewIfNeeded();const q=await p.locator('.wkb [data-a=finish]').boundingBox(),c=await p.context().newCDPSession(p),P=[{x:q.x+q.width/2,y:q.y+q.height/2}];await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:P});await wait(ms);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait()};
await c.clock.runFor(7000);await trzymaj(650);ok(!!(await trening()).end&&await jest('#shade.on #sheet [data-a=nieSil]')===1,'przytrzymanie kończy i pokazuje podsumowanie');
await tap('[data-a=wUndo]');await c.clock.runFor(7000);await tap('.wkb [data-a=finish]');await tap('.wkb [data-a=finish]');let w=await trening(),t=await tx('#sheet');
ok(w.ex.map(e=>e.sets.length).join()==='3,1'&&w.nie.map(e=>e.name+e.sets.length).join()===[WZ+2,BI+3,TR+3].join()&&w.ex.every(e=>e.sets.every(s=>s.done)),'zrobione serie jak dotąd, niezrobione osobno');
ok(/Nieodhaczone: 8 serii/.test(t)&&await jest('[data-a=zPlanu]')===1&&await jest('[data-a=nieSil]')===1&&await jest('#sheet [data-a=editW]')===1&&/2\/2/.test(t),'po treningu: dopisz jak w planie, zabrakło sił albo uzupełnij');
await tap('[data-a=nieSil]');t=await tx('#sheet');ok((await trening()).nie.every(e=>e.zs)&&/1\/2/.test(t)&&/zabrakło sił/.test(t)&&!await jest('[data-a=zPlanu]'),'„Zabrakło sił”: cel wznosów liczy się jako niezrobiony');
await tap('#sheet [data-a=close]');ok(/9 × 14/.test(await tx('.plr[data-i="1"]')),'następnym razem ten sam cel, a nie wyższy');
// ponowne otwarcie aplikacji: niczego nie trzeba pamiętać
await otw();await tap('.tr-zr');ok(/Zabrakło sił: 8 serii/.test(await tx('#sheet'))&&/9 × 14/.test(await tx('#sheet')),'po ponownym otwarciu aplikacji niezrobione serie dalej są w treningu');
await tap('.tr-dop [data-a=editW]');ok(await jest('.ewx')===4&&await jest('.ewx .set.done')===4&&await jest('.ewx .set:not(.done):not(.sethead)')===8,'poprawianie: zrobione z ptaszkiem, brakujące czekają z liczbami z planu');
const E=n=>`.ewx:has(h3 span:text-is("${n}"))`;await tap(E(WZ)+' .set:not(.done) .ok');ok(await jest(E(WZ)+' .set.done')===2,'ptaszek przy brakującej serii: zrobiona');
await pisz(E(BI)+' .set:nth-of-type(2) input[data-ew$=r]','8');ok(await jest(E(BI)+' .set.done')===1,'wpisane powtórzenia: ptaszek sam');
await tap(E(TR)+' .set:not(.done) .ok');ok(await jest(E(TR)+' .set.done')===0&&await p.evaluate(()=>document.activeElement.dataset.ew||'').then(x=>/:w$/.test(x)),'bez ciężaru ptaszka nie ma, a kursor stoi w polu z ciężarem');
await pisz(E(TR)+' .set:nth-of-type(2) input[data-ew$=w]','30');await tap(E(LA)+' [data-a=ewSer]');ok(await jest(E(LA)+' .set.done')===4,'„+ Seria” dokłada serię z liczbami poprzedniej');
await tap(E(WZ)+' [data-a=ewSil]');await tap('[data-a=ewCw]');ok(await jest('#xl [data-a=ewWez]')>5,'ćwiczenie spoza listy wybiera się z tej samej listy co zawsze');await tap('#xl [data-a=ewWez]:has-text("Face pull")');ok(await jest('.ewx')===5&&await jest(E(BI)+' .set.done')===1,'dodane ćwiczenie jest na końcu, a wcześniejsze poprawki zostały');
await tap('[data-a=saveEW]');w=await trening();const S=n=>((w.ex.find(e=>e.name===n)||{}).sets||[]).map(s=>s.w+'x'+s.r).join();
ok(S(LA)==='82,5x5,82,5x5,82,5x5,82,5x5'&&S(WZ)==='9x14,9x14'&&S(BI)==='12,5x8'&&S(TR)==='30x10'&&w.nie.find(e=>e.name===WZ).sets.length===1&&!w.nie.find(e=>e.name===WZ).zs&&w.nie.find(e=>e.name===BI).zs===1&&w.ex.find(e=>e.name===BI).tr>0,'zapis: '+[LA,WZ,BI,TR].map(S).join(' | '));
ok(await p.locator('#toast button').isVisible(),'poprawki da się cofnąć');await p.locator('#toast button').click();await wait();ok((await trening()).nie.reduce((n,e)=>n+e.sets.length,0)===8,'Cofnij oddaje trening sprzed poprawek');
// dawny trening, zapisany bez niezrobionych serii
await tap('[data-a=showW][data-id=w1]');ok(!await jest('#sheet .tr-dop'),'dawny trening: bez pytania o niezrobione serie');await tap('[data-a=editW]');await tap(E(BI)+' [data-a=ewSer]');await tap(E(BI)+' .set.done:last-of-type .ok').catch(()=>{});await tap('[data-a=saveEW]');
w=await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).workouts.w1);ok(w.ex[2].sets.length+((w.nie||[])[0]||{sets:[]}).sets.length===4,'w dawnym treningu też da się dołożyć serię');
// trening sprzed tej wersji: w planie 3 serie, zapisana jedna
await p.evaluate(()=>{const s=JSON.parse(localStorage['fit.v1']),w=s.workouts.w1;delete w.nie;w.ex[1].sets.length=1;w.ex[2].sets.length=1;localStorage['fit.v1']=JSON.stringify(s)});await otw();await p.evaluate(()=>document.querySelector('[data-a=showW][data-id=w1]').click());await wait();await tap('.btns [data-a=editW]');
ok(await jest(E(WZ)+' .set:not(.done):not(.sethead)')===2&&await jest(E(BI)+' .set:not(.done):not(.sethead)')===2&&await jest(E(LA)+' .set.done')===3,'dawny trening z jedną serią zamiast trzech: brakujące dwie czekają z tymi samymi liczbami');
await tap('[data-a=saveEW]');const w1=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']).workouts.w1);w=await w1();ok(!w.nie&&w.ex.map(e=>e.sets.length).join()==='3,1,1','bez ptaszka domysł nigdzie się nie zapisuje');
await tap('.btns [data-a=editW]').catch(()=>{});if(!await jest('.ewx')){await p.evaluate(()=>document.querySelector('[data-a=showW][data-id=w1]').click());await wait();await tap('.btns [data-a=editW]')}
await tap(E(WZ)+' .set:not(.done) .ok');await tap(E(WZ)+' .set:not(.done) .ok');await tap(E(BI)+' [data-a=ewSil]');await tap('[data-a=saveEW]');w=await w1();ok(w.ex.map(e=>e.sets.length).join()==='3,3,1'&&w.ex[1].sets.every(s=>s.done&&!('dom'in s)&&s.w==='9'&&s.r==='13')&&w.nie.length===1&&w.nie[0].zs===1&&w.nie[0].sets.length===2,'dwa ptaszki dopisują dwie serie, a „Zabrakło sił” zostaje przy bicepsie');
// powrót do treningu, także po zamknięciu podsumowania i aplikacji
await p.evaluate(id=>{document.querySelector('[data-a=showW][data-id="'+id+'"]').click()},(await trening()).id);await wait();ok(await jest('#sheet [data-a=wWroc]')===1,'świeżo zakończony trening: „Wróć do treningu”');await tap('#sheet [data-a=wWroc]');
w=await trening();ok(!w.end&&!w.nie&&w.ex.map(e=>e.sets.length).join()==='3,3,3,3'&&w.ex.flatMap(e=>e.sets).filter(s=>s.done).length===4&&await jest('.set.nx')===1,'trening trwa dalej ze wszystkimi seriami');
await c.clock.runFor(100);ok(!errs.length,'bez błędów na stronie '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e.message.slice(0,600));process.exit(1)});
