// Test: zrzut ekranu z zamówieniem (układ jak w Jushu) → „Sprawdź zakupy”. Zamówienia są zmyślone, bez znaków sklepu.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zamowienie.js
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
/* rdzeń: tekst wklejony z zaznaczenia na zdjęciu */
const V=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8').match(/const V = '([^']+)'/)[1],imp=f=>import(pathToFileURL(path.join(__dirname,'..',f)).href+'?v='+V);
const P=await imp('core/paragon.js'),{nz}=await imp('core/util.js'),jest=(t,c,m)=>{const x=P.pozycje(t).join('|');ok(x===c,m+(x===c?'':': '+x))};
jest('12:34\nAB00000000C000\nTwoje zamówienie\nSer żółty Gouda\nplastry\n150 g\n2 szt.\n10,98 zł\nBanany\n1 kg\n1 szt.\n5,99 zł\nPodsumowanie rachunku\nBanany','Ser żółty Gouda plastry 150 g|Banany 1 kg','tekst: każda dana w osobnej linii');
jest('Ser żółty Gouda\n150 g\nBanany\n1 kg\nKaucja\n1 szt. 0,50 zł\n2 szt. 10,98 zł\n1 szt. 5,99 zł','Ser żółty Gouda 150 g|Banany 1 kg','tekst: ceny na końcu, bez kaucji');
jest('350 g 2 szt. 10,98 zł\nBaton musli z kawałkami owoców...\n100 g 1 szt. 5,99 zł','Baton musli z kawałkami owoców 100 g','ucięty początek listy i wielokropek');
jest('PARAGON FISKALNY\nBułka 3 szt. x 0,99 2,97\nMleko 1 x3,49 3,49C','Bułka|Mleko','zwykły paragon zostaje paragonem');
jest('Bułka 3 szt. x 0,99 2,97 zł\nMleko 2% 1 x3,49 3,49C','Bułka|Mleko 2%','paragon ze sztukami w linii też');
ok(P.zrzut([{t:'Mleko',x:100,y:50,w:80,h:20,kat:0},{t:'3,49C',x:300,y:50,w:50,h:20,kat:0}])==='','kawałki paragonu to nie zamówienie');
const L=fs.readFileSync(path.join(__dirname,'../produkty.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')).filter(a=>a.length>=6).map(a=>({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:''))}));
const linia=(n,w)=>P.sprawdz(`${n}\n${w} 1 szt. 9,99 zł`,{L},[])[0],wyb=l=>l.c===null||l.c<0?'':nz(l.m[l.c].name);
for(const[n,w,re]of[['Chrupki Cheetos Flamin Hot','80 g',/cheetos flamin hot/],['Wafel Kit Kat Chunky White','40 g',/kit ?kat chunky white/],['Baton Snickers','50 g',/^snickers/],['Baton Mars','51 g',/^mars/],['Tymbark jabłko mięta','500 ml',/jablko mieta/],['Piątnica Serek wiejski wysokobiałkowy','200 g',/serek wiejski wysokobialkowy/],['Napój gazowany Coca-Cola Zero','500 ml',/cola/]]){
  const l=linia(n,w);ok(re.test(wyb(l)),n+' → '+wyb(l))}
ok(linia('Napój gazowany Coca-Cola Zero','500 ml').m[0].kcal<5,'„Zero” nie zamienia się w zwykłą colę');
ok(linia('Lody Zorblax Snickers','450 ml').m.every(f=>/lod|ice/.test(nz(f.name))),'lody to nie baton o tej samej nazwie');
/* zrzut ekranu w przeglądarce */
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),ctx=await b.newContext({viewport:{width:390,height:844}}),p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,body:''}));
await p.goto((process.env.URL0||'http://localhost:8123/'));await p.evaluate(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.v1',JSON.stringify({settings:{},days:{'2026-01-01':{id:'2026-01-01',items:[]}},savedAt:Date.now()}))});await p.reload();await p.waitForTimeout(500);
await p.locator('[data-a=add]').first().click();await p.locator('[data-a=skan]').click();await p.locator('.skt [data-k=paragon]').click();
await p.setInputFiles('#prf',__dirname+'/zamowienie-zam.jpg');await p.waitForSelector('#parok',{timeout:60000});
let t=await p.locator('#sheet').innerText();ok(await p.locator('.prw').count()===6&&/Pominięte: 1/i.test(t),'zrzut: 6 pozycji do sprawdzenia, płyn do naczyń pominięty ('+await p.locator('.prw').count()+')');
ok(!/zamówienie|AB0000|szt\.|LEMON|Podsumowanie/i.test(t),'bez nagłówka, numeru, cen i napisów z miniatur');
await p.locator('[data-a=skan]').click();await p.setInputFiles('#prf',__dirname+'/zamowienie-uciete.jpg');await p.waitForFunction(()=>document.querySelectorAll('.prw').length===11,null,{timeout:60000}).catch(()=>{});
t=await p.locator('#sheet').innerText();ok(await p.locator('.prw').count()===11&&/Mleko UHT/.test(t),'drugi zrzut, przewinięty w połowie pozycji: dochodzi 5 ('+await p.locator('.prw').count()+')');
await p.locator('#parok').click();t=await p.locator('#fl').innerText();ok(/kupione ostatnio/i.test(t)&&/Snickers/.test(t),'produkty w „Kupione ostatnio”');
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));
await b.close();console.log(fails?`\nFAILED: ${fails}`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
