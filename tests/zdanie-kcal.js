// Czy po wpisaniu zwykłego posiłku i jednym stuknięciu wychodzą sensowne kalorie, także gdy ktoś wcześniej jadł coś podobnego. Bez przeglądarki.
// node tests/zdanie-kcal.js [-v]        lista: tests/zdanie-kcal.txt. Kolejność jak w aplikacji: najpierw posiłek ze zdania, a gdy to nie posiłek, pierwszy wynik szukania.
// Złe po cichu: kalorie poza granicami i żadnego „sprawdź, czy o to chodzi” ani „nie znam”. To jest liczba, która ma spadać.
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{zdanie,posilek,kandydaci,nazwySieci,jednaSzt,zamiastListy}=await I('zdanie.js'),{BASE,unitsOf,recents}=await I('foods.js'),{szukaj}=await I('szukaj.js'),{typG}=await I('miary.js'),St=await I('state.js'),{nz,shift,today}=await I('util.js'),L=[];
for(const l of fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length<6)continue;
  L.push({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:'')),...(a[8]?{firma:nz(a[1].slice(a[1].lastIndexOf('('))+' '+a[7]),cala:+a[8]}:{})})}
const nazwy=[...BASE.map(f=>nz(f.name)),...L.map(f=>f.n)],F=L.filter(f=>f.firma),v=process.argv.includes('-v');
St.setS({settings:{},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}});
function wpis(q,K){const res=nazwySieci(zdanie(q,K),F,typG),p=posilek(q,res),z=nz(q),jest=n=>{const i=n.indexOf(z);return i>=0&&!/[\p{L}\d%]/u.test(n[i+z.length]||'')},it=[];
  const lista=p&&!(p===1&&nazwy.some(jest))?null:szukaj(q,{moje:recents(1),BASE,L});
  if(!lista||/\s\S/.test(q)&&zamiastListy(q,res,lista)&&!(p===1&&BASE.some(f=>jest(nz(f.name))))){for(const x of res)if(!x.brak){const n=x.n>1&&x.n%1===0?x.n:1;for(let j=0;j<n;j++)it.push({meal:1,name:x.name,g:x.g/n,kcal:x.kcal*x.g/n/100,p:x.p*x.g/n/100,f:x.f*x.g/n/100,c:x.c*x.g/n/100})}
    return{it,uwaga:res.some(x=>x.brak||!x.sure),op:res.map(x=>x.brak?`[? ${x.txt}]`:`${x.name} ${Math.round(x.g*10)/10} g${x.sure?'':' ?'}`).join(' + ')}}
  const w=lista,f=w.L[0];if(!f)return{it,uwaga:true,op:'nic'};const g=f.n?typG(f):f.rc&&jednaSzt(q,f,unitsOf(f.name))||f.g;
  return{it:[{meal:1,name:f.name,g,kcal:f.kcal*g/100,p:f.p*g/100,f:f.f*g/100,c:f.c*g/100}],uwaga:!!w.typo,op:`szukanie: ${f.name} ${g} g`}}
const lista=()=>kandydaci([...recents(1),...BASE],unitsOf),pusta=lista(),D={};let dz='';
for(const l of fs.readFileSync(path.join(__dirname,'zdanie-kcal.txt'),'utf8').split('\n')){if(l[0]==='#'){dz=l.slice(2).split(':')[0];continue}if(!l)continue;
  const[z,a,b]=l.split('|'),[h,q]=z.includes('>>')?z.split('>>').map(s=>s.trim()):['',z],y=D[dz]||(D[dz]={n:0,d:0,c:0,u:0});let K=pusta;St.S.days={};
  if(h){const H=h.split(';;');H.forEach((dzien,i)=>{const k=shift(today(),i-H.length),it=[];for(const x of dzien.split(';'))it.push(...wpis(x.trim(),pusta).it);St.S.days[k]={id:k,items:it}});K=lista()}
  const w=wpis(q,K),kc=w.it.reduce((s,i)=>s+i.kcal,0),git=kc>=+a&&kc<=+b;y.n++;if(git){y.d++;if(w.uwaga)y.u++}else if(!w.uwaga)y.c++;
  if(!git||v)console.log(`     ${git?'':w.uwaga?'źle, ale pyta: ':'ŹLE PO CICHU: '}${z} → ${Math.round(kc)} (${a}–${b}): ${w.op}`)}
for(const[k,min,c]of[['zwykłe',115,8],['odłożone',43,2],['po czymś',24,3],['sieci i nazwy z liczbą',11,0],['jak ostatnio',25,0],['jak ostatnio, odłożone',12,0],['dyktowane',55,4],['dyktowane, odłożone',74,1],['na pieczywie',16,0],['jedno danie, różnie mówione',17,0],['czyje',9,0],['święta',39,0],['cała nazwa po czymś',8,0],['z czego zrobione',23,0],['codzienne',265,5],['sylwester',24,1]]){const y=D[k];ok(y.d>=min,`${k}: dobre kalorie ${y.d} z ${y.n}, z tego ${y.u} prosi o sprawdzenie`);ok(y.c<=c,`${k}: złe po cichu ${y.c}`)}
// To samo bez kropek i przecinków, bo dyktowanie nie zawsze je stawia
{let d=0,n=0,on=0;for(const l of fs.readFileSync(path.join(__dirname,'zdanie-kcal.txt'),'utf8').split('\n')){if(l[0]==='#'){on=l.startsWith('# dyktowane:');continue}if(!on||!l)continue;const[z,a,b]=l.split('|'),kc=wpis(z.replace(/[.,](?!\d)/g,''),pusta).it.reduce((s,i)=>s+i.kcal,0);n++;if(kc>=+a&&kc<=+b)d++}
  ok(n===60&&d>=55,`dyktowane bez przecinków: dobre kalorie ${d} z ${n}`)}
// Waga jednej sztuki, plastra i łyżki: tests/sztuki.txt
{let n=0;const zle=[];for(const l of fs.readFileSync(path.join(__dirname,'sztuki.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const[q,ile,g]=l.split('|'),r=nazwySieci(zdanie(q,pusta),F,typG),x=r[0],w=x&&!x.brak&&r.length===1?x.g/ile/g:0;n++;if(!(w>1/1.7&&w<1.7))zle.push(`${q}: ${x&&!x.brak?`${x.name} po ${Math.round(x.g/ile*10)/10} g`:'nieznane'}, a nie ${g}`)}
  ok(zle.length<=3,`waga jednej sztuki: dobra w ${n-zle.length} z ${n}${zle.length?`; złe: ${zle.join('; ')}`:''}`)}
// Ilości mówione zwykłym językiem: tests/ilosci.txt; jedzenie na mieście i nazwy z sieci: tests/miasto.txt
for(const[plik,min,co]of[['ilosci.txt',127,'ilości mówione zwykłym językiem'],['miasto.txt',80,'jedzenie na mieście']]){let n=0;const zle=[];for(const l of fs.readFileSync(path.join(__dirname,plik),'utf8').split('\n')){if(!l||l[0]==='#')continue;n++;const k=l.indexOf('|'),q=l.slice(0,k),r=nazwySieci(zdanie(q,pusta),F,typG),R0=r.filter(x=>!x.brak),uz=new Set;let bl=r.length>R0.length;
    for(const c of l.slice(k+1).split(';')){const[re,g]=c.split('='),x=R0.find(x=>!uz.has(x)&&new RegExp(re).test(nz(x.name)));if(!x||g&&(x.g>g*1.3||x.g<g/1.3))bl=true;if(x)uz.add(x)}
    if(bl||uz.size<R0.length)zle.push(`${q} → ${r.map(x=>x.brak?`[? ${x.txt}]`:`${x.name} ${x.g} g`).join(' + ')}`)}
  for(const z of zle)console.log('     '+z);ok(n-zle.length>=min,`${co}: dobre ${n-zle.length} z ${n}`)}
// Cała nazwa z listy wygrywa z „mową dookoła”, a „bez” w nazwie dotyczy tylko następnego słowa: każda nazwa w zdaniu z bananem (ta sama ugotowana rzecz pod drugą nazwą i z tymi samymi liczbami też jest dobra)
{const zle=[],bl=n=>BASE.filter(f=>f.name===n).map(f=>[f.kcal,f.p,f.f,f.c].join())[0],nz1=[...new Set(BASE.filter(f=>!f.szuk).map(f=>f.name))];for(const n of nz1){const r=zdanie(`${n.toLowerCase()} 150 g, banan`,pusta),x=r.find(x=>!x.brak&&(x.name===n||bl(x.name)===bl(n)&&/ ugotowan/.test(n)&&/ ugotowan/.test(x.name)));if(!(x&&Math.abs(x.g-150)<1&&r.length===2))zle.push(n)}
  ok(zle.length<=31,`„X 150 g, banan”: ${nz1.length-zle.length} z ${nz1.length} nazw`);
  for(const n of ['Łosoś wędzony na zimno','Sernik na zimno','Frytki z piekarnika','Deser z tapioki','Udko z kurczaka bez skóry pieczone'])ok(!zle.includes(n),`„${n}” zostaje sobą`);
  // „brokułem” kończy się jak czasownik („zepsułem”), a nie może zniknąć po cichu; „makaron z obiadu 200 g” ma 200 g
  for(const[q,o]of[['ryż z kurczakiem i brokułem','Ryż biały ugotowany, Pierś z kurczaka pieczona, Brokuł'],['kasza i migdałem','Kasza gryczana ugotowana, Migdały']]){const w=zdanie(q,pusta).map(x=>x.brak?'?'+x.txt:x.name).join(', ');ok(w===o,`„${q}” → ${w}`)}
  {const w=zdanie('makaron z obiadu 200 g',pusta);ok(w.length===1&&w[0].g===200,`„makaron z obiadu 200 g” → ${w.map(x=>(x.name||x.txt)+' '+x.g).join(', ')}`)}
  const l=zdanie('leczo z kiełbasą',pusta);ok(l.length===1&&l[0].name==='Leczo','„leczo z kiełbasą” to leczo, bo ma ją w przepisie')}
// Co stoi pod „sprawdź, czy o to chodzi”: najpierw to, o co najpewniej chodziło, a nie inne kasze
St.S.days={};const co=(q,K=pusta)=>nazwySieci(zdanie(q,K),F,typG).filter(x=>!x.brak);
for(const[q,n,po]of[['ryż 100 g i brokuł','Ryż biały suchy','Ryż biały ugotowany'],['kurczak 200 g, sałata','Pierś z kurczaka surowa','Pierś z kurczaka pieczona'],['mięso mielone 200 g, makaron','Mięso mielone wieprzowe','Mięso mielone drobiowe'],['zinger i woda','Zinger Burger (KFC)','Zinger Max (KFC)']]){
  const x=co(q).find(x=>x.name===n);ok(x&&!x.sure&&x.inne[0]?.name===po,`„${q}”: pod „${n}” pierwsze jest „${po}”`)}
ok(!co('gulasz z kaszą gryczaną').some(x=>(x.inne||[]).some(a=>/such/.test(a.name))),'bez podanych gramów nie podsuwa suchej kaszy, bo 150 g z talerza to nie 150 g z torebki');
{const k=shift(today(),-1);St.S.days[k]={id:k,items:[{meal:1,name:'Cola zero',g:330,kcal:1,p:0,f:0,c:0}]};const x=co('cola i baton',lista())[0];ok(!x.sure&&x.inne[0]?.name==='Cola','„cola” po jednej coli zero pyta, czy nie zwykła');St.S.days={}}
// Sztuki zjedzone naraz to jedna porcja, a trzy kawy w ciągu dnia to trzy porcje po jednej: chwilę wpisu niesie początek id (uid)
{const k=shift(today(),-1),poz=(name,g,meal,h)=>({id:(+new Date(k+'T'+h)).toString(36)+'abcd',meal,name,g,kcal:g,p:0,f:0,c:0});
  for(const[co,name,g,meal,H,ma]of[['trzy kawy o różnych porach','Kawa z mlekiem',250,3,['08:10:00','11:30:00','15:00:00'],250],['trzy jajka naraz','Jajko',50,0,['08:10:00.100','08:10:00.101','08:10:00.101'],150],['trzy jajka stukane po kolei','Jajko',50,0,['08:10:00','08:10:04','08:10:09'],150],['jabłko rano i jabłko wieczorem','Jabłko',180,3,['10:00:00','20:00:00'],180],['trzy kawy przepisane z wczoraj','Kawa z mlekiem',250,3,['08:10:00.100','08:10:00.101','08:10:00.101'],250]]){
    St.S.days={[k]:{id:k,items:H.map(h=>poz(name,g,meal,h))}};const x=recents(meal)[0];ok(x.g===ma,`${co}: następnym razem ${x.g} g`)}St.S.days={}}
// Reszta zamówienia jest z tej samej sieci, a rozmiar należy do tego, przy czym stoi
for(const[q,...N]of[['big mac i duże frytki',"Big Mac (McDonald's)","Frytki duże (McDonald's)"],['frytki małe i big mac',"Frytki małe (McDonald's)","Big Mac (McDonald's)"],['burger drwala, frytki i cola',"Burger Drwala (McDonald's)","Frytki średnie (McDonald's)",'Cola'],['zinger i frytki','Zinger Burger (KFC)','Frytki (KFC)'],['schabowy i frytki','Kotlet schabowy panierowany','Frytki']]){const w=co(q).map(x=>x.name);ok(w.join()===N.join(),`„${q}”: ${w.join(' + ')}`)}
for(const[q,n]of[['frytki duże i jajko','Jajko'],['kawa duża, banan','Banan'],['pizza duża i cola','Cola']]){const g=t=>co(t).find(x=>x.name===n).g;ok(g(q)===g(q.replace(/ duż[ea]/,'')),`„${q}”: ${n} waży tyle co zwykle`)}
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
