/* Kalorie podane przez człowieka wygrywają z szacunkiem: „płatki, banan, 300 ml mleka = 685 kcal”, „Obiad (394 kcal): …”, „razem 1206 kcal”.
   Jedna zasada zamiast spisu sposobów pisania: liczba sama mówi, czego dotyczy. Może to być rzecz tuż przed nią, wszystko od poprzedniej liczby, cały posiłek albo cały dzień, a wygrywa to, do czego najbardziej pasuje
   według kalorii z bazy. Zdanie daje tylko drobną podpowiedź (PRZED, kto ma własną liczbę). Suma dnia jest osobno (S): części liczą się po swojemu, a lista na końcu ma tyle, ile człowiek podał (doSumy).
   podane(tekst) wyjmuje liczby z tekstu, więc produkty rozpoznają się tak samo jak w tekście bez nich. rozlicz(lista, podane) rozdziela kalorie. Bez DOM. Test: tests/podane.js. */
import {nz} from './util.js?v=1.67.0';
import {POS,KTORY} from './zdanie.js?v=1.67.0';
const JEDN='(?:k?cal(?:ori[a-z]*)?|(?:kilo)?kalori[a-zà-ỹ]*)(?![a-zà-ỹ])\\.?',LICZBA='(?:(\\d{2,4}) ?[-–] ?)?(\\d{1,2} ?\\d{3}|\\d{1,4})(?:[.,]\\d+)?(?: ?\\/ ?[12]\\d{3})?',
  MAKRO='(?:[ ,;/|+]*(?:\\d+(?:[.,]\\d+)? ?g? ?(?:[BTW](?![a-zà-ỹ])|bia[łl]k[a-zà-ỹ]*|t[łl]uszcz[a-zà-ỹ]*|w[ęe]gl[a-zà-ỹ]*)|(?:[BTW]|bia[łl]k[ao]|t[łl]uszcz[ey]?|w[ęe]gl[a-zà-ỹ]*) ?[:=–-] ?\\d+(?:[.,]\\d+)? ?g?|[BTW]{3} ?:? ?\\d+(?: ?\\/ ?\\d+){2}))*',
  LICZBY=RegExp(`(?:${LICZBA}\\s?${JEDN}|(?:kaloryczność|kalorie|kcal)[^\\d\\n,;#]{0,30}(\\d{2,4})(?![\\d%]| ?[gx%])(?:\\s?${JEDN})?)${MAKRO}[^\\S\\n]*[)\\]/|]*`,'giu'), // iPhone sprzed iOS 16.4 nie zna warunku „przed tym nie stoi…”, więc początek w środku liczby albo słowa odrzuca dopiero podane()
  PRZED=/(?:->|=>|[-–—=~≈>/|([]|(^|[^a-zà-ỹ])(?:około|ok|jakieś|mniej więcej|razem|łącznie|to|ma|za|z)[ .:=]*)$/iu, // co stoi tuż przed liczbą i znika razem z nią: „- ok.”, „(”, „ma”
  NA_100=/^[^\n]{0,40}?cal[a-zà-ỹ]*\.? ?(?:\/|w|na|za) ?(?:100|sto) ?(?:g|ml)[a-z]*/iu,
  SUMA=/(?:^|[^a-zà-ỹ])(?:razem(?! z)|suma|sumując|podsumowując|łącznie|w sumie|ogółem|ogólnie|całość|cały dzień|bilans|total|menu|zamkni\S+)(?![a-zà-ỹ])/iu,
  // tych się nie zjadło: cel, limit, spalone, zostało
  LIMIT=/(?:^|[^a-zà-ỹ])(?:limit|(?:dieta|jad[łl]ospis)[^a-zà-ỹ\d]{0,3}\d|powinn|mog[ęe] (?:z?je|wypi)|cel(?:u|em)?(?![a-zà-ỹ])|deficyt|zapotrzebowani)/iu,NIE_JEDZ=/(?:^|[^a-zà-ỹ])(?:spal|odjąć|dołoży|zosta(?:ło|je|ły)|rower|spacer|siłown|trening|basen|bieżn|bieg|orbitrek)/iu,
  // zdanie z samą liczbą („Całe 1063 kcal”, „ja wczoraj ok. 1500 kcal”, „1 porcja: 291 kcal”): nie ma w nim jedzenia
  GADA=/^(?:cal\w*|ja|dzi[sś]\w*|wczoraj\w*|dzien|dnia|wysz\w+|byl\w*|to|mam|ma|dal\w*|zjadl\w*|jak\w*|okolo|ok|wiec|czyli|porcj\w*|i|a|w|na|sam\w*|moj\w*|tak|kcal|ogoln\w*|lacznie|razem|suma|sumie|bilans|(?:ponie|wto|sro|czwa|piat|sobo|niedz)\w*)$/,
  OSTRE=/[(,;+\n•*♥✔️]|[.!?](?=\s)/gu,LAGODNE=/ (?:i|oraz|plus|a) /g,NAG=RegExp(`(^|[^a-z])(?:${POS})(?![a-z])(?: *[:–-])?`,'g'),
  ZARAZ=RegExp(`^ *(a |i |oraz |potem )?(?:(?:na|w|do|po|przed|ob|kol) )?(?:${POS})(?![a-z])( *(?:[^a-z0-9 ]|$|i |a |oraz ))?`), // „tosty 380 kcal na śniadanie, …”, „śniadanie 400 kcal, a na obiad pizza”
  nagl=T=>{const o=[];let m;NAG.lastIndex=0;while(m=NAG.exec(T)){o.push({a:m.index+m[1].length,b:NAG.lastIndex});if(/[:–-]$/.test(m[0]))NAG.lastIndex--}return o}; // gdzie stoją nazwy posiłków
const koniec=(t,w)=>{let k=0;for(const m of t.matchAll(w))k=m.index+m[0].length;return k};
const bezKonca=t=>{let i=t.length;while(i&&/[^\S\n]/.test(t[i-1]))i--;return t.slice(0,i)}, // zwykłe / +$/ przy tysiącach spacji liczy się z kwadratu
  MA_LIT=/[a-zà-ỹ]/iu,POS_K=RegExp(`(?:^|[^a-z])(?:${POS})[^a-z]*$`),POS_N=RegExp(`(^|[^a-z])(?:${POS})[^a-z]*$`);
const ILE_KC=RegExp('\\d\\s?'+JEDN,'giu'),BEZ_KC=/((?:niadanie|biad|unch|olacja|zek[aą]ska|wieczorek) ?[:–-]? ?[1-9]\d{2})(?= *(?:\n|$))/gi; // „Kolacja 176” obok innych posiłków z „kcal”
export function podane(raw){
  if(raw.match(ILE_KC)?.length>1)raw=raw.replace(BEZ_KC,'$1 kcal');
  let t='',od=0,zm=0,m;const P=[];LICZBY.lastIndex=0;
  while(m=LICZBY.exec(raw)){const p2=raw.slice(Math.max(0,m.index-2),m.index);if(/^\d/.test(m[0])?/\d[.,/]?$/.test(p2):MA_LIT.test(p2.slice(-1))){LICZBY.lastIndex=m.index+1;continue}
    const za=m.index+m[0].length,po=raw.slice(za,za+40),v0=+(m[3]||m[2]).replace(/ /g,'');let v=m[1]?Math.round((+m[1]+v0)/2):v0,c=bezKonca(t+raw.slice(od,m.index)),w=m[0];
    for(let k;k=c.slice(-20).match(PRZED);){const x=k[0].slice((k[1]||'').length);w=x+w;c=bezKonca(c.slice(0,-x.length))}
    const c0=c.replace(/[\s:]+$/,''),zd=c0.slice(koniec(c0,/[\n.;,(!?]/g)),slow=zd.split(/\s+/).filter(x=>MA_LIT.test(x)).length,samo=slow<8&&!/\d/.test(zd),wyt=()=>{t=c0.slice(0,c0.length-zd.length);od=za;zm=1};
    if(v&&samo&&LIMIT.test(zd+' '+w)){wyt();continue}
    if(!v||v>9999||NIE_JEDZ.test((slow<2?c0.slice(koniec(c0.slice(0,-zd.length-1),/[\n.;,(!?]/g)):zd)+' '+w)||/^ *(?:spal|\/ *\d)/i.test(po)||/\dg?\/$/.test(raw.slice(Math.max(0,m.index-4),m.index))||/%$/.test(c)&&/^z/.test(w))continue;
    if(/\+ ?\/? ?-\s*$/.test(raw.slice(Math.max(0,m.index-6),m.index))){t=bezKonca(c).replace(/[+\/ -]+$/,'');od=za;zm=1;continue} // „1211 kcal +/- 1350 kcal”: druga liczba to cel
    const na=raw.slice(m.index,m.index+60).match(NA_100);if(na){t=c;od=m.index+Math.max(na[0].length,m[0].length);zm=1;continue}
    const suma=SUMA.test(zd+' '+w)||v>=1000&&!MA_LIT.test(c),razy=c.match(/(\d) ?[x×*]$/);if(razy){v*=+razy[1];c=c.slice(0,-razy[0].length)}
    const pr=c.slice(koniec(c,/[\n.;,(!?:]/g)),obok=/^ ?[a-zà-ỹ]/iu.test(po),sam=nz(pr).split(/[^a-z]+/).every(x=>!x||GADA.test(x))&&!(obok&&v<1000&&!MA_LIT.test(pr)) /* „250 kcal baton” */;if((suma&&!SUMA.test(w)||sam&&MA_LIT.test(pr))&&samo)wyt();else t=c; // „Moje menu miało ok. 2200 kcal”: znika całe to zdanie
    od=za;if(/\)/.test(w)&&!/\(/.test(w)){const i=t.lastIndexOf('(');if(i>t.lastIndexOf('\n')&&!/[\d)]/.test(t.slice(i))&&t.slice(i).split(' ').length<6)t=t.slice(0,i);else t+=')'} // „(było tego z 800 kcal)”
    const nag=/^\s*:/.test(po)||POS_K.test(nz(P.length?t.slice(P.at(-1).at).slice(-60):t.slice(-60)));t=nag?t.trimEnd():t.replace(/[\s:=–-]+$/,'');
    if(nag&&/[(\[]/.test(w)&&/^\s*\n/.test(po)){const h=POS_N.exec(nz(t)),i=h&&h.index+h[1].length;if(h&&!/(?:^|\s)(?:na|do|po|przed|w|z)\s*$/i.test(t.slice(0,i)))t=t.slice(0,i)+'\n'+t.slice(i)+':'} // „… i awokado PODWIECZOREK (470 kcal)”: to nagłówek, a nie awokado na podwieczorek
    P.push({v,at:t.length,nag,suma,zd:/[.!?]$/.test(t),kon:/^\s*([.;\n]|$)/.test(po)||/\.\s*$/.test(w),rowna:/=/.test(w),sam,obok,i:/^\s*(?:i|oraz|plus|\+)\s/i.test(po)});
    const zr=ZARAZ.exec(nz(po));t+=zr?nag||zr[1]||zr[2]==null?', ':' ':nag||!MA_LIT.test(t.slice(koniec(t,/[\n,;]/g)))||/^\s*(?:[,;.+:\n]|$)/.test(po)?' ':', '}
  return P.length||zm?{t:t+raw.slice(od),...dzien(P)}:null}

/* Suma całego dnia: nazwana („razem”, „w sumie”), jedyna liczba, która stoi sama, albo ta, która równa się reszcie. Oddaje {P: kalorie części, S: suma albo nic}. */
function dzien(P){const bez=p=>P.filter(q=>q!==p),d=p=>{const s=bez(p).filter(q=>!q.suma||q.v<p.v*.97).reduce((a,q)=>a+q.v,0);return s?Math.abs(p.v/s-1):9},N=P.filter(p=>p.suma);
  let S=N.length>1?N.filter(p=>d(p)<.2).sort((a,b)=>d(a)-d(b))[0]||(N.at(-1).v>=Math.max(...P.map(p=>p.v))?N.at(-1):null):N[0]&&(P.length<2||N[0].v>.8*bez(N[0]).reduce((a,q)=>a+q.v,0))?N[0]:null;
  if(!S&&P.length===1&&P[0].sam&&!P[0].nag)S=P[0];
  if(!S&&P.length>1)S=[P.at(-1),P[0]].find(p=>p.sam&&!p.nag&&(P.length>2&&d(p)<.12||p.v>.88*bez(p).reduce((a,q)=>a+q.v,0)));if(S&&P.length>2&&d(S)<.12)S.suma=true;
  return S?{P:bez(S).filter(p=>!p.suma||p.v<S.v*.97),S}:{P}}

const blad=d=>d<2.8?d*d/2:4+(d-2.8)*1.5,KC=x=>x.brak?0:x.kcal*x.g/100,suma=L=>L.reduce((a,x)=>a+KC(x),0);
/* Rzeczy, których ilości nikt nie podał, biorą resztę kalorii na siebie (gramy), a podane gramy zostają. Gdy wszystko ma podaną ilość, zmienia się kaloryczność, a przy dużej różnicy zostają same kalorie bez gramów (kc),
   żeby Szlif nie zapamiętał na następny raz ryżu po 300 kcal. Brakuje więcej niż połowy: reszta idzie na jedyną nieznaną rzecz albo na wiersz „Reszta”, a nie na maliny po 800 kcal. */
function skaluj(L,v,o){const Z=L.filter(x=>!x.brak),W=Z.filter(x=>!x.il&&!x.kc),B=L.filter(x=>x.brak&&/[a-z]{3}/.test(nz(x.txt||''))),s=suma(Z),w=suma(W),f=w?(v-s+w)/w:0,d=v/s,kc=q=>x=>{for(const p of['kcal','p','f','c'])x[p]*=q};if(!s)return[];
  Z.forEach(x=>{x.sure=true;x.pod=1});
  if(B.length===1&&d>1.3||d>1.6&&!(f>0&&f<=1.6)){const r=Math.round(v-s),n=o.wpis(B.length===1?B[0].txt:'',r,Z[0].meal);if(n){const y=B.length===1?B[0]:Z.at(-1);return[{...n,meal:y.meal,txt:y.txt,g:100,sure:true,pod:1,...y.k?{k:y.k}:{},...y.q!=null?{q:y.q}:{}},y,B.length===1]}}
  if(f>=.33&&f<=3)W.forEach(x=>{const g=Math.max(1,Math.round(x.g*f));kc(x.g*f/g)(x);if(x.g0)x.g0*=g/x.g;x.g=g});
  else if(d>=.7&&d<=1.4)Z.forEach(kc(d));else Z.forEach(x=>{kc(d*x.g/100)(x);Object.assign(x,{g:100,kc:1,n:1})});return[]}
/* o.wpis(nazwa, kcal, posiłek): wpis z samych kalorii; pusta nazwa to reszta posiłku. Oddaje listę z sumą człowieka albo null, gdy nie da się nic przypisać.
   L.albo: liczba pasuje i do jednej rzeczy, i do całego posiłku; z o.albo wychodzi ta druga możliwość. */
export function rozlicz(L,{t,P,S},o){const L0=S&&structuredClone(L);
  if(S&&!S.suma){const h=nagl(nz(t)).at(-1),naj=suma(L.filter(x=>x.meal===L.at(-1).meal)),dz=suma(L); // „…kolacja: twaróg, pomidor\n250 kcal”: sama liczba pasuje do kolacji, a nie do dnia
    if(h&&S.at>h.a&&dz>naj&&!P.some(p=>p.at>h.a)&&Math.abs(Math.log(S.v/naj))+.3<Math.abs(Math.log(S.v/dz)))P=[...P,S],S=null}
  const L1=P.length?czesci(L,t,P,o):L;return S?doSumy(L1||L0,S.v,o,L1?0:1):L1}
function czesci(L,t,P,o){
  const T=nz(t);let N=nagl(T);const uz=[],gr={},ktory=n=>KTORY(T.slice(n.a,n.b).replace(/^2[.]? /,'ii ')),wolne=(i,n)=>!uz.some(([a,b])=>i<b&&i+n>a);
  const M=new Map;for(const x of L){const s=nz(x.txt||''),k=(x.k||'')+'|'+x.meal,od=gr[k]??gr.x??0;let i=s?T.indexOf(s,od):-1;while(i>=0&&!wolne(i,s.length))i=T.indexOf(s,i+1);if(i<0&&s){i=T.indexOf(s);while(i>=0&&!wolne(i,s.length))i=T.indexOf(s,i+1)}
    const q=k+'|'+s;if(i>=0&&gr[q]&&N.some(n=>n.a>=gr[q]&&n.a<i)){M.set(x,gr[q]);continue}gr[q]=i>=0?i+1:0; // „pomidor/ogórek” daje pomidora dwa razy, a ten z obiadu to inny
    let n=s.length;if(i<0){const w=s.split(/[^a-z]+/).filter(w=>w.length>3).map(w=>[T.indexOf(w,od),w.length]).filter(w=>w[0]>=0&&wolne(...w));i=Math.min(...w.map(w=>w[0]),1e9);if(i<1e9){n=Math.max(...w.filter(w=>w[0]<i+n+6).map(w=>w[0]+w[1]))-i;const l=T.slice(0,i).match(/\d+ ?x? ?$/);if(l)i-=l[0].length,n+=l[0].length}else i=-1} // „chrupkie pieczywo” po uporządkowaniu to „pieczywo chrupkie”
    if(i>=0){uz.push([i,i+n]);gr[k]=i+n;gr.x=Math.max(gr.x||0,gr[k]);M.set(x,i)}else M.set(x,s?od:N.find(n=>ktory(n)===x.meal)?.b??od)}
  N=N.filter(n=>{const W=[...M].sort((a,b)=>a[1]-b[1]),a=W.filter(w=>w[1]<n.a).at(-1),b=W.find(w=>w[1]>=n.b);return!a||!b||a[0].meal!==b[0].meal||a[0].k!==b[0].k||/(^|[\n.])[^a-z]*$/.test(T.slice(0,n.a))}); // „trendy lunch z pomidorami” nie zaczyna posiłku
  const R=()=>L.filter(x=>M.has(x)),miedzy=(a,b)=>R().filter(x=>M.get(x)>=a&&M.get(x)<b),dane=new Set;let albo=0;const wez=(p,K)=>{K=K.filter((k,i)=>k.L.some(x=>!x.brak||/[a-z]{3}/.test(nz(x.txt||'')))&&!K.slice(0,i).some(q=>q.L.length===k.L.length&&q.L.every(x=>k.L.includes(x))));
    for(const k of K){const e=suma(k.L);k.koszt=(e?blad(Math.abs(Math.log(p.v/e)/.4)):k.L.length>1||p.v>1200?3:1)+k.z} // jak w rachunku prawdopodobieństwa: szacunek myli się zwykle o jakieś 40%, a z to minus logarytm tego, jak często ludzie tak piszą
    return K.sort((a,b)=>a.koszt-b.koszt)};
  let roz=0;const daj=(K,v)=>{roz=1;const[n,y,za]=skaluj(K,v,o);K.forEach(x=>x.brak||dane.add(x));if(n){L.splice(L.indexOf(y)+(za?0:1),za?1:0,n);M.set(n,M.get(y));if(za)M.delete(y);dane.add(n)}};
  const zapisz=(p,k)=>{const od=Math.min(...k.L.map(x=>M.get(x))),s=k.po?k.L.length<2?k.L[0].txt||'':'':t.slice(od,p.at).trim(),zn=k.L.filter(x=>!x.brak),meal=k.L[0].meal;
    let w=null;if(k.L.length&&s&&!k.dol&&(zn.length<2&&k.L.length<3||!/[,;+\n]| i | oraz | plus /.test(s)))w=o.wpis(s.replace(/[\s(\[:=–-]+$/,''),p.v,meal);
    if(!w&&s&&!k.dol&&!/[,;+\n\d]/.test(s)&&p.v>2*suma(zn)&&s.split(' ').length<9)w=o.wpis(s,p.v,meal); // „pomidor faszerowany ryżem i brokułem”, a Szlif zna tylko pomidora
    if(w&&!k.dol){const j=L.indexOf(k.L[0]);const n={...w,meal,txt:s,g:100,sure:true,...k.L[0].k?{k:k.L[0].k}:{},...k.L[0].q!=null?{q:k.L[0].q}:{}};L.splice(j,0,n);for(const x of k.L){L.splice(L.indexOf(x),1);M.delete(x)}M.set(n,od);dane.add(n)}
    else if(zn.length)daj(k.L,p.v);else return 0;return 1};
  const posilek=(p,m,nazwa)=>{const h=N.filter(n=>n.a<p.at).at(-1),w=m!=null&&(nazwa||h)&&o.wpis(nazwa||t.slice(h.a,h.b).replace(/[\s:–-]+$/,''),p.v,m);if(!w)return 0;const w0=L[0];for(const x of L.filter(x=>x.nic&&(P.length<2||x.meal===m)))L.splice(L.indexOf(x),1);const za=L.findIndex(x=>M.get(x)>=p.at),n={...w,meal:m,txt:'',g:100,sure:true,...w0.k?{k:w0.k}:{},...w0.q!=null?{q:w0.q}:{}};L.splice(za<0?L.length:za,0,n);M.set(n,p.at);dane.add(n);return 1}; // „śniadanie 400, obiad 700”
  let ile=0;const reszta=[],dalej=p=>miedzy(p.at,p.at+(T.slice(p.at).search(/[,;+\n]/)+1||1e9)),przedO=i=>{const h=N.filter(n=>n.a<P[i].at).at(-1);return miedzy(Math.max(h?h.b:0,i&&!P[i-1].nag?P[i-1].at:0),P[i].at)};
  P.forEach((p,i)=>{const h=N.filter(n=>n.a<p.at).at(-1),nast=N.find(n=>n.a>=p.at),pop=i&&!P[i-1].nag?P[i-1].at:0,od=Math.max(h?h.b:0,pop),przed=miedzy(od,p.at).filter(x=>!dane.has(x)),s=T.slice(od,p.at);
    Object.assign(p,{h:h?h.b:0,nast:nast?nast.a:1e9});const wn=t.slice(od,p.at).lastIndexOf('('),a1=od+koniec(wn>=0&&!/\)/.test(t.slice(od+wn,p.at))?t.slice(od,od+wn)+' '+t.slice(od+wn+1,p.at):t.slice(od,p.at),OSTRE) /* „4 kostki (te cztery kostki to 200 kcal)” */,a2=od+koniec(s,LAGODNE),r1=przed.filter(x=>M.get(x)>=a1),sam=!/[a-z]/.test(T.slice(a1,p.at));
    if(sam&&p.obok&&!p.suma&&!p.nag&&!p.zd){const Z=dalej(p),do_i=Z.filter(x=>M.get(x)<p.at+(T.slice(p.at).search(/ (?:i|oraz|plus) /)+1||1e9));if(Z.length)return void(ile+=zapisz(p,{...wez(p,[{L:do_i,z:0},{L:Z,z:.5}].filter(k=>k.L.length))[0]||{L:Z},po:1}))} // „100 kcal banan, 200 kcal jogurt”
    if(!p.suma&&!p.nag&&!p.sam&&!sam&&!p.zd&&!miedzy(od,p.at).length){const n=T.slice(a1,p.at).trim(),b=h&&a1<=h.b?h.a:a1;if(n.split(/\s+/).length<5&&!/(?:^|[^a-z])(?:co|to|daj\w+|dal\w*|wysz\w*|wych\w+|ma|mia\w+|lacz\w+|licz\w*|by\w+|jest|okolo|zjad\w+|tego|tym)(?![a-z])/.test(n)&&posilek(p,h?ktory(h):(miedzy(0,p.at).at(-1)||L[0]).meal,t.slice(b,p.at).trim().replace(/ (?:jakie[sś]|tak)$/i,''))){ile++;return}} // „drugie danie 600 kcal”, „lunch z pracy 650 kcal”: Szlif nie zna tej rzeczy, ale człowiek ją nazwał
    if(p.suma||p.nag||!przed.length||sam||p.zd){reszta.push([p,i]);return}
    const wl=P.filter(q=>!q.suma&&!q.nag&&q.at>=p.h&&q.at<p.nast).length,il=L=>L.some(x=>x.il),kon=p.kon||!/[a-z]/.test(T.slice(p.at,p.nast)),z=L=>(p.rowna?4:wl<2&&p.h&&kon?3:wl<2?.5:kon?1:.3)-(!il(L)&&il(przed)&&!p.rowna?1.5:0),r2=przed.filter(x=>M.get(x)>=a2),
      sr=wl<2&&/^[^\n.;]*[a-z]{3}/.test(T.slice(p.at).replace(/^[\s,)!]+/,''))&&miedzy(p.at,Math.min(p.nast,p.at+40)).length?2.5:0,
      dol=wl<2&&/^ *\n/.test(T.slice(p.at))&&!/\n/.test(s)?miedzy(p.at,p.nast).filter(x=>!dane.has(x)):[], // „Śniadanie: kanapka z kurczakiem 385 kcal”, a w następnych wierszach jej składniki
      K=wez(p,[...dol.length?[{L:[...przed,...dol],z:0,dol:1}]:[],{L:przed,z:(wl<2?0:.3)+sr+(dol.length?1:0)},{L:r1,z:z(r1)},...a2>a1&&!/ ze? /.test(T.slice(a1,a2))?[{L:r2,z:z(r2)+.7}]:[]]);if(!K.length||K[0].koszt>9&&K[0].L.length>3)return;
    const dr=K.find(k=>k!==K[0]&&k.koszt-K[0].koszt<1.5&&Math.abs(suma(przed.filter(x=>!k.L.includes(x)))-suma(przed.filter(x=>!K[0].L.includes(x))))>=100);if(dr)albo=1;ile+=zapisz(p,dr&&o.albo?dr:K[0])});
  // nagłówki i sumy na końcu, bo liczą się już z tym, co ma własną liczbę
  const naz=reszta.filter(([p])=>p.nag).map(([p])=>{const h=N.filter(n=>n.a<p.at).at(-1);return[p,h?ktory(h):null]});
  for(const[p,m]of naz){if(p.i&&posilek(p,m)){ile++;continue}const ten=m!=null&&naz.filter(q=>q[1]===m).length<2?L.filter(x=>x.meal===m):[],po=ten.length?ten:miedzy(p.at,p.nast),W=po.filter(x=>!dane.has(x)),zost=p.v-suma(po.filter(x=>dane.has(x)));let Z=W;
    if(p.obok&&W.length>1){const k=p.at+(T.slice(p.at).search(/[,;+\n]/)+1||1e9),pierw=W.filter(x=>M.get(x)<k);if(pierw.length<W.length&&Math.abs(Math.log(p.v/(suma(pierw)||150)))+.25<Math.abs(Math.log(p.v/(suma(W)||150))))Z=pierw}
    if(Z.some(x=>!x.brak)&&zost>0){daj(Z,Z===W?zost:p.v);ile++}else if(!po.length){if(p.obok||!posilek(p,m))return null;ile++}else ile++} // posiłek po nazwie, więc „Obiad - 272 kcal” może stać w osobnym spisie pod jadłospisem, a „kebab na obiad (700 kcal)” za jedzeniem
  for(const[p,i]of reszta.filter(([p])=>!p.nag)){const wsz=p.suma?R():miedzy(0,p.at);if(!wsz.length){const Z=dalej(p);if(Z.length)ile+=zapisz(p,{L:Z,po:1});continue}
    const c=miedzy(0,p.at).at(-1)||wsz[0],dz=N.length>1&&(p.suma||p.v>=1000),K=wez(p,[{L:miedzy(0,p.at).filter(x=>x.meal===c.meal&&x.k===c.k),z:dz?2:.3},{L:przedO(i),z:dz?2:0},{L:wsz,z:dz?0:2,dz:1}].filter(k=>suma(k.L)));if(!K.length)continue;
    const W=K[0].L.filter(x=>!dane.has(x)),s=suma(K[0].L),w=suma(W);if(w&&p.v>s-w&&Math.abs(p.v/s-1)>=.02)daj(W,p.v-s+w);ile++}
  Object.assign(L,{dane,albo,roz});return ile?L:null}
// cały dzień ma tyle, ile człowiek podał: najpierw rośnie albo maleje to, co nie ma własnej liczby
function doSumy(L,v,o){const D=L.dane||new Set,Z=L.filter(x=>!x.brak),W=Z.filter(x=>!D.has(x)),R=suma(Z),w=v-R+suma(W);if(!R)return null;if(Math.abs(v/R-1)<=(D.size?.05:.01))return L;
  L.roz=1;const razem=W.length&&w>suma(W)*.4?[W,w]:v<R?[Z,v]:null,[n,y,za]=razem?skaluj(...razem,o):[o.wpis('',Math.round(v-R),Z.at(-1).meal),Z.at(-1)];
  if(n)L.splice(L.indexOf(y)+(za?0:1),za?1:0,razem?n:{...y,...n,meal:y.meal,g:100,kc:1,il:0,sure:true,txt:'',alt:null,ile:null});return L}
