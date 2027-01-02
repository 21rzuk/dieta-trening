---
name: szlif-wgraj
description: Wydaje nową wersję Szlifu krok po kroku - numer, "Co nowego", testy, próba mozna.js, push na main i gh-pages, sprawdzenie publikacji. Użyj tylko, gdy ktoś wprost prosi o wgranie, wydanie albo opublikowanie wersji ("wgraj", "wydaj 1.58.0"), nigdy po samej poprawce w kodzie.
---

# Wgraj nową wersję Szlifu

Push trafia do telefonów prawdziwych ludzi. Wersję wydaje jedna osoba albo jeden wątek naraz; jeśli ktoś inny właśnie wydaje, oddaj mu swoją gałąź zamiast wgrywać.

1. **Zbierz zmiany.** `git fetch origin main`, potem commity pojedynczo (cherry-pick) albo scalenie gałęzi. Cudze zmiany w `en/` pomiń, bo jest zamrożone. Commit z gałęzi na innym numerze wersji weź z podmienionym numerem (`git show COMMIT | sed 's/v=1\.67\.0/v=1.68.0/g' | git apply -3 --index`, potem `git commit -C COMMIT`), inaczej każdy import jest konfliktem. Konflikt w `ui/start.js` nic nie znaczy: weź dowolną stronę i puść `node tools/start.mjs`. Sprawdź, że nie zostały znaczniki konfliktu: `git grep -n '^<<<<<<< '`, i że każdy plik się czyta: `for f in core/*.js ui/*.js platform/*.js; do node --input-type=module --check < $f || echo $f; done` (dwie takie same nazwy w jednym pliku kładą całą aplikację).

2. **Numer.** Nowe pliki `.js` dopisz do `MODS` w `sw.js`, potem `node tools/wersja.js X.Y.Z` (składa też `ui/start.js`, z którego otwiera się Szlif na serwerze; po każdej późniejszej poprawce w kodzie `node tools/start.mjs` jeszcze raz). Po zmianie `produkty.txt` i po zmianie tego, jak Szlif czyta litery albo rdzenie słów (`nz`, `stem`, `sama`, `slowaN`), puść `node tools/baza.mjs`; bez tego pada `tests/spis.js`. Podmieniony `baza.txt` albo plik z `vendor/` musi też dostać nowy numer (`DBV`, `PV`, `OV`, `DV`), inaczej telefony zostaną przy starym.

3. **„Co nowego”**, gdy ktoś zobaczy coś nowego: wiersz w `core/nowosci.js` i w `POLSKIE`, cel w `NWG` w `ui/app.js`, miejsce w `GDZIE` w `tests/nowosci.js`. Najwyżej cztery wiersze na wersję, tytuł zaczyna się od tego, co można zrobić.

4. **Testy.** Wszystkie z `docs/testy.md`, w `light` i `dark` (skill `szlif-sprawdz` mówi, jak). Po zmianie kształtu danych także `tests/en-dane.js` i `tests/en-ekrany.js`. Równolegle puść próbę w symulatorze iPhone'a (`dym.js`, jak: `docs/testy.md`), a nowy gest albo pole do pisania sprawdź tam własnym scenariuszem. Gdy się nie da, powiedz to przed wgraniem.

5. **Ostatnia próba, zawsze:** `node tests/tester/mozna.js`. Przy NIE napraw powód. `--celowo=KOD` tylko dla zmiany zamierzonej. Przy kodzie 2 (NIE WIEM) puść jeszcze raz, nie wgrywaj.

6. **Push** na `main` i `gh-pages` naraz, bez `-f`, a do tego na `claude/wersja-NNNN` (do niej można wrócić) i `claude/nastepna` (od niej zaczynają inni):

   ```
   git fetch origin main
   git merge-base --is-ancestor origin/main HEAD && git push origin HEAD:main HEAD:gh-pages HEAD:refs/heads/claude/wersja-NNNN HEAD:refs/heads/claude/nastepna
   ```

   Gdy pierwszy warunek nie przejdzie, na `main` jest coś, czego tu nie ma: scal `origin/main` i wróć do kroku 4.

7. **Sprawdź publikację:** `gh api 'repos/21rzuk/dieta-trening/actions/runs?per_page=2' --jq '.workflow_runs[]|[.name,.status,.conclusion]|@tsv'`. „pages build and deployment” ma skończyć się `success`, zwykle po minucie lub dwóch.

8. **Napisz**, co weszło, prostym językiem i z numerem wersji, oraz czego nie sprawdzono na prawdziwym iPhonie. Po wgraniu pierwsze otwarcie przez chwilę pokazuje poprzednią wersję, to normalne.

Gdy coś poszło źle: nie cofaj przez `push -f` ani niższy numer, bo telefony nie pobiorą niższej wersji. Cofnij zmianę przez `git revert`, daj wyższy numer i przejdź te same kroki.
