// „Podaj” (core/podaj.js, core/qr.js): plan i posiłek z telefonu na telefon. Dwie przeglądarki: aparat drugiej widzi zrzut ekranu pierwszej,
// trochę przekrzywiony, rozmyty i drżący, a kod czyta prawdziwy czytnik aplikacji. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/podaj.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),stuk=require('./stuk'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const VER=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],V='?v='+VER,I=f=>import('../core/'+f+V);
const {Zly,jestPodaj,rozbierz,slad,spakuj}=await I('podaj.js'),{qr}=await I('qr.js'),{ALT,EXLIB,PACKS}=await I('trening.js'),{today,shift}=await I('util.js');
const SUMA=t=>require('crypto').createHash('sha1').update(t).digest('hex').slice(0,12),NUMERY='0c0f0a0c15c2';
const J=JSON.stringify,zle=async t=>{try{await rozbierz(t);return'przeszło'}catch(e){return e instanceof Zly?e.message:'INNY BŁĄD '+e.message}};
/* ---------- pakowanie ---------- */
const plan=p=>({t:'plan',dni:p.days.map(d=>({name:d.name,...(d.d!=null?{d:d.d}:{}),ex:d.ex.map(e=>({name:e[0],sets:e[1],reps:e[2]}))}))});
let cale=1,naj=0;for(const p of PACKS){const o=plan(p),s=await spakuj(o),q=qr(s.qr);naj=Math.max(naj,q.v);if(J(await rozbierz(s.link))!==J(o)||J(await rozbierz(s.qr.join('')))!==J(o))cale=0}
ok(cale,'każdy gotowy plan wraca taki sam z kodu i z linku');ok(naj<=14,'kod największego gotowego planu: wersja '+naj+' (do 14 czyta się go z ekranu bez celowania)');
const {CW}=await I('cwiczenia.js'),brak=[...EXLIB,...PACKS.flatMap(p=>p.days.flatMap(d=>d.ex.map(e=>e[0]))),...ALT.flatMap(x=>x[1]),...Object.values((await I('cwiczenia-en.js')).POZA)].filter(n=>!CW.includes(n));
ok(!brak.length&&new Set(CW.map(n=>n.toLowerCase())).size===CW.length,'katalog ćwiczeń ma wszystkie z podpowiedzi, gotowych planów i zamian, bez powtórzeń'+(brak.length?': brak '+brak:''));
// numery są w kodach u ludzi: te miejsca nie mogą się nigdy zmienić (99 ćwiczeń z 22 grudnia 2026)
ok(CW.length>=99&&SUMA(CW.slice(0,99).join('|'))===NUMERY,'numery ćwiczeń bez zmian od pierwszego wydania');
const jedz={t:'jedz',m:1,it:[{name:'Makaron „świderki”, suchy',g:120,kcal:420,p:15,f:2,c:84},{name:'Sos <b>x</b>',g:0,kcal:90,p:1,f:8,c:3}]},lj=await spakuj(jedz);ok(J(await rozbierz(lj.link))===J(jedz),'posiłek wraca taki sam, z polskimi znakami');
ok(jestPodaj(lj.link)&&!jestPodaj('https://example.com/#x')&&!jestPodaj('5900512300108')&&slad(lj.link)!==slad(lj.link+'A'),'rozpoznawanie linku, ślad');
/* ---------- obce i zepsute dane ---------- */
ok(/ucięty/.test(await zle(lj.link.slice(0,-6)))&&/ucięty/.test(await zle(lj.qr.join('').slice(0,-4))),'ucięty link mówi, że jest ucięty');
ok(J(await rozbierz('Zobacz: '+lj.link+'.'))===J(jedz)&&J(await rozbierz('('+lj.link+')'))===J(jedz),'link z tekstem dookoła i kropką na końcu działa');
ok(/nowszej wersji/.test(await zle(lj.link.replace('#p=1','#p=2'))),'kod z nowszej wersji prosi o aktualizację');
const b64=async a=>{const b=new TextEncoder().encode(J(a));let x=1,y=0;for(const c of[0,...b]){x=(x+c)%251;y=(y+x)%251}return'https://a/#p=1'+Buffer.from([0,x,y,...b]).toString('base64url')+'z'};
ok(/nowszej wersji/.test(await zle(await b64([0,['A',-1,[9999,3,'10']]]))),'nieznany numer ćwiczenia prosi o aktualizację');
const g=await rozbierz(await b64([1,77,['A'.repeat(500),120,420,15,2,84],['B',-5,1,1,1,1],['C',1,1e9,1,1,1],['D',1,'1',1,1,1],[],null,7,['\u202Eabc\n\u0000d',1,1,1,1,1]]));
ok(g.m===0&&g.it.length===2&&g.it[0].name.length===90&&g.it[1].name==='abc d','za długie teksty są przycięte, liczby spoza granic i ukryte znaki odpadają');
const pl=await rozbierz(await b64([0,['A',9,['X',99,'10'],['Y',3,'<img src=x>'],['Z',3,'8-12']]]));ok(J(pl.dni)===J([{name:'A',ex:[{name:'Y',sets:3,reps:'10'},{name:'Z',sets:3,reps:'8-12'}]}]),'dzień, serie i powtórzenia spoza granic nie wchodzą');
for(const a of[null,5,{},[],[0],[1],[9],[0,[]],[1,1]])if(!/nie da się/.test(await zle(await b64(a)))){ok(0,'puste albo dziwne dane: '+J(a));break}
let inne=0,cic=0;for(let i=0;i<4000;i++){const l=[lj.link,lj.qr.join('')][i%2],a=[...l],od=l.indexOf('=')+2;for(let k=0;k<1+i%4;k++)a[od+Math.floor(Math.random()*(a.length-od-1))]='ABCDEFGHIJ0123456789-abc'[Math.floor(Math.random()*24)];const r=await zle(a.join(''));if(r.startsWith('INNY'))inne++;if(r==='przeszło'&&J(await rozbierz(a.join('')))!==J(await rozbierz(l)))cic++}
ok(!inne&&cic<4,`4000 zepsutych kodów: żaden nie wywraca aplikacji, z inną treścią przeszło ${cic}`);
{const {deflateRawSync}=require('zlib'),b=deflateRawSync(Buffer.alloc(3e7,32)).subarray(0,12000);let x=1,y=0;for(const c of[1,...b]){x=(x+c)%251;y=(y+x)%251}const t=Date.now(),m=await zle('https://a/#p=1'+Buffer.from([1,x,y,...b]).toString('base64url')+'z');ok(/Za dużo|nie da się/.test(m)&&Date.now()-t<1500,'rozdęty kod zatrzymuje się na 60 KB: '+m)}

/* ---------- przeglądarka ---------- */
const br=await chromium.launch(),bledy=[];
const W=(id,n,name,ex)=>({id,u:1,name,date:shift(today(),n),start:Date.now()+n*864e5-7e6,end:Date.now()+n*864e5-3e6,ex:ex.map(([name,w,r])=>({name,sets:[1,2,3].map(()=>({w:String(w),r:String(r),done:true}))}))});
const st=o=>J({settings:{kcal:2600,p:170,f:80,c:300,promo:0,u:1},days:{},foods:{},favs:{},routines:{},workouts:{},bought:{},par:{},savedAt:Date.now(),backupAt:Date.now(),...o});
const R=(id,name,d,ex)=>({id,u:1,o:d,name,d,ex:ex.map(([name,sets,reps])=>({name,sets,reps}))});
const A=st({settings:{kcal:2600,p:170,f:80,c:300,promo:0,u:1},routines:{r1:R('r1','Push',1,[['Wyciskanie sztangi na ławce',4,'6-8'],['Moje <i>dziwne</i> ćwiczenie',3,'12']]),r2:R('r2','Pull',3,[['Podciąganie na drążku',4,'6-10']])},
  days:{[today()]:{id:today(),u:1,items:[{id:'a1',meal:1,name:'Makaron suchy',g:120,kcal:420,p:15,f:2,c:84},{id:'a2',meal:1,name:'Pesto <b>zielone</b>',g:30,kcal:140,p:2,f:14,c:2}]}},workouts:{w2:W('w2',0,'Push',[['Wyciskanie sztangi na ławce',85,8]])}});
const B=st({routines:{x:R('x','Bieganie',1,[['Plank',3,'60']]),y:R('y','Push',null,[['Pompki na poręczach',3,'10']])},workouts:{k1:W('k1',-4,'Góra',[['Wyciskanie sztangi na ławce',70,8]]),k2:W('k2',0,'Góra',[['Wyciskanie sztangi na ławce',72.5,8]])}});
async function tel(stan,url='',o={}){const c=await br.newContext({viewport:{width:390,height:844},deviceScaleFactor:3,isMobile:true,hasTouch:true,colorScheme:arg,serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>/^about/.test(p.url())||bledy.push(e.message));
  await p.addInitScript(([s,v,o])=>{if(!localStorage.getItem('fit.v1')&&s){localStorage.setItem('fit.v1',s);localStorage.setItem('fit.ver',v);localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nw',v)}
    if(o.ios)Object.defineProperty(navigator,'standalone',{value:o.ios===2});navigator.share=async x=>{window.linkP=x.url};window.kadr=null;
    if(!navigator.mediaDevices)Object.defineProperty(navigator,'mediaDevices',{value:{}});navigator.mediaDevices.getUserMedia=async()=>{const c=document.createElement('canvas');c.width=1280;c.height=720;const x=c.getContext('2d');let im=null,t=0;
      setInterval(async()=>{t++;x.fillStyle='#5b5650';x.fillRect(0,0,1280,720);const k=window.kadr;if(!k)return;if(!im||im.s!==k){const i=new Image;i.s=k;i.src=k;await i.decode();im=i}x.save();x.translate(640+Math.sin(t/3)*8,360+Math.cos(t/4)*6);x.rotate(.09+Math.sin(t/7)*.02);x.filter='blur(0.8px)';const h=1150,w=h*im.width/im.height;x.drawImage(im,-w/2,-h/2+120,w,h);x.restore()},60);return c.captureStream(20)}},[stan,VER,o]);
  await p.goto(U+url);await p.waitForTimeout(500);p.tap2=stuk(p);p.S=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')));p.txt=s=>p.locator(s).first().innerText();return p}
const patrz=async(na,kto)=>kto.evaluate(u=>{window.kadr=u},'data:image/png;base64,'+(await na.screenshot()).toString('base64')),dalej=p=>p.evaluate(()=>{window.kadr=null});
const a=await tel(A),b=await tel(B);
/* plan */
await a.tap2('nav button:nth-child(2)');await a.tap2('.pls [data-a=editR]');await a.locator('#es0').fill('5');await a.tap2('#sheet [data-a=podaj]');ok(/zapisz zmiany/.test(await a.txt('#toast'))&&await a.locator('#rn').count()===1,'plan z niezapisaną zmianą: najpierw zapis');await a.locator('#es0').fill('4');await a.tap2('#sheet [data-a=podaj]');await a.waitForSelector('#podb:enabled');await b.tap2('nav button:nth-child(2)');await b.tap2('[data-a=trPlus]');await b.tap2('[data-a=podSkan]');await patrz(a,b);
await b.waitForSelector('[data-a=podBierz]',{timeout:12000});await dalej(b);const t1=await b.txt('#sheet');ok(/DOSTAJESZ PLAN/i.test(t1)&&/Moje <i>dziwne<\/i> ćwiczenie 3 × 12/.test(t1),'plan: kod z ekranu drugiego telefonu, obcy tekst nie staje się kodem strony');
await b.tap2('[data-a=podBierz]');let s=await b.S();const rr=Object.values(s.routines);ok(rr.length===4&&rr.some(x=>x.name==='Push 2'&&x.d==null)&&rr.some(x=>x.name==='Pull'&&x.d===3),'plan: własny Push zostaje, podany to „Push 2”, a zajęty poniedziałek zostaje przy starym planie');
await b.tap2('#toast button');ok(Object.keys((await b.S()).routines).length===2,'plan: „Cofnij” usuwa tylko podane');
await a.tap2('[data-a=podDz]');await a.waitForTimeout(250);await a.tap2('[data-a=podLink]');const l1=await a.evaluate(()=>window.linkP),o1=await rozbierz(l1);ok(o1.dni.length===1&&o1.dni[0].name==='Pull','plan: odznaczony trening nie idzie dalej');await a.tap2('[data-a=podDz][data-id=r2]');await a.waitForTimeout(150);ok(await a.locator('[data-a=podDz][aria-pressed=true]').count()===1,'plan: ostatniego treningu nie da się odznaczyć');await a.tap2('[data-a=close]');
/* posiłek, przez zwykły skaner z „+ Dodaj” */
await a.tap2('nav button:nth-child(1)');ok(!await a.locator('#v [data-a^=poda]').count(),'na Diecie i Treningu nie ma nowych znaczków');await a.tap2('[data-a=add]');await a.tap2('#sheet [data-a=skan]');ok(await a.locator('#sheet [data-a=podajJ]').count()===1,'„Skanuj”: podać można tylko posiłek, w którym coś jest');await a.tap2('#sheet [data-a=podajJ]');await a.waitForSelector('#podb:enabled');await b.tap2('nav button:nth-child(1)');await b.tap2('[data-a=add]');await b.tap2('#sheet [data-a=skan]');await patrz(a,b);
await b.waitForSelector('#pod',{timeout:12000});await dalej(b);for(let i=0;i<3;i++)await b.tap2('[data-a=nstep][data-n="-1"]');ok(/392 kcal/i.test(await b.txt('#podk'))&&/84 g/.test(await b.txt('#podi2'))&&/Pesto <b>zielone<\/b>/.test(await b.txt('#podi2')),'posiłek: 70% porcji liczy gramy i kalorie na bieżąco');
await b.tap2('[data-a=podPos][data-m="2"]');await b.tap2('[data-a=podBierz]');s=await b.S();let it=s.days[today()].items;ok(it.length===2&&it.every(i=>i.meal===2)&&it[0].g===84&&Math.abs(it[0].kcal-294)<.01,'posiłek: wchodzi do wybranego posiłku, w swojej porcji');
await b.tap2('#toast button');ok(!(await b.S()).days[today()].items.length,'posiłek: „Cofnij” zdejmuje całość');
await a.tap2('[data-a=close]');
/* link */
const h=l1.slice(l1.indexOf('#')),n=await tel('',h);ok(/CZEŚĆ! TU SZLIF/i.test(await n.txt('#sheet'))&&/porad/i.test(await n.txt('#sheet .wz')),'link bez Szlifu: od razu widać podany plan i zastrzeżenie');await n.tap2('[data-a=podBierz]');ok(Object.keys((await n.S()).routines).length===1&&await n.evaluate(()=>!location.hash&&!!localStorage.getItem('fit.zdr')),'link: plan dodany, adres czysty');await n.reload();await n.waitForTimeout(400);ok(!await n.locator('#shade.on').count(),'link: po ponownym otwarciu nic już nie pyta');
const m=await tel('',h);await m.tap2('[data-a=podNie]');ok(/Zaczynamy/i.test(await m.txt('#sheet')),'link: „Nie teraz” prowadzi do zwykłego powitania');
const i1=await tel('',h,{ios:1});ok(await i1.locator('[data-a=podKopia]').count()===1&&!await i1.locator('link[rel=manifest]').count(),'Safari na iPhonie: jest droga dla tych, którzy mają ikonę, a manifest nie nadpisze adresu z planem');await i1.tap2('[data-a=podBierz]');ok(await i1.evaluate(()=>location.hash.startsWith('#p=')),'Safari na iPhonie: adres zostaje, żeby ikona go zapamiętała');
const i2=await tel('',h,{ios:2});await i2.tap2('[data-a=podBierz]');await i2.goto('about:blank');await i2.goto(U+h);await i2.waitForTimeout(500);ok(!await i2.locator('#shade.on').count(),'ikona z planem w adresie pyta tylko raz');
const u=await tel(B,h.slice(0,-9));ok(/ucięty/.test(await u.txt('#toast'))&&!await u.locator('#shade.on').count(),'ucięty link: komunikat, reszta działa');
const w=await tel(B);await w.tap2('[data-a=add]');await w.tap2('#sheet [data-a=skan]');await w.locator('#code').fill(l1);await w.tap2('[data-a=codeGo]');await w.waitForTimeout(200);ok(/PLAN/i.test(await w.txt('#sheet h1')),'link wklejony w pole na cyfry też działa');
await w.goto('about:blank');
/* pusty dzień, wąski ekran i angielska wersja */
const z=await tel(st({}));await z.setViewportSize({width:320,height:640});await z.tap2('[data-a=add]');await z.tap2('#sheet [data-a=skan]');ok(!await z.locator('#sheet [data-a=podajJ]').count()&&await z.evaluate(()=>document.querySelector('#sheet').scrollWidth<=innerWidth),'pusty dzień: „Skanuj” bez pustych propozycji, 320 px bez przewijania w bok');
const e=await tel(A,'en/');await e.tap2('nav button:nth-child(2)');await e.tap2('.pls [data-a=editR]');await e.tap2('#sheet [data-a=podaj]');await e.waitForSelector('#podb:enabled');ok(/SHARE PLAN/i.test(await e.txt('#sheet h1'))&&!/[ąćęłńóśźż]/i.test((await e.txt('#sheet')).replace(/Moje.*/,'')),'po angielsku: arkusz bez polskich słów');
await e.tap2('[data-a=podLink]');const le=await e.evaluate(()=>window.linkP),oe=await rozbierz(le);ok(le.includes('/dieta-trening/en/#p=')&&oe.dni[0].ex[0].name==='Wyciskanie sztangi na ławce','angielski link prowadzi do en/, a znane ćwiczenia wracają u mnie po polsku');
const he=le.slice(le.indexOf('#')),en2=await tel('',he.replace(/^/,'en/'));ok(/WELCOME|SZLIF/i.test(await en2.txt('#sheet'))&&/Barbell bench press/.test(await en2.txt('#sheet')),'angielski link bez Szlifu: plan po angielsku');
const pp=await tel(B,'en/'+he);await pp.waitForTimeout(600);ok(!/\/en\//.test(pp.url())&&/Wyciskanie sztangi/.test(await pp.txt('#sheet')),'angielski link w telefonie z polskim Szlifem: zostaje polski, plan też');
await pp.evaluate(()=>localStorage.setItem('fit.lang','en'));await pp.goto('about:blank');await pp.goto(U+h);await pp.waitForTimeout(900);ok(/\/en\//.test(pp.url())&&/Pull-up/.test(await pp.txt('#sheet')),'polski link w angielskim Szlifie: przejście do en/ nie gubi planu');
/* brak przewijania w bok i czytnik na pustym ekranie */
for(const p of[a,b])ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#sheet').scrollWidth<=innerWidth),'nic nie wystaje w bok');
ok(!bledy.length,'bez błędów strony'+(bledy.length?': '+bledy.join(' | '):''));
await br.close();console.log(fails?fails+' BŁĘDÓW':'wszystko ok');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
