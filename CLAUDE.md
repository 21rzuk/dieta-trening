# Szlif: zasady dla Claude

Dieta i trening w jednej aplikacji na telefon (PWA, po polsku, bez konta i serwera). Zwykły JavaScript w modułach ES, bez frameworka i bez budowania. Ludzie mają w telefonach prawdziwe wpisy, więc utrata danych to najgorszy możliwy błąd.

Najpierw przeczytaj z `docs/` tylko plik, którego dotyczy zmiana; spis jest w [README](README.md#szczegóły-według-tematu). Do czego służy moduł, mówi komentarz na jego początku.

## Zasady aplikacji

- Ma być szybko i prosto: najlepsza zmiana skraca wpisanie posiłku albo serii. Najpierw propozycja na jedno stuknięcie, potem liczba przesuwana palcem, na końcu klawiatura.
- Częste rzeczy na dole ekranu, w zasięgu kciuka. Nowa rzecz na dziś staje w kolejce `dodatek()` w `ui/app.js`, a nie jako nowa karta lub pasek. Limitów przycisków i słów pilnuje `tests/budzet.js`: gdy pada, najpierw coś zdejmij.
- Tylko czerń, biel i szarości, kolory wyłącznie ze zmiennych CSS w `index.html`. Propozycja aplikacji ma przerywaną obwódkę, rzecz wpisana pełną.
- Teksty krótkie, po polsku, bez form zależnych od płci. Przycisk mówi, co zapisze i dokąd („+ Śniadanie”). Nie powtarzaj tego, co widać obok, i nie dawaj szarego wstępu pod tytułem.
- Pisz „Wpisy zostają w telefonie”, nigdy „wszystko zostaje”: szukanie online wysyła nazwę albo kod do Open Food Facts.

## Czego nie wolno

- Zmieniać kluczy `fit.*` i kształtu obiektu `S` tak, żeby stare wpisy przestały się wczytywać. Kto zmienia dane, mówi, co zmienił: `put` albo `del` ([docs/zapis-danych.md](docs/zapis-danych.md)).
- Radzić usunięcia ikony z telefonu bez kopii: kasuje wszystkie wpisy.
- Poprawiać czegokolwiek w `en/`: wersja angielska jest zamrożona na 1.48.0 ([docs/wersja-angielska.md](docs/wersja-angielska.md)). Folder `lot/` to osobna gra, nie ruszaj.
- Dodawać danych prawdziwych osób. Repo jest publiczne: w testach, zrzutach i opisach tylko zmyślone wpisy, sklepy i liczby.
- Ręcznie edytować plików generowanych: `core/dania.js`, `core/swiat.js`, `core/podstawowe.js`, `core/z-polki.js`, `core/oko-dania.js`, `produkty.txt` i `baza.txt` (`node tools/baza.mjs` po każdej zmianie `produkty.txt`) powstają skryptami z `tools/`.
- Wgrywać (push na `main` albo `gh-pages`), gdy nikt o to nie prosił. Bez `push -f`.

## Kod

- `core/` nie dotyka strony (bez `document`) i działa w Node. `platform/` to telefon i zapis, `ui/` ekrany.
- Importy mają `?v=WERSJA`. Numer zmienia tylko `node tools/wersja.js X.Y.Z` przy wydaniu; nowy plik `.js` dopisz do `MODS` w `sw.js`. `ui/start.js` składa z modułów `node tools/start.mjs` (robi to też `tools/wersja.js`), nie zmieniaj go ręką i nie dołączaj do gałęzi, którą ktoś inny scali (składa go wydający): `docs/start.md`.
- Rzadko używana rzecz nie idzie do importów na górze `ui/app.js`, tylko wczytuje się po stuknięciu ([docs/start.md](docs/start.md)).
- Pole do pisania dostaje `focus()` w tym samym stuknięciu, inaczej iPhone nie wysunie klawiatury. Każdy `fetch` ma limit czasu.
- Szukaj przez `rg`: `.ignore` pomija `en/`, `i18n/`, `vendor/`, `lot/`, `produkty.txt` i `baza.txt` (z nimi: `rg --no-ignore`).

## Praca

- Po zmianie: skill `szlif-sprawdz`. Wydanie wersji: skill `szlif-wgraj`.
- Nowe zachowanie dostaje test, a nowy test wiersz w [docs/testy.md](docs/testy.md). Opis techniczny idzie do `docs/`, nie do README.
- Klawiatury, drgań, aparatu i dyktowania na prawdziwym iPhonie testy nie widzą. Powiedz wprost, że to niesprawdzone.
