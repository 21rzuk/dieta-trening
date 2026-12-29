/* Jak się robi ćwiczenie: nazwa | ustawienie | ruch | najczęstszy błąd (bez etykiety, małą literą; ekran pisze przed nim „Częsty błąd:”). Bez DOM. Test: tests/jak-cwiczenie.js.
   Własne słowa działu treningu, bez porad zdrowotnych. Zdanie najwyżej 100 znaków, całość najwyżej 230. Nowe ćwiczenie w core/cwiczenia.js musi mieć tu wiersz.
   To ok. 30 KB, dlatego plik wczytuje się dopiero po stuknięciu w opis, a nie przy otwarciu. */
const T=`
Wyciskanie sztangi na ławce|Połóż się tak, by oczy były pod sztangą, stopy stoją pewnie na podłodze.|Ściągnij łopatki, opuść sztangę do dolnej części klatki i wypchnij w górę.|odbijanie sztangi od klatki i odrywanie bioder od ławki
Wyciskanie hantli na skosie|Ustaw oparcie na około 30 stopni i oprzyj plecy, hantle trzymaj nad klatką.|Opuść je po bokach górnej części klatki, potem wypchnij nad barki.|za stromy skos, przez który pracują głównie barki
Wyciskanie żołnierskie (OHP)|Stań prosto, sztanga leży z przodu na barkach, dłonie tuż obok nich.|Napnij brzuch i pośladki i wypchnij sztangę nad głowę, blisko twarzy.|mocne wyginanie pleców do tyłu
Rozpiętki na maszynie|Usiądź tak, by uchwyty były na wysokości klatki, plecy przy oparciu.|Zbliż ręce przed sobą, łokcie lekko ugięte, i wracaj powoli.|barki idą do przodu, a plecy odklejają się od oparcia
Pompki na poręczach|Oprzyj się na poręczach na prostych rękach, barki trzymaj z dala od uszu.|Pochyl się lekko, zejdź, aż ramiona będą równo z podłogą, i wypchnij się w górę.|szybkie opadanie i zapadanie się w barkach
Wznosy bokiem|Stań prosto, hantle po bokach, łokcie lekko ugięte.|Unieś ręce na boki do wysokości barków i opuść je powoli.|zarzucanie hantli tułowiem, bo są za ciężkie
Prostowanie ramion na wyciągu|Stań przodem do wyciągu, złap drążek od góry, łokcie trzymaj przy bokach.|Wyprostuj ręce w dół i wróć, aż przedramiona będą trochę powyżej poziomu.|łokcie odchodzą od boków i pomaga cały tułów
Wyciskanie francuskie|Połóż się na ławce, sztangę trzymaj na prostych rękach nad barkami.|Zginaj tylko łokcie, opuść sztangę w stronę czoła i wyprostuj ręce.|łokcie rozjeżdżają się na boki
Martwy ciąg|Stań ze sztangą nad środkiem stóp, ugnij nogi i złap ją tuż obok łydek.|Wyprostuj plecy, napnij brzuch, odepchnij się nogami od podłogi i wstań.|sztanga odsuwa się od nóg, a plecy się zaokrąglają
Podciąganie na drążku|Zawiśnij na drążku, dłonie od góry, trochę szerzej niż barki.|Ściągnij łopatki w dół i podciągnij się, aż broda minie drążek.|machanie nogami i opuszczanie się tylko do połowy
Wiosłowanie sztangą|Pochyl się z prostymi plecami, nogi lekko ugięte, sztanga wisi na rękach.|Przyciągnij sztangę do pępka, łokcie prowadź do tyłu, i opuść powoli.|prostowanie się przy każdym powtórzeniu
Wiosłowanie hantlem|Oprzyj rękę i kolano na ławce, plecy proste, hantel wisi w drugiej ręce.|Przyciągnij hantel do biodra, łokieć blisko ciała, i opuść do prostej ręki.|skręcanie całego tułowia, żeby dźwignąć więcej
Ściąganie drążka wyciągu|Usiądź, uda pod wałkiem, złap drążek trochę szerzej niż barki.|Wypnij klatkę i ściągnij drążek do jej górnej części, potem wróć powoli.|odchylanie się daleko do tyłu i szarpanie
Face pull|Ustaw linę wyciągu na wysokości twarzy, złap jej końce i cofnij się o krok.|Przyciągnij ją do twarzy, łokcie wysoko, na końcu rozsuń dłonie na boki.|za duży ciężar i ciągnięcie całym ciałem
Uginanie ramion ze sztangą|Stań prosto, sztanga przy udach, dłonie od dołu na szerokość barków.|Zegnij łokcie i unieś sztangę do klatki, potem opuść do prostych rąk.|bujanie tułowiem i wysuwanie łokci do przodu
Uginanie ramion z hantlami|Stań prosto, hantle po bokach, łokcie przy ciele.|Zginaj łokcie i obracaj dłonie ku górze, potem opuść hantle powoli.|bujanie się i opuszczanie rąk tylko do połowy
Przysiad ze sztangą|Połóż sztangę na górze pleców, stopy na szerokość barków, palce lekko na zewnątrz.|Zejdź tak nisko, jak umiesz z prostymi plecami, i wstań, pchając całą stopą.|pięty się odrywają, a kolana schodzą do środka
Przysiad bułgarski|Stań tyłem do ławki i oprzyj na niej jedną stopę, drugą wysuń do przodu.|Zejdź prosto w dół na przedniej nodze i wypchnij się całą stopą.|przednia stopa za blisko ławki, przez co odrywa się pięta
Wypychanie na suwnicy|Oprzyj całe plecy i biodra, stopy połóż na platformie na szerokość barków.|Opuść ciężar, aż kolana zbliżą się do klatki, i wypchnij go całą stopą.|biodra odrywają się od siedziska na dole
Martwy ciąg rumuński|Stań prosto ze sztangą przy udach, kolana lekko ugięte.|Cofaj biodra i opuszczaj sztangę wzdłuż nóg, aż pociągnie tył ud, i wstań.|robienie z tego przysiadu albo zaokrąglanie pleców
Hip thrust|Oprzyj łopatki o ławkę, sztangę połóż na biodrach, stopy płasko na podłodze.|Unieś biodra, aż tułów będzie równo z udami, ściśnij pośladki i opuść.|wyginanie pleców na górze zamiast pracy pośladków
Uginanie nóg leżąc|Połóż się na brzuchu, wałek tuż nad piętami, kolana za brzegiem ławki.|Przyciągnij wałek do pośladków i opuść go powoli.|biodra unoszą się z ławki
Prostowanie nóg siedząc|Usiądź tak, by kolana były na brzegu siedziska, a wałek tuż nad stopami.|Wyprostuj nogi, zatrzymaj na chwilę i opuść powoli.|kopanie ciężaru i puszczanie go w dół
Wspięcia na palce|Stań przodem stóp na podwyższeniu, pięty wystają za krawędź.|Wespnij się na palce jak najwyżej, a potem opuść pięty poniżej krawędzi.|krótkie, szybkie odbijanie się
Plank|Oprzyj się na przedramionach i palcach stóp, łokcie pod barkami.|Napnij brzuch i pośladki i trzymaj ciało w prostej linii.|biodra opadają albo idą wysoko w górę
Allahy|Uklęknij przodem do wyciągu i trzymaj linę przy głowie.|Zwijaj tułów w dół, jakby żebra szły do bioder, i wracaj powoli.|ciągnięcie rękami i siadanie na piętach
Unoszenie nóg w zwisie|Zawiśnij na drążku na prostych rękach, nogi razem.|Unieś proste nogi do wysokości bioder albo wyżej i opuść je powoli.|rozbujanie całego ciała
Wyciskanie sztangi na skosie|Ustaw oparcie na około 30 stopni, stopy stoją pewnie na podłodze.|Opuść sztangę na górną część klatki i wypchnij ją prosto w górę.|odrywanie bioder od ławki
Wyciskanie hantli siedząc|Usiądź przy prawie pionowym oparciu, hantle trzymaj przy barkach.|Wypchnij je nad głowę i opuść do wysokości uszu.|plecy odklejają się od oparcia i mocno się wyginają
Wyciskanie Arnolda|Usiądź przy oparciu, hantle przed barkami, dłonie skierowane do twarzy.|Wypychaj w górę i jednocześnie obracaj dłonie do przodu, wróć tą samą drogą.|obracanie dłoni dopiero na samej górze
Wznosy bokiem na wyciągu|Stań bokiem do wyciągu, uchwyt z dołu złap dalszą ręką.|Unieś rękę w bok do wysokości barku i opuść ją powoli.|odchylanie tułowia, żeby pomóc ręce
Rozpiętki na bramie|Ustaw wyciągi na wysokości barków, złap uchwyty i zrób krok w przód.|Zbliż dłonie przed klatką, łokcie stale lekko ugięte, i wróć powoli.|zginanie łokci tak, że robi się z tego wyciskanie
Prostowanie ramion z linkami|Stań przodem do wyciągu z liną u góry, łokcie trzymaj przy bokach.|Wyprostuj ręce w dół, na końcu rozsuń końce liny na boki i wróć powoli.|łokcie idą do przodu i w górę przy powrocie
Prostowanie ramion nad głową|Trzymaj ciężar nad głową na prostych rękach, łokcie skierowane do przodu.|Zegnij łokcie, opuść ciężar za głowę i wyprostuj ręce.|łokcie uciekają na boki, a plecy się wyginają
Podciąganie chwytem neutralnym|Złap równoległe uchwyty, dłonie skierowane do siebie, i zawiśnij.|Podciągnij się, aż broda będzie nad uchwytami, i opuść do prostych rąk.|szarpanie i skracanie ruchu na dole
Wiosłowanie na wyciągu dolnym|Usiądź z prostymi plecami, stopy na podpórkach, kolana lekko ugięte.|Przyciągnij uchwyt do brzucha, ściągnij łopatki i wróć do prostych rąk.|bujanie się tułowiem w przód i w tył
Wiosłowanie T-sztangą|Stań nad sztangą, pochyl się z prostymi plecami i złap uchwyt.|Przyciągnij ciężar do brzucha i opuść go do prostych rąk.|podnoszenie tułowia razem z ciężarem
Wiosłowanie na maszynie|Oprzyj klatkę o podpórkę i złap uchwyty na prostych rękach.|Przyciągnij je do siebie, łokcie prowadź do tyłu, i wróć powoli.|odrywanie klatki od podpórki
Ściąganie drążka wąsko|Usiądź, uda pod wałkiem, złap wąski uchwyt, dłonie blisko siebie.|Ściągnij uchwyt do góry klatki, łokcie prowadź w dół, i wróć powoli.|kładzenie się do tyłu zamiast ciągnięcia łokciami
Narciarz na wyciągu|Stań przodem do wyciągu, pochyl się lekko, drążek trzymaj na prostych rękach.|Ściągnij go łukiem do ud, prawie nie zginając łokci, i wróć na wysokość oczu.|zginanie łokci, przez co pracuje głównie triceps
Odwrotne rozpiętki na wyciągu|Stań między wyciągami, lewą ręką złap prawą linkę, a prawą ręką lewą.|Rozsuń ręce na boki na wysokości barków i wróć powoli.|zginanie łokci i odchylanie się do tyłu
Uginanie młotkowe|Stań prosto, hantle po bokach, dłonie skierowane do siebie.|Zginaj łokcie bez obracania dłoni i opuść hantle powoli.|bujanie się i odrywanie łokci od ciała
Uginanie hantli na skosie|Ustaw oparcie na 45–60 stopni i oprzyj plecy, ręce wiszą prosto w dół.|Zginaj łokcie, ramiona zostają w miejscu, i opuść do prostych rąk.|wysuwanie łokci do przodu
Uginanie na modlitewniku|Oprzyj całe ramiona na pulpicie, pachy przy jego górnej krawędzi.|Unieś ciężar, zginając łokcie, i opuść prawie do prostych rąk.|odrywanie łokci od pulpitu
Landmine press|Wstaw jeden koniec sztangi w uchwyt albo w róg, drugi trzymaj przy barku.|Wypchnij go w górę i do przodu, aż ręka będzie prosta, i wróć do barku.|skręcanie i odchylanie tułowia
Wyciskanie hantli na ławce|Połóż się, hantle nad klatką na prostych rękach, stopy na podłodze.|Opuść je po bokach klatki i wypchnij z powrotem nad nią.|łokcie ustawione prosto w bok, na wysokości barków
Wyciskanie na maszynie|Ustaw siedzisko tak, by uchwyty były na wysokości środka klatki.|Wypchnij uchwyty do przodu i wróć, aż poczujesz rozciąganie klatki.|barki idą do przodu, a plecy odrywają się od oparcia
Wyciskanie na maszynie w skosie|Ustaw siedzisko tak, by uchwyty były na wysokości góry klatki.|Wypchnij je w górę po skosie i wróć powoli.|siedzisko za nisko, przez co pracują głównie barki
Wyciskanie sztangi głową w dół|Zaczep nogi o wałki i połóż się głową w dół, sztangę trzymaj nad klatką.|Opuść sztangę na dolną część klatki i wypchnij ją prosto w górę.|opuszczanie sztangi za wysoko, w stronę szyi
Wyciskanie hantli głową w dół|Zaczep nogi o wałki i połóż się głową w dół, hantle trzymaj nad klatką.|Opuść je po bokach dolnej części klatki i wypchnij w górę.|hantle rozjeżdżają się na boki
Wyciskanie sztangi wąsko|Połóż się jak do zwykłego wyciskania, dłonie na szerokość barków.|Opuść sztangę na dół klatki, łokcie blisko ciała, i wypchnij ją w górę.|zbyt wąski chwyt, który wygina nadgarstki
Wyciskanie sztangi siedząc|Usiądź przy pionowym oparciu, sztangę trzymaj z przodu na wysokości barków.|Wypchnij ją nad głowę i opuść do brody.|zsuwanie się na siedzisku i wyginanie pleców
Wyciskanie nad głowę na maszynie|Ustaw siedzisko tak, by uchwyty były na wysokości barków.|Wypchnij je nad głowę i wróć, aż dłonie będą przy barkach.|plecy odklejają się od oparcia
Wyciskanie hantli stojąc|Stań prosto, hantle przy barkach, brzuch i pośladki napięte.|Wypchnij je nad głowę i opuść do barków.|odchylanie się do tyłu i pomaganie nogami
Wznosy bokiem na maszynie|Usiądź, ręce przy poduszkach, barki na wysokości osi maszyny.|Unieś łokcie na boki do wysokości barków i opuść je powoli.|pchanie dłońmi zamiast łokciami
Wznosy przodem|Stań prosto, hantle przed udami, łokcie lekko ugięte.|Unieś ręce przed siebie do wysokości barków i opuść je powoli.|odchylanie się do tyłu i zarzucanie ciężaru
Wiosłowanie do brody|Stań prosto, sztanga przy udach, dłonie na szerokość barków.|Ciągnij ją wzdłuż ciała, aż łokcie będą na wysokości barków, i opuść powoli.|bardzo wąski chwyt i szarpanie sztangi
Odwrotne rozpiętki na maszynie|Usiądź przodem do oparcia, uchwyty na wysokości barków.|Rozsuń ręce na boki i do tyłu, łokcie lekko ugięte, i wróć powoli.|odrywanie klatki od oparcia i szarpanie
Odwrotne rozpiętki z hantlami|Pochyl się prawie do poziomu, plecy proste, hantle wiszą pod klatką.|Unieś ręce na boki do wysokości barków i opuść je powoli.|podrywanie tułowia razem z hantlami
Szrugsy ze sztangą|Stań prosto, sztanga na prostych rękach przed udami.|Unieś barki prosto do uszu, zatrzymaj na chwilę i opuść.|kręcenie barkami i zginanie łokci
Szrugsy z hantlami|Stań prosto, hantle po bokach na prostych rękach.|Unieś barki jak najwyżej, zatrzymaj na chwilę i opuść do końca.|krótki ruch, bo ciężar jest za duży
Rozpiętki z hantlami|Połóż się, hantle nad klatką, dłonie do siebie, łokcie lekko ugięte.|Opuść ręce szeroko na boki i wróć tym samym łukiem.|zginanie łokci tak, że robi się z tego wyciskanie
Rozpiętki z hantlami na skosie|Ustaw oparcie na około 30 stopni, hantle nad klatką, łokcie lekko ugięte.|Opuść ręce szeroko na boki i wróć tym samym łukiem.|za ciężkie hantle, przez które łokcie coraz mocniej się zginają
Wyciskanie francuskie hantlami|Połóż się, hantle nad barkami, dłonie skierowane do siebie.|Zginaj łokcie, opuść hantle obok uszu i wyprostuj ręce.|bujanie całymi rękami zamiast samego zginania łokci
Prostowanie ramion na maszynie|Usiądź i oprzyj łokcie na poduszce, na wysokości osi maszyny.|Wyprostuj ręce do końca i wróć powoli.|odrywanie łokci od poduszki
Podciąganie podchwytem|Zawiśnij na drążku, dłonie od dołu, na szerokość barków.|Podciągnij się, aż broda minie drążek, i opuść do prostych rąk.|opuszczanie się tylko do połowy
Drążek z pomocą maszyny|Klęknij na podpórce i złap drążek. Większy ciężar na stosie to więcej pomocy.|Podciągnij się, aż broda minie drążek, i opuść powoli do prostych rąk.|odbijanie się od podpórki
Poręcze z pomocą maszyny|Klęknij na podpórce i złap poręcze. Większy ciężar na stosie to więcej pomocy.|Zejdź, aż ramiona będą równo z podłogą, i wypchnij się w górę.|barki podchodzą do uszu
Ściąganie drążka podchwytem|Usiądź, uda pod wałkiem, złap drążek od dołu na szerokość barków.|Ściągnij go do góry klatki, łokcie prowadź przy ciele, i wróć powoli.|wyginanie nadgarstków i odchylanie się do tyłu
Ściąganie drążka na maszynie|Ustaw siedzisko tak, by uda były pod wałkiem, a ręce proste u góry.|Ściągnij uchwyty do wysokości barków i wróć do prostych rąk.|unoszenie barków do uszu
Martwy ciąg sumo|Stań szeroko, palce na zewnątrz, sztangę złap między nogami.|Wyprostuj plecy, rozepchnij kolana na boki i wstań, prostując nogi i biodra.|biodra idą w górę szybciej niż sztanga
Martwy ciąg rumuński z hantlami|Stań prosto, hantle przed udami, kolana lekko ugięte.|Cofaj biodra i prowadź hantle tuż przy nogach, aż pociągnie tył ud, i wstań.|hantle odjeżdżają do przodu, a plecy się zaokrąglają
Martwy ciąg z trap barem|Stań w środku ramy, ugnij nogi i złap uchwyty po bokach.|Wyprostuj plecy, odepchnij się nogami od podłogi i wstań.|start z biodrami za wysoko i okrągłe plecy
Prostowanie grzbietu|Oprzyj uda na ławce rzymskiej, biodra tuż za poduszką, pięty pod wałkiem.|Opuść tułów z prostymi plecami i wróć, aż ciało będzie w jednej linii.|przeginanie się do tyłu na górze
Dzień dobry ze sztangą|Połóż sztangę na górze pleców, stopy na szerokość bioder, kolana lekko ugięte.|Cofaj biodra i pochylaj się z prostymi plecami, potem wstań.|zaokrąglanie pleców i za duży ciężar na początek
Wiosłowanie sztangą (Pendlay)|Sztanga leży na podłodze, tułów prawie poziomo, plecy proste.|Przyciągnij ją mocno do dołu klatki i po każdym razie odłóż na podłogę.|podnoszenie tułowia razem ze sztangą
Uginanie ramion na wyciągu|Stań przodem do dolnego wyciągu, złap drążek od dołu, łokcie przy bokach.|Unieś drążek do klatki, zginając łokcie, i opuść do prostych rąk.|odchylanie się do tyłu i wysuwanie łokci
Uginanie ramion na maszynie|Ustaw siedzisko tak, by ramiona leżały płasko na poduszce, i złap uchwyty.|Unieś uchwyty, zginając łokcie, i wróć powoli.|unoszenie barków i odrywanie ramion od poduszki
Uginanie młotkowe na wyciągu|Stań przodem do dolnego wyciągu i złap linę, dłonie skierowane do siebie.|Zginaj łokcie i przyciągnij linę do barków, potem opuść powoli.|ciągnięcie łokciami do tyłu zamiast zginania rąk
Uginanie na modlitewniku na maszynie|Oprzyj całe ramiona na pulpicie, łokcie równo z osią maszyny.|Unieś uchwyt, zginając łokcie, i opuść prawie do prostych rąk.|puszczanie ciężaru w dół zamiast opuszczania
Uginanie ramienia w podporze|Usiądź na ławce, łokieć oprzyj o wewnętrzną stronę uda, ręka wisi.|Unieś hantel do barku, zginając łokieć, i opuść powoli.|odrywanie łokcia od uda i bujanie tułowiem
Uginanie nachwytem|Stań prosto, sztangę złap od góry na szerokość barków.|Zginaj łokcie, unieś sztangę do klatki i opuść powoli.|wyginanie nadgarstków w dół
Przysiad ze sztangą z przodu|Połóż sztangę z przodu na barkach, łokcie wysoko, stopy na szerokość barków.|Zejdź prosto w dół z pionowym tułowiem i wstań, pchając całą stopą.|łokcie opadają, a sztanga zjeżdża do przodu
Hack przysiad na maszynie|Oprzyj plecy i barki o maszynę, stopy postaw na środku platformy.|Zejdź nisko, kolana prowadź w stronę palców stóp, i wypchnij się w górę.|pięty odrywają się od platformy
Przysiad goblet|Trzymaj hantel pionowo przy klatce, stopy trochę szerzej niż barki.|Zejdź nisko z prostymi plecami, łokcie między kolanami, i wstań.|pochylanie się i oddalanie hantla od klatki
Przysiad na maszynie Smitha|Oprzyj sztangę na górze pleców, stopy wysuń trochę przed siebie.|Odblokuj sztangę, zejdź nisko z prostymi plecami i wypchnij się całą stopą.|stopy za daleko z tyłu, przez co odrywają się pięty
Wyciskanie na ławce na maszynie Smitha|Ustaw ławkę tak, by sztanga schodziła na dolną część klatki.|Odblokuj sztangę, opuść ją do klatki i wypchnij w górę.|źle ustawiona ławka i sztanga nad szyją
Wykroki z hantlami|Stań prosto, hantle po bokach, stopy na szerokość bioder.|Zrób krok w przód, zejdź, aż tylne kolano prawie dotknie podłogi, i wróć.|za krótki krok i kolano uciekające do środka
Wykroki ze sztangą|Połóż sztangę na górze pleców i stań prosto, stopy na szerokość bioder.|Zrób krok w przód, zejdź prosto w dół i odepchnij się z powrotem.|chwianie się, bo stopy stoją w jednej linii
Uginanie nóg siedząc|Usiądź głęboko, kolana na brzegu siedziska, wałek pod łydkami przy piętach.|Zegnij nogi jak najdalej pod siebie i wróć powoli.|biodra przesuwają się do przodu po siedzisku
Wspięcia na palce siedząc|Usiądź, przód stóp na podpórce, poduszka na udach tuż nad kolanami.|Unieś pięty jak najwyżej, a potem opuść je nisko.|krótkie ruchy bez pełnego opuszczania pięt
Wspięcia na palce na suwnicy|Oprzyj o platformę tylko przód stóp, kolana prawie proste.|Wypchnij platformę palcami stóp i wróć powoli, aż pociągnie łydki.|zginanie kolan i pchanie udami
Mostek biodrowy|Połóż się na plecach, kolana ugięte, stopy blisko pośladków.|Unieś biodra, aż uda i tułów będą w jednej linii, ściśnij pośladki i opuść.|unoszenie się przez wyginanie pleców
Odwodzenie nóg na maszynie|Usiądź, poduszki po zewnętrznej stronie ud, plecy przy oparciu.|Rozsuń nogi na boki, zatrzymaj na chwilę i wróć powoli.|szarpanie i puszczanie ciężaru z powrotem
Przywodzenie nóg na maszynie|Usiądź, poduszki po wewnętrznej stronie ud, plecy przy oparciu.|Zbliż nogi do siebie i wróć powoli.|od razu za szerokie ustawienie i szarpanie
Unoszenie kolan w zwisie|Zawiśnij na drążku na prostych rękach, nogi razem.|Unieś kolana do klatki, podwijając biodra, i opuść nogi powoli.|bujanie się zamiast pracy brzucha
Unoszenie nóg leżąc|Połóż się na plecach, ręce wzdłuż ciała, nogi prawie proste.|Unieś nogi do pionu i opuść je tuż nad podłogę.|odrywanie dolnych pleców od podłogi
Pompki|Oprzyj się na dłoniach trochę szerzej niż barki, ciało w prostej linii.|Opuść klatkę tuż nad podłogę i wypchnij się w górę.|biodra opadają, a głowa idzie w dół przed klatką
Pompki tyłem|Oprzyj dłonie za sobą na brzegu ławki, nogi wysuń do przodu.|Zegnij łokcie do tyłu, opuść biodra tuż przy ławce i wyprostuj ręce.|biodra uciekają daleko od ławki
Wyciskanie na skosie na maszynie Smitha|Ustaw oparcie na około 30 stopni, a ławkę tak, by sztanga szła na górę klatki.|Odblokuj sztangę, opuść ją do klatki i wypchnij w górę.|za strome oparcie, przez które pracują głównie barki
Rozpiętki na bramie z dołu|Ustaw wyciągi nisko, złap uchwyty i zrób krok w przód.|Unieś dłonie łukiem w górę i do środka, na wysokość barków, i wróć powoli.|unoszenie barków i mocne zginanie łokci
Rozpiętki na bramie z góry|Ustaw wyciągi wysoko, złap uchwyty, zrób krok w przód i lekko się pochyl.|Ściągnij dłonie łukiem w dół i do środka, przed biodra, i wróć powoli.|zginanie i prostowanie łokci jak przy wyciskaniu
Przenoszenie hantla za głowę|Połóż się na ławce, hantel trzymaj oburącz nad klatką, łokcie lekko ugięte.|Opuść go łukiem za głowę, aż poczujesz rozciąganie, i wróć nad klatkę.|zginanie łokci i odrywanie bioder od ławki
Pompki diamentowe|Oprzyj się na dłoniach pod klatką, kciuki i palce wskazujące się stykają.|Opuść klatkę do dłoni, łokcie prowadź przy ciele, i wypchnij się w górę.|łokcie uciekają na boki, a biodra opadają
Push press|Stań ze sztangą z przodu na barkach, stopy na szerokość bioder.|Ugnij lekko kolana, wybij się nogami i wypchnij sztangę nad głowę.|za głębokie uginanie nóg i pochylanie się do przodu
Wyciskanie nad głowę na maszynie Smitha|Ustaw ławkę z oparciem tak, by sztanga szła tuż przed twarzą.|Odblokuj sztangę, wypchnij ją nad głowę i opuść do brody.|ławka za daleko, przez co sztanga idzie przed ciałem
Wznosy bokiem siedząc|Usiądź prosto na brzegu ławki, hantle wiszą po bokach.|Unieś ręce na boki do wysokości barków i opuść je powoli.|unoszenie barków do uszu
Wznosy przodem na wyciągu|Stań tyłem do dolnego wyciągu i złap uchwyt, ręka przy udzie.|Unieś rękę przed siebie do wysokości barku i opuść ją powoli.|odchylanie się do tyłu
Wznosy przodem z talerzem|Stań prosto, talerz trzymaj oburącz przed udami.|Unieś go na prawie prostych rękach do wysokości barków i opuść powoli.|zarzucanie talerza biodrami
Szrugsy na maszynie|Stań prosto i złap uchwyty na prostych rękach.|Unieś barki prosto do uszu, zatrzymaj na chwilę i opuść do końca.|zginanie łokci i pomaganie nogami
Podciąganie szerokim chwytem|Zawiśnij na drążku, dłonie od góry, wyraźnie szerzej niż barki.|Podciągnij się klatką w stronę drążka i opuść do prostych rąk.|za szeroki chwyt, który skraca cały ruch
Podciąganie australijskie|Połóż się pod nisko ustawioną sztangą i złap ją, ciało proste, pięty na podłodze.|Przyciągnij klatkę do sztangi i opuść się do prostych rąk.|biodra opadają w dół
Ściąganie drążka szeroko|Usiądź, uda pod wałkiem, złap drążek od góry, wyraźnie szerzej niż barki.|Ściągnij go do góry klatki, łokcie prowadź w dół, i wróć powoli.|szarpanie i kładzenie się do tyłu
Ściąganie drążka jednorącz|Usiądź pod wyciągiem i złap uchwyt jedną ręką, ręka prosta u góry.|Ściągnij łokieć do boku i wróć do prostej ręki.|przechylanie tułowia w bok
Wiosłowanie na wyciągu jednorącz|Usiądź albo stań przodem do dolnego wyciągu, uchwyt w jednej ręce.|Przyciągnij łokieć do biodra i wróć do prostej ręki.|skręcanie tułowia razem z ręką
Wiosłowanie hantlami w opadzie|Pochyl się z prostymi plecami, kolana lekko ugięte, hantle wiszą na rękach.|Przyciągnij oba hantle do bioder i opuść do prostych rąk.|prostowanie się przy każdym powtórzeniu
Wiosłowanie hantlami na ławce skośnej|Połóż się klatką na skośnym oparciu, hantle wiszą po bokach.|Przyciągnij je do bioder, ściągnij łopatki i opuść powoli.|odrywanie klatki od ławki
Wiosłowanie sztangą podchwytem|Pochyl się z prostymi plecami, sztangę złap od dołu na szerokość barków.|Przyciągnij ją do pępka, łokcie blisko ciała, i opuść powoli.|ciągnięcie samym bicepsem i prostowanie się
Rack pull|Ustaw sztangę na podpórkach na wysokości kolan i stań tuż przy niej.|Złap ją, wyprostuj plecy i wstań, wypychając biodra do przodu.|szarpanie za dużego ciężaru z okrągłymi plecami
Uginanie ramion ze sztangą łamaną|Stań prosto, sztangę łamaną złap od dołu na jej skosach.|Zegnij łokcie i unieś ją do klatki, potem opuść do prostych rąk.|bujanie biodrami i wysuwanie łokci do przodu
Uginanie ramion na wyciągu tyłem|Stań tyłem do dolnego wyciągu, uchwyt w jednej ręce, ręka cofnięta za tułów.|Zegnij łokieć, nie wysuwając go do przodu, i wróć do prostej ręki.|łokieć ucieka do przodu
Uginanie na modlitewniku hantlem|Oprzyj ramię na pulpicie, pacha przy górnej krawędzi, hantel w dłoni.|Unieś hantel, zginając łokieć, i opuść prawie do prostej ręki.|pomaganie barkiem i tułowiem
Spider curl|Połóż się klatką na skośnym oparciu, ręce z ciężarem wiszą prosto w dół.|Zginaj łokcie, ramiona cały czas pionowo, i opuść powoli.|cofanie łokci i bujanie ciężarem
Prostowanie ramion na wyciągu jednorącz|Stań przodem do wyciągu, uchwyt w jednej ręce, łokieć przy boku.|Wyprostuj rękę w dół i wróć, aż przedramię będzie trochę powyżej poziomu.|pochylanie się nad uchwytem i pomaganie barkiem
Prostowanie ramion na wyciągu podchwytem|Stań przodem do wyciągu, drążek złap od dołu, łokcie przy bokach.|Wyprostuj ręce w dół i wróć powoli.|wyginanie nadgarstków
Prostowanie ramion nad głową z hantlem|Trzymaj hantel oburącz nad głową, łokcie skierowane do przodu.|Opuść go za głowę, zginając łokcie, i wyprostuj ręce.|łokcie rozjeżdżają się na boki
Prostowanie ramion nad głową na wyciągu|Stań tyłem do wyciągu, linę trzymaj za głową, jedna noga z przodu.|Wyprostuj ręce do przodu i w górę, potem zegnij łokcie i wróć.|ruszanie całymi rękami zamiast samego zginania łokci
Wyciskanie francuskie siedząc|Usiądź prosto, sztangę trzymaj nad głową na prostych rękach.|Opuść ją za głowę, zginając tylko łokcie, i wyprostuj ręce.|wyginanie pleców do tyłu
Kickback z hantlem|Pochyl się i podeprzyj, ramię trzymaj wzdłuż tułowia, łokieć zgięty.|Wyprostuj rękę do tyłu, zatrzymaj na chwilę i zegnij powoli.|machanie całą ręką
Przysiad z hantlami|Stań prosto, hantle po bokach, stopy na szerokość barków.|Zejdź nisko z prostymi plecami i wstań, pchając całą stopą.|pochylanie się do przodu za hantlami
Przysiad z masą ciała|Stań prosto, stopy na szerokość barków, ręce wyciągnij przed siebie.|Zejdź jak do siadania na niskim krześle i wstań, pchając całą stopą.|pięty się odrywają, a kolana schodzą do środka
Przysiad sumo z hantlem|Stań szeroko, palce na zewnątrz, hantel trzymaj oburącz między nogami.|Zejdź prosto w dół, kolana prowadź na boki, i wstań.|pochylanie się zamiast zginania nóg
Wypychanie na suwnicy jednonóż|Oprzyj całe plecy i biodra, jedną stopę połóż na środku platformy.|Opuść ciężar, aż kolano zbliży się do klatki, i wypchnij go całą stopą.|kolano ucieka do środka
Uginanie nóg stojąc|Stań przodem do maszyny, wałek tuż nad piętą jednej nogi.|Przyciągnij piętę do pośladka i opuść ją powoli.|udo idzie do przodu razem z piętą
Martwy ciąg na prostych nogach|Stań prosto ze sztangą przy udach, kolana prawie proste.|Pochylaj się z prostymi plecami, sztanga blisko nóg, i wstań.|sięganie do podłogi z okrągłymi plecami
Martwy ciąg rumuński jednonóż z hantlem|Stań na jednej nodze, kolano lekko ugięte, hantel w przeciwnej ręce.|Pochylaj tułów, wolną nogę unoś do tyłu, i wróć do stania.|skręcanie bioder w bok
Zakroki z hantlami|Stań prosto, hantle po bokach, stopy na szerokość bioder.|Zrób krok w tył, zejdź, aż tylne kolano prawie dotknie podłogi, i wróć.|odpychanie się głównie tylną nogą
Wykroki chodzone z hantlami|Stań prosto, hantle po bokach, przed sobą zostaw kilka metrów miejsca.|Rób długie kroki i przy każdym schodź tylnym kolanem tuż nad podłogę.|pośpiech i chwianie się na boki
Wejścia na skrzynię z hantlami|Stań przodem do skrzyni, hantle po bokach, połóż na niej całą jedną stopę.|Wejdź, prostując nogę na górze, i zejdź powoli.|odbijanie się od podłogi drugą nogą
Hip thrust na maszynie|Oprzyj plecy, poduszkę albo pas ułóż na biodrach, stopy płasko.|Wypchnij biodra w górę, ściśnij pośladki i opuść powoli.|wyginanie pleców na górze
Odwodzenie nogi na wyciągu|Załóż opaskę na kostkę dalszej nogi i stań bokiem do dolnego wyciągu.|Odsuń tę nogę w bok i wróć powoli.|przechylanie tułowia na drugą stronę
Odrzut nogi w tył na wyciągu|Załóż opaskę na kostkę, stań przodem do dolnego wyciągu i przytrzymaj się go.|Odsuń nogę do tyłu, ściśnij pośladek i wróć powoli.|wyginanie pleców zamiast ruchu w biodrze
Odrzut nogi w tył na maszynie|Oprzyj się o maszynę, jedną stopę postaw na platformie.|Wypchnij ją do tyłu, aż noga będzie prawie prosta, i wróć powoli.|wyginanie pleców, żeby sięgnąć dalej
Kettlebell swing|Stań szeroko, kettlebell przed sobą, złap go oburącz z prostymi plecami.|Zamachnij go między nogi i mocno wyprostuj biodra, aż wzleci na wysokość klatki.|podnoszenie kettlebella rękami zamiast biodrami
Brzuszki|Połóż się na plecach, kolana ugięte, dłonie przy skroniach.|Zwiń tułów, aż łopatki oderwą się od podłogi, i opuść się powoli.|ciągnięcie głowy rękami
Brzuszki na ławce skośnej|Zaczep nogi o wałki i połóż się na ławce głową w dół.|Zwijaj tułów w górę i opuszczaj się powoli.|zrywy i opadanie na ławkę
Brzuszki na maszynie|Usiądź, plecy przy oparciu, złap uchwyty przy głowie.|Zwiń tułów w dół, jakby żebra szły do bioder, i wróć powoli.|ciągnięcie rękami zamiast brzuchem
Russian twist|Usiądź na podłodze, kolana ugięte, tułów lekko odchylony, plecy proste.|Obracaj tułów raz w jedną, raz w drugą stronę, ciężar trzymaj przy klatce.|machanie samymi rękami
Plank bokiem|Połóż się na boku i oprzyj na przedramieniu, łokieć pod barkiem.|Unieś biodra i trzymaj ciało w prostej linii.|biodra opadają albo cofają się
Kółko do brzucha|Uklęknij, kółko postaw pod barkami i napnij brzuch.|Odjedź do przodu tak daleko, jak utrzymasz proste plecy, i wróć.|brzuch opada, a plecy się wyginają
Pallof press|Stań bokiem do wyciągu, uchwyt trzymaj oburącz przy klatce.|Wyprostuj ręce przed siebie, nie daj się obrócić, i wróć do klatki.|skręcanie tułowia w stronę wyciągu
Unoszenie kolan w podporze|Oprzyj przedramiona na podpórkach, plecy przy oparciu, nogi wiszą.|Unieś kolana do klatki, podwijając biodra, i opuść je powoli.|huśtanie nogami
Dead bug|Połóż się na plecach, ręce w górze, ugięte kolana nad biodrami.|Opuść jedną rękę za głowę i przeciwną nogę tuż nad podłogę, potem zmień strony.|odrywanie dolnych pleców od podłogi
Skręty tułowia na wyciągu|Stań bokiem do wyciągu, uchwyt trzymaj oburącz na prostych rękach.|Obróć tułów razem z rękami od wyciągu i wróć powoli.|ciągnięcie samymi rękami
Przyciąganie kolan do klatki|Usiądź na brzegu ławki, dłonie oprzyj za sobą, nogi wyciągnij nad podłogą.|Przyciągnij kolana do klatki, a potem wyprostuj nogi bez stawiania ich.|kładzenie się do tyłu i machanie nogami
`;
export const JAK=new Map(T.trim().split('\n').map(w=>{const[n,...x]=w.split('|');return[n,x]}));
export const jak=nazwa=>JAK.get(String(nazwa||'').trim())||null; // [ustawienie, ruch, błąd] albo null, gdy ćwiczenie jest własne
