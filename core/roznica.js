/* Co się różni od znanego posiłku: „tylko zamiast banana jabłko”, „bez szynki i sera”, „ryż zamieniłem na kaszę”, „surówki nie było”, „oprócz ryżu”. Bez DOM. node tests/roznica.js.
   ROZN: czy w zdaniu jest taka różnica. roznica(tekst, ma, jedna, inny) → {zdj: numery rzeczy, które odpadają, obce: słowa o rzeczach, których w tamtym posiłku nie było, reszta: tekst z tym, co dochodzi, ile: 1, gdy ta sama rzecz może dojść drugi raz,
   inne: rzeczy, które zastępują tamte: „kurczak smażony”, „jedna kromka chleba”, razy: [[numer, ile razy tyle]] po „ryżu nie dojadłem” i „mniej ryżu”}. inny(numer, tekst) → nowa rzecz albo null, gdy tekst nie mówi nic nowego („kurczak był suchy”).
   ma(słowo) → numery rzeczy z tamtego posiłku, które się tak nazywają (ma(słowo, 1): także tych, które mają je w środku, jak mleko w kawie); jedna(tekst) → czy to nazwa jednego jedzenia.
   „Kawa bez mleka” i „jogurt bez cukru” to opis: „bez” zdejmuje tylko wtedy, gdy nie stoi za nową rzeczą. */
import {nz} from './util.js?v=1.68.0';
import {WZ} from './wzor.js?v=1.68.0';
const NB='(?:by[lł][aoy]?|z?jad[lł][ae]m|mia[lł][ae]m|bra[lł][ae]m|wzi[aeąę][lł][ae]m|(?:wy)?pi[lł][ae]m|da[lł][ae]m|doda[lł][ae]m|robi[lł][ae]m|zrobi[lł][ae]m|chcia[lł][ae]m|ruszy[lł][ae]m|tkn[aąeę][lł][ae]m|zmiesci[lł][ae]m|dawa[lł][ae]m|dawaj|dodawaj|licz|wpisuj|ma|mam)';
const ZAM=/^(za|pod|wy)mieni(l[ae]m|on[aey]|ony)$|^(za|pod|wy)mieni(am|lismy|lysmy)$/,ODP=/^(pomin(al|el)[ea]m|pominelismy|odpusci(l[ae]m|lismy)|odpadl[aoy]?|wypadl[aoy]?|zabraklo|brak|brakowalo|skonczyl[aoy]?|odjal[ea]m|odejmij|odlicz|usun|wyrzuc|wywal|skresl|wykresl|zastapil[aoiy]?|zastapil[ae]m)$/,
  ODJ=/^(bez|oprocz|poza|procz|minus|wyjatkiem|ani)$/,NIEB=WZ('^'+NB+'$'),LACZ=/^(i|oraz|ani|a|plus)$/,PUSTE=/^(tylko|ale|jedynie|tyle|ze|z|tym|ta|roznica|sie|moze|razem|wyjatkiem|a|no|to|za|dzis|dzisiaj|tam|jednak|akurat|juz|wcale|w|ogole|sobie|mi|dla|odmiany|tego|tej|tych|ten|te|tamtego|by[l]?[aoy]?|byl[aoy]?|i|oraz|plus|jeszcze|do)$/,
  BYLO=WZ('^(?:'+NB+'|poszl[aoy]|poszedl|wjechal[aoy]?|wlecial[aoy]?|wpadl[aoy]?|dorzucil[ae]m|zjedzon[aey]|jest|sa|daj|dodaj|wpisz)$');
const DODAJE=/^(i|oraz|plus|jeszcze|do|tez|dodatkow[a-z]+|drug(i|a|ie)|kolejn[a-z]+)$/, // „więcej”, „kromka”, „300” nie są nazwą
  MIARA=/^(\d.*|jed(en|na|no|nym)|dw(a|ie|oma|iema)|trz(y|ema)|cztery|pol|polow[aeky]|wiecej|mniej|g|gram.*|ml|dag|deko|plast.*|krom.*|kawal.*|lyz.*|szklan.*|kub.*|misk.*|garsc.*|porcj.*|sztuk.*|troche|duz[aeyo]|mal[aeyo])$/;
const DOP=/([auyi]|ow|ek)$/; // końcówka dopełniacza: „coli”, „masła”, „frytek”, „ziemniaków”
export const ROZN=/(^|[^a-z])(zamiast|bez|oprocz|poza|procz|minus|brak|zabraklo|(za|pod|wy)mieni(l[ae]m|on[aey]|ony|am|lismy|lysmy)|pomin(al|el)[ea]m|odpusci(l[ae]m|lismy)|odpadl[aoy]?|wypadl[aoy]?|skonczyl[aoy]?|zastapil[a-z]*|(od|wy)rzuc|wywal|usun|odejmij|(wy)?skresl|z wyjatkiem|pol|polow[aeky]|nie)([^a-z]|$)/;
export const ROZW=/^(?:(?:bylo|byl[ay]?|zjadl[ae]m|jadl[ae]m|mial[ea]m|znowu|znow|dzis|dzisiaj|dokladnie|standardowo) +)*(?:((?:caly dzien|wszystko) +)?(?:(?:(?:to|tak|te|ta) ?(?:sam[oaey])?(?: +(?:sniadanie|obiad|kolacj[ae]))?,? +)?(?:co|jak)|to +z|powtork[ae] +z|po) +(?:(przed)?wczoraj|zwykle|zawsze|codziennie|co ?dzien|staremu)|standardow[oe])[ ,.]+(.+)$/;
export const ALE=/^[\s,.]*(tylko|ale|jedynie|tyle ze|z tym,? ze|z ta roznica|no tylko)[\s,]/; // „jak wczoraj, ale szynka mi się zepsuła”: po takim słowie zawsze mowa o różnicy
export function roznica(tekst,ma,jedna,inny=()=>null){
  const T=[];for(const m of tekst.matchAll(/[A-Za-zÀ-ÖØ-ỹ\d][A-Za-zÀ-ÖØ-ỹ\d.,%-]*[A-Za-zÀ-ÖØ-ỹ\d%]|[A-Za-zÀ-ÖØ-ỹ\d]|[,;+]/gu))T.push({x:m[0],w:/[,;+]/.test(m[0][0])&&m[0].length===1?'|':nz(m[0]).replace(/[^a-z0-9%]/g,'')});
  const w=i=>T[i]?T[i].w:'',zdj=new Set,obce=[],koniec=i=>!T[i]||w(i)==='|',on=i=>T[i]&&!T[i].out;
  const slowoOp=i=>w(i)==='zamiast'||ODJ.test(w(i))||ODP.test(w(i))||ZAM.test(w(i))||w(i)==='nie';
  // nazwa zdejmowanej rzeczy zaczynająca się w i: [koniec, numery]; dopóki następne słowo pasuje do tej samej rzeczy albo jest jej przymiotnikiem
  const odI=i=>{if(koniec(i)||slowoOp(i))return null;let H=ma(w(i)),e=i+1;const prz=/(ego|ej|ych|ich)$/.test(w(i))&&!koniec(i+1)&&!slowoOp(i+1)&&!LACZ.test(w(i+1))&&jedna(T[i].x+' '+T[i+1].x); // „zielonej sałaty”, „gotowanych ziemniaków”: jedna rzecz, a decyduje rzeczownik
    if(prz){H=ma(w(i+1));e++}else if(!H.length&&/^(cal|swiez|bial|zolt|czarn|zielon|duz|mal|jedn|swoj|moj)/.test(w(i))&&!koniec(i+1)&&(H=ma(w(i+1))).length)e=i+2;
    if(H.length){while(!koniec(e)&&!slowoOp(e)){const H2=ma(w(e)).filter(h=>H.includes(h));if(H2.length&&!LACZ.test(w(e))){H=H2;e++}else if(/^(z|ze|na)$/.test(w(e))&&ma(w(e+1)).some(h=>H.includes(h))){H=ma(w(e+1)).filter(h=>H.includes(h));e+=2}else break}return[e,H]}
    e=i+(prz?2:1);while(!koniec(e)&&/(ego|ej|ych|ich)$/.test(w(e)))e++;return[e,[]]};
  // ta sama nazwa, ale kończąca się tuż przed i
  const doI=i=>{let k=i-1;while(k>=0&&/^(to|sie|sobie|mi|dzis|dzisiaj|juz|akurat|jednak|tez)$/.test(w(k)))k--;if(k<0||w(k)==='|')return null;let b=k,H=ma(w(k));for(let q=k-1;q>=0&&q>k-4&&w(q)!=='|'&&!LACZ.test(w(q))&&!slowoOp(q);q--){const H2=ma(w(q)).filter(h=>!H.length||H.includes(h));if(H2.length){H=H2;b=q}else if(!/^(z|ze|na)$/.test(w(q)))break}
    if(!H.length){for(let n=3;n>1;n--){const q=k-n+1;if(q>=0&&!T.slice(q,k+1).some(t=>t.w==='|'||LACZ.test(t.w)||PUSTE.test(t.w))&&jedna(T.slice(q,k+1).map(t=>t.x).join(' '))){b=q;break}}}return[b,H,k+1]};
  const out=(a,b)=>{for(let q=a;q<b;q++)if(T[q])T[q].out=1},zdejmij=(a,b,H)=>{if(H.length)zdj.add(H.find(h=>!zdj.has(h))??H[0]);else{const t=T.slice(a,b).filter(y=>!PUSTE.test(y.w)).map(y=>y.x).join(' ');if(t)obce.push(t)}out(a,b)};
  // „szynki i sera”, „szynki, sera ani pomidora”: następne rzeczy odpadają, gdy też są w tamtym posiłku
  // „bez surówki i coli”, gdy coli wczoraj nie było: „coli” i „zielonej sałaty” to dopełniacz, więc też ich nie ma, a nie dochodzą; nazwa jak na liście („i cola”, „i ziemniaki”) oraz „i colę” dochodzi. cz: po „odpuściłem szynkę i masło” nie ma też masła
  const tezBez=(i,e,cz)=>{const t=w(i),N=!PUSTE.test(t)&&jedna(T.slice(i,e).map(y=>y.x).join(' '));if(!N)return false;if(cz&&/^(i|oraz)$/.test(w(i-1))&&!BYLO.test(w(e))||e>i+1&&/(ego|ej|ych|ich)$/.test(t))return true;
    return DOP.test(t)&&!nz(N).split(/ (?:z|ze|na|w|we) /)[0].split(/[^a-z]+/).some(y=>y===t||y+'y'===t||y+'i'===t||/[iy]$/.test(y)&&y.slice(0,-1)+'a'===t)};
  const dalej=(e,ani,cz)=>{for(;;){let q=e;while(w(q)==='|'||LACZ.test(w(q))||w(q)==='bez'&&q>e)q++;const n=odI(q);if(!n||w(q-1)==='|'&&ma(w(q),2).length||q===e&&!n[1].length||!n[1].length&&!(ani&&/^ani$/.test(w(q-1)))&&!tezBez(q,n[0],cz))return e;if(w(n[0])==='bez'||ZAM.test(w(n[0])))return e;zdejmij(q,n[0],n[1]);out(e,q);e=n[0]}};
  const nowaPrzed=i=>{let k=i-1;while(k>=0&&w(k)!=='|'&&T[k].out)k--;return k>=0&&w(k)!=='|'&&!PUSTE.test(w(k))&&!T[k].out?k:-1};
  for(let i=1;i<T.length;i++)if(w(i)==='bo')for(let q=i;!koniec(q)&&!LACZ.test(w(q));q++)T[q].out=1; // „bo się skończyły”
  for(let i=0;i<T.length;i++){const s=w(i);if(T[i].out||s==='|')continue;
    if(s==='zamiast'||s==='poza'&&w(i+1)==='tym'){if(s==='poza'){out(i,i+2);continue}let q=i+1;while(/^(tego|tej|tych)$/.test(w(q))&&!koniec(q+1))q++;let n=odI(q);out(i,q);if(n&&!n[1].length&&/^(zwykl|normaln|tamt)/.test(w(q))){let b=i-1;while(b>=0&&w(b)!=='|')b--;const S=T.slice(b+1,i).concat(T.slice(n[0],n[0]+2)).map(t=>ma(t.w)).find(h=>h.length);if(S)n=[n[0],S]} // „kawa z mlekiem owsianym zamiast zwykłej”
      if(n){zdejmij(q,n[0],n[1]);if(w(n[0])==='i'&&(()=>{const y=odI(n[0]+1);return y&&y[1].length&&/(a|u|y|i|ow|ego|ej|ek)$/.test(w(n[0]+1))})()){const y=odI(n[0]+1);zdejmij(n[0]+1,y[0],y[1]);out(n[0],n[0]+1)}}continue}
    if(ZAM.test(s)){const a=doI(i);let q=i+1;while(/^(sobie|mi|dzis|dzisiaj)$/.test(w(q)))q++;if(w(q)==='na'){if(a)zdejmij(a[0],a[2],a[1]);out(a?a[2]:i,q+1)}else{const n=odI(q);if(n){zdejmij(q,n[0],n[1]);out(i,q);if(w(n[0])==='na')out(n[0],n[0]+1)}}continue}
    if(ODJ.test(s)&&!(s==='wyjatkiem'&&w(i-1)!=='z')){const p=nowaPrzed(i);let q=i+1;while(/^(tego|tej|tych)$/.test(w(q)))q++;const n=odI(q);if(!n)continue;
      if(s==='bez'&&p>=0){const P=ma(w(p));let p0=p;const c=doI(i);if(c&&c[0]>=0)p0=c[0];const B=c?c[1]:P;
        if(!B.length&&!n[1].length){i=n[0]-1;continue} // „jogurt bez cukru”: nowa rzecz z opisem
        const W=ma(w(q),1);if(B.length&&W.some(h=>B.includes(h))){zdj.add(B.find(h=>W.includes(h)));i=n[0]-1;continue} // „kawa bez mleka” przy kawie z mlekiem: inna kawa
        if(B.length){out(p0,q);if(n[1].length){zdejmij(q,n[0],n[1]);dalej(n[0])}else out(q,n[0]);continue} // „chleb bez szynki”: chleb zostaje; „kawa bez cukru”: ta sama kawa
        }
      out(s==='wyjatkiem'?i-1:i,q);zdejmij(q,n[0],n[1]);dalej(n[0],1);continue}
    if(ODP.test(s)){let q=i+1;while(/^(sobie|mi|dzis|dzisiaj|tylko)$/.test(w(q)))q++;const n=odI(q);if(n&&(n[1].length||s==='brak'||s==='zabraklo')){out(i,q);zdejmij(q,n[0],n[1]);dalej(n[0],0,!/^(brak|zabrak|zast)/.test(s))}else{const a=doI(i);if(a){zdejmij(a[0],a[2],a[1]);out(a[2],i+1)}}continue}
    if(s==='nie'){let q=i+1;while(/^(juz|dzis|dzisiaj|tam|mi)$/.test(w(q)))q++;
      if(NIEB.test(w(q))||w(q)==='wzialem'||w(q)==='wzielam'){let e=q+1;while(/^(tego|tej|tych|dzis|dzisiaj|juz|mi)$/.test(w(e)))e++;if(/^(cal|wszystk)/.test(w(e)))continue;const n=odI(e),a=doI(i);if(a&&a[1].length&&!(n&&n[1].length)||a&&!n&&!T[a[0]].out){out(a[2],e);zdejmij(a[0],a[2],a[1]);let k=a[0];while(k>1&&/^(i|ani|\|)$/.test(w(k-1))&&(()=>{const y=doI(k-1);return y&&y[1].length&&!T[y[0]].out})()){const y=doI(k-1);zdejmij(y[0],k,y[1]);k=y[0]}}else if(n){out(i,e);zdejmij(e,n[0],n[1]);dalej(n[0],1,!DOP.test(w(n[0]-1)))}}
      else{const n=odI(q);if(n&&n[1].length){zdejmij(q,n[0],n[1]);out(i,q);if(/^(tylko|a|ale|lecz)$/.test(w(n[0])))out(n[0],n[0]+1)}}}} // „nie ryż, tylko kasza”
  for(let i=1;i<T.length;i++)if(w(i)==='|'&&/^\d+(g|ml|dag|kg)?$/.test(w(i+1))&&(koniec(i+2)||/^(g|gram.*|ml|dag|deko|kg)$/.test(w(i+2))&&koniec(i+3)))T.splice(i,1); // „więcej ryżu, 300 g”
  /* Ta sama rzecz, tylko inna albo w innej ilości: „chleb pszenny i jajko” zastępuje chleb, a jajko dochodzi. „I jeszcze chleb”, „do chleba masło” niczego nie zastępują. Oddaje słowa, które zostają do zwykłego czytania. */
  const inne=[],razy=[],zmiana=z=>{let a=0;while(z[a]&&(BYLO.test(z[a].w)||PUSTE.test(z[a].w)&&!DODAJE.test(z[a].w)))a++;
    const k=z.findIndex((t,q)=>q>a&&/^(i|oraz|plus|a)$/.test(t.w)),Y=z.slice(a,k<0?z.length:k),n=Y.map(t=>t.w).join(' '),g=Y.findIndex(t=>ma(t.w).length);
    if(g<0||Y.length<2||Y.some(t=>DODAJE.test(t.w)))return z;const H=ma(Y[g].w).filter(h=>!zdj.has(h)),przed=Y.slice(0,g).filter(t=>!MIARA.test(t.w));if(H.length!==1)return z;
    const m=/^(wiecej|mniej|wieksz[a-z]+|mniejsz[a-z]+) [a-z]+$|^[a-z]+ (wiecej|mniej)$|^(?:[a-z]+ )?nie (?:dojadl|dopil|skonczyl|dokonczyl)[ae]m(?: [a-z]+)?$/.exec(n);
    if(m){const c=m[1]||m[2];razy.push([H[0],c?/^wi/.test(c)?1.5:2/3:.75])}
    else{if(przed.length>1||przed.length&&!(/(y|i|ego|ej|ych)$/.test(przed[0].w)||/[ae]$/.test(przed[0].w)&&!jedna(przed[0].x))||/(^| )(nie|cal[a-z]+)( |$)/.test(n))return z; // „sok pomidorowy” to nie pomidor
      const x=inny(H[0],Y.filter(t=>!/^(dzis|dzisiaj|akurat|jednak)$/.test(t.w)).map(t=>t.x).join(' '));if(!x)return z;zdj.add(H[0]);inne.push(x)}
    if(k<0)return[];ile=1;return z.slice(k+1)};
  // z reszty odpadają słowa, które tylko łączą
  const R=[];let z=[],ile=0;const zam=()=>{z=zmiana(z);if(!z.length)return;const dod=/(^| )(i|oraz|plus|jeszcze|do tego|dodatkow\w+|tez)( |$)/.test(z.map(t=>t.w).join(' '));
    { // „szynka mi się zepsuła i wziąłem jajko”: jajko to osobna rzecz
      const k=z.findIndex((t,q)=>q&&/^(i|a|oraz|wiec|ale|za)$/.test(t.w)&&z.slice(0,q).some(y=>ma(y.w).length)&&z.slice(q+1).some(y=>y.w.length>2&&!PUSTE.test(y.w)&&!BYLO.test(y.w)&&!ma(y.w).length));if(k>0&&z.slice(0,k).some(t=>/..l([aeioy]|[ae]m)?$/.test(t.w)||t.w==='nie')){const y=z.slice(k);z=z.slice(0,k);zam();z=y;return zam()}}
    while(z.length&&(PUSTE.test(z[0].w)||BYLO.test(z[0].w)))z.shift();while(z.length&&(PUSTE.test(z[z.length-1].w)||BYLO.test(z[z.length-1].w)))z.pop();if(!z.length)return;
    const Z=z,txt=Z.map(t=>t.x).join(' '),n=Z.map(t=>t.w).join(' '),H=[...new Set(Z.flatMap(t=>ma(t.w)))].filter(h=>!zdj.has(h));z=[];
    if(H.length&&(/(^| )nie (?!za |tylko |cal|wszystk|duzo|wiele)/.test(n)||Z.some(t=>/..l([aeioy]|[ae]m)?$/.test(t.w)&&!BYLO.test(t.w)&&!ma(t.w).length&&!jedna(t.x)&&!/^(smakowal|dola|doloz|wypil|zjad|jad|kupil|usmaz|ugotow|upiek|zrob|posmarow|poprosi)/.test(t.w)))&&!/(^| )(pol|polow[aeky]|troch[ea]|kawal\w*|cal\w*|wszystk\w*)( |$)/.test(n)){H.filter(h=>Z.some(t=>ma(t.w).includes(h))).forEach(h=>zdj.add(h));return} // „kawy nie zdążyłam wypić”, „surówkę darowałem”: mowa o rzeczy, której nie było, jakkolwiek to powiedziano
    if(dod)ile=1;
    if(H.length===1&&!dod&&/\d|(^| )(dwa|dwie|dwoma|dwiema|trzy|trzema)( |$)/.test(n))zdj.add(H[0]); // „tylko dwa banany”
    if(H.length&&!dod){if(!/(^| )nie /.test(n)&&/(^| )(cal[aeyo]|calego|wszystk\w+)( |$)/.test(n)&&H.length===1&&Z.length<4)return; // „surówkę zjadłem całą”: już jest na liście
      if(/(^| )(pol|polow[aeky])( |$)|^nie .*(cal|wszystk)/.test(n)||/ z[e]? /.test(n)&&ma(Z[0].w).length)zdj.add(H[0]); // „szynki tylko połowę”, „owsianka z borówkami”: to samo, tylko inaczej
      else if(!/\d|(^| )(dwa|dwie|trzy|wiecej|drug|podwojn)/.test(n)&&Z.every(t=>PUSTE.test(t.w)||BYLO.test(t.w)||ma(t.w).length))return}
    R.push(txt)};
  for(const t of T)if(t.w==='|'||t.out)zam();else z.push(t);zam();
  return{zdj:[...zdj],obce,reszta:R.join(', '),ile,inne,razy}}

/* inny(numer, tekst) dla roznica(): L to rzeczy z tamtego posiłku, czytaj(tekst) → rzeczy z listy, rdz(nazwa) → jej główne słowo.
   Inny kurczak waży tyle co wczoraj, a „jedna kromka” to wczorajszy chleb. */
const innaRzecz=(L,ma,czytaj,rdz)=>(h,t)=>{const y=L[h],n=nz(t),X=czytaj(t).filter(x=>!x.brak),x=X[0];if(X.length!==1||y.kc)return null;
  const S=n.split(/[^a-z]+/).filter(Boolean),W=nz(x.name).split(/[^a-z]+/).filter(v=>v.length>3),il=/\d|(^|[^a-z])(jed(en|na|no|nym)|dw(a|ie|oma|iema)|trz(y|ema)|cztery|pol|polow[aeky]|kromk|plast|lyz|kawal)/.test(n);
  const zmienia=w=>w.length>3&&!ma(w,1).includes(h)&&(W.some(v=>v.slice(0,4)===w.slice(0,4))||(czytaj(S.filter(v=>v!==w).join(' '))[0]||x).name!==x.name); // „smażony” zmienia rzecz, „suchy” nie
  if(x.name!==y.name&&S.some(zmienia)||/(^| )czarn/.test(n)&&/^kawa.*mle/.test(nz(y.name)))return il?x:{...x,g:y.g,n:1,jed:'',zg:0};
  return il&&rdz(x.name)===rdz(y.name)?{...x,name:y.name,kcal:y.kcal,p:y.p,f:y.f,c:y.c}:null};

/* Zwykły posiłek: „schabowy, ziemniaki i mizeria, ziemniaki zamieniłem na frytki” → „schabowy, frytki i mizeria”. rdzen(słowo) z core/zdanie.js. */
export function zamienNa(tekst,rdzen,jedna){
  for(let n=0;n<4;n++){const m=/(^|[\s,])((?:za|pod|wy)mieni(?:[lł][ae]m|on[aey]|liśmy|łyśmy))((?:\s+(?:sobie|mi|dziś|dzisiaj))?)\s+(?:([^,]+?)\s+)?na\s+(.+)$/iu.exec(tekst);if(!m)return tekst;
    let przed=tekst.slice(0,m.index),X=m[4]||'',Y=m[5],po='';const c=/\s*(?:,|\s(?:a|i|ale|oraz|plus)\s)/iu.exec(Y);if(c){po=Y.slice(c.index);Y=Y.slice(0,c.index)}
    if(!X)[przed,X]=ostatnia(przed,jedna);
    const R=X.split(/\s+/).map(x=>nz(x)).filter(x=>x.length>2).map(rdzen);przed=przed.replace(/(?:[\s,]+(?:tylko|ale|a|i|z tym że|jedynie))*[\s,]*$/iu,'');
    const S=[...przed.matchAll(/[A-Za-zÀ-ÖØ-ỹ\d]+/gu)].filter(x=>R.includes(rdzen(nz(x[0]))));
    if(S.length){const a=S[0].index,z=S.filter((x,i)=>!i||/^\s*$/.test(przed.slice(S[i-1].index+S[i-1][0].length,x.index))).pop(),b=z.index+z[0].length;tekst=przed.slice(0,a)+Y+przed.slice(b)+po}
    else tekst=(przed?przed+', ':'')+Y+po}
  return tekst}

/* Różne słowa na to samo: „frytki oddałem koledze”, „jogurtu w końcu nie zjadłam” → „nie zjadłem”; „zamiast bułki wziąłem wafle”, „w miejsce kurczaka wpadł dorsz” → „zamiast bułki wafle”; „miało być spaghetti, skończyło się na pierogach” → same pierogi.
   „Połowę oddałem” i „zostawiłem pół” zostaje: tu coś zostało zjedzone. */
const KOMU='(?:\\s+(?:na (?:talerzu|później|potem|jutro)|(?:mojej |mojemu |swojej |swojemu )?(?:koledze|koleżance|żonie|mężowi|synowi|córce|dzieciom|dziecku|mamie|tacie|bratu|siostrze|babci|wnukowi|wnuczce|psu|kotu|komuś)))?',CZES=/(^|[^a-z])(pol|polow[aeky]|reszt[aeky]|troch[ea]|kawal|czesc|cwiartk|koncowk|jedn|dw|trzy|kilka)/;
// nazwa stojąca tuż przed końcem tekstu: „burger z colą frytki” → [„burger z colą”, „frytki”]
const ostatnia=(t,jedna)=>{const k=t.split(/(?=[\s,])/);let ile=0;for(let q=Math.min(3,k.length);q>0&&!ile;q--){const x=k.slice(-q).join('').trim();if(q===1||!/,|(^|\s)(i|a|z|ze|ale|oraz|tylko)(\s|$)/i.test(x)&&jedna(x))ile=q}return[k.slice(0,k.length-ile).join(''),k.slice(k.length-ile).join('').replace(/^[\s,]+/,'')]};
export function prosciej(t,rdzen,jedna){
  t=t.replace(WZ(/identyczn(?:y|a|e|ie)( jak (?:przed)?wczoraj)/giu),'to samo$1').replace(WZ(/^(\s*(?:dziś |dzisiaj )?)(?:na )?(?:śniadanko|obiadek|kolacyjka|śniadanie|obiad|kolacja)( to samo jak)/iu),'$1$2');
  t=t.replace(WZ(/(^|\s)(znowu|znów) to samo(?=[\s,]+(?:ale|tylko|z tym|bez|oprócz))/iu),'$1to samo co wczoraj').replace(WZ(/(^|[\s,])w miejsce(?=\s)/giu),'$1zamiast');
  t=t.replace(WZ('((?:^|[\\s,])zamiast\\s+(?:t(?:ego|ej|ych)\\s+)?\\S+(?:\\s+\\S+(?:ego|ej|ych|ich))?)\\s+(?:to\\s+)?(?:(?:tym razem|dziś|dzisiaj)\\s+)?(?:wzi[ąę]ł[ae]m|(?:z)?jadł[ae]m|(?:wy)?pił[ae]m|dał[ae]m|wpad(?:ł[aoy]?|ły)|wjechał[aoy]?|wleciał[aoy]?|był[aoy]?|zrobił[ae]m|dorzucił[ae]m)(?:\\s+sobie)?(?=\\s)','giu'),'$1');
  t=t.replace(WZ(/(^|[\s,.])miał[aoy]?\s+być\s+([^,.]+?)[\s,.]+(?:ale |a |jednak )?(?:w końcu |ostatecznie )?(?:(?:skończyło|stanęło) się na|(?:był[aoy]?|wyszł[aoy]|wyszedł|wjechał[aoy]?|wpadł[aoy]?)(?: jednak)?)(?=\s)/iu),'$1');
  t=t.replace(WZ(/(^|[^a-zà-ỹ])kaw[aęy] bez (?:cukru (?:i|ani|oraz) (?:bez )?)?mleka(?: (?:i|ani|oraz) (?:bez )?cukru)?(?![a-zà-ỹ])/giu),'$1kawa czarna'); // kto zwykle pije z mlekiem, dostawał z mlekiem
  const jw=/wczoraj|zwykle|zawsze|staremu|standard/i.test(t);
  if(!jw)t=t.replace(WZ(/^\s*(?:(?:skończył[aoiy]?|zepsuł[aoiy]?) (?:mi )?się|(?:skończył[aoiy]?|zepsuł[aoiy]?) mi się|zabrakło(?: mi)?) ([a-zà-ỹ]+)\s*,\s*(?=[a-zà-ỹ\d])/iu),(m,x)=>jedna(x)?'':m) // „skończył się chleb, zjadłem jajecznicę”
    .replace(WZ(/(\sna\s+[a-zà-ỹ]+)\s+zamiast\s+na\s+[a-zà-ỹ]+(?=$|[\s,.])/iu),'$1'); // „owsianka na wodzie zamiast na mleku”
  // „sałatka i zamiast bułki dwa wafle”: bułki nikt wcześniej nie wymienił, więc jej nie ma i nie ma o czym mówić
  if(!jw)t=t.replace(WZ(/(^|[\s,])zamiast\s+(?!t(?:ego|ej|ych)\s)([a-zà-ỹ]+)(?:\s+ze?\s+[a-zà-ỹ]+)?(?=\s+[a-zà-ỹ\d])/giu),(m,a,x,i)=>{const w=rdzen(nz(x));return x.length>3&&jedna(x)&&![...t.slice(0,i).matchAll(/[A-Za-zÀ-ÖØ-ỹ\d]+/gu)].some(y=>rdzen(nz(y[0]))===w)&&!/^\s+[A-Za-zÀ-ÖØ-ỹ]+(?:ego|ej|ych|ich)(?![A-Za-zÀ-ÖØ-ỹ])/u.test(t.slice(i+m.length))?a.trim()?a+' ':a:m});
  t=t.replace(WZ(/(\s)nie\s+(?:zmieścił([ae]m)|dał([ae]m)(?: już)? rady(?: zjeść)?(?!\s+(?:s|do)kończyć))(?![a-zà-ỹ])/giu),(m,a,b,c)=>a+'nie zjadł'+(b||c)).replace(WZ(/\s(?:się (?:już )?(?:skończył|zepsuł)[aoiy]?|(?:skończył|zepsuł)[aoiy]? się|(?:sobie )?darował[ae]m(?: sobie)?)(?=$|[,.]|\s(?:a|i|ale|bo|więc)\s)/giu),' oddałem');
  const nz1=m=>!CZES.test(nz(m));
  t=t.replace(WZ('([^,.]*?)\\s(?:oddał[ae]m|zostawił[ae]m|odpuścił[ae]m(?: sobie)?)'+KOMU+'(?=$|[,.]|\\s(?:a|i|ale|bo)\\s)','giu'),(m,a)=>{if(!nz1(m)||!/\S/.test(a))return m;if(jw)return a+' nie zjadłem';
    const[p,x]=ostatnia(a,jedna);if(!jedna(x))return m;const w=x.split(/\s+/).map(nz).filter(y=>y.length>2).map(rdzen),bylo=[...(t.slice(0,t.indexOf(m))+' '+p).matchAll(/[A-Za-zÀ-ÖØ-ỹ\d]+/gu)].some(y=>w.includes(rdzen(nz(y[0]))));return bylo?a+' zostawiłem':p}); // o rzeczy, która już padła, wie core/czastka.js („surówkę i ziemniaki zostawiłem”)
  t=t.replace(WZ('(^|[\\s,])(?:oddał[ae]m|odpuścił[ae]m(?: sobie)?)(?=\\s+(?!sobie)([^,.]+))','giu'),(m,a,b)=>nz1(b)&&jedna(b.trim().split(/\s+/)[0])?a+'nie zjadłem':m);
  t=t.replace(WZ(/\s(?:w końcu|jednak|ostatecznie|już|wcale)(?: już)?(?=\s+nie\s+(?:zjadł|jadł|wypił|pił|ruszył|tkn))/giu),'');
  if(jw)t=t.replace(/(\s)nie (?:ruszył|tkn[ęą]ł)([ae]m)(?![a-zà-ỹ])/giu,'$1nie zjadł$2'); // w zwykłym posiłku „ryżu nie ruszyłem” to zero, a „nie zjadłem” trzy czwarte porcji (core/czastka.js)
  if(!jw)t=t.replace(WZ(/(^|[,.]\s*|\s(?:a|ale)\s+)([a-zà-ỹ]+ ze? [a-zà-ỹ]+)(?: (?:dziś|dzisiaj))? nie (?:zjadł|jadł|wypił|pił)[ae]m(?=$|[,.]|\s(?:a|i|ale|bo)\s)/giu),(m,a,x,i)=>i&&jedna(x)&&nz1(x)?'':m); // „…, surówki z marchewki już nie zjadłam”
  return t}

/* Każdy początek z „jak wczoraj”, „co zwykle”, „z wczoraj”, „wczorajszy obiad”, przed którym nie ma jedzenia, a dalej jest różnica, staje się jednym: „na kolację taka jak wczoraj z tym że ser…” → „na kolację to co wczoraj, z tym że ser…”.
   zje(tekst): czy jest w nim jedzenie; pora(słowo) → numer posiłku; teraz: posiłek otwarty na ekranie. */
const POS={s:['śniadanie',0],o:['obiad',1],k:['kolację',2]},
  ODN=/^(.{0,70}?)(?:(?:^|\s)(?:jak|co|z|od|po) +(?:(przed)?(wczoraj)|zwykle|zawsze|codziennie|co ?dzien|staremu|co (?:wieczor|rano|dnia))(?: +(?:wieczorem|rano|w poludnie))?|(?:^|\s)(przed)?(wczorajsz)[a-z]+ +(sniadani|obiad|kolac)[a-z]*)(?=[ ,.;:])/;
export function jakTamto(t,zje,teraz){const n=nz(t);if(n.length!==t.length)return t;const m=ODN.exec(n);if(!m)return t;let og=t.slice(m[0].length),on=n.slice(m[0].length);if(!ROZN.test(on)&&!ALE.test(on)||/reszt|zostal|odgrz/.test(m[1]))return t;
  const pn=/(^|[^a-z])(sniadan|obiad|kolac)[a-z]*/.exec(m[1]),P=pn&&POS[pn[2][0]],gl=t.slice(0,m[1].length).replace(/(^|[^a-zà-ỹ])(?:drugie )?(?:śniadan|obiad|kolac)[a-zà-ỹ]*/giu,' ').replace(/(^|\s)kanapk[a-zà-ỹ]*/iu,' ');if(/drugie sniad/.test(m[1])||/\d/.test(gl)||zje(gl))return t;
  let doc=P?P[1]:teraz;const zr=m[6]&&POS[m[6][0]],na=/^ +na +(sniadanie|obiad|kolacje)(?=[ ,.])/.exec(on);if(zr&&zr[1]!==doc||na&&POS[na[1][0]][1]!==doc)return t;if(na)og=og.slice(na[0].length);
  const caly=/(^|[^a-z])(caly dzien|wszystko)([^a-z]|$)/.test(m[1])&&!/staremu/.test(m[0])&&!P;
  return(P?'na '+P[0]+' ':'')+(caly?'cały dzień ':'')+(m[3]||m[5]?(caly?'jak ':'to co ')+(m[2]||m[4]?'przedwczoraj':'wczoraj'):'jak zwykle')+', '+og.replace(/^[\s,.;:]+/,'')}

/* Znany posiłek L bez tego, co odpada, i z tym, co dochodzi (ko: koniec zdania po „jak wczoraj”). */
export function odejmij(L,ko,meal,nikt,{stem,rdz1,zd,jednaR,zCz}){
  const sl=L.map(x=>{const a=nz(x.name).split(/[^a-z]+/).filter(Boolean),k=a.findIndex((y,i)=>i&&/^(z|ze|na|w|we|po|do|bez)$/.test(y)),g=k<0||/^(piers|filet|udko|udo|kotlet|zupa|sos|pasta|sok|noga|podudzie)$/.test(a[0])?a:a.slice(0,k),r=y=>y.filter(w=>w.length>2).map(stem);return[r(g),r(a)]}),
    ma=(w,c)=>{if(w.length<3)return[];if(c===2)return L.map((_,i)=>i).filter(i=>nz(L[i].name).split(/[^a-z]+/)[0]===w);const q=stem(w),f=j=>L.map((_,i)=>i).filter(i=>sl[i][j].some(y=>y===q||c&&y.slice(0,4)===q.slice(0,4))),o=f(c?1:0);if(o.length||c)return o;const z=zd(w);return z.length===1&&z[0].name?L.map((_,i)=>i).filter(i=>L[i].name===z[0].name||rdz1(L[i].name)===rdz1(z[0].name)):[]};
  const R=roznica(ko,ma,jednaR,innaRzecz(L,ma,t=>zCz(t,meal),rdz1)),Z=new Set(R.zdj),zo=L.filter((_,i)=>!Z.has(i)).map(x=>{const q=R.razy.find(y=>L[y[0]]===x);return q&&!x.kc?{...x,g:Math.round(x.g*q[1]/5)*5}:x}),wiec=R.ile||/\d|(^|[^a-z])(dwa|dwie|trzy|drug|jeszcze|wiecej|dodatkow|podwojn)/.test(nz(R.reszta));
  if(!zo.length&&!R.obce.length&&!R.inne.length&&!R.reszta)return[{brak:1,nic:1,meal,txt:nikt}];
  return[...zo,...R.inne,...R.obce.map(t=>({brak:1,nic:3,meal,txt:t})),...R.reszta?zCz(R.reszta,meal).filter(x=>wiec||![...zo,...R.inne].some(y=>y.name===x.name)):[]]} // „do ryżu dołożyłem masło”: ryż już jest
