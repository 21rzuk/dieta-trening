// Drugie śniadanie: osobny posiłek dopiero u tego, kto je tak nazwał. Dane wymyślone. node tests/drugie-sniadanie.js [light|dark], serwer na 8123.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{const VER=fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)[1],I=f=>import('../core/'+f+'?v='+VER),ST=await I('state.js'),{poraNa,udzialy}=await I('lodowka.js'),PJ=await I('podaj.js');
/* ---------- rdzeń ---------- */
const D='2026-11-16',it=(...m)=>m.map(meal=>({id:'a'+meal,meal,name:'Banan',g:100,kcal:89,p:1,f:0,c:23})),stan=(ds,...m)=>{ST.setS(ST.blank());if(ds!==undefined)ST.S.settings.ds=ds;ST.S.days[D]={id:D,items:it(...m)}};
stan(undefined);ok(ST.kolej(D).join()==='0,1,2,3'&&[8,10,12,19].map(h=>poraNa(D,h)).join()==='0,0,1,2'&&udzialy(D)[4]===0,'bez włączenia są cztery posiłki i te same godziny co dawniej');
stan(1);ok(ST.kolej(D).join()==='0,4,1,2,3'&&[8,11,14,19].map(h=>poraNa(D,h)).join()==='0,4,1,2','po włączeniu stoi między śniadaniem a obiadem, od 10 do 13');
stan(1,0);const a=poraNa(D,8);stan(1,0,4);ok(a===4&&poraNa(D,9)===1,'po śniadaniu jest drugie, po drugim obiad');stan(1,0,1);ok(poraNa(D,12)===2,'po obiedzie nikt nie wraca do drugiego śniadania');
stan(0,4);ok(ST.kolej(D).includes(4)&&!ST.kolej('2026-11-15').includes(4),'po wyłączeniu dzień z takim wpisem dalej go pokazuje, inne dni nie');
stan(1);ok(Math.abs(udzialy(D).reduce((x,y)=>x+y,0)-1)<1e-9,'udziały posiłków w dniu dają razem całość');
/* ---------- ekran ---------- */
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];fs.mkdirSync(__dirname+'/zrzuty',{recursive:true});
const otworz=async(set,days={},w=390,url=U)=>{const c=await b.newContext({viewport:{width:w,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});await c.addInitScript(([s,d])=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{setup:1,kcal:2300,p:140,...s},days:d,savedAt:1}))},[set,days]);
  await c.route(u=>u.hostname!=='localhost',r=>r.abort());const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(2026,10,16,8,30)});await p.goto(url);await p.waitForSelector('#nav [aria-current]');
  const tap=async s=>{await p.locator(s).first().tap();await p.clock.runFor(700)};if(await p.locator('#nav [data-t=dieta]').count())await tap('#nav [data-t=dieta]');
  return{p,c,tap,st:()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),zak:()=>p.locator('.dk .plb button').allInnerTexts().then(L=>L.map(x=>x.toLowerCase())),h2:()=>p.locator('#v .sec .sh h2').allInnerTexts().then(L=>L.map(x=>x.toLowerCase())),shot:n=>p.screenshot({path:`${__dirname}/zrzuty/drugie-${n}-${arg}.png`})}};
const pow=async(q,t)=>{await q.tap('.dk [data-a=mow]');await q.p.locator('#q').fill(t);await q.p.clock.runFor(900)};
let q=await otworz({});ok(!(await q.zak()).includes('drugie'),'nowa osoba nie widzi drugiego śniadania: '+await q.zak());
await pow(q,'na drugie śniadanie banan');ok(/drugie śniadanie/i.test(await q.p.locator('#sheet h2').first().innerText()),'tytuł okna mówi, dokąd to trafi');await q.tap('#sheet [data-a=zdAdd]');
let s=await q.st();ok(s.days[D].items.length===1&&s.days[D].items[0].meal===4&&s.settings.ds===1&&(await q.h2()).join()==='drugie śniadanie','powiedziane raz ma własne miejsce na liście');
ok((await q.zak()).join().includes('śniadanie,drugie,obiad'),'i własną zakładkę między śniadaniem a obiadem');
await pow(q,'na śniadanie owsianka, na drugie śniadanie jabłko, na obiad pierogi ruskie');await q.tap('#sheet [data-a=zdAdd]');ok((await q.h2()).join()==='śniadanie,drugie śniadanie,obiad','cały dzień jednym zdaniem stoi w kolejności jedzenia: '+await q.h2());await q.p.clock.runFor(9000);await q.tap('.dk [data-k=m4]');await q.shot('dzien');
await q.tap('[data-a=settings]');await q.tap('#sheet [data-s=dieta]');await q.shot('ustawienia');ok(await q.p.locator('#sheet [data-a=dsT]').getAttribute('aria-pressed')==='true','w Ustawieniach widać, że jest włączone');await q.tap('#sheet [data-a=dsT]');await q.tap('#sheet .top [data-a=close]');
s=await q.st();ok(s.settings.ds===0&&s.days[D].items.filter(i=>i.meal===4).length===2&&(await q.h2()).includes('drugie śniadanie'),'wyłączenie nie rusza wpisów z tego dnia');await q.c.close();
q=await otworz({ds:0});await pow(q,'na drugie śniadanie banan');await q.tap('#sheet [data-a=zdAdd]');s=await q.st();ok(s.days[D].items[0].meal===3&&s.settings.ds===0,'kto je wyłączył, ma „drugie śniadanie” w przekąskach, jak dawniej');await q.c.close();
q=await otworz({});await pow(q,'na drugie śniadanie banan');await q.tap('#sheet [data-a=zdAdd]');await q.tap('#toast button');s=await q.st();ok(!s.days[D].items.length&&s.settings.ds===undefined&&!(await q.zak()).includes('drugie'),'„Cofnij” zabiera wpis i zakładkę');await q.c.close();
for(const w of[390,320]){q=await otworz({ds:1},{},w);await q.tap('.dk [data-k=m4]');const m=await q.p.evaluate(()=>{const e=document.querySelector('.dk .plb'),b=document.querySelector('.dk .pls .btn'),r=b.getBoundingClientRect();return{rzad:e.scrollWidth-e.clientWidth,btn:b.scrollWidth-b.clientWidth,wys:r.height,str:document.documentElement.scrollWidth-innerWidth}});await q.shot('pasek'+w);
  ok((w<390||m.rzad<=4)&&m.btn<=0&&m.wys<=60&&m.str<=0,w+' px: zakładki i przycisk się mieszczą '+JSON.stringify(m));await q.c.close()}
q=await otworz({ds:1,slad:{r:{},ok:[]}});const r7=await q.p.evaluate(()=>{const e=document.querySelector('.dk .plb');return[e.children.length,e.scrollWidth-e.clientWidth]});ok(r7[1]<=4||r7[0]>7,'z „Telefonem” rząd dalej się mieści albo przewija: '+r7);await q.shot('telefon');await q.c.close();
/* angielska stoi na 1.48.0 i czyta te same dane: nie może się wywrócić */
{const e0=errs.length;q=await otworz({ds:1},{[D]:{id:D,items:it(0,4)}},390,U+'en/');ok(errs.length===e0&&await q.p.locator('#nav [aria-current]').count()>0,'angielska wersja otwiera się z takim wpisem');await q.c.close()}
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));await b.close();console.log(fails?fails+' FAILED':'Wszystko OK');process.exit(fails?1:0)})();
