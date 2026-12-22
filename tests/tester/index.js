// Tester Szlifu: wchodzi w rolę pięciu osób, klika po całej aplikacji i liczy błędy oraz niewygody.
//   npx http-server -p 8123 -c-1 -s     (w głównym folderze)
//   node tests/tester                   raport w tests/tester/wynik/raport.html, porównany z ostatni.json
//   node tests/tester --kroki=600 --ziarno=7   dłużej albo inną drogą;  --zapisz  zapamiętuje wynik jako punkt odniesienia;  --rowno=3  mniej naraz na słabszym komputerze;  --dwa  same podwójne stuknięcia (ok. minuty)
// Kod wyjścia 1, gdy jest błąd, którego nie było w ostatni.json. To samo ziarno daje prawie tę samą drogę klikania (czas reakcji strony może ją trochę zmienić).
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const fs=require('fs'),path=require('path'),osoby=require('./osoby'),strona=require('./strona'),zadania=require('./zadania'),raport=require('./raport'),dwaRazy=require('./dwa-razy'),iphone=require('./iphone');
const arg=(n,d)=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a?a.split('=')[1]:d};
const KROKI=+arg('kroki',450),ROWNO=+arg('rowno',5),ZIARNO=+arg('ziarno',1),TYLKO=arg('osoba',''),DWA=process.argv.includes('--dwa'),EKRAN=arg('ekran',''),URL0=arg('url','http://localhost:8123/'),OUT=process.env.OUT||path.join(__dirname,'wynik'),BAZA=path.join(__dirname,'ostatni.json');
// stały dzień: plan na dziś, promocje i historia są zawsze te same
const NOW=+new Date('2026-12-21T18:00:00'),D=n=>{const d=new Date(NOW);d.setDate(d.getDate()+n);return osoby.iso(d)};

// Każda reguła: rodzaj (blad, niewygoda, drobiazg) i nazwa do raportu
const REGULY={
  'wyjatek':['blad','Błąd w kodzie po stuknięciu'],'zly-tekst':['blad','NaN, undefined albo null na ekranie'],'zle-dane':['blad','Zepsute dane w zapisie'],'zgubione-dane':['blad','Po ponownym otwarciu dane są inne'],
  'cofnij':['blad','„Cofnij” nie przywraca stanu'],'edytor-planu':['blad','Układanie planu gubi ćwiczenia albo przestaje działać'],'wstrzykniety-html':['blad','Nazwa wpisana przez użytkownika działa jak kod'],'zadanie-nieudane':['blad','Codziennego zadania nie da się dokończyć'],
  'pusty-ekran':['blad','Aplikacja nie startuje, pusty ekran'],
  'wyjscie':['blad','Aplikacja znika z ekranu'],
  'przewija-sie-w-bok':['blad','Strona ucieka w bok'],
  'dwa-razy':['blad','Szybkie podwójne stuknięcie włącza coś, czego nikt nie wybrał'],'martwe':['niewygoda','Stuknięcie nic nie robi'],'zasloniete':['niewygoda','Przycisk zasłonięty przez coś innego'],'absurd':['niewygoda','Aplikacja przyjmuje absurdalną liczbę bez pytania'],'wolno':['niewygoda','Reakcja wolniejsza niż 0,4 s'],
  'za-duzo-stukniec':['niewygoda','Codzienna rzecz wymaga za dużo stuknięć'],'bardzo-maly-przycisk':['niewygoda','Bardzo małe pole dotyku (poniżej 36 px)'],'uciety-tekst':['niewygoda','Ucięty tekst'],'wychodzi-poza-ekran':['niewygoda','Tekst wychodzi poza ekran'],
  'slaby-kontrast':['niewygoda','Słabo widoczny tekst'],'ios-powieksza-ekran':['niewygoda','iPhone przybliży ekran przy pisaniu'],'przycisk-pod-krawedzia':['niewygoda','Główny przycisk schowany pod krawędzią'],'pod-dolnym-paskiem':['niewygoda','Przycisk pod dolnym paskiem'],'pod-klawiatura':['niewygoda','Klawiatura zasłania pole albo zapis'],
  'maly-przycisk':['drobiazg','Pole dotyku poniżej 44 px (zalecenie Apple)'],'drobny-tekst':['drobiazg','Tekst mniejszy niż 11,5 px'],'przycisk-bez-nazwy':['drobiazg','Przycisk bez nazwy dla czytnika ekranu'],'pole-bez-nazwy':['drobiazg','Pole bez nazwy dla czytnika ekranu'],
  'dlugie-przewijanie':['drobiazg','Bardzo długi ekran'],'sciana-tekstu':['drobiazg','Ściana tekstu'],
};
const TEKSTY=['jajko','skyr','Żółć','kurczak pieczony z ryżem i warzywami na parze w sosie własnym','<img src=x onerror="window.__xss=1">','🍕','  ','"\'&','a'],LICZBY=['82,5','8','0','','-5','99999','12.5','abc','1,2,3','100'];

const znalezione=new Map(),ekrany=new Map(),podsumowanie=[];let akcje=0;
async function zglos(p,o,regula,ekran,el,opis,kroki,n){
  const key=regula==='wyjatek'?regula+'|'+opis.slice(0,80):regula+'|'+el,z=znalezione.get(key);
  if(z){z.ile++;if(!z.ekrany.includes(ekran))z.ekrany.push(ekran);if(!z.osoby.includes(o.id))z.osoby.push(o.id);return}
  const x={key,regula,rodzaj:REGULY[regula][0],el,opis,ekrany:[ekran],osoby:[o.id],ile:1,kroki:kroki.slice(-8),zrzut:''};znalezione.set(key,x);
  try{await p.evaluate(n=>__T.ramka(n),n==null?-1:n);x.zrzut=(await p.screenshot({type:'jpeg',quality:60})).toString('base64');await p.evaluate(()=>__T.bezRamki())}catch(e){}
}
// pagehide każe aplikacji od razu dopisać to, co czeka na zapis (suwaki), jak przy schowaniu jej do tła
const czytaj=p=>p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return JSON.parse(localStorage['fit.v1']||'{}')});
// do porównań: bez znaczników czasu, pustych dni i wyłączonych ulubionych (nic nie znaczą dla użytkownika), z domyślnymi ustawieniami tam, gdzie zapis ich nie ma
const sens=s=>{const kopia=JSON.parse(JSON.stringify(s||{})),g=kopia.settings;kopia.settings={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,promo:g?1:0,...g};
  for(const[k,f]of Object.entries(kopia.favs||{}))if(f.off)delete kopia.favs[k];delete kopia.savedAt;delete kopia.nagAt;delete kopia.backupAt;for(const[k,d]of Object.entries(kopia.days||{}))if(!(d.items||[]).length&&d.weight==null)delete kopia.days[k];
  for(const[k,v]of Object.entries(kopia))if(v&&typeof v==='object'&&!Object.keys(v).length)delete kopia[k];
  const pos=v=>Array.isArray(v)?v.map(pos):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).filter(k=>k!=='u').sort().map(k=>[k,pos(v[k])])):v;return JSON.stringify(pos(kopia))};
// miejsca, w których dwa zapisy się różnią, z wartościami: „workouts.z.ex.0.sets.1.w: "80" → brak”
const roznica=(a,b)=>{const out=[],J=v=>v===undefined?'brak':JSON.stringify(v).slice(0,40),id=v=>!!v&&typeof v==='object';
  (function por(x,y,sc){if(out.length>2||JSON.stringify(x)===JSON.stringify(y))return;if(!id(x)||!id(y))return out.push(`${sc}: ${J(x)} → ${J(y)}`);for(const k of new Set([...Object.keys(x),...Object.keys(y)]))por(x[k],y[k],sc?sc+'.'+k:k)})(JSON.parse(a),JSON.parse(b),'');return out.join('; ')};

async function otworz(b,o){
  const ctx=await b.newContext({viewport:{width:o.ekran[0],height:o.ekran[1]},deviceScaleFactor:1.5,colorScheme:o.tryb,hasTouch:true,isMobile:true,serviceWorkers:'block',acceptDownloads:true,locale:'pl-PL'});
  await ctx.addInitScript(strona);if(o.iphone)await ctx.addInitScript(iphone,o.iphone);
  await ctx.addInitScript(({nowa,stan,t})=>{if(sessionStorage.__juz)return;sessionStorage.__juz=1;if(!nowa)localStorage.setItem('fit.zdr','1');if(stan)localStorage.setItem('fit.v1',JSON.stringify({...stan,savedAt:t}))},{nowa:!!o.nowa,stan:o.stan,t:NOW-6e4});
  // sieć: baza online oddaje jeden produkt, reszta świata nie odpowiada
  await ctx.route(u=>!u.href.startsWith(URL0)&&!/^(data|blob):/.test(u.protocol),r=>/openfoodfacts/.test(r.request().url())?r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},
    body:JSON.stringify({status:1,count:1,products:[{code:'5900001',product_name:'Skyr naturalny',brands:'Piątnica',nutriments:{'energy-kcal_100g':64,proteins_100g:12,fat_100g:0,carbohydrates_100g:4.1}}]})}):r.abort());
  await ctx.route(u=>u.pathname.endsWith('/promocje.json'),r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({updated:D(0),sources:[{store:'Lidl',url:'https://www.lidl.pl/'}],items:[
    {s:'Biedronka',n:'Jaja M, 30 szt.',cat:'nabiał',pr:14.99,u:'opak.',g:1500,off:20,from:D(-1),to:D(2),m:[143,12.5,9.7,.7],k:['jaj']},{s:'Lidl',n:'Filet z piersi kurczaka',cat:'mięso',pr:12.99,u:'kg',g:1000,off:47,from:D(0),to:D(3),cond:'z Lidl Plus',m:[110,23,1.5,0],k:['piers z kurcz']}]})}));
  const p=await ctx.newPage();p.bledy=[];p.on('pageerror',e=>p.bledy.push(e.message.split('\n')[0]));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|favicon|Failed to load resource/.test(m.text()))p.bledy.push(m.text().split('\n')[0])});
  p.on('dialog',d=>d.dismiss());ctx.on('page',x=>{if(x!==p)x.close().catch(()=>{})});
  await p.clock.install({time:NOW});await p.goto(URL0);await p.waitForFunction(()=>document.querySelector('#nav button'));await p.waitForTimeout(400);return p}

const NAZWY={g:'gramy',kcal:'kalorie',p:'białko',f:'tłuszcz',c:'węglowodany',rest:'przerwa',restM:'przerwa w dużych ćwiczeniach'};
function zleDane(s){const out=[],zla=v=>typeof v==='number'&&(!isFinite(v)||v<0);
  for(const[k,d]of Object.entries(s.days||{}))for(const i of d.items||[]){for(const f of['g','kcal','p','f','c']){if(i[f]===null||zla(i[f]))out.push(['zle-dane',`posiłek: ${NAZWY[f]} ${i[f]}`])}if(i.g>5000)out.push(['absurd',`posiłek: ${i.g} g jednego produktu`]);if(i.kcal>10000)out.push(['absurd',`posiłek: ${Math.round(i.kcal)} kcal w jednym produkcie`])}
  for(const w of Object.values(s.workouts||{})){if(w.end===null||w.start===null||w.end<w.start)out.push(['zle-dane','trening: zła godzina końca']);
    for(const e of w.ex||[])for(const x of e.sets||[])if(x.done){const kg=+String(x.w).replace(',','.'),r=+x.r;if(isNaN(kg)||isNaN(r)||kg<0)out.push(['zle-dane',`seria zapisana jako „${x.w}” × „${x.r}”`]);else if(kg>999)out.push(['absurd',`seria: ${kg} kg`]);else if(r>600)out.push(['absurd',`seria: ${r} powtórzeń`])}}
  for(const f of Object.values(s.foods||{}))for(const k of['kcal','p','f','c'])if(f[k]===null||zla(f[k]))out.push(['zle-dane',`własny produkt: ${NAZWY[k]} ${f[k]}`]);else if(f[k]>(k==='kcal'?950:100))out.push(['absurd',`własny produkt: ${NAZWY[k]} ${f[k]} na 100 g`]);
  for(const r of Object.values(s.routines||{}))for(const e of r.ex||[])if(+e.sets>30)out.push(['absurd',`plan: ${e.sets} serii jednego ćwiczenia`]);
  const g=s.settings||{};for(const k of['kcal','p','f','c','rest','restM'])if(g[k]===null||zla(g[k]))out.push(['zle-dane',`ustawienia: ${NAZWY[k]} ${g[k]}`]);if(g.kcal>10000)out.push(['absurd',`cel: ${g.kcal} kcal`]);if(g.rest>3600||g.restM>3600)out.push(['absurd','przerwa dłuższa niż godzina']);
  return out}

// Stuknięcia, po których nic nie musi się zmienić
const BEZ_ZMIAN=new Set(['today','upCheckNow','','setSel','pmul','upNow']);
const NIE_RUSZAJ=new Set(['wipe','upNow','upCheckNow']); // „Usuń wszystkie dane” i aktualizację sprawdzają osobne testy

const gotowe=async p=>{if(await p.evaluate(()=>{const a=document.activeElement;if(!a||a===document.body)return 0;a.blur();return 1}))await p.waitForTimeout(60)}; // „Gotowe” na klawiaturze
async function klikaj(b,o,nr){
  let z=ZIARNO*1e4+nr*97+1;const los=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},wyb=l=>l[Math.floor(los()*l.length)];
  const p=await otworz(b,o),lA={},lK={},kroki=[],zbadane=new Set();let wArk=0,ostEkran='';
  const poprz=new Set(zleDane(await czytaj(p)).map(x=>x.join('|')));
  for(let k=0;k<KROKI;k++){
    let ekran;try{ekran=await p.evaluate(()=>__T.ekran())}catch(e){await p.waitForLoadState();await p.waitForTimeout(500);if(!p.url().startsWith(URL0)||!await p.evaluate(()=>!!document.querySelector('#nav button'))){await zglos(p,o,'wyjscie',ostEkran,'strona','aplikacja znika, a na jej miejscu jest '+p.url().replace(URL0,''),kroki);await p.goto(URL0);await p.waitForTimeout(500)}console.log('przeładowanie strony po: '+kroki.slice(-3).join(' → '));ekran=await p.evaluate(()=>__T.ekran())}ekrany.set(ekran,(ekrany.get(ekran)||new Set()).add(o.id));
    if(!zbadane.has(ekran)){zbadane.add(ekran);await gotowe(p);await p.waitForTimeout(350);
      for(const u of await p.evaluate(()=>__T.niewygody()))await zglos(p,o,u.regula,ekran,u.el,(u.txt?`„${u.txt}”: `:'')+u.opis,kroki,u.n)}
    wArk=ekran===ostEkran&&ekran.startsWith('Arkusz')?wArk+1:0;ostEkran=ekran;
    let L=(await p.evaluate(()=>__T.lista())).filter(x=>!x.ext&&!NIE_RUSZAJ.has(x.a)&&x.type!=='file'&&!x.ro);
    if(wArk>14)L=L.filter(x=>x.a==='close');if(!L.length){await p.reload();await p.waitForTimeout(400);continue}
    const waga=x=>1/(1+(lA[x.a||x.id]||0))**1.4/(1+(lK[x.sig+x.txt]||0));let s=los()*L.reduce((a,x)=>a+waga(x),0);const c=L.find(x=>(s-=waga(x))<=0)||L[L.length-1];
    lA[c.a||c.id]=(lA[c.a||c.id]||0)+1;lK[c.sig+c.txt]=(lK[c.sig+c.txt]||0)+1;akcje++;
    let cel=await p.evaluate(i=>__T.cel(i),c.i);if(!cel)continue;if(cel.zaslania==='klawiatura'){await gotowe(p);cel=await p.evaluate(()=>__T.cel());if(!cel)continue;kroki.push('schowaj klawiaturę')}
    const przed=await p.evaluate(()=>[__T.odcisk(),__T.toast()]),stan0=sens(await czytaj(p)),opis=`${ekran}: ${c.sig}${c.txt?' „'+c.txt.slice(0,30)+'”':''}`;
    if(cel.zaslania){kroki.push(opis);await zglos(p,o,'zasloniete',ekran,c.sig,`„${c.txt}”: na wierzchu jest ${cel.zaslania}`,kroki);continue}
    if(c.tag==='SELECT'){const n=await p.evaluate(()=>__T.ruszona.options.length);await p.evaluate(j=>{const e=__T.ruszona;e.selectedIndex=j;e.dispatchEvent(new Event('change',{bubbles:true}))},Math.floor(los()*n));kroki.push(opis+' → inna opcja')}
    else if(c.tag==='INPUT'||c.tag==='TEXTAREA'){const v=wyb(/numeric|decimal/.test(c.mode)?LICZBY:TEKSTY);await p.touchscreen.tap(cel.x,cel.y);await p.waitForTimeout(40);
      if(await p.evaluate(()=>document.activeElement===__T.ruszona)){await p.evaluate(()=>__T.ruszona.select&&__T.ruszona.select());await p.keyboard.press('Delete');await p.keyboard.type(v);if(o.iphone){await p.waitForTimeout(120);for(const u of await p.evaluate(()=>__T.nadKlawiatura()))await zglos(p,o,'pod-klawiatura',ekran,u.el,u.opis,[...kroki,opis])}if(!o.iphone||los()<.5)await gotowe(p)}kroki.push(opis+` → wpisz „${v}”`)}
    else{await p.touchscreen.tap(cel.x,cel.y);kroki.push(opis)}
    await p.waitForTimeout(90);
    let po=await p.evaluate(()=>[__T.odcisk(),__T.toast()]);
    if(po[0]===przed[0]&&!c.on&&c.tag==='BUTTON'&&!BEZ_ZMIAN.has(c.a)){await p.waitForTimeout(500);po=await p.evaluate(()=>[__T.odcisk(),__T.toast()]);
      if(po[0]===przed[0]&&!p.bledy.length){const c2=await p.evaluate(()=>{const e=__T.ruszona;if(!e||!e.isConnected)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});if(c2){await p.touchscreen.tap(...c2);await p.waitForTimeout(400)}po=await p.evaluate(()=>[__T.odcisk(),__T.toast()])} // druga próba: człowiek też stuka jeszcze raz
      if(po[0]===przed[0]&&!p.bledy.length&&kroki[kroki.length-2]!==opis&&!await p.evaluate(()=>__T.naGranicy()))await zglos(p,o,'martwe',ekran,c.sig,`„${c.txt}”`,kroki)}
    for(const e of p.bledy.splice(0))await zglos(p,o,'wyjatek',ekran,c.sig,e,kroki);
    const teraz=await p.evaluate(()=>[__T.ekran(),__T.zlyTekst(),window.__xss,__T.wolne.splice(0),document.documentElement.scrollWidth-innerWidth]);
    for(const t of teraz[1])await zglos(p,o,'zly-tekst',teraz[0],t.el,t.txt,kroki);
    if(teraz[2]){await zglos(p,o,'wstrzykniety-html',teraz[0],c.sig,'kod z nazwy został wykonany',kroki);await p.evaluate(()=>{delete window.__xss})}
    if(teraz[3].some(x=>x>400))await zglos(p,o,'wolno',ekran,c.sig,`„${c.txt}”: ${Math.max(...teraz[3])} ms`,kroki);
    if(teraz[4]>1)await zglos(p,o,'przewija-sie-w-bok',teraz[0],'strona',`o ${teraz[4]} px`,kroki);
    const st=await czytaj(p);for(const[r,t]of zleDane(st)){const kk=r+'|'+t;if(!poprz.has(kk)){poprz.add(kk);await zglos(p,o,r,ekran,c.sig,t,kroki)}}
    // „Cofnij” ma wrócić dokładnie do stanu sprzed stuknięcia
    if(po[1].n>przed[1].n&&po[1].cofnij&&po[1].on&&sens(st)!==stan0&&los()<.5){await p.waitForTimeout(250);let r=await p.locator('#toast button').boundingBox();if(r&&await p.evaluate(([x,y])=>{const h=document.elementFromPoint(x,y);return!!h&&h.id==='klaw'},[r.x+r.width/2,r.y+r.height/2])){await zglos(p,o,'pod-klawiatura',ekran,'#toast','„Cofnij” jest pod klawiaturą',kroki);await gotowe(p);r=await p.locator('#toast button').boundingBox()}
      if(r){await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);await p.waitForTimeout(120);kroki.push('Cofnij');
      const wrocil=sens(await czytaj(p)),bez=x=>/^save(Food|Portion)$/.test(c.a)?x.replace(/"foods":\{.*?\},"routines"/,'"routines"'):x; // własny produkt i produkt z bazy online zostają na liście, cofa się tylko wpis
      const n=p.url().includes('/en/')?x=>{const s=JSON.parse(bez(x));for(const k of['bought','favs','foods','lista','par'])if(s[k])s[k]=Object.keys(s[k]).length;return JSON.stringify(s).replace(/"name":"(?:[^"\\]|\\.)*"/g,'')}:bez; // po zmianie języka nazwy i klucze z nazw tłumaczą się w zapisie przy pierwszej zmianie
      if(n(wrocil)!==n(stan0))await zglos(p,o,'cofnij',ekran,c.sig,`po „${po[1].txt.slice(0,50)}” różni się: ${roznica(stan0,wrocil)}`,kroki)}}
    if(k%30===29){const a=sens(await czytaj(p));await p.reload();await p.waitForFunction(()=>document.querySelector('#nav button'));await p.waitForTimeout(300);const c2=sens(await czytaj(p));kroki.push('zamknięcie i ponowne otwarcie');
      const stary=new Set(Object.entries(JSON.parse(a).workouts||{}).filter(([,w])=>!w.end&&w.start<NOW-4*36e5).map(([id])=>id)),bez=x=>{const s=JSON.parse(x);s.workouts=Object.fromEntries(Object.entries(s.workouts||{}).filter(([id])=>!stary.has(id)));return JSON.stringify(s)}; // trening bez ruchu od 4 godzin aplikacja sama kończy przy starcie
      if(bez(a)!==bez(c2))await zglos(p,o,'zgubione-dane',ekran,'start',`różni się: ${roznica(bez(a),bez(c2))}`,kroki)}
  }
  podsumowanie.push({id:o.id,opis:o.opis,ekran:o.ekran.join('×'),kroki:KROKI,ekranow:zbadane.size});await p.context().close();console.log(`${o.id}: ${KROKI} kroków, ${zbadane.size} ekranów`)}

async function naCzas(b,O){const wyn=[];
  for(const t of zadania(D,czytaj)){const o=O.find(x=>x.id===t.osoba),p=await otworz(b,o),m={stukniecia:0,znaki:0};
    m.tap=async s=>{const l=p.locator(s).first();await l.tap({timeout:4000,force:await l.evaluate(e=>!!e.nextElementSibling&&e.nextElementSibling.tagName==='HS-N'||e.tagName==='INPUT'&&!!e.parentNode.querySelector('.nbp'))});m.stukniecia++;await p.waitForTimeout(120)};m.pisz=async(s,v)=>{await m.tap(s);await p.locator(s).first().fill(v);m.znaki+=v.length;await p.waitForTimeout(1200)};
    let ok=false,e='';try{if(t.przygotuj){await t.przygotuj(p);await p.waitForTimeout(200)}await t.rob(m);await p.waitForTimeout(200);ok=await t.ok(p)}catch(x){e=x.message.split('\n')[0]}
    const razem=m.stukniecia+m.znaki;wyn.push({id:t.id,nazwa:t.nazwa,stukniecia:m.stukniecia,znaki:m.znaki,razem,limit:t.limit,ok});
    if(!ok)await zglos(p,o,'zadanie-nieudane','Zadanie',t.id,`${t.nazwa}${e?': '+e:''}`,[]);else if(razem>t.limit)await zglos(p,o,'za-duzo-stukniec','Zadanie',t.id,`${t.nazwa}: ${razem}, cel ${t.limit}`,[]);
    await p.context().close()}return wyn}

// Formularze z pomyłkami w liczbach (minus, litery, za dużo zer), zawsze te same, niezależnie od losowego klikania
async function formularze(b,O){const start=async p=>{await p.locator('[data-a=start][data-id=gora],[data-a=startT][data-id=gora]').first().tap()},wlasny=async p=>{await p.locator('[data-a=add]').first().tap();await p.locator('[data-a=newFood]').tap();await p.fill('#etn','Zupa');await p.locator('[data-a=wlMak]').tap()};
  const popraw=async p=>{await p.locator('[data-a=showW]').first().tap();await p.locator('[data-a=editW]').tap()},ust=s=>async p=>{await p.locator('[data-a=settings]').first().tap();await p.locator(`#sheet [data-s=${s}]`).tap()};
  const F=[['dieta',wlasny,'#ep',['-5','99999'],'etyAdd'],['trening',popraw,'[data-ew]',['abc','-5','99999'],'saveEW'],['trening',start,'input[data-f=w]',['-5','99999'],'tick'],['trening',start,'input[data-f=r]',['1,2,3','99999'],'tick'],
    ['dieta',ust('dieta'),'#sp',['-5'],'saveS'],['dieta',ust('dieta'),'#sk',['99999'],'saveS'],['dieta',ust('trening'),'#sr',['99999'],'saveS']];
  for(const[os,dojdz,pole,W,a]of F)for(const v of W){const o=O.find(x=>x.id===os),p=await otworz(b,o);
    try{const bylo=new Set(zleDane(await czytaj(p)).map(String));await dojdz(p);await p.waitForTimeout(200);await p.locator(pole).first().evaluate((e,v)=>{e.value=v;for(const t of['input','change'])e.dispatchEvent(new Event(t,{bubbles:true}))},v);
      const ekran=await p.evaluate(()=>__T.ekran());const l=p.locator(`[data-a=${a}]`).first();await l.tap({force:await l.evaluate(e=>!!e.nextElementSibling&&e.nextElementSibling.tagName==='HS-N')});await p.waitForTimeout(250);for(const x of zleDane(await czytaj(p)))if(!bylo.has(String(x)))await zglos(p,o,x[0],ekran,`[${a}]`,x[1],[`${ekran}: wpisz „${v}” i zapisz`])}
    catch(e){console.log(`formularz ${a} ${pole}: nie udało się sprawdzić (${e.message.split('\n')[0]})`)}await p.context().close()}}

// Nowy plan z listy: oba wybrane ćwiczenia mają się zapisać, a po usunięciu ostatniego klocka dalej da się dodawać (pierwsza wersja znaleziona 21 grudnia 2026 w 1.22.1)
async function edytorPlanu(b,O){const o=O.find(x=>x.id==='trening'),p=await otworz(b,o),st=async s=>{await p.locator(s).first().tap();await p.waitForTimeout(350)};if(await p.locator('[data-a=trPlus]').count())await st('[data-a=trPlus]');await st('[data-a=zpNew]');await st('#zpl [data-a=editR]');
  const bylo=Object.keys((await czytaj(p)).routines);await st('#xl [data-a=klPick]');await st('#xl [data-a=klPick]');await st('[data-a=klKon]');await st('#sheet .btns [data-a=close]');const r=async()=>Object.values((await czytaj(p)).routines).find(x=>!bylo.includes(x.id)),r0=await r();
  if(!r0||r0.ex.length!==2)await zglos(p,o,'edytor-planu','Arkusz: Nowy plan','zgubione ćwiczenie',`z dwóch wybranych ćwiczeń zapisało się ${r0?r0.ex.length:0}`,['Nowy plan, „Ułóż ręcznie”','Stuknij dwa ćwiczenia na liście','„Dalej”']);
  else{await st('.klk[data-i="0"] .plr');await st('[data-a=klDel]');await st('[data-a=klAdd]');await st('#xl [data-a=klPick]');const n=(await r()).ex.length;if(n!==2)await zglos(p,o,'edytor-planu','Trening','[klAdd]',`po usunięciu jednego i dodaniu innego ćwiczenia plan ma ich ${n} zamiast 2`,['Usuń ćwiczenie z planu','„Dodaj ćwiczenie”: stuknij pierwsze z listy'])}await p.context().close()}

// Uszkodzony zapis nie może zostawić pustego ekranu: człowiek traci wtedy dostęp do wszystkich wpisów
async function uszkodzone(b){const Z=[['urwany plik zapisu','{"days":{"2026-12-20":{"id":'],['dzień bez listy posiłków',{days:{[D(-1)]:{id:D(-1),weight:81}}}],['trening bez listy ćwiczeń',{workouts:{a:{id:'a',date:D(-1),start:NOW-864e5,end:NOW-8e7,name:'Góra'}}}],
    ['plan bez listy ćwiczeń',{routines:{a:{id:'a',name:'Góra',d:1}}}],['posiłek bez nazwy',{days:{[D(-1)]:{id:D(-1),items:[{id:'a',meal:0,g:100,kcal:100}]}}}]];
  for(const[nazwa,stan]of Z){const o={id:'zapis',ekran:[390,844],tryb:'light',stan:null},ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1.5,serviceWorkers:'block'});await ctx.addInitScript(strona);
    await ctx.addInitScript(s=>{localStorage['fit.zdr']='1';localStorage['fit.v1']=s},typeof stan==='string'?stan:JSON.stringify({...stan,savedAt:NOW-6e4}));const p=await ctx.newPage(),e=[];p.on('pageerror',x=>e.push(x.message.split('\n')[0]));await p.clock.install({time:NOW});await p.goto(URL0);await p.waitForTimeout(900);
    for(const t of['trening','postep','dieta']){if(await p.locator(`[data-t=${t}]`).count())await p.locator(`[data-t=${t}]`).click();await p.waitForTimeout(100)}
    if(e.length)await zglos(p,o,'pusty-ekran','Start: '+nazwa,'uszkodzony zapis','jeden niepełny wpis w kopii i nic się nie pokazuje. Aplikacja sama takich wpisów nie tworzy, ale kopia poprawiona ręcznie albo z innego programu może je mieć',['Otwórz aplikację z zapisem: '+nazwa+' ('+e[0]+')']);await ctx.close()}}

(async()=>{
  const O=osoby(NOW),exe=[process.env.CHROME,'/usr/bin/google-chrome'].find(x=>x&&fs.existsSync(x)),b=await chromium.launch({...(exe?{executablePath:exe}:{}),args:['--no-sandbox']}),t0=Date.now();
  fs.mkdirSync(OUT,{recursive:true});
  const wersja=((await(await fetch(URL0+'ui/app.js')).text()).match(/VER='([^']+)'/)||[])[1];
  // wszystko naraz, bo tester głównie czeka
  let czasy=[],dwa={},trwa=0;const kolejka=DWA?[]:O.map((o,i)=>[o,i]).filter(([o])=>!TYLKO||o.id===TYLKO).map(x=>()=>klikaj(b,...x));if(!TYLKO&&!DWA)kolejka.push(async()=>{czasy=await naCzas(b,O);await edytorPlanu(b,O)},async()=>{await formularze(b,O);await uszkodzone(b)});
  if(!TYLKO)dwa=dwaRazy(b,O,NOW,{otworz,czytaj,sens,roznica,zglos,kolejka,tylko:EKRAN});
  await Promise.all(Array.from({length:ROWNO},async()=>{for(;;){const f=kolejka.shift();if(f){trwa++;await f();trwa--}else if(trwa)await new Promise(r=>setTimeout(r,50));else return}})); // zadanie w toku może jeszcze dołożyć następne
  await b.close();if(!TYLKO)console.log(`ekran po ekranie: ${dwa.ekrany} ekranów, ${dwa.przyciski} przycisków po dwa stuknięcia, ${Math.round((Date.now()-t0)/1000)} s`);
  if(DWA){const l=[...znalezione.values()];for(const z of l)console.log(`${z.rodzaj} · ${REGULY[z.regula][1]} · ${z.el} · ${z.opis} · ${z.ekrany.slice(0,3).join('; ')}`);process.exit(l.some(z=>z.rodzaj==='blad')?1:0)}
  for(const[k,z]of znalezione)if(z.regula==='wolno'&&z.ile<3)znalezione.delete(k); // jedno zacięcie to zwykle komputer testowy, nie aplikacja
  const R=['blad','niewygoda','drobiazg'],lista=[...znalezione.values()].sort((a,b)=>R.indexOf(a.rodzaj)-R.indexOf(b.rodzaj)||a.regula.localeCompare(b.regula)||b.ile-a.ile);
  const baza=fs.existsSync(BAZA)?JSON.parse(fs.readFileSync(BAZA,'utf8')):null,stare=new Set(baza?baza.klucze:[]);lista.forEach(z=>z.nowe=!!baza&&!stare.has(z.key));
  const zniklo=baza?baza.klucze.filter(k=>!znalezione.has(k)):[],ile=r=>lista.filter(z=>z.rodzaj===r).length;
  const w={wersja,ziarno:ZIARNO,akcje,ekranow:ekrany.size,sekundy:Math.round((Date.now()-t0)/1000),liczby:{blad:ile('blad'),niewygoda:ile('niewygoda'),drobiazg:ile('drobiazg')},baza:baza&&{wersja:baza.wersja,liczby:baza.liczby},zniklo,osoby:podsumowanie,czasy,ekrany:[...ekrany.keys()].sort(),lista};
  fs.writeFileSync(path.join(OUT,'wynik.json'),JSON.stringify({...w,lista:lista.map(({zrzut,...z})=>z)},null,1));fs.writeFileSync(path.join(OUT,'raport.html'),raport(w,REGULY));
  if(process.argv.includes('--zapisz'))fs.writeFileSync(BAZA,JSON.stringify({wersja,liczby:w.liczby,czasy:Object.fromEntries(czasy.map(c=>[c.id,c.razem])),klucze:lista.map(z=>z.key).sort()},null,1)+'\n');
  for(const z of lista)console.log(`${z.nowe?'NOWE ':''}${z.rodzaj} · ${REGULY[z.regula][1]} · ${z.el} · ${z.opis} · ${z.ekrany.slice(0,3).join('; ')} (${z.ile}×)`);
  console.log(`\nSzlif ${wersja}: błędy ${w.liczby.blad}, niewygody ${w.liczby.niewygoda}, drobiazgi ${w.liczby.drobiazg}. ${akcje} stuknięć, ${ekrany.size} ekranów, ${w.sekundy} s.`+(baza?` Nowe od ${baza.wersja}: ${lista.filter(z=>z.nowe).length}, zniknęło: ${zniklo.length}.`:''));
  process.exit(lista.some(z=>z.rodzaj==='blad'&&(z.nowe||!baza))?1:0);
})().catch(e=>{console.error(e);process.exit(2)});
