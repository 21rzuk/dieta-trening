// Test: stoper w ćwiczeniach na sekundy (core/stoper.js, ui/stoper.js). Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/stoper.js [light|dark]   ZDJ=folder zapisuje zrzuty
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const SR=new Date(2026,11,29,18),url=process.env.URL0||'http://localhost:8123/',PK='Plank',ZW='Zwis na drążku',WZ='Wznosy bokiem';
const DANE={settings:{kcal:0,p:0,f:0,c:0},days:{},foods:{},favs:{},workouts:{},routines:{a:{id:'a',name:'Brzuch',d:2,o:1,c:'2026-11-01',ex:[{name:PK,sets:3,reps:'45-60 s'},{name:ZW,sets:1,reps:'20-30 s'},{name:WZ,sets:2,reps:'12-15'}]}}};
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],{faza,wazny,sygnal}=await import('../core/stoper.js'+V);
{const st={id:'w',n:PK,e:0,s:0,t0:1e6,cel:30},w={id:'w',ex:[{name:PK,sets:[{}]}]};
 ok([[-3000,'odl',3],[-1,'odl',1],[0,'sek',0],[999,'sek',0],[45999,'sek',45]].every(([d,k,v])=>faza(st,1e6+d)[k]===v),'3 sekundy na ułożenie się, potem pełne sekundy z zegara');
 ok(sygnal(st,1e6+29999)===''&&sygnal(st,1e6+30000)==='teraz'&&sygnal(st,1e6+90000)==='po'&&sygnal({...st,z:1},1e6+30000)===''&&sygnal({...st,cel:0},1e6+30000)==='','sygnał raz, przy celu; bez celu i po powrocie z tła cisza');
 ok(wazny(st,w,1e6)&&!wazny(st,{...w,id:'x'},1e6)&&!wazny(st,{id:'w',ex:[{name:ZW,sets:[{}]}]},1e6)&&!wazny(st,{id:'w',ex:[{name:PK,sets:[{done:true}]}]},1e6)&&!wazny(st,w,1e6+7e5)&&!wazny(st,w,1e6-9e6)&&!wazny(null,w,1),'stoper gaśnie przy innym treningu, ćwiczeniu, zrobionej serii i po 10 minutach')}
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});await c.clock.install({time:SR});
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s);window.__pik=0;const P=window.AudioContext.prototype,z=P.createOscillator;P.createOscillator=function(){window.__pik++;return z.call(this)}},JSON.stringify(DANE));
const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));const czas=async s=>{await p.clock.runFor(s*1000)},tap=async s=>{await p.locator(s).first().tap();await czas(.7)},jest=s=>p.locator(s).count(),tx=async s=>(await p.locator(s).first().textContent()).replace(/\u00a0/g,' ');
const akt=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end)),ser=async i=>(await akt()).ex[i].sets.map(s=>s.r+(s.done?'+':'')).join(),pik=()=>p.evaluate(()=>window.__pik),zdj=async n=>{if(process.env.ZDJ)await p.screenshot({path:process.env.ZDJ+'/'+n+'.png'})},przyc=()=>p.locator('.set.nx button').count();
await p.goto(url);await czas(.5);await tap('#nav [data-t=trening]');await tap('.dk [data-a=start]');
ok(await jest('.set.nx .ok')===1&&await jest('.set.nx [data-a=stoS]')===1&&await przyc()===2,'plank: w miejscu ptaszka „Start”, bez trzeciego przycisku');await zdj('stoper-1-start');
const m0=await p.locator('.set.nx .ok').boundingBox();await tap('[data-a=stoS]');ok(/Ustaw się/.test(await tx('.tr-sto'))&&await przyc()===1,'po stuknięciu 3 sekundy na ułożenie się: '+await tx('.tr-sto'));await zdj('stoper-2-przygotowanie');
await tap('.tr-sto');ok(await jest('[data-a=stoS]')===1&&await ser(0)==='45,45,45','stuknięcie w trakcie układania odwołuje i nic nie wpisuje');
await tap('[data-a=stoS]');await czas(2.5);const a0=await tx('.tr-sto b');await czas(20);ok(a0==='0 s'&&await tx('.tr-sto b')==='20 s'&&/Cel 45 s/.test(await tx('.tr-sto')),'licznik idzie w górę: '+await tx('.tr-sto'));await zdj('stoper-3-w-trakcie');
const k0=await pik();await czas(24);ok(await pik()===k0,'przed celem cisza');await czas(2);ok(await pik()===k0+1&&await jest('.tr-sto.po')===1,'przy celu jeden sygnał i odwrócony pasek');await czas(5);ok(await pik()===k0+1,'sygnał się nie powtarza');await zdj('stoper-4-po-celu');
const sek=parseInt(await tx('.tr-sto b'));await p.reload();await czas(1.3);if(!await jest('.set.nx'))await tap('#nav [data-t=trening]');ok(parseInt(await tx('.tr-sto b'))>=sek+1,'odświeżenie strony nie gubi czasu: '+await tx('.tr-sto b'));
await p.locator('.tr-sto').tap();const w0=parseInt((await ser(0)).split(',')[0]);await czas(.7);ok(w0>=52&&w0<=60&&(await ser(0)).split(',')[0]===w0+'+'&&await p.locator('#rest').isVisible(),'stuknięcie wpisuje prawdziwe sekundy, odhacza i włącza przerwę: '+await ser(0));
const m1=await p.locator('.set.nx .ok').boundingBox();ok(Math.abs(m0.x-m1.x)<1&&Math.abs(m0.y-m1.y)<1,'następny „Start” w tym samym miejscu');
// ręcznie
await p.locator('.set.nx .wh[data-w=r]').tap();await czas(.3);ok(await jest('.set.nx [data-a=tick]')===1&&!await jest('[data-a=stoS]'),'klawiatura w sekundach oddaje ptaszek');await p.locator('.set.nx [data-f=r]').fill('52');await tap('.set.nx [data-a=tick]');ok((await ser(0)).split(',')[1]==='52+','ręcznie wpisane sekundy wchodzą jak dotąd: '+await ser(0));await p.evaluate(()=>document.activeElement.blur());await czas(.7);
{const q=await p.locator('.set.nx .wh[data-w=r]').boundingBox();await p.touchscreen.tap(q.x+q.width/2,q.y+14);await czas(1)}ok(await jest('.set.nx [data-a=tick]')===1,'liczba wybrana palcem też oddaje ptaszek');await tap('.set.nx [data-a=tick]');ok(/^\d+\+,52\+,\d+\+$/.test(await ser(0)),'trzecia seria odhaczona: '+await ser(0));
// kto poprawia zrobioną serię, ma ptaszek; zwis liczy się tak samo; zwykłe ćwiczenie bez zmian
await tap('.exz >> nth=0');ok(await jest('.set.nx.done [data-a=tick]')===1,'poprawianie zrobionej serii: ptaszek jak dotąd');await tap('.exz >> nth=0');ok(await jest('[data-a=stoS]')===1,'zwis z zakresem w sekundach też ma stoper');
await tap('[data-a=stoS]');await czas(700);ok(await jest('[data-a=stoS]')===1&&!await jest('.tr-sto')&&(await ser(1))==='20','zapomniany stoper gaśnie sam i nic nie wpisuje');
await tap('.exz >> nth=1');ok(await jest('.set.nx [data-a=tick]')===1&&!await jest('[data-a=stoS]')&&await tx('.set.nx .wh[data-w=r] em')==='powt.','wznosy: zwykły ptaszek');
await tap('.exz >> nth=1');await tap('[data-a=stoS]');await czas(10);await p.evaluate(()=>scrollTo(0,9999));await tap('.wkb [data-a=finish]');await tap('.wkb [data-a=finish]').catch(()=>{});ok(!await akt()&&!await p.evaluate(()=>localStorage['fit.stoper']),'„Zakończ” w trakcie stopera zapisuje trening i gasi stoper');
ok(!errs.length,'bez błędów na stronie '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
