/* Garnek dla kilku osób: ile z niego zjada jedna i co z tego, co trafiło do garnka, w ogóle jest jedzone. Bez DOM i bez pytań.
   Surowe i ugotowane: przy dzieleniu garnka nie trzeba niczego przeliczać. Woda nie ma kalorii, więc ćwierć surowego ma tyle samo kcal co ćwierć ugotowanego.
   Zasady policzone na zmyślonych rodzinach (pamięć projektu: garnek-porcja.md):
   - po równo, bo tak dzieli to każdy w głowie (część według celu kalorii była dokładniejsza o jakieś 140 kcal dziennie, ale z kilograma na cztery osoby robiła 235 g i trzeba było to tłumaczyć na ekranie);
   - kotlety, bułki, jajka i inne rzeczy na sztuki: całe sztuki. */
const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');

/* To, co się rozdaje na sztuki. Jajka w cieście albo w naleśnikach już nie są na sztuki. */
const SZT=/^(kotlet|mielon|burger|hamburger|bulk|chleb|bagiet|tost|udk|podudz|skrzyd|piers|filet|jajk|pierog|nalesn|plac|kielbas|parow|golab|krokiet|pulpet|klops|racuch|gofr|zapiekank)/,
  ile=x=>x.ile??(!SZT.test(nz(x.name))?0:x.szt||(/^(szt|krom|kawal)/.test(nz(x.jed))&&x.n>1?x.n:0)),
  udzial=(x,na,s,ciasto)=>{const n=ciasto&&/^jajk/.test(nz(x.name))?0:ile(x);return n<1?s:n<=na?1/na:Math.min(n,Math.max(1,Math.round(n*s)))/n};

/* L: rzeczy z całego garnka, na: ile osób albo porcji, moje: ile porcji jem, por: podano porcje, a nie osoby (wtedy sztuki też po równo, bo porcje są nałożone),
   z: część, w której rzeczy są teraz (po poprawce palcem zostaje proporcja). Rzecz bez podanej ilości („sałata”) i tak jest porcją dla jednego. */
export function rozdaj(L,na,{moje=1,por=0,z=1}={}){const s=moje/(na||1),ciasto=L.some(x=>/^maka/.test(nz(x.name)));
  return L.map(x=>{if(x.brak||x.kc||!x.il)return x;const c=x.g0??x.g/(x.cz||z),cz=por||moje!==1||na<2?s:udzial(x,na,s,ciasto),g=c*cz;return{...x,g0:c,cz,ile:ile(x),g:g<10?Math.round(g*10)/10:Math.round(g),n:1}})}

/* Kości i obierki: tylko przy wadze ze sklepu („kilogram udek”), bo „sześć udek” ma w bazie wagę mięsa. Udziały: ReFED/USDA (udka 32%, skrzydełka 38%, żeberka 30%, ziemniaki 25%, w domu obiera się cieniej). */
const ODPAD=[[/^skrzydelk/,.62],[/^(udk|podudz)/,.68],[/^zeberk.*surow/,.7],[/^ziemniaki$/,.8]],WAGA=/(^|[^a-z])(\d+ ?(g|gr|kg|dag|dkg)|gram\w*|kil[oa]\w*|dek[ao]\w*)(?![a-z])/;
export const jadalne=L=>L.map(x=>{const t=nz(x.txt),o=!x.brak&&!x.ch&&!x.szt&&!x.jad&&WAGA.test(t)&&!/bez kosci|obran|mundur|skork|mlod|mrozon/.test(t)&&ODPAD.find(o=>o[0].test(nz(x.name)));return o?{...x,g:x.g*o[1],jad:1}:x});

/* „Osiem jajek i kiełbasę na cztery osoby”, „por i kurczak 300 gram na sześć porcji”: jedna rzecz bez liczby, której porcja w bazie to cała sztuka, jest jedna na cały garnek. „Kapusta zasmażana” i „sałata” dalej są porcją dla jednej osoby. */
export const jedna=x=>!x.brak&&!x.il&&/^(kielbas[ae]|cebul[ae]|pora?|marchewk?[ae]|papryk[ae]|cukini[ae]|pomidora?|ogor(ek|ka)|cytryn[ae]|jablk[oa])$/.test(nz(x.txt).trim());

// „jajecznica z sześciu jajek dla dwojga”: ilość stoi w nazwie dania, więc to też się dzieli
export const zJaj=(x,zdanie)=>!x.brak&&/^(jajecznic|omlet)/.test(nz(x.name))&&/(jajecznic|omlet)\S* (na masle |na boczku )?z (\S+ ){1,2}(jaj|jajek)/.test(nz(zdanie));

/* Olej do smażenia zostaje na patelni. Liczy się tyle, ile wsiąka: w panierkę ok. 12 g na 100 g mięsa, we frytki i placki ok. 8, w resztę ok. 5 (japońskie tabele MEXT, Dragich i Krochta 2010).
   Kotlet panierowany z bazy ma już tłuszcz w sobie. Ciasto, sos i sałatka zjadają cały olej, masło też zostaje w daniu. */
const TL=/^(olej|oliwa|smalec|frytura)/,SMAZ=/(^|[^a-z])(s?maz[ea]|usmaz|podsmaz|smazen|smazymy|frytk|fryt[ke]ow|panier|schabow|placki|plackow|racuch|paczk[oiu]|faworki|glebokim)/;
export function olej(L,zdanie){const t=nz(zdanie),N=L.map(x=>nz(x.name));if(!SMAZ.test(t)||N.some(n=>/^cukier/.test(n))||/salat|surowk|ciast(o|a)(?![a-z])/.test(t))return L;
  const T=L.reduce((a,x,i)=>a+(!x.brak&&x.il&&TL.test(N[i])?x.g:0),0);if(!T)return L;const pan=/panier|bulk[aeiu] tart/.test(t);
  const wsiaka=L.reduce((a,x,i)=>a+(x.brak||!x.il||TL.test(N[i])||/panier|smazon|^(frytki|placki|maslo|bulka|chleb|ryz|makaron|kasza|maka)/.test(N[i])?0:x.g*(pan&&/^(schab|piers|filet|udk|kotlet|dorsz|losos|mintaj|morszczuk|karp|poledw|indyk)/.test(N[i])?.12:/^ziemniak/.test(N[i])?/fryt|placki|plackow|talark|(smaz|patel)\S* (\S+ ){0,2}ziemn/.test(t)?.08:0:.05)),0),k=Math.max(10,wsiaka)/T;
  return k<1?L.map((x,i)=>!x.brak&&!x.ch&&x.il&&TL.test(N[i])?{...x,g:x.g*k,wsi:1}:x):L}

/* „Cztery schabowe, dwa jajka, bułka tarta”: kotlet z bazy ma już panierkę i tłuszcz, więc przy wymienionej panierce liczy się surowe mięso, a reszta z garnka. */
const SUR=[[/^kotlet schabowy panier/,'schab surowy',120],[/^(piers|kotlet z piersi).*panier/,'piers z kurczaka surowa',150]];
export function panierka(L,baza){if(!L.some(x=>!x.brak&&/^bulka tarta/.test(nz(x.name))))return L;
  return L.map(x=>{const r=!x.brak&&SUR.find(r=>r[0].test(nz(x.name))),f=r&&baza.find(f=>nz(f.name)===r[1]);return f?{...x,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,g:x.szt?x.szt*r[2]:x.g,inne:[]}:x})}

export const oczysc=(L,zdanie,baza)=>olej(jadalne(panierka(L,baza)),zdanie);
