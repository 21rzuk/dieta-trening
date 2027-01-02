// Tester Szlifu: zwiedza wszystkie ekrany, robi codzienne rzeczy z zegarkiem, klika na oślep jako pięć osób i liczy błędy oraz niewygody. Niczego nie trzeba wcześniej uruchamiać.
//   node tests/tester                     raport w tests/tester/wynik/raport.html, porównany z ostatni.json
//   node tests/tester --zapisz            zapamiętuje wynik jako punkt odniesienia
//   node tests/tester --tylko=zadania     część: ekrany, zadania, dwa-razy, pola, losowo, zapis, miesiac (można kilka po przecinku; --dwa to samo co --tylko=ekrany)
//   node tests/tester --folder=/inna/wersja   albo --url=http://localhost:8123/   bada inną wersję niż ta obok
//   --razem=folder1,folder2   składa wyniki części puszczonych osobno (OUT każdej z nich) w jeden raport; z --zapisz także w punkt odniesienia
//   --po=folder   zwiedzanie następnych osób: tylko to, czego nie sprawdziła część z tego folderu (OUT osoby „wszystko”); z --tylko=pola od razu złe liczby w polach, które ona znalazła
//   --tylko=miesiac --dni=28 --osoba=dieta   cztery tygodnie życia dzień po dniu (miesiac.js), z --ziarno=2 inne; ze --stara=/starsza/wersja w połowie przychodzi aktualizacja
//   --start=en/  wersja angielska;  --osoba=nauka,zakupy  tylko te osoby w zwiedzaniu ekranów i w losowym klikaniu
//   --poziom=3  zwiedza tylko to, do czego dochodzi się w tylu stuknięciach;  --lekko  sama mapa ekranów i przycisków, bez sprawdzania (do porównania dwóch wersji: mozna.js)
//   --bez-szukania  gdy znane drogi do zadania nie działają, od razu mówi, że się nie udało, zamiast przez trzy minuty szukać nowej
//   --kroki=1000 --ziarno=7  dłuższe klikanie inną drogą;  --dzien=2026-12-24  inny dzień (święta);  --tekst=23  „Większy tekst” z iPhone'a (17 to zwykły);  --ekran=320x568  wszyscy na takim telefonie (tyle ma iPhone SE z powiększonym ekranem);  --rowno=3  mniej naraz na słabszym komputerze;  --czas=150  po tylu sekundach zwiedzanie kończy się raportem z tego, co zdążyło;  OUT=folder  gdzie raport
// Kod wyjścia 1, gdy jest błąd, którego nie było w ostatni.json. Czas aplikacji stoi (zegar.js), więc to samo ziarno daje tę samą drogę klikania.
const fs=require('fs'),path=require('path'),osoby=require('./osoby'),telefon=require('./telefon'),ekrany=require('./ekrany'),zadania=require('./zadania'),pliki=require('./pliki'),raport=require('./raport'),miesiac=require('./miesiac'),{sens,roznica,bezId,zleDane,bezProduktow}=require('./dane');
const arg=(n,d)=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a?a.slice(n.length+3):d};
const KROKI=+arg('kroki',450),ROWNO=+arg('rowno',6),ZIARNO=+arg('ziarno',1),CZESCI=arg('tylko',process.argv.includes('--dwa')?'ekrany':'').split(',').filter(Boolean),robi=x=>!CZESCI.length||CZESCI.includes(x);
const OUT=process.env.OUT||path.join(__dirname,'wynik'),BAZA=path.join(__dirname,'ostatni.json'),NOW=+new Date(arg('dzien','2026-12-21')+'T18:00:00'),RAZEM=arg('razem',''),dzien=now=>n=>{const d=new Date(now);d.setDate(d.getDate()+n);return osoby.iso(d)};

// Każda reguła: rodzaj (blad, niewygoda, drobiazg) i nazwa do raportu
const REGULY={
  'wyjatek':['blad','Błąd w kodzie po stuknięciu'],'zly-tekst':['blad','NaN, undefined albo null na ekranie'],'zle-dane':['blad','Zepsute dane w zapisie'],'zgubione-dane':['blad','Po ponownym otwarciu dane są inne'],
  'cofnij':['blad','„Cofnij” nie przywraca stanu'],'wstrzykniety-html':['blad','Nazwa wpisana przez użytkownika działa jak kod'],'zadanie-nieudane':['blad','Codziennej rzeczy nie da się zrobić'],
  'pusty-ekran':['blad','Aplikacja nie startuje, pusty ekran'],'bez-internetu':['blad','Bez internetu aplikacja się nie otworzy'],
  'wyjscie':['blad','Aplikacja znika z ekranu'],
  'przewija-sie-w-bok':['blad','Strona ucieka w bok'],
  'inny-dzien':['blad','Wpis trafia do innego dnia'],'stary-dzien':['blad','Na ekranie stoi nie ten dzień'],'zly-posilek':['blad','Wpis trafia do innego posiłku'],'nie-zapisane':['blad','Stuknięte, a w zapisie tego nie ma'],'sama-zmiana':['blad','Wpisy zmieniają się, gdy nikt nic nie robi'],
  'inna-liczba':['blad','Zapisało się co innego, niż stało na przycisku'],'inne-kalorie':['blad','Na przycisku inne kalorie niż w zapisie'],'kolko':['blad','Kółko na Diecie nie zgadza się z listą'],'dawny-trening':['blad','Zmienia się dawny trening'],'dwa-treningi':['blad','Trwają dwa treningi naraz'],'zly-plan':['blad','Plan zmienił się sam'],
  'zasada':['blad','Złamana zasada, ustalona przy wcześniejszym zgłoszeniu'],'dwa-razy':['blad','Szybkie podwójne stuknięcie włącza coś, czego nikt nie wybrał'],'martwe':['niewygoda','Stuknięcie nic nie robi'],'zasloniete':['niewygoda','Przycisk zasłonięty przez coś innego'],'absurd':['niewygoda','Aplikacja przyjmuje absurdalną liczbę bez pytania'],'wolno':['niewygoda','Reakcja wolniejsza niż 0,4 s'],
  'pod-komunikatem':['niewygoda','Stuknięcie w komunikat wpisuje to, co jest pod nim'],
  'komunikat-zaslania':['niewygoda','Komunikat leży na przycisku, którego nie da się spod niego wysunąć'],
  'komunikat-przeszkadza':['niewygoda','Następny krok zasłania komunikat i trzeba czekać, aż zniknie'],
  'za-duzo-stukniec':['niewygoda','Codzienna rzecz wymaga za dużo ruchów'],'dluzej-niz-bylo':['niewygoda','Codzienna rzecz trwa dłużej niż w poprzedniej wersji'],'bardzo-maly-przycisk':['niewygoda','Bardzo małe pole dotyku (poniżej 36 px)'],'uciety-tekst':['niewygoda','Ucięty tekst'],'wychodzi-poza-ekran':['niewygoda','Tekst wychodzi poza ekran'],
  'slaby-kontrast':['niewygoda','Słabo widoczny tekst'],'ios-powieksza-ekran':['niewygoda','iPhone przybliży ekran przy pisaniu'],'przycisk-pod-krawedzia':['niewygoda','Główny przycisk schowany pod krawędzią'],'pod-dolnym-paskiem':['niewygoda','Przycisk pod dolnym paskiem'],'schowane-pod-pulpitem':['niewygoda','Ekran wygląda na cały, a coś stoi pod pulpitem'],'pod-zegarem':['niewygoda','Przycisk pod zegarem i wyspą iPhone’a'],'pod-klawiatura':['niewygoda','Klawiatura zasłania pole albo zapis'],
  'maly-przycisk':['drobiazg','Pole dotyku poniżej 44 px (zalecenie Apple)'],'drobny-tekst':['drobiazg','Tekst mniejszy niż 11,5 px'],'przycisk-bez-nazwy':['drobiazg','Przycisk bez nazwy dla czytnika ekranu'],'pole-bez-nazwy':['drobiazg','Pole bez nazwy dla czytnika ekranu'],
  'urwany-zapis':['blad','Telefon zabija Szlif w trakcie zapisu i wpis ginie'],'glos-schowany-podpis':['niewygoda','VoiceOver nie przeczyta podpisu, bo rzecz jest przed nim schowana'],
  'glos-bez-nazwy':['niewygoda','VoiceOver nie powie, co to jest'],'glos-bez-slow':['niewygoda','VoiceOver powie sam znak albo liczbę'],'glos-ta-sama-nazwa':['drobiazg','VoiceOver mówi to samo o różnych rzeczach'],'glos-nie-przycisk':['drobiazg','VoiceOver nie powie, że da się to stuknąć'],'okno-bez-nazwy':['drobiazg','VoiceOver nie powie, jakie okno się otworzyło'],'glos-gubi-napis':['niewygoda','VoiceOver nie powie tego, co widać na przycisku'],'glos-pod-oknem':['niewygoda','VoiceOver wchodzi pod otwarte okno'],'obraz-bez-nazwy':['drobiazg','Obraz bez opisu'],
  'dlugie-przewijanie':['drobiazg','Bardzo długi ekran'],'sciana-tekstu':['drobiazg','Ściana tekstu'],
};
// po angielsku „egg”: polską nazwę wersja angielska sama tłumaczy przy następnym otwarciu, co wyglądałoby na zmianę danych po „Cofnij”
const TEKSTY=[arg('start','').startsWith('en')?'egg':'jajko','skyr','Żółć','kurczak pieczony z ryżem i warzywami na parze w sosie własnym','<img src=x onerror="window.__xss=1">','🍕','  ','"\'&','a'],LICZBY=['82,5','8','0','','-5','99999','12.5','abc','1,2,3','100'];

const znalezione=new Map(),widziane=new Map(),podsumowanie=[],losowe=new Set();let akcje=0,tel;
async function zglos(p,o,regula,ekran,el,opis,kroki,n){
  const key=regula==='wyjatek'?regula+'|'+opis.slice(0,80):regula+'|'+el,z=znalezione.get(key);
  if(z){z.ile++;if(!z.ekrany.includes(ekran))z.ekrany.push(ekran);if(!z.osoby.includes(o.id))z.osoby.push(o.id);return}
  const x={key,regula,rodzaj:REGULY[regula][0],el,opis,ekrany:[ekran],osoby:[o.id],ile:1,kroki:kroki.slice(-9),zrzut:''};znalezione.set(key,x);
  try{await p.evaluate(n=>__T.ramka(n),n==null?-1:n);x.zrzut=(await p.screenshot({type:'jpeg',quality:60})).toString('base64');await p.evaluate(()=>__T.bezRamki())}catch(e){}
}
// najwyżej ROWNO rzeczy naraz: najpierw ekrany i zadania, a losowe klikanie wypełnia przerwy
const czeka=[[],[]];let trwa=0;const dalej=()=>{while(trwa<ROWNO){const f=czeka[0].shift()||czeka[1].shift();if(!f)return;trwa++;f().finally(()=>{trwa--;dalej()})}};
const rob=(f,tlo=0)=>new Promise((ok,zle)=>{czeka[tlo].push(()=>f().then(ok,zle));dalej()});

// ---- losowe klikanie: osoba klika i wpisuje byle co, a po każdym kroku sprawdzamy ekran i zapis ----
const BEZ_ZMIAN=new Set(['today','upCheckNow','','setSel','gset','pmul','upNow']); // stuknięcia, po których nic nie musi się zmienić
const NIE_RUSZAJ=new Set(['wipe','upNow','upCheckNow','lang','grajP']); // usuwanie wszystkiego, aktualizacja, płyty i zmiana języka mają osobne testy
const gotowe=async p=>{if(await p.evaluate(()=>{const a=document.activeElement;if(!a||a===document.body)return 0;a.blur();return 1}))await tel.krok(p,130)}; // „Gotowe” na klawiaturze
async function klikaj(o,nr){
  let z=ZIARNO*1e4+nr*97+1;const los=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},wyb=l=>l[Math.floor(los()*l.length)];
  const p=await rob(()=>tel.otworz(o),1),lA={},lK={},kroki=[],zbadane=new Set(),poprz=new Set(zleDane(await tel.czytaj(p)).map(x=>x.join('|')));let wArk=0,ostEkran='';
  const jeden=async k=>{
    if(!await p.evaluate(()=>!!window.__T&&__T.jest()).catch(()=>false)){await tel.jest(p);if(!await p.evaluate(()=>__T.jest()).catch(()=>false)){await zglos(p,o,'wyjscie',ostEkran,'strona','aplikacja znika, a na jej miejscu jest '+p.url().replace(tel.URL0,''),kroki);await tel.wroc(p);return}}
    const ekran=await p.evaluate(()=>__T.ekran());widziane.set(ekran,(widziane.get(ekran)||new Set()).add(o.id));
    if(!zbadane.has(ekran)){zbadane.add(ekran);await gotowe(p);await tel.krok(p,350);
      for(const u of await p.evaluate(()=>__T.niewygody()))await zglos(p,o,u.regula,ekran,u.el,(u.txt?`„${u.txt}”: `:'')+u.opis,kroki,u.n)}
    wArk=ekran===ostEkran&&ekran.startsWith('Arkusz')?wArk+1:0;ostEkran=ekran;
    let L=(await p.evaluate(()=>__T.lista())).filter(x=>!x.ext&&!NIE_RUSZAJ.has(x.a)&&x.type!=='file'&&!x.ro);
    if(wArk>14)L=L.filter(x=>x.a==='close');if(!L.length)return tel.odNowa(p);
    const waga=x=>1/(1+(lA[x.a||x.id||x.sig]||0))**1.4/(1+(lK[x.sig+x.txt]||0));let s=los()*L.reduce((a,x)=>a+waga(x),0);const c=L.find(x=>(s-=waga(x))<=0)||L[L.length-1],kto=c.a||c.id||c.sig;
    lA[kto]=(lA[kto]||0)+1;if(c.a)losowe.add(c.a);lK[c.sig+c.txt]=(lK[c.sig+c.txt]||0)+1;akcje++;
    if(/^(INPUT|TEXTAREA)$/.test(c.tag)&&await p.evaluate(()=>__Z.jedzie()))await tel.krok(p,120); // do pola nikt nie sięga w jednej dziesiątej sekundy po „Zapisz”, gdy ekran sam jedzie do złej liczby
    let cel=await p.evaluate(i=>__T.cel(i),c.i);if(!cel)return;if(cel.zaslania==='klawiatura'){await gotowe(p);cel=await p.evaluate(()=>__T.cel());if(!cel)return;kroki.push('schowaj klawiaturę')}if(/^komunikat/.test(cel.zaslania)){await tel.krok(p,6500);cel=await p.evaluate(()=>__T.cel());if(!cel)return}
    const przed=await p.evaluate(()=>[__T.odcisk(),__T.toast()]),stan0=sens(await tel.czytaj(p)),opis=`${ekran}: ${c.sig}${c.txt?' „'+c.txt.slice(0,30)+'”':''}`;
    if(cel.zaslania){await tel.krok(p,350);cel=await p.evaluate(()=>__T.cel());if(!cel)return} // zegar przerwy gaśnie po zamknięciu 0,2 s i już wtedy przepuszcza palec
    if(cel.zaslania){kroki.push(opis);return zglos(p,o,'zasloniete',ekran,c.sig,`„${c.txt}”: na wierzchu jest ${cel.zaslania}`,kroki)}
    if(c.tag==='SELECT'){const n=await p.evaluate(()=>__T.ruszona.options.length);await p.evaluate(j=>{const e=__T.ruszona;e.selectedIndex=j;e.dispatchEvent(new Event('change',{bubbles:true}))},Math.floor(los()*n));kroki.push(opis+' → inna opcja');await tel.krok(p,90)}
    else if(c.tag==='PAS-N'&&los()<.7){const n=wyb([-9,-3,-1,1,2,6,14]);await p.evaluate(dx=>__T.ciag('',dx),n*12+Math.sign(n)*7);kroki.push(opis+` → przesuń o ${n}`);await tel.krok(p,300)}
    else if(c.tag==='INPUT'||c.tag==='TEXTAREA'){const v=wyb(/numeric|decimal/.test(c.mode)?LICZBY:TEKSTY);await tel.dotknij(p,cel.x,cel.y,40);
      if(await p.evaluate(()=>document.activeElement===__T.ruszona)){await p.evaluate(()=>__T.ruszona.select&&__T.ruszona.select());await p.keyboard.press('Delete');await p.keyboard.type(v);if(o.iphone){const zakryte=()=>p.evaluate(()=>__T.nadKlawiatura());await tel.krok(p,120);let Z=await zakryte();if(Z.length){await tel.krok(p,700);Z=await zakryte()} // arkusz przewija się do pola płynnie, więc pierwszy pomiar bywa za wczesny
        for(const u of Z)await zglos(p,o,'pod-klawiatura',ekran,u.el,u.opis,[...kroki,opis])}if(!o.iphone||los()<.5)await gotowe(p)}kroki.push(opis+` → wpisz „${v}”`);await tel.krok(p,90)}
    else{await tel.dotknij(p,cel.x,cel.y);kroki.push(opis)}
    let po=await p.evaluate(()=>[__T.odcisk(),__T.toast()]);
    if(po[0]===przed[0]&&!c.on&&c.tag==='BUTTON'&&!c.uchwyt&&!BEZ_ZMIAN.has(c.a)){await tel.krok(p,500);po=await p.evaluate(()=>[__T.odcisk(),__T.toast()]);
      if(po[0]===przed[0]&&!p.bledy.length){przed[0]=await p.evaluate(()=>__T.bezKursora());const c2=await p.evaluate(()=>{const e=__T.ruszona;if(!e||!e.isConnected)return null;const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]});if(c2)await tel.dotknij(p,...c2,400);po=await p.evaluate(()=>[__T.odcisk(),__T.toast()])} // druga próba: człowiek też stuka jeszcze raz
      if(po[0]===przed[0]&&!p.bledy.length&&kroki[kroki.length-2]!==opis&&!await p.evaluate(()=>__T.naGranicy()))await zglos(p,o,'martwe',ekran,c.sig,`„${c.txt}”`,kroki)}
    for(const e of p.bledy.splice(0))await zglos(p,o,'wyjatek',ekran,c.sig,e,kroki);
    const teraz=await p.evaluate(()=>[__T.ekran(),__T.zlyTekst(),window.__xss,__T.wolne.splice(0),document.documentElement.scrollWidth-innerWidth]);
    for(const t of teraz[1])await zglos(p,o,'zly-tekst',teraz[0],t.el,t.txt,kroki);
    if(teraz[2]){await zglos(p,o,'wstrzykniety-html',teraz[0],c.sig,'kod z nazwy został wykonany',kroki);await p.evaluate(()=>{delete window.__xss})}
    for(const[ms,sig,txt]of teraz[3])if(ms>400)await zglos(p,o,'wolno',ekran,sig,`„${txt}”: ${ms} ms`,kroki);
    if(teraz[4]>1)await zglos(p,o,'przewija-sie-w-bok',teraz[0],'strona',`o ${teraz[4]} px`,kroki);
    let st=await tel.czytaj(p);const zle=()=>zleDane(st).filter(x=>!poprz.has(x.join('|')));if(zle().length){await gotowe(p);st=await tel.czytaj(p)} // liczba w trakcie pisania jeszcze się nie liczy: aplikacja poprawia ją po wyjściu z pola
    for(const x of zle()){poprz.add(x.join('|'));await zglos(p,o,x[0],ekran,c.sig,x[1],kroki)}
    // „Cofnij” ma wrócić dokładnie do stanu sprzed stuknięcia
    if(po[1].n>przed[1].n&&po[1].cofnij&&po[1].on&&sens(st)!==stan0&&los()<.5){await tel.krok(p,250);const pasek=()=>p.evaluate(()=>{const b=document.querySelector('#toast button'),r=b.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,h=document.elementFromPoint(x,y);return r.width?{x,y,klaw:!!h&&h.id==='klaw'}:null});let r=await pasek();if(r&&r.klaw){await zglos(p,o,'pod-klawiatura',ekran,'#toast','„Cofnij” jest pod klawiaturą',kroki);await gotowe(p);r=await pasek()}
      if(r){await tel.dotknij(p,r.x,r.y,120);kroki.push('Cofnij');
      const wrocil=sens(await tel.czytaj(p)),bez=x=>/^(save(Food|Portion)|etyAdd)$/.test(c.a)?bezProduktow(x):x; // własny produkt i produkt z bazy online zostają na liście, cofa się tylko wpis
      if(bez(bezId(wrocil))!==bez(bezId(stan0)))await zglos(p,o,'cofnij',ekran,c.sig,`po „${po[1].txt.slice(0,50)}” różni się: ${roznica(stan0,wrocil)}`,kroki)}}
    if(k%30===29){const a=sens(await tel.czytaj(p));await tel.odNowa(p);const c2=sens(await tel.czytaj(p));kroki.push('zamknięcie i ponowne otwarcie');
      const stary=new Set(Object.entries(JSON.parse(a).workouts||{}).filter(([,w])=>!w.end&&w.start<NOW-4*36e5).map(([id])=>id)),bez=x=>{const s=JSON.parse(x);s.workouts=Object.fromEntries(Object.entries(s.workouts||{}).filter(([id])=>!stary.has(id)));return JSON.stringify(s)}; // trening bez ruchu od 4 godzin aplikacja sama kończy przy starcie
      if(bez(a)!==bez(c2))await zglos(p,o,'zgubione-dane',ekran,'start',`różni się: ${roznica(bez(a),bez(c2))}`,kroki)}
  };
  for(let k=0;k<KROKI;k++)await rob(()=>jeden(k),1).catch(e=>console.log(`${o.id}, krok ${k}: ${e.message.split('\n')[0]} (${kroki.slice(-1)})`));
  podsumowanie.push({id:o.id,opis:o.opis,ekran:o.ekran.join('×'),kroki:KROKI,ekranow:zbadane.size});await tel.zamknij(p)}

// ---- zadania z zegarkiem: prawdziwy dotyk, klawiatura iPhone'a i każda znana droga ----
// m.spokoj: przed każdym stuknięciem 0,32 s przerwy. Szlif przez 0,3 s po zmianie ekranu nie przyjmuje drugiego stuknięcia w to samo miejsce, a arkusz doczytany z pliku potrafi wjechać na sam koniec czekania
async function przejdz(p,droga,m,dwa){m.slad=[];for(const krok of droga){if(m.spokoj)await tel.krok(p,320);m.slad.push(await p.evaluate(()=>__T.ekran())+': '+krok);const[s0,v]=Array.isArray(krok)?krok:[krok],s=s0.replace(/^\?/,''),wez=()=>p.evaluate(s=>{const e=__T.wez(s);if(!e)return null;const r=e.getBoundingClientRect(),widac=r.top>=0&&r.bottom<=innerHeight;return{...__T.cel(),widac,ma:document.activeElement===e,pole:/INPUT|TEXTAREA/.test(e.tagName)}},s);
    let c=await wez();const poKomunikacie=async trwa=>{m.czekanie=s;for(let i=0;i<14&&trwa();i++){await tel.krok(p,500);m.czekal=(m.czekal||0)+.5;c=await wez()}}; // czeka tyle, ile naprawdę trwa komunikat, najwyżej 7 s
    if(!c&&s!==s0)continue;if(!c&&(await p.evaluate(()=>__T.toast())).on)await poKomunikacie(()=>!c);if(!c)throw new Error(`nie ma ${s}`);if(c.zaslania==='klawiatura'){await gotowe(p);c=await wez()}if(/^komunikat/.test(c.zaslania))await poKomunikacie(()=>/^komunikat/.test((c||{}).zaslania));if(!c)throw new Error(`nie ma ${s}`);if(c.zaslania)throw new Error(`${s} zasłania ${c.zaslania}`);if(!c.widac)m.przewiniecia++;
    if(typeof v==='number'){await p.evaluate(dx=>__T.ciag('',dx),v*12+Math.sign(v)*7);m.ruchy++;await tel.krok(p,400);continue}
    if(v===undefined){if(dwa)await tel.dotknij(p,c.x,c.y,dwa,1);await tel.dotknij(p,c.x,c.y,640);m.ruchy++;continue}
    if(!c.ma){await tel.dotknij(p,c.x,c.y,640);m.ruchy++;if(!await p.evaluate(()=>document.activeElement===__T.ruszona))throw new Error(`${s} nie dostaje kursora`)}
    await p.evaluate(()=>__T.ruszona.select());await p.keyboard.type(v);m.znaki+=v.length;await tel.krok(p,1200)}}
// od 1.61.1 tekst, który ktoś właśnie pisał, przeżywa zamknięcie strony przez iPhone'a
const maSzkice=async()=>/fit\.szkic/.test(arg('url','')?await fetch(new URL('ui/app.js',arg('url',''))).then(r=>r.text()).catch(()=>''):fs.readFileSync(path.join(arg('folder',path.join(__dirname,'../..')),'ui/app.js'),'utf8'));
async function naCzas(E,O){const ktore=arg('zadanie','').split(',').filter(Boolean),kto=new Map(),oGodz=(id,h)=>{const k=id+h;if(!kto.has(k)){const o=O.find(x=>x.id===id);kto.set(k,h?{...o,now:new Date(o.now).setHours(h,0,0,0)}:o)}return kto.get(k)};
  return Promise.all(zadania(dzien(NOW),tel.en).filter(t=>!ktore.length||ktore.includes(t.id)).map(async t=>{const o=oGodz(t.osoba,t.godz),proby=[];
  const D=t.drogi.map(droga=>rob(async()=>{const p=await tel.otworz(o),m={ruchy:0,znaki:0,przewiniecia:0};let ok=false,e='';try{await przejdz(p,t.przygotuj||[],{});const gotowe=async()=>t.cel(await tel.czytaj(p),p);ok=await gotowe();if(!ok){await przejdz(p,droga,m);ok=await gotowe();if(!ok)e='droga działa, ale w zapisie nie ma tego, co trzeba'}}catch(x){e=x.message.split('\n')[0]}if(!ok&&ktore.length){fs.writeFileSync(path.join(OUT,t.id+'.jpg'),await p.screenshot({type:'jpeg',quality:70}));console.log(`${t.id}: ${e}. Ślad: ${(m.slad||[]).join(' → ')}. Zrzut: ${path.join(OUT,t.id+'.jpg')}`)}await tel.zamknij(p);return{ok,e,...m,razem:m.ruchy+m.znaki}}));
  proby.push(...await Promise.all(D));let naj=proby.filter(x=>x.ok).sort((a,b)=>a.razem-b.razem||!!a.czekanie-!!b.czekanie)[0],nowa='';
  if(!naj&&!process.argv.includes('--bez-szukania')){const w=await E.zwiedzaj(o,{start:(t.przygotuj||[]).map(k=>({typ:'stuk',k:'css:'+k.replace(/^\?/,''),txt:k,moze:k[0]==='?'})),cel:t.cel,glebokosc:4,wpisz:x=>x.liczba?t.liczba:t.tekst});if(w){const k=w.kroki.slice((t.przygotuj||[]).length);nowa=JSON.stringify(k.map(E.selektor));naj={ok:true,ruchy:k.length+k.filter(x=>x.typ==='pole').length,znaki:k.reduce((a,x)=>a+(x.typ==='pole'?x.v.length:0),0),przewiniecia:0};naj.razem=naj.ruchy+naj.znaki}}
  const r={id:t.id,nazwa:t.nazwa,limit:t.limit,ok:!!naj,...(naj||{ruchy:0,znaki:0,przewiniecia:0,razem:0}),nowa,e:proby.map(x=>x.e).filter(Boolean)};
  if(nowa)console.log(`zadanie „${t.id}”: znane drogi nie działają (${r.e.join('; ')}). Znalazłem nową, do wklejenia w zadania.js: ${nowa}`);
  if(naj&&naj.czekanie)await rob(async()=>{const p=await tel.otworz(o);await zglos(p,o,'komunikat-przeszkadza','Zadanie',t.id,`${t.nazwa}: krok „${naj.czekanie}” czeka ${String(naj.czekal).replace('.',',')} s`,[]);await tel.zamknij(p)});
  if(!naj||razemZaDuzo(r))await rob(async()=>{const p=await tel.otworz(o);await(naj?zglos(p,o,'za-duzo-stukniec','Zadanie',t.id,`${t.nazwa}: ${r.razem}, cel ${t.limit}`,[]):zglos(p,o,'zadanie-nieudane','Zadanie',t.id,`${t.nazwa}: ${r.e.join('; ')}`,[]));await tel.zamknij(p)});
  return r}))}
const razemZaDuzo=r=>r.razem>r.limit;

// ---- Dwa szybkie stuknięcia w każdy przycisk z codziennych zadań. Palec często stuka drugi raz, gdy ekran już się zmienił, a wtedy trafia w to, co jest pod nim: wiersz niżej, pole, następny arkusz ----
// Po drugim stuknięciu ma być dokładnie to, co po jednym: ten sam zapis, ten sam ekran i żadnej nowej klawiatury (poza polem szukania w „Dodaj”, bo tam i tak zaraz się pisze; przełącznik od drgań też jest polem, ale klawiatury nie wysuwa, a Safari przyciąga do niego palec z sąsiedztwa). Zwiedzanie ekranów robi to samo, ale na jednym telefonie i o ile starczy czasu, a „Start” psuł pierwszą serię tylko na wąskim
const ODSTEP=120,SZEROKOSCI=[[320,568],[390,844]],DWA_TO_ZGODA=/finish/; // „Zakończ” przy nieodhaczonych seriach: drugie stuknięcie jest odpowiedzią na pytanie
const X='#sheet .top [data-a=close]',TR='[data-a=tab][data-t=trening]',ST='[data-a=startT],[data-a=start][data-id]',DZ='[data-a=copyDay],[data-a=prop][data-m="d"]';
const POZA=[['dieta',...['settings','add','kal','setGoal'].map(a=>[`[data-a=${a}]`,X]),['[data-a=dkSel][data-k=zak]','[data-a=zak]',X],[DZ,'[data-a=editItem]','[data-a=delItem]'],[DZ,'[data-a=editItem]','[data-a=savePortion]']],
  ['trening',...['trPlus','tzMow','seriePt'].map(a=>[TR,`[data-a=${a}]`,X]),[ST,'[data-a=tick]','[data-a=restSkip]'],[ST,'[data-a=tick]','[data-a=exMenu]',X],[ST,'[data-a=exMenu]','[data-a=exSwapSave]']]].flatMap(([osoba,...L])=>L.map(d=>({id:d.slice(-2).join(' '),nazwa:'Codzienne stuknięcia',osoba,drogi:[d],cel:()=>true,poza:1}))); // krzyżyk arkusza stoi tam, gdzie pod spodem zębatka, a „Pomiń” znika spod palca razem z paskiem
async function dwaRazy(O){const W=new Map(),osoba=(t,e)=>{const k=t.osoba+t.godz+e;if(!W.has(k)){const o=O.find(x=>x.id===t.osoba);W.set(k,{...o,ekran:e,...(o.iphone?{iphone:Math.round(o.iphone*e[0]/o.ekran[0])}:{}),...(t.godz?{now:new Date(o.now).setHours(t.godz,0,0,0)}:{})})}return W.get(k)};
  const stan=async p=>({s:bezId(sens(await tel.czytaj(p))),...await p.evaluate(()=>({e:__T.ekran().replace(', otwarta klawiatura',''),k:(e=>!!e&&e.matches('textarea,input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=button])')&&e.id!=='q')(document.activeElement)}))}),juz=new Set(),L=[...zadania(dzien(NOW),tel.en),...POZA],bylo=new Set();let ile=0;
  await Promise.all(L.flatMap(t=>SZEROKOSCI.flatMap(e=>t.drogi.map(async droga=>{const o=osoba(t,e),pocz=t.przygotuj||[],od=async()=>{const p=await tel.otworz(o);await przejdz(p,pocz,{});return p},po=[];
    await rob(async()=>{const p=await od().catch(()=>null);if(!p)return;try{if(!t.poza&&await t.cel(await tel.czytaj(p),p))return;po.push(await stan(p));for(const k of droga){await przejdz(p,[k],{spokoj:1});po.push(await stan(p))}if(await t.cel(await tel.czytaj(p),p))bylo.add(t.id);else po.length=0}catch(x){po.length=0}finally{await tel.zamknij(p)}});
    if(po.length)await Promise.all(droga.map((k,i)=>{const id=[e,t.osoba,t.godz,pocz.join(),droga.slice(0,i+1).join()].join('|');if(Array.isArray(k)||DWA_TO_ZGODA.test(k)||juz.has(id)||droga.indexOf(k)<i)return;juz.add(id);ile++;
      return rob(async()=>{let a=po[i+1],p,b,bl,kl,zle; // różnica liczy się dopiero, gdy wyjdzie drugi raz: czasem zawodziło jedno stuknięcie, wzorzec, a nie dwa
        for(let proba=0;;proba++){p=await od();await przejdz(p,droga.slice(0,i),{spokoj:1});await przejdz(p,[k],{spokoj:1},ODSTEP);b=await stan(p);bl=p.bledy[0];kl=b.k&&!a.k;zle=a.s!==b.s||a.e!==b.e||kl||bl;if(!zle||bl||proba)break;await tel.zamknij(p);p=await od();await przejdz(p,droga.slice(0,i+1),{spokoj:1});a=await stan(p);await tel.zamknij(p)}
        if(zle)await zglos(p,o,'dwa-razy',po[i].e,k,`${t.nazwa}, ekran ${e.join('×')}: ${bl||[a.s!==b.s?'w zapisie '+roznica(a.s,b.s):'',a.e!==b.e?`na ekranie ${b.e} zamiast ${a.e}`:'',kl?'otwiera się klawiatura':''].filter(Boolean).join(', ')}`,[...pocz,...droga.slice(0,i)].map(String).concat(k+', dwa razy w ciągu '+ODSTEP+' ms'));await tel.zamknij(p)})}))}))));
  const brak=L.filter(t=>!bylo.has(t.id)&&t.drogi.some(d=>d.some(k=>!Array.isArray(k)))).map(t=>t.id);console.log(`Podwójne stuknięcia: ${ile}${brak.length?', nie dało się dojść do: '+brak.join(', '):''}`)}

// ---- Uszkodzony zapis nie może zostawić pustego ekranu: człowiek traci wtedy dostęp do wszystkich wpisów ----
async function uszkodzone(){const D=dzien(NOW),Z=[['urwany plik zapisu','{"days":{"2026-12-20":{"id":'],['dzień bez listy posiłków',{days:{[D(-1)]:{id:D(-1),weight:81}}}],['trening bez listy ćwiczeń',{workouts:{a:{id:'a',date:D(-1),start:NOW-864e5,end:NOW-8e7,name:'Góra'}}}],
    ['plan bez listy ćwiczeń',{routines:{a:{id:'a',name:'Góra',d:1}}}],['posiłek bez nazwy',{days:{[D(-1)]:{id:D(-1),items:[{id:'a',meal:0,g:100,kcal:100}]}}}]];
  await Promise.all(Z.map(([nazwa,stan])=>rob(async()=>{const o={id:'zapis',ekran:[390,844],tryb:'light',now:NOW,stan:typeof stan==='string'?stan:JSON.stringify({...stan,savedAt:NOW-6e4})},p=await tel.otworz(o),e=[...p.bledy];
    for(const t of await p.evaluate(()=>[...document.querySelectorAll('#nav [data-t]')].map(x=>x.dataset.t))){await p.evaluate(t=>{const b=document.querySelector(`#nav [data-t="${t}"]`);if(b)b.click()},t);await tel.krok(p,100)}e.push(...p.bledy);
    if(e.length||!await p.evaluate(()=>__T.jest()))await zglos(p,o,'pusty-ekran','Start: '+nazwa,'uszkodzony zapis','jeden niepełny wpis w kopii i nic się nie pokazuje. Aplikacja sama takich wpisów nie tworzy, ale kopia poprawiona ręcznie albo z innego programu może je mieć',['Otwórz aplikację z zapisem: '+nazwa+' ('+e[0]+')']);await tel.zamknij(p)})))}

// ---- Cztery tygodnie życia dzień po dniu: telefon wraca z kieszeni zamiast otwierać się od nowa, wieczorem zostaje byle jaki ekran, a po każdej rzeczy zgadza się zapis (miesiac.js). Zaczyna tydzień przed --dzien, więc zwykle są w nich święta ----
const ZYJE=['wszystko','dieta','nowa'],MIES=[];
async function zycie(){const T0=new Date(NOW);T0.setDate(T0.getDate()-7);T0.setHours(7,0,0,0);const kto=arg('osoba','')&&CZESCI.includes('miesiac')?arg('osoba','').split(','):ZYJE,L=osoby(+T0),brak=kto.filter(k=>!L.some(o=>o.id===k));
  if(brak.length)throw Error(`w miesiącu nie ma osoby ${brak.join(', ')}, są: ${L.map(o=>o.id).join(', ')}`);
  await Promise.all(L.filter(o=>kto.includes(o.id)).map(o=>rob(async()=>{const w=await miesiac({tel,osoba:o,dni:+arg('dni',28),ziarno:ZIARNO,szkice:!process.argv.includes('--bez-zamykania')&&await maSzkice(),zglos});MIES.push({...w,bledy:w.bledy.length});console.log(`Dzień po dniu, ${w.osoba}: dni ${w.dni}${tel.stara?`, połowa na ${tel.stara}`:''}, wpisane rzeczy ${w.rzeczy}, treningi ${w.treningi}, stuknięcia ${w.stukniec}`+(process.argv.includes('-v')?'. '+Object.entries(w.licz).map(([k,v])=>k+' '+v).join(', '):''))})))}

// ---- Wynik jednego przebiegu albo kilku scalonych (--razem=folder1,folder2): porównanie z punktem odniesienia, raport i wydruk ----
const WSZYSTKO=['ekrany','pola','zadania','dwa-razy','losowo','zapis','miesiac'],suma=(L,f)=>L.reduce((a,x)=>a+f(x),0),zbior=(L,f)=>[...new Set(L.flatMap(f))];
function scal(L){if(new Set(L.map(c=>c.wersja)).size>1)throw new Error('To są wyniki różnych wersji: '+L.map(c=>c.wersja).join(', '));const M=new Map(),mapa={},czasy=new Map(L.flatMap(c=>c.czasy).map(c=>[c.id,c]));
  for(const c of L){for(const z of c.lista){const x=M.get(z.key);if(x){x.ile+=z.ile;for(const k of['ekrany','osoby'])x[k]=zbior([x,z],y=>y[k])}else M.set(z.key,z)}for(const[k,e]of Object.entries(c.mapa))mapa[k]=mapa[k]?{...mapa[k],co:zbior([mapa[k],e],x=>x.co)}:e}
  return{...L[0],mapa,lista:[...M.values()],czasy:[...czasy.values()],osoby:L.flatMap(c=>c.osoby),miesiac:L.flatMap(c=>c.miesiac||[]),urwane:L.flatMap(c=>c.urwane),...Object.fromEntries(['akcje','losowych','sekundy','otwarc'].map(k=>[k,suma(L,c=>c[k])])),...Object.fromEntries(['czesci','ekrany','istnieje','byly','bezWpisu'].map(k=>[k,zbior(L,c=>c[k])]))}}
function koniec(c){fs.mkdirSync(OUT,{recursive:true});if(!RAZEM)fs.writeFileSync(path.join(OUT,'czesc.json'),JSON.stringify(c));if(process.argv.includes('--glos'))fs.writeFileSync(path.join(OUT,'glos.txt'),require('./glos').spis()); // z tego składa się wynik kilku części
  const baza=fs.existsSync(BAZA)?JSON.parse(fs.readFileSync(BAZA,'utf8')):null,R=['blad','niewygoda','drobiazg'],lista=c.lista.filter(z=>z.regula!=='wolno'||z.ile>2); // jedno zacięcie to zwykle komputer testowy, nie aplikacja
  for(const x of c.czasy){x.bylo=baza&&baza.czasy[x.id];if(x.ok&&x.bylo!=null&&x.razem>x.bylo)lista.push({key:'dluzej-niz-bylo|'+x.id,regula:'dluzej-niz-bylo',rodzaj:'niewygoda',el:x.id,opis:`${x.nazwa}: ${x.razem}, było ${x.bylo}`,ekrany:['Zadanie'],osoby:[],ile:1,kroki:[],zrzut:''})}
  const stare=new Set(baza?baza.klucze:[]);lista.sort((a,b)=>R.indexOf(a.rodzaj)-R.indexOf(b.rodzaj)||a.regula.localeCompare(b.regula)||b.ile-a.ile).forEach(z=>z.nowe=!!baza&&!stare.has(z.key));
  const calosc=WSZYSTKO.every(x=>c.czesci.includes(x)||c.czesci.some(y=>y.startsWith(x+':')&&y.includes('wszystko'))),jest=new Set(lista.map(z=>z.key)),zniklo=baza&&calosc?baza.klucze.filter(k=>!jest.has(k)):[],ile=r=>lista.filter(z=>z.rodzaj===r).length;
  // co zniknęło i co doszło od punktu odniesienia: ekrany i przyciski, niezależnie od tego, gdzie teraz stoją
  const E=Object.entries(c.mapa),teraz=zbior(E,([,e])=>e.co).sort(),bE=baza&&baza.ekrany||{},bA=zbior(Object.values(bE),x=>x),roz=(a,b)=>a.filter(x=>!b.includes(x)),ekr=E.map(([k])=>k),zmiany=E.length&&bA.length?{ekranyZniknely:roz(Object.keys(bE),ekr),ekranyDoszly:roz(ekr,Object.keys(bE)),przyciskiZniknely:roz(bA,teraz),przyciskiDoszly:roz(teraz,bA)}:null;
  const nieznane=roz(c.istnieje,c.byly).sort(),w={wersja:c.wersja,ziarno:c.ziarno,czesci:c.czesci,akcje:c.akcje,ekranow:c.ekrany.length,sekundy:c.sekundy,otwarc:c.otwarc,liczby:{blad:ile('blad'),niewygoda:ile('niewygoda'),drobiazg:ile('drobiazg')},baza:baza&&{wersja:baza.wersja,liczby:baza.liczby},zniklo,zmiany,istnieje:c.istnieje.length,nieznane,osoby:c.osoby,miesiac:c.miesiac||[],czasy:c.czasy,ekrany:[...c.ekrany].sort(),mapa:c.mapa,lista};
  fs.writeFileSync(path.join(OUT,'wynik.json'),JSON.stringify({...w,lista:lista.map(({zrzut,...z})=>z)},null,1));fs.writeFileSync(path.join(OUT,'raport.html'),raport(w,REGULY));
  if(process.argv.includes('--zapisz')){if(!calosc)console.log('Punkt odniesienia bez zmian: do --zapisz potrzebny jest cały przebieg albo wszystkie części naraz w --razem.');
    else fs.writeFileSync(BAZA,JSON.stringify({wersja:c.wersja,liczby:w.liczby,czasy:Object.fromEntries(c.czasy.map(x=>[x.id,x.razem])),klucze:lista.filter(z=>z.regula!=='dluzej-niz-bylo').map(z=>z.key).sort(),ekrany:Object.fromEntries(E.sort(([a],[b])=>a<b?-1:1).map(([k,e])=>[k,[...e.co].sort()]))},null,1)+'\n')}
  for(const z of lista)console.log(`${z.nowe?'NOWE ':''}${z.rodzaj} · ${REGULY[z.regula][1]} · ${z.el} · ${z.opis} · ${z.ekrany.slice(0,3).join('; ')} (${z.ile}×)`);
  if(c.czasy.length)console.log('\nZadania (ruchy i znaki): '+c.czasy.map(x=>`${x.id} ${x.ok?x.razem:'NIE'}${x.bylo!=null&&x.bylo!==x.razem?' (było '+x.bylo+')':''}`).join(', '));
  if(zmiany)for(const[k,n]of[['ekranyZniknely','Ekrany, których już nie ma'],['ekranyDoszly','Nowe ekrany'],['przyciskiZniknely','Przyciski, których już nie ma'],['przyciskiDoszly','Nowe przyciski']])if(zmiany[k].length)console.log(`${n} (${zmiany[k].length}): ${zmiany[k].join(', ')}`);
  if(c.bezWpisu.length&&E.length)console.log(`Pola bez własnego tekstu w wpisy.js (dostały 100 albo „test”): ${c.bezWpisu.join(', ')}`);
  if(nieznane.length)console.log(`Przyciski, do których tester nie dotarł (${nieznane.length} z ${c.istnieje.length}): ${nieznane.join(', ')}`);
  if(c.urwane.length)console.log(`Niesprawdzone drogi (${c.urwane.length}): ${c.urwane.slice(0,8).join(' | ')}`);
  const zerwane=c.urwane.filter(u=>!u.includes('zabrakło czasu')).length,niepelny=E.length&&zerwane>Math.max(10,(c.akcje-c.losowych)/20);if(niepelny)console.log(`UWAGA: ${zerwane} dróg się nie powtórzyło, wynik jest niepełny. Najczęściej to usterka testera, a nie aplikacji.`);
  console.log(`\nSzlif ${c.wersja}: błędy ${w.liczby.blad}, niewygody ${w.liczby.niewygoda}, drobiazgi ${w.liczby.drobiazg}. ${E.length?`${E.length} ekranów i ${c.akcje-c.losowych} stuknięć ekran po ekranie, `:''}${c.losowych?c.losowych+' losowych, ':''}${c.sekundy} s.`+(baza?` Nowe od ${baza.wersja}: ${lista.filter(z=>z.nowe).length}${calosc?', zniknęło: '+zniklo.length:''}.`:''));
  process.exit(niepelny||lista.some(z=>z.rodzaj==='blad'&&(z.nowe||!baza))?1:0)}

if(RAZEM)koniec(scal(RAZEM.split(',').map(f=>JSON.parse(fs.readFileSync(path.join(f,'czesc.json'),'utf8')))));
else (async()=>{
  const stara=n=>arg(n,'')&&require('./wersje').folder(arg(n,'')); // folder albo numer wersji, która była na serwerze
  const powrot=stara('powrot');
  const folder=path.resolve(arg('folder',path.join(__dirname,'../..')));tel=await telefon({url:arg('url',''),folder,stara:stara('stara'),start:arg('start',''),tekst:+arg('tekst',0),stuk:arg('stuk',''),zasieg:arg('zasieg',''),ruch:arg('ruch',''),powrot});fs.mkdirSync(OUT,{recursive:true});
  const U=process.argv.includes('--urwany')?require('./urwany')(tel,{zglos,now:NOW,pelna:+arg('pelna',0),powrot,pozniej:+arg('pozniej',0)}):null;
  const EK=arg('ekran','').split('x').map(Number),O=osoby(NOW).map(o=>EK[1]?{...o,ekran:EK,...(o.iphone?{iphone:Math.round(o.iphone*EK[0]/o.ekran[0])}:{})}:o),t0=Date.now(),E=ekrany({tel,rob,zglos,glos:process.argv.includes('--glos')&&require('./glos'),czas:+arg('czas',0),lekko:process.argv.includes('--lekko')}),glebokosc=+arg('poziom',14),mapa=new Map();let czasy=[];const kto=id=>O.find(x=>x.id===id),s=()=>Math.round((Date.now()-t0)/1000);
  const dolacz=m=>{for(const[k,e]of m)if(!mapa.has(k))mapa.set(k,e);else {const M=mapa.get(k);for(const x of e.co)M.co.add(x);for(const x in e.nic)M.nic[x]=Math.min(M.nic[x]??1,e.nic[x]);for(const x in e.gl)if(!M.gl[x]||e.gl[x][0]<M.gl[x][0])M.gl[x]=e.gl[x]}};
  const kopia=L=>new Map([...L].map(([k,v])=>[k,typeof v==='number'?v:{...v,t:new Set(v.t)}])),po=arg('po','')&&JSON.parse(fs.readFileSync(path.join(arg('po',''),'czesc.json'),'utf8')),juz=po?kopia(po.juz):new Map(); // co już sprawdzone
  if(po)for(const[k,x]of po.pola)E.pola.set(k,{...x,o:kto(x.o)});
  if(!arg('url',''))for(const[f,e]of pliki(folder,arg('start','')))await zglos(null,{id:'pliki'},'bez-internetu','Pliki',f,`${f}: ${e}`,[]);
  await Promise.all([
    robi('ekrany')||robi('pola')?(async()=>{const T=arg('osoba',robi('ekrany')?'':'wszystko').split(',').filter(Boolean),z=id=>!T.length||T.includes(id);if(z('wszystko')&&(!po||robi('ekrany')))dolacz(await E.zwiedzaj(kto('wszystko'),{juz,glebokosc}));
      await Promise.all(O.filter(o=>o.id!=='wszystko'&&(o.tylko==='ekrany'||T.length||/^(nowa|balagan)$/.test(o.id))&&z(o.id)).map(async o=>dolacz(await E.zwiedzaj(o,{juz:kopia(juz),glebokosc}))));if(robi('pola'))await E.pomylki()})():0,
    robi('zadania')?naCzas(E,O).then(x=>{czasy=x}):0,robi('dwa-razy')?dwaRazy(O):0,robi('zapis')?uszkodzone():0,robi('miesiac')&&!tel.en?zycie():0,
    ...(robi('losowo')?O.filter(o=>!o.tylko).map((o,nr)=>arg('osoba','')&&!arg('osoba','').split(',').includes(o.id)?0:klikaj(o,nr)):[])]); // --osoba zostawia tę samą drogę, tylko bez pozostałych osób
  if(U)await U.koniec();const kod=mapa.size?tel.kod:'';await tel.stop();
  // przyciski z kodu, których nikt nie zobaczył: tego tester nie sprawdził i trzeba dopisać osobę albo tekst do pola
  // kuchOn i kuchOff są na ekranie „Mów bez otwierania”, którego nie ma, dopóki SKROT w ui/ustawienia.js jest pusty
  const istnieje=[...new Set([...kod.replace(/<label[^>]*>/g,'').matchAll(/data-a=\\?"([A-Za-z]\w*)\\?"/g)].map(m=>m[1]).filter(k=>!/^kuchO(n|ff)$/.test(k)||!/SKROT=''/.test(kod)))];
  koniec({wersja:tel.wersja,ziarno:ZIARNO,czesci:CZESCI.length?arg('osoba','')?CZESCI.map(x=>/^(ekrany|miesiac)$/.test(x)?x+':'+arg('osoba',''):x):CZESCI:WSZYSTKO,akcje:akcje+E.licz.przyciski,losowych:akcje,sekundy:s(),otwarc:tel.otwarc,osoby:podsumowanie,miesiac:MIES,czasy,ekrany:[...new Set([...widziane.keys(),...mapa.keys()])],
    mapa:Object.fromEntries([...mapa].map(([k,e])=>[k,{...e,co:[...e.co]}])),istnieje,byly:[...new Set([...[...mapa.values()].flatMap(e=>[...e.co]).map(k=>k.split(' ')[0]),...losowe,...E.tkniete,...E.POMIN])],bezWpisu:[...E.bezWpisu],urwane:E.urwane,lista:[...znalezione.values()],juz:[...juz].map(([k,v])=>[k,typeof v==='number'?v:{...v,t:[...v.t]}]),pola:[...E.pola].map(([k,x])=>[k,{...x,o:x.o.id}])});
})().catch(e=>{console.error(e);process.exit(2)});
