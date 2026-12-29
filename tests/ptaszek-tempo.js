// Ptaszki jeden po drugim: żadna seria nie ginie, choćby pierwszy ptaszek trwał długo (uruchomienie dźwięku), a dwa szybkie stuknięcia to dalej jedna seria. Dane wymyślone.
// Dotyk idzie prosto do przeglądarki, bez czekania na stronę, bo właśnie o zajętą stronę tu chodzi. Dźwięk udaje, że startuje tyle ms, ile w kolumnie „dźwięk”.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/ptaszek-tempo.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light',wait=n=>new Promise(r=>setTimeout(r,n));let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const N=['Wyciskanie sztangi na ławce','Wiosłowanie sztangą'],T0=Date.now()-7*864e5,SEED={settings:{kcal:2500,p:160,f:80,c:280},days:{},foods:{},routines:{g:{id:'g',name:'Góra',o:1,d:new Date().getDay(),c:'2026-11-01',ex:N.map(name=>({name,sets:4,reps:'5-8'}))}},
  workouts:{g1:{id:'g1',name:'Góra',date:new Date(T0).toLocaleDateString('sv',{timeZone:'Europe/Warsaw'}),start:T0,end:T0+3e6,ex:N.map(name=>({name,sets:Array.from({length:4},()=>({w:'60',r:'6',done:true}))}))}}};
// [dźwięk, odstępy między dotknięciami, ile serii ma wejść, co to za sytuacja]
const L=[[0,[700],2,'zwykły telefon, co 0,7 s'],[0,[500,500,500],4,'cztery ptaszki co pół sekundy'],[0,[180],1,'dwa szybkie stuknięcia to jedna seria'],
  [480,[800],2,'pierwszy ptaszek trwa pół sekundy, drugi po 0,8 s'],[480,[800,700,700],4,'to samo i jeszcze dwa'],[480,[250],1,'stuknięcie drugi raz, zanim ekran się zmienił'],[900,[600],1,'to samo na bardzo wolnym telefonie'],[900,[1300],2,'bardzo wolny telefon, drugi ptaszek po 1,3 s']];
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
for(const[dz,odst,ma,co]of L){const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',locale:'pl-PL',timezoneId:'Europe/Warsaw'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(([s,w])=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s);const A=window.AudioContext;window.AudioContext=function(...a){const t=performance.now();while(performance.now()-t<w);return new A(...a)}},[JSON.stringify(SEED),dz]);
  await p.goto(U);await p.waitForSelector('#nav [data-t=trening]');await p.locator('#nav [data-t=trening]').tap();await wait(500);await p.locator('.dk [data-a=start]').first().tap();await wait(1100);
  const q=await p.locator('.set.nx .ok').boundingBox(),cd=await c.newCDPSession(p),x=q.x+q.width/2,y=q.y+q.height/2,send=(type,touchPoints)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints}).catch(()=>{}),tap=()=>{send('touchStart',[{x,y}]);send('touchEnd',[])};
  tap();for(const o of odst){await wait(o);tap()}await wait(dz+900);
  const n=await p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>!w.end).flatMap(w=>w.ex.flatMap(e=>e.sets)).filter(s=>s.done).length});
  ok(n===ma,`${co}: zapisane ${n}, ma być ${ma} (dźwięk ${dz} ms, dotknięcia co ${odst.join(', ')} ms)`);await c.close()}
ok(!errs.length,'bez błędów na stronie '+errs.join());await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
