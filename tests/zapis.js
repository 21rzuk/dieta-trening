// Test zapisu danych (platform/store.js) w wersji natywnej, z udawaną wtyczką Filesystem Capacitora.
// Część 1 w Node: plik stan.json, stan.prev.json, przerwany zapis, bezpiecznik przy dużo mniejszym stanie, kopie dzienne, wczytanie po wyczyszczeniu localStorage, „Usuń wszystkie dane”.
// Część 2 w przeglądarce: aplikacja z udawaną wtyczką zapisuje wpis do pliku i odzyskuje go, gdy iOS wyczyści localStorage i IndexedDB.
// 1) w głównym folderze: npx http-server -p 8123 -c-1   2) node tests/zapis.js
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
const ROOT=path.join(__dirname,'..'),V=(fs.readFileSync(path.join(ROOT,'platform','store.js'),'utf8').match(/\?v=([\w.]+)/)||[])[1];

// localStorage w pamięci (Node go nie ma)
const LS=new Map;globalThis.localStorage={getItem:k=>LS.has(k)?LS.get(k):null,setItem:(k,v)=>void LS.set(k,String(v)),removeItem:k=>void LS.delete(k),key:i=>[...LS.keys()][i]??null,get length(){return LS.size}};
// udawana wtyczka: pliki w Mapie 'KATALOG/ścieżka'; rename i copy nie nadpisują istniejącego celu (najostrożniejsze założenie)
const F=new Map,DIRS=new Set(['LIBRARY','DOCUMENTS']),key=(d,p)=>d+'/'+p,dirOf=x=>x.slice(0,x.lastIndexOf('/')),no=m=>Promise.reject(new Error(m));
const FS={
  writeFile({path,data,directory}){const k=key(directory,path);if(!DIRS.has(dirOf(k)))return no('Parent folder does not exist');F.set(k,data);return Promise.resolve({uri:k})},
  readFile({path,directory}){const k=key(directory,path);return F.has(k)?Promise.resolve({data:F.get(k)}):no('File does not exist')},
  deleteFile({path,directory}){const k=key(directory,path);if(!F.has(k))return no('File does not exist');F.delete(k);return Promise.resolve()},
  rename({from,to,directory,toDirectory}){const a=key(directory,from),b=key(toDirectory||directory,to);if(!F.has(a))return no('File does not exist');if(F.has(b))return no('Destination exists');F.set(b,F.get(a));F.delete(a);return Promise.resolve()},
  copy({from,to,directory,toDirectory}){const a=key(directory,from),b=key(toDirectory||directory,to);if(!F.has(a))return no('File does not exist');if(F.has(b))return no('Destination exists');F.set(b,F.get(a));return Promise.resolve({uri:b})},
  mkdir({path,directory}){const k=key(directory,path);if(DIRS.has(k))return no('Directory exists');DIRS.add(k);return Promise.resolve()},
  rmdir({path,directory}){const k=key(directory,path);if(!DIRS.has(k))return no('Directory does not exist');for(const f of[...F.keys()])if(f.startsWith(k+'/'))F.delete(f);DIRS.delete(k);return Promise.resolve()},
  readdir({path,directory}){const k=key(directory,path);if(!DIRS.has(k))return no('Directory does not exist');return Promise.resolve({files:[...F.keys()].filter(f=>dirOf(f)===k).map(f=>({name:f.slice(k.length+1),type:'file'}))})},
};
globalThis.Capacitor={isNativePlatform:()=>true,Plugins:{Filesystem:FS}};

(async()=>{
const imp=(f,x='')=>import(pathToFileURL(path.join(ROOT,f)).href+'?v='+V+x);
const St=await imp('core/state.js'),U=await imp('core/util.js'),day=U.today(),lib=p=>F.get('LIBRARY/'+p),KOP='DOCUMENTS/Kopie/szlif-'+day+'.json';
const empty=()=>({settings:{},days:{},foods:{},routines:{},workouts:{},favs:{},savedAt:0});
const item=(id,name)=>({id,meal:0,name,g:100,kcal:100,p:5,f:3,c:12});
const P1=await imp('platform/store.js');P1.loadLocal();await P1.startStore({});
ok(!lib('stan.json'),'pusty start: pliku jeszcze nie ma');

// 1. pierwszy wpis: localStorage od razu, plik po chwili, kopia dzienna
St.S.days[day]={id:day,items:[item('a','Banan')]};P1.persist();
ok((LS.get('fit.v1')||'').includes('Banan')&&!lib('stan.json'),'localStorage od razu, plik dopiero po odczekaniu');
await P1.flushNow();
ok((lib('stan.json')||'').includes('Banan')&&!lib('stan.tmp.json'),'stan.json po zapisie, bez stan.tmp.json');
ok(F.has(KOP)&&LS.get('fit.copy')===day,'kopia dzienna w Documents/Kopie ('+KOP.split('/').pop()+')');

// 2. drugi zapis: poprzedni zostaje jako stan.prev.json
const t1=JSON.parse(lib('stan.json')).savedAt;await new Promise(r=>setTimeout(r,5));
St.S.days[day].items.push(item('b','Skyr'));P1.persist();await P1.flushNow();
ok(JSON.parse(lib('stan.prev.json')).savedAt===t1&&lib('stan.json').includes('Skyr'),'drugi zapis: stan.prev.json to poprzedni stan, stan.json nowy');

// 3. bezpiecznik: dużo mniejszy stan po dużym zostawia stary jako stan.duzy.json
for(let i=0;i<400;i++)St.S.days[day].items.push({...item('x'+i,'Produkt '+i),meal:1});P1.persist();await P1.flushNow();
const big=lib('stan.json').length;St.S.days[day].items=St.S.days[day].items.slice(0,2);P1.persist();await P1.flushNow();
ok(big>20000&&(lib('stan.duzy.json')||'').length===big&&lib('stan.json').length<big/2,'dużo mniejszy stan: poprzedni ('+big+' B) zostaje jako stan.duzy.json');

// 4. kopie dzienne: zostaje 14 najnowszych
for(let i=1;i<=20;i++)F.set('DOCUMENTS/Kopie/szlif-2026-01-'+String(i).padStart(2,'0')+'.json','{}');
LS.set('fit.copy','2000-01-01');const P2=await imp('platform/store.js','&t=2');P2.loadLocal();await P2.startStore({});
St.S.days[day].items.push(item('c','Kefir'));P2.persist();await P2.flushNow();
const kop=[...F.keys()].filter(k=>k.startsWith('DOCUMENTS/Kopie/'));
ok(kop.length===14&&kop.includes(KOP)&&!kop.some(k=>k.endsWith('2026-01-01.json')),'kopie dzienne: zostaje 14 najnowszych ('+kop.length+')');

// 5. iOS wyczyścił localStorage (i IndexedDB): przy starcie stan wraca z pliku i trafia z powrotem do localStorage
const saved=JSON.parse(lib('stan.json'));LS.clear();St.setS(empty());let adopted=0;
const P3=await imp('platform/store.js','&t=3');P3.loadLocal();await P3.startStore({adopted(){adopted++}});
ok(St.S.savedAt===saved.savedAt&&JSON.stringify(St.S.days)===JSON.stringify(saved.days)&&(LS.get('fit.v1')||'').includes('Kefir')&&adopted===1,'po wyczyszczeniu localStorage stan wczytany z pliku');

await P3.flushNow(); // zapis po starcie kończy się, zanim test podmieni pliki
// 6. przerwany zapis: stan.json zniknął przy zmianie nazw, najnowszy stan jest w stan.tmp.json
const newer={...saved,savedAt:saved.savedAt+1000,days:{...saved.days,'2026-12-01':{id:'2026-12-01',items:[item('d','Jabłko')]}}};
F.delete('LIBRARY/stan.json');F.set('LIBRARY/stan.tmp.json',JSON.stringify(newer));LS.clear();St.setS(empty());
const P4=await imp('platform/store.js','&t=4');P4.loadLocal();await P4.startStore({});await P4.flushNow();
ok(St.S.savedAt===newer.savedAt&&!!St.S.days['2026-12-01'],'przerwany zapis: wygrywa najnowszy stan ze stan.tmp.json');
ok((lib('stan.json')||'').includes('Jabłko')&&!lib('stan.tmp.json'),'po starcie stan.json odtworzony z tego stanu');

// 7. „Usuń wszystkie dane”: znikają pliki stanu, kopie i klucze fit.*, a nowy wpis potem zapisuje się normalnie
await P4.wipeAll();
ok(![...F.keys()].some(k=>k.startsWith('LIBRARY/stan'))&&!DIRS.has('DOCUMENTS/Kopie')&&!LS.size,'Usuń wszystkie dane: bez plików stanu, kopii i kluczy fit.*');
St.setS({...empty(),days:{[day]:{id:day,items:[item('e','Ryż')]}}});P4.persist();await P4.flushNow();
ok((lib('stan.json')||'').includes('Ryż')&&F.has(KOP),'po usunięciu nowe wpisy znowu trafiają do pliku i kopii dziennej');

// 8. przeglądarka bez Capacitora: tylko localStorage (i IndexedDB), żadnych plików
delete globalThis.Capacitor;const n0=F.size,P5=await imp('platform/store.js','&t=5');P5.loadLocal();await P5.startStore({});
St.S.days[day].items.push(item('f','Mleko'));P5.persist();await P5.flushNow();
ok(F.size===n0&&(LS.get('fit.v1')||'').includes('Mleko'),'bez Capacitora zapis jak w przeglądarce, bez plików');

// część 2: aplikacja w przeglądarce z udawaną wtyczką (pliki w sessionStorage, które przetrwa przeładowanie)
let chromium;try{({chromium}=require('playwright'))}catch(e){({chromium}=require('/opt/node22/lib/node_modules/playwright'))}
const{posilek}=require('./stuk'); // przed „+” wybiera posiłek na pulpicie
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
await ctx.route(u=>/openfoodfacts\.org/.test(u.hostname),r=>r.fulfill({status:404,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"status":0}'}));
await ctx.addInitScript(()=>{localStorage.setItem('fit.zdr','1');
  const load=()=>JSON.parse(sessionStorage.getItem('mockfs')||'{"F":{},"D":["LIBRARY","DOCUMENTS"]}'),save=s=>sessionStorage.setItem('mockfs',JSON.stringify(s));
  const k=(d,p)=>d+'/'+p,dirOf=x=>x.slice(0,x.lastIndexOf('/'));
  const op=f=>o=>{const s=load();try{const r=f(s,o);save(s);return Promise.resolve(r||{})}catch(e){return Promise.reject(e)}};
  const FS={writeFile:op((s,{path,data,directory})=>{const x=k(directory,path);if(!s.D.includes(dirOf(x)))throw new Error('no dir');s.F[x]=data}),
    readFile:op((s,{path,directory})=>{const x=k(directory,path);if(!(x in s.F))throw new Error('no file');return{data:s.F[x]}}),
    deleteFile:op((s,{path,directory})=>{const x=k(directory,path);if(!(x in s.F))throw new Error('no file');delete s.F[x]}),
    rename:op((s,{from,to,directory,toDirectory})=>{const a=k(directory,from),c=k(toDirectory||directory,to);if(!(a in s.F))throw new Error('no file');if(c in s.F)throw new Error('exists');s.F[c]=s.F[a];delete s.F[a]}),
    copy:op((s,{from,to,directory,toDirectory})=>{const a=k(directory,from),c=k(toDirectory||directory,to);if(!(a in s.F))throw new Error('no file');if(c in s.F)throw new Error('exists');s.F[c]=s.F[a]}),
    mkdir:op((s,{path,directory})=>{const x=k(directory,path);if(s.D.includes(x))throw new Error('exists');s.D.push(x)}),
    rmdir:op((s,{path,directory})=>{const x=k(directory,path);for(const f of Object.keys(s.F))if(f.startsWith(x+'/'))delete s.F[f];s.D=s.D.filter(d=>d!==x)}),
    readdir:op((s,{path,directory})=>{const x=k(directory,path);return{files:Object.keys(s.F).filter(f=>dirOf(f)===x).map(f=>({name:f.slice(x.length+1),type:'file'}))}})};
  window.Capacitor={isNativePlatform:()=>true,Plugins:{Filesystem:FS}};
});
const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/favicon|ERR_FAILED|status of 404/.test(m.text()))errs.push('CONSOLE '+m.text())});
await p.goto('http://localhost:8123/');await p.waitForTimeout(600);
await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').click();await p.fill('#q','banan');await p.waitForFunction(()=>document.querySelectorAll('#fl [data-a=pick]').length>=1,null,{timeout:15000});
await p.locator('#fl [data-a=pick]').first().click();await p.waitForSelector('#g');await p.locator('[data-a=savePortion]').click();await p.locator('#sheet [data-a=close]').click();await p.waitForTimeout(800);
const mf=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('mockfs')||'{"F":{}}').F);
ok((mf['LIBRARY/stan.json']||'').includes('Banan')&&Object.keys(mf).some(x=>x.startsWith('DOCUMENTS/Kopie/szlif-')),'aplikacja: wpis w pliku stan.json i kopia dzienna');
await p.evaluate(async()=>{localStorage.removeItem('fit.v1');const d=await new Promise((res,rej)=>{const q=indexedDB.open('fit',1);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});
  await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').clear();t.oncomplete=res});d.close()});
await p.reload();await p.waitForTimeout(800);
ok(await p.locator('[data-a=editItem]',{hasText:'Banan'}).count()===1,'aplikacja: po wyczyszczeniu localStorage i IndexedDB wpis wraca z pliku od pierwszego ekranu');
ok((await p.evaluate(()=>localStorage.getItem('fit.v1')||'')).includes('Banan'),'aplikacja: stan z pliku wraca też do localStorage');
// aplikacja natywna nie ma makro ze zdjęcia (polityka prywatności, punkt 4), nawet gdyby w fit.ai był klucz (atrapa, tylko localhost)
await p.evaluate(()=>localStorage.setItem('fit.ai',JSON.stringify({key:'sk-ant-atrapa-tylko-test'})));
await posilek(p,0);await p.locator('[data-a=add][data-m="0"]').click();await p.waitForTimeout(200);
ok(await p.locator('#sheet [data-a=skan]').count()===1&&await p.locator('#sheet [data-a=ai]').count()===0,'aplikacja: w Dodaj jest skaner, bez „Zdjęcie lub opis”');
await p.locator('#sheet [data-a=close]').click();await p.waitForTimeout(150);
await p.locator('[data-a=settings]').first().click();await p.waitForTimeout(150);await p.locator('[data-a=settings][data-s=dieta]').click();await p.waitForTimeout(150);
{const t=await p.locator('#sheet').textContent();ok(t.includes('Promocje z gazetek')&&!t.includes('Makro ze zdjęcia')&&await p.locator('#aik,[data-a=aiOn]').count()===0,'aplikacja: w Ustawieniach (Dieta) bez makro ze zdjęcia')}
await p.locator('#sheet .top [data-a=settings]').click();await p.waitForTimeout(150);await p.locator('[data-a=settings][data-s=info]').click();await p.waitForTimeout(150);await p.locator('[data-a=settings][data-s=zaaw]').click();await p.waitForTimeout(150);
ok(await p.locator('#sheet [data-s=uwagi]').count()===1&&await p.locator('[data-a=aiOn]').count()===0,'aplikacja: „Dla zaawansowanych” też bez makro ze zdjęcia');await p.locator('#sheet .top [data-a=settings]').click();await p.waitForTimeout(150);
await p.locator('#sheet .top [data-a=settings]').click();await p.waitForTimeout(150);await p.locator('[data-a=settings][data-s=dane]').click();await p.waitForTimeout(150);
await p.locator('[data-a=wipeAsk]').click();await p.waitForTimeout(150);
{const t=await p.locator('#sheet').textContent();ok(t.includes('kopie dzienne z folderu Kopie')&&!t.includes('klucz API'),'aplikacja: „Usuń wszystkie dane” mówi o kopiach dziennych')}
await p.locator('#sheet [data-a=close]').click();await p.waitForTimeout(150);
ok(errs.length===0,'bez błędów w konsoli'+(errs.length?': '+errs.join(' | '):''));
await b.close();
console.log(fails?`\n${fails} FAIL`:'\nALL PASSED');process.exit(fails?1:0);
})().catch(e=>{console.error('CRASH',e);process.exit(2)});
