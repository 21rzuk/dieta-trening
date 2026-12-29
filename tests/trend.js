// Prawdziwa waga (core/trend.js): wygładzanie, tempo, ile się spala, i wykres w arkuszu Waga. Dane wymyślone, losowość ze stałego ziarna.
// node tests/trend.js [light|dark], serwer jak w docs/testy.md; node tests/trend.js silnik: bez przeglądarki
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const V='?v='+fs.readFileSync(__dirname+'/../sw.js','utf8').match(/const V = '([0-9.]+)'/)[1],I=f=>import('../core/'+f+V),T=await I('trend.js'),ST=await I('state.js'),{shift,today}=await I('util.js');
let z=1;const R=()=>{z=(z*1664525+1013904223)>>>0;return z/2**32};
// n dni, szansa na ważenie k, tempo w kg/tydz., szum ±0,8 kg, skok: jeden dzień z 2 kg wody
const seria=(n,k,t,skok)=>{const P=[];for(let d=0;d<n;d++){const e=(R()-.5)*1.6+(d===skok?2:0);if(R()<k)P.push({d,w:82+t*d/7+e})}return P},M=600;
const ile=(n,k,t,sk)=>{let c=0,e=0;for(let i=0;i<M;i++){const x=T.tempo(seria(n,k,t,sk?n-1-Math.floor(R()*20):-1),n-1);if(x){c++;e+=(x.k-t)**2}}return{pr:c/M*100,bl:Math.sqrt(e/(c||1))}};
for(const[k,o]of[[1,'co dzień'],[.43,'3 razy w tygodniu'],[.29,'2 razy w tygodniu']])for(const n of[28,60]){const x=ile(n,k,0);ok(x.pr<1.5,`stała waga ±0,8 kg, ${n} dni, ${o}: tempo pokazane w ${x.pr.toFixed(1)}% serii`)}
for(const[n,k,min]of[[28,1,95],[42,1,99],[42,.43,85]]){const x=ile(n,k,-.5);ok(x.pr>=min&&x.bl<.12,`spadek 0,5 kg/tydz., ${n} dni, ${k===1?'co dzień':'3 razy w tygodniu'}: widać w ${x.pr.toFixed(0)}%, błąd ${x.bl.toFixed(2)} kg`)}
{const x=ile(42,1,-.5,1);ok(x.pr>95&&x.bl<.12,`to samo z jednym dniem +2 kg wody: ${x.pr.toFixed(0)}%, błąd ${x.bl.toFixed(2)}`)}
ok(!T.tempo(seria(20,1,-1,-1),19)&&!T.tempo(seria(60,1,-1,-1).filter((p,i)=>i%9===0),59)&&!T.tempo(seria(50,1,-.5,-1),60),'20 dni, 7 ważeń albo ostatnie sprzed 11 dni: bez tempa');
{let a=0,b=0,s=0;for(let i=0;i<300;i++){const P=seria(60,1,-.5,30),G=T.gladka(P);a+=(G[59].w-82+.5*59/7)**2;b+=(P[59].w-82+.5*59/7)**2;s=Math.max(s,Math.abs(G[30].w-(82-.5*30/7)))}
 ok(Math.sqrt(a/300)<.27&&a<b*.4,`koniec linii myli się o ${Math.sqrt(a/300).toFixed(2)} kg, samo ważenie o ${Math.sqrt(b/300).toFixed(2)}`);ok(s<.75,`skok 2 kg wody rusza linię najwyżej o ${s.toFixed(2)} kg`)}
{const P=[...seria(20,1,0,-1),...seria(20,1,0,-1).map(p=>({d:p.d+100,w:p.w-6}))],G=T.gladka(P);ok(Math.abs(T.wDniu(G,60)-79)<.6&&G.every(p=>isFinite(p.w)),'trzy miesiące bez ważenia: prosta przez dziurę');ok(T.wDniu(G,500)===null&&T.gladka([]).length===0&&T.gladka([{d:1,w:80}])[0].w===80&&Math.abs(T.gladka([{d:1,w:80},{d:2,w:81}])[1].w-80.5)<.1,'jedno i dwa ważenia, dzień poza okresem')}
/* ile się spala: 45 dni, cel 2150, prawdziwe 2650 kcal */
const Y=new Date().getFullYear(),dane=(o={},zm)=>{ST.setS(ST.blank());const S=ST.S;Object.assign(S.settings,{kcal:2150,prof:{goal:'red',sex:'M',by:Y-31,h:180,act:'troche',tr:4,at:shift(today(),-60),...o}});let w=82;
  for(let i=45;i>0;i--){const k=shift(today(),-i),kc=2150+(R()-.5)*600;w+=(kc-2650)/7700;S.days[k]={id:k,weight:+(w+(R()-.5)).toFixed(1),items:[{id:'i'+i,meal:1,name:'Obiad',kcal:kc,p:150,f:60,c:200}]}}zm&&zm(S);return S};
{const E=[];let n=0;for(let i=0;i<300;i++){dane();const s=T.spala();if(s){n++;E.push(Math.abs(s-2650));if(s%50)fails++}}E.sort((a,b)=>a-b);ok(n>250&&E[Math.floor(n*.8)]<=150,`prawdziwe 2650 kcal: liczba w ${Math.round(n/3)}% serii, w 80% z nich myli się najwyżej o ${E[Math.floor(n*.8)]}`)}
z=5;dane();const wz=T.spala();ok(wz>2400&&wz<2900,'przykład: '+wz);
const nic=(o,zm,t)=>{let x=0;for(let i=0;i<12;i++){dane(o,zm);x+=T.spala()}ok(x===0,'bez liczby: '+t)};
nic({preg:1,sex:'K'},null,'ciąża');nic({by:Y-18},null,'wiek poniżej 18 lat');nic({h:215},null,'BMI poniżej 18,5');nic({h:0},S=>{for(const d of Object.values(S.days))d.weight-=12},'niska waga bez wzrostu');nic({},S=>{S.settings.kcal=0},'bez celu');nic({at:shift(today(),-20)},null,'cel zmieniony 20 dni temu');
nic({},S=>{for(let i=2;i<8;i++)S.days[shift(today(),-i)].items=[]},'sześć dni bez wpisów');nic({},S=>{for(let i=2;i<8;i++)S.days[shift(today(),-i)].stol='wesele'},'sześć dni ze „Stołu”');nic({},S=>{for(const d of Object.values(S.days))d.items[0].kcal*=.6;S.settings.kcal=1300},'dziennik z połową jedzenia');nic({},S=>{for(const d of Object.values(S.days))delete d.weight},'bez wagi');
if(arg!=='silnik'){
z=5;const stan=()=>JSON.stringify({...ST.S,savedAt:Date.now()}),b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const otworz=async s=>{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},s);
  await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.locator('[data-a=kal]').first().tap();await p.waitForTimeout(500);await p.locator('#sheet [data-a=wagaA]').tap();await p.waitForTimeout(500);return{c,p}};
dane({},S=>{for(let i=25;i>18;i--)delete S.days[shift(today(),-i)].weight});let{c,p}=await otworz(stan());
const x=await p.evaluate(()=>{const s=document.querySelector('svg.ch'),X=[...s.querySelectorAll('circle')].map(e=>+e.getAttribute('cx')),q=document.querySelector('.wykW').getBoundingClientRect();return{X,l:s.querySelectorAll('polyline').length,t:[...document.querySelectorAll('.wtr p')].map(e=>e.textContent.replace(/\u00a0/g,' ')),ok:q.right<=innerWidth}});
const R1=x.X.slice(1).map((v,i)=>v-x.X[i]),mn=Math.min(...R1),mx=Math.max(...R1);ok(x.X.length===38&&x.l===1&&Math.abs(mx/mn-8)<.6,`kropki według dat: tydzień przerwy to ${(mx/mn).toFixed(1)} raza szerszy odstęp`);
ok(x.t.length===2&&/^−\d(,\d)? kg na tydzień$/.test(x.t[0])&&/^Z wpisów: spalasz ok\. \d{4} kcal dziennie$/.test(x.t[1])&&x.ok,'pod wykresem dwie liczby: '+x.t.join(' | '));
if(process.env.ZRZUTY)await p.screenshot({path:`${process.env.ZRZUTY}/waga-${arg}.png`});await c.close();
dane({},S=>{S.settings.kcal=0;let i=0;for(const k of Object.keys(S.days).sort()){S.days[k].weight=[82,82.6,81.6,82.3][i++%4]}});({c,p}=await otworz(stan()));ok(await p.locator('svg.ch').count()===1&&await p.locator('.wtr').count()===0,'stała waga, bez celu: sam wykres, bez liczb i bez komunikatu');await c.close();
dane({},S=>{for(const k of Object.keys(S.days).sort().slice(0,-1))delete S.days[k].weight});({c,p}=await otworz(stan()));ok(await p.locator('.wykW').count()===0&&/Ostatnia waga\. Wykres po drugim ważeniu\./.test(await p.locator('.wst').textContent()),'jedno ważenie: bez wykresu, ale wiadomo, kiedy będzie');await c.close();
ok(!errs.length,'bez błędów strony '+errs.join(' | '));await b.close()}
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
