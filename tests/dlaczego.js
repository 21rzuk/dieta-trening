// Test: jedno zdanie po treningu, gdy cele w głównych ćwiczeniach przestają wychodzić (core/dlaczego.js). Dane wymyślone; osoby do symulacji w tests/dlaczego-osoby.js.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/dlaczego.js [light|dark]   N=300 więcej osób w symulacji, ZDJ=folder zapisuje zrzut
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),RD=Date;let NOW=0,fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
class FD extends RD{constructor(...a){a.length?super(...a):super(NOW)}static now(){return NOW}}
(async()=>{
const V='?v='+(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);globalThis.Date=FD;
const T=await I('trening.js'),U=await I('util.js'),St=await I('state.js'),D=await I('dlaczego.js'),t0=new RD(2026,11,28,18),LA='Wyciskanie sztangi na ławce',PR='Przysiad ze sztangą',nb=s=>s.replace(/\u00a0/g,' ');NOW=+t0;
const dz=n=>U.shift('2026-12-28',n),TR=(n,L,wy=1)=>{const s=+t0+n*864e5;return{id:'t'+n,date:dz(n),start:s-36e5,end:s,name:'Trening',ex:L.map(([name,w,r,ok,why])=>({name,reps:'5-8',tw:w,tr:r,why:why||'powt',sets:[1,2,3].map(()=>({w:String(w),r:String(ok?r:r-1),done:true}))}))}};
// 9 tygodni po 3 treningi; cele wychodzą do dnia -15, potem nie. o: jedzenie i waga teraz (T) i wcześniej, dni treningów
const stan=(o={})=>{const W={},DN={},f=o.fakt||{};for(let n=-63;n<=0;n++){if(![0,2,4].includes((n+70)%7))continue;if(f.dni&&n<0&&n>=-14&&!f.dni.includes(n))continue;const z=n<=-15||o.wych;const w=TR(n,[[LA,80,6,z,o.why],[PR,100,6,z||o.jedno,o.why]]);W[w.id]=w}
  for(let n=-70;n<0;n++){const teraz=n>=-14,k=(teraz&&f.kcal||2600)+(n%3)*120,b=(teraz&&f.b||160)+(n%4)*4,pusty=o.brak&&teraz&&n%2,wg=80-(n>=-21?(f.kg||0)*(n+21)/7:0)+(n%2?.15:-.15);DN[dz(n)]={id:dz(n),items:pusty?[]:[{kcal:k*.5,p:b*.5},{kcal:k*.5,p:b*.5}],...(o.bezWagi?{}:{weight:Math.round(wg*10)/10}),...(o.stol&&teraz?{stol:1}:{})}}
  St.setS({settings:{prof:o.prof||{sex:'M',by:1990,h:180}},days:DN,routines:{},foods:{},favs:{},workouts:W});return W.t0};
const zd=o=>nb(D.dlaczego(stan(o)));let z;
z=zd({});ok(z===''&&D.stoi(stan({})),'siła stoi, a nic innego się nie zmieniło: cisza');
ok(['kcal','b','kg'].every((k,i)=>!zd({fakt:{[k]:[2100,100,1][i]}}))&&/trening/.test(zd({fakt:{kcal:2100,dni:[-14]}})),'zdania o jedzeniu, białku i wadze są schowane, o treningach zostają');
for(const k of['kcal','bialko','waga'])D.POKAZ.add(k); // dalej: liczenie, które zostało w kodzie
z=zd({fakt:{kcal:2100}});ok(z==='Z Diety: od dwóch tygodni jesz ok. 500 kcal dziennie mniej niż w listopadzie, gdy cele wychodziły. Przy chudnięciu tak bywa.','mniej jedzenia: '+z);
z=zd({fakt:{b:100}});ok(z==='Z Diety: od dwóch tygodni jesz ok. 60 g białka dziennie mniej niż w listopadzie, gdy cele wychodziły.','mniej białka: '+z);
z=zd({fakt:{kg:1}});ok(/^Od trzech tygodni waga spada ok\. (0,9|1|1,1) kg tygodniowo\. Gdy siła rosła, stała w miejscu\.$/.test(z),'szybszy spadek wagi: '+z);
z=zd({fakt:{dni:[-14]}});ok(/^Ostatnio między treningami minęło 14 dni\. Gdy siła rosła, najwyżej 3\.$/.test(z)||/^W ostatnich dwóch tygodniach 1 trening przed/.test(z),'przerwa albo mniej treningów: '+z);
ok(nb(D.zdanie({k:'treningi',ile:2,bylo:6}))==='W ostatnich dwóch tygodniach 2 treningi przed dzisiejszym. Gdy siła rosła, było ok. 6.'&&/ani jednego/.test(D.zdanie({k:'treningi',ile:0,bylo:6}))&&/5 treningów/.test(D.zdanie({k:'treningi',ile:5,bylo:12})),'odmiana przy treningach');
ok(/ w grudniu, /.test(D.zdanie({k:'kcal',ile:500},'2026-11-19','2027-01-01'))&&/ w listopadzie, /.test(D.zdanie({k:'kcal',ile:500},'2026-11-19','2026-12-31')),'miesiąc dobrego okresu, nigdy bieżący');
ok(D.fakty(stan({fakt:{kcal:2100,b:100,kg:1}}),dz(-42)).length===3&&zd({fakt:{kcal:2100,b:100,kg:1}}).split('. ').length<3,'trzy różnice naraz: dalej jedno zdanie, o najmocniejszej');
ok(!zd({fakt:{kcal:3200}})&&!zd({fakt:{kcal:2350}}),'więcej jedzenia albo 250 kcal mniej: cisza');
ok(!zd({fakt:{kcal:2100},wych:1})&&!!zd({fakt:{kcal:2100},jedno:1}),'cele wychodzą: cisza; jedno ćwiczenie kilka razy z rzędu wystarcza');
{const w=stan({fakt:{kcal:2100}});for(const x of Object.values(St.S.workouts))if(x!==w)for(const e of x.ex)e.sets.forEach(s=>s.r=String(e.tr));w.ex[1].sets.forEach(s=>s.r='6');ok(!D.stoi(w),'jeden nieudany cel to jeszcze nie „stoi”')}
ok(!D.stoi(stan({why:'lzej'}))&&!D.stoi(stan({why:'poprz'})),'lżejsze treningi się nie liczą');
ok(!zd({fakt:{kcal:2100},brak:1})&&!zd({fakt:{kcal:2100},stol:1}),'niepełny dziennik i dni ze „Stołu”: cisza');
for(const[n,prof]of[['ciąża',{sex:'K',by:1995,h:180,preg:1}],['17 lat',{sex:'M',by:2009,h:180}],['BMI 17,9',{sex:'M',by:1990,h:211}]])ok(!zd({fakt:{kcal:2100,b:100,kg:1},prof})&&/trening/.test(zd({fakt:{kcal:2100,b:100,kg:1,dni:[-14]},prof})),n+': nic o jedzeniu i wadze, treningi dalej można porównać');
ok(D.blokada({sex:'K'},55,2026)&&!D.blokada({sex:'K',h:160},55,2026)&&!D.blokada({},80,2026),'bez wzrostu: niska waga też wyłącza zdania o jedzeniu');
// symulacja: prawdziwy silnik celów, szum w sile, jedzeniu, wadze i wpisach
{const N=+process.env.N||60,osoba=require('./dlaczego-osoby')({T,U,St,D,zegar:t=>{NOW=t}}),licz=(co,ile,re)=>{let tr=0,zd=0,os=0;for(let i=1;i<=N;i++){const L=osoba(i,co,ile).wyn,h=L.filter(x=>re.test(x.t));tr+=L.length;zd+=h.length;os+=h.length>0}return{tr,proc:100*zd/tr,os:100*os/N}},f=x=>`${x.proc.toFixed(1)}% z ${x.tr} treningów, ${x.os.toFixed(0)}% osób w 8 tygodni`;
 const a=licz('nic',0,/./),b=licz('jedzenie',600,/jesz|waga/),c=licz('treningi',0,/treningami|trening/);ok(a.proc<1.5&&a.os<20,'siła staje, a nic innego się nie zmienia, zdanie prawie nigdy: '+f(a));ok(b.os>=60,'600 kcal mniej: zdanie o jedzeniu albo wadze: '+f(b));ok(c.os>=50,'połowa treningów: zdanie o treningach: '+f(c))}
// ekran: zdanie stoi pod „Cele na dziś” w podsumowaniu
const w=stan({fakt:{dni:[-14]}});{const a=JSON.parse(JSON.stringify(w));delete a.end;a.start=+t0-36e5;St.S.workouts.t0=a}const DANE=JSON.stringify({...St.S,savedAt:+t0});globalThis.Date=RD;
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});await c.clock.setFixedTime(t0);
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},DANE);const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));
await p.goto(process.env.URL0||'http://localhost:8123/');await p.waitForTimeout(400);await p.locator('#nav [data-t=trening]').tap();await p.waitForTimeout(300);await p.locator('[data-a=finish]').first().tap();await p.waitForSelector('#sheet .tr-dl').catch(()=>{});await p.waitForTimeout(300);
const k=await p.locator('#sheet .tr-dl').allTextContents(),kar=await p.locator('#sheet .card',{hasText:/^Cele/}).textContent();ok(k.length===1&&/^(Ostatnio między treningami|W ostatnich dwóch tygodniach)/.test(k[0])&&kar.endsWith(k[0]),'podsumowanie: jedno zdanie na końcu karty „Cele”');if(process.env.ZDJ)await p.screenshot({path:process.env.ZDJ+'/dlaczego.png'});
ok(!errs.length,'bez błędów na stronie '+errs.join(' | '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
