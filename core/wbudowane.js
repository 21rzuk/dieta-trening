/* Wbudowana lista produktów (BASE) i porcje domowe (UNITS), złożone z pięciu spisów. Sam rachunek na stałych tekstach: nic stąd nie zagląda do danych osoby ani do telefonu.
   Dlatego tools/start.mjs wykonuje ten plik raz, przy składaniu wydania, i wkłada do ui/start.js gotowy wynik. Składanie listy na telefonie przy każdym otwarciu kosztowało trzecią część całego liczenia. */
import {nzWiele} from './util.js?v=1.66.0';
import {PODST,JEDN} from './podstawowe.js?v=1.66.0';
import {POLKA} from './z-polki.js?v=1.66.0';
import {DANIA} from './dania.js?v=1.66.0';
import {SWIAT} from './swiat.js?v=1.66.0';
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
{const J=JEDN.split('\n'),T=[DANIA,POLKA,PODST,SWIAT].map(t=>t.split('\n').map(l=>l.split('|'))),ile=BASE.length;
  const N=nzWiele([...J.map(l=>l.slice(0,l.indexOf('|'))),...BASE.map(f=>f.name),...T.flatMap(L=>L.map(a=>a[0]))]);let n=0;
  for(const l of J)UNITS.set(N[n++],units(l.slice(l.indexOf('|')+1)));
  const have=new Set(N.slice(n,n+=ile)),polka=new Set;
  T.forEach((L,t)=>{for(const a of L){const k=N[n++],nowy=!have.has(k);
    if(t===2&&a[6]){const u=units(a[6]);if(u.length&&(nowy||polka.has(k)))UNITS.set(k,u)}
    if(!nowy)continue;have.add(k);if(t===1)polka.add(k);const f={name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]};
    if(t===0?a[6]:t===3&&k!=='wieprzowina slodko-kwasna')f.szuk=1; // zdanie zna „wieprzowinę”, więc musi znać i słodko-kwaśną; inaczej robi z niej pieczoną i sos
    BASE.push(f)}})}
