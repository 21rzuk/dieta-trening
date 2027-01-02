// Cały posiłek jednym zdaniem (core/zdanie.js): czy zdanie zamienia się w dobre produkty i gramy i czy zwykłe szukanie jednego produktu nie jest brane za posiłek.
// Zdania są napisane, nie nagrane, więc to nie mówi, jak dobrze działa dyktowanie na iPhonie. Uruchom: node tests/zdanie.js [-v]
// Zapis oczekiwań: "wzorzec min max; wzorzec min max", wzorzec na nz(nazwa); "!" = fragment ma zostać nierozpoznany; " // " = dopuszczalna druga odpowiedź.
// h:1 = z historią (HIST na początku listy kandydatów), h:0 = świeża aplikacja bez historii.
const fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'ok   ':'FAIL ')+m);if(!c)fails++};
(async()=>{
const V=(fs.readFileSync(__dirname+'/../ui/app.js','utf8').match(/const VER='([0-9.]+)'/)||[])[1],I=f=>import('../core/'+f+'?v='+V);
const {zdanie,posilek,kandydaci,nicZj}=await I('zdanie.js'),{BASE,unitsOf}=await I('foods.js'),{nz}=await I('util.js');
const full=f=>({...f,units:unitsOf(f.name)});
const HIST=`Skyr naturalny (Piątnica)|64|12|0|4|200
Banan|89|1.1|0.3|23|120
Pierś z kurczaka pieczona|165|31|3.6|0|180
Ryż basmati suchy|350|8.5|0.8|77|90
Brokuł|34|2.8|0.4|7|250
Migdały|579|21|50|22|25
Jajko|143|12.5|9.7|0.7|168
Owsianka na mleku|100|4|3|14|320
Twaróg półtłusty (Mlekovita)|130|18|4.5|3.7|200
Chleb żytni|230|6|1.5|46|64
Odżywka białkowa WPC (KFD)|390|78|6|7|35
Masło orzechowe|600|25|50|12|25
Mleko 2%|51|3.4|2|4.9|200
Orzechy nerkowca|553|18|44|30|20`.split('\n').map(l=>{const a=l.split('|');return full({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5],rc:1})});
const seen=new Set(HIST.map(f=>nz(f.name))),K0=BASE.filter(f=>!f.szuk).map(full),K1=[...HIST,...K0.filter(f=>!seen.has(nz(f.name)))];

/* KONTROLNE: napisane 21.12.2026 przed pierwszą linijką zdanie.js; kodu nie stroi się pod te zdania.
   Pierwszy przebieg: 36/38. „Filet z dorsza” naprawiły później reguły znalezione na innych zdaniach; „Big Mac” zostaje świadomie. */
const KONTROLNE=[
[1,'skyr z bananem i migdałami','skyr 200 200; ^banan 110 130; migdal 20 30'],
[0,'trzy jajka na twardo i dwie kromki chleba','^jajk 140 175; ^chleb 50 80'],
[0,'pierś z kurczaka 200 gram ryż 80 gram i brokuł','piers.*kurcz 200 200; ^ryz (bial|basm) 80 80; ^brokul 100 250'],
[0,'zjadłem dziś owsiankę na mleku i jedno jabłko','owsianka na mleku 250 350; ^jablko 150 200'],
[0,'twaróg 250 g z rzodkiewką i szczypiorkiem','^twarog 250 250; ^rzodkiew 20 100; ^szczypior 3 30 // ^twarozek ze szczypiorkiem 250 250; ^rzodkiew 20 100'],
[0,'kawa z mlekiem i dwa pierniki','^kawa z mlekiem 200 300; ^piernik 14 70'],
[1,'odżywka białkowa na mleku i banan','^odzywka 30 40; ^mleko 180 300; ^banan 110 130'],
[0,'makaron z sosem pomidorowym i parmezan','makaron z sosem 250 400; ^parmezan 5 30'],
[0,'schabowy ziemniaki i mizeria','schabow 100 200; ^ziemniak 150 300; ^mizeria 100 200'],
[0,'jogurt naturalny z garścią borówek i łyżką miodu','^jogurt nat 140 250; ^borowk 30 100; ^miod 12 25'],
[0,'sto pięćdziesiąt gram łososia dwieście gram ziemniaków i sałata','^losos 150 150; ^ziemniak 200 200; ^salata 30 100'],
[0,'Dwie parówki bułka i ketchup','^parowk 80 120; ^(bulka|kajzerka) 25 80; ^ketchup 10 25'],
[0,'pół awokado jajko sadzone i tost','^awokado 40 90; ^jajk[oa] sadz 45 100; tost 25 100'],
[0,'na obiad zjadłam pierogi ruskie 10 sztuk','pierogi rusk 250 500'],
[0,'szklanka soku pomarańczowego i croissant','^sok pomar 240 270; ^croissant 25 80'],
[1,'szejk białkowy z bananem i masłem orzechowym','bialk 25 40; ^banan 110 130; maslo orz 15 30 // koktajl bialk 300 450; maslo orz 15 30'],
[0,'kasza gryczana 100 g gulasz i ogórek kiszony','kasza grycz 100 100; ^gulasz 200 350; ogorek kisz 40 140'],
[0,'puszka tuńczyka ryż 150','^tunczyk 80 170; ^ryz 150 150'],
[0,'kilka orzechów włoskich i kawa','orzechy wlos 8 40; ^kawa 200 300'],
[0,'półtora litra wody i baton proteinowy','^woda 1500 1500; baton prot 40 70'],
[0,'chleb żytni 2 kromki szynka 40 g pomidor','^chleb zytni 55 80; ^szynka 40 40; ^pomidor 80 200'],
[0,'serek wiejski lekki z pomidorem','serek wiejski l 150 200; ^pomidor 80 200'],
[0,'łosoś 150 batat 200 szpinak 100','^losos 150 150; ^batat 200 200; ^szpinak 100 100'],
[0,'burger z frytkami i cola zero','burger 150 300; ^frytki 100 200; cola zero 250 500'],
[0,'talerz pomidorowej i dwa naleśniki z serem','zupa pomid 300 400; ^nalesniki z ser 120 260'],
[0,'indyk 160 kasza jaglana 70 i surówka','indyk 160 160; kasza jag 70 70; ^surowka 80 200'],
[0,'jajecznica z trzech jajek na maśle i kromka chleba','^jajecznica 120 220; ^chleb 25 40'],
[1,'trzydzieści gram odżywki 250 ml mleka','^odzywka 30 30; ^mleko 250 250'],
[0,'kefir i drożdżówka','^kefir 200 260; ^drozdzowka 50 120'],
[0,'filet z dorsza 180 g plus ziemniaki 250 g plus kapusta kiszona 100 g','^dorsz 180 180; ^ziemniak 250 250; kapust.*kisz 100 100'],
[0,'hummus z marchewką i papryką','^hummus 25 80; ^marchew 50 100; ^papryka (czer|ziel|zol) 70 190'],
[0,'trochę sera żółtego dwa plastry szynki i bułka','^ser zol 10 40; ^szynka 20 60; ^(bulka|kajzerka) 25 80'],
[0,'płatki owsiane 60 g mleko 200 ml i rodzynki','platki ows 60 60; ^mleko 200 200; ^rodzynki 15 45'],
[0,'Big Mac i średnie frytki','!; ^frytki 80 200'],
[0,'czekolada gorzka dwie kostki','czekolada gorz 8 40'],
[1,'200 g skyru 1 banan 30 g granoli','skyr 200 200; ^banan 110 130; ^granola 30 30'],
[0,'dwieście pięćdziesiąt gram twarogu łyżka śmietany i cukier','^twarog 250 250; ^smietan 10 25; ^cukier 4 12'],
[0,'zupa ogórkowa i kanapka z szynką','zupa ogork 300 450; ^chleb psz 30 80; ^szynka 15 50'],
];

const STROJONE=[
[1,'200 g skyru banan i garść migdałów','skyr 200 200; ^banan 110 130; ^migdal 25 35'],
[0,'200 g skyru banan i garść migdałów','skyr 200 200; ^banan 110 130; ^migdal 25 35'],
[0,'dwa jajka chleb z masłem i kawa z mlekiem','^jajk 95 125; ^chleb 25 80; ^maslo 5 15; ^kawa z mlekiem 200 300'],
[0,'Kurczak 180 ryż 100 brokuły 150','piers.*kurcz 180 180; ^ryz bial 100 100; ^brokul 150 150'],
[1,'kurczak ryż i brokuł','piers.*kurcz 180 180; ^ryz basm 90 90; ^brokul 250 250'],
[0,'pierś z kurczaka sto osiemdziesiąt gram ryż sto gram','piers.*kurcz 180 180; ^ryz bial 100 100'],
[0,'pół kilo ziemniaków','^ziemniak 500 500'],
[1,'dwa jajka i skyr','^jajk 95 125; skyr 200 200'],
[0,'owsianka na mleku','owsianka na mleku 200 350'],
[0,'pół banana i garść orzechów włoskich','^banan 50 70; orzechy wlos 25 35'],
[0,'serek wiejski z pomidorem i szczypiorkiem','serek wiej 150 220; ^pomidor 80 200; ^szczypior 3 30'],
[0,'dwie kromki chleba żytniego z masłem','chleb zyt 55 80; ^maslo 5 20'],
[0,'jogurt grecki, łyżka miodu i borówki','jogurt grec 100 250; ^miod 12 25; ^borowk 50 150'],
[0,'trzy wafle ryżowe z masłem orzechowym','wafle ryz 20 35; maslo orz 10 40'],
[0,'tuńczyk w sosie własnym i ryż','tunczyk w sosie 80 150; ^ryz bial 60 250'],
[0,'zjadłem 150 gram twarogu półtłustego','twarog polt 150 150'],
[0,'na śniadanie jajecznica na maśle i dwie kajzerki','^jajecznica 100 200; kajzerka 100 130'],
[0,'rosół z makaronem i schabowy z ziemniakami','^rosol 250 450; schabow 100 200; ^ziemniak 150 300'],
[1,'odżywka białkowa i banan','^odzywka 25 40; ^banan 110 130'],
[0,'dwie kajzerki z szynką i serem','kajzerka 100 130; ^szynka 15 60; ^ser 15 60'],
[0,'mandarynka i dwa kiwi','^mandaryn 60 95; ^kiwi 130 160'],
[1,'owsianka z bananem i łyżką masła orzechowego','^owsianka 250 350; ^banan 110 130; maslo orz 14 20 // ^owsianka.*banan 250 350; maslo orz 14 20'],
[0,'20 deko szynki i pół chleba','^szynka 200 200; ^chleb 200 500 // ^szynka 200 200; ^chleb 10 40'],
[0,'ryż z kurczakiem i sałatą','^ryz bial 60 250; piers.*kurcz 100 200; ^salata 30 100 // kurczak z ryz 300 450; ^salata 30 100'],
[0,'szklanka mleka 40 g płatków kukurydzianych i jabłko','^mleko 2% 240 265; platki kuk 40 40; ^jablko 150 200'],
[0,'makaron 120 g mięso mielone 150 g sos pomidorowy','^makaron 120 120; mielon 150 150; sos pomid 50 200'],
[1,'szejk z odżywki mleko 300 ml i banan','^odzywka 30 40; ^mleko 300 300; ^banan 110 130'],
[0,'pizza margherita i cola','pizza marg 150 400; ^cola 250 500'],
[0,'wypiłem dwie kawy z mlekiem i zjadłem pączka','^kawa z mlekiem 400 600; ^paczek 50 100'],
[0,'łosoś pieczony 200 g kasza gryczana ugotowana 150 g i ogórek','^losos.*piecz 200 200; kasza gryczana ug 150 150; ^ogorek 80 250'],
[0,'Tortilla z kurczakiem i warzywami','tortilla z kurcz 200 350'],
[0,'chleb 3 kromki ser żółty 2 plastry pomidor pół','^chleb 80 110; ^ser zol 30 60; ^pomidor 50 100'],
[0,'skyr waniliowy blabuła i jabłko','^skyr 140 200; !; ^jablko 150 200'],
[1,'do tego jeszcze parę orzechów i herbata','orzechy nerk 3 30; ^herbata 200 300'],
[0,'omlet z dwóch jajek z szynką i pomidorem','^omlet 80 150; ^szynka 15 60; ^pomidor 80 200'],
[0,'filet z indyka 1,5 porcji ziemniaki 300 surówka z kapusty','indyk 200 250; ^ziemniak 300 300; ^surowka z kap 100 200'],
[0,'gruszka winogrona 100 g i dwa ciastka owsiane','^gruszka 150 200; ^winogron 100 100; cias.*ows 30 60'],
];
/* ŚWIEŻE: napisane po wersji, która miała 37/37 i 36/38. Pierwszy przebieg: 16/20. Potem cztery błędy poprawiono ogólnymi regułami, więc obecny wynik nie jest już ślepy. */
const SWIEZE=[
[1,'Skyr 180 gram z borówkami i łyżką miodu','skyr 180 180; ^borowk 50 150; ^miod 12 25'],
[1,'dwieście gram kurczaka sto gram ryżu i sałata z pomidorem','piers.*kurcz 200 200; ^ryz 100 100; ^salata 30 100; ^pomidor 80 200'],
[0,'cztery kromki chleba tostowego z szynką i ser topiony','^chleb tost 90 130; ^szynka 50 90; ^ser top 15 40'],
[0,'mleko 200 ml musli 50 g i kiwi','^mleko 200 200; ^musli 50 50; ^kiwi 60 90'],
[0,'gołąbki dwie sztuki i kompot','^golabk 250 400; ^kompot 200 300'],
[1,'zjadłam owsiankę banana i garść orzechów','^owsianka 300 330; ^banan 110 130; ^orzech 20 40'],
[0,'leczo z ryżem i jogurt naturalny','^leczo 250 350; ^ryz bial 60 250; ^jogurt nat 140 200'],
[0,'pstrąg pieczony frytki i surówka z marchewki','^pstrag.*piecz 60 200; ^frytki 100 200; ^surowka z march 100 200'],
[0,'bułka grahamka z serkiem wiejskim i rzodkiewką','grahamka 50 80; ^serek wiej 100 220; ^rzodkiew 20 100'],
[1,'100 g ryżu basmati 150 g piersi z indyka i pół brokuła','^ryz basm 100 100; indyk 150 150; ^brokul 100 200'],
[0,'na drugie śniadanie wafle ryżowe z hummusem i ogórek kiszony','^wafle ryz 9 40; ^hummus 15 80; ^ogorek kisz 40 140'],
[0,'espresso i kawałek szarlotki','^espresso 30 250; ^szarlotka 80 160'],
[0,'zupa krem z dyni z pestkami dyni i grzanki','^krem z dyni 250 400; ^pestki dyni 5 30; ^grzanki 20 100'],
[0,'kefir 400 ml drożdżówka z serem banan','^kefir 400 400; ^drozdzowka z ser 50 120; ^banan 110 130'],
[1,'serek wiejski masło orzechowe 20 gram i dwa banany','^serek wiej 150 220; ^maslo orz 20 20; ^banan 220 260'],
[0,'wołowina mielona 150 makaron 100 passata 200','^wolowina miel 150 150; ^makaron 100 100; ^passata 200 200'],
[0,'jedna tortilla z kurczakiem sałatą i sosem czosnkowym','^tortilla 50 300; ^sos czosn 10 60; ^salata 30 100 // ^tortilla psz 40 70; piers.*kurcz 100 200; ^salata 30 100; ^sos czosn 10 60'],
[0,'tofu 180 g z sosem sojowym i kaszą kuskus 60 g','^tofu 180 180; ^sos soj 10 20; kuskus 60 60'],
[0,'Dwie łyżki masła orzechowego i łyżeczka dżemu na chlebie','^maslo orz 28 40; ^dzem 4 8; ^chleb 25 80'],
[1,'pół litra maślanki i trzydzieści pięć gram odżywki białkowej','^maslanka 500 500; ^odzywka 35 35'],
];
/* zwykłe szukanie jednego produktu: posilek() ma dać false */
const SZUKANIE=['pierś z kurczaka','skyr','mleko 2%','mleko 3,2','ser żółty','kawa z mlekiem','pierogi ruskie','masło orzechowe','jogurt grecki 0%','serek wiejski lekki','baton proteinowy','kurczak z ryżem i warzywami','szynka z indyka','jogurt truskawka','chleb ze słonecznikiem','skyr pitny jagoda','7 days','cola zero','chipsy śmietana i cebula','monte','tortilla z kurczakiem','ser','płatki czekoladowe lidl'];

const exp=s=>s.split(' // ').map(v=>v.split('; ').map(x=>{if(x==='!')return null;const m=/^(.*?) ([\d.]+) ([\d.]+)( \?)?$/.exec(x);return[new RegExp(m[1]),+m[2],+m[3],m[4]]}));
const fits=(e,o)=>e===null?!!o.brak:!o.brak&&e[0].test(nz(o.name))&&o.g>=e[1]-.5&&o.g<=e[2]+.5&&(!e[3]||!o.sure); // „?” na końcu: ma pytać „sprawdź, czy o to chodzi”
const perm=(E,O)=>!E.length||O.some((o,i)=>fits(E[0],o)&&perm(E.slice(1),O.filter((_,j)=>j!==i)));
const good=(s,O)=>exp(s).some(E=>E.length===O.length&&perm(E,O)),show=O=>O.map(o=>o.brak?`[? ${o.txt}]`:`${o.name} ${Math.round(o.g*10)/10} g${o.sure?'':' ?'}`).join(' + ');
const v=process.argv.includes('-v'),J0=kandydaci([],unitsOf,null,BASE),J1=kandydaci(HIST,unitsOf,null,BASE);
for(const[tyt,L,min]of[['strojone',STROJONE,37],['kontrolne',KONTROLNE,37],['świeże',SWIEZE,20]]){let n=0;
  for(const[h,z,e]of L){const O=zdanie(z,h?J1:J0),g=good(e,O);n+=g;if(v||!g)console.log('     '+(g?'':'źle: ')+z+' → '+show(O))}
  ok(n>=min,`zdania ${tyt}: ${n} z ${L.length}`)}
// zwykłe szukanie: krótka lista i nazwy z bazy (całe, 2, 3 i 4 pierwsze słowa); jak w flist: przy posilek()=1 wygrywa produkt o takiej nazwie
const DB=fs.readFileSync(__dirname+'/../produkty.txt','utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>nz(l.split('|')[1])),N=[...BASE.map(f=>nz(f.name)),...DB];
const jest=q=>N.some(n=>{const i=n.indexOf(q);return i>=0&&!/[\p{L}\d%]/u.test(n[i+q.length]||'')}),wyp=(q,J=J0)=>{const p=posilek(q,zdanie(q,J));return p===2||p===1&&!jest(nz(q))};
const S=SZUKANIE.filter(z=>wyp(z)||wyp(z,J1));ok(!S.length,`zwykłe szukanie: ${SZUKANIE.length-S.length} z ${SZUKANIE.length} zostaje szukaniem ${S.join(', ')}`);
const cz=s=>s.replace(/\([^)]*\)/g,' ').replace(/\s+/g,' ').trim(),Q=[...new Set(BASE.map(f=>cz(f.name).toLowerCase()).flatMap(x=>[x,...[2,3,4].map(k=>x.split(' ').slice(0,k).join(' '))]))].filter(x=>x.length>5&&x.includes(' ')),zle=Q.filter(q=>wyp(q));
ok(zle.length<=Q.length*.005,`nazwy wbudowanych produktów wpisane w szukanie: ${zle.length} z ${Q.length} pokazuje posiłek nad wynikami ${zle.slice(0,6).join(', ')}`);
for(const z of['sos do spaghetti','pizza cztery sery','liść laurowy','fasolka po bretońsku','ryba po grecku','sok z pomarańczy','kawa z mlekiem','pomidorowa z makaronem','ciasto z truskawkami','naleśniki z dżemem'])ok(!wyp(z),`„${z}” to szukanie`);
for(const z of['kurczak 180 ryż 100','dwa jajka i skyr','ryż 100 g','banan jogurt migdały','tost z serem, bułka i coś dziwnego','parówki, bułka z keczupem','kotlet schabowy z ziemniakami','schabowy z frytkami','kiełbasa z chlebem','bułka z masłem','jajecznica z czterech jajek','omlet z 2 jajek','cała pizza'])ok(wyp(z),`„${z}” to posiłek`);
for(const[z,e]of[['skyr 150 gram banan i 30 gram migdałów','skyr 150 150; ^banan 110 130; ^migdal 30 30'],['banan 150 gram skyru i orzechy','^banan 110 130; skyr 150 150; ^orzech 20 40']])ok(good(e,zdanie(z,J0)),`„${z}”: gramy przed mianownikiem należą do poprzedniego produktu, przed dopełniaczem do następnego`);
for(const[z,e]of[['200 g kanapka z masłem','^chleb 200 200; ^maslo 5 20'],['100 g kanapka z dżemem','^chleb 100 100; ^dzem 10 30'],['300 g kanapki z twarogiem','^chleb 300 300; ^twarog 30 100'],['4 kanapki z masłem','^chleb 130 160; ^maslo 15 30'],['bigos z kiełbasą i chleb','^bigos z kielb 400 400; ^chleb 25 80'],['kawa i placek','^kawa 200 300; ^placek droz 80 150']])ok(good(e,zdanie(z,J0)),`„${z}”: gramy przed kanapką to chleb, a nie liczba kromek; danie raz`);
for(const[z,e]of[['jajka 3, ziemniaki 200','^jajko 130 180; ^ziemniak 200 200'],['pierogi 8, śmietana 30','^pierogi 200 250; ^smietan 30 30'],['skyr 150 migdały 20 miód 10','skyr 150 150; ^migdal 20 20; ^miod 10 10'],['tost z szynką i serem x2','^tost z szynk 200 260'],['uszka z barszczem, dziesięć','^barszcz z uszk 250 400'],['większy burger i frytki','^burger 300 420; ^frytki 150 150'],['spaghetti carbonara, cola','^makaron carb 350 350; ^cola 330 330'],['kebab w bułce, piwo','^kebab w bulce 350 350; ^piwo 500 500'],['jogurt skyr pitny, banan','^skyr pit 250 400; ^banan 110 130'],['pizza capricciosa cała, cola','^pizza z szynk 480 480; ^cola 330 330'],['whey 30 g, mleko 300 ml','^odzywk 30 30; ^mleko 300 310']])ok(good(e,zdanie(z,J0))&&wyp(z),`„${z}”: sztuki to nie gramy i nic nie ginie`);
// przymiotnik przy jedzeniu nie jest osobnym produktem, danie nie połyka tego, co stoi obok, a „na pół” to połowa
for(const[z,e]of[['zimne piwo i chipsy','^piwo jasne 500 500; ^chips 30 30'],['wiejska kiełbasa i chleb','^kielbas 80 120; ^chleb 35 35'],['panierowany kalafior i ziemniaki','^kalafior 200 200; ^ziemniak 200 250'],['zielony ogórek i chleb','^ogorek 100 200; ^chleb 35 35'],['biały ser i miód','^twarog polt 100 250; ^miod 10 20'],['ser biały chudy 100','^twarog chudy 100 100'],
  ['czerwona papryka i kasza jaglana','^papryka czerw 80 200; ^kasza jagl 60 250'],['gorzka czekolada i ruskie','^czekolada (gorz|ciem) 20 40; ^pierogi rus 150 300'],['pizza z winem','^pizza 300 480; ^wino 150 150'],['pizza z szynką i cola','^pizza z szynk 300 480; ^cola 330 330'],['ryż z kurczakiem curry','^kurczak curry 300 400'],['curry z kurczakiem i ryżem','^kurczak curry 300 400'],
  ['pizza na pół z żoną','^pizza 240 240'],['butelka wina na dwoje i ser','^wino 375 375; ^ser zol 20 30'],['sushi na dwie osoby','^sushi 150 250'],['jajko na pół twardo i chleb','^jajko 50 60; ^chleb 35 35'],['schabowy i ziemniaki, potem spacer','^kotlet schab 120 150; ^ziemniak 200 250'],['pizza z gruzłami i serem','^pizza 300 480; !']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// dzieli się całe danie z dodatkami, a nieznany dodatek z ilością niczego nie wywraca
for(const[z,e]of[['kurczak z ryżem na pół','^piers 75 75; ^ryz 100 100'],['bułka z masłem na pół z żoną','^bulka 30 30; ^maslo 5 5'],['sałatka z pomidorów, ogórka i fety na pół','^pomidor 75 75; ^ogorek 75 75; ^feta 15 15'],['pół kanapki z szynką i pomidorem','^chleb 17 18; ^szynka 15 15; ^pomidor 25 25'],['ziemniaki na dwie osoby','^ziemniak 250 250'],['ryż 200 g na pół','^ryz bialy ugot 100 100'],
  ['bułka z almette 8','^bulka 60 60; !'],['kanapka z almette na pół','^chleb 17 18; !']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// słowa z opowiadania nie są jedzeniem: „w sumie” dopisywało suma pieczonego, „proszę” proszek do pieczenia, a „na razie” zostawiało wiersz „nie znam”
{const Z=fs.readFileSync(__dirname+'/zdanie-slowa.txt','utf8').split('\n').filter(l=>l&&l[0]!=='#').flatMap(l=>l.split('|')),zle=Z.flatMap(s=>[`${s} kawa i banan`,`kawa, ${s} banan`]).filter(q=>show(zdanie(q,J0))!=='Kawa czarna 250 g + Banan 120 g');ok(!zle.length&&Z.length>630,`${Z.length} zwrotów obok kawy i banana niczego nie dodaje ani nie gubi ${zle.slice(0,5).map(q=>`„${q}” → ${show(zdanie(q,J0))}`).join('; ')}`)}
// „dwa jajka, nie, trzy jajka” wpisywało pięć jajek, „kawa bez cukru i mleka” doliczała mleko, „zupa domowa i chleb” gubiła zupę, a „200 g świeżych truskawek” ilość
{const Z=fs.readFileSync(__dirname+'/zdanie-poprawki.txt','utf8').split('\n').filter(l=>l&&l[0]!=='#').map(l=>{const i=l.indexOf('|');return[l.slice(0,i),l.slice(i+1)]}),zle=Z.filter(([q,e])=>!good(e,zdanie(q,J0)));ok(Z.length>200&&!zle.length,`poprawianie się w zdaniu i słowa spoza nazw: ${Z.length-zle.length} z ${Z.length} ${zle.slice(0,6).map(([q])=>`„${q}” → ${show(zdanie(q,J0))}`).join('; ')}`)}
{const o=zdanie('kawa nie herbata',J0)[0];ok(!o.sure&&/^Herbata/.test(o.inne[0]?.name)&&zdanie('kawa, nie herbata',J0)[0].sure,'„kawa nie herbata” bez przecinka pyta i podsuwa herbatę, z przecinkiem to kawa')}
for(const z of['kawa bez cukru i mleka','dwa jajka, nie, trzy jajka','nie piłem kawy, tylko herbatę','druga kawa','wszystkie pierogi'])ok(wyp(z),`„${z}” to posiłek`);
for(const z of['chleb bez glutenu','mleko bez laktozy','drugie śniadanie','kawa bez cukru'])ok(!wyp(z),`„${z}” to szukanie`);
// ludzie obok jedzenia; „dal” to danie z soczewicy, a nie „dał”, a „herbatniki maria” to nazwa
for(const[z,e]of[['pizza na pół z tomkiem i cola','^pizza 240 240; ^cola 330 330'],['jack daniels z colą','^whisky z cola 200 280'],['dal i ryż','^dal z socz 250 350; ^ryz bialy 150 250'],['herbatniki maria i kawa','^herbatniki maria 20 40; ^kawa cz 250 250']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// nie wiadomo, z czym kanapka: pyta, a kawa obok to nie dodatek; „dwie kanapki” to dwie kromki z pytaniem, bo z szynką i serem ma swoje kalorie
for(const[z,e]of[['kanapka i kawa','^kanapka 120 150 ?; ^kawa cz 250 250'],['kanapka, kawa','^kanapka 120 150 ?; ^kawa cz 250 250'],['dwie kanapki i herbata','^chleb psz 70 70 ?; ^herbata cz 250 250'],['dwie kanapki z szynką i herbata','^chleb psz 70 70; ^szynka 30 60; ^herbata cz 250 250'],['trzy kanapki, każda z łososiem','^chleb psz 105 105; ^losos 100 500'],['pół kanapki i piwo','^kanapka 60 75 ?; ^piwo jasne 500 500'],['pół kanapki z serem i piwo','^chleb psz 17 18; ^ser zol 15 15; ^piwo jasne 500 500'],['pół sałatki z kurczakiem i cola','^salatka z kur 150 150; ^cola 330 330'],
  ['syn zostawił pół kanapki i kawa','^kanapka 60 75 ?; ^kawa cz 250 250']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// „koło 15 kawa” to godzina, „koło 15 orzechów” to sztuki, a „dwie godziny później” to ani jedno, ani drugie
for(const[z,e]of[['koło 15 kawa i banan','^kawa cz 250 250; ^banan 110 130'],['kawa i banan koło 15','^kawa cz 250 250; ^banan 110 130'],['koło 7 owsianka, koło 10 banan','^owsiank 250 350; ^banan 110 130'],['po 21 lody, przed 20 jogurt','^lody 50 150; ^jogurt 100 200'],['między 12 a 13 zupa pomidorowa','^zupa pom 300 450'],['od 12 do 13 obiad schabowy','^kotlet schab 100 180'],['godzina 15 kawa','^kawa cz 250 250'],['o wpół do ósmej kawa','^kawa cz 250 250'],['7 kawa, 10 banan','^kawa cz 250 250; ^banan 110 130'],
  ['około 15 orzechów i kawa','^orzech 50 90; ^kawa cz 250 250'],['orzechy około 20 i kawa','^orzech 10 100; ^kawa cz 250 250'],['koło 10 pierogów','^pierogi 250 320'],['około 12 sushi','^sushi 280 320'],['ok. 15 migdałów','^migdal 15 20'],['ok 20 g masła i chleb','^maslo 20 20; ^chleb 35 35'],['od 10 do 15 orzechów','^orzech 40 90'],['dwie godziny później kawa i banan','^kawa cz 250 250; ^banan 110 130'],['15 minut temu banan i jogurt','^banan 110 130; ^jogurt 100 200'],
  ['2 razy dziennie po 30 g odżywki','^odzywka 60 60'],['kurczak pewnie ze 200 g i ryż powiedzmy 100 g','^piers 200 200; ^ryz bialy 100 100'],['5 piw i pizza','^piwo jasne 2500 2500; ^pizza 300 480']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// na kanapce jest to, co ktoś powiedział; „kanapki” bez liczby to dwie kromki, a dwie bułki mają dwa razy tyle dodatku. Kreatyna i witaminy nie mają kalorii
for(const[z,e]of[['kanapka z serem','^chleb 35 35; ^ser zol 20 30'],['kanapki z serem','^chleb 70 70; ^ser zol 40 60'],['kanapki z żółtym serem, trzy sztuki','^chleb 105 105; ^ser zol 30 75'],['kanapka z szynką i serem','^kanapka z szynk 120 120'],['2 bułki z szynką i serem','^bulka 120 120; ^szynka 60 60; ^ser zol 60 60'],['2 kromki z masłem','^chleb 70 70; ^maslo 10 10'],
  ['owsianka, kreatyna 5 g','^owsian 300 300'],['skyr, magnez, 2 jajka','^skyr 150 150; ^jajko 100 120'],['dwie kapsułki omega 3 i banan','^banan 110 130'],['witamina D, kawa','^kawa 200 250'],['woda witaminowa i banan','^woda 250 250; ^banan 110 130'],['żywiec zdrój i banan','^woda 250 250; ^banan 110 130'],['serek almette i bułka','^serek 25 200; !; ^bulka 60 60']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// „filet z kurczaka” na obiad to pierś, a na chlebie wędlina
for(const[z,e]of[['filet z kurczaka z ryżem i brokułami','^piers z kurczaka 150 180; ^ryz 150 250; ^brokul 100 250'],['200 g fileta z kurczaka i ziemniaki','^piers z kurczaka 200 200; ^ziemniak 200 250'],['chleb z masłem i filetem z kurczaka','^chleb 35 35; ^maslo 5 15; ^filet wedzony z kurcz 30 30'],
  ['dwa plastry filetu z kurczaka i bułka','^filet wedzony z kurcz 20 40; ^bulka 60 60']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
// bez alkoholu to inny napój: „piwo zero” wpisywało jasne, „prosecco 0,0” zero gramów, „szampan bezalkoholowy” prosecco, a „dwa piwa 0,5 bezalkoholowe” trzy piwa. „Drink z colą zero” gubił wódkę, a deska serów była na liście drugi raz jako produkt
for(const[z,e]of[['piwo zero i chipsy','^piwo bezalk 450 550; ^chips 30 30'],['dwa piwa 0% i pizza','^piwo bezalk 900 1100; ^pizza 300 480'],['lech 0,0 i pizza','^piwo bezalk 450 550; ^pizza 300 480'],['dwa piwa 0,5 bezalkoholowe i pizza','^piwo bezalk 1000 1000; ^pizza 300 480'],['piwo zero pięć i pizza','^piwo jasne 500 500; ^pizza 300 480'],['piwo 0,33 i pizza','^piwo jasne 330 330; ^pizza 300 480'],
  ['radler 0,0% i pizza','^piwo bezalk 450 550; ^pizza 300 480'],['wino czerwone bezalkoholowe i oliwki','^wino bezalk 100 160; ^oliwk 20 60'],['wino czerwone i oliwki','^wino czerw 100 160; ^oliwk 20 60'],['lampka prosecco 0,0% i tort','^szampan bezalk 150 150; ^tort 100 150'],['szampan dla dzieci i tort','^szampan bezalk 100 200; ^tort 100 150'],['bezalkoholowy szampan i tort','^szampan bezalk 100 200; ^tort 100 150'],
  ['piccolo i tort','^szampan bezalk 100 200; ^tort 100 150'],['lampka szampana i tort','^prosecco 150 150; ^tort 100 150'],['drink bezalkoholowy i chipsy','!; ^chips 30 30'],['drink i chipsy','^drink z wodk 200 300; ^chips 30 30'],['drink z colą zero i chipsy','^wodka 40 60; ^cola zero 330 330; ^chips 30 30'],['cola zero i whisky','^cola zero 330 330; ^whisky 40 60'],
  ['deska serów i wino','^ser zol 20 60; ^wino 100 160'],['deska wędlin i serów','^szynka 20 60; ^ser zol 20 60']])ok(good(e,zdanie(z,J0)),`„${z}”: ${show(zdanie(z,J0))}`);
const t0=performance.now();for(let i=0;i<20;i++)for(const x of STROJONE)zdanie(x[1],J1);const ms=(performance.now()-t0)/20/STROJONE.length;ok(ms<15,`szybkość: ${ms.toFixed(2)} ms na zdanie`);
// „nic nie jadłem”: nie ma czego szukać; samo „nic” i zdania, w których coś jednak było, idą zwykłą drogą
for(const q of['nic nie jadłem','Dzisiaj nic nie jadłam.','na śniadanie nic','nie jadłem nic na kolację','śniadania nie było','pominęłam obiad','jeszcze nic nie jadłem','nie jem dziś kolacji'])ok(nicZj(q),'nic do zapisania: '+q);
for(const q of['nic',"nick's",'na śniadanie nic, na obiad pizza','nie jadłem obiadu tylko banan','nie jadłem mięsa','nic specjalnego, kanapka z serem','obiad bez ziemniaków','kolacja'])ok(!nicZj(q),'jest co zapisać: '+q);
// jeden posiłek, jedna waga: mięso obok ugotowanego ryżu jest gotowe, obok suchego surowe; słowo o stanie wygrywa, a duże ilości to garnek
for(const[q,w]of[['150 g piersi z kurczaka i 200 g ryżu','pieczon|ugotowan'],['150 g piersi z kurczaka i 100 g ryżu','surow|such'],['150 g piersi z kurczaka','surow'],['kurczak 180 ryż 200','pieczon|ugotowan'],['150 g surowej piersi z kurczaka i 200 g ryżu','surow|ugotowan'],['150 g piersi z kurczaka i 200 g suchego ryżu','surow|such'],['150 g piersi z kurczaka i 100 g ugotowanego ryżu','pieczon|ugotowan'],['na talerzu 100 g ryżu i 150 g piersi z kurczaka','ugotowan|pieczon'],['1 kg piersi z kurczaka i 300 g ryżu','surow|ugotowan'],['100 g piersi z kurczaka, ważone przed smażeniem','surow'],['kurczak 150 g, waga przed smażeniem, ryż 200 g','surow|ugotowan']]){
  const o=zdanie(q,J0).map(x=>nz(x.name||'')),W=w.split('|');ok(o.length===W.length&&W.every((x,i)=>o[i].includes(x)),'surowe czy gotowe: '+q+' → '+o.join(' + '))}
console.log(fails?fails+' FAILED':'ALL PASSED');process.exit(fails?1:0)})().catch(e=>{console.error('CRASH',e);process.exit(2)});
