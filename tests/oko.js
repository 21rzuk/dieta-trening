// Rozpoznawanie dań ze zdjęcia: rdzeń (core/oko.js) na prawdziwych opisach z vendor/oko i cała droga w aplikacji z podstawionym modelem.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/oko.js [light|dark]
// Celność na prawdziwych zdjęciach mierzy się osobno, bo zdjęć testowych nie wolno trzymać w repozytorium.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m,x)=>{console.log((c?'ok   ':'FAIL ')+m+(c||x===undefined?'':': '+JSON.stringify(x)));if(!c)fails++};
(async()=>{
const {wybierz,zapisz,naTekst,zTekstu,DL}=await import(R+'/core/oko.js'),{DANIA}=await import(R+'/core/oko-dania.js'),{BASE}=await import(R+'/core/foods.js');
const b=fs.readFileSync(R+'/vendor/oko/dania.bin'),W=new Int8Array(b.buffer,b.byteOffset,b.length),op=n=>{const i=DANIA.indexOf(n);return Float32Array.from(W.subarray(i*DL,(i+1)*DL))},jeden=v=>{const d=Math.hypot(...v);return v.map(x=>x/d)},mix=(a,c,k)=>{const A=jeden(op(a)),C=jeden(op(c));return A.map((x,i)=>x*(1-k)+C[i]*k)};
ok(W.length===DANIA.length*DL,'tyle wektorów, ile nazw',[W.length/DL,DANIA.length]);
const B=new Set(BASE.map(f=>f.name));ok(DANIA.every(n=>n[0]==='-'||B.has(n)),'każde danie jest w bazie, więc ma kalorie',DANIA.filter(n=>n[0]!=='-'&&!B.has(n)));
ok(new Set(DANIA.filter(n=>n[0]!=='-')).size===DANIA.filter(n=>n[0]!=='-').length,'nazwy się nie powtarzają');
ok(wybierz(op('Bigos'),W,DANIA).L[0]==='Bigos'&&wybierz(op('Bigos'),W,DANIA).nic===null,'opis bigosu to bigos');
ok(wybierz(op('-paragon'),W,DANIA).nic==='paragon','paragon to nie danie');
const v=mix('Gulasz wieprzowy','Leczo',.49);ok(wybierz(v,W,DANIA).L[0]==='Gulasz wieprzowy','przy prawie remisie wygrywa bliższe');
ok(wybierz(v,W,DANIA,{jadl:n=>n==='Leczo'}).L[0]==='Leczo','przy prawie remisie wygrywa to, co już było w dzienniku');
const z=zapisz([],v,'Zupa babci');ok(wybierz(v,W,DANIA,{znane:z}).L[0]==='Zupa babci','wskazany własny produkt wraca na górę przy takim samym zdjęciu');
ok(wybierz(op('Sernik'),W,DANIA,{znane:z}).L[0]==='Sernik','a przy innym zdjęciu nie przeszkadza');
{ // Ten sam stół: zdjęcia mają wspólne tło (podobieństwo ok. 0,78, jak na 30 prawdziwych talerzach z jednego stołu), a zapamiętane dania nie mogą wypchnąć nowego z piątki.
let r=5;const szum=()=>jeden(Float32Array.from({length:DL},()=>{r=(r*1103515245+12345)%2147483648;return r/2147483648-.5})),T=DANIA.filter(n=>n[0]!=='-'),stol=szum(),jak=Object.fromEntries(T.map(n=>[n,szum()])),foto=(n,z=.18,st=stol)=>{const o=jeden(op(n)),s=szum();return o.map((x,i)=>x*.2+st[i]*.87+jak[n][i]*.45+s[i]*z)};
const w5=(n,k)=>wybierz(foto(n),W,DANIA,{znane:k}).L.slice(0,5).includes(n),stare=T.slice(0,20),nowe=T.slice(20).filter(n=>w5(n,[])),P=stare.reduce((P,n)=>zapisz(P,foto(n),n),[]),ile=nowe.filter(n=>w5(n,P)).length;
ok(nowe.length>50&&ile>nowe.length*.9,'dwadzieścia dań zapamiętanych przy tym samym stole nie wypycha nowych z piątki',[ile,nowe.length]);
ok(stare.every(n=>wybierz(foto(n),W,DANIA,{znane:P}).L[0]===n),'a każde z nich przy drugim zdjęciu jest pierwsze',stare.filter(n=>wybierz(foto(n),W,DANIA,{znane:P}).L[0]!==n));
const p1=(n,k)=>wybierz(foto(n),W,DANIA,{znane:k}).L[0]===n,pie=nowe.filter(n=>p1(n,[])),po2=pie.filter((n,i)=>p1(n,[T[i%20],T[(i+7)%20]].reduce((P,x)=>zapisz(P,foto(x),x),[]))).length;ok(pie.length>30&&po2>pie.length*.7,'dwa zapamiętane dania z tego samego stołu nie stoją na górze przy każdym nowym zdjęciu',[po2,pie.length]);
const M=T.slice(-60).reduce((M,n)=>zapisz(M,foto(n,.18,szum()),n),P),n2=nowe.filter(n=>!T.slice(-60).includes(n)),i2=n2.filter(n=>w5(n,M)).length;ok(M.length===80&&n2.length>20&&i2>n2.length*.9,'także wtedy, gdy w pamięci jest jeszcze 60 dań spoza domu',[i2,n2.length])}
{ // zdjęcia z różnych miejsc: podobne w 0,7 wygrywa, a cztery podobne w 0,6 mu w tym nie przeszkadzają
let r=9;const q=jeden(op('Sernik')),bok=()=>{const s=Float32Array.from({length:DL},()=>{r=(r*1103515245+12345)%2147483648;return r/2147483648-.5}),d=s.reduce((a,x,i)=>a+x*q[i],0);return jeden(s.map((x,i)=>x-d*q[i]))},pod=a=>{const s=bok();return q.map((x,i)=>x*a+s[i]*Math.sqrt(1-a*a))};
const P=[.6,.6,.6,.6,.7].reduce((P,a,i)=>zapisz(P,pod(a),'Danie '+i),[]);ok(wybierz(q,W,DANIA,{znane:P}).L[0]==='Danie 4','przy zdjęciach z różnych miejsc wskazane danie wraca na górę',wybierz(q,W,DANIA,{znane:P}).L.slice(0,3))}
const t=zTekstu(naTekst(z));ok(t.length===1&&t[0].n==='Zupa babci'&&t[0].v.every((x,i)=>x===z[0].v[i]),'zapis i odczyt nic nie gubi');
ok(zapisz(z,v,'Zupa babci').length===1,'to samo zdjęcie nie zajmuje miejsca drugi raz');let d=[];for(let i=0;i<130;i++)d=zapisz(d,op(DANIA[i]),'x'+i);ok(d.length===120&&d[119].n==='x129','najwyżej 120 zdjęć, najstarsze wypadają');
ok(zTekstu('śmieci').length===0&&zTekstu(null).length===0,'zepsuty zapis to pusta pamięć');
const br=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
let tryb='Bigos';await p.exposeFunction('tryb',()=>tryb);
await p.route(/platform\/oko\.js/,r=>r.fulfill({contentType:'text/javascript',body:`import {DANIA} from '/core/oko-dania.js';const W=fetch('/vendor/oko/dania.bin').then(r=>r.arrayBuffer()).then(b=>new Int8Array(b));
export const wPamieci=async()=>true,przygotuj=async()=>{},zwolnij=()=>{},opisy=async()=>({W:await W,nazwy:DANIA});export async function wektor(){const t=await tryb();if(t==='blad')throw new Error('x');const i=DANIA.indexOf(t);return Float32Array.from((await W).subarray(i*512,(i+1)*512))}`}));
await p.addInitScript(()=>{localStorage['fit.zdr']='1';localStorage['fit.nowe']='999'});await p.goto(U);await p.waitForSelector('[data-a=okoS]');
const foto=async n=>{tryb=n;const w=p.waitForEvent('filechooser',{timeout:6000});await p.locator('[data-a=okoS]').tap();await(await w).setFiles(R+'/icons/icon-192.png');await p.waitForFunction(()=>document.querySelector('#oks')&&!document.querySelector('#oks .spin'));await p.waitForTimeout(250)};
const zam=async()=>{await p.locator('#sheet .top [data-a=close]').tap();await p.waitForTimeout(900)},wiersze=()=>p.locator('#fl .qx').allInnerTexts();
await foto('Bigos');let L=await wiersze();ok(L.length===5&&/^Bigos/.test(L[0]),'zdjęcie: pięć propozycji, bigos pierwszy',L);
await p.locator('#fl .qadd').first().tap();await p.waitForTimeout(500);ok(/Dodano: Bigos/.test(await p.locator('#toast').innerText()),'jedno stuknięcie wpisuje');ok(await p.locator('#sheet').isVisible(),'arkusz zostaje na drugą rzecz z talerza');
ok(await p.evaluate(()=>JSON.parse(localStorage['fit.oko']).map(x=>x[0]).join())==='Bigos','wskazane danie zostaje w pamięci bez zdjęcia');
{const n=()=>p.evaluate(()=>JSON.parse(localStorage['fit.oko']).map(x=>x[0]).join());await p.waitForTimeout(600);await p.locator('#fl .qadd').first().tap();await p.waitForTimeout(500);const po=await n();await p.waitForTimeout(500);await p.locator('#toast button').first().tap();await p.waitForTimeout(400);ok(po!=='Bigos'&&await n()==='Bigos','„Cofnij” zdejmuje też pomyłkę z pamięci zdjęć',[po,await n()])}
await p.fill('#q','jabłko');await p.waitForTimeout(400);ok((await wiersze()).some(x=>/^Jabłko/.test(x)),'pole nad listą szuka jak zwykle');await zam();
await foto('-paragon');ok(/paragon/.test(await p.locator('#oks').innerText())&&!(await wiersze()).length,'paragon: podpowiedź zamiast zgadywania');await zam();
await foto('blad');ok(/Nie udało się/.test(await p.locator('#oks').innerText()),'gdy model zawiedzie, zostaje wpisywanie');ok(await p.locator('#q').isVisible(),'  i pole do wpisania');await zam();
await p.evaluate(()=>document.querySelector('.dk [data-a=add]').click());await p.waitForTimeout(400);ok(!(await p.locator('#okz').count())&&/Jabłko|Bigos/.test((await wiersze()).join())===true,'zwykłe „Dodaj” po zdjęciu wygląda jak zawsze',await wiersze());
await p.evaluate(()=>document.querySelector('#fl .qadd').click());await p.waitForTimeout(300);ok(await p.evaluate(()=>JSON.parse(localStorage['fit.oko']).length)===1,'wpis bez zdjęcia niczego nie dopisuje do pamięci zdjęć');
{ // prawdziwy model: po odpowiedzi i po aparacie zamkniętym bez zdjęcia oddaje pamięć (wątek znika), a następne zdjęcie działa
await p.unroute(/platform\/oko\.js/);await p.reload();await p.waitForTimeout(1500);const ile=()=>p.workers().filter(w=>/paragon-watek/.test(w.url())).length,czeka=async n=>{for(let i=0;i<40&&ile()!==n;i++)await p.waitForTimeout(100);return ile()===n};
for(const raz of['pierwszym','drugim']){await foto('');ok(!/Nie udało/.test(await p.locator('#oks').innerText()),'prawdziwy model odpowiada przy '+raz+' zdjęciu',await p.locator('#oks').innerText());ok(await czeka(0),'  i oddaje pamięć');await zam()}
const w=p.waitForEvent('filechooser');await p.locator('[data-a=okoS]').tap();await w;ok(await czeka(1),'model wczytuje się już w czasie celowania');await p.evaluate(()=>document.querySelector('#okf').dispatchEvent(new Event('cancel')));ok(await czeka(0),'aparat zamknięty bez zdjęcia też oddaje pamięć')}
ok(!errs.length,'bez błędów na stronie',errs);await br.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})()
