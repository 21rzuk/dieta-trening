# Baza produktów

Bez wpisanej nazwy lista pokazuje ostatnio jedzone rzeczy: najpierw to, co zwykle trafia do wybranego posiłku, z porcją z ostatniego razu. Plus przy pozycji dodaje ją od razu, bez otwierania porcji, a lista zostaje otwarta na kolejne produkty.

Ulubione: gwiazdka w górnym pasku porcji (także przy zmianie porcji z dziennika) dodaje produkt do ulubionych. Ulubione stoją na górze listy w Dodaj, z plusem do szybkiego dodania i porcją z ostatniego razu (albo tą z chwili dodania gwiazdki), a w wyszukiwaniu są pierwsze. Leżą w `S.favs` pod kluczem z nazwy produktu, razem z makro na 100 g, więc działają bez internetu i trafiają do kopii. Odznaczenie zostawia wpis z `off: 1`, żeby wczytanie starszej kopii nie przywróciło gwiazdki.

Przygotowanie: przy produktach, które trzeba upiec, ugotować, usmażyć albo podgrzać, arkusz porcji pokazuje typowy czas i temperaturę (piekarnik, airfryer, patelnia, gotowanie, mikrofala), przy mięsie i rybach także temperaturę w środku, a lista posiłków krótki dopisek z zegarem pod produktem. Wartości są w tabeli `PREP` w `core/foods.js`: wyrażenia regularne na nazwie bez polskich znaków, wygrywa pierwsze trafienie. `NOPREP` wyklucza rzeczy gotowe do jedzenia (wędliny, wędzone i konserwowe ryby, nabiał, przekąski, sosy), a `COOKED` produkty sklepowe z marką w nawiasie, które są już pieczone, gotowane albo grillowane. Open Food Facts nie ma instrukcji z opakowań, więc to wartości typowe i aplikacja tak je podpisuje. „Wpisz z opakowania” zapisuje własny sposób w `settings.prep` pod kluczem z nazwy produktu (`{m, s, d, x}`: sposób, stopnie albo moc, czas, uwagi) i on ma pierwszeństwo. Po zmianie tabeli `node tools/prep_check.js base` pokazuje dopasowania w `BASE`, a `node tools/prep_check.js off wzorzec` w `produkty.txt`.

Szukanie przeszukuje po kolei: własne produkty i ostatnio jedzone rzeczy, wbudowaną listę ok. 220 typowych produktów i dań (`BASE` w `core/wbudowane.js`) razem z ok. 1150 podstawowymi produktami z tabel USDA (`core/podstawowe.js`), a potem plik `produkty.txt`.

Polskie dania domowe (ok. 150: zupy, obiady, pierogi i kluski, sałatki i surówki, śniadania, wypieki, napoje) są liczone z przepisów w `tools/dania.txt` (składniki w gramach z `BASE` i tabel USDA, uzysk po gotowaniu) przez `node tools/dania.js > core/dania.js`; dochodzą do `BASE` przed produktami z USDA.

Kalorie i makro 276 rzeczy (122 najczęściej wpisywane i 154 dania z przepisów) mają zapisane wartości do porównania w `tools/wzorce.txt`: tabele USDA (SR Legacy, FNDDS, Foundation) i mediana z etykiet polskich produktów w `produkty.txt`. `node tests/wartosci.js` pilnuje, żeby różnica była mniejsza niż 15% albo opisana w wierszu z `!` (`-v` wypisuje wszystkie porównania). Po zmianie liczby w `BASE`, przepisu w `tools/dania.txt` albo wyboru w `tools/usda-wybor.txt` trzeba wygenerować oba pliki od nowa, bo dania liczą się ze składników. Z książkowych tabel składu i z innych aplikacji nie wolno przepisywać. Samo „frytki” to osobna pozycja (225 kcal, wartość FNDDS dla frytek bez podanego sposobu), bo pieczone mają 168 kcal, a z baru 312. Dania bez żadnego porównania (286) są spisane w `tools/dania-bez-porownania.txt`: ich kalorie wynikają tylko z przepisu. Zwykłe porcje 122 najczęstszych rzeczy są porównane z etykietami w `tools/porcje-wzorce.txt`, pilnuje ich ten sam test.

Pisanie ze słuchu poprawia `PISZE` w `core/szukaj.js` (jedno słowo: „pica”, „czisburger”), całe potoczne nazwy `MOWA`, a słowa bez znaczenia („plasterki”, „gołe”) wycina `DOPISEK`. Zamienione szukanie wygrywa tylko wtedy, gdy trafia lepiej niż dosłowne. Pomiar z 29 gru 2026 na hasłach wymyślonych, nie od ludzi: na 300 nowych, spisanych bez zaglądania do aplikacji, właściwa rzecz była w pierwszej trójce 284 razy przed poprawkami i 285 po, a z kartą posiłku nad listą 292 i 292 (sześć z chybionych poprawiono dopiero po pomiarze). Na 346 hasłach, na których poprawiano, 311 i 327: tej drugiej liczby nie podawać jako wyniku.

Nazwy tak, jak stoją na opakowaniach („Filet wędzony z kurczaka”, „Krakowska sucha”, „Sok marchwiowy”), są w `core/z-polki.js`. Składa go `python3 -I tools/polka.py > core/z-polki.js` z listy `tools/polka-wybor.txt` (nazwa, zwykła porcja, wzorzec na nazwę), a wartości to mediana co najmniej trzech etykiet z `produkty.txt`. Nazwa, która jest już w `core/podstawowe.js`, dostaje w ten sposób wartości z polskich etykiet zamiast amerykańskich: łosoś wędzony 176 kcal zamiast 117, chorizo 420 zamiast 296, piwo bezalkoholowe 22 zamiast 37. Skrypt wypisuje na stderr, ile etykiet weszło i jak bardzo się różnią.

Jak czytnik zdań łączy słowa w jedną nazwę, mówi `opakowanie` w `core/zdanie.js`: smak przy napoju albo nabiale („skyr malina”, „sok jabłko mięta”), rodzaj po marce („chipsy lay's papryka”), „bez cukru” i „zero” przy napoju. Produktu, który ktoś je zawsze, nie wypiera nowa nazwa z półki (`DOMW`).

Kawałki zdania najpierw porządkuje `core/paczka.js`, żeby nazwa z opakowania była jedną rzeczą, a nie dwiema:

- rodzaj i nazwa: „makaron penne”, „ryba łosoś”, „ser w plastrach gouda”, „mięso z uda kurczaka” (`RODZAJE`, `ODMIANY`),
- smak bez „o smaku”: „pudding proteinowy czekolada”, „chipsy papryka” (`SMAKOWE`),
- nadzienie i dodatki bez „z”: „pierogi ser”, „pizza kurczak pieczarki”,
- dopiski: „mix”, „luz”, „mega paka”, „4-pak”, oraz marki, które brzmią jak jedzenie („Kraina Wędlin”, „Mleczna Dolina”).

Osobno zostaje wszystko po przecinku, „i” albo „z”, liczba mnoga („skyr borówki”) i cały owoc („baton banan”), bo to może być druga rzecz z listy podyktowanej bez przecinków. Po każdej zmianie tutaj puść `tests/tester/proby/przecinki.mjs`: pokazuje listy, z których coś zniknęło. Markę przed rodzajem („Milka czekolada”) łączy `zBrak` w `ui/app.js`, i tylko wtedy, gdy baza zna taki rodzaj tej marki.

Ilość z końca zdania waży całe danie: „naleśniki z serem i rodzynkami 200 g” to 174 g naleśników i 26 g rodzynek. Tak jest tylko wtedy, gdy dodatek po „i” sam tyle nie waży („chleb z masłem i szynką 20 g” to 20 g szynki). Dania, które zna tylko szukanie („tortellini z serem 250 g”, „quiche z łososiem 150 g”), liczy tak samo `naDanie` w `ui/app.js`: ilość jest całością, gdy bliżej jej do całej porcji niż do porcji samego dodatku. „Nesquik z mlekiem” to dwa wiersze, gdy baza nie zna jednego produktu z oboma słowami. Na liście „Dodaj” wiersz i „+” mają tyle, ile padło (`ileG` w `core/szukaj.js`), a „fanta bez cukru” szuka też „zero”, „sugarfree” i „light”.

Danie z `szukaj` na końcu wiersza jest tylko w szukaniu: wpis zdaniem pozna je dopiero, gdy ktoś je zje. Inaczej „gorąca herbata” stawała się gorącą czekoladą, a „bułeczki z masłem” bułeczkami bao. W kodzie to `szuk: 1` w `BASE`, pomijane w `kandydaci()` (`core/zdanie.js`).

Przyprawy, nektary i rzadsze mięsa z USDA SR Legacy są w tym samym pliku (drugi folder w poleceniu). Dania świata (curry, paella, samosa, sushi, koktajle) pochodzą z [USDA FNDDS 2021–2023](https://fdc.nal.usda.gov) (CC0), też tylko w szukaniu. Wybór i polskie nazwy są w `tools/fndds-wybor.txt`, a `tools/fndds.py` buduje z nich `core/swiat.js`:

```
curl -sSO https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_csv_2024-10-31.zip && unzip -q FoodData_Central_survey_food_csv_2024-10-31.zip
python3 tools/fndds.py FoodData_Central_survey_food_csv_2024-10-31 FoodData_Central_sr_legacy_food_csv_2018-04 > core/swiat.js
```

Przy ok. 4 tys. produktów z obcą nazwą `produkty.txt` ma ósme pole z polskimi słowami do szukania (`tools/off_slowa.py`, słowniczek EN/DE/FR/IT/ES/NL), więc „fasola” znajdzie „Red Kidney Beans”; nazwa na ekranie się nie zmienia. Po scaleniu pliku uruchom `python3 tools/off_slowa.py produkty.txt > nowy.txt`.

Na końcu `python3 tools/off_sito.py nowy.txt --zapisz` usuwa wpisy z niemożliwymi kaloriami (np. „Jabłko” 20 kcal) i poprawia mylące nazwy według ręcznej listy `tools/off_zle.txt`. Bez `--zapisz` skrypt pokazuje podejrzane wpisy, których na tej liście jeszcze nie ma.

Zaraz po nim `python3 tools/off_marki.py nowy.txt --zapisz` skraca producenta w nawiasie do marki („Mars Wrigley Confectionery UK Limited” → „Mars”); to samo dla `i18n/products-en.txt`.

Podstawowe produkty (warzywa, owoce, mięso surowe i gotowane, ryby, nabiał, kasze, pieczywo, przyprawy, napoje) pochodzą z [USDA FoodData Central](https://fdc.nal.usda.gov), zbiór SR Legacy (kwiecień 2018), domena publiczna (CC0). Wybór i polskie nazwy są w `tools/usda-wybor.txt` (`fdc_id|nazwa`), a `tools/usda.py` buduje z nich `core/podstawowe.js` razem z porcjami domowymi z tabeli porcji USDA: sztuka (też mała i duża), kromka, plaster, filet, łyżka, łyżeczka, szklanka (przeliczona na 250 ml), kieliszek, butelka piwa 0,5 l. Arkusz porcji pokazuje je jako przyciski nad gramami; każde kolejne stuknięcie tego samego przycisku dodaje jeszcze jedną porcję (2 × łyżka). Te same porcje dostaje ok. 150 pozycji z `BASE` (lista `JEDN`, dopasowanie po nazwie albo przez `ALIAS` w skrypcie). Produkty z `BASE` o tej samej nazwie mają pierwszeństwo.

```
curl -sSO https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip && unzip -q FoodData_Central_sr_legacy_food_csv_2018-04.zip
python3 tools/usda.py FoodData_Central_sr_legacy_food_csv_2018-04 > core/podstawowe.js
```

Wielkość liter i polskie znaki nie mają znaczenia. Kod kreskowy też najpierw szuka w telefonie, więc znane produkty skanują się bez internetu.

`produkty.txt` to wyciąg z [Open Food Facts](https://world.openfoodfacts.org): produkty z krajem sprzedaży Polska oraz produkty z polskim kodem kreskowym (590), których nikt nie oznaczył jako sprzedawane w Polsce, o ile nazwa nie jest w obcym języku (zrzut ma tylko nazwę w głównym języku produktu, a aplikacja online bierze polską). Wszystkie z pełnymi makro, po odsianiu wpisów, w których kalorie nie zgadzają się z białkiem, tłuszczem i węglowodanami. Zawiera informacje z Open Food Facts, udostępnione na licencji [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/); sam plik jest udostępniony na tej samej licencji. Odświeżenie:

```
curl -sS https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/en.openfoodfacts.org.products.csv.gz | gunzip | python3 tools/off_filter.py > pl.tsv
python3 tools/off_clean.py pl.tsv produkty.txt RRRR-MM-DD
```

Od 21 gru 2026 plik uzupełnia też pełny zrzut JSONL (ok. 14 GB), który ma polskie nazwy (`product_name_pl`) i nowy układ wartości (`nutrition.aggregated_set`). Dochodzą produkty z polską nazwą spoza Polski (np. Lidl i Biedronka z obcymi kodami) i takie, którym w CSV brakowało wartości; przy wspólnym kodzie wygrywa polska nazwa, chyba że jest obca albo to sama marka:

```
curl -s https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/openfoodfacts-products.jsonl.gz | gzip -dc \
  | grep -E '"product_name_pl":"[^"]|"en:poland"' | python3 tools/off_jsonl.py > j.tsv
python3 tools/off_clean.py j.tsv j.txt RRRR-MM-DD
python3 tools/off_merge.py produkty.txt j.txt RRRR-MM-DD > nowy.txt && mv nowy.txt produkty.txt
```

Na końcu `produkty.txt` jest 228 pozycji z 29 gru 2026: nowe polskie wpisy i znane marki (Pringles, Milka, Kinder, Magnum, Powerade, High Protein), których nikt nie oznaczył w Open Food Facts jako sprzedawane w Polsce. Pochodzą z oficjalnej kopii zbioru `huggingface.co/datasets/openfoodfacts/product-database` (food.parquet), wybrane ręcznie; źródłem każdej wartości jest strona produktu pod jego kodem kreskowym. Część nazw jest przetłumaczona, wartości są z opakowań z innych krajów Europy.

Na początku `produkty.txt` są produkty z piekarni i sieci z gotowym jedzeniem (np. „Pizza salami (Lubaszka)”), bez kodu kreskowego. Nie pochodzą z Open Food Facts: wartości i wagi są przepisane ze stron tych firm do `tools/miejsca.txt` (z adresem i datą odczytu). Po każdym odświeżeniu pliku, na samym końcu, trzeba je dołożyć: `python3 tools/miejsca.py produkty.txt --zapisz`. Skrypt sprawdza też, czy kalorie zgadzają się z makro.

Po każdej zmianie `produkty.txt` trzeba puścić `node tools/baza.mjs`, który układa z niego `baza.txt` (to ten plik pobiera telefon), i zmienić `DBV` w `core/foods.js`, żeby telefony pobrały nową wersję. Zapomniany krok wychodzi w `tests/spis.js`.

Produkty spoza tej bazy można znaleźć online w Open Food Facts. Odczyt po kodzie kreskowym jest otwarty i sprawdzony na żywej bazie. Wyszukiwanie po nazwie działa na opublikowanej stronie, ale serwer potrafi odmówić go anonimowym klientom z niektórych sieci i wtedy aplikacja mówi o tym wprost. Każdy produkt dodany z bazy online zostaje w telefonie.
