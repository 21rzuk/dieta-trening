/* Nazwa ćwiczenia z tego, co ktoś napisał albo powiedział: „siady”, „rdl”, „ława wąsko”. Osobno od „Nowego planu” (plan-zdanie.js), bo potrzebna jest też przy otwarciu. Bez DOM. */
import {nz,raz} from './util.js?v=1.67.0';
import {CW} from './cwiczenia.js?v=1.67.0';
/* ---------- nazwa ćwiczenia ---------- */
export const HAN=/hantl|hantel|hanlt|sztangiel|\bdb\b|dumbbel/,SZT=/sztang(?!iel)|gryf|barbell|laman|\bez\b/,WYC=/wyciag|\blin(k|a|e|y|ie)|\bbram|cable|kabl|sznur/,MAS=/maszyn|machine|atlas|smith|hammer strength/,SKO=/skos|incline|dodatni/;
export const N={lawa:'Wyciskanie sztangi na ławce',lawaH:'Wyciskanie hantli na ławce',skos:'Wyciskanie sztangi na skosie',skosH:'Wyciskanie hantli na skosie',dipy:'Pompki na poręczach',brama:'Rozpiętki na bramie',motyl:'Rozpiętki na maszynie',ohp:'Wyciskanie żołnierskie (OHP)',ohpH:'Wyciskanie hantli siedząc',arnold:'Wyciskanie Arnolda',land:'Landmine press',wzn:'Wznosy bokiem',wznW:'Wznosy bokiem na wyciągu',face:'Face pull',tyl:'Odwrotne rozpiętki na wyciągu',
  pod:'Podciąganie na drążku',podN:'Podciąganie chwytem neutralnym',sc:'Ściąganie drążka wyciągu',scW:'Ściąganie drążka wąsko',nar:'Narciarz na wyciągu',wio:'Wiosłowanie sztangą',wioH:'Wiosłowanie hantlem',wioT:'Wiosłowanie T-sztangą',wioW:'Wiosłowanie na wyciągu dolnym',wioM:'Wiosłowanie na maszynie',
  siad:'Przysiad ze sztangą',suw:'Wypychanie na suwnicy',bul:'Przysiad bułgarski',pros:'Prostowanie nóg siedząc',rdl:'Martwy ciąg rumuński',mc:'Martwy ciąg',hip:'Hip thrust',ugi:'Uginanie nóg leżąc',bi:'Uginanie ramion ze sztangą',biH:'Uginanie ramion z hantlami',mlot:'Uginanie młotkowe',biS:'Uginanie hantli na skosie',mod:'Uginanie na modlitewniku',
  tr:'Prostowanie ramion na wyciągu',trL:'Prostowanie ramion z linkami',trG:'Prostowanie ramion nad głową',fr:'Wyciskanie francuskie',all:'Allahy',nogZ:'Unoszenie nóg w zwisie',plank:'Plank',lyd:'Wspięcia na palce'};
/* Rzadsze ćwiczenia i ich skróty: tylko dla słów, których ktore() nie zna z głównej listy, więc dawne zdania trafiają tam, gdzie zawsze. Pierwszy pasujący wiersz wygrywa. */
const RZAD=[[/(front|przedni\w*).{0,6}(squat|przysiad|siad)|(squat|przysiad|siad)\w* (front|przedni)/,'Przysiad ze sztangą z przodu'],[/goblet/,'Przysiad goblet'],[/\bhac?k\b.{0,3}(przysiad|squat|siad|maszyn)|(przysiad|siad)\w* hac?k|^hac?k$/,'Hack przysiad na maszynie'],[/^(squat|przysiad|siad)\w* (na )?(maszyn\w* )?smi\w*$/,'Przysiad na maszynie Smitha'],
  [/(martw\w*|deadlift|\bmc\b).{0,8}sumo|sumo.{0,3}deadlift/,'Martwy ciąg sumo'],[/(martw\w*|deadlift).{0,8}(trap|hex)|(trap|hex).?bar/,'Martwy ciąg z trap barem'],[/rack ?pull/,'Rack pull'],[/^(good ?morning|dzien dobry)s?$/,'Dzień dobry ze sztangą'],
  [/wykrok\w* chodz|walking lunge/,'Wykroki chodzone z hantlami'],[/(zakrok|reverse lunge)\w*( z hantl\w*)?$/,'Zakroki z hantlami'],[/step.?up|wchodzeni\w* na (skrzyn|lawk)|wejsci\w* na lawk/,'Wejścia na skrzynię z hantlami'],
  [/^(pompk\w*|pompek|push.?up\w*)$/,'Pompki'],[/pompk\w* (tylem|w podporze tylem)/,'Pompki tyłem'],[/austral|invert\w* row|body.?row/,'Podciąganie australijskie'],
  [/^(?!.*\bgum).*(odwodz\w*|abduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(odwodziciel\w*|abduc\w*)$/,'Odwodzenie nóg na maszynie'],[/^(?!.*\bgum).*(przywodz\w*|adduc\w*).{0,8}(nog|ud|bioder|maszyn)|^(przywodziciel\w*|adduc\w*)$/,'Przywodzenie nóg na maszynie'],[/(kickback|odrzut\w*|wykop\w*) .*(nog|posladk|noz)/,'Odrzut nogi w tył na wyciągu'],[/(glute bridge|^mostek|^mostki)/,'Mostek biodrowy'],[/kettl\w* swing|^swing\w*/,'Kettlebell swing'],
  [/^brzuszk\w*$|^(zwykl\w* )?(crunch\w*|spiec\w*( brzucha)?)$/,'Brzuszki'],[/side plank|(plank|desk)\w* (bok|bocz)\w*|(bocz\w*|bokiem) (plank|desk)/,'Plank bokiem'],[/ab ?wheel|(kolk|kolec)\w* do brzuch|rollout/,'Kółko do brzucha'],[/russian|ruski\w* skret/,'Russian twist'],[/pallof/,'Pallof press'],[/dead ?bug|martw\w* robak/,'Dead bug'],
  [/push ?pres/,'Push press'],[/pull ?over|przenosz\w* hantl/,'Przenoszenie hantla za głowę'],[/spider/,'Spider curl'],[/bayes/,'Uginanie ramion na wyciągu tyłem'],[/diament\w* pomp/,'Pompki diamentowe'],[/(lawk\w*|law[aey]|wyciskani\w*) wask/,'Wyciskanie sztangi wąsko']];
const CALE=raz(()=>new Map(CW.map(n=>[slowa(n),n])));function slowa(n){return nz(n).replace(/[^a-z0-9-]+/g,' ').trim()}
/* {n: nazwa, sure: pewność, alt: inne możliwości}; null: nie ma jej w bibliotece */
export function ktore(t){const c=CALE().get(slowa(t));if(c)return{n:c,sure:true,alt:[]};const o=glowne(t);if(o)return o;const x=t.split(' ').length<8&&RZAD.find(q=>q[0].test(t));return x?{n:x[1],sure:true,alt:[]}:null}
function glowne(t){ // dawna lista 45
  const h=re=>re.test(t),y=(k,...alt)=>({n:N[k],sure:!alt.length,alt:alt.map(a=>N[a])});
  if(h(/face|fejs|fej?s ?pul|przyciag.*(twarz|uszu)/))return y('face');
  if(h(/rolowani|roller|rozciagani|stretching|masaz/))return null; // „rolowanie łydki” to nie wspięcia na palce
  if(h(/plank|desk[aie]/)){if(!h(/bok|bocz|side/))return y('plank');if(!h(/wznos|unos|unies/))return null} // „deska bokiem” jest niżej, w RZAD
  if(h(/all?a(h|ch)|cable crunch|(brzuch|spiec|sklon).*(wyciag|lin[ka])/))return y('all');
  if(h(/lydk|lydecz|wspiec|calf/)&&!h(/oslo/))return y('lyd');
  if(h(/(unosz|unies|wznos|podnosz|przyciag|podciag).{0,14}(nog|kolan)|toes.to.bar|leg raise|nog\w* w zwis/))return h(/lez|mat[aiy]|podlod|lezen|\bbok|w tyl|do tylu/)?null:y('nogZ');
  if(h(/hip.?(th?r|frost|trast)|wypychan\w* bioder/))return y('hip');
  if(h(/\brdl|rumun|romanian|stiff|prost\w* nog|er de el/)&&!h(/prostow|wyprost/))return y('rdl');
  if(h(/martw|deadlift|\bmc\b|\bdl\b/))return h(/sumo|trap|hex|jednonoz|robak/)?null:y('mc');
  if(h(/bulgar/))return y('bul');
  if(h(/wykrok|zakrok|lunge|step.?up|burpe|pistol|wyskok|good ?morn|dzien dobry/))return null;
  if(h(/suwnic|leg ?pres|(wycisk|wypych).{0,8} platform|wypychan\w* nog|wyciskan\w* nog/)&&!h(/hak|hack|ugin/))return y('suw');
  if(h(/przysiad|\bsiad|squat|\batg\b/))return h(/front|przedn|goblet|hac?k|bez (ciez|obc)|sumo|smith|overhead|zercher|hantl|kett?l|kulk|box|skrzyn|glebok|masa ciala|gum|scian/)?null:y('siad');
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
  if(h(/^(hantl|sztang)\w* nad glow/))return HAN.test(t)?y('ohpH'):h(/siedz/)?{n:'Wyciskanie sztangi siedząc',sure:true,alt:[]}:y('ohp'); // „Hantle nad głowę siedząc” stało na liście do 1.54.0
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
    if(h(/nadgarst|przedramion nach|nordic/))return null;if(SKO.test(t))return y('biS');if(h(/sznur|neutraln|\blin/)&&WYC.test(t))return y('mlot');if(WYC.test(t)||MAS.test(t))return null;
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
