// Zapis samych zmian (core/zapis.js, platform/store.js): nagły koniec w dowolnej chwili nie gubi niczego, co już zapisane. Dane zmyślone.
// Zmyślona osoba robi setki losowych zmian, a po każdej sprawdzamy, co wróciłoby po nagłym końcu. Do tego: dwie karty, cofnięty zegar, brak miejsca, wolna albo zepsuta IndexedDB, powrót do starszej wersji.
// node tests/dopiski.js [ziarno]
process.env.TZ='Europe/Warsaw';
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),rok=require('./rok-dane');
let zle=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)zle++};
const ROOT=path.join(__dirname,'..'),V=(fs.readFileSync(path.join(ROOT,'platform/store.js'),'utf8').match(/\?v=([\w.]+)/)||[])[1],url=(f,x='')=>pathToFileURL(path.join(ROOT,f)).href+'?v='+V+x;
let ziarno=+process.argv[2]||7;const los=n=>{ziarno=(ziarno*48271)%2147483647;return ziarno%n},kop=o=>JSON.parse(JSON.stringify(o)),chwila=(ms=0)=>new Promise(r=>setTimeout(r,ms)),az=async f=>{for(let i=0;i<400&&!f();i++)await chwila(5)};

/* Telefon na niby: localStorage i IndexedDB w pamięci. limit: ile znaków mieści localStorage; wolno: po ilu ms odpowiada baza; zepsuta: baza się nie otwiera */
function telefon(o={}){const t={LS:new Map,DB:new Map,limit:1e9,wolno:0,zepsuta:0,zapisow:0,znakow:0,...o};
  t.ls={getItem:k=>t.LS.has(k)?t.LS.get(k):null,removeItem:k=>void t.LS.delete(k),key:i=>[...t.LS.keys()][i]??null,get length(){return t.LS.size},
    setItem(k,v){v=String(v);let n=v.length;for(const[a,b]of t.LS)if(a!==k)n+=b.length;if(n>t.limit)throw Error('QuotaExceededError');t.LS.set(k,v);t.zapisow++;t.znakow+=v.length}};
  t.idb=zyw=>{let kol=Promise.resolve();t.spokoj=async()=>{let k;do{k=kol;await k;await chwila()}while(k!==kol)};const po=f=>{kol=kol.then(()=>chwila(t.wolno)).then(()=>{if(zyw.on)f()})}, // transakcje idą po kolei i każda wchodzi w całości albo wcale
    tr=(_,tryb)=>{const T={},L=[],do_=f=>{if(L.push(f)===1)po(()=>{if(t.zepsutyOdczyt&&tryb!=='readwrite'){T.error=Error('utracone połączenie');T.onerror&&T.onerror();return}for(const f of L)f();T.oncomplete&&T.oncomplete()})};
      T.objectStore=()=>({get(k){const g={};do_(()=>{g.result=t.DB.get(k)});return g},put(v,k){do_(()=>{t.DB.set(k,v);t.wBazie=(t.wBazie||0)+v.length})},clear(){do_(()=>{t.DB.clear()})}});return T};
    return{open(){const q={};t.otwarc=(t.otwarc||0)+1;po(()=>{if(t.zepsuta){q.error=Error('nie działa');q.onerror&&q.onerror();return}const d=q.result={transaction(...a){if(d.zamknieta)throw Error('połączenie zamknięte');return tr(...a)}};t.baza=d;q.onsuccess&&q.onsuccess()});return q}}};
  return t}
/* Uruchomiony Szlif: własne kopie modułów, więc własny stan S. Następny na tym samym telefonie to nagły koniec poprzedniego: od tej chwili niczego już nie zapisuje. obok: druga karta, poprzednia żyje dalej. */
let nr=0;const TEL=globalThis.__tel=[],teraz=t=>{globalThis.localStorage=t.ls};
async function szlif(t,{czeka=1,obok=0}={}){teraz(t);++nr;if(!obok)for(const z of t.zywe||[])z.on=0;const zyw={on:1};(t.zywe=t.zywe||[]).push(zyw); // moduły importują się nawzajem po adresie, dlatego każde uruchomienie ma ich kopię w osobnym folderze
  TEL[nr]={indexedDB:t.idb(zyw),localStorage:{getItem:k=>zyw.on?t.ls.getItem(k):null,setItem(k,v){if(zyw.on)t.ls.setItem(k,v)},removeItem(k){if(zyw.on)t.ls.removeItem(k)},key:i=>t.ls.key(i),get length(){return zyw.on?t.ls.length:0}}};
  const d=path.join(require('os').tmpdir(),'szlif-dopiski-'+process.pid,String(nr));for(const k of['core','platform'])fs.mkdirSync(path.join(d,k),{recursive:true});fs.writeFileSync(path.join(d,'package.json'),'{"type":"module"}');
  for(const f of fs.readdirSync(path.join(ROOT,'core')))if(/^(state|util|jezyk|kopia|zapis)\.js$/.test(f))fs.copyFileSync(path.join(ROOT,'core',f),path.join(d,'core',f));fs.writeFileSync(path.join(d,'platform/store.js'),`const{localStorage,indexedDB}=globalThis.__tel[${nr}];`+fs.readFileSync(path.join(ROOT,'platform/store.js'),'utf8'));
  const I=f=>import(pathToFileURL(path.join(d,f)).href+'?v='+V),St=await I('core/state.js'),P=await I('platform/store.js');let przejete=0;P.loadLocal();const g=P.startStore({adopted(){przejete++},warn(){t.ostrzegl=1}});if(czeka){await g;await t.spokoj()}
  return{get S(){return St.S},St,P,t,przejete:()=>przejete,koniec:async()=>{teraz(t);await P.flushNow();const z='"savedAt":'+St.S.savedAt;await az(()=>t.zepsuta||t.zepsutyOdczyt||!St.S.savedAt||(t.DB.get('state')||'').includes(z))}}} // zwykłe wyjście: całość dochodzi do obu miejsc
const bez=s=>{const o=kop(s);delete o.savedAt;for(const k of Object.keys(o.days||{}))if(!(o.days[k].items||[]).length&&Object.keys(o.days[k]).length<4&&!o.days[k].weight)delete o.days[k];return JSON.stringify(Object.keys(o).sort().map(k=>[k,k==='settings'||typeof o[k]!=='object'?o[k]:Object.keys(o[k]).sort().map(i=>[i,o[k][i]])]))};
const takie=(a,b)=>bez(a)===bez(b);

(async()=>{
const {roznice}=await import(url('core/zapis.js')),D=i=>{const d=new Date(Date.now()-i*864e5);return d.toLocaleDateString('sv')};
let id=0;const rzecz=()=>({id:'r'+(++id),meal:los(4),name:['Żurek','Banan','Ser „żółty”','Łosoś'][los(4)],g:50+los(300),kcal:los(600),p:los(40),f:los(30),c:los(60)});
/* losowa zmiana, taka jaką robi aplikacja */
const ruch=a=>{const S=a.S,P=a.P,w=Object.keys(S.workouts),n=los(12);
  if(n<4){const k=D(los(3));a.St.day(k,1).items.push(rzecz());P.put('days',k)}
  else if(n<6){const k=D(los(3)),d=S.days[k];if(d&&d.items.length){d.items.splice(los(d.items.length),1);P.put('days',k)}}
  else if(n<8){const i='w'+los(6);S.workouts[i]=S.workouts[i]||{id:i,name:'Góra',date:D(0),start:Date.now(),ex:[{name:'Ława',sets:[]}]};S.workouts[i].ex[0].sets.push({w:String(40+los(60)),r:String(5+los(8)),done:true});P.put('workouts',i)}
  else if(n===8&&w.length)P.del('workouts',w[los(w.length)]);
  else if(n===9){S.settings.rest=60+los(120);P.put(...[['settings'],['settings','main']][los(2)])}
  else if(n===10){S.lista={_:{id:'_',dni:los(9)},['x'+los(5)]:{id:'x',name:'Mąka',ok:los(2)}};P.put('lista')}
  else{S.foods['f'+los(5)]={id:'f',name:'Własny '+los(99),kcal:los(500)};S.nagAt=Date.now()+los(1e6);P.persist()}};

/* 1. losowe życie: po każdej zmianie nagły koniec oddaje wszystko */
{const t=telefon({wolno:1});let a=await szlif(t),n=0,zgubione='';
  for(let i=0;i<700&&!zgubione;i++){teraz(t);ruch(a);if(los(4)===0)ruch(a);await null;const ma=kop(a.S);
    const co=los(20);if(co===0){await a.koniec()}else if(co===1)await chwila(3);
    if(co<8){a=await szlif(t,{czeka:los(2)});n++;if(!takie(a.S,ma))zgubione=i+': '+roznice(ma,a.S).slice(0,4).join(', ')}}
  ok(!zgubione,`700 losowych zmian, ${n} razy nagły koniec tuż po zapisie: wszystko wraca `+zgubione);
  await a.koniec();ok(!t.LS.has('fit.z')&&takie(JSON.parse(t.LS.get('fit.v1')),a.S)&&takie(JSON.parse(t.DB.get('state')),a.S),'po zwykłym wyjściu całość leży w obu miejscach, a dopisków nie ma');
  const z=JSON.parse(t.LS.get('fit.v1')).savedAt;await a.koniec();ok(JSON.parse(t.LS.get('fit.v1')).savedAt===z,'wyjście bez zmian niczego nie zapisuje')}
/* 2. ile się zapisuje */
{const t=telefon();t.LS.set('fit.v1',JSON.stringify({...rok(Date.now()),savedAt:5}));const a=await szlif(t),k=D(0),caly=t.LS.get('fit.v1').length;await t.spokoj();t.zapisow=t.znakow=t.wBazie=0;const w=Object.keys(a.S.workouts).find(i=>((a.S.workouts[i].ex[0]||{}).sets||[]).length);
  a.S.workouts[w].ex[0].sets[0].done=true;a.P.put('workouts',w);await null;ok(t.zapisow===1&&t.znakow<4000&&t.LS.get('fit.v1').length===caly,`ptaszek przy roku wpisów zapisuje ${t.znakow} znaków zamiast ${caly}`);
  ok(JSON.parse(t.LS.get('fit.z')).workouts[w].ex[0].sets[0].done===true&&!/[^\x00-\x7f]/.test(t.LS.get('fit.z')),'i to od razu, samym ASCII');
  await t.spokoj();ok(t.DB.get('z')===t.LS.get('fit.z')&&t.wBazie===t.znakow,`te same dopiski idą zaraz do IndexedDB (${t.wBazie} znaków), bez całości`);
  a.St.day(k,1).items.push(rzecz());a.P.put('days',k);a.S.settings.rest=77;a.P.put('settings');await null;ok(t.zapisow===2,'trzy zmiany w jednym stuknięciu to jeden zapis')}
/* 3. koniec w połowie wyjścia: całość już jest, a dopiski jeszcze nie zniknęły */
{const t=telefon();let a=await szlif(t);ruch(a);await a.koniec();a.S.workouts.q={id:'q',start:1,date:D(0),ex:[]};a.P.put('workouts','q');const k=D(1);a.St.day(k,1).items.push(rzecz());a.P.put('days',k);await null;const z=t.LS.get('fit.z');await a.koniec();
  a.P.del('workouts','q');await null;await a.koniec();const ma=kop(a.S);t.LS.set('fit.z',z);a=await szlif(t);ok(!takie(a.S,ma)&&a.S.workouts.q,'stare dopiski z rzeczą, której już nie ma: wolą ją oddać niż zgubić');
  a.P.del('workouts','q');await null;await a.koniec();a=await szlif(t);ok(takie(a.S,ma),'a usunięta jeszcze raz już nie wraca')}
/* 4. starsza wersja po nagłym końcu nowej: widzi całość sprzed dopisków, zapisuje swoje, a nowa potem składa jedno z drugim */
{const t=telefon();let a=await szlif(t);const k=D(0),j=D(1);a.St.day(k,1).items.push(rzecz());a.P.put('days',k);await null;await a.koniec();
  a.St.day(j,1).items.push(rzecz());a.P.put('days',j);await null;const moje=a.S.days[j].items[0].id;await chwila(5); // nagły koniec
  const s=JSON.parse(t.LS.get('fit.v1'));s.workouts.stary={id:'stary',u:Date.now(),date:k,start:Date.now(),end:Date.now(),ex:[]};s.savedAt=Date.now()+5;t.LS.set('fit.v1',JSON.stringify(s)); // tak zapisuje 1.65.0 i wersja angielska
  a=await szlif(t);ok(a.S.workouts.stary&&a.S.days[j]&&a.S.days[j].items[0].id===moje&&a.S.days[k].items.length===1,'wpis nowej wersji i trening starej są oba')}
/* 5. dwie karty */
{const t=telefon();const a=await szlif(t);ruch(a);await a.koniec();const b=await szlif(t,{obok:1}),k=D(0),zobacz=x=>{teraz(t);x.P.flushNow()};
  a.St.day(k,1).items.push(rzecz());a.P.put('days',k);await null;zobacz(b);b.S.workouts.zb={id:'zb',start:2,date:k,ex:[]};b.P.put('workouts','zb');await null;zobacz(a);a.S.settings.rest=123;a.P.put('settings');await null;zobacz(b);await chwila(5);
  ok(takie(a.S,b.S)&&a.S.workouts.zb&&b.S.settings.rest===123,'dwie karty: każda widzi to, co wpisała druga');const c=await szlif(t,{obok:1});ok(takie(c.S,a.S),'i trzecia otwarta potem też')}
{const t=telefon();const a=await szlif(t);ruch(a);await a.koniec();const b=await szlif(t,{obok:1}),k=D(0),n=((a.S.days[k]||{}).items||[]).length;teraz(t);a.St.day(k,1).items.push(rzecz());a.P.put('days',k);b.S.workouts.zb={id:'zb',start:2,date:k,ex:[]};b.P.put('workouts','zb');await null;await null;
  const c=await szlif(t);ok(c.S.workouts.zb&&c.S.days[k].items.length===n+1,'dwie karty zapisują w tej samej chwili: po nagłym końcu są oba wpisy')}
/* 6. cofnięty zegar */
{const t=telefon();let a=await szlif(t);const k=D(0);a.St.day(k,1).items.push(rzecz());a.P.put('days',k);await null;await a.koniec();const N=Date.now;Date.now=()=>N()-2*864e5;
  a.S.days[k].items.push(rzecz());a.P.put('days',k);a.S.settings.rest=61;a.P.put('settings','main');await null;const ma=kop(a.S);a=await szlif(t);ok(takie(a.S,ma),'zegar cofnięty o dwa dni: wpis wraca po nagłym końcu');a.S.days[k].items.push(rzecz());a.P.put('days',k);await null;await a.koniec();const m2=kop(a.S);Date.now=N;a=await szlif(t);ok(takie(a.S,m2),'i po zwykłym wyjściu')}
/* 7. dziennik większy niż miejsce w localStorage */
{const M=rok(Date.now(),{dni:60,treningi:20}),dl=JSON.stringify(M).length,t=telefon({wolno:2,limit:dl*1.05|0});t.LS.set('fit.v1',JSON.stringify({...M,savedAt:5}));let a=await szlif(t);t.limit=dl*.5|0;const k=D(0),ile=()=>(a.S.days[k]||{items:[]}).items.length,n0=ile();
  a.St.day(k,1).items.push(rzecz());a.P.put('days',k);await null;let ma=kop(a.S);ok(!t.LS.has('fit.z')||t.LS.get('fit.v1').length>t.limit,'pełna pamięć: próba się zaczyna');await az(()=>t.LS.get('fit.brakm'));let b=await szlif(t);ok(takie(b.S,ma),'pełno: wpis nie ginie przy nagłym końcu');a=b;
  await a.koniec();ok(!t.LS.has('fit.v1')&&t.LS.get('fit.brakm')==='1'&&takie(JSON.parse(t.DB.get('state')),a.S),'po wyjściu całość jest w IndexedDB, stara zniknęła, znacznik stoi');
  a=await szlif(t);t.zapisow=t.znakow=0;a.S.days[k].items.push(rzecz());a.P.put('days',k);await null;ma=kop(a.S);ok(t.znakow<6000&&t.LS.has('fit.z'),'potem stuknięcie zapisuje od razu same dopiski ('+t.znakow+' znaków)');a=await szlif(t);ok(takie(a.S,ma)&&ile()===n0+2,'i wracają po nagłym końcu');
  {const x=await szlif(t,{czeka:0});t.wolno=30;const y=await szlif(t,{czeka:0});teraz(t);y.St.day(k,1).items.push(rzecz());y.P.put('days',k);await null;await chwila(150);ok(y.S.days[k].items.length===n0+3&&Object.keys(y.S.days).length>=60,'wpis, zanim IndexedDB odpowie, dochodzi do całego dziennika ('+y.S.days[k].items.length+')');a=y;t.wolno=2}
  t.limit=1e9;a.S.settings.rest=66;a.P.put('settings');await a.koniec();ok(t.LS.has('fit.v1')&&!t.LS.has('fit.brakm')&&Object.keys(JSON.parse(t.LS.get('fit.v1')).days).length>=60,'gdy miejsce wraca, całość wraca do localStorage')}
/* 7b. życie z dziennikiem, który mieści się już tylko w IndexedDB: nagły koniec oddaje to samo, co zwykle. Dopiski powtarza się na całości wpis po wpisie. Łączone z nią jak kopia z innego telefonu oddawały dawny cel, dawną listę zakupów i usunięte rzeczy. Całość po persist (tu zmienia nagAt) idzie prosto do bazy, więc na nią się czeka */
{const M=JSON.stringify({...rok(Date.now(),{dni:60,treningi:20}),savedAt:50}),t=telefon({wolno:1,limit:M.length*.7|0});t.DB.set('state',M);t.LS.set('fit.brakm','1');let a=await szlif(t),n=0,zgubione='';
  for(let i=0;i<300&&!zgubione;i++){teraz(t);ruch(a);if(los(4)===0)ruch(a);await null;const co=los(20),ma=kop(a.S);if(co===0)await a.koniec();else if(co===1)await chwila(6);
    if(co<8){await az(()=>{const s=t.DB.get('state');return s.includes('"savedAt":'+ma.savedAt)||JSON.parse(t.LS.get('fit.z')||'{}').savedAt===ma.savedAt&&(!ma.nagAt||s.includes('"nagAt":'+ma.nagAt))});a=await szlif(t);n++;if(!takie(a.S,ma))zgubione=i+': '+roznice(ma,a.S).slice(0,4).join(', ')}}
  ok(!zgubione&&!t.LS.has('fit.v1')&&n>50,`dziennik tylko w IndexedDB, 300 losowych zmian, ${n} razy nagły koniec: wszystko wraca `+zgubione)}
/* 7c. wpis zrobiony, zanim IndexedDB odpowie (dłużej niż 8 s), nie widział dziennika: dzień ma samo jabłko, więc dochodzi do dnia, a nie go przykrywa. Dzień, który był już w dopiskach z ostatniego razu, jest cały i taki ma zostać */
{const k=D(0),sn=[rzecz(),rzecz(),rzecz()],M=JSON.stringify({...rok(Date.now(),{dni:30,treningi:9}),savedAt:50}),nowy=()=>{const o=JSON.parse(M);o.days[k]={id:k,u:40,items:kop(sn)};const t=telefon({limit:M.length*.7|0});t.LS.set('fit.brakm','1');t.DB.set('state',JSON.stringify(o));return t},nz=x=>(x.S.days[k]||{items:[]}).items.map(i=>i.id).sort().join(),dni=x=>Object.keys(x.S.days).length;
  const wpis=async(t,f)=>{t.wolno=40;const a=await szlif(t,{czeka:0});teraz(t);f(a);await null;return a},jablko=a=>{const r=rzecz();a.St.day(k,1).items.push(r);a.P.put('days',k);return r.id},ile=JSON.parse(M).days[k]?30:31;
  {const t=nowy();let j;const a=await wpis(t,a=>{j=jablko(a)});await chwila(200);ok(nz(a)===[...sn.map(i=>i.id),j].sort().join()&&dni(a)>=ile,'jabłko, zanim baza odpowie: w dniu są trzy rzeczy ze śniadania i ono')}
  {const t=nowy();let j;await wpis(t,a=>{j=jablko(a)});t.wolno=0;const a=await szlif(t);ok(nz(a)===[...sn.map(i=>i.id),j].sort().join()&&dni(a)>=ile,'to samo, gdy telefon zabije Szlif, zanim baza odpowie')}
  {const t=nowy();let j,a=await szlif(t);a.S.days[k].items.splice(1,1);a.P.put('days',k);a.S.settings.rest=133;a.P.put('settings');await null;a=await wpis(t,a=>{j=jablko(a)});await chwila(200);const ma=[sn[0].id,sn[2].id,j].sort().join();ok(nz(a)===ma&&a.S.settings.rest===133,'rzecz usunięta ostatnim razem nie wraca, gdy do tego samego dnia dochodzi jabłko, a cel zostaje nowy');
    await a.koniec();a=await szlif(t);ok(nz(a)===ma&&a.S.settings.rest===133,'  i tak samo po następnym otwarciu')}
  {const t=nowy();await wpis(t,a=>{jablko(a);a.S.days[k].items.pop();a.P.del('days',k)});t.wolno=0;const a=await szlif(t);ok(nz(a)===sn.map(i=>i.id).sort().join(),'jabłko dodane i cofnięte, zanim baza odpowie, nie zabiera śniadania')}}
/* 8. znacznik stoi, a IndexedDB nie daje się przeczytać: dziennik nie może zostać przykryty */
for(const[n,zep]of[['nie otwiera się',{zepsuta:1}],['traci połączenie',{zepsutyOdczyt:1}]]){const M={...rok(Date.now(),{dni:30,treningi:9}),savedAt:50},t=telefon();t.LS.set('fit.brakm','1');t.DB.set('state',JSON.stringify(M));Object.assign(t,zep);let a=await szlif(t);const k=D(0);a.St.day(k,1).items.push(rzecz());a.P.put('days',k);a.P.persist();await null;const moja=a.S.days[k].items.at(-1).id;await a.koniec();
  ok(takie(JSON.parse(t.DB.get('state')),M)&&t.LS.has('fit.brakm')&&!t.LS.has('fit.v1'),`IndexedDB ${n}: dziennik w niej zostaje nietknięty`);t.zepsuta=t.zepsutyOdczyt=0;a=await szlif(t);ok(Object.keys(a.S.days).length>=30&&a.S.days[k].items.some(i=>i.id===moja)&&Object.keys(a.S.workouts).length===Object.keys(M.workouts).length,'  a gdy działa znowu, wpis dochodzi do całego dziennika')}
/* 9. localStorage zniknęło, IndexedDB została */
{const t=telefon({wolno:20});let a=await szlif(t);for(let i=0;i<30;i++)ruch(a);await a.koniec();await chwila(80);const ma=kop(a.S);t.LS.clear();a=await szlif(t,{czeka:0});a.St.day(D(9),1).items.push(rzecz());a.P.put('days',D(9));await null;await chwila(150);ok(Object.keys(ma.days).every(k=>takie({days:{[k]:ma.days[k]}},{days:{[k]:a.S.days[k]}}))&&a.S.days[D(9)].items.length===1,'wpis zrobiony, zanim wróciła kopia z IndexedDB, jej nie przykrywa')}
/* 10. pierwsze życie i „Usuń wszystkie dane” */
{const t=telefon();let a=await szlif(t);a.St.day(D(0),1).items.push(rzecz());a.P.put('days',D(0));await null;const ma=kop(a.S);ok(t.LS.has('fit.z'),'pierwszy wpis w życiu jest zapisany od razu');a=await szlif(t);ok(takie(a.S,ma),'i wraca po nagłym końcu');
  await a.P.wipeAll();a.St.setS(a.St.blank());ok(!t.LS.size&&!t.DB.size,'„Usuń wszystkie dane” czyści wszystko');await a.koniec();ok(!t.LS.size,'a wyjście zaraz potem nic nie przywraca');a.St.day(D(0),1).items.push(rzecz());a.P.put('days',D(0));await null;await a.koniec();a=await szlif(t);ok(a.S.days[D(0)].items.length===1&&Object.keys(a.S.days).length===1,'nowe wpisy po usunięciu zapisują się normalnie')}
/* 11. localStorage w ogóle nie przyjmuje zapisu */
{const t=telefon({limit:0,wolno:1});let a=await szlif(t);a.St.day(D(0),1).items.push(rzecz());a.P.put('days',D(0));await az(()=>t.DB.has('state'));const ma=kop(a.S);ok(t.DB.has('state')&&takie(JSON.parse(t.DB.get('state')),ma),'bez localStorage wpis idzie od razu do IndexedDB');const u=telefon({limit:0,zepsuta:1});a=await szlif(u);a.St.day(D(0),1).items.push(rzecz());a.P.put('days',D(0));await az(()=>u.ostrzegl);ok(u.ostrzegl===1,'a gdy nie ma ani jednego, ani drugiego, Szlif ostrzega')}
/* 12. jedno miejsce starsze od drugiego. Safari oddaje localStorage na dysk po pół sekundy, a IndexedDB od razu, więc po nagłym końcu localStorage bywa sprzed kilku stuknięć, a nawet sprzed wyjścia. Bywa i na odwrót. Wpis jest zawsze, a usunięte nie wraca */
for(const[co,m,pelno]of[['localStorage sprzed kilku stuknięć','LS'],['localStorage bez całości z wyjścia, ale z późniejszymi dopiskami','v1'],['IndexedDB sprzed kilku stuknięć','DB'],['dziennik tylko w IndexedDB, a localStorage sprzed kilku stuknięć','LS',1]]){
  const M=JSON.stringify({...rok(Date.now(),{dni:60,treningi:20}),savedAt:50}),t=telefon({wolno:1,...(pelno?{limit:M.length*.7|0}:{})}),kto=m==='DB'?'DB':'LS';if(pelno){t.DB.set('state',M);t.LS.set('fit.brakm','1')}
  let a=await szlif(t),n=0,zgubione='',H=[new Map(t[kto])];
  for(let i=0;i<400&&!zgubione;i++){teraz(t);ruch(a);if(los(4)===0)ruch(a);await null;if(los(10)===0)await a.koniec();else if(los(4)===0)await chwila(4);
    if(los(4)===0){const ma=kop(a.S),x=t.LS.get('fit.z');await t.spokoj();t[kto]=new Map(H[los(H.length)]);if(m==='v1'&&x)t.LS.set('fit.z',x);
      a=await szlif(t);n++;H=[];if(!takie(a.S,ma))zgubione=i+': '+roznice(ma,a.S).slice(0,4).join(', ')}
    H.push(new Map(t[kto]));if(H.length>5)H.shift()}
  ok(!zgubione&&n>60,`${co}, ${n} razy nagły koniec: wszystko wraca `+zgubione)}
/* 13. iPhone zrywa połączenie z IndexedDB, gdy Szlif leży w tle: łączy się od nowa i dalej zapisuje w obu miejscach */
{const t=telefon();let a=await szlif(t);ruch(a);await a.koniec();const n=t.otwarc;t.baza.zamknieta=1;a.St.day(D(0),1).items.push(rzecz());a.P.put('days',D(0));await null;t.baza.onclose();await t.spokoj();a.St.day(D(1),1).items.push(rzecz());a.P.put('days',D(1));await null;await t.spokoj();const ma=kop(a.S);
  t.LS.clear();a=await szlif(t);ok(t.otwarc===n+2&&takie(a.S,ma),'zerwane połączenie z IndexedDB: wpis sprzed i po są w obu miejscach')}
/* 14. localStorage nie zdążyło, a potem ktoś wpisał coś w starszej wersji, która dopisków nie zna */
{const t=telefon();let a=await szlif(t);a.S.settings.rest=91;a.P.put('settings');await null;await a.koniec();const ls=new Map(t.LS),j=D(1);a.St.day(j,1).items.push(rzecz());a.P.put('days',j);await null;await t.spokoj();const moje=a.S.days[j].items.at(-1).id;await chwila(5);
  t.LS=ls;const s=JSON.parse(t.LS.get('fit.v1'));s.workouts.stary={id:'stary',u:Date.now(),date:j,start:Date.now(),end:Date.now(),ex:[]};s.savedAt=Date.now()+5;t.LS.set('fit.v1',JSON.stringify(s));t.DB.set('state',JSON.stringify(s));
  a=await szlif(t);ok(a.S.workouts.stary&&(a.S.days[j]||{items:[]}).items.some(i=>i.id===moje),'wpis, który pamięta tylko IndexedDB, i trening ze starszej wersji są oba')}
/* 15. to samo, ale ktoś wpisał tam coś tego samego dnia: w dniu jest jedno i drugie, niezależnie od tego, które miejsce pamięta dopiski, i po następnym nagłym końcu też. Obie wersje mogą też być otwarte obok siebie */
{const j=D(0),stara=(t,w)=>{const s=JSON.parse(w);(s.days[j]=s.days[j]||{id:j,items:[]}).items.push({...rzecz(),id:'tam'});s.days[j].u=s.savedAt=Date.now()+5;w=JSON.stringify(s);t.LS.set('fit.v1',w);t.DB.set('state',w)},ma=a=>((a.S.days[j]||{}).items||[]).map(i=>i.id).sort().join(),
    start=async()=>{const t=telefon();let a=await szlif(t);a.St.day(j,1).items.push({...rzecz(),id:'przed'});a.P.put('days',j);await null;await a.koniec();const w=t.LS.get('fit.v1');a.St.day(j,1).items.push({...rzecz(),id:'moje'});a.S.days[j].weight=80;a.P.put('days',j);await null;await t.spokoj();return{t,a,w}};
  for(const[co,f]of[['dopiski są w obu miejscach',()=>{}],['dopiski pamięta tylko IndexedDB',t=>t.LS.delete('fit.z')],['dopiski pamięta tylko localStorage',t=>t.DB.delete('z')]]){const{t,w}=await start();f(t);stara(t,w);let a=await szlif(t);const raz=ma(a),waga=a.S.days[j].weight;a=await szlif(t);ok(raz==='moje,przed,tam'&&ma(a)===raz&&waga===80&&a.S.days[j].weight===80,`starsza wersja i wpis tego samego dnia, ${co}: nic nie zginęło (${raz})`)}
  const{t,a,w}=await start();stara(t,w);await a.koniec();const b=await szlif(t);ok(ma(a)==='moje,przed,tam'&&ma(b)===ma(a),'starsza wersja otwarta obok i wpis tego samego dnia: nic nie zginęło ('+ma(a)+')')}
fs.rmSync(path.join(require('os').tmpdir(),'szlif-dopiski-'+process.pid),{recursive:true,force:true});
console.log(zle?'FAILED '+zle:'ALL PASSED');process.exit(zle?1:0)})().catch(e=>{console.log('CRASH',e);process.exit(2)});
