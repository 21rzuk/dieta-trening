/* Gotowanie głosem. Bez DOM i bez sieci.
   garnek(zdanie): „gotuję dwa filety i cztery bułki na cztery osoby” to garnek dla wszystkich, a do dziennika idzie jedna porcja.
     Zwraca {na: ile osób albo porcji (0: nie wiadomo), moje: ile z tych porcji jem, got: ktoś powiedział, że gotuje, txt: zdanie bez słów o porcjach} albo null.
   podziel(rzeczy, na, moje): dzieli tylko to, co ma podaną ilość („cztery bułki”); „sałata” bez ilości i tak jest zwykłą porcją dla jednej osoby.
   notatki(tekst): to, co skrót „Szlif” na iPhonie zapisał przez dzień („2026-12-23 17:40 dwa filety…”), z dniem i posiłkiem według godziny. */
const nz=s=>String(s??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0142/g,'l');
const ILU={jedn:1,dwie:2,dwa:2,dwoch:2,dwojga:2,dwojk:2,trzy:3,trzech:3,trojga:3,trojk:3,cztery:4,czterech:4,czworga:4,czwork:4,piec:5,pieciu:5,pieciorga:5,piatk:5,szesc:6,szesciu:6,szesciorga:6,szostk:6,siedem:7,siedmiu:7,siedmiorga:7,osiem:8,osmiu:8,osmiorga:8,dziesiec:10,dziesieciu:10,dwanascie:12,dwunastu:12},
  L='(\\d{1,2}|jedn[aąeo][jg]?o?|dwie|dwa|dwoch|dwojga|trzy|trzech|trojga|cztery|czterech|czworga|piec|pieciu|pieciorga|szesc|szesciu|szesciorga|siedem|siedmiu|siedmiorga|osiem|osmiu|osmiorga|dziesieciu|dziesiec|dwunastu|dwanascie)',
  ile=t=>/^\d/.test(t)?+t:ILU[t]||(/^jedn/.test(t)?1:0);
const B='(^|[^a-z\\d])',K='(?![a-z\\d])';
// na ile to jest: „na cztery osoby”, „dla czworga”, „dla naszej trójki”, „wyszły cztery porcje”, „dla mnie i żony”
const NA=[[new RegExp(`${B}(?:(?:to |tego )?(?:jest |bedzie |starczy |wystarczy |wyszl[yo] |wyjdzie |wychodz[ia] )?)(?:na|dla|po dzieleniu na) (?:nas )?${L} (?:osob[yae]?|osobach|ludzi|porcj[eiai]|porcji|domownikow|gosci|talerz[ye]|czesci)${K}`),m=>ile(m[2])],
  [new RegExp(`${B}(?:wyszl[yo]|wyjdzie|wyjda|wychodz[ia]|mam z tego|bedzie z tego|jest z tego|to(?: jest)?) (?:mi |nam |z tego )?${L} porcj[eiai]+${K}`),m=>ile(m[2])],
  [new RegExp(`${B}(?:dla|na) (?:nas )?(dwojga|trojga|czworga|pieciorga|szesciorga|siedmiorga|osmiorga|dwoch|trzech|czterech|pieciu|szesciu)${K}(?! (?:kaw|lyz|kost|plast|sztuk|jaj))(?!(?: [a-z]+){0,2} [a-z]+ach(?![a-z]))`),m=>ile(m[2])], // „dwa jajka na trzech kromkach chleba” to nie trzy osoby
  [new RegExp(`${B}(?:dla|na) (?:nas |naszej |calej )*(dwojk|trojk|czwork|piatk|szostk)[iea]${K}`),m=>ile(m[2])],
  [new RegExp(`${B}dla (?:mnie|siebie) (?:i|oraz) (?:dla )?(?:mojej |mojego |moich )?(?:zony|meza|syna|corki|dziewczyny|chlopaka|partnerki|partnera|mamy|taty|brata|siostry|kolegi|kolezanki|narzeczonej|narzeczonego|babci|dziadka|dziecka)${K}`),()=>2],
  // ile osób, nie wiadomo: aplikacja pyta albo bierze to, co ostatnio
  [new RegExp(`${B}dla (?:(?:calej |mojej |naszej )*(?:rodziny|rodzinki|ekipy)|nas(?: wszystkich)?|wszystkich|domownikow|gosci|(?:mnie|siebie) i (?:dla )?(?:dzieci|rodziny|rodzicow|znajomych|dzieciakow))${K}`),()=>0]];
// ile z tego jem: „zjadłem jedną porcję”, „ja zjem dwie”, „dla mnie jedna”, „zjadłem ćwiartkę”
const JEM='(?:(?:ja |z tego |sam |sama )*(?:zjadl[ae]m|zjem|jem|biore|wzial[ea]m|wzielam|nalozyl[ae]m|bede jadl[a]?|moj[ae]?(?: jest| to)?)(?: z tego| sobie| tylko)*|dla mnie|ja(?: tylko)?)',
  MOJE=[[new RegExp(`${B}${JEM} (?:${L}|(pol|poltorej)|(swoja|swoje|normalna|zwykla))? ?porcj[aeią]+${K}`),m=>m[2]?ile(m[2]):m[3]?m[3]==='pol'?.5:1.5:1],
  [new RegExp(`${B}${JEM} (?:tylko )?(jedna|dwie)(?= *(?:$|[,.;]))`),m=>ile(m[2])],
  [new RegExp(`${B}${JEM} (?:(polowe|polowa|pol(?= (?:tego|z tego|garnka|blachy|patelni)))|(cwiartk[ea]|cwierc|jedna czwart[ae])|(jedna trzeci[ae]|trzecia czesc)|(jedna piat[ae])|(jedna szost[ae])|(dwie trzecie)|(trzy czwarte)|jedna (siodm|osm|dziewiat|dziesiat|dwunast)[ae])(?: (?:z tego|tego|calosci|garnka|blachy|patelni))?${K}`),m=>m[7]?{cz:3,ile:2}:m[8]?{cz:4,ile:3}:{cz:m[2]?2:m[3]?4:m[4]?3:m[5]?5:m[6]?6:{siodm:7,osm:8,dziewiat:9,dziesiat:10,dwunast:12}[m[9]]}]];
/* Z wagi kuchennej: „całość wyszła półtora kilo, zjadłem 500 gramów” to trzecia część garnka. Liczy się tylko para: waga całości i moja waga na końcu myśli („zjadłem 500 gramów truskawek” to zwykły wpis). */
const LG={jeden:1,jedna:1,jedno:1,dwa:2,dwie:2,trzy:3,cztery:4,piec:5,szesc:6,siedem:7,osiem:8,dziewiec:9,dziesiec:10,dwadziescia:20,trzydziesci:30,czterdziesci:40,piecdziesiat:50,szescdziesiat:60,siedemdziesiat:70,osiemdziesiat:80,dziewiecdziesiat:90,sto:100,dwiescie:200,trzysta:300,czterysta:400,piecset:500,szescset:600,siedemset:700,osiemset:800,dziewiecset:900,tysiac:1000,pol:.5,poltora:1.5,cwierc:.25},
  LW=`(?:\\d+(?:[.,]\\d+)?|i|${Object.keys(LG).sort((a,b)=>b.length-a.length).join('|')})`,JW='(?:kilogram(?:a|y|ow)?|kil[oa]|kg|gram(?:a|y|ow)?|gr|g|dag|dkg|dek[ao]?)',
  WG=`((?:${LW} ?)*${JW}(?: (?:i )?(?:${LW} )*${LW}(?: ?(?:gram(?:a|y|ow)?|gr|g))?)?)(?![a-z\\d])`,
  liczb=t=>(t.match(/\d+(?:[.,]\d+)?|[a-z]+/g)||[]).reduce((a,w)=>a+(LG[w]||+w.replace(',','.')||0),0),
  gramy=t=>{const m=new RegExp(`(?:^|[\\d ])(${JW})(?![a-z])`).exec(t),j=m[1],a=liczb(t.slice(0,m.index+m[0].length-j.length)),b=liczb(t.slice(m.index+m[0].length));return(a||1)*(/^k/.test(j)?1000:/^d/.test(j)?10:1)+b},
  CALA=new RegExp(`${B}(?:(?:to )?(?:calosc|calego|wszystko|razem|garnek|caly garnek|gotowe)(?: (?:wyszl[aoy]|wychodzi|wazy|wazyl[aoy]?|ma|mialo|to|jest))*|wyszl[aoy](?: (?:z tego|tego|mi|razem))*|wazy|wazyl[aoy]) ${WG}`),MOJA=new RegExp(`${B}${JEM} (?:tylko )?${WG}(?: z tego| tego)?(?= *(?:$|[,.;]))`);
const GOT=new RegExp(`${B}(?:(?:dzis |dzisiaj |teraz |wlasnie |ja |sobie )*(?:u?gotuj[ea](?:my)?|(?:u)?gotowal[ae]m|robi[ea](?: sobie)?|robimy|zrobil[ae]m|s?maz[ea](?:my)?|smazymy|usmazyl[ae]m|piek[ea]|pieczemy|upiekl[ae]m|dus[zi][ea]|przygotowuj[ea](?:my)?|przygotowal[ae]m|wrzuc(?:am|ilem|ilam)|dorzuc(?:am|ilem|ilam)|dolewam|dosypuj[ea]|kroj[ea]|wbijam|siekam|obieram)(?: (?:sobie|teraz|dzis|dzisiaj|do tego|jeszcze|z tego|to))*(?: (?:do garnka|na patelnie|do miski|do piekarnika|do zupy|do sosu))?|do garnka(?: (?:idzie|ida|leci|leca))?|na patelnie(?: (?:idzie|ida|leci|leca))|do tego (?:idzie|ida|leci|leca)|(?:idzie|ida|leci|leca) (?:do tego|do garnka|na patelnie)) *[:–-]?${K}`,'g');
/* „Robię kanapki, osiem kromek chleba, szynka 200 g”: pierwsze słowo to nazwa tego, co powstaje, a nie jeszcze jedna rzecz, gdy po nim są co najmniej dwa składniki z ilością. */
const DANIE=/^(kanapk|burger|hamburger|zup|rosol|zurek|barszcz|bigos|leczo|gulasz|spaghetti|makaron z|lasagn|pizz|zapiekank|risotto|curry|chili|salatk|surowk|omlet|jajecznic|nalesnik|placki|placek|racuch|pancake|pierog|kopytka|golabk|kotlet|klops|pulpet|kurczak w|kurczak z|kurczak curry|gofry|ciasto|szarlotk|sernik|babk|piernik|chleb|sos|krokiet|tortill|wrap|burrito|quesadill|tacos|fasolk|potrawk|owsiank|frytk)/;
const CYF=/\d|(^|[^a-z])(jed[ne]|dw[aoiu]|trz[ye]|czter|piec|szes[cz]|siedem|osiem|dziewi|dziesi|dwana|pol |pol$|poltor|kil[oa]|litr|gars|lyz|szklan|pusz|worecz)/,ZJE=/(^|[^a-z])(?:(?:ja|a|z tego|sam|sama) )*(?:zjadl[ae]m|zjem|nalozyl[ae]m|wzial[ea]m|wzielam|biore)(?: (?:z tego|sobie|tylko|sam|sama))*(?![a-z])/;
/* „Sześć udek…, zjem dwa udka”: po „zjem” stoi to samo jedzenie, co w garnku. Porównuje same spółgłoski, więc „udek” to „udka”, a „jajek” to „jajko”; patrzy tylko na pierwszą rzecz, bo „zjadłem dwa z ziemniakami” mówi o kotletach. Udko i skrzydełko są z upieczonego kurczaka. */
const LICZ='\\d{1,2}|jeden|jedna|jedno|jednego|dwa|dwie|trzy|cztery|piec|szesc|siedem|osiem|dziewiec|dziesiec|jedenascie|dwanascie|kilka|pare',
  ILE_Z=new RegExp(`^\\s*(${LICZ})( (?:kawal\\w+|sztuk\\w*))?(?=\\s*(?:$|[,.;])| (?:z|ze|i)(?![a-z]))`),ILOSC=new RegExp(`(?:^|\\s)(?:${LICZ}|\\d+|pietnascie|dwadziescia|trzydziesci|czterdziesci|(?:pol |poltora )?(?:kilo|kilogram\\w*))(?![a-z])`),
  szk=w=>w[0]+w.slice(1).replace(/[aeiouy]/g,''),rzeczy=t=>(t.match(/[a-z]{3,}/g)||[]).filter(w=>!CYF.test(' '+w+' ')&&!/^(kawal|sztuk|porcj|talerz|misk|plast|krom|jeszcze|tylko|sobie|tego|troch|reszt|oraz)/.test(w)),
  toSamo=(przed,po)=>{const glowa=rzeczy(po.split(/[,;.]| (?:z|ze|i|oraz|do|na|w|od) /)[0]).map(w=>[w,szk(w)]);return rzeczy(przed.replace(GOT,' ')).some(w=>{const s=szk(w);return glowa.some(([v,x])=>x===s?s.length>2||v.slice(0,2)===w.slice(0,2):Math.min(x.length,s.length)>2&&(x.startsWith(s)||s.startsWith(x)))})||/(^|[^a-z])(kurcza|kaczk|indyk|ges)/.test(przed)&&glowa.some(([v])=>/^(ud(o|k)|skrzyd|piers|nozk|noge)/.test(v))};
const pop=s=>s.replace(/\s{2,}/g,' ').replace(/\s+([,.;:])/g,'$1').replace(/([,;:.])(?:\s*[,;:.])+/g,'$1').replace(/^[\s,.;:–-]+|[\s,;:–-]+$/g,'').replace(/^(?:i|a|oraz|to|no)\s+/i,'').replace(/[\s,]+(?:i|a|oraz|to|z tego|no)$/i,'').trim();
export function garnek(tekst){
  let src=String(tekst??'').normalize('NFC');if(nz(src).length!==src.length)src=nz(src);
  let na=null,moje=null,got=0,wag=null,czesc=0;const zdejmij=(m,od=m[1].length)=>{const a=m.index+od;src=src.slice(0,a)+' , '+src.slice(m.index+m[0].length)};
  {const n=nz(src),a=CALA.exec(n),b=MOJA.exec(n);if(a&&b){const c=gramy(a[2]),j=gramy(b[2]);if(j>0&&j<=c){wag=[j,c];for(const m of a.index>b.index?[a,b]:[b,a])zdejmij(m)}}}
  if(wag&&CYF.test(nz(src))){na=wag[1]/wag[0];moje=1}
  const src0=src;if(na===null)for(const[re,f]of MOJE){const m=re.exec(nz(src));if(m){moje=f(m);zdejmij(m);break}}
  for(const[re,f]of NA){const m=re.exec(nz(src));if(m){na??=f(m);zdejmij(m);break}}
  if(na===null&&(moje===1||moje===2)&&!/porcj/.test(nz(src0))){src=src0;moje=null} // „zrobiłem kanapki z serem, zjadłem dwie”: dwie kanapki, a nie dwie porcje
  if(moje&&moje.cz){if(CYF.test(nz(src))){na=moje.cz;moje=moje.ile||1;czesc=1}else{src=src0;moje=null}} // „zjadłem ćwiartkę arbuza” bez żadnej wagi w garnku liczy zwykłe zdanie: zna wagę całego arbuza i całej pizzy
  if(moje===null){const m=ZJE.exec(nz(src)),r=m&&src.slice(m.index+m[0].length),przed=m?nz(src).slice(0,m.index):'',g=[...przed.matchAll(GOT)].pop();if(g){const po=nz(r),n=ILE_Z.exec(po);
    if(/^\s*(wszystko|calosc|sam|sama)(?![a-z])/.test(po)){src=src.slice(0,m.index);na=1}
    else if(toSamo(przed,po))return{na:1,moje:1,got:1,wie:true,txt:pop(r)}; // „wrzucam sześć udek i kilo ziemniaków, zjem dwa udka”: wiadomo wprost, co jest moje
    else if(n){na=1;const b=g.index+g[0].length,rz=src.slice(b,m.index).replace(/^[\s:–-]+|(?:[\s,]+(?:i|a|ale|potem|z tego))?[\s,]*$/gi,''),l=ILOSC.exec(nz(rz)); // „zrobiłam osiem naleśników, zjadłam trzy”: do dnia idą trzy naleśniki
      if(rz&&!/[,;]| i /.test(rz)&&(l?!l.index:!n[2]))src=src.slice(0,b)+' '+n[1]+(n[2]||'')+' '+(l?rz.slice(l[0].length):rz)+r.slice(n[0].length)}}} // cała reszta („zjadłem z chlebem”, „i zjadłam batona”) to dalszy ciąg tego samego posiłku
  {const N=nz(src),m=[...N.matchAll(GOT)].pop();if(m&&CYF.test(N.slice(0,m.index))){const r=N.slice(m.index+m[0].length).trim();if(!CYF.test(r)&&!/[,;]/.test(r)&&DANIE.test(r))src=src.slice(0,m.index+m[0].length)}} // „trzy jajka, dwa plastry boczku, robię jajecznicę”: na końcu nazwa dania, a nie następna rzecz
  const G=[...nz(src).matchAll(GOT)].reverse();for(const m of G){got=1;const a=m.index+m[1].length;src=src.slice(0,a)+', '+src.slice(m.index+m[0].length)}
  if(got||na!==null)src=src.replace(/(^|[\s,])(?:ca[łl]y |du[żz]y |wielki )?(?:gar|garnek|garnka|gara|blach[eę]|blaszk[eę]|patelni[eę]|brytfann[eę])(?=[\s,.]|$)/gi,'$1');
  if(na===null&&!got&&moje===null)return null;
  if(na===null&&moje!==null&&!got)return null; // „zjadłem jedną porcję lodów”: zwykły wpis
  src=pop(src);if(got)src=src.replace(/^(?:shake|szejk|koktajl)[’'a-z]*\s*[,:]\s*/i,''); // „robię szejka, banan, mleko, miarka odżywki”
  return{na:na||0,moje:moje||1,got,wie:na!==null,txt:src,...wag&&na===wag[1]/wag[0]?{wag}:{},...czesc?{czesc}:{}}}

/* Samo „dwa filety” w polskiej kuchni to pierś z kurczaka; „filet z dorsza”, „filet rybny” i „filet śledziowy” zostają sobą. */
const DALEJ='(?=\\s*(?:$|[,.;+\\d])|\\s+(?:i|oraz|plus|na|dla|do|dwa|dwie|trzy|cztery|pięć|sześć|osiem|pół|kilo|kilogram)(?:\\s|$))',FILET=new RegExp('(^|\\s)(filet(?:y|ów|a|em|ami|ka|ki|ków)?)'+DALEJ,'giu');
// słowa, które przy gotowaniu wpadają same i nie są jedzeniem
const WTRACE=/(^|[\s,.])(?:kurw[aeyoę]+|kurde|kurczę|cholera|jeba[nć]\S*|w chuj|wiesz|no wiesz|nie wiem|tam|yyy+|eee+|hmm+)(?=$|[\s,.])/giu;
// „cztery burgery, cztery bułki”: skoro bułki są osobno, burger to sam kotlet
const kotlet=t=>/bu[łl](?:k|ek)/i.test(t)?t.replace(/(dwa|trzy|cztery|pięć|sześć|osiem|\d+) (?:ham)?burger(?:y|ów)(?=$|[\s,.])/gi,'$1 kotlety wołowe'):t;
export const potoczne=t=>kotlet(String(t??'')).replace(WTRACE,'$1').replace(/(^|[\s,])do (?:g[łl][ęe]bokiego )?sma[żz]enia(?=$|[\s,.])/giu,'$1').replace(FILET,'$1piersi z kurczaka').replace(/(^|\s)(dwie|trzy|cztery|\d) (pietruszk[ai])(?=$|[\s,.])/giu,'$1$2 korzeń pietruszki');

/* W garnku waży się przed gotowaniem: „pół kilo makaronu” to suchy makaron, a „kilogram piersi” surowa. Zamienia tylko to, co podano na wagę. */
const RODZ=[[/^makaron pelno.*ugot/,'makaron pelnoziarnisty suchy'],[/^makaron ugot/,'makaron suchy'],[/^ryz brazowy ugot/,'ryz brazowy suchy'],[/^ryz bialy ugot/,'ryz bialy suchy'],[/^kasza gryczana ugot/,'kasza gryczana sucha'],[/^kasza jaglana ugot/,'kasza jaglana sucha'],[/^bulgur ugot/,'bulgur suchy'],[/^kuskus ugot/,'kuskus suchy'],[/^kasza jeczmienna \(peczak\) ugot/,'kasza jeczmienna (peczak) sucha'],[/^komosa ryzowa \(quinoa\) ugot/,'komosa ryzowa (quinoa) sucha'],[/^soczewica ugot/,'soczewica sucha'],[/^fasola (biala|czarna|czerwona) ugot/,'fasola $1 sucha'],[/^groch luskany ugot/,'groch luskany suchy'],[/^makaron ryzowy ugot/,'makaron ryzowy suchy'],[/^piers z kurczaka pieczona/,'piers z kurczaka surowa']],
  WAGA=/(^|[^a-z])(\d+ ?(g|gr|kg|dag|dkg)|gram\w*|kil[oa]\w*|dek[ao]\w*|dekagram\w*|opakowan\w+|paczk\w+|szklan\w+|worecz\w+)(?![a-z])/;
export function surowe(x,baza){if(x.brak||!WAGA.test(nz(x.txt)))return x;const n=nz(x.name),r=RODZ.find(r=>r[0].test(n)),s=r&&r[1].replace('$1',(r[0].exec(n)||[])[1]),f=r&&baza.find(f=>nz(f.name)===s);return f?{...x,name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c,sure:true,inne:[]}:x}

// z: z ilu porcji liczono dotąd (po poprawce palcem zostaje proporcja), k: moja część całości
export function podziel(L,na,moje=1,z=1){const k=moje/(na||1);return L.map(x=>{if(x.brak||x.kc||!x.il||k===z)return x;const g=(x.g0??x.g/z)*k;return{...x,g0:x.g0??x.g/z,g:g<10?Math.round(g*10)/10:Math.round(g),n:1}})}

export const bezNazwy=L=>L.length>2&&!L[0].brak&&!L[0].il&&!L[0].kc&&DANIE.test(nz(L[0].name))&&(L.slice(1).filter(x=>x.il).length>1||/^kanapk/.test(nz(L[0].name))&&L.slice(1).some(x=>x.il&&/^(chleb|bulk|bagiet|tost)/.test(nz(x.name))))?L.slice(1):L;

/* ---------- notatki ze skrótu „Szlif” ----------
   Każde uruchomienie skrótu dopisuje „RRRR-MM-DD GG:MM to, co ktoś powiedział”. Pole tekstowe i schowek potrafią zgubić końce wierszy, więc dzieli się po datach, a nie po wierszach.
   Notatki z tego samego dnia i posiłku, między którymi minęło mniej niż 45 minut, to jedno gotowanie: „na cztery osoby” albo „nie, trzy jajka” z drugiej dotyczy też pierwszej. */
const NOT=/(\d{4})-(\d{2})-(\d{2})[ T]+(\d{1,2})[:.](\d{2})(?::\d{2})?[ \t]*[:|–-]?/g;
// skrót złożony ręcznie wstawia datę tak, jak pokazuje ją iPhone: „23 gru 2026, 17:40”, „23.12.2026 17:40”, „23 grudnia 2026 o 17:40”
const MIES=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paz','lis','gru'],
  iso=t=>String(t??'').replace(/[\u00a0\u202f]/g,' ').replace(/(\d{1,2})(?:\.(\d{1,2})\.| ([a-ząćęłńóśźż]{3,12})\.? )(\d{4})(?: ?r\.)?,?(?: o| at)? (\d{1,2}[:.]\d{2})(?!\d)/gi,(c,d,m,n,r,g)=>{const k=m?+m:MIES.indexOf(n.toLowerCase()==='maja'?'maj':nz(n).slice(0,3))+1;return k>0?`${r}-${String(k).padStart(2,'0')}-${d.padStart(2,'0')} ${g}`:c});
export const saNotatki=t=>new RegExp(NOT.source).test(iso(t));
// pomin(txt, notatka): prawda dla notatki, która nie jest o jedzeniu (np. o treningu); taka wraca osobno, z t: 1, i nie łączy się z sąsiednimi
export function notatki(tekst,od='',dzis='',pomin=()=>false){
  const t=iso(tekst),M=[...t.matchAll(NOT)],S=[],O=[];
  M.forEach((m,i)=>{const h=+m[4],mi=+m[5],k=`${m[1]}-${m[2]}-${m[3]}`,ts=`${k} ${String(h).padStart(2,'0')}:${m[5]}`,txt=t.slice(m.index+m[0].length,M[i+1]?.index??t.length).replace(/\s+/g,' ').trim().replace(/[\s.;,]+$/,'');
    if(!txt||h>23||mi>59||+m[2]<1||+m[2]>12||+m[3]<1||+m[3]>31||ts<=od||dzis&&k>dzis)return;S.push({k,ts,min:h*60+mi,m:h<4?3:h<11?0:h<17?1:2,txt})});
  S.sort((a,b)=>a.ts<b.ts?-1:a.ts>b.ts?1:0);
  for(const s of S){if(pomin(s.txt,s)){O.push({...s,do:s.min,t:1});continue}const p=O.filter(x=>!x.t).pop();if(p&&p.txt.split(', ').includes(s.txt)&&p.ts===s.ts)continue;if(p&&p.k===s.k&&s.min-p.do<45){p.txt+=', '+s.txt;p.do=s.min;p.ts=s.ts}else O.push({...s,do:s.min})}
  return O}
