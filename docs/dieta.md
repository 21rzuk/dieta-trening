# Dieta: jak to działa

## Ekran powitalny i cel kalorii

Nowa osoba (bez wpisów, treningów i planów, bez `fit.zdr`) widzi przy pierwszym uruchomieniu najpierw powitanie na cały ekran (co daje aplikacja i zastrzeżenie zdrowotne, „Zaczynamy” albo „Pomiń”), a potem po jednym pytaniu na ekran, każde do pominięcia: 1) cel (schudnąć, utrzymać wagę, przybrać na masie albo „Nie liczę kalorii”, które prowadzi od razu do planu), 2) płeć do wzoru na kalorie (z opcją „Średnia z obu”), wiek, wzrost i waga, 3) ruch poza treningiem i liczba treningów w tygodniu, 4) wynik: kalorie dużą liczbą, makro pod spodem i pola do poprawy pod „Zmień liczby”, 5) gotowy plan treningowy albo „Później”. Profil zapisuje się w `S.settings.prof` (`{goal, sex, by, h, act, tr}`, a od 1.18.0 też `k`, `preg`, `at`, `next`; wspólny z działem treningowym), waga w dzisiejszym dniu. „Policz ze wzoru” w Ustawieniach (sekcja Dieta) liczy to samo na jednym arkuszu.

Liczby bez klawiatury (od 1.21.0, przegląd pól z 21 grudnia 2026): wiek, wzrost i waga w liczeniu celu to karty z dużą liczbą, przyciskami − i + i suwakiem (`slc`, `bodyF`; start: 30 lat, wzrost i waga średnie dla wybranej płci, waga z ostatniego ważenia; płeć zmienia start, dopóki liczby nikt nie ruszył: `ob.aD`, `ob.hD`, `ob.wD`). W pamięci zostaje rok urodzenia (`by` = bieżący rok minus wiek). kcal i makro (wynik, „Zmień liczby”, Ustawienia) to wiersze z − i + o 50 kcal i 5 g (`macRows`), waga dziś w Postępie startuje od ostatniej wagi z − i + o 0,1 kg (`wBox`). Przytrzymanie − albo + powtarza krok coraz szybciej (`data-rep`), a stuknięcie w liczbę pozwala ją wpisać i zaznacza starą wartość (każde pole liczbowe). Po dodaniu produktu z arkusza porcji wraca „Dodaj” do tego samego posiłku z polem szukania i komunikatem z cofnięciem.

Kto pominie wyliczenie i nie wpisze własnego celu, nie ma celu kalorii (od 1.17.0 `DEF` ma cele 0): w Diecie koło pokazuje zjedzone kcal, obok białko bez liczby docelowej i przycisk „Ustaw cel”, a Postęp działa bez zmian. Puste pola celu w Ustawieniach też znaczą „bez celu”. Zapisane wcześniej cele, także dawne domyślne 2500 kcal, zostają.

Podgląd ekranu powitalnego dla osoby z danymi: Ustawienia, O aplikacji, „Ekran powitalny”. Przechodzi te same kroki, ale niczego nie zapisuje (`ob.demo`).

Od 1.18.0 (decyzje działu żywieniowego z 20 grudnia 2026):

- Dieta pokazuje kalorie jako pasmo, a nie jedną liczbę: cel ± 5%, co najmniej ± 100 kcal (`bandOf`), dół nie niżej niż podłoga redukcji. W kole: ile brakuje do pasma („kcal do celu”), „W celu” albo ile ponad pasmo. Białko przy celu ze wzoru to widełki 1,6 do 2,0 g na kg (`settings.pr`), przy własnym celu „co najmniej”; tłuszcz i węglowodany małym drukiem. Cel ze wzoru zapisuje `settings.band` i `settings.pr`; własny cel z Ustawień je kasuje.
- Ciąża i karmienie piersią: jedno pytanie w „Policz ze wzoru” (tylko gdy płeć do wzoru to nie „mężczyzna”), `prof.preg` 1 albo 2. Wtedy aplikacja nie proponuje celu kalorii i radzi ustalić go z lekarzem lub położną. W ciąży (1) silnik progresu nie dokłada sam ciężaru (powód `ciaza`), powtórzenia rosną jak zwykle.
- Własny cel w Ustawieniach: poniżej 800 kcal odmowa, poniżej 1200 zapis z ostrzeżeniem, a przy BMI poniżej 18,5 (pełny profil i waga) nie niżej niż zapotrzebowanie zaokrąglone jak w propozycji. Puste pola dalej znaczą „bez celu”.
- Przegląd co 4 tygodnie (`review` w `core/cele.js`, przeniesiony 1:1 z narzędzia działu): tylko dla celu ze wzoru, pierwszy po 7 + 28 dniach od zapisania celu (`prof.at`). Okno 28 dni; tydzień z wodą (odchylenie ponad 0,7 kg) to „sprawdzimy za 4 tygodnie”; bez pełnego dziennika (24 z 28 dni z co najmniej 70% celu, niezależnie od liczby wpisów; dzień ze „Stołu” nie jest pełny) tylko trend wagi. Zmianę celu musi potwierdzić waga sprzed okna (`pewne`), bo po świętach schodzi woda i udaje spadek tłuszczu: cztery tygodnie po czterech dniach świąt i +1,4 kg Szlif proponował 2750 zamiast 2550 kcal i mówił „spalasz ok. 3500” zamiast 3000. Od każdej wagi z 60 dni odejmujemy to, co dałyby wpisane kalorie, gdyby cel był dobry; taka linia stoi, a woda umie ją tylko podnieść. Cel idzie w górę, gdy ostatni tydzień zejdzie o 0,35 kg pod dolny poziom sprzed okna (kwantyl 0,25), a w dół, gdy także niskie ważenia z ostatnich 10 dni (kwantyl 0,3) stoją o 0,35 kg nad dawnym środkiem. Dzień bez wpisu liczy się jak zapotrzebowanie i podnosi próg o 0,05 kg. Bez potwierdzenia karta mówi „To może być woda, więc cel … kcal na razie zostaje.”, „spalasz” znika, a „OK” odkłada przegląd o dwa tygodnie zamiast czterech. Kto nie ma ważeń sprzed okna, dostaje propozycję jak dotąd. Z pełnym dziennikiem karta w Postępie proponuje nowy cel (zmiana najwyżej o 200 kcal na raz): „Przyjmij” zapisuje mnożnik `prof.k` i nowy cel, „Za 4 tygodnie” (albo „OK”) ustawia `prof.next`.

  Warunek wybrała symulacja (2 stycznia 2027, 2500 zmyślonych osób w grupie, woda 0,8–2 kg, przegląd liczony raz w tygodniu przez 12 tygodni po świętach). Liczby: tygodnie z przeglądem i gorsze cele na 100 tygodni życia.

  | Osoba | 1.63.0 | od nowa po przerwie (1.65.0) | `pewne` |
  |---|---|---|---|
  | zwykłe życie | 11,2 i 4,1 | 11,2 i 4,1 | 11,2 i 2,5 |
  | święta wpisane, 3 do 7 dni | 8,8–9,4 i 8,5–10,6 | tak samo | 8,8–9,4 i 3,2–3,6 |
  | święta wpisane, 11 albo 16 dni | 9,2 i 12,5–12,9 | tak samo | 9,2 i 3,5–3,6 |
  | święta puste, 3 albo 4 dni | 9,0–9,4 i 8,7–8,8 | 6,9–7,2 i 3,1–3,6 | 9,0–9,4 i 2,8–3,2 |
  | święta puste, 7 do 16 dni | 8,0 i 5,8–6,0 | 6,7 i 2,7–2,8 | 8,0 i 1,7–1,9 |
  | pusty długi weekend co 4 tygodnie, z wodą | 8,6 i 10,9 | 3,7 i 3,2 | 8,6 i 3,1 |
  | choroba 5 dni, 1–2 kg mniej | 8,0 i 5,8 | 6,9 i 3,0 | 8,0 i 1,8 |

  Kto naprawdę spala o 300–600 kcal mniej, niż zakłada cel, dostaje niższy cel średnio po 3,4 tygodnia zamiast 2,9 (dziewięciu na dziesięciu w 5 tygodni zamiast 4), a kartę „waga rośnie” tak samo szybko jak przedtem. Gdy karta wraca co 4 tygodnie i człowiek przyjmuje każdą propozycję, przez 16 tygodni po świętach złą dostaje 9–11 osób na 100 zamiast 26–46, a dobrą 36–38 zamiast 50–64. Gdy woda schodzi dwa razy wolniej, gorszych celów po wpisanych świętach jest 3,8–4,5 na 100 tygodni zamiast 10,7–15,2. Przez pierwsze dwa tygodnie po świętach propozycja niższego celu dalej może się trafić.

Wzór jest w `core/cele.js` i pochodzi od działu żywieniowego (wersja 2 z 20 grudnia 2026): Mifflin-St Jeor (płeć zmienia tylko stałą: +5, −161, średnia −78) razy ruch poza treningiem (1,50 do 1,95) plus 0,02 za każdy trening w tygodniu (najwyżej 6). Redukcja to 0,5% masy na tydzień (0,25% przy BMI poniżej 20 i od 65 lat), masa 0,25%, deficyt najwyżej 25%, nadwyżka 15%, a cel redukcji nigdy poniżej max(BMR, 1200 kcal). Białko 1,6 do 2,0 g na kg masy odniesienia (nie więcej niż przy BMI 25), w polu środek widełek; tłuszcz 30% kalorii, węglowodany reszta. Poniżej 18 lat (rok urodzenia daje wiek z dokładnością do roku, więc liczy się ostrożniej) aplikacja nie proponuje celu, a przy BMI poniżej 18,5 zamienia redukcję na utrzymanie. `tests/cele.js` porównuje wyniki z 16 osobami przykładowymi działu. Przy celu poniżej 1200 kcal aplikacja zapisuje go, ale radzi ustalić dietę z lekarzem albo dietetykiem; poniżej 800 kcal go nie zapisuje.

## Prawdziwa waga

Arkusz „Waga” (`ui/waga.js`, liczenie w `core/trend.js`) pokazuje 60 ostatnich ważeń z pół roku jako blade kropki, na osi według dat, a na nich grubą linię wygładzonej wagi. Linia w dniu ważenia to prosta przez sąsiednie ważenia: bliższe liczą się mocniej, zasięg to 14 dni w każdą stronę (przy rzadkim ważeniu do 35), a pojedynczy skok ma mniejszą wagę (Huber). Przez dziurę w ważeniach idzie prosta. Koniec linii może się jeszcze trochę zmienić po następnych ważeniach. Przy szumie ±0,8 kg koniec linii myli się o ok. 0,25 kg, a samo ważenie o 0,46.

Pod wykresem są najwyżej dwie liczby. Czego nie da się policzyć, tego nie ma, bez komunikatu:

- Tempo na tydzień z ostatnich 28 dni, a gdy to za mało, z 42: od 8 ważeń rozłożonych na co najmniej 21 dni, ostatnie najwyżej sprzed tygodnia, i dopiero gdy tempo jest ponad 3,5 raza większe od swojego błędu, a błąd nie przekracza 0,12 kg. W symulacji (szum ±0,8 kg) stała waga dostaje fałszywe tempo w ok. 1% serii albo rzadziej, a gdy woda trzyma się po kilka dni, w ok. 3%. Spadek 0,5 kg na tydzień widać po 4 tygodniach codziennego ważenia w 98% serii z błędem 0,08 kg, a przy ważeniu 3 razy w tygodniu po 6 tygodniach w ok. 95%. Spadek 0,25 kg wymaga zwykle 5–6 tygodni codziennego ważenia.
- „Naprawdę spalasz ok. …” to `obs` z przeglądu celu (`review`) zaokrąglone do 50, z jego progami: cel kalorii, 28 zakończonych dni, w tym 24 pełne, i waga bez skoku wody. Po każdej zmianie celu ze wzoru trzeba znowu 7 + 28 dni, a gdy wynik mogła popsuć woda po świętach, liczby nie ma (`pewne`). Dni ze „Stołu” nie są pełne. Liczby nie ma w ciąży i przy karmieniu, poniżej 18 lat, przy BMI poniżej 18,5 (bez wzrostu: przy niskiej wadze, `WZOD`) ani poza 1,2–2,5 × BMR, bo taki wynik znaczy, że w dzienniku czegoś brakuje. W symulacji 80% wyników myli się najwyżej o 200 kcal (szum ±0,8 kg) albo 100 (±0,5 kg).

Test: `tests/trend.js`.

## Drugie śniadanie

Posiłek numer 4 w `MEALS` (`core/state.js`). Numer stoi we wpisie (`item.meal`), więc nowe posiłki dochodzą tylko na końcu, a kolejność na ekranie daje `kolej(k)`: śniadanie, drugie śniadanie, obiad, kolacja, przekąski.

- `settings.ds` nieustawione: cztery posiłki jak dawniej. Kto powie albo wklei „na drugie śniadanie banan”, dostaje osobny posiłek i `ds: 1`. „Cofnij” cofa jedno i drugie.
- `ds: 1` (także Ustawienia, Dieta, „Drugie śniadanie”): zakładka „Drugie” na pulpicie, a od 10 do 13 to ono jest najbliższym posiłkiem (`terazPos`).
- `ds: 0`: wyłączone, „drugie śniadanie” w zdaniu trafia do przekąsek. Dzień, który ma już taki wpis, dalej go pokazuje.
- Dawne wpisy z przekąsek zostają tam, gdzie były. Angielska wersja (1.48.0) liczy te kalorie, ale nie ma takiego posiłku na liście.

Test: `tests/drugie-sniadanie.js`.

## Tydzień

Kafel z liczbami na górze Kalendarza otwiera „Tydzień” (`ui/tydzien.js`, `core/tydzien.js`): tydzień od poniedziałku, strzałki cofają o tydzień, a obok każdej liczby stoi ta sama z poprzedniego. Same liczby, bez ocen i bez rad.

- Kalorie i białko to średnia z pełnych dni, od dwóch takich dni. Pełny dzień wyznacza `zwyczaj` (`core/cele.js`, pola `od` i `do`) z 14 dni do końca tygodnia. Dziś i dni ze „Stołu” się nie liczą. W poniedziałek i wtorek arkusz otwiera się na poprzednim tygodniu, bo nowy jest jeszcze prawie pusty. Gdy tabela jest pusta, a wpisy są, zamiast „Brak wpisów w tym tygodniu.” stoi, od ilu pełnych dni jest średnia (i że dzisiejszy liczy się od jutra) albo że jest tylko waga.
- Rekordy: ćwiczenia, w których szacowany maks jest większy niż kiedykolwiek przed tym tygodniem. Serie dopisane z planu i bez ciężaru się nie liczą.
- Zmiana wagi jest z wygładzonej linii, od ostatniego ważenia poprzedniego tygodnia do ostatniego w tym (co najmniej 3 dni odstępu i 6 ważeń z 42 dni). Nie ma jej po przerwie w ważeniu dłuższej niż tydzień i niż dwa zwykłe odstępy tej osoby, bo jedno ważenie po świętach pokazywało wodę jako „+1,2 kg, bez dziennych wahań”.
- „Skąd białko” i „Skąd kalorie”: pięć produktów o największym udziale w tych samych pełnych dniach.

Test: `tests/tydzien.js`, a powrót po 4, 7, 11 i 16 dniach `tests/po-przerwie.js`.

## Pulpit Diety i limit rzeczy na ekranie

Każdy ekran ma trzy strefy: u góry stan dnia, w środku to, co już wpisane, a na dole, pod kciukiem, czarny pulpit z jedną rzeczą do zrobienia (`dietaP` w `ui/app.js`, w Treningu `ui/trening.js`). Pod nią są zakładki: waga i cztery posiłki. Pulpit sam wybiera pierwszą: najbliższy pusty posiłek, a przed 11 wagę, jeśli ktoś ważył się co najmniej trzy razy w ostatnich siedmiu dniach. Przy posiłku stoją „+” z jego nazwą, aparat i mikrofon, a propozycje dopiero na liście, którą otwiera „+”: główny ekran pokazuje dzień, a wybór jest tam, gdzie się wybiera. Pasek ma w obu zakładkach tę samą wysokość, więc przełączanie Dieta–Trening niczego nie przesuwa. Stuknięcie zakładki tylko przełącza pasek nad zakładkami i nigdy samo nie otwiera listy: pierwsze pokazuje pasek, następne go zwija. Tak samo działają dni w Treningu, tylko że tam „Start” nigdy nie znika: przy zwiniętym pasku żaden dzień nie jest biały, a mały „Start” stoi w rzędzie dni w miejscu „+” i zaczyna trening z plakatu.

Wszystko inne (pytanie o święta, zaczęte zakupy, kopia, przegląd celu, nowa lista zakupów) czeka w jednej kolejce `dodatek`. Na pulpicie jest z niej najwyżej jedna zakładka, reszta pojawia się, gdy ta zniknie.

Z przodu, bez prośby, staje z tej kolejki najwyżej jedna rzecz dziennie: basen, kopia, cel albo nowa lista zakupów. Kto ją pominie, zobaczy ją z przodu znowu po trzech dniach, a do tego czasu czeka cicho jako zakładka i nie zasłania następnych (`wolnoZ`, `fit.zacz`). Kopia ma jeszcze jedną drogę, bo kto nie wpisuje kolacji, nigdy nie domyka dnia i nie zobaczyłby jej wcale: gdy najstarsze wpisy bez kopii mają dwa tygodnie, przypomnienie staje z przodu zaraz po wpisaniu posiłku, raz na tydzień (`kopiaZ`, `swiezo`). Kto domyka dni, widzi je dalej tylko wieczorem. Kto ma cel, a od tygodnia wpisuje same treningi, dostaje kartę na Treningu. Poza limitem stoją pytanie o wczorajszy stół, zaczęta lista zakupów i waga u kogoś, kto waży się co rano. Komunikat z przyciskiem „Co nowego” pokazuje się najwyżej raz dziennie i tylko wtedy, gdy jest co pokazać. Po każdej innej aktualizacji zostaje samo „Masz teraz Szlif X. Wpisy są na miejscu.”: niczego nie chce, a mówi, że wersja jest nowa i nic nie zginęło. Każda nowa podpowiedź, karta albo pytanie, o które nikt nie prosił, ma przejść przez ten limit. Pilnuje tego `tests/zaczepki.js`.

Ekran zagracał się dlatego, że każda nowa funkcja dostawała na nim stałe miejsce. Dlatego nowa rzecz na dziś staje w kolejce, a nie jako kolejna karta, a `tests/budzet.js` ma dla każdego ekranu limit przycisków i słów. Gdy test nie przechodzi, najpierw coś z tego ekranu zdjąć; limit podnosić tylko z powodem wpisanym obok.

Trening, basen i zaległy plan są tylko w Treningu. Układ sprawdza `tests/pulpit.js`.

## Powrót do Szlifu

iPhone trzyma Szlif w pamięci godzinami, więc po odblokowaniu telefonu wraca ten sam ekran, co wieczorem.

- Następnego dnia albo po godzinie ekran wraca na dziś, choćby został otwarty inny dzień, a posiłek na pulpicie wybiera znowu Szlif (`naDzis` w `ui/app.js`). Wcześniej poranne „+ Śniadanie” wpisywało się do dnia zostawionego wieczorem. Krótsza przerwa niczego nie zmienia, a zwinięty pasek zostaje zwinięty.
- Otwarty arkusz zostaje przy dniu, w którym go otwarto: „Usuń”, „Zapisz” i „Przenieś do” szukają rzeczy na liście tego dnia, a niezapisane zdanie trafia do kolacji, przy której powstało. Nagłówek pod spodem mówi już „Wczoraj”, a po zamknięciu arkusza ekran jest na dziś. Kto dopisuje arkusz działający na rzeczach z listy, nie zmienia `cur`, gdy ten arkusz jest otwarty.
- „Dodaj” bez wpisanego tekstu albo z jednym czy dwoma słowami do szukania i waga po nocy się zamykają: rano ktoś chce wpisać śniadanie i dzisiejszą wagę. Zdanie i to, co powiedziano do mikrofonu, zostaje (`haslo` w `ui/app.js`).
- „Cofnij” w komunikacie pamięta swój dzień (`d.id`), a nie ten, który akurat widać.
- Do 4 rano trwa jeszcze miniony dzień (`trwaD` w `core/state.js`): Szlif otwiera się na nim, z nagłówkiem „Wczoraj” i datą, a nowy jest pod „Dziś”. Kto przed snem wpisuje cały dzień albo je po północy, ma na myśli dzień, który się kończy. Wcześniej o 0:30 zdanie „na śniadanie owsianka, na obiad schabowy, na kolację pizza” trafiało w całości do dnia, który dopiero się zaczął, a po nocnej kolacji duży przycisk do wieczora mówił „+ Przekąska”.
  - Od razu na nowym otwiera się wtedy, gdy ktoś po północy już coś w nim wpisał albo nie ma żadnych dawniejszych wpisów. Kopia na jutro zrobiona wieczorem nowego dnia nie zaczyna.
  - O trzeciej także wtedy, gdy w minionym dniu stoi kolacja, a po północy nic do niego nie doszło. Tak wpisuje śniadanie ktoś, kto wstał o 3:30 do pracy, i ma codziennie trafiać w swój nowy dzień.
  - W zdaniu „dziś” znaczy po północy ten sam miniony dzień, chyba że obok pada „wczoraj” („wczoraj pizza, a dziś owsianka”). „Wczoraj” i dni tygodnia liczą się z kalendarza.
  - Trening powiedziany po powrocie i basen też idą do minionego dnia. Trening prowadzony w Szlifie zostaje przy dacie, z którą się zaczął, a powiedziana potem poprawka trafia do niego.
  - Waga zapisuje się w nocy na nowy dzień, żeby nie zamienić tej z minionego ranka (`wDz`).

Test: `tests/na-dzis.js`.

### Gdy iPhone zamknie Szlif w tle

Gdy brakuje pamięci (często wystarczy zrobić zdjęcie aparatem), iPhone zamyka stronę i nikogo nie uprzedza. Wpisy są zapisane od razu, ale do 1.61.0 ginęło to, co ktoś właśnie pisał. Teraz `fit.szkic` w pamięci telefonu idzie za tym, co stoi w arkuszu: najwyżej pół sekundy po literze, przy wyjściu w tło i przy otwarciu aparatu (`szkicZ` w `ui/app.js`). Otwarty od nowa Szlif pokazuje ten sam arkusz z tym samym tekstem (`szkicW`), bez pytania i bez komunikatu.

- Wraca: zdanie w „Dodaj” i z mikrofonu, trening zdaniem (z notatek także następne w kolejce), plan z tekstu, własny produkt razem z kodem kreskowym, notatka przy ćwiczeniu, „Popraw serie” i sprawdzany paragon. Zamknięty paragon czeka jak dotąd pod „Wróć do sprawdzania”.
- Nie wraca: co zapisane albo zamknięte krzyżykiem, szkic starszy niż doba, wczorajsze szukanie i pojedyncze liczby (gramy, waga).
- Zdanie należy do posiłku i dnia, przy którym powstało, tak samo jak w arkuszu, którego telefon nie zamknął.
- Samo wyjście w tło nie wystarcza: iPhone mówi o nim stronie dopiero po około dwóch sekundach (zmierzone w symulatorze), a Szlif wyrzucony z listy aplikacji nie dowiaduje się wcale.
- Zapisanie i zamknięcie arkusza kasuje szkic od razu, żeby posiłek nie wrócił do dodania drugi raz.
- Przed odtworzeniem szkic znika i wraca dopiero po następnej literze albo wyjściu w tło (`szO`), żeby tekst, który zawiesiłby stronę, nie wracał w kółko.
- Szkicu nie ma w kopii, a „Usuń wszystkie dane” go kasuje.
- Ekran, który wrócił, nie przeszedł przez „Skanuj” ani „Dodaj”, więc części wczytywanych po stuknięciu (`potem` w `ui/app.js`) jeszcze nie ma. Akcja, która po taką część sięga, sama na nią czeka: do 1.64.0 `parAdd` nie czekało i paragonu po powrocie nie dało się zapisać. `tests/szkic.js` stuka po powrocie każdy rodzaj przycisku.

Test: `tests/szkic.js`.

## Posiłek jak ostatnio

Pusty dzień ma tuż nad pulpitem „Cały dzień jak wczoraj” z sumą kalorii. Jedno stuknięcie dodaje wszystkie produkty z tymi samymi gramami, a „Cofnij” w komunikacie zdejmuje je razem.

## Poprawianie po fakcie

Rzecz do innego posiłku: w tym samym arkuszu „Przenieś do” (`przen` w `ui/app.js`) to dwa ruchy. Stuknięcie w posiłek przenosi, „Jutro” robi kopię, a „Całe śniadanie” (nazwa posiłku) zaznaczone wcześniej bierze wszystko. Gramy zmienione przed przeniesieniem idą razem z rzeczą, „Cofnij” oddaje jedno i drugie. Test: `tests/przegrane.js`.

Szukanie w bazie online po odmowie serwera (429 albo 5xx) ponawia się samo dwa razy co 2 s, potem na pierwszym miejscu stoi „Skanuj kod”. Rusza nadal tylko po stuknięciu.

Podmiana składnika: arkusz porcji pozycji z dziennika pokazuje „Zamień na, te same N g”, czyli do sześciu produktów z tej samej grupy (orzechy, owoce, nabiał, pieczywo, kasze, mięso i inne): najpierw to, co zwykle trafia do tego posiłku, potem ulubione i `BASE`. Stuknięcie podmienia nazwę i makro, a gramy i miejsce na liście zostają, „Cofnij” przywraca poprzedni produkt. „Szukaj innego” otwiera wyszukiwarkę, a wybrany tam produkt też zastępuje pozycję z tymi samymi gramami. Grupy są w `GRP` (wzorce na nazwie bez polskich znaków, wygrywa słowo stojące w nazwie najwcześniej), `MIX` łapie gotowe dania, nawet gdy nazwa zaczyna się od mięsa (kurczak z ryżem), a `stt` pilnuje stanu: suchy ryż zamienia się tylko na suche kasze i makaron, ugotowane na ugotowane, wędzone, z puszki i kiszone na takie same, a surowe mięso na surowe albo nieopisane. Po zmianie wzorców `node tools/grp_check.js` wypisuje grupę i stan każdego produktu z `BASE`.

## Notatka wklejona w pole

Ten sam posiłek ma dać ten sam wynik bez względu na to, jak ktoś go zapisał. Pilnuje tego `tests/pisownia.js`.

- `bezSmieci` i `czyste` w `core/util.js`: twarda spacja ze strony, znak bez szerokości, „ą” złożone z dwóch znaków (tak kopiuje Mac), obrazek przy słowach i same wielkie litery. Kropkę na końcu zdejmuje `rawQ` w `ui/app.js`, inaczej „serdelki.” nic nie znajdowały.
- `bezNumerow`: „1. ”, „2. ”, „3) ” po kolei to numery wierszy, a nie ilości („1) 2 jajka” dawało półtora jajka).
- Tekst z końcem wiersza wklejony w jednowierszowe „Dodaj” otwiera duże pole „Powiedz, co było”. Samo pole sklejało wiersze i „jajka 3⏎chleb 2 kromki” dawało dwa jajka i trzy kromki. W „Zamień” i przy paragonie wklejanie zostaje zwykłe.
- Data (`core/data.js`): „28.12”, „28.12.2026”, „2026-12-28”, „28 grudnia”, także z dniem tygodnia obok, mówi, do którego dnia idzie posiłek. „12.10 obiad” to godzina, „1/12 pizzy” to ułamek, „1.05 l” to miara. Data bez roku to najbliższy taki dzień, najwyżej dwa tygodnie naprzód.
- Godzina: gdy w notatce są co najmniej dwie i nie ma nazw posiłków, śniadanie to pierwsza rzecz od 5:30, która nie jest samą kawą, obiad i kolacja to rzeczy najbliżej zwykłej pory (13:00–16:30 i 19:00–20:00), ale nie samo jabłko, gdy jest coś więcej, a reszta to przekąski (`poGodzinach` w `core/notka.js`). Jedna godzina niczego nie zmienia.
- „Spaliłam na rowerze 400 kcal” i „rower 400 kcal” obok jedzenia to kalorie, których się nie zjadło. „Po treningu 500 kcal” i „na siłowni 250 kcal baton” to jedzenie.
- Skróty z jadłospisów (`skroty` w `core/notka.js`): „2 łyż. oliwy”, „3 szt. jajek”, „1 por. zupy”, „0,5 szkl. ryżu”, „chleb żyt.”. Wcześniej kropka urywała miarę: dwie łyżki oliwy miały 88 kcal zamiast 248, a „por.” dodawał pora. Rozwija je też szukanie jednej rzeczy (`rawQ`), a kropka, która kończy zdanie, dalej je kończy („ryż 100 g. Kurczak 150 g”).
- „Ś:”, „O:”, „K:” i „Posiłek 1”, „Posiłek 2”, „Posiłek 3” to nazwy posiłków (`poLiterach`), „Rano”, „Południe” i „Wieczór” też. Dwa ponumerowane posiłki tracą tylko numer, bo nie wiadomo, które to z trzech.
- Kropki prowadzące („owsianka......60 g”), nawias z kaloriami („schabowy (700 kcal)”) i kreska przed nimi („zupa krem - 300 kcal”) czytają się jak zwykły zapis. Kreska nie zostaje w nazwie.
- „1 1/2 szklanki”, „1½ szklanki” i „2 i 1/2 kromki” to jedna liczba (`polt`). „Jajka 2 i 1/2 bułki” to dalej dwie rzeczy.
- Słowa bez ogonków zakończone jak czasownik („zjadlem”) mijają się w ciszy tylko wtedy, gdy to znany czasownik: „karmelem” i „kisielem” to jedzenie i nie mogą zniknąć.

Każda nowa reguła w tym miejscu potrafi zgubić zdanie, które stoi tuż obok („po treningu 500 kcal”). Zanim wejdzie, puść `node tests/tester/zdania.js /stara /nowa lista.txt --wszystko` na setce zdań napisanych obok reguły, a nie tylko na zdaniach, które ma poprawić.

## Sztuki

Ten sam produkt dodany do posiłku kilka razy (te same gramy) stoi w liście jako jeden wiersz: „2 × 350 g”, makro i kalorie razem. Przy 2–4 sztukach pod wierszem widać brzegi kolejnych kart jak w stosie, od 5 sztuk dochodzi znaczek z liczbą (×7). Arkusz porcji takiego wiersza ma „Sztuki − +”: dokłada albo zdejmuje sztuki, a gramy (wtedy „Gramy na sztukę”), „Usuń” i „Zamień na” działają na wszystkie sztuki z wiersza. W danych zostają osobne pozycje, więc sumy, kopie, „Jak wczoraj” i eksport działają jak wcześniej; grupowanie robi tylko widok (`grpd`, `rowItem`, `grpOf` po posiłku, nazwie, gramach i kaloriach). „Jak wczoraj” pisze wtedy „3× Jajko”.

## Zjedz palcem

Arkusz porcji pojedynczego produktu pokazuje go na rysunku, a porcję się zjada: stuknięcie zjada kawałek, pociągnięcie kilka naraz albo tyle, dokąd dojedzie palec, a ruch z powrotem oddaje. Co zniknęło, to jest zjedzone, więc gramy i kalorie liczą się same. Na start jedzenie stoi całe, a zwykła porcja jest już wpisana i zaznaczona przerywaną linią, dlatego „Dodaj” to dalej jedno stuknięcie. Pole z gramami działa jak zawsze: po wpisaniu liczby rysunek ją dogania. Kilka takich samych sztuk w jednym wierszu ma arkusz ze sztukami i miarami, jak wyżej.

- `kes(f)` w `core/kesy.js` wybiera rysunek ze słów w nazwie (wygrywa słowo stojące najwcześniej, a gdy żadne nie pasuje, decyduje skład: płynne do szklanki, reszta na talerz) i mówi, ile gramów waży część. Wagi części biorą się z miar domowych (`core/miary.js`) albo z opakowania. `ileTo` zamienia gramy na słowa („2 z 8 kawałków”, „½ szklanki”).
- Rysunek w `ui/kesy-rys.js` to części z miejscem, kierunkiem i liczbą kęsów. Zjedzone wycina `clipPath`, a pod spodem czekają resztki: ości, skórka, papierek. Nowy rysunek: wpis w `RYS` i wzorzec w `core/kesy.js`.
- Tryby: `kat` (koło z kawałkami), `os` (jedna rzecz zjadana wzdłuż albo z góry na dół), `pole` (osobne sztuki), `gesty` (kupka drobnych rzeczy, palec zbiera garść).
- Dźwięk powstaje z szumu w telefonie, bez plików, a wyłącza go głośnik w rogu. Drgnięcie na iPhonie daje ten sam systemowy przełącznik co przy liczbach (`ui/pas.js`).
- Klawiatura i czytnik ekranu: strzałki zjadają i oddają po kęsie, a `aria-valuetext` mówi gramy, słowa i kalorie. Przy ograniczonym ruchu nie ma okruszków ani drżenia.

## Paragon i „Kupione ostatnio”

„Skanuj kod, paragon, etykietę” w Dodaj ma trzy zakładki i pamięta, czy ostatnio był kod, czy paragon (`fit.skan`). Paragon to zdjęcie albo wklejony tekst, np. skopiowany ze zdjęcia w iPhonie; nazwy i ceny mogą przyjść w osobnych blokach. Aplikacja wyciąga z niego nazwy, rozwija skróty z kas i dopasowuje do produktów z telefonu (`core/paragon.js`; całe nazwy z kas, których skróty nie wystarczają, są w `core/paragon-nazwy.js`), a ekran „Sprawdź zakupy” dzieli je na „Do sprawdzenia”, „Rozpoznane” i „Pominięte” (chemia, kosmetyki). Stuknięcie w wiersz pokazuje do trzech propozycji, „Szukaj” (zwykłe okno Dodaj, `parItem`) i „Pomiń”. Zamknięte sprawdzanie zostaje do powrotu, dopóki aplikacja jest otwarta.

Zdjęcie czyta `platform/paragon-zdjecie.js` w całości w telefonie: modele PaddleOCR przez onnxruntime-web w osobnym wątku (`platform/paragon-watek.js`), najpierw linie tekstu, potem litery w każdej linii. Pliki z `vendor/paragon/` (ok. 25 MB) pobierają się przy pierwszym zdjęciu i zostają w pamięci service workera. Wątek ma limit pamięci 1 GB i przy odmowie próbuje mniej, bo Safari na iPhonie potrafi odmówić domyślnym 4 GB; po minucie bez zdjęć się wyłącza. `fit.ocr` zostaje w localStorage, gdy aplikacja padnie w trakcie czytania, i następnym razem podpowiada wklejenie tekstu.

Zatwierdzone rzeczy trafiają na górę Dodaj jako „Kupione ostatnio”, z plusem i porcją z ostatniego razu. Nie ma ilości ani „ile zostało” (decyzja z 21 grudnia 2026): rzecz znika sama po terminie zależnym od grupy (`termin`: pieczywo, mięso i ryby 4 dni, warzywa i owoce 7, nabiał 10, suche i mrożone 60) albo przez „Usuń z kupionych” w oknie porcji. Zapis: `S.bought` (produkt, dzień zakupu `d`, do kiedy `x`, `off` po usunięciu) i `S.par` (poprawki z ekranu sprawdzenia: następnym razem ta sama nazwa jest od razu rozpoznana, także z jedną pomyłką czytnika). Tekst paragonu, ceny i sklep nie są zapisywane.

Pusty posiłek ma na górze listy „Dodaj” dwie propozycje obok siebie (`ui/karta.js`), w przerywanej ramce, bo jeszcze ich nie wpisano. Jedno stuknięcie wpisuje całość i zamyka listę. Znikają przy szukaniu i po pierwszym wpisie. Więcej ich nie ma: każda następna kosztuje więcej czasu, niż oszczędza. Kolejność liczy `core/typowe.js`: pięć prostych sposobów (jak ostatnio, często ostatnio, ten sam dzień tygodnia, robocze albo weekend, co szło po poprzednim posiłku) ma wagę według tego, jak trafiałyby w ostatnich 14 posiłkach, a druga propozycja różni się od pierwszej więcej niż jedną rzeczą albo jest „Z lodówki”. Zaraz po stuknięciu pod posiłkiem stoi wiersz poprawek: gotowe zmiany z historii („Migdały → Orzechy włoskie”) i składniki; stuknięty składnik pokazuje w tym samym miejscu, co zamiast niego. Wiersz znika po poprawce i po każdym innym wpisie. Sprawdza to `tests/szablony.js` i `tests/poprawki.js`.

„700 kcal” wpisane w szukanie daje wpis bez gramów, z makro w proporcjach zwykłego posiłku (`srednio`), a na liście palec zmienia jego kalorie. Test: `tests/samo-kcal.js`.

„Z lodówki” (`core/lodowka.js`) układa z kupionych rzeczy najbliższy posiłek dnia: druga z dwóch propozycji, jedno stuknięcie wpisuje całość, gramy poprawia się potem palcem na liście. Są najwyżej dwie propozycje, a gdy posiłek ma „Jak wczoraj”, jedna. Każda rzecz ma rolę i porcję najmniejszą, zwykłą i największą (`POR`; własna porcja z ostatniego razu wygrywa), zestawy są w `WZORY`, a gramy dobiera `dobierz` tak, żeby zbliżyć dzień do pasma kalorii i widełek białka, nigdy nie wychodząc ponad pasmo. Bez celu kalorii są same zwykłe porcje i nie ma propozycji przekąski. Zakupy z paragonu nie mają ilości, więc świeże mięso, ryba i gotowe danie przestają być proponowane po dwóch wpisach od zakupu. Rzeczy z listy zakupów mają ilość (`q`, w gramach, tylko do liczenia), więc znikają, gdy się skończą. W ciąży odpadają rzeczy, których się wtedy unika (`CIAZA`).

Lista zakupów (`core/zakupy.js`, `S.lista`) powstaje jednym stuknięciem z 28 dni dziennika (od 4 dni wpisów, nowsze ważą więcej). Ugotowane rzeczy zamienia na surowe (`SUROWE`), a gramy na kubki, sztuki i opakowania (`OPAK`). Odhaczone w sklepie od razu jest w „Kupione ostatnio”, więc paragon nie jest potrzebny; odznaczenie oddaje poprzedni zakup. Rzeczy z szafki trafiają do „Sprawdź w domu”, słodycze do „Zachcianki”. Najwyżej jedna propozycja: białko do celu (nabiał albo tofu, tylko gdy ktoś je jada). Rzeczy dopisane jednym ciągiem albo wklejone z Notatek („kup mleko, chleb i masło”, wiersze z myślnikami) stają się osobnymi rzeczami (`naRzeczy`), bo jednego wiersza nie da się odhaczać po kolei; „mleko 1,5 l” i „sól i pieprz” zostają całe.

Stół (`core/stol.js`) to święta i imprezy bez liczenia. W święto (`STALE`, `wielkanoc()`) na Diecie stoi cichy wiersz, a koło nie pokazuje „ponad cel”. Następnego dnia (do trzech dni) Szlif pyta, co było na talerzu, i otwiera stół: stuknięcie w talerz to zwykła porcja, następne to dokładka, liczbę zmienia palec w bok. Potrawa jest zwykłym wpisem w posiłku tego dnia, więc stół czyta się z dziennika; `days[k].stol` mówi tylko, jaki to stół, a `S.settings.stol` pamięta „Pomiń”. Wesele, urodziny, grill i impreza otwierają się po wpisaniu tego słowa w szukaniu (`SLOWA`). Porcje i potrawy są w `P`, stoły w `STOLY`. Skok wagi o co najmniej 0,7 kg w najwyżej tydzień dostaje kartę z przeliczeniem na pierogi (`prawda()`), nigdy w ciąży.

## Własny produkt ze zdjęcia etykiety

Zdjęcie tabeli wartości odżywczych można zrobić z trzech miejsc: „Własny produkt”, zakładka „Etykieta” w „Skanuj” i ekran nieznanego kodu (wtedy produkt zapisuje się z kodem i następny skan go znajduje). Czyta je ten sam czytnik co paragon, ale `kawalki()` oddaje kawałki tekstu z położeniem, a gdy wynik jest niepewny, czyta drugi raz sam wycinek z tabelą. Liczby na 100 g wybiera `core/etykieta.js`. Na ekranie są obok wycinka ze zdjęcia, w kolejności z etykiety; te, których czytnik nie jest pewny, mają znaczek „sprawdź”. Porcja jest z opakowania, a gdy jej tam nie ma, z nazwy (`regula` w `core/miary.js`).

Etykiety z USA („Nutrition Facts”) podają wartości na porcję, więc na razie nie są czytane: lepiej nic niż liczby kilka razy za małe.

## Dzień z telefonu („Ślady”, wersja próbna)

Ustawienia → Dieta → „Dzień z telefonu”. Automatyzacje iPhone'a dopisują do notatki „Ślady” wiersze z datą: płatność zbliżeniowa (sklep i kwota) i otwarcie aplikacji MultiSport. „Wklej notatkę” czyta schowek i otwiera listę zdarzeń, a nic nie zapisuje się bez „Zapisz”. Po pierwszym wklejeniu (`S.settings.slad`) na końcu rzędu na Diecie jest zakładka „Telefon”, a w jej pasku „Wklej notatkę”. Jak każda zakładka tylko zmienia pasek.

- `core/slad.js` czyta notatkę: daty po polsku i angielsku, zmienne w jednym wierszu albo pod sobą. Dzieli ją po datach, a nie po wierszach (schowek potrafi zgubić końce wierszy), i z każdego zapisu ogląda tylko początek, więc czas rośnie razem z notatką. Wyrażenie, które szuka zapisu w całej notatce naraz, przy 160 płatnościach zawieszało ekran na kilka sekund. Kwota wstawiona wprost do notatki zostaje w niej plikiem i ginie przy kopiowaniu, więc w notatce „Ślady” sama data z nazwą to płatność bez kwoty: Szlif pyta, ale niczego się z niej nie uczy.
- Znana kwota w znanym miejscu ma od razu treść, resztę rozstrzyga pytanie „Co to było?”. iPhone zapisuje też odrzucone przyłożenia: ta sama kwota (albo brak kwot) w ciągu 5 minut to jeden zakup, „3 próby kartą, liczę raz”; inna kwota zaraz potem daje przycisk „Karta odrzucona”.
- MultiSport to zawsze pytanie „Co było na treningu?”, bo aplikację otwiera się też poza siłownią. Jedno na dzień, dopiero godzinę po otwarciu i tylko gdy w tym dniu nie ma żadnego treningu. Wcześniej mówi, od której zapyta (`x.czeka`), i nie uznaje śladu za załatwiony. Pierwszy jest plan z tego dnia tygodnia albo zwykłe cardio (`cHabit`).
- Słowa wpisane w pytaniu zamieniają „Zapisz” na „Dalej”: najpierw widać, co z nich wyszło, a dopiero drugie stuknięcie zapisuje.
- Ślady starsze niż 14 dni się nie liczą, a obsłużone (`slad.ok`) tyle samo dni się pamięta.
- `core/reguly.js` podsuwa zwyczaj z warunkiem („W dzień treningu”), zawsze niezaznaczony.
