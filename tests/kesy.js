// Test: „Zjedz palcem” (core/kesy.js, ui/kesy.js, ui/kesy-rys.js). Każdy produkt ma rysunek, wagę części i słowa; palec zjada i oddaje, a gramy
// i kalorie idą za nim; bez dotykania rysunku „Dodaj” zapisuje zwykłą porcję jednym stuknięciem. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/kesy.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),CHROME=process.env.CHROME||'/usr/bin/google-chrome';
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
const arg=process.argv[2]||'light',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const lin=(a,b,n=24)=>Array.from({length:n+1},(_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]);

(async()=>{
// ---- rdzeń, bez przeglądarki ----
const R=path.join(__dirname,'..'),V=fs.readFileSync(path.join(R,'core','kesy.js'),'utf8').match(/\?v=([\w.]+)/)[1],I=f=>import(pathToFileURL(path.join(R,f)).href+'?v='+V);
const{BASE}=await I('core/foods.js'),{kes,ileTo,ulam}=await I('core/kesy.js'),{RYS}=await I('ui/kesy-rys.js');
{const zle=[],plan=[];for(const f of BASE){const k=kes(f),r=RYS[k.r]&&RYS[k.r](k.w),t=r&&ileTo(k,f.g,r.cz.length);if(!r||!(k.g>0&&k.g<1500)||k.s.length!==4||!k.s.every(Boolean)||!k.k||!t||/undefined|NaN/.test(t))zle.push(f.name+' '+k.r+' '+t);if(k.r==='talerz'&&!f.szuk)plan.push(f.name)}
ok(!zle.length,`każdy z ${BASE.length} produktów ma rysunek, wagę części i słowa `+zle.slice(0,5).join(' | '));
ok(plan.length<BASE.filter(f=>!f.szuk).length*.16,`zwykły talerz dostaje najwyżej co szósty produkt (${plan.length})`)}
const co=(name,kcal,p,f,c,g)=>{const k=kes({name,kcal,p,f,c,g,n:'x'});return k.r+(k.w?':'+k.w:'')};
for(const[ma,...a]of[['kupka:chips',"Lay's ketchup",530,6,33,52,25],['lizak','Big Milk truskawkowy',160,2,8,20,60],['czekolada','Milka Oreo',548,5.6,33,56,37],['kubek','Skyr waniliowy',68,11,0,6,150],['szklanka:sok','Sok jabłkowy tłoczony',46,0,0,11,200],['talerz','Kurczak z ryżem',130,9,4,14,400],
  ['plastry:ser','Gouda plastry',350,25,27,0,30],['lyzka:plyn','Olej z bazylią',884,0,100,0,10],['miarka','Izolat białka czekoladowy',370,82,3,4,30],['ryba','Filet z dorsza',80,18,.7,0,150],['chleb','Chleb żytni krojony',220,6,1,45,35],['ryba','Filety mrożone z mintaja',75,17,1,0,150],['baton','Baton owsiany',420,8,16,60,40],['miska:zupa','Zupa pomidorowa',45,1,2,6,300]])
  if(co(...a)!==ma)ok(false,`${a[0]}: rysunek ${co(...a)} zamiast ${ma}`);
const pz=BASE.find(f=>kes(f).r==='pizza'),kp=kes(pz),sl=x=>ileTo(kp,x*kp.g,8);
ok([1,2,2.5,5,8,.5].map(sl).join()==='1 z 8 kawałków,2 z 8 kawałków,2½ z 8 kawałków,5 z 8 kawałków,cała pizza,½ kawałka'&&ulam(.95)==='1'&&ulam(1.26)==='1¼','słowa: kawałki, połówki i cała pizza ('+[1,2,2.5,5,8,.5].map(sl).join(', ')+')');

// ---- palec, na ekranie iPhone'a ----
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const open=async(o={},days={})=>{const c=await b.newContext({viewport:{width:402,height:874},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',...o});
  await c.addInitScript(()=>{const A=window.AudioContext;window.__ac=[];window.AudioContext=class extends A{constructor(...a){super(...a);__ac.push(this)}}});
  await c.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify({settings:{promo:0},days,foods:{},routines:{},workouts:{},favs:{},savedAt:1}));
  const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('[data-a=add]');const cdp=await c.newCDPSession(p),q={c,p};
  // punkty w układzie rysunku (360 × 176)
  q.palec=async(L,ms=12,puść=true)=>{const Q=await p.evaluate(L=>{const b=document.querySelector('.kes>p svg').getBoundingClientRect();return L.map(([x,y])=>[b.left+x/360*b.width,b.top+y/176*b.height])},L);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:Q[0][0],y:Q[0][1]}]});for(const[x,y]of Q.slice(1)){await p.waitForTimeout(ms);await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y}]})}
    await p.waitForTimeout(ms);if(puść)await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
  q.otworz=async n=>{await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').tap();await p.fill('#q',n);await p.waitForTimeout(250);await p.locator('#fl [data-a=pick]').first().tap();await p.waitForSelector('#g')}; // rysunek wczytuje się przy pierwszym produkcie, dopiero z nim otwiera się porcja
  q.stan=async(ms=900)=>{await p.waitForTimeout(ms);return p.evaluate(()=>({t:document.querySelector('.kes>div b').textContent.replace(/\u00a0/g,' '),k:document.querySelector('.kes>div span').textContent.replace(/\u00a0/g,' '),g:document.querySelector('#g').value,z:[...document.querySelectorAll('.kes>p svg [data-i]')].filter(g=>g.style.display==='none').length,d:!document.querySelector('.ksd').hidden,c:!document.querySelector('.kst').hidden}))};
  q.items=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{items:[]}).items,D());
  q.shut=async()=>{await p.waitForTimeout(350);await p.evaluate(()=>{const x=document.querySelector('#sheet [data-a=close]');if(x)x.click()});await p.waitForTimeout(350)};
  q.dodaj=async()=>{await p.waitForTimeout(350);await p.locator('#sheet [data-a=savePortion]').tap();await q.shut()};return q};
const js=JSON.stringify,T=[];const test=f=>T.push(f);

test(async()=>{const q=await open(),{p}=q;await q.otworz('pizza margherita');const s0=await q.stan(700);
  ok(s0.t==='Zwykle 5 z 8 kawałków'&&s0.g==='300'&&s0.z===0&&!await p.locator('#sheet .uch, #sheet .szt').count(),'nowy produkt: pizza stoi cała, napis mówi, ile się zwykle zjada '+js(s0));
  await p.screenshot({path:path.join(OUT,'kesy-pizza-'+arg+'.png')});await q.dodaj();const i0=await q.items();ok(i0.length===1&&i0[0].g===300,'bez dotykania rysunku: jedno stuknięcie w „Dodaj” zapisuje zwykłą porcję 300 g');
  await q.otworz('pizza margherita');await p.waitForTimeout(700);await q.palec([[220,60]]);await p.waitForTimeout(300);await q.palec([[240,110]]);let s=await q.stan();ok(s.t==='2 z 8 kawałków'&&s.g==='120'&&s.k==='300 kcal'&&s.z===2,'dwa stuknięcia: dwa kawałki, 120 g i 300 kcal '+js(s));
  await q.palec([[240,110]]);s=await q.stan();ok(s.t==='1 z 8 kawałków'&&s.g==='60'&&s.z===1,'stuknięcie w puste miejsce oddaje kawałek '+js(s));
  const top0=await p.evaluate(()=>[document.querySelector('#sheet').scrollTop,scrollY].join());await q.palec([[215,55],...lin([215,55],[235,115],12),...lin([235,115],[150,130],12)]);s=await q.stan();ok(s.z>=3&&s.t===`${s.z} z 8 kawałków`&&await p.evaluate(()=>[document.querySelector('#sheet').scrollTop,scrollY].join())===top0,'palec po kole zjada kilka naraz, a ekran się nie przewija '+js(s));
  await p.fill('#g','480');s=await q.stan(1500);ok(s.t==='Cała pizza. Szacun.'&&s.z===8&&s.d,'480 g wpisane ręcznie: pizza znika do końca i jest „Dokładka” '+js(s));
  await p.locator('.ksd').tap();s=await q.stan(700);ok(s.z===0&&s.c&&!s.d&&s.g==='480','dokładka: nowa pizza na stole, zjedzona zostaje policzona '+js(s));
  await q.palec([[220,60]]);s=await q.stan();ok(s.t==='9 kawałków'&&s.g==='540','kawałek z drugiej pizzy: 540 g '+js(s));await p.locator('.kst').tap();s=await q.stan();ok(s.t==='1 z 8 kawałków'&&s.g==='60'&&!s.c,'kreska oddaje całą pizzę '+js(s));
  await q.dodaj();await p.waitForTimeout(200);const i1=await q.items();ok(i1.length===2&&i1[1].g===60&&Math.round(i1[1].kcal)===150,'zapisane 60 g i 150 kcal');
  await p.locator('[data-a=editItem]',{hasText:'Pizza margherita'}).last().tap();s=await q.stan();ok(s.t==='1 z 8 kawałków'&&s.z===1&&/pizza margherita/i.test(await p.locator('#sheet h2').innerText()),'poprawianie wpisu zaczyna od tego, co już zjedzone '+js(s));await q.c.close()});

test(async()=>{const q=await open(),{p}=q;await q.otworz('łosoś');await p.waitForTimeout(700);const n=await p.locator('#sheet h2').innerText(),g=(await q.stan(0)).g;await q.palec(lin([96,90],[210,90]));let s=await q.stan();const pol=+s.g;ok(pol>20&&pol<+g&&/porcji/.test(s.t),`${n}: od głowy do połowy ${pol} g z ${g} g, „${s.t}”`);
  await q.palec(lin([210,90],[320,90]));s=await q.stan(1200);ok(s.t==='Zostały ości.'&&s.g===g,'do ogona: „Zostały ości.” i cała porcja '+js(s));await p.screenshot({path:path.join(OUT,'kesy-ryba-'+arg+'.png')});
  await q.palec(lin([300,90],[150,90]));s=await q.stan(1200);ok(+s.g<+g&&+s.g>0,'palec z powrotem oddaje '+s.g+' g');await q.shut();
  await q.otworz('łosoś');await p.waitForTimeout(60);await q.palec(lin([96,90],[210,90]));s=await q.stan();ok(Math.abs(+s.g-pol)<=10,'palec od razu po otwarciu, zanim jedzenie wjedzie do końca: '+js(s));await q.shut();
  await q.otworz('mleko 2%');await p.waitForTimeout(700);await q.palec(lin([180,24],[180,96],30));s=await q.stan(1200);ok(s.t==='½ szklanki'&&s.g==='130','mleko: palec w dół do połowy szklanki '+js(s));await q.shut();
  await q.otworz('jajko');await p.waitForTimeout(700);for(const x of[78,134,190]){await q.palec([[x,52]]);await p.waitForTimeout(150)}s=await q.stan();ok(s.t==='3 jajka'&&s.g==='168','trzy stuknięcia: trzy jajka, 168 g '+js(s));await q.c.close()});

test(async()=>{const q=await open(),{p}=q;await q.otworz('pizza margherita'); // przypadkowy dotyk i klawisze
  await q.palec([[220,60]]);let s=await q.stan(700);ok(s.t.startsWith('Zwykle')&&s.z===0,'dotknięcie w pierwszej chwili po otwarciu niczego nie zjada '+js(s));
  for(const x of[[220,60],[240,110],[195,140],[150,135]])await q.palec([x],0);s=await q.stan();ok(s.t==='4 z 8 kawałków'&&s.g==='240','cztery szybkie stuknięcia w cztery kawałki: liczy się każde '+js(s));await p.fill('#g','0');await p.waitForTimeout(900);
  await p.focus('#kes');await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowRight');s=await q.stan();const ar=await p.evaluate(()=>{const e=document.querySelector('#kes');return[e.getAttribute('role'),e.getAttribute('aria-label'),e.getAttribute('aria-valuetext')].join('|')});ok(+s.g>0&&+s.g<=120&&/^slider\|Zjedz palcem: Pizza margherita\|\d+ g, /.test(ar),'strzałki na klawiaturze i czytnik ekranu: '+ar);
  await p.fill('#g','');s=await q.stan(500);await p.fill('#g','0');s=await q.stan(900);ok(s.z===0&&s.t==='Zjedz palcem','zero gramów: talerz stoi pełny '+js(s));
  const ac=()=>p.evaluate(()=>(window.__ac||[]).map(a=>a.state).join()),a1=await ac();await q.shut();await p.waitForTimeout(900);const a2=await ac();await q.otworz('pizza margherita');await p.waitForTimeout(500);const a3=await ac();ok([a1,a2,a3].join()==='running,suspended,running','dźwięk zasypia po zamknięciu arkusza i wraca przy następnym ('+[a1,a2,a3]+')');
  const g0=await p.locator('.ksz').innerHTML();await p.locator('.ksz').tap();ok(await p.evaluate(()=>localStorage['fit.kesDzw'])==='0'&&await p.locator('.ksz').innerHTML()!==g0,'głośnik wyłącza dźwięk i to pamięta');
  const y=await p.evaluate(()=>{const s=document.querySelector('#sheet');s.scrollTop=0;return s.scrollHeight-s.clientHeight});if(y>20){const r=await p.locator('#sheet label[for=g]').boundingBox(),cd=await q.c.newCDPSession(p);await cd.send('Input.synthesizeScrollGesture',{x:r.x+20,y:r.y+5,yDistance:-120,gestureSourceType:'touch'}).catch(()=>{})}
  ok(await p.evaluate(()=>getComputedStyle(document.querySelector('.kes')).touchAction)==='none','na rysunku palec nie przewija arkusza');await q.c.close()});

test(async()=>{const it=(id,name,g,kcal)=>({id,meal:0,name,g,kcal:kcal*g/100,p:1,f:1,c:1}),q=await open({},{[D()]:{id:D(),items:[it('a','Pizza margherita',120,250),it('b','Skyr naturalny',150,62),it('c','Skyr naturalny',150,62)]}}),{p}=q;
  await p.locator('[data-a=editItem]',{hasText:'Skyr naturalny'}).tap();await p.waitForTimeout(500);ok(await p.locator('#sheet .kes').count()===0&&await p.locator('#sheet [data-a=nstep][data-t=g]').count()===2&&await p.locator('#nn').innerText()==='2','dwie takie same sztuki: arkusz z gramami jednej i liczbą sztuk');await q.c.close()});

// żaden napis nie zawija się ani nie wystaje, na wąskim i zwykłym telefonie
for(const w of[320,375,402])test(async()=>{const q=await open({viewport:{width:w,height:740},reducedMotion:'reduce'}),{p}=q,zle=[];for(const n of['pizza margherita','mleko 2%','ser gouda','orzechy włoskie','jajko']){await q.otworz(n);await p.waitForTimeout(420);
    const r=await p.evaluate(()=>{const d=document.querySelector('.kes>div'),b=d.querySelector('b').getBoundingClientRect(),s=document.querySelector('#sheet');return{h:b.height,sz:d.scrollWidth<=d.clientWidth,ark:s.scrollWidth<=s.clientWidth,t:d.innerText,btn:[...document.querySelectorAll('.kes>button:not([hidden])')].every(x=>{const r=x.getBoundingClientRect();return r.width>=44&&r.height>=44})}});if(r.h>32||!r.sz||!r.ark||!r.btn)zle.push(n+' '+js(r));await q.shut()}
  ok(!zle.length,`${w} px: napisy w jednej linii, przyciski co najmniej 44 px `+zle.join(' | '));await q.c.close()});

const W=[...T];await Promise.all([0,1,2].map(async()=>{while(W.length)await W.shift()()}));
ok(!errs.length,'bez błędów w konsoli '+errs.slice(0,3).join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e.message.slice(0,500));process.exit(2)});
