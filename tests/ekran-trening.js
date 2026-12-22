// Test: zakładka Trening poza trwającym treningiem (ui/trening.js): który trening jest na plakacie, krążki, cele, progres i lista historii. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/ekran-trening.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const SR=new Date(2026,11,16,10),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),T=n=>{const d=new Date(SR);d.setDate(d.getDate()+n);return d}; // środa 16 grudnia
const LA='Wyciskanie sztangi na ławce',PR='Przysiad ze sztangą',WZ='Wznosy bokiem',PD='Podciąganie na drążku';
const W=(id,n,name,ex)=>[id,{id,name,date:iso(T(n)),start:+T(n)-36e5,end:+T(n),ex:ex.map(([name,w,r])=>({name,sets:[1,2,3].map(()=>({w:String(w),r:String(r),done:true}))}))}],C=(id,n)=>[id,{id,kind:'cardio',name:'Basen',date:iso(T(n)),start:+T(n)-24e5,end:+T(n),min:40,ex:[]}];
const P=(id,name,d,ex,o=0)=>[id,{id,name,o,...(d==null?{}:{d}),ex:ex.map(name=>({name,sets:3,reps:name===WZ?'12-15':'5-8'}))}];
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const open=async(R,L,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block',...o});await c.clock.setFixedTime(SR);
  await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify({settings:{kcal:0,p:0,f:0,c:0,promo:0},days:{},foods:{},favs:{},routines:Object.fromEntries(R),workouts:Object.fromEntries(L)}));
  const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto('http://localhost:8123/');await p.waitForTimeout(300);await p.click('#nav [data-t=trening]');await p.waitForTimeout(150);
  const tx=async s=>(await p.locator(s).first().textContent()).replace(/\u00a0/g,' ');return{p,tx,h:()=>tx('.plk h2'),t:()=>tx('.plt i'),end:()=>c.close()}};
const PUSH=P('a','Push',1,[LA,WZ]),NOGI=P('b','Nogi',5,[PR]),HIS=[W('w1',-7,'Push',[[LA,60,8],[WZ,8,13]]),W('w2',-12,'Nogi',[[PR,100,6]])];
let q=await open([P('s','Środa',3,[PR]),PUSH,NOGI],HIS);ok(await q.h()==='Środa'&&await q.t()==='Dziś','plan z dzisiejszym dniem jest na plakacie');await q.end();
q=await open([PUSH,NOGI],HIS);ok(await q.h()==='Push'&&/Do nadrobienia z poniedziałku/.test(await q.t()),'wolny dzień: zaległy trening z tego tygodnia');
ok(await q.tx('.plr b')==='62,5 × 5'&&/\+2,5 kg/.test(await q.tx('.plr small')),'cel na dziś i różnica względem ostatniego razu');
ok(await q.p.locator('.tal').count()===4&&/62,5 kg · na stronę 21,25 kg/.test(await q.tx('.szb p')),'62,5 kg: na sztandze krążki 20 i 1,25 z każdej strony');
await q.p.click('.plb [data-id=b]');ok(await q.h()==='Nogi'&&await q.t()==='Piątek'&&/100 kg · na stronę 40 kg/.test(await q.tx('.szb p')),'inny plan z paska: nowa nazwa, dzień i krążki');
const cel=await q.tx('.plr b');await q.p.click('.plk [data-a=start]');ok(cel===await q.p.locator('.set [data-f=w]').first().inputValue()+' × '+await q.p.locator('.set [data-f=r]').first().inputValue(),'Start: w seriach te same liczby co na plakacie');await q.p.click('[data-a=cancelW]');
await q.p.click('#nav [data-t=dieta]');await q.p.click('#nav [data-t=trening]');ok(await q.h()==='Push','po powrocie na Trening znowu najbliższy');await q.end();
q=await open([PUSH,NOGI],[...HIS,W('w3',-2,'Push',[[LA,62.5,5]])]);ok(await q.h()==='Nogi'&&/zrobiony w tym tygodniu/.test(await q.tx('.plb [data-id=a]')),'nic zaległego: następny plan, a zrobiony ma ptaszek');await q.end();
q=await open(['Góra A','Dół A','Góra B','Dół B','Push','Pull','Nogi','Barki'].map((n,i)=>P('m'+i,n,i%7,[LA])),[W('w1',-1,'Barki',[[LA,60,8]]),...['Góra A','Dół A','Góra B','Dół B','Push','Pull','Nogi'].map((n,i)=>W('n'+i,-1,n,[[LA,60,8]]))]);
ok(await q.p.evaluate(()=>{const b=document.querySelector('.plb');return b.scrollWidth>b.clientWidth&&b.querySelectorAll('.vh').length>=8&&document.documentElement.scrollWidth<=390&&innerWidth===390}),'osiem planów, wszystkie zrobione: przewija się sam pasek, a strona nie robi się szersza niż ekran');await q.end();
q=await open([P('x','Raz',null,[LA],1),P('y','Dwa',null,[PR],2),P('z','Trzy',null,[PD],3)],[W('w1',-3,'Dwa',[[PR,100,6]])]);ok(await q.h()==='Trzy'&&await q.t()==='Następny w kolejce','plany bez dni idą po kolei, po ostatnio zrobionym');ok(await q.p.locator('.szg').count()===0&&/pierwszy raz/.test(await q.tx('.plr')),'bez historii: serie i powtórzenia z planu, bez sztangi');await q.end();
q=await open([PUSH],[C('c1',-7),C('c2',-14),W('w3',-2,'Push',[[LA,60,8]])]);ok(await q.h()==='Basen'&&await q.t()==='Dziś','dzień basenu: basen na plakacie');await q.p.click('.plk [data-a=cQuick]');await q.p.waitForTimeout(150);
ok(await q.h()==='Push'&&/zrobiony/.test(await q.tx('.plb [data-id=cardio]')),'„Zapisz” wpisuje basen jednym stuknięciem, a na plakat wchodzi następny trening');await q.end();
q=await open([P('a','Góra',1,[WZ,PD,LA]),NOGI],[W('w1',-7,'Góra',[[WZ,8,13],[PD,5,6],[LA,60,8]]),W('w2',-12,'Nogi',[[PR,100,6]])]);const n=await q.p.$$eval('#v .pg',L=>L.map(e=>e.dataset.n));
ok(n.join()===[LA,PR,PD].join(),'progres zaczyna się od ławki i przysiadu, bez wznosów: '+n.join(', '));await q.end();
q=await open([],[]);ok(await q.p.locator('.plk [data-a=zpNew]').count()===1&&await q.p.locator('.plk [data-a=presets]').count()===1&&await q.p.locator('[data-a=hsNew]').count()===1&&await q.p.locator('.plb,.pg').count()===0,'pusto: nowy plan, gotowe plany i historia z innej aplikacji');await q.end();
q=await open([P('a','Bardzo długa nazwa planu na górę i brzuch',3,[LA,WZ,'Moje własne ćwiczenie na maszynie z bardzo długą nazwą']),NOGI],HIS,{viewport:{width:320,height:568},reducedMotion:'reduce'});
ok(await q.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.plk *,.pg *,.hw1 *')].every(e=>e.getBoundingClientRect().right<=innerWidth+1)&&getComputedStyle(document.querySelector('.tal')).animationName==='none'),'320 px i długie nazwy: nic nie wystaje, a przy ograniczonym ruchu krążki nie jeżdżą');await q.end();
ok(!errs.length,'bez błędów na stronie '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e.message.slice(0,600));process.exit(1)});
