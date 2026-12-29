// Słowa źle usłyszane przez telefon: poprawia się tylko na zwykłe jedzenie, a zwykłe słowa zostają. node tests/slysze.js. Zdania są wymyślone.
globalThis.localStorage={getItem(){return null},setItem(){}};const fs=require('fs');let zle=0;const ok=(c,t)=>{console.log((c?'ok   ':'FAIL ')+t);if(!c)zle++};
(async()=>{const V=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V),Z=await I('zdanie.js'),F=await I('foods.js'),S=await I('slysze.js'),{nz}=await I('util.js');
const K=Z.kandydaci(F.BASE,F.unitsOf),W=new Set(nz(fs.readFileSync(__dirname+'/../produkty.txt','utf8')).match(/[a-z]+/g)),zna=n=>W.has(n)||Z.znane(n,K),po=q=>S.slysze(q,zna);
for(const[q,ma]of[['buka z masłem i gefil','bułka z masłem i kefir'],['ryż z tączykiem','ryż z tuńczykiem'],['jadlanka z owocami','jaglanka z owocami'],['ziemniaki z mizewią','ziemniaki z mizerią'],['wrab z kurczakiem','wrap z kurczakiem'],['musji i jegurt','musli i jogurt'],['jałbko','jabłko'],['kiełbasa i chrzam','kiełbasa i chrzan'],
 ['jacuchy z dżemem','racuchy z dżemem'],['frytki i kuczaka','frytki i kurczaka'],['czy kromki chleba','trzy kromki chleba'],['obiad mandarynki czy na kolację ser','obiad trzy mandarynki na kolację ser'],['banany czy','trzy banany'],['kryr z malinami','skyr z malinami'],['kanamber','camembert'],['kolakolacja dwa tosty','cola na kolację dwa tosty']])
  {const y=po(q);ok(y.t===ma,`„${q}” → „${y.t}”`)}
// to są prawdziwe słowa albo marki, więc nic się nie zmienia
for(const q of['kawa czy herbata','nie wiem czy kromki czy bułka','plotki z siostrą','całe miasto jadło','dla rodzinki','silnik i placówka','danio i almette','trzech kolegów','jaki obiad','kawałeczki','fajki','miseczka','słodzę kawę','BUKA','żyto','łyżeczka','wieczorek','cisza'])ok(po(q).t===q&&!po(q).nowe.length,`„${q}” zostaje: „${po(q).t}”`);
ok(po('buka i chleb').nowe.join()==='bulka','oddaje zmienione słowa, żeby lista poprosiła o sprawdzenie');
console.log(zle?zle+' FAILED':'ALL PASSED');process.exit(zle?1:0)})();
