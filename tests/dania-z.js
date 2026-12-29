// Danie, które zna tylko szukanie, i osobna rzecz obok („bitki schabowe z ziemniakami”), zwykła wieprzowina i kanapka z tuńczykiem: co widać w „Dodaj”.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/dania-z.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'),fs=require('fs'),CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
// zdanie, wzorce kolejnych wierszy karty; bez wzorców: karty nie ma, jest lista, a pierwszy wynik pasuje do ostatniego
const T=[['bitki schabowe z ziemniakami',/^Bitki schabowe/,/^Ziemniaki/],['bitki wołowe z kaszą',/^Bitki wołowe/,/^Kasza/],['bitki wołowe i kasza',/^Bitki wołowe/,/^Kasza/],['ratatuj z ryżem',/^Ratatuj/,/^Ryż/],['zupa ogonowa z chlebem',/^Zupa ogonowa/,/^Chleb/],['klopsiki szwedzkie z ziemniakami',/^Klopsiki szwedzkie/,/^Ziemniaki/],
  ['schabowy z kaszą',/^Kotlet schabowy/,/^Kasza/],['wieprzowina i ziemniaki',/^Wieprzowina pieczona/,/^Ziemniaki/],['duszona wieprzowina z kaszą',/^Wieprzowina duszona/,/^Kasza/],['wieprzowina słodko-kwaśna z ryżem',/^Wieprzowina słodko/,/^Ryż/],
  ['kanapka z tuńczykiem',/^Chleb/,/^Tuńczyk/]],LISTA=[['bitki schabowe',/^Bitki schabowe/],['makaron z tuńczykiem',/^Makaron z tuńczykiem/],['mielona wieprzowina',/^Mięso mielone wieprzowe/],['kurczak z ryżem',/^Kurczak z ryżem/],['zupa ogonowa z makaronem',/^Zupa ogonowa/]];
(async()=>{const b=await chromium.launch({executablePath:CHROME}),c=await b.newContext({viewport:{width:390,height:844}});await c.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')},JSON.stringify({settings:{},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}));const p=await c.newPage();p.on('pageerror',e=>ok(false,'błąd strony: '+e.message));
  await p.goto((process.env.URL0||'http://localhost:8123')+'/');await p.waitForTimeout(600);await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').first().click();
  await p.fill('#q','nutella');await p.waitForFunction(()=>/Nutella/.test(document.querySelector('#fl').innerText));
  const co=async q=>{await p.fill('#q','');await p.fill('#q',q);await p.waitForTimeout(350);return p.evaluate(()=>({karta:[...document.querySelectorAll('#zdl .qx')].map(e=>(e.firstChild.textContent||'').trim()),lista:(document.querySelector('#fl .card .row')||{}).innerText||''}))};
  for(const[q,...w]of T){const r=await co(q);ok(r.karta.length===w.length&&w.every((x,i)=>x.test(r.karta[i])),`„${q}”: ${r.karta.join(' + ')||'sama lista: '+r.lista.split('\n')[0]}`)}
  for(const[q,w]of LISTA){const r=await co(q);ok(w.test(r.karta.length?r.karta.join('+'):r.lista),`„${q}”: ${r.karta.join(' + ')||r.lista.split('\n')[0]}`)}
  await b.close();console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
