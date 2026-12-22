// Pasek „dziś” nad posiłkami: jedna rzecz nad posiłkami, reszta pod nimi, zakupy i promocje w jednej sekcji, układ w święta. Dane wymyślone, kalendarz podstawiony.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/pasek.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},nb=s=>s.replace(/\u00a0/g,' ');
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),ST=await I('state.js'),{BASE}=await I('foods.js'),{shift}=await I('util.js');
const F=n=>BASE.find(f=>f.name===n),je=(meal,n,g)=>{const f=F(n);return{id:'i'+Math.random(),meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}},ms=k=>{const[Y,M,D]=k.split('-').map(Number);return+new Date(Y,M-1,D,18,0)};
const PROMO=t=>[{s:'Market',n:'Pierś z kurczaka surowa, kg',c:15.99,j:'kg',from:shift(t,-1),to:shift(t,3),p:23,kcal:110}];
const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
// miesiąc wpisów, waga wczoraj, plan na dziś, basen co tydzień w ten sam dzień, kopia dawno
const dane=(t,{plan=1,basen=1,waga=1,zm}={})=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{kcal:2300,p:140,pr:[130,150],f:75,c:260,promo:0});
  for(let i=1;i<=28;i++){const d=shift(t,-i);s.days[d]={id:d,items:[je(0,'Skyr naturalny',150),je(0,'Banan',120),je(1,'Pierś z kurczaka surowa',200),je(1,'Ryż biały suchy',100),je(1,'Brokuł',250),je(2,'Jajko',168),je(2,'Chleb żytni',80)]}}
  if(waga)s.days[shift(t,-1)].weight=82.3;const wd=new Date(ms(t)).getDay(),ex=[{name:'Wyciskanie sztangi na ławce',sets:3,reps:'6-10'}];
  if(plan)for(let i=0;i<plan;i++)s.routines['r'+i]={id:'r'+i,name:['Góra','Dół i brzuch, wersja domowa z gumami'][i],d:wd,u:1,ex};
  if(basen)for(const i of[7,14]){const d=shift(t,-i);s.workouts['b'+i]={id:'b'+i,u:1,kind:'cardio',name:'Basen',date:d,start:ms(d),end:ms(d)+27e5,min:45,ex:[]}}
  zm&&zm(s);return JSON.stringify({...s,savedAt:1})};
const otworz=async(t,o={},ekran={width:390,height:844})=>{const c=await br.newContext({viewport:ekran,hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});
  await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},dane(t,o));
  const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));const[Y,M,D]=t.split('-').map(Number);await p.clock.install({time:new Date(Y,M-1,D,9,0)});await p.goto(U+(o.ad||''));await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(500);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(700)},st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']));
  // co stoi nad i pod posiłkami, po kolei
  const uklad=()=>p.evaluate(()=>{const co=e=>e.querySelector('.dzp')?'pasek':e.querySelector('.waz')?'karta wagi':e.querySelector('[data-a=stPom]')?'zaległy stół':e.querySelector('[data-a=stol]')?'stół':e.classList.contains('nag')||e.querySelector('.nag')?'kopia':e.matches('.zks')?'zakupy':e.querySelector('[data-a=copyDay]')?'':e.querySelector('[data-a=add]')?'|':'',L=[...document.querySelector('#v').children].map(co).filter(Boolean),a=L.indexOf('|'),b=L.lastIndexOf('|');return[L.slice(0,a).join(),L.slice(b+1).join()]});
  return{p,c,tap,st,uklad,kom:()=>p.$$eval('.dzk small',L=>L.map(e=>e.textContent).join())}};
const Z='2026-11-18';

{const{p,c,tap,st,uklad,kom}=await otworz(Z);const u=await uklad();ok(u[0]==='pasek'&&/^kopia,zakupy$/.test(u[1]),'zwykły dzień: nad posiłkami tylko pasek, pod nimi kopia i zakupy: '+JSON.stringify(u));ok(await kom()==='Trening,Waga?,Basen?','w pasku waga, trening i basen: '+await kom());
 const m=await p.evaluate(()=>{const r=[...document.querySelectorAll('.dzk')].map(e=>e.getBoundingClientRect()),c=[...document.querySelectorAll('.dzk pas-n,.dzk .ib,button.dzk')].map(e=>e.getBoundingClientRect());return{rzad:new Set(r.map(q=>Math.round(q.top))).size,h:Math.max(...r.map(q=>q.height)),min:Math.min(...c.map(q=>Math.min(q.width,q.height))),sn:document.querySelector('[data-a=add]').closest('.sec').getBoundingClientRect().top,bok:document.documentElement.scrollWidth-innerWidth}});
 ok(m.rzad===1&&m.min>=44&&m.bok<=0,'trzy rzeczy w jednym rzędzie, każdy przycisk co najmniej 44 px: '+JSON.stringify(m));ok(m.sn<470,'śniadanie zaczyna się w górnej połowie ekranu: '+Math.round(m.sn)+' px');await p.screenshot({path:`${__dirname}/zrzuty/pasek-${arg}.png`});
 await tap('[data-a=wSame]');ok((await st()).days[Z].weight===82.3&&await kom()==='Trening,Basen?','ptaszek przy wadze zapisuje ostatnią, waga znika z paska');await tap('#toast button');ok(await kom()==='Trening,Waga?,Basen?','Cofnij: waga wraca');await tap('[data-a=wSame]');
 await tap('.dzk pas-n[data-k=min]');ok(await p.inputValue('#cmin')==='45','stuknięcie w minuty otwiera cały zapis basenu');await tap('#sheet [data-a=close]');
 await tap('[data-a=cQuick]');ok(Object.values((await st()).workouts).some(w=>w.date===Z&&w.min===45)&&await kom()==='Trening','ptaszek przy basenie zapisuje 45 min');
 await tap('.dzk[data-a=startT]');ok(/Góra/.test(await p.locator('.band h1').textContent()),'trening z paska startuje');await tap('#nav [data-t=dieta]');ok((await uklad())[0]==='','wszystko zrobione albo w toku: nad posiłkami nic nie stoi');await c.close()}

// drugie stuknięcie w to samo miejsce: pod palec wjechał ptaszek następnej rzeczy, więc przez 0,6 s nic nie robi (na iPhonie przerwa między stuknięciami bywa 0,4 s)
{const{p,c,st,kom}=await otworz(Z),q=await p.locator('[data-a=cQuick]').boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2,wt=async()=>(await st()).days[Z]?.weight;await p.touchscreen.tap(x,y);await p.clock.runFor(450);
 ok(await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y).closest('[data-a=wSame]'),[x,y]),'po zapisaniu basenu pod palcem stoi ptaszek wagi');await p.touchscreen.tap(x,y);await p.clock.runFor(700);ok(!await wt()&&await kom()==='Trening,Waga?','drugie stuknięcie po 0,45 s nie zapisuje wagi');await p.touchscreen.tap(x,y);await p.clock.runFor(300);ok(await wt()===82.3,'stuknięcie po chwili zapisuje wagę');await c.close()}
{const{p,c,st,kom}=await otworz(Z),q=await p.locator('[data-a=wSame]').boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;await p.touchscreen.tap(x,y);await p.clock.runFor(450);await p.touchscreen.tap(x,y);await p.clock.runFor(500);ok((await st()).days[Z].weight===82.3&&!await p.locator('#shade.on').count()&&await kom()==='Trening,Basen?','dwa stuknięcia w ptaszek wagi nie otwierają basenu');await c.close()}

{const{p,c,uklad,kom}=await otworz(Z,{plan:2});ok(await kom()==='Trening,Waga?,Trening,Basen?','dwa plany na dziś');const q=await p.evaluate(()=>[...document.querySelectorAll('.dzk')].map(e=>Math.round(e.getBoundingClientRect().top)));ok(new Set(q).size===2&&q[0]===q[1]&&q[2]===q[3]&&await p.evaluate(()=>[...document.querySelectorAll('.dzk>span')].every(e=>e.scrollWidth<=e.clientWidth+7)),'cztery rzeczy stoją dwa na dwa, długa nazwa się mieści');await c.close()}
{const{p,c}=await otworz(Z,{},{width:320,height:568});ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.dzk')].every(e=>{const a=e.getBoundingClientRect();return[...e.querySelectorAll('pas-n,.ib')].every(x=>{const b=x.getBoundingClientRect();return b.left>=a.left-1&&b.right<=a.right+1})})),'mały iPhone: nic nie wychodzi z paska ani z ekranu');await c.close()}
for(const o of[{},{plan:0},{plan:0,basen:0}]){const{p,c}=await otworz(Z,o),m=await p.locator('.dzk pas-n[data-k=wt]').evaluate(e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2;return Math.min(x,innerWidth-x)});ok(m>=110,'waga ma miejsce na palec w obie strony: '+Math.round(m)+' px do brzegu');await c.close()}
{const{c,uklad}=await otworz(Z,{plan:0,basen:0,waga:0});ok((await uklad())[0]==='','kto się nie waży i nie ma planu, nie widzi paska');await c.close()}

// święta: nad posiłkami zawsze jedna rzecz, pytanie o wczorajszy stół przed wagą
const stol=k=>s=>{s.days[k]={id:k,stol:'wigilia',items:[{...je(2,'Jajko',300),name:'Pierogi z kapustą i grzybami'}]}};
{const{c,uklad,tap}=await otworz('2026-12-24');let u=await uklad();ok(u[0]==='pasek'&&u[1].startsWith('stół'),'24 grudnia: pasek, a „Odłóż telefon” pod posiłkami: '+JSON.stringify(u));await tap('[data-a=wSame]');await tap('[data-a=cQuick]');u=await uklad();ok(u[0]==='pasek','trening jeszcze czeka');await c.close()}
{const{c,uklad}=await otworz('2026-12-24',{plan:0,basen:0,waga:0});ok((await uklad())[0]==='stół','24 grudnia bez niczego do zrobienia: „Odłóż telefon” na górze');await c.close()}
for(const d of['2026-12-25','2026-12-26']){const w=s=>{delete s.days['2026-12-24'];delete s.days['2026-12-25'];s.days['2026-12-23'].weight=82.3};const{p,c,uklad,tap}=await otworz(d,{zm:w});let u=await uklad();ok(u[0]==='zaległy stół'&&u[1].startsWith('pasek'),d+': najpierw pytanie o stół, pasek pod posiłkami: '+JSON.stringify(u));
 for(let i=0;i<3&&await p.locator('[data-a=stPom]').count();i++)await tap('[data-a=stPom]');u=await uklad();ok(u[0]==='pasek',d+': po „Pomiń” wraca pasek z wagą: '+JSON.stringify(u));await c.close()}
{const{c,uklad,tap,p}=await otworz('2026-12-27',{zm:s=>{for(const k of['2026-12-24','2026-12-25','2026-12-26'])stol(k)(s);s.days['2026-12-23'].weight=82.3;s.days['2026-12-27']={id:'2026-12-27',items:[],weight:84.2}}});let u=await uklad();ok(u[0]==='karta wagi'&&u[1].startsWith('pasek'),'27 grudnia po skoku wagi: najpierw „Spokojnie”, pasek niżej: '+JSON.stringify(u));await tap('[data-a=stWaga]');ok((await uklad())[0]==='pasek','po zamknięciu karty wraca pasek');
 await tap('[data-a=day][data-n="-1"]');u=await uklad();ok(u[0]==='stół'&&!/pasek/.test(u.join()),'dzień wstecz: na górze stół do dopisania, bez paska');await c.close()}

// wersja angielska: ten sam pasek, bez stołu
{const{p,c,kom}=await otworz(Z,{ad:'en/'});ok(await p.locator('.dzk').count()===3&&!/Waga|Trening|Basen/.test(await kom()),'po angielsku: '+await kom());await c.close()}
await br.close();ok(!errs.length,'bez błędów strony '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
