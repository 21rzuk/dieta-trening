// Kalorie i makro najczęściej jedzonych rzeczy porównane z niezależnymi tabelami (tools/wzorce.txt): node tests/wartosci.js [-v]
// Bez przeglądarki. Rzecz jest w porządku, gdy zgadza się w 15% z choć jednym źródłem i z medianą polskich etykiet (od 5 produktów);
// inaczej musi mieć w wykazie wiersz „!” z powodem i największą dopuszczoną różnicą. Makro liczy się w kaloriach, żeby 0,2 g tłuszczu w jabłku nie było błędem.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const V=(fs.readFileSync(R+'/ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],{BASE}=await import('../core/foods.js?v='+V);
const by=new Map(BASE.map(f=>[f.name,f])),L=[];let o,zle=0;const FAIL=m=>{zle++;console.log('FAIL '+m)};
for(const l of fs.readFileSync(R+'/tools/wzorce.txt','utf8').split('\n')){if(!l||l[0]==='#')continue;
  if(l[0]==='='){L.push(o={n:l.slice(2),r:[]});continue}
  if(l[0]==='!'){const[m,d]=l.slice(2).split('|');o.max=+m;o.opis=d;continue}
  const[z,k,b,t,w,bl]=l.split('|');o.r.push({z,k:+k,b:+b,t:+t,w:+w,bl:+bl||0})}
// różnica kalorii i makro (w kcal) względem jednego źródła; węglowodany z tabel USDA mogą być z błonnikiem albo bez
const kc=(f,r)=>Math.abs(f.kcal-r.k)<=5?0:(f.kcal/r.k-1)*100;
const rozne=(f,r)=>{const a=[],p=kc(f,r);if(Math.abs(p)>15)a.push('kcal '+(p>0?'+':'')+Math.round(p)+'%');const g=Math.max(8,.15*Math.max(r.k,f.kcal));
  if(Math.abs(f.p-r.b)*4>g)a.push(`białko ${f.p} zamiast ${r.b}`);if(Math.abs(f.f-r.t)*9>g)a.push(`tłuszcz ${f.f} zamiast ${r.t}`);
  const c=f.c>r.w?f.c-r.w:Math.max(0,r.w-r.bl-f.c);if(c*4>g)a.push(`węglowodany ${f.c} zamiast ${r.w}`);return a};
let opisane=0;for(const o of L){const f=by.get(o.n);if(!f){FAIL('nie ma w bazie: '+o.n);continue}if(!o.r.length){FAIL('brak źródła: '+o.n);continue}
  const w=o.r.map(r=>[r,rozne(f,r)]),pl=w.find(([r])=>/^PL /.test(r.z)&&+r.z.slice(3)>=5),ok=w.some(x=>!x[1].length)&&!(pl&&pl[1].length);
  const bl=Math.min(...o.r.map(r=>Math.abs(kc(f,r))));
  if(process.argv.includes('-v'))console.log((ok?'  ':'! ')+o.n+' '+f.kcal+' kcal: '+w.map(([r,a])=>r.z+' '+r.k+(a.length?' ('+a.join(', ')+')':'')).join('; '));
  if(o.opis){opisane++;if(bl>o.max)FAIL(`${o.n}: ${f.kcal} kcal, różnica ${Math.round(bl)}% większa niż opisana ${o.max}%`)}
  else if(!ok)FAIL(`${o.n}: ${f.kcal}|${f.p}|${f.f}|${f.c} nie zgadza się: `+w.filter(x=>x[1].length).map(([r,a])=>r.z+' '+a.join(', ')).join('; '))}
// kalorie muszą wynikać z makro (błonnik i alkohol dają różnicę, dlatego 20%; drinki i piwo bez tego sprawdzenia)
for(const o of L){const f=by.get(o.n);if(!f||/^(Piwo|Mojito|Krwawa Mary|Whisky z|Cuba libre|Gin z|Sangria|Tequila)/.test(o.n))continue;const m=4*f.p+9*f.f+4*f.c;if(Math.abs(m-f.kcal)>Math.max(12,.2*f.kcal))FAIL(`${o.n}: makro daje ${Math.round(m)} kcal, a wpisane jest ${f.kcal}`)}
// ta sama rzecz z dodatkiem nie może mieć mniej kalorii
for(const[a,b]of[['Kawa z mlekiem','Kawa z mlekiem i cukrem'],['Frytki pieczone','Frytki'],['Frytki','Frytki smażone']]){const x=by.get(a),y=by.get(b);if(!x||!y||x.kcal>y.kcal)FAIL(`${a} (${x&&x.kcal}) ma więcej kalorii niż ${b} (${y&&y.kcal})`)}
// zwykła porcja: poniżej 25% od porcji z etykiet albo tabel, inaczej z powodem (tools/porcje-wzorce.txt)
let np=0;for(const l of fs.readFileSync(R+'/tools/porcje-wzorce.txt','utf8').split('\n')){if(!l||l[0]==='#')continue;np++;const[n,g,,d]=l.split('|'),f=by.get(n);if(!f){FAIL('porcje, nie ma w bazie: '+n);continue}
  if(+g&&!d&&Math.abs(f.g/g-1)>=.25)FAIL(`${n}: porcja ${f.g} g, a zwykle ${g} g`);if(+g&&d&&Math.abs(f.g/g-1)<.17)FAIL(`${n}: porcja ${f.g} g zgadza się z ${g} g, powód niepotrzebny`)}
if(np<120)FAIL('w wykazie porcji jest tylko '+np+' rzeczy');
if(L.length<120)FAIL('w wykazie jest tylko '+L.length+' rzeczy');
console.log(zle?`${zle} FAILED z ${L.length}`:`ALL PASSED ${L.length} rzeczy, w tym ${opisane} z opisaną różnicą`);process.exit(zle?1:0)})();
