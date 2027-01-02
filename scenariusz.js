// Nagły koniec: wszystkie procesy WebKita zabite (SIGKILL) kilkaset ms po wpisie, potem Szlif otwarty od nowa. Czy wpis jest. Rok zmyślonych danych.
// Druga część: wyjście na ekran początkowy i zabicie po chwili, jak robi to iOS z aplikacją w tle.
const fs=require('fs'),path=require('path'),GALAZ=process.env.GALAZ_APKI||(fs.existsSync(path.join(__dirname,'galaz.txt'))?fs.readFileSync(path.join(__dirname,'galaz.txt'),'utf8').trim():'main');
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,log,sleep,sh}=P,SYM=P.UDID!=='x';let zle=0,ile=0;
const az=async(f,ms=60000,...a)=>{const t=Date.now();let w;do{try{w=await js(f,...a);if(w)return w}catch(e){}await sleep(200)}while(Date.now()-t<ms);return w};
const pidy=()=>SYM?sh(`ps -axo pid,command | grep -E 'com\\.apple\\.WebKit\\.(WebContent|Networking|GPU)' | grep -v grep | awk '{print $1}'`).split('\n').map(Number).filter(Boolean):[];
const zabij=L=>{for(const p of L)try{process.kill(p,'SIGKILL')}catch(e){}};
for(let i=0;i<30;i++){try{await P.strona.jest(20000);await P.palec.jest(20000);break}catch(e){log('czekam na telefon',i)}}
if(SYM){await P.pilot('wroc',{}).catch(()=>{});await sleep(1500)}
const wpis=id=>js(async id=>{const V=document.querySelector('script[src*="app.js"]').src.split('?')[1],{S,day}=await import('/core/state.js?'+V),{put}=await import('/platform/store.js?'+V),d=new Date(),D=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');day(D,1).items.push({id,meal:1,name:'Próba',g:100,kcal:100,p:1,f:1,c:1});put('days',D);await new Promise(r=>setTimeout(r,0));return Object.keys(S.days).length},id);
const jest=id=>js(async id=>{const V=document.querySelector('script[src*="app.js"]').src.split('?')[1],{S}=await import('/core/state.js?'+V);return[Object.values(S.days).some(d=>(d.items||[]).some(i=>i.id===id))?1:0,Object.keys(S.days).length,Object.keys(S.workouts).length,(localStorage['fit.v1']||'').includes(id)?1:0,(localStorage['fit.z']||'').includes(id)?1:0]},id);
const wstan=async()=>{if(SYM){await P.pilot('restart',{},120000);await sleep(700);await P.strona.jest(90000);await P.palec.jest(60000)}await G.laduj();await az(()=>!!document.querySelector('.dk'));await sleep(700)};
for(const gal of[GALAZ]){await P.serwuj(gal);await G.czysto();
  const f=SYM?'/tmp/app-'+sh('git rev-parse FETCH_HEAD',{cwd:__dirname})+'/tests/rok-dane.js':'/home/user/dt-next/tests/rok-dane.js',S=require(f)(Date.now(),{dni:365});S.settings.setup=1;
  await js(t=>{Object.assign(localStorage,{'fit.v1':t,'fit.zdr':'1','fit.nowe':'999','fit.verpl':'9.9.9','fit.zacz':'{}','fit.pas':'9','fit.kolo':'1'})},JSON.stringify(S));await G.laduj();await az(()=>!!document.querySelector('.dk'));await sleep(1500);
  const d0=(await jest('-')).slice(1,3),w={},g={};log('# '+gal,await js(()=>document.querySelector('script[src*="app.js"]').src.split('v=')[1]),'dni i treningi',d0);
  for(const ms of SYM?[50,100,200,300,450]:[300]){w[ms]='';for(let i=0;i<(SYM?8:1);i++){const id='w'+ms+'_'+Date.now(),L=pidy();if(SYM&&L.length<2)log('mało procesów',L);await wpis(id);await sleep(ms);zabij(L);await wstan();const j=await jest(id);ile++;w[ms]+=j[0]?'+':'-';if(j[1]<d0[0]||j[2]<d0[1]){zle++;w[ms]+='(UBYŁO '+j.slice(1,3)+')'}}}
  log('  zabity ms po wpisie (+ jest, - nie ma)',w);
  for(const ms of SYM?[2500,4000]:[300]){g[ms]='';for(let i=0;i<(SYM?4:1);i++){const id='g'+ms+'_'+Date.now(),L=pidy();await wpis(id);if(SYM)await P.pilot('dom');await sleep(ms);zabij(L);await wstan();const j=await jest(id);ile++;g[ms]+=j[0]?'+':'-';if(SYM&&!j[0])zle++;if(j[1]<d0[0]||j[2]<d0[1]){zle++;g[ms]+='(UBYŁO '+j.slice(1,3)+')'}}}
  log('  wyjście na ekran początkowy i zabity ms potem',g);
  // sam proces sieci zabity (robi to iOS, gdy brakuje pamięci), strona żyje: potem wpis i koniec wszystkiego
  let u='';for(let i=0;i<(SYM?5:0);i++){const id='s'+i+'_'+Date.now();try{zabij(sh(`ps -axo pid,command | grep -E 'com\\.apple\\.WebKit\\.Networking' | grep -v grep | awk '{print $1}'`).split('\n').map(Number).filter(Boolean));await sleep(1500);await P.strona.jest(30000);const n=await js(()=>new Promise(r=>{const q=indexedDB.open('fit',1);q.onsuccess=()=>{const g=q.result.transaction('kv').objectStore('kv').get('state');g.onsuccess=()=>{q.result.close();r((g.result||'').length)};g.onerror=()=>r(-1)};q.onerror=()=>r(-2)}));await wpis(id);await sleep(300);zabij(pidy());await wstan();const j=await jest(id);ile++;u+=(j[0]?'+':'-')+(n>1e5?'':'(baza '+n+')');if(j[1]<d0[0]||j[2]<d0[1]){zle++;u+='(UBYŁO '+j.slice(1,3)+')'}}catch(e){u+='?';log('  sieć: '+String(e).slice(0,120));await wstan()}}
  log('  zabity sam proces sieci, po 1,5 s wpis, po 0,3 s koniec',u)}
log(`KONIEC ${ile} sprawdzeń, źle ${zle}`)};
