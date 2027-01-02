// Test: dyskografia składana po kolei. Po zdjęciu ostatnich treningów i dołożeniu innych płyty są takie, jakby liczyły się od zera. Do tego zapis tysięcy i kolejność alfabetyczna jak w przeglądarce. Dane wymyślone, bez przeglądarki.
// node tests/plyty-po-kolei.js
const path=require('path'),{pathToFileURL}=require('url'),rok=require('./rok-dane'),imp=f=>import(pathToFileURL(path.join(__dirname,'../core',f)).href),J=JSON.stringify;
let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const{albums,dyskografia,order}=await imp('plyty.js'),{tys,abc}=await imp('util.js');let zle=0,n=0;
for(let z=1;z<=6;z++){const S=rok(Date.UTC(2026,10,2,12),{dni:365,treningi:60+z*20,ziarno:z}),W=Object.values(S.workouts).filter(w=>w.end&&!w.kind).sort(order),o={bw:80,reset:z%3?{}:{'Martwy ciąg':W[30].date}},d=dyskografia(o),L=[];
  let R=z*7919;const r=m=>(R=(R*1103515245+12345)%2147483648)%m,daj=w=>{d.dodaj(w);L.push(w)};W.forEach(daj);if(J(d.out)!==J(albums(W,o)))zle++;
  for(let k=0;k<15;k++){for(let q=r(25);q--;){d.cofnij();L.pop()}for(let q=r(25);q--;){const w=JSON.parse(J(W[r(W.length)]));w.id='x'+k+'_'+q;if(!r(9))w.ex=[];daj(w)}const e=dyskografia(o);L.forEach(e.dodaj);if(J(e.out)!==J(d.out))zle++;n++}}
ok(!zle,`płyty po ${n} cofnięciach i dołożeniach jak liczone od zera`);
const T=[0,7,999,1e3,9999,1e4,12345,123456,1234567];ok(T.every(x=>tys(x)===x.toLocaleString('pl')),'tysiące: '+T.map(tys).join('; '));
const N=['Żurek','zupa','Zupa','Źródlana','łosoś','Lody','Ćwikła','cola','Cola zero','Jajko','jajecznica','2 jajka','ser 30%','ser (kozi)','Ser','śledź','sok','Élan','ogórek','Ostra papryka'];
ok(J([...N].sort(abc))===J([...N].sort((a,b)=>a.localeCompare(b,'pl'))),'kolejność jak localeCompare: '+[...N].sort(abc).slice(0,6).join(', '));
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
