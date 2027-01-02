/* Nazwy tak, jak stoją na opakowaniach w polskich sklepach. Kalorie i makro to mediana etykiet z produkty.txt (Open Food Facts, licencja ODbL).
   Plik generuje tools/polka.py z wyboru w tools/polka-wybor.txt; nie poprawiaj go ręcznie. POLKA: nazwa|kcal|B|T|W na 100 g|typowa porcja g.
   Stoi przed core/podstawowe.js, więc tę samą nazwę bierze z polskich etykiet, a nie z amerykańskich tabel; domowe miary zostają stamtąd. */
export const POLKA=`Filet wędzony z kurczaka|109|22|1.8|1.6|30
Filet wędzony z indyka|112|20.7|2|1.6|30
Polędwica łososiowa|110|22|1.9|0.6|20
Polędwica drobiowa|109|18|2.5|2|20
Krakowska sucha|190|27.3|8|1.1|20
Kiełbasa szynkowa|120|17|4.7|2.3|30
Kiełbasa myśliwska|322|24|23|0.8|40
Kiełbasa jałowcowa|322|24|23|0.8|40
Kiełbasa drobiowa|212|16.5|15|2|100
Szynka gotowana|102|17|3|2.3|30
Szynka pieczona|170|23|8.5|1|30
Szynka dojrzewająca|222|25.5|12|1|20
Szynka z indyka|93|16|2|1.6|30
Szynka z kurczaka|113|19|2|2.1|30
Szynka szwarcwaldzka|219|24.5|13|1|20
Szynka serrano|232|30|12|1|20
Kindziuk|253|29.6|14|1.7|15
Chorizo|420|24|34.5|1.9|20
Boczek wędzony surowy|276|14.5|23.5|0.6|30
Boczek wędzony pieczony|350|19.5|30|0.9|30
Mięso mielone wołowe|226|19.3|16.5|0|150
Mięso mielone wieprzowo-wołowe|188|19|13|0.5|150
Mięso mielone z łopatki|194|18|13|0.8|150
Mięso mielone z szynki|139|20|6.2|0.3|150
Mięso mielone z indyka surowe|151|22|8.8|0|150
Mięso mielone z kurczaka surowe|129|19|5.7|0.5|150
Pasztet drobiowy|195|8.5|15|4.1|40
Pasztet z pieczarkami|202|9.6|16|5.1|40
Gulasz angielski|176|15|12|1.9|40
Konserwa turystyczna|263|11|24|0.5|40
Paprykarz szczeciński|150|5.1|9.4|11|40
Łosoś wędzony|176|20|11|0.2|50
Łosoś wędzony na zimno|176|20|11|0.2|50
Łosoś wędzony na gorąco|212|22|14|0|100
Szprot w sosie pomidorowym|144|11|8|4.9|100
Śledź w sosie pomidorowym|148|11|8.6|5.5|100
Śledź marynowany|131|9.2|7.8|4.9|80
Rolmopsy|124|9.4|7.8|4.2|100
Pasta z łososia|444|8.5|43|6|40
Sardynki w sosie pomidorowym|157|14.5|9.5|3.1|90
Makrela w sosie pomidorowym|196|11|15|5.3|100
Makrela w oleju|408|11|40|0|100
Serek śmietankowy|243|6|23|3.1|25
Burrata|254|10|23|1.8|125
Serek proteinowy|86|11|0.4|5|150
Ser salami|343|25|27|0.1|25
Ser topiony|232|11|18|6|25
Ser topiony w plastrach|277|17|21|5.1|20
Ser wysokobiałkowy|212|31|8.7|1.6|30
Twaróg śmietankowy|217|13|16|3|100
Twaróg wędzony|217|13|17|3|50
Jogurt truskawkowy|82|3.3|2.2|12|150
Jogurt owocowy|86|3.1|2.5|12.1|150
Jogurt proteinowy|74|7.4|0.3|11|200
Mleko wysokobiałkowe|54|8|0.5|4.7|250
Maślanka owocowa|72|3.2|1.5|11.5|250
Kefir owocowy|68|3.2|1.3|11|250
Mleko skondensowane niesłodzone|131|6.6|7.5|9.4|15
Mleko skondensowane słodzone|326|7.2|8|56|20
Masa krówkowa (kajmak)|288|5.8|5.5|52|20
Śmietanka 18%|186|2.4|18|3.6|20
Chleb proteinowy|252|19|10.5|14.6|40
Chleb ze słonecznikiem|267|7.8|6|42.8|40
Mąka migdałowa|595|21.4|51|9.8|30
Mąka kokosowa|370|19.1|11|24.3|30
Makaron z soczewicy suchy|348|24|1.7|56|80
Makaron z ciecierzycy suchy|347|20.5|5.1|48|80
Makaron z zielonego groszku suchy|343|22|1.8|55|80
Uszka z mięsem|240|9.4|8.3|30|150
Uszka z kapustą i grzybami|188|5.3|2.8|31|150
Krokiety z pieczarkami i serem|208|7|8.2|23.6|200
Chrupki kukurydziane|380|8.1|1.8|77|30
Baton zbożowy|412|7.9|13.4|61.4|35
Rurka z kremem|506|5.7|25.3|62.2|30
Chipsy z soczewicy|438|25|14|50|30
Chipsy z ciecierzycy|423|11|11.5|65|30
Chipsy jabłkowe|348|2|1.2|74.3|20
Czekolada mleczna z orzechami|563|7.7|37|50|20
Płatki migdałowe|619|24.5|53|5.3|10
Mieszanka chińska|28|1.4|0.2|3.5|200
Mieszanka meksykańska|62|2.9|0.5|8.7|200
Zupa pieczarkowa|36|1.6|0.5|5.7|350
Pasta warzywna|150|4|8.5|9.5|40
Pasta z fasoli|197|4.5|13|9.4|40
Buraczki tarte|50|1.4|0.5|9.7|100
Sos tatarski|527|1|55.9|6.7|15
Majonez lekki|338|1.1|33.2|8.4|15
Majonez light|338|1.1|33.2|8.4|15
Chrzan tarty|124|2.2|5.3|13|10
Sałatka szwedzka|44|0.6|0.2|9.4|100
Sałatka obiadowa|33|0.7|0.3|6.9|100
Woda smakowa|19|0|0|4.4|500
Sok marchwiowy|38|0.5|0|8|250
Sok wieloowocowy|46|0.2|0|11|250
Sok wielowarzywny|20|0.8|0.5|3.3|250
Napój owocowy|20|0|0|4.8|330
Piwo bezalkoholowe|22|0|0|5.5|500
Herbata mrożona (ice tea)|19|0.3|0.3|4.5|330
Ice tea cytrynowa|19|0.3|0.3|4.5|330
Mieszanka orzechów|619|19|53|12.5|30
Ice tea zero|1|0|0|0|330`;
