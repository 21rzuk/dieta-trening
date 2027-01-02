# Szybki start i nowe wersje

## Co wczytuje się przy otwarciu

Przy otwarciu idzie tylko to, co widać na Diecie i w Treningu, około 775 KB kodu zamiast 1,6 MB. Reszta dochodzi po pierwszym stuknięciu, także bez internetu, bo `sw.js` trzyma w pamięci telefonu komplet plików:

| Część | Plik | Kiedy |
| --- | --- | --- |
| Rozumienie wpisanych i mówionych zdań, szukanie | `ui/rozumie.js` | „Dodaj”, mikrofon, „Powiedz plan” |
| Paragon, etykieta, zdjęcie jedzenia | `ui/aparat.js` | „Skanuj”, aparat |
| Sprawdzanie paragonu, zakładka „Paragon” | `ui/paragon.js` | „Skanuj”, niedokończony paragon ze szkicu |
| Własny produkt i liczby ze zdjęcia etykiety | `ui/wlasny.js`, `core/zgadnij.js` | w tle, gdy wczyta się baza, a najpóźniej „Własny produkt” |
| Wykres wagi, „Tydzień”, siła a jedzenie | `ui/liczby.js` | arkusz „Waga”, liczby w Kalendarzu, podsumowanie treningu |
| Zegar przerwy na cały ekran, krążki po treningu | `ui/ruch-zegar.js`, `ui/ruch-stos.js` | w tle po pierwszej odhaczonej serii, najpóźniej po stuknięciu |
| „Nowy plan” z jednego zdania albo notatek | `ui/plan-tekst.js` | „Powiedz albo wklej swój plan” |
| Sekcje Ustawień (Dieta, Dane, O aplikacji) | `ui/ustawienia.js` | w tle po otwarciu Ustawień |
| „Dzień z telefonu” | `ui/slady.js` | „Wklej notatkę” i „Wklej” ze skrótu |
| „Popraw serie”, „Wróć do treningu” | `ui/popraw-trening.js` | te przyciski w dawnym treningu |
| Opis „Jak to zrobić” | `core/jak-cwiczenie.js` | ⋯ przy ćwiczeniu w treningu |
| Historia z innych aplikacji | `ui/historia.js`, `core/historia.js` | „Historia z innej aplikacji”, wczytanie pliku |
| Plan albo posiłek z telefonu na telefon | `ui/podaj.js`, `core/podaj.js`, `core/qr.js` | „Podaj”, zeskanowany kod, otwarcie z linku |
| „Zjedz palcem” | `core/kesy.js`, `ui/kesy.js` | porcja produktu z rysunkiem |
| „Co nowego” | `core/nowosci.js` | zaraz po otwarciu, dopóki lista jest nieobejrzana, potem po stuknięciu |

Zasady dla nowego kodu:

- Rzecz używana rzadko nie trafia do importów na górze `ui/app.js`. Dostaje swój plik i `potem(plik, wez)`: pierwsze wywołanie wczytuje, następne oddają to samo. Gdy się nie uda, aplikacja mówi o tym i próbuje przy następnym stuknięciu.
- Dopóki `sw.js` nie ma wszystkich plików (pierwsze otwarcie), `potem` najpierw pobiera część razem z plikami, których ona potrzebuje (`calosc`), a dopiero potem ją wczytuje. Gdy import urwie się na takim pliku, Safari pamięta porażkę do zamknięcia Szlifu i więcej o niego nie pyta: „Dodaj” nie działało wtedy wcale, a „Spróbuj ponownie” nic nie dawało (Chrome pyta jeszcze raz). Pierwsze „Dodaj” trwa tyle samo co z samym importem, 2,6 s przy 200 KB/s i 150 ms opóźnienia. Część, bez której aplikacja się obejdzie (rysunek w „Zjedz palcem”), tego nie potrzebuje.
- Duża baza produktów dochodzi w dowolnej chwili i przerysowuje listę w „Dodaj”. Nie może przy tym zniknąć pole, w którym ktoś właśnie pisze, dlatego `loadDB` omija listę z otwartym polem na kalorie z menu (`#kin`).
- Każda taka część eksportuje `VER` (zmienia go `tools/wersja.js`), a jej plik stoi w `MODS` w `sw.js`.
- Pole do pisania musi dostać `focus()` w tym samym stuknięciu, bo inaczej iPhone nie wysunie klawiatury. Dlatego arkusz otwiera się od razu, a na rozumienie czeka dopiero wynik.
- Część z własnymi arkuszami i przyciskami eksportuje `init` i `akcje`: `dajU` w `ui/app.js` daje jej to, czego używa (`sheet`, `toast`, `render`…), i dopisuje akcje do `A`. Nie importuje `ui/app.js`, bo gdyby na serwerze leżała już nowsza wersja, uruchomiłaby drugą aplikację w tej samej stronie.
- `ROZ` mówi, czy rozumienie zdań już jest. Kto woła je poza arkuszem „Dodaj”, sprawdza `ROZ` albo czeka na `rozum()`.

Pilnuje tego `tests/start.js`: najwyżej 800 KB kodu przy otwarciu, żadnej rzadkiej części bez stuknięcia, pierwsze użycie każdej części bez internetu, komunikat, gdy części nie da się wczytać, „Spróbuj ponownie” po urwanym pliku i baza, która dochodzi w trakcie pisania.

Zmierzone na telefonie spowolnionym 4 razy, z rokiem wpisów (1.51.1, potem ta wersja): otwarcie 0,95 i 0,63 s, przy serwerze odpowiadającym po 5 sekundach 3,4 i 0,6 s, pierwsze „Dodaj” 0,25 i 0,09 s, mikrofon 0,22 i 0,10 s.

## Jeden plik startu

Kod otwarcia to 48 plików źródłowych. Każdy był osobnym pytaniem do `sw.js`, a przeglądarka nie zaczynała liczyć, dopóki nie doszedł ostatni. Na serwerze idzie więc jeden: `ui/start.js`, złożony przez `node tools/start.mjs`.

- **Źródła zostają, jakie były.** Nikt nie pisze w `ui/start.js` ręką. Robi go `tools/wersja.js` przy zmianie numeru, a po późniejszej poprawce trzeba puścić `node tools/start.mjs` jeszcze raz. Gdy plik jest starszy niż źródła, mówią o tym `tests/start-plik.js`, `tools/wersja.js` bez numeru i `mozna.js` przed wgraniem.
- **Kto go używa.** `index.html` na `*.github.io` i na `127.0.0.1`. Na `localhost`, w podglądach i na iOS starszym niż 16.4 idą osobne pliki, tak jak dawniej. Zmiana w źródle jest więc od razu widoczna na `localhost:8123`, a jak na serwerze, sprawdza się pod `127.0.0.1:8123` (testy: `URL0=http://127.0.0.1:8123/`).
- **Części po stuknięciu** dalej piszą `import {nz} from '../core/util.js?v=…'`. Mapa importów w `index.html` kieruje te adresy do `ui/start.js`, więc wszyscy mają ten sam dziennik. Bez mapy (stary iOS) powstałyby dwie kopie danych, dlatego tam jednego pliku nie ma. Gdyby mapa kiedyś zawiodła, `core/state.js` nie da się wczytać drugi raz na tej samej stronie: część po stuknięciu powie, że się nie wczytała, a dziennik zostaje cały.
- **Gotowe wyniki.** Moduł z listy `POLICZ` w `tools/start.mjs` tylko liczy na stałych tekstach, więc wykonuje się przy składaniu, a telefon czyta wynik. Tak robi `core/wbudowane.js` (lista 2264 produktów z porcjami): 1,9 ms zamiast 9,7.
- **Pamięć telefonu.** Kto otwiera z jednego pliku, ma w pamięci znak `./razem` i `sw.js` nie pobiera już osobno modułów, które w nim są.
- **Czcionki** pierwszego ekranu `index.html` bierze od razu, razem z kodem. Dawniej przeglądarka prosiła o nie dopiero po narysowaniu i układała stronę drugi raz. Za pierwszym razem w życiu tego nie robi, bo poszłyby z sieci przed kodem.
- Skracanie nazw i odstępów (esbuild) nic nie dało, więc go nie ma.

Co jeszcze liczyło się przy każdym otwarciu, choć nie musiało: spisy nazw ćwiczeń i potraw na święta (teraz `raz` w `core/util.js`, dopiero gdy ktoś zapyta) i sprawdzanie dziennika, które kopiowało każdą listę (`fixS`).

Zmierzone w Chromium z rokiem wpisów i kodem w pamięci telefonu, od stuknięcia ikony do pierwszego obrazu, 1.66.0 i teraz: 148 i 100 ms, z procesorem spowolnionym 4 razy 456 i 292 ms (z osobnych plików, na starym iOS: 124 i 380 ms). Ten sam gotowy ekran jako zwykła strona, bez kodu i bez danych, to 40 i 148 ms, więc niżej się nie da. Z reszty największe są: przeczytanie dziennika (rok to pół megabajta) i samego kodu.

Pilnuje tego `tests/start-plik.js`. `tests/aktualizacja.js` i `tests/bez-sieci.js` chodzą domyślnie na jednym pliku, a z `HOST=localhost` na osobnych.

## Pierwsze otwarcie w życiu

Nowa osoba nie ma w telefonie nic, więc wszystko idzie z sieci. Dawniej ekran był pusty i szary, dopóki nie doszedł cały kod startu, a części szły w trzech kolejkach, bo przeglądarka dowiadywała się o następnych dopiero z poprzednich. Teraz:

- `index.html` sam rysuje napis powitania (klasa `wst` na `#sheet`). Przyciski zajmują swoje miejsce, ale widać je dopiero, gdy `A.ob` w `ui/app.js` narysuje ten sam ekran naprawdę, więc nie da się stuknąć w coś, co jeszcze nie działa. Kto zmienia powitanie w `A.ob`, zmienia je też tutaj.
- Gdy telefon nie zna jeszcze żadnej wersji (`by` puste), `index.html` prosi od razu o wszystkie części startu (`modulepreload`). Nowy import przy starcie trzeba dopisać do tej listy, test powie, którego brakuje. Kto już ma Szlif, tej listy nie używa.
- Po 6 s bez kodu pod napisem pojawia się „Internet jest słaby, jeszcze chwila”, a u osoby, która powitania nie widzi (link „Podaj”, wpisy w telefonie), to samo zdanie staje na środku pustego ekranu (`#v:empty`).
- Jeden urwany plik, na przykład gdy telefon przechodzi z Wi-Fi na LTE, kładzie cały start, a przeglądarka sama go nie ponawia. Do 1.57.0 zostawał wtedy pusty ekran, aż ktoś odświeżył stronę. Teraz `index.html` czeka, aż serwer odpowie, pobiera wszystkie części jeszcze raz (`fetch` z `cache: 'reload'`, co doszło w całości, o to już nie prosi) i dopiero wtedy wczytuje stronę od nowa, najwyżej 6 razy (`sessionStorage.szPon`). Samo wczytanie strony od nowa w Safari nic nie daje: przeglądarka pamięta porażkę pliku i więcej o niego nie pyta. Tak było w 1.58.0 i 1.59.0, wyszło w symulatorze iPhone'a. Dotyczy to też telefonu, który ma już tę samą wersję, a stracił jej kopię w pamięci. Przy aktualizacji dalej otwiera się poprzednia wersja.
- Kto ma tu wpisy albo przyszedł z linkiem „Podaj”, powitania nie widzi. Gdy pamięć strony zniknęła, a wpisy wróciły z bazy telefonu, powitanie samo schodzi.

Pilnuje tego `tests/pierwszy-raz.js`.

Zmierzone na pustym telefonie spowolnionym 4 razy (1.57.0, potem ta wersja), łącze wspólne dla wszystkich plików: 8 Mb/s i 150 ms opóźnienia: przyciski po 1,05 i 0,83 s, 8 Mb/s i 400 ms: 2,05 i 1,35 s, 1,6 Mb/s i 150 ms: 2,7 i 2,6 s. Napis powitania zamiast pustego ekranu: po 0,3–0,6 s.

## Pierwsze słowo po stuknięciu w mikrofon

Pierwsze zdanie jest najdroższe: trzeba ułożyć listę rzeczy do rozpoznania, a przeglądarka dopiero przy pierwszym użyciu układa wzory słów, osobno dla tekstu z polskimi literami i bez nich. Dawniej działo się to wszystko przy pierwszym podyktowanym słowie i ekran stał. Teraz:

- Stuknięcie robi tylko to, co widać. Duża baza i część rozumiejąca zdania ruszają klatkę później (`klatka` w `ui/app.js`), bo odbieranie prawie trzydziestu plików w tej samej chwili odsuwało pierwszy obraz okna o kilkanaście milisekund.
- Gdy arkusz „Dodaj” albo mikrofon jest już na ekranie, `rozgrzej()` w `ui/app.js` robi to w tle, małymi kawałkami, i przepuszcza przez rozpoznawanie dwa próbne zdania (`robota` w `ui/rozumie.js`). Ich wynik nigdzie nie trafia.
- Kto mówi, zanim robota się skończy, widzi swoje słowa w polu, a lista dochodzi sama (`poczeka`, najwyżej po 4 s). Kto pisze w „Dodaj”, dostaje listę od razu, a reszta liczy się na miejscu.
- Duża baza przychodzi z gotowym spisem słów, więc telefon niczego w niej nie układa (niżej: „Duża baza i szukanie”).
- Nowy rodzaj zdania z dużą liczbą wzorów warto dopisać do `kroki`, inaczej pierwsze takie zdanie znowu zatrzyma ekran.

Pilnuje tego `tests/pierwsze-slowo.js` (najdłuższe zatrzymanie, ta sama lista na końcu).

Zmierzone na telefonie spowolnionym 4 razy, z rokiem wpisów, mówienie słowo po słowie zaczęte 0,3, 1, 2 i 3 s po stuknięciu, najdłuższe zatrzymanie: jedzenie 0,94, 1,30, 0,88 i 0,65 s (1.55.0), teraz 0,08–0,11 s; trening 0,44–0,53 s, teraz 0,06–0,13 s. Gdy telefon jest zajęty czymś jeszcze, pojedyncze słowo potrafi zatrzymać ekran na 0,25 s. Gdy całe zdanie wpadnie naraz w pierwszej pół sekundzie po stuknięciu, lista przychodzi na tak wolnym telefonie do 0,7 s później niż dawniej, ale ekran w tym czasie działa.

## Duża baza i szukanie

Telefon pobiera `baza.txt`: 38 709 produktów razem ze spisem słów, ułożone przy budowaniu (`node tools/baza.mjs` z `produkty.txt`). Nie ma w niej nic do czytania wiersz po wierszu. `core/baza.js` kładzie na pobranych bajtach tablice i od razu szuka. Nazwa kończy się na `.txt`, bo takie pliki GitHub Pages pakuje w drodze (1,25 MB zamiast 2,8 MB, o jedną dziewiątą więcej niż sam `produkty.txt`).

Układ pliku, po kolei, liczby od najmłodszego bajtu:

| Część | Co | Rozmiar |
| --- | --- | --- |
| nagłówek | znak „BSZ1”, liczba produktów `n`, ile z nich to piekarnie i sieci, liczba słów `t`, od którego słowa są znaki spoza jednego bajtu, długości pięciu ostatnich części | 16 × 4 B |
| `kody` | kod kreskowy z jedynką na początku (zero z przodu nie ginie) | n × 8 B |
| `nazP` | gdzie zaczyna się co ósma nazwa | n/8 × 4 B |
| `rangi` | który to wiersz w `produkty.txt` (kolejność od najpopularniejszych) | n × 2 B |
| `ile`, `dl` | długość listy produktów każdego słowa, długość słowa | t × 3 B |
| `licz` | kcal, białko, tłuszcz, węglowodany, porcja, razy 10 | n × 10 B |
| `sam` | z ilu słów jest sama marka | n |
| słowa, słowa ze znakami spoza jednego bajtu | alfabetycznie, jedno pod drugim | |
| listy | przy każdym słowie numery produktów: odstępy po 7 bitów w bajcie, najniższy bit to „zaczyna nazwę” | |
| nazwy | `nazwa|polskie słowa|sztuka` | |
| częste słowa | do pytania, czy to zwykłe jedzenie (`rzadka` w `core/nazwa.js`) | |

Szukane słowo przegląda 0,2 MB różnych słów zamiast 1,4 MB nazw, a zestawy produktów to bity, więc „ma wszystkie słowa” to jedno `&`. Obiekt produktu powstaje dopiero, gdy produkt ma stanąć na liście. Lista podstawowa (dwa tysiące nazw) spisu nie ma: 50 KB tekstu przegląda się całe w kilkanaście mikrosekund. Wyniki układają się od najważniejszych i gdy lista jest pełna, dalszych nikt nie czyta.

Zmierzone w Chromium na komputerze i z procesorem spowolnionym 4 razy (1.65.0, potem ta wersja): przygotowanie bazy po pobraniu 133 i 2 ms (574 i 8 ms), litera w szukaniu 7–22 i 1–3 ms (24–65 i 4–16 ms). Dalej się nie opłaca: samo skopiowanie 2,5 MB w pamięci to 1 ms, a z tych 2 ms większość to przeczytanie słów. `tests/spis.js` pilnuje, żeby `baza.txt` była z tego samego `produkty.txt` i znajdowała to samo, co czytanie nazw słowo po słowie.

## Litera w szukaniu

Od litery do obrazu Szlif robi pięć rzeczy: szuka (1 ms), sprawdza, czy to już zdanie (0,7 ms), przegląda ostatnie dni (0,3 ms), składa wiersze i oddaje je przeglądarce, która układa je i maluje (4 ms). Czasy z komputera, na telefonie spowolnionym 4 razy są cztery razy dłuższe.

- Na ekranie mieści się najwyżej 14 wierszy, z klawiaturą 7. `flist` w `ui/app.js` rysuje je w tej samej klatce, a pozostałe (do 60) dokłada `reszta` zaraz po niej. Gdy szybciej przyjdzie następna litera, tamtych nie układa się wcale. Ten sam tekst rysuje się cały naraz, żeby przewinięta lista nie skoczyła.
- Między zmianą strony a końcem `flist` nie wolno pytać o rozmiary (`innerHeight`, `scrollTop`, `getBoundingClientRect`): przeglądarka układa wtedy stronę dwa razy, co kosztuje 2–3 ms na literę.
- `content-visibility` na wierszach nic nie dało, a podmienianie samych napisów zamiast wierszy dało 3 ms na wolnym telefonie i zero na szybkim, więc ich nie ma.

Zmierzone w Chromium, 1.65.0 i teraz, rok wpisów, klawiatura na ekranie, osiem haseł litera po literze, od litery do narysowanej klatki: mediana 13,4 i 8,6 ms, najwolniejsze 5% 20 i 14 ms; z procesorem spowolnionym 4 razy 57 i 34 ms, 84 i 54 ms.

## Spis słów do zdania

„Dwie bułki z szynką i kawa” trzeba porównać z każdą nazwą, którą Szlif zna: z ostatnio jedzonymi, kupionymi, ulubionymi, własnymi i z listą podstawową. Robi to `kandydaci(moje, miary, MM, BASE)` w `core/zdanie.js`, a oddaje spis o trzech częściach:

- `Stala`: lista podstawowa. Nazwy leżą w jednym napisie (`core/nazwy.js`), a słowo ze zdania szuka się w nim dopiero, gdy padnie. Do wersji 1.65.0 każde słowo z dwóch tysięcy nazw dostawało wpis w tablicy z góry, choć zdanie pyta o kilkanaście. Ta część powstaje raz na otwarcie Szlifu.
- `Spis`: rzeczy osoby, zwykle około dwustu, ułożone od razu. Tylko ta część powstaje od nowa po zapisie.
- `Razem`: łączy obie i pamięta, które nazwy z listy podstawowej osoba ma u siebie (wtedy wygrywa jej wersja).

Zmierzone z rokiem wpisów: pierwsze ułożenie 45 i 2–3 ms, ułożenie od nowa po zapisie 30 i 0,2 ms. Zostało to, czego nie da się nie zrobić: przejść raz przez rzeczy osoby. `tests/spis.js` pyta obie wersje spisu, ułożoną z góry i na żądanie, o każde słowo z bazy i porównuje odpowiedzi.

## Pierwsze zdanie

Pierwsze zdanie po otwarciu Szlifu kosztuje kilkadziesiąt razy więcej niż to samo zdanie powtórzone (1.65.0: 174 ms i 3 ms na komputerze). Nie liczenie tyle trwa, tylko układanie wzorów słów: przeglądarka robi to przy pierwszym użyciu każdego z nich.

- **Litery.** `\p{L}` znaczy „litera dowolnego alfabetu świata” i każdy wzór z takim znakiem układał się od połowy do jednej milisekundy. Było ich 598. Zakres `a-zà-ỹ` (we wzorach z flagą `i`) albo `A-Za-zÀ-ÖØ-ỹ` (bez niej) układa się 0,03–0,05 ms i ma polskie, wietnamskie, greckie i cyrylicę. Zamienia to `node tools/litery.mjs`. To samo dotyczy `\p{Lu}`: w zwykłym tekście wystarczy `w===w.toUpperCase()`.
- **Reguły śpią.** Jedno zdanie dotyczy kilku reguł z kilkuset, a układały się wszystkie. Reguła w `WZ(...)` (`core/wzor.js`) zna słowa, bez których nie może pasować („nie dojadł”, „nie zjadł”), i układa wzór dopiero, gdy któreś jest w zdaniu. Słowa wyprowadza sama ze wzoru, więc nikt ich nie pisze ręcznie i nie mogą się z nim rozjechać. Nową regułę na całe zdanie pisać przez `WZ`, wzór na pojedyncze słowo zwyczajnie (tam pytanie o słowa kosztowałoby więcej niż wzór). `tests/wzor.js` przepuszcza każdą regułę przez każde zdanie z testów i sprawdza, że żadna nie przespała trafienia.
- **Trening tylko wtedy, gdy pada słowo z siłowni.** Każde zdanie o jedzeniu szło też przez cały czytnik treningu, żeby spytać „czy to nie trening”. Teraz `czyTrening` najpierw patrzy, czy w zdaniu jest choć jedno słowo, bez którego odpowiedź i tak brzmi „nie”.

Zmierzone w Chromium, wszystkie czytniki razem, 1.65.0 i teraz: pierwsze zdanie 174 i 57 ms, drugie (inne) 106 i 12 ms, powtórzone 2–3 ms w obu. Z procesorem spowolnionym 4 razy: 787 i 243 ms, 478 i 57 ms. Zostało głównie `zdanie()` (29 ms): kilkaset wzorów na pojedyncze słowa, z których prawie każdy jest naprawdę używany.

## Skąd przychodzi nowa wersja

Strona i kod idą zawsze z pamięci telefonu, bez pytania serwera. Nowa wersja dochodzi obok:

1. Przeglądarka pobiera nowy `sw.js`, a on komplet plików. Gdy czegoś brakuje, zostaje poprzednia wersja i następna próba.
2. Aplikacja sprawdza numer po otwarciu i po powrocie na ekran (`upCheck` w `ui/app.js`).
3. Gdy nikt jeszcze niczego nie dotknął, strona odświeża się sama. W trakcie treningu, pisania albo z otwartym arkuszem czeka, a na dole jest „Odśwież”.

Odświeża się dopiero, gdy nowy `sw.js` zajął miejsce poprzedniego (`upGet`, czeka na to najwyżej 5 sekund). Strona wczytana dokładnie w chwili tej zamiany potrafi w Chrome czekać na odpowiedź bez końca, bo pytanie trafia do service workera, który właśnie znika. Zmierzone na dwudziestu aktualizacjach naraz: do 1.61.1 utknęły 3 z 80, od 1.61.2 żadna z 240, a odświeżenie przychodzi 0,3 s później. Pilnuje tego `tests/aktualizacja.js`.

Po wydaniu wersji pierwsze otwarcie pokazuje więc przez chwilę poprzednią.

Otwarta strona poprzedniej wersji może jeszcze potrzebować swojej rzadkiej części, dlatego:

- `sw.js` trzyma moduły bieżącej i poprzedniej wersji (numer poprzedniej leży w `./poprzednia`), a starsze kasuje.
- Pliku starszego od siebie nigdy nie bierze z sieci: pod starym numerem leży tam już nowy kod.
- `potem` porównuje `VER` części z wersją strony (`taSama`). Dwóch wersji naraz nie wolno mieszać, bo każda miałaby własną kopię danych.

Pilnuje tego `tests/aktualizacja.js`.

## Brak sieci, słaba sieć i sieć, która milczy

Najgorsza jest ta trzecia: telefon ma kreski, serwer przyjmuje pytanie i nic nie odsyła (piwnica, winda, hotelowe Wi-Fi). Zwykłe `fetch` czeka wtedy bez końca, dlatego:

- Każde pobieranie ma koniec: 20 sekund bez ani jednego bajtu (`get` w `sw.js`, `naCzas` w `platform/`), 12 sekund na numer wersji, 10 na kod kreskowy. Nowe `fetch` też musi go mieć.
- `sw.js` pobiera nową wersję po osiem plików, a gotowe odkłada do `szlif-w-drodze`. Urwana aktualizacja nie zaczyna od zera, bierze tylko brakujące pliki. Do głównej pamięci trafia dopiero komplet.
- Baza produktów, fonty, ikony i czytnik kodów nie wstrzymują instalacji. Dochodzą po kolei w tle (`dobierz`), gdy strona dostanie od serwera odpowiedź, że ma najnowszą wersję.
- Po zmianie `DBV` działa poprzednia `baza.txt`, dopóki nowa nie dojdzie w całości. Nowy kod musi więc umieć przeczytać poprzedni plik, a przy innym układzie zmienia się nazwę pliku. Kto ma w telefonie tylko plik pod starą nazwą, dostaje nowy razem z kodem (`install` w `sw.js`), żeby po aktualizacji bez zasięgu nie został bez bazy. Stary znika przy włączeniu nowej wersji.
- `navigator.onLine` mówi tylko, czy jest Wi-Fi. Powód nieudanego zdjęcia bierze się z tego, czy pliki czytnika są w telefonie (`brakP`).

Przejście z wersji starszej niż 1.53.0 idzie jeszcze przez jej `sw.js`. Bierze on nową stronę z sieci, a moduł poprzedniej wersji kasuje, gdy tylko dojdzie jego nowszy odpowiednik. Zasięg urwany w połowie zostawiał więc telefon bez żadnego kompletu i Szlif się nie otwierał. Dlatego skrypt na początku `index.html`, ten sam, który wczytuje `ui/app.js`:

1. przy pierwszym otwarciu nowej wersji (inny numer w `fit.verpl`) kopiuje komplet poprzedniej do pamięci `szlif-poprzednia`, zanim ruszy kod nowej,
2. gdy ten kod nie dojdzie w 5 sekund (`globalThis.szlif` z `ui/app.js`), otwiera poprzednią wersję, a nową dociąga w tle `sw.js`. Liczy od początku strony, nie od jej końca: strona urwana w połowie nie kończy się wczytywać nigdy. Robi to tylko strona, którą prowadzi `sw.js`: bez niego moduły poprzedniej poszłyby z sieci, gdzie leży już nowy kod, i Szlif stałby martwy do następnego otwarcia (wyszło na symulatorze iPhone'a, 29 gru 2026).

Odłożony komplet znika, gdy telefon ma już najnowszą (`dobierz`). W każdym następnym otwarciu skrypt niczego nie sprawdza, tylko od razu wpisuje na stronę `<script type="module">`. Stoi na początku, bo wtedy kod zaczyna się wczytywać, zanim przeglądarka przeczyta style.

Czego nie da się obejść: ikona i Safari mają na iPhonie osobną pamięć, więc pierwsze otwarcie z ikony potrzebuje internetu. Pierwsze zdjęcie paragonu, etykiety albo jedzenia też, bo wtedy pobierają się duże pliki czytnika.

Pilnuje tego `tests/bez-sieci.js`.
