// Wynik biegu na silniku Safari, z logów GitHuba:  node tests/safari/wyniki.js [numer biegu] [test…] [--zdjecia=FOLDER] [--zdania=PLIK]
// Bez numeru: ostatni bieg safari.yml na tej gałęzi. Z nazwą testu pokazuje wszystkie jego wiersze z błędem, a --zdjecia zapisuje ekrany z chwili błędu. --zdania porównuje zdania z biegu z tym, co w PLIKU wypisał Chrome (node tests/tester/zdania.js FOLDER - --wszystkie). Potrzebuje polecenia gh.
const fs=require('fs'),path=require('path'),{execFileSync:ex}=require('child_process'),R=path.join(__dirname,'../..');
const git=(...a)=>ex('git',['-C',R,...a],{encoding:'utf8'}).trim(),REPO=git('remote','get-url','origin').replace(/\.git$/,'').split(/[/:]/).slice(-2).join('/'),gh=u=>ex('gh',['api',`repos/${REPO}/actions/${u}`],{encoding:'utf8',maxBuffer:1<<28});
const A=process.argv.slice(2),opcja=n=>(A.find(a=>a.startsWith(n))||'').slice(n.length),Z=opcja('--zdjecia='),B=A.filter(a=>a[0]!=='-'),nr=/^\d{6,}$/.test(B[0])?B.shift():(JSON.parse(gh(`workflows/safari.yml/runs?branch=${git('rev-parse','--abbrev-ref','HEAD')}&per_page=1`)).workflow_runs[0]||{}).id;
if(!nr){console.log('nie ma jeszcze żadnego biegu na tej gałęzi');process.exit(2)}
const J=JSON.parse(gh(`runs/${nr}/jobs?per_page=30`)).jobs,gotowe=J.filter(j=>j.status==='completed'),W=[],F={},E={},T=[],I={},NIE=[];
for(const j of gotowe)for(const w of gh(`jobs/${j.id}/logs`).split('\n')){const m=/##([WFETIN]) (.*?)\s*$/.exec(w);if(!m)continue;const[,co,t]=m,i=t.indexOf(' | '),n=t.slice(0,i),x=t.slice(i+3);
  if(co==='W')try{W.push(JSON.parse(t))}catch(e){/* polecenie wypisane w logu */}else if(co==='F')(F[n]=F[n]||[]).push(x);else if(co==='E')(E[n]=E[n]||[]).push(x);else if(co==='T')T.push([n,x]);else if(co==='N'){if(!t.includes('${')&&!t.startsWith("'"))NIE.push(...t.split(' '))}else{const[a,b,c]=t.split(' ');(I[a+'-'+b]=I[a+'-'+b]||[]).push(c)}}
const zle=W.filter(w=>w.kod||w.zle);console.log(`Bieg ${nr}: części gotowe ${gotowe.length} z ${J.length}. Testów ${W.length}, dobrze ${W.length-zle.length}, źle ${zle.length}, sprawdzeń dobrych ${W.reduce((a,w)=>a+w.ok,0)}`);
if(NIE.length)console.log(`NIE PUSZCZONE (maszyna nie dostała przeglądarki, wpisz je jeszcze raz w start.txt): ${NIE.join(' ')}`);
for(const w of zle.sort((a,b)=>a.t.localeCompare(b.t))){if(B.length&&!B.includes(w.t))continue;console.log(`== ${w.t}: ${w.zle?w.zle+' źle, ':''}${w.ok} dobrze, ${w.s} s${w.kod?', kod '+w.kod:''}`);
  for(const x of (F[w.t]||E[w.t]||[]).slice(0,B.length?60:6))console.log('   '+x.slice(0,260))}
for(const[n,x]of T)if(/^(NOWE|UWAGA|Szlif \d|Podwójne)/.test(x))console.log(`${n} | ${x.slice(0,300)}`);
if(Z){fs.mkdirSync(Z,{recursive:true});for(const[n,c]of Object.entries(I)){const f=path.join(Z,n.replace(/\W+/g,'-')+'.jpg');fs.writeFileSync(f,Buffer.from(c.join(''),'base64'));console.log(f)}}
const ZD=opcja('--zdania=');if(ZD){const pary=L=>{const M=new Map;let q='';for(const l of L){if(!l.trim())continue;if(l.startsWith('   ')){if(q)M.set(q,(M.has(q)?M.get(q)+' // ':'')+l.trim());q=''}else q=l.trim()}return M};
  const S=pary(T.filter(([n])=>n==='zdania').map(([,x])=>x)),C=pary(fs.readFileSync(ZD,'utf8').split('\n').map(x=>x.replace(/\s+$/,''))),R=[...S].filter(([q,w])=>C.has(q)&&C.get(q)!==w);
  console.log(`Zdania: wspólnych ${[...S.keys()].filter(q=>C.has(q)).length}, inaczej ${R.length}, tylko w Safari ${[...S.keys()].filter(q=>!C.has(q)).length}, tylko w Chrome ${[...C.keys()].filter(q=>!S.has(q)).length}`);for(const[q,w]of R.slice(0,30))console.log(`· ${q}\n   Safari: ${w}\n   Chrome: ${C.get(q)}`)}
