// Test: szukanie w „Dodaj” wybacza jedną pomyłkę w słowie, ale tylko wtedy, gdy zwykłe szukanie nic nie znajdzie. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/literowki.js [light|dark]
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

// sama reguła jednej pomyłki
const u=await p.evaluate(async()=>{const m=await import(document.querySelector('script[type=module]').src.replace('ui/app.js','core/foods.js'));const n=m.near;
  return{brak:n('kurcak','kurczak'),zbedna:n('skyyr','skyr'),zla:n('jogutt','jogurt'),zamiana:n('jogrut','jogurt'),poczatek:n('kurcz','kurczakowy'),dwie:n('krczk','kurczak'),inne:n('banan','kurczak'),krotkie:m.typoAlts('sre',['serek']).length,liczba:m.typoAlts('2500',['serek']).length}});
ok(u.brak===2&&u.zbedna===2&&u.zla===2&&u.zamiana===2,'brakująca, zbędna, zła i przestawiona litera '+JSON.stringify(u));
ok(u.poczatek===1&&u.dwie===0&&u.inne===0,'sam początek słowa słabiej, dwie pomyłki i inne słowo wcale');
ok(!u.krotkie&&!u.liczba,'krótkich słów i liczb nie zgaduje');

await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').first().click();
await p.fill('#q','nutella');await p.waitForFunction(()=>/Nutella/.test(document.querySelector('#fl').innerText)); // baza z produkty.txt wczytana
const search=async q=>{await p.fill('#q',q);await p.waitForTimeout(150);return p.evaluate(()=>({n:[...document.querySelectorAll('#fl [data-a=pick]')].map(x=>(x.firstElementChild||x).firstChild.textContent.trim()),t:document.querySelector('#fl').innerText.includes('Podobne nazwy')}))};
for(const[q,re]of[['kurcak',/^Kurczak/],['skyyr',/^Skyr/],['twróg',/^Twaróg/],['jajecznca',/^Jajecznica/],['serek wejski',/^Serek wiejski/],['jogrut naturalny',/^Jogurt naturalny/],['granloa',/^Granola domowa$/],['kotlet babic',/^Kotlet babci Zosi$/]]){
  const l=await search(q);ok(l.t&&l.n[0]&&re.test(l.n[0]),`„${q}” → ${l.n[0]}`)}
await search('serek wejski');await p.screenshot({path:path.join(OUT,'literowki.png')});
for(const q of['kurczak','kurcz','skyr','twarog','serek wiejski','mleko 2%','']){const l=await search(q);ok(!l.t&&(q===''||l.n.length>0),`„${q}” bez zgadywania`)}
const z=await search('xqzwv');ok(!z.n.length&&!z.t,'bełkot nadal nie daje wyników');
await search('kurcak');await p.locator('#fl [data-a=pick]').first().click();await p.waitForTimeout(200);
const sh=await p.locator('#sheet').innerText();ok(/kurczak z ryżem i warzywami/i.test(sh)&&!/podobne nazwy/i.test(sh),'stuknięcie podobnej nazwy otwiera właściwy produkt: '+sh.split('\n')[0]);
ok(!errs.length,'bez błędów '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
