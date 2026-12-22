// Test: pytanie „na pewno?” przy podejrzanym ciężarze i wadze ciała, i brak pytań przy zwykłych wpisach. Dane wymyślone.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/na-pewno.js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const CHROME=process.env.CHROME||'/usr/bin/google-chrome',URL0=process.env.URL0||'http://localhost:8123/';
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const B='Wyciskanie sztangi na ławce',P='Podciąganie na drążku',H='Uginanie ramion z hantlami',N='Hip thrust',d3=new Date(Date.now()-3*864e5),Y=new Date().getFullYear();
const ex=[[B,85],[P,5],[H,10]].map(([name,w])=>({name,reps:'5-8',sets:[1,2].map(()=>({w:String(w),r:'6',done:true}))}));
const seed={settings:{prof:{goal:'red',sex:'M',act:'troche',tr:3,by:Y-30,h:180}},days:{[dk(d3)]:{id:dk(d3),items:[],weight:77}},foods:{},favs:{},savedAt:1,
  routines:{a:{id:'a',name:'Test',d:1,o:0,c:'2026-01-01',ex:[B,P,H,N].map(name=>({name,sets:2,reps:'5-8'}))}},workouts:{h:{id:'h',name:'Test',date:dk(d3),start:+d3-36e5,end:+d3,ex}}};
(async()=>{const b=await chromium.launch({executablePath:CHROME,args:['--no-sandbox']}),errs=[];
const ctx=await b.newContext({viewport:{width:390,height:844},colorScheme:process.argv[2]||'light',serviceWorkers:'block'});
await ctx.addInitScript(s=>{localStorage.setItem('fit.zdr','1');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed));
const p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');
const wait=()=>p.waitForTimeout(350),open=()=>p.locator('#shade.on').count(),title=async()=>(await p.locator('#sheet h2').textContent()).replace(/\u00a0/g,' ');
const otw=async(e,s)=>{const w=p.locator(`.exz[data-e="${e}"]`);if(await w.count())await w.evaluate(x=>x.click());const k=p.locator(`.sk[data-e="${e}"][data-s="${s}"]:not(.on)`);if(s!=null&&await k.count())await k.evaluate(x=>x.click())}; // seria e:s staje się bieżąca
const W=async(e,s,v)=>{await otw(e,s);await p.locator(`input[data-f=w][data-e="${e}"][data-s="${s}"]`).evaluate((i,v)=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))},v)};
const R=async(e,s)=>{await otw(e,s);await p.locator(`input[data-f=r][data-e="${e}"][data-s="${s}"]`).evaluate(i=>{i.value='6';i.dispatchEvent(new Event('input',{bubbles:true}))})};
const tick=async(e,s)=>{await otw(e,s);await p.locator(`[data-a=tick][data-e="${e}"][data-s="${s}"]`).evaluate(x=>x.click());await wait()},act=()=>p.evaluate(()=>Object.values(JSON.parse(localStorage['fit.v1']).workouts).find(w=>!w.end)),done=async(e,s)=>!!(await act()).ex[e].sets[s].done;
const go=a=>p.locator(`#sheet [data-a=${a}]`).last().click();
await p.locator('#nav [data-t=trening]').click();await p.locator('[data-a=start][data-id]').first().click();await wait();
await tick(0,0);ok(await done(0,0)&&!await open(),'cel na dziś: seria zapisana od razu, bez pytania');
await tick(0,0);await W(0,0,'120');await tick(0,0);ok(await done(0,0)&&!await open(),'85 → 120 kg: bez pytania');await tick(0,0);
await W(0,0,'185');await tick(0,0);ok(!await done(0,0)&&await title()==='Na pewno 185 kg?'&&(await p.locator('#sheet').textContent()).includes('dotąd najwięcej było 85'),'185 zamiast 85: pytanie, seria jeszcze niezapisana');
await p.screenshot({path:__dirname+'/zrzuty/na-pewno.png'});
await go('tickNo');await wait();ok(!await done(0,0)&&!await open(),'„Popraw”: powrót do serii bez zapisu');
await tick(0,0);await go('tickOk');await wait();ok(await done(0,0)&&!await open(),'„Tak, zapisz”: seria zapisana');
await tick(0,1);ok(await done(0,1)&&!await open()&&num((await act()).ex[0].sets[1].w)===185,'druga seria z tym samym ciężarem: bez drugiego pytania');
await W(1,0,'15');await tick(1,0);ok(await done(1,0)&&!await open(),'podciąganie +5 → +15 kg: bez pytania, bo liczy się też masa ciała');
await W(1,1,'60');await tick(1,1);ok(await open()&&!await done(1,1),'podciąganie +60 kg: pytanie');await go('tickNo');
await W(2,0,'17,5');await tick(2,0);ok(await done(2,0)&&!await open(),'hantle 10 → 17,5 kg: różnica poniżej 10 kg, bez pytania');
await W(3,0,'140');await R(3,0);await tick(3,0);ok(await done(3,0)&&!await open(),'ćwiczenie bez historii: bez pytania');
// waga ciała
await p.locator('#nav [data-t=postep]').click();await wait();const kgs=()=>p.evaluate(k=>(JSON.parse(localStorage['fit.v1']).days[k]||{}).weight,dk(new Date()));
await p.fill('#wt','177');await p.click('[data-a=saveW]');await wait();ok(await title()==='Na pewno 177 kg?'&&await kgs()===undefined,'waga 177 zamiast 77: pytanie, nic niezapisane');
await go('close');await wait();ok(await p.inputValue('#wt')==='177','„Popraw”: liczba czeka w polu');
await p.click('[data-a=saveW]');await wait();await go('saveW');await wait();ok(await kgs()===177&&!await open(),'„Tak, zapisz”: waga zapisana');
await p.fill('#wt','78,2');await p.click('[data-a=saveW]');await wait();ok(await kgs()===78.2&&!await open(),'poprawka na 78,2 i zwykła waga: bez pytania');
// „Policz kcal z makro” zawsze odpowiada: puste pola nie robią celu 0 kcal, a ten sam wynik drugi raz też jest powiedziany
await p.click('[data-a=settings]');await p.click('[data-a=settings][data-s=dieta]');const mk=async L=>{for(const[i,v]of Object.entries(L))await p.fill('#s'+i,v);await p.click('[data-a=kcalFromMacros]');return[await p.inputValue('#sk'),(await p.locator('#toast span').textContent()).replace(/\u00a0/g,' ')]};
let mw=await mk({k:'',p:'',f:'',c:''});ok(mw[0]===''&&/Najpierw wpisz białko/.test(mw[1]),'puste makro: kcal zostaje puste i jest podpowiedź');
mw=await mk({p:'150',f:'70',c:'250'});ok(mw[0]==='2230'&&/2230 kcal/.test(mw[1]),'makro 150/70/250: 2230 kcal w polu i w komunikacie');await p.click('#sheet [data-a=close]');
// waga w „Policz ze wzoru”
await p.click('[data-a=settings]');await p.click('[data-a=settings][data-s=dieta]');await p.click('[data-a=calcOpen]');await p.fill('#obw','178');await p.click('[data-a=calcSave]');await wait();
ok(await kgs()===78.2&&(await p.locator('#toast').textContent()).includes('Ostatnio było 77'),'„Policz ze wzoru” z wagą 178: najpierw ostrzeżenie');
await p.fill('#obw','78');await p.click('[data-a=calcSave]');await wait();ok(await kgs()===78,'po poprawce na 78 cel zapisany bez pytania');
ok(!errs.length,'bez błędów w konsoli '+errs.join(' | '));
console.log(fails?fails+' FAILED':'ALL PASSED');await b.close();process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
function num(v){return parseFloat(String(v).replace(',','.'))}
