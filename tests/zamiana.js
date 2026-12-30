// Test: zamiana ćwiczenia w trakcie treningu dwoma stuknięciami (⋯ i nazwa): kolejność propozycji, serie, para, „Cofnij”, „Inne z listy”, mały ekran. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zamiana.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const SR=new Date(2026,11,26,18),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),T=n=>{const d=new Date(SR);d.setDate(d.getDate()+n);return d};
const LA='Wyciskanie sztangi na ławce',LH='Wyciskanie hantli na ławce',DI='Pompki na poręczach',BI='Uginanie ramion z hantlami',TR='Prostowanie ramion na wyciągu',PK='Plank',PL=[[LA,3,'5-8'],[LH,2,'8-12'],[BI,3,'10-12'],[TR,3,'10-12'],[PK,2,'30-45 s']];
const W=(id,n,name,ex)=>[id,{id,name,date:iso(T(n)),start:+T(n)-36e5,end:+T(n),ex:ex.map(([name,w,r])=>({name,sets:[1,2,3].map(()=>({w:String(w),r:String(r),done:true}))}))}];
const DANE={settings:{kcal:0,p:0,f:0,c:0,promo:0},days:{},foods:{},favs:{},routines:{a:{id:'a',name:'Góra',d:6,o:1,c:'2026-11-01',ex:PL.map(([name,sets,reps])=>({name,sets,reps}))}},
  workouts:Object.fromEntries([W('w1',-7,'Góra',[[LA,80,8],[LH,28,10],[BI,12.5,10],[TR,30,10]]),W('w2',-10,'Inny dzień',[['Rozpiętki na bramie',15,12],[DI,10,8]]),W('w3',-20,'Inny dzień',[['Wyciskanie hantli na skosie',26,9]])])};
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],url=process.env.URL0||'http://localhost:8123/';
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});await c.clock.install({time:SR});
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify(DANE));
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));let stuk=0;const wait=(ms=650)=>p.waitForTimeout(ms),tap=async s=>{stuk++;await p.locator(s).first().click();await wait()},tx=async s=>(await p.locator(s).first().textContent()).replace(/\u00a0/g,' ');
const akt=async()=>Object.values((await p.evaluate(()=>JSON.parse(localStorage['fit.v1']))).workouts).find(w=>!w.end),na=async()=>(await akt()).ex.map(e=>e.name+' '+e.sets.length),prop=()=>p.locator('#sheet .swap [data-a=exSwapSave]').allTextContents();
await p.goto(url);await wait(300);await p.click('#nav [data-t=trening]');await wait(200);await tap('.dk [data-a=start]');const bylo=await na();
stuk=0;await tap('.ex.on [data-a=exMenu]');let L=await prop();
ok(L.length===3&&L[0]==='Pompki na poręczach'&&L[1]==='Skos hantlami','w menu od razu trzy zamienniki, najpierw te już robione, od ostatniego: '+L.join(', '));
ok(!L.includes('Ławka hantlami')&&!L.includes('Rozpiętki na bramie'),'nie ma tego, co już jest w treningu, a sama wspólna partia przegrywa z podobnym ruchem');
ok(await p.locator('#sheet .swap [data-a=exSwap]').count()===1&&(await tx('#sheet .swap [data-a=exSwap]'))==='Inne z listy'&&await p.locator('#sheet .btns button').count()===4,'pełna lista dalej jest obok, a „Jak to zrobić” i pozostałe trzy rzeczy niżej');
await tap('#sheet .swap [data-a=exSwapSave]');let w=await akt();
ok(stuk===2&&w.ex[0].name===DI&&w.ex[0].sets.length===3&&+w.ex[0].sets[0].w.replace(',','.')>0,'zamiana to dwa stuknięcia, trzy serie z celem z jego własnej historii: '+w.ex[0].name+' '+w.ex[0].sets.map(s=>s.w+'×'+s.r).join(' '));
ok(!await p.locator('#shade.on').count()&&(await tx('.set.nx .dkt b'))==='Pompki na poręczach'&&/Tylko na dziś: Pompki na poręczach/.test(await tx('#toast')),'arkusz się zamyka, na dole czeka nowe ćwiczenie, a komunikat mówi, że plan zostaje: '+await tx('#toast'));
await p.locator('#toast button').click();await wait();ok((await na()).join()===bylo.join(),'„Cofnij” oddaje poprzednie');
// w połowie ćwiczenia
await tap('.set.nx .ok');await tap('.ex.on [data-a=exMenu]');await tap('#sheet .swap [data-a=exSwapSave]');w=await akt();ok(w.ex[0].name===LA&&w.ex[0].sets.length===1&&w.ex[0].sets[0].done&&w.ex[1].name===DI&&w.ex[1].sets.length===2,'zrobiona seria zostaje przy starym, dwie przechodzą na nowe');
// para i drugie, szybkie stuknięcie
await tap('.exz[data-e="3"]');await tap('.ex.on [data-a=exMenu]');await tap('#sheet [data-a=ssOt]');await tap('#sheet [data-a=ssZ]:has-text("Prostowanie ramion na wyciągu")');w=await akt();const nr=w.ex.findIndex(e=>e.name===BI),ss=w.ex[nr].ss;ok(ss&&w.ex[nr+1].name===TR,'biceps z tricepsem w parze');
await p.locator('.ex.on [data-a=exMenu]').scrollIntoViewIfNeeded();{const q=await p.locator('.ex.on [data-a=exMenu]').boundingBox(),x=q.x+q.width-20,y=q.y+q.height/2,przed=(await na()).join();await p.touchscreen.tap(x,y);await p.waitForTimeout(90);await p.touchscreen.tap(x,y);await wait();ok((await na()).join()===przed&&await p.locator('#shade.on .swap').count()===1,'podwójne stuknięcie w ⋯ tylko otwiera menu')}
await tap('#sheet .swap [data-a=exSwapSave]');w=await akt();ok(w.ex[nr].name!==BI&&w.ex[nr].ss===ss&&w.ex[nr+1].ss===ss,'zamiennik zajmuje miejsce w parze: '+w.ex[nr].name);
// bez podobnych i pełna lista
await tap('.exz[data-e="5"]');await tap('.ex.on [data-a=exMenu]');ok(!(await prop()).length&&await p.locator('#sheet .swap button').count()===1,'przy planku nie ma podobnych, zostaje „Inne z listy”');await tap('#sheet .swap [data-a=exSwap]');ok(/^Zamień: Plank/i.test(await tx('#sheet h2'))&&await p.locator('#xl [data-a=exQuick]').count()>5,'„Inne z listy” otwiera całą listę');await tap('#xl [data-a=exQuick]:has-text("Rozpiętki na bramie")');ok((await akt()).ex[5].name==='Rozpiętki na bramie','wybór z listy działa jak dotąd');
// najmniejszy ekran i większy tekst
await p.setViewportSize({width:320,height:568});await tap('.ex.on [data-a=exMenu]');for(const t of[1,1.35]){await p.evaluate(t=>{document.documentElement.style.setProperty('--tx',t*100+'%');document.documentElement.classList.toggle('duzy',t>1)},t);await wait(200);const z=await p.evaluate(()=>{const s=document.querySelector('#sheet'),B=[...s.querySelectorAll('.swap button')].map(e=>e.getBoundingClientRect());return{bok:s.scrollWidth-s.clientWidth,poza:B.filter(q=>q.right>innerWidth-8||q.left<8).length,niskie:B.filter(q=>q.height<44).length}});ok(z.bok<=0&&!z.poza&&!z.niskie,`320 px, tekst ×${t}: wszystko mieści się w szerokości i ma 44 px wysokości`)}
ok(!errs.length,'bez błędów na stronie '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e.message.slice(0,600));process.exit(1)});
