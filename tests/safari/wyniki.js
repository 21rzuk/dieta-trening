// Wynik biegu na silniku Safari, z logów GitHuba:  node tests/safari/wyniki.js [numer biegu] [test…] [--zdjecia=FOLDER]
// Bez numeru: ostatni bieg safari.yml na tej gałęzi. Z nazwą testu pokazuje wszystkie jego wiersze z błędem, a --zdjecia zapisuje ekrany z chwili błędu. Potrzebuje polecenia gh.
const fs=require('fs'),path=require('path'),{execFileSync:ex}=require('child_process'),R=path.join(__dirname,'../..');
const git=(...a)=>ex('git',['-C',R,...a],{encoding:'utf8'}).trim(),REPO=git('remote','get-url','origin').replace(/\.git$/,'').split(/[/:]/).slice(-2).join('/'),gh=u=>ex('gh',['api',`repos/${REPO}/actions/${u}`],{encoding:'utf8',maxBuffer:1<<28});
const A=process.argv.slice(2),Z=(A.find(a=>a.startsWith('--zdjecia='))||'').slice(10),B=A.filter(a=>a[0]!=='-'),nr=/^\d{6,}$/.test(B[0])?B.shift():(JSON.parse(gh(`workflows/safari.yml/runs?branch=${git('rev-parse','--abbrev-ref','HEAD')}&per_page=1`)).workflow_runs[0]||{}).id;
if(!nr){console.log('nie ma jeszcze żadnego biegu na tej gałęzi');process.exit(2)}
const J=JSON.parse(gh(`runs/${nr}/jobs?per_page=30`)).jobs,gotowe=J.filter(j=>j.status==='completed'),W=[],F={},E={},T=[],I={};
for(const j of gotowe)for(const w of gh(`jobs/${j.id}/logs`).split('\n')){const m=/##([WFETI]) (.*?)\s*$/.exec(w);if(!m)continue;const[,co,t]=m,i=t.indexOf(' | '),n=t.slice(0,i),x=t.slice(i+3);
  if(co==='W')try{W.push(JSON.parse(t))}catch(e){/* polecenie wypisane w logu */}else if(co==='F')(F[n]=F[n]||[]).push(x);else if(co==='E')(E[n]=E[n]||[]).push(x);else if(co==='T')T.push([n,x]);else{const[a,b,c]=t.split(' ');(I[a+'-'+b]=I[a+'-'+b]||[]).push(c)}}
const zle=W.filter(w=>w.kod||w.zle);console.log(`Bieg ${nr}: części gotowe ${gotowe.length} z ${J.length}. Testów ${W.length}, dobrze ${W.length-zle.length}, źle ${zle.length}, sprawdzeń dobrych ${W.reduce((a,w)=>a+w.ok,0)}`);
for(const w of zle.sort((a,b)=>a.t.localeCompare(b.t))){if(B.length&&!B.includes(w.t))continue;console.log(`== ${w.t}: ${w.zle?w.zle+' źle, ':''}${w.ok} dobrze, ${w.s} s${w.kod?', kod '+w.kod:''}`);
  for(const x of (F[w.t]||E[w.t]||[]).slice(0,B.length?60:6))console.log('   '+x.slice(0,260))}
for(const[n,x]of T)if(/^(NOWE|UWAGA|Szlif \d|Podwójne)/.test(x))console.log(`${n} | ${x.slice(0,300)}`);
if(Z){fs.mkdirSync(Z,{recursive:true});for(const[n,c]of Object.entries(I)){const f=path.join(Z,n.replace(/\W+/g,'-')+'.jpg');fs.writeFileSync(f,Buffer.from(c.join(''),'base64'));console.log(f)}}
