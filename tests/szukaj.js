// Test: właściwy produkt na pierwszym miejscu i z sensowną porcją, tak jak ludzie piszą i mówią (odmiana, skróty, literówki, potocznie). Bez przeglądarki.
// node tests/szukaj.js        lista: tests/szukaj.txt
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V);
const{BASE,foodAlts}=await I('foods.js'),{typG}=await I('miary.js'),{nz}=await I('util.js'),{szukaj}=await I('szukaj.js'),L=[];
for(const l of fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length<6)continue;
  L.push({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:'')),...(a[8]?{firma:nz(a[1].slice(a[1].lastIndexOf('('))+' '+a[7]),cala:+a[8]}:{})})}
const go=(q,moje=[])=>szukaj(q,{moje,BASE,L});let n=0,p1=0,por=0;const zle=[];
for(const l of fs.readFileSync(path.join(__dirname,'szukaj.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const y=l.split('|'),q=y.shift(),b=+y.pop(),a=+y.pop(),re=new RegExp(y.join('|')),f=go(q).L[0],g=f?f.n?typG(f):f.g:0;n++;
  if(f&&re.test(nz(f.name))){p1++;if(g>=a&&g<=b)por++;else zle.push(`${q}: porcja ${g} g`)}else zle.push(`${q}: ${f?f.name:'nic'}`)}
console.log('     '+zle.join('\n     '));
ok(p1>=n-5,`właściwy produkt pierwszy: ${p1} z ${n}`);ok(por>=n-9,`i z dobrą porcją: ${por} z ${n}`);
const M=[{name:'Kotlet babci Zosi',g:150},{name:'Mleko owsiane Barista',g:200},{name:'Zupa krem z serem',g:300}];
ok(go('kotlety',M).L[0]===M[0],'własny produkt też po odmianie i przed listą');ok(go('mle',M).L[0]===M[1],'własny produkt pierwszy od trzech liter');
ok(go('kotlet babic',M).L[0]===M[0],'literówka we własnym produkcie');
ok(go('xqzwv').L.length===0,'bełkot bez wyników');ok(go('z').L.length>0&&go('mleko 2%').L[0].name==='Mleko 2%','jedna litera i procenty');
for(const[q,re,od,doo]of[['pepsi',/^pepsi/,20,45],['knoppers',/^knoppers \(/,500,600],['kubus',/^kubus$/,20,60],['lion',/^lion/,470,520],['michalki',/^michalki \(/,450,560],['coca cola',/^coca cola/,38,45],['red bull',/^red bull/,40,50]]){const f=go(q).L[0];ok(re.test(nz(f.name))&&f.kcal>=od&&f.kcal<=doo,`„${q}”: najpierw zwykła odmiana (${f.name}, ${Math.round(f.kcal)} kcal)`)} // sama marka to nie „Pepsi Max Soda Mix”
ok(/^napoj izoton/.test(nz(go('izotonik').L[0].name))&&/^napoj energ/.test(nz(go('energetyk').L[0].name)),'„izotonik” i „energetyk” to napoje, a nie proszek');
{const zle=BASE.filter((f,i)=>i%7===0&&/ /.test(f.name)&&!/[(]/.test(f.name)&&go(f.name).L[0]?.name!==f.name).map(f=>f.name);ok(!zle.length&&['Sałatka z tuńczykiem','Kawa zbożowa','Ziemniaki gotowane','Owsianka na wodzie'].every(n=>go(n).L[0].name===n),'cała nazwa wpisana słowo w słowo jest pierwsza '+zle)}
const w=go('burger').L;ok(w.filter(f=>f.firma).length<=12,'najwyżej 12 z piekarni i sieci');ok(new Set(go('ser').L.map(f=>nz(f.name))).size===go('ser').L.length,'bez powtórzeń');
for(const[n,re]of[['Zupa pomidorowa',/^zupa/],['Rosół z makaronem',/^(zupa|barszcz|zurek)/],['Kotlet mielony',/^kotlet/],['Pierogi ruskie',/^pierogi/],['Surówka z kapusty (coleslaw)',/^surowka|^pomidor/],['Makaron carbonara',/^makaron z|^spaghetti/],['Fasolka po bretońsku domowa',/^(?!pomidor|ogorek|papryk)/],['Pierogi ruskie',/^pierogi (z (mies|kapu)|leniw)/]]){const l=foodAlts({name:n,meal:1}).slice(0,3).map(f=>f.name);ok(l.length===3&&l.every(x=>re.test(nz(x))),`zamiast „${n}”: ${l.join(', ')}`)}
let t=performance.now();for(const q of['k','ku','kur','kurcz','kurczak z ryzem'])go(q);ok(performance.now()-t<600,'pięć szukań w '+Math.round(performance.now()-t)+' ms');
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})();
