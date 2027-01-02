// Jedno polecenie przed wgraniem: porównuje nową wersję z tą, która jest na serwerze, i mówi MOŻNA albo NIE, z powodami.
//   node tests/tester/mozna.js                  nowa: folder, w którym leży ten plik; stara: to, co jest na serwerze (origin/gh-pages)
//   node tests/tester/mozna.js /nowa [/stara]   inne foldery
//   --celowo=a1f3,07bc   te powody są zamierzone (kod stoi przy każdym). Zmieni się cokolwiek w powodzie, zmieni się i kod, więc trzeba spojrzeć jeszcze raz
//   --galaz              gałąź przed oddaniem do scalenia: numer wersji może być jeszcze stary
//   --wszystkie          wszystkie zdania z list testów, nie tylko wybrane;   --od-nowa   bez wyników zapamiętanych z poprzedniego razu
// Mówi NIE, gdy: jest błąd, coś zniknęło bez słowa (ze zdania, z ekranu, z bazy, z plików), przybyło ruchów albo telefony nie dostaną tej wersji w całości.
// Trwa około dwóch minut, za pierwszym razem na danym komputerze trzy, bo bada też starą wersję. Wyniki trzyma w folderze tymczasowym: ten sam kod drugi raz odpowiada od razu.
// Kod wyjścia: 0 można, 1 nie, 2 czegoś nie udało się sprawdzić. Pełny tester (index.js) zwiedza dalej i jako więcej osób; to jest wersja na każde wgranie.
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync,spawn}=require('child_process'),{pathToFileURL}=require('url'),{createHash}=require('crypto'),zdania=require('./zdania'),pliki=require('./pliki');
const A=process.argv.slice(2),FOLD=A.filter(a=>!a.startsWith('--')),ma=x=>A.includes('--'+x),celowo=new Set(A.filter(a=>a.startsWith('--celowo=')).flatMap(a=>a.slice(9).split(/[,;\s]+/)));
const NOWA=path.resolve(FOLD[0]||path.join(__dirname,'../..')),TMP=path.join(os.tmpdir(),'szlif-mozna'),WYNIKI=path.join(TMP,'wyniki'),POZIOM=3,LIMIT=240;
const t0=Date.now(),sek=()=>Math.round((Date.now()-t0)/1000),mow=t=>console.error(`${sek()} s · ${t}`),md5=t=>createHash('md5').update(t).digest('hex'),czytaj=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(czytaj(f));
const git=(...a)=>{try{return execFileSync('git',['-C',NOWA,...a],{encoding:'utf8',stdio:['ignore','pipe','ignore'],maxBuffer:1e8}).trim()}catch(e){return null}};
const ile=(n,a,b,c)=>`${n} ${n===1?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c}`;

// Powód zatrzymuje wersję, dopóki ktoś go nie przyjmie kodem; uwaga tylko informuje; niepewne: czego nie udało się sprawdzić
const powody=[],uwagi=[],niepewne=[];
const powod=(tytul,opis=[],klucz=opis)=>{const kod=md5(tytul+'\n'+[].concat(klucz).join('\n')).slice(0,4);powody.push({kod,tytul,opis:[].concat(opis),ok:celowo.has(kod)});if(!celowo.has(kod))mow(`NIE: ${tytul}`)};

// ---- skąd jest stara wersja i czy to, co zapamiętane, dotyczy tych samych plików ----
// refs/remotes/… wprost: klon, który pobiera tylko jedną gałąź, sam z siebie nie przesuwa origin/gh-pages i porównanie szłoby ze starą wersją
function zSerwera(){if(git('fetch','-q','origin','+gh-pages:refs/remotes/origin/gh-pages','+main:refs/remotes/origin/main')===null)uwagi.push('Nie udało się zapytać GitHuba, porównuję z tym, co ten komputer pobrał ostatnio.');
  const c=git('rev-parse','origin/gh-pages');if(!c)throw new Error('Nie widzę origin/gh-pages. Podaj folder starej wersji: node tests/tester/mozna.js /nowa /stara');
  const f=path.join(TMP,'serwer-'+c.slice(0,12));if(fs.existsSync(f))return f;
  for(const x of fs.existsSync(TMP)?fs.readdirSync(TMP):[])if(x.startsWith('serwer-'))fs.rmSync(path.join(TMP,x),{recursive:true,force:true}); // 85 MB na wersję
  fs.mkdirSync(f+'.tmp',{recursive:true});execFileSync('bash',['-c','set -o pipefail; git -C "$1" archive "$2" | tar -x -C "$3"','_',NOWA,c,f+'.tmp']);fs.renameSync(f+'.tmp',f);return f}
const drzewo=(f,n='')=>!fs.existsSync(path.join(f,n))?[]:fs.statSync(path.join(f,n)).isDirectory()?fs.readdirSync(path.join(f,n)).sort().flatMap(x=>drzewo(f,n?n+'/'+x:x)):[n];
const KOD=['index.html','sw.js','manifest.webmanifest','produkty.txt','baza.txt','core','ui','platform'],bezNumeru=t=>t.replace(/(\?v=|VER='|const V = ')\d+\.\d+\.\d+/g,'$1');
const odcisk=(f=>{const M=new Map();return x=>M.get(x)||M.set(x,f(x)).get(x)})(folder=>md5(KOD.flatMap(k=>drzewo(folder,k)).map(n=>n+md5(fs.readFileSync(path.join(folder,n)))).join()));
const TESTER=md5(fs.readdirSync(__dirname).filter(f=>f.endsWith('.js')&&!/^(mozna|raport|zdania)\.js$/.test(f)).sort().map(f=>czytaj(path.join(__dirname,f))).join('\0'));
const pamiec=(folder,...co)=>path.join(WYNIKI,md5([odcisk(folder),TESTER,...co].join('|')).slice(0,20)),jest=f=>!ma('od-nowa')&&fs.existsSync(f);

// ---- części testera puszczane osobno ----
const dzieci=new Set();for(const z of['SIGINT','SIGTERM'])process.on(z,()=>{for(const d of dzieci)d.kill();process.exit(2)});
const program=(plik,args,env={})=>new Promise(ok=>{const d=spawn(process.execPath,[path.join(__dirname,plik),...args],{env:{...process.env,...env},stdio:['ignore','pipe','pipe']});dzieci.add(d);let t='',za='';d.stdout.on('data',x=>t+=x);d.stderr.on('data',x=>za+=x);
  const stop=setTimeout(()=>{d.kill();setTimeout(()=>d.kill('SIGKILL'),5e3).unref()},LIMIT*1e3);d.on('close',kod=>{clearTimeout(stop);dzieci.delete(d);ok({kod,t,za})})});
async function czesc(folder,nazwa,args){const dir=pamiec(folder,...args),plik=path.join(dir,'czesc.json');if(jest(plik)){mow(nazwa+' (z pamięci)');return json(plik)}
  fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});const r=await program('index.js',['--folder='+folder,...args],{OUT:dir});
  if(!fs.existsSync(plik)){niepewne.push(`${nazwa}: ${r.kod===null?`przerwane po ${LIMIT} s`:(r.za+r.t).trim().split('\n').pop().slice(0,200)}`);return null}
  for(const f of fs.readdirSync(dir))if(f!=='czesc.json')fs.rmSync(path.join(dir,f));mow(nazwa);return json(plik)}
const EKRANY=['--tylko=ekrany','--osoba=wszystko,telefon,multisport','--poziom='+POZIOM],ZADANIA=['--tylko=zadania,zapis','--bez-szukania'],LOSOWO=['--tylko=losowo','--kroki=100'],DWA=['--tylko=dwa-razy'];
const mapaStarej=folder=>czesc(folder,'ekrany starej wersji',jest(path.join(pamiec(folder,...EKRANY),'czesc.json'))?EKRANY:[...EKRANY,'--lekko']); // pełne zwiedzanie idzie tą samą drogą, więc po wgraniu nic nie trzeba powtarzać
async function wypowiedzi(folder,Q,nazwa){const plik=pamiec(folder,'zdania'+zdania.czytaj+zdania.odczyt)+'.json',P=jest(plik)?json(plik):{},brak=Q.filter(q=>!P[q]);let bledy=[];
  if(brak.length){const r=await zdania.czytaj(folder,brak,2);brak.forEach((q,i)=>P[q]=r.W[i]);bledy=r.bledy;if(!bledy.length){fs.mkdirSync(WYNIKI,{recursive:true});fs.writeFileSync(plik,JSON.stringify(P))}}mow(nazwa+(brak.length?'':' (z pamięci)'));return{W:Q.map(q=>P[q]),bledy}}

// ---- porównania ----
const OBOK=/^core\/(nowosci|state|util|cele|historia|reguly|slad|zakupy|lodowka|stol|jezyk|qr|podaj|piec|nauka|pierwszy|niezrobione|rece|plyty|sedzia|superseria|cwiczenia.*|.*trening.*|cardio.*|plan-.*|oko.*|paragon.*|etykieta|czastka)\.js$/; // moduły, od których nie zależy, co wyjdzie ze zdania o jedzeniu
// Numer, komplet plików, baza produktów, gra i gałąź: sekunda, bez otwierania aplikacji
const wersja=f=>(czytaj(path.join(f,'ui/app.js')).match(/VER='([^']+)'/)||[])[1]||'?',liczba=v=>v.split('.').reduce((a,x)=>a*1000+ +x,0);
// Pliki, które telefon trzyma pod numerem w adresie („oko/dania.bin?v=d2”): podmieniony plik ze starym numerem nigdy do niego nie dojdzie. Oddaje nazwę stałej z numerem i jej wartość
function numer(folder,plik){const n=plik.split('/').pop(),K=['core','platform','ui'].flatMap(k=>drzewo(folder,k)).map(m=>[m,czytaj(path.join(folder,m))]);
  for(const[m,t]of K){const i=t.search(new RegExp(`['/]${n.replace(/\./g,'\\.')}(\\?v=)?'`));if(i<0)continue;const za=t.slice(i).match(/^.[^']+'\)?\+(?:'\?v='\+)?(\w+)/)||t.slice(0,i).endsWith('url(')&&t.match(/\burl=[^;]*'\?v='\+(\w+)/);if(!za)continue;
    const re=new RegExp(`\\b${za[1]}='([^']+)'`),w=[[m,t],...K].find(x=>re.test(x[1]));if(w)return{m:w[0],stala:za[1],v:w[1].match(re)[1]}}return null}
async function naSucho(S,N){const vs=wersja(S),vn=wersja(N),rozne=(co,f=x=>x)=>[...new Set([...drzewo(S,co),...drzewo(N,co)])].filter(n=>{const[a,b]=[S,N].map(x=>path.join(x,n)).map(x=>fs.existsSync(x)?fs.readFileSync(x):null);return!a||!b||(a.equals(b)?false:/\.(js|html)$/.test(n)?f(a.toString())!==f(b.toString()):true)});
  const kod=KOD.flatMap(k=>rozne(k,bezNumeru));uwagi.push(kod.length?`Zmienione pliki aplikacji (${kod.length}): ${kod.slice(0,14).join(', ')}${kod.length>14?'…':''}`:'Kod aplikacji jest ten sam co na serwerze.');
  if(!ma('galaz')&&kod.length&&liczba(vn)<=liczba(vs))powod(`Numer wersji ${vn} nie jest wyższy od ${vs} na serwerze`,'Telefony, które już ją mają, nie pobiorą zmian: node tools/wersja.js X.Y.Z');
  try{execFileSync(process.execPath,[path.join(N,'tools/wersja.js')],{encoding:'utf8',stdio:['ignore','pipe','pipe']})}catch(e){powod('tools/wersja.js zgłasza kłopot',String(e.stdout||e.message).trim().split('\n'))}
  if(!ma('galaz')&&fs.existsSync(path.join(N,'tools/start.mjs')))try{execFileSync(process.execPath,[path.join(N,'tools/start.mjs'),N,'--sprawdz'],{stdio:'pipe'})}catch(e){powod('ui/start.js jest starszy niż źródła','Na serwerze Szlif otwiera się z niego, więc zmian nikt by nie zobaczył: node tools/start.mjs')}
  const p=pliki(N);if(p.length)powod('Bez internetu coś nie zadziała',p.map(([f,e])=>`${f}: ${e}`));
  for(const f of['baza.txt','vendor'].flatMap(k=>rozne(k))){const a=numer(S,f),b=numer(N,f);if(a&&b&&fs.existsSync(path.join(N,f))&&a.stala===b.stala&&a.v===b.v)powod(`${f} jest inny, a numer pod nim stary`,`Telefony zostaną przy starym pliku, bo trzymają go pod numerem ${b.v}. Zmień ${b.stala} (${b.m})`)}
  // produkty i podstawowe jedzenie: to, co ktoś wpisuje od miesięcy, nie może zniknąć ani zmienić kalorii po cichu
  const baza=f=>new Map(czytaj(path.join(f,'produkty.txt')).split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')).map(([k,n,kc])=>[k||n,[n,+kc]])),nasze=async f=>new Map((await import(pathToFileURL(path.join(f,'core/foods.js')).href)).BASE.map(x=>[x.name,[x.name,x.kcal]]));
  for(const[co,a,b]of[['bazy produktów',baza(S),baza(N)],['naszej listy jedzenia',await nasze(S),await nasze(N)]]){const brak=[...a].filter(([k])=>!b.has(k)).map(([,x])=>x[0]),inne=[...a].filter(([k,x])=>b.has(k)&&Math.abs(b.get(k)[1]-x[1])>Math.max(30,x[1]*.3)).map(([k,x])=>`${x[0]} ${x[1]} → ${b.get(k)[1]} kcal`);
    if(brak.length)powod(`Nie ma już ${ile(brak.length,'nazwy','nazw','nazw')} z ${co}`,skrot(brak,12),brak);if(inne.length)uwagi.push(`Inne kalorie w 100 g (${co}, ${inne.length}): ${skrot(inne,8).join(', ')}`);if(b.size>a.size)uwagi.push(`Do ${co} doszło ${b.size-a.size}`)}
  const reszta=f=>['fonts','icons','lot','vendor','i18n','en'].flatMap(k=>drzewo(f,k)).concat(fs.readdirSync(f).filter(x=>fs.statSync(path.join(f,x)).isFile()&&x[0]!=='.')),brak=reszta(S).filter(n=>!fs.existsSync(path.join(N,n)));if(brak.length)powod(`Nie ma już ${ile(brak.length,'pliku','plików','plików')} spoza kodu`,skrot(brak,10),brak);
  const gra=rozne('lot').filter(n=>!brak.includes(n));if(gra.length)powod('Gra w lot/ jest inna niż na serwerze',skrot(gra,6),gra);
  if(git('rev-parse','--is-inside-work-tree')==='true'&&git('rev-parse','origin/main')&&git('merge-base','origin/main','HEAD')!==git('rev-parse','origin/main'))powod('Na main są zmiany, których tu nie ma, i ta wersja by je cofnęła',(git('log','--format=%h %s','-8','HEAD..origin/main')||'').split('\n').map(x=>x.slice(0,120)));
  const nie=(git('status','--porcelain','--',...KOD,'vendor','fonts','icons')||'').split('\n').filter(Boolean);if(nie.length)uwagi.push(`Niezapisane w gicie (badam to, co leży w folderze): ${skrot(nie.map(x=>x.trim()),6).join(', ')}`);
  return{vs,vn,mowa:kod.filter(n=>n==='baza.txt'||n.startsWith('core/')&&!OBOK.test(n))}}
const skrot=(L,n)=>L.length>n?[...L.slice(0,n),`i jeszcze ${L.length-n}`]:L;

// Ekrany i przyciski: czego już nie widać w trzech stuknięciach od startu i do czego jest teraz dalej
const SAME=new Set(['nwGo']); // wiersze „Co nowego” z każdą wersją zjeżdżają pod „Starsze”
const akcja=k=>k.split(' ')[0],zeSlowem=k=>k.split(' ').slice(1).some(x=>!/=-?\d*$/.test(x)); // „settings s=dane” to coś innego niż „settings s=info”, a „pop j=0” i „pop j=3” to ten sam przycisk
const najblizej=mapa=>{const K=new Map();for(const[e,x]of Object.entries(mapa))for(const[k,[n,t,d]]of Object.entries(x.gl))if(!K.has(k)||n<K.get(k).n)K.set(k,{k,n,t,d,e});return K};
function ekrany(a,b){const K=najblizej(a),L=najblizej(b),min=(M,n)=>[...M.values()].filter(x=>akcja(x.k)===n).sort((x,y)=>x.n-y.n)[0],naZnikłych=new Map(),znikl=new Map(),dalej=new Map(),dodaj=(M,n,x)=>M.set(n,[...(M.get(n)||[]),x]),podpis=x=>`„${x.t||x.k}” (${x.k}) na ekranie ${x.e}`;
  const nowe=Object.keys(b).filter(e=>!a[e]),brakE=Object.keys(a).filter(e=>!b[e]);
  for(const x of K.values()){const y=L.get(x.k),n=akcja(x.k),inny=min(L,n);if(SAME.has(n))continue;if(y){if(y.n>x.n)dodaj(dalej,n,[x,y])}else if(!inny||zeSlowem(x.k))brakE.includes(x.e)?dodaj(naZnikłych,x.e,x):dodaj(znikl,n,x);else{const s=min(K,n);if(inny.n>s.n)dodaj(dalej,n,[s,inny])}}
  for(const e of brakE)powod(`Zniknął ekran „${e}”`,[...(nowe.length?['Nowe ekrany: '+nowe.join(', ')+' (może tylko zmienił nazwę)']:[]),...(naZnikłych.has(e)?['Razem z nim: '+naZnikłych.get(e).map(x=>`„${x.t||x.k}” (${x.k})`).join(', ')]:[])],e);
  for(const[n,X]of znikl)powod(`Zniknęło z ekranu: ${skrot(X.map(podpis),4).join(', ')}`,`Nie widać już w ${POZIOM} stuknięciach od startu. Było po ${X[0].n}: ${X[0].d||'od razu'}`,[n,...X.map(x=>x.k)]);
  for(const[n,X]of dalej){const[x,y]=X.sort((p,q)=>(q[1].n-q[0].n)-(p[1].n-p[0].n)||p[0].n-q[0].n)[0];powod(`Dalej niż było: ${podpis(x)}${X.length>1?` i ${ile(new Set(X.map(z=>z[0].k)).size-1||1,'podobny','podobne','podobnych')}`:''}`,[`Widać po ${ile(y.n,'stuknięciu','stuknięciach','stuknięciach')}, było po ${x.n}${y.n?`. Teraz: ${y.d}`:''}`],[n,x.n,y.n])}
  for(const e in a)if(b[e]&&b[e].droga.length>a[e].droga.length)powod(`Dalej do ekranu „${e}”`,`${ile(b[e].droga.length,'stuknięcie','stuknięcia','stuknięć')}, było ${a[e].droga.length}. Teraz: ${b[e].droga.join(' → ')}`,[e,b[e].droga.length,a[e].droga.length]);
  const nieme=Object.keys(b).filter(e=>a[e]).flatMap(e=>Object.keys(b[e].nic||{}).filter(k=>b[e].nic[k]&&(a[e].nic||{})[k]===0).map(k=>({e,k})));
  for(const n of new Set(nieme.map(x=>akcja(x.k)))){const X=nieme.filter(x=>akcja(x.k)===n);powod(`Przestało reagować: ${skrot(X.map(x=>podpis({t:b[x.e].gl[x.k][1],...x})),3).join(', ')}`,'W starej wersji to samo stuknięcie zmieniało ekran',[n,...X.map(x=>x.k)])}
  const blizej=[...K.values()].filter(x=>!SAME.has(akcja(x.k))&&L.has(x.k)&&L.get(x.k).n<x.n).map(x=>`${x.t||x.k} ${x.n} → ${L.get(x.k).n}`),geste=Object.keys(a).filter(e=>b[e]).flatMap(e=>[['przyciskow','przycisków'],['slow','słów']].filter(([p])=>b[e][p]-a[e][p]>=(p==='slow'?15:4)&&b[e][p]>a[e][p]*1.2).map(([p,t])=>`${e}: ${t} ${a[e][p]} → ${b[e][p]}`));
  if(nowe.length)uwagi.push('Nowe ekrany: '+nowe.join(', '));if(blizej.length)uwagi.push(`Bliżej niż było: ${skrot(blizej,8).join(', ')}`);if(geste.length)uwagi.push(`Więcej na ekranie: ${skrot(geste,8).join('; ')}`)}

function zadania(a,b){const kr=[];for(const t of b){const s=a.find(x=>x.id===t.id);if(!s||!s.ok||!t.ok)continue;if(t.razem>s.razem)powod(`Więcej ruchów: ${t.nazwa}`,`${t.razem}, było ${s.razem}`,[t.id,t.razem,s.razem]);else if(t.razem<s.razem)kr.push(`${t.nazwa} ${s.razem} → ${t.razem}`)}
  if(kr.length)uwagi.push('Mniej ruchów: '+kr.join('; '))}

// Błąd zatrzymuje zawsze, z niewygód tylko te, przy których palec nie robi tego, co człowiek chciał; reszta trafia do uwag. Nie liczy się to, co zna już ostatni.json albo co było tak samo w starej wersji
const REKA=new Set(['zasloniete','martwe','pod-komunikatem','pod-klawiatura']);
function usterki(L,stare){const znane=new Set([...json(path.join(__dirname,'ostatni.json')).klucze,...stare.map(z=>z.key)]),M=new Map();for(const z of L)if(!M.has(z.key))M.set(z.key,z);
  const wyj=new Set(L.filter(z=>z.regula==='wyjatek').map(z=>z.el)),nowe=[...M.values()].filter(z=>!znane.has(z.key)&&!/^(bez-internetu|za-duzo-stukniec)$/.test(z.regula)&&(z.regula!=='wolno'||z.ile>2)&&!(z.regula==='martwe'&&wyj.has(z.el))); // te dwie sprawdza już naSucho i zadania; po błędzie w kodzie przycisk jest też martwy, wystarczy błąd
  // jedna złamana zasada psuje zwykle kilka przycisków naraz: jeden powód
  const zas=nowe.filter(z=>z.regula==='zasada');for(const id of new Set(zas.map(z=>z.el.split(' ')[0]))){const X=zas.filter(z=>z.el.split(' ')[0]===id);powod(`Złamana zasada: ${X[0].opis}`,[`Przycisk: ${skrot(X.map(z=>z.el.slice(id.length+1)),6).join(', ')}. Ekran: ${X[0].ekrany.join(', ')}`,...(X[0].kroki.length?['Droga: '+X[0].kroki.join(' → ')]:[]),`Wpis „${id}” w tests/tester/zasady.js`],X.map(z=>z.key))}
  for(const z of nowe.filter(z=>z.regula!=='zasada'&&(z.rodzaj==='blad'||REKA.has(z.regula))))powod(`${z.rodzaj==='blad'?'Błąd':'Palec nie trafia'}: ${z.regula}, ${z.el}`,[[...new Set(z.opis.split('; '))].join('; '),`Ekran: ${z.ekrany.join(', ')}`,...(z.kroki.length?['Droga: '+z.kroki.join(' → ')]:[]),...(z.regula==='zadanie-nieudane'?[`Może tylko zmieniła się droga. Tester sam poszuka nowej: node tests/tester --tylko=zadania --zadanie=${z.el}`]:[])],z.key);
  const reszta=nowe.filter(z=>z.rodzaj!=='blad'&&!REKA.has(z.regula));if(reszta.length)uwagi.push(`Nowe niewygody (${reszta.length}): ${skrot(reszta.map(z=>`${z.regula} ${z.el}: ${z.opis.slice(0,90)} (${z.ekrany[0]})`),8).join('; ')}`)}

let LISTA=[];
function slowa(Q,a,b){const R=Q.map((q,i)=>({q,a:a.W[i],b:b.W[i],...zdania.porownaj(a.W[i],b.W[i],q)})).filter(r=>r.co),wiersze=r=>[`   ${r.q}`,`      było: ${zdania.opisz(r.a)}`,`      jest: ${zdania.opisz(r.b)}`],K=k=>R.filter(r=>r.co===k),krotkie=L=>[...L].sort((x,y)=>x.q.length-y.q.length),skrotem=zdania.zwiezle(R);
  if(R.length)LISTA.push('','Co się zmieniło w zdaniach, w skrócie:',...skrotem.map(x=>'   '+x));for(const k in zdania.RODZAJE)if(K(k).length)LISTA.push('',`${zdania.RODZAJE[k]}: ${K(k).length}`,...K(k).flatMap(wiersze));
  for(const e of new Set(b.bledy))powod('Błąd w kodzie przy wpisywaniu zdania',e);
  const Z=K('zniknelo'),G=new Map();for(const r of Z)for(const n of r.n.length?new Set(r.n):['?'])G.set(n,[...(G.get(n)||[]),r]);const grupy=[...G].sort((x,y)=>y[1].length-x[1].length||(x[0]<y[0]?-1:1));
  if(Z.length)powod(`Zniknęło bez słowa w ${ile(Z.length,'zdaniu','zdaniach','zdaniach')} z ${Q.length}`,[...grupy.slice(0,8).flatMap(([n,L])=>[`${n} (${L.length}):`,...wiersze(krotkie(L)[0])]),...(grupy.length>8?[`oraz: ${skrot(grupy.slice(8).map(([n,L])=>`${n} (${L.length})`),40).join(', ')}`]:[])],Z.map(r=>r.q+r.n));
  for(const k of['ubylo','skok'])if(K(k).length)powod(`${zdania.RODZAJE[k]} w ${ile(K(k).length,'zdaniu','zdaniach','zdaniach')} z ${Q.length}`,[...krotkie(K(k)).slice(0,10).flatMap(wiersze),...(K(k).length>10?[`i jeszcze ${K(k).length-10}`]:[])],K(k).map(r=>r.q+r.n));
  const inne=['inne','posilek','ilosc','przybylo'].filter(k=>K(k).length);uwagi.push(inne.length?`Zdania, które wychodzą inaczej, ale niczego nie gubią: ${inne.map(k=>`${zdania.RODZAJE[k].toLowerCase()} ${K(k).length}`).join(', ')}. Najczęściej: ${skrotem.slice(0,8).join('; ')}`:`Zdania: ${Q.length} sprawdzonych, ${R.length?'poza powyższymi ':''}bez różnic`)}
function noweNazwy(NS,SL,a,b){const M=new Map();NS.forEach((q,i)=>{const z=a[i]&&b[i]&&zdania.zabrane(SL.Z.get(q),a[i],b[i],SL.nasze);if(z)M.set(z[1],[...(M.get(z[1])||[]),{q,z}])});if(!M.size)return;
  powod(`Nowa nazwa zabiera zwykłe słowo (${M.size})`,[...M].map(([n,L])=>`${skrot(L.map(x=>`„${x.q}”`),4).join(', ')}: ${n} ${L[0].z[3]} kcal, a było ${L[0].z[0]} ${L[0].z[2]} kcal`),[...M].map(([n,L])=>n+L.map(x=>x.q)))}

(async()=>{const STARA=FOLD[1]?path.resolve(FOLD[1]):zSerwera();fs.mkdirSync(WYNIKI,{recursive:true});for(const f of fs.readdirSync(WYNIKI))if(Date.now()-fs.statSync(path.join(WYNIKI,f)).mtimeMs>14*864e5)fs.rmSync(path.join(WYNIKI,f),{recursive:true,force:true});
  const{vs,vn,mowa}=await naSucho(STARA,NOWA),wszystkie=zdania.wybrane(ma('wszystkie')),Q=mowa.length||ma('wszystkie')?wszystkie:wszystkie.filter((q,i)=>i%6===0),SL=await zdania.noweSlowa(STARA,NOWA),NS=[...SL.Z.keys()].slice(0,1500); // rozumienie zdań bez zmian: wystarczy co szóste, sprawdza samo okno
  mow(`${vs} → ${vn}: ${powody.length?'':'pliki w porządku, '}zdań ${Q.length}${NS.length?`, słów z nowych nazw ${NS.length}`:''}`);
  // cztery rdzenie: aktualizacja głównie czeka, więc idzie obok zadań; reszta po kolei, bo każda część sama zajmuje cały procesor
  const[akt,zn,zs,dw]=await Promise.all([odcisk(STARA)===odcisk(NOWA)||vs===vn?null:program('proby/stara-nowa.js',[STARA,NOWA]).then(r=>{mow(`aktualizacja z ${vs} i praca bez internetu`);return r}),czesc(NOWA,'zadania w nowej wersji',ZADANIA),czesc(STARA,'zadania w starej wersji',ZADANIA),czesc(NOWA,'podwójne stuknięcia',DWA)]);
  if(akt&&akt.kod)powod('Aktualizacja albo praca bez internetu nie działa',(akt.t.match(/^ŹLE: (.*)$/m)||[,(akt.za||akt.t||'brak odpowiedzi').trim().split('\n')[0]])[1].split(' | '));
  if(zn&&zs)zadania(zs.czasy,zn.czasy);const en=await czesc(NOWA,'ekrany nowej wersji',EKRANY),es=await mapaStarej(STARA);if(en&&es)ekrany(es.mapa,en.mapa);
  const[a,b]=await Promise.all([wypowiedzi(STARA,[...Q,...NS],'zdania w starej wersji'),wypowiedzi(NOWA,[...Q,...NS],'zdania w nowej wersji')]);slowa(Q,a,b);noweNazwy(NS,SL,a.W.slice(Q.length),b.W.slice(Q.length));
  const lo=await czesc(NOWA,'klikanie na oślep',LOSOWO);usterki([zn,dw,en,lo].filter(Boolean).flatMap(c=>c.lista),zs?zs.lista:[]);for(const c of[en,es])if(c&&c.urwane.length>c.akcje*.05)niepewne.push(`Ekrany ${c.wersja}: ${c.urwane.length} z ${c.akcje} dróg się nie powtórzyło, np. ${c.urwane[0]}`);

  const zle=powody.filter(p=>!p.ok),W=[];W.push('',`${zle.length?'NIE':niepewne.length?'NIE WIEM':'MOŻNA'} · ${vs} → ${vn} · ${sek()} s${powody.length>zle.length?` · przyjęte jako zamierzone: ${powody.length-zle.length}`:''}`);
  for(const p of zle)W.push('',`[${p.kod}] ${p.tytul}`,...p.opis.map(x=>'   '+x));if(niepewne.length)W.push('','Nie udało się sprawdzić:',...niepewne.map(x=>' - '+x));if(uwagi.length)W.push('','Do wiadomości:',...uwagi.map(x=>' - '+x));
  const plik=path.join(TMP,'ostatnio.txt');fs.writeFileSync(plik,W.concat(LISTA).join('\n')+'\n');W.push('',`Całość ze zdaniami: ${plik}`);if(zle.length)W.push(`Jeśli to zamierzone: --celowo=${powody.map(p=>p.kod).join(',')} (odpowie od razu, wyniki są w pamięci)`);
  console.log(W.join('\n'));process.exit(zle.length?1:niepewne.length?2:0)})().catch(e=>{console.error(e.message||e);process.exit(2)});
