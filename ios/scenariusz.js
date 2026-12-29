// Dźwięk po narysowaniu serii: czy na iPhonie nadal rusza (stan „running” i płynący czas), choć uruchamia go zegar 60 ms po stuknięciu, i czy drugi ptaszek nie ginie. Dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap,gdzie,suw,D}=G,SYM=P.UDID!=='x',o={po:900,wid:false};
await P.palec.jest(600000);await P.strona.jest(240000);const NOWA='70cd5572009546daae6cf2be9191a98e2164d341',STARA='a11c73f680c24b68fd8bc97d9ea2b76092c22d72';await P.serwuj(NOWA);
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
// stan dźwięku: chwila utworzenia (ms po ostatnim kliknięciu), potem stan i zegar dźwięku po 0,3 i 1,2 s
const sluch=()=>js(()=>{window.__a=[];const A=window.AudioContext||window.webkitAudioContext,W=function(...a){const x=new A(...a),o={od:Math.round(performance.now()-(window.__kl||0)),st:[x.state]};__a.push(o);for(const t of[300,1200])setTimeout(()=>o.st.push(x.state+' '+x.currentTime.toFixed(2)),t);x.addEventListener('statechange',()=>o.st.push('zmiana na '+x.state));return x};window.AudioContext=W;window.webkitAudioContext=W;addEventListener('click',()=>window.__kl=performance.now(),true)});
// to samo bez dotknięcia ekranu: ma zostać „suspended”, inaczej próba nic nie mówi. Kontekst powstaje 4 s po poleceniu, bo samo polecenie WebKit liczy jak stuknięcie
const bez=async()=>{await js(()=>{setTimeout(()=>{const x=new(window.AudioContext||window.webkitAudioContext);x.resume().catch(()=>{})},4000)});await sleep(6500);return js(()=>__a)};
const wez=()=>js(()=>{const L=__m;__m=[];return L});
const zr=()=>js(()=>{dispatchEvent(new Event('pagehide'));return Object.values(JSON.parse(localStorage['fit.v1']).workouts).filter(w=>!w.end).flatMap(w=>w.ex.flatMap(e=>e.sets)).filter(s=>s.done).length});
// uruchomienie dźwięku zajmuje stronę na tyle, ile za pierwszym razem na zimnym telefonie (443 ms w biegu 52581554783); prawdziwe dotknięcia przychodzą w tym czasie do zajętej strony
const wolnyDzwiek=ms=>js(ms=>{const A=window.AudioContext||window.webkitAudioContext,W=function(...a){const t=performance.now();while(performance.now()-t<ms);return new A(...a)};window.AudioContext=W;window.webkitAudioContext=W},ms);
const suma={};
// jedna próba: świeżo otwarta strona, trening zaczęty, dwa dotknięcia w to samo miejsce. Oczekiwanie z PRAWDZIWEGO odstępu między dotknięciami, bo symulator dokłada swoje
const proba=async(gdzie_,co,wolny,jak)=>{await dane();await start();await sluch();if(wolny)await wolnyDzwiek(wolny);await mierz();await js(()=>document.querySelector('.dk [data-a=start]').click());await sleep(1500);await wez();
  // każde dotknięcie zapisane także wtedy, gdy klik do strony nie dojdzie
  await js(()=>{window.__d=[];addEventListener('touchstart',e=>__d.push(Math.round(e.timeStamp)),{capture:true,passive:true})});
  const q=await gdzie('.set.nx .ok');if(!q)throw new Error('nie ma ptaszka');
  if(jak==='dwa')await pilot('dwa',{x:q.x,y:q.y});else if(jak==='razem')await P.dotyk([{x:q.x,y:q.y,t:0},{x:q.x,y:q.y,t:.05}],[{x:q.x,y:q.y,t:.12},{x:q.x,y:q.y,t:.17}]);else if(jak[0]==='r'){const t=+jak.slice(1)/1000;await P.dotyk([{x:q.x,y:q.y,t:0},{x:q.x,y:q.y,t:.05}],[{x:q.x,y:q.y,t},{x:q.x,y:q.y,t:t+.05}])}else{await G.xy(q.x,q.y,50);await sleep(jak);await G.xy(q.x,q.y,50)}
  await sleep(1800);for(let i=0;i<60&&await js(()=>__m.length<2);i++)await sleep(500);const y=await zr(),d=await js(()=>__d),m=await wez(),odst=d.length>1?d[1]-d[0]:0,cel=odst>=600?2:odst<=300?1:0,k=gdzie_+' | '+co;
  const w=d.length!==(2)?'dotknięć '+d.length:!cel?'pośredni odstęp':y===cel?'DOBRZE':'ŹLE';(suma[k]=suma[k]||[]).push(w);
  log(`# ${k}${wolny?', dźwięk '+wolny+' ms':''}: odstęp ${odst} ms, zapisane ${y}, miało być ${cel||'1 albo 2'}: ${w}; [co, obsługa, dźwięk, dotyk, dotyk wg strony, klik wg strony, klik, zatrzymany] ${JSON.stringify(m)} dźwięk: ${JSON.stringify(await js(()=>__a))}`)};
await krok('dźwięk bez dotknięcia',async()=>{await dane();await start();await sluch();log('# kontrola, dźwięk bez dotknięcia ekranu: '+JSON.stringify(await bez()))});
await krok('pierwszy po włączeniu',()=>proba('nowy','drugi po ok. 0,8 s',0,100));
for(const[n,[w,t]]of[[1100,100],[1100,250],[450,250],[1100,350],[450,350],[0,250]].entries())await krok('nowy '+n,()=>proba('nowy','drugi po ok. 0,8 s',w,t));
if(SYM)for(let n=0;n<3;n++)await krok('zamknięta i otwarta '+n,async()=>{await pilot('restart',{},120000);await sleep(3000);await P.strona.jest(120000);await G.laduj();await proba('nowy','po zamknięciu aplikacji, drugi po ok. 0,8 s',0,[100,250,350][n])});
await krok('dźwięk bez dotknięcia 2',async()=>{await dane();await start();await sluch();log('# kontrola na końcu, dźwięk bez dotknięcia ekranu: '+JSON.stringify(await bez()))});
await P.serwuj(STARA);await krok('stary wczytanie',async()=>{await G.laduj()});
for(const[n,[w,t]]of[[1100,250],[0,250]].entries())await krok('przed poprawką '+n,()=>proba('przed poprawką','drugi po ok. 0,8 s',w,t));
for(const[k,L]of Object.entries(suma))log('# RAZEM '+k+': '+[...new Set(L)].map(w=>w+' '+L.filter(x=>x===w).length).join(', '));
await G.bledy()};
