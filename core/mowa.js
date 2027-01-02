/* Zdanie tak, jak się mówi, a nie pisze: wtrącenia, zająknięcia i doprecyzowanie. Działa przed i po zwykłym rozumieniu zdania (core/zdanie.js).
   mowa(tekst): bez „jakby”, „po kolei” i słowa powtórzonego od razu („chleb chleb z twarogiem”, „jogurt no jogurt”, „pizza pół pizzy z salami”).
   powtorki(lista, tekst): „kurczak z ryżem, 200 g ryżu” to jeden ryż, ten z ilością. „I jeszcze ryż” zostaje drugą porcją. */
import {nz} from './util.js?v=1.68.0';
import {stem} from './zdanie.js?v=1.68.0';
import {WZ} from './wzor.js?v=1.68.0';
const WTRET=WZ(/(^|[\s,])(?:żeby nie było(?: za (?:dużo|mało))?|po kolei|jakby|powiedzmy|że tak powiem|no wiesz|y{2,}|e{2,}|yhm|hmm+)(?=$|[\s,.:])/giu),
  SERY=WZ(/(^|[\s,])ser(?:em|a|u)? (moz+arel+[a-zà-ỹ]*|goud[a-zà-ỹ]*|cheddar[a-zà-ỹ]*|fet[aęąy]|parmezan[a-zà-ỹ]*|camembert[a-zà-ỹ]*|brie|ricott[a-zà-ỹ]*|halloumi|gorgonzol[a-zà-ỹ]*|mascarpone)(?=$|[\s,.])/giu),
  LICZ=/^(\d+([.,]\d+)?|pol|poltor[ae]j?|jed(en|na|no)|dwa|dwie|trzy|cztery|piec|szesc|cwierc|mal[aey]|duz[aey])$/,PAUZA=/^(no|to|znaczy|wlasciwie|taki|taka|takie|tzn)$/;
// „sałatka i kromka chleba chleba nie tknąłem”: drugi chleb to nie zająknięcie, tylko początek zdania o resztkach (core/czastka.js)
const O_RESZTCE=/^ (?:juz |tylko |prawie |mi |niestety |jednak |cal[aey] |i [a-z]+ (?=zosta))*(?:nietkn|nierusz|niezj|niewyp|zjedz|wypit|nie (?:tkn|rusz|doj|zj|jad|dop|wyp|dok|sko|wcis|zmog|dal)|polow|pol |trochę|troche|cwier|zosta|odda|wyrzuc|zjad)/;
/* „cola oj nie woda”, „cola nie czekaj woda”, „cola nie nie woda”, „cola pomyliłem się woda”: ktoś się poprawia, więc dalej idzie „cola, nie, woda”, które zdanie.js już zna.
   „Oj nie jadłem śniadania”, „ryż źle ugotowany” i „kawa, a nie herbata” to co innego. */
const CZEKAJ='(?:nie|dobra|(?:po)?czekaj(?:cie)?|moment(?:cik)?|sekund[aęe]|sekundkę|chwil[aęe]|chwileczkę|zaraz|stop)',
  CZYN='(?:(?:z?jad|wypi[lłj]|by[lł]|mia[lł]|pami|chc|licz|wpis|dodaj|dodaw|zapis|zapom|wszystk)[a-zà-ỹ]*|(?!biał|kawał)[a-zà-ỹ]{2,}[aieyą]ł(?:[ea]m|[aoyi])?|z?jem|pi[lł](?:[ea]m)?|pij[ęe]|mam|wiem|trzeba|by[cć]|ma|za|tylko|tak|ca[lł](?:y|e|a|ą|ego|ej)|du[zż]o|bo|ale|a|i|lecz|no)(?![a-zà-ỹ])',
  WAHA=WZ(`([a-zà-ỹ\\d%])[\\s,.]+(?:(?:(?:oj+|ojej|o|no|kurde|kurcz[eę]|kurna|cholera|hm+|albo)[\\s,]+)+nie(?:[\\s,]+${CZEKAJ})*|nie(?:[\\s,]+${CZEKAJ})+|źle(?![\\s,]+(?:się|(?!banan|śmietan)[a-zà-ỹ]+(?:on|an|ęt|ąt)[yaei])(?![a-zà-ỹ]))|pomyli[lł][ea]m się)(?:[\\s,]+(?:to[\\s,]+)?(?:jednak|znaczy))?[\\s,]+(?!${CZYN})(?=[a-zà-ỹ\\d])`,'giu'),
  /* „…pomyliłem się, nie ziemniaki, tylko ryż”, „oj nie z frytkami, tylko z sałatką”: „nie” należy już do następnego słowa */
  popr=(c,a,o,s)=>{const d=s.slice(o+c.length);return a+(/^nie\s/i.test(d)?', ':/^(?:[^\s,.]+[\s,]+){1,4}tylko\s/i.test(d)?', nie ':', nie, ')};
/* słowo powiedziane drugi raz od razu: zostaje to drugie, bo za nim stoi reszta albo ilość */
function bezZajaknien(t){const S=[...t.matchAll(/[A-Za-zÀ-ÖØ-ỹ\d]+/gu)].map(m=>({o:m[0],r:nz(m[0]),a:m.index,b:m.index+m[0].length})),wy=[];
  const obok=(i,j)=>/^\s+$/.test(t.slice(S[i].b,S[j].a));
  for(let i=0;i<S.length;i++){const x=S[i];if(!/^[a-z]{4,}$/.test(x.r)||LICZ.test(x.r)||PAUZA.test(x.r))continue;let j=i+1;while(S[j]&&PAUZA.test(S[j].r)&&obok(j-1,j))j++;
    if(S[j]&&obok(j-1,j)&&S[j].r===x.r){if(i&&O_RESZTCE.test(nz(t.slice(S[j].b))))wy.push([x.b,S[j].a,', ']);else wy.push([x.a,S[j].a]);continue}
    if(j===i+1&&S[j+1]&&LICZ.test(S[j].r)&&obok(i,j)&&obok(j,j+1)&&stem(S[j+1].r)===stem(x.r)&&!LICZ.test(S[i-1]?.r||''))wy.push([x.a,S[j].a])} // „pizza pół pizzy z salami”
  for(const[a,b,w='']of wy.reverse())t=t.slice(0,a)+w+t.slice(b);return t}
const NIE_NA=WZ(/([a-zà-ỹ\d]),? (?:ale |tylko |a )?nie (?:na|z|ze) ([a-zà-ỹ]+),? (?:tylko|lecz|a|ale) ((?:na|z|ze) [a-zà-ỹ]+)/giu), // „owsianka, ale nie na mleku, tylko na wodzie”
  NA_ROSL=WZ(/(^|\s)na (owsian|sojow|migdałow|kokosow|ryżow)ym(?=$|[\s,.])/giu); // „latte na owsianym”
// „sałatka a la grecka”, „sałatka w stylu greckim” to sałatka grecka
const ALA=WZ(/(sałatk[a-zà-ỹ]*) (?:a la|à la|á la|ala) (?!mnie|dom)(?=[a-zà-ỹ]{3})/giu),GRECK=WZ(/(sałatk[a-zà-ỹ]*) (?:w stylu )?greck(?:im|iej)(?![a-zà-ỹ])/giu),
  POL=WZ(/((?:^|\s)(?:tost|kanapk|bułk|pizz|chleb|naleśnik)[a-zà-ỹ]*),? pół na pół(?=\s*(?:\(|z |ze |:))/giu),
  PIZZA=WZ(/(pizz[a-zà-ỹ]*)\s*:\s*((?:ser|mozz|pieczark|szynk|salami|papryk|cebul|oliwk|pomidor|kukurydz|rukol|sos|boczek|ananas|pepperoni|tuńczyk|kiełbas)[^.;:\n()]*)/giu); // „pizza: salami, papryka” to pizza z dodatkami, a nie same dodatki
/* Słowo z opisu to nie osobna rzecz: „mus malinowo-truskawkowy” nie ma w sobie pomidora malinowego, „jogurt jako sos” sosu czosnkowego, a „pełny żołądek” żołądków drobiowych. */
const OPISOWE=[[WZ(/(^|[^a-zà-ỹ])((?!pszenn|wieprz|wołow)[a-zà-ỹ]{3,}(?:ow|n|sk|ck))o ?- ?[a-zà-ỹ]{2,}?(?:ow|n|sk|ck|t)(y|a|e|i|ie|ego|iego|ej|iej|ym|im|ą|ych|ich|ymi|imi)(?![a-zà-ỹ])/giu),'$1$2$3'],
  // to samo bez kreski, ale tylko smaki: „mleczko kokosowo pistacjowe”
  [WZ(/(^|[^a-zà-ỹ])(?:malin|truskaw|kokos|pistacj|wani|czekolad|jagod|wiśni|banan|orzech|karmel|cytryn|pomarańcz|brzoskwini|śmietan|jabłk|mięt|kaw|migdał|miod|żuraw|porzeczk|mang|ananas)[a-zà-ỹ]*owo (?=(?!schabow)[a-zà-ỹ]{3,}ow(?:y|a|e|ego|ej|ym|ą|ych|ymi)(?![a-zà-ỹ]))/giu),'$1'],
  // „sok z: szpinaku i kiwi”, „koktajl - banan, mleko”: wyliczenie tego, co jest w środku
  [WZ(/([a-zà-ỹ]{3,} ze?) ?: ?(?=[a-zà-ỹ\d])/giu),'$1 '],[WZ(/((?:^|[\n,;:.] *)(?:[a-zà-ỹ]+ )?(?:koktajl|szejk|shake|smoothie|sok)) ?[–-] ?(?=[a-zà-ỹ][^\n;.]*(?:,| i ))/giu),'$1: '],
  [WZ(/ jako (?:sos|dressing|polew[aę]|dodatek|deser|przekąsk[aęi]|baz[aę])(?=$|[\s,.;)])/giu),''],[WZ(/(pomidor[a-zà-ỹ]*),? (?:typu )?cherry(?![a-zà-ỹ])/giu),'$1'],[WZ(/(^|[\s,])cherry(?=$|[\s,.;)])(?! (?:cok|col|peps|van|bran|cider))/giu),(c,a,i,s)=>/(?:cola|coke|pepsi|pepper|zero|sok|baton|lody)$/i.test(s.slice(0,i))?c:a+'pomidorki koktajlowe'],
  [WZ(/(kost(?:k[a-zà-ỹ]{1,3}|ek)) (?:bulionow|warzywn|grzybow|drobiow|mięsn)([a-zà-ỹ]+)/giu),'$1 rosołow$2'],[WZ(/żołąd(?:ek|ka|ku|kowi|kiem)(?![a-zà-ỹ]| (?:z |drob|kur|indy|gęs))/giu),'brzuch'],[WZ(/zielon(?:y|ego|ym) (szejk|shake)/giu),'koktajl'],
  [WZ(/karcz(?:ek|ku|kiem|ki|ka)(?![a-zà-ỹ])/giu),c=>'karkówk'+(/kiem$/i.test(c)?'ą':/ki$/i.test(c)?'i':'a')]];
/* „Zupa pomidorowa. Do zupy makaron”, „kawa, do kawy ciastko”: to dalej ta sama zupa i ta sama kawa, jeśli już padła. „Do kawy ciastko” bez kawy wcześniej zostaje. */
const TASAMA=[['zup(?:y|ki)|rosołu|barszczu|żurku|kremu','zupie|zupce|rosole|barszczu','zup|ros[oó]ł|barszcz|żur|krem z|krupnik|kapuśniak|chłodnik|ramen|pomidorow[aą]|ogórkow[aą]'],['sałat(?:ki|eczki)','sałatce','sałatk'],['kawy|kawki','(?!)','kaw|latte|cappuc|espresso'],['herbat(?:y|ki)','(?!)','herbat'],['owsianki','owsiance','owsian'],['jajecznicy','jajecznicy','jajecznic'],
  ['kotleta|kotletów|kotlecika|schabowego|mielonego','kotlecie','kotlet|schabow|mielon'],['pierogów|pierożków','pierogach','piero'],['placków|placuszków','plackach','plac(?:k|usz)'],['naleśników|naleśnika','naleśnikach','naleśnik'],['ryby|rybki','rybie','ryb|łoso|dorsz|pstrąg|makrel|tuńczyk|śled|mintaj'],['mięsa|mięska','mięsie','mięs|kotlet|kurcza|indyk|schab|karków|wołow|wieprz|gulasz|stek|pieczeń'],
  ['makaronu','makaronie','makaron|spaghetti|penne'],['kanapki|kanapek|kanapeczek','kanapce|kanapkach','kanap'],['jogurtu','jogurcie','jogurt|skyr'],['kaszy','kaszy','kasz'],['ryżu','ryżu','ryż'],['pizzy','pizzy','pizz'],['kurczaka','kurczaku','kurcza'],['koktajlu|szejka','koktajlu|szejku','koktajl|szejk|smoothie']]
  .map(([d,w,byl])=>[WZ(`(^|[.,;!?\\n(] *|\\s(?:i|a|oraz|dodał[ea]m|dodaję|wrzucił[ea]m|dorzucił[ea]m) )(?:a |i )?(?:(do) (?:tej |tego |tych )?(?:${d})|(w) (?:tej |tym |tych )?(?:${w}))(?=\\s+(?!i |oraz ${/kaw|herb/.test(d)?'|mle|śmiet|cuk|kropl|odrobin|łyż':''})[a-zà-ỹ\\d])`,'giu'),WZ(`(?:^|[^a-zà-ỹ])(?:${byl})`,'iu')]);
const DO_KAWY=WZ(/([a-zà-ỹ)]) do (?:(kaw)y|(herbat)y)(?=\s*(?:[,.;!?\n)]|$| i | oraz ))/giu); // „kawa, a potem sernik do kawy”
const tasama=t=>{for(const[w,byl]of TASAMA)t=t.replace(w,(c,a,d,ww,i,s)=>byl.test(s.slice(0,i))?a+(ww?'w niej':'').trim():c);return t.replace(DO_KAWY,(c,a,k,h,i,s)=>WZ(`(?:^|[^a-zà-ỹ])${k||h}`,'iu').test(s.slice(0,i))?a:c).replace(/ {2,}/g,' ')};
const opisowe=t=>{for(const[w,na]of OPISOWE)t=t.replace(w,na);return tasama(t)};
export const mowa=t=>bezZajaknien(opisowe(t).replace(WTRET,'$1').replace(/ na bazie (?=[a-zà-ỹ])/giu,' z ').replace(WZ(/((?:zup[a-zà-ỹ]{1,2}|krem[a-zà-ỹ]*|sok[a-zà-ỹ]*|koktajl[a-zà-ỹ]*) ze?) (?:śwież|młod|pieczon|duszon|gotowan|ugotowan|własn|mrożon|dojrzał)(?:ych|ego|ej) (?=[a-zà-ỹ]{3})/giu),'$1 ').replace(ALA,'$1 ').replace(GRECK,'$1 grecka').replace(POL,'$1').replace(PIZZA,'$1 ($2)').replace(WAHA,popr).replace(NIE_NA,(c,a,x,b,i,s)=>s.slice(0,i+1).toLowerCase().includes(x.toLowerCase())?c:a+' '+b).replace(NA_ROSL,'$1na mleku $2ym').replace(SERY,'$1$2').replace(WZ(/(chrupki(?:e|ego|m|emu)) (pieczyw(?:o|a|em))(?![a-zà-ỹ])/giu),'$2 $1').replace(WZ(/(zup[a-zà-ỹ]{1,2}) warzywn/giu),'$1 jarzynow').replace(/pieczyw(o|a|em) wasa/giu,(c,k)=>'pieczyw'+k+' chrupki'+({o:'e',a:'ego',em:'m'})[k.toLowerCase()]).replace(/ na (toście|grzance)(?=$|[\s,.])/giu,' i jeden tost').replace(/ na (tostach|grzankach)(?=$|[\s,.])/giu,' i dwa tosty')).replace(/\s{2,}/g,' ').replace(/^[\s,]+/,'');
const ILE=/(^|\s)(\d|pol|poltor|jed(en|na|no)|dwa|dwie|trzy|cztery|piec|szesc|cwierc)/;
/* „Latte na mleku owsianym” to jedna kawa, w której mleko krowie zastępuje napój roślinny. Udział mleka jest typowy, więc to szacunek. */
const Z_MLEKIEM=[[/^kawa latte/,.75],[/^(cappuccino|flat white)/,.65],[/^kawa z mlekiem/,.2],[/^owsianka na mleku/,.75],[/^kakao/,.9]],MLEKO={kcal:50,p:3.4,f:2,c:4.8};
function naMleku(w,T){const wy=new Set,o=w.map((x,i)=>{const y=w[i+1],u=y&&!x.brak&&!y.brak&&x.name&&y.name&&(Z_MLEKIEM.find(m=>m[0].test(nz(x.name)))||[])[1];
    if(!u||!/^(napoj (owsian|sojow|migdal|kokos|ryzow)|mleko(?! kokos))/.test(nz(y.name))||!/^((?!,| i | oraz | plus | do tego ).)*(na (mleku|napoju)|z mlekiem)( |$)/.test(T.slice(Math.max(0,T.indexOf(nz(x.txt||''))))))return x;
    wy.add(y);const q=k=>Math.max(0,x[k]+u*(y[k]-MLEKO[k]));return/^mleko/.test(nz(y.name))?x:{...x,name:`${x.name.replace(/ na mleku(?= |$)/,'')} (${y.name[0].toLowerCase()+y.name.slice(1)})`,kcal:q('kcal'),p:q('p'),f:q('f'),c:q('c'),alt:null}});
  const r=o.filter(x=>!wy.has(x));r.siec=w.siec;r.zest=w.zest;return wy.size?r:w}
export function powtorki(w,tekst){const T=nz(tekst);w=naMleku(w,T);let od=0;const P=w.map(x=>{const t=nz(x.txt||''),i=t?T.indexOf(t,od):-1;if(i>=0)od=i+t.length;return{i,k:od,ile:ILE.test(t)}}); // gdzie w zdaniu stoi każda rzecz
  const o=w.filter((x,a)=>{if(x.brak||P[a].i<0||P[a].ile||!x.name)return 1;
    const b=w.findIndex((y,j)=>j>a&&y.name===x.name&&!y.brak&&P[j].i>=0&&P[j].ile&&y.g>0);return b<0||!(b===a+1&&x.ob==='z'?/^[^a-z]*(no |to |czyli |z tego |tak |jakies |moze |okolo |ze )*$/:/^[^a-z]*,\s*(no |to |czyli |z tego |tak |jakies |moze |okolo |ze )*$/).test(T.slice(P[b-1].k,P[b].i))||/jeszcze|potem|pozniej|dokladk|drug/.test(T.slice(P[a].k,P[b].k))});o.siec=w.siec;o.zest=w.zest;return o} // lista z zdanie() niesie też sieć i zestaw
