// Powrót po świętach, wpisanych i niewpisanych: woda nie zmienia celu ani „spalasz”, a kto naprawdę tyje albo spala więcej, dalej to widzi (pewne w core/cele.js).
// Na końcu cztery osoby z przerwą 4, 7, 11 i 16 dni i to, co mówi im „Tydzień”. Osoby zmyślone, kalendarz podstawiony.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/po-przerwie.js [light|dark]. Samo liczenie, bez przeglądarki: node tests/po-przerwie.js silnik
const fs=require('fs'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const VER=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+VER),C=await I('cele.js'),ST=await I('state.js'),{shift}=await I('util.js');
const pr={goal:'red',sex:'M',by:1992,h:181,act:'troche',tr:3},P=C.fromProf(pr,84,2026),pl=C.plan(P),tyg=P.w*pl.rate/100;
/* Dziennik od 1 listopada: waga wynika z kalorii. ile: dni świąt od 23 grudnia, po 800 kcal więcej, niż osoba spala (w chorobie, czyli przy wodzie poniżej zera, 500 mniej), woda: o ile kg wyżej na końcu świąt (połowa schodzi w cztery dni),
   wpis: święta wpisane, zmiana: o ile kcal więcej spala od powrotu (poniżej zera: tyje) */
const OD='2026-12-23',dz=k=>C.dayNo(k),waga=(k,ile=0)=>84+tyg/7*(dz(k)-dz(OD)-ile)+((dz(k)%3)-1)*.15,
 dziennik=(ile,woda,{wpis=0,zmiana=0,dni=140}={})=>{let m=84.9,wd=0;return[...Array(dni)].map((_,i)=>{const k=shift('2026-11-01',i),n=dz(k)-dz(OD),w=n>=0&&n<ile,je=w?pl.est+(woda<0?-500:800):pl.kcal+((i%5)-2)*40,pus=w&&!wpis;if(w)wd=woda;else wd*=.5**.25;m+=(je-pl.est-(n>=ile?zmiana:0))/7700;
  return{k,d:dz(k),kcal:pus?null:je,w:pus?null:+(m+wd+((i%3)-1)*.15).toFixed(1)}})},
 rev=(D,k)=>C.review({days:D.filter(x=>x.d<=dz(k)&&x.d>dz(k)-60),today:dz(k),since:-1e9,prof:P,target:pl.kcal,plannedRate:pl.rate}),zmienia=v=>v.kind==='propozycja',ciag=(D,od,ile=60)=>[...Array(ile)].map((_,i)=>rev(D,shift(od,i)));
ok(Math.abs(tyg)>.3,`osoba próbna: cel ${pl.kcal} kcal, plan ${tyg.toFixed(2).replace('.',',')} kg na tydzień, je dokładnie tyle`);
ok(ciag(dziennik(0,0),'2026-12-27').every(v=>v.kind==='bezzmian'&&!v.woda),'bez świąt: cel pasuje przez cały czas');
// od 14. dnia po powrocie, bo wcześniej świeża woda bywa jeszcze w środku okna; kcal „spalasz” najwyżej o 250 od prawdy
for(const wpis of[0,1])for(const[ile,woda]of[[3,1],[4,1.4],[7,1],[11,2],[16,1.5]]){const K=ciag(dziennik(ile,woda,{wpis}),shift(OD,ile)),L=K.slice(14),zle=K.findIndex((v,i)=>i>13&&zmienia(v)),sp=Math.max(...L.filter(v=>v.obs).map(v=>Math.abs(v.obs-pl.est)));
 ok(zle<0&&sp<=250&&K.every(v=>v.kind!=='zawczesnie'),`${ile} dni świąt, ${wpis?'wszystko wpisane':'nic niewpisane'}, waga wyżej o ${String(woda).replace('.',',')} kg: cel nie drga, przegląd nie znika${zle<0?'':` (dzień ${zle}: ${K[zle].from} → ${K[zle].to})`}, „spalasz” myli się najwyżej o ${Math.round(sp)} kcal`)}
{const K=ciag(dziennik(5,-1.5),shift(OD,5));ok(!K.some(zmienia),'pięć dni choroby i 1,5 kg mniej: cel też nie drga')}
// prawdziwa zmiana: w nawiasie liczba z 1.63.0, wolno najwyżej o tydzień później
for(const[n,ile,woda,o,naj]of[['tyje, bez świąt',0,0,{zmiana:-450},11],['spala więcej, bez świąt',0,0,{zmiana:450},12],['tyje po 4 dniach świąt',4,1.4,{zmiana:-450,wpis:1},28],['tyje po 11 dniach świąt',11,2,{zmiana:-450,wpis:1},29],['tyje po 4 niewpisanych dniach',4,1.4,{zmiana:-450},28]]){
 const K=ciag(dziennik(ile,woda,o),shift(OD,ile)),g=o.zmiana>0,dobrze=v=>zmienia(v)&&(v.to>v.from)===g,d=K.findIndex((v,i)=>K.slice(i,i+20).every(dobrze));ok(d>=0&&d<=naj+7,`${n}: nowy cel na stałe po ${d} dniach (${naj})`)}
{const v={kind:'bezzmian',woda:1,slopeKgWk:-.7,plannedKgWk:-.4};ok(C.powod(v,2550)===' To może być woda, więc cel 2550 kcal na razie zostaje.'&&C.powod({...v,slopeKgWk:-.4},2550)===' Cel 2550 kcal na razie zostaje.','zdanie na karcie, gdy zmiana nie jest pewna')}
{const D=dziennik(0,0,{zmiana:-450}).filter(x=>x.k>=OD),v=rev(D,shift(OD,27));ok(zmienia(v)&&v.to<v.from,'kto nie ma wpisów sprzed czterech tygodni, dostaje propozycję jak dotąd ('+v.from+' → '+v.to+')')}
{const D=dziennik(0,0).map((x,i)=>i%28<3?{...x,kcal:null,w:null}:x),K=ciag(D,'2026-12-20').map(v=>v.kind);ok(K.every(k=>k==='bezzmian'),'pusty długi weekend co miesiąc niczego nie zabiera ('+[...new Set(K)]+')')}
{const D=dziennik(0,0).map(x=>[5,6,0].includes((x.d+4)%7)?{...x,kcal:null}:x),K=ciag(D,'2027-01-02',28).map(v=>v.kind);ok(K.every(k=>k==='info'),'kto wpisuje tylko od poniedziałku do czwartku, dalej widzi, dokąd idzie waga ('+[...new Set(K)]+')')}
{const D=dziennik(0,0).map(x=>({...x,kcal:null})),v=rev(D,'2027-01-02');ok(v.kind==='info','kto nigdy nie wpisuje jedzenia, tylko się waży, dalej widzi, dokąd idzie waga ('+v.kind+')')}
if(arg!=='silnik'){let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
 const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[],ms=(k,h)=>{const[Y,M,D]=k.split('-').map(Number);return+new Date(Y,M-1,D,h,0)};
 // jak: 'wpis' (święta wpisane), 'pusto' albo 'stol' (wpisane „Stołem”, czyli na oko); ok: stuknąć „OK” na karcie i oddać dzień następnego przeglądu
 const ekran=async(ile,woda,k,jak='wpis',stuk)=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{promo:0,kcal:pl.kcal,p:pl.pm,f:pl.f,c:pl.c,band:pl.band,pr:pl.p,prof:{...pr,at:'2026-10-20'}});s.backupAt=ms(k,8);
  for(const x of dziennik(ile,woda,{wpis:jak!=='pusto'})){if(x.k>k||x.kcal==null)continue;const S3=jak==='stol'&&x.k>=OD&&x.k<shift(OD,ile);s.days[x.k]={id:x.k,items:[0,1,2,3].map(m=>({id:x.k+m,meal:m,name:'Skyr naturalny',g:300,kcal:x.kcal/4,p:30,f:5,c:40})),...(S3?{stol:'swieta'}:{weight:x.w})}}
  const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});await c.addInitScript(d=>{if(!localStorage.getItem('fit.v1')){localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',d)}},JSON.stringify({...s,savedAt:1}));
  const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(ms(k,21))});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(700);
  await p.locator('[data-a=kal]').first().tap();await p.clock.runFor(700);const kal=(await p.locator('#sheet').innerText()).replace(/\s+/g,' ');let next;
  if(stuk){await p.locator('#sheet [data-a=revWait]').tap();await p.clock.runFor(1500);next=await p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')).settings.prof.next);await c.close();return{next}}
  await p.locator('#sheet [data-a=wagaA]').tap();await p.waitForFunction(()=>document.querySelector('#sheet .chw'));const w=await p.locator('#sheet').innerText();
  await c.close();return{kal:kal.slice(0,230),cel:/Przegląd celu/i.test(kal),sp:(w.match(/spalasz ok\. \d+/)||[''])[0]}};
 /* „Tydzień” u czterech osób: [dni przerwy, pierwszy pusty dzień, wpisane w środku, jak często się waży, woda]; rano po ważeniu, potem wieczór pierwszego i drugiego dnia */
 const tydz=async([ile,od,sr,co,woda])=>{const wr=shift(od,ile),s0=(k,wiecz)=>{ST.setS(ST.blank());const s=ST.S;Object.assign(s.settings,{promo:0,kcal:pl.kcal,p:pl.pm,f:pl.f,c:pl.c,band:pl.band,pr:pl.p,prof:{...pr,at:'2026-10-20'}});s.backupAt=ms(k,8);
   for(let x='2026-11-01',i=0;x<=k;x=shift(x,1),i++){const pz=x>=od&&x<wr,je=(!pz||sr.includes(x))&&(x<k||wiecz);s.days[x]={id:x,items:je?[0,1,2,3].map(m=>({id:x+m,meal:m,name:'Skyr naturalny',g:300,kcal:pl.kcal/4,p:30,f:5,c:40})):[]};if(!pz&&(i%co===0||x>=wr))s.days[x].weight=+(waga(x,x>=wr?ile:0)+(x>=wr?woda*.5**((dz(x)-dz(wr))/4):0)).toFixed(1)}return JSON.stringify({...s,savedAt:1})};
  const jest=async(k,wiecz)=>{const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'});await c.addInitScript(d=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',d)},s0(k,wiecz));const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(e.message));
   await p.clock.install({time:new Date(ms(k,wiecz?21:8))});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(700);await p.locator('[data-a=kal]').first().tap();await p.clock.runFor(700);await p.locator('#sheet button.stat').tap();await p.waitForSelector('.tyn');const t=(await p.locator('#sheet').innerText()).replace(/\s+/g,' ');await c.close();return t};
  return Promise.all([jest(wr,0),jest(wr,1),jest(shift(wr,1),1)])};
 const cztery=async()=>{const W=[];for(const[n,o]of Object.entries({'4 dni przerwy':[4,'2026-12-23',[],1,1.4],'7 dni':[7,'2026-12-21',[],4,1],'11 dni':[11,'2026-12-22',['2026-12-30'],1,2],'16 dni':[16,'2026-12-20',[],1,1.5]})){const t=await tydz(o),B=/Brak wpisów/,Z=/Zmiana wagi/i;
   if(n==='11 dni')W.push([n,t.every(x=>!B.test(x)&&!Z.test(x))&&/Średnia jest od dwóch pełnych dni\.$/.test(t[0])&&/Dzisiejszy liczy się od jutra\.$/.test(t[1])&&/z 2 pełnych dni/.test(t[2]),t.map(x=>x.slice(0,95)).join(' | ')]);
   else if(n==='16 dni')W.push([n,t.every(x=>!Z.test(x))&&!B.test(t[2])&&/Dzisiejszy liczy się od jutra\.$/.test(t[2]),t.map(x=>x.slice(0,95)).join(' | ')]);
   else W.push([n,t.every(x=>!B.test(x)&&/Kalorie dziennie/i.test(x)),t.map(x=>x.slice(0,120)).join(' | ')])}return W};
 const zost=/To może być woda, więc cel 2550 kcal na razie zostaje\./,[a,b,d,e,g,h]=await Promise.all([ekran(0,0,'2027-01-20'),ekran(4,1.4,'2027-01-20'),ekran(4,1.4,'2027-02-05'),ekran(4,1.4,'2027-01-20','pusto'),ekran(4,1.4,'2027-01-20','stol'),ekran(4,1.4,'2027-01-20','wpis',1)]),prawda=x=>Math.abs(+(x.sp.match(/\d+/)||[0])[0]-pl.est)<=250;
 ok(a.cel&&/pasuje, zostaje bez zmian/.test(a.kal)&&prawda(a),'bez świąt: cel pasuje, a Waga ma liczbę ('+a.sp+')');
 for(const[n,x]of[['wpisane',b],['puste',e],['wpisane „Stołem”',g]])ok(zost.test(x.kal)&&!x.sp,`cztery tygodnie po świętach (${n}): cel zostaje i nie ma „spalasz” z wody (${x.kal.slice(0,190)} | ${x.sp})`);
 ok(h.next==='2027-02-03','„OK” przy niepewnej zmianie: następny przegląd za dwa tygodnie, nie za cztery ('+h.next+')');
 ok(d.cel&&prawda(d),`sześć tygodni po świętach liczba wraca (${d.sp}, naprawdę ${Math.round(pl.est)})`);
 const T4=await cztery();for(const[n,w,t]of T4)ok(w,n+': '+t);
 ok(!errs.length,'bez błędów strony '+errs.join(' | '));await br.close()}
console.log(fails?'FAILED '+fails:'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
