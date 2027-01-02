// Test: liczby niemożliwe nie wchodzą do zapisu (minus, litery, za dużo zer), plan z klocków nie gubi ćwiczeń, uszkodzony zapis nie zostawia
// pustego ekranu, przycisk zapisu jest widoczny bez przewijania, a drugie szybkie stuknięcie nie trafia w to, co było pod arkuszem.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/liczby.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk');
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},J=x=>JSON.parse(JSON.stringify(x));
const NOW=new Date(2027,0,18,18),dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),D=n=>{const d=new Date(NOW);d.setDate(d.getDate()+n);return d}; // poniedziałek
const EX=[['Wyciskanie sztangi na ławce','6-10',80],['Wiosłowanie sztangą','8-12',70],['Podciąganie','5-8',''],['Wznosy bokiem','12-20',10],['Przysiad ze sztangą','5-8',100]];
const wo=n=>{const d=D(n),id='w'+(-n);return[id,{id,u:1,name:'Góra A',date:dk(d),start:+d,end:+d+36e5,ex:EX.map(([name,,w])=>({name,sets:[8,8,7].map(r=>({w:String(w),r:String(r),done:true,t:+d}))}))}]};
const SEED={settings:{kcal:2500,p:160,f:80,c:280,promo:0},days:{[dk(D(-1))]:{id:dk(D(-1)),u:1,weight:81.5,items:[{id:'i1',name:'Banan',g:120,kcal:107,p:1.3,f:.4,c:27.6,meal:0}]}},foods:{},
  routines:{a:{id:'a',u:1,name:'Góra A',d:1,o:0,c:dk(D(-40)),ex:EX.map(([name,reps])=>({name,sets:3,reps}))}},workouts:Object.fromEntries([-7,-14].map(wo)),favs:{},savedAt:1};

(async()=>{
// ---- rdzeń, bez przeglądarki ----
const CORE=path.join(__dirname,'..','core'),V=fs.readFileSync(path.join(CORE,'trening.js'),'utf8').match(/\?v=([\w.]+)/)[1],imp=f=>import(pathToFileURL(path.join(CORE,f)).href+'?v='+V);
const{badNum}=await imp('util.js'),St=await imp('state.js');
ok(['','  ','0','8','82,5','82.5',',5','8,',8,82.5,'999',null,undefined].every(v=>!badNum(v,999)),'badNum: puste pole i zwykłe liczby są w porządku');
ok(['-5','abc','1,2,3','1.2,3','99999','1000','8 kg','NaN','1e5',-5,NaN,Infinity].every(v=>badNum(v,999)),'badNum: minus, litery, dwa przecinki i za duże odpadają');
const load=o=>{St.setS({settings:{...St.DEF},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:0});St.adopt(J(o));return St.S};
const was=J(SEED),got=J(load(SEED));ok(['days','foods','routines','workouts','favs'].every(k=>JSON.stringify(was[k])===JSON.stringify(got[k])),'dobre wpisy zostają co do znaku takie same');
{const y=dk(D(-1)),s=load({days:{[y]:{weight:81},abc:{items:[]},[dk(D(-2))]:{items:[null,'x',{g:5,kcal:3}]}},routines:{r:{name:'Góra'},q:null},workouts:{a:{name:'A',date:y,start:+D(-1)},b:{start:+D(-2),end:+D(-2)+1,ex:[{sets:null},7]},c:{name:'bez daty'}},favs:[]});
ok(s.days[y].weight===81&&!s.days[y].items.length&&!s.days.abc&&s.days[dk(D(-2))].items.length===1&&s.days[dk(D(-2))].items[0].name==='Bez nazwy','niepełny dzień: waga zostaje, brakująca lista jest pusta, śmieci znikają');
ok(s.routines.r.ex.length===0&&!s.routines.q&&s.workouts.a.ex.length===0&&s.workouts.b.date===dk(D(-2))&&s.workouts.b.name==='Bez nazwy'&&s.workouts.b.ex.length===1&&s.workouts.b.ex[0].sets.length===0&&!s.workouts.c&&!Array.isArray(s.favs),'niepełny plan i trening: puste listy, data z godziny startu')}

// ---- aplikacja na małym iPhonie ----
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const open=async(raw=JSON.stringify(SEED),view=[375,667])=>{const ctx=await b.newContext({viewport:{width:view[0],height:view[1]},hasTouch:true,isMobile:true,serviceWorkers:'block'});await ctx.clock.install({time:NOW});
  await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},raw);
  const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto((process.env.URL0||'http://localhost:8123/'));await p.waitForSelector('#nav [aria-current=true]',{timeout:5000}).catch(()=>{});await p.waitForTimeout(200);
  const a={ctx,p,tap:async s=>{await posilek(p,s);await p.locator(s).first().tap()},go:async t=>{await posilek(p,`[data-t=${t}]`);await p.locator(`[data-t=${t}]`).first().tap()},S:()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1'])),shut:async()=>!await p.locator('#shade.on').count(),
    toast:()=>p.evaluate(()=>document.querySelector('#toast').classList.contains('on')?document.querySelector('#toast span').textContent:''),bad:()=>p.locator('[aria-invalid=true]').count(),
    set:async(s,v)=>{const l=p.locator(s).first();await l.fill(v);await l.evaluate(e=>e.blur())}};return a};
// każda zła wartość: komunikat z nazwą pola, obwódka i nic w zapisie; potem dobra wartość przechodzi
const refuses=async(a,sel,vals,save,name)=>{const out=[];for(const v of vals){const s0=JSON.stringify(await a.S());await a.set(sel,v);await a.tap(save);await a.p.waitForTimeout(60);const t=await a.toast(),w=[t.includes(name),await a.bad()===1,JSON.stringify(await a.S())===s0,!await a.shut()];
  if(!w.every(Boolean))out.push(v+' → „'+t+'” '+w.map(Number).join(''))}return out};
const T=[];const test=f=>T.push(f);

test(async()=>{const a=await open(),p=a.p,nowy=async()=>{await a.tap('[data-a=trPlus]');await p.waitForTimeout(350);await a.tap('[data-a=zpNew]');await p.waitForTimeout(350);await a.tap('#zpl [data-a=editR]');await p.waitForTimeout(350)};await a.go('trening'); // nowy plan z listy
  await nowy();ok(await p.locator('[data-a=klKon]').isDisabled(),'nowy plan bez ćwiczeń: „Dalej” nieczynne');
  await a.set('#xn','Moje własne');await a.tap('[data-a=klWpis]');await p.waitForTimeout(350);await a.set('#xn','moje WŁASNE');await a.tap('[data-a=klWpis]');ok(await a.toast()==='To ćwiczenie już jest w planie','to samo ćwiczenie drugi raz: komunikat, nic nie dochodzi');
  await a.set('#xn','');await a.tap('#xl [data-a=klPick]');await p.waitForTimeout(350);const n0=Object.keys((await a.S()).routines).length;await a.tap('[data-a=klKon]');await p.waitForTimeout(350);let r=Object.values((await a.S()).routines).find(x=>x.ex.some(e=>e.name==='Moje własne'));
  ok(n0===1&&r&&r.ex.length===2&&!!r.name,'oba ćwiczenia zapisane, plan od razu ma nazwę („'+(r&&r.name)+'”)');const id=r.id,rr=async()=>(await a.S()).routines[id];
  await a.set('#rn','Drugi');await a.set('#rn','   ');ok((await rr()).name==='Drugi','pusta nazwa nie kasuje poprzedniej');await a.set('#rn','Nazwa <b>&"');ok((await rr()).name==='Nazwa <b>&"'&&(await p.locator('.plb').textContent()).includes('Nazwa <b>&"'),'nazwa ze znakami HTML pokazuje się jako tekst');await a.tap('#sheet .btns [data-a=close]');await p.waitForTimeout(350);
  await a.tap('.klk[data-i="0"] .plr');await p.waitForTimeout(350);const skraj=async(f,plus)=>{const l=p.locator('.klk.on [data-f='+f+']');await l.scrollIntoViewIfNeeded();const q=await l.boundingBox();for(let i=0;i<14;i++)await p.touchscreen.tap(plus?q.x+q.width-14:q.x+14,q.y+q.height/2)},x=[];
  for(const[f,plus]of[['s',0],['s',1],['lo',0],['hi',0],['hi',1],['lo',1]]){await skraj(f,plus);const e=(await rr()).ex[0],[lo,hi=lo]=String(e.reps).split('-').map(Number);if(!(e.sets>=1&&e.sets<=20&&lo>=1&&hi>=lo&&hi<=100))x.push(f+(plus?'+ ':'− ')+JSON.stringify(e))}ok(!x.length,'liczby klocka na skrajach: serie od 1, koniec zakresu nigdy poniżej początku '+x);await a.ctx.close()});

test(async()=>{const a=await open();await a.tap('[data-a=add]');await a.tap('[data-a=newFood]');await a.set('#etn','Xyzzy');await a.set('#ek','100');await a.tap('[data-a=wlMak]'); // własny produkt i porcja
  const x=[];for(const[s,n]of[['#ek','kalorie'],['#ep','białko'],['#ef','tłuszcz'],['#ec','węglowodany'],['#eg','porcja']]){x.push(...await refuses(a,s,['-5','99999','abc'],'[data-a=etyAdd]',n));await a.set(s,s==='#eg'?'150':s==='#ek'?'100':'0')}ok(!x.length,'własny produkt: złe liczby nie przechodzą '+x);
  await a.set('#ep','60');await a.set('#ec','60');await a.tap('[data-a=etyAdd]');ok((await a.toast()).includes('najwyżej 100 g')&&!Object.keys((await a.S()).foods||{}).length,'własny produkt: 120 g makro w 100 g nie przechodzi');
  await a.set('#ep','12,5');await a.set('#ec','4');await a.set('#ek','66');await a.tap('[data-a=etyAdd]');const f=Object.values((await a.S()).foods)[0];ok(f&&f.p===12.5&&f.g===150&&f.kcal===66,'dobry produkt z przecinkiem się zapisuje');
  await a.p.waitForTimeout(350);await a.set('#q','xyzzy');await a.p.waitForTimeout(300);await a.tap('#fl [data-a=pick]');await a.p.waitForTimeout(350);const n0=((await a.S()).days[dk(NOW)]||{items:[]}).items.length;
  const fav=async()=>Object.values((await a.S()).favs||{})[0]||{};await a.tap('[data-a=fav]');await a.set('#g','100');await a.p.waitForTimeout(350);await a.tap('[data-a=fav]');const f1=await fav(),cicho=!/ulubion/.test(await a.toast());await a.p.waitForTimeout(350);await a.tap('[data-a=fav]');const f2=await fav();ok(f1.off===1&&!f2.off&&f2.g===150&&cicho,'gwiazdka zdjęta i oddana: wraca zapamiętana porcja (150 g), a nie ta z pola, bez komunikatu na gramach');
  const y=await refuses(a,'#g',['99999','-5','abc'],'[data-a=savePortion]','gramy');await a.set('#g','82,5');await a.tap('[data-a=savePortion]');await a.p.waitForTimeout(100);const i=((await a.S()).days[dk(NOW)]||{items:[]}).items;ok(!y.length&&i.length===n0+1&&i[n0].g===82.5,'porcja: złe gramy nie przechodzą, 82,5 g tak '+y);await a.ctx.close()});

test(async()=>{const a=await open(),p=a.p,W='input[data-f=w][data-e="0"][data-s="0"]',R='input[data-f=r][data-e="0"][data-s="0"]',K='[data-a=tick][data-e="0"][data-s="0"]',s0=async()=>Object.values((await a.S()).workouts).find(w=>!w.end).ex[0].sets[0]; // seria w treningu
  await a.go('trening');await a.tap('[data-a=start][data-id=a],[data-a=startT][data-id=a]');const x=[];
  for(const[s,v,n,good]of[[W,'-5','ciężar','80'],['input[data-f=r][data-e="0"][data-s="1"]','5000','powtórzenia','8']]){if(s!==W)await a.tap('.sk[data-e="0"][data-s="1"]');await a.set(s,v);await a.tap('[data-a=tickAll][data-e="0"]');await p.waitForTimeout(60);const t=await a.toast(),w=Object.values((await a.S()).workouts).find(w=>!w.end);if(w.ex[0].sets.some(s=>s.done)||!t.includes(n)||await a.bad()!==1)x.push(v+' → „'+t+'”');await a.set(s,good)}
  ok(!x.length,'całe ćwiczenie jednym stuknięciem: zła liczba w jednej serii i nic się nie zapisuje '+x);
  await a.tap('.sk[data-e="0"][data-s="0"]');await p.waitForTimeout(350); // inny przycisk w tym samym miejscu ekranu działa dopiero po chwili
  for(const[s,v,n]of[[W,'-5','ciężar'],[W,'99999','ciężar'],[W,'1,2,3','ciężar'],[R,'5000','powtórzenia'],[R,'-8','powtórzenia']]){const good=s===W?'80':'8';await a.set(s,v);await a.tap(K);await p.waitForTimeout(60);const t=await a.toast();if((await s0()).done||!t.includes(n)||await a.bad()!==1)x.push(v+' → „'+t+'”');await a.set(s,good)}
  ok(!x.length,'seria: złe kilogramy i powtórzenia nie dają się odhaczyć '+x);await a.set(W,'82,5');await a.tap(K);await p.waitForTimeout(60);let s=await s0();await a.tap('.sk[data-e="0"][data-s="0"]');ok(s.done&&s.w==='82.5'&&!await a.bad(),'dobra seria się odhacza');
  await a.set(W,'85');await a.set(W,'99999');s=await s0();ok(s.w==='85'&&await p.inputValue(W)==='85'&&(await a.toast()).includes('ciężar'),'zrobiona seria: po złej liczbie wraca ostatnia dobra ('+s.w+')');
  await p.fill(R,'abc');s=await s0();ok(String(s.r)==='8'&&s.done,'zrobiona seria: litery nie wchodzą do zapisu nawet w trakcie pisania');
  await a.set(R,'abc');s=await s0();ok(String(s.r)==='8'&&s.done,'zrobiona seria: litery w powtórzeniach też nie zostają');await a.ctx.close()});

test(async()=>{const a=await open(),p=a.p;await a.go('trening');await a.tap('[data-a=showW]');await a.tap('[data-a=editW]');await p.waitForSelector('[data-a=saveEW]'); // popraw serie, część wczytywana po stuknięciu
  const x=[...await refuses(a,'[data-ew="4:2:w"]',['abc','-5','99999'],'[data-a=saveEW]','Przysiad ze sztangą, seria 3: ciężar'),...(await a.set('[data-ew="4:2:w"]','100'),await refuses(a,'[data-ew="0:1:r"]',['1,2,3','99999'],'[data-a=saveEW]','seria 2: powtórzenia'))];ok(!x.length,'„Popraw serie”: złe liczby nie przechodzą '+x);
  await p.waitForTimeout(600);ok(await p.evaluate(()=>{const r=document.querySelector('[aria-invalid]').getBoundingClientRect(),b=document.querySelector('.sbar').getBoundingClientRect();return r.top>0&&r.bottom<b.top}),'złe pole wjeżdża na ekran nad przycisk zapisu');
  await a.set('[data-ew="0:1:r"]','0');await a.set('[data-ew="0:0:w"]','82,5');await a.tap('[data-a=saveEW]');const e=(await a.S()).workouts.w7.ex[0];ok(e.sets.length===2&&e.sets[0].w==='82.5'&&await a.shut(),'dobre poprawki się zapisują, a 0 powtórzeń dalej usuwa serię');await a.ctx.close()});

test(async()=>{const a=await open();await a.tap('.sum .ring');const x=[]; // cel kalorii
  for(const[s,n,g]of[['#sk','kalorie','2400'],['#sp','białko','150']]){x.push(...await refuses(a,s,['-5','99999','abc'],'[data-a=saveS]',n));await a.set(s,g)}
  await a.tap('[data-a=saveS]');const g=(await a.S()).settings;ok(!x.length&&g.kcal===2400&&g.p===150&&g.f===80&&g.c===270,'cele: złe liczby nie przechodzą, dobre tak '+x);await a.ctx.close()});

test(async()=>{const a=await open(),p=a.p,n=async()=>Object.values((await a.S()).workouts).length;await a.go('trening'); // cardio i podwójne stuknięcie
  await a.tap('[data-a=cardio]');const x=[...await refuses(a,'#cmin',['-5','99999','abc'],'[data-a=cardioSave]','minuty'),...(await a.set('#cmin','45'),await refuses(a,'#cdist',['-1','99999'],'[data-a=cardioSave]','metry'))];ok(!x.length,'cardio: złe liczby nie przechodzą '+x);await a.set('#cdist','1000');const bezKom=()=>p.evaluate(()=>document.querySelector('#toast').classList.remove('on'));await bezKom(); // komunikat sam łapie stuknięcia, a tu chodzi o to, co pod nim
  const r=await p.locator('[data-a=cardioSave]').boundingBox(),q=[r.x+r.width/2,r.y+r.height/2],n0=await n(),pod=await p.evaluate(([x,y])=>{const s=document.querySelector('#shade'),I=[...document.querySelectorAll('[inert]')];s.style.display='none';I.forEach(v=>{v.inert=false});const e=document.elementFromPoint(x,y).closest('[data-a]');s.style.display='';I.forEach(v=>{v.inert=true});return e?e.dataset.a:''},q);await p.touchscreen.tap(...q);await p.waitForTimeout(80);await p.touchscreen.tap(...q);await p.waitForTimeout(250);
  ok(pod!==''&&await n()===n0+1&&await a.shut(),'dwa szybkie stuknięcia w „Zapisz”: jeden wpis, a przycisk pod arkuszem („'+pod+'”) się nie włącza');
  await bezKom();await p.waitForTimeout(100);await p.evaluate(()=>scrollTo(0,60));await p.touchscreen.tap(...q);await p.waitForTimeout(200);ok(await n()>n0+1||!await a.shut()||pod==='tab'&&await p.evaluate(()=>scrollY)===0,'to samo miejsce chwilę później reaguje normalnie');
  if(!await a.shut())await a.tap('#sheet [data-a=close]');await a.tap('#nav [data-t=dieta]');ok(await p.locator('#nav [data-t=dieta][aria-current=true]').count()===1,'stuknięcie gdzie indziej zaraz po zamknięciu arkusza działa');await a.ctx.close()});

// drugie szybkie stuknięcie w to samo miejsce: nic nie robi, gdy pod palec wjechało co innego, a ten sam przycisk dalej liczy każde
const pkt=async(p,sel)=>{await p.locator('#sheet').evaluate(e=>Promise.all(e.getAnimations().map(a=>a.finished)));for(let i=0;;i++)try{const l=p.locator(sel).first();await l.scrollIntoViewIfNeeded();const r=await l.boundingBox();return[r.x+r.width/2,r.y+r.height/2]}catch(e){if(i>4)throw e;await p.waitForTimeout(150)}}; // lista rysuje się drugi raz, gdy dojdą słowa do zdań
const razy2=async(a,sel)=>{const p=a.p,q=await pkt(p,sel);await p.touchscreen.tap(...q); // oddaje to, co po pierwszym stuknięciu jest pod palcem
  const pod=await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y).closest('[data-a],pas-n,#toast button');return e?e.dataset.a||e.dataset.k||'cofnij':''},q);await p.touchscreen.tap(...q);await p.waitForTimeout(250);return pod};
const BASEN=Object.fromEntries([1,2,3,4,5,6].map(t=>{const d=D(-7*t);return['b'+t,{id:'b'+t,u:1,kind:'cardio',name:'Basen',date:dk(d),start:+d,end:+d+27e5,min:45,ex:[]}]})),NA9=JSON.stringify({...SEED,days:{...SEED.days,[dk(NOW)]:{id:dk(NOW),u:1,items:Array.from({length:9},(_,i)=>({id:'n'+i,name:'Produkt '+i,meal:i%3,g:100,kcal:100,p:5,f:5,c:5}))}}});
const ile=async a=>{const s=await a.S(),d=s.days[dk(NOW)]||{items:[]},w=Object.values(s.workouts);return[d.items.length,d.weight||0,w.filter(w=>w.kind).length,w.filter(w=>!w.end).length,await a.shut()?'':(await a.p.locator('#sheet .top h2').innerText()).toLowerCase()].join()};
const dodaj=q=>async a=>{await a.tap('[data-a=add][data-m="0"]');if(q)await a.p.fill('#q',q)},plan=async a=>{await a.go('trening');await a.tap('.klk[data-i="0"] .plr');await a.p.locator('[data-a=klDel]').scrollIntoViewIfNeeded()};
const wToku=async a=>{await a.go('trening');await a.tap('[data-a=start][data-id=a],[data-a=startT][data-id=a]')},serie=async a=>Object.values((await a.S()).workouts).find(w=>!w.end).ex[0].sets.map(s=>+s.done).join('');
// [nazwa, dane, co przedtem, przycisk, ile ma być: wpisy dziś, waga, cardio, treningi w toku, arkusz; albo własny licznik]
for(const czesc of[
  [['Bez zmian',,async a=>{if(!await a.p.locator('[data-a=wSame]').count())await a.tap('.dk [data-k=waga]')},'[data-a=wSame]','0,81.5,0,0,'],['basen',JSON.stringify({...SEED,routines:{},workouts:BASEN}),async a=>{await a.go('trening')},'[data-a=cQuick]','0,0,7,0,'],['jak wczoraj',,async a=>{await a.tap('.dk [data-k=m0]');await a.tap('.dk [data-a=add]')},'#sheet [data-a=prop]','1,0,0,0,'],['+ z listy',,dodaj(),'#fl [data-a=quick]','1,0,0,0,śniadanie']],
  [['+ z szukania',,dodaj('ser'),'#fl [data-a=quick]','1,0,0,0,śniadanie'],['× w zdaniu',,dodaj('jajko, banan, skyr i ryż'),'[data-a=zdDel]',a=>a.p.locator('[data-a=zdDel]').count(),3],['usuń z planu',,plan,'[data-a=klDel]',async a=>(await a.S()).routines.a.ex.length,4],['ćwiczenie z listy',,async a=>{await a.go('trening');await a.tap('[data-a=klAdd]')},'#xl [data-a=klPick]',async a=>(await a.S()).routines.a.ex.length,6]],
  [...[0,3,6].map(n=>[`gramy ${n+1}. produktu`,NA9,,`#v pas-n[data-id=n${n}]`,async a=>{await a.p.waitForTimeout(500);return await ile(a)+' '+await a.p.inputValue('#g')+' g'},`9,0,0,0,produkt ${n} 100 g`])],
  [['ptaszek 1. serii',,wToku,'[data-a=tick][data-e="0"][data-s="0"]',serie,'100'],['ptaszek 2. serii',,async a=>{await wToku(a);await a.tap('.sk[data-e="0"][data-s="1"]')},'[data-a=tick][data-e="0"][data-s="1"]',serie,'010'],
    ['gwiazdka',,async a=>{await dodaj()(a);await a.tap('#fl [data-a=pick]')},'[data-a=fav]',async a=>Object.values((await a.S()).favs||{}).filter(f=>!f.off).length,1]]])
test(async()=>{const x=[],juz=[];for(const[n,raw,przed,sel,ma,ma2]of czesc){const a=await open(raw,[390,844]);if(przed)await przed(a);await a.p.waitForTimeout(350);const pod=await razy2(a,sel),f=typeof ma==='function',jest=f?await ma(a):await ile(a);juz.push(`${n} (${pod||'nic'})`);
    if(jest!==(f?ma2:ma))x.push(`${n}: jest ${jest}, ma być ${f?ma2:ma}, pod palcem „${pod}”`);await a.ctx.close()}
  ok(!x.length,'dwa szybkie stuknięcia dają to samo co jedno: '+juz.join(', ')+(x.length?' BŁĘDY '+x.join('; '):''))});
test(async()=>{const a=await open(JSON.stringify({...SEED,days:{...SEED.days,[dk(NOW)]:{id:dk(NOW),u:1,items:[1,2].map(i=>({id:'j'+i,name:'Jajko',meal:0,g:56,kcal:80,p:7,f:5,c:0}))}}}),[390,844]),p=a.p,razy=async(sel,n)=>{const q=await pkt(p,sel);for(let i=0;i<n;i++)await p.touchscreen.tap(...q);await p.waitForTimeout(200)},x=[];
  await a.tap('[data-a=editItem]');await p.waitForTimeout(350);await razy('[data-a=nset][data-n="1"]',4);const s=await p.locator('#nn').innerText();if(s!=='6')x.push('sztuki: '+s);await a.tap('#sheet [data-a=close]');await p.waitForTimeout(350);
  ok(!x.length,'ten sam przycisk stukany szybko raz za razem liczy każde stuknięcie (sztuki) '+x);await a.ctx.close()});
test(async()=>{const a=await open(),n=async()=>((await a.S()).days[dk(NOW)]||{items:[]}).items,x=[]; // posiłek ze zdania
  for(const z of['99999 g ryżu i jajko','5000 kg kurczaka i 2 jajka']){await dodaj(z)(a);await a.tap('[data-a=zdAdd]');await a.p.waitForTimeout(60);const t=await a.toast();if((await n()).length||!/^Popraw liczbę: (Ryż|Pierś|Kurczak).* od 0 do 5000\sg$/.test(t)||await a.shut())x.push(z+' → „'+t+'”');await a.tap('#sheet [data-a=close]');await a.p.waitForTimeout(350)}
  await dodaj('300 g ryżu i jajko')(a);await a.p.waitForTimeout(400);await a.tap('[data-a=zdAdd]');await a.p.waitForTimeout(60);const i=await n();ok(!x.length&&i.length===2&&i[0].g===300,'posiłek ze zdania: 99999 g i 5000 kg nie przechodzą, 300 g tak '+x);await a.ctx.close()});

test(async()=>{const a=await open(),x=[],wid=()=>a.p.locator('#toast.on').count(); // komunikat z „Cofnij” dotyczy tego, co widać, więc znika razem z dniem i zakładką
  for(const l of['#nav [data-t=trening]']){await a.p.locator('#nav [data-t=dieta]').tap();await a.p.waitForTimeout(700);await a.tap('[data-a=prop][data-m="0"]');if(!await wid())x.push('brak komunikatu');await a.p.locator(l).first().tap();if(await wid())x.push(l);await a.p.waitForTimeout(400);
    const S=await a.S();if(!S.days[dk(NOW)].items.length)x.push('wpis zginął');await a.p.locator('#nav [data-t=dieta]').tap();await a.p.locator('.sec [data-a=editItem]').first().tap();await a.tap('[data-a=delItem]');await a.p.waitForTimeout(700)}
  ok(!x.length,'komunikat z „Cofnij” znika po zmianie zakładki, a wpis zostaje '+x);await a.ctx.close()});

test(async()=>{const k=dk(NOW),a=await open(JSON.stringify({...SEED,days:{[k]:{id:k,u:1,items:[{id:'z',name:'Zupa',meal:1,g:0,kcal:300}]}}}));await a.tap('[data-a=editItem]');await a.set('#kk','150');await a.tap('[data-a=kkSave]'); // stary wpis bez gramów i makro
  const i=(await a.S()).days[k].items[0];ok(!i.g&&i.kcal===150&&i.p===0&&i.f===0&&i.c===0,'wpis bez gramów i makro: po zmianie kalorii są liczby, a nie „null” '+JSON.stringify([i.g,i.kcal,i.p,i.f,i.c]));await a.ctx.close()});

test(async()=>{for(const view of[[375,667],[390,844]]){const a=await open(undefined,view),p=a.p; // przycisk zapisu i komunikat
  const vis=async s=>p.evaluate(s=>{const b=document.querySelector(s),r=b.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return document.querySelector('#sheet').scrollTop===0&&r.bottom<=innerHeight&&b.contains(h)},s);
  const end=()=>p.evaluate(()=>{const s=document.querySelector('#sheet'),b=s.querySelector('.sbar');s.scrollTop=1e6;const l=b.previousElementSibling.getBoundingClientRect(),r=b.getBoundingClientRect();return l.bottom<=r.top+1&&s.scrollWidth<=s.clientWidth}); // na samym dole pasek niczego nie zasłania
  const o=[];await a.go('trening');await a.tap('[data-a=showW]');await a.tap('[data-a=editW]');await p.waitForSelector('[data-a=saveEW]');o.push(await vis('[data-a=saveEW]'),await end());await a.tap('#sheet [data-a=close]');await p.waitForTimeout(400);
  await a.tap('[data-a=klAdd]');await p.waitForTimeout(350);o.push(await vis('[data-a=klKon]'),await end());await p.evaluate(()=>document.querySelector('#sheet').scrollTop=0);await a.tap('#xl [data-a=klPick]');await p.waitForTimeout(60);
  o.push(await p.evaluate(()=>document.querySelector('#toast').getBoundingClientRect().bottom<=document.querySelector('[data-a=klKon]').getBoundingClientRect().top));await a.tap('#sheet [data-a=close]');await p.waitForTimeout(400);
  await a.tap('#nav [data-t=dieta]');await a.tap('.sum .ring');await a.tap('#sheet [data-a=cel]');o.push(await vis('[data-a=calcSave]'),await end());await a.tap('#sheet [data-a=close]');await p.waitForTimeout(400);
  await a.tap('[data-a=settings]');await a.tap('#sheet [data-s=info]');await a.tap('[data-a=ob]');o.push(await vis('[data-a=obGo][data-t=dieta]'),await vis('[data-a=obGo][data-t=trening]'));
  ok(o.every(Boolean),view.join('×')+': „Zapisz” widać od razu w „Popraw serie”, planie i celu, oba przyciski w powitaniu, a komunikat nie zasłania zapisu '+o.map(Number).join(''));await a.ctx.close()}});

const y=dk(D(-1)),DMG=[['dzień bez listy posiłków',{days:{[y]:{id:y,weight:81}}}],['posiłek bez nazwy',{days:{[y]:{id:y,items:[{id:'a',meal:0,g:100,kcal:100}]}}}],['trening bez listy ćwiczeń',{workouts:{a:{id:'a',date:y,start:+D(-1),end:+D(-1)+36e5,name:'Góra'}}}],
  ['trening bez daty',{workouts:{a:{id:'a',start:+D(-1),end:+D(-1)+36e5,name:'Góra',ex:[]}}}],['plan bez listy ćwiczeń',{routines:{a:{id:'a',name:'Góra',d:1}}}],['urwany zapis','{"days":{"2027-01-1']];
test(async()=>{const x=[];for(const[n,s]of DMG){const a=await open(typeof s==='string'?s:JSON.stringify({...SEED,...s})),e0=errs.length;await a.go('trening');await a.tap('[data-a=kal]');await a.p.waitForTimeout(350);await a.tap('#sheet .top [data-a=close]');await a.p.waitForTimeout(350);await a.go('dieta');if(!await a.p.locator('#v .dz .dk').count()||errs.length>e0)x.push(n);await a.ctx.close()}
  ok(!x.length,'uszkodzony zapis: aplikacja startuje i otwiera wszystkie zakładki '+x)});
test(async()=>{const a=await open(),e0=errs.length;await a.tap('[data-a=settings]');await a.tap('#sheet [data-s=dane]');await a.tap('[data-a=imp]');await a.p.fill('#imt',JSON.stringify({days:{[y]:{id:y,u:9e15,weight:80}},workouts:{z:{id:'z',date:y,start:+D(-1),end:+D(-1)+1,name:'Z kopii'}}}));await a.tap('[data-a=impGo]');await a.p.waitForTimeout(350);await a.go('trening');
  ok(errs.length===e0&&/z kopii/i.test(await a.p.locator('#v').innerText()),'wczytana kopia z niepełnymi wpisami nie psuje ekranu');await a.ctx.close()});
// data na górze Diety otwiera Kalendarz: „Inny dzień” to pole daty telefonu. Wybrany dzień otwiera się od razu, wyczyszczone pole nic nie robi, „Dziś” wraca
test(async()=>{const a=await open(),p=a.p,h=()=>p.locator('.band h1').innerText(),t0=await h();await a.tap('.band h1 button');await p.locator('#sheet').evaluate(e=>Promise.all(e.getAnimations().map(a=>a.finished)));const traf=await p.evaluate(()=>{const q=document.querySelector('.inny').getBoundingClientRect();return document.elementFromPoint(q.x+q.width/2,q.y+q.height/2).id});
  await p.fill('#dzien','');await p.waitForTimeout(80);const t1=await h();await p.fill('#dzien',dk(D(-1)));await p.waitForTimeout(80);const t2=await h(),jest=/Banan/.test(await p.locator('#v').innerText());await a.tap('.di [data-a=today]');await p.waitForTimeout(350);const t3=await h();
  ok(traf==='dzien'&&t1===t0&&/^wczoraj/i.test(t2)&&jest&&t3===t0,`dzień z kalendarza (${[t0,t1,t2,t3].map(x=>x.replace(/\n/g,' ')).join(' / ')})`);await a.ctx.close()});
// klawiatura telefonu zakrywa dół strony (visualViewport maleje, strona nie), a w arkuszu „Dodaj” komunikat nie może leżeć na „+” z listy
test(async()=>{const a=await open(),p=a.p,kb=h=>p.evaluate(h=>{Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>innerHeight-h});visualViewport.dispatchEvent(new Event('resize'))},h),od=()=>p.evaluate(()=>innerHeight-document.querySelector('#toast.on').getBoundingClientRect().bottom);
  await a.tap('[data-a=add]');await p.fill('#q','jogurt');await p.waitForTimeout(300);await kb(336);await a.tap('#fl [data-a=quick]');await p.waitForTimeout(60);const k=await od();await kb(0);const n=await od();
  ok(k>=336&&k<360&&n>=10&&n<30,`komunikat w arkuszu: nad klawiaturą, a bez niej przy samym dole (${k}, ${n})`);await a.ctx.close()});

let k=0;await Promise.all([0,1,2].map(async()=>{while(k<T.length)await T[k++]()}));
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
