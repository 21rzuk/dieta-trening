// Cały dzień jednym zdaniem, bez przeglądarki: czy każda rzecz trafia do właściwego posiłku, gdy nazwa posiłku stoi raz przed jedzeniem, raz po nim. node tests/dzien-lista.js [-v]
// Lista opowiadań: tests/dzien-lista.txt. Ta sama droga co w ui/app.js (zdBox): dzienZ dzieli tekst na posiłki, a każdy kawałek czyta zwykłe zdanie().
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),v=process.argv.includes('-v');
const{dzienZ,zdanie,posilek,kandydaci,nazwySieci}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{typG}=await I('miary.js'),St=await I('state.js'),{nz}=await I('util.js'),F=[],M=['śniadanie','obiad','kolacja','przekąski'];
St.setS({settings:{},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}});
for(const l of fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n')){const a=l.split('|');if(l&&l[0]!=='#'&&a[8])F.push({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+' '+(a[7]||'')),firma:nz(a[1].slice(a[1].lastIndexOf('('))+' '+a[7]),cala:+a[8]})}
const K=kandydaci(BASE,unitsOf),cz=t=>nazwySieci(zdanie(t,K),F,typG);let n=0,pos=0,wsz=0;
for(const l of fs.readFileSync(path.join(__dirname,'dzien-lista.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;n++;
  const[q0,ot,...E]=l.replace(/\([^)]*\)/g,m=>m.replace(/\|/g,'¦')).split('|').map(x=>x.replace(/¦/g,'|')),q=q0.replace(/\\n/g,'\n'),D=dzienZ(q);
  const res=(D?D.flatMap(d=>cz(d.txt).map(x=>({...x,meal:d.m<0?+ot:d.m}))):cz(q).map(x=>({...x,meal:+ot}))),T=x=>nz(x.brak?x.txt:x.name),uz=new Set,zle=[];let nieTam=0;
  for(const e of E){const k=e.indexOf(':'),ms=e.slice(0,k).split('/').map(Number),w=e.slice(k+1);if(w==='?'){res.forEach((x,i)=>{if(ms.includes(x.meal))uz.add(i)});continue}
    for(const wz of w.split(',')){const opc=wz.endsWith('?'),re=new RegExp(wz.replace('?','')),i=res.findIndex((x,i)=>!uz.has(i)&&(opc||!x.brak)&&re.test(T(x))&&ms.includes(x.meal));
      if(i>=0)uz.add(i);else if(!opc){zle.push(`brakuje: ${M[ms[0]]} ${wz}`);if(res.some(x=>!x.brak&&re.test(T(x))))nieTam=1}}}
  res.forEach((x,i)=>{if(!uz.has(i))zle.push(`ponad: ${M[x.meal]} ${x.brak?`[? ${x.txt}]`:x.name}`)});if(!(D?res.some(x=>!x.brak):posilek(q,res)))zle.push('to nie jest posiłek');
  if(!nieTam)pos++;if(!zle.length)wsz++;
  if(zle.length||v)console.log(`     ${zle.length?nieTam?'ZŁY POSIŁEK ':'rzecz ':''}${q0} → ${res.map(x=>M[x.meal]+' '+(x.brak?`[? ${x.txt}]`:`${x.name} ${x.g} g`)).join(' + ')}${zle.length?' → '+zle.join('; '):''}`)}
ok(pos>=n-1,`posiłek zgadza się przy każdej rozpoznanej rzeczy: ${pos} z ${n} opowiadań`);ok(wsz>=n-6,`wszystko na swoim miejscu: ${wsz} z ${n}`);
// Zwykły wpis jednego posiłku nie może się przez to rozpaść: nazwy z listy i wpisy z tests/zdanie-kcal.txt zostają w otwartym posiłku
{const zle=[...new Set(BASE.map(f=>f.name))].filter(x=>(dzienZ(x.toLowerCase())||[]).length>1),L=fs.readFileSync(path.join(__dirname,'zdanie-kcal.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>l.split('|')[0].split('>>').pop().trim()),dn=L.filter(q=>dzienZ(q)&&!/śniadani|obiad|kolacj|lunch|podwiecz|przekąsk|deser/i.test(q));
  ok(!zle.length,`nazwy z listy to nie całe dni${zle.length?': '+zle.join(', '):''}`);ok(!dn.length,`wpisy bez nazwy posiłku zostają w otwartym${dn.length?': '+dn.join('; '):''}`)}
// „to samo co wczoraj”, „jak wczoraj” i „400 kcal” oddaje bez zmian, bo rozumie je dopiero ui/app.js
for(const[q,o]of[['na śniadanie to samo co wczoraj, na obiad pizza','0 to samo co wczoraj | 1 pizza'],['śniadanie jak wczoraj, obiad schabowy','0 jak wczoraj | 1 schabowy'],['śniadanie 400 kcal, obiad 700 kcal','0 400 kcal | 1 700 kcal'],['na śniadanie owsianka, a na kolację to samo co na śniadanie','0 owsianka | 2 owsianka'],
  ['po treningu odżywka, na kolację łosoś z ryżem','3 odżywka | 2 łosoś z ryżem'],['na obiad i na kolację pierogi','1 pierogi | 2 pierogi'],['wieczorem na kolację po treningu kurczak','2 kurczak']])ok((dzienZ(q)||[]).map(d=>d.m+' '+d.txt).join(' | ')===o,`„${q}” → ${(dzienZ(q)||[]).map(d=>d.m+' '+d.txt).join(' | ')}`);
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
