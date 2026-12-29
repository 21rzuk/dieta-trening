// Test: rzecz do innego posiłku, waga z wcześniejszego dnia, szukanie w sieci po odmowie. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/przegrane.js [light|dark]   ZDJ=folder zapisuje zrzuty
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const p2=n=>String(n).padStart(2,'0'),D=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`};
const L='Wyciskanie sztangi na ławce',W={},tr=(n,w,r,name='Push',ex=[])=>{W['w'+n]={id:'w'+n,date:D(-n),start:Date.now()-n*864e5-36e5,end:Date.now()-n*864e5,name,ex:[{name:L,sets:[1,2,3].map(()=>({w:String(w),r:String(r),done:true}))},...ex]}};
tr(92,72.5,7);tr(60,75,7);tr(30,77.5,7);tr(3,80,7);tr(5,80,6,'Hotel',[{name:'Plank',reps:'30-45',sets:[{w:'',r:'40',done:true},{w:'',r:'35',done:true},{w:'',r:'30'}]}]);
const it=(id,meal,name,g,kcal)=>({id,meal,name,g,kcal,p:5,f:5,c:5});
const S={settings:{kcal:2300,promo:0,ob:1},days:{[D(0)]:{id:D(0),items:[it('a',0,'Skyr',150,96),it('b',0,'Banan',120,107),it('c',0,'Owsianka',60,220)]}},foods:{},favs:{},workouts:W,routines:{r:{id:'r',name:'Push',ex:[{name:L,sets:3,reps:'6-8'}]}},savedAt:Date.now()};
(async()=>{
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--no-sandbox']}),errs=[],c=await b.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true,colorScheme:process.argv[2]||'light',serviceWorkers:'block'});
let odm=2,pyt=0;await c.route('**/*openfoodfacts.org/**',r=>{pyt++;const h={'access-control-allow-origin':'*'};return odm-->0?r.fulfill({status:503,headers:h,body:'x'}):r.fulfill({status:200,headers:h,contentType:'application/json',body:JSON.stringify({count:1,products:[{code:'5900001',product_name:'Zupa z tapira',brands:'Zmyślona',nutriments:{'energy-kcal_100g':50,proteins_100g:3,fat_100g:2,carbohydrates_100g:5}}]})})});
await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage['fit.v1'])localStorage['fit.v1']=s},JSON.stringify(S));
const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(process.env.URL0||'http://localhost:8123/');await p.waitForSelector('#nav [data-t]');await p.waitForTimeout(300);
const tap=async l=>{await p.locator(l).first().tap();await p.waitForTimeout(350)},tx=l=>p.locator(l).first().innerText().then(x=>x.replace(/\s+/g,' ')),ile=l=>p.locator(l).count(),zdj=n=>process.env.ZDJ&&p.screenshot({path:`${process.env.ZDJ}/${n}.png`});
const dni=()=>p.evaluate(async()=>{const V=document.querySelector('script[src*="app.js"]').src.split('?')[1],{S}=await import('/core/state.js?'+V);return Object.fromEntries(Object.entries(S.days).map(([k,d])=>[k,(d.items||[]).map(i=>i.name+':'+i.meal+':'+i.g).sort()]))});
const E=async id=>{await tap(`button.qx[data-id=${id}]`);await p.waitForSelector('.prz')};
await E('a');await p.locator('.prz').scrollIntoViewIfNeeded();ok(/^Przenieś do Obiad Kolacja Przekąski Wczoraj Jutro: kopia Cały posiłek$/i.test(await tx('.prz')),'arkusz rzeczy: inne posiłki, jutro, cały posiłek: '+await tx('.prz'));await zdj('przen');
await tap('.prz [data-m="1"]');let d=await dni();ok(d[D(0)].includes('Skyr:1:150')&&d[D(0)].length===3&&!await ile('#shade.on'),'dwa ruchy: skyr jest w obiedzie, arkusz zamknięty');await zdj('po');
await tap('#toast button');d=await dni();ok(d[D(0)].includes('Skyr:0:150'),'„Cofnij” oddaje do śniadania');
await E('b');await p.locator('#g').fill('200');await tap('.prz [data-m="2"]');d=await dni();ok(d[D(0)].includes('Banan:2:200'),'gramy zmienione przed przeniesieniem nie giną');await tap('#toast button');d=await dni();ok(d[D(0)].includes('Banan:0:120'),'„Cofnij” oddaje posiłek i gramy');
await E('a');await tap('.prz [data-a=przC]');await tap('.prz [data-m=j]');d=await dni();ok(d[D(1)].length===3&&d[D(0)].length===3,'cały posiłek na jutro to kopia, dziś zostaje');await tap('#toast button');d=await dni();ok(!(d[D(1)]||[]).length,'„Cofnij” usuwa kopię');
await E('c');await tap('.prz [data-m=w]');d=await dni();ok(d[D(-1)].join()==='Owsianka:0:60'&&d[D(0)].length===2,'„Wczoraj” przenosi, nie kopiuje');await tap('#toast button');d=await dni();ok(!d[D(-1)].length&&d[D(0)].length===3,'„Cofnij” oddaje na dziś');
await E('c');await tap('.prz [data-a=przC]');await tap('.prz [data-m="1"]');d=await dni();ok(d[D(0)].every(x=>/:1:/.test(x)),'cały posiłek przeniesiony, trzy ruchy');
/* waga z wcześniejszego dnia */
{const wg=()=>p.evaluate(async()=>{const V=document.querySelector('script[src*="app.js"]').src.split('?')[1],{S}=await import('/core/state.js?'+V);return Object.fromEntries(Object.entries(S.days).filter(([,d])=>d.weight).map(([k,d])=>[k,d.weight]))});
 await p.evaluate(async([a,b])=>{const V=document.querySelector('script[src*="app.js"]').src.split('?')[1],{S,day}=await import('/core/state.js?'+V);day(a,1).weight=80.1;day(b,1).weight=84},[D(-1),D(-2)]);
 await tap('[data-a=kal]');await p.locator('#dzien').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))},D(-1));await p.waitForTimeout(500);await tap('.plb [data-k=waga]');await zdj('waga');await tap('.dk [data-a=wagaA]');await p.fill('#wt','84,1');await tap('[data-a=saveW]');
 const w=await wg();ok(w[D(-1)]===84.1&&!w[D(0)],'waga z wczoraj poprawiona na wczoraj, dziś bez zmian: '+JSON.stringify(w)+' '+await tx('#toast'));await zdj('waga2');await tap('#toast button');ok((await wg())[D(-1)]===80.1,'„Cofnij” oddaje starą');}
/* sieć */
await tap('#nav [data-t=dieta]');await tap('[data-a=add]');await p.fill('#q','tapir');await p.waitForSelector('[data-a=online]');await p.waitForTimeout(300);await tap('[data-a=online]');await p.waitForSelector('#on .card',{timeout:9000});ok(pyt===3&&/tapir/i.test(await tx('#on')),'dwie odmowy bazy, trzecia próba sama daje wynik');
odm=9;pyt=0;await p.fill('#q','zupa z tapira');await p.waitForTimeout(600);await zdj('q');await p.waitForSelector('[data-a=online]',{timeout:4000});await p.waitForTimeout(300);await tap('[data-a=online]');await p.waitForSelector('#on [data-a=scan]',{timeout:9000});ok(pyt===3&&await ile('#on [data-a=online]')===1,'trzy odmowy: „Skanuj kod” i jeszcze raz');await zdj('siec');
ok(!errs.length,'bez błędów strony '+errs.join('; '));await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.log('CRASH '+e.message);process.exit(2)});
