# Wygląd

Czarno-biały, w stylu plakatu: nagłówki i duże liczby krojem Anton, przyciski i etykiety wersalikami (Barlow Condensed), zwykły tekst krojem Barlow. Fonty są w `fonts/` (z paczek @fontsource 5.3.1, licencja SIL OFL 1.1) i ładują się z aplikacji, więc telefon nie łączy się z Google Fonts, a teksty wyglądają tak samo bez internetu. Każdy krój ma dwa pliki: podstawowy alfabet łaciński i rozszerzony z polskimi znakami (`unicode-range`). Kolory są tylko w zmiennych CSS na początku `index.html` (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--edge`), osobno dla trybu jasnego i ciemnego. Test sprawdza, że na żadnym ekranie nie ma koloru poza odcieniami szarości.

Ikona na ekranie początkowym iPhone'a zapisuje się w chwili dodania aplikacji i potem się nie zmienia. Nowa ikona pojawi się dopiero po ponownym dodaniu aplikacji, a usunięcie ikony usuwa dane, więc najpierw trzeba zrobić kopię (Ustawienia, Dane, Zrób kopię), a po ponownym dodaniu ją wczytać.

## Szlif z zamkniętymi oczami (VoiceOver)

Kto nie widzi ekranu, przesuwa palcem od rzeczy do rzeczy, a iPhone czyta nazwę każdej na głos. Pilnuje tego `tests/czytnik.js`, a na wszystkich ekranach `--glos` w testerze ([testy.md](testy.md#co-sprawdzają)).

- `aria-label` zastępuje to, co widać na przycisku, więc powtarza liczby i słowa z ekranu. Przycisk, którego napis mówi wszystko, go nie potrzebuje.
- Sama liczba dostaje jednostkę („300 kcal”, „18–29 lat”), a przycisk powtarzany w każdym wierszu to, czego dotyczy („Dodaj od razu 150 g: Ryż”, „Pokaż: Kalendarz”).
- Arkusz nazywa się tak jak jego nagłówek (`id="sht"`). `spod()` w `ui/app.js` wyłącza wszystko, co leży pod nim: samo `aria-modal` działa w Safari dopiero wtedy, gdy w oknie stoi kursor.
- Ikona ma `aria-hidden="true"`. Obraz, który coś mówi, ma `role="img"` i podpis. Kropki z `ui/ruch.js` są zawsze schowane przed czytnikiem, więc podpis na nich nic nie daje: czas na dużym zegarze przerwy mówi przycisk, na którym stoi kursor.
- Kilka liczb, które razem znaczą jedno (makro na górze Diety), to jedna rzecz z `role="img"` i jednym zdaniem. Bez tego czytnik zatrzymuje się na każdej liczbie i na każdym „/” osobno.
- Skrót z ekranu („Nd”, „2 sty”, „Węgl.”) w podpisie jest całym słowem. Napis, który CSS zamienia na wielkie litery, iPhone dostaje wielkimi literami, a krótkie takie słowa czytnik potrafi literować.

Nazwy i role zgadzają się z tym, co widzi symulator iPhone'a (Safari na iOS 26, styczeń 2027). Z włączonym VoiceOverem na prawdziwym iPhonie nikt jeszcze nie słuchał.

## Ruch

`ui/ruch.js` to wspólny materiał: siatka kropek na `<canvas>`, litery z kropek i zdarzenia. Każdy ruch stoi w osobnym pliku `ui/ruch-*.js` i nie zna pozostałych, więc można go wyjąć: plik, import w `ui/app.js`, wiersz w `sw.js`, style w `index.html`, test `tests/ruch-*.js`. W spoczynku nic się nie liczy, a przy „Ogranicz ruch” wszystko stoi od razu w stanie końcowym.

Nowy ruch to osobny plik i osobny commit.
`ui/ruch-zegar.js`: stuknięty czas przerwy układa się z kropek w cyfry na cały ekran.
`ui/ruch-stos.js`: w podsumowaniu jedna seria to jeden krążek, który spada na stos i daje się rzucać.
`ui/ruch-arkusz.js`: arkusz wjeżdża i daje się ściągnąć palcem w dół. Na iPhonie `preventDefault` musi paść od pierwszego ruchu w dół, inaczej system zabiera gest.

