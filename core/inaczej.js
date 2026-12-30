/* „Jak w planie, tylko ława ostatnia seria 7”, „ława 8 8 7, reszta jak w planie”: ćwiczenie nazwane w takim zdaniu bierze z planu wszystko, czego nikt nie powiedział. Bez DOM.
   core/trening-zdanie.js najpierw czyta zdanie zwyczajnie, a gdy znajdzie w nim „jak w planie” dla całego treningu, czyta je drugi raz przez roznice(). Bez tych słów nic się tu nie dzieje.
   roznice(T, cw): słowa o różnicy („jedna seria mniej”, „o 5 kilo więcej”, „bez ostatniej serii ławy”) jako znaki za nazwą ćwiczenia. cw(słowo): czy tak zaczyna się nazwa.
   zPlanu(x, B): serie ćwiczenia x na wierzchu serii z planu B. x.zm to zmiany: {i, w, r} seria o numerze i (-1 to ostatnia; g: r to goła liczba, więc może być ciężarem, 2 to „po 28”), {i, dr} tyle powtórzeń więcej, {i, x:1} nie weszła, {dw} tyle kilo więcej, {ile} tyle serii więcej. */
const LIC=/^(n|kg)$/,LAC=/^(i|oraz|a|ale|potem|pozniej|nastepnie|plus|tylko|jeszcze|dalej)$/,DOP=/^(lawy|lawki|\w+(nia|cia)|wiosla|przysiad(u|ow)|siad(u|ow)|biceps[au]|triceps[au]|martwego|bokow|barkow|wznosow|dipow|pompek|brzucha|brzuszkow|lydek|plecow|nog|wykrokow|bulgarow|suwnicy|drazka|planka|allahow|rozpietek|szrugsow)$/;
const MN=/^(mniej|krocej|lzej|nizej)$/,WI=/^(wiecej|ciezej|wyzej)$/,NRY=[/^pierwsz/,/^drug/,/^trzeci/,/^czwart/,/^piat[aeyi]/],DOL=/^(doloz|dorzuc|dodal|dodan|dodatkow|jeszcze|ekstra|doszl[ay])/;
/* Zwroty, które mówią o jednej serii albo o liczbie serii inaczej niż wprost. Zamienia je na te, które czyta reszta: ostatnia, bez ostatniej serii, o 5 kilo mniej. */
const ODJ=/^(minus|odj(al|el|et|ac)\w*|odejm\w*|zdj(al|el|et|ac)\w*|zdejm\w*|ujal\w*|ujel\w*)$/,OMN=/^(zmniejsz\w*|obniz\w*|zbil\w*|zmniejszon\w*)$/,OWI=/^(zwieksz\w*|podbi\w*|podnios\w*|podnies\w*|wskoczyl\w*|poszedl\w*|poszl[ae]m)$/,KONC=/^(skoncz\w*|zakoncz\w*|przerwal\w*|stanal\w*|stanel\w*|poddal\w*|odpadl\w*|wymiek\w*|padl\w*|polegl\w*)$/;
const ORD=['trzeci','czwart','piat','szost','siodm','osm','dziewiat','dziesiat','jedenast','dwunast','trzynast','czternast','pietnast'],MC=/^(podciag|porecz|dip|pompk|pompek|drazek|drazk)/;
function wstep(T,cw){const O=[],k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',nr=i=>k(i)==='nr'?T[i].i:k(i)==='w'?NRY.findIndex(re=>re.test(r(i))):-1,lic=i=>LIC.test(k(i)),nazw=i=>k(i)==='w'&&cw(r(i));
  const koniec=i=>!T[i]||/^(sep|kon|plan|resz)$/.test(k(i))||k(i)==='w'&&LAC.test(r(i))&&r(i)!=='tylko',schem=i=>/^(x|razy|ser|po|na|n|kg)$/.test(k(i)),ucieta=(i,n,b)=>({...T[i],k:'min',i:n,v:1e3,ile:99,b:T[b].b});
  const ileS=i=>nr(i)>=0&&k(i+1)==='ser'?nr(i)+1:k(i)==='n'&&T[i].v<9&&k(i+1)==='ser'?T[i].v:0; // „drugiej serii”, „dwóch seriach”
  for(let i=0;i<T.length;i++){const t=T[i];let q=i+1;
    if(r(i)==='nic'&&t.k==='w'){if(/^nie/.test(r(q)))q++;if(/^zmieni/.test(r(q))){i=q;continue}q=i+1}
    // „ława na końcu 5”, „na koniec tylko 6”; „na koniec 3x10” i „na koniec brzuch” to nie to
    if(/^(na|pod|w)$/.test(r(i))){if(r(q)==='samym')q++;if(/^(koncu|koniec|koncowce)$/.test(r(q))){let e=q+1;while(k(e)==='w'&&/^(tylko|juz|zrobil\w*|wyszlo|weszlo|bylo|poszlo|same)$/.test(r(e)))e++;let c=O.length-1;while(c>=0&&!LIC.test(O[c].k)&&!/^(kon|plan|resz)$/.test(O[c].k)&&!(O[c].k==='w'&&cw(O[c].r)))c--;const po=c>=0&&O[c].k==='w'&&cw(O[c].r);
      let g=e;if(!po){if(nazw(g)&&DOP.test(r(g)))g++;else g=-1}const h=lic(g)?g+(k(g+1)==='pow'?2:1):0;if(h&&!schem(h)){O.push({...t,k:'ost',r:'w ostatniej',b:T[q].b});i=e-1;continue}}q=i+1}
    // „bez trzeciej serii ławy”, „odpuściłem drugą i trzecią serię na wiośle”
    if(t.k==='brak'||t.k==='brakp'){let e=q;while(k(e)==='w'&&/^(w|we)$/.test(r(e)))e++;if((k(e)==='ost'||nr(e)>=0)&&k(e+1)==='ser'){let g=e+2;const N=[];while(k(g)==='na'||/^(w|we|z|przy)$/.test(r(g)))g++;if(nazw(g))while(k(g)==='w'&&!LAC.test(r(g))&&!/^(gdzie|tam|bo|zrobil\w*|bylo|wyszlo|weszlo)$/.test(r(g)))N.push(T[g++]);
      const z=g;while(k(g)==='sep'||k(g)==='w'&&/^(gdzie|tam|zrobil\w*|bylo|wyszlo|weszlo|tylko|juz|mi|jedynie|poszlo)$/.test(r(g)))g++;if(lic(g)&&(g>z||t.k==='brakp')&&!schem(g+1)){O.push(...N,k(e)==='ost'?T[e]:{...T[e],k:'nr',i:nr(e)},T[e+1]);i=g-1;continue}}} // „z wyjątkiem pierwszej serii na ławie, gdzie zrobiłem dziesięć”, „ława nie poszła, w trzeciej serii tylko pięć”
    if(t.k==='brak'||t.k==='brakp'){const N=[];let e=q;while(k(e)==='w'&&/^(mi|juz|tylko|sobie|w|zrobic|dokonczyc|dorobic|wykonac)$/.test(r(e)))e++;for(;;){const n=k(e)==='ost'?-1:nr(e)>=0?nr(e):null;if(n===null)break;N.push(n);e++;if((/^(i|oraz)$/.test(r(e))||k(e)==='sep')&&(k(e+1)==='ost'||nr(e+1)>=0))e++;else break}
      if(N.some(n=>n>=0)&&k(e)==='ser'&&!lic(e+1)){const b=T[e].b;e++;let g=e;while(k(g)==='na'||/^(w|we|z|przy)$/.test(r(g)))g++;if(nazw(g)){while(k(g)==='w'&&!LAC.test(r(g)))O.push(T[g++]);e=g}for(const n of N)O.push({...t,k:'min',i:n,v:1e3,ile:1,b});i=e-1;continue}}
    // „wiosło odpuściłem po drugiej serii”, „skończyłem po dwóch seriach”, „tylko do drugiej serii”
    if(t.k==='brakp'||t.k==='w'&&KONC.test(t.r)){let e=q;while(k(e)==='w'&&/^(juz|sobie|to|mi|je|ja|go)$/.test(r(e)))e++;const N=[];if(nazw(e)||k(e)==='na'&&nazw(e+1)){let g=e;while((k(g)==='w'||k(g)==='na')&&g<e+5)N.push(T[g++]);if(k(g)==='po'&&ileS(g+1))e=g;else N.length=0}
      const n=k(e)==='po'?ileS(e+1):0;if(n){O.push(...N.filter(y=>y.k!=='na'),ucieta(i,n,e+2));i=e+2;continue}
      // „padłem na szóstym powtórzeniu”
      if(k(e)==='na'&&k(e+1)==='w'){const v=ORD.findIndex(o=>RegExp('^'+o+'(ym|im)$').test(r(e+1)));if(v>=0){O.push({...T[e+1],k:'n',v:v+3});i=e+1;continue}}}
    if(t.k==='po'&&ileS(q)&&!lic(q+2)){let e=q+2,g=e;const N=[];while(k(g)==='na'||/^(w|we|z)$/.test(r(g)))g++;if(nazw(g)){while(k(g)==='w'&&!LAC.test(r(g))&&!KONC.test(r(g)))N.push(T[g++]);e=g}if(k(e)==='brakp'||k(e)==='w'&&KONC.test(r(e))){O.push(...N,ucieta(i,ileS(q),e));i=e;continue}}
    if(r(i)==='do'&&t.k==='w'&&nr(q)>=0&&k(q+1)==='ser'&&(koniec(q+2)||r(i-1)==='tylko')){O.push(ucieta(i,nr(q)+1,q+1));i=q+1;continue}
    // „zamiast trzech serii ławy zrobiłem cztery”: pierwszą liczbę zdjęły już zwroty
    if(r(i)==='zamiast'&&k(q)==='ser'){let e=q+1;const N=[];while((k(e)==='w'||k(e)==='na')&&e<q+7)N.push(T[e++]);if(N.length&&k(e)==='n'&&T[e].v<10&&(k(e+1)==='ser'||koniec(e+1))){O.push(...N.filter(y=>!/^(zrobil\w*|byl\w*|tylko|na|w|we)$/.test(y.r)),T[e],T[q]);i=k(e+1)==='ser'?e+1:e;continue}}
    if(t.k==='cisza'&&t.stop&&k(q)==='ser'){O.push(ucieta(i,t.stop,q));i=q;continue}
    if(/^(dalej|potem|reszte|pozostal\w*|kolejn\w*|nastepn\w*)$/.test(r(i))&&O.some(y=>y.ile===99)){let e=q;while(k(e)==='n'||k(e)==='ser'||k(e)==='w'&&/^(juz|to|sobie|serie|nic)$/.test(r(e)))e++;if(k(e)==='brakp'){i=e;continue}}
    if(t.k==='w'&&DOL.test(t.r)){let e=q;while(k(e)==='w'&&(DOL.test(r(e))||r(e)==='tylko'))e++;if(k(e)==='n'&&T[e].v===1)e++;while(k(e)==='w'&&DOL.test(r(e)))e++;if(k(e)==='ser'&&(k(e+1)==='kg'&&(!LIC.test(k(e+2)))||lic(e+1)&&/^(na|po|x|razy)$/.test(k(e+2))&&lic(e+3)&&!schem(e+4))){O.push({...t,k:'ile',v:1,b:T[e].b},{...t,k:'ost',r:'ostatnia'},{...T[e]});i=e;continue}} // „jeszcze jedna seria 90 na 3”
    if(t.k==='ost'&&nazw(q)&&DOP.test(r(q))){if(O.length&&LIC.test(O.at(-1).k))O.push({...t,k:'sep',r:','});O.push(t,{...t,k:'ser',r:'seria'});continue} // „a ostatnia bicepsa jedenaście”
    // „odjąłem 5 kilo”, „zwiększyłem wiosło o 5”, „minus ostatnia seria”, „o 5 kilo lżejszą”
    if(t.k==='kg'&&t.pl){let c=O.length-1;while(c>=0&&O[c].k==='w'&&!cw(O[c].r))c--;O.push(c>=0&&O[c].k==='w'&&!MC.test(O[c].r)&&t.v<=40&&!schem(q)?{...t,k:'plus'}:t);continue}
    if(t.k==='w'&&ODJ.test(t.r)&&(k(q)==='ost'||nr(q)>=0&&k(q+1)==='ser'||k(q)==='n'&&/^(ser|ost)$/.test(k(q+1))||t.r==='minus'&&nazw(q))){T[i]={...t,k:'brak',r:'bez'};i--;continue}
    if(t.k==='w'&&DOL.test(t.r)){let e=q;while(k(e)==='w'&&DOL.test(r(e)))e++;if(nr(e)>1&&k(e+1)==='ser'&&!schem(e+2)){O.push({...t,k:'ile',v:1,b:T[e+1].b});i=e+1;continue}}
    if(t.k==='w'&&/^(doloz|dorzuc|dodal)/.test(t.r)){let e=q;const N=[];while((k(e)==='w'||k(e)==='na')&&e<q+6)N.push(T[e++]);if(N.some(y=>y.k==='w'&&cw(y.r))&&k(e)==='kg'&&T[e].v<=40&&r(e-1)!=='do'&&!schem(e+1)){O.push(...N.filter(y=>!/^(sobie|o|jeszcze|na|z)$/.test(y.r)),{...T[e],k:'plus'});i=e;continue}} // „dołożyłam sobie na wiośle dwa i pół kilo”
    const zn=t.k!=='w'?0:ODJ.test(t.r)||OMN.test(t.r)||/^(zszedl\w*|zeszl[ae]m|zjechal\w*|spadl[ae]m)$/.test(t.r)?-1:OWI.test(t.r)?1:0;
    if(zn){let e=q;const N=[];while((k(e)==='w'||k(e)==='na')&&e<q+7)N.push(T[e++]);if(lic(e)&&T[e].v<=40&&(ODJ.test(t.r)||r(e-1)==='o')&&!/^(lzej|mniej|niz|ciez[se]|wiek|wiecej|wyz)/.test(r(e+1))&&!/^(x|razy|po|na)$/.test(k(e+1))){const pow=k(e+1)==='pow',ser=k(e+1)==='ser',b=pow||ser?e+1:e;
      O.push(...N.filter(y=>!/^(o|ciezar\w*|wage|wag[ai]|sobie|obciazeni\w*|tylko|troche|na)$/.test(y.r)),ser?{...T[e],k:'ile',v:zn*T[e].v,b:T[b].b}:pow?{...T[e],k:'min',v:-zn*T[e].v,i:0,ile:99,b:T[b].b}:{...T[e],k:'plus',v:zn*T[e].v});i=b;while(k(i+1)==='w'&&/^(ciezar\w*|wage)$/.test(r(i+1)))i++;continue}}
    if(r(i)==='o'&&t.k==='w'&&/^(jedna|dwie)$/.test(r(q))&&(MN.test(r(q+1))||WI.test(r(q+1)))){O.push({...T[q],k:'ile',v:MN.test(r(q+1))?-T[q].v:T[q].v,b:T[q+1].b});i=q+1;continue} // „o jedną więcej”: rodzaj żeński to seria
    if(r(i)==='o'&&t.k==='w'&&k(q)==='n'&&k(q+1)==='ser'&&nazw(q+2)){let e=q+2;while(k(e)==='w'&&!MN.test(r(e))&&!WI.test(r(e))&&e<q+6)e++;if(MN.test(r(e))||WI.test(r(e))){O.push(...T.slice(q+2,e),{...T[q],k:'ile',v:MN.test(r(e))?-T[q].v:T[q].v,b:T[e].b});i=e;continue}}
    // „w drugiej i trzeciej serii wiosła było po osiem”: nazwa idzie przed serie
    if((t.k==='ost'||nr(i)>=0)&&(/^(i|oraz)$/.test(r(q))||k(q)==='sep')&&(k(q+1)==='ost'||nr(q+1)>=0)&&k(q+2)==='ser'){let e=q+3;const N=[];if(k(e)==='na')e++;if(nazw(e)){while(k(e)==='w'&&!LAC.test(r(e))&&e<q+8)N.push(T[e++]);if(lic(e)||k(e)==='po'){O.push(...N,t,T[q],T[q+1],T[q+2]);i=e-1;continue}}}
    if(t.k==='w'&&/^(lzej|mniej|niz|ciez[se]|wiek|wiecej|wyz)/.test(t.r)&&r(q)==='o'&&lic(q+1)&&T[q+1].v<=40&&!schem(q+2)){O.push({...T[q+1],k:'plus',v:/^(l|m|n)/.test(t.r)?-T[q+1].v:T[q+1].v});i=q+1;continue}
    if(r(i)==='o'&&t.k==='w'&&lic(q)&&k(q+1)==='w'&&/^(lzejsz|mniejsz|nizsz|ciezsz|wieksz|wyzsz)/.test(r(q+1))){O.push({...T[q],k:'plus',v:/^(l|m|n)/.test(r(q+1))?-T[q].v:T[q].v,b:T[q+1].b});i=q+1;while(k(i+1)==='w'&&/^(ciezar\w*|waga|wage)$/.test(r(i+1)))i++;continue}
    O.push(t)}
  return dalej(O,cw)}
/* Potoczne słowa zamienione na te, które reszta zna: null to słowa bez treści („w każdej serii”), brakp to „odpuściłem”, stop to „skończyłem”, do to „dobiłem do” (i liczba). Porównuje słowa od danego miejsca, sklejone spacją, do przecinka. */
const POT=[[/^((mi )?(dzis |dzisiaj )?nie (szl[aoy]|idzie)|((we|do|na|w) )?(wszystki(ch|e)|kazd(a|ej)) seri\w*|przez cal(e|y) (cwiczenie|czas)|od poczatku do konca|w ogole|z tym ze|z jednym wyjatkiem|jeden wyjatek|jedna rzecz|cal[yae]|w calosci|dal[ae]m rade( zrobic)?|(ktos )?zaj(al|ela|eli) \S+|tak(a|ie|i) sam\w+( jak( \S+)? (poprzedni\w*|pozostal\w*|reszt\w*|inne|wczesniej\w*))?|ktor(ych|ej|ego|a|e)|wcale|zupelnie|calkiem|we wszystkich(?= \S+ seri))(?= |$)/,null],
  [/^(((juz )?nie |za)(wy)?(starczyl[oa]|brakl[oa])( (mi|juz|tez|troche))*( (czasu|sily|sil))?( (juz|mi))*( na)?|nie mial[ae]m( juz)? (czasu|sily|sil)( na)?|(musial[ae]m|trzeba bylo|wolal[ae]m)( \S+)?( \S+)? (odpuscic|opuscic|pominac|darowac|zrezygnowac)( sobie)?|przeskoczyl[ae]m|omin(al|el)[ae]?m|opuscil[ae]m(?! (ciezar|na|do|o) )|nie wykon\w+|wypadl[aoy]?|wylecial[aoy]?|wykreslil[ae]m|((nawet|wcale) )?nie (rusz[ay]l[ae]m|ruszon\w+|tknal[ae]?m|tknel[ae]m|dotknal[ae]?m|dotknel[ae]m)|zero)(?= |$)/,'brakp'],
  [/^(dal[ae]m( sobie| juz)* spokoj|(mial[ae]m|bylo)( juz)? (dosc|dosyc)|wysiadl[ae]m|(wy)?starczylo( mi)?( juz)?|urwal[ae]m|urwan\w+|przerwan\w+)(?= |$)/,'stop'],
  [/^(dociagn\w+|dobil\w+|doszedl\w+|doszl[ae]m|dojechal\w+|dobrn\w+|zatrzymal\w+|stan(al|el)\w+|skonczyl\w+|wycisn\w+|uda\w+)( (mi|sie|juz|tylko|ledwo|jedynie|akurat))* (do|na)(?= |$)/,'do']];
function porz(T,cw){const O=[],k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',wsr=()=>{let c=O.length-1;while(c>=0&&!/^(kon|plan|resz)$/.test(O[c].k)&&!(O[c].k==='w'&&cw(O[c].r)))c--;return c>=0&&O[c].k==='w'}; // czy w tym zdaniu padła już nazwa
  for(let i=0;i<T.length;i++){const t=T[i];
    if(t.k==='w'&&/^(y+|e+|h?m+|kurde|kurcze|kurna|cholera|chyba|powiedzmy)$/.test(t.r))continue;
    if(t.k==='w'&&cw(t.r)&&O.slice(-3).some(y=>y.k==='w'&&y.r===t.r))continue; // „wiosło no wiosło to trzecia seria osiem”
    if(LIC.test(t.k)&&k(i+1)==='nie'&&/czekaj|znaczy|sor|wroc|poprawk|przepraszam|pardon|wlasciwie|pomylk/.test(r(i+1))&&LIC.test(k(i+2))&&(k(i+2)===t.k||T[i+2].v<=30===t.v<=30)){i++;continue} // „siedem, nie czekaj, sześć”
    if(t.k==='nie'&&/(^| )nie$/.test(t.r)){const e=k(i+1)==='nie'?i+2:i+1;
      if(LIC.test(k(e))&&(/^(a|ale|tylko|lecz)$/.test(r(e+1))||k(e+1)==='sep')&&LIC.test(k(e+2))&&!LIC.test(k(i-1))){i=e+(k(e+1)==='sep'&&/^(a|ale|tylko|lecz)$/.test(r(e+2))?2:1);continue} // „nie 80, a 77,5 na ławie”
      if(/^(zrobil|robil|rusz|zdazyl|tknal|tknel)\w*$/.test(r(e))){O.push({...t,k:'brakp',r:'odpuscilem',b:T[e].b});i=e;continue}} // „wznosów jednak nie zrobiłem”
    if(t.k==='nie'&&t.r==='nie'&&k(i-1)==='sep'&&k(i-2)==='ser'&&k(i+1)==='n'&&!LIC.test(k(i+2))){O.pop();i+=k(i+2)==='ser'?2:1;continue} // „cztery serie, nie trzy”
    if(t.k==='w'&&/^(cal[yae]|zrobion[yae]|zaliczon[yae]|tez|okej|ok|normalnie)$/.test(t.r)&&(!T[i+1]||/^(sep|kon)$/.test(k(i+1)))&&O.length&&O.at(-1).k==='w'&&(cw(O.at(-1).r)||O.length>1&&O.at(-2).k==='w'&&cw(O.at(-2).r))){O.push({...t,k:'plan'});continue} // „wiosło całe, biceps też”: jak w planie
    if((t.k==='n'&&t.v<9&&k(i+1)==='razy'||r(i)==='raz'&&t.k==='w'&&/^(tylko|jeden)$/.test(r(i-1)))&&wsr()){const e=r(i)==='raz'?i+1:i+2;if(!T[e]||/^(sep|kon|plan|resz)$/.test(k(e))){O.push(r(i)==='raz'?{...t,k:'n',v:1}:t,{...t,k:'ser',r:'serie',b:T[e-1].b});i=e-1;continue}} // „plank tylko dwa razy”
    if(t.k==='n'&&t.v>1&&t.v<5&&k(i+1)==='ost'&&k(i+2)==='ser'){O.push(T[i+1],t);i++;continue} // „w dwóch ostatnich seriach”
    if(r(i)==='w'&&k(i+1)==='n'&&k(i+2)==='ser'&&T[i+1].v<9&&wsr())continue; // „wznosy zrobiłem w sześciu seriach”
    if(r(i)==='ani'&&k(i+1)==='n'&&k(i+2)==='ser'){let e=i+3;while(k(e)==='na'||k(e)==='w')e++;O.push({...t,k:'brak',r:'bez',b:T[i+2].b},...T.slice(i+3,e).filter(y=>!/^(na|w|we|z)$/.test(y.r)));i=k(e)==='brakp'?e:e-1;continue} // „ani jednej serii tricepsa nie zrobiłem”
    if(r(i)==='o'&&/^kilo(gram)?$/.test(r(i+1))&&/^(ciez|wiec|wyz|mniej|lzej|niz)/.test(r(i+2))){O.push({...t,k:'plus',v:/^(ciez|wiec|wyz)/.test(r(i+2))?1:-1,b:T[i+2].b});i+=2;continue}
    if(t.k==='w'&&/^(slabsz|gorsz|krotsz|lepsz|mocniejsz)/.test(t.r)&&O.length>1&&O.at(-1).k==='ser')continue; // „ostatnie serie słabsze, ława 6…”
    if(t.k==='w'&&/^(ciezsz|lzejsz)/.test(t.r)&&O.length>1&&/^(ser|ost)$/.test(O.at(-1).k)&&LIC.test(k(k(i+1)==='sep'?i+2:i+1)))continue; // „ostatnia seria cięższa, 28”
    if(t.k==='w'&&/^(hantl|hantel)/.test(t.r)&&/^(wzial[ae]m|wziel[ae]m|bral[ae]m)$/.test(r(i-1))&&wsr())continue;
    if(t.k==='w'&&t.r==='gdzie'){O.push({...t,r:'tam'});continue}
    if(t.r==='brak'&&wsr()&&(!T[i+1]||/^(sep|kon)$/.test(k(i+1)))){O.push({...t,k:'brakp',r:'odpuscilem'});continue} // „wznosów brak”
    if(t.k==='n'&&t.v>=15){let j=i,n=0;while(k(j)==='n'&&k(j+1)==='sep'&&T[j].v>=15){j+=2;n++}if(n&&k(j)==='kg'&&T.slice(i,j).every(y=>y.k==='sep'||y.v>T[j].v*.6&&y.v<T[j].v*1.6)){O.push({...t,k:'kg'});for(let q=i+1;q<j;q++)O.push(k(q)==='n'?{...T[q],k:'kg'}:T[q]);i=j-1;continue}} // „30, 32,5, 35 kilo po 12”
    if(!/^(w|nie|brakp)$/.test(t.k)){O.push(t);continue}
    let s='',j=i;const K=[];while(T[j]&&j<i+8&&/^(w|na|ser|nie|brakp|n|resz|jakost|ost)$/.test(T[j].k)){s+=(s?' ':'')+T[j].r;K.push(s.length);j++}
    let c=null;for(const[re,co]of POT){const m=s.match(re);if(m){const e=K.findIndex(q=>q>=m[0].length);c={co,e:i+(K[e]>m[0].length&&e?e-1:e)};break}}
    if(c&&c.co==='do'&&!(k(c.e+1)==='n'||NRY.some(re=>re.test(r(c.e+1)))&&k(c.e+2)==='ser'))c=null;
    if(!c&&t.k==='w'&&/([aeiy]l[ae]|l[ae])m$/.test(t.r)&&wsr()&&!ODJ.test(t.r)&&!OMN.test(t.r)&&!OWI.test(t.r)&&!KONC.test(t.r)&&!DOL.test(t.r)&&!/^(zszed|zesz|zjecha|spad|zrobil|robil)/.test(t.r)){let e=i+1;while(k(e)==='w'||k(e)==='na'||k(e)==='po')e++;if(LIC.test(k(e)))continue} // „na wznosach machnąłem jedną serię”
    if(!c){O.push(t);continue}const j0=i,x={...t,o:T.slice(i,c.e+1).map(y=>y.o).join(' '),b:T[c.e].b};i=c.e;
    if(c.co==='brakp'&&/czasu|sily|sil|starczyl|brakl/.test(s.slice(0,K[c.e-j0]))&&!/ na$/.test(s.slice(0,K[c.e-j0]))&&!/^na /.test(r(c.e+1))){let q=O.length-1;while(q>=0&&/^(w|na|nie|ser)$/.test(O[q].k)&&!cw(O[q].r))q--;if(q<0||O[q].k!=='w')continue} // „zabrakło mi czasu, więc…” to powód
    if(c.co==='brakp')O.push({...x,k:'brakp',r:'odpuscilem'});else if(c.co==='stop')O.push({...x,k:'w',r:'skonczylem'});
    else if(c.co==='do'&&(k(i+2)==='ser'))O.push({...x,k:'w',r:'skonczylem'},{...x,k:'po',r:'po'})}
  return O}
/* „w ostatniej serii ława 7, wiosło 8”, „ostatnia seria ławy 7 a wiosła 8”: ostatnia seria dotyczy też następnych ćwiczeń, dopóki każde ma jedną liczbę powtórzeń. */
function dalej(T,cw){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'';
  const poz=i=>{let j=i;while(k(j)==='na'||k(j)==='w'&&/^(w|we|przy|z)$/.test(r(j)))j++;if(k(j)!=='w'||!cw(r(j)))return null;const n=j;while(k(j)==='w'&&!LAC.test(r(j)))j++;const l=j;if(k(l)!=='n'||T[l].v>30||T[l].v%1)return null;j++;if(k(j)==='pow')j++;return T[j]&&!/^(sep|kon|plan|resz)$/.test(k(j))&&!LAC.test(r(j))?null:{n,l,e:j}};
  for(let i=0;i<T.length;i++){if(k(i)!=='ost'&&!(k(i)==='nr'&&k(i+1)==='ser'))continue;if(i&&!/^(sep|kon|plan|resz)$/.test(k(i-1))&&!LAC.test(r(i-1)))continue;let q=i+1;if(k(q)==='ser')q++;const F=T.slice(i,q);{const N=[];let j=q;for(;;){while(k(j)==='na'||k(j)==='w'&&/^(w|we|przy|z)$/.test(r(j)))j++;if(k(j)!=='w'||!cw(r(j)))break;const n=j;while(k(j)==='w'&&!LAC.test(r(j)))j++;N.push(T.slice(n,j));if(/^(i|oraz)$/.test(r(j))||k(j)==='sep')j++;else break}
      if(N.length>1){if(k(j)==='po')j++;while(/^(tylko|zrobil\w*|wyszlo|weszlo|bylo|poszlo|mam)$/.test(r(j)))j++;if(k(j)==='po')j++;if(k(j)==='n'&&T[j].v<=30&&!/^(x|razy|ser|po|na|n|kg)$/.test(k(j+1))){const L=T[j],sep={...F[0],k:'sep',r:','};T.splice(i,j-i+1,...N.flatMap(w=>[sep,...w,...F.map(f=>({...f})),{...L}]));i+=N.length*(F.length+2)-1;continue}}}
    if(k(q)==='sep')q++;let z=poz(q);if(!z)continue;const szer=/^w /.test(r(i))||r(i-1)==='w'||/(e|ych)$/.test(r(i));
    for(;;){let a=z.e;if(k(a)==='sep')a++;if(/^(a|i|oraz)$/.test(r(a)))a++;if(a===z.e)break;const y=poz(a);if(!y||!szer&&!DOP.test(r(y.n)))break;T.splice(y.l,0,...F.map(f=>({...f})));z={...y,l:y.l+F.length,e:y.e+F.length}}}
  return T}
export function roznice(T,cw){
  T=wstep(porz(T.map(t=>({...t})),cw),cw);const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',v=i=>T[i].v,ost=i=>k(i)==='ost'||k(i)==='nr',przy=i=>k(i)==='na'||k(i)==='w'&&/^(w|we|z|ze|przy|do)$/.test(r(i));
  // „pierwsza seria ławy 9”, „druga i trzecia seria po 9”: zwroty znają numer serii tylko wtedy, gdy zaraz za nim stoi liczba
  for(let i=0;i<T.length;i++){const t=T[i],n=t.k==='w'?NRY.findIndex(re=>re.test(t.r)):-1;if(n<0)continue;const ii=r(i+1)==='i'||r(i+1)==='oraz'||k(i+1)==='sep'?i+2:0,nr2=ii&&(ost(ii)||NRY.some(re=>re.test(r(ii))));
    if(k(i+1)==='ser'||nr2||przy(i+1)&&cw(r(i+2)))T[i]={...t,k:'nr',i:n}}
  for(let i=T.length-3;i>=0;i--)if(ost(i)&&ost(i+2)&&(r(i+1)==='i'||r(i+1)==='oraz'||k(i+1)==='sep')){let e=i+3;while(/^(ser|po|na|x|n|kg|pow)$/.test(k(e)))e++;if(e>i+3)T.splice(i+1,1,...T.slice(i+3,e).map(y=>({...y})),{...T[i+1],k:'sep',r:',',o:','})}
  const O=[];let bez=0;
  for(let i=0;i<T.length;i++){const t=T[i];let q=i;
    if(t.k==='n'&&/^procent/.test(r(i+1))){i++;continue} // „plan w stu procentach”
    // „bez wznosów i ostatniej serii tricepsa”
    if(t.k==='brak'||t.k==='brakp')bez=1;else if(LIC.test(t.k)||/^(plan|resz|jakost|kon)$/.test(t.k)||t.k==='w'&&/^(ale|tylko|za)$/.test(t.r))bez=0;
    if(t.k==='ost'&&bez&&(/^(i|oraz|ani|bez)$/.test(r(i-1))||/^i /.test(t.r))&&k(i+1)==='ser'&&cw(r(i+2))){O.push({...t,k:'ile',v:-1,b:T[i+1].b});i++;continue}
    // „trzy serie nie cztery”
    if(t.k==='nie'&&k(i-1)==='ser'&&k(i-2)==='n'&&k(i+1)==='n'&&!LIC.test(k(i+2))){i+=k(i+2)==='ser'?2:1;continue}
    // „dołożyłem jedną serię ławy”, „plus jedna dodatkowa seria”, „jeszcze jedna seria”
    if(t.k==='w'&&DOL.test(t.r)){q=i+1;while(k(q)==='w'&&DOL.test(r(q)))q++;const n=LIC.test(k(q))&&v(q)<6&&v(q)%1===0?v(q++):0;while(k(q)==='w'&&DOL.test(r(q)))q++;if(k(q)==='ser'&&(n||/^dodatkow(a|e)$/.test(t.r))){O.push({...t,k:'ile',v:n||1,b:T[q].b});i=q;continue}}
    if(LIC.test(t.k)&&t.v<6&&t.v%1===0&&k(i+1)==='w'&&DOL.test(r(i+1))&&k(i+2)==='ser'){O.push({...t,k:'ile',v:t.v,b:T[i+2].b});i+=2;continue}
    // „ciężej o 2,5 kilo”
    if(t.k==='w'&&(WI.test(t.r)||MN.test(t.r))&&r(i+1)==='o'&&LIC.test(k(i+2))&&!/^(ser|pow)$/.test(k(i+3))){O.push({...T[i+2],k:'plus',v:WI.test(t.r)?v(i+2):-v(i+2)});i+=2;continue}
    // „ostatnia na ławie nie weszła”
    if(ost(i)){q=i+1;if(k(q)==='ser')q++;if(przy(q))q++;let e=q;while(k(e)==='w'&&(e===q?cw(r(e)):!LAC.test(r(e))))e++;if(e>q&&k(e)==='brakp'){O.push(...T.slice(q,e),{...t,k:'min',i:t.k==='nr'?t.i:-1,v:1e3,ile:1,b:T[e].b});i=e;continue}}
    // „7 zamiast 8”: liczbę po „zamiast” zdjęły już zwroty, tu znika reszta „3x8”
    if(r(i)==='zamiast'&&t.k==='w'){let j=i+1;while(/^(x|razy|po|pow)$/.test(k(j))){j++;if(LIC.test(k(j)))j++}
      if(/^(ser|pow)$/.test(k(i+1))&&k(i+2)==='n'){O.push(T[i+2],T[i+1]);i+=2;continue} // „zamiast czterech serii trzy”
      if(j>i+1){i=j-1;continue}
      if(k(j)==='w'||k(j)==='na'){let a=j;while(k(a)==='w'&&!cw(r(a))&&a<j+3)a++;if(cw(r(a))){O.push({...t,k:'brak',zam:1});continue}}continue}
    // „bez ostatniej serii”, „oprócz dwóch ostatnich serii”, „bez jednej serii”
    if(t.k==='brak'||t.k==='w'&&/^brakuje$/.test(t.r)){q=i+1;let n=1;if(k(q)==='n'&&v(q)<9&&(k(q+1)==='ser'||k(q+1)==='ost'))n=v(q++);if(k(q)==='ost'){q++;if(k(q)==='n'&&v(q)<9)n=v(q++)}if(k(q)==='ser')q++;if(q>i+1&&(k(q-1)==='ser'||k(q-1)==='ost')&&!LIC.test(k(q))){O.push({...t,k:'ile',v:-n,b:T[q-1].b});i=q-1;continue}}
    // „ostatnia nie weszła”, „dwie ostatnie nie poszły”, „nie zrobiłem ostatniej serii”
    if(t.k==='ost'||t.k==='nr'){q=i+1;let n=1;if(k(q)==='n'&&v(q)<6&&k(q+1)==='ser')n=v(q++);else if(k(i-1)==='n'&&O.length&&O.at(-1).k==='n'&&v(i-1)<6&&/(e|ch)$/.test(t.r))n=-v(i-1);if(k(q)==='ser')q++;while(k(q)==='w'&&/^(juz|mi|niestety|w|ogole)$/.test(r(q)))q++;
      if(k(q)==='brakp'){if(n<0){O.pop();n=-n}O.push({...t,k:'min',i:t.k==='nr'?t.i:-1,v:1e3,ile:n,b:T[q].b});i=q;continue}
      // „w ostatniej jedno mniej”
      let j=i+1;if(k(j)==='ser')j++;while(k(j)==='w'&&/^(o|tylko|juz)$/.test(r(j)))j++;if(k(j)==='n'&&v(j)<9){let e=j+1;if(k(e)==='pow')e++;if(MN.test(r(e))||WI.test(r(e))){O.push({...t,k:'min',i:t.k==='nr'?t.i:-1,v:MN.test(r(e))?v(j):-v(j),ile:1,b:T[e].b});i=e;continue}}}
    if(t.k==='brakp'){q=i+1;while(k(q)==='w'&&/^(mi|juz|tylko|w)$/.test(r(q)))q++;let n=1;if(k(q)==='n'&&v(q)<6&&k(q+1)==='ost')n=v(q++);if(k(q)==='ost'){q++;if(k(q)==='n'&&v(q)<6)n=v(q++);if(k(q)==='ser')q++;if(!LIC.test(k(q))){O.push({...t,k:'min',i:-1,v:1e3,ile:n,b:T[q-1].b});i=q-1;continue}}
      if(k(q)==='n'&&k(q+1)==='ser'&&v(q)<6){O.push({...t,k:'ile',v:-v(q),b:T[q+1].b});i=q+1;continue}}
    // „jedna seria mniej”, „o dwie serie więcej”, „5 kilo więcej”, „2,5 mniej”, „jedna seria nie weszła”
    if(LIC.test(t.k)){q=i+1;const ser=k(q)==='ser',pow=k(q)==='pow';if(ser||pow)q++;while(k(q)==='w'&&/^(juz|mi)$/.test(r(q)))q++;const z=MN.test(r(q))?-1:WI.test(r(q))?1:ser&&k(q)==='brakp'?-1:0;
      if(z){if(O.length&&O.at(-1).k==='w'&&/^o$/.test(O.at(-1).r))O.pop();let g=q+1;if(pow&&przy(g))g++;if(pow&&ost(g)){O.push({...t,k:'min',v:-z*t.v,i:k(g)==='nr'?T[g].i:-1,ile:1,b:T[g].b});i=k(g+1)==='ser'?g+1:g;continue} // „jedno powtórzenie mniej w ostatniej”
        O.push({...t,k:ser?'ile':pow?'min':'plus',v:pow?-z*t.v:z*t.v,...(pow?{i:0,ile:99}:{}),b:T[q].b});i=q;continue}
      if(k(q)==='w'&&/^(dodatkow|dolozon|ekstra)/.test(r(q))&&ser){O.push({...t,k:'ile',v:t.v,b:T[q].b});i=q;continue}}
    if(t.k==='w'&&/^dodatkow(a|e)$/.test(t.r)&&k(i+1)==='ser'){O.push({...t,k:'ile',v:1,b:T[i+1].b});i++;continue}
    // „ława 7 w ostatniej serii”: jedna liczba przed „ostatnią” to jej powtórzenia
    if(LIC.test(t.k)&&!/^(n|kg|x|razy|po|ser|na|nr|ost)$/.test(k(i-1))||t.k==='n'&&k(i-1)==='po'&&!/^(n|kg|ser)$/.test(k(i-2))){q=i+1;if(k(q)==='pow')q++;while(r(q)==='zamiast'||k(q)==='w'&&/^(w|na|tylko)$/.test(r(q)))q++;if(ost(q)){let e=q+1;if(k(e)==='n'&&k(e+1)==='ser')e++;if(k(e)==='ser')e++;if(!T[e]||!LIC.test(k(e))&&k(e)!=='po'&&k(e)!=='na'||przy(e)&&k(e+1)==='w'){if(O.length&&O.at(-1).k==='po')O.pop();O.push(...T.slice(q,e),t);i=e-1;continue}}}
    O.push(t)}
  return za(jednej(O),cw)}
/* „dorzuciłem 5 kilo w ostatniej serii”, „w ostatniej serii 5 kilo mniej”: zmiana ciężaru tylko w tej serii */
function jednej(T){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',O=[],i0=t=>t.k==='nr'?t.i:-1;
  for(let i=0;i<T.length;i++){const t=T[i];let q=i+1;
    if(t.k==='plus'&&t.i==null){while(k(q)==='na'||k(q)==='w'&&/^(w|we|tylko|na)$/.test(r(q)))q++;if(/^(ost|nr)$/.test(k(q))){const x=T[q];if(k(q+1)==='ser')q++;if(!LIC.test(k(q+1))){O.push({...t,i:i0(x),b:T[q].b});i=q;continue}}}
    if(t.k==='ost'||t.k==='nr'){if(k(q)==='ser')q++;while(k(q)==='w'&&/^(juz|tylko|bylo|byla|zrobil\w*)$/.test(r(q)))q++;let e=q;while((k(e)==='w'&&!LAC.test(r(e))||k(e)==='na')&&e<q+5)e++;if(k(e)==='plus'&&T[e].i==null){O.push(...T.slice(q,e),{...T[e],i:i0(t)});i=e;continue}if(k(e)==='min'&&T[e].v<1e3&&T[e].ile>4){O.push(...T.slice(q,e),{...T[e],i:i0(t),ile:1});i=e;continue}}
    O.push(t)}
  return O}
/* Różnica powiedziana przed nazwą („w ostatniej serii na ławie 7”, „dorzuciłem piątkę na ławie”, „bez ostatniej serii ławy”) przechodzi za nazwę. */
function za(T,cw){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',O=[];let byla=0;
  for(let i=0;i<T.length;i++){const t=T[i];
    if(t.k==='w'&&cw(t.r)){byla=1;O.push(t);continue}
    if(/^(plan|jakost)$/.test(t.k)&&!O.some(y=>y.k==='w'&&cw(y.r)))byla=0;
    const p=O.at(-1),pocz=!p||/^(sep|kon|plan|jakost|resz|brak)$/.test(p.k)||p.k==='w'&&!cw(p.r)&&!/^\d/.test(p.r)&&(LAC.test(p.r)||/^(w|ze|zrobil|dorzuc|doloz|dodal)/.test(p.r));
    if(pocz&&/^(ost|nr|min|ile|plus)$/.test(t.k)){let q=i+1;if(/^(ost|nr)$/.test(t.k)){if(k(q)==='n'&&k(q+1)==='ser')q++;if(k(q)==='ser')q++;while(k(q)==='sep'&&LIC.test(k(q+1))||k(q)==='w'&&r(q)==='tylko'||k(q)==='po'&&LIC.test(k(q+1)))q++;while(LIC.test(k(q)))q++}
      let j=q,na=0;while(k(j)==='na'||k(j)==='w'&&!cw(r(j))&&/^(na|w|we|przy|do|z|ze|serii|samej)$/.test(r(j))){na=1;j++}
      if(k(j)==='w'&&cw(r(j))&&(na||!byla||DOP.test(r(j)))){let e=j;while(k(e+1)==='w'&&!LAC.test(r(e+1))||/^(na|z)$/.test(k(e+1))&&k(e+2)==='w')e++;const d=T.slice(i,q);O.push(...T.slice(j,e+1),...d);byla=1;
        for(;;){let a=e+1;if(!/^(i|oraz)$/.test(r(a)))break;a++;if(k(a)==='na'||/^(w|we|z)$/.test(r(a)))a++;if(k(a)!=='w'||!cw(r(a)))break;let g=a;while(k(g+1)==='w'&&!LAC.test(r(g+1)))g++;if(T[g+1]&&!/^(sep|kon|plan|resz)$/.test(k(g+1))&&!/^(i|oraz)$/.test(r(g+1)))break;O.push({...T[e+1],k:'sep',r:',',o:','},...T.slice(a,g+1),...d.map(y=>({...y})));e=g} // „bez ostatniej serii na bicepsie i tricepsie”
        i=e;continue}}
    O.push(t)}
  return wspolne(O,cw)}
/* „ława i wiosło ostatnie serie po 6”: to samo przy obu. Ciężaru się tak nie dzieli, bo mało kto robi oba na tyle samo. */
function wspolne(T,cw){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'';
  for(let i=T.length-1;i>0;i--){if(!/^(i|oraz)$/.test(r(i))||k(i-1)!=='w')continue;let p=i-1;while(k(p)==='w'&&!LAC.test(r(p))&&!cw(r(p)))p--;if(k(p)!=='w'||!cw(r(p)))continue;
    let a=i+1;if(k(a)==='na'||/^(w|we)$/.test(r(a)))a++;if(k(a)!=='w'||!cw(r(a)))continue;while(k(a+1)==='w'&&!LAC.test(r(a+1)))a++;
    let e=a+1;while(T[e]&&!/^(kon|plan|resz|jakost|brak|brakp)$/.test(k(e))&&!(k(e)==='sep'&&!LIC.test(k(e+1)))&&k(e)!=='w')e++;const V=T.slice(a+1,e);
    if(!V.length||V.some(y=>y.k==='kg'||y.k==='n'&&(y.v>30||y.v%1))||V.length===1&&V[0].k==='n')continue;T.splice(i,1,...V.map(y=>({...y})),{...T[i],k:'sep',r:',',o:','})}
  return T}

const kop=(n,f)=>Array.from({length:n},(_,i)=>f(i));
/* „ostatnia 28”, gdy miało być 26 kg na 10: liczba bez „kilo” i bez „powtórzeń”. w, r: ciężar i powtórzenia tej serii bez zmiany. Zwraca 2, gdy to na pewno ciężar, 1, gdy raczej ciężar, -1, gdy raczej powtórzenia, ale ciężar też pasuje, i 0, gdy powtórzenia.
   Mniej powtórzeń w ostatniej serii („ostatnia 10” zamiast 12) to najczęstsza różnica, więc przy mniejszej liczbie nikt nie pyta. */
export function kgCzyR(n,w,r){const d=Math.abs(n-w),bl=x=>d<=Math.max(2.5,w*x);if(!(w>0&&r>0)||n<r||!bl(.3))return 0;return d&&n>=2*r&&bl(.2)?2:n>1.5*r||n===r&&d?1:n>r&&d&&bl(.15)?-1:0}
/* Zwraca {sets, dop: co wzięło się z planu (podzbiór „ciężar”, „serie”, „powtórzenia”), alt: drugie odczytanie jednej liczby, która mogła być ciężarem albo powtórzeniami, nic: nie wiadomo, co było inaczej, kg: goły szereg liczb („26 26 28 28”) to ciężary} */
export function zPlanu(x,B){const S=(x.sets||[]).map(s=>({...s})),zm=x.zm||[];if(!B||!B.length)return{sets:S,dop:[],alt:null,nic:false};
  const b=i=>B[i]||B.at(-1),D=new Set;let O=S;
  if(!S.length){O=B.map(()=>({w:null,r:null}));if(zm.length)['ciężar','serie','powtórzenia'].forEach(d=>D.add(d))}else if(S.length===1&&B.length>1&&!x.jedna){O=B.map(()=>({...S[0]}));D.add('serie')}
  const bylaW=S.some(s=>s.w!=null),bylyR=S.some(s=>s.r!=null);
  O=O.map((s,i)=>({...s,w:s.w??b(i).w,r:s.r??b(i).r}));if(S.length){if(S.some(s=>s.w==null)&&B.some(s=>s.w!=null))D.add('ciężar');if(S.some(s=>s.r==null)&&B.some(s=>s.r))D.add('powtórzenia')}
  const daj=i=>i<0?O.length+i:i;let us=new Set,dwa=null;const inaczej=new Map;
  // „hantle na skosie 26 26 28 28” przy 26 kg na 10
  const gl=!zm.length&&x.gole&&(x.gole.length>2||x.gole.length===B.length)?x.gole.map((n,i)=>kgCzyR(n,b(i).w,b(i).r)):[],kg=gl.length>0&&gl.every(q=>q>0);
  if(kg){O=x.gole.map((n,i)=>({w:n,r:b(i).r}));gl.forEach((q,i)=>{if(q<2&&x.gole[i]!==b(i).w)inaczej.set(O[i],1)});if(inaczej.size)O.forEach((s,i)=>inaczej.set(s,{w:b(i).w,r:x.gole[i]}));D.clear();D.add('powtórzenia')}
  // „12 11 10” przy trzech seriach po 12 na 12 kg: to trzy serie, a nie 12 kg i dwie
  else if(!zm.length&&x.gole&&x.gole.length===B.length&&S.length===B.length-1&&S.every(q=>q.w===x.gole[0])&&x.gole[0]>=x.gole[1]&&x.gole[0]<=1.5*b(0).r){const A=O;O=x.gole.map((n,i)=>({w:b(i).w,r:n}));D.clear();D.add('ciężar');if(x.gole[0]>b(0).r)dwa=A}
  for(const z of zm){if(z.dw&&z.i==null&&S.length&&S.every(s=>s.w!=null&&s.w===(b(0).w||0)+z.dw))continue;if(z.dw){(z.i==null?O:[O[daj(z.i)]].filter(Boolean)).forEach(s=>{s.w=s.w==null&&z.dw<0?null:Math.max(0,(s.w||0)+z.dw)});continue}if(z.ile>0){O.push(...kop(Math.min(z.ile,9),()=>({...O.at(-1)})));continue}if(z.ile<0){for(let q=1;q<=-z.ile;q++)us.add(O.length-q);continue}
    const s=O[daj(z.i)];if(!s)continue;if(z.x)us.add(daj(z.i));if(z.dr)s.r=Math.max(1,(s.r||0)+z.dr);if(z.w!==undefined)s.w=z.w;if(z.r!==undefined){const q=z.g?kgCzyR(z.r,s.w,s.r):0,A={w:s.w,r:z.r},K={w:z.r,r:s.r};Object.assign(s,q>0?K:A);if(q===1||q===-1&&z.g<2)inaczej.set(s,q>0?A:K)}}
  O=O.filter((_,i)=>!us.has(i));
  // „wznosy 10” przy 8 kg na 15: dziesięć kilo czy dziesięć powtórzeń
  const jed=S.length===1&&!x.jedna&&!zm.length&&!bylaW&&bylyR&&x.gola,n=jed?S[0].r:0,w0=b(0).w,alt=jed&&w0>0&&n!==w0&&Math.abs(n-w0)<=Math.max(2.5,w0*.3)?B.map(s=>({w:n,r:s.r})):inaczej.size?O.map(s=>({...s,...inaczej.get(s)})):dwa;
  return{sets:O,dop:[...D],alt,kg,nic:!S.length&&!zm.length}}
