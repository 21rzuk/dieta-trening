# Szlif w symulatorze iPhone'a

Gałąź tylko do testów, bez kodu aplikacji. GitHub Actions uruchamia symulator iPhone'a, otwiera Szlif w WKWebView na pełnym ekranie (jak z ikony)
i wykonuje `scenariusz.js` prawdziwym dotykiem (XCUITest). Wyniki (zrzuty, `log.txt`) trafiają na gałąź `claude/ios-wyniki`.

- Nowy scenariusz: zmień `scenariusz.js` i wypchnij. Działający pilot sam go zauważy (co 4 s) i odda nowe wyniki; `stan.json` ma numer commitu scenariusza.
- Gdy żaden pilot nie działa (żyje do 60 minut), zmień też `start.txt`, a ruszy nowy przebieg (ok. 4 minuty do pierwszych wyników).
- Plik `koniec` w gałęzi zatrzymuje pilota.
- Dane w scenariuszach są zmyślone, bo repozytorium jest publiczne.
