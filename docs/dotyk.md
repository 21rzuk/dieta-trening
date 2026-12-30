# Klawiatura i palec na liczbach

Opis tego, co w `ui/app.js` jest zrobione tak, a nie prościej, bo inaczej nie działa na iPhonie. Leży tutaj, a nie w kodzie, bo kod pobiera się przy każdym otwarciu ([start.md](start.md)).

## Klawiatura (`pisz`, `kbSpr`)

Klawiatura telefonu zakrywa dół strony zamiast ją zmniejszyć. --kb i --kt: ile okna ubywa z dołu i z góry (style: body.kb). Miary są z visualViewport, a nie z getBoundingClientRect: gdy iPhone sam podjedzie stroną do pola, prostokąty na niej liczą się już od góry widocznej części i miejsce ubywałoby dwa razy.

Pole w arkuszu dostaje kursor przez pisz(): arkusz najpierw robi miejsce na klawiaturę (jej wysokość pamięta fit.kb0 dla liter i fit.kb1 dla liczb), a dopiero potem ona wyjeżdża, więc iPhone nie ma czego przesuwać i nic nie skacze. Kto wejdzie w pole inaczej (strzałki nad klawiaturą, dyktowanie), dostaje to samo z miar.

Układ kb jest tylko wtedy, gdy kursor stoi w polu, bo po schowaniu klawiatury Safari zostawia czasem widok o 24 px za niski (bugs.webkit.org 300523).

Klasa pis: ktoś pisze. Strzałki ∧∨ nad klawiaturą iPhone wylicza w chwili wejścia w pole i wyszarza tę do pola, którego środek coś zasłania albo którego nie widać (sprawdzone na symulatorze, iOS 26). Dlatego już przed wejściem chwyty liczb przepuszczają palec (.pis .nbp), a widac() stawia na ekranie także sąsiednie pola.

Pilnuje tego `tests/klawiatura.js`.

## Arkusz zamknięty przypadkiem (`odsun`, `wpisane`)

Stuknięcie obok arkusza i ściągnięcie go w dół zamykają każdy arkusz. W symulatorze (iOS 26, 30 gru 2026) wyszło, że stuknięcie nad „Własnym produktem”, żeby schować klawiaturę, kasowało wszystko, co było wpisane. Dlatego:

- przy otwartej klawiaturze stuknięcie obok tylko ją chowa, jeśli w arkuszu jest coś wpisanego (`dotK` zapamiętuje klawiaturę z chwili dotknięcia, bo do kliknięcia iPhone zdąży ją zabrać),
- arkusz z czymś, co czekało na „Zapisz”, zostawia komunikat „Zamknięte bez zapisu” z „Wróć”. Wracają te same elementy strony, więc nic nie trzeba odtwarzać. Posiłek ze zdania ma swój: „Posiłek nie jest zapisany”,
- lista ćwiczeń otwarta z „Popraw serie” wraca do poprawek, także po krzyżyku,
- krzyżyk to świadome „nie” i zamyka bez pytania.

Pisanie w polu arkusza, plus i minus oraz liczba przesunięta palcem liczą się same (`brud`). Pole, które zapisuje się od razu albo tylko szuka, trzeba dopisać do wyjątków w nasłuchu `input`. „Popraw serie” porównuje serie z tymi sprzed otwarcia (`zmiana` w `ui/popraw-trening.js`). Test: `tests/niezapisane.js`.

Pod arkuszem leży osobna warstwa z `cursor:pointer`. iOS 26 wysyła kliknięcie w każde miejsce strony, ale starsze tylko w przycisk albo w coś z tym kursorem. Kursor na całym `#shade` też by wystarczył, tylko że starszy iPhone szukałby wtedy inaczej przycisku dla palca, który trafił tuż obok.

Komunikat z „Cofnij” nie może leżeć na przycisku arkusza, który cały mieści się na ekranie: spod niego nie da się go wysunąć. Dlatego w „Nowym planie”, w „Danych” i przy sprawdzaniu treningu ze zdania staje na górze ekranu, nad arkuszem (`#shade.on:has(…)~#toast.on` w `index.html`). Test: `tests/komunikaty.js`.

## Koło: palec w górę i w dół po liczbie (`.wh`)

W bieżącej serii na kilogramach i powtórzeniach leży przezroczysty chwyt (.wh) z sąsiednimi wartościami. Palec w górę dokłada, w dół odejmuje po kroku ćwiczenia. Okienko z kręcącymi się liczbami stoi przez cały gest w jednym miejscu: nad wierszem, po stronie drugiej liczby, więc palec go nie zasłania (w 1.22.3 jechało za palcem i przeskakiwało, gdy brakowało miejsca). W trakcie gestu nic na stronie się nie przesuwa: rozgrzewka zmienia tekst i trening się zapisuje dopiero po oderwaniu palca, a otwarta klawiatura chowa się na końcu. Stuknięcie w dużą liczbę otwiera klawiaturę, w sąsiednią nad nią albo pod nią (górne i dolne 28 px) wybiera ją od razu, a przytrzymanie pokazuje okienko.

Drgnięcie przy każdym kroku: Android ma navigator.vibrate. Safari go nie ma, ale iPhone drga, gdy palec przeciąga systemowy przełącznik (input switch) przez środek, więc w chwycie leży niewidoczny przełącznik i przy kroku przeskakuje na drugą stronę palca. WebKit śledzi go dopiero po ok. 0,2 s dotyku.

Pilnuje tego `tests/serie.js`.
