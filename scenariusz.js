// Pierwsze przejście: czy wszystko działa, droga paragonu z wklejonego tekstu, dotyk i klawiatura.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot,sh,UDID,dotyk}=P,{tap,gdzie,suw}=G;
await P.serwuj('main');await P.palec.jest(240000);await P.strona.jest(240000);await P.palec.wyslij({op:'sciezka',p:[[{x:390,y:60,t:0},{x:390,y:60,t:.06}]]},150000);await sleep(400);await G.laduj(); // stuknięcie zamyka dymek po poprzednim przebiegu
log('przeglądarka',await js(()=>({ua:navigator.userAgent,w:innerWidth,h:innerHeight,sw:'switch' in HTMLInputElement.prototype,dpr:devicePixelRatio,gora:getComputedStyle(document.documentElement).getPropertyValue('--sat'),vv:visualViewport.height,ver:document.querySelector('script[type=module]')?.src})));
await G.dane();await G.laduj();await sleep(800);await shot('dieta');await G.bledy();
await tap('[data-a=add][data-m="0"]');await shot('dodaj');
await tap('[data-a=skan]',0,{po:1200});await shot('skan');await G.pytanie();await shot('skan-po-pytaniu');log('skan',await js(()=>document.querySelector('#sheet').innerText.slice(0,300)));
await tap('.skt [data-k=paragon]');await shot('paragon');
const PAR=`SKLEP TESTOWY SP. Z O.O.\nPARAGON FISKALNY\nSerekWiejski200g C 1 x2,99 2,99C\nJogNaturalny400g C 2 x3,49 6,98C\nBanany luz C 0,850 x5,99 5,09C\nMigdałyŁusk200g C 1 x9,99 9,99C\nZorblax Kwiku 90g B 1 x4,00 4,00B\nPierś z kurczaka C 0,612 x24,99 15,29C\nRyż biały 1kg B 1 x5,49 5,49B\nMlekoUHT 2% C 1 x3,29 3,29C\nChleb żytni C 1 x4,99 4,99C\nSerGouda plast C 1 x6,99 6,99C\nPłyn do naczyń 1l A 1 x6,99 6,99A\nSUMA PLN 67,10\n${G.D(-1)} 12:00`;
log('schowek',await G.schowek(PAR));
const wk=await tap('[data-a=parPaste]',0,{po:1300});await shot('po-wklej');
await G.xy(wk.x,wk.y-48);await sleep(1800); // dymek „Wklej” iOS pokazuje 48 pt nad palcem, a strona stoi, dopóki jest na ekranie
await shot('po-dymku');log('arkusz',await js(()=>document.querySelector('#sheet .top')?.innerText));
if(!await js(()=>!!document.querySelector('#parok'))){await js(t=>{document.querySelector('#prt').value=t},PAR);await tap('[data-a=parGo]',0,{po:2000})}
await shot('sprawdz');
// przewijanie palcem zaczętym na propozycji
const chip=await gdzie('.prc button',1),s0=await js(()=>document.querySelector('#sheet').scrollTop);log('propozycja',chip);
await suw(chip.x,chip.y+0,chip.x,chip.y-220,220);await sleep(900);log('przewinięcie z propozycji',s0,'→',await js(()=>document.querySelector('#sheet').scrollTop),'zaznaczone',await js(()=>[...document.querySelectorAll('.prc [aria-pressed=true]')].length));await shot('po-przewinieciu');
await suw(200,600,200,820,220);await sleep(900);
await tap('.prc button',1);log('po stuknięciu w propozycję',await js(()=>[...document.querySelectorAll('.prc [aria-pressed=true]')].map(b=>b.textContent)));await shot('po-wyborze');
await tap('#parok',0,{po:900});await shot('kupione');log('po dodaniu',await js(()=>document.querySelector('#sheet .top')?.innerText+' | '+document.querySelector('#fl')?.innerText.slice(0,200)));
for(let i=0;i<3;i++){await tap('#fl .qadd',i,{po:450});log('+ nr '+i,(await G.stan()).days[G.D(0)]?.items.map(x=>x.name+' '+x.g))}
await shot('po-plusach');await G.bledy();
// klawiatura w szukaniu
await tap('#q',0,{po:1200});log('klawiatura',await G.klaw(),await js(()=>({kb:document.body.className,vv:visualViewport.height,ih:innerHeight,kbv:getComputedStyle(document.documentElement).getPropertyValue('--kb')})));await shot('szukaj-klawiatura');
await pilot('pisz',{t:'skyr'});await sleep(900);await shot('skyr');await G.bledy()};
