// Powrót po przerwie we wpisach (święta): przegląd celu i „spalasz” nie biorą wody po świętach za tłuszcz, a gdy waga po przerwie odbiega od dawnej linii, liczą od nowa 7 dni po powrocie.
// Osoby zmyślone, kalendarz podstawiony.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/po-przerwie.js [light|dark]. Samo liczenie, bez przeglądarki: node tests/po-przerwie.js silnik
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const VER=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+VER),C=await I('cele.js'),ST=await I('state.js'),{shift}=await I('util.js');
const pr={goal:'red',sex:'M',by:1992,h:181,act:'troche',tr:3},P=C.fromProf(pr,84,2026),pl=C.plan(P),tyg=P.w*pl.rate/100;
/* Dziennik od 1 listopada: je dokładnie cel, waga spada jak w planie. ile: dni przerwy od 23 grudnia, w której waga nie spada (w chorobie spada jak przedtem), woda: o ile kg wyżej po powrocie (połowa schodzi w cztery dni), tylko: wpisane dni w środku przerwy */
const OD='2026-12-23',dz=k=>C.dayNo(k),waga=(k,ile=0)=>84+tyg/7*(dz(k)-dz(OD)-ile)+((dz(k)%3)-1)*.15,
 dziennik=(ile,woda,dni=120,tylko=[])=>[...Array(dni)].map((_,i)=>{const k=shift('2026-11-01',i),n=dz(k)-dz(OD),w=n>=0&&n<ile,wpis=!w||tylko.includes(k);return{k,d:dz(k),kcal:wpis?pl.kcal+((i%5)-2)*40:null,w:w?null:+(waga(k,n>=ile&&woda>0?ile:0)+(n>=ile?woda*.5**((n-ile)/4):0)).toFixed(1)}}),
 rev=(D,k)=>C.review({days:D.filter(x=>x.d<=dz(k)&&x.d>dz(k)-47),today:dz(k),since:-1e9,prof:P,target:pl.kcal,plannedRate:pl.rate}),zmienia=v=>v.kind==='propozycja';
ok(Math.abs(tyg)>.3,`osoba próbna: cel ${pl.kcal} kcal, plan ${tyg.toFixed(2).replace('.',',')} kg na tydzień, je dokładnie tyle`);
{const B=dziennik(0,0);ok([0,1,2,3,10,20,30].every(i=>rev(B,shift('2026-12-27',i)).kind==='bezzmian'),'bez przerwy: cel pasuje przez cały czas')}
for(const[ile,woda]of[[3,1],[4,1.4],[7,1],[11,2],[16,1.5]]){const D=dziennik(ile,woda),wr=shift(OD,ile),K=[...Array(50)].map((_,i)=>rev(D,shift(wr,i))),zle=K.findIndex(zmienia),pier=K.findIndex(v=>v.kind!=='zawczesnie');
 ok(zle<0&&K.slice(0,34).every(v=>v.kind==='zawczesnie')&&pier===34&&K.slice(34).every(v=>v.kind==='bezzmian'),`${ile} dni przerwy, waga wyżej o ${String(woda).replace('.',',')} kg: cel ani razu nie drga, a przegląd wraca po ${pier} dniach${zle<0?'':` (dzień ${zle}: ${K[zle].from} → ${K[zle].to})`}`)}
{const D=dziennik(11,2,120,['2026-12-26']),v=rev(D,'2027-01-05');ok(v.kind==='zawczesnie','jeden wpisany dzień w środku przerwy nic nie zmienia ('+v.kind+')')}
{const D=dziennik(5,-1.5),K=[...Array(50)].map((_,i)=>rev(D,shift(OD,5+i)));ok(!K.some(zmienia)&&K[10].kind==='zawczesnie','pięć dni choroby i 1,5 kg mniej: cel też nie drga ('+K.map((x,i)=>x.kind+(zmienia(x)?i+':'+JSON.stringify(x).slice(0,90):'')).filter((x,i,a)=>x!==a[i-1])+')')}
{const D=dziennik(3,0),wr=shift(OD,3);ok([0,7,20,30].every(i=>rev(D,shift(wr,i)).kind==='bezzmian'),'długi weekend bez wpisów, a waga idzie jak przedtem: przegląd zostaje ('+[0,7,20,30].map(i=>rev(D,shift(wr,i)).kind)+')')}
{const D=dziennik(0,0).map((x,i)=>i%28<3?{...x,kcal:null,w:null}:x),K=[...Array(60)].map((_,i)=>rev(D,shift('2026-12-20',i)).kind);ok(K.every(k=>k==='bezzmian'),'pusty długi weekend co miesiąc niczego nie zabiera ('+[...new Set(K)]+')')}
{const D=dziennik(0,0).map(x=>[5,6,0].includes((x.d+4)%7)?{...x,kcal:null}:x),K=[...Array(28)].map((_,i)=>rev(D,shift('2027-01-02',i)).kind);ok(K.every(k=>k==='info'),'kto wpisuje tylko od poniedziałku do czwartku, dalej widzi, dokąd idzie waga ('+[...new Set(K)]+')')}
{const D=dziennik(2,0);ok([1,5,20].every(i=>rev(D,shift(OD,2+i)).kind==='bezzmian'),'dwa puste dni (weekend) to jeszcze nie przerwa')}
{const D=dziennik(0,0).map(x=>x.k==='2027-01-02'||x.k==='2027-01-01'||x.k==='2026-12-31'?{...x,kcal:null}:x);ok(rev(D,'2027-01-02').kind==='bezzmian','dzień, który jeszcze trwa, nie liczy się do przerwy: dwa puste i dzisiejszy ranek')}
{const D=dziennik(0,0).map(x=>({...x,kcal:null})),v=rev(D,'2027-01-02');ok(v.kind==='info','kto nigdy nie wpisuje jedzenia, tylko się waży, dalej widzi, dokąd idzie waga ('+v.kind+')')}
if(arg!=='silnik'){let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
 const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],ms=(k,h)=>{const[Y,M,D]=k.split('-').map(Number);return+new Date(Y,M-1,D,h,0)};
 // stół: święta wpisane „Stołem”, czyli na oko; wynik jak po przerwie
 const ekran=async(ile,woda,k,stol)=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{promo:0,kcal:pl.kcal,p:pl.pm,f:pl.f,c:pl.c,band:pl.band,pr:pl.p,prof:{...pr,at:'2026-10-20'}});s.backupAt=ms(k,8);
  for(const x of dziennik(stol?0:ile,woda)){if(x.k>k||x.kcal==null)continue;const S3=stol&&x.k>=OD&&x.k<shift(OD,ile);s.days[x.k]={id:x.k,items:[0,1,2,3].map(m=>({id:x.k+m,meal:m,name:'Skyr naturalny',g:300,kcal:x.kcal/4,p:30,f:5,c:40})),...(S3?{stol:'swieta'}:{weight:+(x.w+(stol&&x.k>=shift(OD,ile)?woda*.5**((x.d-dz(shift(OD,ile)))/4):0)).toFixed(1)})}}
  const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});await c.addInitScript(d=>{if(!localStorage.getItem('fit.v1')){localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',d)}},JSON.stringify({...s,savedAt:1}));
  const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ms(k,21))});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(700);
  const z=await p.$$eval('.dk .plb button',L=>L.map(e=>e.dataset.k).join());await p.locator('[data-a=kal]').first().tap();await p.clock.runFor(700);const kal=await p.locator('#sheet').innerText();await p.locator('#sheet [data-a=wagaA]').tap();
  await p.waitForFunction(()=>document.querySelector('#sheet .chw'));const w=await p.locator('#sheet').innerText();await c.close();return{z,cel:/Przegląd celu/i.test(kal),kal:kal.replace(/\s+/g,' ').slice(0,200),sp:(w.match(/spalasz ok\. \d+/)||[''])[0]}};
 const[a,b,d,e]=await Promise.all([ekran(0,0,'2027-01-20'),ekran(4,1.4,'2027-01-20'),ekran(4,1.4,'2027-02-05'),ekran(3,1.4,'2027-01-20',1)]);
 ok(a.cel&&/spalasz/.test(a.sp),'bez przerwy: Kalendarz ma przegląd celu, a Waga liczbę ('+a.sp+')');
 ok(!b.cel&&!b.sp&&!b.z.includes('cel'),'cztery tygodnie po powrocie: bez przeglądu, bez „spalasz” i bez zakładki „Cel” ('+(b.kal+' | '+b.sp+' | '+b.z)+')');
 ok(d.cel&&/spalasz/.test(d.sp)&&Math.abs(+d.sp.match(/\d+/)[0]-pl.est)<=150,`sześć tygodni po powrocie obie rzeczy wracają (${d.sp}, naprawdę ${Math.round(pl.est)})`);
 ok(!e.cel&&!e.sp,'trzy dni świąt wpisane „Stołem” liczą się jak przerwa ('+e.sp+')');ok(!errs.length,'bez błędów strony '+errs.join(' | '));await br.close()}
console.log(fails?'FAILED '+fails:'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
