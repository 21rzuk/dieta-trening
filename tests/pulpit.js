// Pulpit Diety: jedna rzecz do zrobienia na dole, wybór posiłku i wagi pod nią, najwyżej jedna rzecz ponadto; pusty i nowy dzień, święta, kalendarz pod datą. Dane wymyślone, kalendarz podstawiony.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/pulpit.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},nb=s=>s.replace(/\u00a0/g,' ');
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),ST=await I('state.js'),{BASE}=await I('foods.js'),{shift}=await I('util.js');
const F=n=>BASE.find(f=>f.name===n),je=(meal,n,g)=>{const f=F(n);return{id:'i'+Math.random(),meal,name:n,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}},ms=k=>{const[Y,M,D]=k.split('-').map(Number);return+new Date(Y,M-1,D,18,0)};
const PROMO=t=>[{s:'Market',n:'Pierś z kurczaka surowa, kg',c:15.99,j:'kg',from:shift(t,-1),to:shift(t,3),p:23,kcal:110}];
const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
// miesiąc wpisów, waga wczoraj, plan na dziś, basen co tydzień w ten sam dzień, waga tylko wczoraj albo codziennie (co)
const dane=(t,{plan=1,basen=1,waga=1,co=0,zm}={})=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{kcal:2300,p:140,pr:[130,150],f:75,c:260,promo:0});
  for(let i=1;i<=28;i++){const d=shift(t,-i);s.days[d]={id:d,items:[je(0,'Skyr naturalny',150),je(0,'Banan',120),je(1,'Pierś z kurczaka surowa',200),je(1,'Ryż biały suchy',100),je(1,'Brokuł',250),je(2,'Jajko',168),je(2,'Chleb żytni',80)]}}
  if(co)for(let i=1;i<=28;i++)s.days[shift(t,-i)].weight=82.3;if(waga)s.days[shift(t,-1)].weight=82.3;const wd=new Date(ms(t)).getDay(),ex=[{name:'Wyciskanie sztangi na ławce',sets:3,reps:'6-10'}];
  if(plan)for(let i=0;i<plan;i++)s.routines['r'+i]={id:'r'+i,name:['Góra','Dół i brzuch, wersja domowa z gumami'][i],d:wd,u:1,ex};
  if(basen)for(const i of[7,14]){const d=shift(t,-i);s.workouts['b'+i]={id:'b'+i,u:1,kind:'cardio',name:'Basen',date:d,start:ms(d),end:ms(d)+27e5,min:45,ex:[]}}
  zm&&zm(s);return JSON.stringify({...s,savedAt:1})};
const otworz=async(t,o={},ekran={width:390,height:844})=>{const c=await br.newContext({viewport:ekran,hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});
  await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},dane(t,o));
  const p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));const[Y,M,D]=t.split('-').map(Number);await p.clock.install({time:new Date(Y,M-1,D,o.h||9,0)});await p.goto(U+(o.ad||''));await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(500);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(700)},st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']));
  const zak=()=>p.$$eval('.dk .plb button',L=>L.map(e=>(e.getAttribute('aria-pressed')==='true'?'*':'')+e.textContent).join()),wyb=()=>p.locator('.dk .plb [aria-pressed=true]').textContent();
  return{p,c,tap,st,zak,wyb}};
const Z='2026-11-18',CZ='Śniadanie,Obiad,Kolacja,Przekąski';

{const{p,c,tap,st,zak,wyb}=await otworz(Z);ok(await zak()==='Waga,*Śniadanie,Obiad,Kolacja,Przekąski','rano: '+await zak());
 const m=await p.evaluate(()=>{const c=[...document.querySelectorAll('.dk button,.dk pas-n,.di button')].filter(e=>e.getBoundingClientRect().left<innerWidth-60||!e.closest('.tpk')).map(e=>e.getBoundingClientRect());return{min:Math.round(Math.min(...c.map(q=>Math.min(q.width,q.height)))),dol:Math.round(document.querySelector('.dk').getBoundingClientRect().bottom-document.querySelector('#nav').getBoundingClientRect().top),h:document.documentElement.scrollHeight-innerHeight,bok:document.documentElement.scrollWidth-innerWidth}});
 ok(m.min>=44&&Math.abs(m.dol)<=2&&m.h<=0&&m.bok<=0,'pulpit stoi na nawigacji, ekran się nie przewija, wszystko co najmniej 44 px: '+JSON.stringify(m));await p.screenshot({path:`${__dirname}/zrzuty/pulpit-${arg}.png`});
 await tap('.dk .tpc');ok((await st()).days[Z].items.length===2&&await wyb()==='Obiad','jedno stuknięcie wpisuje śniadanie, pulpit przechodzi do obiadu');
 const t=await p.evaluate(()=>document.querySelector('#toast').getBoundingClientRect().bottom-document.querySelector('.dk').getBoundingClientRect().top);ok(t<=0,'komunikat z „Cofnij” nie zasłania pulpitu: '+Math.round(t));await tap('#toast button');ok(await wyb()==='Śniadanie'&&!(await st()).days[Z].items.length,'Cofnij: znowu śniadanie');
 await tap('.dk [data-k=m2]');await tap('.dk .tpc');ok((await st()).days[Z].items.every(i=>i.meal===2)&&(await st()).days[Z].items.length===2,'kolacja bez obiadu: dwa stuknięcia');
 await tap('.dk [data-k=m3]');ok(/\+ Przekąska/.test(await p.locator('.dk .pls').textContent()),'przekąska bez historii: pod spodem przycisk, który mówi, co doda, a zakładka od razu otwiera „Dodaj”');ok(/Przekąski/.test(await p.locator('#sheet h2').first().textContent()),'i otwiera dodawanie do przekąsek');await tap('#sheet [data-a=close]');
 await tap('.dk [data-k=m0]');await tap('.dk .inne');ok(/Śniadanie/.test(await p.locator('#sheet h2').first().textContent()),'„+ Śniadanie” obok kart otwiera dodawanie do tego samego posiłku');await c.close()}

// waga: tylko kto waży się regularnie, widzi ją rano pierwszą
{const{p,c,tap,st,wyb}=await otworz(Z,{co:1});ok(await wyb()==='Waga','rano, waży się co dzień: pierwsza jest waga');const q=await p.locator('[data-a=wSame]').boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;await p.touchscreen.tap(x,y);await p.clock.runFor(450);await p.touchscreen.tap(x,y);await p.clock.runFor(500);
 let s=await st();ok(s.days[Z].weight===82.3&&!s.days[Z].items&&await wyb()==='Śniadanie'||s.days[Z].weight===82.3&&!s.days[Z].items.length&&await wyb()==='Śniadanie','podwójne stuknięcie zapisuje samą wagę, śniadanie czeka');
 await tap('.dk [data-k=waga]');ok(!await p.locator('[data-a=wSame]').count(),'zapisana waga: bez „Zapisz wagę”');await tap('.dk [data-a=wagaA]');ok(await p.locator('#sheet svg.ch').count()===1&&await p.locator('#wt').count()===1,'z wagi jednym stuknięciem wykres i poprawka');await c.close()}
{const{c,wyb}=await otworz(Z,{co:1,h:13});ok(await wyb()==='Obiad','po 11 waga już nie jest pierwsza');await c.close()}
// komunikat o wadze leży na „Cały dzień jak wczoraj”: stuknięcie w napis tylko go chowa, spóźnione nic nie robi, a „Cofnij” nie ucieka spod palca
{const{p,c,tap,st}=await otworz(Z,{co:1}),widac=()=>p.locator('#toast').isVisible(),ile=async()=>((await st()).days[Z].items||[]).length,waga=async()=>(await st()).days[Z].weight,stuk=async(x,y,ms)=>{await p.touchscreen.tap(x,y);await p.clock.runFor(ms)};
 await tap('[data-a=wSame]');const q=await p.locator('.tpd').boundingBox(),k=await p.locator('#toast').boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2;ok(y>k.y&&y<k.y+k.height,'komunikat zasłania „Cały dzień jak wczoraj”');
 await stuk(x,y,60);await stuk(x,y,600);ok(!await widac()&&!await ile(),'stuknięcie w komunikat, także podwójne, chowa go i nic nie wpisuje');await stuk(x,y,600);ok(await ile()===7,'odsłonięty wiersz działa');await tap('#toast button');
 const znow=async()=>{await tap('.dk [data-k=waga]');const n=await p.locator('.dk pas-n[data-k=wt]').boundingBox(),cd=await c.newCDPSession(p),T=(type,x)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:n.y+n.height/2}]});await T('touchStart',n.x+60);for(let i=1;i<=6;i++)await T('touchMove',n.x+60+i*8);await T('touchEnd');await p.clock.runFor(100);return cd};
 await znow();ok(await widac(),'nowa waga: komunikat znowu jest');await p.clock.runFor(5000);for(let i=0;i<60&&!await p.locator('#toast.ga').count();i++)await p.clock.runFor(20);await stuk(x,y,600);ok(!await widac()&&!await ile(),'stuknięcie, gdy komunikat właśnie gaśnie, nic nie wpisuje');
 const w0=await waga(),cd=await znow(),b=await p.locator('#toast button').boundingBox(),tp=[{x:b.x+b.width/2,y:b.y+b.height/2}];ok(await waga()!==w0,'waga zmieniona palcem');await p.clock.runFor(5400);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:tp});await p.clock.runFor(900);await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.clock.runFor(300);ok(await waga()===w0,'„Cofnij” naciśnięte w ostatniej chwili nadal cofa');await c.close()}
{const{c,zak}=await otworz(Z,{waga:0});ok(await zak()==='*'+CZ,'cztery tygodnie bez wagi: waga nie zaczepia');await c.close()}
{const{p,c}=await otworz(Z,{co:1}),m=await p.locator('.dk pas-n[data-k=wt]').evaluate(e=>{const q=e.getBoundingClientRect(),x=q.left+q.width/2;return Math.min(x,innerWidth-x)});ok(m>=110,'liczba wagi ma miejsce na palec: '+Math.round(m)+' px do brzegu');await c.close()}
for(const e of[{width:320,height:568},{width:375,height:667}]){const{p,c,tap,wyb}=await otworz(Z,{co:1},e);const f=()=>p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,Math.round(document.querySelector('.dk').getBoundingClientRect().height),Math.round(document.querySelector('.dk').getBoundingClientRect().top)]);const a=await f();await tap('[data-a=wSame]');const b=await f();await tap('.dk .tpc');const d=await f();ok(a[0]<=0&&b[0]<=0&&a[1]===b[1]&&b[1]===d[1]&&a[2]===d[2],e.width+': pulpit ma stałą wysokość i nic nie wychodzi: '+JSON.stringify([a,b,d]));ok(await wyb()==='Obiad','  i działa');await c.close()}

// do listy zakupów da się dojść o każdej porze: rano nie ma jej na pulpicie, jest pod datą, także na innym dniu i u kogoś bez wpisów
for(const o of[{},{h:15},{zm:s=>{s.days={};s.workouts={}}}]){const{p,c,tap}=await otworz(Z,o);await tap('.di h1 button');await tap('#sheet [data-a=zak]');ok(/^Zakupy/.test(await p.locator('#sheet h2').first().textContent()),'lista zakupów spod daty, próba '+JSON.stringify(Object.keys(o)));await c.close()}
// wczoraj i jutro palcem, kalendarz pod datą
// po wadze komunikat nie leży na „Cały dzień jak wczoraj”, a dotknięty niczego nie wpisuje (dotyk przechodził przez niego do przycisku pod spodem)
for(const[w,h]of[[375,667],[390,844],[430,932]]){const{p,c,tap,st}=await otworz(Z,{co:1},{width:w,height:h});if(!await p.locator('[data-a=wSame]').count())await tap('.dk [data-k=waga]');await tap('[data-a=wSame]');
 const q=await p.locator('#toast').boundingBox(),d=await p.locator('.tpd').boundingBox();ok(q&&(!d||!await p.locator('.tpd').isVisible()),`${w} px: komunikat po wadze nie leży na „Cały dzień jak wczoraj”`);
 await p.touchscreen.tap(q.x+40,q.y+q.height/2);await p.clock.runFor(700);ok(!((await st()).days[Z]||{items:[]}).items.length,`${w} px: stuknięcie w komunikat niczego nie wpisuje`);await c.close()}
// w dzień basenu czeka w kolejce, zapis jednym stuknięciem, a sześć zakładek mieści się na ekranie
for(const w of[375,390]){const BD=Z,{p,c,tap,st,zak}=await otworz(BD,{h:15},{width:w,height:844});ok(/Basen/.test(await zak()),'dzień basenu: '+await zak());
 ok(await p.evaluate(()=>{const b=[...document.querySelectorAll('.dk .plb button')].pop().getBoundingClientRect();return b.right<=innerWidth}),w+' px: sześć zakładek mieści się bez przewijania');
 await tap('.dk [data-k=basen]');await tap('.dk [data-a=cQuick]');ok(Object.values((await st()).workouts).some(x=>x.name==='Basen'&&x.date===BD&&x.min===45)&&!/Basen/.test(await zak()),'basen zapisany, zakładka znika');await c.close()}
// pasek przerwy albo aktualizacji nie zasłania ostatniego produktu: lista wysuwa się ponad niego
{const{p,c}=await otworz(Z,{zm:s=>{s.days[Z]={id:Z,items:[0,1,2,3].flatMap(m=>[1,2,3].map(i=>({id:'q'+m+i,meal:m,name:'Produkt '+m+i,g:100,kcal:100,p:5,f:3,c:10})))}},h:10});
 for(const kl of['','resting','upd']){const y=await p.evaluate(k=>{document.body.classList.remove('resting','upd');if(k){document.body.classList.add(k);document.querySelector('#upd').hidden=false}scrollTo(0,1e6);return[[...document.querySelectorAll('.dz prz-n')].pop().getBoundingClientRect().bottom,k?document.querySelector('#upd').getBoundingClientRect().top:document.querySelector('.dk').getBoundingClientRect().top]},kl);ok(y[0]<=y[1],`ostatni produkt nad dolnym paskiem (${kl||'sam pulpit'}): ${y.map(Math.round)}`)}await c.close()}
// basen nie blokuje zakupów: „Pomiń” oddaje kolejkę, a jedno cardio w sześć tygodni to jeszcze nie zwyczaj
{const{p,c,tap,zak}=await otworz(Z,{h:15});await tap('.dk [data-k=basen]');await tap('.dk [data-a=basX]');ok(/^Zakupy/.test(await zak().then(z=>z.replace('*','')))&&!/Basen/.test(await zak()),'basen pominięty na dziś, wracają zakupy: '+await zak());
 await p.clock.runFor(7000);await tap('.dk [data-k=zak]');ok(await p.locator('#shade.on').count()===1&&/zakup/i.test(await p.locator('#sheet h2').first().textContent()),'zakładka „Zakupy” od razu otwiera listę');await c.close()}
{const{c,zak}=await otworz(Z,{h:15,zm:s=>{delete s.workouts.b14}});ok(/^\*?Zakupy/.test(await zak()),'jeden basen w sześć tygodni nie zajmuje miejsca: '+await zak());await c.close()}
{const{p,c,tap}=await otworz(Z,{co:1});await tap('[data-a=wSame]');await p.clock.runFor(2300);ok(await p.locator('.tpd').isVisible(),'„Cały dzień jak wczoraj” wraca 3 s po zapisaniu wagi');await c.close()}
{const{p,c,tap,zak}=await otworz(Z);await tap('.di h1 button');ok(/Kalendarz/.test(await p.locator('#sheet h2').first().textContent())&&await p.locator('#sheet [data-a=wagaA]').count()===1,'data otwiera kalendarz z drogą do wagi');await tap('.cal [data-a=idz] >> nth=0');ok(await p.locator('.di .plw').count()===1&&!/Waga/.test(await zak()),'dzień z kalendarza: „Dziś” wraca, wagi na pulpicie nie ma: '+await zak());await tap('.di .plw');ok(/Dziś/i.test(await p.locator('.di h1').textContent()),'„Dziś” wraca do dziś');
 const cd=await c.newCDPSession(p),ruch=async(x0,x1)=>{const y=150;await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x0,y}]});for(let i=1;i<=8;i++)await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x0+(x1-x0)*i/8,y}]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.clock.runFor(500)};
 await ruch(100,300);ok(/Wczoraj/i.test(await p.locator('.di h1').textContent()),'palec w prawo po czarnym polu: wczoraj');await ruch(300,100);ok(/Dziś/i.test(await p.locator('.di h1').textContent()),'w lewo: znowu dziś');await p.waitForTimeout(700);await tap('.di [data-a=settings]');ok(await p.locator('#shade.on').count()===1,'zębatka na Diecie');await c.close()}

// kopia i lista zakupów dopiero po posiłkach
const caly=s=>{const d=s.days[Object.keys(s.days).sort().pop()];s.days[Z]={id:Z,items:d.items.map((i,n)=>({...i,id:'d'+n}))}};
// przerwa między seriami: jej pasek stoi nad pulpitem, więc koniec dnia ma się dać wysunąć nad niego
const trwa=s=>{const t0=ms(Z)-91e5;s.workouts.a={id:'a',name:'Góra',date:Z,start:t0,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:'60',r:'8',done:true,t:t0+6e4},{w:'60',r:'8'}]}]}};
for(const[n,zm,co]of[['pełny dzień',s=>{caly(s);trwa(s)},'#v .card'],['pusty dzień',trwa,'.tpd']]){const{p,c,tap}=await otworz(Z,{zm});await p.evaluate(()=>localStorage.setItem('fit.rest',Date.now()+15e4));await p.reload();await p.waitForSelector('#nav [aria-current=true]');await tap('#nav [data-t=dieta]');await p.evaluate(()=>scrollTo(0,1e5));await p.clock.runFor(300);
 const m=await p.evaluate(co=>{const L=document.querySelectorAll(co),q=L.length&&L[L.length-1].getBoundingClientRect(),r=document.querySelector('.rest').getBoundingClientRect();return[Math.round(q.bottom),Math.round(r.top),Math.round(r.height)]},co);ok(m[2]>40&&m[0]>0&&m[0]<=m[1],`przerwa, ${n}: nic nie zostaje pod paskiem ${JSON.stringify(m)}`);await c.close()}
{const{p,c,tap,zak}=await otworz(Z,{zm:caly,h:20,basen:0});ok(await zak()==='*Kopia,Waga,'+CZ&&/Zapisz kopię wpisów/.test(await p.locator('.dk .pls').textContent()),'posiłki wpisane: teraz kopia: '+await zak());await tap('[data-a=nagLater]');ok(await zak()==='*Zakupy,Waga,'+CZ,'potem lista zakupów: '+await zak());await c.close()}

// święta: pytanie o wczorajszy stół pierwsze, bo bez niego dzień jest pusty
for(const d of['2026-12-25','2026-12-26']){const{p,c,zak,tap}=await otworz(d,{co:1,zm:s=>{delete s.days['2026-12-24'];delete s.days['2026-12-25']}});ok(/^\*[^,]+,Waga,Śniadanie/.test(await zak())&&/Co było na talerzu/.test(await p.locator('.dk .pls').textContent()),d+': '+await zak());for(let i=0;i<3&&await p.locator('.dk [data-a=stPom]').count();i++)await tap('.dk [data-a=stPom]');ok(!await p.locator('.dk [data-a=stPom]').count(),'  „Pomiń” chowa pytanie');await c.close()}
{const{p,c}=await otworz('2026-12-24');ok(await p.locator('.dz [data-a=stol]').count()===1,'24 grudnia: stół jest na ekranie');await c.close()}

// wersja angielska
{const{p,c,zak}=await otworz(Z,{ad:'en/'});ok(!/Waga|Śniad|Obiad/.test(await zak())&&!/Śniadanie|Jak wczoraj/.test(await p.locator('.dk .pls').textContent()),'po angielsku: '+await zak());await c.close()}
await br.close();ok(!errs.length,'bez błędów strony '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
