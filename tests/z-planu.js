// Test: „Dopisz N serii jak w planie” po Zakończ (część serii odhaczona, nic nie odhaczone, brak liczb), Cofnij i to, że taki trening nie podnosi celu.
// Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/z-planu.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const B='Wyciskanie sztangi na ławce',P='Podciąganie na drążku',H='Uginanie ramion z hantlami',N='Hip thrust',d3=new Date(Date.now()-3*864e5);
const ex=[[B,85],[P,''],[H,10]].map(([name,w])=>({name,reps:'5-8',sets:[1,2,3].map(()=>({w:String(w),r:'6',done:true}))}));
const seed={settings:{},days:{},foods:{},favs:{},savedAt:1,routines:{a:{id:'a',name:'Test',d:1,o:0,c:'2026-01-01',ex:[B,P,H,N].map(name=>({name,sets:3,reps:'5-8'}))}},
  workouts:{h:{id:'h',name:'Test',date:dk(d3),start:+d3-36e5,end:+d3,ex}}};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.clock.install();await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
const wait=()=>p.clock.runFor(900),nb=s=>s.replace(/\u00a0/g,' '),tap=async s=>{await p.locator(s).first().tap();await wait()},arkusz=async()=>nb(await p.locator('#sheet').innerText()),jest=s=>p.locator(s).count();
const st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),nowy=async()=>Object.values((await st()).workouts).filter(w=>w.id!=='h').sort((a,b)=>b.start-a.start)[0],ile=w=>w?w.ex.map(e=>e.sets.map(s=>s.done?s.p?'p':'1':'0').join('')).join(' '):'';
const start=()=>tap('[data-a=start][data-id]');
await tap('#nav [data-t=trening]');await start();

// część odhaczona: ławka cała, z podciągania jedna seria
await tap('[data-a=tickAll]');await tap('.set.nx [data-a=tick]');ok(ile(await nowy())==='111 100 000 000','ławka odhaczona cała, z podciągania jedna seria');
await tap('[data-a=finish]');await tap('[data-a=finish]');let t=await arkusz(),w=await nowy();ok(ile(w)==='111 1'&&!!w.end,'Zakończ zapisuje tylko odhaczone serie, jak dotąd');
ok(/Nieodhaczone: 8 serii\s+Podciąganie, Uginanie ramion z hantlami, Hip thrust\s+Pominięte\? Nic nie stukaj\.\s+ZROBIONE 5\s+ZABRAKŁO SIŁ\s+WPISZ LICZBY/i.test(t)&&await p.locator('[data-a=zPlanu]').getAttribute('aria-label')==='Zrobione: dopisz 5 serii jak w planie'&&await p.locator('#sheet .tr-nie [data-a=zPlanu]').count()===1,'arkusz mówi, ile serii zostało i ile dopisze; hip thrust bez ciężaru zostaje do uzupełnienia');
await p.screenshot({path:__dirname+'/zrzuty/z-planu.png'});
await tap('[data-a=zPlanu]');t=await arkusz();w=await nowy();ok(ile(w)==='111 1pp ppp'&&w.ex.map(e=>e.name).join()===[B,P,H].join()&&!w.ex[1].sets[1].t,'jedno stuknięcie: reszta w historii, w swojej kolejności, bez zmyślonej godziny ('+ile(w)+')');
ok(t.includes('Dopisane z planu: 5 serii')&&!await jest('[data-a=zPlanu]')&&/\b9\s+SERII/i.test(t),'podsumowanie liczy 9 serii i mówi, które są z planu');
ok(/2\/2/.test(t),'„Cele na dziś” liczą tylko odhaczone ćwiczenia');
await tap('[data-a=zPlanuX]');ok(ile(await nowy())==='111 1'&&await jest('[data-a=zPlanu]')===1,'Cofnij zdejmuje tylko dopisane, propozycja wraca');
await tap('[data-a=zPlanu]');await p.locator('#sheet [data-a=close]').last().click();await wait();
const id=(await nowy()).id;await p.evaluate(()=>scrollTo(0,0));

// w historii widać, że to z planu; poprawiona ręką seria przestaje być z planu
await p.evaluate(i=>{const e=document.createElement('button');e.dataset.a='showW';e.dataset.id=i;e.id='tst';e.style='position:fixed;top:200px;left:50px;width:80px;height:60px;z-index:99';document.body.append(e)},id);await tap('#tst');
ok((await arkusz()).includes('5 serii z planu'),'historia: „5 serii z planu”');
await tap('[data-a=editW]');await p.locator('[data-ew="1:1:r"]').evaluate(i=>{i.value='4';i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))});await tap('[data-a=saveEW]');
ok(ile(await nowy())==='111 11p ppp','poprawiona ręką seria liczy się już normalnie');await p.locator('#tst').evaluate(e=>e.remove());

// następny trening: ławka w górę, hantle (tylko z planu) stoją i mówią dlaczego
await p.clock.runFor(1000);await start();w=await nowy();const h=w.ex.find(e=>e.name===H),l=w.ex.find(e=>e.name===B);
ok(l.tr===8&&!l.jak,'ławka odhaczona: 7 → '+l.tr+' powtórzeń');ok(h.tw===10&&h.tr===7&&h.jak===1,'hantle dopisane z planu: dalej 10 × '+h.tr);
await tap(`.exz[data-e="${w.ex.indexOf(h)}"]`);ok(nb(await p.locator('.ex.on .up').innerText())==='ostatnio serie dopisane z planu, więc ten sam cel','przy ćwiczeniu jest powód');

// nic nie odhaczone: pytanie zamiast wyrzucenia treningu
await tap('[data-a=finish]');t=await arkusz();ok(/NIC NIE ODHACZONE/i.test(t)&&/DOPISZ 9 SERII/i.test(t)&&!(await nowy()).end,'nic nie odhaczone: propozycja, a trening czeka');
await tap('#sheet [data-a=close]');ok(ile(await nowy())==='000 000 000 000'&&!(await nowy()).end,'zamknięcie arkusza wraca do treningu');
await tap('[data-a=finish]');await tap('[data-a=zPlanuA]');w=await nowy();t=await arkusz();ok(ile(w)==='ppp ppp ppp'&&!!w.end&&t.includes('Dopisane z planu: 9 serii'),'cały trening jednym stuknięciem');
ok(!/\bMIN\b/i.test(t)&&!/Cele na dziś/.test(t)&&!/rekord/i.test(t),'bez zmyślonego czasu, celów i rekordów');
await tap('[data-a=zPlanuX]');ok(ile(await nowy())==='000 000 000 000'&&!(await nowy()).end,'Cofnij wraca do treningu w toku');
await tap('[data-a=finish]');await tap('[data-a=zNic]');ok(!(await nowy())||(await nowy()).id===id,'„Nie zapisuj treningu” wyrzuca');await tap('#toast button');ok(ile(await nowy())==='000 000 000 000','i da się to cofnąć');
// wszystko odhaczone: nie ma czego dopisywać
for(let i=0;i<20&&await jest('.set.nx:not(.done) [data-a=tick]');i++){const e=+await p.locator('.set.nx').getAttribute('data-e');if(e===3)break;await tap(await jest('[data-a=tickAll]')?'[data-a=tickAll]':'.set.nx [data-a=tick]')}
await p.evaluate(()=>scrollTo(0,9999));await tap('[data-a=finish]');await tap('[data-a=finish]');ok(!await jest('[data-a=zPlanu]')&&ile(await nowy())==='111 111 111','odhaczone wszystko, co miało liczby: bez propozycji');
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));
console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
