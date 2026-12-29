// Test: spis nazw w szukaniu (core/szukaj.js, nowySpis) daje to samo, co czytanie nazw słowo po słowie. Bez przeglądarki. node tests/spis.js
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{nowySpis,czytajBaze,szukaj}=await I('szukaj.js'),{typoAlts,BASE}=await I('foods.js'),{stem}=await I('zdanie.js');let r;const g=czytajBaze(fs.readFileSync(path.join(R,'produkty.txt'),'utf8'));while(!(r=g.next()).done);
const L=r.value.L,N=L.filter((f,i)=>i%4===0).map(f=>f.n),T0=performance.now(),s=nowySpis(N),ile=performance.now()-T0,wsz=new Set;for(const n of N)for(const w of n.split(/[^a-z]+/))if(w.length>2)wsz.add(w);
const W=[...wsz],rowne=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),set=(a,b)=>rowne([...new Set(a)].sort(),[...new Set(b)].sort());
let z=7;const los=n=>(z=(z*1103515245+12345)&0x7fffffff)%n,zle={ma:0,formy:0,jest:0,bliskie:0};
const Q=[];for(let i=0;i<250;i++){const w=W[los(W.length)],p=1+los(w.length-1),c='abcdeklmnoprstuwyz'[los(18)];Q.push(w,w.slice(0,1+los(w.length)),w.slice(0,p)+c+w.slice(p),w.slice(0,p)+w.slice(p+1),p<w.length-1?w.slice(0,p)+w[p+1]+w[p]+w.slice(p+2):c+w.slice(1))}Q.push('2%','3,2%','7up','0%','ab','x','mleko,','soja');
const pelne=N.map(n=>new Set(n.split(/[^a-z0-9,%]+/).filter(x=>/^[a-z]{3,}$/.test(x)))),lit=N.map(n=>new Set(n.split(/[^a-z]+/).filter(Boolean)));
for(const q of Q){const od=/^[a-z]{3,}$/.test(q)?s.formy(q):[];
  if(/^[a-z]{3,}$/.test(q)&&!set(od.filter(x=>x.startsWith(q.slice(0,2))),W.filter(x=>stem(x)===stem(q)&&x.startsWith(q.slice(0,2)))))zle.formy++;
  const O=od.slice(0,4),b=s.ma(q,new Set(O));if(N.some((n,i)=>!!b[i]!==(n.includes(q)||O.some(x=>pelne[i].has(x)))))zle.ma++;
  if(s.jest(q)!==(/^[a-z]+$/.test(q)&&lit.some(x=>x.has(q))))zle.jest++;
  if(!set(typoAlts(q,s.bliskie(q)),typoAlts(q,W)))zle.bliskie++}
for(const k in zle)ok(!zle[k],`${k}: tak samo dla ${Q.length} słów z ${N.length} nazw${zle[k]?', różnic '+zle[k]:''}`);
ok(ile<120,`spis bez układania słów z góry: ${ile.toFixed(1)} ms`);
{const g2=czytajBaze(fs.readFileSync(path.join(R,'produkty.txt'),'utf8'));while(!(r=g2.next()).done);const t=performance.now(),w=szukaj('mleko',{moje:[],BASE,L:r.value.L});const d=performance.now()-t;ok(w.L.length>5&&d<250,`pierwsze szukanie w nieprzygotowanej bazie: ${Math.round(d)} ms`)}
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})();
