// Superseria powiedziana jednym zdaniem: „biceps z tricepsem w superserii 3x12” to dwa ćwiczenia po 3 serie, zapisane jako para. Dane wymyślone.
// Bez przeglądarki: kilkanaście szyków tego samego zdania dla par ćwiczeń, same i między innymi ćwiczeniami. W przeglądarce: lista, brak ciężaru, zapis, poprawka, dopisanie do zapisanego treningu, plan z inną parą.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/superseria-zdanie.js [light|dark]   ZDJ=folder zapisuje zrzuty
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const path=require('path'),{pathToFileURL}=require('url'),U=process.env.URL0||'http://localhost:8123/',arg=process.argv[2]||'light';let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const BI='Uginanie ramion ze sztangą',TR='Prostowanie ramion na wyciągu',LA='Wyciskanie sztangi na ławce',WZ='Wznosy bokiem';
// [jak się mówi, „z …”, początek nazwy, ciężar]
const N=[['biceps','bicepsem','Uginanie ramion',25],['triceps','tricepsem',TR,30],['wznosy bokiem','wznosami bokiem',WZ,8],['face pull','face pullem','Face pull',25],['wyciskanie francuskie','wyciskaniem francuskim','Wyciskanie francuskie',22.5],['wiosłowanie hantlem','wiosłowaniem hantlem','Wiosłowanie hantlem',32],['prostowanie nóg','prostowaniem nóg','Prostowanie nóg siedząc',40],['uginanie nóg','uginaniem nóg','Uginanie nóg leżąc',35]];
const SZYK=[[0,(a,b,s,r)=>`${a[0]} z ${b[1]} w superserii ${s}x${r}`],[0,(a,b,s,r)=>`superseria ${a[0]} z ${b[1]} ${s} serie po ${r}`],[0,(a,b,s,r)=>`${a[0]} w superserii z ${b[1]} ${s} po ${r}`],[0,(a,b,s,r)=>`superseria ${a[0]} i ${b[0]} ${s} razy ${r}`],
  [1,(a,b,s,r)=>`${a[0]} ${a[3]} kilo ${s}x${r} w superserii z ${b[1]} ${b[3]} kilo ${s}x${r}`],[1,(a,b,s,r)=>`${a[0]} ${a[3]} kilo i ${b[0]} ${b[3]} kilo w superserii ${s} po ${r}`],[1,(a,b,s,r)=>`superseria ${a[0]} ${a[3]} kilo ${b[0]} ${b[3]} kilo ${s} serie po ${r}`],[1,(a,b,s,r)=>`superseria ${s}x${r} ${a[0]} ${a[3]} ${b[0]} ${b[3]}`],
  [1,(a,b,s,r)=>`${a[0]} z ${b[1]} superseria ${s}x${r} ${a[3]} i ${b[3]} kilo`],[1,(a,b,s,r)=>`w superserii ${a[0]} ${s} razy ${r} na ${a[3]} i ${b[0]} ${s} razy ${r} na ${b[3]}`]];
const OBOK=[['',''],['przysiad 100 5x5 ',''],['',' plank 3x60 sekund'],['przysiad 100 5x5 potem ',', plank 3x60 sekund']];
(async()=>{
const{trZ}=await import(pathToFileURL(path.join(__dirname,'../core/trening-zdanie.js')).href);
{let n=0;const zle=[];const rowne=(L,w,s,r)=>L.length===s&&L.every(x=>x.r===r&&(w==null?x.w==null:x.w===w));
  for(const a of N)for(const b of N)if(a!==b)for(const[w,f]of SZYK)for(const[p,q]of OBOK){const t=(p+f(a,b,3,12)+q).replace(/(\d)\.5/g,'$1,5'),o=trZ(t,{plan:[]}),P=o.ex.filter(x=>x.ss);n++;
    if(!(P.length===2&&P[0].ss===P[1].ss&&P[0].name.startsWith(a[2])&&P[1].name.startsWith(b[2])&&rowne(P[0].sets,w?a[3]:null,3,12)&&rowne(P[1].sets,w?b[3]:null,3,12)&&o.ex.length===2+!!p+!!q&&!o.pom.length))zle.push(t)}
  ok(!zle.length,`para z tymi samymi seriami: ${n-zle.length} z ${n} zdań ułożonych do testu${zle.length?', na przykład: '+zle.slice(0,3).join(' | '):''}`);
  const bez=['biceps 25 3x12, triceps 30 3x12','super trening, ława 80 3x8','biceps 25 3x12 z hantlami'].filter(t=>trZ(t,{plan:[]}).ex.some(x=>x.ss));ok(!bez.length,'bez słowa „superseria” nie ma pary '+bez.join(' | '))}

const NOW=new Date('2026-12-16T18:00:00+01:00').getTime(),T=d=>new Date(NOW+d*864e5).toLocaleDateString('sv',{timeZone:'Europe/Warsaw'}),L=[[LA,3,'5-8',80],[BI,3,'8-12',30],[TR,3,'10-12',25],[WZ,3,'12-15',8]];
const SEED=()=>({settings:{kcal:2500,p:160,f:80,c:280,promo:0},days:{},foods:{},routines:{g:{id:'g',name:'Góra',o:1,d:3,c:'2026-11-01',ex:L.map(([name,sets,reps])=>({name,sets,reps}))}},
  workouts:{g1:{id:'g1',name:'Góra',date:T(-7),start:NOW-7*864e5,end:NOW-7*864e5+3e6,ex:L.map(([name,s,,w])=>({name,sets:Array.from({length:s},(_,i)=>({w:String(w),r:'10',done:true,t:NOW-7*864e5+i}))}))}}});
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']}),errs=[];
const otworz=async(zm,w=390,h=844)=>{const s=SEED();zm&&zm(s);const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,colorScheme:arg,serviceWorkers:'block',locale:'pl-PL',timezoneId:'Europe/Warsaw'}),p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage['fit.v1'])localStorage.setItem('fit.v1',s)},JSON.stringify({...s,savedAt:NOW}));await p.clock.install({time:NOW});await p.goto(U);await p.waitForSelector('#nav [aria-current=true]');await p.clock.runFor(600);
  const tap=async l=>{await p.locator(l).first().tap();await p.clock.runFor(900)};await tap('#nav [data-t=trening]');
  return{p,c,tap,pisz:async t=>{await p.locator('#tzq').fill(t);await p.clock.runFor(900)},mow:async t=>{await tap('[data-a=tzMow]');await p.locator('#tzq').fill(t);await p.clock.runFor(900)},txt:l=>p.evaluate(l=>(document.querySelector(l)?.innerText||'').replace(/\s+/g,' '),l),
    op:()=>p.evaluate(()=>[...document.querySelectorAll('#tzl .tr-zd')].map(e=>e.innerText.replace(/\s+/g,' '))),
    zdj:async n=>{if(process.env.ZDJ)await p.screenshot({path:`${process.env.ZDJ}/${n}-${arg}.png`})},
    // ćwiczenia ostatniego treningu, para dostaje wspólną literę: „A Uginanie… 25x12 25x12 25x12”
    ost:()=>p.evaluate(()=>{const w=Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>w.id!=='g1').at(-1);if(!w)return'';const Z=[];return w.ex.map(e=>(e.ss?(Z.includes(e.ss)||Z.push(e.ss),'ABC'[Z.indexOf(e.ss)]+' '):'')+e.name+' '+e.sets.map(s=>s.w+'x'+s.r).join(' ')).join('; ')})}};
const tr=(n,w,r,k=3)=>n+' '+Array(k).fill(w+'x'+r).join(' ');

{const{p,c,tap,mow,pisz,txt,op,ost,zdj}=await otworz();
  await mow('biceps z tricepsem w superserii 3x12');let O=await op();ok(O.length===2&&O.every(x=>/superseria/i.test(x)),'„biceps z tricepsem w superserii 3x12”: dwa ćwiczenia, przy obu „superseria”: '+O.join(' | '));ok(!/Pominięte/.test(await txt('#tzl')),'„w superserii” nie trafia do pominiętych');
  ok(/dopisz/i.test(O.join())&&await p.locator('[data-a=tzNowy]:disabled').count()===1,'bez ciężaru nic się nie zapisze');await zdj('superseria-bez-ciezaru');
  await pisz('biceps 32,5 kilo z tricepsem 27,5 kilo w superserii 3x12');O=await op();ok(O.length===2&&/32,5 × 12, 12, 12/.test(O[0])&&/27,5 × 12, 12, 12/.test(O[1])&&/^Zapisz 6 serii$/i.test(await txt('[data-a=tzNowy]')),'z ciężarami: Zapisz 6 serii: '+O.join(' | '));await zdj('superseria-lista');
  await tap('[data-a=tzNowy]');ok(await ost()===`A ${tr(BI,"32,5",12)}; A ${tr(TR,"27,5",12)}`,'zapisane jako para: '+await ost());
  await tap('.tr-zr');ok(await p.locator('#sheet [data-a=editW]').count()===1,'zapisany trening się otwiera');await zdj('superseria-zapisana');await tap('#sheet .top [data-a=close]');
  await mow('jeszcze superseria wznosy bokiem 8 i face pull 25 3x15');await tap('[data-a=tzNowy]');ok(await ost()===`A ${tr(BI,"32,5",12)}; A ${tr(TR,"27,5",12)}; B ${tr(WZ,8,15)}; B ${tr('Face pull',25,15)}`,'druga para dopisana do tego samego treningu ma własny znak: '+await ost());
  await tap('#toast button');ok(await ost()===`A ${tr(BI,"32,5",12)}; A ${tr(TR,"27,5",12)}`,'„Cofnij” zostawia pierwszą parę');await c.close()}

{const{c,tap,mow,op,ost}=await otworz(null,320,568);
  await mow('ława 80 3x8, biceps 30 z tricepsem 25 w superserii 3x12, znaczy triceps 27,5');const O=await op();ok(O.length===3&&!/superseria/i.test(O[0])&&/superseria/i.test(O[1])&&/superseria/i.test(O[2])&&/27,5 × 12, 12, 12/.test(O[2]),'poprawka ciężaru nie rozdziela pary: '+O.join(' | '));
  await tap('[data-a=tzNowy]');ok(await ost()===`${tr(LA,80,8)}; A ${tr(BI,30,12)}; A ${tr(TR,"27,5",12)}`,'zapis: '+await ost());await c.close()}

{const{c,tap,mow,ost}=await otworz(s=>{const E=s.routines.g.ex;E[2].ss=E[3].ss='q'}); // w planie parą jest triceps z wznosami
  await mow('biceps 30 z tricepsem 25 w superserii 3x12, wznosy bokiem 8 3x15');await tap('[data-a=tzNowy]');ok(await ost()===`A ${tr(BI,30,12)}; A ${tr(TR,25,12)}; ${tr(WZ,8,15)}`,'to, co powiedziane, jest ważniejsze niż para z planu: '+await ost());await c.close()}
{const{c,tap,mow,ost}=await otworz();await mow('biceps 30 3x12');await tap('[data-a=tzNowy]');await mow('superseria biceps 30 i triceps 25 3x12');await tap('[data-a=tzNowy]');const x=await ost();ok(!/^A [^;]*$/.test(x)&&!(x.match(/A /g)||[]).length||(x.match(/A /g)||[]).length===2,'nigdy nie zostaje pół pary: '+x);await c.close()}
ok(!errs.length,'bez błędów na stronie '+errs.join('; '));await b.close();console.log(fails?`\n${fails} do poprawy`:'\nwszystko dobrze');process.exit(fails?1:0)})();
