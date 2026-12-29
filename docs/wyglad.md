# Wygląd

Czarno-biały, w stylu plakatu: nagłówki i duże liczby krojem Anton, przyciski i etykiety wersalikami (Barlow Condensed), zwykły tekst krojem Barlow. Fonty są w `fonts/` (z paczek @fontsource 5.3.1, licencja SIL OFL 1.1) i ładują się z aplikacji, więc telefon nie łączy się z Google Fonts, a teksty wyglądają tak samo bez internetu. Każdy krój ma dwa pliki: podstawowy alfabet łaciński i rozszerzony z polskimi znakami (`unicode-range`). Kolory są tylko w zmiennych CSS na początku `index.html` (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--edge`), osobno dla trybu jasnego i ciemnego. Test sprawdza, że na żadnym ekranie nie ma koloru poza odcieniami szarości.

Ikona na ekranie początkowym iPhone'a zapisuje się w chwili dodania aplikacji i potem się nie zmienia. Nowa ikona pojawi się dopiero po ponownym dodaniu aplikacji, a usunięcie ikony usuwa dane, więc najpierw trzeba zrobić kopię (Ustawienia, Dane, Zrób kopię), a po ponownym dodaniu ją wczytać.

## Ruch

`ui/ruch.js` to wspólny materiał: siatka kropek na `<canvas>`, litery z kropek i zdarzenia. Każdy ruch stoi w osobnym pliku `ui/ruch-*.js` i nie zna pozostałych, więc można go wyjąć: plik, import w `ui/app.js`, wiersz w `sw.js`, style w `index.html`, test `tests/ruch-*.js`. W spoczynku nic się nie liczy, a przy „Ogranicz ruch” wszystko stoi od razu w stanie końcowym.

`ui/ruch-kropki.js`: kropki z czarnego pasa to tablica, a nie wzór w CSS. Na Diecie ich poziom pokazuje, ile dnia jest zjedzone, w przerwie ile jej zostało.
`ui/ruch-lot.js`: kalorie nowych produktów lecą z wiersza do koła, a koło i białko dochodzą do nowych wartości.
`ui/ruch-sztanga.js`: sztanga w bieżącym ćwiczeniu zakłada krążki razem z kołem ciężaru, zamiast zdania „Na stronę gryfu”.
`ui/ruch-zegar.js`: stuknięty czas przerwy układa się z kropek w cyfry na cały ekran.
`ui/ruch-stos.js`: w podsumowaniu jedna seria to jeden krążek, który spada na stos i daje się rzucać.
`ui/ruch-rekord.js`: nowy rekord układa się z kropek nad pulpitem serii.
`ui/ruch-pyl.js`: usunięty produkt rozsypuje się w kropki, a „Cofnij” składa go z powrotem.
`ui/ruch-arkusz.js`: arkusz wjeżdża i daje się ściągnąć palcem w dół. Na iPhonie `preventDefault` musi paść od pierwszego ruchu w dół, inaczej system zabiera gest.
`ui/ruch-kreska.js`: kreska pod zakładką przeciąga się na drugą stronę.

Nowy ruch to osobny plik i osobny commit.
