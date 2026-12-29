// Wspólne dla tests/ruch-*.js: strona z wymyślonymi danymi, dotyk palcem (CDP) i dwa przebiegi: zwykły i z „Ogranicz ruch”.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/ruch-….js [light|dark]
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const URL0=process.env.URL0||'http://localhost:8123/',fs=require('fs'),CH=process.env.CHROME||'/usr/bin/google-chrome';
const dk=n=>{const d=new Date(Date.now()-n*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const LAW='Wyciskanie sztangi na ławce',F=(id,meal,name,g,k)=>({id,meal,name,g,kcal:k*g/100,p:5,f:1,c:10});
const T=n=>{const t=Date.now()-n*864e5;return{id:'h'+n,name:'Góra',date:dk(n),start:t,end:t+36e5,ex:[{name:LAW,sets:[1,2,3].map(()=>({w:'60',r:'8',done:true}))}]}};
const seed=()=>({settings:{kcal:2000,p:150,f:70,c:250,rest:90,restM:90,stol:{}},days:{[dk(0)]:{id:dk(0),items:[F('a',0,'Skyr naturalny',150,64),F('b',0,'Banan',120,89),F('c',1,'Ryż biały',80,360)]},[dk(1)]:{id:dk(1),items:[F('d',0,'Skyr naturalny',150,64),F('e',1,'Ryż biały',400,360)]}},foods:{},favs:{},savedAt:1,
  routines:{r:{id:'r',name:'Góra',d:new Date().getDay(),o:0,c:'2026-01-01',ex:[{name:LAW,sets:3,reps:'6-10'}]}},workouts:{h7:T(7),h3:T(3)}});
module.exports=async(nazwa,fn,{ekrany=[[390,844]]}={})=>{let zle=0; // ekrany: [szerokość, wysokość, wielkość tekstu z Ustawień iPhone'a, 17 to zwykła]
  const b=await chromium.launch(fs.existsSync(CH)?{executablePath:CH,args:['--no-sandbox']}:{});
  for(const[sz,wy,tx]of ekrany)await Promise.all([false,true].map(async cicho=>{const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+(ekrany.length>1?`${sz}×${wy}${tx?', duży tekst':''}: `:'')+(cicho?'[ogranicz ruch] ':'')+m);if(!c)zle++};
    const x=await b.newContext({viewport:{width:sz,height:wy},hasTouch:true,isMobile:true,locale:'pl-PL',colorScheme:process.argv[2]||'light',reducedMotion:cicho?'reduce':'no-preference',serviceWorkers:'block'}),bl=[];
    await x.addInitScript(s=>{localStorage.setItem('fit.zdr','1');localStorage.setItem('fit.nowe','999');if(!localStorage.getItem('fit.v1'))localStorage.setItem('fit.v1',s)},JSON.stringify(seed()));
    if(tx)await x.addInitScript(tx=>{const o=CSS.supports.bind(CSS),g=getComputedStyle.bind(window);CSS.supports=(...a)=>a[1]==='-apple-system-body'||o(...a);window.getComputedStyle=(e,p)=>e.id==='sysf'?{fontSize:tx+'px'}:g(e,p)},tx); // Chrome nie zna -apple-system-body
    const p=await x.newPage(),cd=await x.newCDPSession(p);p.on('pageerror',e=>bl.push(e.message));p.setDefaultTimeout(8000);await p.goto(URL0);await p.waitForSelector('#nav [aria-current=true]');await p.waitForTimeout(500);
    const w=ms=>p.waitForTimeout(ms),ev=(t,x,y,kiedy)=>cd.send('Input.dispatchTouchEvent',{type:t,...(kiedy?{timestamp:kiedy}:{}),touchPoints:t==='touchEnd'?[]:[{x,y}]});
    const G={p,ok,w,cicho,ile:s=>p.locator(s).count(),js:(f,a)=>p.evaluate(f,a),rog:s=>p.locator(s).first().boundingBox(),
      poczekaj:(f,a,ms=4000)=>p.waitForFunction(f,a,{timeout:ms}).then(()=>true,()=>false),
      async tap(s,ms=350){await p.locator(s).first().tap();await w(ms)},
      async ciag(x0,y0,x1,y1,{ms=250,pusc=true}={}){const n=Math.max(2,Math.round(ms/16)),t0=Date.now()/1000,T=i=>t0+i*.016;await ev('touchStart',x0,y0,T(0));for(let i=1;i<=n;i++){await ev('touchMove',x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,T(i));await w(12)}if(pusc)await ev('touchEnd',0,0,T(n+1))}, // czasy zdarzeń są stałe, więc obciążony komputer nie zmienia machnięcia w powolny ruch
      pusc:()=>ev('touchEnd'),
      async trening(){await G.tap('#nav [data-t=trening]',500);await G.tap('[data-a=start][data-id]',900)},
      async waga(v){await p.locator('.set.nx input[data-f=w]').evaluate((i,v)=>{i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))},v);await w(400)},
      dane:()=>p.evaluate(()=>JSON.parse(localStorage['fit.v1']))};
    try{await fn(G)}catch(e){ok(false,'przerwane: '+String(e.message||e).slice(0,300))}ok(!bl.length,'bez błędów na stronie '+bl.join(' | '));await x.close()}));
  await b.close();console.log(nazwa+': '+(zle?zle+' FAILED':'ALL PASSED'));process.exit(zle?1:0)};
