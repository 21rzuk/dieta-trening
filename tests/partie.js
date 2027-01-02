// Serie na partię w tygodniu i zdanie po treningu (core/miesnie.js), ostatnie wyniki ćwiczenia (core/ostatnie.js, ui/partie.js). Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/partie.js [light|dark]   (bez przeglądarki: node tests/partie.js silnik)
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};const arg=process.argv[2]||'light';
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),M=await I('miesnie.js'),ST=await I('state.js'),{shift,today}=await I('util.js'),{ostatnie}=await I('ostatnie.js'),{setTxt}=await I('plyty.js');
const t=today(),C=n=>{const d=new Date();d.setHours(10,0,0,0);d.setDate(d.getDate()+n);return+d},L='Wyciskanie sztangi na ławce',D='Podciąganie na drążku';
const cw=(name,n=3,w='60',r='8')=>({name,sets:Array.from({length:n},()=>({w,r,done:true}))}),tr=(n,name,...ex)=>({id:'w'+n,name,date:shift(t,n),start:C(n),end:C(n)+36e5,ex}),stan=(...W)=>{ST.setS(ST.blank());W.forEach(w=>ST.S.workouts[w.id]=w);return ST.S};
/* ---------- mapa ---------- */
const zle=[];for(const[n,g,p]of[[L,'klatka','triceps barki'],['Martwy ciąg','dwojki','posladki plecy'],['Przysiad ze sztangą','czworki','posladki'],[D,'plecy','biceps'],['Face pull','barki','plecy'],['Wiosłowanie do brody','barki','plecy'],['Uginanie nóg leżąc','dwojki',''],['Uginanie młotkowe','biceps',''],['Wyciskanie francuskie','triceps',''],['Wyciskanie hantli siedząc','barki','triceps'],['Hip thrust','posladki','dwojki'],['Wspięcia na palce na suwnicy','lydki',''],['Spięcia brzucha','brzuch',''],['Unoszenie kolan w zwisie','brzuch',''],['Siady','czworki','posladki'],['Lat Pulldown (Cable)','plecy','biceps'],['Prostowanie nóg siedząc','czworki','']]){const m=M.partie(n);if(!m||m.g!==g||m.p.join(' ')!==p)zle.push(n+': '+JSON.stringify(m))}
ok(!zle.length&&!['Coś dziwnego','Basen','Wioślarz','Rower',''].some(M.partie)&&M.partie('Przywodzenie nóg na maszynie').g==='','mapa: główna i pomocnicze, potoczne i angielskie nazwy, nieznane pomijane '+zle.join('; '));
/* ---------- serie ---------- */
const roz={name:L,sets:[['20',10],['40',5],['80',5],['80',5],['60',12]].map(([w,r])=>({w,r:String(r),done:true}))};
ok(M.robocze(roz)===3&&M.robocze(cw(D,2,'',10))===2&&M.robocze({name:D,sets:[{w:'',r:'8',done:true},{w:'20',r:'5',done:true}]})===2,'rozgrzewka przed najcięższą odpada, lżejsza seria po niej i podciąganie bez ciężaru się liczą');
const j=o=>JSON.stringify(o);ok(j(M.serie(tr(0,'x',cw(L,4),cw('Coś dziwnego'))))===j({klatka:4,triceps:2,barki:2})&&j(M.serie({kind:'cardio',ex:[]}))==='{}','główna 1, pomocnicza 0,5, nieznane i cardio nic');
stan(tr(0,'A',cw(L,4)),tr(-6,'A',cw(L,3)),tr(-7,'A',cw(L,4)),tr(-14,'A',cw(L,4)),tr(-20,'B',cw(D,4)),tr(-34,'A',cw(L,4)));let T=M.tydzien(),x=k=>T.find(q=>q.k===k);
ok(x('klatka').ile===7&&x('klatka').zw===3&&x('triceps').ile===3.5&&x('plecy').ile===0&&x('plecy').zw===1&&!x('czworki')&&T[0].k==='klatka','7 dni razem z dzisiaj, zwykle to średnia z 4 wcześniejszych tygodni, partii nigdy nierobionych nie ma');
stan(tr(0,'A',cw(L,4)),tr(-10,'A',cw(L,3)));ok(M.tydzien().every(q=>q.zw===null)&&(stan(),!M.tydzien().length),'za krótko na „zwykle”: sama liczba, bez treningów nic');
for(const n of[0,-3,-6]){stan(tr(n,'A',cw(L,3)));ok((M.tydzien().find(q=>q.k===M.partie(L).g)||{}).ile===3,'pierwszy trening '+(-n)+' dni temu: serie widać od razu')}
/* ---------- zdanie ---------- */
const PULL=n=>tr(n,'Pull',cw(D,4),cw('Wiosłowanie sztangą')),PUSH=n=>tr(n,'Push',cw(L,4),cw('Wznosy bokiem')),baza=[-29,-25,-21,-17,-13,-9].map(PULL).concat([-27,-23,-19,-15,-11,-7,-5].map(PUSH)),z=w=>{const o=M.lezy(w);return o?`${o.n} ${o.ile}/${o.zw}`:''};
let S=stan(...baza,PUSH(0));ok(z(S.workouts.w0)==='Plecy 9/4','plecy 9 dni temu, zwykle co 4');
ok(!Object.values(S.workouts).some(w=>w.id!=='w0'&&z(w)),'po pozostałych treningach cisza');
S=stan(...baza,PUSH(-1),PUSH(0));ok(z(S.workouts['w-1'])&&!z(S.workouts.w0),'o tej samej przerwie mówi raz');
S=stan(...baza,PULL(0));ok(!/Plecy|Biceps/.test(z(S.workouts.w0)),'plecy dziś zrobione: nic o plecach');
S=stan(...[-40,-36,-32,-28,-24,-20].map(PULL),...[-38,-34,-30,-26,-22].map(PUSH),PUSH(0));ok(!z(S.workouts.w0),'po urlopie leży wszystko, więc cisza');
S=stan(...[-40,-36,-32,-28,-24,-20].map(PULL),...[-38,-34,-30,-26,-22,-18,-13].map(PUSH),PUSH(0));ok(!z(S.workouts.w0),'także gdy przed urlopem był jeszcze inny trening: '+z(S.workouts.w0));
S=stan(...[-40,-36,-32,-28,-24].map(PULL),...[-38,-34,-30,-26,-22,-11,-9,-7,-5].map(PUSH),PUSH(0));{const Z=['w-11','w-9','w-7','w-5','w0'].map(i=>z(S.workouts[i])||'—').join(', ');ok(Z==='—, —, —, Plecy 19/4, —','a partia pomijana jeszcze długo po powrocie dostaje swoje zdanie, raz: '+Z)}
S=stan(PULL(-9),PULL(-13),PUSH(-7),PUSH(-5),PUSH(0));ok(!z(S.workouts.w0),'partia robiona dwa razy to jeszcze nie zwyczaj');
/* ---------- ostatnie ---------- */
S=stan(...baza,PUSH(0),{...PUSH(-1),end:null,id:'tr'});const O=ostatnie(L,'w0');ok(O.length===5&&O[0].date===shift(t,-5)&&O[4].date===shift(t,-19)&&O[0].sets.length===4&&!ostatnie('Plank').length,'pięć ostatnich, od najnowszego, bez trwającego');
ok(setTxt('Plank','',45)==='45 s'&&setTxt('Wyciskanie',60,8)==='60 × 8'&&/^\+?10 × 45 s$/.test(setTxt('Plank',10,45)),'plank ma w historii sekundy, a nie powtórzenia: '+setTxt('Plank',10,45));
if(arg==='silnik'){console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)}
/* ---------- ekran ---------- */
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
S=stan(...baza);S.settings.promo=0;S.settings.ob=1;S.routines={r:{id:'r',name:'Push',ex:[{name:L,sets:2,reps:'8-12'},{name:'Wyciskanie Arnolda',sets:1,reps:'8-12'}]}};S.workouts['w-6']=tr(-6,'Raz',cw('Wyciskanie Arnolda',1));S.savedAt=Date.now();
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],c=await b.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage['fit.v1']=s},JSON.stringify(S));
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(process.env.URL0||'http://localhost:8123/');await p.waitForSelector('#nav [data-t]');await p.waitForTimeout(300);
const tap=async l=>{await p.locator(l).first().tap();await p.waitForTimeout(400)},tx=l=>p.locator(l).first().innerText().then(x=>x.replace(/\s+/g,' ')),ile=l=>p.locator(l).count();
await tap('#nav [data-t=trening]');ok(await p.locator('#v [data-a=seriePt]').isVisible(),'Trening: „Serie na partię” ma własny wiersz pod Progresem');await tap('[data-a=seriePt]');const w=await p.$$eval('.ptg .row',R=>R.map(r=>r.innerText.replace(/\s+/g,' ')));ok(/^Klatka 4 zwykle 8$/.test(w[0])&&w.some(x=>/^Plecy 0 zwykle 12$/.test(x))&&!w.some(x=>/Przód ud|[,.]|NaN|null/.test(x))&&await p.evaluate(()=>document.querySelector('#sheet').scrollWidth<=document.querySelector('#sheet').clientWidth),'arkusz serii na partię: '+w.join(' | '));
await tap('#sheet .top [data-a=close]');await tap('[data-a=progAll]');ok(!await ile('#sheet .ptg'),'„Wszystkie”: same ćwiczenia');await tap('#sheet [data-a=prog]');ok(await ile('#sheet .osl li')===5&&/60 × 8, 8, 8, 8/.test(await tx('#sheet .osl li')),'arkusz ćwiczenia: pięć ostatnich treningów');await tap('#sheet .top [data-a=close]');
await tap('.pls [data-a=start]');ok(await p.locator('.ost').getAttribute('aria-expanded')==='false'&&/^Ostatnio 60 × 8, 8, 8, 8$/.test((await tx('.ost')).trim())&&!await ile('.osl'),'trening: „Ostatnio” zwinięte');
const tenSam=await p.$('.ost');await tap('.ost');ok(await ile('.osl li')===5&&(await tx('.ost')).trim()==='Ostatnio','stuknięcie: pięć treningów, każdy raz');ok(await p.locator('.ost').getAttribute('aria-expanded')==='true'&&await tenSam.evaluate(e=>e.isConnected&&!e.matches(':focus-visible')),'to dalej ten sam przycisk, bez ramki');await tap('.ost');ok(!await ile('.osl')&&await ile('.ost')===1,'drugie stuknięcie zwija');
for(let i=0;i<2;i++){await tap('.set.nx .ok');await p.waitForTimeout(250)} // następna seria pod tym samym palcem przyjmuje stuknięcie dopiero po 450 ms
ok(!await ile('.ost')&&/Ostatnio na rękę: 60 × 8/.test(await tx('.ex.on p')),'jeden wcześniejszy trening: nie ma czego rozwijać');await tap('.set.nx .ok');
await p.waitForTimeout(400);await tap('[data-a=finish]');if(!await ile('#shade.on'))await tap('[data-a=finish]');await p.waitForTimeout(400);const pod=await tx('#sheet .cap');ok(/Plecy: ostatnio 9 dni temu, zwykle co 4\./.test(pod)&&(pod.match(/ostatnio/g)||[]).length===1,'podsumowanie: jedno zdanie: '+pod);
if(process.env.ZRZUT)await p.screenshot({path:process.env.ZRZUT});
ok(!errs.length,'bez błędów strony '+errs.join('; '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
