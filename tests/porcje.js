// Test: podstawowe produkty z tabel USDA (core/podstawowe.js) w szukaniu, porcje domowe (sztuka, łyżka, szklanka) w arkuszu porcji
// i zwykła porcja produktów z bazy, które porcji nie mają (core/miary.js). Samo jedzenie palcem sprawdza tests/kesy.js. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/porcje.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path');
const CHROME=process.env.CHROME||(fs.existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
const OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
const URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const SEED={settings:{},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()};
(async()=>{
const scheme=process.argv[2]||'light';
const b=await chromium.launch({...(CHROME?{executablePath:CHROME}:{}),args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({updated:D(0),sources:[],items:[]})}));
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(SEED));
await ctx.addInitScript(()=>localStorage.setItem('fit.zdr','1'));
const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto(URL0);await p.waitForTimeout(600);
const tap=async s=>{await p.locator(s).first().click();await p.waitForTimeout(150)};
const items=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{items:[]}).items,D(0));
const search=async q=>{await p.fill('#q','');await p.fill('#q',q);await p.waitForTimeout(250);return p.$$eval('#fl [data-a=pick]',e=>e.map(x=>x.firstElementChild?x.firstElementChild.firstChild.textContent.trim():x.textContent.trim()))};

// baza: liczba i kształt
const base=await p.evaluate(async()=>{const m=await import(document.querySelector('script[type=module]').src.replace('ui/app.js','core/foods.js'));
  const bad=m.BASE.filter(f=>!f.name||!(f.kcal>=0)||!(f.p>=0)||!(f.f>=0)||!(f.c>=0)||!(f.g>0));const n=new Set(m.BASE.map(f=>f.name.toLowerCase()));
  return{n:m.BASE.length,bad:bad.map(f=>f.name).slice(0,5),dup:m.BASE.length-n.size,u:m.UNITS.size,jajko:m.unitsOf('Jajko'),mleko:m.unitsOf('mleko 2%')}});
const zle=await p.evaluate(async()=>{const t=await(await fetch('produkty.txt')).text();return['3560070825271','5901948005025','5901529112180'].filter(c=>t.includes('\n'+c+'|'))});
ok(!zle.length,'produkty.txt bez wpisów z niemożliwymi kaloriami (jabłko 20, bułka 527, emmentaler 0) '+zle);
ok(base.n>1600,`BASE ma ${base.n} produktów (ok. 224 dawnych i ponad 1100 z USDA)`);
ok(!base.bad.length,'każdy produkt ma kcal, makro i porcję '+base.bad.join(', '));
ok(base.dup===0,'bez zdublowanych nazw');
ok(base.u>1000,`porcje domowe dla ${base.u} produktów`);
ok(base.jajko[0]&&base.jajko[0][0]==='szt.'&&base.jajko[0][1]===50,'Jajko z wbudowanej listy: sztuka 50 g '+JSON.stringify(base.jajko));
ok(base.mleko.some(([l,g])=>l==='szklanka'&&g>250&&g<265),'Mleko 2%: szklanka 250 ml '+JSON.stringify(base.mleko));

await tap('[data-a=add][data-m="0"]');
let l=await search('kasza manna');ok(l.some(n=>/^Kasza manna/.test(n)),'szukanie znajduje nowy produkt: '+l.slice(0,3).join(', '));
l=await search('bob');ok(l.some(n=>/^Bób/.test(n)),'szukanie bez polskich znaków (bob → Bób)');
l=await search('ogorkowa');ok(l.some(n=>n==='Zupa ogórkowa'),'dania domowe: ogórkowa ('+l.slice(0,3).join(', ')+')');
l=await search('kotlet mielony');ok(l[0]==='Kotlet mielony','dania domowe: kotlet mielony na górze');
await p.waitForFunction(()=>window.__dbOk||document.querySelector('#fl'),null,{timeout:5000});
await p.fill('#q','');await p.fill('#q','fasola freshona');await p.waitForFunction(()=>[...document.querySelectorAll('#fl [data-a=pick]')].some(x=>/Red Kidney Beans/.test(x.textContent)),null,{timeout:20000}).then(()=>ok(true,'polskie słowa: „fasola freshona” znajduje Red Kidney Beans (Freshona)')).catch(()=>ok(false,'polskie słowa: „fasola freshona” nie znajduje Red Kidney Beans'));
l=await search('banan');ok(l[0]==='Banan','Banan na górze');
await tap('#fl [data-a=pick]');
const napis=async()=>{await p.waitForTimeout(900);return(await p.locator('#sheet .kes b').textContent()).replace(/\s+/g,' ')};let na=await napis(); // co arkusz mówi o tej liczbie gramów
ok(await p.inputValue('#g')==='120'&&na==='Zwykle cały banan','Banan: na start cała sztuka, 120 g („'+na+'”)');
await p.fill('#g','236');na=await napis();ok(na==='2 banany','236 g: „'+na+'”');
await p.screenshot({path:path.join(OUT,'porcje-'+scheme+'.png')});
await tap('[data-a=savePortion]');await tap('#sheet [data-a=close]');
let it=await items();ok(it.length===1&&it[0].name==='Banan'&&Math.round(it[0].g)===236&&Math.round(it[0].kcal)===Math.round(89*2.36),'zapisane: Banan 236 g, '+Math.round(it[0].kcal)+' kcal');

// produkt z USDA: łyżka i potem ręczna zmiana gramów kasuje dopisek
await tap('[data-a=add][data-m="0"]');l=await search('oliwa z oliwek');await tap('#fl [data-a=pick]');
na=await napis();ok(/^Zwykle .*łyżecz/.test(na),'oliwa: zwykła porcja w łyżeczkach („'+na+'”, '+await p.inputValue('#g')+' g)');
await p.fill('#g','20');na=await napis();ok(/łyżecz/.test(na)&&!/^Zwykle/.test(na),'po wpisaniu 20 g: „'+na+'”');
await tap('[data-a=savePortion]');await tap('#sheet [data-a=close]');it=await items();ok(it.length===2&&it[1].g===20,'oliwa 20 g zapisana');

// arkusz edycji: jedna sztuka to jedzenie palcem i ½ · 1 · 1½ · 2 mojej porcji, kilka takich samych to gramy jednej i ile sztuk
await tap('[data-a=editItem] >> nth=0');na=await napis();const gl=async()=>(await p.textContent('#gl')).replace(/\u00a0/g,' '),wci=()=>p.$$eval('[data-a=pmul][aria-pressed=true]',e=>e.map(x=>x.textContent).join()),porcja=await gl(),mg=+porcja.match(/(\d+) g/)[1];
ok(na==='2 banany'&&/^Moja porcja: \d+ g$/.test(porcja)&&await p.locator('[data-a=pmul]').count()===4,'zmiana porcji zapisanej pozycji: „'+na+'”, '+porcja);
await tap('[data-a=pmul][data-x="0.5"]');const po=+(await p.inputValue('#g'));await tap('[data-a=pmul][data-x="1.5"]');ok(po===Math.round(mg/2)&&+(await p.inputValue('#g'))===Math.round(mg*1.5)&&await wci()==='1½','½ i 1½ mojej porcji jednym stuknięciem: '+po+' i '+await p.inputValue('#g')+' g');
await p.fill('#g','37');ok(await wci()===''&&await p.locator('#sheet .swap [data-a=swapTo]').count()<=3&&await p.evaluate(()=>document.querySelector('.swap').getBoundingClientRect().top>document.querySelector('[data-a=savePortion]').getBoundingClientRect().top),'dokładne gramy odznaczają mnożnik, zamienniki (najwyżej trzy) stoją pod zapisem');await tap('#sheet [data-a=close]');await p.waitForTimeout(350);
await tap('[data-a=add][data-m="2"]');await search('jajko');for(let i=0;i<2;i++){await tap('#fl [data-a=quick]');await p.waitForTimeout(400)}await tap('#sheet [data-a=close]');await p.waitForTimeout(350);
await p.locator('[data-a=editItem]',{hasText:'Jajko'}).click();await p.waitForTimeout(400);ok(await p.textContent('#nn')==='2'&&!await p.locator('[data-a=pmul]').count(),'dwa jajka: gramy jednego i liczba sztuk');await tap('[data-a=nstep][data-t=g][data-n="1"]');ok(await p.inputValue('#g')==='60'||await p.inputValue('#g')==='55','+ dokłada gramy sztuce: '+await p.inputValue('#g'));await tap('#sheet [data-a=delItem]');await p.waitForTimeout(400);
// moja porcja to środkowa z pięciu ostatnich, a nie ta jedna wyjątkowa
await p.evaluate(()=>{const s=JSON.parse(localStorage['fit.v1']),d=n=>{const x=new Date();x.setDate(x.getDate()-n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};[400,150,150,160,140].forEach((g,j)=>{const k=d(j+1);s.days[k]=s.days[k]||{id:k,items:[]};s.days[k].items.push({id:'mp'+j,meal:1,name:'Kasza próbna',g,kcal:g*1.1,p:4,f:1,c:20})});s.savedAt=Date.now()+1e4;window.__zapis=JSON.stringify(s);addEventListener('pagehide',()=>localStorage['fit.v1']=window.__zapis)});await p.reload();await p.waitForTimeout(600);
await tap('[data-a=add][data-m="1"]');await p.fill('#q','kasza próbna');await p.waitForTimeout(400);await tap('#fl [data-a=pick]');await p.waitForTimeout(300);ok(await gl()==='Moja porcja: 150 g'&&await p.inputValue('#g')==='400','moja porcja to środkowa z pięciu ostatnich razy: '+await gl()+', a na start stoi ostatnia ('+await p.inputValue('#g')+' g)');await tap('#sheet [data-a=close]');await p.waitForTimeout(350);
// tabela miar: zwykła porcja z samej nazwy i kalorii
const tab=await p.evaluate(async L=>{const m=await import(document.querySelector('script[type=module]').src.replace('ui/app.js','core/miary.js'));
  return L.map(([name,kcal,g])=>{const f={name,kcal,g,n:'x'};return{name,g:m.typG(f),u:m.miary(f).map(x=>x.join(' ')).join(', ')}})},
  [['Oliwa z oliwek extra virgin (Marka)',822,100,10],['Masło ekstra 82% (Marka)',748,100,10],['Miód wielokwiatowy',320,100,20],['Musztarda stołowa',127,100,10],['Majonez dekoracyjny',690,100,15],['Dżem truskawkowy (słoik 280 g)',150,280,20],
   ['Pieprz czarny mielony',330,100,2],['Sól morska z młynka',0,100,2],['Cukier biały',400,100,5],['Kakao o obniżonej zawartości tłuszczu',309,100,10],['Ser gouda plastry',350,100,30],['Szynka z piersi indyka',100,100,30],['Chleb żytni razowy',220,100,35],
   ['Chleb tostowy pszenny',260,100,25],['Wafle ryżowe naturalne',380,100,9],['Orzechy włoskie łuskane',650,100,30],['Słonecznik łuskany',600,100,20],['Płatki owsiane górskie',370,100,50],['Kasza gryczana biała',345,100,50],['Mleko 2% UHT',50,100,250],
   ['Jogurt naturalny typu greckiego',95,100,150],['Pierś z kurczaka filet',110,100,150],['Czekolada gorzka 70%',560,100,20],['Sos sojowy ciemny',70,100,10],['Sos boloński',60,100,125],['Bazylia suszona',240,100,2],['Koperek świeży',40,100,5],
   // smak i dodatek to nie produkt
   ['Paluszki z solą morską',390,100,30],['Śledź w oleju',240,100,150],['Jogurt z miodem i orzechami',110,100,150],['Chipsy o smaku papryki',530,100,30],['Herbatniki maślane',450,100,35],
   // wpisana porcja zostaje
   ['Oliwa z oliwek w sprayu (porcja)',822,8,8],['Baton owsiany',420,48,48]]);
const oczek=[10,10,20,10,15,20,2,2,5,10,30,30,35,25,9,30,20,50,50,250,150,150,20,10,125,2,5,30,150,150,30,30,8,48];
tab.forEach((x,i)=>{if(x.g!==oczek[i])ok(false,`${x.name}: ${x.g} g zamiast ${oczek[i]} g`)});ok(tab.every((x,i)=>x.g===oczek[i]),`zwykła porcja dla ${tab.length} nazw`);
const u=n=>tab.find(x=>x.name.startsWith(n));
ok(u('Oliwa').u==='łyżeczka 4.5, łyżka 14','oliwa z bazy: '+u('Oliwa').u);
ok(u('Ser gouda').u==='plaster 20'&&u('Chleb żytni').u==='kromka 35'&&u('Orzechy').u==='garść 30'&&u('Mleko').u==='szklanka 250','plaster, kromka, garść, szklanka');
const zla=await p.evaluate(async()=>{const s=document.querySelector('script[type=module]').src,F=await import(s.replace('ui/app.js','core/foods.js')),M=await import(s.replace('ui/app.js','core/miary.js'));
  return{lyz:F.BASE.filter(f=>{const u=Object.fromEntries(M.miary(f));return u['łyżeczka']>=u['łyżka']}).map(f=>f.name),duze:F.BASE.filter(f=>f.kcal>450&&f.g>=100&&!/kurcz|kacz|żeber|łopat|boczek|pizza|tort/i.test(f.name)).map(f=>f.name+' '+f.g),
    male:F.BASE.filter(f=>f.g<20&&/frytk|pieczark|marchew|kalarep|brokuł|kiełbas|udko|podudzi/i.test(f.name)).map(f=>f.name+' '+f.g)}});
ok(!zla.lyz.length,'łyżka zawsze większa od łyżeczki '+zla.lyz);ok(!zla.duze.length,'nic powyżej 450 kcal nie zaczyna od 100 g '+zla.duze.join(', '));ok(!zla.male.length,'warzywa i mięso nie zaczynają od jednego plasterka '+zla.male.join(', '));

// produkt z bazy bez porcji: „+” dodaje zwykłą porcję, a nie 100 g, i wiersz mówi ile
await p.keyboard.press('Escape').catch(()=>{});await p.evaluate(()=>{const x=document.querySelector('#sheet [data-a=close]');if(x)x.click()});await p.waitForTimeout(300);
await tap('[data-a=add][data-m="1"]');await p.fill('#q','');await p.fill('#q','oliwa z oliwek italiamo');await p.waitForSelector('#fl [data-a=quick]',{timeout:20000});await p.waitForTimeout(250);
const wiersz=await p.textContent('#fl .row.qa');ok(/porcja 10\s?g/.test(wiersz),'wiersz: '+wiersz.replace(/\s+/g,' '));
ok(await p.getAttribute('#fl [data-a=quick]','aria-label')==='Dodaj od razu 10 g','czytnik ekranu: Dodaj od razu 10 g');
const n0=(await items()).length;await tap('#fl [data-a=quick]');await p.waitForTimeout(400);it=await items();ok(it.length===n0+1&&it[n0].g===10&&Math.round(it[n0].kcal)===82,'„+” przy oliwie z bazy: '+it[n0].g+' g, '+Math.round(it[n0].kcal)+' kcal');
await p.fill('#q','oliwa z oliwek italiamo');await p.waitForTimeout(400);await tap('#fl [data-a=pick]');await p.waitForTimeout(200);
na=await napis();ok(na==='Zwykle 2 łyżeczki'&&await p.inputValue('#g')==='10','oliwa z bazy: „'+na+'”, 10 g');
ok(!await p.$('#sheet [data-a=prepEdit]'),'przy oliwie nie ma zachęty do wpisania czasu pieczenia');
await p.screenshot({path:path.join(OUT,'porcje-oliwa-'+scheme+'.png')});
await p.fill('#g','4,5');na=await napis();ok(na==='1 łyżeczka','4,5 g: „'+na+'”');await tap('[data-a=savePortion]');await p.waitForTimeout(300);
await p.fill('#q','oliwa z oliwek italiamo');await p.waitForTimeout(400);await tap('#fl [data-a=pick]');await p.waitForTimeout(200);na=await napis();ok(await p.inputValue('#g')==='4,5'&&na==='Zwykle 1 łyżeczka','porcja z ostatniego razu wraca co do dziesiątej grama: „'+na+'”');
// własny produkt: porcja podpowiada się z nazwy
await p.evaluate(()=>document.querySelector('#sheet [data-a=close]').click());await p.waitForTimeout(300);await tap('[data-a=add][data-m="1"]');await tap('[data-a=newFood]');const wl=async()=>Object.fromEntries(await Promise.all(['ek','ep','ef','ec','eg'].map(async i=>[i,await p.inputValue('#'+i)]))),znak=()=>p.locator('#eta').textContent(),pole=i=>p.locator('#'+i).isVisible();
ok(!await pole('ek')&&!await pole('eg')&&await p.locator('#sheet input:visible').count()===1&&await znak()==='Podaj nazwę','własny produkt: na początku tylko jedno pole, nazwa');await tap('#eta');ok(await p.evaluate(()=>document.activeElement.id)==='etn','bez nazwy przycisk prowadzi do pola z nazwą');
await p.fill('#etn','Oliwa smakowa');let w=await wl();ok(w.eg==='10'&&+w.ek>750&&+w.ek<905&&w.ep==='0'&&await znak()===`Dodaj 10 g · ${Math.round(w.ek/10)} kcal`,'sama nazwa wystarcza: oliwa to 10 g, '+w.ek+' kcal na 100 g, białka 0');
await p.fill('#etn','Leczo cioci');w=await wl();ok(w.eg==='200'&&!await pole('ep')&&/Białko .+ tłuszcz .+ węgl\. .+ Popraw|Białko/.test(await p.locator('#wlb').textContent()),'zmiana nazwy zmienia podpowiedź, makro stoi w jednym wierszu');const wb=w.ep;
await p.fill('#ek','128');w=await wl();const kc=Math.round(4*w.ep.replace(',','.')+9*w.ef.replace(',','.')+4*w.ec.replace(',','.'));ok(w.eg==='200'&&w.ep!==wb&&Math.abs(kc-128)<4,'własne kalorie: makro rośnie razem z nimi ('+kc+'), porcja zostaje');
await tap('[data-a=wlMak]');ok(await pole('ep')&&!await pole('wlb'),'„Popraw” odsłania makro');await p.fill('#ep','12');w=await wl();ok(w.ek==='128'&&w.ep==='12','własne białko i kalorie zostają, reszta się dopasowuje: '+JSON.stringify(w));
await p.fill('#etn','Leczo z kiełbasą');ok((await wl()).ek==='128'&&(await wl()).ep==='12','poprawka nazwy nie rusza liczb człowieka');
await tap('#eta');await p.waitForTimeout(300);it=await items();ok(it[it.length-1].name==='Leczo z kiełbasą'&&it[it.length-1].g===200&&Math.round(it[it.length-1].kcal)===256&&await p.locator('#fl').isVisible(),'jedno „Dodaj” zapisuje produkt i od razu wpisuje go do dnia');
await p.fill('#q','leczo z kiełbasą');await p.waitForTimeout(400);await tap('#fl [data-a=pick]');await tap('[data-a=wlEdit]');ok(await p.inputValue('#ek')==='128'&&await pole('ep')&&!await p.locator('#eg').count(),'zapisany produkt można poprawić, liczby są już wpisane');
await p.fill('#ek','140');await tap('#eta');await p.waitForTimeout(300);ok(await p.locator('[data-a=savePortion]').isVisible()&&await p.evaluate(()=>{const f=Object.values(JSON.parse(localStorage['fit.v1']).foods);return f.length===1&&f[0].kcal===140&&f[0].p===12})&&Math.round((await items()).pop().kcal)===256,'poprawka zmienia produkt, a nie wpisy z dnia');
await tap('[data-a=wlEdit]');await p.waitForTimeout(700);await tap('[data-a=delFood]');ok(await p.evaluate(()=>!Object.keys(JSON.parse(localStorage['fit.v1']).foods).length),'usunięcie z własnej bazy jest w „Popraw produkt”');
await tap('[data-a=add][data-m="1"]');await tap('[data-a=newFood]');await p.fill('#etn','Xyzzy');ok(await p.inputValue('#ek')===''&&await znak()==='Podaj kalorie na 100 g','nic podobnego: kalorii nie zmyślam, przycisk mówi, czego brakuje');await p.evaluate(()=>document.querySelector('#sheet [data-a=close]').click());

// O aplikacji: podpis USDA
const about=await p.evaluate(()=>import(document.querySelector('script[type=module]').src).then(()=>1));
const ui=fs.readFileSync(path.join(__dirname,'..','ui','app.js'),'utf8');ok(/USDA FoodData Central/.test(ui)&&/CC0/.test(ui),'karta Źródła danych podpisuje USDA (CC0)');
ok(!errs.length,'brak błędów w konsoli '+errs.join(' | '));
await b.close();console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0);
})();
