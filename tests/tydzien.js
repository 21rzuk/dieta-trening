// Arkusz „Tydzień” (core/tydzien.js, ui/tydzien.js): średnie z pełnych dni, treningi, rekordy, waga i skąd białko. Dane wymyślone, czwartek 19 listopada 2026.
// node tests/tydzien.js [light|dark], serwer jak w docs/testy.md
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const NOW=+new Date(2026,10,19,13,0),D0=Date;globalThis.Date=class extends D0{constructor(...a){a.length?super(...a):super(NOW)}static now(){return NOW}};
(async()=>{
const V='?v='+fs.readFileSync(__dirname+'/../sw.js','utf8').match(/const V = '([0-9.]+)'/)[1],I=f=>import('../core/'+f+V),T=await I('tydzien.js'),ST=await I('state.js'),{shift,today,monday}=await I('util.js');
const poz=(n,kcal,p,m)=>({id:n+m,name:n,g:200,kcal,p,f:20,c:50,meal:m}),PN=monday(),D=n=>shift(PN,n);
const dane=zm=>{ST.setS(ST.blank());const S=ST.S;S.settings.kcal=2300;S.settings.p=150;
  for(let i=-28;i<=3;i++)S.days[D(i)]={id:D(i),weight:+(82-(i+28)*.06+[.4,-.5,.1,.3,-.3][(i+30)%5]).toFixed(1),items:[poz('Skyr naturalny (Piątnica)',300,50,0),poz('Pierś z kurczaka',700,70,1),poz(i<0?'Pizza':'Makaron z sosem',i<0?1300:1100,i<0?40:30,2)]};
  S.days[D(1)].items.push(poz('Skyr naturalny',300,50,3));S.days[D(3)].items=[poz('Kawa',50,2,0)]; // dziś niepełne
  const tr=(id,d,w,o={})=>S.workouts[id]={id,name:'Góra',date:D(d),start:+new Date(NOW)+(d-3)*864e5-36e5,end:+new Date(NOW)+(d-3)*864e5,ex:[{name:'Wyciskanie sztangi na ławce',sets:[{w:String(w),r:'8',done:true,...o}]},{name:'Wznosy bokiem',sets:[{w:'10',r:'12',done:true}]}]};
  tr('a',-14,80);tr('b',-7,82.5);tr('c',-4,80);tr('d',0,85);tr('e',2,95,{p:1});S.workouts.x={id:'x',kind:'cardio',name:'Basen',date:D(1),start:NOW-2*864e5,end:NOW-2*864e5+1,min:45,ex:[]};S.workouts.t={id:'t',name:'Góra',date:today(),start:NOW-6e5,ex:[{name:'Wznosy bokiem',sets:[{w:'20',r:'12',done:true}]}]};zm&&zm(S);return S};
dane();let x=T.tydzien(PN);
ok(PN==='2026-11-16'&&x.t.dni.join()===[0,1,2].map(D).join(),'pełne dni od poniedziałku, dziś się nie liczy: '+x.t.dni);
ok(x.t.kcal===2200&&x.t.p===167&&x.o.kcal===2300&&x.o.p===160,`średnie ${x.t.kcal} i ${x.t.p}, tydzień wcześniej ${x.o.kcal} i ${x.o.p}`);
ok(x.t.tr===2&&x.o.tr===2&&x.t.car===1&&x.o.car===0,'treningi 2 i 2, basen osobno, trwający trening się nie liczy');
ok(x.t.rek.length===1&&/ławce|ławka/i.test(x.t.rek[0])&&x.o.rek.length===1,'rekordy: '+x.t.rek+', bez serii dopisanej z planu');
ok(x.t.waga<0&&x.t.waga>-.7&&x.o.waga<-.1&&x.o.waga>-.8,`waga ${x.t.waga.toFixed(2)} i ${x.o.waga.toFixed(2)} kg (naprawdę −0,18 od niedzieli i −0,42 na tydzień)`);
ok(x.bialko.map(i=>i.n+i.pr).join()==='Pierś z kurczaka42,Skyr naturalny40,Makaron z sosem18'&&x.kalorie[0].n==='Makaron z sosem','skąd białko: '+x.bialko.map(i=>i.n+' '+i.pr+'%').join(', '));
ok(x.wstecz&&!x.dalej&&T.tydzien(D(-7)).dalej&&!T.tydzien(D(-35)).wstecz,'cofanie do pierwszego wpisu, do przodu do tego tygodnia');
dane(S=>{S.days[D(-3)].items=[poz('Kawa',300,2,0)];S.days[D(-4)].stol='wesele';S.days[D(-5)].items=[poz('Literówka',9000,10,1)]});x=T.tydzien(PN);ok(x.o.kcal===2300&&T.pelne(D(-7)).length===4,'niedojedzony dzień, „Stół” i literówka odpadają ze średniej');
dane(S=>{for(const k in S.days)if(k!==D(0))delete S.days[k].weight;S.days[D(1)].items=[];S.days[D(2)].items=[]});x=T.tydzien(PN);ok(x.t.kcal===null&&!x.bialko.length&&x.t.waga===null,'jeden pełny dzień i jedno ważenie: bez średniej i bez wagi');
// zwykły szum przy stałej wadze
{let z=3,e=0,n=0;const R=()=>{z=(z*1664525+1013904223)>>>0;return z/2**32};for(let i=0;i<200;i++){dane(S=>{for(const k in S.days)S.days[k].weight=82+(R()-.5)*1.6});e+=T.wagaTyg(D(-7))**2;n++}ok(Math.sqrt(e/n)<.2,`stała waga ±0,8 kg: zmiana tygodnia myli się o ${Math.sqrt(e/n).toFixed(2)} kg`)}
dane();const s0=JSON.stringify({...ST.S,savedAt:NOW});globalThis.Date=D0; // podmieniony zegar Node'a psuje zegar Playwrighta
/* ekran */
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const otworz=async(s,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',timezoneId:'Europe/Warsaw',...o}),p=await c.newPage();p.setDefaultTimeout(4000);p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},s);
  await p.clock.install({time:NOW});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(800);await p.locator('#nav [data-t=dieta]').tap();await p.clock.runFor(500);const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(900)},tx=async l=>(await p.locator(l).allInnerTexts()).map(t=>t.replace(/\s+/g,' ').trim());return{c,p,tap,tx}};
{const{c,p,tap,tx}=await otworz(s0);await tap('[data-a=kal]');const k=await p.evaluate(()=>{const e=document.querySelector('#sheet button.stat'),q=e.getBoundingClientRect();return{l:e.getAttribute('aria-label'),h:q.height,s:e.querySelectorAll('svg').length}});ok(/tygodnia/.test(k.l)&&k.h>=44&&k.s===1,'kafel z liczbami to przycisk ze strzałką i nazwą: '+k.l);
 if(process.env.ZRZUTY)await p.screenshot({path:`${process.env.ZRZUTY}/kalendarz-${arg}.png`});await tap('#sheet button.stat');const W=await tx('.tyd .row');ok(/^tydzień$/i.test((await tx('#sheet h2'))[0])&&(await tx('.tyn b'))[0]==='16–22 lis'&&W.length===7,'arkusz „Tydzień”: '+W.join(' | '));
 ok(!/za mało|za dużo|brawo|super|odrób|odchud/i.test((await tx('#sheet')).join()),'bez ocen');if(process.env.ZRZUTY){await p.screenshot({path:`${process.env.ZRZUTY}/tydzien-${arg}.png`});await p.evaluate(()=>{document.querySelector('#sheet').scrollTop=1e4});await p.screenshot({path:`${process.env.ZRZUTY}/tydzien-dol-${arg}.png`})}
 await tap('.tyn button >> nth=0');ok((await tx('.tyn b'))[0]==='9–15 lis'&&/^Kalorie.*2300 2300$/.test((await tx('.tyd .row'))[1]),'‹ cofa o tydzień: '+(await tx('.tyd .row'))[1]);await tap('.tyn button >> nth=1');ok((await tx('.tyn b'))[0]==='16–22 lis'&&await p.locator('.tyn button').nth(1).isDisabled(),'› wraca i na bieżącym jest wygaszona');await c.close()}
{const S=JSON.parse(s0);for(const d of Object.values(S.days))d.items.forEach(i=>i.name+=' <b>z bardzo długą nazwą produktu</b> i jeszcze czymś');const{c,p,tap}=await otworz(JSON.stringify(S),{viewport:{width:320,height:568}});await tap('[data-a=kal]');await tap('#sheet button.stat');ok(await p.evaluate(()=>{const s=document.querySelector('#sheet');return s.scrollWidth<=s.clientWidth&&!s.querySelector('.card .row div b')}),'320 px i dziwna nazwa: nic nie wystaje');await c.close()}
{const{c,p,tap}=await otworz(JSON.stringify({settings:{kcal:0},days:{},workouts:{},routines:{},savedAt:1}));await tap('[data-a=kal]');await tap('#sheet button.stat');ok(await p.locator('#sheet .card').count()===0&&await p.locator('.tyn button:disabled').count()===2,'bez wpisów: sam pusty tydzień');await c.close()}
ok(!errs.length,'bez błędów strony '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
