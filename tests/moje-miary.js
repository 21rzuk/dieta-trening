// Moja miska (core/moje-miary.js): ilość poprawiona raz zostaje na następny raz. node tests/moje-miary.js [light|dark], serwer na 8123.
// Dotyk idzie przez CDP, jak w tests/palcem.js. Dane wymyślone.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'),fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{globalThis.localStorage={getItem(){return null},setItem(){}};
const V=(fs.readFileSync(path.join(__dirname,'../ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V),{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{miaraZ,uczMiary,LIMIT}=await I('moje-miary.js');
// poprawione zdanie, a po nim inne: [co powiedziane, na ile poprawione, [następne zdanie, gramy]…]
const g=(q,mm)=>zdanie(q,kandydaci(BASE,unitsOf,mm)).map(x=>x.g).join('+'),K0=kandydaci(BASE,unitsOf),ucz=(q,na,mm)=>{const[x]=zdanie(q,K0);return uczMiary(mm,x.name,miaraZ(x),x.g,na)};
for(const[q,na,...R]of[['miska owsianki',450,['miska owsianki','450'],['dwie miski owsianki','900'],['pół miski owsianki','225'],['owsianka 200 g','200'],['miska rosołu',g('miska rosołu')]],['dwa jajka',130,['trzy jajka','195'],['jajko na twardo',g('jajko na twardo')]],['dwie kromki chleba',90,['kromka chleba','45'],['trzy kromki chleba','135']],
 ['kawałek pizzy',140,['dwa kawałki pizzy','280'],['pół pizzy',g('pół pizzy')]],['garść orzechów',45,['dwie garści orzechów','90'],['garść migdałów',g('garść migdałów')]],['duża miska owsianki',520,['miska owsianki','400']]])
 {const mm=ucz(q,na);for(const[w,o]of R)ok(g(w,mm)===o,`„${q}” poprawione na ${na}, potem „${w}”: ${g(w,mm)}`)}
for(const[q,na,c]of[['miska owsianki',600,'dwa razy tyle to dwie miski'],['dwa jajka',50,'połowa to jedno jajko'],['miska owsianki',301,'bez zmiany'],['trochę ryżu',150,'„trochę” to nie miara'],['kilka orzechów',35,'„kilka” to nie liczba'],['ryż 200 g',150,'podane gramy'],['szklanka mleka',2000,'ponad cztery razy tyle']])ok(ucz(q,na)===undefined,`nie uczy się: „${q}” na ${na}, bo ${c}`);
let mm;for(let i=0;i<LIMIT+5;i++)mm=uczMiary(mm,'Produkt '+i,['miska',1],300,450);mm=uczMiary(mm,'Produkt 5',['garść',1],30,45);ok(Object.keys(mm).length===LIMIT&&!mm['produkt 4']&&mm['produkt 5'].miska===450&&Object.keys(mm).at(-1)==='produkt 5','pamięć ma koniec, świeża poprawka jest ostatnia do usunięcia');
// w aplikacji
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block'});
await ctx.addInitScript(()=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{kcal:2400,p:150,f:80,c:260,promo:0},days:{},foods:{},favs:{},routines:{},workouts:{}}))});await ctx.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);
const cdp=await ctx.newCDPSession(p),T=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]}),wait=(n=150)=>p.waitForTimeout(n),st=()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),it=async()=>Object.values((await st()).days).flatMap(d=>d.items||[]),mie=async()=>JSON.stringify((await st()).settings.mm||{});
async function pull(l,n){await l.evaluate(e=>{const q=e.getBoundingClientRect();if(q.bottom>innerHeight-150||q.top<110)e.scrollIntoView({block:'center'})});await wait(80);const q=await l.boundingBox(),x=q.x+q.width/2,y=q.y+q.height/2,dx=Math.sign(n)*(Math.abs(n)*12+7);await p.waitForFunction(([x,y])=>!document.elementFromPoint(x,y).closest('#toast'),[x,y]);
  await T('touchStart',x,y);for(let i=1;i<=12;i++)await T('touchMove',x+dx*i/12,y);await T('touchEnd');await wait()}
const otworz=async t=>{await posilek(p,1);await p.locator('[data-a=add][data-m="1"]').tap();await p.locator('#q').tap();await p.locator('#q').fill(t);await wait(400)},widac=async()=>(await p.locator('#zdl pas-n b').allInnerTexts()).join('+'),dodaj=async()=>{await p.locator('[data-a=zdAdd]').tap();await wait(300)},cofnij=async()=>{await p.locator('#toast button').tap();await wait()};
await otworz('miska owsianki');const g0=+await widac();await pull(p.locator('#zdl pas-n'),3);const g1=+await widac();ok(g0===300&&g1>300&&g1<600,`„miska owsianki”: ${g0} g, palcem na ${g1}`);await dodaj();ok((await mie())===`{"owsianka na mleku":{"miska":${g1}}}`,'poprawka palcem zapamiętana: '+await mie());
await cofnij();ok((await mie())==='{}'&&!(await it()).length,'Cofnij zabiera wpis i poprawkę');await otworz('miska owsianki');await pull(p.locator('#zdl pas-n'),3);await dodaj();
await otworz('dwie miski owsianki i banan');ok((await widac())===`${2*g1}+120`,'następnym razem „dwie miski owsianki”: '+await widac());await dodaj();
const przed=await mie();await otworz('dwie kromki chleba i garść orzechów');await dodaj();ok((await mie())===przed,'wpis bez poprawki niczego nie uczy');
// poprawka dopiero na liście dnia
const id=(await it()).find(i=>/^Orzechy/.test(i.name)).id;await pull(p.locator(`pas-n[data-k=g][data-id="${id}"]`),2);const o=(await it()).find(i=>i.id===id);ok(o.g>30&&JSON.parse(await mie())['orzechy wloskie']?.['garść']===o.g,`garść orzechów poprawiona na liście dnia na ${o.g} g też zostaje`);await cofnij();ok((await mie())===przed,'Cofnij na liście zabiera i to');
// gramy wpisane po stuknięciu
await p.locator(`#v [data-a=editItem][data-id="${id}"]`).first().tap();await wait(300);await p.locator('#g').fill('50');await p.locator('[data-a=savePortion]').tap();await wait(300);ok(JSON.parse(await mie())['orzechy wloskie']?.['garść']===50,'gramy wpisane po stuknięciu też zostają: '+await mie());
// po ponownym otwarciu
await p.reload();await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(400);await otworz('miska owsianki');ok(+await widac()===g1,'po ponownym otwarciu dalej '+await widac());
ok(!errs.length,'bez błędów'+(errs.length?': '+errs[0]:''));await b.close();console.log(fails?fails+' błędów':'Wszystko dobrze');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
