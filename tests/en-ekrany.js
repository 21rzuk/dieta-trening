// Test angielskiej wersji w przeglądarce: otwiera wszystkie ekrany i arkusze (przyciski do dwóch poziomów w głąb) i szuka polskich słów
// oraz przecinków dziesiętnych; potem zmiana języka tam i z powrotem na tych samych danych i praca bez internetu. Dane wymyślone.
// 1) node tools/en.js  2) w głównym folderze: npx http-server -p 8123 -c-1   3) node tests/en-ekrany.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const fs=require('fs'),path=require('path'),CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
const URL0=process.env.ADRES||'http://localhost:8123/',Dn=JSON.parse(fs.readFileSync(path.join(__dirname,'../i18n/en.json'),'utf8'));
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},ts=(n,h)=>{const d=new Date();d.setDate(d.getDate()+n);d.setHours(h,0,0,0);return+d};
// polskie słowa: z kluczy słownika, bez tych, które występują też w angielskich tekstach
const W=s=>(s.toLowerCase().match(/[a-ząćęłńóśźż]{3,}/g)||[]),en=new Set([...Object.values(Dn.teksty),...Object.values(Dn.produkty),...Dn.bez].flatMap(W));
const PLW=[...new Set([...Object.keys(Dn.teksty),...Object.keys(Dn.produkty),...Object.keys(Dn.porcje)].flatMap(W))].filter(w=>!en.has(w)&&w!=='rib');
// dane zapisane w polskiej wersji
const it=(id,meal,name,g,k,p,f,c)=>({id,meal,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100}),days={};
for(let i=1;i<25;i++)days[D(-i)]={id:D(-i),...(i%2?{weight:Math.round(830-i)/10}:{}),items:[it('a'+i,0,'Jajko',56,143,12.5,9.7,.7),it('b'+i,0,'Jajko',56,143,12.5,9.7,.7),it('c'+i,0,'Chleb żytni',80,230,6,1.5,46),it('d'+i,1,'Pierś z kurczaka surowa',180,110,23,1.5,0),it('e'+i,1,'Ryż biały suchy',80,350,7,.7,78),it('f'+i,3,'Skyr naturalny',150,64,12,0,4)]};
days[D(0)]={id:D(0),items:[it('z1',0,'Owsianka na mleku',300,100,4,3,14),it('z2',1,'Łosoś',150,208,20,13.5,0)]};
const wo=(id,n,name,exs)=>({id,date:D(-n),name,start:ts(-n,18),end:ts(-n,19),ex:exs.map(([nm,w,r])=>({name:nm,goal:'3 × 5–8',reps:'5-8',sets:[1,2,3].map(()=>({w:String(w).replace('.',','),r,done:true}))}))});
const workouts={};for(let i=0;i<5;i++){const a=wo('p'+i,i*7+2,'Push',[['Wyciskanie sztangi na ławce',62.5+2.5*(4-i),6],['Wyciskanie żołnierskie (OHP)',37.5,7],['Wznosy bokiem',7.5,12]]),b=wo('q'+i,i*7+1,'Pull',[['Podciąganie na drążku',5,6],['Wiosłowanie sztangą',57.5,8]]);workouts[a.id]=a;workouts[b.id]=b}
workouts.sw={id:'sw',kind:'cardio',name:'Basen',date:D(-3),start:ts(-3,19),end:ts(-3,20),min:45,m:1500,ex:[]};
const wd=new Date().getDay(),r=(id,o,d,name,ex)=>({id,o,d,name,ex:ex.map(([n,s,reps])=>({name:n,sets:s,reps}))});
const SEED={savedAt:Date.now(),settings:{kcal:2300,p:160,f:75,c:240,band:[2185,2415],pr:[140,176],rest:90,restM:150,awake:1,promo:0,prof:{goal:'red',sex:'M',by:1996,h:182,act:'mid',tr:4,k:1,at:D(-20)}},days,foods:{x1:{id:'x1',name:'Homemade stew',kcal:98,p:8,f:4,c:7,g:350}},
  routines:{r1:r('r1',0,wd,'Push',[['Wyciskanie sztangi na ławce',4,'5-8'],['Wyciskanie żołnierskie (OHP)',3,'5-8'],['Wznosy bokiem',4,'12-15']]),r2:r('r2',1,(wd+1)%7,'Pull',[['Podciąganie na drążku',4,'5-8'],['Wiosłowanie sztangą',4,'6-8']]),r3:r('r3',2,(wd+3)%7,'Nogi',[['Przysiad ze sztangą',4,'5-8']])},workouts,
  favs:{'f:skyr naturalny':{id:'f:skyr naturalny',name:'Skyr naturalny',kcal:64,p:12,f:0,c:4,g:150}},
  bought:{'k:losos':{id:'k:losos',name:'Łosoś',kcal:208,p:20,f:13.5,c:0,g:150,d:D(-1),x:D(3),o:0,u:1},'k:jajko':{id:'k:jajko',name:'Jajko',kcal:143,p:12.5,f:9.7,c:.7,g:56,d:D(-1),x:D(9),o:1,u:1}}};
const AKT={...SEED,workouts:{...workouts,akt:{id:'akt',date:D(0),name:'Push',start:Date.now()-9e5,ex:[{name:'Wyciskanie sztangi na ławce',goal:'4 × 5–8',reps:'5-8',note:'Cel na dziś: 75 kg × 5, komplet powtórzeń, więc więcej kilogramów',tw:75,tr:5,why:'ciezar',sets:[{w:'75',r:5,done:true,t:Date.now()-3e5},{w:'75',r:5,done:false},{w:'75',r:5,done:false}]},{name:'Wznosy bokiem',goal:'3 × 12–15',reps:'12-15',sets:[{w:'',r:12,done:false}]}]}}};
const NOWY={savedAt:0,settings:{},days:{},foods:{},routines:{},workouts:{},favs:{}};
// nie naciskamy: usuwanie wszystkiego, zmiana języka, zamykanie, aparat i pliki
const NIE=/^(wipe|lang|close|upNow|scan|exp|share|copy|parFoto)/;
(async()=>{
const scheme=process.argv[2]||'light',b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']}),errs=[],zle=new Map,byl=new Set;let nEkr=0;
const mkp=async(seed,o={})=>{const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:true,locale:'en-US',serviceWorkers:o.sw?'allow':'block'});
  await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"products":[]}'}));
  await ctx.addInitScript(([s,z])=>{if(!sessionStorage.x){sessionStorage.x=1;if(!localStorage.getItem('fit.v1')){localStorage.setItem('fit.v1',s);if(z)localStorage.setItem('fit.zdr','1')}}},[JSON.stringify(seed),!o.nowy]);
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(o.n+' '+e.message));p.on('dialog',d=>d.dismiss());return p};
// polityka prywatności zostaje na razie po polsku, więc jej treść (.doc) się pomija
const scan=(p,gdzie)=>p.evaluate(PLW=>{const S=window.__pl||(window.__pl=new Set(PLW)),o=[];const spr=t=>{t=String(t||'').trim();if(!t)return;const w=(t.toLowerCase().match(/[a-ząćęłńóśźż]{3,}/g)||[]).filter(x=>S.has(x)||/[ąćęłńóśźż]/.test(x));if(w.length||/\d,\d(?!\d\d)/.test(t))o.push(t.slice(0,140))};
    const tw=document.createTreeWalker(document.body,4);while(tw.nextNode()){const e=tw.currentNode.parentElement;if(e&&!e.closest('.doc')&&!/^(SCRIPT|STYLE)$/.test(e.tagName))spr(tw.currentNode.data)}
    document.querySelectorAll('[aria-label],[placeholder],[title]').forEach(e=>['aria-label','placeholder','title'].forEach(a=>spr(e.getAttribute(a))));document.querySelectorAll('input').forEach(e=>{if(e.type!=='file')spr(e.value)});return o},PLW).then(L=>{nEkr++;for(const t of L)if(!/^(Wersja polska|Homemade)/.test(t)&&!zle.has(t))zle.set(t,gdzie)});
const przyc=(p,sel)=>p.$$eval(sel+' [data-a]',L=>[...new Map(L.filter(e=>e.offsetParent&&!e.disabled).map(e=>[e.dataset.a+'|'+(/^(pick|set|w[pm]|nav|tab)/.test(e.dataset.a)?'':(e.dataset.s||'')+(e.dataset.k||'')+(e.dataset.f||'')+(e.dataset.v||'')),{a:e.dataset.a,d:{...e.dataset}}])).values()]);
const klik=(p,x)=>p.evaluate(d=>{const e=[...document.querySelectorAll('[data-a]')].find(e=>e.offsetParent&&JSON.stringify({...e.dataset})===JSON.stringify(d));if(e)e.click();return!!e},x.d);
async function chodz(nazwa,seed,nowy){const p=await mkp(seed,{n:nazwa,nowy});const start=async i=>{await p.evaluate(()=>{localStorage.clear();sessionStorage.clear();indexedDB.deleteDatabase('fit')}).catch(()=>{});await p.goto(URL0+'en/');await p.waitForTimeout(90);if(i!=null){await p.evaluate(i=>document.querySelectorAll('#nav button')[i].click(),i);await p.waitForTimeout(40)}};
  await p.goto(URL0+'en/');await p.waitForTimeout(400);await scan(p,nazwa+': start');const nt=nowy?1:await p.$$eval('#nav button',e=>e.length);
  for(let t=0;t<nt;t++){await start(nowy?null:t);await scan(p,nazwa+': zakładka '+t);
    for(const x of await przyc(p,nowy?'body':'#v')){const id=nazwa+t+x.a+(x.d.s||'')+(x.d.v||'');if(NIE.test(x.a)||byl.has(id))continue;byl.add(id);await start(nowy?null:t);if(!await klik(p,x))continue;await p.waitForTimeout(140);await scan(p,nazwa+': '+x.a);
      const L=await przyc(p,'#sheet');for(const y of L){const iy=nazwa+'>'+y.a+(y.d.s||'')+(y.d.k||'')+(y.d.v||'')+(y.d.f||'');if(NIE.test(y.a)||byl.has(iy))continue;byl.add(iy);await start(nowy?null:t);await klik(p,x);await p.waitForTimeout(70);if(!await klik(p,y))continue;await p.waitForTimeout(140);await scan(p,nazwa+': '+x.a+' > '+y.a);
        for(const z of await przyc(p,'#sheet')){const iz=nazwa+'>'+z.a+(z.d.s||'')+(z.d.k||'')+(z.d.v||'')+(z.d.f||'');if(NIE.test(z.a)||byl.has(iz))continue;byl.add(iz);if(!await klik(p,z))continue;await p.waitForTimeout(140);await scan(p,nazwa+': '+x.a+' > '+y.a+' > '+z.a);await start(nowy?null:t);await klik(p,x);await p.waitForTimeout(60);await klik(p,y);await p.waitForTimeout(60)}}}}
  await p.context().close()}
// zmiana języka na tych samych danych: polska → angielska → polska, potem angielska bez internetu
async function jezyk(){const p=await mkp(SEED,{n:'język',sw:1}),st=()=>p.evaluate(()=>globalThis.zapisane?zapisane():JSON.parse(localStorage['fit.v1']));
  const przed0=async()=>{const o=await st();delete o.savedAt;return JSON.stringify(o)};
  const doInfo=async()=>{await p.locator('[data-a=settings]').first().click();await p.locator('#sheet [data-s=info]').click();await p.locator('#sheet [data-a=lang]').click()};
  await p.goto(URL0);await p.waitForTimeout(700);await doInfo();await p.waitForURL(/\/en\/$/);await p.waitForTimeout(800);
  let t=await p.textContent('#v');ok(/Breakfast/.test(t)&&/Oatmeal/.test(t),'z Ustawień po polsku otwiera się wersja angielska z tymi samymi wpisami');
  await p.goto(URL0);await p.waitForURL(/\/en\/$/,{timeout:5000}).then(()=>ok(true,'kolejne otwarcie z tego samego adresu idzie od razu na angielską')).catch(()=>ok(false,'brak przekierowania na angielską'));
  await p.waitForFunction(async()=>{const c=await caches.open('szlif-en-v1');return(await c.keys()).length>25},null,{timeout:15000}).catch(()=>{});
  await p.context().setOffline(true);await p.reload();await p.waitForTimeout(900);ok(/Breakfast/.test(await p.textContent('#v')),'angielska wersja otwiera się bez internetu');
  await p.context().setOffline(false);await p.reload();await p.waitForTimeout(600);
  await p.locator('[data-a=settings]').first().click();await p.locator('#sheet [data-s=info]').click();await p.locator('#sheet [data-a=lang]').click();await p.waitForURL(u=>!/\/en\//.test(u.pathname));await p.waitForTimeout(800);
  const o=await st();ok(/Śniadanie/.test(await p.textContent('#v'))&&o.workouts.p0.ex[0].name==='Wyciskanie sztangi na ławce'&&o.days[D(0)].items[0].name==='Owsianka na mleku','powrót do polskiej: nazwy w danych znowu po polsku');
  const nd=x=>{const k=o=>o&&typeof o==='object'&&!Array.isArray(o)?Object.fromEntries(Object.keys(o).filter(i=>i!=='u'&&i!=='savedAt').sort().map(i=>[i,k(o[i])])):Array.isArray(o)?o.map(k):o;return JSON.stringify(k(x))};
  ok(nd(o.workouts)===nd(SEED.workouts)&&nd(o.days)===nd(SEED.days)&&nd(o.favs)===nd(SEED.favs)&&nd(o.routines)===nd(SEED.routines)&&nd(o.bought)===nd(SEED.bought),'po powrocie dni, treningi, plany i ulubione są identyczne jak przed zmianą');
  await p.reload();await p.waitForTimeout(500);ok(!/\/en\//.test(p.url()),'polska zostaje po ponownym otwarciu');
  await p.context().setOffline(true);await p.reload();await p.waitForTimeout(700);ok(/Śniadanie/.test(await p.textContent('#v')),'polska dalej działa bez internetu');await p.context().close()}
async function szukaj(){const p=await mkp(SEED,{n:'szukanie'});await p.goto(URL0+'en/');await p.waitForTimeout(500);await posilek(p,1);await p.locator('[data-a=add][data-m="1"]').first().click();await p.waitForTimeout(1500);
  for(const[q,re]of[['chicken breast',/Chicken breast/],['tesco',/Tesco/],['walmart',/Walmart|Great Value/i]]){await p.fill('#q',q);await p.waitForTimeout(500);const l=await p.$$eval('#fl [data-a=pick]',e=>e.map(x=>x.textContent));ok(l.length&&l.some(x=>re.test(x)),`szukanie „${q}”: ${l.length} wyników, np. ${(l[0]||'').slice(0,60)}`);await scan(p,'szukanie '+q)}
  await p.context().close()}
// nowe od 1.23.0: płyty z okładką i utworem, kupione rzeczy; bez paragonu i bez posiłku zdaniem, bo te znają tylko polskie nazwy
async function plyty(){const p=await mkp(SEED,{n:'płyty'}),zly=[];p.on('response',r=>{if(r.status()>=400)zly.push(r.url())});await p.goto(URL0+'en/');await p.waitForTimeout(500);
  await posilek(p,1);await p.locator('[data-a=add][data-m="1"]').first().click();await p.waitForTimeout(1200);let t=await p.textContent('#sheet');
  ok(/Bought recently/.test(t)&&/Salmon/.test(t)&&!/receipt|paragon/i.test(t),'kupione rzeczy po angielsku, bez paragonu');
  await p.fill('#q','two eggs and 200 g of rice');await p.waitForTimeout(400);ok(!await p.$('#zdl'),'bez rozpoznawania posiłku ze zdania');
  await p.locator('#sheet [data-a=skan]').click();await p.waitForTimeout(400);t=await p.textContent('#sheet');ok(/barcode/i.test(t)&&!/receipt|paragon/i.test(t)&&await p.$('#code'),'„Scan barcode or label” zaczyna od kodu, bez paragonu');await scan(p,'skaner');
  await p.locator('#sheet [data-a=close]').first().click();await p.locator('#nav button').nth(1).click();await p.waitForTimeout(900);
  await p.click('[data-a=histAll]');await p.waitForTimeout(400);await scan(p,'historia');await p.click('[data-a=histAll][data-v=p]');await p.waitForTimeout(700);ok(await p.$$eval('.alb canvas',e=>e.length)>=3,'okładki w Historii');await p.locator('.alb[aria-label]').first().click();await p.waitForTimeout(500);t=await p.textContent('#sheet .lp');ok(/Album \d+/.test(t),'płyta: '+t.slice(0,110));await scan(p,'płyta');
  await p.locator('#sheet [data-a=grajP]').click();await p.waitForFunction(()=>document.querySelector('.ses .on'),null,{timeout:30000}).then(()=>ok(true,'utwór gra, serie się podświetlają')).catch(()=>ok(false,'utwór nie gra'));await scan(p,'płyta gra');
  ok(!zly.length,'wszystkie pliki są na miejscu '+zly);await p.context().close()}
await Promise.all([plyty().catch(e=>ok(false,'płyty: '+e.message)),chodz('dane',SEED),chodz('trening trwa',AKT),chodz('nowa osoba',NOWY,1),jezyk().catch(e=>ok(false,'język: '+e.message)),szukaj().catch(e=>ok(false,'szukanie: '+e.message))]);
for(const[t,g]of zle)console.log('PL?  ['+g+'] '+t);
ok(!zle.size,`polskich tekstów i przecinków na ${nEkr} sprawdzonych ekranach: ${zle.size}`);ok(!errs.length,'bez błędów w konsoli '+[...new Set(errs)].join('; '));
await b.close();console.log(fails?fails+' błędów':'Wszystko OK');process.exit(fails?1:0)})();
