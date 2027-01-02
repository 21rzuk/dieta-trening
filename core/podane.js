/* Kalorie podane przez człowieka wygrywają z szacunkiem: „płatki, banan, 300 ml mleka = 685 kcal”, „Obiad (394 kcal): …”, „razem 1206 kcal”.
   Jedna zasada zamiast spisu sposobów pisania: liczba sama mówi, czego dotyczy. Może to być rzecz tuż przed nią, wszystko od poprzedniej liczby, cały posiłek albo cały dzień, a wygrywa to, do czego najbardziej pasuje
   według kalorii z bazy. Zdanie daje tylko drobną podpowiedź (PRZED, kto ma własną liczbę). Gdy pasują dwie rzeczy, lista pokazuje obok „Albo…” i zmienia się to jednym stuknięciem.
   podane(tekst) wyjmuje liczby z tekstu, więc produkty rozpoznają się tak samo jak w tekście bez nich. rozlicz(lista, podane) rozdziela kalorie. Bez DOM. Test: tests/podane.js. */
import {nz} from './util.js?v=1.66.0';
import {POS} from './zdanie.js?v=1.66.0';
const JEDN='(?:k?cal(?:ori[a-z]*)?|(?:kilo)?kalori[a-zà-ỹ]*)(?![a-zà-ỹ])\\.?',LICZBA='(?:(\\d{2,4}) ?[-–] ?)?(\\d{1,2} ?\\d{3}|\\d{1,4})(?:[.,]\\d+)?(?: ?\\/ ?[12]\\d{3})?',
  MAKRO='(?:[ ,;/|+]*(?:\\d+(?:[.,]\\d+)? ?g? ?(?:[BTW](?![a-zà-ỹ])|bia[łl]k[a-zà-ỹ]*|t[łl]uszcz[a-zà-ỹ]*|w[ęe]gl[a-zà-ỹ]*)|(?:[BTW]|bia[łl]k[ao]|t[łl]uszcz[ey]?|w[ęe]gl[a-zà-ỹ]*) ?[:=–-] ?\\d+(?:[.,]\\d+)? ?g?))*',
  LICZBY=RegExp(`(?:(?<!\\d[.,/]?)${LICZBA}\\s?${JEDN}|(?<![a-zà-ỹ])(?:kaloryczność|kalorie|kcal)[^\\d\\n,;]{0,30}(\\d{2,4})(?![\\d%]| ?[gx%])(?:\\s?${JEDN})?)${MAKRO}[^\\S\\n]*[)\\]/|]*`,'giu'),
  PRZED=/(?:->|=>|[-–—=~≈>/|([]|(?<![a-zà-ỹ])(?:około|ok|jakieś|mniej więcej|razem|łącznie|to|ma|za|z)[ .:=]*)$/iu, // co stoi tuż przed liczbą i znika razem z nią: „- ok.”, „(”, „ma”
  NA_100=/^[^\n]{0,40}?cal[a-zà-ỹ]*\.? ?(?:\/|w|na|za) ?(?:100|sto) ?(?:g|ml)[a-z]*/iu,
  SUMA=/(?:^|[^a-zà-ỹ])(?:razem(?! z)|suma|sumując|podsumowując|łącznie|w sumie|ogółem|ogólnie|całość|cały dzień|bilans|total|menu)(?![a-zà-ỹ])/iu,
  // tych się nie zjadło: cel, limit, spalone, zostało
  LIMIT=/(?:^|[^a-zà-ỹ])(?:limit|powinn|cel(?:u|em)?(?![a-zà-ỹ])|deficyt|zapotrzebowani)/iu,NIE_JEDZ=/(?:^|[^a-zà-ỹ])(?:spal|odjąć|dołoży|zosta(?:ło|je|ły)|rower|spacer|siłown|trening|basen|bieżn|bieg|orbitrek)/iu,
  OSTRE=/[(,;+\n•*♥✔️]|[.!?](?=\s)/gu,LAGODNE=/ (?:i|oraz|plus|a) /g,NAG=RegExp(`(?<![a-z])(?:${POS})(?![a-z])(?: *[:–-])?`,'g');
const koniec=(t,w)=>{let k=0;for(const m of t.matchAll(w))k=m.index+m[0].length;return k};
const bezKonca=t=>{let i=t.length;while(i&&/[^\S\n]/.test(t[i-1]))i--;return t.slice(0,i)}, // zwykłe / +$/ przy tysiącach spacji liczy się z kwadratu
  MA_LIT=/[a-zà-ỹ]/iu,POS_K=RegExp(`(?:^|[^a-z])(?:${POS})[^a-z]*$`);
export function podane(raw){
  let t='',od=0,zm=0;const P=[];
  for(const m of raw.matchAll(LICZBY)){
    const za=m.index+m[0].length,po=raw.slice(za,za+40),v0=+(m[3]||m[2]).replace(/ /g,'');let v=m[1]?Math.round((+m[1]+v0)/2):v0,c=bezKonca(t+raw.slice(od,m.index)),w=m[0];
    for(let k;k=c.slice(-20).match(PRZED);){w=k[0]+w;c=bezKonca(c.slice(0,-k[0].length))}
    const c0=c.replace(/[\s:]+$/,''),zd=c0.slice(koniec(c0,/[\n.;,(!?]/g)),slow=zd.split(/\s+/).filter(x=>MA_LIT.test(x)).length,samo=slow<8&&!/\d/.test(zd),wyt=()=>{t=c0.slice(0,c0.length-zd.length);od=za;zm=1};
    if(v&&samo&&LIMIT.test(zd+' '+w)){wyt();continue}
    if(!v||v>9999||NIE_JEDZ.test(zd+' '+w)||/^ *(?:spal|\/ *\d)/i.test(po)||/\dg?\/$/.test(raw.slice(Math.max(0,m.index-4),m.index))||/%$/.test(c)&&/^z/.test(w))continue;
    const na=raw.slice(m.index,m.index+60).match(NA_100);if(na){t=c;od=m.index+Math.max(na[0].length,m[0].length);zm=1;continue}
    const suma=SUMA.test(zd+' '+w)||v>=1000&&!MA_LIT.test(c),razy=c.match(/(\d) ?[x×*]$/);if(razy){v*=+razy[1];c=c.slice(0,-razy[0].length)}
    if(suma&&samo&&!SUMA.test(w))wyt();else t=c; // „Moje menu miało ok. 2200 kcal”: znika całe to zdanie
    od=za;if(/\)/.test(w)&&!/\(/.test(w)){const i=t.lastIndexOf('(');if(i>t.lastIndexOf('\n')&&!/[\d)]/.test(t.slice(i))&&t.slice(i).split(' ').length<6)t=t.slice(0,i);else t+=')'} // „(było tego z 800 kcal)”
    const nag=/^\s*:/.test(po)||POS_K.test(nz(t.slice(-60)));t=nag?t.trimEnd():t.replace(/[\s:=–-]+$/,'');
    P.push({v,at:t.length,nag,suma,zd:/[.!?]$/.test(t),kon:/^\s*([.;\n]|$)/.test(po)||/\.\s*$/.test(w),rowna:/=/.test(w),obok:/^ ?[a-zà-ỹ]/iu.test(po)});
    t+=nag||!MA_LIT.test(t.slice(koniec(t,/[\n,;]/g)))||/^\s*(?:[,;.+:\n]|$)/.test(po)?' ':', '}
  return P.length||zm?{t:t+raw.slice(od),P}:null}

const blad=d=>d<2.8?d*d/2:4+(d-2.8)*1.5,KC=x=>x.brak?0:x.kcal*x.g/100,suma=L=>L.reduce((a,x)=>a+KC(x),0);
/* Rzeczy, których ilości nikt nie podał, biorą resztę kalorii na siebie (gramy), a podane gramy zostają. Gdy wszystko ma podaną ilość, zmienia się kaloryczność, a przy dużej różnicy zostają same kalorie bez gramów (kc),
   żeby Szlif nie zapamiętał na następny raz ryżu po 300 kcal. Brakuje więcej niż połowy: reszta idzie na jedyną nieznaną rzecz albo na wiersz „Reszta”, a nie na maliny po 800 kcal. */
function skaluj(L,v,o){const Z=L.filter(x=>!x.brak),W=Z.filter(x=>!x.il&&!x.kc),B=L.filter(x=>x.brak&&/[a-z]{3}/.test(nz(x.txt||''))),s=suma(Z),w=suma(W),f=w?(v-s+w)/w:0,d=v/s,kc=q=>x=>{for(const p of['kcal','p','f','c'])x[p]*=q};if(!s)return[];
  Z.forEach(x=>{x.sure=true;x.pod=1});
  if(B.length===1&&d>1.3||d>2&&!(f>0&&f<=2)){const r=Math.round(v-s),n=o.wpis(B.length===1?B[0].txt:'',r,Z[0].meal);if(n){const y=B.length===1?B[0]:Z.at(-1);return[{...n,meal:y.meal,txt:y.txt,g:100,sure:true,pod:1,...y.k?{k:y.k}:{},...y.q!=null?{q:y.q}:{}},y,B.length===1]}}
  if(f>=.33&&f<=3)W.forEach(x=>{const g=Math.max(1,Math.round(x.g*f));kc(x.g*f/g)(x);if(x.g0)x.g0*=g/x.g;x.g=g});
  else if(d>=.7&&d<=1.4)Z.forEach(kc(d));else Z.forEach(x=>{kc(d*x.g/100)(x);Object.assign(x,{g:100,kc:1,n:1})});return[]}
/* o.wpis(nazwa, kcal, posiłek): wpis z samych kalorii. o.wyb: {numer liczby: 1} po stuknięciu w „Albo…”. Pusta nazwa to reszta posiłku. Zwraca listę z polem albo:[{i, meal, v: kalorie, co: rzecz, której miałyby dotyczyć, a pusto, gdy całości}], a gdy nie da się nic przypisać, null. */
export function rozlicz(L,{t,P},o){
  let N=[...nz(t).matchAll(NAG)].map(m=>({a:m.index,b:m.index+m[0].length}));const T=nz(t),uz=[],gr={},wolne=(i,n)=>!uz.some(([a,b])=>i<b&&i+n>a);
  const M=new Map;for(const x of L){const s=nz(x.txt||''),k=(x.k||'')+'|'+x.meal,od=gr[k]??gr.x??0;let i=s?T.indexOf(s,od):-1;while(i>=0&&!wolne(i,s.length))i=T.indexOf(s,i+1);if(i<0&&s){i=T.indexOf(s);while(i>=0&&!wolne(i,s.length))i=T.indexOf(s,i+1)}
    const q=k+'|'+s;if(i>=0&&gr[q]&&N.some(n=>n.a>=gr[q]&&n.a<i)){M.set(x,gr[q]);continue}gr[q]=i>=0?i+1:0; // „pomidor/ogórek” daje pomidora dwa razy, a ten z obiadu to inny
    let n=s.length;if(i<0){const w=s.split(/[^a-z]+/).filter(w=>w.length>3).map(w=>[T.indexOf(w,od),w.length]).filter(w=>w[0]>=0&&wolne(...w));i=Math.min(...w.map(w=>w[0]),1e9);if(i<1e9){n=Math.max(...w.filter(w=>w[0]<i+n+6).map(w=>w[0]+w[1]))-i;const l=T.slice(0,i).match(/\d+ ?x? ?$/);if(l)i-=l[0].length,n+=l[0].length}else i=-1} // „chrupkie pieczywo” po uporządkowaniu to „pieczywo chrupkie”
    if(i>=0){uz.push([i,i+n]);gr[k]=i+n;gr.x=Math.max(gr.x||0,gr[k]);M.set(x,i)}else M.set(x,od)}
  N=N.filter(n=>{const W=[...M].sort((a,b)=>a[1]-b[1]),a=W.filter(w=>w[1]<n.a).at(-1),b=W.find(w=>w[1]>=n.b);return!a||!b||a[0].meal!==b[0].meal||a[0].k!==b[0].k||/(^|[\n.])[^a-z]*$/.test(T.slice(0,n.a))}); // „trendy lunch z pomidorami” nie zaczyna posiłku
  const R=()=>L.filter(x=>M.has(x)),miedzy=(a,b)=>R().filter(x=>M.get(x)>=a&&M.get(x)<b),dane=new Set,albo=[],wez=(p,K)=>{K=K.filter((k,i)=>k.L.some(x=>!x.brak||/[a-z]{3}/.test(nz(x.txt||'')))&&!K.slice(0,i).some(q=>q.L.length===k.L.length&&q.L.every(x=>k.L.includes(x))));
    for(const k of K){const e=suma(k.L);k.koszt=(e?blad(Math.abs(Math.log(p.v/e)/.4)):k.L.length>1||p.v>1200?3:1)+k.z} // jak w rachunku prawdopodobieństwa: szacunek myli się zwykle o jakieś 40%, a z to minus logarytm tego, jak często ludzie tak piszą
    return K.sort((a,b)=>a.koszt-b.koszt)};
  const daj=(K,v)=>{const[n,y,za]=skaluj(K,v,o);K.forEach(x=>x.brak||dane.add(x));if(n){L.splice(L.indexOf(y)+(za?0:1),za?1:0,n);M.set(n,M.get(y));if(za)M.delete(y);dane.add(n)}};
  const zapisz=(p,k,i)=>{const od=Math.min(...k.L.map(x=>M.get(x))),s=t.slice(od,p.at).trim(),zn=k.L.filter(x=>!x.brak),meal=k.L[0].meal;
    let w=null;if(k.L.length&&!k.po&&(zn.length<2&&k.L.length<3||!/[,;+\n]| i | oraz | plus /.test(s)))w=o.wpis(s.replace(/[\s(\[:=–-]+$/,''),p.v,meal);
    if(!w&&!/[,;+\n\d]/.test(s)&&p.v>2*suma(zn)&&s.split(' ').length<9)w=o.wpis(s,p.v,meal); // „pomidor faszerowany ryżem i brokułem”, a Szlif zna tylko pomidora
    if(w){const j=L.indexOf(k.L[0]);const n={...w,meal,txt:s,g:100,sure:true,...k.L[0].k?{k:k.L[0].k}:{},...k.L[0].q!=null?{q:k.L[0].q}:{}};L.splice(j,0,n);for(const x of k.L){L.splice(L.indexOf(x),1);M.delete(x)}M.set(n,od);dane.add(n)}
    else if(zn.length)daj(k.L,p.v);else return 0;return 1};
  let ile=0;const reszta=[],dalej=p=>miedzy(p.at,p.at+(T.slice(p.at).search(/[,;+\n]/)+1||1e9)),przedO=i=>{const h=N.filter(n=>n.a<P[i].at).at(-1);return miedzy(Math.max(h?h.b:0,i&&!P[i-1].nag?P[i-1].at:0),P[i].at)};
  P.forEach((p,i)=>{const h=N.filter(n=>n.a<p.at).at(-1),nast=N.find(n=>n.a>=p.at),pop=i&&!P[i-1].nag?P[i-1].at:0,od=Math.max(h?h.b:0,pop),przed=miedzy(od,p.at).filter(x=>!dane.has(x)),s=T.slice(od,p.at);
    Object.assign(p,{h:h?h.b:0,nast:nast?nast.a:1e9});const a1=od+koniec(t.slice(od,p.at),OSTRE),a2=od+koniec(s,LAGODNE),r1=przed.filter(x=>M.get(x)>=a1),sam=!/[a-z]/.test(T.slice(a1,p.at));
    if(sam&&p.obok&&!p.suma&&!p.nag&&!p.zd){const Z=dalej(p);if(Z.length)return void(ile+=zapisz(p,{L:Z,po:1}))} // „100 kcal banan, 200 kcal jogurt”
    if(p.suma||p.nag||!przed.length||sam||p.zd){reszta.push([p,i]);return}
    const wl=P.filter(q=>!q.suma&&!q.nag&&q.at>=p.h&&q.at<p.nast).length,il=L=>L.some(x=>x.il),kon=p.kon||!/[a-z]/.test(T.slice(p.at,p.nast)),z=L=>(p.rowna?4:wl<2&&p.h&&kon?3:wl<2?.5:kon?1:.3)-(!il(L)&&il(przed)&&!p.rowna?1.5:0),r2=przed.filter(x=>M.get(x)>=a2),
      K=wez(p,[{L:przed,z:wl<2?0:.3,cale:1},{L:r1,z:z(r1)},...a2>a1&&!/ ze? /.test(T.slice(a1,a2))?[{L:r2,z:z(r2)+.7}]:[]]);if(!K.length||K[0].koszt>9&&K[0].L.length>3)return;
    const dr=K.find(k=>k!==K[0]&&k.koszt-K[0].koszt<1.5&&Math.abs(suma(przed.filter(x=>!k.L.includes(x)))-suma(przed.filter(x=>!K[0].L.includes(x))))>=100),wy=dr&&o.wyb&&o.wyb[i]?dr:K[0],in_=wy===dr?K[0]:dr;
    if(dr)albo.push({i,meal:przed[0].meal,k:przed[0].k,v:p.v,co:in_.cale?'':t.slice(Math.min(...in_.L.map(x=>M.get(x))),p.at).trim()});ile+=zapisz(p,wy,i)});
  // nagłówki i sumy na końcu, bo liczą się już z tym, co ma własną liczbę
  for(const[p]of reszta.filter(([p])=>p.nag)){const po=miedzy(p.at,p.nast),W=po.filter(x=>!dane.has(x)),zost=p.v-suma(po.filter(x=>dane.has(x)));let Z=W;
    if(p.obok&&W.length>1){const k=p.at+(T.slice(p.at).search(/[,;+\n]/)+1||1e9),pierw=W.filter(x=>M.get(x)<k);if(pierw.length<W.length&&Math.abs(Math.log(p.v/(suma(pierw)||150)))+.25<Math.abs(Math.log(p.v/(suma(W)||150))))Z=pierw}
    if(Z.some(x=>!x.brak)&&zost>0){daj(Z,Z===W?zost:p.v);ile++}else if(!po.length)return null;else ile++}
  for(const[p,i]of reszta.filter(([p])=>!p.nag)){const wsz=p.suma?R():miedzy(0,p.at);if(!wsz.length){const Z=dalej(p);if(Z.length)ile+=zapisz(p,{L:Z,po:1});continue}
    const c=miedzy(0,p.at).at(-1)||wsz[0],dz=N.length>1&&(p.suma||p.v>=1000),K=wez(p,[{L:miedzy(0,p.at).filter(x=>x.meal===c.meal&&x.k===c.k),z:dz?2:.3},{L:przedO(i),z:dz?2:0},{L:wsz,z:dz?0:2,dz:1}].filter(k=>suma(k.L)));if(!K.length)continue;
    const k=K[0],W=k.L.filter(x=>!dane.has(x)),s=suma(k.L),f=p.v/s,wW=suma(W),da=wW&&p.v>s-wW;if(!da||Math.abs(f-1)<.02){ile++;continue}const tak=!k.dz||f>=.6&&f<=1.7;if(!tak||f<.75||f>1.33)albo.push({i,meal:L.at(-1).meal,k:L.at(-1).k,v:!!(o.wyb||{})[i]===tak?p.v:Math.round(s)});
    if(!!(o.wyb||{})[i]!==tak)daj(W,p.v-s+wW);ile++}
  L.albo=albo;return ile||!P.length?L:null}
