/* Plan z tekstu (dyktowany, wpisany albo wklejony z notatek) -> dni z ćwiczeniami, seriami i powtórzeniami. Lokalnie, bez DOM i bez sieci.
   planZ(tekst) = {dni:[{name,wd,ex:[{name,raw,own,sure,alt,s,r,czas}]}],pom:[pominięte wiersze]}.
   Kolejność: czyszczenie i podział na wiersze, liczby i wzory serii, potem jeden przebieg po słowach: nazwa zbiera słowa, a wzór trafia do nazwy
   przed nim („ława 4x6”) albo po nim („cztery serie podciągania”). Czego nie ma w bibliotece, zostaje pod własną nazwą (own), a zgadnięte ma sure:false. */
import {nz} from './util.js?v=1.52.0';
import {CW} from './cwiczenia.js?v=1.52.0';

/* ---------- nazwa ćwiczenia ---------- */
const HAN=/hantl|hantel|hanlt|sztangiel|\bdb\b|dumbbel/,SZT=/sztang(?!iel)|gryf|barbell|laman|\bez\b/,WYC=/wyciag|\blin(k|a|e|y|ie)|\bbram|cable|kabl|sznur/,MAS=/maszyn|machine|atlas|smith|hammer strength/,SKO=/skos|incline|dodatni/;
const N={lawa:'Wyciskanie sztangi na ławce',lawaH:'Wyciskanie hantli na ławce',skos:'Wyciskanie sztangi na skosie',skosH:'Wyciskanie hantli na skosie',dipy:'Pompki na poręczach',brama:'Rozpiętki na bramie',motyl:'Rozpiętki na maszynie',ohp:'Wyciskanie żołnierskie (OHP)',ohpH:'Wyciskanie hantli siedząc',arnold:'Wyciskanie Arnolda',land:'Landmine press',wzn:'Wznosy bokiem',wznW:'Wznosy bokiem na wyciągu',face:'Face pull',tyl:'Odwrotne rozpiętki na wyciągu',
  pod:'Podciąganie na drążku',podN:'Podciąganie chwytem neutralnym',sc:'Ściąganie drążka wyciągu',scW:'Ściąganie drążka wąsko',nar:'Narciarz na wyciągu',wio:'Wiosłowanie sztangą',wioH:'Wiosłowanie hantlem',wioT:'Wiosłowanie T-sztangą',wioW:'Wiosłowanie na wyciągu dolnym',wioM:'Wiosłowanie na maszynie',
  siad:'Przysiad ze sztangą',suw:'Wypychanie na suwnicy',bul:'Przysiad bułgarski',pros:'Prostowanie nóg siedząc',rdl:'Martwy ciąg rumuński',mc:'Martwy ciąg',hip:'Hip thrust',ugi:'Uginanie nóg leżąc',bi:'Uginanie ramion ze sztangą',biH:'Uginanie ramion z hantlami',mlot:'Uginanie młotkowe',biS:'Uginanie hantli na skosie',mod:'Uginanie na modlitewniku',
  tr:'Prostowanie ramion na wyciągu',trL:'Prostowanie ramion z linkami',trG:'Prostowanie ramion nad głową',fr:'Wyciskanie francuskie',all:'Allahy',nogZ:'Unoszenie nóg w zwisie',plank:'Plank',lyd:'Wspięcia na palce'};
/* Rzadsze ćwiczenia i ich skróty: tylko dla słów, których ktore() nie zna z głównej listy, więc dawne zdania trafiają tam, gdzie zawsze. Pierwszy pasujący wiersz wygrywa. */
const RZAD=[[/(front|przedni\w*).{0,6}(squat|przysiad|siad)|(squat|przysiad|siad)\w* (front|przedni)/,'Przysiad ze sztangą z przodu'],[/goblet/,'Przysiad goblet'],[/\bhac?k\b.{0,3}(przysiad|squat|siad|maszyn)|(przysiad|siad)\w* hac?k|^hac?k$/,'Hack przysiad na maszynie'],[/^(squat|przysiad|siad)\w* (na )?(maszyn\w* )?smi\w*$/,'Przysiad na maszynie Smitha'],
  [/(martw\w*|deadlift|\bmc\b).{0,8}sumo|sumo.{0,3}deadlift/,'Martwy ciąg sumo'],[/(martw\w*|deadlift).{0,8}(trap|hex)|(trap|hex).?bar/,'Martwy ciąg z trap barem'],[/rack ?pull/,'Rack pull'],[/^(good ?morning|dzien dobry)s?$/,'Dzień dobry ze sztangą'],
  [/wykrok\w* chodz|walking lunge/,'Wykroki chodzone z hantlami'],[/(zakrok|reverse lunge)\w*( z hantl\w*)?$/,'Zakroki z hantlami'],[/step.?up|wchodzeni\w* na (skrzyn|lawk)|wejsci\w* na lawk/,'Wejścia na skrzynię z hantlami'],
  [/^(pompk\w*|pompek|push.?up\w*)$/,'Pompki'],[/pompk\w* (tylem|w podporze tylem)/,'Pompki tyłem'],[/austral|invert\w* row|body.?row/,'Podciąganie australijskie'],
  [/(odwodz\w*|abduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(odwodziciel\w*|abduc\w*)$/,'Odwodzenie nóg na maszynie'],[/(przywodz\w*|adduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(przywodziciel\w*|adduc\w*)$/,'Przywodzenie nóg na maszynie'],[/(kickback|odrzut\w*|wykop\w*) .*(nog|posladk|noz)/,'Odrzut nogi w tył na wyciągu'],[/(glute bridge|^mostek|^mostki)/,'Mostek biodrowy'],[/kettl\w* swing|^swing\w*/,'Kettlebell swing'],
  [/^brzuszk\w*$|^(zwykl\w* )?(crunch\w*|spiec\w*( brzucha)?)$/,'Brzuszki'],[/(side plank|(plank|desk)\w* (bok|bocz)\w*)/,'Plank bokiem'],[/ab ?wheel|(kolk|kolec)\w* do brzuch|rollout/,'Kółko do brzucha'],[/russian|ruski\w* skret/,'Russian twist'],[/pallof/,'Pallof press'],[/dead ?bug|martw\w* robak/,'Dead bug'],
  [/push ?pres/,'Push press'],[/pull ?over|przenosz\w* hantl/,'Przenoszenie hantla za głowę'],[/spider/,'Spider curl'],[/bayes/,'Uginanie ramion na wyciągu tyłem'],[/diament\w* pomp/,'Pompki diamentowe'],[/(lawk\w*|law[aey]|wyciskani\w*) wask/,'Wyciskanie sztangi wąsko']];
const CALE=new Map(CW.map(n=>[slowa(n),n]));function slowa(n){return nz(n).replace(/[^a-z0-9-]+/g,' ').trim()}
/* {n: nazwa, sure: pewność, alt: inne możliwości}; null: nie ma jej w bibliotece */
export function ktore(t){const c=CALE.get(slowa(t));if(c)return{n:c,sure:true,alt:[]};const o=glowne(t);if(o)return o;const x=t.split(' ').length<8&&RZAD.find(q=>q[0].test(t));return x?{n:x[1],sure:true,alt:[]}:null}
function glowne(t){ // dawna lista 45
  const h=re=>re.test(t),y=(k,...alt)=>({n:N[k],sure:!alt.length,alt:alt.map(a=>N[a])});
  if(h(/face|fejs|fej?s ?pul|przyciag.*(twarz|uszu)/))return y('face');
  if(h(/plank|desk[aie]/)&&!h(/bok|bocz|side/))return y('plank');
  if(h(/all?a(h|ch)|cable crunch|(brzuch|spiec|sklon).*(wyciag|lin[ka])/))return y('all');
  if(h(/lydk|lydecz|wspiec|calf/)&&!h(/oslo/))return y('lyd');
  if(h(/(unosz|unies|wznos|podnosz|przyciag|podciag).{0,14}(nog|kolan)|toes.to.bar|leg raise|nog\w* w zwis/))return h(/lez|mat[aiy]|podlod|lezen/)?null:y('nogZ');
  if(h(/hip.?(th?r|frost|trast)|wypychan\w* bioder/))return y('hip');
  if(h(/\brdl|rumun|romanian|stiff|prost\w* nog|er de el/)&&!h(/prostow|wyprost/))return y('rdl');
  if(h(/martw|deadlift|\bmc\b|\bdl\b/))return h(/sumo|trap|hex|jednonoz/)?null:y('mc');
  if(h(/bulgar/))return y('bul');
  if(h(/wykrok|zakrok|lunge|step.?up|burpe|pistol|wyskok|good ?morn|dzien dobry/))return null;
  if(h(/suwnic|leg ?pres|(wycisk|wypych).{0,8} platform|wypychan\w* nog|wyciskan\w* nog/)&&!h(/hak|hack|ugin/))return y('suw');
  if(h(/przysiad|\bsiad|squat|\batg\b/))return h(/front|przedn|goblet|hac?k|bez (ciez|obc)|sumo|smith|overhead|zercher|hantl|kett?l|kulk|box|skrzyn|glebok|masa ciala|gum/)?null:y('siad');
  if(h(/(prostow|wyprost|extens).{0,16}(nog|kolan|ud)|leg ext|czworo?gl|czworec|czworki|^wyprosty$|wyprosty? siedz/)&&!h(/ramion|lokc/))return y('pros');
  if(h(/(ugin|zgin|ugiec|curl).{0,14}(nog|kolan)|leg curl|dwugl\w* (ud|nog)|dwojecz|dwojki|(ugin|zgin)\w* (lez|siedz)\w*$|zginacz/))return y('ugi');
  if(h(/dwuglow/))return h(/ramien|ramion/)?y('bi','biH'):y('ugi','bi');
  if(h(/odwodz\w* (ramion|ramien|rak|rek)/)&&WYC.test(t))return y('wznW','tyl');if(h(/przyciag\w* lin/))return y('wioW','sc');if(h(/bayes/))return null;
  if(h(/przywodz|odwodz|abduc|adduc|szrug|shrug|kaptur|muscle.?up|musl|podciagan\w* (sztang|hantl)|do brody|wzdluz|austral|kickback/))return null;
  if(h(/podciag|pull.?up|chin.?up|^drazek|pullap|negatyw|(nach|podch)wyt\w* (na|przy) drazk/))return h(/neutral|mlotkow/)?y('podN'):y('pod');
  if(h(/narciarz|straight.arm|sciag.{0,20}prost\w* (rek|rec|ram)/)||h(/pull.?over|przenosz/)&&!HAN.test(t)&&WYC.test(t))return y('nar');
  if(h(/pull.?over|przenosz/))return null;
  if(h(/arnold/))return y('arnold');if(h(/landmin|polsztang/))return y('land');
  if(h(/(odwr[oa]\w*|reverse).{0,14}(rozpiet|motyl|butterf|fly|pec)|rozpiet.{0,16}(tyl|opad)|tyl\w*.{0,8}(bark|nar|akton)|rear delt|(wznos|unosz).{0,24}(opad|tyl|pochyl)/))return HAN.test(t)||MAS.test(t)||h(/motyl|butterf|pec|opad|pochyl/)?null:WYC.test(t)?y('tyl'):y('tyl','face');
  if(h(/francu|francus|skull|czolow|french/))return y('fr');
  if(h(/dip[yosa]?\b|dipow|dipach|porecz|szwedzk/))return y('dipy');
  if(h(/pompk|pompek|push.?up/))return null;
  if(h(/wiosl|\brow(ing|y)?\b|pendlay|przyciag.{0,24}(brzuch|dol)|wyciag\w* doln|doln\w* wyciag|\b(t|te).?sztang|\bt.?bar|teownik/)){
    if(h(/odwrot|invert|na podlodze|renegat|gum|kolk[ai]|trx|body.?row/))return null;
    return h(/\b(t|te).?sztang|\bt.?bar|polsztang|teownik/)?y('wioT'):HAN.test(t)||h(/jednorac|jedna rek/)?y('wioH'):MAS.test(t)?y('wioM'):WYC.test(t)||h(/doln|cable/)?y('wioW'):SZT.test(t)||h(/pendlay|opad/)?y('wio'):h(/siedz/)?y('wioW','wioM'):y('wio','wioH','wioW')}
  if(h(/sciag|lat.?pul|pull.?down|puldown|gorn\w* wyciag|wyciag\w* gorn|przyciag.{0,20}(gorn|drazk)/)&&!h(/triceps|lopat/))return h(/wask|trojkat|neutral|v.?bar|close/)?y('scW'):y('sc');
  if(h(/rozpiet/)&&h(/law|skos|plask|lez/)&&!WYC.test(t)&&!MAS.test(t))return null;
  if(h(/rozpiet|\bfly|flies|\bflye|motyl|butter|pec.?(dec|fly)|krzyzow|cross.?over|\bbram/)&&!h(/triceps|bicep/))return h(/motyl|butter|pec/)||MAS.test(t)?y('motyl'):WYC.test(t)||h(/krzyzow|cross/)?y('brama'):HAN.test(t)?null:y('brama','motyl');
  if(h(/warkocz/)||h(/triceps|trice|\btric|prostow\w* (ramion|przedram|rak)/)&&h(/\blin(a|e|y|k)|sznur|rope/))return h(/glow|kark/)?y('trG'):y('trL');
  if(h(/overhead|nad glow|zza glow/)&&h(/tric|extens|prostow/))return y('trG');
  if(h(/\bohp|ohape|o ha pe|zolnier|military|over ?head|(wycisk|press).{0,24}(nad glow|bark|ramien|stoj|sprzed)|(nad glow).{0,12}wycisk|bark\w* (sztang|hantl|wycisk)|shoulder pres/)){
    if(h(/push ?pres|kettl|landm/)||MAS.test(t))return null;return HAN.test(t)?y('ohpH'):h(/shoulder/)?y('ohpH','ohp'):y('ohp')}
  if(h(/^lin(ki|ka|y|kami)$/))return y('trL','brama');
  if(h(/^prostow\w* na wyciag/))return y('tr');
  if(h(/triceps|trice|\btric\b|tricow|prostow\w* (ramion|przedram|lokc|rak)|pushdown|push.?down/)){
    if(h(/nad glow|zza glow|zza kark|overhead/))return y('trG');if(h(/wycisk|wask|pomp/)||MAS.test(t))return null;
    return WYC.test(t)||h(/push.?down|prostow/)&&!HAN.test(t)?y('tr'):HAN.test(t)?y('trG','fr'):y('tr','trL','fr')}
  if(h(/modlitew|preacher|scott/))return y('mod');
  if(h(/mlot(ek|k)|hammer/)&&!h(/strength|wycisk|press/))return y('mlot');
  if(h(/\bbic|bajceps|\bugin|ugiec|\bcurl/)){
    if(h(/nadgarst|przedramion nach/))return null;if(SKO.test(t))return y('biS');if(h(/sznur|neutraln|\blin/)&&WYC.test(t))return y('mlot');if(WYC.test(t)||MAS.test(t))return null;
    return HAN.test(t)||h(/supin|supli|siedz|naprzem/)?y('biH'):SZT.test(t)?y('bi'):y('bi','biH')}
  if(h(/wznos|wzni|unosz|unies|lateral|bokiem|boczn\w* bark|na boki/)){
    if(h(/przod|przed|front|tulow|bioder|tors/))return null;if(h(/bok|boczn|lateral|bark|hantl|ramion|^wzn\w+$/)||WYC.test(t))return MAS.test(t)?null:WYC.test(t)?y('wznW'):y('wzn');return null}
  if(h(/wycisk|(db|incline|dumbbell).*press|press.*(db|incline)|\blaw[aeyc]|\blawk|\blawec|bench|\bklat|\bskos|\bplask|\bskosn/)){
    if(h(/wask|podlo[dg]|floor|ujemn|decline|close|chest pres|hammer|kettl|brzusz|spiec/)||MAS.test(t)||WYC.test(t))return null;
    if(SKO.test(t))return HAN.test(t)?y('skosH'):SZT.test(t)?y('skos'):y('skos','skosH');
    if(HAN.test(t))return h(/siedz/)?y('ohpH'):h(/lawk|lawec|law[aey]|plask|lez|klat|bench/)?y('lawaH'):y('lawaH','skosH','ohpH');
    return h(/law|plask|bench|lez|klat.*(sztang|wycisk)|wycisk.*(klat|sztang)/)?y('lawa'):y('lawa','lawaH','skos')}
  // sama partia („nogi 4x12”): nazwa zostaje, obok propozycje
  const p=t.match(/^(nog|ud|plec|grzbiet|bark|ramion|brzuch|core|abs|posladk)\w*$/);if(p){const L={nog:['siad','suw','pros'],ud:['siad','suw','pros'],plec:['sc','wio','pod'],grzbiet:['sc','wio','pod'],bark:['ohp','wzn','face'],ramion:['bi','tr'],posladk:['hip','rdl','bul']}[p[1]]||['nogZ','all','plank'];return{n:null,sure:false,alt:L.map(a=>N[a])}}
  return null}

/* ---------- słownik do dzielenia mowy bez przecinków ----------
   GLOWA zaczyna ćwiczenie, CZESC to partia (sama jest nagłówkiem, z wzorem ćwiczeniem), SZUM nigdy nie jest nazwą. */
const GLOWA=/^(wycisk|law[aeyck]|bench|ohp|zolnier|military|arnold|landmin|dip[yóosa]?|dipow|pomp(k|ek)|rozpiet|brama|bram[eiy]|motyl|butterf|pec|fly|wznos|wzni|unosz|unies|face|fejs|facepull|odwrotn|podciag|drazek|sciag|lat$|latpull|narciarz|pullover|przenosz|wiosl|t.?sztang|row$|przysiad|siad|squat|suwnic|wypychan|bulgar|wykrok|zakrok|prostow|wyprost|martw|deadlift|mc$|rdl|hip$|hipth|ugin|ugiec|mlotk|modlitew|pushdown|warkocz|francu|skull|allach?|alach?|plank|desk[aięe]|deske|wspiec|szrug|shrug|goblet|hack?$|hak$|good|burpe|bridge|przywodz|odwodz|brzuszk|spiec|crunch|russian|martwy|cable|leg$|chest$|lateral|curl|triceps|biceps|bic$|tric$|lydk|lydecz|kettl|swing|superman|dead$|scyzor|rower(ek|y)?$|nozyc|pajac|muscle|farmer|spacer$|przyciagan|skos$|skosn|krzyzow|klata$|hantle$|maszyn[ak]|maszynk|kaptur|rwani|zarzut|podrzut|clean|snatch|wchodz|dwoje?[ck]|czwore?[ckz]|atg$|negatyw|good|barecz|klatecz|kopni|kickback|odwod|odrzut|rack$|kolko$|kolec|skret|wejsc|pallof|nordic|mostk|mostek|glute|press$|back$|front$|thrust)/;
const CZESC=/^(klatk[aieę]|klata|klaty|plec[yóo]\w*|plecow|bark\w*|naramienn\w*|bic(eps\w*)?|tric(eps\w*)?|nog[iaę]?|nogami|uda|udo|ud|posladk\w*|posladki|lydk[iaę]|brzuch\w*|core|abs|ramion\w*|ramiona|rece|rak|kaptur\w*|przedramion\w*|dwuglow\w*|czworoglow\w*|tyl|przod|tylny|akton|piersiow[aey]|bok|bokiem|gora|gorne?|dol|dolne?|grzbiet\w*|lapy|lapa)$/;
const UKLAD=/^(push|pull|legs?|pusz|pul|upper|lower|fbw|full|body|ppl|split|cale|calego|cialo|ciala|arms|chest|shoulders?)$/;
const DNI=[[/^(poniedzial\w*|pon|pn)$/,1],[/^(wtor\w*|wt)$/,2],[/^(srod[aeyęo]|sroda|sr)$/,3],[/^(czwart(ek|ku|ki)|czw)$/,4],[/^(piat(ek|ku|ki)|pt)$/,5],[/^(sobot\w*|sob|sb)$/,6],[/^(niedziel\w*|niedz|nd|ndz)$/,0]];
const LACZ=/^(i|oraz|plus|z|ze|na|w|we|do|od|po|a|the|dla)$/;
const SZUM=/^(potem|pozniej|nastepnie|dalej|kolejno|jeszcze|robie|robimy|zrobic|idzie|leci|lece|zaczynam|zaczynamy|najpierw|konczymy|koncze|koniec|koncu|koncowk\w*|ostatni\w*|pierwsz\w*|drug\w*|trzeci\w*|czwart[yae]|cwiczen\w*|dzis|dzisiaj|jutro|mam|moj|bedzie|tam|tez|takze|rowniez|lacznie|kazd\w+|miedzy|seriam\w*|przerw\w*|tempo|zapas\w*|robocz\w*|obydwa|oba|obie|rir|rpe|amrap|ciezar\w*|obciazen\w*|okolo|ok|ewentualnie|powiedzmy|wiec|no|to|sa|jest|czyli|albo|lub|blisko|minimum|wersj\w*|dniu|dnia|tygodni\w*|ciezko|lekko|spokojnie|wolno|technik\w*|nauczyc|moj|dokladan\w*|ze?by|bo|ale|jak|jakim|gdy|trzeba|mozna|piramid\w*|progres\w*|strone|stron|noge|reke|kazda)$/;
const POMIN=/^\W*(rozgrz|rozciag|stretch|mobili|cardio|kardio|rower|biezni|bieg|orbitrek|spacer|basen|schod|warm|skakank|wioslarz|interwal|aeroby)/;

/* ---------- liczby ---------- */
const LICZ={jeden:1,jedna:1,jedno:1,jednej:1,jednym:1,dwa:2,dwie:2,dwoch:2,trzy:3,trzech:3,cztery:4,czterech:4,piec:5,pieciu:5,szesc:6,szesciu:6,siedem:7,siedmiu:7,osiem:8,osmiu:8,dziewiec:9,dziewieciu:9,dziesiec:10,dziesieciu:10,jedenascie:11,dwanascie:12,dwunastu:12,trzynascie:13,czternascie:14,pietnascie:15,pietnastu:15,szesnascie:16,siedemnascie:17,osiemnascie:18,dwadziescia:20,dwudziestu:20,trzydziesci:30,trzydziestu:30,czterdziesci:40,czterdziestu:40,piecdziesiat:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,sto:100};
const SER=/^(seri[aeięi]|serii|serie|serye|ser|sety?|setow|sets?|seriach|razy)$/,OBW=/^(obwod\w*|rund\w*|kolk\w*|kolejk\w*|okrazen\w*)$/,POW=/^(powt\w*|reps?|ruch(y|ow)|p)$/,KG=/^(kg|kilo|kilogram\w*|kilosow|lbs?)$/,CZAS=/^(s|sek|sekund\w*|min|minut\w*|'|''|"|h|godz\w*|km|m|metr\w*)$/,MAX=/^(max|maks|maksa|maxa|maksie|maxie|maksymaln\w*|maximum|maksimum|amrap|upadku|upadek|oporu|wyczerpania|zalamania)$/;

function tok(line){
  const T=[],s=line,re=/\d+(?:[.,]\d+(?![\d,.]*\d{0,2},))?(?=\D|$)|\p{L}[\p{L}]*(?:-\p{L}+)*|''|\S/gu;let m;
  while(m=re.exec(s)){const o=m[0],r=nz(o);T.push({o,r,a:m.index,b:re.lastIndex,t:/^\d/.test(o)?'n':/^\p{L}/u.test(o)?'w':'z',v:/^\d/.test(o)?+o.replace(',','.'):undefined})}
  // słowne liczby, także złożone; „te sztangi” nie są liczbą, a „jedną ręką” to nazwa
  for(let i=0;i<T.length;i++){let v=LICZ[T[i].r];if(T[i].t!=='w'||v===undefined)continue;if(/^jedn/.test(T[i].r)&&!(T[i+1]&&SER.test(T[i+1].r)))continue;
    if(v>=20&&T[i+1]&&LICZ[T[i+1].r]<10&&T[i+1].t==='w'){v+=LICZ[T[i+1].r];T.splice(i+1,1)}T[i]={...T[i],t:'n',v,sl:1}}
  for(let i=0;i<T.length;i++)if(/^minut[aey]$/.test(T[i].r)&&T[i-1]?.t!=='n'&&/^(x|razy|po)$/.test(T[i-1]?.r||''))T[i]={...T[i],t:'cz',v:1,o:'min'};
  // zakres: 8-12, 8 do 12, „osiem dwanaście” po „po”
  const O=[];for(let i=0;i<T.length;i++){const x=T[i],y=T[i+1],z=T[i+2];
    if(x.t==='n'&&y&&z&&z.t==='n'&&(y.r==='-'||y.r==='do'||y.r==='~')&&z.v>x.v&&x.v>=1&&!(T[i+3]?.r==='-'&&T[i+4]?.t==='n')&&!(O.at(-1)?.r==='-'&&O.at(-2)?.t==='n')&&!(y.r==='-'&&y.a>x.b&&T[i+3]?.r==='x')){O.push({...x,hi:z.v,b:z.b});i+=2;continue}
    if(x.t==='n'&&x.sl&&y?.t==='n'&&y.sl&&y.v>x.v&&y.v<=30&&O.at(-1)?.r==='po'){O.push({...x,hi:y.v,b:y.b});i++;continue}
    O.push(x)}
  // jednostki
  const R=[];for(let i=0;i<O.length;i++){const x=O[i],y=O[i+1];
    if(x.t==='n'&&y){let k=i+1;if(y.r==='.'&&y.a===x.b&&POW.test(O[i+2]?.r))k++;const u=O[k]?.r;
      if(KG.test(u)){R.push({...x,t:'kg'});i=k;continue}
      if(u==='%'){i=k;continue}
      if(CZAS.test(u)&&!(u==='s'&&(/^(x|po)$/.test(O[k+1]?.r==='.'?O[k+2]?.r:O[k+1]?.r)||x.v<=10&&O[k+1]?.t==='n'))&&!(u==='m'&&x.v<5)){R.push({...x,t:'cz',o:u});i=k;continue}
      if(u==='s'){R.push({...x},{...O[k],r:'serie'});i=k;continue}}
    if(x.r==='@'&&y?.t==='n'){i++;continue}
    if(x.r==='tempo'&&O[i+1]?.t==='n'&&O[i+1].v<100&&!/^[-:/]$/.test(O[i+2]?.r||''))continue;
    if(/^(rir|rpe|tempo)$/.test(x.r)){while(O[i+1]&&(O[i+1].t==='n'||/^[-:/.x]$/.test(O[i+1].r)))i++;continue}
    if(x.r==='+'&&y?.t==='n'&&y.a===x.b){R.push({...y,t:'kg'});i++;if(KG.test(O[i+1]?.r))i++;continue}
    R.push(x)}
  // przerwa z liczbą nie jest wzorem
  for(let i=0;i<R.length;i++)if(/^przerw/.test(R[i].r)){if(R[i-1]&&(R[i-1].t==='cz'||R[i-1].t==='n'&&R[i-1].v>=30)){R.splice(i-1,1);i--}while(R[i+1]&&(R[i+1].t==='cz'||R[i+1].r===':'||R[i+1].r==='-'||R[i+1].t==='n'&&(!R[i+2]||!/^(x|po|seri)/.test(R[i+2].r))))R.splice(i+1,1)}
  return R}

const rp=x=>x.hi?x.v+'-'+x.hi:String(x.v),cz=x=>rp(x)+(/^m(in|$)/.test(nz(x.o))&&!/^m$/.test(x.o)?' min':/^(m|metr|km)/.test(nz(x.o))?' m':' s'),calk=x=>x&&x.t==='n'&&Number.isInteger(x.v);
/* wzór zaczynający się w T[i]: {j: koniec, s, r, czas} albo null */
function wzor(T,i){
  const x=T[i],y=T[i+1];if(!x)return null;
  const at=k=>T[k],koniec=(j,o)=>{if(POW.test(at(j)?.r)){j++;if(at(j)?.r==='.')j++}if(at(j)?.r==='/'&&/^(noge?|noga|strone|strona|reke|reka)$/.test(at(j+1)?.r))j+=2;return{j,...o}};
  if(x.t==='w'&&MAX.test(x.r))return{j:i+1,r:'max'};
  if(x.t==='w'&&/^(do|po|na)$/.test(x.r)&&y&&MAX.test(y.r))return{j:i+2,r:'max'};
  if(x.t==='w'&&(x.r==='po'||x.r==='na'&&y&&y.v<=30&&(!at(i+2)||/^[,;.+]$/.test(at(i+2).r)))&&calk(y)){return koniec(i+2,{r:rp(y)})}
  if(x.t==='w'&&x.r==='po'&&y?.t==='cz')return{j:i+2,czas:cz(y)};
  if(x.t==='w'&&x.r==='od'&&calk(y)&&at(i+2)?.r==='do'&&calk(at(i+3)))return koniec(i+4,{r:y.v+'-'+at(i+3).v});
  if(x.t==='w'&&x.r==='od'&&y?.hi)return koniec(i+2,{r:rp(y)});
  if(x.t==='w'&&(SER.test(x.r)&&x.r!=='razy')&&y&&(y.r===':'||y.r==='-'||y.r==='x')&&calk(at(i+2)))return{j:i+3,s:at(i+2).v};
  if(x.t==='w'&&POW.test(x.r)&&x.r!=='p'&&y&&(y.r===':'||y.r==='-')&&calk(at(i+2)))return{j:i+3,r:rp(at(i+2))};
  if(x.t==='kg'&&y?.r==='x'&&calk(at(i+2))){ // 60 kg x 8 (x 3)
    if(at(i+3)?.r==='x'&&calk(at(i+4)))return koniec(i+5,at(i+4).v<=6||at(i+2).v>at(i+4).v?{r:rp(at(i+2)),s:at(i+4).v}:{s:at(i+2).v,r:rp(at(i+4))});
    return koniec(i+3,{r:rp(at(i+2)),jedna:1})}
  if(x.t==='n'&&x.v>=15&&!calk(x)&&y?.t==='n'){let k=i+1,c=1;while(at(k)?.t==='n'&&at(k+1)?.r!=='x'){k++;c++}if(c>=2&&at(k)?.t==='n'&&at(k+1)?.r==='x'&&calk(at(k+2)))return koniec(k+3,{s:c+1,r:rp(at(k+2))})}
  if(!calk(x))return null;
  if(y?.r==='x'){
    const c=[x];let j=i+1;while(at(j)?.r==='x'&&at(j+1)&&(at(j+1).t==='n'||at(j+1).t==='kg'||at(j+1).t==='cz'||MAX.test(at(j+1).r))){c.push(at(j+1));j+=2}
    if(at(j)?.r==='x')j++;
    if(c.length===1)return x.hi?{j,gola:1,r:null}:{j,s:x.v};
    const b=c[1];
    if(b.t==='cz')return{j,s:x.v,czas:cz(b)};
    if(MAX.test(b.r))return koniec(j,{s:x.v,r:'max'});
    // 4x12,10,8,6 i 4x12/10/8/6
    const L=[b];let k=j;if(c.length===2)while(/^[,/;-]$/.test(at(k)?.r)&&at(k+1)&&(at(k+1).t==='n'||at(k+1).t==='kg')&&at(k+2)?.r!=='x'){L.push(at(k+1));k+=2}
    if(L.length>=3||L.length===2&&x.v===2){if(L.some(q=>q.t==='kg'))return{j:k,s:x.v};const V=L.flatMap(q=>[q.v,q.hi||q.v]);if(V.every(v=>v<=50))return koniec(k,{s:x.v,r:Math.min(...V)===Math.max(...V)?String(V[0]):Math.min(...V)+'-'+Math.max(...V)})}
    if(b.t==='kg')return{j,r:rp(x),jedna:1};
    if(c.length>=3){const d=c[2];if(d.t==='kg'||d.v>20)return koniec(j,{s:x.v,r:rp(b)});
      if(x.v>=20||!Number.isInteger(x.v))return koniec(j,d.v<=b.v||b.hi?{s:d.v,r:rp(b)}:{s:b.v,r:rp(d)}); // 100x6x4: ciężar, powtórzenia, serie
      return koniec(j,{s:x.v,r:rp(b)})}
    if(x.hi&&!b.hi)return koniec(j,{s:b.v,r:rp(x)}); // 8-12 x 3
    if(x.v>30)return koniec(j,{r:rp(b),jedna:1}); // 80x8: ciężar i powtórzenia
    return koniec(j,{s:x.v,r:rp(b),dwa:1})}
  if(y&&(SER.test(y.r)||OBW.test(y.r))){
    let j=i+2;const ob=OBW.test(y.r);if(at(j)?.r==='.')j++;let k=j;while(at(k)&&(/^[,/x:-]$/.test(at(k).r)||/^(po|od|w|zakresie|przedziale|zakres)$/.test(at(k).r)))k++;
    if(k>j&&calk(at(k))&&!/^(seri|x$)/.test(at(k+1)?.r||'')){if(at(k-1).r==='od'&&at(k+1)?.r==='do'&&calk(at(k+2)))return koniec(k+3,{s:x.v,r:at(k).v+'-'+at(k+2).v});
      const L=[at(k)];let q=k+1;while((/^[,/-]$/.test(at(q)?.r)&&calk(at(q+1)))&&!/^(x|seri)/.test(at(q+2)?.r||'')){L.push(at(q+1));q+=2}
      if(L.length>=3){const V=L.map(l=>l.v);return koniec(q,{s:x.v,r:Math.min(...V)+'-'+Math.max(...V)})}
      return koniec(k+1,{s:x.v,r:rp(at(k)),ob})}
    if(k>j&&at(k)?.t==='cz')return{j:k+1,s:x.v,czas:cz(at(k))};
    if(at(k)&&MAX.test(at(k).r)||/^(do|po)$/.test(at(k)?.r)&&MAX.test(at(k+1)?.r))return{j:MAX.test(at(k).r)?k+1:k+2,s:x.v,r:'max'};
    if(calk(at(j))&&(POW.test(at(j+1)?.r)||at(j).hi))return koniec(j+1,{s:x.v,r:rp(at(j))});
    if(y.r==='razy'&&at(j)?.t==='cz')return{j:j+1,s:x.v,czas:cz(at(j))};
    if(y.r==='razy'&&calk(at(j)))return koniec(j+1,{s:x.v,r:rp(at(j))});
    if(y.r==='razy')return{j,r:rp(x)};
    return{j,s:x.hi?x.hi:x.v,ob}}
  if((y?.r==='po'||y?.r==='na'&&x.v<=10)&&calk(at(i+2)))return koniec(i+3,{s:x.v,r:rp(at(i+2))});
  if(y?.r==='do'&&at(i+2)&&MAX.test(at(i+2).r)&&x.v<=10)return{j:i+3,s:x.v,r:'max'};
  if(y?.r==='po'&&at(i+2)?.t==='cz')return{j:i+3,s:x.v,czas:cz(at(i+2))};
  if(y?.r==='po'&&at(i+2)&&MAX.test(at(i+2).r))return{j:i+3,s:x.v,r:'max'};
  if(y&&POW.test(y.r)){let j=i+2;if(at(j)?.r==='.')j++;if(/^(w|x|razy|po)$/.test(at(j)?.r)&&calk(at(j+1)))return{j:SER.test(at(j+2)?.r)?j+3:j+2,r:rp(x),s:at(j+1).v};
    if(calk(at(j))&&SER.test(at(j+1)?.r))return{j:j+2,r:rp(x),s:at(j).v};return{j,r:rp(x)}}
  // 12 10 8 6, 12/10/8/6, 15-12-10
  const L=[x];let j=i+1;for(;;){const z=/^[,/;-]$/.test(at(j)?.r)?j+1:j;if(L.length>=2&&at(z)?.t==='n'&&at(z+1)?.r==='x'&&calk(at(z+2))&&at(z).v>=15&&L.every(q=>q.v>=15))return koniec(z+3,{s:L.length+1,r:rp(at(z+2))});if(at(z)?.t==='n'&&at(z).v>=15&&x.v>=15&&!/^(x|po|seri\w*)$/.test(at(z+1)?.r||'')){L.push(at(z));j=z+1;continue}if(!calk(at(z))||at(z).v>50||/^(x|po|seri\w*)$/.test(at(z+1)?.r||''))break;L.push(at(z));j=z+1}
  if(L.length>=3&&L.every(q=>q.v<=50)){const V=L.map(q=>q.v);return koniec(j,{s:L.length,r:Math.min(...V)===Math.max(...V)?String(V[0]):Math.min(...V)+'-'+Math.max(...V)})}
  if(L.length===2&&x.v<=6&&!x.hi)return koniec(j,{s:x.v,r:rp(L[1])});
  return koniec(i+1,{r:rp(x),gola:1})}

/* ---------- wiersze i dni ---------- */
const dzien=r=>{const d=DNI.find(x=>x[0].test(r));return d&&d[1]};
const MARK=/^(trening|dzien|day|workout|sesja|jednostka|plan)$/,NUMER=/^([a-h]|[1-7]|i{1,3}|iv|v|vi|pierwszy|drugi|trzeci|czwarty|piaty|szosty)$/;
function komorki(L){ // tabela z notatek albo z arkusza: kolumny zamienione na „nazwa 4x8-10”
  let kol=null,osta=-1;const zn=[';',','].find(z=>L.some(l=>l.split(z).length>=3&&l.split(z).some(x=>/^\s*(serie|serii|sets)\s*$/i.test(x)))),W=[];
  const NAG=/^(cwiczeni\w*|nazwa.*|exercise\w*|miesien)$/;
  for(const l of L){
    if(/^\s*#/.test(l)){kol=null;W.push(l.replace(/\s*\|.*$/,''));continue}
    const c=zn&&l.includes(zn)?l.split(zn):l.includes('|')?l.replace(/^\s*\||\|\s*$/g,'').split('|'):l.includes('\t')?l.split('\t'):null;
    if(!c||c.length<2){W.push(/^\W*(cwiczenie\s+)?(serie\W+)?(powt\w*)?\W*$/.test(nz(l))&&/serie|powt/.test(nz(l))?'':l);continue}
    const q=c.map(x=>x.trim());if(q.every(x=>/^:?-*:?$/.test(x)))continue;const n=q.map(nz);
    const si=n.findIndex(x=>/^(serie|serii|ilosc serii|liczba serii|sets?)$/.test(x)),pi=n.findIndex(x=>/^(powt\w*\.?|zakres.*|ilosc powt.*|liczba powt.*|reps?)$/.test(x)),oba=n.findIndex(x=>/^(seri\w*|sets?)\b.*(powt|zakres|reps?)/.test(x)),ni=n.findIndex(x=>NAG.test(x));
    if(ni>=0||si>=0&&pi>=0){kol={si,pi,oba,ni:ni<0?0:ni};osta=-1;const d=ni>0&&q[0]&&!/^(#|lp\.?|nr\.?|poz\.?|no\.?|\d+)$/.test(n[0])?q[0]:'';W.push('');if(d)W.push('# '+d);continue}
    if(kol&&q.length>kol.ni){let w=kol.oba>=0?q[kol.oba]:kol.si>=0&&kol.pi>=0&&q[kol.si]?q[kol.si]+(q[kol.pi]&&/\d|ma/.test(q[kol.pi])?' x '+q[kol.pi]:' serie'):null;
      if(w!=null){if(!q[kol.ni]&&osta>=0){W[osta]+=', '+w;continue}if(q[kol.ni]){W.push('- '+q[kol.ni]+' '+w);osta=W.length-1;continue}}}
    const a=/^\d+[a-d]?[.)]?$/.test(q[0])&&q.length>2?q.slice(1):q;
    if(a.length>=3&&/^\d{1,2}$/.test(a[1])&&/^\d{1,2}(\s*-\s*\d{1,2})?$/.test(a[2]))W.push(a[0]+' '+a[1]+' x '+a[2]);else W.push(a.filter(Boolean).join(' '))}
  return W}
function wiersze(tekst){
  let t=String(tekst??'').slice(0,12000).replace(/\r/g,'').replace(/[×✕✖хХ]/g,'x').replace(/[–—−‒]/g,'-').replace(/[\u00a0\u2009\u202f]/g,' ').replace(/(https?:\/\/|www\.)\S+/gi,' ').replace(/[„”“"]/g,' ').replace(/(\d) ?\* ?(?=\d)/g,'$1x').replace(/[*_`]+/g,(m,i,s)=>m.length>1||/\S/.test((s[i-1]||' ')+(s[i+1]||' '))?'':m).replace(/[\p{Extended_Pictographic}\ufe0f\u200d]/gu,' ').replace(/<[^>]{1,40}>/g,' ');
  t=t.replace(/(\d)\s*(serie|serii)\s*[x]\s*/gi,'$1 $2 x ');
  t=t.replace(/(\d)[ \t]*[x*][ \t]*(?!\p{L})/giu,'$1 x ').replace(/(\d)[ \t]*x[ \t]*(?=(max|maks|amrap|do )[a-z]*)/gi,'$1 x ').replace(/(^|\s)x(?=\d)/gim,'$1x ').replace(/(super|gigant)\s?-?(seri|set)[a-ząę]*(\s*(nr\s*)?([a-d]|\d)(?![\p{L}\d]))\s*[-:.]?\s*(?=\S)/giu,'superseria ').replace(/\b(m[oó]j|aktualny|obecny)\s+max\w*\s*[-:]?\s*\d+([.,]\d+)?\s*(kg)?/giu,' ');
  t=t.replace(/(?:\|\s*|\s)(\d{1,2})\s*\|\s*(\d{1,2})\s*\|\s*(\d{1,2})(?=\s*($|\n|\s\p{L}|\s\d+[.)]))/gu,(m,a,b,c)=>+a<=10&&+c>=+b?' '+a+' x '+(b===c?b:b+'-'+c)+' ':m);
  t=t.replace(/(\d\s*x|(\d|\p{L}+)\s+razy)\s+(w tygodniu|na tydzie[nń]|w tyg\.?)/giu,' ');
  const dl=t.split('\n').filter(l=>l.trim());
  // jeden długi wiersz: wypunktowanie w środku zamienione na nowe wiersze
  t=(dl.length?t.split('\n'):[]).map(l=>{if(l.length<90)return l;let k=0;
    const num=l.match(/(^|\s)\d{1,2}[.)]\s+(?=\S)/g)||[];if(num.length>=3&&/^\s*1[.)]\s/.test(l.slice(l.search(/\d{1,2}[.)]\s/))))l=l.replace(/(^|\s)(\d{1,2})[.)]\s+(?=\S)/g,(m,a,n)=>+n===k+1||+n===k||+n===1?(k=+n,'\n'+n+'. '):m);
    if((l.match(/\s[-•]\s+(?=\p{L})/gu)||[]).length>=3)l=l.replace(/\s[-•]\s+(?=\p{L})/gu,'\n- ');
    if(/(^|\s)A\s+\p{Lu}/u.test(l)&&/\d\s+B\s+\p{Lu}/u.test(l))l=l.replace(/(^|\s)(trening\s+)?([A-D])\s+(?=\p{Lu})/giu,(m,a,b,c)=>c===c.toUpperCase()?'\nTrening '+c+'\n':m);
    l=l.replace(/\s+(PUSH|PULL|LEGS|FBW|UPPER|LOWER|GÓRA|DÓŁ|NOGI|PLECY|KLATKA|BARKI|RAMIONA)\s*(?=\n)/g,'\n$1');
    return l.replace(/\s(?=(trening|dzie[nń])\s+([a-h]|\d)\b)/gi,'\n').replace(/\s(?=superseria\s+(\d|\p{Lu}))/gu,'\n')}).join('\n');
  return komorki(t.split('\n'))}

const ladna=s=>{const x=s.replace(/^[\s\-•·+:,;./)\]]+|[\s\-•·+:,;/([]+$/g,'').replace(/\s+/g,' ').trim();return x?x[0].toUpperCase()+x.slice(1):''};
export function planZ(tekst){
  const W=wiersze(tekst).map(o=>{const raw=o,h=/^\s*#+\s/.test(o),num=/^\s*(?:[-•·*>]\s*)?(?:\d{1,2}[.)](?!\d)|[A-Da-d]\d[.):]?\s)/.test(o);
    const txt=(h||DNI.some(d=>d[0].test(nz(o.trim().split(/[\s,:.(]/)[0])))&&!/\d\s*x\s*\d/.test(o)?o.replace(/\([^)]*\)/g,' '):o).replace(/^\s*#+\s*/,'').replace(/^\s*(?:[-•·*>▪◦]\s*)+(?:\[[ xX]?\]\s*)?/,'').replace(/^\s*(?:\d{1,2}[.)](?!\d)|[A-Da-d]\d(?:[.):]|\s))\s*/,'').trim();
    const T=tok(txt);let ws=false;for(let i=0;i<T.length;i++){const w=wzor(T,i);if(w&&!w.gola){ws=true;break}}
    return{raw,txt,T,h,num,ws,data:/^\s*(\d{4}-\d\d?-\d\d?|\d\d?[./]\d\d?([./]\d{2,4})?)\W*$/.test(o.replace(/^\s*#+/,''))}});
  const numer=W.filter(w=>w.num).length>=3,wiele=W.filter(w=>w.txt).length>3;
  const gl=W.filter(w=>w.T.some(x=>GLOWA.test(x.r))),wzorow=gl.length?gl.filter(w=>w.ws).length/gl.length:0;
  const dni=[],pom=[];let D=null,E=null,obw=null,poPlusie=false;
  const nowy=(name,wd,mocny)=>{if(name){const q=name.replace(/\s*\([^)]*\)?/g,'').replace(/[\s\-:]+$/,'');if(/\p{L}{2}/u.test(q))name=q}D={name:name||null,wd:wd??null,ex:[],mocny};dni.push(D);E=null;obw=null;return D};
  const zamknij=()=>{E=null};
  const dodaj=words=>{if(!D){const o=obw;nowy(null,null,0);obw=o}const e={w:words,s:undefined,r:undefined};if(obw)e.obw=obw;D.ex.push(e);return E=e};
  const mocne=W.some(w=>w.data)||W.some(w=>w.T.some((x,i)=>x.t==='w'&&(dzien(x.r)!==undefined&&x.r.length>2||MARK.test(x.r)&&T1(w.T[i+1]))));
  function T1(x){return!!x&&(NUMER.test(x.r)||x.t==='n'&&x.v<8)}

  /* nagłówek dnia na początku T od i: {j, name, wd, mocny} albo null */
  function naglowek(T,i,w){
    let j=i,wd,mocny=0,name=[],odz=0;const st=i;
    for(;j<T.length;j++){const x=T[j],r=x.r;
      if(x.t==='w'&&dzien(r)!==undefined&&(r.length>2||j===i&&/^[:.\-]$/.test(T[j+1]?.r))){if(wd!==undefined||odz)break;wd=dzien(r);mocny=1;if(T[j+1]?.r==='.')j++;continue}
      if(/^[:,\-]$/.test(r)&&wd!==undefined&&!name.length&&T[j+1]&&(UKLAD.test(T[j+1].r)||CZESC.test(T[j+1].r)||MARK.test(T[j+1].r)&&T1(T[j+2])))continue;
      if(MARK.test(r)&&(T1(T[j+1])||/^(dzien|day)$/.test(r)&&T[j+1]?.t==='n'&&!T[j+1].hi&&T[j+1].v<61&&T[j+2]?.r!=='x')){if(mocny&&!wd&&wd!==0&&name.length)break;name.push(x,T[j+1]);mocny=1;j++;continue}
      if(NUMER.test(r)&&r.length>3&&MARK.test(T[j+1]?.r)){mocny=1;j++;continue}
      if(MARK.test(r)){if(r!=='plan'&&r!=='dzien')name.push(x);odz=odz||1;continue}
      if(x.t==='w'&&w.ws&&mocny&&/^(biceps|triceps|bic|tric)$/.test(r)&&name.length&&!LACZ.test(name.at(-1).r)&&name.at(-1).t==='w'&&T[j+1]?.t==='w'&&!LACZ.test(T[j+1].r)&&!GLOWA.test(T[j+1].r))break;
      if(x.t==='w'&&(UKLAD.test(r)||CZESC.test(r))&&!/^(press|curl|ext|raise|fly|machine|pulldown)/.test(T[j+1]?.r||'')){ // „biceps 3x12” to ćwiczenie, „klatka i triceps” to dzień
        name.push(x);odz=1;continue}
      if(x.t==='w'&&(LACZ.test(r)||/^(mocn|ciezk|lekk|sil|hipertr|objet|domu|silown)/.test(r))&&(name.length||wd!==undefined)||/^[+&/,()•·\-]$/.test(r)&&(name.length||wd!==undefined)){name.push(x);continue}
      if((x.t==='n'&&x.v<8&&!x.hi||/^[ab]$/.test(r))&&name.length&&UKLAD.test(name.at(-1)?.r||'')|| (x.t==='n'&&x.v<8||/^[abcd]$/.test(r))&&/^(gora|dol|nogi|nog)$/.test(name.at(-1)?.r||'')&&!wzor(T,j)?.s){name.push(x);continue}
      break}
    while(name.length&&!(name.length>1&&(MARK.test(name.at(-2).r)||UKLAD.test(name.at(-2).r)||/^(gora|dol|nogi)$/.test(name.at(-2).r))&&name.at(-1).r.length===1&&/[A-Za-z\d]/.test(name.at(-1).o))&&(LACZ.test(name.at(-1).r)||/^[+&/,(\-]$/.test(name.at(-1).r)))name.pop();
    while(name.length&&/^[+&/,)\-]$/.test(name[0].r))name.shift();
    if(!mocny&&!odz)return null;
    return{j,wd,mocny,name:name.length?w.txt.slice(name[0].a,name.at(-1).b):null,cz:name.some(x=>CZESC.test(x.r)||UKLAD.test(x.r)),slow:name.length}}

  let notatki=false,jedyn=0;
  W.forEach((w,wi)=>{
    const T=w.T;if(!T.length)return;
    if(wiele&&/^(notatk\w*|uwag\w*|wskazowk\w*|zasad\w*|legenda|komentarz\w*|tips|notes?|objasnieni\w*|progresja)\b[^\d]{0,30}$/.test(nz(w.txt))){notatki=true;zamknij();return}
    if(/^(lacznie|razem|suma|w sumie|czas|przerwy|link|zrodlo|progresja|cel|tempo|ciezar|intensywnosc|uwaga|wskazowka|notatka|cues?|rir|rpe)\b\s*:/.test(nz(w.txt)))return;
    const nast=W.slice(wi+1).find(x=>x.T.length);
    if(w.data){nowy(null,null,1);return}
    if(/^\d$/.test(w.txt)&&+w.txt===(jedyn||0)+1&&(jedyn||W.some(x=>/^2$/.test(x.txt)))){jedyn=+w.txt;nowy('Dzień '+w.txt,null,1);return}
    if(/^[A-D][.:)]?$/.test(w.txt)){nowy('Trening '+w.txt[0],null,1);return}
    // zapis serii po kolei: „Seria 1: 80 kg x 8”
    if(/^(seria|set)\s*\d+\s*[:.\-)]/.test(nz(w.txt))&&E){const m=nz(w.txt).replace(/^(seria|set)\s*\d+/,'').match(/x\s*(\d+)|(\d+)\s*(powt|rep)/);if(m){const v=+(m[1]||m[2]);E.s=(E.sl?E.s:0)+1;E.sl=1;E.lo=Math.min(E.lo??v,v);E.hi=Math.max(E.hi??v,v);E.r=E.lo===E.hi?String(v):E.lo+'-'+E.hi}return}
    if(POMIN.test(nz(w.txt))&&!/\d\s*x\s*\d/.test(nz(w.txt))){const u=T.findIndex((x,i)=>i&&x.t==='w'&&GLOWA.test(x.r)&&wzor(T,i+1)?.s);if(u<0){pom.push(ladna(w.txt));if(wiele)zamknij();return}}
    if(notatki){const g=naglowek(T,0,w);if(g&&(g.mocny||w.h)||w.h)notatki=false;else return}
    let i=0;
    const ss=nz(w.txt).match(/^(super|gigant|tri)\s?-?(seri|set)\w*\s*\w?\d?/);
    if(ss){zamknij();obw=null;i=1;if(T.length<2){obw={};return}const q=wzor(T,i);obw={};if(q&&q.s&&!q.r){obw.s=q.s;i=q.j;if(OBW.test(T[i]?.r)||SER.test(T[i]?.r))i++}}
    // nagłówek
    const n0=ss?null:naglowek(T,i,w),ng=nast&&naglowek(nast.T,0,nast),n=n0&&!n0.mocny&&!w.h&&(w.num||/^(biceps|triceps)\W+(i\s+)?(biceps|triceps)\W*$/.test(nz(w.txt))&&D&&D.ex.length&&(!nast||nast.data||ng&&ng.mocny||/^\d$/.test(nast.txt)))?null:n0;
    if(n){const dalej=T[n.j],cw=!!dalej&&wzor(T,n.j),koniecW=!dalej||/^[:.]$/.test(dalej.r),glow=dalej&&dalej.t==='w'&&GLOWA.test(dalej.r);
      const serieDalej=cw&&cw.s&&!cw.r&&!/^[:.]$/.test(dalej.r); // „plecy plus tył barku cztery serie podciągania”
      const tak=n.mocny||koniecW||glow&&(n.slow>1||UKLAD.test(T[i].r)||!GLOWA.test(T[i].r)&&!/^(nog|ud)/.test(dalej.r))||serieDalej&&!!T.slice(cw.j).find((x,k)=>k<3&&x.t==='w'&&GLOWA.test(x.r))||w.h;
      if(tak&&!(w.ws&&!n.mocny&&koniecW&&dalej&&dalej.r!==':'&&false)){
        const podtytul=mocne&&!n.mocny; // „Klatka:” pod „Poniedziałek” to tylko część dnia
        if(podtytul&&D){zamknij();obw=null;if(!D.ex.length&&!D.name&&n.name)D.name=ladna(n.name)}
        else{let nm=n.name;if(koniecW||w.h){const r=w.txt.replace(/[:.\s]+$/,'');if(!w.ws&&(!n.name||r.length>n.name.length+2)&&n.wd===undefined&&r.length<50)nm=n.name&&n.cz&&r.length>n.name.length+18?n.name:r}
          if(!w.ws&&n.wd!==undefined&&!T.slice(n.j).some(x=>x.t==='w'&&GLOWA.test(x.r))){const r=w.txt.replace(new RegExp('^[^\\p{L}]*\\p{L}+\\.?','u'),'').replace(/^[\s\-:,.(]+|[:.\s)]+$/g,'');if(r&&r.length<45&&/\p{L}/u.test(r))nm=r}
          if(D&&!D.ex.length&&D.mocny&&!D.name&&n.wd===undefined&&nm)D.name=ladna(nm);else if(D&&!D.ex.length&&D.wd==null&&n.wd!==undefined&&!D.name)D.wd=n.wd;else nowy(nm&&ladna(nm),n.wd,n.mocny)}
        i=n.j;while(T[i]&&/^[:.\-,)]$/.test(T[i].r))i++;
        if(!w.ws&&(w.h||n.wd!==undefined)&&i<T.length&&!T.slice(i).some(x=>x.t==='w'&&GLOWA.test(x.r))){if(!D.name){const q=w.txt.slice(T[i].a).replace(/\([^)]*\)/g,'').replace(/^[\s\-:]+/,'');if(/\p{L}/u.test(q)&&q.length<45)D.name=ladna(q)}return}
        if(w.h&&!w.ws){ // „### PONIEDZIAŁEK (…) - Góra + Pośladki”
          const q=w.txt.slice(T[i]?.a??w.txt.length).replace(/\([^)]*\)/g,'').replace(/^[\s\-:]+/,'');if(q&&!D.name)D.name=ladna(q);else if(q&&/\p{L}/u.test(q)&&n.wd!==undefined)D.name=ladna(q);return}
      }}
    else if(!w.ws&&w.txt.length<45&&!T.some(x=>x.t==='w'&&GLOWA.test(x.r))&&T.some(x=>x.t==='w')&&(w.h||/:$/.test(w.txt)||nast&&(nast.ws||nast.num)&&!w.num&&(!W[wi-1]||!W[wi-1].T.length)&&!mocne)){ // „Upper 1”, „Sesja siłowa:”
      if(!(mocne&&D&&!w.h))nowy(ladna(w.txt.replace(/:$/,'')),null,0);else zamknij();return}
    // „Mój trening: ława 4x6, …”: słowa przed dwukropkiem to nazwa dnia
    if(!n&&i===0&&w.ws){const k=T.findIndex(x=>x.r===':');if(k>0&&k<=4&&T.slice(0,k).every(x=>x.t==='w'&&!GLOWA.test(x.r))&&T[k+1]?.t==='w'&&GLOWA.test(T[k+1].r)&&!(mocne&&D)){nowy(ladna(w.txt.slice(0,T[k].a)),null,0);i=k+1}}
    if(i>=T.length)return;
    // komentarz pod ćwiczeniem: całe zdanie bez wzoru
    if(wiele&&!w.ws&&!w.num&&!/^\s*[-•*]\s/.test(w.raw)&&wzorow>.6&&!w.T.every(x=>x.t!=='w')&&T.filter(x=>x.t==='w').length>=6)return;
    if(wiele&&!w.ws&&(numer&&!w.num&&D&&D.ex.length||/[.!]$/.test(w.txt)&&T.filter(x=>x.t==='w').length>=5))return;
    const tylkoWzor=T.slice(i).every(x=>x.t!=='w'||SER.test(x.r)||POW.test(x.r)||MAX.test(x.r)||LACZ.test(x.r)||SZUM.test(x.r)||x.r==='x'||/^(noge?|noga|strona|reka)$/.test(x.r));
    if(tylkoWzor&&E&&i===0&&w.T.length>=3&&w.T.length<=4&&w.T[1].r==='x'&&calk(w.T[2])&&(w.T[0].t==='n'||w.T[0].t==='kg')){const v=w.T[2].v;if(E.log||/^\s*[\d.,]+ ?(kg)? ?x ?\d+\s*$/.test(W[wi+1]?.txt||'')){if(!E.log){E.s=0;E.log=[]}E.log.push(v);E.s=E.log.length;E.r=Math.min(...E.log)===Math.max(...E.log)?String(v):Math.min(...E.log)+'-'+Math.max(...E.log);return}}
    if(!(tylkoWzor&&E&&E.s===undefined&&E.r===undefined))zamknij();
    strumien(w,T,i)});

  /* jeden wiersz albo cała podyktowana wypowiedź */
  function strumien(w,T,i){
    let slowa=[],poWzorze=false,granica=true,naw=0,przed=null; // przed: wzór, który czeka na nazwę
    const zrob=()=>{while(slowa.length&&(LACZ.test(slowa.at(-1).r)||SZUM.test(slowa.at(-1).r)||slowa.at(-1).t==='z'))slowa.pop();while(slowa.length&&(LACZ.test(slowa[0].r)&&slowa[0].r!=='na'||SZUM.test(slowa[0].r)||slowa[0].t==='z'))slowa.shift();
      if(!slowa.some(x=>x.t==='w'&&!SZUM.test(x.r)&&!LACZ.test(x.r))){slowa=[];return null}const e=dodaj(slowa);e.txt=w.txt;if(przed){daj(e,przed);przed=null}slowa=[];poWzorze=false;return e};
    const daj=(e,q)=>{if(q.s!==undefined&&e.s===undefined)e.s=q.s;if(q.r!==undefined&&e.r===undefined)e.r=q.r;if(q.czas&&!e.czas)e.czas=q.czas;if(q.dwa)e.dwa=1};
    for(;i<T.length;i++){const x=T[i];
      if(x.r==='('||x.r==='['){naw++;let k=i+1;const wn=[];while(k<T.length&&!/^[)\]]$/.test(T[k].r))wn.push(T[k++]);naw=0;
        const q=wn.map((_,a)=>wzor(wn,a)).find(z=>z&&(z.s||z.czas)&&!z.gola)||(wn.length===1&&wn[0].t==='n'&&(slowa.length||E)&&(E?.s!==undefined&&!slowa.length)&&E.r===undefined?{r:rp(wn[0])}:null);if(slowa.length&&!wn.some(z=>/^(lub|albo|ewentualnie|czyli|np)$/.test(z.r)))slowa.dod=(slowa.dod||'')+' '+wn.filter(z=>z.t==='w').map(z=>z.r).join(' ');
        if(q){if(slowa.length)zrob();if(E)daj(E,q);poWzorze=true}i=k;continue}
      if(x.t==='kg'&&T[i+1]?.r!=='x'){if(T[i+1]?.r==='/')i++;continue}
      if(x.t==='cz'){if(slowa.length&&/^(s|sek)/.test(x.o)){const e=zrob();if(e&&!e.czas)e.czas=cz(x)}continue}
      const q=(x.t==='n'||x.t==='kg'||x.t==='w')?wzor(T,i):null;
      if(q){
        if(q.gola){ // sama liczba: po nazwie to powtórzenia w obwodzie, przed myślnikiem ciężar („Suwnica 190 - 1x7”), inaczej nic
          const nx=T[i+1];if(nx&&(nx.r==='-'||nx.r===':')&&wzor(T,i+2)?.s){continue}
          if(slowa.length&&!x.v)continue;
          if(slowa.length&&q.r&&(obw?.s||!w.ws&&!wiele)&&x.v<=100){const e=zrob();if(e&&e.r===undefined)e.r=q.r;poWzorze=true;i=q.j-1;continue}
          if(!slowa.length&&E&&E.r===undefined&&E.s!==undefined&&x.v<=50&&granicaR(T,i)){E.r=q.r;i=q.j-1;continue}
          if(slowa.length&&x.v>20&&wzor(T,i+1)?.s)continue;
          continue}
        if(q.ob&&!slowa.length){obw={s:q.s};i=q.j-1;zamknij();granica=true;przed=null;continue}
        if(q.ob&&slowa.length&&!slowa.some(z=>GLOWA.test(z.r))){slowa=[];obw={s:q.s};i=q.j-1;zamknij();continue}
        const pelny=q.s!==undefined;
        if(slowa.length&&pelny&&q.r===undefined&&slowa.every(z=>z.t!=='w'||CZESC.test(z.r)||UKLAD.test(z.r)||LACZ.test(z.r))&&nazwaPo(T,q.j)){const nm=ladna(w.txt.slice(slowa[0].a,slowa.at(-1).b));slowa=[];if(!D||!D.ex.length&&!D.name){if(D)D.name=nm;else nowy(nm,null,0)}przed=q;zamknij();poWzorze=false;i=q.j-1;granica=true;continue}
        if(slowa.length){
          // „… seria na 120 kilo potem hak przysiad 3 serie”: sam komentarz przed wzorem bez głowy ćwiczenia, gdy bieżące ma już wzór
          if(przed&&pelny&&q.r===undefined&&przed.s!==undefined){zrob();przed=q;i=q.j-1;zamknij();poWzorze=false;continue}
          zrob();if(E)daj(E,q);poWzorze=true;i=q.j-1;granica=false;continue}
        if(E&&poWzorze!==null&&(E.s===undefined||!pelny)&&(E.r===undefined||!q.r)&&!(pelny&&E.r!==undefined&&q.r===undefined&&nazwaPo(T,q.j))){daj(E,q);poWzorze=true;i=q.j-1;continue}
        if(E&&pelny&&q.r&&E.r&&E.s!==undefined&&T[i-1]&&(/^[,;+]$/.test(T[i-1].r)||T[i-1].t==='kg'||T[i-2]&&/^[,;+]$/.test(T[i-2].r)||T[i-1].r==='-')&&!nazwaPo(T,q.j)&&!E.zw){ // 2x9, 1x8: razem 3 serie po 8-9
          const V=[...E.r.split('-'),...q.r.split('-')].map(Number).filter(v=>v);E.s+=q.s;if(V.length)E.r=Math.min(...V)===Math.max(...V)?String(V[0]):Math.min(...V)+'-'+Math.max(...V);i=q.j-1;continue}
        if(E&&T[i-1]?.r==='/'&&!nazwaPo(T,q.j)){E.zw=1;i=q.j-1;continue}
        if(pelny&&nazwaPo(T,q.j)){przed=q;zamknij();poWzorze=false;i=q.j-1;granica=true;continue}
        i=q.j-1;continue}
      if(x.t==='w'){
        const g=GLOWA.test(x.r)||x.r==='t'&&/^[-]?$/.test(T[i+1]?.r||'')||/^te?$/.test(x.r)&&/^sztang/.test(T[i+1]?.r||'');
        // nowy dzień w środku wypowiedzi
        if(!slowa.some(z=>GLOWA.test(z.r))||dzien(x.r)!==undefined||MARK.test(x.r)&&T1(T[i+1])){const n=naglowek(T,i,w);
          if(n&&!(slowa.length&&!n.mocny)&&(n.mocny||(E||!D||!D.ex.length)&&!przed&&T[n.j]&&(T[n.j].r===':'||T[n.j].t==='w'&&GLOWA.test(T[n.j].r)&&(UKLAD.test(x.r)||n.slow>1||!g&&!/^(nog|ud)/.test(T[n.j].r)&&!/^(tyl|przod|bok)/.test(x.r))||wzor(T,n.j)?.s&&nazwaPo(T,wzor(T,n.j).j)&&!wzor(T,n.j).r&&D&&!D.ex.length))){
            if(slowa.length)zrob();
            if(mocne&&!n.mocny&&D&&D.ex.length){zamknij()}
            else if(D&&!D.ex.length&&(D.mocny||n.mocny)&&!(D.name&&n.name)){if(n.name)D.name=ladna(n.name);if(n.wd!==undefined)D.wd=n.wd;D.mocny=1}
            else nowy(n.name&&ladna(n.name),n.wd,n.mocny);
            i=n.j-1;while(/^[:.,\-]$/.test(T[i+1]?.r))i++;poWzorze=false;granica=true;przed=null;continue}}
        if(POMIN.test(x.r)&&!(x.r==='spacer'&&/^(farm|z$)/.test(T[i+1]?.r))&&!slowa.length&&(granica||poWzorze||E||T[i-1]?.t==='cz')&&!(wzor(T,i+1)?.s&&wzor(T,i+1).r)){const a=T[i-1]?.t==='cz'?T[i-1].a:x.a;let k=i+1;while(k<T.length&&(wiele||!/^[.;]$/.test(T[k].r))&&!(T[k].t==='w'&&GLOWA.test(T[k].r)&&!POMIN.test(T[k].r)&&(!wiele||wzorPo(T,k)))&&!MARK.test(T[k].r)&&dzien(T[k].r)===undefined&&!(T[k].t==='n'&&wzor(T,k)?.s&&nazwaPo(T,wzor(T,k).j)))k++;pom.push(ladna(w.txt.slice(a,T[k-1].b)));i=k-1;zamknij();granica=true;continue}
        if(!slowa.length&&E&&(x.r==='nie'&&/^(czekaj|jednak|sorry)$/.test(T[i+1]?.r)||/^(znaczy|poprawka|jednak)$/.test(x.r))){const k=x.r==='nie'?i+2:i+1,q=wzor(T,k);if(q&&!q.gola){if(q.s!==undefined)E.s=q.s;if(q.r!==undefined)E.r=q.r;i=q.j-1;continue}}
        if(/^przerw/.test(x.r)&&!slowa.length&&!T.slice(i).some((z,k)=>{const q=wzor(T,i+k);return q&&q.s&&q.r}))break;
        if(/^superseri/.test(x.r)||/^laczon/.test(x.r)){if(slowa.length){const e=zrob();if(e&&/^super/.test(x.r)&&!/^(tez|takze)$/.test(T[i-1]?.r))e.dal=1;zamknij()}granica=true;continue}
        if(SER.test(x.r)&&x.r!=='razy')continue;
        if(LACZ.test(x.r)&&/^(i|oraz|plus)$/.test(x.r)&&T[i+1]&&GLOWA.test(T[i+1].r)&&slowa.some(z=>GLOWA.test(z.r))){const A=ktore(slowa.filter(z=>z.t==='w').map(z=>z.r).join(' '));let k=i+1;const b=[];while(T[k]&&T[k].t==='w'&&!wzor(T,k)&&!SZUM.test(T[k].r)&&!/^super/.test(T[k].r))b.push(T[k++].r);const B=ktore(b.join(' '));if(A&&A.n&&B&&B.n&&A.n!==B.n){const e=zrob();if(e)e.dal=1;zamknij();granica=true;continue}}
        if(SZUM.test(x.r)){if(/^(lub|albo|ewentualnie)$/.test(x.r)&&slowa.length){let k=i+1;while(k<T.length&&T[k].t==='w'&&!wzor(T,k))k++;i=k-1;continue}
          if(slowa.length&&/^(potem|pozniej|nastepnie|dalej|kolejno|czyli)$/.test(x.r)){zrob();zamknij()}if(/^(potem|pozniej|nastepnie|dalej)$/.test(x.r)){granica=true;E=null}continue}
        if(!slowa.length){
          if(LACZ.test(x.r)&&!(x.r==='na'&&granica))continue;
          if(!g&&(!granica||wiele&&E||E&&poWzorze&&E.s!==undefined)&&!(CZESC.test(x.r)&&wzor(T,i+1)?.s)){ // słowa po wzorze: nazwa tylko wtedy, gdy tuż za nimi stoi kolejny pełny wzór
            let k=i,ile=0;while(k<T.length&&T[k].t==='w'&&!wzor(T,k)&&!GLOWA.test(T[k].r)&&ile<5){k++;ile++}
            const z=wzor(T,k);if(!(z&&z.s&&z.r&&ile<=4&&!nazwaPo(T,z.j)===false)&&!(z&&z.s&&z.r)){if(T[k]?.t==='w'&&GLOWA.test(T[k].r)&&!wzor(T,k)&&(/^(hak|hack|front|sumo|low|high|incline|przedni|smith|bulgarsk|rumunsk|overhead)/.test(x.r)||/^(press|row|curl|raise|fly|squat|extension|pulldown|deadlift|thrust|bench|leg|calf|lateral)/.test(T[k].r)&&ile<4)){}else{i=k-1;continue}}}
          slowa.push(x);continue}
        // druga głowa bez wzoru pomiędzy: osobne ćwiczenie, jeśli obie połowy coś znaczą i to nie to samo
        if(g&&!(slowa.length===1&&/(sk[iae]|[nw][yae]|wrotny)$/.test(slowa[0].r))&&!LACZ.test(T[i-1]?.r||'')&&slowa.some(z=>GLOWA.test(z.r))&&!wiele){const a=nz(slowa.map(z=>z.o).join(' ')),k=i+4,b=T.slice(i,k).filter(z=>z.t==='w').map(z=>z.r).join(' '),A=ktore(a),B=ktore(b),C=ktore(a+' '+x.r);
          if(/^(plank|bridge|pompk|pompek|podciag|przysiad|wiosl|dip|ohp|law[ae]$|rdl|allah|szrug|wykrok|burpe|martwy|facepull|face|fejs|suwnic|desk)/.test(x.r)&&!(A&&C&&C.n!==A.n&&/^(biceps|triceps|klata|barki|plecy|hak|front)/.test(a))&&!/^(hak|hack|front|goblet|klata|nogi)$/.test(a)&&!(A&&B&&A.n===B.n)){zrob();zamknij()}}
        if(slowa.length&&/^(bi|tri)ceps$/.test(slowa[0].r)&&slowa.slice(1).every(z=>LACZ.test(z.r))&&/^(bi|tri)ceps$/.test(x.r)&&slowa[0].r!==x.r){const e=zrob();if(e)e.dal=1;zamknij()}
        slowa.push(x);continue}
      // znaki
      if(/^[,;.+/&]$/.test(x.r)){
        if(x.r==='/'&&slowa.length&&!GLOWA.test(T[i+1]?.r||'')){ // „na drążku/poręczach”
          while(T[i+1]?.t==='w'&&!wzor(T,i+1)&&!GLOWA.test(T[i+1].r))i++;continue}
        if(slowa.length&&x.r===','&&w.ws&&(!D||!D.ex.length&&!D.name)&&slowa.every(z=>CZESC.test(z.r)||UKLAD.test(z.r)||LACZ.test(z.r))){const nm=ladna(w.txt.slice(slowa[0].a,slowa.at(-1).b));if(D)D.name=nm;else nowy(nm,null,0);slowa=[];granica=true;continue}
        if(slowa.length&&x.r!=='.'){const nx=T[i+1],hg=nx&&nx.t==='w'&&(GLOWA.test(nx.r)||x.r==='+');
          if(hg&&slowa.some(z=>GLOWA.test(z.r)||CZESC.test(z.r))||x.r===','&&nx?.t==='w'&&wzorPo(T,i+1)){const e=zrob();if(e&&x.r==='+')e.dal=1;zamknij()}else if(nx&&wzor(T,i+1)){}else if(x.r===','&&nx?.t==='w'){ // „ława, blisko upadku”: dopisek
            zrob();granica=false;poWzorze=true;continue}}
        else if(slowa.length&&x.r==='.'&&x.a>0&&/\s/.test(w.txt[x.b]||' ')&&slowa.at(-1).o.length>3){zrob();zamknij()}
        granica=true;if(!slowa.length&&poWzorze&&!(T[i+1]&&wzor(T,i+1)))E=E;continue}
      if(x.r==='-'||x.r===':'||x.r==='|'){if(slowa.length&&T[i+1]?.t==='w'&&!wzor(T,i+1)){ // „Martwy ciąg - lekko”
          if(GLOWA.test(slowa.map(z=>z.r).find(r=>GLOWA.test(r))||'')){if(x.a===slowa.at(-1).b&&T[i+1].a===x.b){slowa.push(T[++i]);continue}slowa.push(x)}}
        else if(!slowa.length&&poWzorze)granica=true;continue}
    }
    if(slowa.length)zrob()}
  function granicaR(T,i){return T[i-1]&&(T[i-1].r==='-'||T[i-1].r===','||T[i-1].t==='w')}
  function nazwaPo(T,j){let k=j,n=0;while(T[k]&&n<4){const x=T[k];if(/^[/,]$/.test(x.r)&&!n)return false;if(x.t==='w'){if(GLOWA.test(x.r))return true;if(n&&wzor(T,k))return true;if(MAX.test(x.r)||SZUM.test(x.r)&&!/^(zwykl|kazd)/.test(x.r))return false;n++}else if(x.t!=='z')return false;else if(/^[.;,/\-+]$/.test(x.r))return false;k++}return n>0&&(!T[k]||wzor(T,k)!=null&&T[k].t!=='w')}
  function wzorPo(T,i){if(SER.test(T[i].r)||/^robocz/.test(T[i].r))return false;let k=i;while(T[k]&&T[k].t==='w'&&!wzor(T,k)&&k<i+7)k++;const q=wzor(T,k);return k>i&&!!q&&!q.gola}

  /* wynik */
  // „12x3” w całym planie: powtórzenia przed seriami
  const X=dni.flatMap(d=>d.ex).filter(e=>e.dwa&&e.s!==undefined&&e.r&&/^\d+$/.test(e.r)),odwr=X.filter(e=>e.s>=8&&+e.r<=5).length;
  X.forEach(e=>{if(e.s>=(odwr>X.length/2?6:9)&&+e.r<=6){const s=+e.r;e.r=String(e.s);e.s=s}});
  dni.forEach(d=>d.ex=d.ex.filter(e=>{const ok=e.s!==undefined||e.r!==undefined||e.czas||e.obw?.s||e.dal||e.w.some(x=>GLOWA.test(x.r)||/^te?$/.test(x.r))||ktore(e.w.map(x=>x.r).join(' '));if(!ok)pom.push(ladna(e.txt.slice(e.w[0].a,e.w.at(-1).b)));return ok}));
  const out=dni.map(d=>({name:d.name,wd:d.wd,ex:d.ex.map((e,i)=>{
    const raw=e.txt.slice(e.w[0].a,e.w.at(-1).b).replace(/\s*[([].*$/,'').replace(/\s+/g,' ').trim(),t=nz(e.w.map(x=>x.t==='z'?x.o:x.o).join(' ')).replace(/ - /g,'-'),dod=e.w.dod||'';
    let k=ktore(t);if(k&&!k.sure&&/^(i )?(na )?skos/.test(t)&&i&&d.ex[i-1].txt===e.txt&&HAN.test(nz(d.ex[i-1].w.map(x=>x.o).join(' '))))k={...k,n:N.skosH,alt:[N.skos]};
    let z=dod?ktore(t+dod):null;if(z&&z.n&&(!k||!k.sure&&z.sure||z.sure&&/nog|skos|hantl|sztang|wyciag|maszyn|neutral|wask|pendlay/.test(dod)))k=z;
    if(e.dal&&e.s===undefined&&d.ex[i+1]){e.s=d.ex[i+1].s;if(e.r===undefined)e.r=d.ex[i+1].r}
    if(e.s===undefined&&e.obw?.s)e.s=e.obw.s;
    if(e.s>12)e.s=undefined;
    return{name:k&&k.n||ladna(raw),raw,own:!k||!k.n,sure:k?k.sure:true,alt:k?k.alt:[],s:e.s??null,r:e.r??null,czas:e.czas||null}}).filter(e=>e.name&&e.name.length>1)})).filter(d=>d.ex.length);
  return{dni:out,pom}}
