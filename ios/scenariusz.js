// Poprawiony ptaszek (1.54.0) na iPhonie: pierwszy po otwarciu i drugi po 0,8 s mają wejść oba, a dwa stuknięcia po ok. 0,1 s mają dać jedną serię. Na końcu to samo na 1.53.0 dla porównania. Dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap,gdzie,suw,D}=G,SYM=P.UDID!=='x',o={po:900,wid:false};
await P.palec.jest(600000);await P.strona.jest(240000);const NOWA='a11c73f680c24b68fd8bc97d9ea2b76092c22d72',STARA='2e3eafb126c3eaa1fc01204870cc2472eeb211ff';await P.serwuj(NOWA);
const BI='Uginanie ramion ze sztangą',TR='Prostowanie ramion na wyciągu',LA='Wyciskanie sztangi na ławce',WZ='Wznosy bokiem';
const krok=async(n,f)=>{try{await f()}catch(e){log('# '+n+' PRZERWANE '+String(e&&e.message||e).slice(0,300));try{await shot('blad-'+n.replace(/[^a-ząćęłńóśźż0-9]+/gi,'-'))}catch(_){}}},
  tr=()=>js(()=>{const L=Object.values(JSON.parse(localStorage['fit.v1']).workouts).sort((a,b)=>b.start-a.start)[0];return(L.end?'skończony':'trwa')+' | '+L.ex.map(e=>(e.ss?'*':'')+e.name.slice(0,9)+' '+e.sets.map(s=>s.w+'×'+s.r+(s.done?'+':'-')).join(' ')).join(' ; ')+' | nie: '+(L.nie?L.nie.map(e=>e.name.slice(0,9)+' '+e.sets.length+(e.zs?' zs':'')).join(', '):'brak pola')}),
  kom=()=>js(()=>{const t=document.querySelector('#toast');return t.classList.contains('on')?t.innerText.replace(/\s+/g,' '):'-'}),kl=()=>js(()=>Math.round(innerHeight-visualViewport.height)),
  teraz=()=>js(()=>{const q=s=>document.querySelector('.set.nx .dkt '+s),r=document.querySelector('#rest');return q('b')?q('b').textContent+' '+(q('span').textContent.match(/\d+/)||[''])[0]+(r&&r.getClientRects().length&&!r.hidden?' PRZERWA':''):'nic do zrobienia'}),
  ark=()=>js(()=>document.querySelector('#shade').classList.contains('on')?document.querySelector('#sheet').innerText.replace(/\s+/g,' ').slice(0,300):'bez arkusza'),zam=async()=>{if(await js(()=>document.querySelector('#shade').classList.contains('on')))await tap('#sheet .top [data-a=close]',0,o)},
  zak=async()=>{await js(()=>{const e=document.querySelector('.wkb [data-a=finish]');e.scrollIntoView({block:'center'})});await sleep(700);const q=await gdzie('.wkb [data-a=finish]');if(q.nad)log('UWAGA „Zakończ” zasłonięte przez '+q.nad);return q},
  // chwile stuknięć według strony: odstęp dwóch stuknięć na symulatorze bywa dłuższy niż w poleceniu
  chwile=()=>js(()=>{const c=(window.__ch||[]).map(Math.round);window.__ch=[];return c.map((x,i)=>i?x-c[i-1]:0).slice(1).join(', ')||'jedno'}),
  start=async()=>{await G.laduj();await G.bezAparatu();await sleep(500);await G.klik('#nav [data-t=trening]',900);await js(()=>{window.__log=[];window.__ch=[];addEventListener('error',e=>window.__log.push(String(e.message)));addEventListener('click',()=>window.__ch.push(performance.now()),true)})},
  dane=async()=>{await G.dane();await js((d7,d1,N)=>{const[LA,BI,TR,WZ]=N;localStorage.setItem('fit.nowe','999');localStorage.setItem('fit.pas','9');localStorage.setItem('fit.kolo','1');const s=JSON.parse(localStorage['fit.v1']),e=(name,sets,reps)=>({name,sets,reps}),dz=new Date().getDay(),z=(w,r,n,t)=>Array.from({length:n},(_,i)=>({w,r,done:true,t:t+i*2e5})),
      T=(id,name,date,dni,bi)=>{const t=Date.now()-dni*864e5-36e5;return{id,name,date,start:t,end:t+3e6,ex:[{name:LA,sets:z('80','8',3,t)},{name:BI,sets:z('30','10',bi,t+8e5)},{name:TR,sets:z('25','12',bi,t+1e6)},{name:WZ,sets:z('8','13',3,t+2e6)}]}};
    s.routines={a:{id:'a',name:'Góra A',o:1,d:dz,c:'2026-11-01',ex:[e(LA,3,'5-8'),{...e(BI,5,'8-12')},{...e(TR,5,'10-12')},e(WZ,3,'12-15')]}};s.workouts={w7:T('w7','Góra A',d7,7,3),w1:T('w1','Góra A',d1,1,1)};localStorage['fit.v1']=JSON.stringify(s)},D(-7),D(-1),[LA,BI,TR,WZ])};
await krok('przygotowanie',async()=>{await G.laduj();await dane();await P.strona.wyslij({styl:'dark'});await sleep(800);await start();log('# start: '+await tr())});

// Druga próba: ile trwa obsługa ptaszka (od kliknięcia do końca rysowania), ile z tego zabiera uruchomienie dźwięku i czy dotyk ma prawdziwą godzinę, gdy strona akurat pracuje
const mierz=()=>js(()=>{window.__m=[];const n=()=>performance.now(),A=window.AudioContext||window.webkitAudioContext;let au=0;
    if(A&&!A.__m){const W=function(...a){const t=n(),x=new A(...a);au+=n()-t;const r=x.resume.bind(x);x.resume=()=>{const t=n(),p=r();au+=n()-t;return p};return x};W.__m=1;window.AudioContext=W;window.webkitAudioContext=W}
    let ts=0,tn=0,t0=0;addEventListener('touchstart',e=>{ts=e.timeStamp;tn=n()},{capture:true,passive:true});addEventListener('click',e=>{t0=n();au=0;window.__cs=e.timeStamp},true);
    addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('[data-a]');__m.push([k?k.dataset.a:'?',Math.round(n()-t0),Math.round(au),Math.round(ts),Math.round(tn),Math.round(t0),Math.round(__cs),e.defaultPrevented?1:0])})});
const wez=()=>js(()=>{const L=__m;__m=[];return L});
const zr=()=>js(()=>{dispatchEvent(new Event('pagehide'));return Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>!w.end).flatMap(w=>w.ex.flatMap(e=>e.sets)).filter(s=>s.done).length});
// uruchomienie dźwięku zajmuje stronę na tyle, ile za pierwszym razem na zimnym telefonie (443 ms w biegu 52581554783); prawdziwe dotknięcia przychodzą w tym czasie do zajętej strony
const wolnyDzwiek=ms=>js(ms=>{const A=window.AudioContext||window.webkitAudioContext,W=function(...a){const t=performance.now();while(performance.now()-t<ms);return new A(...a)};window.AudioContext=W;window.webkitAudioContext=W},ms);
const suma={};
// jedna próba: świeżo otwarta strona, trening zaczęty, dwa dotknięcia w to samo miejsce. Oczekiwanie z PRAWDZIWEGO odstępu między dotknięciami, bo symulator dokłada swoje
const proba=async(gdzie_,co,wolny,jak)=>{await dane();await start();if(wolny)await wolnyDzwiek(450);await mierz();await js(()=>document.querySelector('.dk [data-a=start]').click());await sleep(1500);await wez();
  // każde dotknięcie zapisane także wtedy, gdy klik do strony nie dojdzie
  await js(()=>{window.__d=[];addEventListener('touchstart',e=>__d.push(Math.round(e.timeStamp)),{capture:true,passive:true})});
  const q=await gdzie('.set.nx .ok');if(!q)throw new Error('nie ma ptaszka');
  if(jak==='dwa')await pilot('dwa',{x:q.x,y:q.y});else if(jak==='razem')await P.dotyk([{x:q.x,y:q.y,t:0},{x:q.x,y:q.y,t:.05}],[{x:q.x,y:q.y,t:.12},{x:q.x,y:q.y,t:.17}]);else if(jak[0]==='r'){const t=+jak.slice(1)/1000;await P.dotyk([{x:q.x,y:q.y,t:0},{x:q.x,y:q.y,t:.05}],[{x:q.x,y:q.y,t},{x:q.x,y:q.y,t:t+.05}])}else{await G.xy(q.x,q.y,50);await sleep(jak);await G.xy(q.x,q.y,50)}
  await sleep(1800);for(let i=0;i<60&&await js(()=>__m.length<2);i++)await sleep(500);const y=await zr(),d=await js(()=>__d),m=await wez(),odst=d.length>1?d[1]-d[0]:0,cel=odst>=750?2:odst<=300?1:0,k=gdzie_+' | '+co;
  const w=d.length!==(2)?'dotknięć '+d.length:!cel?'pośredni odstęp':y===cel?'DOBRZE':'ŹLE';(suma[k]=suma[k]||[]).push(w);
  log(`# ${k}${wolny?', wolny dźwięk':''}: odstęp ${odst} ms, zapisane ${y}, miało być ${cel||'1 albo 2'}: ${w}; [co, obsługa, dźwięk, dotyk, dotyk wg strony, klik wg strony, klik, zatrzymany] ${JSON.stringify(m)}`)};
const seria=async(nazwa,ile)=>{
  await krok(nazwa+' pierwszy po włączeniu',()=>proba(nazwa,'drugi po ok. 0,8 s',false,100));
  for(let n=0;n<ile;n++)await krok(nazwa+' 0,8 s '+n,()=>proba(nazwa,'drugi po ok. 0,8 s',true,['r800',100,'r900',200,'r800',300,0,'r850'][n%8]));
  for(let n=0;n<ile;n++)await krok(nazwa+' podwójne '+n,()=>proba(nazwa,'dwa szybkie',n%2===1,n%4<2?'dwa':'razem'))};
await seria('1.54.0',SYM?8:4);
// dwa razy całe zamknięcie i otwarcie aplikacji, bez sztucznego dźwięku
if(SYM)for(let n=0;n<2;n++)await krok('zamknięta i otwarta '+n,async()=>{await pilot('restart',{},120000);await sleep(3000);await P.strona.jest(120000);await G.laduj();await proba('1.54.0','po zamknięciu aplikacji, drugi po ok. 0,8 s',false,'r800')});
await P.serwuj(STARA);await krok('1.53.0 wczytanie',async()=>{await G.laduj()});
await seria('1.53.0',SYM?4:2);
for(const[k,L]of Object.entries(suma))log('# RAZEM '+k+': '+[...new Set(L)].map(w=>w+' '+L.filter(x=>x===w).length).join(', '));
await G.bledy()};
