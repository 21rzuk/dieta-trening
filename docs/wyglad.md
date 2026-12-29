# Wygląd

Czarno-biały, w stylu plakatu: nagłówki i duże liczby krojem Anton, przyciski i etykiety wersalikami (Barlow Condensed), zwykły tekst krojem Barlow. Fonty są w `fonts/` (z paczek @fontsource 5.3.1, licencja SIL OFL 1.1) i ładują się z aplikacji, więc telefon nie łączy się z Google Fonts, a teksty wyglądają tak samo bez internetu. Każdy krój ma dwa pliki: podstawowy alfabet łaciński i rozszerzony z polskimi znakami (`unicode-range`). Kolory są tylko w zmiennych CSS na początku `index.html` (`--bg`, `--card`, `--ink`, `--mut`, `--line`, `--edge`), osobno dla trybu jasnego i ciemnego. Test sprawdza, że na żadnym ekranie nie ma koloru poza odcieniami szarości.

Ikona na ekranie początkowym iPhone'a zapisuje się w chwili dodania aplikacji i potem się nie zmienia. Nowa ikona pojawi się dopiero po ponownym dodaniu aplikacji, a usunięcie ikony usuwa dane, więc najpierw trzeba zrobić kopię (Ustawienia, Dane, Zrób kopię), a po ponownym dodaniu ją wczytać.

## Ruch

`ui/ruch.js`: kropki z czarnego pasa to tablica na `<canvas>`, a nie wzór w CSS. Na Diecie ich poziom pokazuje, ile dnia jest zjedzone, w przerwie ile jej zostało, a po stuknięciu w czas układają się w cyfry na cały ekran (`RU.zegar`). Kalorie nowych produktów lecą do koła (`RU.przed` i `RU.po` w `render`), a sztanga w bieżącym ćwiczeniu zakłada krążki razem z kołem ciężaru (`RU.zaloz`). W spoczynku nic się nie liczy, a przy „Ogranicz ruch” wszystko stoi od razu w stanie końcowym.

`ui/ruch2.js`: krążki z całego treningu spadające na stos w podsumowaniu (jedna seria to jeden krążek), rekord ułożony z kropek nad pulpitem serii, usunięty produkt rozsypany w kropki i złożony z powrotem po „Cofnij”, arkusz ściągany palcem w dół oraz kreska pod zakładką. Rekord nie może zasłaniać przycisków serii: kto odhacza szybko, trafiałby w niego zamiast w ptaszek.
