---
name: szlif-sprawdz
description: Sprawdza zmianę w Szlifie - które testy puścić po jakiej zmianie, jak je uruchomić i jak czytać wynik. Użyj po każdej zmianie w core/, ui/, platform/, index.html, sw.js albo produkty.txt i gdy ktoś prosi "sprawdź", "przetestuj", "puść testy", "czy działa".
---

# Sprawdź zmianę w Szlifie

Pełny opis testów: `docs/testy.md`. Polecenia z głównego folderu repo.

1. Raz na sesję:

   ```
   export TZ=Europe/Warsaw
   npx http-server -p 8123 -c-1 -s
   ```

   Serwer idzie w tle i musi podawać badany folder. Bez strefy testy padają między północą w Polsce a północą UTC.

2. `node tools/wersja.js` (bez numeru): jeden numer wszędzie i każdy moduł na liście w `sw.js`.

3. Testy tego, co zmieniasz. Tabela „Co puścić po jakiej zmianie” jest w `docs/testy.md`; test modułu często ma tę samą nazwę co plik. Czego nie ma w tabeli: `rg -l nazwa-modułu tests`.

4. Zmiana widoczna na ekranie: ten sam test z `light` i z `dark`, do tego `node tests/budzet.js` i zrzut na 390×844 i 320×568. Obejrzyj go, bo test nie powie, że coś jest brzydkie albo niezrozumiałe.

5. Zanim oddasz gałąź: `node tests/tester/mozna.js --galaz`. Porównuje ją z wersją na serwerze, około 2 minut, za pierwszym razem 3,5.

## Jak czytać wynik

- Liczy się kod wyjścia: 0 dobrze, inny źle. Linie z błędem zaczynają się od `FAIL`.
- Po poprawce puść tylko to, co padło.
- `mozna.js`: 0 MOŻNA, 1 NIE z powodami, 2 NIE WIEM. Kod powodu przyjmij przez `--celowo=KOD` tylko wtedy, gdy zmiana jest naprawdę zamierzona, i napisz, którą przyjmujesz.
- Test, który pada przy wielu naraz, puść sam: `liczby`, `palcem`, `paragon-zdjecie`, `en-ekrany`, `plan-zdanie`, `klawiatura`. `sedzia` i `rok` zawsze same.
- Nie zmieniaj plików w folderze, z którego testy właśnie czytają, i nie rób wtedy `git add -A`.
- Nie luzuj testu ani limitu, żeby przeszedł. Limit w `tests/budzet.js` rośnie tylko z powodem zapisanym obok.

Na koniec napisz, co puszczone, co przeszło i czego nie dało się sprawdzić bez prawdziwego iPhone'a.
