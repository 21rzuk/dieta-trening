// Pomiar core/zgadnij.js: losowe produkty ze sklepów udają nieznane i są zgadywane z pozostałych.
// Uruchomienie: node tools/zgadnij-pomiar.mjs [ile, domyślnie 1500]
import fs from 'fs';
const K=new URL('..',import.meta.url),V=fs.readFileSync(new URL('ui/app.js',K),'utf8').match(/const VER='([0-9.]+)'/)[1],imp=f=>import(new URL(f+'?v='+V,K));
const {zgadnij}=await imp('core/zgadnij.js'),{BASE}=await imp('core/foods.js'),{nz}=await imp('core/util.js');
const L=fs.readFileSync(new URL('produkty.txt',K),'utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const a=l.split('|');return{code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],n:nz(a[1]+(a[7]?' '+a[7]:''))}});
const D=[...BASE,...L],n0=BASE.length,ILE=+process.argv[2]||1500;let s=7;const los=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;
const E={},dod=(k,x)=>(E[k]??=[]).push(x);let brak=0,t=0,pew=0;
for(let i=0;i<ILE;i++){let j;do j=n0+Math.floor(los()*L.length);while(!D[j].code||D[j].kcal<5||Math.abs(4*D[j].p+9*D[j].f+4*D[j].c-D[j].kcal)>.25*D[j].kcal+15);const x=D[j],t0=performance.now(),a=zgadnij(x.name,D,0,j);t+=performance.now()-t0;
  if(!a.ile){brak++;continue}const e=Math.abs(a.kcal-x.kcal)/x.kcal*100;dod('sama nazwa: kcal %',e);dod(a.pewne?'  gdy sąsiedzi zgodni: kcal %':'  gdy niezgodni: kcal %',e);if(a.pewne)pew++;
  const b=zgadnij(x.name,D,x.kcal,j);dod('nazwa i kcal: białko g',Math.abs(b.p-x.p));dod('nazwa i kcal: tłuszcz g',Math.abs(b.f-x.f));dod('nazwa i kcal: węglowodany g',Math.abs(b.c-x.c))}
const q=(a,p)=>[...a].sort((x,y)=>x-y)[Math.floor(p*(a.length-1))].toFixed(1);
console.log(`${ILE} produktów, bez podobnych ${brak}, sąsiedzi zgodni przy ${(100*pew/ILE).toFixed(0)}%, średnio ${(t/ILE).toFixed(1)} ms`);
for(const[k,a]of Object.entries(E))console.log(k.padEnd(34),'mediana',q(a,.5),' 75% do',q(a,.75),' 90% do',q(a,.9));
for(const w of['Zupa babci','Zupa pomidorowa cioci','Skyr waniliowy nowy','Kotlety z cukinii','Baton proteinowy wiśnia','Leczo','Bułka z ziarnami','Sernik mamy','Pasztet z dzika','Kebab u Alego'])console.log(w,JSON.stringify(zgadnij(w,D)));
