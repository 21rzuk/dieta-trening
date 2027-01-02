// Reguły, które budzą się dopiero na swoje słowo (core/wzor.js): żadna nie może przespać zdania, do którego pasuje. node tests/wzor.js. Zdania są wymyślone.
globalThis.localStorage={getItem(){return null},setItem(){}};const fs=require('fs'),R=__dirname+'/../';let zle=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)zle++};
(async()=>{const V=(fs.readFileSync(R+'ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'.js?v='+V),{WZ,slowa,wszystkieWz}=await I('wzor');
// 1. jakie słowa wychodzą z wzoru; null znaczy „reguła pracuje zawsze”
const jak=(r,ma)=>{const w=slowa(r.source),j=w&&w.sort().join(' | ');ok(j===(ma&&ma.split(' | ').sort().join(' | ')),`/${r.source}/ → ${j}`)};
jak(/(^|\s)kaw[ęy] bez (?:cukru|mleka)/giu,'cukru | mleka'); // z kilku możliwych list bierze krótszą, gdy słowa są dość długie
jak(/nie (?:doj|zj)ad[łl]/iu,'nie dojadł | nie dojadl | nie zjadł | nie zjadl');
jak(/(?<!z )ser(?!nik)em?/,'sere | serem');
jak(/(\d+) *x *(\d+)/,'x');jak(/[^a-z]+/,null);jak(/(?:a|b|)c/,'ac | bc | c');jak(/(?:^|ser)|mleko/,null);jak(/x{0,3}yz/,'yz');jak(/(?:ab)+d{2}/,'ab');jak(/Ser|ŻUREK/i,'ser | żurek');jak(/\u0105x/,'ąx');jak(/a(?=\s+masło)/,'masło');jak(/(?:dwa|trzy)?/,null);
// 2. działa jak zwykły wzór w każdym użyciu
const t='Ser i dwa sery, a potem ser.',n='nic tu nie ma';for(const[z,f]of[['ser','g'],['(s)er(y)?','gi'],['(?<a>dwa) s','u'],['żurek','giu'],['^a','m']])for(const x of[t,n]){const a=()=>new RegExp(z,f),b=()=>WZ(z,f),J=JSON.stringify,g=f.includes('g');
  const para=[['replace',r=>x.replace(r,'[$1]')],['replace z funkcją',r=>x.replace(r,(...m)=>J(m))],['match',r=>x.match(r)],['search',r=>x.search(r)],['split',r=>x.split(r)],['test',r=>{r.lastIndex=0;return[r.test(x),r.test(x),r.test(x),r.lastIndex]}],['exec',r=>{r.lastIndex=0;return[r.exec(x),r.exec(x)]}],...g?[['matchAll',r=>[...x.matchAll(r)].map(m=>[m.index,...m])]]:[]];
  const inne=para.filter(([,fn])=>J(fn(a()))!==J(fn(b()))).map(p=>p[0]);ok(!inne.length,`/${z}/${f} na „${x}” jak zwykły wzór${inne.length?', inaczej: '+inne.join(', '):''}`)}
// 3. każda reguła Szlifu na każdym zdaniu z testów: gdy wzór pasuje, słowa są w tekście
const[F,Z]=await Promise.all([I('foods'),I('zdanie')]),M=await Promise.all('mowa notka czastka kuchnia roznica slysze poprawka pizza paczka data uslyszane trening-zdanie poprawka-trening cardio-zdanie superseria-zdanie'.split(' ').map(I)),[mowa,notka,czastka,kuchnia,roznica,,poprawka,pizza,,data,usl,tren,,cardio]=M;
const K=Z.kandydaci(F.BASE,F.unitsOf),zd=q=>Z.zdanie(q,K),Q=new Set;for(const f of fs.readdirSync(__dirname))if(/\.txt$/.test(f))for(const l of fs.readFileSync(__dirname+'/'+f,'utf8').split('\n'))if(l&&l[0]!=='#'&&l.length<400)Q.add(l.split('|')[0].split('>>').pop().replace(/\\n/g,'\n').trim());
const T=[...Q],it=zd('dwie bułki, szynka i kawa'),proste=w=>w.length>3;
for(const q of T.filter((_,i)=>!(i%12))){notka.notka(q);notka.skroty(q);mowa.mowa(q);kuchnia.garnek(q);kuchnia.potoczne(q);kuchnia.resztki(q);czastka.czastki(q);czastka.naPotem(q);roznica.prosciej(q,Z.stem,proste);roznica.zamienNa(q,Z.stem,proste);Z.dzienZ(q);zd(q);poprawka.poprawkaZ(q,it,zd);pizza.zMenu(q,zd,F.BASE);data.daty(q);usl.uslysz(q);tren.trZ(q);cardio.cardioZ(q)} // budzi reguły składane w środku funkcji
const W=wszystkieWz(),spi=[];let trafien=0;for(const w of W){const r=new RegExp(w.source,w.flags.replace(/[gy]/g,''));for(const q of T)for(const x of[q,q.toLowerCase()])if(r.test(x)){trafien++;if(!w.ma(x))spi.push(`/${w.source.slice(0,90)}/ na „${x.slice(0,90)}”`)}}
ok(!spi.length,`${W.length} reguł, ${T.length} zdań, ${trafien} trafień i żadna reguła nie śpi${spi.length?': '+spi.length+', np. '+spi.slice(0,3).join('; '):''}`);ok(W.length>300&&trafien>5000,'próba jest dość duża');
const bez=W.filter(w=>!slowa(w.source)).length;ok(bez<W.length/3,`bez słów, więc zawsze na nogach: ${bez} z ${W.length}`);
// 4. \p{L} we wzorze każe przeglądarce rozpisać litery wszystkich alfabetów świata: pół do jednej milisekundy na każdy taki wzór przy pierwszym użyciu
const pl=[];for(const d of['core','ui'])for(const f of fs.readdirSync(R+d))if(/\.js$/.test(f)&&/\\p\{L\}/.test(fs.readFileSync(R+d+'/'+f,'utf8').replace(/^\s*(?:\/\/|\/\*).*$/gm,'')))pl.push(d+'/'+f);
ok(!pl.length,'litery we wzorach to a-zà-ỹ (z „i”) albo A-Za-zÀ-ÖØ-ỹ, nie \\p{L}'+(pl.length?': '+pl.join(', ')+'. Zamiana: node tools/litery.mjs':''));
console.log(zle?zle+' FAILED':'ALL PASSED');process.exit(zle?1:0)})();
