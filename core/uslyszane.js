/* Liczby i nazwy, które program od dyktowania zapisał inaczej, niż ktoś powiedział. Bez DOM i bez sieci, tylko tekst na tekst.
   „Osiemnaście kilo trzy razy dziesięć” przychodzi jako „18,3 x 10”, a „pięć pięć pięć” jako „555”. Tu wchodzi tylko to, co ma jedno znaczenie, bo takich ciężarów i powtórzeń nie ma.
   Wzory z 124 zdań przeczytanych syntezatorem i zapisanych otwartym programem (dział rynku, 23 grudnia 2026), nie z iPhone'a. „103 x 8” da się czytać na dwa sposoby, więc o to pyta lista: inne() w core/trening-zdanie.js. */
import {WZ} from './wzor.js?v=1.68.0';
const maleje=L=>L.every((x,i)=>!i||x<=L[i-1])&&L[0]-L.at(-1)<=6,cyfry=s=>s.split('').map(Number),
  // „10976” to 10, 9, 7, 6: ciąg bez spacji rozbity na powtórzenia, które nie rosną
  rozbij=s=>{const L=[];for(let i=0;i<s.length;){const n=s[i]==='1'?+s.slice(i,i+2):+s[i];if(n<3||n>15)return null;L.push(n);i+=String(n).length}return L.length>2&&maleje(L)?L:null};
const LICZBY=[
  // „czy serie po 10”, „czy x 12” to trzy serie
  [WZ(/(^|[^a-zà-ỹ])czy(?=\s+(?:seri[a-zà-ỹ]*(?![a-zà-ỹ])|(?:x|po|razy)\s*\d))/giu),'$1trzy'],
  // „27,53 x 10” to 27,5 kg i trzy serie
  [WZ(/(^|[^\d.,])(\d+,5)([2-6])(\s*(?:kg|kilo)(?![a-zà-ỹ]))?(?=\s*(?:seri[a-zà-ỹ]*\s*)?(?:x|po|razy)\s*\d)/giu),'$1$2 kg $3'],
  // „18,3 x 10”, „34,3 kg serię po 10” to 18 kg i trzy serie; „3 x 8,3 x 10” i „8,8,3 x 10” to listy
  [WZ(/((?:^|[^\d.,\s])\s*)(\d+),([2346])(\s*(?:kg|kilo)(?![a-zà-ỹ]))?(?=\s*(?:seri[a-zà-ỹ]*\s*)?(?:x|po|razy)\s*\d)/giu),(c,p,a,n,k,i,t)=>!k&&/(^|[^a-zà-ỹ])(x|na|po|razy)\s*$/iu.test(t.slice(0,i)+p)?c:`${p}${a} kg ${n}`],
  // „130 x 33 serie” to 3 powtórzenia i 3 serie
  [WZ(/(^|[^a-zà-ỹ])(x|na)(\s*)(\d{1,2})([2-6])(?=\s*seri[a-zà-ỹ]*(?![a-zà-ỹ]|\s*po))/giu),(c,p,x,s,r,n)=>+r<3||+r>30?c:`${p}${x}${s}${r} ${n}`],
  // „120 na 23 razy” to 20 powtórzeń, trzy razy; tak samo można zrobić 23, więc lista prosi o sprawdzenie
  [WZ(/(\d\s*(?:kg\s*|kilo\s*)?(?:x|na)\s*)2([34])(?=\s*razy(?![a-zà-ỹ]|\s*(?:po\s*)?\d))/giu),'$120¿ $2'],
  // „70 x 10 serie”: „10 serie” nikt nie powie, więc 10 to powtórzenia, a liczba serii zginęła; zwykle są trzy, lista prosi o sprawdzenie
  [WZ(/(^|[^a-zà-ỹ])(x|na)(\s*)([5-9]|1\d|2[05]|30)(?=\s*seri[eę](?![a-zà-ỹ]|\s*po))/giu),'$1$2$3$4¿ 3'],
  // „30 x 8 x 8 x 6” to 30 kg i trzy serie
  [WZ(/(^|[^\d.,x\s]\s*)(\d+(?:,5)?) x (\d+(?: x \d+){2,})(?!\d|[.,]\d|\s*(?:x|kg|kilo)(?![a-zà-ỹ]))/giu),(c,p,w,L)=>{const R=L.split(' x ').map(Number);return maleje(R)&&R[0]<=30&&parseFloat(w)>R[0]?`${p}${w} kg na ${R.join(', ')}`:c}],
  // „25,3 kg” bez powtórzeń: ciężar z ułamkiem, a nie 25 powtórzeń po 3 kg
  [WZ(/(^|[^\d.,])(\d{2,3}),([1-46-9])(?=\s*(?:kg|kilo)(?![a-zà-ỹ]))/giu),'$1$2 przecinek $3'],
  // „90 x 555”, „na 6,65”, „50,8876”, „80 x 88”
  [WZ(/(^|[^a-zà-ỹ])(x|na)(\s*)([3-9]{3,4})(?!\d|[.,]\d|\s*(?:kg|kilo|m|km|kcal)(?![a-zà-ỹ]))/giu),(c,p,x,s,d)=>maleje(cyfry(d))?p+x+s+cyfry(d).join(', '):c],
  [WZ(/(^|[^a-zà-ỹ])(x|na)(\s*)([3-9]),([3-9]{2,3})(?!\d|\s*(?:kg|kilo)(?![a-zà-ỹ]))/giu),(c,p,x,s,a,d)=>maleje(cyfry(a+d))?p+x+s+cyfry(a+d).join(', '):c],
  [WZ(/(^|[^\d.,])(\d{2,3}),([3-9]{3,4})(?!\d|\s*(?:kg|kilo)(?![a-zà-ỹ]))/giu),(c,p,w,d)=>maleje(cyfry(d))?`${p}${w} kg ${cyfry(d).join(', ')}`:c],
  [WZ(/(^|[^\d.,])(\d{2,3})(\s*(?:kg|kilo)?\s*(?:x|na)\s*)([5-9]{2})(?!\d|[.,]\d|\s*(?:kg|kilo|x)(?![a-zà-ỹ]))/giu),(c,p,w,x,d)=>+w>=40&&+d>50&&maleje(cyfry(d))?p+w+x+cyfry(d).join(', '):c],
  [/(^|[^\d.,])(\d{4,8})(?![\d.,]*\d|\s*(?:m|km|kg|kilo|kcal|g|ml|metr[a-zà-ỹ]*|krok[a-zà-ỹ]*)(?![a-zà-ỹ]))/giu,(c,p,d)=>{const L=rozbij(d);return L?p+L.join(', '):c}]];
/* Słowa z siłowni, których słownik dyktowania nie zna. Tylko takie zapisy, które w zdaniu o treningu nic innego nie znaczą. */
const SLOWA=[[/(?:fip|tip|vip|hip)\s*(?:trust|trast|frast)[a-zà-ỹ]*/giu,'hip thrust'],[/(?:koblet|goplet|goby)(?![a-zà-ỹ])/giu,'goblet'],[/(?:szlu[kr]s|szruks)(?:y|i|ami|ów)(?![a-zà-ỹ])/giu,'szrugsy'],[/face\s?p(?:oo|u)le?(?![a-zà-ỹ])/giu,'face pull'],[/tebar(?![a-zà-ỹ])/giu,'t-bar'],
  [/smi[ck](?:a|ie)(?![a-zà-ỹ])/giu,'smitha'],[/handl(e|i|a|ami|ach)(?![a-zà-ỹ])/giu,(c,k)=>'hantl'+(k==='a'?'i':k)],[/han(?:ty|ki)(?![a-zà-ỹ])/giu,'hantli'],[/nabica(?![a-zà-ỹ])/giu,'na biceps'],[/noławk/giu,'ławk'],[/chław/giu,'ław'],[/pod\s+chwytem/giu,'podchwytem'],
  [/wyci(?:ąb|ął)(?![a-zà-ỹ])/giu,'wyciąg'],[/brzucha\s+lachy/giu,'brzuch allahy'],[/gipy(?![a-zà-ỹ])/giu,'dipy'],[/słownic/giu,'suwnic'],[/przysiadł(?![a-zà-ỹ])/giu,'przysiad'],[/z\s+nosy\s+bokiem/giu,'wznosy bokiem'],[/dr(?:ożk|ążyk)/giu,'drążk'],[/sztand(a|ą|y|zie)(?![a-zà-ỹ])/giu,'sztang$1']].map(([re,na])=>[WZ('(^|[^a-zà-ỹ])'+re.source,'giu'),na]);
export function uslysz(t){
  for(const[re,na]of LICZBY)t=t.replace(re,na);
  for(const[re,na]of SLOWA)t=t.replace(re,(c,p,k)=>p+(typeof na==='string'?na.replace('$1',k||''):na(c,k)));
  return t}
