// Te same zdania w prawdziwej aplikacji w dwóch wersjach: co zniknęło bez słowa, co jest teraz czymś innym, a co waży albo ma kalorii inaczej.
//   node tests/tester/zdania.js /stara /nowa [lista.txt|"zdanie"…]   bez listy bierze zdania.txt i wybrane zdania z list testów (--wszystkie: wszystkie);  --wszystko  wypisuje też to, co przybyło albo zmieniło ilość
//   node tests/tester/zdania.js /stara /nowa --nowe                 każde słowo z nazw, które doszły do naszej listy jedzenia
//   node tests/tester/zdania.js /wersja - lista.txt                  jedna wersja: co z tego wyszło
// Zdanie trafia do okna „Powiedz, co było”, więc idzie całą drogą aplikacji, z dużą bazą i z ciszą po dyktowaniu. „⏎” w liście to nowy wiersz.
const fs=require('fs'),path=require('path'),osoby=require('./osoby'),telefon=require('./telefon'),{pathToFileURL}=require('url');
const NOW=+new Date('2026-12-23T19:30:00');

// w stronie: [[posiłek, nazwa, gramy, kcal, pewne], …] i to, czego aplikacja nie zna; gdy nie ma listy, trzy pierwsze wyniki zwykłego szukania
const odczyt=Q=>{if(!window.__s){window.__s=window.setTimeout;window.setTimeout=(f,t,...a)=>t===700?(window.__m=f,1):window.__s(f,t,...a)} // 0,7 s ciszy mija od razu
  const t=e=>e?e.innerText.replace(/\s+/g,' ').trim():'',L=t=>+String(t).replace(',','.').replace(/[^\d.]/g,'')||0;
  return Q.map(s=>{const e=document.querySelector('#q');if(!e)return{blad:'brak pola'};e.value=s;e.dispatchEvent(new Event('input',{bubbles:true}));if(window.__m){const f=window.__m;window.__m=0;f()}
    const z=document.querySelector('#zdl'),w={L:[],nz:[]};if(!z||!z.children.length){w.szuk=[...document.querySelectorAll('#fl .row.qa .qx')].slice(0,3).map(q=>t(q));return w}
    let pos=t(document.querySelector('#sheet h2'));for(const c of z.children){if(c.matches('p.fh'))pos=t(c);
      for(const r of c.querySelectorAll('.row')){const q=r.querySelector('.qx'),sm=t(q&&q.querySelector('small'));if(q)w.L.push([pos,t(q).replace(sm,'').trim(),L(t(r.querySelector('pas-n b'))),L(t(r.querySelector('b.kc'))),/sprawd/.test(sm)?0:1]);else w.nz.push(t(r).replace(/nie znam, ile.*$/,'').trim())}
      for(const b of c.querySelectorAll('.nrz button'))w.nz.push(t(b))}
    return w})};

async function czytaj(folder,Q,ile=2){const tel=await telefon({folder,start:''}),W=Array(Q.length),bledy=[],o=osoby(NOW).find(x=>x.id==='nowa');
  const P=await Promise.all(Array.from({length:Math.min(ile,Math.ceil(Q.length/25))},async()=>{const p=await tel.otworz({...o}),stuk=async(s,ms)=>{await p.evaluate(s=>{const b=document.querySelector(s);b&&b.click()},s);await tel.krok(p,ms)};
    await tel.krok(p,1500);await stuk('#sheet [data-a=obGo]',900);await stuk('#sheet [data-a=close]',600);await stuk('[data-a=mow]',1800);
    // od 1.57.0 lista słów układa się po trochu już po otwarciu okna, a do tego czasu czytnik milczy: na zajętym komputerze pierwsze zdania trafiały w próżnię i wyglądały na zgubione
    for(let i=0;i<40&&!((await p.evaluate(odczyt,['dwa jajka i chleb']))[0].L||[]).length;i++)await tel.krok(p,250);return p})),K=[];
  for(let i=0;i<Q.length;i+=25)K.push(i);
  await Promise.all(P.map(async p=>{while(K.length){const i=K.shift(),w=await p.evaluate(odczyt,Q.slice(i,i+25).map(s=>s.replace(/ *⏎ */g,'\n')));w.forEach((x,j)=>W[i+j]=x);for(const e of new Set(p.bledy.splice(0)))bledy.push(`przy „${Q[i]}” i 24 następnych: ${e}`)}}));
  const wersja=tel.wersja;await tel.stop();return{wersja,W,bledy}}

const prosto=t=>(t.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]{3,}/g)||[]).map(w=>w.slice(0,5));
const kcal=w=>w.L.reduce((a,x)=>a+x[3],0),nazwy=w=>w.L.map(x=>x[1].toLowerCase()),bez=(a,b)=>{const B=[...b];return a.filter(x=>{const i=B.indexOf(x);if(i<0)return true;B.splice(i,1);return false})};
const opisz=w=>w.blad?w.blad:w.szuk?(w.szuk.length?'sama lista szukania: '+w.szuk.join(' ; '):'nic'):w.L.map(x=>`${x[1]} ${x[2]?x[2]+' g ':''}${x[3]} kcal${x[4]?'':' ?'}`).concat(w.nz.map(x=>`nie znam: ${x}`)).join(' + ')+(new Set(w.L.map(x=>x[0])).size>1?` [${[...new Set(w.L.map(x=>x[0]))].join(', ')}]`:'');
// „Skyr naturalny 150 g · 96 kcal” z listy szukania → [nazwa, gramy, kcal]
const wynik=t=>{const m=t.match(/^(.*?)(?: ([\d.,]+) (?:g|ml))?(?: · (\d+) kcal)?$/);return[m[1],+(m[2]||'0').replace(',','.'),+(m[3]||0)]},skacze=(x,y)=>Math.abs(y-x)>=Math.max(60,x*.3);
/* Jedno zdanie, dwa wyniki → rodzaj zmiany albo null:
   zniknelo: mniej rzeczy niż przedtem (także: rzecz była znana, a teraz jest „nie znam”, albo zamiast posiłku jest zwykłe szukanie), ubylo: te same rzeczy, a gramów tyle mniej, że kalorii ubyło co najmniej 30% i 60 kcal,
   skok: inna rzecz i kalorie o 30% i 60 kcal inne, inne: inna rzecz, posilek: rzecz trafia do innego posiłku, ilosc: inne gramy albo kalorie, przybylo: więcej rzeczy */
function porownaj(a,b,q=''){if(JSON.stringify(a)===JSON.stringify(b))return null;const A=nazwy(a),B=nazwy(b),ka=kcal(a),kb=kcal(b);
  if(a.szuk&&b.szuk){const[x,y]=[a,b].map(w=>w.szuk[0]?wynik(w.szuk[0]):null);if(!x)return y&&{co:'przybylo',n:[y[0]]};if(!y)return{co:'zniknelo',n:[x[0]]};return a.szuk[0]===b.szuk[0]?null:x[0]===y[0]?{co:'ilosc',n:[x[0]]}:{co:skacze(x[2],y[2])?'skok':'inne',n:[x[0]]}}
  if(b.szuk&&b.szuk[0]&&q&&prosto(q).every(w=>prosto(b.szuk[0]).includes(w)))return{co:skacze(ka,wynik(b.szuk[0])[2])?'skok':'inne',n:[wynik(b.szuk[0])[0]]}; // „pyry z gzikiem”: w bazie jest teraz gotowe danie o tej nazwie
  const brak=bez(A,B),nowe=bez(B,A);
  if(b.szuk||B.length<A.length||A.length+a.nz.length>B.length+b.nz.length)return{co:'zniknelo',n:brak.length?brak:bez(a.nz,b.nz)};
  if(!brak.length&&A.length===B.length&&kb<ka*.7&&ka-kb>=60&&a.L.some((x,i)=>b.L[i][2]<x[2]*.8))return{co:'ubylo',n:[]};
  if(B.length>A.length||b.nz.length>a.nz.length)return{co:'przybylo',n:nowe.length?nowe:bez(b.nz,a.nz)};
  if(brak.length)return{co:skacze(ka,kb)?'skok':'inne',n:brak};
  if(a.L.map(x=>x[0]).join()!==b.L.map(x=>x[0]).join())return{co:'posilek',n:[]};
  return a.L.some((x,i)=>!b.L[i]||x[2]!==b.L[i][2]||x[3]!==b.L[i][3])?{co:'ilosc',n:[]}:null}
const RODZAJE={zniknelo:'Zniknęło bez słowa',ubylo:'Ubyło gramów',skok:'Inna rzecz i o wiele inne kalorie',inne:'Inna rzecz',posilek:'Trafia do innego posiłku',ilosc:'Inna ilość',przybylo:'Przybyło'};
// Te same różnice w skrócie: co się zmieniło w co i w ilu zdaniach. R: [{q,a,b}]
function zwiezle(R){const M=new Map(),rz=w=>w.szuk?w.szuk.slice(0,1).map(wynik):w.L.map(x=>x.slice(1,4)),na=x=>x[1]?x[2]/x[1]:0;
  for(const{q,a,b}of R){const A=rz(a),B=rz(b),te=(x,y)=>x.join()===y.join(),nowe=B.filter(y=>!A.some(x=>te(x,y)));for(const x of A.filter(x=>!B.some(y=>te(x,y)))){const y=nowe.find(y=>y[0]===x[0]),obok=nowe.filter(y=>!A.some(z=>z[0]===y[0]));
    const inne=y&&Math.abs(na(x)-na(y))>.05,k=y?x[0]+(inne?' kcal':' g'):`${x[0]} → ${obok.length?[...new Set(obok.map(y=>y[0]))].join(' albo '):'nic'}`,o=M.get(k)||{t:!y?k:inne?`${x[0]}: ${Math.round(na(x)*100)} → ${Math.round(na(y)*100)} kcal w 100 g`:`${x[0]}: inne gramy`,Q:[]};o.Q.push(q);M.set(k,o)}}
  return[...M.values()].sort((x,y)=>y.Q.length-x.Q.length).map(({t,Q})=>`${t} (${Q.length}, np. „${Q.sort((x,y)=>x.length-y.length)[0].slice(0,60)}”)`)}
const lista=f=>[...new Set(fs.readFileSync(f,'utf8').split('\n').filter(l=>l.trim()&&l[0]!=='#').map(l=>l.trim()))],LISTA=path.join(__dirname,'zdania.txt');
// Nasza lista i to, co wnoszą listy testów obok (pierwsza kolumna): zdanie, w którym są co najmniej trzy nowe słowa albo pary słów. wszystkie: bez wybierania, dwa razy tyle zdań
const TESTY=['zdanie-kcal','zdanie-poprawki','sklad','ilosci','sztuki','miasto','na-oko','niedojedzone','bez-przecinkow','zdrobnienia','dzien-lista','notka','kuchnia','kuchnia-2'];
function wybrane(wszystkie){const moje=lista(LISTA),juz=new Set(moje),z=[...new Set(TESTY.map(t=>path.join(__dirname,'..',t+'.txt')).filter(f=>fs.existsSync(f)).flatMap(lista).map(l=>l.split(/\s*=>\s*|\|/)[0].replace(/\s*⏎\s*/g,' ⏎ ').replace(/\s+/g,' ').trim()))].filter(q=>q.length>2&&q.length<=400&&!juz.has(q));
  if(wszystkie)return[...moje,...z];
  const cechy=q=>{const W=(q.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z]+|\d+|⏎|[:=+(]/g)||[]).map(w=>/\d/.test(w)?'#':w.slice(0,6));return new Set([...W,...W.slice(1).map((w,i)=>W[i]+'_'+w)])},znane=new Set(moje.flatMap(q=>[...cechy(q)])),ile=q=>q.split(' ').length;
  return[...moje,...z.sort((a,b)=>ile(a)-ile(b)||(a<b?-1:1)).filter(q=>{const C=[...cechy(q)],nowe=C.filter(c=>!znane.has(c));if(nowe.length<3)return false;C.forEach(c=>znane.add(c));return true})]}
// Nowe nazwy na naszej liście jedzenia zabierają czasem słowo, które znaczyło co innego: po dodaniu „Ciasta Snickers” samo „snickersa” dawało ciasto, a „corny” zamiast batonika corn doga (1.52.0 przed wgraniem).
// noweSlowa: {Z: zdanie → słowo, o które w nim chodzi, nasze: nazwy ze starej listy}: każde słowo nowej nazwy samo i odmienione obok kawy oraz podobne słowa, którymi zaczynały się dotąd inne nazwy. Bez przymiotników („holenderski”): nikt nie wpisuje ich samych
const goly=t=>t.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,''),slowaZ=n=>n.toLowerCase().replace(/\([^)]*\)/g,' ').match(/[a-ząćęłńóśźż]{4,}/g)||[],przym=w=>/(ow(y|a|e|ej|ego|ych|ym)|([wnjrldm]s|dz|ec)k(i|a|ie|u|iej|iego|im|ich))$/.test(goly(w));
const nazwyZ=async f=>(await import(pathToFileURL(path.join(f,'core/foods.js')).href)).BASE.map(x=>x.name),bazaZ=f=>fs.readFileSync(path.join(f,'produkty.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')[1]||'');
async function noweSlowa(stara,nowa){const mam=await nazwyZ(stara),juz=new Set(mam),Q=new Map(),N=new Set(),odm=w=>/a$/.test(w)?w.slice(0,-1)+'ę':/[iy]$/.test(w)?w.slice(0,-1)+'ów':/[eoęąu]$/.test(w)?w:w+'a';
  for(const n of await nazwyZ(nowa))if(!juz.has(n))for(const w of slowaZ(n))if(!przym(w)){N.add(w);Q.set(w,w);Q.set('kawa i '+odm(w),w)}
  const P=new Map();for(const n of[...mam,...bazaZ(stara)]){const w=(n.match(/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+/)||[''])[0].toLowerCase();if(w.length>3&&!N.has(w)&&!przym(w)){const k=goly(w).slice(0,4);P.set(k,(P.get(k)||new Set()).add(w))}}
  for(const w of N)for(const x of P.get(goly(w).slice(0,4))||[])if((x.startsWith(w)||w.startsWith(x))&&Math.abs(x.length-w.length)<(w.length>5&&x.length>5?3:2)){Q.set(x,x);Q.set('kawa i '+x,x)}
  return{Z:Q,nasze:juz}}
// zabrane: przedtem wychodziła nazwa zaczynająca się od tego słowa, a teraz stoi ono dalej („Ciasto Snickers”) albo zamiast rzeczy bez marki w nawiasie jest inna, o wiele bardziej albo mniej kaloryczna („Whiskey Jameson” → „Whiskey sour”); własne „Churros” zamiast paczkowanych to nie kradzież
const zabrane=(w,a,b,nasze)=>{const W=goly(w),cz=n=>goly(n.replace(/\([^)]*\)/g,' ')).match(/[a-z]+/g)||[''],pierwsza=r=>{const t=r.szuk?r.szuk[0]&&wynik(r.szuk[0]):(r.L.find(x=>x[1]!=='Kawa czarna')||[]).slice(1,4);if(!t||!t[0])return null;const c=cz(t[0]),x=c[0];return{n:t[0],kc:t[2],c,ok:x.slice(0,5)===W.slice(0,5)&&Math.abs(x.length-W.length)<3}},x=pierwsza(a),y=pierwsza(b);
  if(!x||!y||!x.ok||x.n===y.n)return null;return(y.ok?(nasze.has(x.n)||!x.n.includes('('))&&skacze(x.kc,y.kc):x.c.includes(W)||!y.c.includes(W))?[x.n,y.n,x.kc,y.kc]:null};
module.exports={czytaj,odczyt,porownaj,zwiezle,noweSlowa,zabrane,opisz,lista,wybrane,RODZAJE};

if(require.main===module)(async()=>{const A=process.argv.slice(2).filter(a=>!a.startsWith('--')),[stara,nowa,...x]=A,Q=process.argv.includes('--nowe')?[...(await noweSlowa(path.resolve(stara),path.resolve(nowa))).Z.keys()]:!x.length?wybrane(process.argv.includes('--wszystkie')):x.length===1&&fs.existsSync(x[0])?lista(x[0]):x,ile=+(process.env.N||2);
  if(nowa==='-'){const r=await czytaj(path.resolve(stara),Q,ile);r.W.forEach((w,i)=>console.log(`${Q[i]}\n   ${opisz(w)}`));if(r.bledy.length)console.log('BŁĘDY W KODZIE: '+r.bledy.join('\n'));return}
  const [a,b]=await Promise.all([czytaj(path.resolve(stara),Q,ile),czytaj(path.resolve(nowa),Q,ile)]),R=Q.map((q,i)=>({q,i,...porownaj(a.W[i],b.W[i],q)})).filter(r=>r.co);
  for(const k in RODZAJE){const L=R.filter(r=>r.co===k);if(!L.length)continue;console.log(`\n${RODZAJE[k]}: ${L.length}`);if(/^(ilosc|przybylo)$/.test(k)&&!process.argv.includes('--wszystko'))continue;for(const r of L)console.log(`  ${r.q}\n     było: ${opisz(a.W[r.i])}\n     jest: ${opisz(b.W[r.i])}`)}
  for(const e of b.bledy)console.log('BŁĄD W KODZIE '+e);console.log(`\n${a.wersja} → ${b.wersja}: zdań ${Q.length}, inaczej ${R.length}`)})().catch(e=>{console.error(e);process.exit(2)});
