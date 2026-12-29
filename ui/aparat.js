/* Aparat i paragon: wszystko, co czyta zdjęcia (paragon, etykieta, jedzenie) i tekst paragonu. Wczytuje się po stuknięciu (aparat() w ui/app.js), także bez internetu. */
export const VER='1.56.0'; // porównuje ją ui/app.js (taSama)
export {dataZakupow,dodajKupione,pozycje,sprawdz,zrzut} from '../core/paragon.js?v=1.56.0';
export {MB,czytajZdjecie,kawalki,przygotuj,wPamieci} from '../platform/paragon-zdjecie.js?v=1.56.0';
export {etykieta,gdzie,kadr} from '../core/etykieta.js?v=1.56.0';
export {naTekst,wybierz,zTekstu,zapisz} from '../core/oko.js?v=1.56.0';
export * as OKO from '../platform/oko.js?v=1.56.0';
