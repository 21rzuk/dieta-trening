// Test: nazwy tak, jak stoją na opakowaniach i jak się je mówi („filet wędzony z kurczaka 50 g”, „pepsi max”, „parówki cielęce”).
// 1. zdania z tests/etykiety.txt przez sam czytnik, 2. lista „Dodaj” w przeglądarce: wiersz i „+” mają tyle, ile padło, a marka ze smakami to jeden produkt.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/etykiety.js [light|dark] [-v]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',ADRES=process.env.URL0||'http://localhost:8123/',wsz=process.argv.includes('-v');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const D=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
(async()=>{
/* ---------- sam czytnik zdań ---------- */
globalThis.localStorage={getItem(){return null},setItem(){}};
const R=path.join(__dirname,'..'),V='?v='+fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)[1],I=f=>import(pathToFileURL(path.join(R,'core',f)).href+V);
const{zdanie,kandydaci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),St=await I('state.js'),{ileG}=await I('szukaj.js');
St.setS({settings:{},days:{},foods:{},favs:{},workouts:{},routines:{},recipes:{},bought:{}});
const K=kandydaci(BASE,unitsOf),naz=new Set(BASE.map(f=>f.name));let n=0,zle=0;
for(const l of fs.readFileSync(path.join(__dirname,'etykiety.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const[q,co]=l.split(' | ');n++;
  const X=co.split(' + ').map(x=>{const m=/^(.*?)(?: (\d+(?:[.,]\d+)?))?$/.exec(x);return naz.has(x)?[x]:[m[1],m[2]&&+m[2].replace(',','.')]}),w=zdanie(q,K);
  const d=w.length===X.length&&X.every(([a,g],i)=>a[0]==='['?w[i].brak:!w[i].brak&&w[i].name===a&&(!g||Math.abs(w[i].g-g)<1));
  if(!d){zle++;console.log(`     „${q}” → ${w.map(x=>x.brak?`[${x.txt}]`:x.name+' '+Math.round(x.g)).join(' + ')||'nic'}, a miało być: ${co}`)}else if(wsz)console.log('     '+l)}
ok(n>200&&!zle,`zdania z nazwami z opakowań: ${n-zle} z ${n} dobrze`);
const G=[['filet wędzony 50 g','filet wedzony',50],['50 g filetu','filetu',50],['sprite 0,5 l','sprite',500],['2 x 50 g mozzarella','mozzarella',100],['serek wiejski 200','serek wiejski',200],['mleko 3,2% 250 ml','mleko 3,2%',250],['ser 5 dag','ser',50],
  ['mleko 3,2%'],['baton 20 g białka'],['mąka tortowa typ 450'],['mąka 500'],['ryż 100 g i kurczak 150 g'],['kurczak na 100 g'],['kawa 3w1'],['bułka 2'],['skyr'],['kebab, razem 850'],['kebab razem jakieś 850'],['orzechy, w sumie 500'],['jajecznica, suma: 300'],['owsianka, cel 2000'],['kebab za 30']];
const zG=G.filter(([q,t,g])=>{const x=ileG(q);return t?!x||x.t!==t||x.g!==g:x});ok(!zG.length,'ilość w tekście: '+(zG.length?JSON.stringify(zG.map(x=>[x[0],ileG(x[0])])):`${G.length} przypadków`));

/* ---------- lista „Dodaj” ---------- */
// stol: do trzech dni po święcie (Sylwester, majówka) na Diecie stoi pytanie o stół zamiast „Dodaj”, a ta próba puszczona 2 stycznia czekałaby na przycisk bez końca
const scheme=process.argv.includes('dark')?'dark':'light',b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:scheme,hasTouch:true,serviceWorkers:'block'});
let pyt='';await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>{pyt=decodeURIComponent(r.request().url());return r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({products:[{product_name:'Pasztet testowy',code:'1',nutriments:{'energy-kcal_100g':300,proteins_100g:10,fat_100g:25,carbohydrates_100g:5}}]})})});
await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1');localStorage.removeItem('fit.szkic')},
  JSON.stringify({settings:{ds:0,stol:{[D(-1)]:1}},days:{[D(-1)]:{id:D(-1),items:[{id:'a1',meal:1,name:'Kiełbaska testowa',g:80,kcal:240,p:12,f:20,c:2}]}},foods:{},routines:{},workouts:{},favs:{},savedAt:Date.now()}));
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push(m.text())});
await p.goto(ADRES);const tap=require('./stuk')(p);await p.waitForSelector('.dk [data-a=add]');await tap('.dk [data-a=add]');await p.waitForSelector('#q');
const T=e=>e.replace(/\s+/g,' ').trim(),wiersze=async()=>(await p.$$eval('#fl .card .row',L=>L.filter(e=>!e.closest('#zdl')).map(e=>e.innerText))).map(T),karta=async()=>(await p.$$eval('#zdl .it',L=>L.map(e=>e.innerText))).map(T),wpisy=()=>p.evaluate(k=>zapisane().days[k]?.items||[],D(0));
const pisz=async(t,f)=>{await p.fill('#q','');await p.fill('#q',t);const od=Date.now();for(;;){const w=await wiersze(),z=await karta();if(f(w,z)||Date.now()-od>9000)return[w,z];await p.waitForTimeout(80)}};
await pisz('ser',w=>w.some(x=>/\(/.test(x))); // duża baza już jest
{const[w]=await pisz('hortex pomarańcza 250 ml',(w,z)=>w.length>2&&w.every(x=>/\b250 g/.test(x)));ok(w.length>2&&w.every(x=>/\b250 g/.test(x)),'„hortex pomarańcza 250 ml”: każdy wiersz mówi 250 g ('+w.slice(0,2).join(' ; ')+')');
  await tap('#fl .qadd');await p.waitForTimeout(150);const x=(await wpisy()).at(-1);ok(x&&x.g===250&&/hortex/i.test(x.name),`„+” dodaje 250 g (${x&&x.name} ${x&&x.g} g)`)}
{const[w]=await pisz('kiełbaska testowa',w=>w.length);ok(/\b80 g/.test(w[0]),'bez ilości wiersz ma zwykłą porcję: '+w[0]);const[v]=await pisz('kiełbaska testowa 120 g',(w,z)=>[...w,...z].some(x=>/120/.test(x)));ok([...v,...await karta()].some(x=>/Kiełbaska testowa.*120/.test(x)),'a z ilością tyle, ile padło')}
for(const[t,ma]of[['tymbark jabłko mięta 500 ml',[/^Tymbark.*500/i]],['burger i red bull bez cukru',[/^Burger/,/(zero|sugar ?free).*red bull|red ?bull.*(zero|sugar ?free)/i]],['fanta bez cukru 330 ml i kebab',[/^Fanta.*zero/i,/^Kebab/]],['kebab i pepsi max',[/^Kebab/,/^Cola zero/]],['milka czekolada i kawa',[/^Czekolada.*\(Milka\)/i,/^Kawa/]],['morliny kiełbasa śląska i musztarda',[/^Kiełbasa śląska \(Morliny\)/,/^Musztarda/]],['milka kawa i banan',[/^Milka/,/^Kawa/,/^Banan/]],['skyr czekolada 150 g i banan',[/^Skyr.*150/,/^Banan/]],['hortex pomarańcza i kanapka z szynką',[/^(Hortex|Sok).*pomara/i,/^Chleb/,/^Szynka/]],['baton 20 g białka i kawa',[/^Baton proteinowy/,/^Kawa/]],
  // ilość po dodatku jest całością także wtedy, gdy danie zna tylko szukanie, a dodatek spoza nazwy ma swój wiersz
  ['tortellini z serem 250 g i banan',[/^Tortellini.*\b250 g/,/^Banan/]],['quiche z łososiem 150 g',[/^Quiche.*\b150 g/]],['samosa z warzywami 120 g i ryż',[/^Samosa.*\b120 g/,/^Ryż/]],['tortellini z pesto 250 g',[/^Tortellini.*\b2[0-4]\d g/,/^Pesto.*\b\d\d g/]],
  ['nesquik z mlekiem 250 ml',[/^Nesquik.*\b30 g/,/^Mleko.*\b250 g/]],['grześki z mlekiem',[/^Grze[sś]ki/,/^Mleko/]],['activia z musli',[/^Activia/,/^Musli/]]]){
  const dobrze=z=>z.length===ma.length&&ma.every((r,i)=>r.test(z[i])),[,z]=await pisz(t,(w,z)=>dobrze(z));ok(dobrze(z),`„${t}” → ${z.join(' + ')||'nic'}`)}
// nazwa, która stoi w dużej bazie słowo w słowo, to jeden produkt także z ilością; a owsianka z ilością to dalej płatki i mleko, bo zdanie zna ją samo
{const[w,z]=await pisz('makaron ze szpinakiem 350 g',(w,z)=>!z.length&&/^Makaron ze szpinakiem.*350/i.test(w[0]||''));ok(!z.length&&/^Makaron ze szpinakiem.*350/i.test(w[0]||''),`„makaron ze szpinakiem 350 g” → ${z.join(' + ')||w[0]}`);
  const[,x]=await pisz('owsianka na mleku 60 g',(w,z)=>z.length===2);ok(x.length===2&&/^Płatki owsiane.*60/.test(x[0])&&/^Mleko/.test(x[1]),`„owsianka na mleku 60 g” → ${x.join(' + ')}`)}
{await pisz('pasztet testowy 45 g',w=>1);await p.waitForSelector('[data-a=online]');await tap('[data-a=online]');await p.waitForSelector('#on .card .row',{timeout:9000}).catch(()=>{});const w=T(await p.locator('#on').innerText());ok(/Pasztet testowy 45 g/.test(w)&&/search_terms=pasztet testowy&/.test(pyt),'baza online dostaje nazwę bez ilości, a wiersz ma 45 g: '+w.slice(0,60))}
ok(!errs.length,'bez błędów w konsoli '+errs.slice(0,3).join(' | '));
await b.close();console.log(fails?`BŁĘDÓW: ${fails}`:'WSZYSTKO OK');process.exit(fails?1:0)})().catch(e=>{console.error(e);process.exit(1)});
