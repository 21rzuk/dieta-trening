// Telefon zabija Szlif bez uprzedzenia, gdy brakuje mu pamięci, także w połowie zapisu. --urwany idzie z każdą częścią testera (zadania, losowo, miesiac…):
// po każdym stuknięciu odtwarza pamięć telefonu z każdej chwili, w której coś do niej szło, otwiera na niej Szlif w drugim telefonie (bliźniak) i porównuje wpisy.
// Zasady: po stuknięciu wpis jest w pamięci, zanim przeglądarka zrobi cokolwiek innego; w połowie zapisu jest stan sprzed stuknięcia albo po nim, nigdy mieszanka; samo otwarcie też można przerwać;
// kto na chwilę otworzy starszą wersję albo angielską i coś w niej wpisze, po powrocie ma jedno i drugie. --pelna=400: w pamięci telefonu mieści się już tylko 400 znaków więcej.
// każda zmiana idzie też do IndexedDB i od tej chwili wraca, choćby localStorage nie zdążył na dysk.
// Nie zna sposobu zapisu: widzi tylko, co i kiedy idzie do localStorage i IndexedDB, a prawdą jest żywe S.
const crypto=require('crypto'),{sens,roznica}=require('./dane');
// Klucze, w których nie ma wpisów: gdy zmieniają się tylko one, nie trzeba otwierać bliźniaka. Nowego klucza tu nie ma, więc jest sprawdzany
const OBOK=/^fit\.(ai|bas|copy|kb|kes|kesDzw|kolo|lang|mow|nis|nowe|ocr|oko|osob|pas|piec|piecI|pod|popr|promo|rest|restLen|sedz|skan|stoper|szkic|upd|uwagi|ver|verpl|wagZ|zacz|zdr|zpr)$/;
const OPOZNIENIE=500; // ms: Safari oddaje localStorage na dysk co pół sekundy, więc po nagłym końcu bywa starszy niż IndexedDB

// w stronie: dziennik wszystkiego, co szło do pamięci. Po każdym zadaniu przeglądarki, w którym coś zapisano albo zmieniono S, stoi „znak” ze stanem S z tej chwili
const strona=pelna=>{const P=Storage.prototype,mc=new MessageChannel(),D=window.__D={L:[],S:null,co:'',ls0:{...localStorage},swieza:!!window.__swieza},zajete=()=>Object.keys(localStorage).reduce((a,k)=>a+k.length+localStorage[k].length,0);let czeka=0,bylo='';
  if(pelna&&!sessionStorage.__limit)sessionStorage.__limit=zajete()+pelna; // tyle znaków mieści się w tym telefonie
  const stan=()=>D.S?JSON.stringify(D.S()):'',znak=()=>{if(!czeka){czeka=1;mc.port2.postMessage(0)}},wpis=x=>{D.L.push({...x,t:performance.now(),s:stan(),co:D.co});znak()};
  D.znak=mc.port1.onmessage=()=>{czeka=0;const s=stan(),o=D.L[D.L.length-1];if(s!==bylo||o&&o.typ!=='znak')D.L.push({typ:'znak',t:performance.now(),s:bylo=s,co:D.co})};
  for(const k of['setItem','removeItem','clear']){const f=P[k];P[k]=function(...a){if(pelna&&k==='setItem'&&this===localStorage&&zajete()-(this.getItem(a[0])||'').length+String(a[1]).length>+sessionStorage.__limit){wpis({typ:'nie',k,a:[a[0]]});throw new DOMException('pamięć pełna','QuotaExceededError')}const w=f.apply(this,a);if(this===localStorage)wpis({typ:'ls',k,a:a.map(String)});return w}}
  const T=new WeakMap();for(const k of['put','add','delete','clear']){const f=IDBObjectStore.prototype[k];IDBObjectStore.prototype[k]=function(...a){const w=f.apply(this,a),t=this.transaction;let W=T.get(t);
    if(!W){T.set(t,W={L:[],s0:''});t.addEventListener('complete',()=>wpis({typ:'idb',db:t.db.name,v:t.db.version,skl:[...t.db.objectStoreNames],...W}))}W.L.push({k,skl:this.name,a});W.s0=stan();return w}} // s0: S z chwili, gdy to szło do bazy
  for(const z of['click','input','change','pointerup','touchend','keydown'])addEventListener(z,e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a],[id]');if(b)D.co=(b.dataset.a?'['+b.dataset.a+']':'#'+b.id)+' '+(b.getAttribute('aria-label')||b.textContent||'').trim().replace(/\s+/g,' ').slice(0,30);znak()},true)};

const zLs=(ls,{k,a})=>{if(k==='clear')return{};const o={...ls};if(k==='setItem')o[a[0]]=a[1];else delete o[a[0]];return o};
const zIdb=(idb,{db,v,skl,L})=>{const o={...idb},d=o[db]={v,skl:Object.fromEntries(skl.map(n=>[n,{...(o[db]?o[db].skl[n]:{})}]))};for(const{k,skl:n,a}of L)if(k==='clear')d.skl[n]={};else if(k==='delete')delete d.skl[n][a[0]];else d.skl[n][a[1]]=a[0];return o};
// czy to, co poszło do IndexedDB, ma wpisy (całość albo dopiski), a nie na przykład sam model do zdjęć
const wpisy=L=>L.some(({a})=>/"savedAt":\d/.test(typeof a[0]==='string'?a[0]:JSON.stringify(a[0])||''));
const skrot=({ls,idb})=>crypto.createHash('sha1').update(JSON.stringify([Object.keys(ls).filter(k=>!OBOK.test(k)).sort().map(k=>[k,ls[k]]),idb])).digest('base64');

module.exports=function urwany(T,{ile=3,zglos,now,pelna=0,powrot='',pozniej=0}){const pam=new Map(),wolni=[],czekaja=[],robota=new Set(),licz={chwil:0,otwarc:0,stuk:0,zle:0,urwane:0,odmow:0,powrotow:0};let blizniakow=0;T.dodatki=[[strona,pelna]];
  const jest0=T.jest,krok0=T.krok,czytaj0=T.czytaj,odNowa0=T.odNowa,STAN=()=>import(new URL('core/state.js'+new URL(document.querySelector('script[type=module][src*="ui/app"],script[type=module][src*="ui/start"]').src).search,location.href).href).then(m=>{__D.S=()=>m.S;return JSON.stringify(m.S)});

  // ---- bliźniak: drugi telefon, w którym Szlif otwiera się na podanej pamięci ----
  const bierz=async()=>{if(wolni.length)return wolni.pop();if(blizniakow<ile){blizniakow++;const q=await T.nowy({id:'bliźniak',ekran:[390,844],tryb:'light',now,nowa:true});q.B=1;return q}return new Promise(r=>czekaja.push(r))},oddaj=q=>czekaja.length?czekaja.shift()(q):wolni.push(q);
  async function otworz(q,{ls,idb,limit},kiedy,gdzie=''){licz.otwarc++;q.wToku.clear();await q.goto(T.URL0+'pusto');
    await q.evaluate(async({ls,idb,t,limit})=>{addEventListener('pagehide',()=>{sessionStorage.__teraz=t});sessionStorage.__limit=1e9;localStorage.clear();for(const k in ls)localStorage[k]=ls[k];if(limit)sessionStorage.__limit=limit;const P=q=>new Promise((ok,zle)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>zle(q.error);q.onblocked=()=>zle(Error('baza zajęta'))});
      for(const{name}of await indexedDB.databases())await P(indexedDB.deleteDatabase(name));
      for(const[n,d]of Object.entries(idb)){const q=indexedDB.open(n,d.v);q.onupgradeneeded=()=>{for(const s in d.skl)q.result.createObjectStore(s)};const b=await P(q),t=b.transaction(Object.keys(d.skl),'readwrite');for(const[s,w]of Object.entries(d.skl))for(const k in w)t.objectStore(s).put(w[k],k);await new Promise(r=>{t.oncomplete=r});b.close()}},{ls,idb,t:kiedy-now,limit});
    await q.goto(T.URL0+gdzie);await jest0(q);return sens(JSON.parse(await q.evaluate(STAN)))}
  const otwarcie=(o,k,kiedy)=>{if(!pam.has(k))pam.set(k,(async()=>{const q=await bierz();try{return{s:await otworz(q,o,kiedy),L:await q.evaluate(()=>__D.L.splice(0).filter(x=>x.typ!=='znak'))}}catch(e){return/has been closed/.test(e.message)?{s:'',L:[]}:{s:'nie otwiera się: '+e.message.split('\n')[0],L:[]}}finally{oddaj(q)}})());return pam.get(k)};
  // Samo otwarcie też coś zmienia: kończy trening porzucony cztery godziny wcześniej. Dlatego to, co wróciło, ma być takie jak po otwarciu o tej samej godzinie na pełnym zapisie
  const pelny=(s,ls,kiedy)=>otwarcie({ls:{...Object.fromEntries(Object.entries(ls).filter(([k])=>!/^fit\.(v1|z|brakm)$/.test(k))),'fit.v1':JSON.stringify({...JSON.parse(s),savedAt:1})},idb:{}},'pełny '+kiedy+s,kiedy).then(x=>x.s);
  // co pokaże Szlif otwarty na tej pamięci. Otwarcie też zapisuje (drugie miejsce, porządki po starszej wersji), więc przerwane w dowolnej chwili i zaczęte od nowa ma dać to samo
  async function wynik({ls,idb,limit},kiedy,byly=new Set()){const k=skrot({ls,idb});byly.add(k);const{s,L}=await otwarcie({ls,idb,limit},k,kiedy);for(const x of L){if(x.typ==='ls')ls=zLs(ls,x);else if(x.typ==='idb')idb=zIdb(idb,x);else continue;if(byly.size>20||byly.has(skrot({ls,idb})))continue;const w=await wynik({ls,idb,limit},kiedy,byly);if(w.s!==s||w.start)return{s,start:w.s!==s?w.s:w.start}}return{s}}

  // ---- tam i z powrotem: na tej samej pamięci otwiera się wersja angielska (zamrożona) albo starsza (--powrot=folder), ktoś coś w niej wpisuje i wraca ----
  // Starsza wersja nie zna nowych sposobów zapisu, więc nie pokazuje ostatnich wpisów ani usunięć. Po powrocie ma być wszystko, co było przed wyjściem, i to, co wpisane tam. Rzecz usunięta przed wyjściem ma zostać usunięta
  const INNE=[['wersja angielska','en/',0],...(powrot?[['starsza wersja','',1]]:[])],inni=new Map();let nrP=0;
  async function tamIzPowrotem(p,o,kiedy,bylo){const[nazwa,gdzie,stara]=INNE[nrP++%INNE.length];if(!inni.has(nazwa)){const q=await T.nowy({id:'bliźniak',ekran:[390,844],tryb:'light',now,nowa:true});if(stara)await q.context().setExtraHTTPHeaders({'x-stara':'1'});q.B=1;inni.set(nazwa,{q,kolej:Promise.resolve()})}const I=inni.get(nazwa);
    return I.kolej=I.kolej.then(async()=>{licz.powrotow++;const q=I.q;await otworz(q,o,kiedy,gdzie);const dz=await q.evaluate(async()=>{const v=new URL(document.querySelector('script[type=module][src*="ui/app"],script[type=module][src*="ui/start"]').src).search,M=f=>import(new URL(f+v,location.href).href),{S}=await M('core/state.js'),{put,flushNow}=await M('platform/store.js'),{today}=await M('core/util.js'),k=today();
        (S.days[k]||(S.days[k]={id:k,items:[]})).items.push({id:'powrot',meal:1,name:'Ryż z powrotu',g:100,kcal:130,p:3,f:0,c:28,t:Date.now()});put('days',k);flushNow();return k});await krok0(q,700);
      let{ls,idb}=o;for(const x of await q.evaluate(()=>__D.L.splice(0)))if(x.typ==='ls')ls=zLs(ls,x);else if(x.typ==='idb')idb=zIdb(idb,x);if(!stara)ls={...ls,'fit.lang':'pl'}; // wraca do polskiej, bo Szlif pamięta wybrany język
      const n=await bierz();try{const po=JSON.parse(await otworz(n,{ls,idb,limit:o.limit},kiedy+6e4)),przed=JSON.parse(await pelny(bylo,o.ls,kiedy+6e4)),rzeczy=S=>Object.values(S.days||{}).flatMap(d=>d.items||[]),sa=new Set(rzeczy(po).map(i=>i.id)),
        brak=[...rzeczy(przed).filter(i=>!sa.has(i.id)).map(i=>i.name),...Object.keys(przed.workouts||{}).filter(w=>!(po.workouts||{})[w]).map(w=>'trening '+w)];if(!sa.has('powrot'))brak.unshift('wpis zrobiony tam ('+dz+')');
        if(brak.length){licz.zle++;await zglos(n,p.o,'urwany-zapis',p.U.ekran,'powrót: '+nazwa,`${nazwa} otwarta na tej samej pamięci, wpis i powrót: zginęło ${brak.slice(0,4).join(', ')}`,p.U.slad.slice(-9))}}finally{oddaj(n)}}).catch(e=>console.log('powrót: '+e.message.split('\n')[0]))}

  // ---- główny telefon ----
  const poprawne=(p,o,wolno,opis)=>{licz.chwil++;o.limit=p.U.limit;const kiedy=p.o.now+p.U.t+1500+pozniej*36e5,slad=p.U.slad.slice(-9),w=wynik(o,kiedy).then(async({s,start})=>{if(!s){licz.urwane++;return} // czas testu się skończył i przeglądarka jest zamknięta: to nie błąd Szlifu
      const najblizej=async x=>{const M=[...wolno.map(w=>['',w]),...await Promise.all(wolno.map(async w=>['po otwarciu na pełnym zapisie ',await pelny(w,o.ls,kiedy)]))].filter(([,w])=>w&&w[0]==='{').map(([n,w])=>[roznica(w,x,1e3).split('; '),n]).sort((a,b)=>a[0].length-b[0].length)[0];return M[1]+M[0].slice(0,4).join('; ')+(M[0].length>4?` i ${M[0].length-4} innych`:'')}; // dozwolonych stanów jest kilka: różnica z tym, któremu najmniej brakuje
      const dobre=async x=>{if(!x||wolno.includes(x))return 1;for(const w of wolno)if(await pelny(w,o.ls,kiedy)===x)return 1},zle=!await dobre(s)?s:!await dobre(start)?start:'';if(!zle)return;licz.zle++;
      const q=await bierz();try{await otworz(q,o,kiedy);await zglos(q,p.o,'urwany-zapis',p.U.ekran,p.U.co.split(' ')[0]||'start',`${opis}${start===zle?', a potem w czasie otwierania':''}: ${zle[0]==='{'?await najblizej(zle):zle}`,slad)}finally{oddaj(q)}}).catch(e=>console.log('urwany: '+e.message.split('\n')[0])).finally(()=>robota.delete(w));robota.add(w);if(wolno.length===1&&!p.o.en&&licz.chwil%12===1){const r=tamIzPowrotem(p,o,kiedy,wolno[0]).finally(()=>robota.delete(r));robota.add(r)}};
  const NAZWA=x=>x.typ==='ls'?`${x.k==='setItem'?'zapisie':'skasowaniu'} „${x.a[0]||'wszystkiego'}”`:`zapisie w IndexedDB (${x.L.map(y=>y.a.length>1?y.a[1]:y.k).join(', ')})`;
  async function zbierz(p){if(!p.U)return;const[L,ekran]=await p.evaluate(()=>{const L=window.__D?__D.L:[];let n=L.length;while(n&&L[n-1].typ!=='znak')n--;return[L.splice(0,n),window.__T&&__T.jest()?__T.ekran():'Start']}).catch(()=>[[],'']);const U=p.U;
    let op=[];for(const x of L){if(x.typ==='nie'){if(!OBOK.test(x.a[0])){U.dlug=U.dlug||[U.s];licz.odmow++}continue}if(x.typ!=='znak'){op.push(x);continue}
      const przed=U.s,po=sens(JSON.parse(x.s));if(x.co!==U.co&&x.co){U.co=x.co;U.slad.push(ekran+': '+x.co);licz.stuk++}U.ekran=ekran;U.t=x.t;
      if(U.dlug)U.dlug.push(po);if(!op.length&&po!==przed)poprawne(p,{ls:U.ls,idb:U.idb},U.dlug||[po],'Telefon zabił Szlif zaraz po stuknięciu, a zmiana nie była nigdzie zapisana');
      if(po!==przed)U.winne.push({s:po,n:0,slad:U.slad.slice(-9)});
      op.forEach((y,i)=>{if(y.typ==='ls'){U.dawne.push({ls:U.ls,do:y.t,s:przed});U.ls=zLs(U.ls,y)}else{U.idb=zIdb(U.idb,y);const s0=wpisy(y.L)&&sens(JSON.parse(y.s0));if(s0){const i=U.winne.findIndex(w=>w.s===s0);U.winne.splice(0,i<0&&s0===U.s?U.winne.length:i+1)}
          for(const d of U.dawne)if(y.t-d.do<=OPOZNIENIE)poprawne(p,{ls:d.ls,idb:U.idb},s0?[s0]:[...new Set([d.s,...U.stany.filter(z=>z.t>=d.do).map(z=>z.s),przed,po])],`Telefon padł po ${NAZWA(y)}, a localStorage nie zdążył na dysk`)}
        poprawne(p,{ls:U.ls,idb:U.idb},U.dlug&&y.typ==='ls'?U.dlug:i<op.length-1?[przed,sens(JSON.parse(y.s||x.s)),po]:[po],`Telefon zabił Szlif po ${NAZWA(y)}, ${i+1}. z ${op.length} zapisów`)});
      if(op.some(y=>y.typ==='idb'))U.dlug=null;op=[];U.s=po;U.stany.push({t:x.t,s:po});U.dawne=U.dawne.filter(d=>x.t-d.do<=OPOZNIENIE);U.stany=U.stany.filter(z=>x.t-z.t<=2*OPOZNIENIE)}
    // IndexedDB pisze w tle, więc dostaje na to trzy kroki. Zmiana, której tam nie ma, leży tylko w localStorage, a to przez pół sekundy nie jest na dysku
    const w=U.winne.find(w=>++w.n>3);if(w){U.winne=[];licz.zle++;await zglos(p,p.o,'urwany-zapis',ekran,'drugie miejsce','Zmiana poszła do localStorage, a do IndexedDB nie. Gdy telefon padnie, zanim localStorage trafi na dysk, wpis zginie',w.slad)}}
  T.jest=async p=>{const byl=p.U;p.U=null;await jest0(p);if(p.B)return;const s=await p.evaluate(STAN).catch(()=>null);if(!s)return;const{L,ls0,swieza,idb,limit}=await p.evaluate(async()=>{const L=__D.L.splice(0),idb={};for(const{name,version}of await indexedDB.databases()){const b=await new Promise((ok,zle)=>{const q=indexedDB.open(name);q.onsuccess=()=>ok(q.result);q.onerror=()=>zle(q.error)}),skl={};
        for(const n of b.objectStoreNames){const t=b.transaction(n).objectStore(n),w=f=>new Promise(r=>{const q=t[f]();q.onsuccess=()=>r(q.result)}),[k,v]=[await w('getAllKeys'),await w('getAll')];skl[n]=Object.fromEntries(k.map((x,i)=>[x,v[i]]))}b.close();idb[name]={v:version,skl}}
      __D.L.length=0;return{L,ls0:__D.ls0,swieza:__D.swieza,idb,limit:+sessionStorage.__limit||0}});
    let ls=ls0;for(const x of L)if(x.typ==='ls')ls=zLs(ls,x);const st=sens(JSON.parse(s));p.U={ls,idb,limit,dlug:null,s:st,t:0,co:'',ekran:'Start',slad:byl&&!swieza?byl.slad.concat('zamknięcie i ponowne otwarcie'):[],stany:[{t:0,s:st}],dawne:[],winne:[],n:byl?byl.n:0};await p.evaluate(()=>__D.znak())};
  T.krok=async(p,ms)=>{await krok0(p,ms);if(!p.B)await zbierz(p)};
  // zwykły tester czyta zapis przez wyjście w tło, a ono dopisuje wszystko, co czeka. Tu wyjście w tło zdarza się raz na osiem razy, żeby zabicie bez uprzedzenia miało co zgubić
  T.czytaj=async p=>{if(!p.U)return czytaj0(p);if(++p.U.n%8===0){p.U.slad.push('wyjście w tło');await czytaj0(p);await zbierz(p)}return JSON.parse(await p.evaluate(()=>JSON.stringify(__D.S())))};
  T.odNowa=async p=>{if(p.U){await czytaj0(p);await krok0(p,0);await zbierz(p)}await odNowa0(p)};
  return{async koniec(){while(robota.size)await Promise.all([...robota]);console.log(`Urwany zapis: ${licz.chwil} chwil, w których telefon mógł zabić Szlif, po ${licz.stuk} stuknięciach. Różnych pamięci ${pam.size}, otwarć ${licz.otwarc}, złych ${licz.zle}, powrotów z innej wersji ${licz.powrotow}`+(licz.urwane?`. Zabrakło czasu na ${licz.urwane}`:'')+(pelna?`. Telefon odmówił zapisu ${licz.odmow} razy`:''))},licz}};
