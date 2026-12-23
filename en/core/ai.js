/* Rdzeń: makro ze zdjęcia lub opisu. Modele, polecenie i schemat odpowiedzi, przeliczenie pozycji na gramy. Bez DOM i bez sieci. */
import {d1,r} from './util.js?v=1.44.1';
/* ---------- makro ze zdjęcia lub opisu (Claude, na kluczu API użytkownika) ----------
   Klucz i model siedzą tylko w localStorage (fit.ai), nigdy w S, więc nie trafiają do kopii.
   Oficjalne SDK (@anthropic-ai/sdk) jest złożone w vendor/anthropic-sdk.js (tools/build-sdk.sh) i wczytuje się przy pierwszym użyciu.
   Model domyślny: Claude Opus 5.5; w Ustawieniach można wybrać tańsze. Ceny w USD za milion tokenów: wejście, wyjście. */
export const SDKV='1.22.0';
export const AIM={'claude-opus-5-5':['Claude Opus 5.5','most accurate',4,20],'claude-sonnet-5-5':['Claude Sonnet 5.5','about half the price',2,10],'claude-haiku-5-5':['Claude Haiku 5.5','much cheaper, less accurate',.1,.5]};
export const AI_SYS='You calculate the macros of meals for a food diary. Break the meal from the photo or description down into ingredients; a composite dish, such as dumplings or soup, can be one item. For each item, estimate the portion weight in grams and the calories, protein, fat and carbohydrates for that whole portion, using typical values. When the description gives an amount, a weight or a brand, stick to it. Include frying fat, butter and sauces if they are visible or typical for the dish. Write the names in English and keep them short. In the note field, write one or two short sentences in English about what is least certain. If there is no food in the picture, return an empty list and explain it in note.';
export const AI_SCHEMA={type:'object',additionalProperties:false,required:['items','note'],properties:{
  items:{type:'array',items:{type:'object',additionalProperties:false,required:['name','grams','kcal','protein','fat','carbs'],properties:{
    name:{type:'string'},grams:{type:'number',description:'portion weight in grams'},kcal:{type:'number',description:'calories of the whole portion'},
    protein:{type:'number',description:'protein in grams for the whole portion'},fat:{type:'number',description:'fat in grams for the whole portion'},carbs:{type:'number',description:'carbohydrates in grams for the whole portion'}}}},
  note:{type:'string'}}};
export const av=x=>({name:x.name,g:x.g,kcal:x.k*x.g,p:x.p*x.g,f:x.f*x.g,c:x.c*x.g}); // pozycja z AI przeliczona na aktualne gramy
export const avTxt=v=>`${r(v.kcal)} kcal · P ${d1(v.p)} · F ${d1(v.f)} · C ${d1(v.c)}`;
