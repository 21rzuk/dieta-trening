# Zapis danych i „Podaj”

## Zapis danych

Każda zmiana zapisuje się w pamięci urządzenia od razu, w dwóch miejscach naraz (localStorage i IndexedDB), a przy wyjściu z aplikacji w obu powstaje cały dziennik. Co i kiedy wychodzi z telefonu, opisuje „Prywatność” w README. Usunięcie ikony aplikacji usuwa też dane, dlatego w Ustawieniach, w sekcji Dane, jest „Zrób kopię" (plik JSON) i „Wczytaj kopię". Aplikacja sama przypomina o kopii, gdy ostatnia ma ponad tydzień: wieczorem po wpisaniu posiłków, a komuś, kto nie domyka dni, zaraz po posiłku (docs/dieta.md, „Pulpit Diety”).

„Usuń wszystkie dane" (Ustawienia, sekcja Dane) po potwierdzeniu czyści z urządzenia stan w localStorage i IndexedDB i potwierdzenie zastrzeżenia zdrowotnego (wszystkie klucze `fit.*`). Plików aplikacji i bazy produktów nie rusza, bo to nie są dane użytkownika.

W aplikacji na iPhone'a (wersja z Capacitor, w przygotowaniu) dochodzi trzecie miejsce: plik. Zapis robi `platform/store.js` przez wtyczkę Filesystem: najpierw `stan.tmp.json`, potem poprzedni `stan.json` staje się `stan.prev.json`, a nowy plik zajmuje jego miejsce, więc przerwany zapis nie psuje danych. Gdy nowy stan jest ponad dwa razy mniejszy od poprzedniego dużego, stary trafia jeszcze do `stan.duzy.json`. Raz dziennie aplikacja zapisuje kopię `Kopie/dieta-trening-RRRR-MM-DD.json` w Dokumentach (zostaje 14 najnowszych). Przy starcie wygrywa najnowszy poprawny stan z pliku, localStorage i IndexedDB, a pierwszy ekran czeka na plik, więc wyczyszczona przez iOS pamięć przeglądarki nie pokaże pustej aplikacji. Pliki są w folderze Library, który wchodzi do kopii iCloud telefonu; folder bez kopii (`LIBRARY_NO_CLOUD`) to decyzja przed wydaniem. W przeglądarce wszystko działa jak dotąd.

### Żeby nikt nie stracił wpisów

- „Wczytaj kopię” dokłada, a nie podmienia (`polacz` w `core/kopia.js`). Ten sam wpis w dwóch wersjach: wygrywa nowszy. Dzień to lista, więc śniadanie z kopii i obiad z telefonu zostają oba. Wyjątek: gdy dzień w telefonie jest nowszy i ma choć jedną rzecz wspólną z kopią, to ten sam dzień po poprawkach i usunięte rzeczy nie wracają.
- Rzecz, która w kopii leży w innym dniu niż w telefonie („Przenieś do”), zostaje w tym dniu, który zapisano później (`razDziennie`). Inaczej liczyłaby się dwa razy.
- Na telefonie bez wpisów ustawienia bierze się z kopii, choćby ktoś ustawił cel, zanim ją wczytał. Gdzie indziej wygrywają nowsze, a z drugich dochodzi to, czego nie było.
- Nowy stan powstaje na boku i zapisuje się raz, więc przerwanie nie zostawia połowy, a „Cofnij” oddaje stan sprzed.
- Dwie karty z tym samym dziennikiem (Android, komputer) biorą od siebie nowszy zapis (`zInnej` w `platform/store.js`). Wcześniej stuknięcie w starszej kasowało to, co wpisała nowsza.
- Godzina zapisu zawsze rośnie (`po` w `platform/store.js`), także gdy ktoś cofnie zegar w telefonie. Wcześniej wpis zrobiony po cofnięciu miał niższą godzinę niż poprzedni i znikał, gdy telefon od razu zamknął Szlif albo gdy obok była otwarta druga karta.
- Gdy dziennik jest tylko w IndexedDB, a ona otwiera się wolniej niż 8 sekund, wpis zrobiony w tym czasie dochodzi do dziennika, a nie zastępuje go.

Pilnuje tego `tests/kopia.js`: rok danych, uszkodzone i ucięte pliki, przerwanie, dwie karty, zegar cofnięty o dwa dni, rzeczy przeniesione na inny dzień i dziesięć starszych wersji wyjętych z historii gita.

### Zabity w połowie zapisu

iPhone zabija Szlif w tle bez uprzedzenia, czasem w ułamku sekundy po stuknięciu. Każdy sposób zapisu ma wtedy spełnić to samo:

- Po stuknięciu zmiana jest w pamięci, zanim przeglądarka zrobi cokolwiek innego (mikrozadanie). Zegar, choćby na 50 ms, to już zgubiony wpis.
- Jedno stuknięcie to jedna całość. Gdy zmienia trzy rzeczy, a zapisuje je pod trzema kluczami, zabicie pomiędzy nimi zostawia mieszankę: rzecz przeniesiona na inny dzień jest w obu albo w żadnym.
- Samo otwarcie też można przerwać i zacząć od nowa, także w czasie porządków po starszym zapisie.
- Safari zbiera zmiany w localStorage przez pół sekundy i dopiero wtedy idą na dysk (`transactionDuration` w SQLiteStorageArea.cpp WebKitu), a IndexedDB zapisuje swoje osobno i od razu. Dlatego stuknięcie idzie do obu. Po nagłym końcu jedno bywa starsze od drugiego, więc wygrywa nowsze, nigdy „zawsze to samo”.
- Kto otworzy na tej pamięci starszą wersję albo angielską, wpisze tam coś i wróci, ma jedno i drugie.

Pilnuje tego `tests/urwany.js` (`--urwany` w testerze, [testy.md](testy.md#co-sprawdzają)).

### Całość i dopiski

Stuknięcie ma trwać tyle samo po pięciu latach, co pierwszego dnia, dlatego zapisuje tylko to, co zmieniło (`core/zapis.js`, `platform/store.js`):

- **Całość** to cały dziennik jako jeden tekst: klucz `fit.v1` i to samo w IndexedDB pod `state`. Powstaje przy wyjściu z aplikacji (`flushNow`: schowanie w tło, zamknięcie) i po zmianach, o których nie wiadomo dokładnie, czego dotyczą (`persist`: wczytana kopia, paragon, drugi język).
- **Dopiski** to zmiany od ostatniej całości: klucz `fit.z` i to samo w IndexedDB pod `z`, zwykle 1–3 KB. Zapisują się w tym samym stuknięciu, więc nagły koniec niczego nie zabiera. Kto zmienia dane, mówi, co zmienił: `put('workouts',id)`, `del('days',dzień)`, `put('settings')`, `put('lista')` dla całego rodzaju.
- Start czyta z localStorage całość i dopiski, więc ekran nie czeka, a gdy odpowie IndexedDB, bierze z obu miejsc nowszą całość i późniejsze dopiski (`zBazy`). Jedne dopiski wystarczą, bo każde mają wszystko od całości. Wcześniejsze, nałożone na późniejsze, przywróciłyby usuniętą rzecz. Całość w IndexedDB zawsze zeruje `z` w tej samej transakcji, więc dopiski starsze od całości obok znaczą, że zapisała ją wersja, która ich nie zna, i też wchodzą.
- Dopiski nakłada `naloz`. Każdy wpis ma godzinę zmiany (`u`) i wygrywa późniejsza, dlatego dopiski nałożone drugi raz albo na nowszą całość niczego nie psują. Tak samo łączą się dwie otwarte karty.
- Starsza wersja i angielska dopisków nie znają. Gdy ktoś wpisze w nich coś tego samego dnia, ich dzień jest późniejszy, a ostatnich rzeczy nie widział. Dopiski łączą się więc z taką całością jak kopia z innego telefonu (`obok`): zostają rzeczy z obu stron, a usunięta rzecz może najwyżej wrócić.
- Przy otwarciu Szlif sam zmienia tylko jedno: kończy trening porzucony cztery godziny wcześniej. Czeka z tym na IndexedDB (`store.baza`), bo localStorage może nie mieć ostatniej serii, a zmiana zrobiona bez niej byłaby późniejsza i by ją przykryła. Tak samo ma czekać każda następna zmiana, którą Szlif robi sam przy otwarciu.
- Dopóki nie wiadomo, co leży w telefonie (brak `fit.v1`, a IndexedDB jeszcze nie odpowiedziała albo nie działa), zapisują się same dopiski. Całość przykryłaby dziennik, którego jeszcze nie widać.
- Dopiski zrobione w tym czasie leżą osobno, pod „?”. Zwykły dopisek to cały dzień po zmianie, więc powtarza się go na dzienniku. Dzień spod „?” ma samo jabłko, bo śniadania jeszcze nie było widać, dlatego łączy się go z dziennikiem jak kopię z innego telefonu (`doloz`). Odwrotnie jest źle w obie strony: jabłko przykrywa śniadanie, a dawny cel i usunięte rzeczy wracają.
- Jedno stuknięcie to jeden zapis, na końcu stuknięcia (mikrozadanie), choćby zmieniło trzy rzeczy. `flushNow` nie czeka.
- Zmiana bez `put` zniknęłaby po nagłym końcu. Dlatego na komputerze (localhost) każdy zapis porównuje to, co leży w telefonie, z tym, co widać, i test staje na błędzie „zapis bez put”. Testy czytają dziennik przez `zapisane()`: to stan, który wróciłby po nagłym końcu w tej chwili.
- Litery spoza ASCII idą jako `\uXXXX`. Safari liczy wtedy znak za jeden bajt zamiast dwóch. Zmierzone w symulatorze iPhone'a (iOS 26): strona dostaje 5,2 MB, rok wpisów zajmuje 1,1 MB, a po dawnemu zajmował 2,15 MB.
- Gdy całość mimo to się nie mieści, zostaje w IndexedDB, stara znika z localStorage, a klucz `fit.brakm` mówi następnemu startowi, że ma na IndexedDB poczekać. Stuknięcia dalej zapisują się od razu, bo dopiski są małe.
- iPhone potrafi zerwać połączenie z IndexedDB, gdy Szlif leży w tle (zdarzenie `close`). Szlif łączy się wtedy od nowa i zapisuje całość.
- Spisy do szukania i wzory do zdań powstają w tle po otwarciu listy „Dodaj” (`rozgrzej` w `ui/app.js`), po kilka milisekund i w przerwach w pisaniu.

Pilnuje tego `tests/dopiski.js`: 700 losowych zmian z nagłym końcem tuż po zapisie i 300, gdy dziennik mieści się już tylko w IndexedDB, dwie karty, brak miejsca, IndexedDB wolna i zepsuta, cofnięty zegar, powrót do starszej wersji. Do tego po ok. 100 nagłych końców na każdy sposób, w jaki jedno miejsce bywa starsze od drugiego: localStorage sprzed kilku stuknięć, bez całości z wyjścia, IndexedDB sprzed kilku stuknięć. A czasu i miejsca pilnuje `tests/rok.js`: rok zmyślonych wpisów (`tests/rok-dane.js`) na telefonie spowolnionym 4 razy, otwarcie poniżej sekundy, każdy zapis poniżej 100 ms, najwyżej połowa miejsca.

Zmierzone ptaszkiem przy serii po roku wpisów (Chromium, w nawiasie procesor spowolniony 4 razy, mediana z 12, wersja 1.65.0 i 1.66.0): kod zapisu 6,4 i 0,35 ms (30 i 2 ms), z tego połowa to drugie miejsce, do każdego idzie 2,4 KB zamiast 1,1 MB, od stuknięcia do nowej klatki 17 i 16 ms (52 i 27 ms).

Zastrzeżenie zdrowotne (`ZDR` w `ui/app.js`) pokazuje się raz, przy pierwszym uruchomieniu na danym urządzeniu (potwierdzenie w localStorage `fit.zdr`, poza kopią), i stale w Ustawieniach (O aplikacji, Zdrowie). U nowej osoby jest częścią ekranu powitalnego, a u osoby, która ma już wpisy, pokazuje się samo.

Próba w symulatorze iPhone'a (29 grudnia 2026, iOS 26.5, Szlif z ikony na ekranie początkowym): kopia z rokiem wpisów przeszła przez „Zapisz w Plikach” i wróciła na czystym Szlifie co do pola. Zabicie wszystkich procesów w trakcie wczytywania zostawia całość albo stan sprzed. Zabicie tuż po wpisie nie rusza dziennika, ale wpis młodszy niż ok. 0,4 s może przepaść (po 250 ms ginął w 5 z 8 prób, po 400 ms w żadnej z 8), najpewniej dlatego, że zapis nie doszedł jeszcze na dysk; zdarza się to tylko przy nagłym końcu (awaria, rozładowany telefon). Zwykłe zamknięcie zaraz po wpisie: wpis został 12 na 12 razy.

## Podaj: plan albo posiłek z telefonu na telefon

Jedna osoba pokazuje kod QR na ekranie, druga celuje w niego w „+ Dodaj”, „Skanuj”, „Kod” i od razu ma cały plan (bez ciężarów) albo ten sam posiłek, w którym ustawia swoją porcję. Kto nie ma Szlifu, skanuje zwykłym aparatem albo dostaje link. Nie ma konta ani serwera, a kod działa bez internetu.

- Podaje się tam, gdzie rzecz jest: plan w edytorze planu („⋯” obok „Start”, „Podaj plan”), posiłek w „Skanuj”, „Kod”. Na głównych ekranach nic nie doszło.
- Rzecz jest ściśnięta w adresie po znaku `#` (`#P=` w kodzie, `#p=` w linku), a tej części przeglądarka nigdzie nie wysyła. Pakuje i czyta ją `core/podaj.js`, kod rysuje `core/qr.js`, a czyta ten sam czytnik co kody kreskowe.
- Wszystko, co przychodzi, jest obce: `rozbierz` przepisuje tylko znane pola, przycina teksty, odrzuca liczby spoza granic i kody większe niż 60 KB po rozpakowaniu.
- Znane ćwiczenia idą jako numer z `core/cwiczenia.js`. To stały numer ćwiczenia w całym Szlifie i jest w kodach u ludzi, dlatego do listy wolno tylko dopisywać na końcu. Test pilnuje, że numery się nie zmieniły (dawne 99, od 1.51.1 jest ich 155) i że lista ma wszystkie ćwiczenia z podpowiedzi, gotowych planów i zamian.
- Nowy rodzaj rzeczy: wpis w `kr` i `dz` w `core/podaj.js`. Gdy zmienia się kształt starych, trzeba podnieść `FMT`: starsza aplikacja poprosi wtedy o aktualizację.
- Na iPhonie Safari i ikona mają osobną pamięć. Otwarty w Safari link zostaje w adresie, a manifest znika ze strony, żeby ikona dodana do ekranu początkowego zapamiętała adres razem z planem (na prawdziwym telefonie jeszcze niesprawdzone). Kto ma już ikonę, kopiuje link przyciskiem i wkleja go w „Skanuj”.
