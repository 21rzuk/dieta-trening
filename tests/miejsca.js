// Test: produkty z piekarni i sieci (tools/miejsca.txt) w wyszukiwarce, z wagą całej sztuki. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/miejsca.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const R=path.join(__dirname,'..');let s='';try{s=execFileSync('python3',[path.join(R,'tools/miejsca.py'),path.join(R,'produkty.txt')],{encoding:'utf8'}).trim()}catch(e){s='';console.log(String(e.stderr))}
ok(/produktów/.test(s),'lista bez błędów: '+s);
const P=fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n');let m='',sl='',brak=[];
for(const l of fs.readFileSync(path.join(R,'tools/miejsca.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;if(l[0]==='='){[m,sl='']=l.slice(1).split('|')[0].split(';').map(x=>x.trim());continue}
  const a=l.split('|'),w=['',`${a[0]} (${m})`,...a.slice(1,5),a[5],sl,a[5]?'1':'0'].join('|');if(!P.includes(w))brak.push(w)}
ok(!brak.length,'cała lista jest w produkty.txt '+brak.slice(0,3));
// firmy z listy zna też kod (SIECI): bez promocji z marketu, poza listą zakupów i poza paragonem
const V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),{SIECI,pmatch}=await I('foods.js'),{S}=await I('state.js'),{shift,today}=await I('util.js'),{lista}=await I('zakupy.js'),{listy}=await I('paragon.js');
const F=fs.readFileSync(path.join(R,'tools/miejsca.txt'),'utf8').split('\n').filter(l=>l[0]==='=').map(l=>l.slice(1).split(/[|;]/)[0].trim());ok(F.every(f=>SIECI.includes(f))&&SIECI.every(f=>F.includes(f)),'SIECI w core/foods.js zgadza się z listą: '+F.join(', '));
ok(pmatch({k:['szynk']},'Szynka z indyka')&&!pmatch({k:['szynk']},'Bagietka z szynką ('+F[F.length-1]+')'),'szynka z gazetki nie jest promocją na bagietkę z sieci');
for(let i=1;i<=7;i++)S.days[shift(today(),-i)]={id:shift(today(),-i),items:[{name:'Big Mac (McDonald\'s)',g:235,kcal:543,p:27,f:28,c:42,meal:1},{name:'Skyr naturalny',g:150,kcal:95,p:18,f:0,c:6,meal:0},{name:'Pizza (Ristorante)',g:300,kcal:700,p:25,f:30,c:80,meal:2}]};
{const z=lista(),n=[...z.L,...z.moze].map(x=>x.name);ok(n.includes('Skyr naturalny')&&n.includes('Pizza (Ristorante)')&&!n.some(x=>/McDonald/.test(x)),'lista zakupów bez jedzenia z sieci: '+n.join(', '))}
ok(!listy({L:[{name:'Bagietka z szynką (X)',firma:'x'},{name:'Bagietka',firma:undefined}]})[3][0].some(f=>f.firma),'na paragonie nie ma jedzenia z sieci');
const b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:process.argv[2]||'light',hasTouch:true});
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')},JSON.stringify({settings:{},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}));
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/');await p.waitForTimeout(600);
await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').first().click();
await p.fill('#q','nutella');await p.waitForFunction(()=>/Nutella/.test(document.querySelector('#fl').innerText));
for(const[q,re]of[['pizza salami',/Pizza salami \(Lubaszka\)[^]*?250\sg · 545 kcal/],['lubaszka pizza',/Pizza hawajska \(Lubaszka\)/],['focaccia di parma',/Focaccia Di Parma \(Lubaszka\)[^]*?300\sg · 837 kcal/],['big mac',/Big Mac \(McDonald's\)[^]*?235\sg · 543 kcal/],['mcdonalds frytki',/Frytki średnie \(McDonald's\)/],['orlen wrap',/Wrap Gyros \(Stop Cafe Orlen\)/]]){
  await p.fill('#q',q);await p.waitForTimeout(150);const t=await p.locator('#fl').innerText();ok(re.test(t),`„${q}” → ${t.replace(/\s+/g,' ').slice(0,110)}`)}
await p.fill('#q','burger');await p.waitForTimeout(150);const bu=await p.locator('#fl').innerText(),fb=(bu.match(/\((KFC|McDonald's|Stop Cafe Orlen)\)/g)||[]).length;ok(fb>0&&fb<=12,'„burger”: najwyżej 12 z sieci, jest '+fb);
ok(!errs.length,'bez błędów na stronie '+errs);
await b.close();console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})();
