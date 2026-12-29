# Wersja angielska

**Od 1.48.0 zamrożona:** działa dalej, ale nie dostaje nowości ani tłumaczeń, a `tools/wersja.js` już jej nie składa. Ma własne kopie modułów (`en/core`, `en/ui`), a wspólne z polską są pliki spoza nich (`vendor/`, `fonts/`, `icons/`, `polityka.html`, `i18n/products-en.txt`) i zapis `fit.v1`. Zmiana kształtu danych albo któregoś z tych plików wymaga więc sprawdzenia `node tests/en-dane.js` i `node tests/en-ekrany.js`. Reszta tego rozdziału opisuje, jak składać ją od nowa, gdyby miała wrócić.

Polski kod jest jedynym źródłem. `node tools/en.js` składa z niego kompletną angielską wersję w katalogu `en/`; nic w `en/` nie poprawiaj ręcznie. Nowy polski tekst bez tłumaczenia zostaje po polsku i wypisuje się z miejscem w kodzie: dopisz go do `i18n/en.json` (klucz to polski tekst, wstawki `{0}`, twarda spacja `~`). `node tools/en.js --sprawdz` kończy się kodem 1, gdy czegoś brakuje.

- Obie wersje czytają ten sam zapis (`fit.v1`). Nazwy z naszych list (ćwiczenia, plany, produkty) zamieniają się w danych przy przejściu na drugi język i wracają bez zmian (`i18n/jezyk.en.js`); nazwy wpisane ręcznie zostają. Zmiana języka: Ustawienia → O aplikacji.
- Produkty do wyszukiwarki: `i18n/products-en.txt`, 40 tys. najczęściej skanowanych z Wielkiej Brytanii, USA, Irlandii, Kanady, Australii i Nowej Zelandii (Open Food Facts, ODbL; `tools/off_filter_en.py`).
- Bez paragonu, posiłku i planu jednym zdaniem, „Z lodówki”, listy zakupów i stołu: te znają tylko polskie nazwy (`POMIN` i `LATKI` w `tools/en.js`). „Kupione ostatnio” zostaje, bo zakupy dodane po polsku są we wspólnych danych, a czytnik zdjęć został dla etykiet. Polityka prywatności na razie po polsku. Jednostki: kg i g.
- Płyty: tytuły i zdania są w słowniku, a reguły liczą się na polskim odpowiedniku nazwy ćwiczenia, więc ten sam trening daje po angielsku tę samą płytę (`node tests/en-dane.js -v` wypisuje tytuły obok siebie).
- Testy: `node tests/en-dane.js` (silnik i zamiana nazw), `node tests/en-ekrany.js` (wszystkie ekrany, zmiana języka, bez internetu).
