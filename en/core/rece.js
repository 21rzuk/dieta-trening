/* Ciężar na jedną rękę: przy dwóch hantlach (i przy bramie, gdzie każda ręka ma swój stos) liczba w Szlifie to jeden hantel, a nie oba razem.
   Tak liczą się od początku ciężary na próbę (core/pierwszy.js) i krok, więc dawnych wpisów nie trzeba przeliczać; brakowało tylko napisu na ekranie.
   To tylko napis: objętość, rekordy i cele liczą stare i nowe wpisy jak dotąd. Jeden hantel naraz (wiosłowanie hantlem, goblet), maszyny i lina to zwykłe kilogramy. Bez DOM. */
import {plEx} from './jezyk.js?v=1.47.0';
const PARA=/hantl(?!em)|arnold|rozpiętki|wznosy (bokiem|przodem)|młotkow|bułgarsk/i,NIE=/maszyn|sztang|gryf|smith|goblet|modlitewnik|talerz|młotkow\S* na wyciągu/i;
export const naReke=n=>PARA.test(plEx(n))&&!NIE.test(plEx(n));
