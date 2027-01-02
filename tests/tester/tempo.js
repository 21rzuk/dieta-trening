// Tempo całej aplikacji: każda rzecz do stuknięcia, do której da się dojść w kilku stuknięciach, na koncie z rokiem wpisów. Nie mówi, ile to potrwa w czyimś telefonie, tylko ile jest pracy i ile z niej na darmo.
//   node tests/tester/tempo.js [/stara] /nowa      najcięższe stuknięcia, a przy dwóch folderach także to, co zwolniło i przyspieszyło; kod 1, gdy coś zwolniło
//   --skad  przy każdym z najcięższych: które wiersze kodu każą liczyć style i układ w środku stuknięcia i które funkcje liczą najdłużej
//   --osoba=rok  --poziom=3  ile stuknięć od startu;  --razy=3  ile razy każde, liczy się najszybsze;  --naj=25  ile wierszy pokazać;  --tylko=tick,add  wybrane przyciski;  --out=plik.json
// klatka: praca głównego wątku od palca do narysowanego ekranu (czas procesora tego wątku, więc zajęty komputer go nie psuje). potem: to, co aplikacja dorabia w następnych 0,64 s (odłożony zapis, rozgrzewka).
// elementy: ile powstało od nowa i ile z nich naprawdę się zmieniło. zapis: ile znaków poszło do pamięci telefonu i ile znaków mają zmienione wpisy. Te dwie pary nie zależą od komputera.
const path=require('path'),fs=require('fs'),telefon=require('./telefon'),osoby=require('./osoby'),ekrany=require('./ekrany');
process.env.TZ='Europe/Warsaw';
const arg=(n,d)=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a?a.slice(n.length+3):d},FOLDERY=process.argv.slice(2).filter(x=>!x.startsWith('--')).map(x=>path.resolve(x)),RAZY=+arg('razy',3),NAJ=+arg('naj',25),POZIOM=+arg('poziom',3),TYLKO=arg('tylko','').split(',').filter(Boolean),NARAZ=+arg('rowno',3);
if(!FOLDERY.length)FOLDERY.push(path.resolve(__dirname,'../..'));
const NOW=+new Date('2026-12-16T12:30:00'),LEKKIE=6;

// w środku strony: co powstało, co się zmieniło i ile poszło do pamięci telefonu. POMIAR wyłącza sprawdzanie każdego zapisu (platform/store.js), które na komputerze trwa dłużej niż sam zapis. Bez spisu pobranych plików rzadkie części wczytują się od razu przez import, jak w telefonie od drugiego otwarcia (calosc w ui/app.js)
const wStronie=()=>{window.POMIAR=1;const wpisyP=performance.getEntriesByType.bind(performance);performance.getEntriesByType=t=>t==='resource'?[]:wpisyP(t);let byly,podpisy,ls=0,idb=[],wpisy;const podpis=e=>{let t=e.tagName;for(const a of[...e.attributes].sort((a,b)=>a.name<b.name?-1:1))t+=' '+a.name+'='+a.value;for(const n of e.childNodes)if(n.nodeType===3)t+='|'+n.data;return t};
  const si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){ls+=k.length+String(v).length;return si.call(this,k,v)};
  const put=IDBObjectStore.prototype.put;IDBObjectStore.prototype.put=function(v,...k){idb.push(v);return put.call(this,v,...k)};
  const czesci=()=>{const S=JSON.parse(localStorage['fit.v1']||'{}'),M=new Map();for(const k in S)if(k==='savedAt')continue;else if(S[k]&&typeof S[k]==='object'&&!Array.isArray(S[k]))for(const i in S[k])M.set(k+'/'+i,JSON.stringify(S[k][i]));else M.set(k,JSON.stringify(S[k]));return M};
  window.__S={start(){dispatchEvent(new Event('pagehide'));wpisy=czesci();const W=document.querySelectorAll('body *');byly=new Set(W);podpisy=new Map();for(const e of W)podpisy.set(e,podpis(e));ls=0;idb=[]},
    koniec(){const a=[ls,idb.reduce((s,v)=>s+(typeof v==='string'?v:JSON.stringify(v)||'').length,0)],W=[...document.querySelectorAll('body *')],nowe=W.filter(e=>!byly.has(e)),L=new Map();let inne=0;
      for(const[e,t]of podpisy)if(!e.isConnected)L.set(t,(L.get(t)||0)+1);else if(podpis(e)!==t)inne++;for(const e of nowe){const t=podpis(e),n=L.get(t)||0;if(n)L.set(t,n-1);else inne++}
      dispatchEvent(new Event('pagehide'));let zm=0;const M=czesci();for(const[k,v]of M)if(wpisy.get(k)!==v)zm+=v.length;for(const k of wpisy.keys())if(!M.has(k))zm+=k.length;return{nowe:nowe.length,inne,razem:W.length,ls:a[0],idb:a[1],wpis:zm}}}};

// do końca pracy: gdy część ekranu doczytuje się osobno, raz wchodzi do pierwszej klatki, a raz już nie, więc o tym, co zwolniło, mówi dopiero całość
const razem=x=>x.klatka+x.potem;
const metryki=async p=>Object.fromEntries((await p.cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]));
const ms=(a,b,k)=>(b[k]-a[k])*1e3,praca=(a,b)=>ms(a,b,'TaskDuration')-ms(a,b,'DevToolsCommandDuration');

async function wersja(folder){const tel=await telefon({folder});tel.dodatki=[[wStronie]];let trwa=0;const czeka=[],rob=f=>new Promise((ok,zle)=>{const g=()=>{trwa++;f().then(ok,zle).finally(()=>{trwa--;const n=czeka.shift();if(n)n()})};trwa<NARAZ?g():czeka.push(g)});return{tel,rob,folder,wyn:new Map(),niema:[]}}

// liczba albo wiersz ciągnięty palcem: dziesięć ruchów po 6 px, każdy to osobna klatka; liczy się najwolniejszy, a pierwszych dwóch nie, bo wtedy aplikacja dopiero poznaje, w którą stronę jedzie palec
async function ciagnij(p,c,dx){const R=[],palec=(type,x)=>p.cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:c.y}]});await palec('touchStart',c.x);
  for(let i=1;i<=12;i++){const a=await metryki(p);await palec('touchMove',c.x+Math.sign(dx)*i*6);await p.evaluate(async()=>{await __Z.idz(16);await __Z.klatka()});const b=await metryki(p);if(i>2)R.push({klatka:praca(a,b),kod:ms(a,b,'ScriptDuration'),uklad:ms(a,b,'LayoutDuration')+ms(a,b,'RecalcStyleDuration'),ile:b.LayoutCount-a.LayoutCount})}
  const m=await metryki(p);await palec('touchEnd');await p.evaluate(async()=>{await __Z.idz(640);await __Z.klatka()});return{...R.sort((a,b)=>b.klatka-a.klatka)[0],potem:praca(m,await metryki(p))}}

// dochodzi do miejsca tuż przed ostatnim stuknięciem; zostawia otwarty telefon (p) i punkt na ekranie (c) albo null, gdy droga się nie powtórzyła
async function dojdz({tel},p,d){
  for(const k of d.kroki.slice(0,-1)){const w=await p.evaluate(k=>k.typ==='pole'?__T.wpisz(k.k,k.v):k.typ==='ciag'?__T.ciag(k.k,k.dx):__T.stuk(k.k,1),k);if(!w||w.zaslania)return null;await tel.krok(p)}
  await tel.krok(p,1500);const ost=d.kroki[d.kroki.length-1],c=await p.evaluate(k=>{__T.ruszona=__T.znajdz(k);return __T.ruszona&&__T.cel()},ost.k);if(!c||c.zaslania)return null;
  if(!p.mierzy){p.cdp=p.cdp||await p.context().newCDPSession(p);await p.cdp.send('Performance.enable',{timeDomain:'threadTicks'});p.mierzy=1}
  await p.evaluate(async()=>{__S.start();await __Z.klatka();await __Z.klatka()});return c}
async function jedno(v,o,d){const{tel}=v,p=await tel.otworz(o),ost=d.kroki[d.kroki.length-1];try{const c=await dojdz(v,p,d);if(!c)return null;
  if(ost.typ==='ciag')return{...await ciagnij(p,c,ost.dx),...await p.evaluate(()=>__S.koniec())};
  const klik=await p.evaluate(()=>[__T.klik,__T.dotyk]),m0=await metryki(p);await p.touchscreen.tap(c.x,c.y);await p.evaluate(n=>__T.poDotyku(n),klik);await p.evaluate(()=>__Z.klatka());const m1=await metryki(p);
  await p.evaluate(async()=>{await __Z.idz(640);await __Z.klatka()});const m2=await metryki(p),s=await p.evaluate(()=>__S.koniec());
  return{klatka:praca(m0,m1),kod:ms(m0,m1,'ScriptDuration'),uklad:ms(m0,m1,'LayoutDuration')+ms(m0,m1,'RecalcStyleDuration'),ile:m1.LayoutCount-m0.LayoutCount,potem:praca(m1,m2),...s}}
  catch(e){return null}finally{await tel.zamknij(p)}}

// skąd ta praca: dwa osobne otwarcia, bo próbkowanie kodu wydłuża układ. Stos z kodu ma tylko takie liczenie stylów i układu, które wymusił kod w środku stuknięcia; to przed samym narysowaniem i tak musi być
const plik=u=>String(u).split('/').slice(-2).join('/').replace(/\?.*/,''),nasz=f=>/\/(ui|core|platform)\//.test(f.url);
async function skad(v,o,d,co){const{tel}=v,p=await tel.otworz(o),W=new Map(),dod=(k,x)=>W.set(k,(W.get(k)||0)+x/1e3);try{const c=await dojdz(v,p,d);if(!c)return'';const{cdp}=p,ev=[];
  if(co==='kod'){await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:100});await cdp.send('Profiler.start')}
  else{cdp.on('Tracing.dataCollected',x=>ev.push(...x.value));await cdp.send('Tracing.start',{transferMode:'ReportEvents',traceConfig:{includedCategories:['devtools.timeline','disabled-by-default-devtools.timeline.stack']}})}
  const klik=await p.evaluate(()=>[__T.klik,__T.dotyk]);await p.touchscreen.tap(c.x,c.y);await p.evaluate(n=>__T.poDotyku(n),klik);await p.evaluate(()=>__Z.klatka());
  if(co==='kod'){const{profile:P}=await cdp.send('Profiler.stop'),N=new Map(P.nodes.map(n=>[n.id,n.callFrame]));P.samples.forEach((n,i)=>{const f=N.get(n);if(nasz(f))dod(`${f.functionName||'?'} ${plik(f.url)}:${f.lineNumber+1}`,P.timeDeltas[i+1]||0)})}
  else{const kon=new Promise(r=>cdp.once('Tracing.tracingComplete',r));await cdp.send('Tracing.end');await kon;for(const e of ev)if(e.ph==='X'&&/^(Layout|UpdateLayoutTree)$/.test(e.name)){const s=((e.args.beginData||{}).stackTrace||e.args.stackTrace||[]).find(nasz);if(s)dod(`${s.functionName||'?'} ${plik(s.url)}:${s.lineNumber}`,e.dur)}}
  const L=[...W].filter(x=>x[1]>=.5).sort((a,b)=>b[1]-a[1]).slice(0,4);return L.length?`\n           ${co}: `+L.map(([k,x])=>x.toFixed(1).replace('.',',')+' '+k).join(' · '):''}catch(e){return`\n           ${co}: nie udało się (${e.message.split('\n')[0]})`}finally{await tel.zamknij(p)}}

(async()=>{const t0=Date.now(),W=[];for(const f of FOLDERY)W.push(await wersja(f));const N=W[W.length-1],S=W.length>1?W[0]:null,o=osoby(NOW,1).find(x=>x.id===arg('osoba','rok'));if(!o)throw new Error('nie ma takiej osoby');
  // drogi znajduje zwiedzanie nowej wersji, najkrótszą do każdego przycisku na każdym ekranie
  const E=ekrany({tel:N.tel,rob:N.rob,zglos:async()=>{},lekko:1,drogi:1}),mapa=await E.zwiedzaj(o,{glebokosc:POZIOM-1}),D=[];for(const[ek,e]of mapa)for(const k in e.gl){const[,txt,,kroki,x]=e.gl[k];if(!/^(stuk|liczba|wiersz)$/.test(x.typ)||E.POMIN.has(x.a)||TYLKO.length&&!TYLKO.includes(x.a))continue;if(x.typ!=='wiersz')D.push({id:ek+' | '+k,ek,txt,kroki:[...kroki,{k,a:x.a,typ:'stuk',txt}]});if(x.typ!=='stuk')D.push({id:ek+' | '+k+' ↔',ek,txt,kroki:[...kroki,{k,a:x.a,typ:'ciag',dx:x.typ==='wiersz'?-1:1,txt}]})}
  console.error(`${Math.round((Date.now()-t0)/1000)} s · ekranów ${mapa.size}, przycisków ${D.length}`);
  // najpierw każde raz, a dalej tylko to, co trwa dłużej albo wyszło w obu wersjach inaczej: lekkim stuknięciom powtórki nic nie dają
  const ciezkie=d=>{const L=W.map(v=>(v.wyn.get(d.id)||{klatka:99}).klatka);return Math.max(...L)>LEKKIE||Math.max(...L)-Math.min(...L)>2};
  const runda=(v,L,co)=>Promise.all(L.map(d=>v.rob(async()=>{const x=await jedno(v,o,d);if(!x)return;const a=v.wyn.get(d.id);if(!a||razem(x)<razem(a))v.wyn.set(d.id,x)}))).then(()=>console.error(`${Math.round((Date.now()-t0)/1000)} s · ${path.basename(v.folder)}, ${co}`));
  for(let r=0;r<RAZY;r++)for(const v of r%2?[...W].reverse():W)await runda(v,r?D.filter(ciezkie):D,'raz '+(r+1));
  // to, co wygląda na wolniejsze, jeszcze do czterech razy w obu wersjach: zostaje tylko to, co jest wolniejsze naprawdę
  const wolniej=(a,b)=>b.klatka>a.klatka*1.25&&b.klatka-a.klatka>1.5&&razem(b)-razem(a)>1.5;
  for(let r=0,L;S&&r<4&&(L=D.filter(d=>S.wyn.has(d.id)&&N.wyn.has(d.id)&&wolniej(S.wyn.get(d.id),N.wyn.get(d.id)))).length;r++)for(const v of r%2?[N,S]:[S,N])await runda(v,L,`jeszcze raz ${L.length} podejrzanych`);
  const l=(x,n=1)=>x==null?'':x.toFixed(n).replace('.',','),tys=n=>n<1000?n+'':l(n/1000,n<1e4?1:0)+' tys.',wiersz=d=>{const a=N.wyn.get(d.id);return`${l(a.klatka).padStart(6)} ms (kod ${l(a.kod)}, układ ${l(a.uklad)}${a.ile>1?`, ${a.ile}×`:''}), potem ${l(a.potem)} · elementy ${a.nowe}, zmienione ${a.inne} · zapis ${tys(a.ls+a.idb)}, zmienione ${tys(a.wpis)} · ${d.ek}: ${d.kroki[d.kroki.length-1].k}${/↔$/.test(d.id)?' ↔ ruch palca':''}${d.txt?` „${d.txt}”`:''}`};
  const M=D.filter(d=>N.wyn.has(d.id)).sort((a,b)=>N.wyn.get(b.id).klatka-N.wyn.get(a.id).klatka),kl=v=>M.filter(d=>v.wyn.has(d.id)).map(d=>v.wyn.get(d.id).klatka).sort((a,b)=>a-b),q=(L,x)=>L[Math.min(L.length-1,Math.floor(L.length*x))],suma=(v,k)=>M.reduce((s,d)=>s+((v.wyn.get(d.id)||{})[k]||0),0);
  for(const v of W){const L=kl(v);console.log(`${v.tel.wersja} (${v.folder}): ${L.length} stuknięć, środkowe ${l(q(L,.5))} ms, 95% do ${l(q(L,.95))}, najgorsze ${l(L[L.length-1])}; elementy od nowa ${tys(suma(v,'nowe'))} na ${tys(suma(v,'inne'))} zmienionych; zapis ${tys(suma(v,'ls')+suma(v,'idb'))} na ${tys(suma(v,'wpis'))}`)}
  const X=new Map();if(process.argv.includes('--skad'))for(const d of M.slice(0,NAJ))if(!/↔$/.test(d.id))X.set(d,await skad(N,o,d,'układ w środku')+await skad(N,o,d,'kod')); // po kolei: przeglądarka prowadzi naraz tylko jeden taki zapis
  console.log('\nNajcięższe:');for(const d of M.slice(0,NAJ))console.log(wiersz(d)+(X.get(d)||''));let zle=0;
  if(S){const R=M.filter(d=>S.wyn.has(d.id)).map(d=>({d,a:S.wyn.get(d.id),b:N.wyn.get(d.id)})),gorzej=R.filter(x=>wolniej(x.a,x.b)).sort((x,y)=>y.b.klatka-y.a.klatka-x.b.klatka+x.a.klatka),lepiej=R.filter(x=>wolniej(x.b,x.a)).sort((x,y)=>y.a.klatka-y.b.klatka-x.a.klatka+x.b.klatka);zle=gorzej.length;
    console.log(`\nZwolniło: ${gorzej.length}`);for(const x of gorzej.slice(0,NAJ))console.log(`${l(x.a.klatka)} → ${l(x.b.klatka)} ms · ${x.d.id}`);console.log(`\nPrzyspieszyło: ${lepiej.length}`);for(const x of lepiej.slice(0,NAJ))console.log(`${l(x.a.klatka)} → ${l(x.b.klatka)} ms · ${x.d.id}`)}
  const niema=D.filter(d=>!N.wyn.has(d.id));if(niema.length)console.log(`\nNie zmierzone (droga się nie powtórzyła): ${niema.length}: ${niema.slice(0,8).map(d=>d.id).join('; ')}`);
  if(arg('out',''))fs.writeFileSync(arg('out',''),JSON.stringify(W.map(v=>({wersja:v.tel.wersja,folder:v.folder,wyn:Object.fromEntries(v.wyn)}))));
  console.error(`${Math.round((Date.now()-t0)/1000)} s`);for(const v of W)await v.tel.stop();process.exit(zle?1:0)})().catch(e=>{console.error(e);process.exit(2)});
