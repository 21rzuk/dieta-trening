// Niedojedzone, dokładka i połówki (core/czastka.js, tests/niedojedzone.txt). node tests/niedojedzone.js [light|dark], serwer na 8123.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'),fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',scheme=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{globalThis.localStorage={getItem(){return null},setItem(){}};
const V=(fs.readFileSync(path.join(__dirname,'../ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V),{zdanie,kandydaci}=await I('zdanie.js'),{potoczne}=await I('kuchnia.js'),{BASE,unitsOf}=await I('foods.js'),{nz}=await I('util.js'),{czastki}=await I('czastka.js'),K=kandydaci(BASE,unitsOf);
for(const l of fs.readFileSync(path.join(__dirname,'niedojedzone.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const[q,o]=l.split('|'),c=czastki(potoczne(q)),L=c.zmien(zdanie(c.txt,K)),O=o.split(';');
  ok(!L.some(x=>x.brak)&&L.length===O.filter(x=>x[0]!=='-').length&&O.every(x=>{const[a,g]=x.replace(/^-/,'').split('='),y=L.find(z=>nz(z.name).startsWith(a));return x[0]==='-'?!y:y&&(!g||Math.abs(y.g-g)<=.06*g+1)}),`„${q}”: ${L.map(x=>x.brak?'nie zna: '+x.txt:x.name+' '+x.g).join(', ')}`)}
// zdania bez takich słów przechodzą bez zmian
{const zle=[];let n=0;for(const p of ['zdanie-kcal.txt','zdanie-poprawki.txt','ilosci.txt','miasto.txt','na-oko.txt','kuchnia.txt'])for(const l of fs.readFileSync(path.join(__dirname,p),'utf8').split('\n')){const q=l.split('|')[0].trim(),go=s=>s.replace(/[\s,;.]+/g,' ').trim();if(!q||q[0]==='#'||/nie zjadłem całe/.test(q))continue;n++;if(go(czastki(q).txt)!==go(q))zle.push(q)}ok(!zle.length,`${n} innych zdań zostaje, jak było${zle.length?': '+zle.slice(0,3).join('; '):''}`)}
// w aplikacji
const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],ctx=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:scheme,serviceWorkers:'block'});
await ctx.addInitScript(()=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{kcal:2400,p:150,f:80,c:260,promo:0},days:{},foods:{},favs:{},routines:{},workouts:{}}))});await ctx.route(x=>/openfoodfacts|anthropic/.test(x.hostname),r=>r.abort());
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);
const wait=(n=200)=>p.waitForTimeout(n),it=async()=>Object.values(await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).days)).flatMap(d=>d.items||[]).map(i=>i.meal+' '+i.name+' '+i.g).join(', '),W=async()=>(await p.locator('#zdl .row').allInnerTexts()).map(x=>x.replace(/\s+/g,' ')).join(' | ');
const pisz=async t=>{await p.locator('#q').fill(t);await wait(400)};
await posilek(p,1);await p.locator('[data-a=add][data-m="1"]').tap();await p.locator('#q').tap();
await pisz('schabowy z ziemniakami, zostawiłem połowę ziemniaków');ok(/Kotlet schabowy[^|]*150 g[^|]*\| Ziemniaki bez reszty 125 g/i.test(await W()),'lista z dopiskiem: '+await W());if(process.env.OUT)await p.screenshot({path:process.env.OUT+'/niedojedzone-'+scheme+'.png'});
await pisz('burger, połowę zostawiłem');ok(/^Burger domowy bez reszty 150 g/i.test(await W()),'jedna rzecz też: '+await W());
await pisz('na śniadanie owsianka, nie dojadłem, na obiad pierogi z dokładką');ok(/Owsianka[^|]*225 g[^|]*\| Pierogi ruskie z dokładką 375 g/i.test(await W()),'każdy posiłek osobno: '+await W());
await p.locator('[data-a=zdAdd]').tap();await wait(300);ok(/0 Owsianka na mleku 225, 1 Pierogi ruskie 375/.test(await it()),'w dzienniku: '+await it());
ok(!errs.length,'bez błędów'+(errs.length?': '+errs[0]:''));await b.close();console.log(fails?fails+' błędów':'Wszystko dobrze');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
