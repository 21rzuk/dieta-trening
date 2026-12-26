// Test: cel a własne wpisy (grudzień 2026). Bez celu: po 7 pełnych dniach jedno pytanie „Co dalej?” i cel z własnej średniej, przy dziurach w dzienniku nic,
// „Bez celu” zamyka pytanie na zawsze. Z celem ze wzoru: „na początek” przez 14 dni, po tygodniu poprawka, ale nigdy przy „Schudnąć”; niska waga pyta o wzrost.
// Dane są wymyślone. 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/cel-wpisy.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',fs=require('fs'),path=require('path'),OUT=process.env.OUT||path.join(__dirname,'zrzuty');fs.mkdirSync(OUT,{recursive:true});
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++},nbs=s=>String(s).replace(/\u00a0/g,' ');
const TERAZ=()=>{const d=new Date();return d.getMonth()===11&&d.getDate()>19||d.getMonth()===0&&d.getDate()<16?new Date(d.getFullYear()-(d.getMonth()?0:1),10,25,15):d}; // w święta na dole Diety najpierw stoi pytanie o stół, a nie „Co dalej?”
const Y=TERAZ().getFullYear(),dk=n=>{const d=TERAZ();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dzien=(n,kcal,x={})=>({[dk(-n)]:{id:dk(-n),items:kcal?[{id:'a'+n,meal:0,name:'Owsianka z bananem',g:300,kcal:r(kcal*.4),p:20,f:12,c:90},{id:'b'+n,meal:1,name:'Pierogi ruskie',g:400,kcal:r(kcal*.6),p:30,f:25,c:120}]:[],...x}}),r=Math.round;
const dni=(l,x)=>Object.assign({},...l.map((k,i)=>dzien(i+1,k,x)));
(async()=>{
const scheme=process.argv[2]||'light',b=await chromium.launch(fs.existsSync(CHROME)?{executablePath:CHROME,args:['--no-sandbox']}:{}),errs=[];
const open=async(settings,days)=>{const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,colorScheme:scheme,hasTouch:true,serviceWorkers:'block'});
  await ctx.addInitScript(s=>{if(!localStorage.getItem('fit.v1')){localStorage.setItem('fit.v1',s);localStorage.setItem('fit.zdr','1')}},JSON.stringify({settings:{kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,promo:0,...settings},days,foods:{},routines:{},workouts:{},favs:{},savedAt:1,backupAt:Date.now()}));
  await ctx.clock.install({time:TERAZ().setHours(15,0,0,0)});const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push(m.text())});await p.goto('http://localhost:8123/');await p.waitForTimeout(700);
  const tap=require('./stuk')(p),st=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('fit.v1')));
  return{ctx,p,tap,st,karta:async()=>{if(await p.locator('#sheet [data-a=propNie],#sheet [data-a=poczOk]').count()&&await p.locator('#shade.on').count())return nbs(await p.locator('#sheet p').first().textContent());const z=p.locator('.dk [data-k=cel]');if(!await z.count())return'';await z.click();if(!await p.locator('[data-a=celP]').count())return'';await p.click('[data-a=celP]');await p.waitForTimeout(150);return nbs(await p.locator('#sheet p').first().textContent())},sum:async()=>nbs(await p.locator('.sum').textContent()),sheet:async()=>nbs(await p.locator('#sheet').textContent()),shot:n=>p.screenshot({path:`${OUT}/${scheme}-${n}.png`}),wyb:(k,v)=>tap(`#sheet [data-a=obSet][data-k=${k}][data-v="${v}"]`)}};
const T=[2400,2500,2300,2450,2600,2350,2400,2500]; // osiem pełnych dni, średnio 2438 kcal

// 1. osiem pełnych dni bez celu: jedno pytanie w kolejce na pulpicie, cel z własnej średniej
{const a=await open({},dni(T)),{p}=a;
ok((await a.karta()).startsWith('Jesz średnio 2440 kcal. Co dalej?')&&await p.locator('#sheet [data-a=cel]').count()===3&&await p.locator('#sheet [data-a=propNie]').count()===1,'8 pełnych dni bez celu: „'+await a.karta()+'”');
await a.shot('cw-co-dalej');
await a.karta();await a.tap('#sheet [data-a=cel][data-g=utrz]');await p.waitForTimeout(200);
ok(await p.locator('#sheet [data-k=goal][data-v=utrz]').getAttribute('aria-pressed')==='true','„Utrzymać”: ekran celu z zaznaczoną odpowiedzią');
await a.wyb('sex','M');await a.wyb('age','30');await p.fill('#obw','80');await p.waitForTimeout(100);
const k=+(await p.inputValue('#sk')),t=await a.sheet();ok(Math.abs(k-2450)<=50&&t.includes('Z Twoich wpisów: średnio 2440 kcal dziennie.')&&!t.includes('Na początek'),'cel z własnych wpisów: '+k+' kcal, bez „na początek”');
await a.shot('cw-z-wpisow');
await a.wyb('goal','red');await p.waitForTimeout(100);const kr=+(await p.inputValue('#sk'));ok(k-kr>=350&&k-kr<=500,'„Schudnąć” odejmuje od własnej średniej ('+kr+' kcal)');await a.wyb('goal','utrz');
await a.tap('[data-a=calcSave]');await p.waitForTimeout(250);const s=(await a.st()).settings;
ok(s.kcal===k&&s.prof.k<1&&s.prof.k>.8&&!s.prof.pocz&&s.prof.at===dk(0),'zapis: mnożnik z własnych wpisów ('+s.prof.k+'), zwykłe pasmo');ok(!(await a.karta())&&!(await a.sum()).includes('na początek'),'po zapisie pytanie znika');
await a.ctx.close()}

// 2. za mało wpisów: nic nie pytamy, a na ekranie celu jest wzór i powód
for(const[n,l]of[['6 pełnych dni',T.slice(0,6)],['co drugi dzień połowa jedzenia',[2400,1100,2500,1000,2300,1200,2450,900,2600,1100]],['same śniadania',Array(9).fill(600)]]){const a=await open({},dni(l)),{p}=a;
ok(!(await a.karta()),n+': bez pytania');
if(l.length===6){await a.tap('.sum .setg');await a.wyb('goal','utrz');await a.wyb('sex','M');await a.wyb('age','30');await p.fill('#obw','80');await p.waitForTimeout(100);const t=await a.sheet();
 ok(t.includes('Za mało wpisów, żeby liczyć z nich cel: 6 z 7 pełnych dni. Na początek dobrze jest między'),n+': ekran celu mówi „za mało wpisów” i liczy ze wzoru');await a.shot('cw-za-malo')}
await a.ctx.close()}
{const a=await open({},dni([1300,1250,1350,1300,1280,1320,1300,1290])),{p}=a;await a.karta();await a.tap('#sheet [data-a=cel][data-g=red]');await a.wyb('sex','M');await a.wyb('age','30');await p.fill('#obw','90');await p.waitForTimeout(100);const t=await a.sheet();
ok(t.includes('Jesz średnio 1300 kcal. To za mało na cel, więc liczymy ze wzoru.')&&!t.includes('Za mało wpisów')&&+(await p.inputValue('#sk'))>1900,'8 dni po ok. 1300 kcal przy 90 kg: średnia za niska, żeby jej wierzyć, cel ze wzoru ('+await p.inputValue('#sk')+' kcal)');await a.ctx.close()}

// 3. „Bez celu” zamyka pytanie na zawsze, „Policz cel kalorii” zostaje
{const a=await open({},dni(T)),{p}=a;await a.karta();await a.tap('#sheet [data-a=propNie]');await p.waitForTimeout(150);ok(!(await a.karta())&&(await a.st()).settings.propNie===1,'„Bez celu”: pytanie znika');
await p.reload();await p.waitForTimeout(700);ok(!(await a.karta())&&await p.locator('.sum .setg').count()===1,'po ponownym otwarciu dalej go nie ma, „Policz cel kalorii” zostaje');await a.ctx.close()}
{const a=await open({kcal:2200,p:150,f:75,c:230},dni(T)),{p}=a;await a.tap('.sum .ring');await p.fill('#sk','');await a.tap('[data-a=saveS]');await p.waitForTimeout(200);ok(!(await a.karta()),'kto sam wykasował cel, nie dostaje pytania');await a.ctx.close()}
for(const[n,x]of[['ciąża w profilu',{prof:{goal:'utrz',sex:'K',by:Y-30,preg:1}}],['poniżej 18 lat w profilu',{prof:{goal:'red',by:Y-16}}]]){const a=await open(x,dni(T));ok(!(await a.karta()),n+': bez pytania o cel');await a.ctx.close()}
{const a=await open({},dni(T,{stol:1}));ok(!(await a.karta()),'dni ze „Stołu” są szacowane, więc się nie liczą');await a.ctx.close()}

// 4. cel ze wzoru: „na początek”, potem poprawka z własnego tygodnia
const PR={goal:'utrz',sex:'M',by:Y-37,act:'troche',tr:0,at:dk(-8),pocz:[2450,3050]},CEL={kcal:2750,p:145,f:90,c:340,band:[2600,2900],pr:[130,160]},W={[dk(0)]:{id:dk(0),weight:80,items:[]}};
{const a=await open({...CEL,prof:PR},{...dni(T),...W}),{p}=a;
ok((await a.sum()).includes('2750kcal do celu')&&!(await a.sum()).includes('początek')&&/^Jesz średnio 2440 kcal\. Cel 2[45]\d0 zamiast 2750\?/.test(await a.karta()),'po tygodniu z celem ze wzoru: „'+await a.karta()+'”');await a.shot('cw-poprawka');
await a.karta();await a.tap('#sheet [data-a=poczOk][data-v="1"]');await p.waitForTimeout(200);const s=(await a.st()).settings;ok(s.kcal<2600&&s.kcal>2400&&!s.prof.pocz&&s.prof.k<1&&s.f>0&&!(await a.karta())&&(await a.sum()).includes(s.kcal+'kcal do celu'),'„Zmień”: '+s.kcal+' kcal');await a.ctx.close()}
{const a=await open({...CEL,prof:PR},{...dni(T),...W}),{p}=a;await a.karta();await a.tap('#sheet [data-a=poczOk][data-v="0"]');await p.waitForTimeout(200);const s=(await a.st()).settings;ok(s.kcal===2750&&!s.prof.pocz&&!(await a.karta())&&(await a.sum()).includes('2750kcal do celu'),'„Zostaw”: cel bez zmian');await a.ctx.close()}
{const a=await open({...CEL,prof:{...PR,at:dk(-3)}},{...dni(T),...W});ok(!(await a.karta())&&!!(await a.st()).settings.prof.pocz,'trzeci dzień: jeszcze bez poprawki, wpisy sprzed celu się nie liczą');await a.ctx.close()}
{const a=await open({...CEL,prof:{...PR,at:dk(-14)}},{...dni(T.slice(0,4)),...W});ok(!(await a.karta())&&(await a.sum()).includes('2750kcal do celu'),'po 14 dniach bez pytania, dalej działa przegląd co 4 tygodnie');await a.ctx.close()}
// przy „Schudnąć” jedzenie poniżej celu nie obniża celu: inaczej kto się go trzyma, dostawałby coraz niższy
{const a=await open({kcal:2300,p:145,f:75,c:260,band:[2200,2400],pr:[130,160],prof:{...PR,goal:'red',pocz:[2100,2500]}},{...dni(Array(8).fill(2100)),...W});ok(!(await a.karta())&&(await a.sum()).includes('2300kcal do celu'),'„Schudnąć” i 8 dni pod celem: żadnej propozycji niższego celu');await a.ctx.close()}
// 4b. koło: poniżej pasma ile brakuje do zapisanej liczby (nie do dołu pasma), w pasmie „W celu”, nad nim ile ponad. Jedna zasada dla celu ze wzoru, na początek i własnego
for(const[n,set,W]of[['na początek, pasmo 2450–3050',{...CEL,prof:{...PR,at:dk(-3)}},[[0,'2750kcal do celu'],[2440,'310kcal do celu'],[2500,'W celu'],[3100,'50ponad cel']]],['ze wzoru, pasmo 2600–2900',{...CEL,prof:{...PR,pocz:undefined,at:dk(-20)}},[[2500,'250kcal do celu'],[2600,'W celu'],[2950,'50ponad cel']]],
  ['własny 2200',{kcal:2200,p:150,f:75,c:230},[[2090,'110kcal do celu'],[2100,'W celu'],[2350,'50ponad cel']]],['blisko podłogi, 1250 z pasmem od 1200',{kcal:1250,p:90,f:40,c:130,band:[1200,1350],pr:[80,100]},[[1190,'60kcal do celu'],[1200,'W celu']]]]){
  const zle=[];for(const[kc,ma]of W){const a=await open(set,{...dni(T),[dk(0)]:{id:dk(0),weight:80,items:kc?[{id:'t',meal:1,name:'Posiłek',g:300,kcal:kc,p:0,f:0,c:0}]:[]}}),t=await a.sum();if(!t.includes(ma))zle.push(kc+' kcal: jest „'+t.slice(0,40)+'”, ma być „'+ma+'”');await a.ctx.close()}ok(!zle.length,'koło, cel '+n+': do zapisanego celu '+zle.join('; '))}
// 5. przegląd po 4 tygodniach przy spadku wagi: bez znanego wzrostu najpierw pytanie o wzrost
{const d={};for(let i=40;i>=0;i--)d[dk(-i)]={id:dk(-i),weight:i>15?63:61.5,items:[]};const a=await open({kcal:1650,p:110,f:55,c:180,band:[1550,1750],pr:[100,125],prof:{goal:'red',sex:'K',by:Y-37,act:'troche',tr:0,at:dk(-40)}},d),{p}=a;
await a.tap('[data-a=kal]');await p.waitForTimeout(200);const v=nbs(await p.locator('#sheet').textContent());ok(/Ważysz już 61,5 kg\. Podaj wzrost, a policzymy, czy dalej chudnąć\./.test(v),'odchudzanie poniżej 62 kg bez znanego wzrostu: pytanie o wzrost');
await a.tap('#sheet .btns [data-a=cel]');await p.waitForTimeout(200);ok(await p.locator('#obh').isVisible(),'„Podaj wzrost” otwiera cel z polem wzrostu');await a.ctx.close()}

ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));
console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
