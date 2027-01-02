/* Pizza przeczytana z menu: „pizza capricciosa, sos pomidorowy, mozzarella, szynka, pieczarki” albo „pizza z salami, papryką i oliwkami”.
   To jedna pizza, a nie pizza i pięć osobnych produktów. Spód, sos i mozzarella są już w margherycie, a dodatki dokładają się w takiej ilości, jaka leży na pizzy.
   Każdy dodatek: wzorzec na słowo bez ogonków, nazwa w podpisie, produkt z listy podstawowej (stąd kalorie i makro), gramy na całej pizzy (480 g). */
import {nz} from './util.js?v=1.66.0';
import {WZ} from './wzor.js?v=1.66.0';
const CALA=480,DOD=[
  [/^(salami|salame|peperoni|pepperoni)$/,'salami','Salami twarde',50],[/^chorizo$/,'chorizo','Chorizo',50],[/^(nduj\w*|spianat\w+|soppressat\w+|ventricin\w+)$/,'pikantne salami','Salami włoskie',40],
  [/^(prosciutto|parmensk\w+|crudo)$/,'szynka parmeńska','Szynka parmeńska',50],[/^szynk(a|e|i|ami)$/,'szynka','Szynka',70],[/^(boczek|boczki\w*|bekon\w*|pancett\w+|guancial\w+)$/,'boczek','Boczek',50],
  [/^(kielbas\w*|kabanos\w*)$/,'kiełbasa','Kiełbasa wieprzowa',60],[/^(kurczak\w*|kurczaki\w+)$/,'kurczak','Pierś z kurczaka pieczona',80],[/^(wolowin\w+|mielon\w+)$/,'wołowina','Wołowina mielona smażona',70],
  [/^(kebab|gyros)\w*$/,'kebab','Udko z kurczaka bez skóry smażone',100],[/^owocemorza$/,'owoce morza','Krewetki',80],
  [/^(tunczyk\w*)$/,'tuńczyk','Tuńczyk w sosie własnym',80],[/^(losos\w*)$/,'łosoś','Łosoś wędzony',70],[/^krewet\w+$/,'krewetki','Krewetki',80],[/^(anchois|sardel\w+)$/,'anchois','Anchois w oleju',15],[/^(jajk\w+)$/,'jajko','Jajko',55],
  [/^(pieczar\w+|grzyb\w*|borowik\w*|kurk(i|ami))$/,'pieczarki','Pieczarki',60],[/^(papryk\w*)$/,'papryka','Papryka czerwona',50],[/^(jalapen\w+|papryczk\w+|peperoncin\w+|chilli|chili)$/,'jalapeño','Papryczka jalapeño',20],
  [/^cebul\w*$/,'cebula','Cebula',40],[/^(oliwk\w+)$/,'oliwki','Oliwki',30],[/^(kukurydz\w+)$/,'kukurydza','Kukurydza konserwowa',50],[/^ananas\w*$/,'ananas','Ananas',80],[/^rukol\w+$/,'rukola','Rukola',25],[/^szpinak\w*$/,'szpinak','Szpinak',50],
  [/^pomidor(y|em|ami|ow|k\w+)?$/,'pomidor','Pomidor',70],[/^karczoch\w*$/,'karczochy','Karczoch gotowany',50],[/^kapar\w+$/,'kapary','Kapary',15],[/^brokul\w*$/,'brokuł','Brokuł',60],[/^cukini\w*$/,'cukinia','Cukinia',60],[/^baklazan\w*$/,'bakłażan','Bakłażan gotowany',60],
  [/^(gruszk\w+)$/,'gruszka','Gruszka',60],[/^(orzech\w*|orzeszk\w+|pistacj\w+)$/,'orzechy','Orzechy włoskie',20],[/^(miod\w*)$/,'miód','Miód',15],[/^(zurawin\w+)$/,'żurawina','Żurawina suszona',15],
  [/^(gorgonzol\w*|plesniow\w+)$/,'gorgonzola','Camembert',50],[/^(parmezan\w*|parmigian\w+|grana|padano|pecorin\w+)$/,'parmezan','Parmezan',20],[/^(ricott\w+)$/,'ricotta','Ricotta',50],[/^(burrat\w+|straciatell\w+|stracciatell\w+)$/,'burrata','Śmietana 18%',90],
  [/^(fet(a|y))$/,'feta','Feta',50],[/^(koz(i|im|iego))$/,'ser kozi','Ser kozi miękki',50],[/^(cheddar\w*)$/,'cheddar','Cheddar w plastrach',40],[/^(mascarpone)$/,'mascarpone','Mascarpone',40],
  [/^(pesto)$/,'pesto','Pesto zielone',20],[/^(smietan\w+)$/,'śmietana','Śmietana 18%',50],[/^(czosn\w+)$/,'czosnek','Czosnek',5]],
  SPOD=/^(sos(em)?|pomidorow(y|ym)|mozz?arell?\w*|bazyli\w+|oregano|oliw(a|y)|fior|latte|margherit\w+)$/, // jest już na każdej pizzy
  OPIS=WZ(/^(ser(em)?|swiez\w+|suszon\w+|karmelizowan\w+|pikantn\w+|ostr(a|y|e|ym|ymi)|lagodn\w+|wedzon\w+|grillowan\w+|pieczon\w+|duszon\w+|marynowan\w+|konserwow\w+|czerwon\w+|zielon\w+|czarn\w+|bial\w+|gotowan\w+|dojrzewajac\w+|wlosk\w+|hiszpansk\w+|truflow\w+|koktajlow\w+|cherry|mlod\w+|buffal\w*|bufal\w*|lesn\w+|tart(y|ym|a)|plesniow\w+|bezowym?|drobiow\w+|wieprzow\w+|cotto|di|parma|natk\w+|pietruszk\w+|platk\w+|kawalk\w+|plastr\w+|dodatk\w+|podwojn\w+|extra|ekstra)$/),
  LACZ=/^(z|ze|i|oraz|na|w|do|plus|,|:|-|\+)$/,NAZWA=/^[a-z]{4,}$/;
// pizze, które wszędzie mają ten sam skład: do nazwy dochodzą te dodatki, nawet gdy ktoś przeczytał tylko nazwę
const ZNANE={hawajska:'ananas,szynka',capricciosa:'szynka,pieczarki,oliwki',diavola:'salami',funghi:'pieczarki',vegetariana:'papryka,cebula,pieczarki,oliwki',wegetarianska:'papryka,cebula,pieczarki,oliwki',tonno:'tuńczyk,cebula',parma:'szynka parmeńska,rukola,parmezan',napoletana:'anchois,oliwki',stagioni:'szynka,pieczarki,karczochy,oliwki',kebab:'kebab,cebula'},BAZOWE=/^(hawajska|capricciosa)$/;
// „pizza salami, sos czosnkowy”: sos w kubeczku obok pizzy, a nie ząbek czosnku na niej
const KUBEK=[[/^czosnk/,'czosnkowy'],[/^(ostr|pikantn)/,'ostry'],[/^mieszan/,'mieszany'],[/^lagodn/,'łagodny'],[/^(bbq|barbe)/,'barbecue'],[/^jogurt/,'jogurtowy'],[/^koperk/,'koperkowy']];
/* Inne nazwy tego samego: „dwa kawałki capricciosy”, „cztery pory roku”, „prosciutto e funghi”, „z mięsem kebab”. „Pizza” dochodzi tylko tam, gdzie nie padła chwilę wcześniej. */
const PRZED=(s,i)=>/pizz[a-zà-ỹ]*(?:[\s,]+[a-zà-ỹ]+){0,4}[\s,]*$/iu.test(s.slice(0,i));
const nazwy=t=>t
  .replace(WZ(/(kawał(?:ek|ki|ków|eczek)|pół|połow[aęy]|ćwierć)\s+(?=(?:capric+ios|margherit|hawajskiej|pep+eroni|diavol|funghi|quat+ro)[a-zà-ỹ]*(?![a-zà-ỹ]))/giu),(m,a,i,s)=>PRZED(s,i)?m:a+' pizzy ')
  .replace(WZ(/(^|[\s,])(?=(?:capric+ios|margherit|diavol)[aeęąy](?![a-zà-ỹ]))/giu),(m,a,i,s)=>PRZED(s,i+m.length)||/(sałat|kanap|bułk|bagiet|gus+ep+)[a-zà-ỹ]*\s*$/iu.test(s.slice(0,i))?m:a+'pizza ')
  .replace(WZ(/(pizz[a-zà-ỹ]+) (?:cztery|4) pory roku/giu),'$1 stagioni').replace(WZ(/(pizz[a-zà-ỹ]+) quat+ro stag+ion[a-zà-ỹ]+/giu),'$1 stagioni')
  .replace(WZ(/(pizz[a-zà-ỹ]+) prosciut+o (?:e |i |con )?funghi/giu),'$1 z szynką i pieczarkami').replace(WZ(/(pizz[a-zà-ỹ]+) prosciut+o cot+o/giu),'$1 z szynką').replace(WZ(/(pizz[a-zà-ỹ]+) salame(?: pic+ante)?/giu),'$1 z salami')
  .replace(WZ(/(pizz[a-zà-ỹ]+) (?:ze? )?(?:owoc(?:e|ami) morza|frutti di mare)/giu),'$1 z owocemorza').replace(/mięs(?:o|em|a) (?:z )?(?=(?:kebab|gyros))/giu,'');
const slowa=t=>{const o=[],re=/[A-Za-zÀ-ÖØ-ỹ]+|\d+|[,:+-]/gu;let m;while(m=re.exec(t))o.push({r:nz(m[0]),o:m[0],a:m.index,b:m.index+m[0].length});return o};
/* tekst → {txt: to samo zdanie, w którym całą pizzę zastępuje „pizza margherita”, P: [{nazwa, dod}]}; null, gdy nie ma pizzy z listą dodatków */
function pizzaMenu(tekst){
  const caly=tekst,pory=/pory roku/i.test(tekst);tekst=nazwy(tekst);if(!/pizz/i.test(tekst))return null;
  tekst=tekst.replace(WZ(/(^|[\s,])na (?:bardzo )?(?:cienk|grub|włosk|klasyczn|puszyst)[a-zà-ỹ]* (?:cie[sś]cie|spodzie)/giu),'$1').replace(WZ(/(pizz[a-zà-ỹ]+) (?:quat?tro form+ag+i|4 sery)/giu),'$1 cztery sery'); // ciasto nie zmienia składu, a zagubione robiło z pizzy osiem rzeczy
  // „dwa kawałki pizzy z ośmiu”: ktoś sam powiedział, na ile była pokrojona
  tekst=tekst.replace(/(^|[\s,])(\d|jeden|dwa|trzy|cztery|pięć|sześć)? ?kawał[a-zà-ỹ]* (pizz[^,]*?) z(?:e)? (\d+|czterech|sześciu|ośmiu|dziesięciu|dwunastu)(?: kawałków)?(?=$|[\s,.])/giu,(c,a,n,p,z)=>{const N=+n||1+['jeden','dwa','trzy','cztery','pięć','sześć'].indexOf((n||'jeden').toLowerCase()),Z=+z||{czterech:4,sześciu:6,ośmiu:8,dziesięciu:10,dwunastu:12}[z.toLowerCase()];return Z>=4&&Z<=16&&N<=Z?a+Math.round(N/Z*CALA)+' g '+p:c});
  const T=slowa(tekst),P=[];let wy='',od=0;
  for(let i=0;i<T.length;i++){if(!/^pizz(a|e|y|ke|ka|ki)$/.test(T[i].r))continue;
    let j=i+1;const im=[];if(ZNANE[T[j]?.r])im.push(T[j++]);while(T[j]&&im.length<3&&NAZWA.test(T[j].r)&&!LACZ.test(T[j].r)&&!SPOD.test(T[j].r)&&!OPIS.test(T[j].r)&&!DOD.some(d=>d[0].test(T[j].r)))im.push(T[j++]); // „capricciosa”, „quattro stagioni”
    if(im.some(x=>/^(cal|duz|mal|sredni|zjad|jadl|kcal|kalori|pol$|dwie|trzy)/.test(x.r)))continue;
    let k=j,kon=j,z=0,spod=0,narz=0;const d=[],ile=new Map,sosy=[];
    for(;k<T.length;k++){const r=T[k].r,so=/^sos(em)?$/,ku=so.test(r)?KUBEK.find(x=>x[0].test(T[k+1]?.r||'')):so.test(T[k+1]?.r||'')&&!/^pomidor/.test(T[k+2]?.r||'')&&KUBEK.find(x=>x[0].test(r));if(ku){sosy.push(', sos '+ku[1]);kon=++k+1;continue}
      if(LACZ.test(r)){if(/^(z|ze)$/.test(r)){if(z&&T[k-1].r===',')break;z=1;narz=1}else if(/^(do|w|na)$/.test(r)&&!/^(sos|bial|smietan)/.test(T[k+1]?.r||''))break;continue}
      const x=DOD.find(x=>x[0].test(r)),s=SPOD.test(r),op=OPIS.test(r);if(!x&&!s&&!op)break;
      if(narz&&!op&&!s&&(/(ki|ny|chy|ty|ry|le)$/.test(r)&&!/^(salami|chil+i|anchois)$/.test(r)||r==='jajko'||r==='jajka'||/^(boczek|kurczak|tunczyk|losos|szpinak|ananas|brokul)$/.test(r)))break; // „pizza z salami i oliwki”: to już osobna rzecz
      const pod=/^(podwojn|ekstra|extra)/.test(T[k-1]?.r||'')?2:1;
      if(x){const byl=ile.get(x);if(byl===undefined){ile.set(x,pod);d.push(x)}}else if(s){spod++;if(pod>1&&/^mozz/.test(r))ile.set('mozz',1)}else if(/^ser/.test(r)&&pod>1)ile.set('mozz',1);
      if(!op||/^(ser|sos)/.test(r)||T[k-1]&&!LACZ.test(T[k-1].r))kon=k+1}
    // szynka parmeńska to jedna szynka
    let D=d.slice();const ma=n=>D.some(x=>x[1]===n);if(ma('szynka parmeńska'))D=D.filter(x=>x[1]!=='szynka');if(ma('gorgonzola')&&D.filter(x=>x[1]==='gorgonzola').length>1)D=[...new Set(D)];
    const zn=D.map(x=>x[1]).sort().join(),lista=!z&&(spod>1||spod&&D.length||D.length>2||im.length&&D.length>1);
    const zna=im.length===1&&ZNANE[im[0].r];if(zna&&!BAZOWE.test(im[0].r)&&!D.length&&!spod)kon=Math.max(kon,j);else if(!z&&!lista||kon<=j||sosy.length&&!D.length&&!spod)continue;
    const opisane=D.length>=(zna||'').split(',').length; // „capricciosa, sos, mozzarella, szynka…”: skład przeczytany z karty wygrywa z naszym
    if(zna&&!opisane)for(const n of zna.split(',')){const x=DOD.find(x=>x[1]===n);if(!D.includes(x))D.push(x)}
    const wiecej=zna&&!opisane?[...d.filter(x=>!zna.split(',').includes(x[1])).map(x=>x[1]),...ile.has('mozz')?['podwójny ser']:[]]:[];
    if(z&&!ile.has('mozz')&&(!spod||im.length)&&/^(salami|szynka|pieczarki,szynka|ananas|ananas,szynka)$/.test(zn)&&spod<1)continue; // te są na liście jako gotowe pizze
    const gotowa=!im.length&&!ile.has('mozz')&&{'salami':'salami','pieczarki,szynka':'z szynką i pieczarkami','ananas,szynka':'hawajska'}[zn];
    wy+=tekst.slice(od,T[i].b)+' '+(gotowa||'margherita')+sosy.join('');od=T[kon-1].b;i=kon-1;
    P.push({wiecej,gotowa:!!gotowa,nazwa:im.map(x=>x.r==='stagioni'?pory?'cztery pory roku':'quattro stagioni':x.o).join(' '),dod:[...D.map(x=>({n:x[1],p:x[2],g:x[3]*(ile.get(x)||1)})),...ile.has('mozz')?[{n:'podwójny ser',p:'Mozzarella',g:100}]:[]]})}
  return P.length||tekst!==caly?{txt:wy+tekst.slice(od),P}:null}
/* wynik zdania z „pizza margherita” → te same pozycje, a pizza dostaje swoją nazwę i dodatki, tyle razy mniejsze, ile mniejszy jest kawałek */
function pizzaDodaj(w,P,BASE){let i=0;
  return w.map(x=>{if(x.brak||!/^pizz/.test(nz(x.name))||!P[i])return x;const q=P[i++];if(q.gotowa||!q.dod.length&&!q.nazwa)return x;
    const c=x.g/CALA,D=q.dod.map(d=>({...d,g:d.g*c,f:BASE.find(f=>f.name===d.p)})).filter(d=>d.f),g=x.g+D.reduce((s,d)=>s+d.g,0),na=k=>(x[k]*x.g+D.reduce((s,d)=>s+d.f[k]*d.g,0))/g;
    const n=['Pizza',q.nazwa.toLowerCase()].filter(Boolean).join(' ')+(q.nazwa?q.wiecej.map(n=>', '+n).join(''):D.length?': '+D.map(d=>d.n).join(', '):'');
    return{...x,name:n.slice(0,80),g:Math.round(g/5)*5,kcal:na('kcal'),p:na('p'),f:na('f'),c:na('c'),pz:1}})}

/* „burger z bekonem i serem cheddar”: jeden burger z dodatkami. Warzywa, sos i wołowina są już w zwykłym burgerze, więc zostają tylko w liczeniu słów. Obce słowo na liście (kurczak, frytki) zostawia zdanie bez zmian. */
const BDOD=[[/^(boczek|boczki\w*|bekon\w*)$/,'bekon','Boczek',25],[/^(cheddar\w*|ser|serem)$/,'ser','Cheddar w plastrach',20],[/^jajk\w+$/,'jajko','Jajko',55],[/^jalapen\w+$/,'jalapeño','Papryczka jalapeño',15],[/^(gorgonzol\w*|plesniow\w+)$/,'ser pleśniowy','Camembert',25],[/^(koz(i|im)|halloumi)$/,'ser kozi','Ser kozi miękki',30],[/^awokado$/,'awokado','Awokado',40]],
  BSPOD=/^(wolowin\w+|mieso|miesem|cebul\w*|pomidor\w*|salat(a|y)|ogork\w+|ogorek|pikl\w+|rukol\w+|sos(em)?|ketchup\w*|majonez\w*|musztard\w*|bbq|karmelizowan\w+|czerwon\w+|chrupiac\w+|swiez\w+|kiszon\w+|konserwow\w+|podwojn\w+|smazon\w+|sadzon\w+|grillowan\w+|domow\w+|z|ze|i|oraz)$/;
const PODW=[/^$/,'podwójne mięso','Wołowina mielona smażona',100];
function burgerMenu(tekst){
  if(!/burger/i.test(tekst))return null;const caly=tekst;tekst=tekst.replace(/(^|[\s,])smash\s*-?\s*burger/giu,'$1burger');const T=slowa(tekst),P=[];let wy='',od=0;
  for(let i=0;i<T.length;i++){if(!/^(ham)?burger(a|y)?$/.test(T[i].r))continue;
    let s=i+1;while(s<i+3&&/^(klasyczn|domow|wolow|podwojn|amerykansk|firmow|szefa|classic|double)/.test(T[s]?.r||''))s++;const lista=/^[,:]$/.test(T[s]?.r||'');if(!lista&&!/^(z|ze)$/.test(T[i+1]?.r||''))continue; // „burger klasyczny, wołowina, sałata, pomidor, sos”: skład z karty
    const d=new Map;let k=lista?s+1:i+2,kon=0,ile=0;for(;k<T.length;k++){const r=T[k].r;if(r===','){if(/^(z|ze|do)$/.test(T[k+1]?.r||''))break;continue}if(!lista&&/^(ser|cebula|sałata|jajko|jajka)$/i.test(T[k].o)||r==='z'&&T[k-1].r===',')break; // mianownik to już osobna rzecz
      if(/^(mies(o|em)|wolowin\w+|kotlet\w*)$/.test(r)&&/^podwojn/.test(T[k-1].r)){d.set(PODW,1);kon=k+1;ile++;continue}
      const x=BDOD.find(x=>x[0].test(r));if(x){ile++;if(x[1]!=='ser'||!d.has(x)&&!/^(koz|plesn)/.test(T[k+1]?.r||''))d.set(x,/^podwojn/.test(T[k-1].r)?2:1);kon=k+1}else if(!BSPOD.test(r))break;else if(!/^(z|ze|i|oraz)$/.test(r)){kon=k+1;ile++}}
    if(lista?ile<3:!d.size)continue;if(/^(kurczak|ryb|losos|indyk|falafel|frytk)/.test(T[k]?.r||'')&&T[k-1]?.r!==','&&!lista)continue;
    wy+=tekst.slice(od,T[i].b)+' domowy';od=T[kon-1].b;i=kon-1;P.push([...d].map(([x,n])=>({n:x[1],p:x[2],g:x[3]*n})))}
  return P.length||tekst!==caly?{txt:wy+tekst.slice(od),P}:null}
function burgerDodaj(w,P,BASE){let i=0;
  return w.map(x=>{if(x.brak||x.name!=='Burger domowy'||!P[i])return x;const D=P[i++].map(d=>({...d,g:d.g*Math.max(1,Math.round(x.g/300)),f:BASE.find(f=>f.name===d.p)})).filter(d=>d.f),g=x.g+D.reduce((s,d)=>s+d.g,0),na=k=>(x[k]*x.g+D.reduce((s,d)=>s+d.f[k]*d.g,0))/g;if(!D.length)return{...x,sure:1};
    return{...x,sure:1,name:'Burger: '+D.map(d=>d.n).join(', '),g:Math.round(g/5)*5,kcal:na('kcal'),p:na('p'),f:na('f'),c:na('c'),pz:1}})}
/* zdanie z menu → rozpoznane rzeczy; czytaj(tekst) to zwykłe rozumienie zdania */
export function zMenu(s,czytaj,BASE){s=s.replace(WZ(/(^|[\s,])steak(?! fries)/gi),'$1stek');const b=burgerMenu(s),p=pizzaMenu(b?b.txt:s);let w=czytaj(p?p.txt:b?b.txt:s);const{siec,zest}=w;if(p)w=pizzaDodaj(w,p.P,BASE);if(b)w=burgerDodaj(w,b.P,BASE);w.siec=siec;w.zest=zest;return w}
