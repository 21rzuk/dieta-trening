/* Co telefon usłyszał zamiast jedzenia: „buka z masłem” (bułka), „gefil” (kefir), „czy kromki” (trzy). node tests/slysze.js. Bez DOM.
   Zmienia się tylko słowo, którego nie zna ani lista, ani duża baza, i tylko na jedno zwykłe jedzenie, które brzmi prawie tak samo. Rzecz z takim słowem zawsze prosi o sprawdzenie. */
import {nz} from './util.js?v=1.68.0';
import {WZ} from './wzor.js?v=1.68.0';
import {stem} from './zdanie.js?v=1.68.0';
import {gadka} from './notka.js?v=1.68.0';
const JEDZENIE=`bułka chleb masło twaróg twarożek serek jajko jajecznica omlet owsianka jaglanka kasza makaron ziemniaki frytki kotlet schabowy mielony kurczak indyk wołowina wieprzowina szynka kiełbasa kabanos parówka boczek salami pasztet
 tuńczyk łosoś dorsz śledź makrela pstrąg jogurt kefir maślanka mleko herbata kakao kompot rosół żurek barszcz krupnik kapuśniak pierogi kopytka kluski naleśniki placki racuchy gofry pizza burger kebab tortilla sałatka surówka mizeria
 ogórek pomidor papryka sałata kapusta marchewka brokuły kalafior cukinia szpinak buraki fasola fasolka groszek kukurydza pieczarki cebula rzodkiewka jabłko banan gruszka pomarańcza mandarynki winogrona truskawki maliny borówki jagody śliwki
 czereśnie brzoskwinia nektarynka arbuz awokado cytryna rodzynki migdały orzechy daktyle żurawina nutella czekolada ciasto sernik szarlotka ciastko herbatniki baton drożdżówka pączek rogalik chipsy paluszki żelki budyń kisiel musli granola płatki
 hummus majonez ketchup musztarda golonka gulasz bigos gołąbki leczo spaghetti lasagne risotto krewetki smalec grzanki bagietka kajzerka grahamka karkówka żeberka pulpety klopsiki nuggetsy szejk koktajl camembert mozzarella parmezan chrzan wrap pumpernikiel`.split(/\s+/).map(w=>{const s=stem(nz(w)),r=w.slice(0,s.length);return[s,nz(r)===s?r:s]});
/* zwykłe polskie słowa, które brzmią prawie jak jedzenie: „plotki”, „miasto”, „silnik”. Rdzenie wybrane z 60 tysięcy najczęstszych słów, nowe dopisuje się ręcznie. */
const ZWYKLE=new Set(`adwokat bacon balon banaln barak baran barank barker barok baron barton bator beczk belk benton berger beton biden black blask bledz block blokuj blondyn boczn bogoc bojowk bolk bolton borowsk boryk brakuj broszk bulgar bytom
 chlew chlip chlop chorwat chrzcin ciasn cielesn coast czajk czastk dalsz doczk dunczyc godzink golab gorsz grodzk grosz grzech halin hamlet herbert indyjsk jak jejk jelcz kalin kasjerk kaszl klacz klatk klesk klock kolczyk kolonk
 kombat komplet kompletn kontent korczak koronk kosciel kosz kresk krzak kulczyk kurczow lacz laczn lagodn lajk lancuch leb leczn leszn liczn lotos machin main malec malib malon marin marlin maszynk mazur mek melan miast michalin
 michelin milan milen milosnik mitchell mlynk molin muszl najemnik naroznik ogonk orzec owsiak pack paczc panam patryk peczk peszk piast piatk pisz placowk placz plask platn platon plock plotk plytk policzk polowan poslank pruszk
 puchatk pulk pulpit puzzl raczk rasow reczn roczk rodzink rodzinn rosar roses rydzyk sabat sall salut sar schodow sedz serafin serg siatk siedz siemoniak sil silnik slawk slodz gram gramow sledcz sledzen sledzil slowk sludz sork spedz splat srodz
 stanczyk starowk surowc swedz szalec szalenc szelk szlacht szybk szyjk szyk tanczyc tanczyl targowk tomczyk trzech warzech wesol wieczork wolomin zal zalet zalot zeber zek ziemian zjedz zlodz zylk`.split(/\s+/));
/* głoski, które łatwo pomylić, kosztują połowę: „gefil” i „kefir”, „jogod” i „jagod”, „taczyk” i „tuńczyk” */
const PARY=['bp','dt','gk','fw','fh','sz','mn','lr','lj','lw','ij','cs'],SAM='aeiouy',CICHE='lhjn',koszt=(a,b)=>a===b?0:SAM.includes(a)&&SAM.includes(b)||PARY.some(p=>p.includes(a)&&p.includes(b))?.5:1,brak=a=>CICHE.includes(a)?.5:1;
export function odlegly(a,b){a=a.replace(/ch/g,'h');b=b.replace(/ch/g,'h');let d=[0];for(let j=0;j<b.length;j++)d.push(d[j]+brak(b[j]));
  for(const x of a){const n=[d[0]+brak(x)];for(let j=0;j<b.length;j++)n.push(Math.min(d[j]+koszt(x,b[j]),d[j+1]+brak(x),n[j]+brak(b[j])));d=n}return d[b.length]}
export function podobne(slowo){const s=stem(nz(slowo)),L=s.length,ile=L<5?.5:L<7?1:1.5;if(L<3||slowo.length<4||ZWYKLE.has(s))return null;let n=9,o=null,drugi=9;
  for(const[t,r]of JEDZENIE){if(Math.abs(t.length-L)>2)continue;const d=odlegly(s,t);if(d<n){drugi=n;n=d;o=r}else if(d<drugi)drugi=d}
  return n>0&&n<=ile&&drugi>n?o+slowo.slice(L).toLowerCase().replace(/^y/,/[kg]$/.test(o)?'i':'y'):null}
const r=(w,f='giu')=>WZ(w,f),P='(^|[^a-zà-ỹ\\d])',K='(?![a-zà-ỹ])',MIARY='(?:kromki|kromeczki|plastry|plasterki|kawałki|kawałeczki|łyżki|łyżeczki|szklanki|kostki|sztuki|garście|kubki|talerze|jajka|parówki|tosty)';
/* „mandarynki czy”, „czy kromki”: zgubione „t”. „Kawa czy herbata” to dalej jedno albo drugie. */
const STALE=[[r(P+'czy(?= '+MIARY+K+')'),(c,a,i,t)=>/(wiem|sprawd[a-zà-ỹ]*|zależy|pamiętam)[\s,]*$/iu.test(t.slice(0,i))||/ czy /i.test(t.slice(i+4))?c:a+'trzy'],[r('(^|[^a-zà-ỹ])(?!nie |wiem |albo |ani )([a-zà-ỹ]{3,}(?:ki|ka|ty|ny|gi)) czy(?=$|[,;.\\n]| (?:na|i|oraz|do|a|z|w) )'),'$1trzy $2'],
  [r(P+'(?:s?kryr|skir|z kir)(em|u|y|a)?'+K),'$1skyr$2'],[r(P+'[kh]an[ao]mber(t?)(em|a|y)?'+K),'$1camembert$3'],[r(P+'szak(iem|em|a|i)'+K),(c,a,k)=>a+'szejk'+({em:'iem'}[k]||k)],
  [r(P+'(?:o|a) shea'+K),'$1oshee'],[r(P+'(?:kola|cola)kolacj(a|ę|i)'+K),'$1cola na kolację']];
const WYJ=/^(zerowk|jedynk|dwojk|trojk|czwork|miseczk|szklank|szklan|kawalecz|kromk|kromecz|lyz|lyzecz|plaster|garsc)/;
/* zna(slowo bez ogonków): czy to słowo stoi w jakiejś nazwie. Oddaje tekst i słowa po zmianie. */
export function slysze(tekst,zna){let t=tekst;for(const[w,na]of STALE)t=t.replace(w,na);const nowe=[];
  t=t.replace(/[A-Za-zÀ-ÖØ-ỹ]{4,}/gu,w=>{const n=nz(w);if(w===w.toUpperCase()||gadka(w)||WYJ.test(n)||zna(n))return w;const p=podobne(w);if(!p)return w;nowe.push(nz(p));return p});return{t,nowe}}
