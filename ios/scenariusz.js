// Czy ptaszek gubi serie na iPhonie: dziewięć razy superseria wybrana z menu ⋯ i 12 ptaszków w różnych odstępach, każde dotknięcie zapisane przez stronę. Potem „jak w planie, tylko…” z klawiatury. Dane zmyślone.
module.exports=async P=>{delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P),{js,shot,log,sleep,pilot}=P,{tap,gdzie,suw,D}=G,SYM=P.UDID!=='x',o={po:900,wid:false};
await P.palec.jest(600000);await P.strona.jest(240000);await P.serwuj('claude/project-thread-ed83gw');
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
let razem=0,zgub=0;
for(let n=0;n<(SYM?16:2);n++)await krok('zimny start '+(n+1),async()=>{await dane();await start();await mierz();await js(()=>document.querySelector('.dk [data-a=start]').click());await sleep(1500);await wez();
  if(n%2)await js(()=>{const A=window.AudioContext||window.webkitAudioContext;window.__cieply=new A()}); // co drugi raz dźwięk jest uruchomiony wcześniej
  await wez();
  // dwa ptaszki jeden po drugim, bez czytania strony pomiędzy: miejsce jest to samo
  const q=await gdzie('.set.nx .ok'),odst=[350,450,600,800][(n>>1)%4];await G.xy(q.x,q.y,50);await sleep(odst);await G.xy(q.x,q.y,50);await sleep(1300);const y=await zr();razem+=2;zgub+=2-y;
  log(`# ${n%2?'dźwięk wcześniej':'zimny'} ${n+1}, przerwa ${odst}: zapisane ${y} z 2; [co, obsługa ms, dźwięk ms, dotyk wg zdarzenia, dotyk wg strony, klik wg strony, klik wg zdarzenia, zatrzymany] ${JSON.stringify(await wez())}`)});
log(`# RAZEM ${razem}, bez skutku ${zgub}`);
await krok('zajęta strona',async()=>{await dane();await start();await mierz();await js(()=>document.querySelector('.dk [data-a=start]').click());await sleep(1500);await wez();const q=await gdzie('.set.nx .ok');
  for(const d of[900,1500,900,1500]){await js(d=>{setTimeout(()=>{const t=performance.now();window.__bl=[Math.round(t)];while(performance.now()-t<d);window.__bl.push(Math.round(performance.now()))},250)},d);await sleep(300);await G.xy(q.x,q.y,50);await sleep(d+900);log('# zajęta '+d+' ms: '+JSON.stringify(await js(()=>window.__bl))+' '+JSON.stringify(await wez()))}});
await G.bledy()};
