/* Rdzeń: makro ze zdjęcia lub opisu. Modele, polecenie i schemat odpowiedzi, przeliczenie pozycji na gramy. Bez DOM i bez sieci. */
import {d1,r} from './util.js?v=1.27.0';
/* ---------- makro ze zdjęcia lub opisu (Claude, na kluczu API użytkownika) ----------
   Klucz i model siedzą tylko w localStorage (fit.ai), nigdy w S, więc nie trafiają do kopii.
   Oficjalne SDK (@anthropic-ai/sdk) jest złożone w vendor/anthropic-sdk.js (tools/build-sdk.sh) i wczytuje się przy pierwszym użyciu.
   Model domyślny: Claude Opus 5.5; w Ustawieniach można wybrać tańsze. Ceny w USD za milion tokenów: wejście, wyjście. */
export const SDKV='1.22.0';
export const AIM={'claude-opus-5-5':['Claude Opus 5.5','najdokładniejszy',4,20],'claude-sonnet-5-5':['Claude Sonnet 5.5','ok. 2 razy taniej',2,10],'claude-haiku-5-5':['Claude Haiku 5.5','dużo taniej, mniej dokładny',.1,.5]};
export const AI_SYS='Liczysz makro posiłków do dziennika jedzenia. Rozpisz posiłek ze zdjęcia lub opisu na składniki; danie złożone, np. pierogi albo zupa, może być jedną pozycją. Dla każdej pozycji oszacuj wagę porcji w gramach oraz kalorie, białko, tłuszcz i węglowodany dla całej tej porcji, z wartości typowych polskich produktów. Gdy opis podaje ilość, wagę albo markę, trzymaj się tego. Doliczaj tłuszcz do smażenia, masło i sosy, jeśli je widać albo są typowe dla dania. Nazwy pisz po polsku, krótko. W polu note napisz jednym lub dwoma krótkimi zdaniami po polsku, co jest najmniej pewne. Jeśli nie widać jedzenia, zwróć pustą listę i wyjaśnij to w note.';
export const AI_SCHEMA={type:'object',additionalProperties:false,required:['items','note'],properties:{
  items:{type:'array',items:{type:'object',additionalProperties:false,required:['name','grams','kcal','protein','fat','carbs'],properties:{
    name:{type:'string'},grams:{type:'number',description:'waga porcji w gramach'},kcal:{type:'number',description:'kalorie całej porcji'},
    protein:{type:'number',description:'białko w gramach dla całej porcji'},fat:{type:'number',description:'tłuszcz w gramach dla całej porcji'},carbs:{type:'number',description:'węglowodany w gramach dla całej porcji'}}}},
  note:{type:'string'}}};
export const av=x=>({name:x.name,g:x.g,kcal:x.k*x.g,p:x.p*x.g,f:x.f*x.g,c:x.c*x.g}); // pozycja z AI przeliczona na aktualne gramy
export const avTxt=v=>`${r(v.kcal)} kcal · B ${d1(v.p)} · T ${d1(v.f)} · W ${d1(v.c)}`;
