// Lista ze zdania, na której ktoś coś poprawił (usunął rzecz, zmienił gramy, zamienił produkt), nie wraca do pierwszej,
// gdy zmieni się posiłek w tytule „Dodaj” albo gdy dopiero wtedy dojdzie duża baza. Dane wymyślone.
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
ok(!errs.length,'bez błędów strony '+errs.join());await br.close();console.log(fails?fails+' błędów':'wszystko dobrze');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
