# Szybki start i nowe wersje

## Co wczytuje się przy otwarciu

Przy otwarciu idzie tylko to, co widać na Diecie i w Treningu, około 750 KB kodu zamiast 1,6 MB. Reszta dochodzi po pierwszym stuknięciu, także bez internetu, bo `sw.js` trzyma w pamięci telefonu komplet plików:

| Część | Plik | Kiedy |
| --- | --- | --- |
| Rozumienie wpisanych i mówionych zdań, szukanie | `ui/rozumie.js` | „Dodaj”, mikrofon, „Powiedz plan” |
| Paragon, etykieta, zdjęcie jedzenia | `ui/aparat.js` | „Skanuj”, aparat |
| Wykres wagi, „Tydzień”, siła a jedzenie | `ui/liczby.js` | arkusz „Waga”, liczby w Kalendarzu, podsumowanie treningu |
| Historia z innych aplikacji | `core/historia.js` | wczytanie pliku |
| „Zjedz palcem” | `core/kesy.js`, `ui/kesy.js` | porcja produktu z rysunkiem |

Zasady dla nowego kodu:

- Rzecz używana rzadko nie trafia do importów na górze `ui/app.js`. Dostaje swój plik i `potem(plik, wez)`: pierwsze wywołanie wczytuje, następne oddają to samo. Gdy się nie uda, aplikacja mówi o tym i próbuje przy następnym stuknięciu.
- Każda taka część eksportuje `VER` (zmienia go `tools/wersja.js`), a jej plik stoi w `MODS` w `sw.js`.
- Pole do pisania musi dostać `focus()` w tym samym stuknięciu, bo inaczej iPhone nie wysunie klawiatury. Dlatego arkusz otwiera się od razu, a na rozumienie czeka dopiero wynik.
- `ROZ` mówi, czy rozumienie zdań już jest. Kto woła je poza arkuszem „Dodaj”, sprawdza `ROZ` albo czeka na `rozum()`.

Pilnuje tego `tests/start.js`: najwyżej 800 KB kodu przy otwarciu, żadnej rzadkiej części bez stuknięcia, pierwsze użycie każdej części bez internetu i komunikat, gdy części nie da się wczytać.

Zmierzone na telefonie spowolnionym 4 razy, z rokiem wpisów (1.51.1, potem ta wersja): otwarcie 0,95 i 0,63 s, przy serwerze odpowiadającym po 5 sekundach 3,4 i 0,6 s, pierwsze „Dodaj” 0,25 i 0,09 s, mikrofon 0,22 i 0,10 s.

## Skąd przychodzi nowa wersja

Strona i kod idą zawsze z pamięci telefonu, bez pytania serwera. Nowa wersja dochodzi obok:

1. Przeglądarka pobiera nowy `sw.js`, a on komplet plików. Gdy czegoś brakuje, zostaje poprzednia wersja i następna próba.
2. Aplikacja sprawdza numer po otwarciu i po powrocie na ekran (`upCheck` w `ui/app.js`).
3. Gdy nikt jeszcze niczego nie dotknął, strona odświeża się sama. W trakcie treningu, pisania albo z otwartym arkuszem czeka, a na dole jest „Odśwież”.

Po wydaniu wersji pierwsze otwarcie pokazuje więc przez chwilę poprzednią.

Otwarta strona poprzedniej wersji może jeszcze potrzebować swojej rzadkiej części, dlatego:

- `sw.js` trzyma moduły bieżącej i poprzedniej wersji (numer poprzedniej leży w `./poprzednia`), a starsze kasuje.
- Pliku starszego od siebie nigdy nie bierze z sieci: pod starym numerem leży tam już nowy kod.
- `potem` porównuje `VER` części z wersją strony (`taSama`). Dwóch wersji naraz nie wolno mieszać, bo każda miałaby własną kopię danych.

Pilnuje tego `tests/aktualizacja.js`.
