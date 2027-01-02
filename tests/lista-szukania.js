// Test: litera w „Dodaj” rysuje najpierw wiersze, które widać, a resztę zaraz po tej klatce. Ta sama lista, ta sama kolejność, przewinięta lista nie skacze. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/lista-szukania.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const SEED={settings:{},days:{[D(-1)]:{items:[{id:'a1',meal:1,name:'Kotlet babci Zosi',kcal:300,p:20,f:15,c:10,g:150}]}},foods:{x1:{id:'x1',name:'Granola domowa',kcal:450,p:10,f:15,c:60,g:50}},routines:{},workouts:{},favs:{},savedAt:Date.now()};
(async()=>{
const b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:process.argv[2]||'light',hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')},JSON.stringify(SEED));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto((process.env.URL0||'http://localhost:8123/'));await p.waitForTimeout(600);
await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').first().click();
await p.fill('#q','nutella');await p.waitForFunction(()=>/Nutella/.test(document.querySelector('#fl').innerText));
// wiersze tuż po literze (jeszcze przed klatką) i po chwili
const litera=q=>p.evaluate(async q=>{const W=()=>[...document.querySelectorAll('#fl .row [data-a=pick]')].map(x=>x.dataset.i+' '+x.innerText.replace(/\s+/g,' ')),e=document.querySelector('#q');e.value=q;e.dispatchEvent(new InputEvent('input',{bubbles:true}));const od=W();await new Promise(r=>setTimeout(r,120));return{od,po:W()}},q);
const s=await litera('ser');
ok(s.po.length===60,'„ser”: w końcu cała lista, '+s.po.length+' wierszy');
ok(s.od.length>=13&&s.od.length<20,'od razu tylko tyle, ile mieści ekran: '+s.od.length);
ok(s.od.every((x,i)=>x===s.po[i])&&s.po.every((x,i)=>x.startsWith(i+' ')),'pierwsze wiersze zostają na swoich miejscach, numery idą po kolei');
// litery szybsze niż klatka: zostaje tylko ostatnia lista
const w=await p.evaluate(async()=>{const e=document.querySelector('#q');for(const q of['mle','mlek','mleko']){e.value=q;e.dispatchEvent(new InputEvent('input',{bubbles:true}))}await new Promise(r=>setTimeout(r,150));return[...document.querySelectorAll('#fl .row [data-a=pick]')].map(x=>x.dataset.i+' '+x.innerText.replace(/\s+/g,' '))});
const m=await litera('mlek'),m2=await litera('mleko');
ok(w.length===m2.po.length&&w.every((x,i)=>x===m2.po[i]),'trzy litery w jednej klatce: lista ostatniej, bez resztek po poprzednich ('+w.length+')');
// stuknięcie w daleki wiersz bierze właśnie ten produkt
await litera('ser');const n=await p.evaluate(()=>{const b=document.querySelectorAll('#fl .row [data-a=pick]')[45];b.scrollIntoView({block:'center'});return b.querySelector('div').firstChild.textContent.trim()});
// ten sam tekst narysowany jeszcze raz (duża baza doszła, zmienił się posiłek): lista stoi, gdzie stała
const y=await p.evaluate(async()=>{const s=document.querySelector('#sheet'),a=s.scrollTop,e=document.querySelector('#q');e.dispatchEvent(new InputEvent('input',{bubbles:true}));const n=document.querySelectorAll('#fl .row').length,b=s.scrollTop;await new Promise(r=>setTimeout(r,120));return{a,b,c:s.scrollTop,n}});
ok(y.a>500&&y.a===y.b&&y.b===y.c&&y.n>=60,'ten sam tekst rysuje się cały naraz, przewinięcie zostaje '+JSON.stringify(y));
await p.locator('#fl .row [data-a=pick]').nth(45).click();await p.waitForTimeout(400);
ok((await p.locator('#sheet').innerText()).toLowerCase().includes(n.toLowerCase()),'stuknięcie w 46. wiersz otwiera ten produkt: '+n);
// otwarcie z długą listą ulubionych: najpierw to, co mieści ekran, zaraz potem reszta, także sekcja pod ulubionymi
{const S2={...SEED,days:{[D(-1)]:{items:[1,2,3].map(i=>({id:'b'+i,meal:0,name:'Danie '+i,kcal:300,p:20,f:15,c:10,g:150}))}},favs:Object.fromEntries([...Array(40)].map((_,i)=>['f:ulub '+i,{id:'f:ulub '+i,name:'Ulub '+i,kcal:100,p:5,f:5,c:5,g:50+i,u:1}]))},c2=await b.newContext({viewport:{width:390,height:844},colorScheme:process.argv[2]||'light',hasTouch:true}),q=await c2.newPage();q.on('pageerror',e=>errs.push(e.message));
await q.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',s)},JSON.stringify(S2));await q.goto(process.env.URL0||'http://localhost:8123/');await q.waitForTimeout(600);await posilek(q,0);
const o=await q.evaluate(async()=>{const W=()=>[...document.querySelectorAll('#fl .row [data-a=pick]')].map(x=>x.dataset.i+' '+x.innerText.replace(/\s+/g,' ')),H=()=>[...document.querySelectorAll('#fl .fh')].map(x=>x.textContent);[...document.querySelectorAll('[data-a=add][data-m="0"]')].find(x=>x.getClientRects().length).click();const od=W();await new Promise(r=>setTimeout(r,150));return{od,po:W(),h:H(),k:[...document.querySelectorAll('#fl>.card')].map(c=>c.querySelectorAll('[data-a=pick]').length)}});
ok(o.od.length>=13&&o.od.length<20&&o.po.length>=43&&o.od.every((x,i)=>x===o.po[i])&&o.po.every((x,i)=>x.startsWith(i+' ')),`otwarcie z ulubionymi: od razu ${o.od.length}, zaraz potem ${o.po.length} wierszy po kolei`);
ok(o.h.join()==='Ulubione,Ostatnio jedzone'&&o.k.slice(-2)[0]===40,'ulubione i ostatnio jedzone dalej osobno: '+o.h.join(', ')+' '+o.k);await c2.close()}
// „Zamień na coś innego”: od razu cała lista do zamiany, bez „+” i bez propozycji całego posiłku, także wiersze dorysowane po klatce
{const c2=await b.newContext({viewport:{width:390,height:844},colorScheme:process.argv[2]||'light',hasTouch:true}),q=await c2.newPage();q.on('pageerror',e=>errs.push(e.message));await q.addInitScript(([s,k])=>{const S=JSON.parse(s);S.days[k]={items:[{id:'z1',meal:0,name:'Danie zamieniane',kcal:300,p:20,f:15,c:10,g:137}]};S.favs=Object.fromEntries([...Array(40)].map((_,i)=>['f:ulub '+i,{id:'f:ulub '+i,name:'Ulub '+i,kcal:100,p:5,f:5,c:5,g:50+i,u:1}]));localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',JSON.stringify(S))},[JSON.stringify(SEED),D(0)]);
await q.goto(process.env.URL0||'http://localhost:8123/');await q.waitForTimeout(600);await q.evaluate(()=>document.querySelector('#v [data-a=editItem][data-id=z1]').click());await q.locator('#sheet [data-a=swapAny]').click();await q.waitForTimeout(200);
const w=await q.evaluate(()=>{const L=[...document.querySelectorAll('#fl [data-a=pick]')];return{n:L.length,plus:document.querySelectorAll('#fl [data-a=quick]').length,g:L.filter(x=>/137\sg/.test(x.innerText)).length,t:document.querySelector('#sheet h2').textContent,tpk:document.querySelectorAll('#fl .tpk').length}});
ok(w.n>=40&&!w.plus&&w.g===w.n&&!w.tpk&&/^Zamień/.test(w.t),'zamiana: wszystkie wiersze z gramami zamienianej rzeczy '+JSON.stringify(w));await c2.close()}
ok(!errs.length,'bez błędów w konsoli '+errs.slice(0,2));
await b.close();console.log(fails?`\n${fails} błędów`:'\nWszystko działa');process.exit(fails?1:0)})();
