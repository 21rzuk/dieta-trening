// Twoja kawa i herbata (core/napoje.js): cukier tylko temu, kto sam o nim powiedział. node tests/napoje.js [light|dark], serwer na 8123. Dane wymyślone.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'),fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{globalThis.localStorage={getItem(){return null},setItem(){}};
const V=(fs.readFileSync(path.join(__dirname,'../ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V),{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{czastki}=await I('czastka.js'),{dodaj,naucz}=await I('napoje.js'),K=kandydaci(BASE,unitsOf);
const Z=(q,np)=>dodaj(zdanie(czastki(q).txt,K),q,np),uczy=(q,np)=>naucz(Z(q,np),q,np),W=(q,np)=>Z(q,np).filter(x=>x.dop).map(x=>x.name+' '+x.g).join(', ');
// [co ktoś powiedział kiedyś, co mówi dziś, co się dopisuje]
for(const[raz,q,o]of[['','kawa',''],['','herbata i kanapka z serem',''],['kawa z mlekiem i łyżeczką cukru','kawa','Cukier 4.2'],['kawa z mlekiem i łyżeczką cukru','dwie kawy','Cukier 8.4'],['dwie kawy, cztery łyżeczki cukru','kawa','Cukier 8.5'],['kawa z mlekiem i łyżeczką cukru','kawa i drożdżówka','Cukier 4.2'],['kawa z łyżeczką cukru','herbata',''],['herbata z miodem','herbata','Miód 15'],['herbata słodzona dwiema łyżeczkami','herbata','Cukier 8.4'],
 ['kawa z mlekiem i łyżeczką cukru','kawa bez cukru',''],['kawa z mlekiem i łyżeczką cukru','gorzka kawa',''],['kawa z mlekiem i łyżeczką cukru','kawa z łyżeczką cukru',''],['kawa z mlekiem owsianym i cukrem','czarna kawa','Cukier 5'],['owsianka z miodem i herbata','herbata',''],['kawa i sernik z miodem','kawa',''],['kawa, mleko','kawa','']]){const np=raz?uczy(raz):undefined;ok(W(q,np)===o,`${raz?`po „${raz}” `:'bez historii '}„${q}”: ${W(q,np)||'nic nie dochodzi'}`)}
{const np=uczy('kawa z łyżeczką cukru');ok(!W('kawa',uczy('kawa bez cukru',np)),'„kawa bez cukru” kasuje przyzwyczajenie');ok(uczy('kawa',np)===np,'dopisany cukier sam z siebie niczego nie uczy')}
ok(Z('kawa z łyżeczką cukru i mlekiem').find(x=>/^Mleko/.test(x.name)).g===60&&zdanie('szklanka mleka i kawa',K)[0].g===260,'„kawa z cukrem i mlekiem”: mleka 60 g, a nie szklanka');
// w aplikacji
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block'});
await ctx.addInitScript(()=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{kcal:2400,p:150,f:80,c:260,promo:0},days:{},foods:{},favs:{},routines:{},workouts:{}}))});await ctx.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);
const wait=(n=200)=>p.waitForTimeout(n),np=async()=>(await p.evaluate(()=>JSON.parse(localStorage['fit.v1']))).settings.np,L=async()=>(await p.locator('#zdl .row').allInnerTexts()).map(x=>x.replace(/\s+/g,' ')).join(' | ');
const otworz=async t=>{await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').tap();await p.locator('#q').tap();await p.locator('#q').fill(t);await wait(400)},dodajW=async()=>{await p.locator('[data-a=zdAdd]').tap();await wait(300)};
await otworz('kawa z mlekiem i łyżeczką cukru, drożdżówka');await dodajW();ok((await np())?.k?.[0]?.[0]==='Cukier','po „Dodaj” pamięta cukier');
await p.locator('#toast button').tap();await wait();ok(!await np(),'Cofnij kasuje i to');await otworz('kawa z mlekiem i łyżeczką cukru, drożdżówka');await dodajW();
await otworz('kawa i dwa tosty');ok(/^Kawa z mlekiem[^|]*\| Cukier dopisane 4,2 g/i.test(await L()),'następnym razem samo „kawa”: '+await L());
await p.locator('#zdl [aria-label="Usuń: Cukier"]').tap();await wait();ok(!await p.evaluate(()=>Object.keys(JSON.parse(localStorage['fit.v1']).settings.np||{}).length),'krzyżyk: do kawy już nic nie dochodzi');await dodajW();
await otworz('kawa i jajecznica');ok(!/Cukier/i.test(await L()),'i nie wraca: '+await L());
ok(!errs.length,'bez błędów'+(errs.length?': '+errs[0]:''));await b.close();console.log(fails?fails+' błędów':'Wszystko dobrze');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
