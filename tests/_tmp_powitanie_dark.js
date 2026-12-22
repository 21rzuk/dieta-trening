// Test: ekran powitalny nowej osoby (powitanie, cel, dane do wzoru, ruch, propozycja kalorii i makro, plan), pominięcie, osoba poniżej 18 lat,
// nowy plan bez „do nadrobienia” w pierwszym tygodniu, promocje domyślnie wyłączone, makro ze zdjęcia schowane bez klucza,
// bez celu kalorii po pominięciu (tylko zjedzone), podgląd ekranu powitalnego z O aplikacji bez zapisu,
// pasmo kalorii i widełki białka, ciąża i karmienie, granice własnego celu, przegląd celu co 4 tygodnie.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/powitanie.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const nbs=s=>String(s).replace(/\u00a0/g,' '),num=v=>parseFloat(String(v).replace(',','.'));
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
const helpers=p=>({tap:require('./stuk')(p),title:async()=>nbs(await p.locator('#sheet .top h2').first().textContent()).toLowerCase(),
  open:()=>p.evaluate(()=>document.getElementById('shade').classList.contains('on')),sheet:async()=>nbs(await p.locator('#sheet').textContent()),
  st:()=>p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')||'null')),shot:n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`})});
const Y=new Date().getFullYear(),dk=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const seeded=async seed=>{const r=await mk();await r.ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);if(!localStorage.getItem('fit.zdr'))localStorage.setItem('fit.zdr','1')},JSON.stringify(seed));
  await r.p.goto('http://localhost:8140/');await r.p.waitForTimeout(800);return r};

// 1. nowa osoba: powitanie, potem po jednym pytaniu na ekran; wzór działu żywieniowego (mężczyzna 30 lat, 180 cm, 77,1 kg, trochę chodzi, 5 treningów, redukcja: 2550 kcal)
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8140/');await p.waitForTimeout(700);
ok(await open()&&await p.locator('#sheet.full .wel').count()===1,'pierwsze uruchomienie: powitanie na cały ekran');
const t0=await sheet();
ok(t0.includes('Jedzenie i trening w jednym miejscu')&&t0.includes('Szybki dziennik')&&t0.includes('Trening z planem')&&t0.includes('Bez konta')&&await p.locator('#sheet input').count()===0,'powitanie: co daje aplikacja, bez żadnych pól');
ok(t0.includes('Nie jest poradą medyczną ani dietetyczną')&&t0.includes('skonsultuj się z lekarzem'),'powitanie: zastrzeżenie zdrowotne');
ok(await p.locator('#sheet [data-a=obStart]').count()===1&&await p.locator('#sheet [data-a=obEnd]').count()===1,'powitanie: „Zaczynamy” i „Pomiń”');
await shot('60-powitanie');
await tap('[data-a=obStart]');await p.waitForTimeout(150);
const t1=await sheet();
ok((await title())==='co chcesz osiągnąć?'&&t1.includes('Schudnąć')&&t1.includes('Utrzymać wagę')&&t1.includes('Przybrać na masie')&&t1.includes('Nie liczę kalorii')&&await p.locator('#sheet .dots i.on').count()===1,'krok 1 z 5: tylko cel, cztery odpowiedzi');
await shot('60b-cel');
await tap('[data-a=obGoal][data-g=red]');await p.waitForTimeout(150);
ok((await title())==='policzmy twój cel'&&await p.locator('#sheet .dots i.on').count()===2&&await p.locator('#sheet input:not([type=range])').count()===3&&await p.locator('#sheet input[type=range]').count()===3&&await p.locator('#oba').count()===0&&(await p.inputValue('#obage'))==='30'&&(await p.inputValue('#obh'))==='172'&&(await p.inputValue('#obw'))==='72','krok 2: płeć do wzoru, wiek, wzrost i waga na suwakach z wartościami na start (30 lat, 172 cm, 72 kg)');
await tap('[data-a=obMove]');await p.waitForTimeout(150);
ok((await title())==='policzmy twój cel'&&nbs(await p.locator('#toast').textContent()).includes('Uzupełnij: płeć.'),'bez płci: zostaje na kroku i mówi, czego brakuje (reszta ma wartości na start)');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.waitForTimeout(80);
ok((await p.inputValue('#obh'))==='178'&&(await p.inputValue('#obw'))==='80'&&nbs(await p.locator('#obhn').textContent())==='średnio u mężczyzn'&&nbs(await p.locator('#obagen').textContent())==='ustaw swój','płeć ustawia start wzrostu i wagi (178 cm, 80 kg), podpisy mówią, że to wartości na start');
await tap('[data-a=nstep][data-t=obage][data-n="1"]');await tap('[data-a=nstep][data-t=obage][data-n="1"]');await tap('[data-a=nstep][data-t=obage][data-n="-1"]');
ok((await p.inputValue('#obage'))==='31'&&(await p.inputValue('#obager'))==='31'&&nbs(await p.locator('#obagen').textContent())==='','wiek: + + − daje 31, suwak idzie za liczbą, podpis „ustaw swój” znika');
await p.locator('#obhr').fill('183');ok((await p.inputValue('#obh'))==='183','suwak wzrostu zmienia dużą liczbę (183 cm)');
await tap('[data-a=nstep][data-t=obw][data-n="-1"]');ok((await p.inputValue('#obw'))==='79,9'&&(await p.inputValue('#obwr'))==='80','waga: − o 0,1 kg (79,9), suwak co 0,5 kg stoi na 80');
await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.waitForTimeout(80);ok((await p.inputValue('#obh'))==='183'&&(await p.inputValue('#obw'))==='79,9','ruszone liczby zostają przy zmianie płci');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.fill('#obage','30');await p.fill('#obh','180');await p.fill('#obw','77,1');
ok(await p.locator('#sheet [data-a=obSet][data-k=sex][aria-pressed=true]').count()===1,'zaznaczona płeć do wzoru');
await shot('61-o-tobie');
await tap('[data-a=obMove]');await p.waitForTimeout(150);
ok((await title())==='ile się ruszasz?'&&await p.locator('#sheet [data-a=obSet][data-k=act][aria-pressed=true]').textContent()==='Trochę chodzę'&&await p.locator('#sheet input').count()===0,'krok 3: ruch i treningi, domyślnie „Trochę chodzę”');
await tap('[data-a=obSet][data-k=tr][data-v="5"]');await p.waitForTimeout(100);
ok(await p.locator('#sheet [data-a=obSet][data-k=tr][aria-pressed=true]').textContent()==='5','zaznaczone 5 treningów');
await tap('[data-a=obRes]');await p.waitForTimeout(150);
const t2=await sheet();
ok((await title())==='twój cel na start'&&nbs(await p.locator('#sheet .res b').textContent())==='2550'&&t2.includes('Białko 125–155 g · tłuszcz 85 g · węglowodany 305 g'),'krok 4: wynik jak u działu żywieniowego: 2550 kcal, B 125–155, T 85, W 305');
ok((await p.inputValue('#sk'))==='2550'&&(await p.inputValue('#sp'))==='140'&&(await p.inputValue('#sf'))==='85'&&(await p.inputValue('#sc'))==='305'&&!(await p.locator('#sk').isVisible()),'liczby do poprawy schowane pod „Zmień liczby” (białko ze środka widełek)');
ok(t2.includes('To szacunek na start, nie zalecenie lekarskie')&&t2.includes('116 123')&&t2.includes('Wyliczenia są dla zdrowych dorosłych'),'teksty: szacunek, spokojne tempo z numerem 116 123, dla kogo nie są wyliczenia');
await shot('61b-wynik');
await tap('#sheet details.chg summary');await p.waitForTimeout(100);ok(await p.locator('#sk').isVisible(),'„Zmień liczby” pokazuje pola');
await tap('[data-a=nstep][data-t=sk][data-n="1"]');const k1=await p.inputValue('#sk');await tap('[data-a=nstep][data-t=sk][data-n="-1"]');await tap('[data-a=nstep][data-t=sk][data-n="-1"]');await tap('[data-a=nstep][data-t=sp][data-n="1"]');
ok(k1==='2600'&&(await p.inputValue('#sk'))==='2500'&&(await p.inputValue('#sp'))==='145','kcal − i + o 50 (2550 → 2600 → 2500), białko + o 5 (140 → 145)');await p.fill('#sp','140');
await p.fill('#sk','2500');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
ok((await title())==='wybierz plan'&&await p.locator('#sheet .dots i.on').count()===5&&await p.locator('#sheet [data-a=obPack]').count()>=3,'krok 5: gotowe plany do wyboru');
await shot('62-plan');
const s1=await st(),td=Object.keys(s1.days)[0];
ok(s1.settings.kcal===2500&&s1.settings.p===140&&s1.settings.f===85&&s1.settings.c===305,'zapisany cel z ręczną poprawką kcal (2500) i makro z propozycji');
ok(JSON.stringify(s1.settings.band)==='[2350,2650]'&&JSON.stringify(s1.settings.pr)==='[125,155]','cel ze wzoru: pasmo 2350–2650 kcal i widełki białka 125–155 g ('+JSON.stringify([s1.settings.band,s1.settings.pr])+')');
ok(JSON.stringify(s1.settings.prof)===JSON.stringify({goal:'red',sex:'M',act:'troche',tr:5,by:Y-30,h:180,at:td}),'profil z datą celu (do przeglądu za 4 tygodnie): '+JSON.stringify(s1.settings.prof));
ok(s1.days[td]&&s1.days[td].weight===77.1,'waga 77,1 kg zapisana na dziś');
await tap('[data-a=obPack][data-i="0"]');await p.waitForTimeout(300);
ok(!(await open())&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'po wyborze planu ekran znika, zastrzeżenie zapamiętane');
ok(await p.locator('.plb [data-a=trSel]:not([data-id=cardio])').count()===4&&await p.locator('[data-a=start][data-id]').count()===1,'po wyborze planu widać Trening z 4 treningami planu');
const s2=await st();const rs=Object.values(s2.routines);
ok(rs.length===4&&rs.every(x=>x.c===td),'4 treningi planu z datą dodania');
ok(!nbs(await p.locator('body').textContent()).includes('do nadrobienia'),'świeży plan bez „do nadrobienia”');
await shot('63-trening-po-starcie');
await p.locator('[data-t=dieta]').click();await p.waitForTimeout(150);
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('2350kcal do celu')&&sum.includes('0 / 2350–2650 kcal')&&sum.includes('0 / 125–155 g')&&sum.includes('Tłuszcz 0 / 85 g')&&sum.includes('Węgl. 0 / 305 g'),'Dieta: pasmo kalorii 2350–2650, białko 125–155 g, tłuszcz i węglowodany małym drukiem ('+sum+')')}
await shot('63b-dieta-pasmo');
ok(await p.locator('.sec h2',{hasText:'Przegląd celu'}).count()===0,'świeży cel: bez przeglądu');
await p.reload();await p.waitForTimeout(700);ok(!(await open()),'po ponownym otwarciu ekran powitalny się nie pokazuje');
// Postęp: waga dziś jako duża liczba z − i + (1.21.0)
await p.locator('[data-t=postep]').click();await p.waitForTimeout(150);
ok((await p.inputValue('#wt'))==='77,1'&&nbs(await p.locator('.wst').textContent()).includes('Dzisiejsza waga jest zapisana'),'Postęp: waga dziś w dużej liczbie (77,1), z podpisem, że jest zapisana');
await tap('[data-a=nstep][data-t=wt][data-n="1"]');ok((await p.inputValue('#wt'))==='77,2','waga dziś: + o 0,1 kg');
{const b=p.locator('[data-a=nstep][data-t=wt][data-n="1"]');await b.hover();await p.mouse.down();await p.waitForTimeout(1300);await p.mouse.up();await p.waitForTimeout(100);const v=num(await p.inputValue('#wt'));
 ok(v>=77.6&&v<=80,'przytrzymanie + przyspiesza ('+v+')');}
await p.fill('#wt','77,1');await tap('[data-a=saveW]');await p.waitForTimeout(100);ok((await st()).days[Object.keys((await st()).days)[0]].weight===77.1,'waga zapisana z dużej liczby');
await p.locator('[data-t=dieta]').click();await p.waitForTimeout(100);
// Ustawienia, Dieta: profil i „Policz ze wzoru” z zapisanymi danymi
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
ok((await sheet()).includes('Cel: schudnąć · 30 lat · 180 cm · trochę chodzę · 5 treningów w tygodniu'),'Dieta w Ustawieniach pokazuje dane z profilu');
await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
ok((await title())==='cel ze wzoru'&&(await p.inputValue('#obh'))==='180'&&(await p.inputValue('#obw'))==='77,1'&&await p.locator('#sheet [data-a=obSet][data-k=goal][aria-pressed=true]').textContent()==='Schudnąć','„Policz ze wzoru”: dane i cel z profilu, waga z ostatniego ważenia');
ok(await p.locator('#obpg').isHidden(),'płeć do wzoru: mężczyzna, bez pytania o ciążę');
await tap('[data-a=obSet][data-k=sex][data-v=X]');await p.waitForTimeout(100);const kx=+(await p.inputValue('#sk'));
await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.waitForTimeout(100);const kk=+(await p.inputValue('#sk'));
ok(kk<kx&&kx<2550,'płeć zmienia tylko stałą we wzorze: kobieta < średnia < mężczyzna ('+kk+' < '+kx+' < 2550)');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.waitForTimeout(100);
await tap('[data-a=obSet][data-k=goal][data-v=utrz]');await p.waitForTimeout(100);const ku=+(await p.inputValue('#sk'));
ok(ku>2550,'utrzymanie daje więcej niż redukcja ('+ku+')');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
ok((await title())==='dieta'&&(await st()).settings.kcal===ku&&(await st()).settings.prof.goal==='utrz','zapis celu wraca do sekcji Dieta z nowym celem');
await tap('#sheet .top [data-a=settings]');await p.waitForTimeout(100);ok((await title())==='ustawienia','strzałka Wróć prowadzi do menu Ustawień');
await ctx.close()}

// 2. pominięcie: bez celu kalorii (tylko zjedzone), promocje wyłączone, „Zdjęcie lub opis” schowane do czasu wpisania klucza
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8140/');await p.waitForTimeout(700);
await tap('[data-a=obEnd]');await p.waitForTimeout(200);
ok(!(await open())&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'„Pomiń, ustawię później” zamyka i zapamiętuje zastrzeżenie');
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('kcal zjedzone')&&!sum.includes('zostało')&&!/\/ \d/.test(sum)&&!((((await st())||{}).settings||{}).kcal),'bez wyliczenia: bez celu, w kole zjedzone kcal (decyzja: bez celu, tylko zjedzone)');
ok(sum.includes('Białko')&&!sum.includes('Tłuszcz')&&await p.locator('.sum [data-a=setGoal]').count()===1,'bez celu: białko bez liczby docelowej i przycisk „Ustaw cel”')}
await shot('63-bez-celu');
await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);ok(!nbs(await p.locator('#v').textContent()).includes('Przerywana linia')&&await p.locator('.bars u').count()===0,'Postęp bez celu: wykres kalorii bez linii celu');
await tap('[data-a=tab][data-t=dieta]');await p.waitForTimeout(150);
await p.waitForTimeout(400);ok(await p.locator('.sec h2',{hasText:'Promocje'}).count()===0,'nowa osoba: bez karty promocji w Diecie');
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);
ok(await p.locator('#sheet [data-a=ai]').count()===0&&await p.locator('#sheet [data-a=skan]').count()===1,'Dodaj: tylko „Skanuj kod lub paragon”, bez „Zdjęcie lub opis”');
await shot('64-dodaj-bez-ai');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await p.waitForTimeout(150);
const m=await sheet();ok(['Dieta','Trening','Dane','O aplikacji'].every(x=>m.includes(x))&&await p.locator('#sheet [data-a=settings][data-s]').count()===4,'Ustawienia: cztery sekcje');
ok(m.includes('Bez celu kalorii'),'menu Ustawień: Dieta bez celu kalorii');
await shot('65-ustawienia');
await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
ok(await p.locator('#sheet #aik').count()===0&&await p.locator('#sheet [data-a=aiOn]').count()===1&&await p.locator('#sheet [data-a=promoOn]').count()===1,'Dieta: makro ze zdjęcia i promocje do włączenia');
ok((await p.inputValue('#sk'))===''&&(await p.inputValue('#sp'))===''&&(await p.getAttribute('#sk','placeholder'))==='brak','Dieta: bez celu pola są puste („brak”)');
await shot('66-ustawienia-dieta');
await tap('[data-a=aiOn]');await p.waitForTimeout(150);ok(await p.locator('#sheet #aik').count()===1,'„Włącz” pokazuje pole klucza API');
await p.fill('#aik','sk-ant-test-'+'0'.repeat(24));await tap('[data-a=aiSave]');await p.waitForTimeout(150);
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);ok(await p.locator('#sheet [data-a=ai]').count()===1,'z kluczem „Zdjęcie lub opis” wraca do Dodaj');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=promoOn]');await p.waitForTimeout(300);
ok((await st()).settings.promo===1&&await p.locator('.sec h2',{hasText:'Promocje'}).count()===1,'po włączeniu w Ustawieniach karta promocji jest w Diecie');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('#sheet [data-a=promoOff]');await p.waitForTimeout(200);
ok((await st()).settings.promo===0&&(await title())==='dieta','„Ukryj” wyłącza promocje i zostawia sekcję Dieta otwartą');
// własny cel z Ustawień, potem z powrotem bez celu (puste pola)
await tap('#sheet [data-a=close]');await p.waitForTimeout(150);
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.fill('#sk','2200');await p.fill('#sp','150');await tap('[data-a=saveS]');await p.waitForTimeout(200);
{const sum=nbs(await p.locator('.sum').textContent()),s=await st();ok(sum.includes('2100kcal do celu')&&sum.includes('0 / 2100–2300 kcal')&&sum.includes('0 / min. 150 g')&&await p.locator('.sum [data-a=setGoal]').count()===0&&!s.settings.band&&!s.settings.pr,'własny cel 2200 kcal i 150 g białka: pasmo ± 100 kcal i białko „co najmniej” ('+sum+')')}
await shot('63c-wlasny-cel');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.fill('#sk','700');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok(nbs(await p.locator('#toast').textContent()).includes('poniżej 800 kcal')&&(await st()).settings.kcal===2200&&(await title())==='dieta','własny cel 700 kcal: odmowa, cel bez zmian');
await p.fill('#sk','1000');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===1000&&nbs(await p.locator('#toast').textContent()).includes('Zapisano'),'własny cel 1000 kcal: zapisany z ostrzeżeniem');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.fill('#sk','');await p.fill('#sp','');await tap('[data-a=saveS]');await p.waitForTimeout(200);
ok(nbs(await p.locator('.sum').textContent()).includes('kcal zjedzone')&&(await st()).settings.kcal===0&&(await st()).settings.p===0,'puste pola w Ustawieniach: znowu bez celu');
await tap('.sum [data-a=setGoal]');await p.waitForTimeout(150);ok((await title())==='dieta'&&await p.locator('#sheet [data-a=calcOpen]').count()===1,'„Ustaw cel” otwiera Ustawienia diety z „Policz ze wzoru”');await tap('#sheet [data-a=close]');
await p.evaluate(()=>localStorage.removeItem('fit.ai'));
await ctx.close()}

// 3. osoba poniżej 18 lat: bez propozycji celu
{const{ctx,p}=await mk();const{tap,sheet,st}=helpers(p);
await p.goto('http://localhost:8140/');await p.waitForTimeout(700);
await tap('[data-a=obStart]');await tap('[data-a=obGoal][data-g=red]');await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.fill('#obage','16');await p.fill('#obh','165');await p.fill('#obw','55');
await tap('[data-a=obMove]');await p.waitForTimeout(100);await tap('[data-a=obRes]');await p.waitForTimeout(150);
const t=await sheet();ok(t.includes('Wyliczenia są przygotowane dla dorosłych')&&t.includes('116 111')&&await p.locator('#sk').count()===0,'poniżej 18 lat: bez celu kalorii, telefon zaufania 116 111');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);const s=await st();
ok(s.settings.kcal===0&&s.settings.prof.goal==='red','bez celu kalorii, zapisany tylko profil');
await ctx.close()}

// 4. „Nie liczę kalorii”: od razu plan; nowy plan bez „do nadrobienia” w pierwszym tygodniu, od następnego tak
{const wed=new Date(2026,11,16,10,0,0);const{ctx,p}=await mk(wed);const{tap,title,open,st}=helpers(p);
await p.goto('http://localhost:8140/');await p.waitForTimeout(700);
await tap('[data-a=obStart]');await tap('[data-a=obPlan]');await p.waitForTimeout(150);ok((await title())==='wybierz plan','„Nie liczę kalorii” prowadzi od razu do planu');
await tap('[data-a=obPack][data-i="0"]');await p.waitForTimeout(300);
const rw=n=>p.locator('.plb button',{hasText:n}).textContent();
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
await p.goto('http://localhost:8140/');await p.waitForTimeout(800);
ok(await open()&&(await title())==='ważne','dane sprzed 1.16.0 bez potwierdzenia: tylko arkusz „Ważne”');
await p.locator('[data-a=zdrOk]').click();await p.reload();await p.waitForTimeout(800);
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('2254kcal do celu')&&sum.includes('96 / 2350–2650 kcal')&&sum.includes('18 / min. 160 g'),'osoba z zapisanym celem 2500 kcal (sprzed 1.17.0) go zachowuje, na ekranie jako pasmo ('+sum+')')}
ok(await p.evaluate(()=>import('./core/state.js?v='+document.querySelector('script[type=module]').src.split('?v=')[1]).then(m=>m.S.settings.promo))===1&&await p.locator('.sec h2',{hasText:'Promocje'}).count()===1,'stary zapis bez ustawienia promocji: promocje dalej widoczne');
await ctx.close()}

// 6. podgląd ekranu powitalnego z Ustawień (O aplikacji) u osoby z danymi diety i treningu: trzy kroki, nic się nie zapisuje
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
const D0=new Date(),k=D0.getFullYear()+'-'+String(D0.getMonth()+1).padStart(2,'0')+'-'+String(D0.getDate()).padStart(2,'0');
const SEED={settings:{kcal:2300,p:150,f:75,c:270,rest:90,restM:150,awake:1,promo:0},days:{[k]:{id:k,weight:78,items:[{id:'a',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}]}},foods:{},
  routines:{r1:{id:'r1',o:1,name:'Mój plan A',ex:[{name:'Przysiad',sets:3,reps:'5-8'}]}},
  workouts:{w1:{id:'w1',date:k,name:'Mój plan A',start:Date.now()-2*3600e3,end:Date.now()-3600e3,ex:[{name:'Przysiad',goal:'3 serie po 5-8',reps:'5-8',sets:[{w:'80',r:5,done:true},{w:'80',r:5,done:true}]}]}},favs:{},savedAt:Date.now()};
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);if(!localStorage.getItem('fit.zdr'))localStorage.setItem('fit.zdr','1')},JSON.stringify(SEED));
await p.goto('http://localhost:8140/');await p.waitForTimeout(800);
ok(!(await open()),'osoba z danymi: bez ekranu powitalnego przy starcie');
const before=await p.evaluate(()=>localStorage.getItem('fit.v1')),zdr=await p.evaluate(()=>localStorage.getItem('fit.zdr'));
const go=async()=>{await tap('[data-a=settings]');await p.waitForTimeout(120);await tap('[data-a=settings][data-s=info]');await p.waitForTimeout(120);await tap('#sheet [data-a=ob][data-demo="1"]');await p.waitForTimeout(150)};
await go();
ok(await p.locator('#sheet.full .wel').count()===1&&(await sheet()).includes('Podgląd, nic się nie zapisze')&&(await sheet()).includes('Jedzenie i trening w jednym miejscu'),'O aplikacji, „Ekran powitalny”: powitanie z oznaczeniem podglądu');
await shot('67-podglad-powitania');
await tap('[data-a=obStart]');await p.waitForTimeout(120);ok((await sheet()).includes('Podgląd, nic się nie zapisze'),'kroki też oznaczone jako podgląd');
await tap('[data-a=obGoal][data-g=red]');await p.waitForTimeout(150);
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.fill('#obage','30');await p.fill('#obh','180');await p.fill('#obw','80');
await tap('[data-a=obMove]');await p.waitForTimeout(120);await tap('[data-a=obRes]');await p.waitForTimeout(150);
ok((await title())==='twój cel na start'&&+(await p.inputValue('#sk'))>1500,'wynik celu jak u nowej osoby');
await tap('[data-a=calcSave]');await p.waitForTimeout(150);
ok((await title())==='wybierz plan'&&(await sheet()).includes('Podgląd'),'ostatni krok: wybór planu');
await tap('[data-a=obPack][data-i="0"]');await p.waitForTimeout(300);
ok(!(await open())&&nbs(await p.locator('#toast').textContent()).includes('To był podgląd'),'koniec podglądu: komunikat, że dane są bez zmian');
ok(await p.evaluate(()=>localStorage.getItem('fit.v1'))===before&&await p.evaluate(()=>localStorage.getItem('fit.zdr'))===zdr,'po podglądzie zapis (dieta, waga, plany, treningi, cele) bajt w bajt bez zmian');
// druga droga: „Nie liczę kalorii”, potem „Później”
await go();await tap('#sheet [data-a=obStart]');await tap('#sheet [data-a=obPlan]');await p.waitForTimeout(150);await tap('#sheet [data-a=obEnd]');await p.waitForTimeout(200);
ok(await p.evaluate(()=>localStorage.getItem('fit.v1'))===before,'„Nie liczę kalorii” i „Później” w podglądzie: bez zmian');
// zamknięcie krzyżykiem w połowie podglądu nie psuje zwykłego „Policz ze wzoru”
await go();await tap('[data-a=obStart]');await tap('[data-a=obGoal][data-g=masa]');await p.waitForTimeout(150);await tap('#sheet [data-a=close]');await p.waitForTimeout(150);
ok(await p.evaluate(()=>localStorage.getItem('fit.v1'))===before,'zamknięty w połowie podgląd: bez zmian');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.fill('#obage','30');await p.fill('#obh','180');await p.fill('#obw','78');await p.waitForTimeout(150);
const kp=+(await p.inputValue('#sk'));await tap('[data-a=calcSave]');await p.waitForTimeout(200);
ok((await st()).settings.kcal===kp&&kp!==2300,'po podglądzie „Policz ze wzoru” w Ustawieniach zapisuje cel jak zwykle');
await ctx.close()}

// 7. ciąża i karmienie piersią: jedno pytanie w „Policz ze wzoru”, wtedy bez celu kalorii; „Nie” przywraca propozycję
{const{ctx,p}=await seeded({settings:{kcal:1800,p:120,f:60,c:200,band:[1700,1900],pr:[105,130],rest:90,restM:150,awake:1,promo:0,prof:{goal:'red',sex:'K',act:'siedze',tr:3,by:Y-30,h:165,at:dk(-3)}},
  days:{[dk(0)]:{id:dk(0),weight:65,items:[]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,sheet,st,shot}=helpers(p);
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
{const t=await sheet();ok(t.includes('Na ekranie pasmo 1700–1900 kcal, białko 105–130 g.')&&t.includes('co 4 tygodnie Postęp porówna'),'Ustawienia Diety: pasmo, widełki białka i zapowiedź przeglądu')}
await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
ok(await p.locator('#obpg').isVisible()&&await p.locator('#obpg [aria-pressed=true]').textContent()==='Nie','kobieta: pytanie o ciążę lub karmienie, domyślnie „Nie”');
await tap('#obpg [data-v="1"]');await p.waitForTimeout(150);
ok((await sheet()).includes('W ciąży i podczas karmienia piersią')&&await p.locator('#sk').count()===0,'„Ciąża”: zamiast propozycji tekst o celu z lekarzem lub położną');
await shot('68-ciaza');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.waitForTimeout(100);
ok(await p.locator('#obpg').isHidden()&&await p.locator('#sk').count()===1,'płeć do wzoru „mężczyzna” chowa pytanie i wraca propozycja');
await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.waitForTimeout(100);
ok(await p.locator('#obpg [aria-pressed=true]').textContent()==='Nie'&&await p.locator('#sk').count()===1,'po powrocie do „kobieta” odpowiedź to „Nie”');
await tap('#obpg [data-v="2"]');await p.waitForTimeout(100);ok(await p.locator('#sk').count()===0,'„Karmię”: też bez celu kalorii');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===0&&s.settings.p===0&&!s.settings.band&&!s.settings.pr&&s.settings.prof.preg===2&&!s.settings.prof.at,'zapis przy karmieniu: bez celu kalorii, w profilu preg = 2')}
ok(nbs(await p.locator('#toast').textContent()).includes('Bez celu kalorii'),'komunikat: bez celu kalorii, dziennik i trening działają');
{const t=await sheet();ok(t.includes('karmienie piersią')&&t.includes('W ciąży i podczas karmienia piersią'),'Ustawienia Diety: w profilu karmienie i tekst o celu z lekarzem')}
await tap('#sheet [data-a=close]');await p.waitForTimeout(150);
ok(nbs(await p.locator('.sum').textContent()).includes('kcal zjedzone'),'Dieta: tylko zjedzone kalorie');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
ok(await p.locator('#obpg [aria-pressed=true]').textContent()==='Karmię','„Policz ze wzoru” pamięta odpowiedź');
await tap('#obpg [data-v="0"]');await p.waitForTimeout(100);ok(await p.locator('#sk').count()===1,'„Nie”: propozycja wraca');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===1800&&s.settings.prof.preg===undefined&&s.settings.prof.at===dk(0),'po „Nie” wraca cel ze wzoru 1800 kcal, bez ciąży w profilu')}
await ctx.close()}

// 8. własny cel przy BMI poniżej 18,5: nie niżej niż zapotrzebowanie; bez celu też można
{const{ctx,p}=await seeded({settings:{kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,promo:0,prof:{goal:'utrz',sex:'K',act:'troche',tr:3,by:Y-22,h:168}},
  days:{[dk(0)]:{id:dk(0),weight:50,items:[]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,title,st}=helpers(p);
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.fill('#sk','1600');await tap('[data-a=saveS]');await p.waitForTimeout(150);
const msg=nbs(await p.locator('#toast').textContent()),mn=+((msg.match(/około (\d+) kcal/)||[])[1]);
ok(msg.includes('BMI poniżej 18,5')&&mn===2100&&(await st()).settings.kcal===0&&(await title())==='dieta','BMI 17,7: własny cel 1600 kcal odrzucony, zapotrzebowanie około '+mn+' kcal');
await p.fill('#sk','2100');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===2100,'cel równy zapotrzebowaniu (jak w propozycji) zapisany');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.fill('#sk','');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===0,'przy niedowadze bez celu kalorii też można');
await ctx.close()}

// 9. przegląd celu co 4 tygodnie w Postępie: propozycja jednym stuknięciem, „Poczekaj 4 tygodnie”, sama waga bez dziennika, za wcześnie
const revSeed=o=>{const days={};for(let i=40;i>=0;i--){const k=dk(-i),w=+(77.1+o.kgWk/7*(40-i)+((i%3)-1)*0.15).toFixed(1);
  days[k]={id:k,weight:w,items:o.log?[0,1,2].map(j=>({id:'i'+i+'_'+j,meal:j,name:'Posiłek',g:300,kcal:850,p:47,f:28,c:102})):[]}}
  return{settings:{kcal:2550,p:140,f:85,c:305,band:[2400,2700],pr:[125,155],rest:90,restM:150,awake:1,promo:0,prof:{goal:'red',sex:'M',act:'troche',tr:5,by:Y-30,h:180,at:dk(-o.at)}},days,foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}};
const revH=p=>p.locator('.sec h2',{hasText:'Przegląd celu'}).count();
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:40}));const{tap,st,shot}=helpers(p);
await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);
const v=nbs(await p.locator('#v').textContent());
ok(v.includes('Przegląd celu')&&v.includes('Twoja waga stoi w miejscu, a plan zakłada spadek o 0,4 kg tygodniowo.')&&v.includes('Proponujemy 2350 zamiast 2550 kcal.'),'Postęp: waga stoi przy pełnym dzienniku, propozycja 2350 zamiast 2550 kcal');
ok(await p.locator('[data-a=revOk]').count()===1&&await p.locator('[data-a=revWait]').count()===1,'przyciski „Przyjmij” i „Poczekaj 4 tygodnie”');
await shot('69-przeglad');
await tap('[data-a=revOk]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===2350&&s.settings.prof.k>0.9&&s.settings.prof.k<0.95&&s.settings.prof.at===dk(0)&&JSON.stringify(s.settings.band)==='[2250,2450]','przyjęty przegląd: 2350 kcal, pasmo 2250–2450, mnożnik k '+s.settings.prof.k+', nowa data celu')}
ok(await revH(p)===0&&nbs(await p.locator('#toast').textContent()).includes('Nowy cel: 2350 kcal'),'po przyjęciu karta znika, komunikat z nowym celem');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=calcOpen]');await p.waitForTimeout(150);
ok(+(await p.inputValue('#sk'))===2350,'„Policz ze wzoru” po przeglądzie liczy z nowym mnożnikiem ('+(await p.inputValue('#sk'))+' kcal)');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:40}));const{tap,st}=helpers(p);
await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);await tap('[data-a=revWait]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===2550&&s.settings.prof.next===dk(28)&&await revH(p)===0,'„Poczekaj 4 tygodnie”: cel bez zmian, następny przegląd za 28 dni')}
await p.reload();await p.waitForTimeout(700);await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);
ok(await revH(p)===0,'po ponownym otwarciu karta dalej schowana');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:-0.4,log:0,at:40}));const{tap,st,shot}=helpers(p);
await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);const v=nbs(await p.locator('#v').textContent());
ok(v.includes('Przegląd celu')&&v.includes('Twoja waga spada o 0,4 kg tygodniowo')&&v.includes('Wpisuj posiłki przez 4 tygodnie')&&await p.locator('[data-a=revOk]').count()===0,'sama waga bez dziennika: trend i zachęta do wpisywania posiłków');
await shot('69b-przeglad-sama-waga');
await tap('[data-a=revWait]');await p.waitForTimeout(150);ok((await st()).settings.prof.next===dk(28)&&await revH(p)===0,'„OK” chowa kartę na 4 tygodnie');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:20}));const{tap}=helpers(p);
await tap('[data-a=tab][data-t=postep]');await p.waitForTimeout(200);
ok(await revH(p)===0,'cel ustawiony 20 dni temu: przegląd jeszcze się nie pokazuje');
await ctx.close()}

ok(errs.length===0,'brak błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(2)});
