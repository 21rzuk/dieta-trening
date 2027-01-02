// Test: gotowa duża baza (baza.txt, core/baza.js) daje to samo, co czytanie produkty.txt wiersz po wierszu i nazw słowo po słowie. Bez przeglądarki. node tests/spis.js
const fs=require('fs'),path=require('path'),assert=require('assert');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{szukaj}=await I('szukaj.js'),{slowaN,numery}=await I('baza.js'),{typoAlts,BASE}=await I('foods.js'),{stem}=await I('zdanie.js'),T=await import('../tools/baza.mjs');
ok(fs.readFileSync(path.join(R,'baza.txt')).equals(T.nowa()),'baza.txt jest zrobiona z tego produkty.txt (jeśli nie: node tools/baza.mjs, potem nowe DBV w core/foods.js)');
const A=T.czytaj(),t0=performance.now(),B=T.baza(),ile=performance.now()-t0,rowny=(a,b)=>{try{assert.deepStrictEqual(a,b);return true}catch(e){return false}};
ok(A.every((f,i)=>rowny(B.get(i),f)),`każdy z ${A.length} produktów taki sam, czytany pojedynczo`);ok(rowny(T.baza().L,A),'i wszystkie naraz');
ok(A.every((f,i)=>!f.code||i%50||B.kod(f.code)===B.get(i))&&!B.kod('123')&&!B.kod('x')&&!B.kod(''),'kod kreskowy trafia w swój produkt');ok(rowny(B.F,A.filter(f=>f.firma)),'piekarnie i sieci');
ok(B.kodZ(A[5000].name)&&!B.kodZ('Nie ma takiego'),'czy produkt o tej nazwie ma kod');
// słownik kontra nazwy czytane po kolei
const slowa=A.map(f=>slowaN(f.n)),wsz=new Set;for(const s of slowa)for(const w of s)if(/^[a-z]{3,}$/.test(w))wsz.add(w);
const W=[...wsz],set=(a,b)=>rowny([...new Set(a)].sort(),[...new Set(b)].sort());
let z=7;const los=n=>(z=(z*1103515245+12345)&0x7fffffff)%n,zle={zbior:0,odmiany:0,cale:0,pierwsze:0,formy:0,jest:0,bliskie:0};
const Q=[];for(let i=0;i<60;i++){const w=W[los(W.length)],p=1+los(w.length-1),c='abcdeklmnoprstuwyz'[los(18)];Q.push(w,w.slice(0,1+los(w.length)),w.slice(0,p)+c+w.slice(p),w.slice(0,p)+w.slice(p+1),p<w.length-1?w.slice(0,p)+w[p+1]+w[p]+w.slice(p+2):c+w.slice(1))}Q.push('2%','3,2%','7up','0%','ab','x','soja','coca-cola','m&m',"lay's",'d.o.p','молоко','œuf');
const N=A.map(f=>f.n),nr=b=>{const o=[];numery(b,i=>{o.push(i)});return o},zg=(b,f)=>{const o=nr(b),s=new Set(o);return o.every((x,i)=>!i||x>o[i-1])&&N.every((n,i)=>s.has(i)===f(n,i))},pelne=slowa.map(s=>new Set(s));
// pierwsze słowo nazwy bez tego, co w nawiasach: tyle musi zaznaczyć bit „zaczyna nazwę” (może zaznaczyć więcej, stopień i tak liczy się potem z nazwy)
const P1=A.map(f=>slowaN(f.n.replace(/\([^)]*\)?/g,' ')).find(w=>/[a-z0-9,%]/.test(w))||'');
for(const q of Q){const prosta=slowaN(q)[0]===q,b=B.zbior(q);if(!zg(b.w,n=>n.includes(q)))zle.zbior++;if(!prosta)continue;
  const sP=new Set(nr(b.p));if(!P1.every((w,i)=>!w.includes(q)||sP.has(i)))zle.pierwsze++;const f=B.pierwsze(q,[]),sF=f&&new Set(nr(f.P));if(f&&!P1.every((w,i)=>!w.startsWith(q)||sF.has(i)))zle.pierwsze++;
  const od=/^[a-z]{3,}$/.test(q)?B.slowa.formy(q):[];if(/^[a-z]{3,}$/.test(q)&&!set(od,W.filter(x=>x.startsWith(q.slice(0,2))&&stem(x)===stem(q))))zle.formy++;
  const O=od.slice(0,4),d=B.odmiany(b,O);if(!zg(d.w,(n,i)=>n.includes(q)||O.some(x=>pelne[i].has(x))))zle.odmiany++;const sC=new Set(nr(d.c));if(!N.every((n,i)=>!(pelne[i].has(q)||O.some(x=>pelne[i].has(x)))||sC.has(i)))zle.cale++; // „stoi całe” też może zaznaczyć więcej
  if(B.slowa.jest(q)!==(/^[a-z]+$/.test(q)&&slowa.some(s=>s.some(w=>w===q||w.split(/[^a-z]+/).includes(q)))))zle.jest++;
  if(!set(typoAlts(q,B.slowa.bliskie(q)),typoAlts(q,W)))zle.bliskie++}
for(const k in zle)ok(!zle[k],`${k}: tak samo dla ${Q.length} słów z ${N.length} nazw${zle[k]?', różnic '+zle[k]:''}`);
ok(B.jest('serek wiejski',f=>f.n.includes('serek wiejski'))&&!B.jest('serek wiejski',()=>false)&&!B.jest('xqzwv',()=>true),'czy jest nazwa z tym kawałkiem');
ok(ile<40,`otwarcie bazy: ${ile.toFixed(1)} ms`);
{const C=T.baza(),t=performance.now(),w=szukaj('mleko',{moje:[],BASE,L:C}),d=performance.now()-t;ok(w.L.length>5&&d<120,`pierwsze szukanie w dopiero co otwartej bazie: ${Math.round(d)} ms`);ok(C.pam.size<1500,`przeczytane nazwy: ${C.pam.size} z ${C.n}`)}
{const H=['m','mleko','ser','kurczak z ryżem','serek wiejski piątnica','bananay','wafle ryżowe z solą morską'];for(let i=0;i<30;i++)for(const q of H)szukaj(q,{moje:[],BASE,L:B});const C=H.map(q=>{const t=performance.now();for(let i=0;i<10;i++)szukaj(q,{moje:[],BASE,L:B});return(performance.now()-t)/10});ok(Math.max(...C)<15,'szukanie, najdłużej: '+Math.max(...C).toFixed(1)+' ms')}
// spis do czytania zdań: lista wbudowana układana słowo po słowie, na żądanie, razem ze spisem własnych rzeczy, kontra wszystko ułożone naraz, rzecz po rzeczy
{const{kandydaci}=await I('zdanie.js'),{unitsOf}=await I('foods.js'),w=(n,g,o)=>({name:n,g,kcal:100,p:5,f:5,c:5,...o}),moje=[w('Skyr waniliowy babci (Zosi)',150,{rc:1,cnt:4}),w('Jajko',168,{rc:1,cnt:9}),w('Mleko 3,2%',200,{fav:1}),w('Leczo bez papryki',300,{}),w('Ryż basmati suchy',90,{rc:1}),w('Kanapka z pastą i serem',140,{rc:1}),w('Serek wiejski',0,{rc:1}),w('Chipsy lekko solone',30,{rc:1})],mm={jajko:{'szt.':61},banan:{'szt.':99},'skyr waniliowy babci (zosi)':{miska:210}};
  for(const[co,L,m]of[['bez własnych rzeczy',[],undefined],['z własnymi rzeczami i miarami',moje,mm]]){const X=kandydaci([...L,...BASE],unitsOf,m),t=performance.now(),Y=kandydaci(L,unitsOf,m,BASE),d=performance.now()-t,c=(J,x)=>[x.n,x.f.g,x.f.dg,JSON.stringify(x.f.units),x.P,x.kg,x.dom,x.stan,Math.round(J.kol(x)*1e9)],wp=J=>s=>(J.post.get(s)||[]).map(x=>[...c(J,x.c),x.k,x.r,x.kara,x.rdzen,x.bez]),naj=(a,f,g)=>a.filter(s=>!rowny(f(s),g(s)));
    const S=[...X.post.keys()],zle=[...naj(S,wp(X),wp(Y)),...naj([...X.rody.keys()],s=>X.rody.get(s).map(x=>c(X,x)),s=>(Y.rody.get(s)||[]).map(x=>c(Y,x))),...naj([...X.naz.keys()],s=>c(X,X.naz.get(s)),s=>c(Y,Y.naz.get(s))),...naj([...X.bezy.keys()],s=>X.bezy.get(s),s=>Y.bezy.get(s)),...naj([...X.cale.keys()],s=>[...new Set(X.cale.get(s).map(String))].sort(),s=>[...new Set((Y.cale.get(s)||[]).map(String))].sort()),...[...X.glowy].filter(s=>!Y.glowy.has(s)),...[...X.rzecz].filter(s=>!Y.rzecz.has(s)),...X.voc.filter(s=>!Y.voc.includes(s)),...Y.voc.filter(s=>!X.post.has(s)).map(s=>'nadmiar '+s),...S.map(s=>s+'q').filter(s=>!X.post.has(s)&&(Y.post.has(s)||Y.glowy.has(s)||Y.rzecz.has(s)||Y.naz.has(s)))];
    ok(!zle.length,`spis do zdań ${co}: ${S.length} rdzeni tak samo jak układany cały (gotowy po ${d.toFixed(1)} ms) ${zle.slice(0,5)}`)}}
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})();
