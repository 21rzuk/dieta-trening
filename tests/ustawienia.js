// Test: zastrzeżenie zdrowotne przy pierwszym uruchomieniu (w ekranie powitalnym), fonty z aplikacji (bez Google), Ustawienia w sekcjach
// (O aplikacji: polityka prywatności, kontakt, Zdrowie, źródła i licencje; Dieta: ostrzeżenie przy niskim celu kalorii) oraz
// „Usuń wszystkie dane” (localStorage i IndexedDB). Dane są wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/ustawienia.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const nbs=s=>String(s).replace(/\u00a0/g,' ');
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
const p=await ctx.newPage();const errs=[],google=[],fontReq=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
p.on('request',q=>{const u=q.url();if(/fonts\.(googleapis|gstatic)\.com/.test(u))google.push(u);if(/\/fonts\/.*\.woff2$/.test(u))fontReq.push(u)});
const shot=n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`});
const tap=require('./stuk')(p);
const title=async()=>nbs(await p.locator('#sheet .top h2').first().textContent()).toLowerCase();
const open=()=>p.evaluate(()=>document.getElementById('shade').classList.contains('on'));
const toastTxt=async()=>nbs(await p.locator('#toast span').textContent());

// 1. pierwsze uruchomienie: ekran powitalny z zastrzeżeniem zdrowotnym; „Pomiń” zamyka i zapamiętuje (resztę sprawdza tests/powitanie.js)
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
ok(await open()&&await p.locator('#sheet.full .wel').count()===1,'pierwsze uruchomienie: ekran powitalny');
const z=nbs(await p.locator('#sheet').textContent());
ok(z.includes('nie porada medyczna')&&z.includes('Przy chorobie, ciąży albo urazie najpierw zapytaj lekarza'),'treść: nie porada medyczna, lekarz, ciąża i urazy');
await shot('40-zdrowie');
await tap('[data-a=obGo][data-t=trening]');await p.waitForTimeout(150);
ok(!(await open())&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'„Zacznij trening” zamyka i zapamiętuje');
await p.reload();await p.waitForTimeout(600);ok(!(await open()),'po ponownym otwarciu już się nie pokazuje');

// 2. fonty z aplikacji, nic z Google
await p.evaluate(()=>document.fonts.ready);
const fam=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')));
ok(fam.includes('Anton')&&fam.includes('Barlow')&&fam.includes('Barlow Condensed'),'fonty wczytane z aplikacji: Anton, Barlow, Barlow Condensed ('+[...new Set(fam)].join(', ')+')');
ok(google.length===0&&fontReq.length>0,'żadnego połączenia z Google Fonts ('+fontReq.length+' plików z fonts/)');
const plFont=await p.evaluate(async()=>(await document.fonts.load('16px "Barlow"','ąćęłńóśźż')).some(f=>f.status==='loaded'&&/U\+0?100/i.test(f.unicodeRange)));ok(plFont,'polskie znaki z pliku latin-ext (ą, ę, ł…)');

// 3. Ustawienia, O aplikacji: polityka prywatności, kontakt (pola do uzupełnienia), Zdrowie, źródła i licencje, wersja
await tap('[data-a=settings]');await p.waitForTimeout(200);await tap('[data-a=settings][data-s=info]');await p.waitForTimeout(150);
const st=nbs(await p.locator('#sheet').textContent());
ok((await title())==='o aplikacji'&&st.includes('Polityka prywatności')&&st.includes('Kontakt')&&st.includes('[E-MAIL]')&&st.includes('[WYDAWCA]')&&/Wersja \d+\.\d+\.\d+/.test(st),'O aplikacji: polityka, kontakt i wydawca jako pola do uzupełnienia, wersja');
await shot('41a-o-aplikacji');
await tap('#sheet [data-a=privacy]');await p.waitForSelector('#sheet .doc h1',{timeout:5000});
const pv=nbs(await p.locator('#sheet .doc').textContent());
ok((await title())==='polityka prywatności'&&pv.includes('Polityka prywatności aplikacji')&&pv.includes('Open Food Facts')&&pv.includes('Profil do celu')&&pv.includes('Usuń wszystkie dane')&&await p.locator('#sheet .doc script').count()===0,'polityka prywatności w aplikacji (z pliku polityka.html), z profilem do celu i usuwaniem danych');
ok(!/makro ze zdjęcia|Anthropic|klucz\w* API|promocj/i.test(pv)&&pv.includes('Szlif minutnik')&&pv.includes('Dzień z telefonu'),'polityka: bez funkcji, których już nie ma, z minutnikiem i Dniem z telefonu');
ok(await p.locator('#sheet .doc table').count()>=2&&await p.locator('#sheet .doc h2').count()>=13,'polityka: tabele i punkty');
// punkt 3: usługi jako lista (nie szeroka tabela) i nic nie wystaje poza ekran telefonu
ok(await p.locator('#sheet .doc li',{hasText:'Open Food Facts, stowarzyszenie'}).count()===1&&await p.locator('#sheet .doc li',{hasText:'GitHub Pages'}).count()===1&&!(await p.locator('#sheet .doc').innerText()).includes('jsDelivr'),'polityka: usługi z punktu 3 jako lista, bez jsDelivr');
ok(await p.evaluate(()=>{const d=document.querySelector('#sheet .doc');return[...d.querySelectorAll('.tw,table,p,li')].every(e=>e.scrollWidth<=e.clientWidth+1)&&d.scrollWidth<=d.clientWidth+1}),'polityka: nic nie wystaje w poziomie na telefonie');
await shot('44-polityka');
await tap('#sheet .top [data-a=settings]');await p.waitForTimeout(150);ok((await title())==='o aplikacji','Wróć z polityki do O aplikacji');
ok(st.includes('Zdrowie')&&st.includes('Nie jest poradą medyczną')&&st.includes('cele treningowe to wyliczenia'),'Ustawienia: stałe miejsce na zastrzeżenie zdrowotne');
ok(st.includes('Źródła danych i licencje')&&st.includes('Open Food Facts')&&st.includes('ODbL 1.0')&&st.includes('Teksty licencji'),'Ustawienia: podpis Open Food Facts (ODbL) i licencje części');
ok(await p.locator('#sheet a[href="https://world.openfoodfacts.org"]').count()===1&&await p.locator('#sheet a[href*="odbl"]').count()===1,'linki do Open Food Facts i tekstu ODbL');
await p.locator('#sheet [data-a=lic]').scrollIntoViewIfNeeded();await shot('41-ustawienia-zrodla');
await tap('#sheet [data-a=lic]');await p.waitForTimeout(150);
ok((await title())==='teksty licencji'&&await p.locator('#sheet [data-a=licShow]').count()===10,'„Teksty licencji”: 10 pozycji');
const LF=['vendor/LICENSE-barcode-detector.txt','vendor/LICENSE-zxing-wasm.txt','vendor/LICENSE-zxing-cpp.txt','fonts/OFL-Anton.txt','fonts/OFL-Barlow.txt','fonts/OFL-Barlow-Condensed.txt'];
const lics=await p.evaluate(async L=>{const r=[];for(const f of L){const q=await fetch(f);r.push(q.status+' '+f)}return r},LF);
const bad=lics.filter(x=>!x.startsWith('200 '));ok(!bad.length,'wszystkie pliki licencji są na serwerze'+(bad.length?' (brak: '+bad.join(', ')+')':''));
await p.locator('#sheet [data-a=licShow]',{hasText:'Anton'}).click();await p.waitForTimeout(300);
ok((await title())==='anton, sil ofl 1.1'&&nbs(await p.locator('#sheet pre.lic').textContent()).includes('SIL OPEN FONT LICENSE'),'tekst licencji fontu Anton w aplikacji');
await shot('42-licencja');
await tap('#sheet [data-a=lic]');await p.waitForTimeout(150);ok((await title())==='teksty licencji','„Wróć do listy”');
await tap('#sheet [data-a=close]');

// 4. bardzo niski cel kalorii: ostrzeżenie
const dieta=async()=>{await tap('[data-a=settings]');await p.waitForTimeout(150);await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);await tap('#sheet [data-a=setGoal]');await p.waitForTimeout(150);if(await p.locator('#obs').isVisible())await tap('#obs')};
await dieta();
await p.fill('#sk','1100');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await toastTxt()).includes('Poniżej 1200 kcal dziennie ustal dietę z lekarzem albo dietetykiem')&&await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).settings.kcal)===1100,'cel 1100 kcal: zapisany z ostrzeżeniem');
await dieta();
ok(nbs(await p.locator('#sheet').textContent()).includes('Poniżej 1200 kcal'),'„Cel kalorii” pokazuje ostrzeżenie przy niskim celu');
await p.fill('#sk','2500');await tap('[data-a=saveS]');await p.waitForTimeout(150);
await dieta();
ok(!nbs(await p.locator('#sheet').textContent()).includes('Poniżej 1200 kcal'),'przy 2500 kcal bez ostrzeżenia');
await tap('#sheet [data-a=close]');

// 5. Usuń wszystkie dane: localStorage i IndexedDB, bez powrotu starych danych po ponownym otwarciu
const it=(meal,name,g,k)=>({id:'w'+name.length,meal,name,g,kcal:k*g/100,p:1,f:1,c:1});
const SEED={settings:{kcal:2100},days:{[D(-1)]:{id:D(-1),items:[it(0,'Skyr naturalny',150,64)]},[D(0)]:{id:D(0),items:[it(1,'Ryż biały suchy',70,350)]}},foods:{x:{id:'x',name:'Mój baton',kcal:400,p:20,f:15,c:40}},routines:{},workouts:{},favs:{},savedAt:Date.now()};
await p.evaluate(s=>{localStorage.setItem('fit.v1',s);localStorage.setItem('fit.ai',JSON.stringify({key:'sk-ant-test-atrapa',model:'claude-opus-5-5'}))},JSON.stringify(SEED));
await p.reload();await p.waitForTimeout(900);
const idbState=()=>p.evaluate(()=>new Promise(res=>{const q=indexedDB.open('fit',1);q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('state');g.onsuccess=()=>{res(g.result||null);q.result.close()};g.onerror=()=>res('ERR')};q.onerror=()=>res('ERR')}));
ok(await p.locator('[data-a=editItem]').count()===1&&JSON.stringify(JSON.parse(await idbState()||'null')).includes('Mój baton'),'przed usunięciem: wpisy w aplikacji i w IndexedDB');
await tap('[data-a=settings]');await p.waitForTimeout(150);await tap('[data-a=settings][data-s=dane]');await p.waitForTimeout(150);
await p.locator('#sheet [data-a=wipeAsk]').scrollIntoViewIfNeeded();await tap('#sheet [data-a=wipeAsk]');await p.waitForTimeout(150);
const wt=nbs(await p.locator('#sheet').textContent());
ok((await title())==='usunąć wszystkie dane?'&&wt.includes('Tego nie da się cofnąć')&&await p.locator('#sheet [data-a=backup]').count()===1,'potwierdzenie: ostrzeżenie i „Zrób kopię” przed usunięciem');
await shot('43-usun-dane');
await tap('#sheet [data-a=wipe]');await p.waitForTimeout(500);
const left=await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('fit.')));
ok(left.length===0,'localStorage bez danych aplikacji'+(left.length?' (zostało: '+left.join(', ')+')':''));
ok(await idbState()===null,'IndexedDB bez stanu');
ok(await p.locator('[data-a=editItem]').count()===0&&(await toastTxt()).includes('Wszystkie dane usunięte'),'aplikacja pusta, komunikat o usunięciu');
await p.reload();await p.waitForTimeout(800);
ok(await p.locator('[data-a=editItem]').count()===0&&!(await p.evaluate(()=>localStorage.getItem('fit.ai'))),'po ponownym otwarciu dane nie wracają, klucza API nie ma');
ok(await open()&&await p.locator('#sheet.full .wel').count()===1&&nbs(await p.locator('#sheet').textContent()).includes('nie porada medyczna'),'po usunięciu znowu ekran powitalny z zastrzeżeniem');

ok(errs.length===0,'brak błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(2)});
