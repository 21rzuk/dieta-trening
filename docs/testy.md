# Testy

Serwer stoi w tle przez cały czas i podaje badany folder. Strefa jest potrzebna, bo między północą w Polsce a północą UTC testy liczyłyby inny dzień niż aplikacja.

```
export TZ=Europe/Warsaw
npx http-server -p 8123 -c-1 -s            # w osobnym oknie albo w tle
node tests/walkthrough.js light            # jeden test; drugi raz z dark
node tools/wersja.js                       # numer wszędzie ten sam, sw.js zna każdy moduł
node tests/tester/mozna.js                 # przed każdym wgraniem: MOŻNA albo NIE, około 2 minut
node tests/tester                          # pełny tester
```

Kod wyjścia 0 znaczy, że przeszło. Testy bez przeglądarki pomijają `light` i `dark`. Wszystkie naraz, po cztery (kilkanaście minut na czterech rdzeniach):

```
mkdir -p /tmp/szlif && ls tests/*.js | xargs -n1 basename -s .js \
 | grep -vxE 'rok-dane|dlaczego-osoby|zwykly-dzien|ruch-pomoc|stuk|dzien|sedzia|rok|bez-sieci|aktualizacja|en-ekrany|paragon-zdjecie|liczby|palcem|plan-zdanie|klawiatura' \
 | xargs -P4 -I{} sh -c 'timeout 200 node tests/{}.js light > /tmp/szlif/{}.txt 2>&1 || echo "PADŁ {}"'
```

Sześć pierwszych nazw to pliki pomocnicze, nie testy. Reszta idzie potem po jednym, bo przy zajętym komputerze pada bez powodu: `for t in sedzia rok bez-sieci aktualizacja en-ekrany paragon-zdjecie liczby palcem plan-zdanie klawiatura; do node tests/$t.js light || echo "PADŁ $t"; done`.

Do 4 rano Szlif pokazuje jeszcze miniony dzień ([dieta.md](dieta.md#powrót-do-szlifu)). Test, który sprawdza „dziś” na zwykłym zegarze, zaczyna się od `require('./dzien')`: puszczony nocą dostaje strefę, w której jest rano. Czy nowy test tego potrzebuje, pokaże `TZ=` ze strefą, w której właśnie jest noc.

## Próba w symulatorze iPhone'a

Chrome nie pokaże błędów klawiatury, dotyku ani tego, jak iOS zamyka stronę. Na gałęzi `claude/ios-safari` leży mała aplikacja z WKWebView i testem XCUITest. GitHub Actions uruchamia ją na macOS w symulatorze (bez konta Apple), a ona naprawdę stuka, pisze na klawiaturze iOS, wychodzi na ekran początkowy i zamyka Szlif.

1. Wypchnij wersję na `claude/wersja-NNNN` i wpisz tę nazwę do `galaz.txt` na `claude/ios-safari`.
2. Do `scenariusz.js` skopiuj `dym.js` (stała próba przed każdym wgraniem: zdanie, gramy palcem, usuń i cofnij, porcja, waga, cały trening, ponowne otwarcie) albo własny scenariusz, zmień `start.txt` i wypchnij. Budowa trwa 6–15 minut, próba minutę, a potem maszyna do 50 minut czeka na następny `scenariusz.js`.
3. Wynik jest na gałęzi `claude/ios-wyniki`: `log.txt` i zrzuty. Ostatni wiersz mówi „KONIEC … źle 0”.

Drgań, aparatu i ikony na ekranie początkowym tak się nie sprawdzi.

## Co puścić po jakiej zmianie

Co dokładnie sprawdza test, mówi komentarz na jego początku. Nowy test dopisz do tej tabeli.

| Zmiana | Testy |
| --- | --- |
| Cokolwiek na ekranie | `walkthrough`, `budzet` (limit przycisków i słów, krótkie napisy na przyciskach w jednym wierszu, krój), `pulpit`, `zaczepki` (co Szlif wysuwa sam, najwyżej jedna rzecz dziennie), `ciecia`, `duza-czcionka`, `komunikaty`, `podpowiedz`, `uwagi`, `czytnik` (co usłyszy ktoś z VoiceOverem) |
| Posiłek ze zdania | `zdanie`, `zdanie-kcal`, `wartosci`, `bez-przecinkow`, `litery`, `nazwa`, `zdrobnienia`, `slysze`, `wzor` (reguły budzące się na swoje słowo), `na-oko`, `sklad`, `niedojedzone`, `notka`, `notatki`, `pisownia` (to samo zdanie z kropką, z Notatek, z datą, godziną i numerami), `roznica`, `poprawka`, `poprawki-listy`, `sprawdz`, `menu`, `napoje`, `tluszcz`, `moje-miary`, `dania-z`, `dzien-zdaniem`, `dzien-lista`, `przyklady`, `samo-kcal`, `jak-zwykle`; do tego dwie próby `zdania.mjs` i `przecinki.mjs` niżej |
| Garnek, przepis, resztki | `kuchnia`, `kuchnia-app`, `czesc`, `domowe-dni`, `przepis` |
| Baza produktów, szukanie, porcje | `szukaj`, `spis`, `literowki`, `lista-szukania`, `porcje`, `miejsca`, `zgadnij`, `wartosci`, `kesy` |
| Lista dnia, „Dodaj”, propozycje posiłku | `szablony`, `sztuki`, `poprawki`, `dopisz`, `posilek-tytul`, `pora-obiadu`, `drugie-sniadanie`, `lodowka`, `zakupy`, `stol`, `piec`, `przesun`, `na-dzis` (powrót rano i po godzinie, arkusz otwarty na noc, wpisy między północą a 4 rano), `niezapisane` (arkusz zamknięty przypadkiem), `szkic` (iPhone zamknął Szlif w tle w połowie pisania) |
| Zdjęcia, paragon, kody | `paragon`, `paragon-zdjecie`, `zamowienie`, `etykieta`, `oko`, `podaj` |
| „Dzień z telefonu” | `slad`, `reguly`, `slady-app` |
| Cel kalorii, waga, tydzień | `cele`, `po-przerwie` (waga po świętach, wpisanych i nie, po chorobie i długim weekendzie), `cel-wpisy`, `powitanie`, `trend`, `waga-palcem`, `tydzien`, `dlaczego`, `na-pewno` |
| Silnik progresu i plan | `progres`, `nauka`, `pierwszy`, `nastepny`, `przegrane`, `z-planu`, `klocki`, `plan-zdanie`, `partie` |
| Trening na ekranie | `ekran-trening`, `serie`, `cale-cwiczenie`, `zrobione`, `niezrobione`, `zamiana`, `superseria`, `stoper`, `przerwa-krok`, `koniec-przerwy`, `ptaszek-tempo`, `kciuk`, `gotowe-po-treningu`, `sam-trening`, `cwiczenia`, `jak-cwiczenie`, `plyty`, `sedzia` |
| Trening ze zdania | `trening-zdaniem`, `trening-bez-przecinkow`, `trening-poprawka`, `inaczej`, `superseria-zdanie`, `cwiczenia`, `pisownia` |
| Rysowanie ekranu, `ui/rysuj.js` | `plyty-po-kolei` (płyty dokładane i cofane jak liczone od zera), `rysuj` (ekran po każdej zmianie taki, jakby powstał od nowa), pomiar: `node tests/tester/klatka.js`, granice: [szybkosc.md](szybkosc.md) |
| Gest, liczba pod palcem, klawiatura, animacja | `palcem`, `liczba-palcem`, `liczby`, `przesun`, `klawiatura`, `ruch-arkusz`, `ruch-stos`, `ruch-zegar` |
| Zapis, kopia, kształt danych | `zapis`, `dopiski` (co wraca po nagłym końcu), `urwany` (telefon zabija Szlif w połowie zapisu), `kopia`, `rok`, `historia`, `en-dane`, `en-ekrany` |
| Start, nowa wersja, brak sieci | `start`, `pierwszy-raz` (nowa osoba, kod się spóźnia albo urywa), `pierwsze-slowo`, `zajeta-strona`, `start-plik` (jeden plik startu, jak na serwerze), `aktualizacja`, `bez-sieci` (ok. 3 minuty) |
| Ustawienia, „Co nowego”, prywatność | `ustawienia`, `nowosci`, `podsluch` (co wychodzi z telefonu) |

## Co sprawdzają

`tests/walkthrough.js` przechodzi całą ścieżkę: dodanie jedzenia z bazy wbudowanej i online, skan kodu z podstawionej kamery, trening, ponowne otwarcie, utratę jednej kopii danych, tryb offline oraz kopię zapasową z wczytaniem na czystym urządzeniu.

`tests/tester/` szuka błędów i niewygód (ok. 8 minut, na słabszym komputerze `--rowno=3`), puszczany przed każdą wersją. Sam stawia serwer, więc niczego nie trzeba wcześniej uruchamiać, a `--folder=/inna/wersja` bada inną wersję niż ta obok, `--start=en/` angielską. `--poziom=3` zwiedza tylko to, do czego dochodzi się w tylu stuknięciach, `--lekko` robi samą mapę ekranów i przycisków. Czas aplikacji stoi, dopóki tester go nie przesunie (`zegar.js`), więc ten sam przebieg daje ten sam wynik. Za każdym razem sprawdza też, czy każdy moduł stoi na liście w `sw.js` (`pliki.js`): moduł spoza listy to pusty ekran bez internetu. Części można puszczać osobno (`--tylko=zadania`, kilka po przecinku):

- `ekrany`: tester sam znajduje ekrany, stuka każdy przycisk i sprawdza, czy reaguje, czy nic go nie zasłania, czy „Cofnij” cofa wszystko i czy szybkie drugie stuknięcie nie włącza czegoś obok (`ekrany.js`). Niewygody mierzy na najmniejszym iPhonie: pola dotyku, kontrast, ucięty tekst (`strona.js`). Nie zna układu, więc przebudowa ekranów go nie psuje; dla nowego pola z tekstem warto dopisać przykład w `wpisy.js`. Tam też leży schowek: to, co ktoś by skopiował dla każdego przycisku „Wklej…” (paragon, notatka „Ślady”, link). Bez tego tester zatrzymuje się na „Telefon nie dał wkleić” i całego ekranu za tym przyciskiem nie widzi. Telefon ma wcięcia prawdziwego iPhone'a (pasek stanu u góry, kreska na dole), więc widać też to, co chowa się pod pulpitem na nieprzewiniętej stronie. Nie liczy tam tego, co leży tylko pod komunikatem (za 6 s znika), ani ekranu, na którym pulpit ucina wiersz albo ramkę, bo to już pokazuje, że jest dalej. Miejsca widoczne tylko przy pewnych danych (przegląd celu, link od znajomego) otwierają osoby z `osoby.js`. Przyciski, do których nikt nie doszedł, są wypisane na końcu: dopisz wtedy osobę z danymi, przy których je widać, i drogę do nich (`start`; `['#q','tekst']` to wpisany tekst, `siec:false` telefon bez internetu). Kilka osób osobno: `--tylko=ekrany --osoba=nauka,zakupy`. `--czas=140` kończy zwiedzanie po tylu sekundach i wypisuje, na ile dróg zabrakło czasu.
- `--glos` z częścią `ekrany` czyta każdy ekran tak, jak czytnik ekranu (`glos.js`): rzecz bez nazwy, sama liczba, kilka różnych przycisków o tej samej nazwie, podpis, który gubi liczbę z przycisku, okno bez nazwy i rzeczy pod otwartym oknem. Wszystkie usłyszane nazwy są potem w `glos.txt` w folderze wyniku: warto je przeczytać, bo nazwy dziwnej, ale niepustej, tester nie złapie. Zasady nazw: [wyglad.md](wyglad.md#szlif-z-zamkniętymi-oczami-voiceover).
- `--stuk=glos` stuka tak, jak VoiceOver na iPhonie (`AccessibilityObject::press` w WebKicie): początek i koniec dotyku w tej samej chwili, bez zdarzeń wskaźnika, a potem klik bez miejsca palca. Po nowym geście puść `--tylko=ekrany --osoba=wszystko --czas=140 --stuk=glos`: przycisk, który działa tylko pod prawdziwym palcem, wyjdzie jako martwy.
- `--ruch=mniej` to telefon z włączonym „Ogranicz ruch”. Po zmianie w animacjach (`ui/ruch*.js`, `ui/przesun.js`, `ui/kesy.js`) puść `--tylko=ekrany --osoba=wszystko --czas=140 --ruch=mniej`.
- `--zasieg=brak` (samolot) i `--zasieg=wisi` (piwnica: sieć przyjmuje pytanie i milczy) idą z każdą częścią: Szlif otwiera się raz z siecią, service worker zbiera wszystko, a potem sieć znika. Tester pilnuje wtedy, żeby nic nie kręciło się dłużej niż 30 s zegara aplikacji, i wypisuje, o co prosił sieć. Na 1.61.3 z poprawkami 0 błędów: `brak` u pięciu osób, `wisi` u jednej (czytniki zdjęć czekają na prawdziwym zegarze, więc ich 20 s sprawdza `tests/bez-sieci.js`). Po zmianie w `sw.js`, we wczytywaniu po stuknięciu albo po nowym pytaniu do sieci puść `--tylko=ekrany --osoba=wszystko --czas=140 --zasieg=wisi`.
- `--urwany` idzie z każdą częścią i po każdym stuknięciu zabija Szlif w każdej chwili, w której coś szło do pamięci (`urwany.js`). Na pamięci z tej chwili otwiera go w drugim telefonie i porównuje wpisy. Nie zna sposobu zapisu: widzi tylko, co i kiedy idzie do localStorage i IndexedDB. Zasady, których pilnuje, są w [zapis-danych.md](zapis-danych.md#zabity-w-połowie-zapisu). `--pelna=300`: w telefonie mieści się już tylko 300 znaków więcej. `--pozniej=5`: ktoś otwiera Szlif dopiero po pięciu godzinach, gdy porzucony trening kończy się sam. `--powrot=1.65.0` (numer wersji z serwera albo folder): co kilka chwil ktoś otwiera na tej pamięci starszą wersję (angielską zawsze), wpisuje coś i wraca, a wtedy ma być wszystko sprzed wyjścia i to, co wpisane tam. Po zmianie w zapisie puść poza `tests/urwany.js` także `--tylko=miesiac --dni=8 --urwany --powrot=…`, po jednej osobie (`--osoba=dieta`, `wszystko`, `nowa`), bo cała trójka trwa kilka minut.
- `ekrany` pilnują też zasad ustalonych przy wcześniejszych zgłoszeniach (`zasady.js`): zakładka na dole tylko przełącza pasek, stuknięta drugi raz go zwija, „Start” nie znika z Treningu, karta z propozycją wpisuje całość i daje „Cofnij”, „Dzień z telefonu” niczego nie wpisuje przed „Zapisz”. Nowa zasada to jeden wpis: których stuknięć dotyczy i co ma być prawdą. Warto ją dopisać razem z poprawką, bo złamana jest błędem i zatrzymuje wgranie.
- `zadania`: 17 codziennych rzeczy liczonych w stuknięciach (`zadania.js`). Każda ma cel sprawdzany w zapisie i listę znanych dróg, liczy się najkrótsza. Gdy po przebudowie żadna nie działa, tester sam szuka nowej i wypisuje ją gotową do wklejenia. Jedno zadanie ze śladem i zrzutem: `--tylko=zadania --zadanie=waga`.
- `pola`: minus, przecinki i za dużo zer w każdym polu na liczbę.
- `losowo`: pięć wymyślonych osób (`osoby.js`) klika i wpisuje byle co; cztery mają udawanego iPhone'a (`iphone.js`): klawiaturę zakrywającą dół ekranu i przełącznik drgania na przyciskach. `--ziarno=2` prowadzi inną drogą, `--kroki=1000` dłuższą, `--dzien=2026-12-24` w inny dzień, a `--tekst=23` z „Większym tekstem” z Ustawień iPhone'a (17 to zwykły).
- `zapis`: uszkodzony zapis nie może zostawić pustego ekranu.
- `miesiac`: cztery tygodnie życia trzech osób, dzień po dniu (`miesiac.js`, półtorej minuty). Telefon wraca z kieszeni zamiast otwierać się od nowa (`__Z.skok` w `zegar.js`), wieczorem zostaje byle jaki ekran, a rano ma być nowy dzień. Po każdej rzeczy tester zagląda do zapisu: zmienił się tylko dzień na ekranie, przycisk zapisał tyle, ile na nim stało, kółko zgadza się z listą, „Cofnij” oddaje to, co było, także po przejściu na inny dzień, a porzucony trening nie traci serii. Od 1.61.1 co jakiś czas iPhone zamyka Szlif w połowie pisania (tekst ma wrócić, i to raz) i zaraz po zapisaniu (nic nie może wrócić do dodania drugi raz); `--bez-zamykania` to wyłącza, a reszta miesiąca jest wtedy taka sama. Puszczaj po każdej zmianie w tym, który dzień jest na ekranie, w szkicu (`fit.szkic`), w „Cofnij”, w propozycjach i w kończeniu treningu. `--stara=/folder` sprawdza aktualizację na żywych wpisach: pierwsze dwa tygodnie mijają na starszej wersji, a potem ten sam telefon dostaje nową i żaden wpis nie może się zmienić; puść ją po zmianie zapisu albo wczytywania. `--ziarno=2` to inny miesiąc, `--dni=7` tydzień, `-v` wypisuje, ile czego było. Nowa rzecz, którą ludzie robią codziennie, to jedna funkcja w `R` i jedno miejsce w planie dnia na końcu pliku.

Wynik to liczba błędów, niewygód i drobiazgów, lista ekranów i przycisków, które zniknęły albo doszły, oraz `tests/tester/wynik/raport.html` ze zrzutami. Wszystko jest porównane z `ostatni.json`; kod wyjścia 1 oznacza nowy błąd. Po wgraniu wersji `node tests/tester --zapisz` ustawia nowy punkt odniesienia. Części puszczone osobno (`OUT=a node tests/tester --tylko=zadania,zapis,losowo`, `OUT=b … --tylko=ekrany,pola`) składa w jeden raport `node tests/tester --razem=a,b`, też z `--zapisz`. Osobę dołożoną później (`--osoba=nauka`) `--po=b` prowadzi tylko tam, gdzie nie był jeszcze nikt z części `b`: kilkanaście sekund zamiast trzech minut. Klawiatury, aparatu i drgań prawdziwego iPhone'a tester nie widzi.

### Tempo: ile pracy kosztuje każde stuknięcie

`node tests/tester/tempo.js /stara /nowa` stuka wszystko, do czego da się dojść w trzech stuknięciach, na koncie z rokiem zmyślonych wpisów, i ciągnie palcem każdą liczbę. Wypisuje najcięższe stuknięcia i to, co w nowej wersji zwolniło albo przyspieszyło. Podejrzane o zwolnienie mierzy jeszcze do czterech razy; kod 1, gdy któreś zostanie. Jeden folder: sama lista. Po zmianie w jednym miejscu wystarczy `--tylko=tick,add`, a `--skad` mówi, które wiersze kodu za tę pracę odpowiadają. Nie puszczaj razem z innymi testami.

- **klatka**: czas procesora głównego wątku od palca do narysowanego ekranu. Na iPhonie z ekranem 120 Hz klatka trwa 8,3 ms. To komputer, nie telefon, więc porównuj wersje, a nie liczbę z limitem.
- **elementy** „od nowa na zmienione” i **zapis** „znaków na zmienione”: ile pracy poszło na darmo. Te liczby nie zależą od komputera. Ptaszek, który zmienia jeden kafelek, a rysuje od nowa 300 elementów, ma 300 na 10.
- **układ 2×**: strona liczona dwa razy w jednym stuknięciu. Zwykle kod pyta o położenie czegoś, co sam przed chwilą zmienił.

### Bliźniaki: ten sam ekran w starej i nowej wersji

`node tests/tester/blizniaki.js /stara /nowa` otwiera dwa telefony z tymi samymi zmyślonymi wpisami i tą samą godziną, daje obu te same losowe stuknięcia i po każdym porównuje cały ekran, co do znaku, a co 30 stuknięć także wpisy. Puść po każdej zmianie, która ma tylko przyspieszyć: rysowania, zapisu, wczytywania części po stuknięciu. Sześć osób po 120 stuknięć trwa niecałą minutę; `--osoba=nauka,telefon` bierze rzadsze, a `--kroki=170 --ziarno=2` prowadzi dłuższą, inną drogą. Kod 1, gdy coś się różni; zamierzona różnica pokazuje się raz, z drogą, która do niej prowadzi.

Nie widzi kolorów ani położenia, tylko to, co stoi na stronie, wpisane liczby, kursor w polu i przewinięcie. Osobno wypisuje ruchy, których w starej wersji nie było: element, który teraz zostaje, zamiast powstać od nowa, potrafi zacząć się przesuwać.

### Silnik Safari: `tests/safari`

Te same testy, bez zmian w ich kodzie, na WebKicie z Playwrighta, bo ludzie mają iPhone'y, a reszta tego pliku chodzi w Chrome. Robi to maszyna GitHuba (w kontenerze jest tylko Chrome): w `tests/safari/start.txt` wpisz nazwy testów albo „wszystkie” i wgraj tę zmianę na gałąź, która stoi w `branches` w `.github/workflows/safari.yml`. Rusza tylko po zmianie `start.txt`, nigdy na `main`, idzie na ośmiu maszynach i trwa 3–5 minut. Zawsze kończy się na zielono, a wynik czyta `node tests/safari/wyniki.js` (ostatni bieg na tej gałęzi; z nazwą testu wszystkie jego błędy, z `--zdjecia=FOLDER` ekrany z chwili błędu). W logu są wiersze: `##W` test i liczba sprawdzeń, `##F` wiersz z błędem, `##E` koniec wypisu testu, który stanął, `##S` ostatnie stuknięcia, `##I` zdjęcie ekranu z chwili błędu (base64).

W `start.txt` mogą też stać: `-nazwa` (pomiń ten test), `tester:ekrany:nowa` i `tester:zadania,zapis,losowo` (tester z `--tylko` i `--osoba`, dalsze opcje po dwukropkach: `tester:miesiac:dieta:--dni=8:--urwany`; `##T` to jego wynik) oraz `zdania` (wszystkie zdania o jedzeniu w jednej wersji, do porównania z tym, co to samo polecenie wypisze w Chrome: `node tests/tester/zdania.js FOLDER - --wszystkie > PLIK`, potem `wyniki.js zdania --zdania=PLIK`). Na 1.61.1 oba silniki przeczytały wszystkie 5891 zdań tak samo.

Testy proszą Playwrighta o Chrome'a, a `NODE_PATH` podstawia im `tests/safari/playwright/index.js`. On oddaje WebKit i dokłada to, czego WebKitowi na Linuksie brakuje: palec prowadzony krok po kroku, aparat z jednym nieruchomym obrazem, głos, brak internetu (milknie serwer), a testom aktualizacji pamięć na dysku, jak w telefonie. Nowy test nie musi nic o tym wiedzieć.

Czego ten bieg nie powie: jak działa prawdziwy dotyk, klawiatura, drgania i aparat iPhone'a. Do tego jest symulator i telefon. Te sprawdzenia nie przejdą tam nigdy, a aplikacja jest w porządku:

- `duza-czcionka`: „teksty rosną o 35%”, bo WebKit na Linuksie nie zna `-webkit-text-size-adjust`.
- `serie`: trzy w części „komputer z klawiaturą”, bo Safari z myszą nie zostawia liczby zaznaczonej po kliknięciu.

`walkthrough`, `etykieta` i `podsluch` idą bez service workera (z nim WebKit nie pokazuje Playwrightowi zapytań strony), więc ich sprawdzenia bez internetu nic tam nie mówią. Pilnuje ich `bez-sieci`.

Test, który pada raz na jakiś czas, wpisz kilka razy w tym samym wierszu, także z opcją: `bez-sieci:--tylko=10,11 bez-sieci:--tylko=10,11`. Testy nie mogą wychodzić do prawdziwej bazy online: jej adresy maszyna kieruje do siebie (`/etc/hosts` w `safari.yml`), nowy adres w aplikacji trzeba tam dopisać.

Tak wyszły dwie rzeczy, których Chrome nie pokazuje: część aplikacji urwana przy pierwszym otwarciu nie dawała się już wczytać ([start.md](start.md)), a aktualizacja stawała, gdy pamięć zgubiła plik, który już doszedł (`install` w `sw.js`, przypadek 17 w `bez-sieci`).

### Przed wgraniem: `node tests/tester/mozna.js`

Jedno polecenie porównuje folder, w którym leży, z tym, co jest na serwerze (`origin/gh-pages`), i kończy się słowem MOŻNA (kod wyjścia 0), NIE z powodami (1) albo NIE WIEM, gdy czegoś nie dało się sprawdzić (2). Trwa około dwóch minut, a za pierwszym razem na danym komputerze trzy i pół, bo bada też starą wersję; wyniki trzyma w folderze tymczasowym, więc ten sam kod drugi raz odpowiada od razu.

Mówi NIE, gdy:

- telefony nie dostaną wersji w całości: numer nie jest wyższy, moduł nie stoi w `sw.js`, podmieniona `baza.txt` albo plik z `vendor/` ma stary numer (`DBV`, `PV`, `OV`), aktualizacja ze starej wersji albo start bez internetu nie działa (`proby/stara-nowa.js`),
- na main są zmiany, których tu nie ma, więc wgranie by je cofnęło,
- coś zniknęło bez słowa: rzecz z wpisanego zdania (`zdania.js`, trzy tysiące zdań z `zdania.txt` i list testów w prawdziwej aplikacji; gdy rozumienie zdań się nie zmieniło, co szóste), przycisk albo ekran, produkt z bazy, plik,
- z tego samego zdania wychodzi inna rzecz i o wiele inne kalorie (o 30% i 60 kcal),
- nowa nazwa na naszej liście jedzenia zabiera zwykłe słowo: po dodaniu „Ciasta Snickers” samo „snickersa” dawało kawałek ciasta. Sprawdza każde słowo z każdej nowej nazwy, samo i odmienione,
- przybyło ruchów: codzienne zadanie jest dłuższe albo przycisk stoi o stuknięcie dalej od startu,
- przycisk przestał reagować, choć w starej wersji reagował, albo jest złamana zasada z `zasady.js`,
- drugie szybkie stuknięcie (po 120 ms, w to samo miejsce) coś zmienia. Idzie przez każdy przycisk z codziennych zadań i zamykanie arkuszy, razem około 130 stuknięć, na telefonie wąskim i zwykłym (`--tylko=dwa-razy`). Tak wyszło na jaw, że „Start” zmieniał pierwszą serię z 8 na 7, ale tylko na wąskim,
- jest nowy błąd, martwy albo zasłonięty przycisk (ekrany do trzech stuknięć od startu, zadania, uszkodzony zapis, 500 losowych stuknięć).

Każdy powód ma kod. Gdy zmiana jest zamierzona: `--celowo=a1f3,07bc`; wystarczy inny szczegół, a kod też będzie inny i trzeba spojrzeć jeszcze raz. `--galaz` sprawdza gałąź przed oddaniem do scalenia (numer może być jeszcze stary). Ekrany, na których przybyło przycisków albo słów, i zdania, które wychodzą inaczej, ale niczego nie gubią, stoją pod „Do wiadomości”, a całość w pliku podanym na końcu wydruku. Pełny `node tests/tester` zwiedza dalej i jako dwanaście osób.

Czy zapis zmienia posiłek: `node tests/tester/pisownia.js [folder] [ile zdań] [ziarno]` bierze zdania z `zdania.txt` i czyta każde w dwudziestu odmianach (kropka na końcu, twarde spacje, obrazek, wielkie litery, wiersze z numerami). Puść po zmianie w `core/notka.js`, `core/util.js` albo w polu „Dodaj”, z innym ziarnem niż ostatnio.

Same zdania w dwóch wersjach: `node tests/tester/zdania.js /stara /nowa "barszcz z łyżką ziemniaków"`. Po dopisaniu jedzenia do `core/`: to samo z `--nowe`, wtedy pokazuje, co wychodzi z każdego słowa nowych nazw.

Sześć prób w `tests/tester/proby` sprawdza to, czego klikanie nie pokaże, każda w kilka sekund, na dowolnym folderze z wersją:

- `stara-nowa.js /stara /nowa`: w telefonie jest prawdziwa stara wersja, na serwerze pojawia się nowa, a potem znika internet. Wpisy zostają, zakładki i szukanie działają (z `en/` po angielsku).
- `stare-wersje.js [--czesc=1/2]`: to samo z każdą dawną wersją, jaka była na serwerze (sama wyjmuje je z `origin/gh-pages`), i z dwoma miesiącami wpisów porównanymi co do grama. Mówi, przy którym otwarciu przychodzi nowa. Trzy minuty w Chrome. Puszczaj przed wydaniem, które zmienia `sw.js`, start albo kształt zapisu, i wtedy także na silniku Safari (`stare-wersje:1/8` do `stare-wersje:8/8` w `start.txt`). 30 grudnia 2026: 66 wersji, od 1.15.0 do 1.61.0, wszystkie dochodzą w obu przeglądarkach.
- `terminy.mjs /wersja`: 30 tysięcy dni na sześciu planach, z opuszczonymi i odrobionymi treningami. Obiecane „jutro, …” ma się zgadzać z tym, co jest nazajutrz.
- `kolejka.js /wersja`: czy do listy zakupów da się dojść w każdy dzień tygodnia i o każdej porze. Na dole Diety stoi jedna rzecz naraz, więc jedna może na cały dzień zasłonić drugą (tak było w 1.40.0 przed 14:00).
- `zdania.mjs /stara /nowa`: po każdej zmianie w `core/zdanie.js`. Każda nazwa z podstawowej bazy ma się dać wpisać tak samo jak przedtem, sama i obok innych, a z tysiąca zdań z list wypisuje te, które wychodzą inaczej.
- `przecinki.mjs /stara /nowa`: też po każdej zmianie w `core/zdanie.js`. iPhone przy dyktowaniu po polsku nie stawia przecinków, więc prawie 29 tysięcy zdań idzie z przecinkami i bez, a wypisane są te, które bez przecinków wychodziły tak samo, a już nie wychodzą (na 1.44.1 przed poprawką „szklanka mleka owsianego banan” dawała dwa mleka).
- `przeglad-celu.mjs /wersja`: wszystkie zdania, jakie przegląd celu mówi czterem tysiącom wymyślonych osób, do przeczytania jednym ciągiem.

`tests/etykiety.js` czyta ponad 500 zdań z nazwami z opakowań (`tests/etykiety.txt`: zdanie i to, co ma wyjść), a potem w przeglądarce sprawdza listę „Dodaj”: wiersz i „+” mają tyle gramów, ile padło, marka ze smakami to jeden produkt, a baza online dostaje nazwę bez ilości. Po zmianie w `core/paczka.js`, w `opakowanie` (`core/zdanie.js`) albo w `tools/polka-wybor.txt` dopisz tam zdanie.

`tests/szablony.js` wpisuje wymyślone poprzednie dni i sprawdza propozycje na górze listy „Dodaj” (karty, kalorie, wpis jednym stuknięciem, „Zamień:”, „Cofnij”, cały dzień) oraz podmianę składnika (zamienniki z tej samej grupy i w tym samym stanie, te same gramy i miejsce na liście, wyszukiwarka, iPhone SE bez przewijania).

`tests/lista-szukania.js` pilnuje, żeby litera w „Dodaj” rysowała najpierw wiersze, które mieści ekran, a resztę zaraz po tej klatce: ta sama lista i kolejność, stuknięcie w daleki wiersz bierze właściwy produkt, przewinięta lista nie skacze. Dlaczego tak: [start.md](start.md), „Litera w szukaniu”.

`tests/literowki.js` sprawdza szukanie z jedną pomyłką w słowie („kurcak”, „serek wejski”): podobne nazwy pokazują się tylko wtedy, gdy zwykłe szukanie nic nie znajdzie, a jego wyniki i kolejność zostają bez zmian.

`tests/porcje.js` sprawdza podstawowe produkty z USDA (liczba, kształt, brak duplikatów, szukanie bez polskich znaków) i zwykłe porcje (sztuka, łyżeczka, ręczna zmiana gramów, edycja zapisanej pozycji, miary przy kilku takich samych sztukach).

`tests/podaj.js` ustawia obok siebie dwa telefony: aparat drugiego widzi przekrzywiony i drżący zrzut ekranu pierwszego, a kod czyta prawdziwy czytnik. Do tego 4000 zepsutych kodów, obcy tekst, link u kogoś bez Szlifu, Safari i ikona na iPhonie oraz przejście między polską a angielską wersją.

`tests/kesy.js` sprawdza „Zjedz palcem”: rysunek i wagę części dla kilkudziesięciu produktów, a potem prawdziwe zdarzenia dotyku: stuknięcia, pociągnięcia, oddawanie, dokładkę, pole z liczbą, zapis i poprawianie wpisu, przypadkowy dotyk zaraz po otwarciu arkusza, strzałki na klawiaturze oraz napisy na trzech szerokościach ekranu.

`tests/ustawienia.js` sprawdza zastrzeżenie zdrowotne przy pierwszym uruchomieniu, fonty z aplikacji (bez połączeń z Google, polskie znaki), sekcję O aplikacji (polityka prywatności z `polityka.html`, kontakt i wydawca jako pola do uzupełnienia, Zdrowie, Źródła danych i licencje z tekstami licencji), ostrzeżenie przy celu poniżej 1200 kcal i „Usuń wszystkie dane" (localStorage i IndexedDB, dane nie wracają po ponownym otwarciu).

`tests/powitanie.js` sprawdza ekran powitalny (trzy kroki, propozycja 2550 kcal dla mężczyzny 30 lat, 180 cm, 77,1 kg, redukcja, jak u działu żywieniowego, zapis profilu, wagi i planu), pominięcie, osobę poniżej 18 lat, „Policz ze wzoru” w Ustawieniach, nowy plan bez „do nadrobienia” w pierwszym tygodniu i z nim od następnego.

`tests/paragon.js` sprawdza czytanie tekstu z paragonu (zmyślone zakupy; także nazwy i ceny osobno), ekran sprawdzenia, ręczny wybór, „Kupione ostatnio”, „+”, Cofnij, pamięć poprawek i znikanie po terminie.

`tests/sztuki.js` sprawdza wiersz ze sztukami (stos, liczba od 5, sumy), „Sztuki − +” w arkuszu, gramy, zamianę i usuwanie całego wiersza z Cofnij, dodanie kilku sztuk naraz, „3× Jajko” w „Jak wczoraj” oraz górę ekranu z wcięciem iPhone'a (nagłówek pod paskiem stanu).

`tests/zapis.js` sprawdza zapis do pliku na udawanej wtyczce Filesystem, w Node i w przeglądarce: pierwszy zapis, `stan.prev.json`, zabezpieczenie dużego stanu w `stan.duzy.json`, kopie dzienne (zostaje 14), odczyt z pliku po wyczyszczeniu pamięci przeglądarki (pierwszy ekran już z danymi), przerwany zapis, „Usuń wszystkie dane” razem z plikami oraz zwykłą przeglądarkę bez wtyczki.

`tests/sam-trening.js` sprawdza osobę, która tylko trenuje (bez celu kalorii i jedzenia w ostatnich 4 tygodniach): aplikacja otwiera się na Treningu, przypomnienie o kopii jest w Treningu, Kalendarz liczy tygodnie z treningiem i nie pokazuje kalorii. Przy wpisanym jedzeniu albo celu nic się nie zmienia.

`tests/serie.js` ustawia kilogramy i powtórzenia w serii palcem (dotyk przez CDP, więc działa `touch-action`): kroki w górę i w dół, okienko i wiersz stojące w miejscu, gdy palec przejeżdża przez cały ekran, ten sam wynik przy szybkim i wolnym ruchu, przytrzymanie, stuknięcie z klawiaturą, ekran narysowany od nowa pod palcem, przejście na następną serię, poprawka zrobionej serii, masa ciała, brak historii, zwykła klawiatura na komputerze i suwaki przy liczeniu celu.

`tests/liczby.js` sprawdza, że minus, litery, dwa przecinki i za dużo zer nie wchodzą do zapisu w planie, własnym produkcie, porcji, posiłku ze zdania, serii, „Popraw serie”, celach, przerwie i cardio (komunikat z nazwą pola, przerywana obwódka, poprawna liczba dalej przechodzi). Do tego nowy plan z listy nie gubi ćwiczeń, liczby klocka na skrajach zostają możliwe, uszkodzony zapis albo kopia nie zatrzymuje aplikacji (`fixS` w `core/state.js`), „Zapisz” jest widoczne bez przewijania na małym iPhonie (klasa `sbar`), a drugie szybkie stuknięcie w to samo miejsce nic nie robi, gdy pod palec wjechał już inny przycisk (`shut`, `gone` i `fresh` w `ui/app.js`; ten sam przycisk, na przykład plus przy sztukach, liczy każde stuknięcie). Akcja, która usuwa wiersz z listy ponumerowanej w `data-*` albo coś włącza i wyłącza (ptaszek serii, gwiazdka), powinna wołać `gone()`. Testy, które klikają różne przyciski szybciej niż człowiek, biorą `tap` z `tests/stuk.js`.

`tests/klawiatura.js` udaje klawiaturę iPhone'a, która zakrywa dół strony (podmieniony `visualViewport`), i w jedenastu arkuszach z polami, na dużym i małym iPhonie, sprawdza, że pole z kursorem i przycisk zapisu są nad nią, pole szukania nie skacze przy pisaniu, a po schowaniu klawiatury arkusz wraca na miejsce. Cały dzień powiedziany jednym tchem ma nad klawiaturą nazwy jedna za drugą (co najmniej 34 px wysokości), napis „+N niżej” liczy to, czego nie widać, a pole i lista stoją w miejscu, gdy słów przybywa. Sprawdza też, że palec na arkuszu nie przewija strony pod spodem. Prawdziwej klawiatury żaden test nie widzi.

`tests/aktualizacja.js` ma własny serwer (port 8131), który podaje te same pliki z numerem 9.9.9 jako nową wersję: samoczynne odświeżenie po powrocie z tła, brak przerywania treningu i pisania, pasek „Odśwież”, wpisy bajt w bajt te same, kopię sprzed aktualizacji z przywróceniem, niepełne pobranie, brak pętli i otwieranie bez sieci.
Do tego: strona idzie z pamięci także przy serwerze, który odpowiada po pięciu sekundach, a otwarta stara strona dalej wczytuje własne części.

`tests/start.js` pilnuje szybkiego startu ([start.md](start.md)): najwyżej 800 KB kodu przy otwarciu, rzadkie części dopiero po stuknięciu, pierwsze użycie każdej z nich bez internetu i komunikat, gdy części nie da się wczytać.

`tests/start-plik.js` sprawdza `ui/start.js` ([start.md](start.md), „Jeden plik startu”): jest złożony z obecnych źródeł, na `127.0.0.1` otwarcie prosi tylko o niego, części po stuknięciu piszą do tego samego dziennika, także bez sieci, a na `localhost` i bez mapy importów idą osobne pliki. Gdy mapa zawiedzie, drugi dziennik nie powstaje. Ludzie mają wersję z jednego pliku, więc przed wydaniem wszystkie testy warto puścić też z `URL0=http://127.0.0.1:8123/`.

`tests/pierwszy-raz.js` otwiera Szlif na pustym telefonie, na którym kod się spóźnia ([start.md](start.md)): powitanie widać od razu, przyciski dochodzą bez przeskoku, a lista części w `index.html` zgadza się z importami `ui/app.js`.

`tests/pierwsze-slowo.js` mówi słowo po słowie zaraz po stuknięciu w mikrofon, przy procesorze spowolnionym 4 razy, i mierzy najdłuższe zatrzymanie ekranu ([start.md](start.md)). Na bardzo zajętym komputerze granicę podnosi `LIMIT=500`.

`tests/na-pewno.js` sprawdza pytanie „na pewno?” przy ciężarze ponad 1,5 raza (i co najmniej 10 kg) większym niż dotąd i przy wadze ciała innej o ponad 10%, a także to, że zwykły wpis nie dostaje pytania.

`tests/zrobione.js` sprawdza, że stuknięcie zrobionego ćwiczenia pokazuje wyniki i niczego nie zmienia, a poprawianie zaczyna dopiero stuknięcie serii.

`tests/cale-cwiczenie.js` sprawdza podwójny ptaszek nad seriami (reszta serii ćwiczenia jednym stuknięciem, Cofnij, brak liczby, pytanie „na pewno?”, rekord) i ekran, który nie gaśnie w trakcie serii: blokada wygaszania trwa przez przerwę i 3 minuty po niej.

`tests/z-planu.js` sprawdza „Dopisz N serii jak w planie” po Zakończ: liczbę serii, Cofnij, trening bez żadnej odhaczonej serii, „z planu” w historii i to, że cel takiego ćwiczenia stoi (sam silnik: `tests/progres.js`, 12f, z dwoma tysiącami losowych historii).

`tests/nauka.js` (bez przeglądarki) sprawdza uczenie się przerwy i kroku ciężaru, także na 800 losowych osobach, a `tests/przerwa-krok.js` to samo na ekranie: zmiana w podsumowaniu, Cofnij i nowy licznik na następnym treningu.

`tests/palcem.js` sprawdza liczby przesuwane palcem w bok (gramy na liście dnia, waga i minuty basenu na Diecie, Cofnij, przewijanie w pionie bez zmiany liczby), cały posiłek jednym zdaniem i „+” przy każdym wyniku szukania. `tests/zdanie.js` sprawdza bez przeglądarki samo rozpoznawanie zdań (95 zdań) i to, że nazwa jednego produktu wpisana w szukanie nie jest brana za posiłek. `tests/zdanie-kcal.js` pilnuje kalorii: ponad dwieście zwykłych wpisów (część odłożona przed poprawką, część po wcześniejszym posiłku w historii, część z sieci) ma granice „od–do” w `tests/zdanie-kcal.txt`, a test liczy, ile wychodzi po jednym stuknięciu dobrze i ile myli się po cichu, bez „sprawdź, czy o to chodzi”. Nowy wpis, który wyszedł źle, dopisuje się tam razem z granicami, a sieci (`firma` w `produkty.txt`) dochodzą w `nazwySieci`.

`tests/liczba-palcem.js` sprawdza to samo na dużych liczbach z − i + (porcja, waga, cele, minuty i dystans cardio) i w „Popraw serie”: na zwykłym polu leży przezroczysty chwyt (`pasN` w `ui/pas.js`), palec w bok zmienia liczbę, stuknięcie otwiera klawiaturę, przerwany gest oddaje poprzednią wartość. Do tego przerwy i przygotowanie z przycisków oraz listę ćwiczeń w „Dodaj” i „Zamień”. Cała droga dwa razy, drugi raz z udawanym przełącznikiem iPhone'a.

`tests/duza-czcionka.js` podstawia rozmiar czcionki systemowej i sprawdza, że „Większy tekst” z Ustawień iPhone'a powiększa teksty Szlifu (do 135%, `tekst` w `ui/app.js`), a na najmniejszym iPhonie nic się nie ucina i nie nachodzi na siebie. Samego odczytu czcionki systemowej nie widzi żaden test, tylko prawdziwy iPhone.

`tests/lodowka.js` sprawdza „Z lodówki”: porę posiłku, różne propozycje, świeże mięso po dwóch wpisach, dzień bez celu, ciążę, 400 losowych dni (nic ponad pasmo, zwykłe porcje) oraz wpis jednym stuknięciem i Cofnij na ekranie. `node tests/lodowka.js silnik` puszcza samą część bez przeglądarki.

`tests/historia.js` sprawdza wczytywanie historii z innej aplikacji na wymyślonych plikach w układzie Hevy, Strong i FitNotes: jednostki, rozgrzewki, ten sam plik drugi raz, cofnięcie, zachowanie dawnych wpisów, pięć lat treningów i wersję angielską.

`tests/klocki.js` sprawdza plan z klocków: liczby palcem, zamianę, kolejność i przenoszenie na inny plan za uchwyt, nowy plan z listy, śledzone ćwiczenia i „Cofnij”. Przewijanie przy krawędzi trzeba jeszcze obejrzeć w symulatorze iPhone'a, bo Chromium nie ma jego przewijania.

`tests/poprawki-listy.js` sprawdza listę ze zdania, na której ktoś coś poprawił: usunięta rzecz, inna ilość, zamiana i liczba osób zostają po zmianie posiłku w tytule, po dojściu dużej bazy i po dopisaniu czegoś do zdania, a nowe zdanie zaczyna od zera.

`tests/plan-zdanie.js` sprawdza „Nowy plan” z tekstu: 29 wymyślonych planów (dyktowane, notatki, tabelki, dni) odczytanych co do serii, każdą nazwę z listy ćwiczeń, śmieci zamiast planu, a na ekranie poprawki, które zostają przy dalszym dyktowaniu, zapis, Cofnij i układanie z listy. `silnik` puszcza samo czytanie tekstu.

`tests/sedzia.js` sprawdza Sędziego: liczenie na wymyślonym szkielecie (ruchy, połówki, zmiana ćwiczenia, cztery klatki na sekundę), a na ekranie z podstawionym aparatem wpisanie serii, poprawki, Cofnij, brak zgody, przerwane pobieranie, za wolny telefon, głos po polsku i angielsku. Na końcu prawdziwy model ogląda `sedzia.webm`, film z postacią 3D (figura z ara3d-data, CC0), i działa po odłączeniu internetu.

`tests/stol.js` sprawdza stół: kalendarz świąt (także ruchomych), porcje, dokładki, alkohol i surowe mięso w ciąży i poniżej 18 lat, kiedy Szlif pyta o wczoraj, skok wagi w pierogach, a na ekranie całą drogę od Wigilii do 27 grudnia. Też ma `silnik`.

`tests/zakupy.js` sprawdza listę zakupów: wklejanie z Notatek, ilości, zamianę ugotowanego na surowe, odhaczanie i oddawanie wcześniejszego zakupu, propozycje, 300 losowych dzienników oraz listę na ekranie. Też ma `silnik`.

`tests/przesun.js` sprawdza przesuwanie produktu na liście dnia (`przes` w `ui/przesun.js`): pierwsze przesunięcie tylko odsłania „Usuń” albo „×2”, drugie w tę samą stronę albo stuknięcie w pole wykonuje, z powrotem zamyka. Do tego Cofnij, kilka sztuk, wpis bez gramów, granica 5000 g, przewijanie w pionie, gramy palcem na tym samym wierszu, mysz i ograniczony ruch.

`tests/progres.js` sprawdza sam silnik progresu na wymyślonych danych, bez przeglądarki: podwójną progresję, odbudowę, powtórkę celu, lżejszy tydzień i powrót po nim, przerwę, podciąganie, rekord liczony od nowa, małe ćwiczenia (ostatni wynik zamiast lżejszego tygodnia, duży skok „ile dasz radę”, „Trzymaj ciężar”), rozgrzewkę oraz 16 tygodni zastoju siły (ciężar nie może zjeżdżać w dół tydzień po tygodniu).

`tests/slad.js` i `tests/reguly.js` sprawdzają czytanie notatki „Ślady” i odkrywanie zwyczajów, a `tests/slady-app.js` (light, dark) cały „Dzień z telefonu” w aplikacji. Sklepy są zmyślone.
