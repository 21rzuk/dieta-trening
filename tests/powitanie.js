// Test: ekran powitalny bez pytań (dwa przyciski), krótki ekran celu (cel, płeć, przedział wieku, waga; wzrost tylko przy niskiej wadze), osoba poniżej 18 lat,
// własna liczba kalorii, dwie liczby w Ustawieniach, nowy plan bez „do nadrobienia” w pierwszym tygodniu, promocje domyślnie wyłączone, makro ze zdjęcia schowane bez klucza,
// podgląd ekranu powitalnego z O aplikacji bez zapisu, pasmo kalorii i widełki białka, ciąża i karmienie, granice własnego celu, przegląd celu co 4 tygodnie.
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
  await r.p.goto('http://localhost:8123/');await r.p.waitForTimeout(800);return r};

const wzor=(p,o,w)=>p.evaluate(([o,w])=>{const v=document.querySelector('script[type=module]').src.split('?v=')[1];return import('./core/cele.js?v='+v).then(m=>{const x=m.plan(m.fromProf(o,w,new Date().getFullYear()));return{...x,pocz:m.bandPocz(x.kcal,x.floor)}})},[o,w]);
const wyb=(p,k,v)=>`#sheet [data-a=obSet][data-k=${k}][data-v="${v}"]`,tos=async p=>nbs(await p.locator('#toast').textContent());

// 1. nowa osoba: powitanie bez pytań, od razu do pierwszego posiłku; potem cel na jednym ekranie
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
ok(await open()&&await p.locator('#sheet.full .wel').count()===1,'pierwsze uruchomienie: powitanie na cały ekran');
const t0=await sheet();
ok(t0.includes('Trening i makro. Wystarczy.')&&t0.includes('Bez konta. Wpisy zostają w telefonie.')&&await p.locator('#sheet input').count()===0&&await p.locator('#sheet button').count()===4,'powitanie: jedno zdanie, bez pól, cztery przyciski z krzyżykiem i językiem');
ok(t0.includes('nie porada medyczna')&&t0.includes('najpierw zapytaj lekarza'),'powitanie: zastrzeżenie zdrowotne w jednym zdaniu');
{const h=await p.evaluate(()=>[...document.querySelectorAll('[data-a=obGo]')].map(b=>b.getBoundingClientRect().top/innerHeight));ok(h.length===2&&h.every(x=>x>.55),'„Zapisz posiłek” i „Zacznij trening” na dole, przy kciuku ('+h.map(x=>x.toFixed(2)).join(', ')+')')}
await shot('60-powitanie');
await tap('[data-a=obGo][data-t=dieta]');await p.waitForTimeout(250);
ok(['śniadanie','obiad','kolacja'].includes(await title())&&await p.locator('#q').count()===1&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'„Zapisz posiłek”: od razu „Dodaj” dla posiłku o tej porze ('+await title()+')');
await tap('#sheet .top [data-a=close]');await p.waitForTimeout(150);
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('kcal zjedzone')&&!sum.includes('do celu')&&!((((await st())||{}).settings||{}).kcal),'bez celu: w kole zjedzone kcal')}
await p.reload();await p.waitForTimeout(700);ok(!(await open()),'po ponownym otwarciu powitanie się nie pokazuje, choć nic jeszcze nie wpisano');
// cel: trzy stuknięcia i waga
await tap('.sum .setg');await p.waitForTimeout(200);
ok((await title())==='cel kalorii'&&await p.locator('#sheet input:not([type=checkbox]):visible').count()===1&&await p.locator('#sheet [aria-pressed=true]').count()===0&&!(await p.locator('#sk').isVisible())&&!(await p.locator('#obh').isVisible())&&!(await p.locator('#obpg').count()),'cel: jedno pole (waga), nic nie zaznaczone z góry, bez wzrostu i bez pytania o ciążę');
ok((await sheet()).includes('Płeć, tylko do wzoru')&&!(await sheet()).includes('170 kcal')&&(await p.inputValue('#obw'))==='','podpis przy płci, a waga pusta, nie zmyślona');
await shot('60b-cel');
await tap('[data-a=calcSave]');await p.waitForTimeout(100);ok((await tos(p)).includes('Podaj jeszcze: cel (np. schudnąć), płeć, wiek, wagę'),'„Zapisz” bez odpowiedzi mówi, czego brakuje');
await tap(wyb(p,'goal','red'));await tap(wyb(p,'sex','M'));await tap(wyb(p,'age','30'));await p.waitForTimeout(80);
const sz=await p.getAttribute('#obw','placeholder'),pod=()=>p.locator('#sheet .zpr').count(),po0=await pod();
await tap('[data-a=nstep][data-t=obw][data-n="1"]');const w80=await p.inputValue('#obw');await tap('[data-a=nstep][data-t=obw][data-n="1"]');ok(sz==='80'&&w80==='80,5'&&(await p.inputValue('#obw'))==='81',`waga: na szaro zwykła dla płci (${sz}), od niej idzie 0,5 kg`);
ok(po0===1&&await pod()===1,'pod wagą jedno zdanie o przesuwaniu, dopóki nikt nie przesunął ani nie stuknął liczby');
await p.evaluate(()=>{const e=document.querySelector('pas-n[data-t=obw]'),r=e.getBoundingClientRect(),y=r.top+r.height/2,t=x=>new Touch({identifier:7,target:e,clientX:x,clientY:y}),f=(n,x)=>e.dispatchEvent(new TouchEvent(n,{bubbles:true,cancelable:true,touches:n==='touchend'?[]:[t(x)],changedTouches:[t(x)]}));f('touchstart',r.left+20);for(let i=1;i<8;i++)f('touchmove',r.left+20+i*8);f('touchend',r.left+76)});
ok(await pod()===0&&await p.evaluate(()=>localStorage['fit.zpr'])==='1','po pierwszym przesunięciu zdanie znika na zawsze');
await p.fill('#obw','77,1');await p.waitForTimeout(100);
const w1=await wzor(p,{goal:'red',sex:'M',by:Y-37,act:'troche',tr:0},77.1),t2=await sheet();
ok(+(await p.inputValue('#sk'))===w1.kcal&&t2.includes(`Na początek dobrze jest między ${w1.pocz[0]} a ${w1.pocz[1]}. Białko ${w1.p[0]}–${w1.p[1]} g.`),`wynik od razu, bez „Dalej”: ${w1.kcal} kcal, na początek ${w1.pocz.join('–')}`);
ok(t2.includes('Szacunek dla zdrowych dorosłych')&&t2.includes('ustal cel z lekarzem')&&t2.includes('116 123')&&!(await p.locator('#obs').isVisible()),'pod wynikiem: szacunek dla zdrowych dorosłych, a przy „Schudnąć” numer 116 123');
await shot('61-wynik');
await tap(wyb(p,'goal','utrz'));await p.waitForTimeout(80);ok(!(await sheet()).includes('116 123')&&+(await p.inputValue('#sk'))>w1.kcal,'„Utrzymać”: więcej kcal i bez numeru zaufania');await tap(wyb(p,'goal','red'));
await tap(wyb(p,'sex','K'));await p.fill('#obw','55');await p.waitForTimeout(100);
ok(await p.locator('#obh').isVisible()&&!(await p.locator('#sk').isVisible()),'„Schudnąć” przy 55 kg: pytanie o wzrost, bez liczby, dopóki go nie ma');
await p.fill('#obh','176');await p.waitForTimeout(100);ok((await sheet()).includes('Przy BMI poniżej 18,5 proponujemy utrzymanie wagi'),'55 kg i 176 cm: niedowaga, więc utrzymanie zamiast odchudzania');
await shot('61b-niska-waga');
await tap(wyb(p,'sex','M'));await p.fill('#obw','77,1');await p.fill('#obw','77');await p.waitForTimeout(80);ok(!(await p.locator('#obh').isVisible()),'przy 77 kg pytanie o wzrost znika');
await p.fill('#obw','77,1');await tap('#sheet .top [data-a=close]');await p.waitForTimeout(150);await tap('.sum .setg');await p.waitForTimeout(150); // od nowa, bez wzrostu z poprzedniej próby
await tap(wyb(p,'goal','red'));await tap(wyb(p,'sex','M'));await tap(wyb(p,'age','30'));await p.fill('#obw','77,1');await p.waitForTimeout(80);
await tap('[data-a=calcSave]');await p.waitForTimeout(250);
const s1=await st(),td=dk(0);
ok(!(await open())&&s1.settings.kcal===w1.kcal&&s1.settings.p===w1.pm&&s1.settings.f===w1.f&&s1.settings.c===w1.c&&JSON.stringify([s1.settings.band,s1.settings.pr])===JSON.stringify([w1.band,w1.p]),'„Zapisz” zamyka ekran; kcal, białko, tłuszcz i węglowodany jak we wzorze, zwykłe pasmo i widełki białka ('+[s1.settings.kcal,s1.settings.p,s1.settings.f,s1.settings.c].join(' / ')+')');
ok(JSON.stringify(s1.settings.prof)===JSON.stringify({act:'troche',tr:0,goal:'red',sex:'M',by:Y-37,at:td,pocz:w1.pocz}),'profil: środek przedziału wieku, bez zmyślonego wzrostu, szersze pasmo na początek: '+JSON.stringify(s1.settings.prof));
ok(s1.days[td]&&s1.days[td].weight===77.1,'waga 77,1 kg zapisana na dziś');
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes(w1.kcal+'kcal do celu')&&!sum.includes('początek')&&sum.includes(`0 / ${w1.p.join('–')} g`)&&sum.includes(`Tłuszcz 0 / ${w1.f} g`)&&await p.locator('.sum .setg').count()===0,'Dieta: w kole ta sama liczba, którą ktoś przed chwilą zapisał ('+sum+')')}
await shot('63b-dieta-na-poczatek');
ok(await p.locator('.sec h2',{hasText:'Przegląd celu'}).count()===0,'świeży cel: bez przeglądu');
// Postęp: waga dziś jako duża liczba z − i + (1.21.0)
await p.locator('[data-a=kal]').click();await p.locator('[data-a=wagaA]').click();await p.waitForTimeout(150);
ok((await p.inputValue('#wt'))==='77,1'&&nbs(await p.locator('.wst').textContent()).includes('Dzisiejsza jest już zapisana'),'Postęp: waga dziś w dużej liczbie (77,1), z podpisem, że jest zapisana');
await tap('[data-a=nstep][data-t=wt][data-n="1"]');ok((await p.inputValue('#wt'))==='77,2','waga dziś: + o 0,1 kg');
{const b=p.locator('[data-a=nstep][data-t=wt][data-n="1"]');await b.hover();await p.mouse.down();await p.waitForTimeout(1300);await p.mouse.up();await p.waitForTimeout(100);const v=num(await p.inputValue('#wt'));
 ok(v>=77.6&&v<=80,'przytrzymanie + przyspiesza ('+v+')');}
await p.fill('#wt','77,1');await tap('[data-a=saveW]');await p.waitForTimeout(100);ok((await st()).days[td].weight===77.1,'waga zapisana z dużej liczby');
await p.locator('[data-t=dieta]').click();await p.waitForTimeout(100);
// Ustawienia, Dieta: jeden wiersz, a za nim to samo co po stuknięciu koła na Diecie: duża liczba i „Policz od nowa”
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);ok(await p.locator('#sheet input:visible').count()===0&&(await sheet()).includes(`${w1.kcal} kcal dziennie · białko`),'Dieta w Ustawieniach: cel w jednym wierszu, bez pól');await tap('#sheet [data-a=setGoal]');await p.waitForTimeout(150);const z1=await sheet();await tap('#sheet [data-a=close]');await p.waitForTimeout(200);
await tap('.sum .ring');await p.waitForTimeout(150);
ok((await title())==='cel kalorii'&&z1===await sheet()&&+(await p.inputValue('#sk'))===w1.kcal&&await p.locator('#sheet input:not([type=checkbox]):visible').count()===2&&z1.includes(`Na początek dobrze jest między ${w1.pocz[0]} a ${w1.pocz[1]}. Białko ${w1.p.join('–')} g.`),'stuknięcie koła: od razu liczba do zmiany, białko i przedział; z Ustawień to samo');
await shot('66b-ustawienia-cel');
await tap('#sheet [data-a=cel]');await p.waitForTimeout(150);
ok((await title())==='cel kalorii'&&(await p.inputValue('#obw'))==='77,1'&&await p.locator('#sheet [aria-pressed=true]:visible').count()===3&&+(await p.inputValue('#sk'))===w1.kcal,'„Policz od nowa”: odpowiedzi, waga i wynik już są');
ok(await p.locator('#obpg').isHidden(),'płeć do wzoru: mężczyzna, bez pytania o ciążę');
await tap(wyb(p,'sex','X'));await p.waitForTimeout(100);const kx=+(await p.inputValue('#sk'));
await tap(wyb(p,'sex','K'));await p.waitForTimeout(100);const kk=+(await p.inputValue('#sk'));
ok(kk<kx&&kx<w1.kcal,'płeć zmienia wzór: kobieta < średnia < mężczyzna ('+kk+' < '+kx+' < '+w1.kcal+')');
await tap(wyb(p,'sex','M'));await tap(wyb(p,'goal','utrz'));await p.waitForTimeout(100);const ku=+(await p.inputValue('#sk'));
await tap('#obk [data-a=nstep][data-n="1"]');await p.waitForTimeout(80);ok(+(await p.inputValue('#sk'))===ku+50&&(await sheet()).includes('Twoja liczba.'),'wynik można poprawić od razu (+ o 50 kcal)');
await tap(wyb(p,'goal','utrz'));await p.waitForTimeout(80);ok(+(await p.inputValue('#sk'))===ku,'stuknięcie w odpowiedź wraca do wyliczenia');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
{const s=await st();ok(!(await open())&&s.settings.kcal===ku&&s.settings.prof.goal==='utrz'&&s.settings.prof.by===Y-37&&(await tos(p)).includes('Cel: '+ku+' kcal'),'zapisany nowy cel ('+ku+' kcal), rok urodzenia bez zmian')}
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('#sheet .top [data-a=settings]');await p.waitForTimeout(100);ok((await title())==='ustawienia','strzałka Wróć prowadzi do menu Ustawień');
await ctx.close()}

// 2. bez celu kalorii (tylko zjedzone), „Zacznij trening”, promocje wyłączone, „Zdjęcie lub opis” schowane do czasu wpisania klucza
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obGo][data-t=trening]');await p.waitForTimeout(250);
ok(!(await open())&&await p.locator('#v [data-a=zpNew]').count()>0&&await p.locator('#v .tr-gp').count()===3&&!!(await p.evaluate(()=>localStorage.getItem('fit.zdr'))),'„Zacznij trening”: zakładka Trening z „Mam swój plan” i trzema gotowymi planami');
await shot('62-trening-pusty');await tap('#nav [data-t=dieta]');await p.waitForTimeout(150);
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('Białko')&&!sum.includes('Tłuszcz')&&await p.locator('.sum .setg').count()===1,'bez celu: białko bez liczby docelowej i przycisk „Policz cel kalorii”')}
await shot('63-bez-celu');
await tap('[data-a=kal]');await p.waitForTimeout(200);ok(!/kalori/i.test(nbs(await p.locator('#sheet').textContent())),'Kalendarz bez celu: nic o kaloriach');await p.locator('#sheet .top [data-a=close]').click();await p.waitForTimeout(150);
await tap('[data-a=tab][data-t=dieta]');await p.waitForTimeout(150);
await p.waitForTimeout(400);ok(await p.locator('.sec h2',{hasText:'Promocje'}).count()===0,'nowa osoba: bez karty promocji w Diecie');
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);
ok(await p.locator('#sheet [data-a=ai]').count()===0&&await p.locator('#sheet [data-a=skan]').count()===1,'Dodaj: tylko „Skanuj kod lub paragon”, bez „Zdjęcie lub opis”');
await shot('64-dodaj-bez-ai');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await p.waitForTimeout(150);
const m=await sheet();ok(['Dieta','Dane','O aplikacji'].every(x=>m.includes(x))&&await p.locator('#sheet [data-a=settings][data-s]').count()===3,'Ustawienia: trzy sekcje, bez Treningu');
ok(m.includes('Bez celu kalorii'),'menu Ustawień: Dieta bez celu kalorii');
await shot('65-ustawienia');
await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);
ok(await p.locator('#sheet #aik,#sheet [data-a=aiOn]').count()===0&&await p.locator('#sheet [data-a=promoOn]').count()===1,'Dieta: promocje do włączenia, bez klucza API');
ok(await p.locator('#sheet #sk').count()===0&&/Cel kalorii\s*Bez celu/.test(await sheet()),'Dieta: bez celu jeden wiersz „Bez celu”, bez pustych pól');
await shot('66-ustawienia-dieta');
await tap('#sheet .top [data-a=settings]');await tap('[data-a=settings][data-s=info]');ok(!/klucz|uwagi/i.test(await sheet()),'O aplikacji: bez klucza i strony na uwagi, jest „Dla zaawansowanych”');await tap('[data-a=settings][data-s=zaaw]');await p.waitForTimeout(150);await shot('66-zaawansowane');
await tap('[data-a=aiOn]');await p.waitForTimeout(150);ok(await p.locator('#sheet #aik').count()===1,'„Makro ze zdjęcia” pokazuje pole klucza API');await tap('#sheet .top [data-a=settings]');ok(await p.locator('#sheet [data-a=aiOn]').count()===1,'strzałka wraca o jeden arkusz');await tap('[data-a=aiOn]');
await p.fill('#aik','sk-ant-test-'+'0'.repeat(24));await tap('[data-a=aiSave]');await p.waitForTimeout(150);
await tap('[data-a=add][data-m="0"]');await p.waitForTimeout(150);ok(await p.locator('#sheet [data-a=ai]').count()===1,'z kluczem „Zdjęcie lub opis” wraca do Dodaj');await tap('#sheet [data-a=close]');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('[data-a=promoOn]');await p.waitForTimeout(300);
ok((await st()).settings.promo===1&&await p.locator('.sec h2',{hasText:'Promocje'}).count()===0,'włączone w Ustawieniach promocje nie zajmują miejsca na Diecie');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('#sheet [data-a=promoOff]');await p.waitForTimeout(200);
ok((await st()).settings.promo===0&&(await title())==='dieta','„Ukryj” wyłącza promocje i zostawia sekcję Dieta otwartą');
// własna liczba: z ekranu celu do Ustawień, potem z powrotem bez celu (puste pola)
await tap('#sheet [data-a=close]');await p.waitForTimeout(150);
await tap('.sum .setg');await p.waitForTimeout(150);await tap('#obs');await p.waitForTimeout(150);ok((await title())==='cel kalorii'&&await p.inputValue('#sk')===''&&await p.locator('#obw,[data-a=celN]').count()===0,'„Mam swoją liczbę” prowadzi do jednej dużej liczby');
await p.fill('#sk','2200');await p.fill('#sp','150');await tap('[data-a=saveS]');await p.waitForTimeout(200);
{const sum=nbs(await p.locator('.sum').textContent()),s=await st();ok(sum.includes('2200kcal do celu')&&sum.includes('0 / 150 g')&&await p.locator('.sum .setg').count()===0&&!s.settings.band&&!s.settings.pr,'własny cel 2200 kcal i 150 g białka: w kole 2200 kcal i białko „co najmniej” ('+sum+')');
ok(s.settings.f===75&&s.settings.c===230,'tłuszcz i węglowodany wyliczone z kalorii i białka: 75 i 230 g ('+s.settings.f+', '+s.settings.c+')')}
await shot('63c-wlasny-cel');
await tap('.sum .ring');await p.fill('#sk','700');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await tos(p)).includes('poniżej 800 kcal')&&(await st()).settings.kcal===2200&&(await title())==='cel kalorii','własny cel 700 kcal: odmowa, cel bez zmian');
await p.fill('#sk','1000');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===1000&&(await tos(p)).includes('Cel: 1000 kcal. Poniżej 1200'),'własny cel 1000 kcal: zapisany z ostrzeżeniem');
await tap('.sum .ring');await tap('[data-a=celN]');await p.waitForTimeout(200);
{const s=await st();ok(nbs(await p.locator('.sum').textContent()).includes('kcal zjedzone')&&s.settings.kcal===0&&s.settings.p===0&&s.settings.f===0&&s.settings.c===0,'„Bez celu”: znowu same zjedzone kalorie')}
await tap('#toast button');await p.waitForTimeout(150);ok((await st()).settings.kcal===1000,'„Cofnij” przywraca cel');
await p.evaluate(()=>localStorage.removeItem('fit.ai'));
await ctx.close()}

// 2b. cel z makro wpisanym ręcznie w starszej wersji: zapis bez zmian go nie rusza, zmiana kalorii liczy resztę od nowa
{const{ctx,p}=await seeded({settings:{kcal:2500,p:160,f:80,c:280,rest:90,restM:150,awake:1,promo:0},days:{[dk(-1)]:{id:dk(-1),items:[{id:'a',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,st}=helpers(p);
await tap('.sum .ring');await tap('[data-a=saveS]');await p.waitForTimeout(150);
{const s=(await st()).settings;ok(s.kcal===2500&&s.p===160&&s.f===80&&s.c===280,'własne makro ze starszej wersji zostaje po „Zapisz” bez zmian')}
await tap('.sum .ring');await p.fill('#sk','2200');await tap('[data-a=saveS]');await p.waitForTimeout(150);
{const s=(await st()).settings;ok(s.kcal===2200&&s.p===160&&s.f===75&&s.c===220,'po zmianie kalorii tłuszcz i węglowodany liczą się od nowa ('+s.f+', '+s.c+')')}
await ctx.close()}

// 2c. zmiana samych kalorii nie rusza widełek białka (wynikają z masy ciała); znikają dopiero, gdy ktoś zmieni samo białko (próba sprzedaży, 23 gru)
{const{ctx,p}=await seeded({settings:{kcal:2500,p:145,f:85,c:290,band:[2350,2650],pr:[125,160],rest:90,restM:150,awake:1,promo:0,prof:{goal:'utrz',sex:'M',act:'troche',tr:3,by:Y-30,h:178,at:dk(-3)}},days:{[dk(0)]:{id:dk(0),weight:80,items:[]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,st}=helpers(p),sum=async()=>nbs(await p.locator('.sum').textContent());
await tap('.sum .ring');await p.fill('#sk','2300');await tap('[data-a=saveS]');await p.waitForTimeout(150);
{const s=(await st()).settings;ok(s.kcal===2300&&s.p===145&&JSON.stringify(s.pr)==='[125,160]'&&(await sum()).includes('0 / 125–160 g'),'zmiana samych kalorii: białko dalej 125–160 g ('+await sum()+')')}
await tap('.sum .ring');await p.fill('#sp','150');await tap('[data-a=saveS]');await p.waitForTimeout(150);
{const s=(await st()).settings;ok(s.kcal===2300&&s.p===150&&!s.pr&&(await sum()).includes('0 / 150 g'),'zmiana białka: własna liczba zamiast widełek')}
await ctx.close()}

// 3. osoba poniżej 18 lat: bez propozycji celu
{const{ctx,p}=await mk();const{tap,sheet,st}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obGo][data-t=trening]');await p.waitForTimeout(200);await tap('#nav [data-t=dieta]');await p.waitForTimeout(150);await tap('.sum .setg');await tap(wyb(p,'goal','red'));await tap(wyb(p,'age','17'));await p.waitForTimeout(150);
const t=await sheet();ok(t.includes('Wyliczenia są przygotowane dla dorosłych')&&t.includes('116 111')&&!(await p.locator('#sk').isVisible())&&!(await p.locator('#obs').isVisible()),'„Do 17”: bez celu kalorii, telefon zaufania 116 111, bez pytania o resztę');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);const s=await st();
ok(s.settings.kcal===0&&s.settings.prof.goal==='red'&&s.settings.prof.by===Y-16,'„Zapisz bez celu”: zapisany tylko profil');
await ctx.close()}

// 4. nowy plan bez „do nadrobienia” w pierwszym tygodniu, od następnego tak
{const wed=new Date(2026,11,16,10,0,0);const{ctx,p}=await mk(wed);const{tap,title,open,st}=helpers(p);
await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
await tap('[data-a=obGo][data-t=trening]');await p.waitForTimeout(200);await tap('#v [data-a=addPack][data-i="1"]');await p.waitForTimeout(300);if(await open()){await tap('#sheet .top [data-a=close]');await p.waitForTimeout(200)}
{const rs=Object.values((await st()).routines);ok(rs.length===4&&rs.every(x=>x.c==='2026-12-16'),'gotowy plan: 4 treningi z datą dodania')}
const rw=n=>p.locator('.plb button',{hasText:n}).textContent();
ok(/dziś/i.test(await rw('Góra A'))&&/pon/i.test(await rw('Dół B'))&&!(await rw('Dół B')).includes('do nadrobienia'),'środa, plan dodany dziś: zaczyna się dziś, a trening z poniedziałku nie jest „do nadrobienia”');
await p.locator('[data-t=dieta]').click();ok(await p.locator('.row',{hasText:'Do nadrobienia'}).count()===0,'Dieta: bez karty „Do nadrobienia”');
await ctx.clock.setFixedTime(new Date(2026,11,23,10,0,0));await p.reload();await p.waitForTimeout(700);
ok(!(await open()),'tydzień później bez ekranu powitalnego');
await p.locator('[data-t=trening]').click();
ok((await rw('Dół B')).includes('do nadrobienia'),'od następnego tygodnia plan liczy zaległości jak zwykle (Dół B z poniedziałku)');
await ctx.close()}

// 4b. to samo po angielsku: klucze odpowiedzi nie mogą się przetłumaczyć razem z napisami (tools/en.js podmienia też krótkie słowa w kodzie)
{const{ctx,p}=await mk();const{tap,sheet,open}=helpers(p);
await p.goto('http://localhost:8123/en/');await p.waitForTimeout(800);let po=await sheet();await tap('[data-a=obGo][data-t=trening]');await p.waitForTimeout(200);await tap('#nav [data-t=dieta]');await p.waitForTimeout(150);await tap('.sum .setg');await tap('[data-a=calcSave]');await p.waitForTimeout(100);po+=await tos(p);
await tap(wyb(p,'goal','red'));await tap(wyb(p,'sex','K'));await tap(wyb(p,'age','30'));await p.fill('#obw','55');await p.waitForTimeout(80);await tap('[data-a=calcSave]');await p.waitForTimeout(100);po+=await tos(p);await p.fill('#obh','165');await p.waitForTimeout(80);po+=await sheet();const k=+(await p.inputValue('#sk'));
await tap('[data-a=calcSave]');await p.waitForTimeout(250);po+=await tos(p)+nbs(await p.locator('.sum').textContent());
ok(!(await open())&&k>1200&&/Goal/i.test(po)&&po.includes('kcal to goal')&&!/[ąćęłńóśźż]|\bcel\b/i.test(po.replace('Wersja polska','')),'po angielsku: cel policzony ('+k+' kcal) i zapisany, żadnego polskiego słowa '+(po.match(/.{0,30}[ąćęłńóśźż].{0,30}/i)||''));await ctx.close()}

// 5. osoba z danymi sprzed 1.16.0: bez ekranu powitalnego i bez okna z zastrzeżeniem; promocje zostają włączone
{const{ctx,p}=await mk();const{title,open,st}=helpers(p);
const D0=new Date(),k=D0.getFullYear()+'-'+String(D0.getMonth()+1).padStart(2,'0')+'-'+String(D0.getDate()).padStart(2,'0');
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify({settings:{kcal:2500,p:160,f:80,c:280,rest:90,restM:150,awake:1},days:{[k]:{id:k,items:[{id:'a',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}));
await p.goto('http://localhost:8123/');await p.waitForTimeout(800);
ok(!(await open()),'dane sprzed 1.16.0: żadnego okna na starcie, zastrzeżenie jest w Ustawieniach');
{const sum=nbs(await p.locator('.sum').textContent());ok(sum.includes('2404kcal do celu')&&sum.includes('18 / 160 g'),'osoba z zapisanym celem 2500 kcal (sprzed 1.17.0) go zachowuje ('+sum+')')}
ok(await p.evaluate(()=>import('./core/state.js?v='+document.querySelector('script[type=module]').src.split('?v=')[1]).then(m=>m.S.settings.promo))===1,'stary zapis bez ustawienia promocji: promocje dalej włączone');
await ctx.close()}

// 6. podgląd ekranu powitalnego z Ustawień (O aplikacji) u osoby z danymi diety i treningu: trzy kroki, nic się nie zapisuje
{const{ctx,p}=await mk();const{tap,title,open,sheet,st,shot}=helpers(p);
const D0=new Date(),k=D0.getFullYear()+'-'+String(D0.getMonth()+1).padStart(2,'0')+'-'+String(D0.getDate()).padStart(2,'0');
const SEED={settings:{kcal:2300,p:150,f:75,c:270,rest:90,restM:150,awake:1,promo:0},days:{[k]:{id:k,weight:78,items:[{id:'a',meal:0,name:'Skyr naturalny',g:150,kcal:96,p:18,f:0,c:6}]}},foods:{},
  routines:{r1:{id:'r1',o:1,name:'Mój plan A',ex:[{name:'Przysiad',sets:3,reps:'5-8'}]}},
  workouts:{w1:{id:'w1',date:k,name:'Mój plan A',start:Date.now()-2*3600e3,end:Date.now()-3600e3,ex:[{name:'Przysiad',goal:'3 serie po 5-8',reps:'5-8',sets:[{w:'80',r:5,done:true},{w:'80',r:5,done:true}]}]}},favs:{},savedAt:Date.now()};
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);if(!localStorage.getItem('fit.zdr'))localStorage.setItem('fit.zdr','1')},JSON.stringify(SEED));
await p.goto('http://localhost:8123/');await p.waitForTimeout(800);
ok(!(await open()),'osoba z danymi: bez ekranu powitalnego przy starcie');
const before=await p.evaluate(()=>localStorage.getItem('fit.v1')),zdr=await p.evaluate(()=>localStorage.getItem('fit.zdr'));
const go=async()=>{await tap('[data-a=settings]');await p.waitForTimeout(120);await tap('[data-a=settings][data-s=info]');await p.waitForTimeout(120);await tap('#sheet [data-a=ob][data-demo="1"]');await p.waitForTimeout(150)};
await go();
ok(await p.locator('#sheet.full .wel').count()===1&&(await sheet()).includes('Podgląd, nic się nie zapisze')&&(await sheet()).includes('Trening i makro. Wystarczy.'),'O aplikacji, „Ekran powitalny”: powitanie z oznaczeniem podglądu');
await shot('67-podglad-powitania');
for(const t of['dieta','trening']){await tap(`[data-a=obGo][data-t=${t}]`);await p.waitForTimeout(250);
 ok(!(await open())&&(await tos(p)).includes('To był podgląd')&&await p.evaluate(()=>localStorage.getItem('fit.v1'))===before&&await p.evaluate(()=>localStorage.getItem('fit.zdr'))===zdr,'przycisk w podglądzie ('+t+'): zamyka, zapis bajt w bajt bez zmian');if(t==='dieta')await go()}
await ctx.close()}

// 7. ciąża i karmienie piersią: jedno pytanie w „Policz od nowa”, wtedy bez celu kalorii; „Nie” przywraca propozycję
{const{ctx,p}=await seeded({settings:{kcal:1800,p:120,f:60,c:200,band:[1700,1900],pr:[105,130],rest:90,restM:150,awake:1,promo:0,prof:{goal:'red',sex:'K',act:'siedze',tr:3,by:Y-30,h:165,at:dk(-3)}},
  days:{[dk(0)]:{id:dk(0),weight:65,items:[]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,sheet,st,shot}=helpers(p);
await tap('.sum .ring');await p.waitForTimeout(150);
{const t=await sheet();ok(t.includes('W celu od 1700 do 1900 kcal. Białko 105–130 g.'),'pod liczbą: pasmo i widełki białka')}
await tap('#obk [data-a=nstep][data-n="-1"]');await p.waitForTimeout(80);ok((await sheet()).includes('W celu od 1650 do 1850 kcal. Białko 105–130 g.'),'po zmianie liczby przedział zmienia się od razu, widełki białka zostają');
await tap('#sheet [data-a=cel]');await p.waitForTimeout(150);
ok(await p.locator('#obpg').isVisible()&&await p.locator('#obpg [aria-pressed=true]').textContent()==='Nie','kobieta: pytanie o ciążę lub karmienie, domyślnie „Nie”');
await tap('#obpg [data-v="1"]');await p.waitForTimeout(150);
ok((await sheet()).includes('W ciąży i podczas karmienia piersią')&&!(await p.locator('#sk').isVisible()),'„Ciąża”: zamiast propozycji tekst o celu z lekarzem lub położną');
await shot('68-ciaza');
await tap('[data-a=obSet][data-k=sex][data-v=M]');await p.waitForTimeout(100);
ok(await p.locator('#obpg').isHidden()&&await p.locator('#sk').isVisible(),'płeć do wzoru „mężczyzna” chowa pytanie i wraca propozycja');
await tap('[data-a=obSet][data-k=sex][data-v=K]');await p.waitForTimeout(100);
ok(await p.locator('#obpg [aria-pressed=true]').textContent()==='Nie'&&await p.locator('#sk').isVisible(),'po powrocie do „kobieta” odpowiedź to „Nie”');
await tap('#obpg [data-v="2"]');await p.waitForTimeout(100);ok(!(await p.locator('#sk').isVisible()),'„Karmię”: też bez celu kalorii');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===0&&s.settings.p===0&&!s.settings.band&&!s.settings.pr&&s.settings.prof.preg===2&&!s.settings.prof.at,'zapis przy karmieniu: bez celu kalorii, w profilu preg = 2')}
ok(nbs(await p.locator('#toast').textContent()).includes('Bez celu kalorii'),'komunikat: bez celu kalorii, dziennik i trening działają');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await p.waitForTimeout(150);ok((await sheet()).includes('W ciąży i podczas karmienia piersią'),'Ustawienia Diety: tekst o celu z lekarzem');await tap('#sheet [data-a=close]');await p.waitForTimeout(150);
ok(nbs(await p.locator('.sum').textContent()).includes('kcal zjedzone'),'Dieta: tylko zjedzone kalorie');
await tap('[data-a=settings]');await tap('[data-a=settings][data-s=dieta]');await tap('#sheet [data-a=setGoal]');await p.waitForTimeout(150);
ok(await p.locator('#obpg [aria-pressed=true]').textContent()==='Karmię','„Policz od nowa” pamięta odpowiedź');
await tap('#obpg [data-v="0"]');await p.waitForTimeout(100);ok(await p.locator('#sk').isVisible(),'„Nie”: propozycja wraca');
await tap('[data-a=calcSave]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===1800&&s.settings.prof.preg===undefined&&s.settings.prof.at===dk(0),'po „Nie” wraca cel ze wzoru 1800 kcal, bez ciąży w profilu')}
await ctx.close()}

// 8. własny cel przy BMI poniżej 18,5: nie niżej niż zapotrzebowanie; bez celu też można
{const{ctx,p}=await seeded({settings:{kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,promo:0,prof:{goal:'utrz',sex:'K',act:'troche',tr:3,by:Y-22,h:168}},
  days:{[dk(0)]:{id:dk(0),weight:50,items:[]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()});const{tap,title,st}=helpers(p);
await tap('.sum .ring');await p.waitForTimeout(150);await p.fill('#sk','1600');await tap('[data-a=calcSave]');await p.waitForTimeout(150);
const msg=nbs(await p.locator('#toast').textContent()),mn=+((msg.match(/około (\d+) kcal/)||[])[1]);
ok(msg.includes('BMI poniżej 18,5')&&mn===2100&&(await st()).settings.kcal===0&&(await title())==='cel kalorii','BMI 17,7: własny cel 1600 kcal odrzucony, zapotrzebowanie około '+mn+' kcal');
await p.fill('#sk','2100');await tap('[data-a=calcSave]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===2100,'cel równy zapotrzebowaniu (jak w propozycji) zapisany');
await tap('.sum .ring');await p.fill('#sk','');await tap('[data-a=saveS]');await p.waitForTimeout(150);
ok((await st()).settings.kcal===0,'przy niedowadze bez celu kalorii też można');
await ctx.close()}

// 9. przegląd celu co 4 tygodnie w Postępie: propozycja jednym stuknięciem, „Poczekaj 4 tygodnie”, sama waga bez dziennika, za wcześnie
const revSeed=o=>{const days={};for(let i=40;i>=0;i--){const k=dk(-i),w=+(77.1+o.kgWk/7*(40-i)+((i%3)-1)*0.15).toFixed(1);
  days[k]={id:k,weight:w,items:o.log?[0,1,2].map(j=>({id:'i'+i+'_'+j,meal:j,name:'Posiłek',g:300,kcal:o.je||850,p:47,f:28,c:102})):[]}}
  return{settings:{kcal:2550,p:140,f:85,c:305,band:[2400,2700],pr:[125,155],rest:90,restM:150,awake:1,promo:0,prof:{goal:'red',sex:'M',act:'troche',tr:5,by:Y-30,h:180,at:dk(-o.at)}},days,foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}};
const revH=async p=>{if(!await p.locator('#shade.on').count()){await p.locator('[data-a=kal]').first().click();await p.waitForTimeout(250);const n=await p.locator('#sheet h2',{hasText:'Przegląd celu'}).count();await p.locator('#sheet .top [data-a=close]').click();await p.waitForTimeout(150);return n}return p.locator('#sheet h2',{hasText:'Przegląd celu'}).count()};
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:40}));const{tap,st,shot}=helpers(p);
await tap('[data-a=kal]');await p.waitForTimeout(200);
const v=nbs(await p.locator('#sheet').textContent());
ok(v.includes('Przegląd celu')&&v.includes('Twoja waga stoi w miejscu, a plan zakłada spadek o 0,4 kg tygodniowo.')&&v.includes('Proponujemy 2350 zamiast 2550 kcal.'),'Postęp: waga stoi przy pełnym dzienniku, propozycja 2350 zamiast 2550 kcal');
ok(await p.locator('[data-a=revOk]').count()===1&&await p.locator('[data-a=revWait]').count()===1,'przyciski „Przyjmij” i „Poczekaj 4 tygodnie”');
await shot('69-przeglad');
await tap('[data-a=revOk]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===2350&&s.settings.prof.k>0.9&&s.settings.prof.k<0.95&&s.settings.prof.at===dk(0)&&JSON.stringify(s.settings.band)==='[2250,2450]','przyjęty przegląd: 2350 kcal, pasmo 2250–2450, mnożnik k '+s.settings.prof.k+', nowa data celu')}
ok(await revH(p)===0&&nbs(await p.locator('#toast').textContent()).includes('Nowy cel: 2350 kcal'),'po przyjęciu karta znika, komunikat z nowym celem');
await tap('#nav [data-t=dieta]');await tap('.sum .ring');await tap('#sheet [data-a=cel]');await p.waitForTimeout(150);
ok(+(await p.inputValue('#sk'))===2350,'„Policz od nowa” po przeglądzie liczy z nowym mnożnikiem ('+(await p.inputValue('#sk'))+' kcal)');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:40}));const{tap,st}=helpers(p);
await tap('[data-a=kal]');await p.waitForTimeout(200);await tap('[data-a=revWait]');await p.waitForTimeout(200);
{const s=await st();ok(s.settings.kcal===2550&&s.settings.prof.next===dk(28)&&await revH(p)===0,'„Poczekaj 4 tygodnie”: cel bez zmian, następny przegląd za 28 dni')}
await p.reload();await p.waitForTimeout(700);await tap('[data-a=kal]');await p.waitForTimeout(200);
ok(await revH(p)===0,'po ponownym otwarciu karta dalej schowana');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:-0.4,log:1,je:700,at:40}));const{tap}=helpers(p);
await tap('[data-a=kal]');await p.waitForTimeout(200);const v=nbs(await p.locator('#sheet').textContent());
ok(/Twoja waga spada o 0,4 kg tygodniowo, zgodnie z planem\. Jesz średnio 2100 kcal\. Przy 2550 waga (przestałaby spadać|spadałaby wolniej niż w planie), dlatego na razie proponujemy \d+\./.test(v)&&!v.includes('a plan zakłada'),'waga idzie zgodnie z planem przy mniejszym jedzeniu: karta mówi, dlaczego proponuje mniej');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:-0.4,log:0,at:40}));const{tap,st,shot}=helpers(p);
await tap('[data-a=kal]');await p.waitForTimeout(200);const v=nbs(await p.locator('#sheet').textContent());
ok(v.includes('Przegląd celu')&&v.includes('Twoja waga spada o 0,4 kg tygodniowo')&&v.includes('Wpisuj posiłki przez 4 tygodnie')&&await p.locator('[data-a=revOk]').count()===0,'sama waga bez dziennika: trend i zachęta do wpisywania posiłków');
await shot('69b-przeglad-sama-waga');
await tap('[data-a=revWait]');await p.waitForTimeout(150);ok((await st()).settings.prof.next===dk(28)&&await revH(p)===0,'„OK” chowa kartę na 4 tygodnie');
await ctx.close()}
{const{ctx,p}=await seeded(revSeed({kgWk:0,log:1,at:20}));const{tap}=helpers(p);
await tap('[data-a=kal]');await p.waitForTimeout(200);
ok(await revH(p)===0,'cel ustawiony 20 dni temu: przegląd jeszcze się nie pokazuje');
await ctx.close()}

ok(errs.length===0,'brak błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.log('CRASH',e.message);process.exit(2)});
