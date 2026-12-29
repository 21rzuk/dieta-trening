// „Sprawdź” na liście ze zdania: stoi tylko tam, gdzie pomyłka zmieniłaby dużo kalorii, i mówi, co sprawdzić. node tests/sprawdz.js (light|dark), serwer na 8123.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'),fs=require('fs');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});
await c.addInitScript(()=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{setup:1,kcal:2500,p:150},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}}))});
await c.route(u=>u.hostname!=='localhost',r=>r.abort());const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(2026,11,22,13,0)});await p.goto(URL0);await p.waitForSelector('#nav [aria-current]');await p.clock.runFor(800);
const tap=async s=>{await posilek(p,s);await p.locator(s).first().tap();await p.clock.runFor(700)},pis=async s=>{await p.fill('#q','');await p.clock.runFor(300);await p.fill('#q',s);await p.clock.runFor(700)},
  W=()=>p.locator('#zdl .row').evaluateAll(L=>L.map(r=>({n:r.querySelector('.qx').firstChild.textContent,s:r.querySelector('small')?.textContent||'',k:+r.querySelector('.kc').textContent.replace(/\s/g,''),g:parseInt(r.querySelector('.qx').nextElementSibling.textContent.replace(/\D*(\d+).*/s,'$1')),alt:r.nextElementSibling?.matches('.zda:not(.nrz)')?[...r.nextElementSibling.querySelectorAll('button')].map(b=>b.ariaLabel):[]})));
await tap('[data-a=add][data-m="1"]');await p.waitForFunction(()=>performance.getEntriesByType('resource').some(e=>/produkty\.txt/.test(e.name)&&e.responseEnd)).catch(()=>{});await p.clock.runFor(500);
let w;const op=()=>w.map(x=>x.n+(x.s?' ['+x.s+(x.alt.length?': '+x.alt.join(', '):'')+']':'')+' '+x.k).join(' | ');
await pis('ryba, ziemniaki i surówka');w=await W();ok(w[0].s==='sprawdź rodzaj'&&w[0].alt.length>1&&w.slice(1).every(x=>!x.s),'„ryba”: jaka to była, zmienia dużo; reszta bez pytania: '+op());
if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/rodzaj.png'});
await tap('#zdl [data-a=zdAlt][data-i="0"]');w=await W();ok(!w[0].s&&!w[0].alt.length,'po wyborze napis znika: '+op());
await pis('banan, cola i warzywa');w=await W();ok(w.length===3&&w.every(x=>!x.s),'mała różnica i samo „warzywa” bez pytania: '+op());
await pis('sprite i banan');w=await W();ok(w.length===2&&w.every(x=>!x.s),'napój z bazy sklepowej bez pytania: '+op());await tap('#zdl [data-a=zdIn][data-j="0"]');w=await W();ok(w[0].alt.length>0,'stuknięta nazwa dalej pokazuje, czym ją zamienić: '+w[0].alt.join(', '));
await pis('jajko i ryż 100 g');w=await W();ok(w[1].s==='ważone przed gotowaniem czy po?'&&/ugotowany/.test(w[1].alt.join()),'100 g ryżu: '+op());if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/ryz.png'});
await pis('chleb i opakowanie fety');w=await W();const f=w.find(x=>/^Feta/.test(x.n));ok(f&&f.s==='sprawdź ilość'&&!f.alt.length,'opakowanie bez znanej wagi: '+op());if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/ilosc.png'});
await pis('banan i 500 g odżywki białkowej');w=await W();ok(w[1]&&w[1].s==='sprawdź ilość'&&w[1].k>1500,'jedna rzecz ponad 800 kcal zawsze prosi o sprawdzenie ilości: '+op());
await pis('pizza 1200 kcal i cola');w=await W();ok(w.length===2&&!w.some(x=>/sprawdź/.test(x.s)),'kalorie podane wprost są pewne: '+op());
// bez podanej ilości zamiana dostaje własną zwykłą porcję, a nie gramy tego, co stało na liście
await pis('serek i dwie kajzerki');w=await W();ok(!w[0].s&&w[0].g===200,'„serek” to serek wiejski: '+op());await tap('#zdl [data-a=zdIn][data-j="0"]');w=await W();const i=w[0].alt.findIndex(n=>/kanapkowy/.test(n));ok(i>=0,'jest serek kanapkowy: '+w[0].alt.join(', '));if(i>=0){await tap(`#zdl [data-a=zdAlt][data-i="${i}"]`);w=await W();ok(w[0].g<=50,'serek kanapkowy na chleb, a nie 200 g: '+w[0].g+' g')}
ok(!errs.length,'bez błędów na stronie '+errs.join());await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.log('CRASH '+e.stack);process.exit(1)});
