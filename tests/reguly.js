// Reguły odkrywane z historii: prawdziwa ma się znaleźć, przypadkowa nie. node tests/reguly.js
(async()=>{const{reguly}=await import('../core/reguly.js'),{shift,pd}=await import('../core/util.js');let f=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)f++};
let s=11;const R=()=>(s=(s*1103515245+12345)%2147483648)/2147483648,D='2026-12-26',i=(name,meal=0)=>({name,meal,g:100,kcal:100,p:1,f:1,c:1});
const tr=k=>[1,2,5,6].includes(pd(k).getDay()),ctx={trening:tr};
const dni=(sz,inne,los)=>{const o={};for(let n=1;n<=56;n++){const k=shift(D,-n),L=[i('Skyr')];if(R()<(tr(k)?sz:inne))L.push(i('Shake',3));for(let j=0;j<los;j++)if(R()<.4)L.push(i('Rzecz '+j,1));o[k]={items:L}}return o};
let q=reguly(D,dni(.95,.05,0),ctx);ok(q.length===1&&q[0].it.name==='Shake'&&q[0].w==='trening','shake w dni treningu: '+(q[0]&&q[0].tak+' z '+q[0].z));ok(!q.some(x=>x.it.name==='Skyr'),'skyr codziennie to nie reguła');
const d=dni(1,0,0);d[D]={items:[i('Shake',3)]};ok(!reguly(D,d,ctx).length,'już wpisany nie wraca');ok(!reguly('2026-12-24',dni(1,0,0),ctx).length,'w dzień bez treningu cisza');
let znal=0,zle=0;const N=400;for(let n=0;n<N;n++){znal+=reguly(D,dni(.9,.1,0),ctx).some(x=>x.it.name==='Shake');zle+=reguly(D,dni(0,0,12),ctx).length>0}
ok(znal/N>.85,`nawyk z 9 na 10 treningów znaleziony u ${Math.round(znal/N*100)}% osób`);ok(zle/N<.05,`12 przypadkowych rzeczy: zmyślona reguła u ${(zle/N*100).toFixed(1)}% osób`);console.log(f?f+' FAILED':'ALL PASSED');process.exit(f?1:0)})();
