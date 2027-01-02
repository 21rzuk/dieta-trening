// Bliźniaki: dwa telefony z tymi samymi wpisami i tą samą godziną, w jednym stara wersja, w drugim nowa. Oba dostają te same losowe stuknięcia, a po każdym ekran ma być taki sam, co do znaku.
// Do zmian, po których nic nie ma wyglądać inaczej: rysowania, zapisu, wczytywania części po stuknięciu. Różnica, która miała być, pokazuje się raz, kolejnych takich samych nie powtarza.
//   node tests/tester/blizniaki.js /stara /nowa [--osoba=dieta,rok] [--kroki=120] [--ziarno=1] [--naj=25] [--rowno=3]     kod 1, gdy coś się różni
// Porównuje zakładkę, dolny pasek, arkusz, komunikat, pasek przerwy, wpisane liczby, miejsce kursora i przewinięcie, a co 30 stuknięć i na końcu także wpisy. Osobno mówi, co w nowej wersji rusza się, a w starej stało.
const path=require('path'),telefon=require('./telefon'),osoby=require('./osoby'),{sens,roznica,bezId}=require('./dane');process.env.TZ='Europe/Warsaw';
const arg=(n,d)=>{const a=process.argv.find(x=>x.startsWith('--'+n+'='));return a?a.slice(n.length+3):d},FOLDERY=process.argv.slice(2).filter(x=>!x.startsWith('--')).map(x=>path.resolve(x)),KROKI=+arg('kroki',120),ZIARNO=+arg('ziarno',1),NAJ=+arg('naj',25),ROWNO=+arg('rowno',3),NOW=+new Date(arg('dzien','2026-12-16')+'T12:30:00');
if(FOLDERY.length!==2){console.log('Potrzebne są dwa foldery: node tests/tester/blizniaki.js /stara /nowa');process.exit(2)}
const NIE_RUSZAJ=new Set(['wipe','upNow','upCheckNow','lang','grajP']),TEKSTY=['jajko','skyr','dwa jajka i kawa','ryż 200 g','przysiad 3x8 60','a',''],LICZBY=['82,5','8','100','12','0','60'];

// w środku strony: te same numery wpisów w obu telefonach, odcisk ekranu i spis tego, co się rusza
const wStronie=()=>{let z=7;Math.random=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  const R=window.__R=new Map(),ga=document.getAnimations.bind(document),kto=e=>{const d=e&&e.closest&&e.closest('[data-a],[id],[class]');return d?d.dataset.a?`[${d.dataset.a}]`:d.id?'#'+d.id:d.tagName.toLowerCase()+'.'+String(d.className.baseVal??d.className).trim().split(/\s+/)[0]:'?'};
  document.getAnimations=()=>{const L=ga();for(const a of L){const e=a.effect&&a.effect.target;if(!e||!e.isConnected)continue;const k=(a.animationName||a.transitionProperty||'ruch z kodu')+' · '+kto(e)+(a.effect.pseudoElement||'');R.set(k,(R.get(k)||0)+1)}return L};
  const q=s=>document.querySelector(s);window.__B=()=>{const C=[],wid=(s,f)=>{const e=q(s);if(e&&(!f||f(e)))C.push(s+' '+e.outerHTML)};wid('#v');wid('#nav');wid('#sheet',()=>q('#shade').classList.contains('on'));wid('#rest');wid('#toast',e=>e.classList.contains('on'));wid('#zeg');
    C.push('pola '+[...document.querySelectorAll('#v input,#v textarea,#v select,#sheet input,#sheet textarea,#sheet select')].filter(e=>!e.closest('#sheet')||q('#shade').classList.contains('on')).map(e=>(e.id||e.dataset.f||e.type)+'='+(/checkbox|radio/.test(e.type)?e.checked:e.value)).join('|'));
    const a=document.activeElement;C.push('kursor '+(a&&a.matches('input,textarea,select')?a.tagName+'#'+a.id+' '+(a.dataset.f||''):'poza polami'));C.push('przewinięcie '+Math.round(scrollY/4)+' '+(q('#shade').classList.contains('on')?Math.round(q('#sheet').scrollTop/4):''));
    const M=new Map(),p=Date.now().toString(36).slice(0,3);return C.join('\n').replace(/\?v=[\d.]+/g,'').replace(/ data-cal=""/g,'').replace(/ style="(transform: translate\([^"]*)?"/g,'').replace(/\b1\.\d\d\.\d\b/g,'WERSJA').replace(new RegExp('\\b'+p+'[a-z0-9]{9}\\b','g'),x=>{if(!M.has(x))M.set(x,'nr'+M.size);return M.get(x)})}};

const ROZ=new Map(),RUCH=[new Map(),new Map()];let stukniec=0;
const wycinek=(t,i)=>t.slice(Math.max(0,i-70),i+110).replace(/\n/g,' ⏎ '),gdzie=(a,b)=>{let i=0;while(i<a.length&&a[i]===b[i])i++;return i};
function inaczej(o,ekran,co,a,b,kroki){const i=gdzie(a,b),k=(a.slice(Math.max(0,i-40),i+25)+'¦'+b.slice(i,i+25)).replace(/\d+/g,'#').replace(/nr#/g,'');const z=ROZ.get(k);if(z){z.ile++;return z.ile}ROZ.set(k,{o:o.id,ekran,co,a:wycinek(a,i),b:wycinek(b,i),kroki:kroki.slice(-5),ile:1});return 1}

async function para(T,o,nr){let z=ZIARNO*1e4+nr*97+1;const los=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},wyb=l=>l[Math.floor(los()*l.length)];
  const P=await Promise.all(T.map(t=>t.otworz(o))),oba=f=>Promise.all(P.map((p,i)=>f(p,T[i],i))),str=(f,a)=>oba(p=>p.evaluate(f,a)),razem=async()=>{const C=await str(()=>performance.now()),m=Math.max(...C);if(C[0]!==C[1])await oba((p,t,i)=>C[i]<m&&p.evaluate(ms=>__Z.idz(ms),m-C[i]))},lA={},kroki=[];let wArk=0,ost='';
  const nowe=async powod=>{kroki.push(powod);await oba((p,t)=>t.odNowa(p));await str(()=>scrollTo(0,0));await razem()},zgodne=async co=>{await razem();let[a,b]=await str(()=>__B());if(a!==b){await oba((p,t)=>t.krok(p,4000));await razem();[a,b]=await str(()=>__B())}if(a===b)return true;inaczej( // licznik kilogramów i krążki jadą chwilę: liczy się to, na czym staną
    o,ost,co,a,b,kroki);return false};await zgodne('otwarcie');
  for(let k=1;k<=KROKI;k++){const[ekran,e2]=await str(()=>__T.ekran());wArk=ekran===ost&&ekran.startsWith('Arkusz')?wArk+1:0;ost=ekran;
    let[L,M]=(await str(()=>__T.lista())).map(L=>L.filter(x=>!x.ext&&!NIE_RUSZAJ.has(x.a)&&x.type!=='file'&&!x.ro));if(wArk>12)L=L.filter(x=>x.a==='close');if(!L.length||ekran!==e2){await nowe('zamknięcie i ponowne otwarcie');continue}
    const waga=x=>1/(1+(lA[x.a||x.id||x.sig]||0))**1.3;let s=los()*L.reduce((a,x)=>a+waga(x),0);const c=L.find(x=>(s-=waga(x))<=0)||L[L.length-1],bw=t=>t.replace(/\d+\.\d+\.\d+/,''),ten=x=>x.sig===c.sig&&bw(x.txt)===bw(c.txt),d=M.filter(ten)[L.filter(ten).indexOf(c)];lA[c.a||c.id||c.sig]=(lA[c.a||c.id||c.sig]||0)+1;
    const opis=`${ekran}: ${c.sig}${c.txt?' „'+c.txt.slice(0,30)+'”':''}`;if(!d){inaczej(o,ekran,'nie ma czego stuknąć',c.sig+' '+c.txt,'nie ma',[...kroki,opis]);await nowe('zamknięcie i ponowne otwarcie');continue}
    // komunikat na dole znika sam, a klawiatura chowa się przed stuknięciem czegoś innego niż pole
    if(!/^(INPUT|TEXTAREA)$/.test(c.tag))await str(()=>{const a=document.activeElement;if(a&&a!==document.body)a.blur()}),await oba((p,t)=>t.krok(p,120));let C=await oba((p,t,i)=>p.evaluate(i=>__T.cel(i),[c,d][i].i));if(C.some(x=>x&&/^komunikat/.test(x.zaslania))){await oba((p,t)=>t.krok(p,6500));C=await str(()=>__T.cel())}
    if(C.some(x=>!x||x.zaslania))continue;kroki.push(opis);stukniec++;await razem(); // stuknięcie w tej samej chwili: od niej zależą numery i godziny wpisów
    if(c.tag==='SELECT'){const r=los();await str(r=>{const e=__T.ruszona;e.selectedIndex=Math.floor(r*e.options.length);e.dispatchEvent(new Event('change',{bubbles:true}))},r)}
    else if(c.tag==='PAS-N'&&los()<.7){const n=wyb([-9,-3,-1,1,2,6,14]);await str(dx=>__T.ciag('',dx),n*12+Math.sign(n)*7);kroki[kroki.length-1]+=` → przesuń o ${n}`}
    else if(c.tag==='INPUT'||c.tag==='TEXTAREA'){const v=wyb(/numeric|decimal/.test(c.mode)?LICZBY:TEKSTY),zamknij=los()<.5;await oba(async(p,t,i)=>{await t.dotknij(p,C[i].x,C[i].y,40);await p.evaluate(()=>{const e=__T.ruszona;if(e.select)e.select()});await p.keyboard.press('Delete');await p.keyboard.type(v);if(zamknij)await p.evaluate(()=>document.activeElement.blur())});kroki[kroki.length-1]+=` → wpisz „${v}”`}
    else await oba((p,t,i)=>t.dotknij(p,C[i].x,C[i].y));
    await oba((p,t)=>t.krok(p,700));const[ble,bln]=P.map(p=>p.bledy.splice(0).join(' | '));if(ble!==bln)inaczej(o,ekran,'błąd strony',ble||'bez błędu',bln||'bez błędu',kroki);
    const dobrze=await zgodne(c.sig);if(k%30===0||k===KROKI){const[a,b]=(await oba((p,t)=>t.czytaj(p))).map(x=>bezId(sens(x)));if(a!==b){inaczej(o,ekran,'inne wpisy','wpisy '+roznica(a,b),'wpisy',kroki);break}if(k<KROKI){await nowe('zamknięcie i ponowne otwarcie');await zgodne('otwarcie')}}else if(!dobrze&&los()<.3)await nowe('zamknięcie i ponowne otwarcie')}
  await oba(async(p,t,i)=>{for(const[x,n]of await p.evaluate(()=>[...__R]))RUCH[i].set(x,(RUCH[i].get(x)||0)+n);await t.zamknij(p)})}

(async()=>{const t0=Date.now(),T=await Promise.all(FOLDERY.map(folder=>telefon({folder})));for(const t of T)t.dodatki=[[wStronie]];
  const O=osoby(NOW,1).filter(o=>arg('osoba','')?arg('osoba','').split(',').includes(o.id):!o.tylko);let n=0;await Promise.all(Array.from({length:ROWNO},async()=>{while(n<O.length){const nr=n++,o=O[nr];await para(T,o,nr).catch(e=>{inaczej(o,'','próba przerwana','',e.message.split('\n')[0],[])});console.error(`${Math.round((Date.now()-t0)/1000)} s · ${o.id}`)}}));
  const L=[...ROZ.values()].sort((a,b)=>b.ile-a.ile);console.log(`${T[0].wersja} i ${T[1].wersja}: osób ${O.length}, stuknięć ${stukniec}, różnych różnic ${L.length}`);
  for(const x of L.slice(0,NAJ))console.log(`\n${x.ile}× ${x.o} · ${x.ekran} · ${x.co}\n   było: ${x.a}\n   jest: ${x.b}\n   droga: ${x.kroki.join(' → ')}`);
  const R=[...RUCH[1]].filter(([k])=>!RUCH[0].has(k)).sort((a,b)=>b[1]-a[1]);console.log(`\nRusza się tylko w nowej: ${R.length}${R.length?'\n   '+R.slice(0,NAJ).map(([k,n])=>`${n}× ${k}`).join('\n   '):''}`);
  console.log(`\n${Math.round((Date.now()-t0)/1000)} s`);for(const t of T)await t.stop();process.exit(L.length?1:0)})().catch(e=>{console.error(e);process.exit(2)});
