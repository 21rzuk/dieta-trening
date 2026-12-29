# Zapis danych i „Podaj”

## Zapis danych

Wszystko zapisuje się w pamięci urządzenia od razu po każdej zmianie, w dwóch miejscach naraz (localStorage i IndexedDB). Co i kiedy wychodzi z telefonu, opisuje „Prywatność” w README. Usunięcie ikony aplikacji usuwa też dane, dlatego w Ustawieniach, w sekcji Dane, jest „Zrób kopię" (plik JSON) i „Wczytaj kopię". Aplikacja sama przypomina o kopii raz na tydzień.

„Usuń wszystkie dane" (Ustawienia, sekcja Dane) po potwierdzeniu czyści z urządzenia stan w localStorage i IndexedDB i potwierdzenie zastrzeżenia zdrowotnego (wszystkie klucze `fit.*`). Plików aplikacji i bazy produktów nie rusza, bo to nie są dane użytkownika.

W aplikacji na iPhone'a (wersja z Capacitor, w przygotowaniu) dochodzi trzecie miejsce: plik. Zapis robi `platform/store.js` przez wtyczkę Filesystem: najpierw `stan.tmp.json`, potem poprzedni `stan.json` staje się `stan.prev.json`, a nowy plik zajmuje jego miejsce, więc przerwany zapis nie psuje danych. Gdy nowy stan jest ponad dwa razy mniejszy od poprzedniego dużego, stary trafia jeszcze do `stan.duzy.json`. Raz dziennie aplikacja zapisuje kopię `Kopie/dieta-trening-RRRR-MM-DD.json` w Dokumentach (zostaje 14 najnowszych). Przy starcie wygrywa najnowszy poprawny stan z pliku, localStorage i IndexedDB, a pierwszy ekran czeka na plik, więc wyczyszczona przez iOS pamięć przeglądarki nie pokaże pustej aplikacji. Pliki są w folderze Library, który wchodzi do kopii iCloud telefonu; folder bez kopii (`LIBRARY_NO_CLOUD`) to decyzja przed wydaniem. W przeglądarce wszystko działa jak dotąd.

Zastrzeżenie zdrowotne (`ZDR` w `ui/app.js`) pokazuje się raz, przy pierwszym uruchomieniu na danym urządzeniu (potwierdzenie w localStorage `fit.zdr`, poza kopią), i stale w Ustawieniach (O aplikacji, Zdrowie). U nowej osoby jest częścią ekranu powitalnego, a u osoby, która ma już wpisy, pokazuje się samo.

## Podaj: plan albo posiłek z telefonu na telefon

Jedna osoba pokazuje kod QR na ekranie, druga celuje w niego w „+ Dodaj”, „Skanuj”, „Kod” i od razu ma cały plan (bez ciężarów) albo ten sam posiłek, w którym ustawia swoją porcję. Kto nie ma Szlifu, skanuje zwykłym aparatem albo dostaje link. Nie ma konta ani serwera, a kod działa bez internetu.

- Podaje się tam, gdzie rzecz jest: plan w edytorze planu („⋯” obok „Start”, „Podaj plan”), posiłek w „Skanuj”, „Kod”. Na głównych ekranach nic nie doszło.
- Rzecz jest ściśnięta w adresie po znaku `#` (`#P=` w kodzie, `#p=` w linku), a tej części przeglądarka nigdzie nie wysyła. Pakuje i czyta ją `core/podaj.js`, kod rysuje `core/qr.js`, a czyta ten sam czytnik co kody kreskowe.
- Wszystko, co przychodzi, jest obce: `rozbierz` przepisuje tylko znane pola, przycina teksty, odrzuca liczby spoza granic i kody większe niż 60 KB po rozpakowaniu.
- Znane ćwiczenia idą jako numer z `core/cwiczenia.js`. To stały numer ćwiczenia w całym Szlifie i jest w kodach u ludzi, dlatego do listy wolno tylko dopisywać na końcu. Test pilnuje, że numery się nie zmieniły (dawne 99, od 1.51.1 jest ich 155) i że lista ma wszystkie ćwiczenia z podpowiedzi, gotowych planów i zamian.
- Nowy rodzaj rzeczy: wpis w `kr` i `dz` w `core/podaj.js`. Gdy zmienia się kształt starych, trzeba podnieść `FMT`: starsza aplikacja poprosi wtedy o aktualizację.
- Na iPhonie Safari i ikona mają osobną pamięć. Otwarty w Safari link zostaje w adresie, a manifest znika ze strony, żeby ikona dodana do ekranu początkowego zapamiętała adres razem z planem (na prawdziwym telefonie jeszcze niesprawdzone). Kto ma już ikonę, kopiuje link przyciskiem i wkleja go w „Skanuj”.
