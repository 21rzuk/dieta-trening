# Szybkość rysowania

Klatka 60 razy na sekundę trwa 16,7 ms, 120 razy na sekundę 8,3 ms. W tym czasie główny wątek ma obsłużyć dotyk, policzyć widok, zmienić stronę, ułożyć ją i namalować.

Pomiar: `node tests/tester/klatka.js [adres] [spowolnienie] [co]` (co: `zakladki,gramy,ptaszek,zegar,arkusz,stos,dodaj,zakoncz`), zmyślony rok wpisów i 208 treningów, liczy się praca głównego wątku od stuknięcia do oddania klatki. Ten sam komputer potrafi w ciągu godziny zwolnić o połowę, więc starą i nową wersję mierzy się na przemian, a nie z liczbą z tabeli.

## 1.65.0 i po zmianie (2 stycznia 2027, mediany w ms)

| Co | bez spowolnienia | procesor 4 razy wolniejszy |
| --- | --- | --- |
| zakładka Trening | 16,3 → 10,4 | 93 → 50 |
| zakładka Dieta | 6,4 → 6,8 | 33 → 31 |
| puszczenie gramów, bez zapisu, po 14:00 | 12,8 → 6,3 | 49 → 30 |
| ptaszek, bez zapisu | 7,3 → 5,7 | 30 → 25 |
| gramy pod palcem | 1,7 → 1,8 | 8 → 8 |
| przerwa na cały ekran, klatka przy zmianie cyfry (95%) | 14,7 → 7,0 | 109 → 24 |

Bez spowolnienia wszystko mieści się w klatce 60 razy na sekundę. Przy czterokrotnym spowolnieniu mieszczą się gramy pod palcem i zwykła klatka zegara.

## Po 1.67.0: „Dodaj” i „Zakończ trening” (2 stycznia 2027, mediany w ms)

Pierwsze stuknięcie po otwarciu Szlifu, każdy pomiar na świeżej stronie, stara i nowa wersja na przemian.

| Co | bez spowolnienia | procesor 4 razy wolniejszy |
| --- | --- | --- |
| „Dodaj”, pierwszy raz, 45 ulubionych | 48 → 25 | 292 → 131 |
| „Zakończ trening” | 56 → 27 | 361 → 131 |
| zakładka Trening | | 53 → 48 |
| zakładka Dieta | | 31 → 31 |

Cel 16,7 ms dla dwóch pierwszych nie jest osiągnięty. Ile musi zostać i co trzyma resztę:

- **Sama przeglądarka** (style, układ, malowanie nowego arkusza): „Dodaj” ok. 10 ms, „Zakończ” ok. 10 ms, przy spowolnieniu Trening ok. 20, Dieta ok. 20.
- **Pierwsze uruchomienie kodu**: w „Dodaj” zostaje ok. 13 ms na propozycje (5), zwykłe porcje (4), listę i wiersze. Ten sam kod uruchomiony drugi raz trwa kilka razy krócej, więc pomaga tylko mniej kodu i mniej wzorców, nie szybsze pętle. Jeden wzorzec zbiorczy zamiast 132 był za pierwszym razem wolniejszy (43 zamiast 7 ms).
- **„Zakończ”** rysuje w jednej klatce cały Trening pod arkuszem i sam arkusz (ok. 20 ms kodu). Rozłożenie tego na dwie klatki tylko przesunęłoby pracę, więc nie weszło.
- **Cele treningowe**: przeczytanie każdej z 4992 serii raz to 0,1 ms (0,65 za pierwszym razem). Wszystkie 24 ćwiczenia kosztowały 0,96 ms, teraz 0,71, a zakładka liczy tylko te ok. 11, które pokazuje.
- **Dieta**: z 21 ms kodu przy spowolnieniu 10 to układ strony, o który pyta `zakl`, a reszta to napis z zakładką i wstawienie go.

## Co trzyma resztę w 1.67.0

- **Zakładka** to cały nowy ekran. Z 50 ms Treningu ok. 20 to samo ułożenie i namalowanie 250 elementów przez przeglądarkę, ok. 20 liczenie celów dla wszystkich ćwiczeń z planów, reszta to wstawienie ekranu. Druga zakładka trzymana w ukryciu (`content-visibility:hidden`) oszczędziłaby część układania, ale wszystkie `$('.dk')` i `$('.plb')` znajdowałyby jej elementy. `content-visibility:auto` na sekcjach pod ekranem nic nie dało.
- **Ptaszek i gramy** mają jeszcze zapis (ok. 20 ms przy spowolnieniu 4 razy), patrz [zapis-danych.md](zapis-danych.md). Bez niego zostaje jedno układanie, bo `nxShow` musi wiedzieć, gdzie stoi ćwiczenie, i malowanie.
- **Otwarcie zegara** (kilka klatek do ok. 90 ms przy spowolnieniu 4 razy) i **krążki** (18 ms) to malowanie na płótnie. Komputer testowy nie ma karty graficznej, więc robi to procesor. Na iPhonie niezmierzone.

## Zasady

- Widok zwraca napis z całą zakładką, a `ui/rysuj.js` wymienia na stronie tylko elementy, które się różnią. Nie trzeba mówić, co się zmieniło. Element, który ma wejść na ekran od nowa w całości (krążki na plakacie), ma `data-cal`.
- Kto trzyma element z `#v`, sprawdza `isConnected`: zmieniony znika, niezmieniony zostaje.
- Historia treningów: w `razHist(f)` jest czytana raz i ułożona według ćwiczeń. Po wyjściu z `f` nic nie zostaje. W środku nie wolno zmieniać treningów.
- Pytanie o miejsce albo szerokość (`getBoundingClientRect`, `innerWidth`) zaraz po zmianie strony każe ją ułożyć na miejscu. Najpierw wszystkie pytania, potem zmiany.
- Kropki zegara: rysują się prostokąty, w których wielkość kropki zmieniła się o co najmniej 1/8 piksela, czyli tak, że to widać.
- `toLocaleString('pl')` i `localeCompare('pl')` za pierwszym razem kosztują 9 i 6 ms. W widokach są `tys` i `abc` z `core/util.js`.
- Płyty (`dyskografia` w `core/plyty.js`) dokładają się po kolei, a po zmianie treningu cofają tylko do niego. `put('workouts')` musi zmieniać `w.u`, bo po nim widać zmianę.
- Zapis do `scrollTop` też każe ułożyć stronę na miejscu, nawet gdy nic nie przesuwa.
- Długa lista rysuje najpierw to, co mieści ekran, a resztę po tej klatce: `reszta` w „Dodaj”, `dociag` w historii treningów (132 treningi: ok. 20 → 8 ms, potem 13 ms w następnej klatce). Widok „Okładki” tak podzielony był wolniejszy (20 → 24 ms), a mierzenie okładek przed rysowaniem nic nie dało.
