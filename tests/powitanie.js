// Test: ekran powitalny nowej osoby (cel, dane do wzoru, propozycja kalorii i makro, plan), pominięcie, osoba poniżej 18 lat,
// nowy plan bez „do nadrobienia” w pierwszym tygodniu, promocje domyślnie wyłączone, makro ze zdjęcia schowane bez klucza.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/powitanie.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const nbs=s=>String(s).replace(/\u00a0/g,' ');
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const errs=[];
const mk=async(time)=>{const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
  if(time)await ctx.clock.setFixedTime(time);
  await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
  const T=time||new Date(),D=n=>{const d=new Date(T);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({updated:D(0),sources:[],items:[{s:'Lidl',n:'Filet z piersi kurczaka',cat:'mięso',pr:12.99,u:'kg',g:1000,off:47,from:D(0),to:D(3),m:[110,23,1.5,0],k:['piers z kurcz']}]})}));
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
  return{ctx,p}};
const helpers=p=>({tap:s=>p.locator(s).first().click(),title:async()=>nbs(await p.locator('#sheet .top h2').first().textContent()).toLowerCase(),
  open:()=>p.evaluate(()=>document.getElementById('shade').classList.contains('on')),sheet:async()=>nbs(await p.locator('#sheet').textContent()),
  st:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')||'null')),shot:n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`})});
const Y=new Date().getFullYear();

// 1. nowa osoba: trzy kroki, wzór działu żywieniowego (mężczyzna 30 lat, 180 cm, 77,1 kg, trochę chodzi, 5 treningów, redukcja: 2550 kcal)
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
ok(await open()&&(await title())==='na start','pierwsze uruchomienie: ekran powitalny „Na start”');
const t1=await sheet();
ok(t1.includes('Jaki masz cel?')&&t1.includes('Schudnąć')&&t1.includes('Utrzymać wagę')&&t1.includes('Przybrać na masie')&&t1.includes('Nie liczę kalorii'),'krok 1: cztery odpowiedzi, w tym „Nie liczę kalorii”');
ok(t1.includes('Nie jest poradą medyczną ani dietetyczną')&&t1.includes('skonsultuj się z lekarzem'),'krok 1: zastrzeżenie zdrowotne');
await shot('60-powitanie');
await tap('[data-a=obGoal][data-g=red]');await p.waitForTimeout(150);
ok((await title())==='cel kalorii'&&(await sheet()).includes('Krok 2 z 3'),'krok 2: dane do wzoru');
ok((await sheet()).includes('Podaj płeć do wzoru, rok urodzenia, wzrost i wagę'),'bez danych: prośba zamiast propozycji');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.fill('#oby',String(Y-30));await p.fill('#obh','180');await p.fill('#obw','77,1');
await p.selectOption('#oba','troche');await tap('[data-a=obSet][data-k=tr][data-v="5"]');await p.waitForTimeout(150);
const t2=await sheet();
ok(t2.includes('Propozycja: 2550 kcal dziennie')&&t2.includes('Białko 125–155 g, tłuszcz 85 g, węglowodany 305 g'),'propozycja jak u działu żywieniowego: 2550 kcal, B 125–155, T 85, W 305');
ok((await p.inputValue('#sk'))==='2550'&&(await p.inputValue('#sp'))==='140'&&(await p.inputValue('#sf'))==='85'&&(await p.inputValue('#sc'))==='305','pola celu wypełnione propozycją (białko ze środka widełek)');
ok(t2.includes('To szacunek na start, nie zalecenie lekarskie')&&t2.includes('116 123')&&t2.includes('Wyliczenia są dla zdrowych dorosłych'),'teksty: szacunek, spokojne tempo z numerem 116 123, dla kogo nie są wyliczenia');
ok(await p.locator('#sheet [data-a=obSet][data-k=sex][aria-pressed=true]').count()===1&&await p.locator('#sheet [data-a=obSet][data-k=tr][aria-pressed=true]').textContent()==='5','zaznaczone: płeć i 5 treningów');
await p.locator('#obp').scrollIntoViewIfNeeded();await shot('61-cel-kalorii');
await tap('[data-a=obSet][data-k=sex][data-v=X]');await p.waitForTimeout(100);const kx=+(await p.inputValue('#sk'));
await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.waitForTimeout(100);const kk=+(await p.inputValue('#sk'));
ok(kk<kx&&kx<2550,'płeć zmienia tylko stałą we wzorze: kobieta < średnia < mężczyzna ('+kk+' < '+kx+' < 2550)');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.fill('#sk','2500');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
ok((await title())==='plan treningowy'&&(await sheet()).includes('Krok 3 z 3')&&await p.locator('#sheet [data-a=obPack]').count()>=3,'krok 3: gotowe plany do wyboru');
await shot('62-plan');
const s1=await st();
ok(s1.settings.kcal===2500&&s1.settings.p===140&&s1.settings.f===85&&s1.settings.c===305,'zapisany cel z ręczną poprawką kcal (2500) i makro z propozycji');
ok(JSON.stringify(s1.settings.prof)===JSON.stringify({goal:'red',sex:'M',act:'troche',tr:5,by:Y-30,h:180}),'profil: '+JSON.stringify(s1.settings.prof));
const td=Object.keys(s1.days)[0];ok(s1.days[td]&&s1.days[td].weight===77.1,'waga 77,1 kg zapisana na dziś');
await tap('[data-a=obPack][data-i="0"]');await p.waitForTimeout(300);
ok(!(await open())&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'po wyborze planu ekran znika, zastrzeżenie zapamiętane');
ok(await p.locator('[data-a=start][data-id]').count()===4,'po wyborze planu widać Trening z 4 treningami planu');
const s2=await st();const rs=Object.values(s2.routines);
ok(rs.length===4&&rs.every(x=>x.c===td),'4 treningi planu z datą dodania');
ok(!nbs(await p.locator('body').textContent()).includes('do nadrobienia'),'świeży plan bez „do nadrobienia”');
await shot('63-trening-po-starcie');
await p.reload();await p.waitForTimeout(700);ok(!(await open()),'po ponownym otwarciu ekran powitalny się nie pokazuje');
// Ustawienia, Dieta: profil i „Policz ze wzoru” z zapisanymi danymi
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
ok((await sheet()).includes('Cel: schudnąć · 30 lat · 180 cm · trochę chodzę · 5 treningów w tygodniu'),'Dieta w Ustawieniach pokazuje dane z profilu');
await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
ok((await title())==='cel ze wzoru'&&(await p.inputValue('#obh'))==='180'&&(await p.inputValue('#obw'))==='77,1'&&await p.locator('#sheet [data-a=obSet][data-k=goal][aria-pressed=true]').textContent()==='Schudnąć','„Policz ze wzoru”: dane i cel z profilu, waga z ostatniego ważenia');
await tap('[data-a=obSet][data-k=goal][data-v=utrz]');await p.waitForTimeout(100);const ku=+(await p.inputValue('#sk'));
ok(ku>2550,'utrzymanie daje więcej niż redukcja ('+ku+')');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
ok((await title())==='dieta'&&(await st()).settings.kcal===ku&&(await st()).settings.prof.goal==='utrz','zapis celu wraca do sekcji Dieta z nowym celem');
await tap('#sheet .top [data-a=settings]');await p.waitForTimeout(100);ok((await title())==='ustawienia','strzałka Wróć prowadzi do menu Ustawień');
await ctx.close()}

// 2. pominięcie: domyślne cele, promocje wyłączone, „Zdjęcie lub opis” schowane do czasu wpisania klucza
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obEnd]');await p.waitForTimeout(200);
ok(!(await open())&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'„Pomiń, ustawię później” zamyka i zapamiętuje zastrzeżenie');
ok(nbs(await p.locator('.sum').textContent()).includes('2500'),'bez wyliczenia zostaje cel 2500 kcal');
await p.waitForTimeout(400);ok(await p.locator('.sec h2',{hasText:'Promocje'}).count()===0,'nowa osoba: bez karty promocji w Diecie');
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);
ok(await p.locator('#sheet [data-a=ai]').count()===0&&await p.locator('#sheet [data-a=scan]').count()===1,'Dodaj: tylko „Skanuj kod”, bez „Zdjęcie lub opis”');
await shot('64-dodaj-bez-ai');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await p.waitForTimeout(150);
const m=await sheet();ok(['Dieta','Trening','Dane','O aplikacji'].every(x=>m.includes(x))&&await p.locator('#sheet [data-a=settings][data-s]').count()===4,'Ustawienia: cztery sekcje');
await shot('65-ustawienia');
await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
ok(await p.locator('#sheet #aik').count()===0&&await p.locator('#sheet [data-a=aiOn]').count()===1&&await p.locator('#sheet [data-a=promoOn]').count()===1,'Dieta: makro ze zdjęcia i promocje do włączenia');
await shot('66-ustawienia-dieta');
await tap('[data-a=aiOn]');await p.waitForTimeout(150);ok(await p.locator('#sheet #aik').count()===1,'„Włącz” pokazuje pole klucza API');
await p.fill('#aik','sk-ant-test-'+'0'.repeat(24));await tap('[data-a=aiSave]');await p.waitForTimeout(150);
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);ok(await p.locator('#sheet [data-a=ai]').count()===1,'z kluczem „Zdjęcie lub opis” wraca do Dodaj');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=promoOn]');await p.waitForTimeout(300);
ok((await st()).settings.promo===1&&await p.locator('.sec h2',{hasText:'Promocje'}).count()===1,'po włączeniu w Ustawieniach karta promocji jest w Diecie');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('#sheet [data-a=promoOff]');await p.waitForTimeout(200);
ok((await st()).settings.promo===0&&(await title())==='dieta','„Ukryj” wyłącza promocje i zostawia sekcję Dieta otwartą');
await p.evaluate(()=>localStorage.removeItem('fit.ai'));
await ctx.close()}

// 3. osoba poniżej 18 lat: bez propozycji celu
{const{ctx,p}=await mk();const{tap,sheet,st}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obGoal][data-g=red]');await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.fill('#oby',String(Y-16));await p.fill('#obh','165');await p.fill('#obw','55');await p.waitForTimeout(150);
const t=await sheet();ok(t.includes('Wyliczenia są przygotowane dla dorosłych')&&t.includes('116 111')&&await p.locator('#sk').count()===0,'poniżej 18 lat: bez celu kalorii, telefon zaufania 116 111');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);const s=await st();
ok(s.settings.kcal===2500&&s.settings.prof.goal==='red','cel kalorii bez zmian, zapisany tylko profil');
await ctx.close()}

// 4. „Nie liczę kalorii”: od razu plan; nowy plan bez „do nadrobienia” w pierwszym tygodniu, od następnego tak
{const wed=new Date(2026,11,16,10,0,0);const{ctx,p}=await mk(wed);const{tap,title,open,st}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obPlan]');await p.waitForTimeout(150);ok((await title())==='plan treningowy','„Nie liczę kalorii” prowadzi od razu do planu');
await tap('[data-a=obPack][data-i="0"]');await p.waitForTimeout(300);
const rw=n=>p.locator('.row',{has:p.locator('[data-a=start]'),hasText:n}).first().textContent();
ok(!(await rw('Push')).includes('do nadrobienia')&&!(await rw('Pull')).includes('do nadrobienia'),'środa, plan dodany dziś: poniedziałek i wtorek nie są „do nadrobienia”');
await p.locator('[data-t=dieta]').click();ok(await p.locator('.row',{hasText:'Do nadrobienia'}).count()===0,'Dieta: bez karty „Do nadrobienia”');
await ctx.clock.setFixedTime(new Date(2026,11,23,10,0,0));await p.reload();await p.waitForTimeout(700);
ok(!(await open()),'tydzień później bez ekranu powitalnego');
await p.locator('[data-t=trening]').click();
ok((await rw('Push')).includes('do nadrobienia'),'od następnego tygodnia plan liczy zaległości jak zwykle (Push z poniedziałku)');
await ctx.close()}

// 5. osoba z danymi sprzed 1.16.0: bez ekranu powitalnego, samo zastrzeżenie; promocje zostają włączone
{const{ctx,p}=await mk();const{title,open,st}=helpers(p);
const D0=new Date(),k=D0.getFullYear()+'-'+String(D0.getMonth()+1).padStart(2,'0')+'-'+String(D0.getDate()).padStart(2,'0');
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify({settings:{kcal:2500,p:160,f:80,c:280,rest:90,restM:150,awake:1},days:{[k]:{id:k,items:[{id:'a',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}));
await p.goto('http://localhost:8123/');await p.waitForTimeout(800);
ok(await open()&&(await title())==='ważne','dane sprzed 1.16.0 bez potwierdzenia: tylko arkusz „Ważne”');
await p.locator('[data-a=zdrOk]').click();await p.reload();await p.waitForTimeout(800);
ok(await p.evaluate(()=>import('./core/state.js?v='+document.querySelector('script[type=module]').src.split('?v=')[1]).then(m=>m.S.settings.promo))===1&&await p.locator('.sec h2',{hasText:'Promocje'}).count()===1,'stary zapis bez ustawienia promocji: promocje dalej widoczne');
await ctx.close()}

ok(errs.length===0,'brak błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(2)});
