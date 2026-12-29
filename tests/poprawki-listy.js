// Lista ze zdania, na której ktoś coś poprawił (usunął rzecz, zmienił gramy, zamienił produkt), nie wraca do pierwszej,
// gdy zmieni się posiłek w tytule „Dodaj”, gdy dopiero wtedy dojdzie duża baza albo gdy ktoś dopisze coś do zdania. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/poprawki-listy.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const otworz=async tekst=>{const c=await br.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,locale:'pl-PL',serviceWorkers:'block'}),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errs.push(e.message));
  let baza;const cz=new Promise(r=>baza=r);await p.route('**/produkty.txt*',async r=>{await cz;await r.continue()});
  await p.clock.install({time:new Date(2026,10,18,13,30)});await p.goto(U);await p.clock.runFor(1500);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(900)},lista=()=>p.evaluate(()=>[...document.querySelectorAll('#zdl .row.it')].map(r=>r.querySelector('.qx').firstChild.textContent+' '+r.querySelector('pas-n b').textContent).join(', '));
  const gramy=async(j,o)=>{const b=await p.locator(`#zdl pas-n[data-j="${j}"]`).boundingBox(),s=await c.newCDPSession(p),x=b.x+b.width/2,y=b.y+b.height/2,t=(type,X)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x:X,y}]});await t('touchStart',x);for(let i=1;i<=12;i++){await t('touchMove',x+i*o);await p.clock.runFor(30)}await t('touchEnd');await p.clock.runFor(900)};
  const doszla=async()=>{baza();for(let i=0;i<60;i++){await p.waitForTimeout(100);await p.clock.runFor(300)}};
  const zapis=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).days).flatMap(d=>d.items).map(i=>i.meal+' '+i.name+' '+(i.g?Math.round(i.g):i.kcal+' kcal')).join(', '));
  await tap('[data-a=obGo][data-t=dieta]');await p.fill('#q',tekst);await p.clock.runFor(1500);for(let i=0;i<50&&!await p.locator('#zdl .row.it').count();i++){await p.waitForTimeout(100);await p.clock.runFor(300)}
  return{c,p,tap,lista,gramy,doszla,zapis}};
{const{c,p,tap,lista,gramy,doszla,zapis}=await otworz('kurczak z ryżem i brokułem'),a=await lista();
 await tap('#zdl .row.it:last-of-type [data-a=zdDel]');await gramy(1,-6);const b=await lista();ok(a!==b&&!/Brok/.test(b)&&b.split(', ').length===2,`poprawione: ${a} → ${b}`);
 await p.selectOption('#mpo','2');await p.clock.runFor(900);ok(await lista()===b&&await p.locator('#sheet h2').textContent()==='Kolacja','po zmianie posiłku: '+await lista());
 await doszla();ok(await lista()===b,'po dojściu dużej bazy: '+await lista());
 await tap('#sheet [data-a=zdAdd]');const z=await zapis();ok(z===b.split(', ').map(x=>'2 '+x).join(', '),'zapisane: '+z);await c.close()}
{const{c,p,tap,lista}=await otworz('kurczak i ryż'),a=await lista();await tap('#zdl [data-a=zdIn]');await tap('#zdl [data-a=zdAlt]');const b=await lista();ok(a!==b,`zamieniony produkt: ${a} → ${b}`);
 await p.selectOption('#mpo','2');await p.clock.runFor(900);ok(await lista()===b,'po zmianie posiłku: '+await lista());
 await p.fill('#q','kurczak i makaron');await p.clock.runFor(1500);ok(/Makaron/.test(await lista())&&!/Ryż/.test(await lista()),'nowy tekst to nowa lista: '+await lista());await c.close()}
{const{c,p,tap,zapis}=await otworz('kurczak, ryż i mymonka');ok(await p.locator('#zdl [data-a=zdBr]').count()===1,'nieznane słowo ma przycisk');await tap('#zdl [data-a=zdBr]');await tap('#zdl [data-a=zdKc]');await p.selectOption('#mpo','2');await p.clock.runFor(900);
 ok(await p.locator('#zdl .fh').count()===0&&await p.locator('#sheet h2').textContent()==='Kolacja','rzecz z podanymi kaloriami idzie do tego samego posiłku');await tap('#sheet [data-a=zdAdd]');const z=(await zapis()).split(', ');ok(z.length>1&&z.every(x=>/^2 /.test(x)),'zapisane: '+z.join(', '));await c.close()}
// dopisane do zdania: poprawki zostają; nowe zdanie, wyczyszczone pole i słowo wpisane od nowa zaczynają od zera
const DZ='kurczak 200 g, ryż 100 g, brokuł, łyżka oliwy',KU='Pierś z kurczaka surowa 200',OL='Oliwa z oliwek 14',usun=(q,j)=>q.tap(`#zdl [data-a=zdDel][data-j="${j}"]`);
const dopisz=async({p},t)=>{let v=await p.inputValue('#q');for(const z of t){await p.fill('#q',v+=z);await p.clock.runFor(90)}await p.clock.runFor(900)},pisz=async({p},t)=>{await p.fill('#q',t);await p.clock.runFor(900)}; // litera po literze, jak z klawiatury
const reka=async({p},j,v)=>{const b=await p.locator(`#zdl pas-n[data-j="${j}"]`).boundingBox();await p.touchscreen.tap(b.x+b.width/2,b.y+20);await p.clock.runFor(300);await p.fill('.zdg input',v);await p.evaluate(()=>document.activeElement.blur());await p.clock.runFor(900)};
for(const[op,z,f,ma]of[
 ['usunięty brokuł, dopisane „, jabłko”',DZ,async q=>{await usun(q,2);await dopisz(q,', jabłko')},[KU,'Ryż biały suchy 100',OL,'Jabłko 180']],
 ['usunięta ostatnia rzecz, dopisane „ i jabłko”',DZ,async q=>{await usun(q,3);await dopisz(q,' i jabłko')},[KU,'Ryż biały suchy 100','Brokuł 200','Jabłko 180']],
 ['150 g wpisane ręką, dopisane „, jabłko”',DZ,async q=>{await reka(q,1,'150');await dopisz(q,', jabłko')},[KU,'Ryż biały suchy 150','Brokuł 200',OL,'Jabłko 180']],
 ['ryż zamieniony na ugotowany, dopisane na początku',DZ,async q=>{await q.p.locator('#zdl [data-a=zdAlt]',{hasText:'ugotowany'}).first().tap();await q.p.clock.runFor(900);await pisz(q,'jabłko, '+DZ)},['Jabłko 180',KU,'Ryż biały ugotowany 100','Brokuł 200',OL]],
 ['usunięte drugie z dwóch jajek','na śniadanie jajko i chleb, na kolację jajko i ser',async q=>{await usun(q,2);await dopisz(q,' i pomidor')},['Jajko 56','Chleb pszenny 35','Ser żółty gouda 30','Pomidor 150']],
 ['słowo skasowane i wpisane od nowa',DZ,async q=>{await usun(q,2);await pisz(q,'kurczak 200 g, ryż 100 g, łyżka oliwy');await pisz(q,'kurczak 200 g, ryż 100 g, łyżka oliwy, brokuł')},[KU,'Ryż biały suchy 100',OL,'Brokuł 200']],
 ['całkiem inne zdanie z tym samym kawałkiem',DZ,async q=>{await reka(q,1,'150');await pisz(q,'makaron i ser');await pisz(q,'ryż 100 g i jabłko')},['Ryż biały suchy 100','Jabłko 180']],
 ['pole wyczyszczone i to samo od nowa',DZ,async q=>{await reka(q,1,'150');await pisz(q,'');await pisz(q,DZ)},[KU,'Ryż biały suchy 100','Brokuł 200',OL]],
 ['nowa ilość w tekście wygrywa z poprawką',DZ,async q=>{await reka(q,1,'150');await pisz(q,DZ.replace('ryż 100 g','ryż 80 g'))},[KU,'Ryż biały suchy 80','Brokuł 200',OL]]]){
 const q=await otworz(z);try{await f(q);const l=await q.lista();ok(l===ma.join(', '),`${op} → ${l}`)}catch(e){ok(false,`${op}: ${e.message.split('\n')[0]}`)}await q.c.close()}
{const q=await otworz('gotuję kilogram kurczaka i pół kilo ryżu na dwie osoby'),kc=()=>q.p.evaluate(()=>+document.querySelector('#zdl [data-a=zdAdd]').textContent.match(/· ([\d\s]+) kcal/)[1].replace(/\s/g,'')),a=await kc();await q.tap('#zdl [data-a=zdNa][data-n="4"]');const b=await kc();await dopisz(q,', brokuł 400 g');const d=await kc(),n=await q.p.textContent('#zdl [data-a=zdNa][aria-pressed=true]');
 ok(Math.abs(b*2-a)<12&&n==='4'&&d>b&&d<b+60,`garnek na 4 osoby zamiast 2, dopisany brokuł: ${a} → ${b} → ${d} kcal, osoby: ${n}`);await q.c.close()}
ok(!errs.length,'bez błędów strony '+errs.join());await br.close();console.log(fails?fails+' błędów':'wszystko dobrze');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
