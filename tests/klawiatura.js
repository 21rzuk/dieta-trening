// Test: klawiatura iPhone'a zakrywa dół strony (visualViewport maleje, strona nie). Pole, w którym stoi kursor, i przycisk zapisu mają być nad nią
// w każdym arkuszu, a po schowaniu klawiatury wszystko wraca na miejsce. Klawiaturę udaje podmieniony visualViewport, prawdziwej tu nie ma.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/klawiatura.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const NOW=new Date(2027,0,18,18),D=n=>{const d=new Date(NOW);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}; // poniedziałek
const EX=[['Wyciskanie sztangi na ławce','6-10',80],['Wiosłowanie sztangą','8-12',70],['Podciąganie','5-8',''],['Wznosy bokiem','12-20',10],['Przysiad ze sztangą','5-8',100]],i=(id,name,g,k,p,f,c)=>({id,meal:0,name,g,kcal:k*g/100,p:p*g/100,f:f*g/100,c:c*g/100});
const SEED={settings:{kcal:2500,p:160,f:80,c:280,promo:0},days:{[D(-1)]:{id:D(-1),u:1,weight:81.5,items:[i('i1','Banan',120,89,1.1,.3,23),i('i2','Skyr naturalny',150,64,12,0,4),i('i3','Migdały',30,579,21,50,22)]},[D(0)]:{id:D(0),u:1,items:[i('i4','Skyr naturalny',150,64,12,0,4)]}},foods:{},
  routines:{a:{id:'a',u:1,name:'Góra A',d:0,o:0,c:D(-40),ex:EX.map(([name,reps])=>({name,sets:3,reps}))}},workouts:{w1:{id:'w1',u:1,name:'Góra A',date:D(-7),start:NOW-7*864e5,end:NOW-7*864e5+36e5,ex:EX.map(([name,,w])=>({name,sets:[8,8,7].map(r=>({w:String(w),r:String(r),done:true}))}))}},favs:{},savedAt:1};
(async()=>{
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];let sieci=0;
const open=async(w,h)=>{const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,serviceWorkers:'block',colorScheme:process.env.THEME||'light'});await ctx.clock.install({time:NOW});
  await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(SEED));
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:'{"items":[]}'}));await ctx.route(u=>/openfoodfacts/.test(u.hostname),r=>{sieci++;return r.fulfill({status:200,contentType:'application/json',body:'{"products":[],"hits":[]}'})});
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');if(h>800)await p.addStyleTag({content:':root{--st:62px!important;--sb:34px!important}'});await p.waitForTimeout(200);
  await p.evaluate(()=>{const k=window.__k={h:0,p:0},vv=visualViewport;Object.defineProperty(vv,'height',{configurable:true,get:()=>innerHeight-k.h});Object.defineProperty(vv,'offsetTop',{configurable:true,get:()=>k.p})});
  const a={ctx,p,tap:async s=>{await p.locator(s).first().tap();await p.waitForTimeout(340)},kb:async(h,pan=0)=>{await p.evaluate(([h,pan])=>{Object.assign(__k,{h,p:pan});visualViewport.dispatchEvent(new Event('resize'))},[h,pan]);await p.waitForTimeout(90)},
    gotowe:async()=>{await p.evaluate(()=>document.activeElement.blur());await a.kb(0)},box:()=>p.evaluate(()=>{const r=document.querySelector('#sheet').getBoundingClientRect();return[Math.round(r.top),Math.round(r.bottom)].join('-')}),kbOn:()=>p.evaluate(()=>document.body.classList.contains('kb')),
    q:async v=>{await p.fill('#q',v);await p.waitForTimeout(250)}};return a};
const dodaj=a=>a.tap('[data-a=add]'),plan=a=>a.tap('#nav [data-t=trening]'),ust=async(a,s)=>{await a.tap('[data-a=settings]');await a.tap(`#sheet [data-s=${s}]`)};
// ekran: jak wejść i który przycisk ma być widoczny przy pisaniu w każdym polu
const EKRANY={
  'Dodaj':[dodaj,''],'porcja':[async a=>{await dodaj(a);await a.tap('#fl [data-a=pick]')},'[data-a=savePortion]'],'zmiana porcji':[a=>a.tap('[data-a=editItem]'),'[data-a=savePortion]'],'własny produkt':[async a=>{await dodaj(a);await a.tap('[data-a=newFood]')},'[data-a=saveFood]'],
  'kod kreskowy':[async a=>{await dodaj(a);await a.tap('[data-a=skan]')},'[data-a=codeGo]'],'paragon z tekstu':[async a=>{await dodaj(a);await a.tap('[data-a=skan]');await a.tap('[data-a=skan][data-k=paragon]');await a.tap('[data-a=parPaste]')},'[data-a=parGo]'],
  'edytor planu':[async a=>{await plan(a);await a.tap('[data-a=editR][data-id]')},'[data-a=saveR]'],'ustawienia diety':[a=>ust(a,'dieta'),''],'wczytaj kopię':[async a=>{await ust(a,'dane');await a.tap('[data-a=imp]')},'[data-a=impGo]'],
  'popraw serie':[async a=>{await plan(a);await a.tap('[data-a=showW]');await a.tap('[data-a=editW]')},''],'notatka':[async a=>{await plan(a);await a.tap('[data-a=start][data-id]');await a.tap('[data-a=exMenu]');await a.tap('[data-a=exNote]')},'[data-a=exNoteSave]']};
const sprawdz=async(w,h,K)=>{for(const[n,[wejdz,zapis]]of Object.entries(EKRANY)){const a=await open(w,h),p=a.p,zle=[];let ile=0;
  try{await wejdz(a);const przed=await a.box(),pola=p.locator('#sheet :is(textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file])):visible');ile=await pola.count();
    for(let j=0;j<Math.min(ile,24);j++)for(const pan of[0,Math.round(K/2)]){await pola.nth(j).evaluate(e=>e.focus());await a.kb(K,pan);
      const z=await p.evaluate(([K,pan,zapis])=>{const e=document.activeElement,q=e.getBoundingClientRect(),s=document.querySelector('#sheet').getBoundingClientRect(),dol=innerHeight-K+pan,x=q.left+Math.min(20,q.width/2),y=q.top+Math.min(24,q.height/2),o=[],moje=(e,t)=>{const c=t&&t.closest('pas-n');return t===e||!!c&&(!!e.id&&c.dataset.t===e.id||!!e.dataset.ew&&c.dataset.f===e.dataset.ew)}; // na polu z liczbą leży przezroczysty chwyt (pasN), stuknięcie i tak trafia do pola
        if(Math.abs(s.bottom-dol)>1.5)o.push('arkusz kończy się '+Math.round(s.bottom-dol)+' px od klawiatury');if(s.top<pan)o.push('góra arkusza poza ekranem');
        if(q.top<s.top||Math.min(q.bottom,q.top+48)>dol+1||!moje(e,document.elementFromPoint(x,y)))o.push('pole '+(e.id||e.getAttribute('aria-label')||e.placeholder)+' zasłonięte ('+Math.round(q.top)+'–'+Math.round(q.bottom)+' przy '+Math.round(dol)+')');
        if(zapis){const b=document.querySelector('#sheet '+zapis),r=b.getBoundingClientRect();if(r.bottom>dol+1||document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)!==b)o.push(zapis+' niewidoczny')}return o},[K,pan,zapis]);zle.push(...z)}
    await a.gotowe();if(await a.kbOn())zle.push('klawiatury nie ma, a układ dalej jej ustępuje');const po=await a.box();if(po!==przed)zle.push(`po schowaniu klawiatury arkusz ${po}, a był ${przed}`)}catch(e){zle.push(e.message.split('\n')[0])}
  ok(!zle.length&&ile>0,`${w}×${h}, ${n}: pola (${ile})${zapis?' i zapis':''} nad klawiaturą ${[...new Set(zle)].slice(0,4).join('; ')}`);await a.ctx.close()}};
const zdanie=async(w,h,K,n)=>{const a=await open(w,h),p=a.p,top=()=>p.evaluate(()=>Math.round(document.querySelector('#q').getBoundingClientRect().top)),widac=s=>p.evaluate(([s,K])=>{const e=document.querySelector(s);if(!e)return false;const q=e.getBoundingClientRect();return q.bottom<=innerHeight-K&&e.contains(document.elementFromPoint(q.left+q.width/2,q.top+q.height/2))},[s,K]);
  await dodaj(a);await p.locator('#q').tap();await a.kb(K);const t0=await top();
  await a.q('ser');const t1=await top();await a.q('zzzqqq');const t2=await top();await a.q('dwa jajka, chleb z masłem i banan');const t3=await top();ok(t0===t1&&t1===t2&&t2===t3,`${w}×${h}: pole szukania stoi w miejscu przy każdej długości listy (${[t0,t1,t2,t3]})`);
  const wiersze=await p.evaluate(K=>[...document.querySelectorAll('#zdl .row')].filter(e=>e.getBoundingClientRect().bottom<=document.querySelector('.zds').getBoundingClientRect().top+12).length,K);ok(await widac('[data-a=zdAdd]')&&wiersze>=n,`${w}×${h}: rozpoznany posiłek (${wiersze} z 4) i „Dodaj” nad klawiaturą`);
  await a.q('dwa jajka, chleb z masłem, banan, skyr, migdały, pomidor, ogórek i kawa z mlekiem');ok(await widac('[data-a=zdAdd]'),`${w}×${h}: przy dziewięciu produktach „Dodaj” dalej jest nad klawiaturą`);
  const s0=sieci;await p.locator('#q').press('Enter');await a.kb(0);await p.waitForTimeout(150);ok(sieci===s0&&await p.locator('[data-a=zdAdd]').count()===1&&!await a.kbOn(),`${w}×${h}: „Szukaj” na klawiaturze przy całym posiłku tylko ją chowa`);
  await p.locator('#q').tap();await a.kb(K);await a.q('jogurt');await a.tap('#fl [data-a=quick]');const t=()=>p.evaluate(()=>document.querySelector('#toast').classList.contains('on'));const byl=await t();await a.q('b');ok(byl&&!await t(),`${w}×${h}: komunikat o dodaniu znika, gdy zaczynasz pisać następny produkt`);
  await a.gotowe();await p.evaluate(()=>{__k.h=24;visualViewport.dispatchEvent(new Event('scroll'))});await p.waitForTimeout(80);ok(!await a.kbOn(),`${w}×${h}: widok o 24 px za niski po schowaniu klawiatury (błąd Safari) nic nie przesuwa`);await a.ctx.close()};
await Promise.all([sprawdz(402,874,380),sprawdz(375,667,304),zdanie(402,874,380,4),zdanie(375,667,304,2)]);
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
