/* Rdzeń: paragon. Z tekstu paragonu (zdjęcie odczytane w telefonie albo wklejka) wyciąga nazwy produktów, rozwija skróty z kas
   i dopasowuje je do produktów, które są w telefonie. Bez DOM i bez sieci.
   Kolejność: pozycje(tekst) → nieJedzenie(nazwa) → dopasuj(nazwa, indeks(listy)); całość robi sprawdz(tekst, DB).
   Na końcu „Kupione ostatnio” (S.bought) i pamięć poprawek (S.par): zapisują się tylko nazwy, wartości i daty, nigdy tekst paragonu ani zdjęcie.
   Test: tests/paragon.js. */
import {nz,r,r1,shift,today} from './util.js?v=1.39.0';
import {S} from './state.js?v=1.39.0';
import {BASE,favOn,grp,recents} from './foods.js?v=1.39.0';
import {typG} from './miary.js?v=1.39.0';
import {DANIA} from './dania.js?v=1.39.0';
import {NAZWY} from './paragon-nazwy.js?v=1.39.0';

/* ---------- linie paragonu ---------- */
const L='A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż';
// ilość × cena, np. „1 x4,99”, „0,350 x 6,99”; czytnik zdjęć myli 1 z i oraz l
const ILE=/(?:^|\s)\S{0,3}?([il]|\d{1,3}(?:[.,]\s?\d{1,3})?)\s*(?:szt\.?|kg)?\s*[x×*✕]\s*(\d{1,4}\s?[.,]\s?\d{2})/i;
// linie, które na paragonie nie są produktem
const POMIN=/^(opust|[oö]pus[tf]|rabat|sprzed|sp\s*:|ptu|suma|razem|do zap|rozlicz|karta|got[oó]wka|reszta|p[lł]atno|zap[lł]a|opakowania|puszka kauc|butelka kauc|kaucja|wydania|zwrot|nip\b|nr\b|nr:|paragon|niefiskal|fiskal|kasa|kasjer|#|biedronka|codziennie|jeronimo|lidl|kaufland|auchan|carrefour|zabka|żabka|dino|sp\. z|spółka|ul\b|ul\.|al\.|sklep|data|godz|numer|transakc|dziekuj|dziękuj|zapraszam|www|tel\b|bdo|mastercard|visa|blik|kwota|podsuma|oszcz|zniżk|kod |autoryz|terminal|sp[lł]ata|moja biedr|kupon|promocja|pln|v?at\b|stawka|netto|brutto|opodatk|cena|ilość|warto[sś][cć]|nazwa)/i;
const FIRMA=/(sp\.?\s*z\s*o\.?\s*o|s\.a\.|\b\d{2}-\d{3}\b|\bul\.|kasjer|pln\b|codziennie ni|markety|polska s|\bnip\b|suma ptu|zwrotn|kaucj)/i;
const KONIEC=/^(opusty|suma|razem|sp\s*:|sprzed[aż]|ptu|do zap|rozlicz|podsuma)/i;
const START=/paragon\s*f?[il1]?sk\S*|niefiskaln\S*/i;
const czysc=s=>s.replace(/[|_~=•·]+/g,' ').replace(/\s+/g,' ').trim();
const litery=s=>(s.match(new RegExp('['+L+']','g'))||[]).length;
function nazwa(l){ // sama nazwa: bez ilości, ceny i litery VAT na końcu
  const k=l.match(ILE);let s=k?l.slice(0,k.index):l;
  s=s.replace(/\s+-?\d{1,4}[.,]\d{2}\s*[A-G0-9]?$/,'').replace(/\s+-?\d{1,4}[.,]\d{2}\s*[A-G]?$/,'').replace(/\s+[A-G]$/,'');
  s=s.replace(/\s+(?=\S*\d)(?!\d+([.,]\d+)?\s*(g|kg|ml|l|m|szt|%)\b)[\dA-Za-z]{1,9}$/i,m=>/^\s+\d*[A-Za-z]?\d*$/.test(m)||/^\s+[0oOQDvabiI18]+$/.test(m)?'':m);
  return s.replace(/\s+[\dA-Zi]$/,'').trim();
}
function linie(t){ // jedna długa linia (kopiowanie bez końców linii): cięcie po każdej cenie z literą VAT
  let a=String(t??'').replace(/\r/g,'').replace(/\u00a0|\t/g,' ').split('\n').map(czysc).filter(Boolean);
  if(a.length<4&&t.length>200)a=a.flatMap(x=>x.replace(START,m=>'\n'+m+'\n').replace(/([x×*]\s*\d{1,4}[.,]\d{2}\s+-?\d{1,4}[.,]\d{2}\s?[A-G]?)(?=\s|$)/gi,'$1\n')
    .replace(/\s(OPUSTY?\b|SUMA\b|PTU\b|SPRZEDA|Sp:)/g,'\n$1').replace(/(OPUST\s+-\d+[.,]\d{2}\s?[A-G]?\s+\d+[.,]\d{2})\s/g,'$1\n').split('\n')).map(czysc).filter(Boolean);
  return a;
}
/* ---------- zamówienie ze zrzutu ekranu (Jush i podobne listy) ----------
   Pod nazwą, która zajmuje 1–2 linie, stoi waga, a po prawej „2 szt.  10,98 zł”. Sztuki i cena tylko wskazują, gdzie kończy się pozycja. */
const WAGA='(?:\\d+\\s*[x×]\\s*)?\\d+(?:[.,]\\d+)?\\s*(?:kg|g|ml|l)',SZT='\\d+\\s*sz[tl]\\.?',ZL='\\d{1,4}\\s?[.,]\\s?\\d{2}\\s*z[łlt]';
const DANE=new RegExp('^(?:(?:'+[WAGA,SZT,ZL].join('|')+')(?:\\s+|$))+$','i'),SZTUKI=new RegExp('^'+SZT,'i'),ZAMOW=new RegExp('^(?:'+WAGA+'\\s+)?'+SZT+'\\s+'+ZL+'$','im'),WAGI=new RegExp('^'+WAGA+'$','i');
export const zamowienie=t=>!START.test(t)&&ZAMOW.test(String(t??'').replace(/[\u00a0\t]/g,' ').replace(/ *\r?\n */g,'\n'));
function zZamowienia(a){ // linie → „nazwa waga”
  const od=a.findIndex(l=>/^twoje zam[oó]wienie/i.test(l)),out=[];let n=[];
  for(const l of a.slice(od+1)){
    if(KONIEC.test(l))break;
    if(!DANE.test(l)){if(!/^\S*\d{5,}\S*$|^\d{1,2}:\d{2}\b/.test(l))n.push(l);continue}
    if(!n.length)continue; // druga linia z danymi tej samej pozycji albo początek listy ucięty na zrzucie
    const w=l.match(new RegExp(WAGA,'i')),x=n.slice(-2).join(' ').replace(/\s*(\.{2,}|…)$/,'');n=[];
    if(litery(x)>2&&!POMIN.test(x))out.push(x+(w&&!x.includes(w[0])?' '+w[0]:''))}
  return out;
}
export function zrzut(l){ // kawałki tekstu z położeniem → tekst samej listy albo '', gdy to nie zamówienie. Odpadają napisy z opakowań na miniaturach, nagłówek i przyciski
  const lewa=q=>q.x-q.w/2,W=q=>q.y-Math.tan(q.kat||0)*q.x,szt=l.filter(q=>SZTUKI.test(q.t)),obok=(q,p)=>Math.abs(W(q)-W(p))<p.h*.6;
  if(!szt.length||!szt.some(q=>ZAMOW.test(q.t)||l.some(p=>p!==q&&p.x>q.x&&obok(p,q)&&new RegExp('^'+ZL+'$','i').test(p.t))))return'';
  const wagi=szt.map(q=>l.find(p=>p.x<q.x&&obok(p,q)&&WAGI.test(p.t))).filter(Boolean);if(!wagi.length)return'';
  const med=a=>a.sort((x,y)=>x-y)[a.length>>1],kol=med(wagi.map(lewa)),h=med(szt.map(q=>q.h)),out=[]; // nazwy i wagi stoją w jednej kolumnie, zdjęcia na lewo od niej
  const nazwy=l.filter(q=>Math.abs(lewa(q)-kol)<h*.7&&!szt.some(s=>obok(q,s))).sort((x,y)=>W(y)-W(x));
  for(const s of szt.sort((x,y)=>W(x)-W(y))){const n=[];let y=W(s),max=2.9; // pod nazwą w jednej linii zostaje pusta druga, więc pierwsza przerwa bywa większa
    for(const q of nazwy){if(W(q)>y)continue;if(y-W(q)>h*max)break;n.unshift(q.t);y=W(q);max=1.7}
    const w=wagi.find(p=>obok(p,s))||l.find(p=>obok(p,s)&&/^1[1I|]$/.test(p.t)); // „1 l” czytnik widzi jako „11”
    if(n.length)out.push(...n,(w?w.t.replace(/^1[1I|]$/,'1 l')+' ':'')+s.t)}
  return out.join('\n');
}
export function pozycje(t){ // nazwy produktów w kolejności z paragonu, bez rabatów, kaucji, podatku i płatności
  if(zamowienie(t)){const z=zZamowienia(linie(t));if(z.length)return z}
  const a=linie(t),od=a.findIndex(l=>START.test(l)),out=[];
  a.forEach((l,i)=>{
    if(i<=od||POMIN.test(l)||FIRMA.test(l))return;
    const n=nazwa(l);if(litery(n)<3||/^\d{4}-\d{2}-\d{2}|^\d{2}[.-]\d{2}[.-]\d{4}/.test(n))return;
    out.push({i,n})});
  const kon=a.findIndex((l,i)=>i>od&&KONIEC.test(l)&&i>(out[0]?out[0].i:0));
  return out.filter(x=>kon<0||x.i<kon).map(x=>x.n);
}
export function dataZakupow(t){ // 'RRRR-MM-DD' z paragonu albo ''
  const s=String(t??''),a=s.match(/\b(20\d\d)[-.\/](\d\d)[-.\/](\d\d)\b/),b=s.match(/\b(\d\d)[-.\/](\d\d)[-.\/](20\d\d)\b/),[y,m,d]=a?a.slice(1):b?[b[3],b[2],b[1]]:[];
  return y&&+m>0&&+m<13&&+d>0&&+d<32?y+'-'+m+'-'+d:'';
}

/* ---------- skróty z kas ---------- */
// zlepki: „SerekWanil200g” → „Serek Wanil 200g”
const rozetnij=s=>s.replace(/([a-ząćęłńóśźż])([A-ZĄĆĘŁŃÓŚŹŻ])/g,'$1 $2').replace(/([A-ZĄĆĘŁŃÓŚŹŻ])([A-ZĄĆĘŁŃÓŚŹŻ][a-ząćęłńóśźż])/g,'$1 $2').replace(/([A-Za-ząćęłńóśźż])(\d)/g,'$1 $2');
// frazy: po kolei, zanim nazwa zostanie pocięta na słowa
const FRAZY=[
  // surowe mięso; plastry, wędzone i pieczone zostają, jak są
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))((kos|pask|mies|swiez|kawal)\w*\s+)*f[i1l]l?(et)?\w{0,3}\s+(z\s+)?(pie\w*\s+)?(z\s+)?ku\w*/,'piers z kurczaka surowa'],
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))kur\w*\s+(z\s+)?(filet\w*|piers\w*)(\s+z)?(\s+piers\w*)?/,'piers z kurczaka surowa'],
  [/^(?!.*(plast|wedz|piecz|kanap|grill|panier))((kos|pask|mies|swiez|kawal)\w*\s+)*fil?(et)?\w{0,3}\s+(z\s+)?(pie\w*\s+)?(z\s+)?ind\w*/,'filet z indyka'],
  [/\bser(ek)?\s*[wli]iej\w*(?=\s|$)|\bserek\s*[wli](?=\s(?!plas)|\s*\d|$)|\bser\s*[wli](?=\s*\d|\s*$)/,'serek wiejski'],
  [/\bjog\w*\s+p(it\w*)?\s+/,'jogurt pitny '],
  [/\bnap\w*\s+ener\w*/,'napoj energetyczny'],
  [/^(bio\s+|wm\s+)*jaj(a|ka)\b(?!.*(przep|czek|niesp|kinder)).*/,'jajko'],
  [/\bpom\w*\s+(cherr|kokt?\b|koktaj|daktyl|galaz|gal\b)\w*.*/,'pomidory koktajlowe'],
  [/\bpom\w*\s+mal\w*.*/,'pomidor malinowy'],
  [/\bziem\w*\s+sl\w*(\s+bat\w*)?|^bat[ae]t\w*/,'bataty'],
  [/^(filet\s+|mies\w*\s+z\s+)?ud(o|a|ka|ko|ziec)\w*\s+(z\s+)?ku\w*/,'udko z kurczaka'],
  [/\bcam\w*\b(?=.*\b(turek|sos|zur|natur|mle))|\bcamem\w*/,'camembert'],
  [/\bwoda\s+(.*\s)?(n\s?gaz|niegaz|zrodl|zr)\w*.*/,'woda niegazowana'],
  [/\bwoda\s+(.*\s)?m?\s?gaz\w*.*/,'woda gazowana'],
  [/\bwoda\s+min\w*.*/,'woda mineralna'],
  [/\bnap\w*\s+gaz\w*/,'napoj gazowany'],
  [/\b(b|bez)\s?(\/\s?)?lak\w*|\bb\/?la?\b/,'bez laktozy'],
  [/\bmle\w*\s+dol\w*/,'mleczna dolina'],
  [/\bmroz\w*\s+kra?(in\w*)?\b/,'mrozone mrozna kraina'],
  [/\bna(s|sz|sza)?\s+spiz\w*/,'nasza spizarnia'],
  [/\bgo\s?act\w*/,'go active'],
  [/\bgus(to)?\s?bel?\w*|\bgb\b/,'gustobello'],
  [/\bplon\w*\s+nat\w*/,'plony natury'],
  [/\bnic nac\w*/,'nic nacs'],
  [/^(gum\w*\s+(do\s+)?(zuc\w*\s+)?)?(orbit|airwa\w*|winterfresh|wintefresh|mentos gum|orb)\b.*/,'guma do zucia bez cukru'],
  [/^gum[ay]?\s+(do\s+)?zuc\w*.*/,'guma do zucia bez cukru'],
  [/^(piwo?\s+)?(lech|tyskie|zywiec|zywie|perla|per|carlsberg|heineken|okocim|okoci|zubr|harnas|kustosz|namyslow|paulaner|desperados|somersby|redds|warka|amber|kasztelan|ksiazece|lomza|miloslaw|corona|budweiser|stella)\b(?!.*(wod|zdroj|zd\b|\bzr))/,'piwo $2'],
  [/^(piwo?\b.*)(\b0[.,]?0?\s?%|\b0[.,]0\b|\bbz?w\b|\bbb?z\b|bezalk\w*|\bper\s?0\b).*/,'piwo bezalkoholowe'],
  [/^piwo\b(?!\s+bezalk).*/,'piwo'],
  [/^(wodka|soplica|sopli)\b.*/,'wodka'],
  [/^ser\s+(?=(mozz|moz\b|ricot|mascar|parmez|pecor|halloum|camem|cam\b|brie|burrat))/,''],
  [/^papr\w*\s+(slod\w*\s+)?zolt\w*(?!.*(miel|kamis|kons|prym)).*/,'papryka zolta'],
  [/^papr\w*\s+(slod\w*\s+)?ziel\w*(?!.*(miel|kamis|kons|prym)).*/,'papryka zielona'],
  [/^papr\w*\s+(slod\w*\s+)?(czer|szp|pomar|ram|luz|kg)\w*(?!.*(miel|kamis|kons|prym)).*/,'papryka czerwona'],
  [/^(przyp\w*|przy|prz)\s+(?=(papr|cyn|czos|maje|bazy|imb|kurk|oreg|tym|piep|gozd|lisc|kmin))/,''],
  [/^(?!.*(mlek|latte|napoj|ice|rozp|lod))(\w+\s+){0,2}kawa\b.*(miel|ziarn|mie\b|tchi|jacobs|lavaz).*/,'kawa czarna'],
  [/\bser(ek)?\s+masc\w*/,'mascarpone'],
  [/^donut\w*/,'paczek'],
  [/^paczek\b.*/,'paczek'],
  [/^(desper\w*|redds?)\b.*/,'piwo'],
  [/^(woda\s+)?(polaris|zywiec|cisowian\w*|muszyn\w*|naleczow\w*|kropla|primavera|saguaro)\b.*\b(n\s?gaz|ngaz|niegaz)\w*.*/,'woda niegazowana'],
  [/^bk\s+/,'lody '],
  [/\bow(o|oc)\s+(?=les)/,'owoce '],[/^kru\s+/,''],
  [/\bsyr(op)?\b/,'syrop'],
  [/\bw\s+c(i|z)\w*\s+czek\w*/,'w czekoladzie'],
  [/^zurawina\s+do\b.*/,'sos zurawinowy'],
  [/\bkon(s|serw\w*)?\s+pol\w*/,'w syropie'],
  [/^\w?schi?l?acciat\w*/,'focaccia'],
  [/\bkmin\w*\s+rzym\w*.*/,'kumin'],
  [/\bhazelnut\w*/,'orzechami laskowymi'],
  [/^sol\s+(mor|kam|kuch|jod|warz|hima)\w*.*/,'sol'],
  [/^(mix|miks)\s+salat?\b.*/,'mix salat'],
  [/\bmr\s+kraina\b/,'mrozona mrozna kraina'],
  [/^filet\s+kur\w*\s+me\b.*/,'piers z kurczaka surowa'],
  [/^(serca?|serduszk\w*)\s+(z\s+)?k\w*.*/,'serca drobiowe'],
  [/^nap\b/,'napoj'],
  [/\bmieso\s+miel\w*\s+(z\s+)?(sz\w*|szynk\w*)/,'mieso mielone z szynki'],
  [/\bsniet?m?\b/,'smietankowy'],
  [/\bcukier\s+krysz\w*.*/,'cukier bialy'],
  [/\b(serek|ser)\s+al(mett?e?|me|met)\b/,'serek almette'],
  [/\bsere\s+al\w*/,'serek almette'],
  [/\bjabl\w* (gala|ligol|golden|jonagol\w*|szampion|champion|lobo|gloster|idared)\b.*/,'jablko'],
  [/\bnap\w*\s+(gaz\w*\s+)?(?=(coca|cola|pepsi|fanta|sprite|mirinda|7up|dr pep|arizona|kinley|schwep|oshee|tymbark|lipton))/,''],
  [/\bcoca\s*cola\b|\bcocacola\b/,'coca cola'],
  [/\blimetk\w*/,'limonka'],
  [/\bkaki\b.*/,'persymona kaki'],
  [/\bavocado\b/,'awokado'],
  [/^wm\s+b\/hot|^b\/hot/,'bulki hot'],
  [/\bole\w*\s+(?=(enj|kab|szyn|kiel|paro|sala|krak))/,'olewnik '],
  [/^fil\w*\s+w\s+(sos\w*\s+)?s[mw]\w+/,'filety sledziowe w smietanie'],
  [/\bow\s+(?=(xxl|mix)\b)/,'owocowy '],
  [/\b(cukierk\w*|cuk)\s+krowk\w*/,'krowki'],
  [/\bpla(st|s)\w*\.?\s+edam\w*/,'edam plastry'],
  [/\bizot\b/,'izotoniczny'],
  [/^(mel\w*\s+)?skrob\w*\s+zie\w*/,'skrobia ziemniaczana'],
  [/\bfint(es)+\b/,'fitness'],
  [/\bhp\b/,'high protein']];
const SKROTY={bat:'baton',ener:'energetyczny',orz:'orzechy',makad:'makadamia',wysokobia:'wysokobialkowy',wysokobialk:'wysokobialkowy',polt:'poltlusty',poltl:'poltlusty',
  nat:'naturalny',natu:'naturalny',natur:'naturalny',wan:'wanilia',stra:'stracciatella',stracc:'stracciatella',nies:'niesolone',praz:'prazone',lusk:'luskane',smiet:'smietana',paro:'parowki',krok:'krokiety',piecz:'pieczarki',
  bocz:'boczek',wedz:'wedzony',pekin:'pekinska',mak:'makaron',pom:'pomidory',tlocz:'tloczony',ziel:'zielone',kisz:'kiszone',amer:'amerykanska',pelnoziar:'pelnoziarnisty',owoc:'owocowy',miel:'mielona',
  daw:'dawtona',sl:'slodki',mroz:'mrozone',wol:'wolowe',wp:'wieprzowe',wiep:'wieprzowe',wieprz:'wieprzowe',jaja:'jajko',jajka:'jajko',grapefruit:'grejpfrut',banany:'banan',pomidorki:'pomidory',
  // częste ucięcia z publicznych paragonów (22 gru 2026)
  pud:'pudding',budy:'budyn',bud:'budyn',piw:'piwo',ows:'owsiane',ogk:'ogorki',og:'ogorki',ogo:'ogorki',chl:'chleb',chle:'chleb',bul:'bulka',bulk:'bulka',her:'herbata',herb:'herbata',kiel:'kielbasa',par:'parowki',parow:'parowki',
  szyn:'szynka',szynk:'szynka',konc:'koncentrat',przyp:'przyprawa',przypr:'przyprawa',przy:'przyprawa',prz:'przyprawa',majer:'majeranek',majera:'majeranek',mozz:'mozzarella',moz:'mozzarella',mig:'migdaly',zur:'zurawina',jag:'jagoda',brz:'brzoskwinia',
  brzosk:'brzoskwinia',man:'mango',mar:'marakuja',tru:'truskawka',trus:'truskawka',trusk:'truskawka',wis:'wisnia',mal:'malina',kar:'karmel',karm:'karmel',cze:'czekolada',czeko:'czekolada',kaban:'kabanosy',poledw:'poledwica',poled:'poledwica',
  psz:'pszenny',pszen:'pszenny',zyt:'zytni',kap:'kapusta',kapus:'kapusta',crois:'croissant',cias:'ciastka',ciast:'ciastka',czos:'czosnek',winogr:'winogrona',grapef:'grejpfrut',grejp:'grejpfrut',gru:'gruszka',grusz:'gruszka',warz:'warzywa',owoc:'owocowy',
  makar:'makaron',makr:'makaron',spag:'spaghetti',ket:'ketchup',ketch:'ketchup',maj:'majonez',smiet:'smietana',oliw:'oliwa',ole:'olej',sled:'sledz',sledzie:'sledz',losos:'losos',los:'losos',pstr:'pstrag',tuncz:'tunczyk',krew:'krewetki',krewet:'krewetki',
  gorz:'gorzka',gorzk:'gorzka',mlecz:'mleczna',pomar:'pomarancza',mandar:'mandarynka',cytr:'cytryna',soczew:'soczewica',ciec:'ciecierzyca',ciecierz:'ciecierzyca',fasol:'fasola',kuk:'kukurydziane',kukur:'kukurydza',orzesz:'orzeszki',slon:'slonecznik',
  zap:'zapiekanka',pasz:'pasztet',paszt:'pasztet',paszte:'pasztet',salat:'salata',gra:'granat',nekt:'nektarynka',zer:'zero',prot:'proteinowy',protein:'proteinowy',pure:'pure',twar:'twarog',plast:'plastry',plas:'plastry',kaw:'kawa',
  miel:'mielona',ryzb:'ryz',wanilin:'wanilinowy',polbag:'polbagietka',tortil:'tortilla',lod:'lody',czosnkow:'czosnkowy',batonik:'baton',bato:'baton',cr:'cream',milc:'milk',gv:'go vege',kw:'kraina wedlin',mk:'mrozna kraina',ns:'nasza spizarnia',
  sw:'swiezy',jog:'jogurt',czek:'czekolada',kurcz:'kurczaka',kurc:'kurczaka',ku:'kurczaka',zytn:'zytni',gorsk:'gorskie',
  // skróty wyuczone z rozszyfrowanych nazw, w tym marki
  gaz:'gazowany',jab:'jablko',jabl:'jablko',lak:'laktozy',lekk:'lekki',slas:'slaska',pomid:'pomidory',cam:'camembert',kokt:'koktajlowy',grycz:'gryczany',fus:'fusilli',truf:'truflowe',crun:'crunchips',hom:'homogenizowany',homo:'homogenizowany',owsia:'owsiane',papr:'papryka',ziemn:'ziemniaki',sky:'skyr',almet:'almette',
  bak:'bakador',bakdor:'bakador',delik:'delikate',kam:'kamis',kami:'kamis',fru:'fruvita',fruv:'fruvita',gb:'gustobello',gus:'gustobello',swiat:'swiatowid',swi:'swiatowid',pry:'prymat',prym:'prymat',piat:'piatnica',krain:'kraina',vita:'vitanella',laysy:'lays'};
// marka pomaga wybrać między podobnymi produktami, ale nie mówi, co to jest: waży mało
const MARKA=/^(bakador|delikate|kamis|fruvita|gustobello|swiatowid|prymat|piatnica|vitanella|pilos|pikok|alesto|solevita|freshona|lisner|sokolow|morliny|olewnik|tarczynski|winiary|knorr|lubella|mlekovita|mlekpol|bakoma|zott|danone|hochland|president|turek|dawtona|pudliszki|hortex|tymbark|wedel|wawel|milka|lindt|goplana|lajkonik|felix|kupiec|sonko|marinero|culineo|oskroba|dilmah|lipton|tetley|podravka|appetita|carrefour|kania|combino|snack|baresa|italiamo|favorina|bellarom)\w?$/;
// marki i dopiski, których nie ma w nazwach w bazie: usuwane, gdy zostaje choć jedno inne słowo
const MARKI=new Set(['oetker','dr','gusep','tao','dor','luk','pus','pet','but','dz','klc','kfav','pilos','premium','mojk','l','sam','flex','zos','lisn','fr','k','m','pi','kot','wm','sc','mc','bk','bs','hoa','och','xlvf','vf','xl','kfav','kbio','drs','lis','kno','n','p','b','g','c','t','u','r','x','d','e','h','j']);
// słowa z paragonu, które nic nie mówią o produkcie (spójniki, marki sklepów, odmiany, „świeże”, „luz”)
const STOP=new Set(['z','w','i','na','do','o','a','s','luz','kg','szt','uht','auch','auchan','alesto','ektos','laciate','kraina','wedlin','extra','ekstra','swiezy','swieza','swieze','myta','myte','myty','szklarniowe','szklarniowy','gruntowe','gruntowy','jadalne','krajowe','krajowy','chiquita','konferencja','klasa','pol','pols','polski','polska','polskie','krajowa','dojrzale','dojrzaly','wczesne','wczesn','mlody','mloda','mlode','jad','opa','opak','opakowanie','pak','pakg','vac','wac','meg','mega','sztuka','sztuki','peczek','kisc','szk','szkl','szklar','grunt','gruntow','dlu','dlugi','krotk','krot','maxi','torebce','torebka','sloik','puszka','pet','nowy','nowa','xxl','xl','kl','eop','rte','des','deserowe','mix','duzy','duza','duze','maly','mala','male','wielkopolska','packh','lodowa']);
// słowa z początku nazwy, które nie są produktem: idą na koniec („High Protein jogurt” to jogurt)
const DOPISEK=new Set(['high','protein','proteinowy','eko','bio','mini','maxi','big','xxl','light','vege','wege','vegan']);
// krótkie, ale całe słowa: „mus” to nie „musli”, „ser” to nie „serek”
const CALE=new Set(['mus','sok','ser','ryz','por','rum','gin','lody','woda','kawa','miod','piwo','wino','olej','maka','kasza','maslo','mleko']);
// stan, którego nie ma na paragonie, a który zmienia produkt: „Pomidory” to nie „Pomidory suszone”
const STAN=/^(susz|maryn|chips|skork|syrop|puszk|proszk|kandyz|konserw|kisz|prepar|granul|instant)/,STAN2=/^(smaz|piecz|panier|gotowan|ugotowan|wedzon|dusz|grill|mrozon)/;
// kolor i odmiana ważą mniej niż sama rzecz: „Cebula czerwona” to przede wszystkim cebula
const KOLOR=/^(czerwon|zolt|bial|zielon|czarn|fiolet|rozow)/;
// typowe pomyłki czytnika zdjęć: 0 w środku słowa, ł czytane jako t, W jako u, M jako N
const popraw=s=>s.replace(/^t(?=oso[sś])/i,'ł').replace(/^(jab|migda|mas|broku)t(?=[kyo]|\b)/i,'$1ł').replace(/(\s)f[1l](?=\s+pie)/i,'$1fi').replace(/[×✕]/g,'x').replace(/([a-zA-Z]{2})0(?=[a-zA-Z]{2})/g,'$1o').replace(/^Tu(?=a)/,'Tw').replace(/(^|[^a-ząćęłńóśźż])m[ąĄ]k(?![a-ząćęłńóśźż])/gi,'$1mąka').replace(/prosz(ek)?do(?=[A-Z])/,'proszek do ').replace(/^(Orz)N(?=ak)/,'$1M')
  .replace(/([a-z])a?[tł]y[tł]usk/i,'$1ałyŁusk').replace(/o[.,]5\W?/i,' ');
// tłuszcz bez znaku procentu: „Mleko UHT 1,5 1L” to 1,5%, „SmietMlDol 12 330g” to 12%
const procent=t=>t.replace(/\bmleko\b.*/,m=>m.replace(/ (0[.,]5|1[.,]5|2|3[.,]2)(?= |$)(?! ?(g|kg|ml|l|x|szt|%)\b)/,' $1%')).replace(/\bsmietan.*/,m=>m.replace(/ (9|10|12|18|22|30|36)(?= |$)(?! ?(g|kg|ml|l|x|szt|%)\b)/,' $1%'));
export function rozwin(n){
  let t=nz(rozetnij(popraw(n))).replace(/[.,/](?=\D|$)/g,' ').replace(/([a-z])\.(?=\d)/g,'$1 ').replace(/\s+/g,' ').trim();for(const[re,na]of FRAZY)t=t.replace(re,na);
  const w=t.split(' ').map(x=>SKROTY[x]||x),b=w.filter(x=>!MARKI.has(x));
  return procent((b.some(x=>/[a-z]{3}/.test(x))?b:w).join(' '));
}
/* chemia, kosmetyki, karma, prasa: na ekranie sprawdzenia odłożone na bok, nie wyrzucone */
const NIEJ=new RegExp('^('+[
  // worki, folie, dom
  'work(i|ow)?','wor(ek)?\\b','(jan|paclan|grosik) wor','wielokrotka torb','puzzle','torb','reklamow','siatk','kaucj','opakow','butel\\w* (zwr|kauc|0)','but (plast|zwr)','puszka (kauc|zwr)','kubek','kubekt','patelni','garnek','choink','lampk','fol\\w*\\s?(alum|spoz|ochr)','folia? ?alu','wkret','tasm\\w* (pak|mal)','czajnik','baterie','podpalk?a?','naklejk','podkladk','zelazko','benzyna','b.benz','b ben','on ben','trawa pamp','kwiat','bukiet','roz[ay] ciet','znicz','swiec[ae]\\b','wieszak','skarpet','rajstop','bluz','karta pod','dolad','gazet','czasop','ostrz','wycisk',
  // chemia
  'domestos','ludwik','fairy','lenor','persil','vizir','ariel','perwol','lovela','kret\\b','cif\\b','bref','ajax','sidolux','ace\\b','finish','somat','calgon','vanish','woolite','silan','mr magic','tabl\\w* do','kaps(ul\\w*)?\\s+(do|viz|ariel|pran|kolor|uniw)','prosz\\w* (do pran|lovel|ultr|viz|per|kol)','plyn\\b','zel\\s?udroz','zel (p|do|int|nivea|old|isana|palm)','krazki','sasz zapach','wklad','wkl filtr','czyscik','zmywak','gabk','scier','sciecz','mgielk','eden fresh',
  // higiena, kosmetyki, apteka
  'rec\\w* (pap|kuch|mill|qu|meg|queen)','recz\\w* (qu|meg|pap)','rek\\w* (nit|lat|jed|jedn|win)','k recz','pampers','pas\\w* (elmex|colg|sens\\s?\\d)','bat\\w* energ\\w* max','krem ?d ','l & m','podp\\w* fres','sadz\\w*\\s+warz','dada\\b','maszynk','gol\\w* be','be ?beaut','isana','nivea','ziaja','listerine','pantene','elseve','garnier','rimmel','eveline','colgate','oral b','elmex','prokudent','yope','old spice','rexona','dove','gillette','bella (perf|podp|pant|pan|cot|happy)','perf\\w* podp','always','naturella','tampax','cleanic','bobini','alouette','fusswohl','biotaniqe','neboa','pasta? (elmex|colg|blend|do zeb|sens|prosz)','past\\w* do z','szczot','szamp','patyczk','wykalacz','bater','platki (kosm|be|baw)','krem (do |niv|naw)','lekki krem','mleczko (do|czys)','woda (utlen|toal|perf|dest|demin|kol)','skin ?care','perfumy','edt\\b','edp\\b','viscoplast','strepsils','hirudoid','reparil','apap','ibup','wkladki','poduszk','chust?\\b','chus\\w*','przysm','wax\\b',
  // zwierzęta, papierosy
  'karma','purina','gourmet (del|gold|perl|cat)','felix(?! (past|orz|czip|praz|pist|migd|nerk|mix))','whiskas','pedigree','sheba','winston\\b','marlboro','camel\\b','chesterf','lm\\b','l&m','pap green','terea','paclan','akryl','maska','maseczk','ceratk','heets','glo\\b','velo\\b','zapaln'].join('|')
  +')|\\b(plyn (do|wc|d\\/|cz|cl|sid|lud|len|uniw)|proszek do pr|coccolino|pap\\w* (toal|do p|d p|queen|kuch|higien)|papier(?! ryz)|k recznik|recznik|serwetk|zmywak|gabk|gabeczk|scierecz|scierk|szampon|mydl|dezod|antyp|szczotecz|podpask|tampon|pieluch|wacik|golark|zarowk|znicz|zapalni|zapalk|papieros|zwirek|whiskas|pedigree|felix (kar|sasz|kot|mok)|doniczk[ai]|dlugop|zeszyt|prezerw|durex|odswiezacz|zapachow|nitryl|lateks|malarsk|pakow[ae]|sam ?rozm|na smieci|balsam|spraye?|tusz do|kosmet|udroz|nitr zos)|chustecz|do (pran|zmyw|naczyn|nacz|zeb|rak\\b|twarz|ciala|wlos|mycia|myc\\b|szyb|podlog|czysz|kapiel|golen|butow|plukan|higien|wc|szafy|spr)|d\\/(czosnku|noz|wc|ciala)');
export const nieJedzenie=n=>NIEJ.test(nz(rozetnij(n)).replace(/[.\-]/g,' ').replace(/\s+/g,' ').trim());
/* wielkość jednej sztuki z nazwy, g albo ml: „72g” 72, „0,5l” 500, „3x34g” 34, „1kg” 1000; bez niej 0 */
export function sztuka(n){
  const m=String(n).match(/(?:\d+\s*[xX×*]\s*)?(\d+(?:[.,]\d+)?)\s*([kK]?[gG]|[mM]?[lL])(?![a-ząćęłńóśźż%])/);if(!m)return 0;
  const v=parseFloat(m[1].replace(',','.')),u=m[2].toLowerCase(),g=u==='kg'||u==='l'?v*1000:v;return g>=5&&g<=5000?Math.round(g):0;
}

/* ---------- dopasowanie do produktów ---------- */
function slowa(s,par){ // słowa nazwy bez polskich znaków; par: nazwa z paragonu (bez liczb i słów bez znaczenia)
  let t=nz(s).replace(/#/g,'a').replace(/(\d+)[.,](\d+)\s*%/g,' $1.$2% ').replace(/(^|[^\d.])(\d+)\s*%/g,'$1 $2% ').replace(/\d+([.,]\d+)?\s*(g|kg|ml|l|szt)\b/g,' ').replace(/\b\d+x\d*\b/g,' ')
    .replace(/(\d)\.(\d)/g,'$1D$2').replace(/[^a-zA-Z0-9%]+/g,' ').replace(/(\d)D(\d)/g,'$1.$2').trim().split(' ').filter(Boolean);
  return par?t.filter(x=>!/^\d+$/.test(x)&&!STOP.has(x)):t;
}
export function lev(a,b){let p=Array.from({length:b.length+1},(_,j)=>j);
  for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}
  return p[b.length]}
const rdz=t=>t.length>=5?t.replace(/(ami|ach|owie|y|i|a|e|o|u)$/,''):t;
const rdzP=t=>t.length>=4?t.replace(/(owego|owej|owych|owym|owe|owa|ego|emu|ich|ych|ymi|ym|im|ie|ej|ow|ami|ach|om|em|a|u|y|i|e|o)$/,''):t;
const DRUGI=/^(light|lekk|zero|0%|bezalk|weg|wega|bezcuk|kids|slodz|instant|mielon)/; // odmiana, o której paragon by wspomniał
function zgoda(r,c){ // na ile słowo z paragonu r pasuje do słowa produktu c, 0..1
  if(r===c)return 1;
  if(r.length>=5&&c.length>=5&&rdz(r)===rdz(c))return .97;
  if(r.length>=4&&c.length>=4){const a=rdzP(r);if(a.length>=3&&a===rdzP(c))return .96}
  if(CALE.has(r))return 0;
  if(r.length>=2&&c.startsWith(r))return r.length>=3?.95:.6;
  if(r.length>=5||r.length===4&&c.length<=6){if(lev(r,c.slice(0,r.length))<=1)return .75;if(r.length>=6&&Math.abs(r.length-c.length)<=2&&lev(r,c)<=2)return .7}
  if(c.length>=3&&r.startsWith(c)&&c.length>=r.length-2)return .8;
  return 0;
}
/* listy: [[produkty, premia], ...]. Produkt: {name, n?}; n (nz) może mieć po nazwie dodatkowe polskie słowa.
   Marka z nawiasu i dodatkowe słowa pomagają trafić, ale ich brak na paragonie nie szkodzi. */
export function indeks(listy){
  const P=[],T=new Map,H=new Map,N=new Map,by={};
  for(const[l,pr]of listy)for(const f of l){
    const id=P.length,g=slowa(f.name.replace(/\([^)]*\)/g,' ')),x=slowa((f.name.match(/\(([^)]*)\)/)||[])[1]||'');
    if(f.n){const k=nz(f.name).length;if(f.n.length>k)x.push(...slowa(f.n.slice(k)))}
    P.push({f,g,x,pr});if(!N.has(f.name))N.set(f.name,f);
    for(const w of new Set([...g,...x])){let p=T.get(w);if(!p)T.set(w,p=[]);p.push(id)}
    if(g[0])H.set(g[0],(H.get(g[0])||0)+1)}
  for(const[w,p]of T)(by[w[0]]=by[w[0]]||[]).push([w,p,H.get(w)||0]); // [słowo, produkty, ile nazw się od niego zaczyna]
  for(const x of P)x.gl=H.get(x.g[0])||0; // ile produktów zaczyna się od tego samego słowa: „Sałatka z ogórków” to sałatka, nie ogórki
  return{P,by,N,a:new Float32Array(P.length),b:new Float32Array(P.length)};
}
// słownik całych nazw: ta sama nazwa (bez wagi) albo różnica jednej litery w długiej
const zapis=n=>nz(n).replace(/\d+([.,]\d+)?\s*(-\s*\d+)?\s*(kg|g|ml|l|szt|tb)\b.*/,'').replace(/\b(luz|szt|kg)\b|luz$/g,'').replace(/[^a-z0-9]/g,'');
const SLOWNIK=new Map;for(const l of NAZWY.split('\n')){const[f,k]=l.split('|');for(const x of k.split(' '))SLOWNIK.set(x,f)}
function zeSlownika(n){const k=zapis(n),f=SLOWNIK.get(k);if(f||k.length<9)return f;
  for(const[q,g]of SLOWNIK)if(q.length>8&&q[0]===k[0]&&Math.abs(q.length-k.length)<2&&cyfry(q)===cyfry(k)&&lev(q,k)===1)return g}
const GLOWNE=40;
const inne=(a,b)=>Math.abs(a-b)>25&&Math.max(a,b)>1.5*Math.min(a,b); // kalorie z innej półki
const bezPowt=(out,k)=>{const byl=new Set;return out.filter(o=>{const q=nz(o.f.name.replace(/\([^)]*\)/g,'')).trim();return!byl.has(q)&&byl.add(q)}).slice(0,k)};
export function dopasuj(n,ix,k=3){ // [{f, s}], najlepsze pierwsze, bez powtórzonych nazw
  const t=rozwin(n),R=slowa(t,1);if(!R.length)return[];
  for(let i=R.length;i>1&&DOPISEK.has(R[0]);i--)R.push(R.shift());
  // główne słowo: pierwsze, od którego zaczyna się dość nazw w bazie („Princes tuńczyk” to tuńczyk)
  const {P,by,a,b}=ix,znane=[],zero=/\b(zero|bez cukru|light|b\/c)\b/.test(t)||/[a-z]0\b/.test(t),ile=R.map((r,z)=>{let s=0;for(const[w,,h]of by[r[0]]||[]){const v=zgoda(r,w);if(v>=.7)znane[z]=1;if(h&&v>=.9)s+=h}return s}),mx=Math.max(...ile),g0=Math.max(0,ile.findIndex((x,i)=>x>=mx*.1&&x>0&&!DOPISEK.has(R[i])));
  const W=R.map((r,i)=>r.length*(i===g0?1.6:KOLOR.test(r)?.5:MARKA.test(r)?.25:znane[i]?1:.4)),sum=W.reduce((x,y)=>x+y,0),ruszone=[],gr=grp(R.join(' '));
  // zgrubnie: suma najlepszych zgodności słów z całej bazy
  R.forEach((r,i)=>{const q=[];
    for(const[w,p]of by[r[0]]||[]){const v=zgoda(r,w);if(v)for(const id of p){if(!b[id])q.push(id);if(b[id]<v)b[id]=v}}
    for(const id of q){if(!a[id])ruszone.push(id);a[id]+=b[id]*W[i];b[id]=0}});
  const c=ruszone.map(id=>[a[id]/sum-.025*Math.max(0,P[id].g.length-R.length)+P[id].pr,id]).sort((x,y)=>y[0]-x[0]).slice(0,200);for(const id of ruszone)a[id]=0;
  // dokładnie: jedno słowo produktu tylko raz, główne słowo najważniejsze, kara za słowa produktu, których nie ma na paragonie, i za inną grupę
  const out=[];
  for(const[,id]of c){const x=P[id],u=new Set;let s=0,p1=0,obc=0;
    R.forEach((r,i)=>{let m=0,z=-1;x.g.forEach((w,j)=>{if(!u.has(j)&&w[0]===r[0]){const v=zgoda(r,w);if(v>m){m=v;z=j}}});
      if(z>=0)u.add(z);if(m<.8)for(const w of x.x)if(w[0]===r[0]){const v=.8*zgoda(r,w);if(v>m)m=v}
      s+=m*W[i];if(i===g0){p1=m;obc=z<0}}); // obc: główne słowo tylko w dopisanych polskich słowach
    if(p1<.6){if(R.length<2||s/sum<.4)continue;s=Math.min(s-.25*W[g0],.45*sum)}
    const q=x.q??=grp(x.f.name),st=x.g.reduce((m,w,j)=>u.has(j)?m:Math.max(m,STAN.test(w)?.3:STAN2.test(w)||DRUGI.test(w)?.08:0),0);
    out.push({f:x.f,s:s/sum-.025*Math.max(0,x.g.length-u.size)+x.pr+(u.has(0)?.03:0)-(gr&&q&&gr!==q?.12:0)-(obc?.05:0)-st-(!u.has(0)&&x.gl>=GLOWNE&&x.g.length>1&&!DOPISEK.has(x.g[0])?.12:0)-(zero&&x.f.kcal>12&&x.f.kcal<70&&!/zero|bez ?cukr|light|0%/.test(nz(x.f.name))?.2:0),g:u.has(0),pewny:x.pr>0,wl:x.pr>.1})}
  out.sort((x,y)=>y.s-x.s);
  // kalorie, które mocno odstają od podobnych produktów, to zwykle błąd w bazie albo inna rzecz o tej samej nazwie
  const bl=out.filter(o=>o.g&&o.s>=out[0].s-.2).slice(0,15),kc=bl.map(o=>o.f.kcal).sort((x,y)=>x-y),md=kc[kc.length>>1];
  if(bl.length>3){for(const o of bl)if(!o.pewny&&inne(o.f.kcal,md))o.s-=.1;out.sort((x,y)=>y.s-x.s)}
  const zn=ix.N.get(zeSlownika(n)||'');if(zn&&!(out[0]&&out[0].wl&&out[0].s>=PEWNE)){const i=out.findIndex(o=>o.f===zn);if(i>=0)out.splice(i,1);out.unshift({f:zn,s:1});return bezPowt(out,k)}
  if(out[0])out[0].spor=out.slice(1,6).some(o=>o.s>=out[0].s-.05&&inne(o.f.kcal,out[0].f.kcal));
  return bezPowt(out,k);
}

/* Zamówienie podaje pełną nazwę z marką i wagą, a nie skrót z kasy, więc liczy się, ile rzadkich słów („Flamin Hot”, „Chunky”) i czy waga się zgadzają.
   Rodzaju („Chrupki”, „Baton”) w nazwie z bazy często nie ma, dlatego dopasuj() takich nie znajduje. [{f, s, z: sama zgodność słów}] albo [] */
export function dopasujPelna(n,ix,k=3){
  const R=slowa(n,1).filter(w=>w.length>1),{P,by}=ix,g=sztuka(n),S1=new Map,S2=new Map;if(R.length<2)return[];
  const t=nz(n),gr=grp(t),zero=/\b(zero|bez cukru|light)\b/.test(t),lody=/\blody\b/.test(t),waga=p=>Math.log(P.length/(1+p.length)),W=[];
  R.forEach((r,i)=>{let ile=0;const naj=new Map;
    for(const[w,p]of by[r[0]]||[]){const v=zgoda(r,w);if(v<(r.length>4?.75:.9))continue;ile+=p.length;for(const id of p)if((naj.get(id)||0)<v)naj.set(id,v)}
    W[i]=Math.min(waga({length:ile}),7);for(const[id,v]of naj)S1.set(id,(S1.get(id)||0)+v*W[i])});
  const sum=W.reduce((x,y)=>x+y,0),out=[];
  for(const[id,v]of S1){if(v/sum<.5)continue;const x=P[id],m=x.g.filter(w=>R.some(r=>r[0]===w[0]&&zgoda(r,w)>=.75)).length;
    const z=v/sum*.7+m/x.g.length*.3;
    if(m)out.push({f:x.f,z,s:z+(g&&x.f.g===g?.18:0)+x.pr/2-(x.g.some(w=>STAN.test(w)&&!R.some(r=>r.slice(0,4)===w.slice(0,4)))?.2:0)
      -(lody&&!/\blod|\bice cream/.test(nz(x.f.name))||(gr&&(x.q??=grp(x.f.name))&&gr!==x.q)?.2:0)-(zero&&x.f.kcal>12&&x.f.kcal<70?.3:0)})}
  out.sort((x,y)=>y.s-x.s);return bezPowt(out,k);
}

/* ---------- ekran sprawdzenia: linie paragonu z propozycjami ---------- */
export const PEWNE=.8,MOZE=.5; // od PEWNE produkt jest „Rozpoznany” (trafność ok. 97%), od MOZE najlepsza propozycja jest zaznaczona
const DAN=new Set(DANIA.split('\n').map(l=>nz(l.split('|')[0])));
export function listy(DB){ // własne, ulubione, kupione i jedzone wygrywają z bazą; na paragonie rzadko jest gotowe danie domowe
  const moje=[...recents(0),...Object.values(S.foods),...favOn(),...Object.values(S.bought).filter(x=>x&&x.name)];
  return[[moje,.11],[BASE.filter(f=>!DAN.has(nz(f.name))),.06],[BASE.filter(f=>DAN.has(nz(f.name))),-.02],[DB?DB.L.filter(f=>!f.firma):[],0]]}
// czytnik zdjęć myli pojedyncze znaki, więc klucz jest zgrubny, a trafienie dopuszcza jedną pomyłkę (dwie w długiej nazwie), ale nie w liczbach
export const klucz=n=>nz(n).replace(/[^a-z0-9]/g,'').replace(/o/g,'0').replace(/[il]/g,'1');
const cyfry=n=>(String(n).match(/\d+/g)||[]).join(' ');
export function pamiec(n){ // {f} albo {no:1} z wcześniejszego sprawdzania; undefined, gdy tej nazwy jeszcze nie było
  const k=klucz(n);if(S.par[k])return S.par[k];let b,bd=9;const c=cyfry(n);
  for(const q in S.par){const x=S.par[q];if(!x||Math.abs(q.length-k.length)>2||cyfry(x.n)!==c)continue;const d=lev(q,k);if(d<=(k.length>=12?2:1)&&d<bd){b=x;bd=d}}
  return b}
export function sprawdz(tekst,DB,byly=[]){ // [{n, m:[propozycje], c: numer wybranej albo -1 (pominięta) albo null, sek:'spr'|'ok'|'pom'}]
  const maja=new Set(byly.map(l=>klucz(l.n))),out=[];let ix;
  const zam=zamowienie(tekst);
  for(const n of pozycje(tekst)){const k=klucz(n);if(maja.has(k))continue;maja.add(k);
    const z=pamiec(n),nie=nieJedzenie(n);let m=dopasuj(n,ix??=indeks(listy(DB)),3);
    if(zam){const q=dopasujPelna(n,ix),w=m[0],naj=q[0]&&q[0].s>=.72&&q[0]; // trafienie po pełnej nazwie idzie na początek, pewne jest przy prawie całej nazwie albo gdy oba sposoby wskazują to samo
      if(naj)m=bezPowt([{...naj,s:naj.z>=.9||w&&w.f===naj.f&&w.s>=PEWNE&&!w.spor?1:.7},...q.slice(1).filter(x=>x.s>=.6),...m],3)}
    const f=m.map(x=>x.f);
    if(z&&z.f){const i=f.findIndex(x=>nz(x.name)===nz(z.f.name));if(i>=0)f.splice(i,1);f.unshift(z.f);f.length=Math.min(3,f.length);out.push({n,m:f,c:0,sek:'ok'})}
    else if(z&&z.no||nie)out.push({n,m:f,c:-1,sek:'pom'});
    else{const s=m[0]?m[0].s:0;out.push({n,m:f,c:s>=MOZE?0:null,sek:s>=PEWNE&&!m[0].spor?'ok':'spr'})}}
  return out}

/* ---------- kupione ostatnio ----------
   S.bought['k:'+nazwa] = {name, kcal, p, f, c, g, code?, d dzień zakupu, x do kiedy na liście, o kolejność z paragonu, u}. Bez ilości. */
const TERMIN={pieczywo:4,drob:4,mieso:4,ryby:4,wedliny:10,mleko:10,jogurty:10,twarogi:10,smietana:10,dania:10,jajka:21,sery:21,napoje:21,owoce:7,warzywa:7};
const PORCJA={jogurty:350,twarogi:200,napoje:500,slodycze:75,slone:50,odzywki:100,dania:450};
const TRWALE=/mrozon|puszk|puszce|konserw|suszon|suche|suchy|sucha/;
export const termin=n=>TRWALE.test(nz(n))?60:TERMIN[grp(n)]||(grp(n)?60:14); // ile dni rzecz zostaje na liście
export function porcja(f,linia){ // ostatnio jedzona, potem cała sztuka z paragonu, gdy tyle się zjada na raz, potem zwykła porcja produktu
  const x=recents(0).find(y=>nz(y.name)===nz(f.name));if(x)return r(x.g);
  const g=sztuka(linia);return g&&g<=(PORCJA[grp(f.name)]||50)?g:r(typG(f))}
export const kid=n=>'k:'+nz(n).replace(/\s+/g,' ').trim();
export const kupione=(t=today())=>Object.values(S.bought).filter(x=>x&&x.name&&x.x>=t&&!x.off);
const czyste=(f,g)=>({name:f.name,kcal:r1(f.kcal),p:r1(f.p),f:r1(f.f),c:r1(f.c),g,...(f.code?{code:f.code}:{})});
export function dodajKupione(L,data){ // zapisuje zatwierdzone linie i poprawki; zwraca liczbę produktów
  const t=today(),d=data&&data<=t&&data>=shift(t,-7)?data:t,u=Date.now(),byly=new Set;
  L.forEach((l,o)=>{const f=l.c>=0&&l.c!==null?l.m[l.c]:null;
    if(l.ruszone&&(f||l.c===-1)){const g=f&&czyste(f,porcja(f,l.n));S.par[klucz(l.n)]={id:klucz(l.n),n:l.n,u,...(g?{f:g}:{no:1})}}
    if(!f)return;const k=kid(f.name);if(byly.has(k))return;byly.add(k);const x=shift(d,termin(f.name)),j=shift(t,1);
    S.bought[k]={id:k,...czyste(f,porcja(f,l.n)),d,x:x>j?x:j,o,u}});
  for(const k in S.bought)if(S.bought[k].x<shift(t,-30))delete S.bought[k]; // dawno po terminie
  return byly.size}
export function kupLista(meal){ // kolejność: co zwykle trafia do posiłku, potem najnowszy zakup, potem kolejność z paragonu
  const rc=recents(meal),ix=n=>{const i=rc.findIndex(y=>nz(y.name)===nz(n));return i<0?1e9:i};
  return kupione().map(x=>{const y=rc[ix(x.name)];return{...x,g:y?y.g:x.g,src:'kupione',kup:1,i:ix(x.name)}}).sort((a,b)=>a.i-b.i||(a.d<b.d?1:a.d>b.d?-1:0)||a.o-b.o)}
