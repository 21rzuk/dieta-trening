// Pizza i burger przeczytane z karty w restauracji to jedna rzecz policzona ze składników. Arkusz „Powiedz”. node tests/menu.js [light|dark], serwer na 8123. Zdania są wymyślone.
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)fails++};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[],c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block'});
await c.addInitScript(()=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',JSON.stringify({settings:{setup:1,kcal:2500,p:150},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}}))});
await c.route(u=>u.hostname!=='localhost',r=>r.abort());const p=await c.newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.clock.install({time:new Date(2026,10,18,20,0)});await p.goto(URL0);await p.waitForSelector('#nav [aria-current]');await p.clock.runFor(2500);
await p.locator('[data-a=mow]').tap();await p.clock.runFor(700);
ok(await p.evaluate(()=>document.activeElement.id==='q'&&document.activeElement.tagName==='TEXTAREA'),'„Powiedz” otwiera pole z kursorem, więc klawiatura z mikrofonem jest od razu');
ok(await p.locator('.mwh').count()===1,'pierwszy raz mówi, gdzie jest mikrofon');
const roz=async s=>{await p.fill('#q',s);await p.clock.runFor(500);return p.evaluate(()=>{const b=document.querySelector('[data-a=zdAdd]');return[document.querySelector('#fl').innerText.split('Albo')[0],b?+(b.innerText.match(/(\d+)\s*kcal/i)||[])[1]:0]})};
for(const[s,jest,brak,od,dod]of[
 ['pizza z salami, papryką i oliwkami, do tego cola',['Pizza: salami, papryka, oliwki','Cola'],['Papryka czerwona','sprawdź'],900,1200],
 ['pizza z sosem pomidorowym, mozzarellą, szynką parmeńską, rukolą i parmezanem',['Pizza: szynka parmeńska, rukola, parmezan'],['pomidor,','Mozzarella'],750,1000],
 ['pizza capricciosa, sos pomidorowy, mozzarella, szynka, pieczarki, oliwki',['Pizza capricciosa'],['Szynka'],700,1000],
 ['pizza z gorgonzolą, gruszką i orzechami',['Pizza: gorgonzola, gruszka, orzechy'],[],800,1100],['pizza z tuńczykiem i cebulą',['Pizza: tuńczyk, cebula'],[],700,950],
 ['pizza na cienkim cieście, sos pomidorowy, mozzarella, szynka cotto, pieczarki i rukola',['Pizza: szynka, pieczarki, rukola'],['Panna'],700,950],
 ['pizza hawajska z podwójnym serem',['Pizza hawajska, podwójny ser'],[],850,1100],['pizza quattro formaggi i piwo',['Pizza cztery sery','Piwo'],[],900,1100],
 ['dwa kawałki pizzy z salami i cola',['Pizza salami','Cola'],[],500,800],['pizza z frytkami',['Pizza margherita','Frytki'],[],1000,1250],['pizza, sałatka, piwo',['Pizza margherita','Piwo'],[],900,1400],['pizza z salami i oliwki',['Pizza salami','Oliwki'],[],720,950],
 ['dwa kawałki pizzy z ośmiu',['Pizza margherita'],[],280,320],['trzy kawałki pizzy z salami z 8 i cola',['Pizza salami','Cola'],[],520,620],
 ['burger z bekonem i serem cheddar i cola',['Burger: bekon, ser','Cola'],['Boczek'],900,1100],['burger z wołowiną, bekonem, cheddarem i karmelizowaną cebulą, frytki i cola',['Burger: bekon, ser','Frytki','Cola'],['Cebula'],1200,1500],
 ['pizza z szynką i pieczarkami, sos czosnkowy',['Pizza z szynką i pieczarkami','Sos czosnkowy'],['czosnek'],740,820],['pizza funghi, ostry sos i cola',['Pizza funghi','Sos ostry','Cola'],['Czosnek'],950,1100],['pizza z sosem czosnkowym, kurczakiem i kukurydzą',['Pizza: kurczak, kukurydza','Sos czosnkowy'],['czosnek'],850,1000],
 ['pizza kebab, sos pomidorowy, ser, mięso kebab, cebula, sos czosnkowy',['Pizza kebab','Sos czosnkowy'],['tortilli','garmażeryjne'],850,1100],['pizza cztery pory roku',['Pizza cztery pory roku'],['Por ','sprawdź'],750,1000],['pizza prosciutto e funghi i cola',['Pizza z szynką i pieczarkami','Cola'],[],750,950],
 ['trzy kawałki capricciosy',['Pizza'],['Lidl'],700,950],['zjadłem margheritę i colę',['Pizza margherita','Cola'],['sprawdź'],800,1000],['pizza z owocami morza',['Pizza: owoce morza'],[],700,900],
 ['burger klasyczny, wołowina, sałata, pomidor, ogórek, cebula, sos, frytki',['Burger domowy','Frytki'],['Sałata','Wołowina','sprawdź'],950,1200],['smash burger, podwójne mięso, cheddar, pikle',['Burger: podwójne mięso, ser'],['Toast','sprawdź'],900,1100],['steak z frytkami',['Stek z frytkami'],[],900,1100],
 ['burger z frytkami i cola',['Burger domowy','Frytki','Cola'],[],1050,1300],['na obiad pizza hawajska z jalapeno, na kolację dwa jajka',['Pizza hawajska, jalapeño','Jajko'],[],850,1100]]){
  const[t,k]=await roz(s),T=t.replace(/\s+/g,' ');ok(jest.every(x=>T.includes(x))&&!brak.some(x=>T.includes(x))&&k>=od&&k<=dod,`${s}: ${k} kcal`+(jest.every(x=>T.includes(x))?'':' JEST: '+T.slice(0,200)))}
await roz('pizza z salami, papryką i oliwkami, do tego cola');await p.locator('[data-a=zdAdd]').tap();await p.clock.runFor(900);
const it=await p.evaluate(()=>JSON.parse(localStorage['fit.v1']).days['2026-11-18'].items.map(i=>i.name+' '+Math.round(i.g)));ok(it.length===2&&/^Pizza: salami/.test(it[0]),'zapis: '+it.join(' | '));
await p.locator('[data-a=mow]').first().tap();await p.clock.runFor(700);await p.fill('#q','jajko');await p.keyboard.press('Enter');await p.clock.runFor(300);ok(await p.evaluate(()=>document.activeElement.id!=='q'&&document.querySelector('#q').value==='jajko'),'„Gotowe” na klawiaturze chowa klawiaturę i nie łamie wiersza');
await b.close();ok(!errs.length,'bez błędów strony '+errs.join(' | '));console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
