# Szlif

Dieta i trening w jednej prostej aplikacji na telefon. Liczysz kalorie i białko, zapisujesz serie na siłowni, a Szlif podpowiada, ile zrobić następnym razem. Bez konta i bez reklam, działa też bez internetu.

**[Otwórz Szlif](https://21rzuk.github.io/dieta-trening/)** · [English version](https://21rzuk.github.io/dieta-trening/en/)

| Dieta | Trening | Kalendarz |
| :---: | :---: | :---: |
| <img src="docs/dieta.png" width="250" alt="Dzień w Diecie: ile kalorii brakuje do celu, białko, lista posiłków, a na dole dwa zestawy na kolację do wpisania jednym stuknięciem"> | <img src="docs/trening.png" width="250" alt="Trening: cel na dziś, serie z kilogramami i powtórzeniami, licznik przerwy"> | <img src="docs/postep.png" width="250" alt="Kalendarz: dni z wpisanym jedzeniem i treningi, pod nim wykres wagi"> |

Dane na zrzutach są zmyślone.

## Co potrafi

**Dieta**

- Ok. 38 tys. produktów z polskich sklepów w telefonie, do tego podstawowe produkty i ok. 150 domowych dań. Szukanie wybacza literówki.
- Porcję zjada się palcem z rysunku: kawałek pizzy, pół szklanki mleka, trzy jajka. Gramy i kalorie liczą się same.
- Pusty posiłek podpowiada dwa zestawy z Twoich wpisów, każdy na jedno stuknięcie. Do tego cały posiłek jednym zdaniem, skaner kodów kreskowych i same kalorie z menu („pizza 700 kcal”).
- Paragon ze zdjęcia: aplikacja czyta go w telefonie, a kupione rzeczy podpowiada przy dodawaniu posiłku.
- Produktu nie ma w bazie? Wystarczy nazwa, a kalorie i makro podpowiadają się z podobnych produktów, albo zdjęcie tabeli z etykiety.
- Cel kalorii i białka policzony ze wzoru albo własny. Można też nie liczyć kalorii wcale.

**Trening**

- Gotowe plany albo własny, z celem na każdy trening i rozpiską na 12 tygodni, liczoną z tego, co naprawdę zostało zrobione.
- Kilogramy i powtórzenia ustawiane palcem, bez klawiatury. Licznik przerwy, rozgrzewka i krążki na gryf.
- Sędzia (próbna wersja, do włączenia w Ustawieniach › Co nowego): telefon stoi, a aparat sam liczy pełne powtórzenia i wpisuje serię.
- Basen i cardio, rekordy, a po treningu okładka płyty z Twoich serii.

**Kalendarz** (data na górze Diety)

- Kalendarz regularności i wykres wagi.

## Instalacja na iPhonie

1. Otwórz https://21rzuk.github.io/dieta-trening/ w Safari.
2. Dotknij Udostępnij, potem „Do ekranu początkowego”.
3. Od tej chwili otwieraj aplikację z ikony. Dane z ikony i z Safari są osobne, więc korzystaj tylko z ikony.

Nowe wersje pobierają się same. Nie usuwaj ikony bez kopii, bo razem z nią znikają wpisy (Ustawienia, Dane, „Zrób kopię”).

## Prywatność

Wpisy zostają w Twoim telefonie. Nie ma konta ani serwera, który by je zbierał. Aplikacja łączy się z internetem tylko po to, żeby:

- pobrać siebie, nowe wersje i promocje z GitHub Pages,
- znaleźć produkt w Open Food Facts, gdy szukasz online albo kodu kreskowego nie ma w telefonie (wysyła wpisaną nazwę albo kod),
- policzyć makro ze zdjęcia lub opisu posiłku, jeśli włączysz to na własnym kluczu API (wysyła zdjęcie i opis do Anthropic).

Szlif podaje wartości orientacyjne i nie zastępuje lekarza ani dietetyka.

## Skąd są dane

- Produkty ze sklepów: [Open Food Facts](https://world.openfoodfacts.org), licencja [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Pliki `produkty.txt` i `i18n/products-en.txt` są na tej samej licencji.
- Podstawowe produkty: [USDA FoodData Central](https://fdc.nal.usda.gov), domena publiczna (CC0).
- Fonty Anton i Barlow: SIL OFL 1.1. Licencje bibliotek leżą w `vendor/`.

---

# Jak to działa w środku

Notatki techniczne do pracy nad aplikacją. Szlif nazywał się wcześniej „Dieta i trening”. Adres strony i nazwa repozytorium zostają bez zmian, żeby zainstalowana aplikacja i zapisane dane działały dalej.

## Zapis danych

Wszystko zapisuje się w pamięci urządzenia od razu po każdej zmianie, w dwóch miejscach naraz (localStorage i IndexedDB). Co i kiedy wychodzi z telefonu, opisuje „Prywatność” wyżej. Usunięcie ikony aplikacji usuwa też dane, dlatego w Ustawieniach, w sekcji Dane, jest „Zrób kopię" (plik JSON) i „Wczytaj kopię". Aplikacja sama przypomina o kopii raz na tydzień.

„Usuń wszystkie dane" (Ustawienia, sekcja Dane) po potwierdzeniu czyści z urządzenia stan w localStorage i IndexedDB, klucz API, zapamiętane promocje i potwierdzenie zastrzeżenia zdrowotnego (wszystkie klucze `fit.*`). Plików aplikacji i bazy produktów nie rusza, bo to nie są dane użytkownika.

W aplikacji na iPhone'a (wersja z Capacitor, w przygotowaniu) dochodzi trzecie miejsce: plik. Zapis robi `platform/store.js` przez wtyczkę Filesystem: najpierw `stan.tmp.json`, potem poprzedni `stan.json` staje się `stan.prev.json`, a nowy plik zajmuje jego miejsce, więc przerwany zapis nie psuje danych. Gdy nowy stan jest ponad dwa razy mniejszy od poprzedniego dużego, stary trafia jeszcze do `stan.duzy.json`. Raz dziennie aplikacja zapisuje kopię `Kopie/dieta-trening-RRRR-MM-DD.json` w Dokumentach (zostaje 14 najnowszych). Przy starcie wygrywa najnowszy poprawny stan z pliku, localStorage i IndexedDB, a pierwszy ekran czeka na plik, więc wyczyszczona przez iOS pamięć przeglądarki nie pokaże pustej aplikacji. Pliki są w folderze Library, który wchodzi do kopii iCloud telefonu; folder bez kopii (`LIBRARY_NO_CLOUD`) to decyzja przed wydaniem. W przeglądarce wszystko działa jak dotąd.

Zastrzeżenie zdrowotne (`ZDR` w `ui/app.js`) pokazuje się raz, przy pierwszym uruchomieniu na danym urządzeniu (potwierdzenie w localStorage `fit.zdr`, poza kopią), i stale w Ustawieniach (O aplikacji, Zdrowie). U nowej osoby jest częścią ekranu powitalnego, a u osoby, która ma już wpisy, pokazuje się samo.

## Ekran powitalny i cel kalorii

Nowa osoba (bez wpisów, treningów i planów, bez `fit.zdr`) widzi przy pierwszym uruchomieniu najpierw powitanie na cały ekran (co daje aplikacja i zastrzeżenie zdrowotne, „Zaczynamy” albo „Pomiń”), a potem po jednym pytaniu na ekran, każde do pominięcia: 1) cel (schudnąć, utrzymać wagę, przybrać na masie albo „Nie liczę kalorii”, które prowadzi od razu do planu), 2) płeć do wzoru na kalorie (z opcją „Średnia z obu”), wiek, wzrost i waga, 3) ruch poza treningiem i liczba treningów w tygodniu, 4) wynik: kalorie dużą liczbą, makro pod spodem i pola do poprawy pod „Zmień liczby”, 5) gotowy plan treningowy albo „Później”. Profil zapisuje się w `S.settings.prof` (`{goal, sex, by, h, act, tr}`, a od 1.18.0 też `k`, `preg`, `at`, `next`; wspólny z działem treningowym), waga w dzisiejszym dniu. „Policz ze wzoru” w Ustawieniach (sekcja Dieta) liczy to samo na jednym arkuszu.

Liczby bez klawiatury (od 1.21.0, przegląd pól z 21 grudnia 2026): wiek, wzrost i waga w liczeniu celu to karty z dużą liczbą, przyciskami − i + i suwakiem (`slc`, `bodyF`; start: 30 lat, wzrost i waga średnie dla wybranej płci, waga z ostatniego ważenia; płeć zmienia start, dopóki liczby nikt nie ruszył: `ob.aD`, `ob.hD`, `ob.wD`). W pamięci zostaje rok urodzenia (`by` = bieżący rok minus wiek). kcal i makro (wynik, „Zmień liczby”, Ustawienia) to wiersze z − i + o 50 kcal i 5 g (`macRows`), waga dziś w Postępie startuje od ostatniej wagi z − i + o 0,1 kg (`wBox`). Przytrzymanie − albo + powtarza krok coraz szybciej (`data-rep`), a stuknięcie w liczbę pozwala ją wpisać i zaznacza starą wartość (każde pole liczbowe). Po dodaniu produktu z arkusza porcji wraca „Dodaj” do tego samego posiłku z polem szukania i komunikatem z cofnięciem.

Kto pominie wyliczenie i nie wpisze własnego celu, nie ma celu kalorii (od 1.17.0 `DEF` ma cele 0): w Diecie koło pokazuje zjedzone kcal, obok białko bez liczby docelowej i przycisk „Ustaw cel”, a Postęp działa bez zmian. Puste pola celu w Ustawieniach też znaczą „bez celu”. Zapisane wcześniej cele, także dawne domyślne 2500 kcal, zostają.

Podgląd ekranu powitalnego dla osoby z danymi: Ustawienia, O aplikacji, „Ekran powitalny”. Przechodzi te same kroki, ale niczego nie zapisuje (`ob.demo`).

Od 1.18.0 (decyzje działu żywieniowego z 20 grudnia 2026):

- Dieta pokazuje kalorie jako pasmo, a nie jedną liczbę: cel ± 5%, co najmniej ± 100 kcal (`bandOf`), dół nie niżej niż podłoga redukcji. W kole: ile brakuje do pasma („kcal do celu”), „W celu” albo ile ponad pasmo. Białko przy celu ze wzoru to widełki 1,6 do 2,0 g na kg (`settings.pr`), przy własnym celu „co najmniej”; tłuszcz i węglowodany małym drukiem. Cel ze wzoru zapisuje `settings.band` i `settings.pr`; własny cel z Ustawień je kasuje.
- Ciąża i karmienie piersią: jedno pytanie w „Policz ze wzoru” (tylko gdy płeć do wzoru to nie „mężczyzna”), `prof.preg` 1 albo 2. Wtedy aplikacja nie proponuje celu kalorii i radzi ustalić go z lekarzem lub położną. W ciąży (1) silnik progresu nie dokłada sam ciężaru (powód `ciaza`), powtórzenia rosną jak zwykle.
- Własny cel w Ustawieniach: poniżej 800 kcal odmowa, poniżej 1200 zapis z ostrzeżeniem, a przy BMI poniżej 18,5 (pełny profil i waga) nie niżej niż zapotrzebowanie zaokrąglone jak w propozycji. Puste pola dalej znaczą „bez celu”.
- Przegląd co 4 tygodnie (`review` w `core/cele.js`, przeniesiony 1:1 z narzędzia działu): tylko dla celu ze wzoru, pierwszy po 7 + 28 dniach od zapisania celu (`prof.at`). Okno 28 dni; tydzień z wodą (odchylenie ponad 0,7 kg) to „sprawdzimy za 4 tygodnie”; bez pełnego dziennika (24 z 28 dni z co najmniej 70% celu, niezależnie od liczby wpisów) tylko trend wagi. Z pełnym dziennikiem karta w Postępie proponuje nowy cel (zmiana najwyżej o 200 kcal na raz): „Przyjmij” zapisuje mnożnik `prof.k` i nowy cel, „Poczekaj 4 tygodnie” (albo „OK”) ustawia `prof.next`.

Wzór jest w `core/cele.js` i pochodzi od działu żywieniowego (wersja 2 z 20 grudnia 2026): Mifflin-St Jeor (płeć zmienia tylko stałą: +5, −161, średnia −78) razy ruch poza treningiem (1,50 do 1,95) plus 0,02 za każdy trening w tygodniu (najwyżej 6). Redukcja to 0,5% masy na tydzień (0,25% przy BMI poniżej 20 i od 65 lat), masa 0,25%, deficyt najwyżej 25%, nadwyżka 15%, a cel redukcji nigdy poniżej max(BMR, 1200 kcal). Białko 1,6 do 2,0 g na kg masy odniesienia (nie więcej niż przy BMI 25), w polu środek widełek; tłuszcz 30% kalorii, węglowodany reszta. Poniżej 18 lat (rok urodzenia daje wiek z dokładnością do roku, więc liczy się ostrożniej) aplikacja nie proponuje celu, a przy BMI poniżej 18,5 zamienia redukcję na utrzymanie. `tests/cele.js` porównuje wyniki z 16 osobami przykładowymi działu. Przy celu poniżej 1200 kcal aplikacja zapisuje go, ale radzi ustalić dietę z lekarzem albo dietetykiem; poniżej 800 kcal go nie zapisuje.

## Co jest w środku

| Plik | Do czego służy |
| --- | --- |
| `index.html` | Wygląd (CSS ze zmiennymi kolorów) i szkielet strony, który ładuje `ui/app.js` jako moduł |
| `core/` | Rdzeń bez ekranu, do użycia też w testach Node: `util.js` (liczby, daty, teksty), `state.js` (stan `S`, `DEF`, dni, sumy), `foods.js` (baza `BASE`, grupy podmiany, przygotowanie `PREP`, ulubione, `DBV`, Open Food Facts, promocje), `trening.js` (`EXLIB`, `PACKS`, silnik progresu, rozgrzewka, krążki, cardio), `ai.js` (schemat i polecenie makro ze zdjęcia), `cele.js` (cel kalorii i makro ze wzoru), `paragon.js` (paragon, „Kupione ostatnio”), `zdanie.js` (cały posiłek jednym zdaniem), `plan-zdanie.js` (plan treningowy ze zdania albo notatek), `lodowka.js` (posiłek z kupionych rzeczy), `zakupy.js` (lista zakupów), `cwiczenia.js` (stałe numery ćwiczeń), `podaj.js` i `qr.js` (plan albo posiłek w kodzie QR), `stol.js` (święta i imprezy bez liczenia), `dania.js` i `podstawowe.js` (dania domowe i produkty z USDA, składane przez `tools/`), `jezyk.js` (język wersji) |
| `platform/` | `store.js`: zapis w telefonie (localStorage, IndexedDB, a w aplikacji Capacitor także plik `stan.json` i kopie dzienne); `paragon-zdjecie.js` i `paragon-watek.js`: czytanie zdjęcia paragonu w telefonie |
| `ui/` | `app.js`: widoki, arkusze, akcje (`A`), Ustawienia w sekcjach (`SET`), ekran powitalny, ikony, zastrzeżenie, dane wydawcy (`INFO`), start aplikacji (`VER`); `pas.js`: liczba przesuwana palcem w bok (gramy, waga, minuty); `przesun.js`: produkt na liście dnia przesuwany jak mail (w lewo usuń, w prawo podwój) |
| `core/kesy.js`, `ui/kesy.js`, `ui/kesy-rys.js` | „Zjedz palcem”: który rysunek pasuje do produktu i ile waży jego część (`core/kesy.js`), gest, kęsy, dźwięk i słowa (`ui/kesy.js`), same rysunki (`ui/kesy-rys.js`). Test: `tests/kesy.js` |
| `core/nowosci.js` | Lista „Co nowego”: co doszło w której wersji i gdzie to jest |
| `core/typowe.js`, `ui/karta.js` | Propozycje pustego posiłku: które zestawy i w jakiej kolejności, oraz dwie karty i wiersz poprawek |
| `core/etykieta.js` | Własny produkt ze zdjęcia etykiety: z kawałków tekstu odczytanych przez `platform/paragon-zdjecie.js` wybiera kcal, białko, tłuszcz i węglowodany na 100 g oraz porcję z opakowania. Decyduje najniższa kara: wiersz, kolumna, nagłówek „100 g”, kolejność wierszy i rachunek kalorii z makro. Niepewne liczby są zaznaczone na ekranie. Test: `tests/etykieta.js` |
| `core/sedzia.js`, `platform/poza.js`, `ui/sedzia.js`, `ui/sedzia-wyglad.js` | Sędzia, próbna wersja: liczenie powtórzeń z punktów ciała (`core/`), model, który te punkty podaje (`platform/`, pliki w `vendor/poza/`), i ekran z aparatem (`ui/`) |
| `core/plyty.js`, `ui/albumy.js`, `ui/okladki.js`, `ui/tasma.js` | Treningi jako płyty: tytuły i numery z historii (`plyty.js`), kafle w Historii i okładka z „Graj” (`albumy.js`), rysowanie okładek (`okladki.js`, wczytywane przy pierwszej okładce) i utwór cięty z bitu według serii i powtórzeń (`tasma.js` z `bit11.mp3`, dopiero po „Graj”). Test: `tests/plyty.js` |
| `polityka.html` | Polityka prywatności (szkic z polami do uzupełnienia), pokazywana w Ustawieniach, w sekcji O aplikacji; ten sam adres posłuży dla App Store |
| `sw.js` | Działanie bez internetu i automatyczne aktualizacje |
| `manifest.webmanifest`, `icons/` | Nazwa, ikona i tryb pełnoekranowy po instalacji |
| `vendor/` | Czytnik kodów kreskowych dla iPhone'a i oficjalne SDK Anthropic do makro ze zdjęcia, z tekstami ich licencji, oraz modele do paragonów (`vendor/paragon/`). Od 1.18.2 czytnik nie ma zapasowej kopii z CDN (jsDelivr): gdy się nie wczyta, skaner prosi o wpisanie cyfr spod kodu |
| `fonts/` | Fonty Anton, Barlow i Barlow Condensed (woff2, alfabet łaciński z polskimi znakami) z licencją SIL OFL 1.1 |
| `produkty.txt` | Duża baza produktów: ok. 38 tys. produktów sprzedawanych w Polsce, z polskim kodem kreskowym albo z polską nazwą, z wartościami na 100 g |
| `promocje.json` | Wybrane promocje spożywcze z gazetek Lidla i Biedronki, aktualizowane dwa razy w tygodniu |
| `en/`, `i18n/` | Wersja angielska: `en/` składa `node tools/en.js`, tłumaczenia i angielska baza produktów są w `i18n/` |
| `docs/` | Zrzuty ekranu do tego README |
| `tools/` | Skrypty, którymi powstaje `produkty.txt` i `vendor/anthropic-sdk.js`, podgląd dopasowań przygotowania (`prep_check.js`) i grup podmiany (`grp_check.js`) oraz zmiana i sprawdzenie wersji modułów (`wersja.js`) |
| `tests/` | Automatyczne testy: cała aplikacja w przeglądarce (`walkthrough.js`), posiłek jak ostatnio i podmiana składnika (`szablony.js`), sztuki tego samego produktu (`sztuki.js`), Ustawienia i zastrzeżenia (`ustawienia.js`), zapis do pliku w aplikacji na iPhone'a (`zapis.js`), ekran powitalny i cel ze wzoru (`powitanie.js`, `cele.js`) oraz silnik progresu (`progres.js`) |

Moduły importują się nawzajem z tym samym `?v=WERSJA` w adresie, więc telefon nigdy nie złoży aplikacji z nowych i starych plików, a `sw.js` trzyma w pamięci tylko bieżącą wersję. Rdzeń nie dotyka strony (bez `document`), dlatego testy silnika i narzędzia w `tools/` ładują go wprost w Node. W `ui/app.js` są widoki (`vDieta`, `vTrening`, `vWorkout`, `vPostep`), dodawanie jedzenia, makro ze zdjęcia lub opisu (`aiAsk`), baza online, skaner, edytor planu i akcje (`A`).

## Pulpit Diety i limit rzeczy na ekranie

Każdy ekran ma trzy strefy: u góry stan dnia, w środku to, co już wpisane, a na dole, pod kciukiem, czarny pulpit z jedną rzeczą do zrobienia (`dietaP` w `ui/app.js`, w Treningu `ui/trening.js`). Pod nią są zakładki: waga i cztery posiłki. Pulpit sam wybiera pierwszą: najbliższy pusty posiłek, a przed 11 wagę, jeśli ktoś ważył się co najmniej trzy razy w ostatnich siedmiu dniach. Przy posiłku stoją dwie propozycje z `ui/karta.js` i „+” z nazwą posiłku.

Wszystko inne (pytanie o święta, zaczęte zakupy, kopia, przegląd celu, nowa lista zakupów) czeka w jednej kolejce `dodatek`. Na pulpicie jest z niej najwyżej jedna zakładka, reszta pojawia się, gdy ta zniknie.

Ekran zagracał się dlatego, że każda nowa funkcja dostawała na nim stałe miejsce. Dlatego nowa rzecz na dziś staje w kolejce, a nie jako kolejna karta, a `tests/budzet.js` ma dla każdego ekranu limit przycisków i słów. Gdy test nie przechodzi, najpierw coś z tego ekranu zdjąć; limit podnosić tylko z powodem wpisanym obok.

Trening, basen i zaległy plan są tylko w Treningu. Układ sprawdza `tests/pulpit.js`.

## Posiłek jak ostatnio

Pusty posiłek pokazuje nad „Dodaj” wiersz „Jak wczoraj” (albo „jak w poniedziałek”, „jak 12 gru”) z ostatnim składem tego posiłku i jego kaloriami. Jedno stuknięcie dodaje wszystkie produkty z tymi samymi gramami, a „Cofnij” w komunikacie zdejmuje je razem. Drugi wiersz pojawia się, gdy w ostatnich 14 dniach inny skład był co najmniej dwa razy (pokazuje najczęstszy). Pusty dzień ma na górze „Cały dzień jak wczoraj” z sumą kalorii. Wiersze liczy `tpls(meal)`: dni przed oglądanym, najnowsze pierwsze, skład porównywany po nazwach bez polskich znaków.

Podmiana składnika: arkusz porcji pozycji z dziennika pokazuje „Zamień na, te same N g”, czyli do sześciu produktów z tej samej grupy (orzechy, owoce, nabiał, pieczywo, kasze, mięso i inne): najpierw to, co zwykle trafia do tego posiłku, potem ulubione i `BASE`. Stuknięcie podmienia nazwę i makro, a gramy i miejsce na liście zostają, „Cofnij” przywraca poprzedni produkt. „Szukaj innego” otwiera wyszukiwarkę, a wybrany tam produkt też zastępuje pozycję z tymi samymi gramami. Grupy są w `GRP` (wzorce na nazwie bez polskich znaków, wygrywa słowo stojące w nazwie najwcześniej), `MIX` łapie gotowe dania, nawet gdy nazwa zaczyna się od mięsa (kurczak z ryżem), a `stt` pilnuje stanu: suchy ryż zamienia się tylko na suche kasze i makaron, ugotowane na ugotowane, wędzone, z puszki i kiszone na takie same, a surowe mięso na surowe albo nieopisane. Po zmianie wzorców `node tools/grp_check.js` wypisuje grupę i stan każdego produktu z `BASE`.

## Sztuki

Ten sam produkt dodany do posiłku kilka razy (te same gramy) stoi w liście jako jeden wiersz: „2 × 350 g”, makro i kalorie razem. Przy 2–4 sztukach pod wierszem widać brzegi kolejnych kart jak w stosie, od 5 sztuk dochodzi znaczek z liczbą (×7). Arkusz porcji takiego wiersza ma „Sztuki − +”: dokłada albo zdejmuje sztuki, a gramy (wtedy „Gramy na sztukę”), „Usuń” i „Zamień na” działają na wszystkie sztuki z wiersza. W danych zostają osobne pozycje, więc sumy, kopie, „Jak wczoraj” i eksport działają jak wcześniej; grupowanie robi tylko widok (`grpd`, `rowItem`, `grpOf` po posiłku, nazwie, gramach i kaloriach). „Jak wczoraj” pisze wtedy „3× Jajko”.

## Zjedz palcem

Arkusz porcji pojedynczego produktu pokazuje go na rysunku, a porcję się zjada: stuknięcie zjada kawałek, pociągnięcie kilka naraz albo tyle, dokąd dojedzie palec, a ruch z powrotem oddaje. Co zniknęło, to jest zjedzone, więc gramy i kalorie liczą się same. Na start jedzenie stoi całe, a zwykła porcja jest już wpisana i zaznaczona przerywaną linią, dlatego „Dodaj” to dalej jedno stuknięcie. Pole z gramami działa jak zawsze: po wpisaniu liczby rysunek ją dogania. Kilka takich samych sztuk w jednym wierszu ma arkusz ze sztukami i miarami, jak wyżej.

- `kes(f)` w `core/kesy.js` wybiera rysunek ze słów w nazwie (wygrywa słowo stojące najwcześniej, a gdy żadne nie pasuje, decyduje skład: płynne do szklanki, reszta na talerz) i mówi, ile gramów waży część. Wagi części biorą się z miar domowych (`core/miary.js`) albo z opakowania. `ileTo` zamienia gramy na słowa („2 z 8 kawałków”, „½ szklanki”).
- Rysunek w `ui/kesy-rys.js` to części z miejscem, kierunkiem i liczbą kęsów. Zjedzone wycina `clipPath`, a pod spodem czekają resztki: ości, skórka, papierek. Nowy rysunek: wpis w `RYS` i wzorzec w `core/kesy.js`.
- Tryby: `kat` (koło z kawałkami), `os` (jedna rzecz zjadana wzdłuż albo z góry na dół), `pole` (osobne sztuki), `gesty` (kupka drobnych rzeczy, palec zbiera garść).
- Dźwięk powstaje z szumu w telefonie, bez plików, a wyłącza go głośnik w rogu. Drgnięcie na iPhonie daje ten sam systemowy przełącznik co przy liczbach (`ui/pas.js`).
- Klawiatura i czytnik ekranu: strzałki zjadają i oddają po kęsie, a `aria-valuetext` mówi gramy i słowa. Przy ograniczonym ruchu nie ma okruszków ani drżenia.

## Paragon i „Kupione ostatnio”

„Skanuj kod, paragon, etykietę” w Dodaj ma trzy zakładki i pamięta, czy ostatnio był kod, czy paragon (`fit.skan`). Paragon to zdjęcie albo wklejony tekst, np. skopiowany ze zdjęcia w iPhonie; nazwy i ceny mogą przyjść w osobnych blokach. Aplikacja wyciąga z niego nazwy, rozwija skróty z kas i dopasowuje do produktów z telefonu (`core/paragon.js`; całe nazwy z kas, których skróty nie wystarczają, są w `core/paragon-nazwy.js`), a ekran „Sprawdź zakupy” dzieli je na „Do sprawdzenia”, „Rozpoznane” i „Pominięte” (chemia, kosmetyki). Stuknięcie w wiersz pokazuje do trzech propozycji, „Szukaj” (zwykłe okno Dodaj, `parItem`) i „Pomiń”. Zamknięte sprawdzanie zostaje do powrotu, dopóki aplikacja jest otwarta.

Zdjęcie czyta `platform/paragon-zdjecie.js` w całości w telefonie: modele PaddleOCR przez onnxruntime-web w osobnym wątku (`platform/paragon-watek.js`), najpierw linie tekstu, potem litery w każdej linii. Pliki z `vendor/paragon/` (ok. 25 MB) pobierają się przy pierwszym zdjęciu i zostają w pamięci service workera. Wątek ma limit pamięci 1 GB i przy odmowie próbuje mniej, bo Safari na iPhonie potrafi odmówić domyślnym 4 GB; po minucie bez zdjęć się wyłącza. `fit.ocr` zostaje w localStorage, gdy aplikacja padnie w trakcie czytania, i następnym razem podpowiada wklejenie tekstu.

Zatwierdzone rzeczy trafiają na górę Dodaj jako „Kupione ostatnio”, z plusem i porcją z ostatniego razu. Nie ma ilości ani „ile zostało” (decyzja z 21 grudnia 2026): rzecz znika sama po terminie zależnym od grupy (`termin`: pieczywo, mięso i ryby 4 dni, warzywa i owoce 7, nabiał 10, suche i mrożone 60) albo przez „Usuń z kupionych” w oknie porcji. Zapis: `S.bought` (produkt, dzień zakupu `d`, do kiedy `x`, `off` po usunięciu) i `S.par` (poprawki z ekranu sprawdzenia: następnym razem ta sama nazwa jest od razu rozpoznana, także z jedną pomyłką czytnika). Tekst paragonu, ceny i sklep nie są zapisywane.

Pusty posiłek ma dwie propozycje obok siebie (`ui/karta.js`), jedno stuknięcie wpisuje całość. Więcej ich nie ma: każda następna kosztuje więcej czasu, niż oszczędza. Kolejność liczy `core/typowe.js`: pięć prostych sposobów (jak ostatnio, często ostatnio, ten sam dzień tygodnia, robocze albo weekend, co szło po poprzednim posiłku) ma wagę według tego, jak trafiałyby w ostatnich 14 posiłkach, a druga propozycja różni się od pierwszej więcej niż jedną rzeczą albo jest „Z lodówki”. Zaraz po stuknięciu pod posiłkiem stoi wiersz poprawek: gotowe zmiany z historii („Migdały → Orzechy włoskie”) i składniki; stuknięty składnik pokazuje w tym samym miejscu, co zamiast niego. Wiersz znika po poprawce i po każdym innym wpisie. Sprawdza to `tests/szablony.js` i `tests/poprawki.js`.

„700 kcal” wpisane w szukanie daje wpis bez gramów, z makro w proporcjach zwykłego posiłku (`srednio`), a na liście palec zmienia jego kalorie. Test: `tests/samo-kcal.js`.

„Z lodówki” (`core/lodowka.js`) układa z kupionych rzeczy najbliższy posiłek dnia: druga z dwóch propozycji, jedno stuknięcie wpisuje całość, gramy poprawia się potem palcem na liście. Są najwyżej dwie propozycje, a gdy posiłek ma „Jak wczoraj”, jedna. Każda rzecz ma rolę i porcję najmniejszą, zwykłą i największą (`POR`; własna porcja z ostatniego razu wygrywa), zestawy są w `WZORY`, a gramy dobiera `dobierz` tak, żeby zbliżyć dzień do pasma kalorii i widełek białka, nigdy nie wychodząc ponad pasmo. Bez celu kalorii są same zwykłe porcje i nie ma propozycji przekąski. Zakupy z paragonu nie mają ilości, więc świeże mięso, ryba i gotowe danie przestają być proponowane po dwóch wpisach od zakupu. Rzeczy z listy zakupów mają ilość (`q`, w gramach, tylko do liczenia), więc znikają, gdy się skończą. W ciąży odpadają rzeczy, których się wtedy unika (`CIAZA`).

Lista zakupów (`core/zakupy.js`, `S.lista`) powstaje jednym stuknięciem z 28 dni dziennika (od 4 dni wpisów, nowsze ważą więcej). Ugotowane rzeczy zamienia na surowe (`SUROWE`), a gramy na kubki, sztuki i opakowania (`OPAK`). Odhaczone w sklepie od razu jest w „Kupione ostatnio”, więc paragon nie jest potrzebny; odznaczenie oddaje poprzedni zakup. Rzeczy z szafki trafiają do „Sprawdź w domu”, słodycze do „Zachcianki”. Najwyżej dwie propozycje: białko do celu (nabiał albo tofu, tylko gdy ktoś je jada) i zamiana mięsa na podobne w promocji.

Stół (`core/stol.js`) to święta i imprezy bez liczenia. W święto (`STALE`, `wielkanoc()`) na Diecie stoi cichy wiersz, a koło nie pokazuje „ponad cel”. Następnego dnia (do trzech dni) Szlif pyta, co było na talerzu, i otwiera stół: stuknięcie w talerz to zwykła porcja, następne to dokładka, liczbę zmienia palec w bok. Potrawa jest zwykłym wpisem w posiłku tego dnia, więc stół czyta się z dziennika; `days[k].stol` mówi tylko, jaki to stół, a `S.settings.stol` pamięta „Pomiń”. Wesele, urodziny, grill i impreza otwierają się po wpisaniu tego słowa w szukaniu (`SLOWA`). Porcje i potrawy są w `P`, stoły w `STOLY`. Skok wagi o co najmniej 0,7 kg w najwyżej tydzień dostaje kartę z przeliczeniem na pierogi (`prawda()`), nigdy w ciąży.

## Własny produkt ze zdjęcia etykiety

Zdjęcie tabeli wartości odżywczych można zrobić z trzech miejsc: „Własny produkt”, zakładka „Etykieta” w „Skanuj” i ekran nieznanego kodu (wtedy produkt zapisuje się z kodem i następny skan go znajduje). Czyta je ten sam czytnik co paragon, ale `kawalki()` oddaje kawałki tekstu z położeniem, a gdy wynik jest niepewny, czyta drugi raz sam wycinek z tabelą. Liczby na 100 g wybiera `core/etykieta.js`. Na ekranie są obok wycinka ze zdjęcia, w kolejności z etykiety; te, których czytnik nie jest pewny, mają znaczek „sprawdź”. Porcja jest z opakowania, a gdy jej tam nie ma, z nazwy (`regula` w `core/miary.js`).

Etykiety z USA („Nutrition Facts”) podają wartości na porcję, więc na razie nie są czytane: lepiej nic niż liczby kilka razy za małe.

## Podaj: plan albo posiłek z telefonu na telefon

Jedna osoba pokazuje kod QR na ekranie, druga celuje w niego w „+ Dodaj”, „Skanuj”, „Kod” i od razu ma cały plan (bez ciężarów) albo ten sam posiłek, w którym ustawia swoją porcję. Kto nie ma Szlifu, skanuje zwykłym aparatem albo dostaje link. Nie ma konta ani serwera, a kod działa bez internetu.

- Podaje się tam, gdzie rzecz jest: plan w edytorze planu („⋯” obok „Start”, „Podaj plan”), posiłek w „Skanuj”, „Kod”. Na głównych ekranach nic nie doszło.
- Rzecz jest ściśnięta w adresie po znaku `#` (`#P=` w kodzie, `#p=` w linku), a tej części przeglądarka nigdzie nie wysyła. Pakuje i czyta ją `core/podaj.js`, kod rysuje `core/qr.js`, a czyta ten sam czytnik co kody kreskowe.
- Wszystko, co przychodzi, jest obce: `rozbierz` przepisuje tylko znane pola, przycina teksty, odrzuca liczby spoza granic i kody większe niż 60 KB po rozpakowaniu.
- Znane ćwiczenia idą jako numer z `core/cwiczenia.js`. To stały numer ćwiczenia w całym Szlifie i jest w kodach u ludzi, dlatego do listy wolno tylko dopisywać na końcu. Test pilnuje, że pierwsze 99 się nie zmieniło i że lista ma wszystkie ćwiczenia z podpowiedzi, gotowych planów i zamian.
- Nowy rodzaj rzeczy: wpis w `kr` i `dz` w `core/podaj.js`. Gdy zmienia się kształt starych, trzeba podnieść `FMT`: starsza aplikacja poprosi wtedy o aktualizację.
- Na iPhonie Safari i ikona mają osobną pamięć. Otwarty w Safari link zostaje w adresie, a manifest znika ze strony, żeby ikona dodana do ekranu początkowego zapamiętała adres razem z planem (na prawdziwym telefonie jeszcze niesprawdzone). Kto ma już ikonę, kopiuje link przyciskiem i wkleja go w „Skanuj”.

## Baza produktów

Bez wpisanej nazwy lista pokazuje ostatnio jedzone rzeczy: najpierw to, co zwykle trafia do wybranego posiłku, z porcją z ostatniego razu. Plus przy pozycji dodaje ją od razu, bez otwierania porcji, a lista zostaje otwarta na kolejne produkty.

Ulubione: gwiazdka w górnym pasku porcji (także przy zmianie porcji z dziennika) dodaje produkt do ulubionych. Ulubione stoją na górze listy w Dodaj, z plusem do szybkiego dodania i porcją z ostatniego razu (albo tą z chwili dodania gwiazdki), a w wyszukiwaniu są pierwsze. Leżą w `S.favs` pod kluczem z nazwy produktu, razem z makro na 100 g, więc działają bez internetu i trafiają do kopii. Odznaczenie zostawia wpis z `off: 1`, żeby wczytanie starszej kopii nie przywróciło gwiazdki.

Przygotowanie: przy produktach, które trzeba upiec, ugotować, usmażyć albo podgrzać, arkusz porcji pokazuje typowy czas i temperaturę (piekarnik, airfryer, patelnia, gotowanie, mikrofala), przy mięsie i rybach także temperaturę w środku, a lista posiłków krótki dopisek z zegarem pod produktem. Wartości są w tabeli `PREP` w `core/foods.js`: wyrażenia regularne na nazwie bez polskich znaków, wygrywa pierwsze trafienie. `NOPREP` wyklucza rzeczy gotowe do jedzenia (wędliny, wędzone i konserwowe ryby, nabiał, przekąski, sosy), a `COOKED` produkty sklepowe z marką w nawiasie, które są już pieczone, gotowane albo grillowane. Open Food Facts nie ma instrukcji z opakowań, więc to wartości typowe i aplikacja tak je podpisuje. „Wpisz z opakowania” zapisuje własny sposób w `settings.prep` pod kluczem z nazwy produktu (`{m, s, d, x}`: sposób, stopnie albo moc, czas, uwagi) i on ma pierwszeństwo. Po zmianie tabeli `node tools/prep_check.js base` pokazuje dopasowania w `BASE`, a `node tools/prep_check.js off wzorzec` w `produkty.txt`.

Szukanie przeszukuje po kolei: własne produkty i ostatnio jedzone rzeczy, wbudowaną listę ok. 220 typowych produktów i dań (`BASE`) razem z ok. 1150 podstawowymi produktami z tabel USDA (`core/podstawowe.js`), a potem plik `produkty.txt`.

Polskie dania domowe (ok. 150: zupy, obiady, pierogi i kluski, sałatki i surówki, śniadania, wypieki, napoje) są liczone z przepisów w `tools/dania.txt` (składniki w gramach z `BASE` i tabel USDA, uzysk po gotowaniu) przez `node tools/dania.js > core/dania.js`; dochodzą do `BASE` przed produktami z USDA.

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

Na początku `produkty.txt` są produkty z piekarni i sieci z gotowym jedzeniem (np. „Pizza salami (Lubaszka)”), bez kodu kreskowego. Nie pochodzą z Open Food Facts: wartości i wagi są przepisane ze stron tych firm do `tools/miejsca.txt` (z adresem i datą odczytu). Po każdym odświeżeniu pliku, na samym końcu, trzeba je dołożyć: `python3 tools/miejsca.py produkty.txt --zapisz`. Skrypt sprawdza też, czy kalorie zgadzają się z makro.

Po podmianie pliku trzeba zmienić `DBV` w `core/foods.js`, żeby telefony pobrały nową wersję.

Produkty spoza tej bazy można znaleźć online w Open Food Facts. Odczyt po kodzie kreskowym jest otwarty i sprawdzony na żywej bazie. Wyszukiwanie po nazwie działa na opublikowanej stronie, ale serwer potrafi odmówić go anonimowym klientom z niektórych sieci i wtedy aplikacja mówi o tym wprost. Każdy produkt dodany z bazy online zostaje w telefonie.

## Makro ze zdjęcia lub opisu

W Dodaj jest „Zdjęcie lub opis”: zdjęcie talerza (zmniejszone w telefonie do 1280 px) i/lub opis idą do Claude, który zwraca składniki z gramami i makro w ustalonym schemacie JSON (`output_config.format`). Przed dodaniem można poprawić gramy albo usunąć pozycję, a pod wynikiem widać koszt zapytania.

- Działa na kluczu API użytkownika z [Claude Console](https://platform.claude.com/keys/api-keys), z doładowanymi kredytami. Klucz i wybrany model leżą tylko w `localStorage` pod `fit.ai`, poza obiektem `S`, więc nie trafiają do kopii.
- Wywołanie idzie przez oficjalne SDK `@anthropic-ai/sdk` (wersja w `SDKV`), złożone w jeden moduł `vendor/anthropic-sdk.js` przez `tools/build-sdk.sh` i wczytywane dopiero przy pierwszym użyciu. Nowa wersja SDK: `tools/build-sdk.sh 1.x.y`, potem podbij `SDKV`.
- Przycisk „Zdjęcie lub opis” jest w Dodaj tylko wtedy, gdy w telefonie jest klucz. Klucz wpisuje się w Ustawieniach: O aplikacji › Dla zaawansowanych › Makro ze zdjęcia.
- Domyślny model to Claude Opus 5.5 z `effort: 'medium'`; w Ustawieniach można wybrać Sonnet 5.5 albo Haiku 5.5 (taniej). Włączony jest serwerowy fallback (`fallbacks: 'default'`, beta `server-side-fallback-2026-07-01`): gdy model odmówi, serwer sam ponawia zapytanie na modelu zapasowym.
- Błędy (zły klucz, brak środków, limit zapytań, brak sieci) rozpoznawane są po typach błędów SDK i pokazywane po polsku.

## Promocje

`promocje.json` zawiera ręcznie przepisane promocje z gazetek (sklep, cena, daty, warunki typu Lidl Plus albo Moja Biedronka), a przy każdej pozycji fragmenty nazw do dopasowania (`k`, wykluczenia w `x`) i typowe makro na 100 g (`m`), z których liczy się cena 100 g białka. Aplikacja pokazuje na ekranie Dieta promocje na ulubione produkty (na górze, z gwiazdką i dopiskiem „pasuje do ulubionych”) i na rzeczy z Twojego dziennika z ostatnich 30 dni, a gdy takich nie ma, najtańsze źródła białka. Dopasowanie liczy się w telefonie i patrzy na nazwę produktu bez marki w nawiasie (masło Mlekovita nie łapie promocji na mleko). Przeterminowane pozycje znikają same.

Od 1.16.0 promocje są u nowych osób wyłączone (`DEF.promo` 0) i włącza się je w Ustawieniach, w sekcji Dieta. Zapis sprzed 1.16.0 nie ma tego ustawienia, więc `adopt` (i wczytanie kopii) zostawia wtedy promocje włączone, jak były.

## Trening

Zakładka poza trwającym treningiem jest w `ui/trening.js` (od 1.30.0), a zmienianie planu w `ui/klocki.js`. Na górze czarny plakat z jednym treningiem: `domyslny` wybiera plan z dzisiejszym dniem, potem dzisiejszy basen, w wolny dzień zaległy, a na końcu najbliższy (plany bez dni idą po kolei). Od 1.36.0 obowiązuje zasada kciuka: na górze to, na co się patrzy, na dole to, czego się używa. Pulpit (`.dk`, `position:sticky` nad nawigacją) ma „Start” albo minuty i zapis basenu, a pod nim pasek dni (`trSel`) z „+”; przy Progresie i Historii odjeżdża razem z plakatem. Dzień zmienia też przesunięcie plakatu w bok (`bokInit`). W trakcie treningu na ekranie dotykowym bieżąca seria (`.set.nx`) stoi nad nawigacją: koła, duży ptaszek i po ostatniej serii „Zakończ trening”, a na liście zostaje jej ślad (`.setp`). Na czas pisania z klawiatury seria wraca na listę (`.pis`). Test: `tests/kciuk.js`. Sztanga (`sztanga`) ma krążki na pierwsze ćwiczenie ze sztangą olimpijską, a liczby przy ćwiczeniach to te same cele (`nextT`), które Start wpisze w serie. Progres zaczyna się od głównych bojów w stałej kolejności (`BOJE`), reszta jest we „Wszystkie ćwiczenia”. Historia to zwykła lista; okładki płyt są pod „Wszystkie treningi” → „Okładki”, w szczegółach treningu i w podsumowaniu. Sprawdza to `tests/ekran-trening.js`.

Gotowe plany siedzą w tablicy `PACKS` w `core/trening.js`: każde ćwiczenie to nazwa, liczba serii i zakres powtórzeń, a trening może mieć stały dzień tygodnia. `PACKO` to ich kolejność na ekranie, od najprostszego: trzy pierwsze widać na pustej zakładce Trening. Pierwszy plan zaczyna się w dniu, w którym ktoś go doda (`packD` przesuwa dni i zostawia przerwy), a każdy następny trzyma dni z tablicy.

„Nowy plan” zaczyna się od jednego pola: zdanie z mikrofonu klawiatury („push: ława 4x6, OHP 3x8”) albo wklejone notatki, także kilka dni naraz. Czyta je `planZ` w `core/plan-zdanie.js`, w telefonie i bez sieci, a gotowe dni stoją pod polem od razu, z nazwą, dniem tygodnia, seriami i powtórzeniami do poprawienia bez klawiatury. Potoczna nazwa („ława”, „rdl”, „bench press”) zamienia się w ćwiczenie z listy; gdy pasuje kilka, aplikacja prosi o sprawdzenie i podaje inne pod palec (`sure`, `alt`), a nieznana zostaje taka, jak ją wpisano. Czego nie ma w tekście, nie jest zgadywane po cichu: bez liczb wchodzi 3 × 8–12 z dopiskiem, a wiersze, które nie są ćwiczeniami, są wypisane jako pominięte. Zapis dodaje nowe plany (zajęta nazwa dostaje numer) i ma „Cofnij”. „Ułóż ręcznie” otwiera listę ćwiczeń po partiach: każde stuknięcie dokłada jedno, a nazwa planu bierze się z wybranych partii (`plNazwa`).

Plan zmienia się tam, gdzie go widać, na plakacie w zakładce Trening (`ui/klocki.js`, od 1.33.0). Ćwiczenie to klocek: stuknięcie rozwija go w miejscu, serie, ciężar i zakres powtórzeń zmienia palec w bok albo stuknięcie w − i + na końcach liczby, zamiana i usunięcie mają „Cofnij”. Uchwyt po lewej przesuwa klocek w planie, a upuszczony na innym planie w pasku przenosi go tam; na klawiaturze robią to strzałki. Każda zmiana zapisuje się od razu, ⋯ to już tylko nazwa, dzień i usunięcie planu. Format planów jest ten sam co wcześniej (`reps` to tekst). Ciężar ustawiony palcem (`kg`, data w `kd`) zastępuje wyliczony cel do następnego treningu z tym ćwiczeniem. Pod Progresem stoi najwyżej pięć ćwiczeń (`PGN`), wybieranych ptaszkiem we „Wszystkie ćwiczenia” (`settings.pgs`); bez wyboru są to główne boje.

Plan zrobiony w bieżącym tygodniu ma w pasku ptaszek, a plan, którego dzień w tym tygodniu już minął bez żadnego treningu siłowego (i nie zrobiono go w inny dzień), przerywaną ramkę i „Do nadrobienia” na plakacie (`missed`). Plan dodany z gotowych albo nowy z listy dostaje datę dodania (`c`) i zaległości liczy dopiero od następnego tygodnia, więc świeży plan niczego nie wypomina; plany bez tej daty (sprzed 1.16.0, z kopii) działają jak wcześniej. W wolny dzień (bez planu, bez treningu i poza dniem basenu) Dieta podpowiada najświeższy z nich: „Do nadrobienia: Pull, z wtorku” ze Startem. Po zakończeniu treningu pojawia się podsumowanie: czas, serie, objętość, nowe rekordy, liczba treningów w tym tygodniu i następny trening z planu; „Cofnij zakończenie” wraca do treningu. Przerwa po serii trwa 150 s w ciężkich ćwiczeniach wielostawowych (te same, które łapie `MAIN`) i 90 s w pozostałych; oba czasy zmienia się w Ustawieniach, w sekcji Trening. W czasie przerwy ekran nie gaśnie (Screen Wake Lock, w aplikacji z ekranu początkowego od iOS 18.4), a nad paskiem przerwy widać, ile jej zostało. W Ustawieniach („Ekran w czasie treningu”, `settings.awake`: 1 w przerwie, 2 przez cały trening, 0 jak zwykle) ekran może też nie gasnąć przez cały trening albo gasnąć normalnie. Odliczania na zablokowanym ekranie strona nie pokaże, bo iPhone daje Live Activities tylko aplikacjom natywnym, a powiadomienie o końcu przerwy przy zablokowanym telefonie wymagałoby serwera wysyłającego Web Push. Po końcu przerwy pasek robi się czarny (w ciemnym trybie biały), mignie i przez 3 minuty liczy czas ponad przerwę („+0:45”).

W trakcie treningu:

- Następna seria do zrobienia jest wyróżniona.
- Kilogramy i powtórzenia ustawia się bez klawiatury. Na ekranie dotykowym dwie liczby bieżącej serii są kołami (`.wh`, od 1.22.3): palec w górę dokłada, w dół odejmuje po kroku ćwiczenia. Bieżąca to pierwsza niezrobiona seria albo wybrana stuknięciem w liczbę lub numer (`selS`, `curS`, `moveS`), a po odhaczeniu następna; zawsze stoi nad licznikiem przerwy (`nxShow`). Pole wygląda jak koło: mniejsza wartość nad liczbą, większa pod nią (`whNb`), po bokach podziałka, która jedzie z palcem, a przed pierwszym użyciem jest pod serią jedno zdanie podpowiedzi (`fit.kolo`). Okienko z kręcącymi się liczbami stoi przez cały gest w jednym miejscu, nad wierszem i zaraz obok pola, od strony drugiej liczby, więc palec go nie zasłania (`whOpen`, `whDraw`; w 1.22.3 jechało za palcem i przeskakiwało). Dwa pierwsze kroki są co 24 px, dalej coraz gęściej (15, potem 9 px), a cofnięcie znów co 24 px, bez względu na szybkość ruchu (`whPx`). W trakcie gestu strona się nie rusza: tekst rozgrzewki i zapis czekają na oderwanie palca, a otwarta klawiatura chowa się na końcu. Krótkie stuknięcie otwiera klawiaturę, przytrzymanie pokazuje okienko, a palec na liczbach innych serii przewija ekran jak zwykle. Bez historii sztanga startuje od 40 kg, hantle od 10 kg (`whR`). Każdy krok daje drgnięcie: na Androidzie przez `navigator.vibrate`, na iPhonie, który tego nie ma, przez niewidoczny systemowy przełącznik (`<input type="checkbox" switch>`) pod palcem; iOS drga, gdy palec przeciąga go przez środek, więc przy kroku przeskakuje na drugą stronę palca (`whTick`). Sprawdzone na iPhonie 21 grudnia 2026; gdy Apple to zmieni, koło działa dalej, tylko bez drgań. Suwaki pod serią (1.22.0 do 1.22.3) zniknęły, bo koło je zastąpiło. Suwaki przy liczeniu celu zostają: palec łapie pasek w dowolnym miejscu (`rgd`), stuknięcie obok kółka to jeden krok, a przewijanie w pionie nic nie zmienia.
- Zmiana ciężaru w serii przechodzi na kolejne niezrobione serie, które miały ten sam ciężar, więc zwykle wystarczy poprawić pierwszą. Zmiana powtórzeń dotyczy tylko tej jednej serii (od 1.22.2). Gdy następna seria nie ma jeszcze powtórzeń (nowe ćwiczenie), po odhaczeniu dostaje liczbę z poprzedniej.
- Pod ćwiczeniami ze sztangą olimpijską (gryf 20 kg, `BAR`, bez `NOBAR`) jest ciężar na stronę gryfu, a w głównych bojach od 40 kg także rozgrzewka: gryf × 10, potem 50%, 70% i 85% ciężaru roboczego (zaokrąglone w dół do 2,5 kg) na 5, 3 i 2 powtórzenia (`warm`).
- Zapisany trening można poprawić z historii („Popraw serie”); 0 powtórzeń usuwa serię, a „Cofnij” przywraca stan sprzed poprawki.
- Po ostatniej serii ćwiczenia ekran sam przewija następne ćwiczenie na górę, a po ostatniej serii treningu pokazuje kartę „Wszystkie serie zrobione” z przyciskiem Zakończ. Na ekranie 375×667 cały trening Push (17 serii) da się zrobić bez ręcznego przewijania.
- Ciężar na stronę gryfu ma rozpisane krążki (25, 20, 15, 10, 5, 2,5 i 1,25 kg, od największych; `plates`).
- W menu ćwiczenia (trzy kropki): „Zamień na inne”, gdy sprzęt jest zajęty (podpowiedzi podobnych ćwiczeń z tablicy `ALT`; zrobione serie zostają przy starym ćwiczeniu, pozostałe przechodzą na nowe z celem z jego historii), oraz notatka do ćwiczenia (`settings.exn`), widoczna przy nim w każdym treningu, np. ustawienie maszyny.
- Podsumowanie po treningu pokazuje, ile celów na dziś wyszło (i które nie), oraz zmianę objętości względem poprzedniego treningu o tej samej nazwie. W czasie przerwy komunikaty pojawiają się nad paskiem przerwy.
- Ćwiczenie bez historii dostaje ciężar na próbę (`core/pierwszy.js`): przelicznik z podobnych ćwiczeń tej samej połowy ciała, z zapasem 10% i w dół. Kafle i pole mają wtedy przerywaną ramkę, a do zapisu liczba wchodzi dopiero z ptaszkiem. Bez podobnych ćwiczeń Szlif dalej prosi o ciężar.
- Przerwa i krok ciężaru uczą się same (`core/nauka.js`, `ucz` po każdym Zakończ), więc nie ma ich ani w ustawieniach, ani w menu. Przerwa zmienia się, gdy w trzech kolejnych treningach odpoczynek przy ćwiczeniu (różnica pól `t` sąsiednich serii minus sama seria) był o ponad 25% dłuższy albo krótszy niż licznik. Krok zmienia się, gdy ktoś bierze ciężary, których krok nie zna (12 i 14 kg przy 2,5), dwa razy trafia wyżej niż cel w rzadszą siatkę albo trzy razy zostaje przy ciężarze mimo kompletu powtórzeń. Podsumowanie mówi, co było i co jest, z „Cofnij”, po którym Szlif tej wartości już nie rusza. Wartości leżą tam, gdzie dawniej ustawione ręką (`settings.rx`, `settings.stp`), a `settings.nau` pamięta, od kiedy liczyć na nowo.
- „Trzymaj ciężar: tak/nie” w menu ćwiczenia (`settings.hold`, od 1.20.0): przy „tak” kilogramy nie rosną same, a cel na dziś przelicza się od razu w niezrobionych seriach, których nikt nie zmieniał ręcznie.
- Ekran nie gaśnie przez cały trening. Puszcza dopiero po kwadransie bez dotyku i bez przerwy (zostawiony telefon). Kto wyłączył to w starszej wersji (`settings.awake` 0), ma dalej wyłączone.
- Zapomniane Zakończ: każda odhaczona seria ma godzinę (`t`). Trening bez ruchu od 4 godzin zapisuje się sam przy otwarciu aplikacji (zrobione serie, koniec 2 minuty po ostatniej serii; `closeStale`) z „Cofnij”, które zostawia go otwartego (`keep`). Zakończ wciśnięte ponad godzinę po ostatniej serii też liczy czas treningu do niej.

### Basen i cardio

„Basen albo cardio” pod plakatem Treningu zapisuje aktywność bez ćwiczeń: rodzaj (basen, bieganie, rower, spacer, inne), minuty, opcjonalnie dystans (przy basenie w metrach) i dzień (dziś albo wczoraj). To wpis w `S.workouts` z `kind: 'cardio'`, `min` i `m` (metry), z pustą listą ćwiczeń, więc nie wpływa na progres ani na licznik treningów z planu. W kalendarzu Regularności ma przerywaną obwódkę, a licznik tygodnia dopisuje np. „i 1 × basen”. Gdy w ostatnich 6 tygodniach cardio wypadało zwykle w ten sam dzień tygodnia (`cHabit`), w ten dzień Dieta przypomina „Dziś basen?” z przyciskiem Zapisz.

### Progres

Cel na każdy trening i rozpiskę na 12 tygodni liczy silnik progresu (`sessions`, `adv`, `nextT`, `plan12`) z historii danego ćwiczenia, więc plan sam się dopasowuje do tego, co naprawdę zostało zrobione:

1. Seria robocza z treningu to najczęstszy ciężar spośród serii od 90% najcięższej w górę, a powtórzenia to najmniejsza liczba przy tym ciężarze. Siłę szacuje wzór Epleya: ciężar × (1 + powtórzenia / 30).
2. Odbudowa: w głównych ćwiczeniach (`MAIN`), dopóki następny ciężar na dole zakresu nadal dawałby mniej niż 90% rekordu, co tydzień +krok przy tych samych powtórzeniach (+2 kroki, gdy jest poniżej 80%).
3. Potem podwójna progresja: +1 powtórzenie co tydzień do górnej granicy zakresu, potem +krok i powrót na dół zakresu. Ćwiczenia bez ciężaru (np. unoszenie nóg) zostają na górnej granicy.
4. Poniżej zakresu najpierw rosną powtórzenia; gdy brakuje 3 lub więcej do dołu zakresu, ciężar przelicza się tak, żeby przy dolnej granicy dawał ten sam szacowany maks.
5. Cel zadany na trening zapisuje się w ćwiczeniu (`tw`, `tr`, `why`), więc silnik wie, czy wyszedł (porównuje szacowany maks z wykonania i z celu). Cel niezrobiony: następnym razem ten sam, a odbudowa czeka, dopóki w 4 ostatnich treningach był chybiony cel albo lżejszy tydzień. Dwa treningi z rzędu bez celu: w głównych ćwiczeniach lżejszy tydzień (90%), a po nim powrót do ciężaru sprzed niego z powtórzeniami, które wtedy wyszły (gdy to drugi lżejszy tydzień w krótkim czasie, o krok niżej). Sam lżejszy tydzień nigdy nie liczy się jako nieudany cel, więc ciężar nie spada tydzień po tygodniu. W ćwiczeniach pomocniczych (od 1.20.0) zamiast lżejszego tygodnia cel to ostatni wynik, bez zdejmowania ciężaru (`why: 'jakost'`), bo małe mięśnie nie dokładają powtórzenia co tydzień, a lżejszy tydzień przy kroku 2,5 kg zjeżdżał z 5 na 2,5 kg.
6. Przerwa dłuższa niż 6 tygodni: start od 90% ostatniego ciężaru na dole zakresu. Treningi przepisane z notatek (`imp: 1`) nie liczą się jako nieudane cele.
7. „Licz rekord od” w rozpisce głównego ćwiczenia (`settings.rf`): do wyboru dziś albo dzień któregoś treningu z tym ćwiczeniem (`rfOpts`). Rekord liczy się wtedy tylko z treningów od tego dnia, np. od pierwszego treningu po zmianie techniki albo po kontuzji, więc odbudowa prowadzi do formy w nowym stylu, a nie do dawnych ciężarów. „Wróć do dawnego rekordu” to cofa.
8. Krok to `STEP` (2,5 kg), a dla lżejszych ćwiczeń tabela `STEPS` (1 kg przy wznosach hantlami, 1,25 kg przy wyciągach).
9. Podciąganie i dipy (`BWX`): w dzienniku ciężar to dociążenie, a do liczenia siły dodaje się ostatnią zapisaną wagę ciała. Bez wagi ciała te ćwiczenia idą samą podwójną progresją.
10. W ciąży (`prof.preg` = 1) cel nie podnosi ciężaru: zamiast „więcej kilogramów” zostaje zrobiony ciężar, a powtórzenia rosną do górnej granicy zakresu (`why: 'ciaza'`). Rozpiska na 12 tygodni też trzyma ciężar. Tak samo działa „Trzymaj ciężar” z menu ćwiczenia (`settings.hold`, `holdOn`, `why: 'trzymaj'`).
11. Duży skok (`bigStep`, od 1.20.0): gdy krok to ponad 20% ciężaru (np. 5 → 7,5 kg; próg `BIG`, przy 15% krok 1 kg z 5 kg też byłby duży), na górze zakresu zamiast dołu zakresu jest nowy ciężar „ile dasz radę” (`why: 'nowy'`, cel 1 powtórzenie, więc każdy wynik to cel zrobiony; w treningu powtórzenia są puste do wpisania). Potem +1 powtórzenie od tego, co wyszło, bez przeliczania na mniejszy ciężar. Lżejszy tydzień i przerwa przy takim kroku: ten sam ciężar i 2 powtórzenia mniej; powrót po lżejszym tygodniu bez „o krok niżej”. Rozpiska na 12 tygodni po nowym ciężarze nie zgaduje powtórzeń (`why: 'dalej'`, `r: 0`), więc pokazuje jeden wiersz do końca, a wykres siły nie rysuje tych tygodni. Ćwiczenia z dociążeniem (`BWX`) nigdy nie mają dużego skoku. Reguły i próg pochodzą z symulacji działu treningowego (21 gru); silnik daje te same cele co jej warianty P4 i P5.

Cel na dziś trafia do każdej serii przy starcie treningu z planu, a karta Progres (Trening) pokazuje rozpiskę.

Historię z Hevy, Strong i FitNotes wczytuje się plikiem CSV z tamtej aplikacji (pusta Historia, ostatni krok powitania albo Ustawienia, Dane). Czyta go `core/historia.js` w telefonie, a angielskie i polskie nazwy ćwiczeń z Hevy (zapisuje je w języku aplikacji) zamienia `core/cwiczenia-en.js`: niepewne pokazuje do sprawdzenia, nieznane zostawia pod nazwą z pliku. Rozgrzewki są pomijane, funty przeliczane na kilogramy, a ten sam plik drugi raz nic nie dodaje, bo id treningu powstaje z daty i godziny. Istniejące wpisy zostają bez zmian. Wczytane treningi mają `imp` z nazwą aplikacji. Układ plików pochodzi z opisów innych programów, nie z prawdziwych eksportów (22 grudnia 2026).

Historię z notatek wczytuje się jak kopię (Ustawienia, Dane, Wczytaj kopię): plik JSON z kluczem `workouts`, treningi mają `imp: 1`, więc w historii nie udają czasu trwania.

### Sędzia (próbna wersja)

Stoi w menu ⋯ przy ćwiczeniach, które umie policzyć (`sedzR` w `core/trening.js`): przysiad, martwy ciąg, wyciskanie leżąc i nad głowę, podciąganie, wznosy bokiem, uginanie, pompki. Telefon stoi, aparat patrzy, a pełne powtórzenia liczą się same i wpadają w serię tak, jakby ktoś ją odhaczył (`A.tick`), razem z przerwą. Kod ekranu wczytuje się dopiero po stuknięciu, a pierwszy ekran mówi, że to próba, co dzieje się z obrazem i ile pobierze.

- Połówek nie zalicza. Wynik poprawia się − i + na ekranie wyniku i przerwy, a po powrocie „Cofnij” zdejmuje wszystko, co wpisał. Seria bez ciężaru dostaje same powtórzenia i czeka na odhaczenie.
- Ćwiczenie poznaje sam, spośród tych z dzisiejszego treningu, z pierwszeństwem dla tego, przy którym się go otworzyło. Seria kończy się po 7 sekundach bez ruchu. Jeden pojedynczy ruch to nie seria (siadanie, zdejmowanie sztangi).
- Model to MediaPipe Pose lite, w całości w telefonie. 15 MB pobiera się dopiero po „Teraz ja” albo wybraniu filmu, z paskiem postępu; pliki mają `?v=` w adresie, więc `sw.js` zostawia je w pamięci po pierwszym pobraniu. W `MODS` i `REST` w `sw.js` ich nie ma i nie powinno być. Obraz nie jest zapisywany ani wysyłany.
- Osobne komunikaty: brak zgody na aparat, aparat zajęty, przerwane pobieranie, przeglądarka bez wymaganych możliwości, telefon wolniejszy niż trzy klatki na sekundę (wtedy proponuje film).
- Sprawdzone na postaciach 3D i w silniku Safari na komputerze. Na prawdziwych ludziach i prawdziwym iPhonie jeszcze nie, stąd „próbna wersja”.

## Wygląd

Czarno-biały, w stylu plakatu: nagłówki i duże liczby krojem Anton, przyciski i etykiety wersalikami (Barlow Condensed), zwykły tekst krojem Barlow. Fonty są w `fonts/` (z paczek @fontsource 5.3.1, licencja SIL OFL 1.1) i ładują się z aplikacji, więc telefon nie łączy się z Google Fonts, a teksty wyglądają tak samo bez internetu. Każdy krój ma dwa pliki: podstawowy alfabet łaciński i rozszerzony z polskimi znakami (`unicode-range`). Kolory są tylko w zmiennych CSS na początku `index.html` (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--edge`), osobno dla trybu jasnego i ciemnego. Test sprawdza, że na żadnym ekranie nie ma koloru poza odcieniami szarości.

Ikona na ekranie początkowym iPhone'a zapisuje się w chwili dodania aplikacji i potem się nie zmienia. Nowa ikona pojawi się dopiero po ponownym dodaniu aplikacji, a usunięcie ikony usuwa dane, więc najpierw trzeba zrobić kopię (Ustawienia, Dane, Zrób kopię), a po ponownym dodaniu ją wczytać.

## Jak wprowadzać poprawki

Strona publikuje się z gałęzi `gh-pages`, a kod źródłowy żyje na `main`, więc każdą zmianę wypycha się na obie naraz: `git push origin main main:gh-pages`. Po minucie lub dwóch zmiana pojawia się w telefonie przy następnym otwarciu aplikacji z internetem. Przy zmianie danych trzeba zachować klucze `fit.v1` i kształt obiektu `S`, żeby stare wpisy dalej się wczytywały.

Po każdej zmianie w `core/`, `platform/` albo `ui/` trzeba podbić wersję jednym poleceniem: `node tools/wersja.js 1.16.0`. Zmienia ono `?v=` we wszystkich importach i w `index.html`, `VER` w `ui/app.js` i `V` w `sw.js`. Bez nowej wersji telefon zostałby przy starych plikach z pamięci. Samo `node tools/wersja.js` sprawdza, że wszędzie jest ta sama wersja i że `sw.js` zna każdy moduł. Nowy moduł trzeba też dopisać do listy `MODS` w `sw.js`.

Aktualizacja w telefonie (od 1.21.2): przy otwarciu i powrocie z tła, najwyżej co 10 minut, aplikacja pyta serwer o numer wersji (`./?u=…`, prosto do sieci). Gdy jest nowsza, service worker pobiera stronę i wszystkie moduły. Dopiero komplet trafia do pamięci, więc przy słabym zasięgu zostaje poprzednia wersja. Potem strona odświeża się sama, chyba że trwa trening, jest otwarty arkusz albo ktoś już dotknął ekranu: wtedy czeka pasek „Nowa wersja gotowa” z „Odśwież” (w trakcie treningu bez paska). Stan jest w Ustawieniach, w O aplikacji. Pierwszy start nowej wersji odkłada wpisy sprzed aktualizacji w IndexedDB (klucz `przed`, trzy ostatnie); przywraca się je w Ustawieniach, w Dane. W aplikacji natywnej (Capacitor) tego nie ma, bo wersje przychodzą z App Store.

### „Co nowego”

Po aktualizacji, która coś dodaje, u góry każdej zakładki stoi karta „Co nowego” (poza trwającym treningiem). Znika po otwarciu albo schowaniu, a `fit.nowe` pamięta, do której wersji nowości są obejrzane. Cała lista jest w Ustawieniach: co doszło, po co i gdzie to jest, a „Pokaż” otwiera to miejsce i obwodzi je ramką. Pasek nad nawigacją prowadzi do następnej rzeczy.

Lista to `core/nowosci.js`. W każdej wersji, w której ktoś zobaczy coś nowego, trzeba dopisać tam wiersz z numerem wersji (`tools/wersja.js` przypomina), a w `NWG` w `ui/app.js` funkcję, która otwiera to miejsce i oddaje selektor do obwiedzenia. Rzeczy widoczne tylko w trakcie treningu nie mają „Pokaż”, wystarczy opis miejsca. To, czego nie ma po angielsku, idzie do `POLSKIE`. `node tests/nowosci.js` przechodzi przez każde „Pokaż” i sprawdza, czy rzecz naprawdę widać.

## Test

```
npx http-server -p 8123 -c-1
node tests/walkthrough.js light
node tests/szablony.js light
node tests/ustawienia.js light
node tests/uwagi.js light
node tests/sztuki.js light
node tests/paragon.js light
node tests/paragon-zdjecie.js
node tests/etykieta.js light
node tests/powitanie.js light
node tests/zapis.js
node tests/cele.js
node tests/progres.js
node tests/sam-trening.js
node tests/serie.js light
node tests/liczby.js
node tests/na-pewno.js light
node tests/cale-cwiczenie.js light
node tests/z-planu.js light
node tests/nauka.js
node tests/przerwa-krok.js light
node tests/palcem.js light
node tests/liczba-palcem.js light
node tests/przesun.js light
node tests/zdanie.js
node tests/zdanie-kcal.js
node tests/dzien-zdaniem.js
node tests/przyklady.js light
node tests/dzien-lista.js
node tests/zdrobnienia.js
node tests/bez-przecinkow.js              # zdania bez przecinków, tak jak je stawia dyktowanie: pary rzeczy, całe posiłki i spisane zdania
node tests/litery.js                      # zdania wpisywane litera po literze, z historią i bez: rozbiór nie może się wywrócić
node tests/plan-zdanie.js light
node tests/klocki.js light
node tests/kciuk.js light
node tests/historia.js light
node tests/nowosci.js light
node tests/literowki.js light
node tests/porcje.js light
node tests/podaj.js light
node tests/kesy.js light
node tests/sedzia.js light
node tests/klawiatura.js
node tests/duza-czcionka.js light
node tests/plyty.js light
node tests/promocje.js
node tests/aktualizacja.js
node tools/wersja.js
node tests/tester
```

Test przechodzi całą ścieżkę: dodanie jedzenia z bazy wbudowanej i online, skan kodu z podstawionej kamery, trening, ponowne otwarcie, utratę jednej kopii danych, tryb offline oraz kopię zapasową z wczytaniem na czystym urządzeniu.

`tests/tester/` szuka błędów i niewygód (ok. 6 minut, na słabszym komputerze `--rowno=3`), puszczany przed każdą wersją. Sam stawia serwer, więc niczego nie trzeba wcześniej uruchamiać, a `--folder=/inna/wersja` bada inną wersję niż ta obok, `--start=en/` angielską. Czas aplikacji stoi, dopóki tester go nie przesunie (`zegar.js`), więc ten sam przebieg daje ten sam wynik. Za każdym razem sprawdza też, czy każdy moduł stoi na liście w `sw.js` (`pliki.js`): moduł spoza listy to pusty ekran bez internetu. Części można puszczać osobno (`--tylko=zadania`, kilka po przecinku):

- `ekrany`: tester sam znajduje ekrany, stuka każdy przycisk i sprawdza, czy reaguje, czy nic go nie zasłania, czy „Cofnij” cofa wszystko i czy szybkie drugie stuknięcie nie włącza czegoś obok (`ekrany.js`). Niewygody mierzy na najmniejszym iPhonie: pola dotyku, kontrast, ucięty tekst (`strona.js`). Nie zna układu, więc przebudowa ekranów go nie psuje; dla nowego pola z tekstem warto dopisać przykład w `wpisy.js`. Telefon ma wcięcia prawdziwego iPhone'a (pasek stanu u góry, kreska na dole), więc widać też to, co chowa się pod pulpitem na nieprzewiniętej stronie. Miejsca widoczne tylko przy pewnych danych (przegląd celu, klucz AI, link od znajomego) otwierają osoby z `osoby.js`; przyciski, do których nikt nie doszedł, są wypisane na końcu. Kilka osób osobno: `--tylko=ekrany --osoba=nauka,zakupy`. `--czas=140` kończy zwiedzanie po tylu sekundach i wypisuje, na ile dróg zabrakło czasu.
- `zadania`: 17 codziennych rzeczy liczonych w stuknięciach (`zadania.js`). Każda ma cel sprawdzany w zapisie i listę znanych dróg, liczy się najkrótsza. Gdy po przebudowie żadna nie działa, tester sam szuka nowej i wypisuje ją gotową do wklejenia. Jedno zadanie ze śladem i zrzutem: `--tylko=zadania --zadanie=waga`.
- `pola`: minus, przecinki i za dużo zer w każdym polu na liczbę.
- `losowo`: pięć wymyślonych osób (`osoby.js`) klika i wpisuje byle co; cztery mają udawanego iPhone'a (`iphone.js`): klawiaturę zakrywającą dół ekranu i przełącznik drgania na przyciskach. `--ziarno=2` prowadzi inną drogą, `--kroki=1000` dłuższą, `--dzien=2026-12-24` w inny dzień, a `--tekst=23` z „Większym tekstem” z Ustawień iPhone'a (17 to zwykły).
- `zapis`: uszkodzony zapis nie może zostawić pustego ekranu.

Wynik to liczba błędów, niewygód i drobiazgów, lista ekranów i przycisków, które zniknęły albo doszły, oraz `tests/tester/wynik/raport.html` ze zrzutami. Wszystko jest porównane z `ostatni.json`; kod wyjścia 1 oznacza nowy błąd. Po wgraniu wersji `node tests/tester --zapisz` ustawia nowy punkt odniesienia. Części puszczone osobno (`OUT=a node tests/tester --tylko=zadania,zapis,losowo`, `OUT=b … --tylko=ekrany,pola`) składa w jeden raport `node tests/tester --razem=a,b`, też z `--zapisz`. Osobę dołożoną później (`--osoba=nauka`) `--po=b` prowadzi tylko tam, gdzie nie był jeszcze nikt z części `b`: kilkanaście sekund zamiast trzech minut. Klawiatury, aparatu i drgań prawdziwego iPhone'a tester nie widzi.

Sześć prób w `tests/tester/proby` sprawdza to, czego klikanie nie pokaże, każda w kilka sekund, na dowolnym folderze z wersją:

- `stara-nowa.js /stara /nowa`: w telefonie jest prawdziwa stara wersja, na serwerze pojawia się nowa, a potem znika internet. Wpisy zostają, zakładki i szukanie działają (z `en/` po angielsku).
- `terminy.mjs /wersja`: 30 tysięcy dni na sześciu planach, z opuszczonymi i odrobionymi treningami. Obiecane „jutro, …” ma się zgadzać z tym, co jest nazajutrz.
- `kolejka.js /wersja`: czy do listy zakupów da się dojść w każdy dzień tygodnia i o każdej porze. Na dole Diety stoi jedna rzecz naraz, więc jedna może na cały dzień zasłonić drugą (tak było w 1.40.0 przed 14:00).
- `zdania.mjs /stara /nowa`: po każdej zmianie w `core/zdanie.js`. Każda nazwa z podstawowej bazy ma się dać wpisać tak samo jak przedtem, sama i obok innych, a z tysiąca zdań z list wypisuje te, które wychodzą inaczej.
- `przecinki.mjs /stara /nowa`: też po każdej zmianie w `core/zdanie.js`. iPhone przy dyktowaniu po polsku nie stawia przecinków, więc prawie 29 tysięcy zdań idzie z przecinkami i bez, a wypisane są te, które bez przecinków wychodziły tak samo, a już nie wychodzą (na 1.44.1 przed poprawką „szklanka mleka owsianego banan” dawała dwa mleka).
- `przeglad-celu.mjs /wersja`: wszystkie zdania, jakie przegląd celu mówi czterem tysiącom wymyślonych osób, do przeczytania jednym ciągiem.

`tests/szablony.js` wpisuje wymyślone poprzednie dni i sprawdza posiłek jak ostatnio (wiersze, kalorie, dodanie jednym stuknięciem, Cofnij, cały dzień) oraz podmianę składnika (zamienniki z tej samej grupy i w tym samym stanie, te same gramy i miejsce na liście, wyszukiwarka, iPhone SE bez przewijania).

`tests/literowki.js` sprawdza szukanie z jedną pomyłką w słowie („kurcak”, „serek wejski”): podobne nazwy pokazują się tylko wtedy, gdy zwykłe szukanie nic nie znajdzie, a jego wyniki i kolejność zostają bez zmian.

`tests/porcje.js` sprawdza podstawowe produkty z USDA (liczba, kształt, brak duplikatów, szukanie bez polskich znaków) i zwykłe porcje (sztuka, łyżeczka, ręczna zmiana gramów, edycja zapisanej pozycji, miary przy kilku takich samych sztukach).

`tests/podaj.js` ustawia obok siebie dwa telefony: aparat drugiego widzi przekrzywiony i drżący zrzut ekranu pierwszego, a kod czyta prawdziwy czytnik. Do tego 4000 zepsutych kodów, obcy tekst, link u kogoś bez Szlifu, Safari i ikona na iPhonie oraz przejście między polską a angielską wersją.

`tests/kesy.js` sprawdza „Zjedz palcem”: rysunek i wagę części dla kilkudziesięciu produktów, a potem prawdziwe zdarzenia dotyku: stuknięcia, pociągnięcia, oddawanie, dokładkę, pole z liczbą, zapis i poprawianie wpisu, przypadkowy dotyk zaraz po otwarciu arkusza, strzałki na klawiaturze oraz napisy na trzech szerokościach ekranu.

`tests/ustawienia.js` sprawdza zastrzeżenie zdrowotne przy pierwszym uruchomieniu, fonty z aplikacji (bez połączeń z Google, polskie znaki), sekcję O aplikacji (polityka prywatności z `polityka.html`, kontakt i wydawca jako pola do uzupełnienia, Zdrowie, Źródła danych i licencje z tekstami licencji), ostrzeżenie przy celu poniżej 1200 kcal i „Usuń wszystkie dane" (localStorage i IndexedDB, dane nie wracają po ponownym otwarciu).

`tests/powitanie.js` sprawdza ekran powitalny (trzy kroki, propozycja 2550 kcal dla mężczyzny 30 lat, 180 cm, 77,1 kg, redukcja, jak u działu żywieniowego, zapis profilu, wagi i planu), pominięcie, osobę poniżej 18 lat, „Policz ze wzoru” w Ustawieniach, nowy plan bez „do nadrobienia” w pierwszym tygodniu i z nim od następnego, promocje wyłączone u nowej osoby i włączone u osoby z zapisem sprzed 1.16.0 oraz „Zdjęcie lub opis” schowane bez klucza.

`tests/paragon.js` sprawdza czytanie tekstu z paragonu (zmyślone zakupy; także nazwy i ceny osobno), ekran sprawdzenia, ręczny wybór, „Kupione ostatnio”, „+”, Cofnij, pamięć poprawek i znikanie po terminie.

`tests/sztuki.js` sprawdza wiersz ze sztukami (stos, liczba od 5, sumy), „Sztuki − +” w arkuszu, gramy, zamianę i usuwanie całego wiersza z Cofnij, dodanie kilku sztuk naraz, „3× Jajko” w „Jak wczoraj” oraz górę ekranu z wcięciem iPhone'a (nagłówek pod paskiem stanu).

`tests/zapis.js` sprawdza zapis do pliku na udawanej wtyczce Filesystem, w Node i w przeglądarce: pierwszy zapis, `stan.prev.json`, zabezpieczenie dużego stanu w `stan.duzy.json`, kopie dzienne (zostaje 14), odczyt z pliku po wyczyszczeniu pamięci przeglądarki (pierwszy ekran już z danymi), przerwany zapis, „Usuń wszystkie dane” razem z plikami oraz zwykłą przeglądarkę bez wtyczki.

`tests/sam-trening.js` sprawdza osobę, która tylko trenuje (bez celu kalorii i jedzenia w ostatnich 4 tygodniach): aplikacja otwiera się na Treningu, przypomnienie o kopii jest w Treningu, Kalendarz liczy tygodnie z treningiem i nie pokazuje kalorii. Przy wpisanym jedzeniu albo celu nic się nie zmienia.

`tests/serie.js` ustawia kilogramy i powtórzenia w serii palcem (dotyk przez CDP, więc działa `touch-action`): kroki w górę i w dół, okienko i wiersz stojące w miejscu, gdy palec przejeżdża przez cały ekran, ten sam wynik przy szybkim i wolnym ruchu, przytrzymanie, stuknięcie z klawiaturą, ekran narysowany od nowa pod palcem, przejście na następną serię, poprawka zrobionej serii, masa ciała, brak historii, zwykła klawiatura na komputerze i suwaki przy liczeniu celu.

`tests/liczby.js` sprawdza, że minus, litery, dwa przecinki i za dużo zer nie wchodzą do zapisu w planie, własnym produkcie, porcji, posiłku ze zdania, serii, „Popraw serie”, celach, przerwie i cardio (komunikat z nazwą pola, przerywana obwódka, poprawna liczba dalej przechodzi). Do tego nowy plan z listy nie gubi ćwiczeń, liczby klocka na skrajach zostają możliwe, uszkodzony zapis albo kopia nie zatrzymuje aplikacji (`fixS` w `core/state.js`), „Zapisz” jest widoczne bez przewijania na małym iPhonie (klasa `sbar`), a drugie szybkie stuknięcie w to samo miejsce nic nie robi, gdy pod palec wjechał już inny przycisk (`shut`, `gone` i `fresh` w `ui/app.js`; ten sam przycisk, na przykład plus przy sztukach, liczy każde stuknięcie). Akcja, która usuwa wiersz z listy ponumerowanej w `data-*` albo coś włącza i wyłącza (ptaszek serii, gwiazdka), powinna wołać `gone()`. Testy, które klikają różne przyciski szybciej niż człowiek, biorą `tap` z `tests/stuk.js`.

`tests/klawiatura.js` udaje klawiaturę iPhone'a, która zakrywa dół strony (podmieniony `visualViewport`), i w jedenastu arkuszach z polami, na dużym i małym iPhonie, sprawdza, że pole z kursorem i przycisk zapisu są nad nią, pole szukania nie skacze przy pisaniu, a po schowaniu klawiatury arkusz wraca na miejsce. Sprawdza też, że palec na arkuszu nie przewija strony pod spodem. Prawdziwej klawiatury żaden test nie widzi.

`tests/aktualizacja.js` ma własny serwer (port 8131), który podaje te same pliki z numerem 9.9.9 jako nową wersję: samoczynne odświeżenie po powrocie z tła, brak przerywania treningu i pisania, pasek „Odśwież”, wpisy bajt w bajt te same, kopię sprzed aktualizacji z przywróceniem, niepełne pobranie, brak pętli i otwieranie bez sieci.

`tests/na-pewno.js` sprawdza pytanie „na pewno?” przy ciężarze ponad 1,5 raza (i co najmniej 10 kg) większym niż dotąd i przy wadze ciała innej o ponad 10%, a także to, że zwykły wpis nie dostaje pytania.

`tests/cale-cwiczenie.js` sprawdza podwójny ptaszek nad seriami (reszta serii ćwiczenia jednym stuknięciem, Cofnij, brak liczby, pytanie „na pewno?”, rekord) i ekran, który nie gaśnie w trakcie serii: blokada wygaszania trwa przez przerwę i 3 minuty po niej.

`tests/z-planu.js` sprawdza „Dopisz N serii jak w planie” po Zakończ: liczbę serii, Cofnij, trening bez żadnej odhaczonej serii, „z planu” w historii i to, że cel takiego ćwiczenia stoi (sam silnik: `tests/progres.js`, 12f, z dwoma tysiącami losowych historii).

`tests/nauka.js` (bez przeglądarki) sprawdza uczenie się przerwy i kroku ciężaru, także na 800 losowych osobach, a `tests/przerwa-krok.js` to samo na ekranie: zmiana w podsumowaniu, Cofnij i nowy licznik na następnym treningu.

`tests/palcem.js` sprawdza liczby przesuwane palcem w bok (gramy na liście dnia, waga i minuty basenu na Diecie, Cofnij, przewijanie w pionie bez zmiany liczby), cały posiłek jednym zdaniem i „+” przy każdym wyniku szukania. `tests/zdanie.js` sprawdza bez przeglądarki samo rozpoznawanie zdań (95 zdań) i to, że nazwa jednego produktu wpisana w szukanie nie jest brana za posiłek. `tests/zdanie-kcal.js` pilnuje kalorii: ponad dwieście zwykłych wpisów (część odłożona przed poprawką, część po wcześniejszym posiłku w historii, część z sieci) ma granice „od–do” w `tests/zdanie-kcal.txt`, a test liczy, ile wychodzi po jednym stuknięciu dobrze i ile myli się po cichu, bez „sprawdź, czy o to chodzi”. Nowy wpis, który wyszedł źle, dopisuje się tam razem z granicami, a sieci (`firma` w `produkty.txt`) dochodzą w `nazwySieci`.

`tests/liczba-palcem.js` sprawdza to samo na dużych liczbach z − i + (porcja, waga, cele, minuty i dystans cardio) i w „Popraw serie”: na zwykłym polu leży przezroczysty chwyt (`pasN` w `ui/pas.js`), palec w bok zmienia liczbę, stuknięcie otwiera klawiaturę, przerwany gest oddaje poprzednią wartość. Do tego przerwy i przygotowanie z przycisków oraz listę ćwiczeń w „Dodaj” i „Zamień”. Cała droga dwa razy, drugi raz z udawanym przełącznikiem iPhone'a.

`tests/duza-czcionka.js` podstawia rozmiar czcionki systemowej i sprawdza, że „Większy tekst” z Ustawień iPhone'a powiększa teksty Szlifu (do 135%, `tekst` w `ui/app.js`), a na najmniejszym iPhonie nic się nie ucina i nie nachodzi na siebie. Samego odczytu czcionki systemowej nie widzi żaden test, tylko prawdziwy iPhone.

`tests/lodowka.js` sprawdza „Z lodówki”: porę posiłku, różne propozycje, świeże mięso po dwóch wpisach, dzień bez celu, ciążę, 400 losowych dni (nic ponad pasmo, zwykłe porcje) oraz wpis jednym stuknięciem i Cofnij na ekranie. `node tests/lodowka.js silnik` puszcza samą część bez przeglądarki.

`tests/historia.js` sprawdza wczytywanie historii z innej aplikacji na wymyślonych plikach w układzie Hevy, Strong i FitNotes: jednostki, rozgrzewki, ten sam plik drugi raz, cofnięcie, zachowanie dawnych wpisów, pięć lat treningów i wersję angielską.

`tests/klocki.js` sprawdza plan z klocków: liczby palcem, zamianę, kolejność i przenoszenie na inny plan za uchwyt, nowy plan z listy, śledzone ćwiczenia i „Cofnij”. Przewijanie przy krawędzi trzeba jeszcze obejrzeć w symulatorze iPhone'a, bo Chromium nie ma jego przewijania.

`tests/plan-zdanie.js` sprawdza „Nowy plan” z tekstu: 29 wymyślonych planów (dyktowane, notatki, tabelki, dni) odczytanych co do serii, każdą nazwę z listy ćwiczeń, śmieci zamiast planu, a na ekranie poprawki, które zostają przy dalszym dyktowaniu, zapis, Cofnij i układanie z listy. `silnik` puszcza samo czytanie tekstu.

`tests/sedzia.js` sprawdza Sędziego: liczenie na wymyślonym szkielecie (ruchy, połówki, zmiana ćwiczenia, cztery klatki na sekundę), a na ekranie z podstawionym aparatem wpisanie serii, poprawki, Cofnij, brak zgody, przerwane pobieranie, za wolny telefon, głos po polsku i angielsku. Na końcu prawdziwy model ogląda `sedzia.webm`, film z postacią 3D (figura z ara3d-data, CC0), i działa po odłączeniu internetu.

`tests/stol.js` sprawdza stół: kalendarz świąt (także ruchomych), porcje, dokładki, alkohol i surowe mięso w ciąży i poniżej 18 lat, kiedy Szlif pyta o wczoraj, skok wagi w pierogach, a na ekranie całą drogę od Wigilii do 27 grudnia. Też ma `silnik`.

`tests/zakupy.js` sprawdza listę zakupów: ilości, zamianę ugotowanego na surowe, odhaczanie i oddawanie wcześniejszego zakupu, propozycje, 300 losowych dzienników oraz listę na ekranie. Też ma `silnik`.

`tests/przesun.js` sprawdza przesuwanie produktu na liście dnia (`przes` w `ui/przesun.js`): pierwsze przesunięcie tylko odsłania „Usuń” albo „×2”, drugie w tę samą stronę albo stuknięcie w pole wykonuje, z powrotem zamyka. Do tego Cofnij, kilka sztuk, wpis bez gramów, granica 5000 g, przewijanie w pionie, gramy palcem na tym samym wierszu, mysz i ograniczony ruch.

`tests/progres.js` sprawdza sam silnik progresu na wymyślonych danych, bez przeglądarki: podwójną progresję, odbudowę, powtórkę celu, lżejszy tydzień i powrót po nim, przerwę, podciąganie, rekord liczony od nowa, małe ćwiczenia (ostatni wynik zamiast lżejszego tygodnia, duży skok „ile dasz radę”, „Trzymaj ciężar”), rozgrzewkę oraz 16 tygodni zastoju siły (ciężar nie może zjeżdżać w dół tydzień po tygodniu).

## Wersja angielska (en/)

Polski kod jest jedynym źródłem. `node tools/en.js` składa z niego kompletną angielską wersję w katalogu `en/`; nic w `en/` nie poprawiaj ręcznie. `tools/wersja.js` robi to sam po zmianie numeru, a po każdej innej zmianie w `core/`, `platform/`, `ui/`, `index.html` albo `sw.js` trzeba uruchomić `node tools/en.js`. Nowy polski tekst bez tłumaczenia zostaje po polsku i wypisuje się z miejscem w kodzie: dopisz go do `i18n/en.json` (klucz to polski tekst, wstawki `{0}`, twarda spacja `~`). `node tools/en.js --sprawdz` kończy się kodem 1, gdy czegoś brakuje.

- Obie wersje czytają ten sam zapis (`fit.v1`). Nazwy z naszych list (ćwiczenia, plany, produkty) zamieniają się w danych przy przejściu na drugi język i wracają bez zmian (`i18n/jezyk.en.js`); nazwy wpisane ręcznie zostają. Zmiana języka: Ustawienia → O aplikacji.
- Produkty do wyszukiwarki: `i18n/products-en.txt`, 40 tys. najczęściej skanowanych z Wielkiej Brytanii, USA, Irlandii, Kanady, Australii i Nowej Zelandii (Open Food Facts, ODbL; `tools/off_filter_en.py`).
- Bez promocji z gazetek, paragonu, posiłku i planu jednym zdaniem, „Z lodówki”, listy zakupów i stołu: te znają tylko polskie nazwy (`POMIN` i `LATKI` w `tools/en.js`). „Kupione ostatnio” zostaje, bo zakupy dodane po polsku są we wspólnych danych, a czytnik zdjęć został dla etykiet. Polityka prywatności na razie po polsku. Jednostki: kg i g.
- Płyty: tytuły i zdania są w słowniku, a reguły liczą się na polskim odpowiedniku nazwy ćwiczenia, więc ten sam trening daje po angielsku tę samą płytę (`node tests/en-dane.js -v` wypisuje tytuły obok siebie).
- Testy: `node tests/en-dane.js` (silnik i zamiana nazw), `node tests/en-ekrany.js` (wszystkie ekrany, zmiana języka, bez internetu).
