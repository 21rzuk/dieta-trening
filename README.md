# Dieta i trening

Prosta aplikacja na telefon: licznik kalorii i makro oraz dziennik treningu siłowego. Działa w przeglądarce, instaluje się na ekranie początkowym iPhone'a i po instalacji otwiera się jak zwykła aplikacja, także bez internetu.

## Instalacja na iPhonie

1. Otwórz https://21rzuk.github.io/dieta-trening/ w Safari.
2. Dotknij Udostępnij, potem „Do ekranu początkowego".
3. Od tej chwili otwieraj aplikację z ikony. Dane z ikony i z Safari są osobne, więc korzystaj tylko z ikony.

## Gdzie są dane

Wszystko zapisuje się w pamięci urządzenia od razu po każdej zmianie, w dwóch miejscach naraz (localStorage i IndexedDB). Nic nie jest wysyłane na serwer. Usunięcie ikony aplikacji usuwa też dane, dlatego w Ustawieniach jest „Zrób kopię" (plik JSON) i „Wczytaj kopię". Aplikacja sama przypomina o kopii raz na tydzień.

## Co jest w środku

| Plik | Do czego służy |
| --- | --- |
| `index.html` | Cała aplikacja: wygląd (CSS) i logika (JavaScript) w jednym pliku, podzielona komentarzami na sekcje |
| `sw.js` | Działanie bez internetu i automatyczne aktualizacje |
| `manifest.webmanifest`, `icons/` | Nazwa, ikona i tryb pełnoekranowy po instalacji |
| `vendor/` | Czytnik kodów kreskowych dla iPhone'a |
| `produkty.txt` | Duża baza produktów: ok. 25 tys. produktów sprzedawanych w Polsce, z wartościami na 100 g |
| `promocje.json` | Wybrane promocje spożywcze z gazetek Lidla i Biedronki, aktualizowane dwa razy w tygodniu |
| `tools/` | Skrypty, którymi powstaje `produkty.txt` |
| `tests/` | Automatyczny test całej aplikacji |

Sekcje w `index.html`: baza produktów (`BASE`), biblioteka ćwiczeń i gotowe plany (`EXLIB`, `PACKS`), stan i zapis, widoki (`vDieta`, `vTrening`, `vWorkout`, `vPostep`), dodawanie jedzenia, baza online, skaner, edytor planu, akcje (`A`).

## Baza produktów

Szukanie przeszukuje po kolei: własne produkty i ostatnio jedzone rzeczy, wbudowaną listę ok. 220 typowych produktów i dań (`BASE`), a potem plik `produkty.txt`. Wielkość liter i polskie znaki nie mają znaczenia. Kod kreskowy też najpierw szuka w telefonie, więc znane produkty skanują się bez internetu.

`produkty.txt` to wyciąg z [Open Food Facts](https://world.openfoodfacts.org): produkty z krajem sprzedaży Polska i pełnymi makro, po odsianiu wpisów, w których kalorie nie zgadzają się z białkiem, tłuszczem i węglowodanami. Zawiera informacje z Open Food Facts, udostępnione na licencji [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/); sam plik jest udostępniony na tej samej licencji. Odświeżenie:

```
curl -sS https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/en.openfoodfacts.org.products.csv.gz | gunzip | python3 tools/off_filter.py > pl.tsv
python3 tools/off_clean.py pl.tsv produkty.txt RRRR-MM-DD
```

Po podmianie pliku trzeba zmienić `DBV` w `index.html`, żeby telefony pobrały nową wersję.

Produkty spoza tej bazy można znaleźć online w Open Food Facts. Odczyt po kodzie kreskowym jest otwarty i sprawdzony na żywej bazie. Wyszukiwanie po nazwie działa na opublikowanej stronie, ale serwer potrafi odmówić go anonimowym klientom z niektórych sieci i wtedy aplikacja mówi o tym wprost. Każdy produkt dodany z bazy online zostaje w telefonie.

## Promocje

`promocje.json` zawiera ręcznie przepisane promocje z gazetek (sklep, cena, daty, warunki typu Lidl Plus albo Moja Biedronka), a przy każdej pozycji fragmenty nazw do dopasowania (`k`, wykluczenia w `x`) i typowe makro na 100 g (`m`), z których liczy się cena 100 g białka. Aplikacja pokazuje na ekranie Dieta promocje na rzeczy, które jadłeś w ostatnich 30 dniach, a gdy takich nie ma, najtańsze źródła białka. Dopasowanie liczy się w telefonie. Przeterminowane pozycje znikają same.

## Trening

Gotowe plany siedzą w tablicy `PACKS` w `index.html`: każde ćwiczenie to nazwa, liczba serii i zakres powtórzeń, a trening może mieć stały dzień tygodnia. Przy starcie treningu aplikacja podpowiada ciężar z poprzedniego razu. Gdy we wszystkich seriach wyszła górna liczba powtórzeń, proponuje `STEP` kg więcej (domyślnie 2,5) i wraca na dół zakresu.

## Jak wprowadzać poprawki

Strona publikuje się z gałęzi `gh-pages`, a kod źródłowy żyje na `main`, więc każdą zmianę wypycha się na obie naraz: `git push origin main main:gh-pages`. Po minucie lub dwóch zmiana pojawia się w telefonie przy następnym otwarciu aplikacji z internetem. Przy zmianie danych trzeba zachować klucze `fit.v1` i kształt obiektu `S`, żeby stare wpisy dalej się wczytywały. Po większej zmianie warto podbić `VER` w `index.html`.

## Test

```
npx http-server -p 8123 -c-1
node tests/walkthrough.js light
```

Test przechodzi całą ścieżkę: dodanie jedzenia z bazy wbudowanej i online, skan kodu z podstawionej kamery, trening, ponowne otwarcie, utratę jednej kopii danych, tryb offline oraz kopię zapasową z wczytaniem na czystym urządzeniu.
