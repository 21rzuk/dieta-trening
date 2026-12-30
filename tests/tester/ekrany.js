// Ekran po ekranie. Tester sam znajduje ekrany: zaczyna od pierwszego widoku i stuka po kolei wszystko, czego jeszcze nie stukał, za każdym razem w świeżo otwartej aplikacji.
// Nie zna układu ani nazw, więc przebudowa ekranów go nie psuje; dopisuje się najwyżej teksty do nowych pól (wpisy.js).
// Przy każdej rzeczy sprawdza: czy reaguje, czy nic jej nie zasłania, czy nie ma błędów w kodzie, na ekranie i w zapisie, czy „Cofnij” cofa wszystko, a na każdym nowym ekranie niewygody na najmniejszym iPhonie.
// Dwa szybkie stuknięcia mają dać to samo co jedno, chyba że pod palcem dalej jest ten sam przycisk (plus, strzałka dnia). Znalezione 22 grudnia 2026 w 1.24.0: podwójne „Bez zmian” przy wadze zaczynało trening.
const wpisy=require('./wpisy'),ZASADY=require('./zasady'),{sens,roznica,bezId,zleDane,bezProduktow}=require('./dane');
const POMIN=new Set(['wipe','upNow','upCheckNow','backup','lang','grajP']); // usuwanie wszystkiego, aktualizację, kopię i płyty (kilkanaście sekund liczenia dźwięku) sprawdzają osobne testy, a język przeładowuje stronę na wersję angielską
const PRZELACZNIK=new Set(['tick','fav']),BEZ_ZMIAN=new Set(['today','setSel','gset','pmul']),TYLKO_OBRAZ=new Set(['button s=ob']),NA=3; // NA: na ilu różnych ekranach stuka ten sam przycisk
const slowa=t=>t.replace(/[\d:.,]+/g,'');
const KROK=31; // o tyle px przesuwa liczbę: dwa kroki po 12 px i próg
const nazwa=k=>k.typ==='pole'?`wpisz „${String(k.v).split('\n')[0].slice(0,40)}”`:k.typ==='wypelnij'?'wypełnij i wybierz wszystko':k.typ==='plik'?'podaj plik':k.typ==='ciag'?`przesuń „${k.txt.slice(0,30)}” w ${k.dx>0?'prawo':'lewo'}`:k.typ==='wybor'?'wybierz inną opcję':`„${k.txt||k.k}”`;
const wyglad=async p=>(p.plikow?'okno wyboru pliku, ':'')+await p.evaluate(()=>{const on=document.querySelector('#shade').classList.contains('on'),s=document.querySelector('#sheet'),h=s.querySelector('.top h2');
  return[__T.ekran(),on?(h?h.textContent:'arkusz'):'',on?[...s.querySelectorAll('input:not([type=range]),select,textarea')].map(x=>x.value).join('|')+' '+s.querySelectorAll('[data-a]').length+[...s.querySelectorAll('.gpl')].map(x=>/^Graj/.test(x.getAttribute('aria-label'))?' cisza':' gra'):'',document.querySelector('h1')?.textContent.replace(/\d+:\d\d/,'')].join(' / ')}); // bez zegara treningu

// lekko: sama mapa (które ekrany i przyciski, o ile stuknięć), bez sprawdzania każdej rzeczy; idzie tą samą drogą co pełne zwiedzanie. gl przy ekranie: po ilu najmniej stuknięciach widać na nim każdy przycisk, jak jest podpisany i którędy, nic: co stuknięte: 1, gdy niczego nie zmieniło, 0, gdy zmieniło
module.exports=({tel,rob,zglos,czas=0,lekko=0})=>{const WPISY={...wpisy,...(tel.en?wpisy.en:{})},t0=Date.now(),licz={przyciski:0,pary:0,osoby:{},drogi:{},zasady:{}},zmierzone=new Set(),podKom=new Set(),bezWpisu=new Set(),urwane=[],bezCzasu=new Map(),pola=new Map();
  async function zrob(p,k){let w;
    if(k.typ==='plik'){const e=(await p.evaluateHandle(k=>__T.znajdz(k),k.k)).asElement();if(!e)return null;await e.setInputFiles(k.v);w={}}
    else if(k.typ==='wypelnij'){for(const c of k.wyb){await p.evaluate(c=>__T.stuk('css:'+c,1),c);await tel.krok(p)}for(const x of k.pola)await p.evaluate(x=>__T.wpisz(x.k,x.v),x);w={}}
    else w=await p.evaluate(k=>k.typ==='pole'?__T.wpisz(k.k,k.v):k.typ==='ciag'?__T.ciag(k.k,k.dx):k.typ==='wybor'?__T.wybierz(k.k,k.v):__T.stuk(k.k,k.razy||1),k);
    await tel.krok(p);if(k.k==='slady')await tel.krok(p,600);return w} // notatka ze schowka rysuje się, gdy przeczyta ją telefon, a zaraz po narysowaniu aplikacja nie przyjmuje palca w tym samym miejscu
  const stan=p=>p.evaluate(()=>{dispatchEvent(new Event('pagehide'));return{zapis:(localStorage['fit.v1']||'{}').replace(/"savedAt":\d+/,'"savedAt":0'),odcisk:__T.odcisk(),toast:__T.toast(),dol:__T.dol()}});
  const juzStoi=(p,k)=>p.evaluate(k=>{const e=__T.znajdz(k);return!!e&&e.getAttribute('aria-pressed')==='true'},k.k); // wybrana zakładka na dole, stuknięta jeszcze raz, zwija swój pasek
  const dojdz=async(p,kroki)=>{for(const k of kroki){if(k.moze&&/^(dkSel|trSel) /.test(k.k)&&await juzStoi(p,k))continue;const w=await zrob(p,k);if(!w&&k.moze)continue;if(!w||w.zaslania)throw new Error(`droga się nie powtórzyła przy ${nazwa(k)}`)}p.bledy.length=0};

  // jedna droga: dojdź, zrób ostatni krok, sprawdź go i opisz, co jest na ekranie
  const wejdz=(o,w,cel)=>rob(async()=>{if(!cel&&czas&&Date.now()-t0>czas*1e3){bezCzasu.set(o.id,(bezCzasu.get(o.id)||0)+1);return null}let p=await tel.otworz(o);const ost=w.kroki[w.kroki.length-1],opisy=w.kroki.map(nazwa);
    try{if(!ost){for(const e of p.bledy.splice(0))await zglos(p,o,'wyjatek','Start','start',e,[]);const tu=await p.evaluate(()=>__T.akcje());if(!lekko)await niewygody(p,o,tu,opisy);return{...w,...tu,cel:cel&&await cel(await tel.czytaj(p),p)}}
      await dojdz(p,w.kroki.slice(0,-1));const ekran=await p.evaluate(k=>{__T.ruszona=__T.znajdz(k);if(__T.ruszona)__T.cel();return __T.ekran()},ost.k),przed=await stan(p),r=await zrob(p,ost),sig=`[${ost.k}]`;licz.przyciski++;licz.osoby[o.id]=(licz.osoby[o.id]||0)+1;
      if(!r&&ost.moze){const tu=await p.evaluate(()=>__T.akcje());if(!lekko)await niewygody(p,o,tu,opisy);return{...w,...tu}}if(!r)throw new Error('zniknęło '+nazwa(ost));if(r.zaslania){await zglos(p,o,'zasloniete',ekran,sig,`${nazwa(ost)}: na wierzchu jest ${r.zaslania}`,opisy);return null}
      const po=await stan(p),inny=po.zapis!==przed.zapis,s0=inny&&JSON.parse(przed.zapis),s1=inny?JSON.parse(po.zapis):null,z0=inny&&sens(s0),z1=inny&&sens(s1),zmiana=z0!==z1;
      for(const e of p.bledy.splice(0))await zglos(p,o,'wyjatek',ekran,sig,e,opisy);
      const nic=[ekran,ost.k,+(po.odcisk===przed.odcisk)];if(lekko&&!cel){const tu=await p.evaluate(()=>__T.akcje());return{...w,...tu,nic,zmian:w.zmian+(zmiana?1:0),dop:tu.ekran===ekran?w.dop:''}}
      // część wczytywana dopiero po stuknięciu potrafi otworzyć się chwilę po pierwszym spojrzeniu
      if(ost.typ==='stuk'&&po.odcisk===przed.odcisk&&!ost.wl&&!ost.uchwyt&&!BEZ_ZMIAN.has(ost.a)&&!TYLKO_OBRAZ.has(ost.k)&&(await tel.krok(p,300),(await stan(p)).odcisk===przed.odcisk)){const bez=await p.evaluate(()=>__T.bezKursora());await p.evaluate(()=>__T.stuk('',1));await tel.krok(p,500);if((await stan(p)).odcisk===bez&&!await p.evaluate(()=>__T.naGranicy()))await zglos(p,o,'martwe',ekran,sig,nazwa(ost),opisy)}
      const tu=await p.evaluate(()=>({...__T.akcje(),zle:__T.zlyTekst(),bok:document.documentElement.scrollWidth-innerWidth}));
      for(const t of tu.zle)await zglos(p,o,'zly-tekst',tu.ekran,t.el,t.txt,opisy);if(tu.bok>1)await zglos(p,o,'przewija-sie-w-bok',tu.ekran,'strona',`o ${tu.bok} px`,opisy);
      if(inny){const stare=new Set(zleDane(s0).map(String));for(const x of zleDane(s1))if(!stare.has(String(x)))await zglos(p,o,x[0],ekran,sig,x[1],opisy)}
      if(!cel&&po.toast.on&&po.toast.n>przed.toast.n){const z=await p.evaluate(()=>__T.zakrywa());if(z)await zglos(p,o,'komunikat-zaslania',tu.ekran,`[${z.k}]`,`„${po.toast.txt.slice(0,40)}” leży na „${z.txt}”`,opisy)}
      const pod=!cel&&po.toast.on&&po.toast.n>przed.toast.n&&await p.evaluate(()=>__T.podKomunikatem()),trafiony=cel&&await cel(s1||JSON.parse(po.zapis),p),para=ost.typ==='stuk'&&(r.inne||PRZELACZNIK.has(ost.a)),v=para&&await wyglad(p);await niewygody(p,o,tu,opisy);
      if(zmiana&&po.toast.cofnij&&po.toast.on&&po.toast.n>przed.toast.n&&await p.evaluate(()=>__T.cofnij())){await tel.krok(p);const bez=x=>/^(save(Food|Portion)|etyAdd)$/.test(ost.a||'')?bezProduktow(x):x,z2=sens(await tel.czytaj(p)); // własny produkt zostaje na liście, cofa się tylko wpis
        if(bez(bezId(z2))!==bez(bezId(z0)))await zglos(p,o,'cofnij',ekran,sig,`po „${po.toast.txt.slice(0,50)}” różni się: ${roznica(z0,z2)}`,[...opisy,'„Cofnij”'])}
      if(para){licz.pary++;await tel.zamknij(p);p=await tel.otworz(o);await dojdz(p,w.kroki.slice(0,-1));const r2=await zrob(p,{...ost,razy:2}),v2=await wyglad(p),a=bezId(z1||sens(JSON.parse(po.zapis))),b=bezId(sens(await tel.czytaj(p)));
        if(!r2||r2.zaslania)urwane.push(`${o.id}: dwa szybkie stuknięcia w ${nazwa(ost)}: ${r2?'na wierzchu jest '+r2.zaslania:'zniknęło'}`);else if(a!==b||v!==v2||p.bledy.length)await zglos(p,o,'dwa-razy',ekran,sig,`${nazwa(ost)}: ${r.inne?`po pierwszym stuknięciu pod palcem jest ${r.nazwa}, a drugie go włącza`:'drugie stuknięcie cofa pierwsze'}. ${p.bledy[0]||(a!==b?roznica(a,b):v+' → '+v2)}`,[...opisy.slice(0,-1),`dwa szybkie stuknięcia w ${nazwa(ost)}`])}
      if(ost.typ==='stuk'&&pod&&!podKom.has(tu.ekran+'|'+pod.k)){podKom.add(tu.ekran+'|'+pod.k);await tel.zamknij(p);p=await tel.otworz(o);await dojdz(p,w.kroki);await tel.krok(p,400);const a=sens(await tel.czytaj(p));await tel.dotknij(p,pod.x,pod.y,400);
        if(sens(await tel.czytaj(p))!==a)await zglos(p,o,'pod-komunikatem',tu.ekran,`[${pod.k}]`,`stuknięcie w napis „${po.toast.txt.slice(0,40)}” włącza „${pod.txt}” pod nim`,[...opisy,'stuknij w napis komunikatu'])}
      if(!cel&&ost.typ==='stuk')await zasady(p,o,w.kroki,opisy,{z:ekran,na:tu.ekran,L:tu.L,dol0:przed.dol,dol:po.dol,toast:po.toast,przed:przed.zapis,po:po.zapis});
      return{...w,...tu,nic,zmian:w.zmian+(zmiana?1:0),dop:tu.ekran===ekran?w.dop:'',cel:trafiony}}
    catch(e){urwane.push(`${o.id}: ${opisy.join(' → ')}: ${e.message.split('\n')[0]}`);return null}finally{await tel.zamknij(p)}});
  // zasady.js: każda, której dotyczy to stuknięcie. jeszczeRaz idzie w osobno otwartej aplikacji, bo w tej reszta sprawdzania zdążyła już stuknąć „Cofnij” albo to samo dwa razy szybko
  async function zasady(p,o,kroki,opisy,x){const ost=kroki[kroki.length-1];Object.assign(x,{a:ost.a,k:ost.k,wl:ost.wl,jeszczeRaz:async()=>{const q=await tel.otworz(o);try{await dojdz(q,kroki);await tel.krok(q,500);return await zrob(q,ost)&&await q.evaluate(()=>__T.dol())}finally{await tel.zamknij(q)}}});for(const s of ['s0','s'])Object.defineProperty(x,s,{get:()=>JSON.parse(s==='s'?x.po:x.przed)});
    for(const r of ZASADY)if(r.gdy(x)){licz.zasady[r.id]=(licz.zasady[r.id]||0)+1;const e=await r.sprawdz(x);if(e)await zglos(p,o,'zasada',x.z,`${r.id} [${ost.k}]`,`${e} (ustalone w ${r.od})`,opisy)}}
  async function niewygody(p,o,tu,opisy){const n=tu.ekran+'|'+tu.L.map(x=>x.k).sort();if(zmierzone.has(n))return;zmierzone.add(n);const v=p.viewportSize();
    await p.evaluate(()=>document.activeElement&&document.activeElement.blur());for(const u of await p.evaluate(()=>__T.naPierwszyRzut()))await zglos(p,o,u.regula,tu.ekran,u.el,`„${u.txt}”: ${u.opis}`,opisy,u.n);
    await tel.rozmiar(p,375,667);await tel.krok(p,60);for(const u of await p.evaluate(()=>[...__T.naPierwszyRzut(),...__T.niewygody()]))await zglos(p,{...o,id:'mały ekran'},u.regula,tu.ekran,u.el,(u.txt?`„${u.txt}”: `:'')+u.opis,[...opisy,'iPhone SE'],u.n);await tel.rozmiar(p,v.width,v.height);await tel.krok(p,60)}

  // wpisz: zadanie z zegarkiem szuka drogi ze swoim tekstem i swoją liczbą
  const doZrobienia=(x,wpisz)=>{if(POMIN.has(x.a))return[];const w=wpisz&&x.typ==='pole'?[wpisz(x)].filter(Boolean):WPISY[x.k],k={k:x.k,a:x.a,txt:x.txt,typ:'stuk',wl:x.wl,uchwyt:x.uchwyt,gl:x.gl};if(x.typ==='pole'&&!w)bezWpisu.add(x.k);
    return x.typ==='pole'?(w||[x.liczba?'100':'test']).map(v=>({...k,typ:'pole',v})):x.typ==='plik'?(w||[]).map(v=>({...k,typ:'plik',v:v.plik||v,drogo:!!v.plik})):x.typ==='wybor'?[{...k,typ:'wybor',v:1}]:x.typ==='wiersz'?[-70,70].map(dx=>({...k,typ:'ciag',dx})):x.typ==='liczba'?[k,{...k,typ:'ciag',dx:KROK}]:[k]};
  // Zwiedza poziomami: najpierw wszystko o jedno stuknięcie od startu, potem o dwa itd., dzięki czemu kolejność jest zawsze ta sama, a droga do każdego ekranu najkrótsza.
  // Przycisk raz sprawdzony na danym ekranie sprawdza ponownie tylko wtedy, gdy po wpisaniu tekstu znaczy co innego (inny podpis albo główny przycisk formularza), i raz po zmianie w zapisie („Zakończ” przed serią i po niej).
  // cel(zapis, strona): zamiast zwiedzać do końca, oddaje pierwszą drogę, która do niego prowadzi. o.start: od których miejsc ta osoba zaczyna, gdy jest tu dla jednej rzeczy („?klucz”: stuknij, jeśli jest)
  async function zwiedzaj(o,{juz=new Map(),start,cel,wpisz,glebokosc=14}={}){const ekrany=new Map();let poziom=(start?[start]:(o.start||[[]]).map(s=>s.map(k=>k[0]==='?'?{k:k.slice(1),moze:1}:{k}).map(x=>({...x,a:x.k.split(' ')[0],txt:'',typ:'stuk'})))).map(kroki=>({kroki,zmian:0,dop:''}));
    for(let g=0;poziom.length&&g<=glebokosc;g++){if(!cel)console.error(`${Math.round((Date.now()-t0)/1000)} s · ${o.id}: ${g?`${g}. poziom, `:''}dróg: ${poziom.length}`);const W=await Promise.all(poziom.map(w=>wejdz(o,w,cel)));if(cel){const t=W.find(x=>x&&x.cel);if(t)return t}poziom=[];
      for(const tu of W){if(!tu)continue;if(tu.nic&&!cel){const[ek,k,x]=tu.nic,e=ekrany.get(ek);if(e)e.nic[k]=Math.min(e.nic[k]??1,x)}const e=ekrany.get(tu.ekran)||ekrany.set(tu.ekran,{droga:tu.kroki.map(nazwa),co:new Set(),gl:{},nic:{},przyciski:tu.L.length,slow:tu.slow,wys:tu.wys}).get(tu.ekran),formularz=tu.L.filter(x=>x.typ==='pole');for(const x of tu.L){e.co.add(x.k);e.gl[x.k]??=[tu.kroki.length,(x.txt||'').slice(0,40),tu.kroki.map(nazwa).join(' → ')]}if(!cel)for(const x of formularz)if(x.liczba&&!pola.has(x.k))pola.set(x.k,{o,ekran:tu.ekran,kroki:tu.kroki});
        if(o.zostan&&!o.zostan.test(tu.ekran))continue;
        const drogo=tu.kroki.some(k=>k.drogo),dodaj=(k,dop)=>{if(drogo&&(k.typ!=='stuk'||/^nstep/.test(k.k)))return;const co=[k.typ,k.k,k.v&&k.typ==='pole'?k.v:k.dx||''].join('|'),n=tu.ekran+'|'+co,tresc=slowa(k.txt)+(k.gl?tu.dop:''),byl=juz.get(n);
          if(!byl){const i=(juz.get(co)||0)+1;if(i>NA&&k.typ!=='wypelnij')return;juz.set(co,i);juz.set(n,{t:new Set([tresc]),z:tu.zmian,ile:1,po:0})}
          else if(k.typ==='stuk'&&tu.dop&&!byl.t.has(tresc)&&byl.ile<(k.gl?10:6)){byl.t.add(tresc);byl.ile++}else if(tu.zmian>byl.z&&!byl.po)byl.po=1;else return;
          licz.drogi[tu.ekran]=(licz.drogi[tu.ekran]||0)+1;poziom.push({kroki:[...tu.kroki,k],zmian:tu.zmian,dop:dop??tu.dop})};
        for(const x of tu.L)for(const k of doZrobienia(x,wpisz))dodaj(k,k.typ==='pole'?'✎'+(formularz.length>1?'':k.v.slice(0,14)):undefined);
        if((formularz.length>1||tu.wyb.length)&&!tu.dop&&!cel)dodaj({typ:'wypelnij',k:'pola',txt:'',wyb:tu.wyb,pola:formularz.map(x=>({k:x.k,v:(WPISY[x.k]||[x.liczba?'100':'test'])[0]}))},'wypełnione')}}
    if(!cel&&bezCzasu.has(o.id))urwane.push(`${o.id}: na ${bezCzasu.get(o.id)} dróg zabrakło czasu (--czas=${czas})`);return cel?null:ekrany}
  // Pomyłki w liczbach (minus, litery, za dużo zer): każde pole na liczbę, które znalazło zwiedzanie, i zapis najbliższym przyciskiem
  const pomylki=()=>Promise.all([...pola].flatMap(([k,{o,ekran,kroki}])=>['-5','99999','1,2,3'].map(v=>rob(async()=>{const p=await tel.otworz(o);try{await dojdz(p,kroki);const stare=new Set(zleDane(await tel.czytaj(p)).map(String));
    if(!await p.evaluate(([k,v])=>__T.wpisz(k,v),[k,v]))throw new Error('nie ma pola');await tel.krok(p);const b=await p.evaluate(k=>__T.zatwierdz(k),k);if(b){await p.evaluate(()=>__T.stuk('',1));await tel.krok(p)}licz.przyciski++;
    for(const x of zleDane(await tel.czytaj(p)))if(!stare.has(String(x)))await zglos(p,o,x[0],ekran,`[${k}]`,x[1],[...kroki.map(nazwa),`wpisz „${v}” w ${k}`,`zapisz (${b||'samo'})`]);for(const e of p.bledy.splice(0))await zglos(p,o,'wyjatek',ekran,`[${k}]`,e,[...kroki.map(nazwa),`wpisz „${v}”`])}
    catch(e){urwane.push(`pole ${k}: ${e.message.split('\n')[0]}`)}finally{await tel.zamknij(p)}}))));
  // krok drogi w zapisie zadania.js: „tpl k=x” to [data-a="tpl"][data-k="x"]
  const selektor=k=>{const[n,...d]=k.k.split(' '),s=(/^[#.]|^(button|input|pas-n|select|textarea)\b/.test(n)?n:`[data-a="${n}"]`)+d.map(x=>{const[a,b]=x.split('=');return`[data-${a}="${b}"]`}).join('');return k.typ==='pole'?[s,k.v]:k.typ==='ciag'?[s,2*Math.sign(k.dx)]:s};
  return{zwiedzaj,pomylki,selektor,licz,bezWpisu,urwane,pola,POMIN}};
