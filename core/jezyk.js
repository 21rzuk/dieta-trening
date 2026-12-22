/* Język aplikacji. Ten plik to wersja polska: nazw w danych nie rusza. Wersja angielska (katalog en/, składa ją tools/en.js) ma
   w tym miejscu i18n/jezyk.en.js, który przy wczytaniu zapisu zamienia nazwy ćwiczeń, planów i produktów na angielskie,
   a przy powrocie do polskiej z powrotem. Obie wersje czytają ten sam zapis (fit.v1). */
export const LANG='pl',INNY='en',DRUGI='en/'; // DRUGI: adres drugiej wersji językowej
export const wJezyku=o=>o;  // zapis z nazwami w języku tej wersji
export const naDrugi=o=>o;  // zapis gotowy dla drugiej wersji (angielska sama zamienia nazwy przy wczytaniu)
