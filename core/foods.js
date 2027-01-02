/* Rdzeń: jedzenie. Baza wbudowana (BASE), grupy do podmiany składnika, sztuki, przygotowanie (PREP), ostatnio jedzone, ulubione,
   Open Food Facts (przeliczenie produktu). Bez DOM. */
import {dshort,mala,num,nz,pd,r,r1,raz,same,shift,today,zPamiecia} from './util.js?v=1.66.0';
import {S} from './state.js?v=1.66.0';
import {PODST,JEDN} from './podstawowe.js?v=1.66.0';
import {POLKA} from './z-polki.js?v=1.66.0';
import {DANIA} from './dania.js?v=1.66.0';
import {SWIAT} from './swiat.js?v=1.66.0';
/* ---------- baza produktów: nazwa|kcal|B|T|W na 100 g|typowa porcja g ---------- */
export const BASE=`Pierś z kurczaka surowa|110|23|1.5|0|150
Pierś z kurczaka pieczona|165|31|3.6|0|150
Udko z kurczaka bez skóry|150|20|8|0|150
Filet z indyka|105|24|1|0|150
Wołowina mielona 10%|176|20|10|0|150
Wołowina mielona 20%|254|17|20|0|150
Stek wołowy|200|26|10|0|200
Schab wieprzowy|150|22|7|0|150
Karkówka|270|16|23|0|150
Boczek|301|15|27|0.6|30
Baleron|171|13|13|1|30
Szynka drobiowa|100|19|2|1.5|30
Kabanosy|520|26|45|1|40
Parówki z szynki|260|13|22|2|50
Łosoś|208|20|13.5|0|150
Dorsz|82|18|0.7|0|150
Tuńczyk w sosie własnym|110|25|1|0|120
Makrela wędzona|300|20|24|0|100
Krewetki|85|18|1|0.5|100
Jajko|143|12.5|9.7|0.7|56
Białko jaja|48|11|0.2|0.7|33
Mleko 2%|51|3.4|2|4.9|250
Mleko 3,2%|61|3.2|3.2|4.8|250
Napój owsiany|46|1|1.5|6.7|250
Jogurt naturalny|61|4.3|2|6.2|150
Jogurt grecki|115|4|9|4.5|150
Skyr naturalny|64|12|0|4|150
Serek wiejski|97|11|5|2|200
Twaróg chudy|90|18|0.5|3.5|125
Twaróg półtłusty|130|18|4.5|3.7|125
Ser żółty gouda|356|25|27|2|30
Mozzarella|250|18|19|1|60
Ser feta|264|14|21|4|50
Parmezan|392|33|28|0|10
Masło|735|0.7|82|0.7|10
Oliwa z oliwek|884|0|100|0|10
Olej rzepakowy|884|0|100|0|10
Śmietana 18%|184|2.5|18|3.6|30
Ryż biały suchy|350|7|0.7|78|80
Ryż biały ugotowany|130|2.7|0.3|28|200
Ryż basmati suchy|350|8.5|0.8|77|80
Ryż basmati ugotowany|130|2.7|0.3|28.2|150
Kasza gryczana sucha|343|13|3.4|62|80
Kasza jaglana sucha|378|11|4.2|69|80
Kasza bulgur sucha|342|12|1.3|63|80
Kasza bulgur ugotowana|83|3.1|0.2|18.6|150
Makaron suchy|355|12.5|1.5|71|100
Makaron ugotowany|150|5.5|0.9|30|250
Makaron pełnoziarnisty suchy|345|14|2.5|62|100
Ziemniaki|77|2|0.1|17|250
Bataty|86|1.6|0.1|20|200
Frytki|225|2.5|14.1|23.2|150
Frytki pieczone|168|2.7|5.2|28.7|150
Płatki owsiane|370|13|7|60|60
Musli|380|10|8|64|50
Płatki kukurydziane|375|7|1|84|40
Chleb pszenny|260|8.5|1.5|52|35
Chleb pszenno-razowy|228|6.4|1.6|43|35
Chleb żytni|230|6|1.5|46|40
Chleb pełnoziarnisty|245|9|3|42|40
Bułka kajzerka|290|9|3|57|60
Tortilla pszenna|310|8|7|52|62
Wafle ryżowe|385|8|3|81|9
Bajgiel|270|10|1.5|53|85
Banan|89|1.1|0.3|23|120
Jabłko|52|0.3|0.2|14|180
Gruszka|57|0.4|0.1|15|170
Pomarańcza|47|0.9|0.1|12|200
Mandarynka|53|0.8|0.3|13|70
Winogrona|69|0.7|0.2|18|150
Truskawki|32|0.7|0.3|7.7|150
Borówki|57|0.7|0.3|14|100
Maliny|52|1.2|0.7|12|100
Arbuz|30|0.6|0.2|7.6|300
Kiwi|61|1.1|0.5|15|75
Awokado|160|2|15|9|100
Daktyle suszone|282|2.5|0.4|75|30
Rodzynki|299|3|0.5|79|30
Pomidor|18|0.9|0.2|3.9|150
Ogórek|15|0.7|0.1|3.6|150
Papryka czerwona|31|1|0.3|6|150
Brokuł|34|2.8|0.4|7|200
Kalafior|25|1.9|0.3|5|200
Marchew|41|0.9|0.2|10|80
Szpinak|23|2.9|0.4|3.6|100
Sałata|15|1.4|0.2|2.9|50
Cebula|40|1.1|0.1|9|60
Cukinia|17|1.2|0.3|3.1|200
Pieczarki|22|3.1|0.3|3.3|150
Fasolka szparagowa|31|1.8|0.2|7|200
Kukurydza konserwowa|86|3|1.2|16|80
Groszek zielony|81|5.4|0.4|14|80
Ciecierzyca z puszki|130|7|2.5|18|120
Fasola czerwona z puszki|110|7.5|0.5|17|120
Soczewica czerwona sucha|350|25|1.5|55|70
Tofu naturalne|125|13|7.5|1.5|100
Hummus|250|7|18|12|50
Masło orzechowe|600|25|50|12|20
Orzechy włoskie|654|15|65|14|30
Migdały|579|21|50|22|30
Orzechy nerkowca|553|18|44|30|30
Orzeszki ziemne|567|26|49|16|30
Nasiona chia|486|17|31|42|15
Odżywka białkowa WPC|390|78|6|7|30
Baton proteinowy|370|33|12|30|50
Czekolada gorzka 70%|580|8|42|35|20
Czekolada mleczna|535|7|30|59|20
Miód|320|0.3|0|80|15
Dżem|143|0.5|0.3|34.5|20
Dżem morelowy|143|0.5|0.3|34.5|20
Cukier|400|0|0|100|5
Ketchup|100|1.2|0.2|23|20
Majonez|680|1|75|2|15
Musztarda|100|5|5|6|10
Sos sojowy|60|8|0|6|15
Pizza margherita|250|11|9|31|300
Kebab w tortilli|215|11|10|20|400
Pierogi ruskie|190|6|5|30|300
Kotlet schabowy panierowany|300|20|18|13|150
Bigos|110|6|7|5|400
Rosół z makaronem|45|3|1.5|5|400
Zupa pomidorowa|45|1.2|1.5|6.5|400
Sushi maki|150|5|2|28|200
Burger wołowy|260|13|13|22|220
Sok pomarańczowy|45|0.7|0.2|10|250
Cola|42|0|0|10.6|330
Piwo jasne|43|0.5|0|3.6|500
Wino wytrawne|70|0.1|0|0.6|150
Mięso mielone wieprzowe|263|17|21|0|150
Schab pieczony|200|28|9.5|0|150
Polędwica wołowa|146|21|6.5|0|150
Udko z kurczaka ze skórą|215|17|16|0|150
Skrzydełka z kurczaka|203|18|14|0|150
Wątróbka drobiowa|119|17|5|0.7|100
Mintaj|72|16|0.8|0|150
Tilapia|96|20|1.7|0|150
Pstrąg|141|20|6.2|0|150
Karp|127|18|5.6|0|150
Karp smażony|210|18|13|5|150
Śledź w oleju|270|14|23|1|60
Tuńczyk w oleju|198|29|8|0|80
Paluszki krabowe|95|7|1.5|14|50
Szynka wieprzowa (wędlina)|120|19|4.5|1|30
Polędwica sopocka|110|20|3|1|30
Kiełbasa wieprzowa|290|14|25|1.5|100
Pasztet|280|11|24|4|30
Kefir|51|3.4|2|4.7|250
Maślanka|38|3.3|0.5|4.7|250
Mleko 0,5%|37|3.4|0.5|4.9|250
Śmietana 12%|133|2.7|12|3.9|30
Ser camembert|300|20|24|0.5|30
Mozzarella light|165|20|9|1.5|60
Serek wiejski lekki|72|11|2.5|2|200
Odżywka białkowa WPI|370|88|1|2|30
Kazeina|360|80|1.5|5|30
Kasza jęczmienna pęczak sucha|330|9|1.6|68|60
Kasza jęczmienna pęczak ugotowana|123|2.3|0.4|28.2|150
Kasza kuskus sucha|376|12.8|0.6|77|60
Kasza kuskus ugotowana|112|3.8|0.2|23.2|150
Kasza gryczana ugotowana|92|3.4|0.6|20|150
Kasza jaglana ugotowana|119|3.5|1|23.7|150
Komosa ryżowa sucha|368|14|6|64|60
Ryż brązowy suchy|365|7.5|2.7|76|60
Bułka grahamka|250|9|2.5|47|60
Chleb tostowy|265|8|3.5|49|25
Pieczywo chrupkie|350|10|2|67|10
Mąka pszenna|340|10|1.2|72|30
Granola|450|10|17|62|50
Ogórek kiszony|12|0.7|0.1|2.2|60
Kapusta kiszona|19|1.1|0.2|3.4|100
Kapusta biała|25|1.3|0.1|5.8|100
Burak|43|1.6|0.2|9.6|100
Rzodkiewka|16|0.7|0.1|3.4|50
Czosnek|149|6.4|0.5|33|5
Papryka zielona|20|0.9|0.2|4.6|150
Seler korzeniowy|42|1.5|0.3|9.2|100
Por|61|1.5|0.3|14|100
Brukselka|43|3.4|0.3|9|100
Szparagi|20|2.2|0.1|3.9|100
Rukola|25|2.6|0.7|3.7|30
Mieszanka warzyw mrożona|45|2.5|0.4|7|200
Fasola biała z puszki|100|7|0.5|15|120
Pomidory z puszki|22|1.1|0.2|3.7|200
Oliwki|145|1|15|4|30
Ananas|50|0.5|0.1|13|150
Mango|60|0.8|0.4|15|150
Śliwki|46|0.7|0.3|11.4|100
Brzoskwinia|39|0.9|0.3|9.5|150
Grejpfrut|42|0.8|0.1|10.7|250
Cytryna|29|1.1|0.3|9.3|60
Wiśnie|50|1|0.3|12|100
Granat|83|1.7|1.2|18.7|150
Morele suszone|241|3.4|0.5|63|30
Śliwki suszone|240|2.2|0.4|64|30
Żurawina suszona|325|0.1|1.4|82|20
Pestki dyni|559|30|49|11|20
Słonecznik łuskany|584|21|51|20|20
Siemię lniane|534|18|42|29|10
Orzechy laskowe|628|15|61|17|30
Pistacje|560|20|45|28|30
Wiórki kokosowe|660|7|65|24|10
Gołąbki w sosie pomidorowym|120|6|6|10|300
Placki ziemniaczane|220|4|12|25|250
Naleśniki z serem|190|8|6|26|200
Pierogi z mięsem|210|10|7|27|300
Barszcz czerwony|20|0.5|0.2|4|250
Żurek z kiełbasą i jajkiem|75|3.5|4.5|5|400
Gulasz wołowy|115|12|5.2|5|300
Spaghetti bolognese|150|7|5|19|350
Kurczak z ryżem i warzywami|130|10|3|16|400
Sałatka jarzynowa|160|2.5|12|10|150
Ryba po grecku|120|9|6|8|200
Jajecznica na maśle|190|12|15|1|150
Owsianka na mleku|100|4|3|14|300
Frytki smażone|312|3.4|15|41|150
Nuggetsy z kurczaka|296|15|18|16|110
Lody śmietankowe|207|3.5|11|24|100
Ciastka maślane|480|6|20|68|20
Chipsy ziemniaczane|536|6.5|34|50|30
Żelki|340|6|0|79|25
Paluszki słone|380|10|4|74|30
Groszek ptysiowy|530|15|32|43|10
Baton czekoladowy|488|8|24|59|50
Sernik|300|8|17|28|120
Makowiec|380|7|15|52|80
Pierniki|400|5|8|72|30
Napój energetyczny|45|0|0|11|250
Napój izotoniczny|25|0|0|6|500
Cola zero|0.3|0|0|0|330
Sok jabłkowy|46|0.1|0.1|11|250
Wódka|231|0|0|0|50
Kawa czarna|2|0.1|0|0|250
Kawa z mlekiem|25|1.5|1|2.5|250
Bułka wieloziarnista|275|10|5.5|45|75
Bułka z ziarnami|300|11|9|42|80
Bułka mleczna|310|8.5|7|53|50
Bułka poznańska|265|8.5|1.5|54|80
Ciabatta|256|7.6|3.5|47|80
Bagietka czosnkowa|318|7.5|12|45|60
Chleb bezglutenowy|230|4|4.5|42|35
Chleb pita|250|8.4|1|51|60
Drożdżówka|325|6.8|9.5|53|90
Drożdżówka z makiem|330|7.5|11|50|100
Pączek z nadzieniem|370|6.5|16|50|70
Croissant z nadzieniem|410|6.2|21|49|70
Rogal z nadzieniem kakaowym|410|6.2|21|49|60
Ciasto do pizzy|265|7|5|48|100
Ciasto francuskie|375|5.2|24|34|60
Budyń w proszku|365|1|0.5|89|40
Kisiel w proszku|365|0|0|91|30
Galaretka w proszku|375|10|0|83|20
Kisiel gotowy|57|0|0|14|200
Cukier wanilinowy|398|0|0|99|8
Erytrytol|0|0|0|0|5
Ksylitol|240|0|0|100|5
Drożdże świeże|100|11|1.5|10|10
Drożdże suszone|325|40|7|24|7
Zioła prowansalskie|270|9|6|45|2
Ryż jaśminowy suchy|349|7|0.7|78|50
Ryż jaśminowy ugotowany|130|2.7|0.3|28.2|150
Ryż paraboliczny suchy|349|7.5|0.8|77|50
Ryż paraboliczny ugotowany|123|2.9|0.4|26.1|150
Makaron świderki suchy|354|12|1.5|72|100
Gnocchi|157|4.2|0.5|34|250
Racuchy|230|5.6|7.2|36|150
Pizza salami|238|10|8.5|30|300
Pizza cztery sery|255|12|10|29|300
Pizza hawajska|205|9|6|29|300
Zapiekanka|220|9|7|30|200
Hot dog z parówką|260|9.5|13|26|150
Kanapka z kurczakiem|240|11.5|10|26|150
Wrap z kurczakiem|215|10.3|9|23|200
Sałatka z kurczakiem|145|6.5|9.5|8|300
Sushi zestaw|150|5|3.5|24.5|250
Paluszki rybne|190|12|9|15|100
Kiełbasa śląska|242|15|19.5|1.5|120
Kiełbasa podwawelska|240|15|19|1.7|60
Kiełbasa krakowska|185|26|8.5|1|30
Kiełbasa żywiecka|215|23|13|1|30
Kiełbasa biała|248|14.5|20.5|1|100
Kabanosy drobiowe|435|26|35|4|30
Parówki drobiowe|205|14.5|15.5|1.8|100
Frankfurterki|250|16.8|20|0.8|50
Kaszanka|190|9.3|11.5|12|150
Salceson|200|15.5|15|1.5|40
Mortadela|240|13.5|19.5|2.2|30
Metka|290|13.5|26|0.8|30
Mielonka|200|12|16|2.5|40
Szynka|115|19|4|1|30
Szynka konserwowa|99|18.5|2|1.5|30
Szynka parmeńska|230|27.5|13|0.5|20
Mięso mielone drobiowe|130|19.5|5.7|0.3|100
Pstrąg wędzony|190|20.5|12|0|75
Szprot wędzony w oleju|325|16.5|29|0|60
Serek homogenizowany waniliowy|121|7.2|4.5|13|150
Serek homogenizowany naturalny|112|7.6|7.3|3.7|150
Serek kanapkowy|250|7|23|4|25
Serek topiony|225|12|17|6|25
Mascarpone|394|4|40|4.5|30
Twaróg tłusty|150|16|8.5|3.5|100
Ser cheddar|390|25|32|0.5|25
Ser edamski|338|26|26|0|25
Ser królewski|350|26|27|0.5|25
Ser dojrzewający|355|26|28|0|25
Ser sałatkowy|205|12.5|16|2.5|50
Ser halloumi|317|21|25|2|50
Skyr waniliowy|79|9|0.4|10|150
Skyr owocowy|78|8.8|0.3|10|150
Skyr pitny|66|7.5|0.4|8|330
Jogurt pitny owocowy|68|3|1.6|10.3|250
Pudding proteinowy|80|10|1.6|6.5|200
Mleko bez laktozy 2%|49|3.3|2|4.7|250
Śmietana 30%|292|2.2|30|3.3|20
Sos czosnkowy|350|1|34|9|20
Sos słodki chili|185|0.5|0.3|45|20
Sos pomidorowy do makaronu|52|1.6|1|8.4|125
Pesto zielone|400|4.6|39|7|30
Pesto czerwone|390|4.6|37|10|30
Koncentrat pomidorowy|99|4.7|0.4|18.5|20
Passata pomidorowa|30|1.5|0.2|5.5|100
Guacamole|150|1.9|14.5|3|30
Tzatziki|115|4.5|8.5|5|50
Ćwikła|55|1.6|0.1|11.6|50
Ogórki konserwowe|30|0.8|0.1|6.2|50
Papryka konserwowa|35|0.8|0.4|6.9|50
Mix sałat|17|1.5|0.2|1.6|60
Chłodnik z buraków|45|2|1.7|5|250
Mus owocowy|57|0.6|0.2|13|100
Czekolada z orzechami laskowymi|563|8|37|49|20
Ptasie mleczko|443|3.2|22|58|30
Biszkopty z galaretką|370|4.4|7.5|70|30
Pierniki w czekoladzie|367|5.9|7.6|68|30
Wafelek w czekoladzie|529|5.5|30.6|58|35
Sezamki|508|11|29|51|27
Orzeszki ziemne w panierce|516|15|31|44|30
Krówki|400|3|8|79|15
Lody rożek|290|4|14.5|36|75
Lody na patyku|300|3.6|19|29|75
Tofu wędzone|138|14|8|2|100
Napój gazowany|35|0|0|8.7|330
Napój gazowany bez cukru|1|0|0|0|330
Napój izotoniczny bez cukru|3|0|0|0.5|500
Napój białkowy|62|10|0.5|4.5|330
Kawa mrożona latte|65|3|2|8.8|250
Ice tea|19|0|0|4.6|330
Prosecco|75|0.1|0|2|125
Szampan bezalkoholowy|44|0|0|10.6|150
Koniak|235|0|0|0.1|40
Tequila|231|0|0|0|40
Likier ziołowy|250|0|0|13|40
Likier kokosowy|200|0|0|22|40
Cydr|45|0|0|4|400
Woda niegazowana|0|0|0|0|250
Woda gazowana|0|0|0|0|250
Woda mineralna|0|0|0|0|250
Zioła włoskie|270|10|6|44|2
Papryka ostra mielona|290|13|13|30|2
Kmin rzymski (kumin)|375|17.8|22.3|33.7|2
Pieprz ziołowy|300|12|8|45|1
Imbir suszony mielony|335|9|4.2|67|2
Rogal świętomarciński|400|6.5|18|53|150
Porcja rosołowa z kurczaka|190|16|14|0|150
Łapki z kurczaka|215|19.4|14.6|0.2|100
Golonka z indyka|140|19.5|6.5|0|200
Kaczka tuszka|300|13|27.5|0|150
Medaliony z kurczaka|112|22|2.5|0.3|150
Polędwiczki z indyka|108|24|1.2|0|150
Mięso garmażeryjne|260|15|22|0.5|100
Halibut wędzony|190|18|13|0|75
Kawior z łososia|215|25|11.5|2.5|15
Guanciale|655|8|69|0|20
Tost z szynką i serem|250|13|11|25|120
Bułka z dynią|290|11|8|43|80
Bułka kukurydziana|280|9|5|49|70
Bułka ziemniaczana|275|8.5|5|49|70
Bułki do hot dogów|280|8.5|4.5|51|60
Półbagietka|265|8.5|1.8|53|110
Cebularz|265|8|6.5|43|120
Croissant z czekoladą|420|7|23|46|80
Croissant z szynką i serem|310|10|18|27|100
Pasztecik z pieczarkami|260|6.5|12|31|100
Burek ze szpinakiem|240|7|12|26|150
Pizzerka z kurczakiem|235|11|8|30|130
Rożek z jabłkiem|280|4|12|39|95
Ptysie z kremem|300|5|19|27|50
Ekler z kremem|280|5.5|15|31|70
Ciastko z jabłkiem|290|4|12|42|80
Kulki daktylowe|390|6|14|58|15
Czekoladowe krążki|520|6|29|58|20
Żelki kwaśne|345|3|0.2|82|25
Cukierki w czekoladzie|500|5|26|61|12
Napój mleczny z melonem|60|2.8|1.2|9.5|250
Oranżada|28|0|0|7|330
Napój typu cola ziołowa|33|0|0|8|330
Piwo smakowe|45|0.2|0|7|500
Wódka smakowa|200|0|0|12|40
Lody świderek|200|3.5|10|24|80
Lody w wafelku kanapka|250|4|10|36|60
Ser zakopiański|350|25|27.5|0|25
Ser bawarski|370|24|30|0.5|25
Ser na grill|320|21|26|1|80
Ser śmietankowy|362|23|30|0|25
Ser triple creme|400|12|39|1|30
Serek kozi|230|13|19|2|25
Śmietanka 30%|292|2.2|30|3.3|20
Mleko 1,5%|44|3.3|1.5|4.8|250
Skrobia ziemniaczana|343|0.5|0.1|85|10
Ocet ryżowy|30|0.2|0|5|10
Mirin|230|0.2|0|44|15
Włoszczyzna|40|1.4|0.3|7.5|100
Cukinia zielona|17|1.2|0.3|3.1|150
Kawa zbożowa z dodatkami|380|3|3|85|10
Makaron warzywny suchy|350|13|1.5|70|100
Pinsa|250|7.5|4|46|150
Sałatka warzywna z jajkiem|110|5|7.5|5|250
Rollo kebab|230|10|11|22|300
Pieprz|255|10.4|3.3|39|1
Chleb słonecznikowy|275|9.5|8|41|40
Bułka fitness|275|10|5|46|70
Bułka gryczana|260|9|3|49|80
Zioła świeże w doniczce|40|3|0.7|5|5
Liście alg nori|300|38|3|30|3
Sałata chrupka|14|1.2|0.2|1.4|60
Podroby drobiowe|130|18|6|0.5|150
Śmietanka 12%|133|2.8|12|4|20
Pomelo|38|0.8|0|9.6|200
Kumkwat|71|1.9|0.9|15.9|60
Miechunka (physalis)|53|1.9|0.7|11.2|50
Rzeżucha|32|2.6|0.7|5.5|10
Skorzonera|82|3.3|0.2|18.6|150
Patison|18|1.2|0.2|3.8|150
Dynia hokkaido|40|2|0.5|8.7|200
Kabaczek|17|1.2|0.3|3.1|200
Pomidor malinowy|18|0.9|0.2|3.9|200
Pomidorki koktajlowe|18|0.9|0.2|3.9|100
Cebula czerwona|40|1.1|0.1|9.3|60
Ogórek gruntowy|15|0.7|0.1|3.6|80
Ogórek małosolny|12|0.7|0.1|2.2|80
Śliwki węgierki|46|0.7|0.3|11.4|100
Młoda kapusta|25|1.3|0.1|5.8|150
Kotlet sojowy suchy|321|49|1.4|20|25`.split('\n').map(l=>{const a=l.split('|');return{name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]}});
/* porcje domowe: [[etykieta, gramy], ...], np. [['szt.',118],['łyżka',15],['szklanka',250]]. Szukane po nazwie (nz), więc działają
   też przy ostatnio jedzonych i ulubionych. Polskie dania domowe z przepisów (core/dania.js), nazwy z opakowań (core/z-polki.js; ich wartości mają pierwszeństwo przed USDA) i podstawowe produkty z tabel USDA (core/podstawowe.js) dochodzą na koniec listy BASE, a za nimi dania świata z USDA FNDDS (core/swiat.js). szuk: danie tylko do szukania; wpis zdaniem pozna je dopiero, gdy ktoś je zje. */
const units=s=>s?s.split(';').map(x=>{const i=x.lastIndexOf(':');return[x.slice(0,i),+x.slice(i+1)]}):[];
export const UNITS=new Map;
for(const l of JEDN.split('\n')){const i=l.indexOf('|');UNITS.set(nz(l.slice(0,i)),units(l.slice(i+1)))}
{const have=new Set(BASE.map(f=>nz(f.name))),polka=new Set;
  for(const l of DANIA.split('\n')){const a=l.split('|'),k=nz(a[0]);if(have.has(k))continue;have.add(k);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5],...(a[6]?{szuk:1}:{})})}
  for(const l of POLKA.split('\n')){const a=l.split('|'),k=nz(a[0]);if(have.has(k))continue;have.add(k);polka.add(k);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]})}
  for(const l of PODST.split('\n')){const a=l.split('|'),k=nz(a[0]),u=units(a[6]);if(u.length&&(polka.has(k)||!have.has(k)))UNITS.set(k,u);if(have.has(k))continue;have.add(k);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]})}
  for(const l of SWIAT.split('\n')){const a=l.split('|'),k=nz(a[0]);if(have.has(k))continue;have.add(k);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5],...(k==='wieprzowina slodko-kwasna'?{}:{szuk:1})})}} // zdanie zna „wieprzowinę”, więc musi znać i słodko-kwaśną; inaczej robi z niej pieczoną i sos
export const unitsOf=name=>UNITS.get(nz(name))||[];
/* te same produkty w posiłku: jeden wiersz ze sztukami; 2–4 sztuki jak stos kart, od 5 jeszcze liczba.
   W danych zostają osobne pozycje, więc sumy, kopie i „Jak wczoraj” działają jak dotąd. */
export const gkey=i=>i.meal+'|'+nz(i.name)+'|'+r(i.g)+'|'+r(i.kcal);
export const grpd=it=>{const m=new Map;for(const i of it){const k=gkey(i);m.has(k)?m.get(k).push(i):m.set(k,[i])}return[...m.values()]};
export const names=it=>{const m=new Map;for(const x of it){const s=short(x.name);m.set(s,(m.get(s)||0)+1)}return[...m].map(([s,n])=>(n>1?n+'× ':'')+s).join(' · ')};
/* Jedzenie z piekarni i sieci (tools/miejsca.txt) ma na końcu nazwy firmę w nawiasie. Nie kupuje się go w markecie,
   więc nie łączy się z listą zakupów ani z paragonem. */
export const SIECI=['Lubaszka',"McDonald's",'KFC','Stop Cafe Orlen','Green Caffè Nero','Piekarnia Putka','Gorąco Polecam','Caffe MOYA','MAX Premium Burgers','Berlin Döner Kebap','Biedronka wypieki','Good Lood','Thai Wok','Cukiernia Sowa','Taco Bell','Żabka Cafe'];
export const zSieci=name=>SIECI.some(s=>String(name).endsWith('('+s+')'));

/* ---------- duża baza produktów ----------
   produkty.txt to wyciąg z Open Food Facts (licencja ODbL): produkty sprzedawane w Polsce i z polskim kodem kreskowym (590), z pełnymi wartościami.
   Telefon dostaje z niego gotową do szukania baza.txt (node tools/baza.mjs, czyta ją core/baza.js) przy pierwszym otwarciu wyszukiwarki, potem działa bez internetu. Format linii w produkty.txt: kod|nazwa|kcal|B|T|W|porcja|słowa do szukania|firma (1: porcja to cała sztuka, 0: bez wagi).
   Na początku pliku produkty z piekarni i sieci (tools/miejsca.txt), bez kodu. */
export const DBV='2026-12-29'; // zmień po każdej zmianie baza.txt, żeby telefony pobrały nową wersję
/* ulubione: S.favs[id] = {name, kcal, p, f, c na 100 g, g porcja, code?, off?}. Id z nazwy, więc jeden produkt to zawsze jeden wpis.
   Odznaczenie zostawia wpis z off:1 i nowszym u, żeby wczytanie starszej kopii nie przywróciło gwiazdki. */
export const favId=name=>'f:'+nz(name).replace(/\s+/g,' ').trim();
export const favOn=()=>Object.values(S.favs).filter(x=>x&&x.name&&!x.off);
export const isFav=name=>{const x=S.favs[favId(name)];return!!(x&&!x.off)};
export function favList(rc){ // kolejność jak w ostatnio jedzonych (najczęstsze w tym posiłku na górze), porcja z ostatniego razu albo ta zapisana przy gwiazdce
  const M=new Map;rc.forEach((y,i)=>{const k=mala(y.name);if(!M.has(k))M.set(k,i)});const ix=n=>M.get(mala(n))??1e9;
  return favOn().map(x=>{const y=rc[ix(x.name)];return{...x,src:'ulubione',fav:1,...(y?{g:y.g,rc:1}:{})}}).sort((a,b)=>ix(a.name)-ix(b.name)||a.name.localeCompare(b.name,'pl'))}
/* ---------- posiłek jak ostatnio i podmiana składnika ----------
   Szablon posiłku: najnowszy wcześniejszy dzień, w którym ten posiłek coś miał, oraz najczęstszy inny skład z 14 dni (min. 2 razy).
   Podmiana: produkty z tej samej grupy (GRP, wzorce na nz(nazwa); wygrywa grupa, której słowo stoi w nazwie najwcześniej,
   przy remisie ta wyżej na liście), z tą samą gramaturą. Najpierw to, co jedzone w tym posiłku, potem ulubione i wbudowana baza.
   „do czegoś” w nazwie się pomija (sos do pizzy to sos). MIX: gotowe danie, nawet gdy nazwa zaczyna się od mięsa (kurczak z ryżem).
   Przyprawy i kostki rosołowe są bez grupy. Suszone owoce idą do suszonych, nie do świeżych.
   Stan produktu (stt): suchy (kasze, makaron) łączy się tylko z suchym, ugotowany z ugotowanym, wędzony, z puszki albo kiszony
   tylko z takim samym, surowy z nieopisanym. */
export const GRP=[
  ['pasty',/maslo orzech|krem.*orzech|pasta orzech|nutell/],
  ['dania',/pizza|pinsa|kebab|pierog|kotlet|klops|pulpet|bigos|(^| )zupa|^krem ze? |rosol|barszcz|zurek|sushi|burger|golabk|placki|nalesnik|gulasz|spaghetti|lazani|zapiekank|risotto|curry|salatka|krokiet|racuch|^uszka/],
  ['napoje',/^(sok|woda|wino|kawa|piwo)( |$)|(^|[^a-z])cola([^a-z]|$)|^napoj(?! (owsian|sojow|migdal|ryzow|kokos))|lemoniad|^herbat(?!ni)|energetyk|izoton|wodka/],
  ['orzechy',/orzech|orzeszk|migdal|nerkow|pistacj|makadami|pekan/],
  ['pestki',/pestk|slonecznik|siemie|(^| )chia|sezam|nasiona/],
  ['suszone',/suszon|rodzynk|daktyl|zurawin/],
  ['owoce',/banan|jablk|grusz|pomarancz|mandaryn|winogron|truskaw|borowk|malin|arbuz|kiwi|ananas|mango|sliwk|brzoskwin|grejpfrut|cytryn|wisni|czeresn|nektaryn|morel|granat|jagod|porzeczk|melon|awokado/],
  ['mleko',/^mleko|napoj (owsian|sojow|migdal|ryzow|kokos)/],
  ['jogurty',/jogurt|skyr|kefir|maslank/],
  ['smietana',/^smietan|creme fraiche/],
  ['twarogi',/twarog|serek|cottage|ricotta|mascarpone/],
  ['sery',/(^| )ser( |$)|mozzarel|feta|parmezan|gouda|camembert|edam|cheddar|brie|halloumi|gorgonzol|burrat/],
  ['wedliny',/szynk|poledwica (sopock|drobiow|lososiow|z )|filet wedz|^krakowsk|kindziuk|chorizo|konserwa|kabanos|kielbas|parowk|salam|pasztet|wedlin|mortadel|frankfurter|salceson|(^| )metka( |$)|kaszank|baleron/],
  ['ryby',/losos|dorsz|mintaj|tunczyk|makrel|pstrag|(^| )karp( |$)|tilapi|sledz|krewetk|morszczuk|sandacz|halibut|panga|sardyn|szprot|(^| )ryba|krabow|paluszki ryb|rolmops/],
  ['drob',/kurczak|indyk|drobiow|piers z|udk|udz|skrzydel/],
  ['mieso',/wolow|wieprz|schab|karkowk|(^| )stek|antrykot|rostbef|mielon|ciele|jagniec|boczek|watrob/],
  ['jajka',/(^| )jaj(k|a|o)|bialko jaj|jajeczn|omlet/],
  ['pieczywo',/chleb|bulk|bajgiel|tortill|grahamk|kajzerk|pieczyw|(^| )tost|wafle ryz|bagietk|rogal|(^| )pita|ciabatt|croissant|focacc/],
  ['platki',/platki|musli|granola|owsiank|otreby/],
  ['slone',/chips|paluszki(?! (krab|ryb))|krakers|precel|popcorn|nachos|prazynk|chrupk/],
  ['kasze',/kasz|(^| )ryz|makaron|kuskus|bulgur|komosa|quinoa|gnocchi|ziemniak|batat|frytk|kopytk|pyzy|kluski/],
  ['straczkowe',/ciecierzyc|fasola|soczewic|tofu|hummus|edamame/],
  ['warzywa',/pomidor|ogor|papryk|brokul|kalafior|marchew|szpinak|salat|cebul|cukini|pieczark|fasolk|rukol|kapust|bura[ck]|^mieszanka (chin|meksyk)|rzodkiew|seler|(^| )por( |$)|brukselk|szparag|groszek|kukurydz|warzyw|dyni|baklazan|jarmuz/],
  ['tluszcze',/oliwa|olej|(^| )maslo|ghee|smalec|margaryn/],
  ['slodycze',/czekolad|baton|ciast|wafel|wafle|zelk|(^| )lody|sernik|makowiec|piernik|cukierk|draze|pralin|mleczko|krowk|chalw|biszkopt|paczek|drozdzowk|deser|budyn|^rurk/],
  ['dodatki',/dzem|miod|konfitur|syrop|powidl/],
  ['sosy',/ketchup|majonez|musztard|chrzan|(^| )sos( |$)/],
  ['odzywki',/odzywk|wpc|wpi|kazein|izolat|protein/]];
/* Grupa, której słowo stoi w nazwie najwcześniej. Wszystkie wzorce są sklejone w jeden: wyrażenie szuka od lewej, a w tym samym miejscu wygrywa to, co stoi wcześniej, więc wynik jest ten sam co po pytaniu każdego z osobna, cztery razy szybciej. */
const GRPR=raz(()=>{let n=1;const O=[];return{R:new RegExp(GRP.map(([,re])=>{O.push(n);n+=1+(re.source.match(/\((?!\?)/g)||[]).length;return'('+re.source+')'}).join('|')),O}}); // O: numer nawiasu każdej grupy
const pierwszaG=s=>{const{R,O}=GRPR(),m=R.exec(s);return m?[GRP[O.findIndex(i=>m[i]!==undefined)][0],m.index]:['',1e9]};
export const MIX=/nugget|panier|po grecku|gyros|kanapk(?!ow)|(^| )wrap|hot ?dog|zapiekank|lunchbox|(^| )danie|curry|tikka|korma|teriyaki|slodko-kwasn|pad thai| z (ryzem|makaronem|ziemniak|warzyw|kasza|frytk|puree)| w sosie(?! (wlasn|pomidor))/;
export const NOGRP=/przypraw|bulion|kostk|(^| )sol( |$)|pieprz|ocet|^(cynamon|kurkum|majeranek|oregano|kmin)|^(imbir|papryka|czosnek|chili).*(mielon|granul)/;
export const grpAt=zPamiecia(n=>{const s=nz(n).replace(/(^|[ (])do \S+/g,' ');if(NOGRP.test(s))return['',1e9];if(MIX.test(s))return['dania',0]; // [grupa, miejsce w nazwie]
  const[g,bi]=pierwszaG(s);return[g==='owoce'&&/suszon/.test(s)?'suszone':g,bi]});
export const grp=n=>grpAt(n)[0];
export const stt=n=>{const s=nz(n);return/such/.test(s)?1:/ugotow|gotowan|pieczon|smazon|grillow|duszon|owsiank|jajeczn|omlet/.test(s)?2:/surow/.test(s)?3
  :/wedzon|w oleju|w sosie (wlasn|pomidor)|z puszki|w puszce|konserw|w zalewie|marynow|kiszon/.test(s)?4:0};
export const sttOk=(a,b)=>{const x=stt(a),y=stt(b);return x===y||x*y===0&&x+y===3};
export const short=n=>String(n).replace(/\s*\([^)]*\)\s*$/,'').trim()||String(n);
export const WLOC=['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'];
export const jak=k=>k===shift(today(),-1)?'jak wczoraj':k===shift(today(),-2)?'jak przedwczoraj':k<today()&&k>=shift(today(),-6)?'jak '+WLOC[pd(k).getDay()]:'jak '+dshort(k);
/* Rodzaj dania: zamiast zupy proponujemy zupę, a nie pizzę. Liczy się wzorzec stojący w nazwie najwcześniej. */
const DANIE=[/\b(zup\w*|rosol|barszcz|zurek|krupnik|kapusniak|flaki|chlodnik|krem z|grochowka|fasolowka|ogorkowa|pomidorowa)\b/,/\b(kotlet\w*|schabow\w*|pulpet\w*|klops\w*|zrazy|pieczen|golonka|zeberka|karkowka|gulasz|strogonow)\b/,
  /\b(pierog\w*|uszka|kopytka|kluski|pyzy|knedle|gnocchi|nalesnik\w*|racuch\w*|placki|krokiet\w*)\b/,/\b(pizz\w*|kebab|burger|hamburger|cheeseburger|hot dog|zapiekanka|tost|kanapka|wrap|tortilla|rollo)\b/,
  /\b(spaghetti|lasagne|makaron|risotto|ryz|chili|curry)\b/,/\b(salatka|surowka|mizeria)\b/,/\b(jajecznica|omlet|szakszuka|owsianka|jajka)\b/];
const danie=n=>{const s=nz(n);let b=1e9,k=-1;DANIE.forEach((re,j)=>{const m=re.exec(s);if(m&&m.index<b){b=m.index;k=j}});return k};
/* „Makaron carbonara”, „Ryż z jabłkami”, „Fasolka po bretońsku” to danie, choć nazwa zaczyna się od kaszy albo warzywa: zamiast niego inny makaron, a nie ziemniaki. */
const potrawa=n=>{const s=nz(n);return/^(makaron|ryz) (ze?|na|carbonara) |^makaron carbonara$|^(lasagn|leczo|fasolka po )/.test(s)},pol=n=>potrawa(n)?'dania':grp(n);
const slodkie=n=>{const s=nz(n);return/ (z|na) .*(cukr|slodk|truskaw|jablk|jagod|dzem)|deser/.test(s)}; // zamiast makaronu ze szpinakiem najpierw inny obiadowy, a potem ten z truskawkami
export function foodAlts(i){ // do 6 produktów z tej samej grupy co pozycja i, na 100 g; przy daniach najpierw to samo słowo na początku, potem ten sam rodzaj
  const k=pol(i.name);if(!k)return[];const seen=new Set([nz(i.name)]),out=[];
  const add=f=>{const n=nz(f.name);if(seen.has(n)||!(f.kcal>=0)||pol(f.name)!==k||k!=='dania'&&!sttOk(f.name,i.name))return;seen.add(n);out.push({name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c})};
  recents(i.meal).forEach(add);favOn().forEach(add);BASE.forEach(add);
  const d=danie(i.name),w=nz(i.name).split(' ')[0];if(k!=='dania'&&(d<0||d===4))return out.slice(0,6); // suchy ryż i makaron to składnik, a nie danie: tam zostają też kasze
  const st=f=>(nz(f.name).split(' ')[0]===w?0:d>=0&&danie(f.name)===d?1:2)+(slodkie(f.name)!==slodkie(i.name)?1.2:0);return out.map((f,j)=>[st(f),j,f]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[2])}
/* ---------- przygotowanie: typowy czas i temperatura (orientacyjnie, na opakowaniu może być inaczej) ----------
   Wzorce sprawdzane na nazwie bez polskich znaków (nz), pierwszy pasujący wygrywa. Sposób to 'Rodzaj|ustawienie|czas'.
   Własny sposób przepisany z opakowania: settings.prep[nz(nazwa)] = {m, s, d, x}; ma pierwszeństwo przed tabelą. */
export const NOPREP=/wedzon|w puszce|z puszki|konserw|w oleju|w sosie wlasnym|w zalewie|galaret|wedzarn|morlinsk|tinned|losos ustka|stripsy|bagietka z|(^| )wrap|salat|marynow|kiszon|^szynk|wedlin|sopock|poledwica (drobiow|z (piersi )?(indyka|kurczaka)|lososiow)|pasztet|kabanos|salam|krabow|chips|chrup|wafl|preparowan|baton|ciastk|salatk|lunchbox|napoj|^mleko|jogurt|skyr|serek|^ser( |$)|twarog|kefir|surowe?k|drozdz|^kawa|herbat|kakao|ogork|musli|granola|kebab|sushi|curry|po grecku| z ryzem i|przypraw|bulion|kostk|^sos|(^| )pasta |^maka|ketchup|nachos|(^| )rolls|bake rolls|cheetos|flavou?r|o smaku|prazynk|krakers|kanapk|sandwich|kawior|paprykarz|w tluszczu|wlasnym|oselk|^pure |(losos|sledz|makrel|szprot|tunczyk|sardyn|filety? z|ryba).*w (sosie|pomidor)/;
export const COOKED=/pieczon|gotowan|z grilla|grillowan|sous vide|suszon|w plastrach|plastry|krojon|parzon|dojrzewaj/; // gotowe wyroby z marką w nawiasie, np. pieczona pierś z indyka w plastrach
export const PO='W środku min. 74°C, bez różowego.',MI='W środku min. 71°C.',WP='W środku min. 63°C, odpocząć 3 min.',RY='W środku 63°C, mięso się rozwarstwia.',MZ='Prosto z zamrażarki.';
export const PREP=[
  [/^zupka|zupa.*(instant|blyskawiczn|chinsk|w kubku)|nudle|noodle|ramen|(zupa|makaron|danie).*instant|instant.*(zupa|nudel|nudle|noodle)/,['Zalać wrzątkiem||3–5 min pod przykryciem']],
  [/^(zupa|krem ze? (pomidor|dyni|brokul|marchew|pieczar|ziemniak|warzyw|bialych warzyw|cukini|kalafior|soczew|grosz|zielonego grosz|papryk|burak|seler|por|szpinak|szparag|kukuryd|batat)|barszcz|zurek|rosol|pomidorowa|ogorkowa|grochowka|kapusniak|flaki)/,['Garnek|średni ogień|5–8 min, mieszając','Mikrofala|800 W|3–4 min, zamieszać w połowie']],
  [/^(bigos|golabk|gulasz|klopsik|pulpet|fasolka po bretonsku|leczo)/,['Garnek|mały ogień|8–10 min, mieszając','Mikrofala|800 W|3–5 min, zamieszać w połowie']],
  [/lasagn/,['Piekarnik|180°C|35–45 min z zamrażarki, 25–30 min z lodówki','Mikrofala|800 W|5–7 min, nakłuć folię']],
  [/^(danie|dania)|(gotowe|mrozone) danie|danie gotowe/,['Mikrofala|800 W|4–6 min, nakłuć folię, zamieszać w połowie','Piekarnik|180°C|25–35 min'],'Ma być gorące w środku.'],
  [/mieszanka (warzyw|chinsk|meksyk|wlosk|orient|azjat|jarzyn|kompot)|warzywa (na patelni|mrozon)|mrozon.*warzyw|bukiet warzyw/,['Patelnia|średni ogień|8–10 min, bez rozmrażania','Gotowanie|osolony wrzątek|6–8 min','Mikrofala|800 W|5–6 min, przykryć']],
  [/kurczakiem|indykiem|korma|pad thai|tikka|teriyaki|gyros|w sosie|potrawk|w bulce|hot ?dog|^lazanki z|sweet chili|slodko-kwasn|po (chinsku|tajsku|meksykansku|azjatycku)| z (puree|pure|ziemniak|ryzem|kasza|makaronem|warzywami|buraczk|frytkami)/,['Mikrofala|800 W|3–4 min, zamieszać w połowie','Patelnia|średni ogień|5–7 min, mieszając'],'Gotowe danie: ma być gorące w środku.'],
  [/nugget/,['Piekarnik|200°C|15–20 min, obrócić w połowie','Airfryer|200°C|10–12 min'],MZ],
  [/paluszki rybne|fish ?finger/,['Piekarnik|220°C|13–18 min','Patelnia|średni ogień|3–4 min na stronę','Airfryer|200°C|10 min'],MZ],
  [/frytki smazone/,['Frytownica|175°C|3–4 min']],
  [/frytk|fries/,['Piekarnik|220°C|15–20 min, obrócić w połowie','Airfryer|200°C|12–15 min'],MZ],
  [/pizz/,['Piekarnik|220°C|12–15 min, rozgrzany, środkowa półka'],'Mrożona prosto z zamrażarki; grube ciasto zwykle dłużej.'],
  [/zapiekank|bagietk.*(czosn|zapiek)/,['Piekarnik|220°C|10–14 min']],
  [/gnocchi/,['Gotowanie|osolony wrzątek|2–3 min, aż wypłyną','Patelnia|średni ogień|5–6 min']],
  [/pierog|pierozk|(^| )uszka|kopytk|pyzy|kluski (slaskie|leniwe)|knedl|kolduny|tortellini|ravioli/,['Gotowanie|osolony wrzątek|3–5 min od wypłynięcia, mrożone 5–7 min','Patelnia|średni ogień|3–4 min, podsmażyć ugotowane']],
  [/^placki|placki ziemniacz/,['Patelnia|średni ogień|3–4 min na stronę','Piekarnik|200°C|12–15 min, mrożone']],
  [/krokiet/,['Patelnia|średni ogień|4–5 min na stronę','Piekarnik|200°C|20 min']],
  [/nalesnik/,['Patelnia|średni ogień|2–3 min na stronę','Mikrofala|800 W|1–2 min']],
  [/popcorn.*mikrofal|mikrofal.*popcorn/,['Mikrofala|800 W|2–3 min, wyłączyć, gdy strzela co 2 s']],
  [/kotlety? sojow/,['Gotowanie|osolony wrzątek albo bulion|10–15 min, potem odcisnąć']],
  [/^(platki owsiane|owsianka)/,['Gotowanie|na mleku albo wodzie|3–5 min, błyskawiczne 1–2 min','Mikrofala|800 W|2–3 min, zamieszać w połowie']],
  [/^kasza manna/,['Gotowanie|na mleku|2–3 min, mieszając']],
  [/^ryz (brazow|dziki|pelnoziarn|czerwon|czarn)/,['Gotowanie|1 : 2 wody|30–35 min pod przykryciem']],
  [/^(ryz|basmati)/,['Gotowanie|1 : 2 wody|12–15 min pod przykryciem, w woreczku 12–15 min','Mikrofala|800 W|2 min, gotowy ryż w saszetce']],
  [/^kasza gryczana/,['Gotowanie|1 : 2 wody|15–18 min, w woreczku 15–20 min']],
  [/^kasza jaglana/,['Gotowanie|1 : 2,5 wody|15–20 min, wcześniej przelać wrzątkiem']],
  [/^(kasza )?bulgur/,['Gotowanie|1 : 2 wody|10–15 min']],
  [/^(kasza )?(kuskus|couscous)/,['Zalać wrzątkiem|1 : 1,5|5 min pod przykryciem, potem spulchnić widelcem']],
  [/^(kasza )?(jeczmienna|peczak)/,['Gotowanie|1 : 2,5 wody|20–30 min, pęczak najdłużej']],
  [/^(komosa|quinoa)/,['Gotowanie|1 : 2 wody|15 min, wcześniej przepłukać']],
  [/^makaron (pelnoziarn|razow)/,['Gotowanie|osolony wrzątek|10–12 min']],
  [/^(makaron|spaghetti|penne|fusilli|tagliatelle|farfalle|rigatoni|swiderki|kolanka|nitki|muszelki|lazanki|kokardki)/,['Gotowanie|osolony wrzątek|8–11 min al dente, świeży 2–4 min']],
  [/^soczewica (czerwon|zolt)/,['Gotowanie|1 : 2 wody|15–20 min']],
  [/^soczewica/,['Gotowanie|1 : 3 wody|25–30 min']],
  [/^ziemniak.*(z pieca|pieczon|opiekan|cwiartk|w ziol|mrozon)/,['Piekarnik|220°C|20–25 min, obrócić w połowie','Airfryer|200°C|15–18 min'],MZ],
  [/^ziemniak/,['Gotowanie|osolona woda|20–25 min całe, 15 min w kawałkach','Piekarnik|200°C|35–45 min w cząstkach','Mikrofala|800 W|6–8 min cały, nakłuty']],
  [/^batat/,['Piekarnik|200°C|25–30 min w kostce, całe 45–60 min','Gotowanie|osolona woda|15–20 min w kawałkach']],
  [/jajeczni/,['Patelnia|mały ogień|3–4 min, mieszając']],
  [/^jaj(ko|ka|a|o)\b/,['Gotowanie|od wrzenia|na miękko 4–5 min, na twardo 9–10 min','Patelnia|średni ogień|sadzone 3–4 min']],
  [/krewet/,['Patelnia|mocny ogień|2–3 min, aż zróżowieją','Gotowanie|wrzątek|2–3 min'],'Gotowane mrożone wystarczy podgrzać 1–2 min.'],
  [/(ryba|rybn|dorsz|mintaj|(^| )karp|pstrag).*smazon|smazon.*(ryba|karp|dorsz|mintaj)/,['Patelnia|olej, średni ogień|3–4 min na stronę'],RY],
  [/losos/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|4 min skórą w dół, 2–3 min z drugiej','Airfryer|200°C|8–10 min'],RY],
  [/dorsz|mintaj|morszczuk|tilapia|pstrag|(^| )karp( |$)|halibut|panga|miruna|filet rybn|^ryba/,['Piekarnik|200°C|12–15 min','Patelnia|średni ogień|3–4 min na stronę','Para||8–10 min'],RY],
  [/parowk|frankfurter|serdel|winerk|wiener|newyorker/,['Gotowanie|gorąca woda, bez wrzenia|3–4 min','Mikrofala|800 W|1 min, nakłute']],
  [/kielbasa biala|kielbas.*(surow|na grill)|kielbaski na grill/,['Gotowanie|gorąca woda, bez wrzenia|15–20 min','Grill|średni ogień|10–12 min'],MI],
  [/kotlet mielony|na kotlety|(mieso|wolowina|wieprzowina|indyk|kurczak|drob).*mielon|mielon.*(mieso|wolow|wieprz|drob|indyk|kurcz)/,['Patelnia|średni ogień|8–10 min, aż zniknie różowy kolor'],MI],
  [/^(ham)?burger|burger (wolow|wieprz|drob|z kurczaka|z indyka|wegan|roslin)/,['Patelnia|mocny ogień|4–5 min na stronę','Grill|mocny ogień|4–5 min na stronę'],MI],
  [/boczek|bekon/,['Patelnia|średni ogień|6–8 min','Piekarnik|200°C|15–20 min, plastry']],
  [/watrob/,['Patelnia|średni ogień|3–4 min na stronę'],'W środku bez różowego.'],
  [/skrzyd.*(kurcz|indyk|drob)|(kurcz|indyk).*skrzyd/,['Piekarnik|200°C|35–40 min','Airfryer|190°C|20–25 min'],PO],
  [/(udk|udek|(^| )uda |podudz|cwiartk).*(kurcz|indyk|drob)|(kurcz|indyk).*(udk|udek|podudz)/,['Piekarnik|200°C|35–45 min','Airfryer|190°C|22–25 min','Patelnia|średni ogień|bez kości 6–7 min na stronę'],PO],
  [/indyk/,['Piekarnik|190°C|25–30 min','Patelnia|średni ogień|7–8 min na stronę, plastry 3–4 min'],PO],
  [/kurcz|drobiow/,['Piekarnik|200°C|20–25 min','Patelnia|średni ogień|6–8 min na stronę, plastry 3–4 min','Airfryer|190°C|15–18 min'],PO],
  [/(^| )stek|antrykot|rostbef wolow|poledwica wolow|ribeye|entrecote/,['Patelnia|mocno rozgrzana|2–4 min na stronę, przy grubości 2,5 cm'],'W środku: krwisty 52°C, średnio 57–60°C, dobrze 70°C. Odpocząć 5 min.'],
  [/schabowy|schab.*panier/,['Patelnia|olej, średni ogień|3–4 min na stronę'],WP],
  [/schab|poledwiczk.*wieprz/,['Piekarnik|180°C|60–75 min na 1 kg','Patelnia|średni ogień|kotlety 4–5 min na stronę'],WP],
  [/karkow/,['Grill|średni ogień|5–6 min na stronę, plastry 1,5 cm','Piekarnik|180°C|ok. 90 min na 1 kg'],WP],
  [/zeberk/,['Piekarnik|160°C|1,5–2 godz. pod przykryciem, potem 15 min w 200°C'],WP],
  [/^(brokul|kalafior|bukiet|rozyczki)/,['Gotowanie|osolony wrzątek|5–7 min','Para||6–8 min','Mikrofala|800 W|4–5 min, łyżka wody, przykryć']],
  [/^fasolka/,['Gotowanie|osolony wrzątek|6–8 min, mrożona 8–10 min','Para||8–10 min']],
  [/^szpinak.*mrozon|mrozon.*szpinak|^szpinak (rozdrobn|w brykiet|liscie mrozon)/,['Patelnia|średni ogień|5–7 min, bez rozmrażania','Garnek|łyżka wody|5–7 min']],
  [/^brukselk/,['Gotowanie|osolony wrzątek|8–10 min']],
  [/^szparag/,['Gotowanie|osolony wrzątek|zielone 4–6 min, białe 10–12 min','Piekarnik|200°C|10–12 min, zielone']],
  [/^groszek/,['Gotowanie|wrzątek|3–4 min']],
  [/^burak/,['Gotowanie|woda|40–60 min w całości','Piekarnik|200°C|50–60 min w folii']],
  [/^kukurydza.*kolb/,['Gotowanie|osolona woda|15–20 min']],
  [/do (pieczenia|odpiekania)|bulk.*mrozon|mrozon.*(bulk|bagiet|croissant|rogal)/,['Piekarnik|200°C|8–12 min']],
  [/^tortill/,['Patelnia|na sucho|20–30 s na stronę','Mikrofala|800 W|15–20 s']],
];
export const PMETH=['Piekarnik','Airfryer','Patelnia','Gotowanie','Mikrofala','Para','Grill'];
export function prepFor(n){const o=(S.settings.prep||{})[nz(n)];if(o&&o.m)return{own:1,ls:[o]};const s=nz(n);if(NOPREP.test(s)||(n.includes('(')&&COOKED.test(s)))return null;
  for(const[re,ls,x]of PREP)if(re.test(s))return{ls:ls.map(l=>{const[m,st,d]=l.split('|');return{m,s:st,d}}),x};return null}
export const prepLine=l=>[l.m,l.s,l.d,l.x].filter(Boolean).join(' · ');
export const prepShort=l=>l.m+(/°C|W$/.test(l.s||'')?' '+l.s:'')+(l.d?' · '+String(l.d).split(', ')[0]:'');
/* ile waży cała sztuka, gdy to rzecz na sztuki: z miar domowych i ze zwykłej porcji na liście (bułka 57 i 60 g) */
let porcje=null;const calaSzt=name=>{const s=unitsOf(name).find(u=>u[0]==='szt.');if(!s)return[];porcje=porcje||new Map(BASE.map(f=>[nz(f.name),f.g]));return[s[1],porcje.get(nz(name))].filter(s=>s>=40&&s<=300)};
/* Ostatnio jedzone: najpierw to, co zwykle trafia do tego posiłku, potem reszta. Porcja z ostatniego razu, także gdy była w sztukach: trzy jajka, osiem pierogów
   i dwie kromki leżą w dniu jako osobne pozycje, a g to wszystkie razem (gs: jedna, raz: ile), jeśli weszły naraz. Trzy kawy w ciągu dnia to trzy porcje, a nie jedna duża. Pół jabłka zjedzone raz nie robi z jabłka połówki; zjedzone tak drugi raz jest już zwyczajem. */
const NAPOJ=/^(kawa|herbata|woda|wodka|piwo|wino|cola|sok|napoj|mleko|kefir|maslanka|kakao|koktajl|shake|lemoniada|oranzada|kompot|ice tea|espresso|cydr|yerba)( |$)/,naraz=(a,b)=>!(Math.abs(parseInt(String(a).slice(0,8),36)-parseInt(String(b).slice(0,8),36))>12e4); // id zaczyna się od chwili wpisu (uid)
/* k: dzień, w którym ktoś dopisuje do zaczętego posiłku. Wtedy na górze jest to, co zwykle było razem z tym, a rzeczy już wpisane schodzą niżej. Pomiar na 240 zmyślonych osobach (rynek, posiłki, których
   nie trafiły karty): następna rzecz jest pierwsza w 32% zamiast 20%, w trójce w 64% zamiast 46%. Gotowy wiersz „reszta tego posiłku” odpadł: w 7 na 10 razy miał w sobie coś, czego ktoś nie zjadł. */
export function recents(meal,nie,k0){ // nie(pozycja): czego nie brać pod uwagę
  const m=new Map,po=new Map,ks=Object.keys(S.days).sort().slice(-45).reverse(); // nazwa małymi literami -> {x: to, co oddajemy, P: porcje od najnowszej, D i dz: co dziś już było w tym posiłku}; po: to samo po nazwie z dnia, bo te same wracają codziennie
  for(let di=0;di<ks.length;di++)for(const i of S.days[ks[di]].items){if(!(i.g>0)||nie&&nie(i))continue;let w=po.get(i.name);
    if(!w){const n=i.name.toLowerCase();w=m.get(n);if(!w)m.set(n,w={n,x:{name:i.name,kcal:i.kcal/i.g*100,p:i.p/i.g*100,f:i.f/i.g*100,c:i.c/i.g*100,g:i.g,src:'ostatnio',rc:1,cnt:0,cm:0,last:di,gs:0,raz:0},P:[],D:-1,dz:null,z:0});po.set(i.name,w)}
    if(w.D!==di){w.D=di;w.dz={}}const y=w.dz[i.meal];
    if(y&&Math.abs(y.g-i.g)<.5&&!NAPOJ.test(nz(w.n))&&naraz(y.id,i.id)){y.n++;y.id=i.id;continue}
    const tu=i.meal===meal,p=w.dz[i.meal]={g:i.g,n:1,di,tu,id:i.id};if(y){w.P[w.P.indexOf(y)]=p;continue} // dwa razy jednego dnia: liczy się ta późniejsza
    w.P.push(p);w.x.cnt++;if(tu)w.x.cm++}
  for(const{x,P}of m.values()){const L=x.cm?P.filter(p=>p.tu):P,ost=L.filter(p=>p.di===L[0].di).pop(),W=calaSzt(x.name),
      czesc=p=>p.n<2&&W.find(s=>[.25,1/3,.5,.75].some(u=>Math.abs(p.g-u*s)<=.6)),cala=czesc(ost),p=cala&&L.filter(p=>Math.abs(p.g-ost.g)<=.6).length<2?L.find(p=>!czesc(p))||{g:cala,n:1}:ost;
    x.gs=p.g;x.raz=p.n;x.g=p.n>1?r1(p.g*p.n):p.g}
  const tam=new Set(((S.days[k0]||{}).items||[]).filter(i=>i.meal===meal).map(i=>i.name.toLowerCase()));
  if(tam.size)ks.forEach((k,di)=>{if(k===k0)return;const N=new Set(S.days[k].items.filter(i=>i.meal===meal&&i.g>0).map(i=>i.name.toLowerCase())),ile=[...tam].filter(n=>N.has(n)).length;for(const n of N){const w=m.get(n);if(w)w.z+=Math.exp(-di/30)*(.1+ile-tam.has(n))}});
  return[...m.values()].sort((a,b)=>b.z-a.z||b.x.cm-a.x.cm||b.x.cnt-a.x.cnt||a.x.last-b.x.last).map(w=>w.x)}

/* ---------- baza online: Open Food Facts (darmowa, bez klucza) ----------
   Limit serwera: około 10 wyszukiwań na minutę, dlatego szukamy dopiero po kliknięciu.
   Uwaga: szukanie po nazwie (cgi/search.pl) serwer czasem udostępnia tylko zalogowanym; odczyt po kodzie kreskowym (api/v2/product) jest otwarty. */
export const OFF_FIELDS='code,product_name,product_name_pl,brands,quantity,serving_quantity,nutriments';
export function offFood(p){
  const n=p.nutriments||{},name=String(p.product_name_pl||p.product_name||'').trim(),pr=num(n.proteins_100g),ft=num(n.fat_100g),cb=num(n.carbohydrates_100g);
  const kcal=num(n['energy-kcal_100g'])||num(n.energy_100g)/4.184||pr*4+cb*4+ft*9;
  if(!name||!kcal)return null;
  const brand=String(Array.isArray(p.brands)?p.brands[0]||'':p.brands||'').split(',')[0].trim();
  return{name:(name+(brand&&!name.toLowerCase().includes(brand.toLowerCase())?' ('+brand+')':'')).slice(0,90),kcal,p:pr,f:ft,c:cb,g:num(p.serving_quantity)||100,code:String(p.code||''),src:'online'};
}
export const FORMATS=['ean_13','ean_8','upc_a','upc_e','qr_code'];

/* ---------- literówki w szukaniu: działa dopiero, gdy zwykłe szukanie nic nie znajdzie ----------
   near(w, v): czy w to początek słowa v z najwyżej jedną pomyłką (zła, brakująca, zbędna albo przestawiona litera). 2 = całe słowo (do 2 liter końcówki), 1 = sam początek, 0 = nie. */
export function near(w,v){
  let i=0;while(i<w.length&&w[i]===v[i])i++;
  const n=w.length,end=i===n?n
    :v.startsWith(w.slice(i+1),i+1)&&v.length>i?n
    :v.startsWith(w.slice(i),i+1)?n+1
    :v.startsWith(w.slice(i+1),i)?n-1
    :w[i]===v[i+1]&&w[i+1]===v[i]&&v.startsWith(w.slice(i+2),i+2)?n:0;
  return!end?0:v.length-end<=2?2:1;
}
export const vocab=names=>{const s=new Set;for(const n of names)for(const w of n.split(/[^a-z]+/))if(w.length>3)s.add(w);return[...s]};
export function typoAlts(w,words){ // słowa, o które mogło chodzić; krótkich (do 3 liter) i liczb nie zgadujemy
  if(w.length<4||!/^[a-z]+$/.test(w))return[];
  const a=[],b=[];for(const v of words){const k=near(w,v);if(k===2)a.push(v);else if(k)b.push(v)}
  return a.length?a:b;
}
