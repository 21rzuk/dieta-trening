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

- pobrać siebie i nowe wersje z GitHub Pages,
- znaleźć produkt w Open Food Facts, gdy szukasz online albo kodu kreskowego nie ma w telefonie (wysyła wpisaną nazwę albo kod).

Szlif podaje wartości orientacyjne i nie zastępuje lekarza ani dietetyka.

## Skąd są dane

- Produkty ze sklepów: [Open Food Facts](https://world.openfoodfacts.org), licencja [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Pliki `produkty.txt` i `i18n/products-en.txt` są na tej samej licencji.
- Podstawowe produkty: [USDA FoodData Central](https://fdc.nal.usda.gov), domena publiczna (CC0).
- Fonty Anton i Barlow: SIL OFL 1.1. Licencje bibliotek leżą w `vendor/`.

---

# Jak to działa w środku

Notatki techniczne do pracy nad aplikacją. Szlif nazywał się wcześniej „Dieta i trening”. Adres strony i nazwa repozytorium zostają bez zmian, żeby zainstalowana aplikacja i zapisane dane działały dalej.

## Szczegóły według tematu

Czytaj tylko ten plik, którego dotyczy zmiana.

| Plik | O czym |
| --- | --- |
| [docs/dieta.md](docs/dieta.md) | Ekran powitalny i cel kalorii, pulpit Diety i limit rzeczy na ekranie, posiłek jak ostatnio, sztuki, „Zjedz palcem”, paragon, etykieta |
| [docs/trening.md](docs/trening.md) | Trening, basen i cardio, progres, Sędzia |
| [docs/baza-produktow.md](docs/baza-produktow.md) | Skąd są produkty i jak odświeżyć bazę |
| [docs/zapis-danych.md](docs/zapis-danych.md) | Gdzie leżą wpisy, kopie, „Podaj” kodem QR |
| [docs/start.md](docs/start.md) | Co wczytuje się przy otwarciu i skąd przychodzi nowa wersja |
| [docs/dotyk.md](docs/dotyk.md) | Klawiatura iPhone'a i liczby przesuwane palcem: dlaczego tak, a nie prościej |
| [docs/wyglad.md](docs/wyglad.md) | Krój pisma, kolory, ikona |
| [docs/testy.md](docs/testy.md) | Jak puszczać testy, tester i co sprawdza każdy z nich |
| [docs/wersja-angielska.md](docs/wersja-angielska.md) | Zamrożona wersja angielska: co wolno zmieniać i jak ją odmrozić |

## Co jest w środku

| Plik | Do czego służy |
| --- | --- |
| `index.html` | Wygląd (CSS ze zmiennymi kolorów) i szkielet strony, który ładuje `ui/app.js` jako moduł |
| `core/` | Rdzeń bez ekranu, do użycia też w testach Node: `util.js` (liczby, daty, teksty), `state.js` (stan `S`, `DEF`, dni, sumy), `foods.js` (baza `BASE`, grupy podmiany, przygotowanie `PREP`, ulubione, `DBV`, Open Food Facts), `trening.js` (`EXLIB`, `PACKS`, silnik progresu, rozgrzewka, krążki, cardio), `cele.js` (cel kalorii i makro ze wzoru), `paragon.js` (paragon, „Kupione ostatnio”), `zdanie.js` (cały posiłek jednym zdaniem), `plan-zdanie.js` (plan treningowy ze zdania albo notatek), `lodowka.js` (posiłek z kupionych rzeczy), `zakupy.js` (lista zakupów), `cwiczenia.js` (stałe numery ćwiczeń), `podaj.js` i `qr.js` (plan albo posiłek w kodzie QR), `stol.js` (święta i imprezy bez liczenia), `dania.js` i `podstawowe.js` (dania domowe i produkty z USDA, składane przez `tools/`), `jezyk.js` (język wersji) |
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
| `vendor/` | Czytnik kodów kreskowych dla iPhone'a z tekstami licencji, oraz modele do paragonów (`vendor/paragon/`). Od 1.18.2 czytnik nie ma zapasowej kopii z CDN (jsDelivr): gdy się nie wczyta, skaner prosi o wpisanie cyfr spod kodu |
| `fonts/` | Fonty Anton, Barlow i Barlow Condensed (woff2, alfabet łaciński z polskimi znakami) z licencją SIL OFL 1.1 |
| `produkty.txt` | Duża baza produktów: ok. 38 tys. produktów sprzedawanych w Polsce, z polskim kodem kreskowym albo z polską nazwą, z wartościami na 100 g |
| `en/`, `i18n/` | Wersja angielska: `en/` składa `node tools/en.js`, tłumaczenia i angielska baza produktów są w `i18n/` |
| `docs/` | Opisy według tematu i zrzuty ekranu do tego README |
| `tools/` | Skrypty, którymi powstaje `produkty.txt`, podgląd dopasowań przygotowania (`prep_check.js`) i grup podmiany (`grp_check.js`) oraz zmiana i sprawdzenie wersji modułów (`wersja.js`) |
| `tests/` | Automatyczne testy: cała aplikacja w przeglądarce (`walkthrough.js`), posiłek jak ostatnio i podmiana składnika (`szablony.js`), sztuki tego samego produktu (`sztuki.js`), Ustawienia i zastrzeżenia (`ustawienia.js`), zapis do pliku w aplikacji na iPhone'a (`zapis.js`), ekran powitalny i cel ze wzoru (`powitanie.js`, `cele.js`) oraz silnik progresu (`progres.js`) |

Moduły importują się nawzajem z tym samym `?v=WERSJA` w adresie, więc telefon nigdy nie złoży aplikacji z nowych i starych plików, a `sw.js` trzyma w pamięci tylko bieżącą wersję. Rdzeń nie dotyka strony (bez `document`), dlatego testy silnika i narzędzia w `tools/` ładują go wprost w Node. W `ui/app.js` są widoki (`vDieta`, `vTrening`, `vWorkout`, `vPostep`), dodawanie jedzenia, baza online, skaner, edytor planu i akcje (`A`).

## Jak wprowadzać poprawki

Strona publikuje się z gałęzi `gh-pages`, a kod źródłowy żyje na `main`, więc każdą zmianę wypycha się na obie naraz: `git push origin main main:gh-pages`. Po minucie lub dwóch zmiana pojawia się w telefonie przy następnym otwarciu aplikacji z internetem. Przy zmianie danych trzeba zachować klucze `fit.v1` i kształt obiektu `S`, żeby stare wpisy dalej się wczytywały.

Po każdej zmianie w `core/`, `platform/` albo `ui/` trzeba podbić wersję jednym poleceniem: `node tools/wersja.js 1.16.0`. Zmienia ono `?v=` we wszystkich importach i w `index.html`, `VER` w `ui/app.js` i `V` w `sw.js`. Bez nowej wersji telefon zostałby przy starych plikach z pamięci. Samo `node tools/wersja.js` sprawdza, że wszędzie jest ta sama wersja i że `sw.js` zna każdy moduł. Nowy moduł trzeba też dopisać do listy `MODS` w `sw.js`.

Aktualizacja w telefonie (od 1.21.2): przy otwarciu i powrocie z tła, najwyżej co 10 minut, aplikacja pyta serwer o numer wersji (`./?u=…`, prosto do sieci). Gdy jest nowsza, service worker pobiera stronę i wszystkie moduły. Dopiero komplet trafia do pamięci, więc przy słabym zasięgu zostaje poprzednia wersja. Potem strona odświeża się sama, chyba że trwa trening, jest otwarty arkusz albo ktoś już dotknął ekranu: wtedy czeka pasek „Nowa wersja gotowa” z „Odśwież” (w trakcie treningu bez paska). Stan jest w Ustawieniach, w O aplikacji. Pierwszy start nowej wersji odkłada wpisy sprzed aktualizacji w IndexedDB (klucz `przed`, trzy ostatnie); przywraca się je w Ustawieniach, w Dane. W aplikacji natywnej (Capacitor) tego nie ma, bo wersje przychodzą z App Store.

### „Co nowego”

Po aktualizacji, która coś dodaje, u góry każdej zakładki stoi karta „Co nowego” (poza trwającym treningiem). Znika po otwarciu albo schowaniu, a `fit.nowe` pamięta, do której wersji nowości są obejrzane. Cała lista jest w Ustawieniach: co doszło, po co i gdzie to jest, a „Pokaż” otwiera to miejsce i obwodzi je ramką. Pasek nad nawigacją prowadzi do następnej rzeczy.

Lista to `core/nowosci.js`. W każdej wersji, w której ktoś zobaczy coś nowego, trzeba dopisać tam wiersz z numerem wersji (`tools/wersja.js` przypomina), a w `NWG` w `ui/app.js` funkcję, która otwiera to miejsce i oddaje selektor do obwiedzenia. Rzeczy widoczne tylko w trakcie treningu nie mają „Pokaż”, wystarczy opis miejsca. Nowe wiersze idą do `POLSKIE`, bo angielska wersja nowości nie dostaje. `node tests/nowosci.js` przechodzi przez każde „Pokaż” i sprawdza, czy rzecz naprawdę widać.
