// Test: Szlif z zamkniętymi oczami (VoiceOver). Czytnik ekranu mówi, jakie okno się otworzyło, co jest pod palcem i ile zostało przerwy, a pod otwartym oknem nie ma do czego trafić.
// Nazwy i role liczy Playwright z tego samego, z czego czyta telefon, więc działa też na silniku Safari. Ludzie z testera, zmyśleni. Samego VoiceOvera na iPhonie to nie zastępuje.
// Serwer na 8123. node tests/czytnik.js (light|dark)
process.env.TZ='Europe/Warsaw';let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
const NOW=+new Date('2026-12-30T12:30:00'),LUDZIE=require('./tester/osoby.js')(NOW),RZECZ=/^(button|link|checkbox|switch|radio|slider|spinbutton|textbox|searchbox|combobox)$/;
(async()=>{const b=await chromium.launch({executablePath:fs.existsSync(CHROME)?CHROME:undefined,args:['--no-sandbox']}),errs=[],L=[];
const proba=(nazwa,kto,rob,pam={})=>L.push(async()=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',timezoneId:'Europe/Warsaw'});
  await c.addInitScript(([s,pam])=>{if(s){localStorage['fit.zdr']='1';localStorage['fit.nowe']='999';if(!localStorage['fit.v1'])localStorage['fit.v1']=s}for(const k in pam)if(!localStorage[k])localStorage[k]=pam[k]},[kto?JSON.stringify({...LUDZIE.find(x=>x.id===kto).stan,savedAt:NOW}):'',pam]);
  await c.route(u=>u.hostname!=='localhost',r=>r.abort());const p=await c.newPage();p.setDefaultTimeout(6000);p.on('pageerror',e=>errs.push(nazwa+': '+e.message));await p.clock.install({time:NOW});
  const x={p,c,czekaj:async s=>{for(let i=0;i<150;i++){await p.clock.runFor(100);if(await p.locator(s+':visible').count())return p.clock.runFor(600);await new Promise(r=>setTimeout(r,40))}throw Error('nie ma '+s)},
    tap:async(s,po)=>{await p.locator(s+':visible').first().tap();if(po)await x.czekaj(po);else await p.clock.runFor(900)},
    pisz:async(t,po)=>{await p.fill('#q',t);await x.czekaj(po)},
    // to, co usłyszy ktoś, kto przesuwa palcem od rzeczy do rzeczy: [rola, nazwa]
    slychac:async(s='body')=>(await p.locator(s).first().ariaSnapshot()).split('\n').map(w=>/^\s*- '?([a-z]+)(?: "((?:[^"\\]|\\.)*)")?/.exec(w)).filter(Boolean).map(m=>[m[1],(m[2]||'').replace(/\u00a0/g,' ')]),
    nazwy:async s=>(await x.slychac(s)).filter(y=>RZECZ.test(y[0])).map(y=>y[1]),
    zamknij:async()=>{await x.tap('#sheet [data-a=close]')},
    // otwarte okno: ma nazwę ze swojego nagłówka, każda rzecz w nim ma nazwę ze słowem, dwie różne nie nazywają się tak samo, a poza oknem nie ma niczego do stuknięcia
    okno:async(co,nag)=>{const s=await x.slychac('#shade'),o=s.find(y=>y[0]==='dialog'),n=s.filter(y=>RZECZ.test(y[0])),nieme=n.filter(y=>!/\p{L}/u.test(y[1])),rowne=n.map(y=>y.join(' ')).filter((y,i,a)=>a.indexOf(y)!==i);
      ok(o&&nag.test(o[1]),`${co}: okno nazywa się „${o?o[1]:'(brak)'}”`);ok(n.length>1&&!nieme.length,`${co}: ${n.length} rzeczy do stuknięcia, każda ma nazwę`+(nieme.length?', bez słowa: '+nieme.map(y=>y.join(' ')).join(', '):''));ok(!rowne.length,`${co}: każda nazywa się inaczej`+(rowne.length?', powtarza się: '+rowne.join(', '):''));
      const pod=await x.pod();ok(!pod.length,`${co}: pod oknem nie ma do czego trafić`+(pod.length?': '+pod.join(', '):''));const ik=await x.ikony();ok(!ik,`${co}: ikony są ciche`+(ik?', bez ukrycia: '+ik:''))},
    pod:()=>p.evaluate(()=>[...document.querySelectorAll('button,a[href],input,select,textarea,[tabindex]')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&!e.closest('#shade,#toast,#zeg,[inert],[hidden],[aria-hidden=true]')}).map(e=>(e.closest('[id]')||e).id+' '+(e.getAttribute('aria-label')||e.textContent).trim().slice(0,30))),
    ikony:()=>p.evaluate(()=>[...document.querySelectorAll('svg')].filter(e=>e.getBoundingClientRect().width&&!e.closest('[aria-hidden=true]')&&!(e.getAttribute('role')==='img'&&e.getAttribute('aria-label'))).length)};
  try{await rob(x)}catch(e){ok(false,nazwa+': '+e.message.split('\n')[0])}await c.close()});
const START=async x=>{await x.p.goto(URL0,{timeout:20000});await x.czekaj('#nav [aria-current]')};

proba('pierwszy raz','',async x=>{await x.c.route('**/ui/app.js*',r=>r.abort());await x.p.goto(URL0,{timeout:20000});ok((await x.slychac('#shade')).some(y=>y[0]==='dialog'&&/^trening i makro/i.test(y[1])),'powitanie ma nazwę, zanim wczyta się program');
  await x.c.unroute('**/ui/app.js*');await x.p.reload();await x.czekaj('#sheet [data-a=obFood],#sheet [data-a=obGo],#sheet .btn[data-a]');const s=(await x.slychac('#shade')).find(y=>y[0]==='dialog');ok(s&&/^trening i makro/i.test(s[1]),'i potem: '+(s?s[1]:'(brak)'))});
proba('posiłek','dieta',async x=>{await START(x);await x.tap('.dz [data-a=add]','#fl [data-a=quick]');await x.okno('lista produktów',/^obiad$/i);
  const n=(await x.nazwy('#fl')).filter(t=>/^Dodaj od razu/.test(t));ok(n.length>3&&n.every(t=>/^Dodaj od razu \d[\d,]* (g|kcal): \p{L}/u.test(t)),'„+” mówi, ile i czego doda: '+n[0]);
  await x.pisz('pizza','.kcr [data-a=kcDod]');ok((await x.nazwy('.kcr')).filter(t=>/^\d+ kcal$/.test(t)).length===3,'kalorie z menu: '+(await x.nazwy('.kcr')).join(', '));
  await x.pisz('kurczak, ryż i mymonka','[data-a=zdBr]');await x.tap('[data-a=zdBr]','[data-a=zdKc]');ok((await x.nazwy('#zdl')).filter(t=>/^\d+ kcal$/.test(t)).length===5,'rzecz nieznana: pięć liczb z „kcal”');
  await x.pisz('banan','#fl .qx');await x.tap('#fl .qx','#g');await x.okno('porcja',/^banan$/i);const k=x.p.locator('#kes');if(await k.count())ok(/^\d+ g, .+, \d+ kcal$/.test(await k.getAttribute('aria-valuetext')||''),'jedzenie palcem mówi gramy i kalorie: '+await k.getAttribute('aria-valuetext'))});
proba('popraw posiłek','zakupy',async x=>{await START(x);await x.tap('.dz [data-a=add]','#sheet [data-a=prop]');await x.tap('#sheet [data-a=prop]','.tpz .skl');const n=(await x.nazwy('.tpz')).slice(-await x.p.locator('.tpz .skl').count());ok(n.length>1&&n.every(t=>/^Zamień: \p{L}/u.test(t)),'składnik do zamiany brzmi inaczej niż wiersz na liście dnia: '+n.join(', '))});
proba('garnek','dieta',async x=>{await START(x);await x.tap('.dz [data-a=add]','#q');await x.pisz('ugotowane leczo na cztery osoby: 500 g papryki, 300 g kiełbasy','[data-a=zdNa]');const n=await x.nazwy('.gar');ok(n.filter(t=>/^\d+ porcj[aei]$|^\d+ porcji$/.test(t)).length>3,'na ile porcji: '+n.join(', '))});
proba('cel kalorii','bez-celu',async x=>{await START(x);await x.tap('[data-a=setGoal]','#sheet [data-a=obSet]');await x.okno('cel kalorii',/^cel kalorii$/i);const n=(await x.nazwy('#sheet')).filter(t=>/\d/.test(t));ok(n.includes('18–29 lat')&&n.includes('65+ lat'),'wiek mówi, że to lata: '+n.slice(0,6).join(', '));
  await x.zamknij();await x.tap('.band h1 [data-a=kal]','#sheet [data-a=idz]');await x.okno('kalendarz',/^kalendarz$/i)});
proba('ustawienia','wszystko',async x=>{await START(x);await x.tap('.band [data-a=settings]','#sheet [data-a=nowe]');await x.okno('ustawienia',/^ustawienia$/i);await x.tap('#sheet [data-a=nowe]','#sheet [data-a=nwGo]');await x.okno('co nowego',/^co nowego$/i);
  const n=(await x.nazwy('#sheet')).filter(t=>/^Pokaż/.test(t));ok(n.length>2&&n.every(t=>/^Pokaż: \p{L}/u.test(t)),'„Pokaż” mówi, co pokaże: '+n[0]);await x.zamknij();ok((await x.pod()).length>5,'po zamknięciu okna wszystko wraca')});
proba('trening','trening',async x=>{const przerwa=async()=>(await x.nazwy('#rest')).find(t=>/^(przerwa|koniec)/i.test(t))||'';await START(x);await x.tap('#nav [data-t=trening]');const pg=(await x.nazwy('#v')).find(t=>/za 12 tygodni/.test(t));ok(/^\p{L}.*: teraz [\d+].*, za 12 tygodni [\d+]/u.test(pg||''),'progres mówi, która liczba jest teraz: '+pg);
  await x.tap('.dk [data-a=start]','.set.nx [data-a=tick]');await x.tap('.set.nx [data-a=tick]','#restt');
  ok(/^przerwa \d:\d\d$/i.test(await przerwa()),'przerwa mówi, ile zostało: '+await przerwa());const n=(await x.nazwy('#v')).find(t=>/^Zapisz \d/.test(t));ok(/^Zapisz \d+ seri[eęi]: \p{L}/u.test(n||''),'kilka serii naraz: '+n);const se=(await x.nazwy('#v')).filter(t=>/^Seria \d/.test(t));ok(/^Seria 1: [\d,]+ kg × \d+, zrobiona$/.test(se[0])&&/^Seria 2: [\d,]+ kg × \d+$/.test(se[1]),'serie: '+se.join(' | '));
  await x.tap('.exz[data-e="2"]');const ms=(await x.nazwy('#v')).filter(t=>/^Seria \d/.test(t)&&!/kg/.test(t));ok(ms.length&&ms.every(t=>/^Seria \d: (\d+ powtórze(nie|nia|ń)|pusta)(, zrobiona)?$/.test(t)),'bez ciężaru: '+ms.join(' | '));
  await x.tap('#restt','#zeg .zgx');const z=await x.p.locator('#zeg canvas').getAttribute('aria-label');ok(/^Zostało \d:\d\d$/.test(z||''),'zegar na cały ekran: '+z);await x.tap('#zeg .zgx');await x.p.clock.runFor(600);
  await x.tap('#v [data-a=exMenu]','#sheet [data-a=close]');await x.okno('opcje ćwiczenia w czasie przerwy',/\p{L}{4}/u);await x.zamknij();ok(/^przerwa/i.test(await przerwa())&&(await x.pod()).some(t=>/Pomiń/i.test(t)),'po zamknięciu przerwa znowu jest pod palcem');
  await x.p.clock.runFor(200e3);ok(/^koniec \+\d:\d\d$/i.test(await przerwa()),'po przerwie: '+await przerwa())});
// minutnik z piekarnika wychodzi na wierzch także nad otwarte okno: wtedy musi dać się stuknąć
proba('piekarnik','dieta',async x=>{await START(x);await x.tap('.dz [data-a=add]','#q');ok(!(await x.pod()).length,'minutnik liczy pod oknem i czytnik w niego nie wchodzi');await x.p.clock.runFor(21e3);ok(await x.p.locator('#piec.end').count()===1&&await x.p.evaluate(()=>!document.querySelector('#piec').inert),'po czasie jest na wierzchu');
  await x.tap('#piecs');ok(!await x.p.locator('#piec:visible').count(),'„Mam” działa nad otwartym oknem')},{'fit.piec':JSON.stringify({co:'Pizza',m:12,s:'pizza',end:NOW+2e4})});
for(const f of L)await f();
ok(!errs.length,'brak błędów strony'+(errs.length?': '+errs.slice(0,3).join(' | '):''));await b.close();console.log(fails?fails+' FAIL':'WSZYSTKO OK');process.exit(fails?1:0)})();
