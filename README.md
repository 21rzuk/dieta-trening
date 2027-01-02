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
- Posiłek można też powiedzieć: mikrofon na Diecie, a Szlif rozpisuje go na produkty i porcje. Rozumie też garnek dla kilku osób, resztki i wklejony przepis.
- Paragon ze zdjęcia: aplikacja czyta go w telefonie, a kupione rzeczy podpowiada przy dodawaniu posiłku.
- Produktu nie ma w bazie? Wystarczy nazwa, a kalorie i makro podpowiadają się z podobnych produktów, albo zdjęcie tabeli z etykiety.
- Cel kalorii i białka policzony ze wzoru albo własny. Można też nie liczyć kalorii wcale.

**Trening**

- Gotowe plany albo własny, z celem na każdy trening i rozpiską na 12 tygodni, liczoną z tego, co naprawdę zostało zrobione.
- Kilogramy i powtórzenia ustawiane palcem, bez klawiatury. Licznik przerwy, rozgrzewka i krążki na gryf.
- Trening można powiedzieć już po powrocie („ława 80 na 8, 8, 7, reszta jak w planie”). Ćwiczenia mają opisy, a historię da się wczytać z Hevy, Strong i FitNotes.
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
| [docs/szybkosc.md](docs/szybkosc.md) | Ile trwa klatka po stuknięciu, co ją trzyma i jak to mierzyć |
| [docs/zapis-danych.md](docs/zapis-danych.md) | Gdzie leżą wpisy, kopie, „Podaj” kodem QR |
| [docs/start.md](docs/start.md) | Co wczytuje się przy otwarciu i skąd przychodzi nowa wersja |
| [docs/dotyk.md](docs/dotyk.md) | Klawiatura iPhone'a i liczby przesuwane palcem: dlaczego tak, a nie prościej |
| [docs/wyglad.md](docs/wyglad.md) | Krój pisma, kolory, ikona |
| [docs/testy.md](docs/testy.md) | Jak puszczać testy, tester i co sprawdza każdy z nich |
| [docs/wersja-angielska.md](docs/wersja-angielska.md) | Zamrożona wersja angielska: co wolno zmieniać i jak ją odmrozić |

## Co jest w środku

Do czego służy moduł i który test go pilnuje, mówi komentarz na jego początku. Tu jest tylko mapa: `head -n 3 core/*.js ui/*.js platform/*.js` pokazuje resztę.

| Gdzie | Do czego służy |
| --- | --- |
| `index.html` | Wygląd (CSS ze zmiennymi kolorów) i szkielet strony, który ładuje `ui/app.js` jako moduł |
| `core/` | Rdzeń bez ekranu, działa też w Node |
| – dane | `state.js` (stan `S`, `DEF`, dni, sumy), `zapis.js`, `kopia.js`, `util.js` (liczby, daty, teksty), `nowosci.js` („Co nowego”) |
| – baza jedzenia | `foods.js` (`BASE`, przygotowanie, zamienniki, Open Food Facts), `podstawowe.js`, `dania.js`, `swiat.js`, `z-polki.js` (te cztery składają skrypty z `tools/`), `miary.js` (porcje), `szukaj.js`, `zgadnij.js` |
| – posiłek ze zdania | `zdanie.js`, a obok niego rzadsze przypadki: `mowa.js`, `slysze.js`, `notka.js`, `sklad.js`, `czastka.js`, `roznica.js`, `poprawka.js`, `kuchnia.js` i `czesc.js` (garnek), `przepis.js`, `pizza.js`, `napoje.js`, `tluszcz.js`, `moje-miary.js` |
| – propozycje i zakupy | `typowe.js`, `lodowka.js`, `zakupy.js`, `kupione.js`, `stol.js` (święta), `piec.js` (minutnik), `slad.js` i `reguly.js` („Dzień z telefonu”) |
| – zdjęcia i kody | `paragon.js`, `etykieta.js`, `oko.js` (danie ze zdjęcia), `kesy.js` („Zjedz palcem”), `podaj.js` i `qr.js` |
| – cele i liczby | `cele.js`, `trend.js` (waga), `tydzien.js`, `dlaczego.js` |
| – trening | `trening.js` (ćwiczenia, plany, silnik progresu), `cwiczenia.js` (stałe numery), `jak-cwiczenie.js` (opisy), `pierwszy.js`, `nauka.js`, `miesnie.js`, `superseria.js`, `stoper.js`, `historia.js` (Hevy, Strong, FitNotes), `sedzia.js`, `plyty.js` |
| – trening ze zdania | `trening-zdanie.js`, `inaczej.js`, `poprawka-trening.js`, `cardio-zdanie.js`, `superseria-zdanie.js`, `plan-zdanie.js` |
| `platform/` | Telefon: `store.js` (zapis w localStorage i IndexedDB, a w aplikacji Capacitor także w pliku), modele czytające zdjęcia (`paragon-zdjecie.js`, `paragon-watek.js`, `oko.js`, `poza.js`) |
| `ui/` | Ekrany: `app.js` (widoki, arkusze, akcje `A`, Ustawienia `SET`, `VER`), `trening.js`, `karta.js` (propozycje posiłku), `klocki.js` (plan), `pas.js` i `przesun.js` (liczby i wiersze pod palcem), `ruch*.js` (animacje), `okladki.js` i `tasma.js` (płyty) |
| – wczytywane po stuknięciu | `ui/rozumie.js` (zdania), `ui/aparat.js` (zdjęcia), `ui/liczby.js` (wykresy) i inne z [docs/start.md](docs/start.md) |
| `polityka.html` | Polityka prywatności (szkic z polami do uzupełnienia), pokazywana w Ustawieniach, w sekcji O aplikacji |
| `sw.js` | Działanie bez internetu i automatyczne aktualizacje; lista modułów to `MODS` |
| `manifest.webmanifest`, `icons/` | Nazwa, ikona i tryb pełnoekranowy po instalacji |
| `vendor/` | Czytnik kodów kreskowych i modele do zdjęć, z tekstami licencji. Nic nie idzie z CDN |
| `fonts/` | Anton, Barlow i Barlow Condensed (woff2) z licencją SIL OFL 1.1 |
| `produkty.txt` | Duża baza: ok. 38 tys. produktów sprzedawanych w Polsce, wartości na 100 g |
| `en/`, `i18n/` | Wersja angielska, zamrożona na 1.48.0 ([docs/wersja-angielska.md](docs/wersja-angielska.md)) |
| `lot/` | Osobna gra, nie jest częścią Szlifu |
| `docs/` | Opisy według tematu i zrzuty ekranu do tego README |
| `tools/` | Skrypty, którymi powstają bazy produktów i dań, oraz numer wersji (`wersja.js`) |
| `tests/` | Testy, spis w [docs/testy.md](docs/testy.md); `tests/tester/` sam szuka błędów i mówi, czy wolno wgrać wersję |
| `CLAUDE.md`, `.claude/skills/` | Zasady i dwie instrukcje dla Claude: jak sprawdzić zmianę i jak wgrać wersję |

Moduły importują się nawzajem z tym samym `?v=WERSJA` w adresie, więc telefon nigdy nie złoży aplikacji z nowych i starych plików, a `sw.js` trzyma w pamięci tylko bieżącą wersję. Rdzeń nie dotyka strony (bez `document`), dlatego testy silnika i narzędzia w `tools/` ładują go wprost w Node. W `ui/app.js` są widoki (`vDieta`, `vTrening`, `vWorkout`, `vPostep`), dodawanie jedzenia, baza online, skaner, edytor planu i akcje (`A`).

## Jak wprowadzać poprawki

Strona publikuje się z gałęzi `gh-pages`, a kod źródłowy żyje na `main`, więc nową wersję wypycha się na obie naraz: `git push origin main main:gh-pages`. Tuż przed tym, zawsze: `node tests/tester/mozna.js`, które porównuje wersję z tą na serwerze i mówi MOŻNA albo NIE ([docs/testy.md](docs/testy.md)). Wszystkie kroki po kolei są w [.claude/skills/szlif-wgraj/SKILL.md](.claude/skills/szlif-wgraj/SKILL.md). Po minucie lub dwóch zmiana pojawia się w telefonie przy następnym otwarciu aplikacji z internetem. Przy zmianie danych trzeba zachować klucze `fit.v1` i kształt obiektu `S`, żeby stare wpisy dalej się wczytywały.

Przy każdym wydaniu zmienia się numer wersji, jednym poleceniem: `node tools/wersja.js X.Y.Z`. Zmienia ono `?v=` we wszystkich importach i w `index.html`, `VER` w `ui/app.js` i `V` w `sw.js`. Bez nowej wersji telefon zostałby przy starych plikach z pamięci. Samo `node tools/wersja.js` sprawdza, że wszędzie jest ta sama wersja i że `sw.js` zna każdy moduł. Nowy moduł trzeba też dopisać do listy `MODS` w `sw.js`.

Aktualizacja w telefonie (od 1.21.2): przy otwarciu i powrocie z tła, najwyżej co 10 minut, aplikacja pyta serwer o numer wersji (`./?u=…`, prosto do sieci). Gdy jest nowsza, service worker pobiera stronę i wszystkie moduły. Dopiero komplet trafia do pamięci, więc przy słabym zasięgu zostaje poprzednia wersja. Potem strona odświeża się sama, chyba że trwa trening, jest otwarty arkusz albo ktoś już dotknął ekranu: wtedy czeka pasek „Nowa wersja gotowa” z „Odśwież” (w trakcie treningu bez paska). Stan jest w Ustawieniach, w O aplikacji. Pierwszy start nowej wersji odkłada wpisy sprzed aktualizacji w IndexedDB (klucz `przed`, trzy ostatnie); przywraca się je w Ustawieniach, w Dane. W aplikacji natywnej (Capacitor) tego nie ma, bo wersje przychodzą z App Store.

### „Co nowego”

Po aktualizacji, która coś dodaje, u góry każdej zakładki stoi karta „Co nowego” (poza trwającym treningiem). Znika po otwarciu albo schowaniu, a `fit.nowe` pamięta, do której wersji nowości są obejrzane. Cała lista jest w Ustawieniach: co doszło, po co i gdzie to jest, a „Pokaż” otwiera to miejsce i obwodzi je ramką. Pasek nad nawigacją prowadzi do następnej rzeczy.

Lista to `core/nowosci.js`. W każdej wersji, w której ktoś zobaczy coś nowego, trzeba dopisać tam wiersz z numerem wersji (`tools/wersja.js` przypomina), a w `NWG` w `ui/app.js` funkcję, która otwiera to miejsce i oddaje selektor do obwiedzenia. Rzeczy widoczne tylko w trakcie treningu nie mają „Pokaż”, wystarczy opis miejsca. Nowe wiersze idą do `POLSKIE`, bo angielska wersja nowości nie dostaje. `node tests/nowosci.js` przechodzi przez każde „Pokaż” i sprawdza, czy rzecz naprawdę widać.
