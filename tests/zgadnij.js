// Test: własny produkt zgadywany z podobnych nazw (core/zgadnij.js). Człowiek podaje nazwę, reszta przychodzi sama i dopasowuje się do jego poprawek.
// Bez przeglądarki: node tests/zgadnij.js
const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{const K=path.join(__dirname,'..'),V=fs.readFileSync(path.join(K,'core','zgadnij.js'),'utf8').match(/\?v=([\w.]+)/)[1],imp=f=>import(pathToFileURL(path.join(K,'core',f)).href+'?v='+V);
const{zgadnij,dopelnij}=await imp('zgadnij.js'),{BASE}=await imp('foods.js'),{nz}=await imp('util.js');
const S=fs.readFileSync(path.join(K,'produkty.txt'),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const a=l.split('|');return{name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],n:nz(a[1])}}),L=[...BASE,...S],kc=o=>4*o.p+9*o.f+4*o.c;
for(const[n,a,b,g]of[['Zupa pomidorowa cioci',20,60,300],['Skyr waniliowy z promocji',60,95,150],['Bułka z ziarnami',240,330,60],['Sernik mamy',230,380,90],['Oliwa z wyspy',780,900,10],['Leczo z cukinią',35,110,200]]){const z=zgadnij(n,L);ok(z.ile>=3&&z.kcal>=a&&z.kcal<=b&&z.g===g,`${n}: ${z.kcal} kcal (powinno ${a}–${b}), porcja ${z.g} g`);ok(Math.abs(kc(z)-z.kcal)<=.03*z.kcal+3,'  makro zgadza się z kaloriami: '+[z.p,z.f,z.c].join(' '))}
const z=zgadnij('Kotlety z cukinii',L);
{const o=dopelnij(z,{kcal:200});ok(o.kcal===200&&Math.abs(kc(o)-200)<5&&Math.abs(o.p/o.f-z.p/z.f)<.15,'własne kalorie: makro rośnie w tych samych proporcjach')}
{const o=dopelnij(z,{p:20});ok(o.p===20&&o.f===z.f&&o.c===z.c&&Math.abs(kc(o)-o.kcal)<=1,'własne białko: kalorie liczą się z makro')}
{const o=dopelnij(z,{kcal:200,p:20});ok(o.kcal===200&&o.p===20&&Math.abs(kc(o)-200)<5&&o.f>0&&o.c>0,'własne kalorie i białko: tłuszcz i węglowodany biorą resztę')}
{const o=dopelnij(z,{kcal:100,p:40});ok(o.f===0&&o.c===0&&o.p===40,'białka więcej niż kalorii: reszta to zero, nigdy minus')}
{const o=dopelnij(z,{kcal:0});ok(o.kcal===0&&o.p===0&&o.f===0&&o.c===0,'zero kalorii: samo zero')}
{const o=dopelnij(z,{kcal:123,p:1,f:2,c:3});ok(o.kcal===123&&o.p===1&&o.f===2&&o.c===3,'cztery własne liczby zostają bez zmian')}
{const q=zgadnij('Xyzzy qwrt',L),o=dopelnij(q,{kcal:150});ok(q.ile===0&&q.kcal===0&&!q.pewne&&q.g===100,'nic podobnego: kalorii nie zmyślam');ok(o.kcal===150&&Math.abs(kc(o)-150)<4,'nic podobnego, ale są kalorie: makro jak w zwykłym jedzeniu')}
ok(zgadnij('',L).ile===0&&zgadnij('Zupa',BASE.slice(0,2)).ile===0,'pusta nazwa i pusta baza nie wywracają zgadywania');
// celność: co 60. produkt ze sklepu udaje nieznany
const E=[],P=[];for(let j=BASE.length;j<L.length;j+=60){const x=L[j];if(!(x.kcal>4)||Math.abs(kc(x)-x.kcal)>.25*x.kcal+15)continue;const a=zgadnij(x.name,L,0,j);if(!a.ile)continue;E.push(Math.abs(a.kcal-x.kcal)/x.kcal);P.push(Math.abs(zgadnij(x.name,L,x.kcal,j).p-x.p))}
const med=a=>a.sort((x,y)=>x-y)[a.length>>1];ok(E.length>400&&med(E)<.15&&med(P)<1.5,`na ${E.length} produktach: kalorie z samej nazwy ±${Math.round(med(E)*100)}% w połowie przypadków, białko z nazwy i kalorii ±${med(P).toFixed(1)} g`);
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})();
