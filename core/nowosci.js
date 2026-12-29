/* „Co nowego”: co doszło do aplikacji i gdzie to jest. Po aktualizacji prowadzi do tego przycisk w komunikacie, potem kropka przy zębatce, a cała lista jest w Ustawieniach.
   Przy każdej wersji, w której ktoś zobaczy coś nowego, dopisz tu wiersz (same poprawki błędów go nie potrzebują).
   v: wersja, k: klucz (dokąd prowadzi „Pokaż”, mówi NWG w ui/app.js; bez wpisu w NWG nie ma przycisku), g: grupa na liście,
   t: nazwa, o: co to daje, w: gdzie to jest, b: komunikat, gdy na ekranie nie ma jeszcze czego pokazać. */
export const VER='1.54.0'; // porównuje ją ui/app.js (taSama)
export const GRUPY=[['dieta','Dieta'],['trening','Trening'],['postep','Kalendarz'],['ustaw','Ustawienia']];
const WSPOLNE=[
  {v:'1.47.0',k:'rece',g:'trening',t:'Hantle na jedną rękę',o:'Przy rozpiętkach, wznosach bokiem i innych hantlach stoi teraz, że liczba to jeden hantel. Dawne wpisy zostają bez zmian.',w:'Trening › ćwiczenie z hantlami',b:'Pokaże się przy ćwiczeniu z hantlami'},
  {v:'1.47.0',k:'superseria',g:'trening',t:'Superseria do wyboru',o:'Dwa ćwiczenia na zmianę, na przykład biceps i triceps, a przerwa dopiero po obu.',w:'Trening › ćwiczenie w planie, a w trakcie: ⋯ przy ćwiczeniu',b:'Pokaże się przy ćwiczeniu w planie'},
  {v:'1.46.0',k:'dokoncz',g:'trening',t:'Zapisany trening da się dokończyć',o:'Brakujące serie czekają w „Popraw serie”, wystarczy ptaszek. Dopiszesz tam też serię, ćwiczenie albo „Zabrakło sił”.',w:'Trening › zapisany trening › Popraw serie',b:'Pokaże się po pierwszym zapisanym treningu'},
  {v:'1.46.0',k:'piec',g:'dieta',t:'Minutnik do mrożonej pizzy',o:'Dodaj mrożoną pizzę, frytki albo paluszki, a obok „Cofnij” stanie „Minutnik”. Dzwoni, gdy Szlif zostaje na ekranie.',w:'Dodaj › Szukaj',q:'mrożona pizza'},
  {v:'1.41.0',k:'menu',g:'dieta',t:'Same kalorie z menu',o:'Przy pizzy, burgerze i kebabie wybierasz jedną z trzech liczb albo wpisujesz swoją. Gramów nie trzeba.',w:'Dodaj › Szukaj',q:'pizza'},
  {v:'1.41.0',k:'cel',g:'dieta',t:'Cel kalorii pod kołem',o:'Stuknij koło na górze Diety i przesuń liczbę palcem.',w:'Dieta › koło'},
  {v:'1.41.0',k:'sasiad',g:'trening',t:'Liczba obok jednym stuknięciem',o:'Na kole stuknij sąsiednią liczbę, a od razu ją weźmiesz.',w:'W treningu › na dole'},
  {v:'1.40.0',k:'pulpit',g:'dieta',t:'Na dole Diety czeka jedna rzecz',o:'Najbliższy posiłek albo waga. Kalendarz i wykres wagi są pod datą u góry.',w:'Dieta › na dole'},
  {v:'1.40.0',k:'proba',g:'trening',t:'Ciężar na próbę',o:'Nowe ćwiczenie dostaje propozycję z podobnych, które już robisz. Zapisze się dopiero, gdy ją odhaczysz.',w:'W treningu › nowe ćwiczenie'},
  {v:'1.39.0',k:'zwiniety',g:'trening',t:'Trening bez odklikiwania',o:'Otwarte jest tylko ćwiczenie, które robisz. Nieodhaczone serie dopiszesz na końcu jednym stuknięciem.',w:'W treningu › Zakończ'},
  {v:'1.39.0',k:'wlasny',g:'dieta',t:'Własny produkt z samej nazwy',o:'Kalorie i makro podpowiadają się z podobnych produktów. Porcję wybierasz jednym stuknięciem: ½, 1, 1½ albo 2.',w:'Dodaj › Własny produkt'},
  {v:'1.39.0',k:'nauka',g:'trening',t:'Przerwa i krok ciężaru same',o:'Szlif bierze je z Twoich treningów, więc z Ustawień zniknęła sekcja Trening. Zmienisz je przy ćwiczeniu.',w:'W treningu › ⋯ przy ćwiczeniu'},
  {v:'1.37.0',k:'sedzia',g:'trening',t:'Sędzia: aparat liczy powtórzenia',o:'Próbna wersja, „Pokaż” ją włącza. Postaw telefon i zrób serię. Liczy sam, połówek nie zalicza i wpisuje wynik.',w:'W treningu › ⋯ przy ćwiczeniu'},
  {v:'1.36.0',k:'kciuk',g:'trening',t:'Trening pod kciukiem',o:'Dni i Start są na dole. W trakcie treningu kilogramy, powtórzenia i ptaszek też, zawsze w tym samym miejscu. Dzień zmienisz, przesuwając plakat w bok.',w:'Trening › pasek na dole',b:'Pokaże się, gdy skończysz trwający trening'},
  {v:'1.35.0',k:'sila',g:'postep',t:'Siła jest teraz w Treningu',o:'Wynik ćwiczenia i plan na 12 tygodni są w jednym miejscu. Kalendarz i waga są pod datą na górze Diety.',w:'Trening › Progres',b:'Progres pokaże się po pierwszym treningu z planu'},
  {v:'1.34.0',k:'podaj',g:'trening',t:'Podaj plan albo posiłek kodem',o:'Pokazujesz kod, druga osoba celuje aparatem i ma cały plan albo ten sam obiad.',w:'Trening › ⋯ przy planie › Podaj plan, a posiłek: Dodaj › Skanuj › Kod'},
  {v:'1.33.0',k:'ruchomy',g:'trening',t:'Plan zmieniany palcem',o:'Stuknij ćwiczenie i zmień serie, powtórzenia albo ciężar. Za kropki po lewej przeciągniesz je wyżej, niżej albo na inny dzień.',w:'Trening › ćwiczenie w planie',b:'Pokaże się, gdy skończysz trwający trening'},
  {v:'1.31.0',k:'palec',g:'dieta',t:'Zjedz palcem',o:'Zamiast wpisywać porcję, zjedz ją z ekranu: kawałek pizzy, pół szklanki mleka, trzy jajka.',w:'Dodaj › dowolny produkt'},
  {v:'1.30.0',k:'trening',g:'trening',t:'Trening od nowa',o:'Najbliższy trening z ciężarami na dziś, progres od głównych bojów i zwykła lista treningów.',w:'Trening',b:'Pokaże się, gdy skończysz trwający trening'},
  {v:'1.28.0',k:'etykieta',g:'dieta',t:'Własny produkt ze zdjęcia etykiety',o:'Zdjęcie tabeli z opakowania, a kalorie i makro przepisują się same.',w:'Dodaj › Skanuj › Etykieta'},
  {v:'1.27.0',k:'historia',g:'ustaw',t:'Historia z Hevy, Strong i FitNotes',o:'Stare treningi z pliku, żeby cele liczyły się od razu z nich.',w:'Ustawienia › Dane'},
  {v:'1.26.0',k:'liczby',g:'postep',t:'Duże liczby palcem w bok',o:'Gramy, waga, makro i minuty bez klawiatury. Stuknięcie w liczbę dalej pozwala ją wpisać.',w:'Dieta › Waga i każda duża liczba z − i +'},
  {v:'1.26.0',k:'wybor',g:'trening',t:'Ćwiczenie z listy, z ostatnim wynikiem',o:'Przy zamianie najpierw to, co już było robione na tę samą partię.',w:'W treningu › ⋯ przy ćwiczeniu › Zamień na inne'},
  {v:'1.25.8',k:'porcje',g:'dieta',t:'Porcje, które pasują do produktu',o:'Łyżeczka oliwy, plaster sera, garść orzechów zamiast 50–250 g wszędzie.',w:'Dodaj › dowolny produkt'},
  {v:'1.25.5',k:'przerwa',g:'trening',t:'Poprawka ciężaru nie zeruje przerwy',o:'Zmień kilogramy w zrobionej serii i stuknij ptaszek, a odliczanie leci dalej.',w:'W treningu › zrobiona seria'},
  {v:'1.25.2',k:'mail',g:'dieta',t:'Usuń albo podwój jednym ruchem',o:'Przesuń produkt na liście dnia: w lewo usuwa, w prawo podwaja.',w:'Dieta › lista dnia',b:'Dodaj coś do dnia, a potem przesuń to w lewo albo w prawo'},
  {v:'1.25.2',k:'jezyk',g:'ustaw',t:'Szlif po angielsku',o:'Ta sama aplikacja i te same wpisy.',w:'Ustawienia › O aplikacji'},
  {v:'1.25.1',k:'uwagi',g:'ustaw',t:'Zgłoś uwagę',o:'Coś się zepsuło albo wkurza? Napisz o tym prosto z aplikacji.',w:'Ustawienia › Zgłoś uwagę'},
  {v:'1.25.0',k:'plyty',g:'trening',t:'Płyta po każdym treningu',o:'Okładka i utwór z Twoich serii.',w:'Trening › Historia › Wszystkie treningi › Okładki',b:'Pierwsza płyta pojawi się po treningu'},
  {v:'1.23.2',k:'komplet',g:'trening',t:'Całe ćwiczenie naraz',o:'„Zapisz 4” zapisuje wszystkie serie ćwiczenia. „Cofnij” oddaje poprzedni stan.',w:'W treningu › na dole, nad kilogramami'},
];
/* tylko po polsku: te rzeczy znają tylko polskie nazwy, więc angielska wersja ich nie ma (tools/en.js, LATKI) */
const POLSKIE=[
  {v:'1.55.0',k:'drugie',g:'dieta',t:'Drugie śniadanie',o:'Powiedz „na drugie śniadanie banan”, a dostanie własne miejsce między śniadaniem a obiadem. Kto go nie je, nie zobaczy żadnej zmiany.',w:'Dieta › mikrofon albo Ustawienia › Dieta'},
  {v:'1.54.0',k:'przepis',g:'dieta',t:'Wklej przepis',o:'Skopiuj składniki ze strony albo z wiadomości, a Szlif policzy cały garnek i Twoją porcję.',w:'Dodaj › pole na górze'},
  {v:'1.54.0',k:'tytul',g:'dieta',t:'Zły posiłek? Stuknij jego nazwę',o:'W otwartym oknie „Dodaj” wybierzesz inny, bez cofania się.',w:'Dodaj › nazwa posiłku na górze'},
  {v:'1.53.0',k:'trend',g:'postep',t:'Sprawdź, dokąd idzie waga',o:'Linia pomija dzienne wahania. Po miesiącu pełnych wpisów zwykle widać też, ile spalasz.',w:'Kalendarz › Waga',b:'Pokaże się po drugim ważeniu'},
  {v:'1.53.0',k:'tydzien',g:'postep',t:'Porównaj tydzień z poprzednim',o:'Jedzenie, treningi i waga obok siebie. Niżej: skąd masz białko i kalorie.',w:'Kalendarz › liczby na górze'},
  {v:'1.53.0',k:'partie',g:'trening',t:'Sprawdź, którą partię pomijasz',o:'Serie z ostatnich 7 dni, a obok tyle, ile robisz zwykle.',w:'Trening › Progres › Serie na partię',b:'Pokaże się po pierwszym zapisanym treningu'},
  {v:'1.53.0',k:'inaczej',g:'trening',t:'Mów tylko to, co było inaczej',o:'„Jak w planie, tylko ława ostatnia seria 7” zapisuje cały trening. Reszta idzie z planu.',w:'Trening › mikrofon na dole'},
  {v:'1.52.0',k:'zamiana',g:'trening',t:'Zajęty sprzęt?',o:'Stuknij ⋯ przy ćwiczeniu i od razu wybierz zamiennik.',w:'W treningu › ⋯ przy ćwiczeniu'},
  {v:'1.52.0',k:'ssmow',g:'trening',t:'Superseria na głos',o:'„Biceps z tricepsem w superserii 3x12” zapisuje oba ćwiczenia jako parę.',w:'Trening › mikrofon na dole'},
  {v:'1.52.0',k:'dania',g:'dieta',t:'Więcej dań, lepsze kalorie',o:'Doszło 230 pozycji, na przykład bitki i paella. Dżem, frytki, lasagne i inne częste rzeczy mają poprawione kalorie. Dawne wpisy zostają bez zmian.',w:'Dodaj › Szukaj',q:'bitki'},
  {v:'1.51.0',k:'slady',g:'dieta',t:'Dzień z telefonu, próba',o:'iPhone zapisuje w notatce, gdzie płacisz i kiedy otwierasz MultiSport. Wieczorem ją wklejasz, a Szlif pyta tylko o to, czego nie zna.',w:'Ustawienia › Dieta › Dzień z telefonu'},
  {v:'1.50.0',k:'karta',g:'dieta',t:'Propozycje posiłku są na liście',o:'Stuknij „+ Obiad”: na górze czekają dwa zestawy z Twoich wpisów. Jedno stuknięcie wpisuje całość, a zaraz potem możesz coś w nim zamienić albo zdjąć.',w:'Dodaj › na górze listy',b:'Pojawią się przy pustym posiłku, gdy będzie z czego podpowiadać'},
  {v:'1.49.0',k:'zwin',g:'dieta',t:'Paski na dole się zwijają',o:'Stuknij wybrany przycisk jeszcze raz: „Obiad”, „Waga” albo swój trening. Zostaną same przyciski i więcej miejsca na listę. Następne stuknięcie rozwija pasek.',w:'Dieta i Trening › na dole'},
  {v:'1.47.0',k:'oko',g:'dieta',t:'Zrób zdjęcie obiadu',o:'Szlif pokazuje, co to może być, a Ty stukasz w dobre. Zdjęcie nie wychodzi z telefonu. Za pierwszym razem pobiera się 40 MB.',w:'Dieta › aparat na dole'},
  {v:'1.45.0',k:'zwykle',g:'dieta',t:'„Śniadanie jak zwykle”',o:'Wpisuje to, co jesz najczęściej. Drugi częsty zestaw podmienisz jednym stuknięciem.',w:'Dieta › mikrofon',q:'śniadanie jak zwykle'},
  {v:'1.45.0',k:'resztki',g:'dieta',t:'Coś zostało na talerzu',o:'„Stek z frytkami, frytki zostały” albo „pizza, dwa kawałki zostały”: liczy się tylko to, co zjedzone.',w:'Dieta › mikrofon',q:'stek z frytkami, frytki zostały'},
  {v:'1.45.0',k:'cardio',g:'trening',t:'Basen i bieganie też na głos',o:'„Ława 3 serie po 10, 60 kilo, potem 20 minut basenu”. Jedzenie z tego samego zdania trafia na Dietę.',w:'Trening › mikrofon na dole'},
  {v:'1.44.0',k:'trmow',g:'trening',t:'Powiedz trening po powrocie',o:'„5x8 ława, 100 kilo każda seria”. Mikrofon obok „Start” robi z tego gotowe serie.',w:'Trening › na dole'},
  {v:'1.44.0',k:'mow',g:'dieta',t:'Powiedz, co było',o:'Mikrofon obok „+” otwiera pole do mówienia. Pizza przeczytana z menu to jedna rzecz, a „nie, trzy jajka” poprawia, zamiast dodawać.',w:'Dieta › na dole'},
  {v:'1.44.0',k:'kuchnia',g:'dieta',t:'Gotujesz dla kilku osób',o:'„Gotuję dwa filety i cztery bułki na cztery osoby”: do dnia wchodzi tylko Twoja porcja.',w:'Dodaj › Szukaj',q:'gotuję dwa filety i cztery bułki na cztery osoby'},
  {v:'1.43.0',k:'dni',g:'dieta',t:'Kilka dni w jednym zdaniu',o:'„Wczoraj na kolację pizza, dziś owsianka” albo „w Wigilię barszcz i karp”: każda rzecz trafia do swojego dnia. Nieznanemu daniu dajesz kalorie jednym stuknięciem.',w:'Dodaj › Szukaj',q:'wczoraj na kolację pizza, dziś owsianka'},
  {v:'1.42.0',k:'zdanie',g:'dieta',t:'Cały dzień jednym zdaniem',o:'Stuknij mikrofon na klawiaturze i mów: „na śniadanie owsianka, na obiad schabowy z ziemniakami, na kolację dwa tosty”. Posiłki rozdzielą się same.',w:'Dodaj › Szukaj',q:'na śniadanie owsianka, na obiad schabowy z ziemniakami, na kolację dwa tosty'},
  {v:'1.38.0',k:'zamowienie',g:'dieta',t:'Zakupy ze zrzutu ekranu',o:'Zrzut zamówienia ze sklepu w telefonie czyta się jak paragon. Produkty są potem pod ręką przy dodawaniu posiłku.',w:'Dodaj › Skanuj › Paragon'},
  {v:'1.35.0',k:'miejsca',g:'dieta',t:'Jedzenie z piekarni i sieci',o:'McDonald’s, KFC, Taco Bell, Żabka Cafe, Orlen, Lubaszka, Putka, Gorąco Polecam i inne: burger, kanapka albo pizza z wagą całej sztuki.',w:'Dodaj › Szukaj',q:'Lubaszka'},
  {v:'1.32.0',k:'stol',g:'dieta',t:'Święta i imprezy bez liczenia',o:'W Wigilię odłóż telefon. Dzień później odhaczysz cały stół.',w:'Dieta › dzień po święcie, a wesele i grill: Dodaj › Szukaj',q:'wesele'},
  {v:'1.25.7',k:'plan',g:'trening',t:'Nowy plan z jednego zdania',o:'Napisz „push: ława 4x6, OHP 3x8” albo wklej plan z notatek.',w:'Trening › Nowy plan'},
  {v:'1.25.6',k:'lista',g:'dieta',t:'Lista zakupów na tydzień',o:'Z tego, co zwykle jesz. Odhaczone w sklepie jest od razu w „Kupione ostatnio”.',w:'Dieta › na samym dole',b:'Pojawi się na dole Diety, gdy będzie z czego ją ułożyć'},
  {v:'1.25.3',k:'lodowka',g:'dieta',t:'Posiłek „Z lodówki”',o:'Składa się sam z kupionych rzeczy. Jedno stuknięcie i jest w dzienniku.',w:'Dodaj › na górze listy, przy najbliższym posiłku',b:'Pojawi się przy posiłku, gdy w „Kupione ostatnio” będzie z czego go złożyć'},
  {v:'1.23.1',k:'paragon',g:'dieta',t:'Zakupy z paragonu',o:'Zdjęcie paragonu, a kupione rzeczy są pod ręką przy dodawaniu posiłku.',w:'Dodaj › Skanuj › Paragon'},
];
/* koniec polskich */
const nr=v=>String(v).split('.').reduce((a,x)=>a*1000+(+x||0),0);
export const NOWE=[...WSPOLNE,...POLSKIE].sort((a,b)=>nr(b.v)-nr(a.v)); // od najnowszych
export const nowsze=od=>NOWE.filter(x=>nr(x.v)>nr(od));
