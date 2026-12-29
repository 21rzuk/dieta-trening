// Zdrobnienia („kawka”, „kotlecik z ziemniaczkami”, „mleczko”), bez przeglądarki: czy zdanie i szukanie znają zwykłe słowo, od którego powstały. node tests/zdrobnienia.js [-v]
// Lista: tests/zdrobnienia.txt.
const fs=require('fs'),path=require('path');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
globalThis.localStorage={getItem(){return null},setItem(){}};
(async()=>{
const R=path.join(__dirname,'..'),V='?v='+(fs.readFileSync(path.join(R,'ui/app.js'),'utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+V),v=process.argv.includes('-v');
const{zdanie,dzienZ,kandydaci,zdrob}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{nz}=await I('util.js'),{szukaj}=await I('szukaj.js'),St=await I('state.js'),L=[];
St.setS({settings:{},days:{},foods:{},favs:{},workouts:{},routines:{},bought:{}});
for(const l of fs.readFileSync(path.join(R,'produkty.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const a=l.split('|');if(a.length>5)L.push({code:a[0],name:a[1],kcal:+a[2],p:+a[3],f:+a[4],c:+a[5],g:+a[6]||100,n:nz(a[1]+(a[7]?' '+a[7]:''))})}
const K=kandydaci(BASE,unitsOf),go=(q,L)=>szukaj(q,{moje:[],BASE,L}).L.map(f=>nz(f.name));let n=0,wZ=0,wS=0,wD=0;
for(const l of fs.readFileSync(path.join(__dirname,'zdrobnienia.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;const k=l.indexOf('|'),q=l.slice(0,k),re=new RegExp(l.slice(k+1));n++;
  const r=zdanie(`banan i ${q}`,K),x=r[1],a=!!x&&!x.brak&&re.test(nz(x.name)),s=go(q),b=re.test(s[0]||''),d=go(q,L).slice(0,3).some(x=>re.test(x));wZ+=a;wS+=b;wD+=d;
  if(v&&!(a&&b&&d))console.log(`     ${q}: zdanie ${x?x.brak?'[?]':x.name:'nic'}, szukanie ${s[0]||'nic'}, z dużą bazą ${go(q,L).slice(0,3).join(', ')||'nic'}`)}
ok(wZ>=n-3,`w zdaniu: ${wZ} z ${n}`);ok(wS>=n-3,`w szukaniu, lista podstawowa: ${wS} z ${n}`);ok(wD>=n-6,`w szukaniu, z dużą bazą wśród trzech pierwszych: ${wD} z ${n}`);
const nie=['miska','miseczka','kółka','kółeczka','czarnuszka','okruszki','makaroniki','kokoski','kasztanki','łódeczki','bitki','pork','pink'].filter(w=>zdrob(nz(w)).length);ok(!nie.length,`to nie zdrobnienia: ${nie.join(', ')||'żadne się nie zamienia'}`);
// co stoi na liście pod swoją nazwą, zostaje sobą
for(const[q,re]of[['serek wiejski',/^serek wiejski/],['ptasie mleczko',/^ptasie mleczko/],['paluszki',/^paluszki/],['zupka chińska',/^zupka chinska/],['pomidorki koktajlowe',/^pomidorki/],['kawa zbożowa',/^kawa zbozowa/]]){const x=zdanie(`banan i ${q}`,K)[1],s=go(q,L)[0]||'';ok(!!x&&!x.brak&&re.test(nz(x.name))&&re.test(s),`„${q}” to dalej ${x&&x.name}`)}
const ile=(t,i)=>{const x=zdanie(t,K)[i];return x&&!x.brak?x.g:0};ok(ile('trzy kotleciki z ciecierzycy',0)===270,'trzy kotleciki z ciecierzycy: 270 g, a nie trzy porcje ciecierzycy');
const b=zdanie('burger z indyka i frytki',K).map(x=>x.name);ok(b.length===2&&/^Burger/.test(b[0]),`„burger z indyka i frytki” to dwie rzeczy: ${b.join(' + ')}`);
const D=dzienZ('na obiad były pierogi ruskie, a na kolację to, co na obiad');ok(D?.length===2&&D[1].m===2&&/pierogi/.test(D[1].txt),'„a na kolację to, co na obiad”');
const t=performance.now();for(const q of['kawka z mleczkiem','kotleciki mielone','placuszki z jabłkami','zupka pomidorowa'])go(q,L);const ms=(performance.now()-t)/4;ok(ms<400,`szukanie zdrobnienia: ${ms.toFixed(0)} ms`);
console.log(fails?`\n${fails} FAIL`:'\nWszystko OK');process.exit(fails?1:0)})();
