// Dopasowanie promocji do produktów (pmatch w core/foods.js): owoc to owoc, a nie smak. Uruchom: node tests/promocje.js
const fails=[];const ok=(c,m)=>{if(!c){fails.push(m);console.log('FAIL '+m)}};
(async()=>{
const V=(require('fs').readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1];
const{pmatch}=await import('../core/foods.js?v='+V);
const T=[
 [['banan'],['Banan','Banany ekologiczne','Owsianka na wodzie z bananem'],['Skyr bananowy','Koktajl bananowy na mleku','Baton banan i kakao','Chipsy bananowe','Jogurt pitny banan']],
 [['jablk','jablek'],['Jabłko','Jabłka prażone','Kompot z jabłek'],['Kisiel jabłkowy','Sok z jabłek 100%','Ocet jabłkowy','Mus jabłko i marchewka']],
 [['truskaw'],['Truskawki','Truskawki mrożone'],['Jogurt truskawkowy','Serek z truskawkami','Lody truskawkowe']],
 [['pomidor'],['Pomidor','Pomidory malinowe'],['Sos pomidorowy','Zupa pomidorowa','Gołąbki w sosie pomidorowym']],
 [['ser zolty','gouda','edam'],['Ser żółty gouda','Edam'],['Edamame gotowane']],
 [['maslo','masla','masle'],['Masło','Masło ekstra 82%','Jajecznica na maśle'],['Maślanka','Maślanka naturalna']],
 [['schab'],['Schab wieprzowy','Kotlet schabowy panierowany'],['Karkówka']],
 [['losos'],['Łosoś wędzony','Makaron z łososiem'],['Dorsz']]];
for(const[k,tak,nie]of T){for(const n of tak)ok(pmatch({k},n),`${k[0]}: powinno pasować „${n}”`);for(const n of nie)ok(!pmatch({k},n),`${k[0]}: nie powinno pasować „${n}”`)}
ok(!pmatch({k:['jablk'],x:['szarlotk']},'Szarlotka jabłko'),'wykluczenia z pliku promocji dalej działają');
console.log(fails.length?fails.length+' FAILED':'ALL PASSED');process.exit(fails.length?1:0)})();
