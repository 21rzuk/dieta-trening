/* Tabela wartości odżywczych ze zdjęcia etykiety: kawałki tekstu z położeniem (kawalki() w platform/paragon-zdjecie.js) → wartości na 100 g.
   Czytnik myli „g” z „9”, gubi przecinki i całe nazwy, więc sam odczyt nie wystarcza. O wyborze decyduje najniższa kara, a składają się na nią:
   wysokość wiersza, równa kolumna, nagłówek „100 g”, kolejność wierszy (narzuca ją prawo) i rachunek: 4 kcal na gram białka i węglowodanów, 9 na gram tłuszczu, 2 na gram błonnika.
   etykieta(l) oddaje null albo {kcal, p, f, c, ml: wartości na 100 ml, porcje: [gramy z opakowania], pewne, spr: [pola do sprawdzenia]}. Sprawdzone na zdjęciach w tests/etykieta.js. */
const med=a=>[...a].sort((x,y)=>x-y)[a.length>>1],liczba=s=>+s.replace(/[oO]/g,'0').replace(/\s/g,'').replace(',','.');
const przerwa=(a,b)=>Math.max(0,Math.max(a.a,b.a)-Math.min(a.b,b.b)); // odstęp w poziomie, 0 gdy zachodzą na siebie
const bez=s=>s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/1/g,'l');
function podobne(a,b,ile){ // czy różnią się najwyżej o tyle liter
  if(Math.abs(a.length-b.length)>ile)return false;let p=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){const q=[i];let m=i;for(let j=1;j<=b.length;j++){q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(q[j]<m)m=q[j]}if(m>ile)return false;p=q}
  return p[b.length]<=ile}

/* ---------- nazwy wierszy ----------
   n: nasycone, s: cukry, o: błonnik, c: węglowodany, p: białko, f: tłuszcz, z: sól, e: energia. Najpierw podwiersze, bo „kwasy tłuszczowe” to nie tłuszcz.
   Przy każdej: słowa (także z etykiet w kilku językach) i wzór na słowo zniekształcone przez czytnik. */
const NAZ=[['n','nasycone nasyconych tluszczowe kwasy saturates saturated gesattigte nasytene',/nasyc|asycon|satur|kwas|[ts]?u[sz]+[a-z]*owe$/],
  ['s','cukry cukrow sugars zucker cukr cukor',/^c[uy]k[ri]|ukr[yo]|suga|zucker/],
  ['o','blonnik fibre fiber vlaknina ballaststoffe',/^b[lit]?o[nm]+[a-z]*k|fibr|vlakn|ballast/],
  ['c','weglowodany weglowodanow carbohydrate carbohydrates kohlenhydrate sacharidy',/gl?owo|lowod|wodany|carbo|hydrat|kohlen|sachar/],
  ['p','bialko protein proteins eiweiss bilkoviny bielkoviny',/^b[ilt]?[ae][lktb]*ko$|^bia|prot[ea]|eiwei|bi?[el]?lkov/],
  ['f','tluszcz tluszcze fat fett tuky',/^t[a-z]{0,2}u?[sz]{2,}[a-z]{0,2}$/],
  ['z','sol salt salz sul',/^s[oa]l[tz]?$/],
  ['e','energia energetyczna energy energie energii brennwert kaloryczna',/energ|nergi|brennw|kalor/]].map(([k,l,re])=>[k,l.split(' '),re]);
function rodzaj(t,pocz=1e9){ // pocz: słowo musi zaczynać się najdalej na tym znaku, bo w składzie i reklamie też są „białko” i „cukier”
  const w=[...bez(t).matchAll(/[a-z]{3,}/g)].filter(m=>m.index<=pocz).map(m=>m[0]);if(w.length>9)return''; // długie zdanie to nie nazwa wiersza
  for(const[k,l]of NAZ)if(w.some(x=>l.includes(x)))return k;
  for(const[k,l,re]of NAZ)if(w.some(x=>re.test(x)&&!(k==='f'&&/ow/.test(x))||l.some(n=>n.length>4&&podobne(x,n,n.length>8?3:n.length>6?2:1))))return k;
  return''}

/* ---------- liczby ---------- */
const RG=/[<~]?\s?(?:\d|[oOQ](?=\s?(?:[gq]\b|9$|[,.;]\s?\d)))[\doO]*(?:\s?[,.;]\s?\d+)?\s?[gq9]?(?![a-zA-Z\d%]|\s?%|[,.]\d)/g; // „2,6 g”, „<0,5”, „og”, bez procentów
const REN=/(?:\d[\d\s]*(?:[,.]\d+)?\s*(?:k\s?[jJi1IlyL)]|k(?=[\s/])|j)?\s*[/(\s]\s*)?\d[\d\s]*(?:[,.]\d+)?\s*(?:k\s?[a-z]{0,3}?a[lt1i|]?|kc|cal)\b|\d[\d\s]*(?:[,.]\d+)?\s*k\s?[jJi1IlyL)]?(?![a-z])/gi; // „2168 kJ / 518 kcal”
function gramy(t){ // możliwe odczyty z karą: „6,19” to najczęściej „6,1 g”, „og” to „0 g”, a „55” bez „g” bywa „5,5”
  const o=[],z=(v,k)=>{if(v<=100&&!o.some(q=>q.v===v))o.push({v,k})},n=(x,y)=>+(x+(y?'.'+y:'')),
    s=t.replace(/\s+/g,'').replace(/[oOQD](?=[,.gq]|$)/g,'0').replace(/^[oOQ](?=[\d,.])/,'0').replace(/[lI|](?=[\d,.])/g,'1').replace(/;/g,',').replace(/^[^\d]+/,''),m=/^(\d{1,3})(?:[,.](\d{1,2}))?([gq9])?[^\d%]*$/.exec(s);
  if(!m)return o;const[,a,b,g]=m;if(b===undefined&&/^0\d/.test(a)){z(n(0,a.slice(1)),.05);return o} // „03 g”: zgubiony przecinek
  if(b!==undefined){
    if(g)z(n(a,b),0);
    else if(b.length===2&&b[1]==='9'){z(n(a,b[0]),.1);z(n(a,b),.6)}
    else{z(n(a,b),b.length===2?.25:.05);if(/9$/.test(b))z(n(a),.5);if(b.length===2)z(n(a,b[0]),.45)}
  }else if(g&&g!=='9'){z(n(a),0);if(a.length>1)z(n(a.slice(0,-1),a.slice(-1)),.7)}
  else{const c=a+(g||'');if(c.length>1&&/[980]$/.test(c))z(n(c.slice(0,-1)),/9$/.test(c)?.15:.45);if(c.length<3)z(n(c),.3);if(c.length>1)z(n(c.slice(0,-1),c.slice(-1)),.75)}
  return o}
function energia(t){ // kilokalorie, a gdy ich nie widać, z kilodżuli (zkj)
  const s=t.replace(/(\d)\s+(?=\d{3}\b)/g,'$1').replace(/[oO](?=[\d\s]*k)/g,'0'),k=/(\d+(?:[,.]\d)?)\s*(?:k\s?[a-z]{0,3}?a[lt1i|]?|kc|cal)/i.exec(s),j=/(\d+(?:[,.]\d+)?)\s*(?:k[jJi1IlyL)]|k(?=[\s/\d(]|$)|j)/i.exec(s),o=[];
  if(k)o.push({kcal:liczba(k[1])});if(j){const v=liczba(j[1]);if(!o[0]||Math.abs(v/o[0].kcal-4.184)>=.35)o.push({kcal:v/4.184,zkj:1})}return o}

/* ---------- zdjęcie → nazwy, liczby, nagłówki ----------
   Obrót tak, żeby wiersze leżały poziomo: a i b to lewy i prawy brzeg, v wysokość (w dół rośnie). Kawałek z kilkoma liczbami dzieli się według długości tekstu. */
function rozbij(l){
  const dl=l.filter(r=>r.w>2*r.h),kat=med((dl.length?dl:l).map(r=>r.kat)),C=Math.cos(kat),S=Math.sin(kat),H=med(l.map(r=>r.h)),x={H,kat,naz:[],g:[],en:[],tekst:[],sto:[],por:[],porcje:[]};
  for(const r of l){
    const u=r.x*C+r.y*S,v=r.y*C-r.x*S,t=r.t,n=t.length||1,poz=(i,k)=>({a:u-r.w/2+r.w*i/n,b:u-r.w/2+r.w*(i+k)/n,v:v+r.w*((i+k/2)/n-.5)*Math.tan(r.kat-kat)});x.tekst.push({...poz(0,n),t});
    const z=/^(.*?[a-ząćęłńóśźż)]\S*?[\s:.\-–—…_]*)((?:[<~]\s?)?(?:\d|[oO](?=\s?(?:[gq]$|[,.]\d)))[\doO\s]*(?:[,.;]\s?\d+)?\s*(?:[a-zA-Z]{1,4}.*|%.*)?)$/i.exec(t),typ=rodzaj(z?z[1]:t,16),kal=/k\s?(?:j|cal|ca|al)\b|\dk[\s/]/i.test(t); // z: „białko: 4,6 g” w jednym kawałku
    if(typ)x.naz.push({...poz(0,z?z[1].length:n),z:typ,t});
    const st=/(?:^|[^\d,.])1[0oO]{2}\s?(g|q|9|m[l1I]|$|(?=\D))/.exec(t);if(st&&!kal)x.sto.push({...poz(st.index,st[0].length),ml:/^m/i.test(st[1]||'')}); // nagłówek „w 100 g”
    if(!typ)for(const m of t.matchAll(/porc|serving|portion|(?:\b|[a-z])\d{2,3}\s?g(?=\/|$)/gi))if(!/100/.test(m[0]))x.por.push(poz(m.index,m[0].length)); // nagłówek „w porcji 50 g”
    const pg=/(?:porc|serving|portion|netto|=)\D{0,14}(\d{2,3})\s?(?:g|m[l1I])/i.exec(t)||/^(\d{2,3})\s?(?:g|m[lI])\s?[e℮]$/.exec(t)||/^(?:w\s?)?(\d{2,3})\s?g(?:\/\w*)?$/.exec(t)||/(?:^|\s)w\s?(\d{2,3})\s?g(?:\s\S+)?\s?:/.exec(t.replace(/w\s?100\s?g/g,''));if(pg&&pg[1]>=10&&pg[1]<=500&&+pg[1]!==100)x.porcje.push({g:+pg[1],v,net:/netto|[e℮]$/i.test(pg[0]),sam:/^\d|^w/.test(pg[0])});
    const pr=/(?:^|[^\d])(\d{2,4})\s?\/\s?(\d{2,3})(?!\d)/.exec(t);if(pr&&Math.abs(pr[1]/pr[2]-4.19)<.12)x.en.push({...poz(0,n),kcal:+pr[2]}); // „992 / 237”, gdy jednostki stoją w nazwie wiersza
    for(const m of t.matchAll(REN))for(const e of energia(m[0])){const n=e.zkj&&/^\s*[/|(]\s*(\d{2,3})(?![\d,.])/.exec(t.slice(m.index+m[0].length)); // „1859 kJ/443”, a „kcal” dopiero w następnej linii
      if(n&&Math.abs(n[1]-e.kcal)<Math.max(1.5,e.kcal*.025)){e.kcal=+n[1];e.zkj=0}x.en.push({...poz(m.index,m[0].length),...e})}
    if(kal||/%/.test(t)&&!/\d ?g/.test(t)||typ&&!z)continue;
    const od=z?z[1].length:0,L=[...(z?z[2]:t).matchAll(RG)];
    for(const m of L){const g=gramy(m[0]);if(r.inne&&L.length===1)for(const q of gramy(r.inne))if(!g.some(a=>a.v===q.v))g.push({v:q.v,k:q.k+.2});if(g.length)x.g.push({...poz(od+m.index,m[0].length),g,t:m[0]})}
  }
  for(const e of x.en)if(e.zkj)for(const g of x.g){const n=liczba(g.t.replace(/\D/g,'')||'0');if(Math.abs(n-e.kcal)<Math.max(1.5,e.kcal*.025)&&Math.abs(g.v-e.v)<H*2.5){e.kcal=n;e.zkj=0;break}} // samo „753” obok kilodżuli
  return x}

/* ---------- wybór ----------
   tr: [tłuszcz, węglowodany, białko], każde {g: {v: gramy, k: kara odczytu}, ...}; błonnik bl tylko pomaga domknąć rachunek */
function rachunek(tr,e,bl=[]){
  const[f,c,p]=tr.map(q=>q.g.v),k=tr.reduce((a,q)=>a+q.g.k,0);let m=4*p+4*c+9*f;if(f+c+p>102)return 9;if(!e)return k+1.4;
  for(const b of bl)if(Math.abs(m+2*b-e.kcal)<Math.abs(m-e.kcal)){m+=2*b;break}
  const d=Math.abs(m-e.kcal);return k+Math.min(3,Math.max(0,d-3-.02*e.kcal)/Math.max(e.kcal,20)*(m<e.kcal?9:12)+d/Math.max(e.kcal,60)*3)+(e.zkj?.1:0)}
/* Małe opakowania nie mają tabeli, tylko zdanie: „Wartość odżywcza w 100 g: wartość energetyczna 395 kJ/94 kcal, tłuszcz 2,4 g, w tym kwasy…” */
function zdanie({tekst,H}){
  const L=[];for(const t of[...tekst].sort((a,b)=>a.v-b.v)){const o=L[L.length-1];if(o&&t.v-o.v<H*.45){o.v=(o.v*o.r.length+t.v)/(o.r.length+1);o.r.push(t)}else L.push({v:t.v,r:[t]})}
  const s=L.map(o=>o.r.sort((a,b)=>a.a-b.a).map(t=>t.t).join(' ')).join(' '),W=[],E=[],J=[];let naj=null;
  for(const m of s.matchAll(/[A-Za-zÀ-ž]{3,}/g)){const k=rodzaj(m[0]);if(k)W.push({k,i:m.index,j:m.index+m[0].length})}
  for(const m of s.matchAll(REN))for(const e of energia(m[0]))E.push({...e,i:m.index});
  for(let m,re=/(\d{2,4})\s?(?:g|q|m[l1I])(?![a-z])/g;m=re.exec(s);)if(/[\d,.]/.test(s[m.index-1]||''))re.lastIndex=m.index+1;else J.push({n:+m[1],i:m.index}); // cała liczba, a nie końcówka większej
  const zn=k=>W.filter(w=>w.k===k).flatMap(w=>{const n=W.find(q=>q.i>w.j&&q.k!==k),m=[...s.slice(w.j,Math.min(n?n.i:1e9,w.j+45)).matchAll(RG)][0];return m?gramy(m[0]).map(g=>({g,i:w.i,l:m.index,kara:0})):[]}),C=zn('c'),P=zn('p'); // pierwsza liczba za nazwą, przed następną nazwą
  for(const f of zn('f'))for(const c of C){if(c.i<f.i||c.i-f.i>220)continue;for(const p of P){if(p.i<c.i||p.i-c.i>200)continue;
    const st=J.filter(q=>q.i<f.i).pop(),k0=.25+(f.l+c.l+p.l)*.008+(st&&st.n!==100?1:0);
    for(const e of[null,...E]){if(e&&(e.i>f.i||f.i-e.i>160))continue;const tr=[f,c,p],k=k0+rachunek(tr,e);if(!naj||k<naj.k)naj={k,tr,e}}}}
  return naj}
function tabela({naz,g:G,en,sto,por,H},naj){ // naj: dotychczas najlepszy wynik (ze zdania) albo null
  const nz=k=>naz.filter(q=>q.z===k),MAK=['f','c','p'];if(!MAK.some(k=>nz(k).length)||G.length<3)return naj;
  const dal=(L,q)=>Math.min(...L.map(s=>przerwa(s,q)))/H,kol=q=>{const s=sto.filter(s=>s.v<q.v+H),i=por.filter(s=>s.v<q.v-H/2);return s.length?dal(s,q)+(i.length&&dal(i,q)<dal(s,q)?2:0):0}; // jak daleko od nagłówka „100 g”; bliżej nagłówka porcji: zła kolumna
  // czytnik nie odczytał nazwy: jej miejsce wynika z sąsiednich
  const vs=naz.map(q=>q.v).sort((a,b)=>a-b),od=vs.slice(1).map((v,i)=>v-vs[i]).filter(q=>q>H*.4),rz=od.length?Math.min(med(od),H*2.5):H,SAS={f:[['e',1],['n',-1]],c:[['n',1],['s',-1]],p:[['z',-1],['o',1],['s',1]]};
  const miejsce=(k,v)=>{const o=SAS[k].flatMap(([b,i])=>nz(b).map(q=>Math.abs(q.v+i*rz-v)/rz));return o.length?Math.max(0,Math.min(...o)-.35)*.6:.5};
  // tyle samo liczb w kolumnie co wierszy: pasują po kolei, choćby zdjęcie było przechylone
  const wr=[];for(const n of naz.filter(q=>q.z!=='e').sort((a,b)=>a.v-b.v))if(!wr.length||wr[wr.length-1].z!==n.z)wr.push(n);
  const pelne=wr.length>4&&new Set(wr.map(q=>q.z)).size===wr.length,pam=new Map,rzad=kk=>{const id=Math.round(kk.a/H)+'|'+Math.round(kk.b/H);if(!pam.has(id)){
    const w=pelne?[1,1.7,2.4].map(m=>G.filter(x=>!przerwa(x,kk)&&x.v>wr[0].v-m*H&&x.v<wr[wr.length-1].v+m*H).sort((a,b)=>a.v-b.v)).find(w=>w.length===wr.length):0;pam.set(id,w?new Map(wr.map((q,i)=>[q.z,w[i]])):null)}return pam.get(id)};
  const K=MAK.map(k=>{const o=[];for(const x of G){let d=null; // d: o ile wysokości litery liczba stoi niżej niż jej nazwa
    for(const n of nz(k)){const y=(x.v-n.v)/H;if(x.a>=n.a&&Math.abs(y)<2.2&&(d===null||Math.abs(y)<Math.abs(d)))d=y}
    const obca=naz.some(n=>n.z!==k&&n.z!=='e'&&x.a>=n.a&&Math.abs(x.v-n.v)<H*.5&&(d===null||Math.abs(x.v-n.v)/H<Math.abs(d)-.25)), // stoi przy nazwie innego składnika
      kara=(obca?.6:0)+(d!==null?0:nz(k).length?1.1+Math.min(.5,miejsce(k,x.v)):.6+Math.min(1,miejsce(k,x.v)));
    for(const g of x.g)o.push({x,g,d,kara})}
    return o.sort((a,b)=>a.kara+a.g.k+Math.abs(a.d||0)-b.kara-b.g.k-Math.abs(b.d||0)).slice(0,42)}),lewo=Math.min(...G.filter(x=>x.v>vs[0]-H&&x.v<vs[vs.length-1]+H).map(x=>x.a));
  for(const f of K[0])for(const c of K[1]){if(f.x===c.x||f.g.k+c.g.k+f.kara+c.kara>3)continue;for(const p of K[2]){
    if(p.x===c.x||p.x===f.x)continue;const tr=[f,c,p],xs=tr.map(q=>q.x),kk={a:Math.min(...xs.map(q=>q.a)),b:Math.max(...xs.map(q=>q.b))},rk=rzad(kk),tak=rk&&MAK.every((k,i)=>rk.get(k)===xs[i]);
    let k0=tak?0:f.kara+c.kara+p.kara;if(naj&&k0>naj.k)continue;const roz=g=>{const w=xs.map(g);return Math.max(...w)-Math.min(...w)};
    k0+=Math.min(2,Math.max(0,Math.min(roz(q=>q.a),roz(q=>q.b),roz(q=>(q.a+q.b)/2))/H-.6)*.5); // równa kolumna: do lewej, do prawej albo do środka
    const ds=tr.map(q=>q.d).filter(d=>d!==null);if(ds.length){const m=ds.reduce((x,y)=>x+y,0)/ds.length;
      k0+=ds.reduce((x,y)=>x+Math.abs(y-m),0)*(tak?.15:.9)+Math.abs(m)*(tak?.1:.25)+(rk&&!tak?.5:0)}
    k0+=Math.min(1.5,xs.reduce((s,q)=>s+kol(q),0)*.1)+Math.min(.6,(kk.a-lewo)/H*.03);if(naj&&k0>naj.k)continue;
    const bl=tak&&rk.get('o')?rk.get('o').g.map(g=>g.v).slice(0,1):G.filter(x=>!xs.includes(x)&&!przerwa(x,kk)&&nz('o').some(n=>Math.abs(x.v-n.v)<H*.7)).map(x=>x.g[0].v),gora=Math.min(...xs.map(q=>q.v));
    for(const e of[null,...en]){const od=q=>Math.abs(q.a+q.b-kk.a-kk.b)/2,k=k0+rachunek(tr,e,bl)+(e?Math.min(1,przerwa(e,kk)/H*.2)+(e.v>gora+H*.5?.8:0)
      +(od(e)>H&&en.some(q=>Math.abs(q.v-e.v)<H*1.5&&od(q)<od(e)*.5)?1.2:0):0); // kalorie z kolumny porcji, choć obok są te na 100 g
      if(!naj||k<naj.k)naj={k,tr,e}}}}
  return naj}
const srodek=q=>(q.a+q.b)/2,roz=(q,o)=>Math.abs(srodek(q)-(Math.min(...o.tr.map(t=>t.x?t.x.a:0))+Math.max(...o.tr.map(t=>t.x?t.x.b:0)))/2);
export function etykieta(l){
  if(!l||!l.length)return null;const x=rozbij(l);
  // etykieta z USA podaje wszystko na porcję, nie na 100 g, więc zapisane liczby byłyby dwa albo trzy razy za małe
  if(!x.sto.length&&!x.en.some(e=>!e.zkj)&&x.tekst.some(q=>/nutrition facts|daily value|amount per/i.test(q.t)))return null;
  const z=zdanie(x);if(z&&x.g.length>8&&x.naz.length>6)z.k+=.2; // jest tabela, więc zdanie to raczej jej wiersze czytane po kolei
  const o=tabela(x,z);if(!o||o.k>6)return null;
  let[f,c,p]=o.tr.map(q=>q.g.v),nie=['f','c','p'].filter((k,i)=>o.tr[i].kara>0||o.tr[i].g.k>.2);const m=Math.round(4*p+4*c+9*f),pewne=o.k<1;let kcal=o.e?Math.round(o.e.kcal):m;if(!o.e)nie.push('kcal');
  const gora=Math.min(...x.naz.filter(q=>'ef'.includes(q.z)).map(q=>q.v)),por=x.porcje.sort((a,b)=>a.net-b.net||a.v-b.v).filter(q=>q.net?q.g<=250:!q.sam||q.v<gora).map(q=>q.g);
  // błysk zasłonił coś w kolumnie „100 g” i cała jest tylko kolumna porcji: przeliczam ją na 100 g, a co się zgadza z widocznymi liczbami, biorę z nich
  const s=x.sto[0],i=s&&x.por.filter(q=>q.v<gora).sort((a,b)=>roz(a,o)-roz(b,o))[0];
  if(!pewne&&por[0]&&o.tr[0].x&&i&&roz(i,o)<roz(s,o)){const q=100/por[0],ile=(L,w,v,war)=>{const n=L.filter(g=>Math.abs(g.v-v)<x.H*.7&&Math.abs(srodek(g)-srodek(s))<Math.abs(srodek(g)-srodek(i))).flatMap(war).find(g=>Math.abs(g-w*q)<=Math.max(.04*w*q,.07*q));return n};
    const L=['f','c','p'].map((k,j)=>[k,o.tr[j].g.v,ile(x.g,o.tr[j].g.v,o.tr[j].x.v,g=>g.g.map(a=>a.v))]);if(o.e)L.push(['kcal',kcal,ile(x.en,kcal,o.e.v,g=>[g.kcal])]);
    if(L.filter(a=>a[2]!==undefined).length>1){nie=L.filter(a=>a[2]===undefined).map(a=>a[0]); // co najmniej dwie liczby z kolumny „100 g” potwierdzają przeliczenie
      const w=Object.fromEntries(L.map(([k,v,n])=>[k,n??Math.round(v*q*10)/10]));({f,c,p}=w);kcal=Math.round(w.kcal??4*p+4*c+9*f)}}
  return{kcal,p,f,c,ml:x.sto.length&&x.sto.every(s=>s.ml)?1:0,porcje:[...new Set(por)].slice(0,3),pewne,spr:pewne?[]:nie.length?nie:['kcal','p','f','c'],k:Math.round(o.k*100)/100}}
/* Po pierwszym czytaniu całego zdjęcia: wycinek z samą tabelą (ułamki zdjęcia) do przeczytania z bliska. null, gdy wynik jest pewny albo tabela i tak zajmuje cały kadr */
export function kadr(l,W,H){
  const o=etykieta(l);if(o&&o.pewne)return null;const n=l.filter(r=>rodzaj(r.t,16));
  if(!n.length&&l.length>5)return{x:0,y:0,w:1,h:1,obr:1}; // żadnej nazwy: telefon trzymany płasko potrafi zapisać zdjęcie do góry nogami
  if(n.length<2)return null;const h=med(n.map(r=>r.h)),y0=Math.min(...n.map(r=>r.y-r.h)),y1=Math.max(...n.map(r=>r.y+r.h)),
    q=l.filter(r=>r.y>y0-h&&r.y<y1+h&&(rodzaj(r.t)||/\d/.test(r.t)&&r.t.length<26)),a=Math.max(0,Math.min(...q.map(r=>r.x-r.w/2))-2*h),b=Math.min(W,Math.max(...q.map(r=>r.x+r.w/2))+2*h),c=Math.max(0,y0-3*h),d=Math.min(H,y1+2*h);
  return Math.max(b-a,d-c)>.8*Math.max(W,H)?null:{x:a/W,y:c/H,w:(b-a)/W,h:(d-c)/H}}
/* Gdzie na zdjęciu jest tabela: prostokąt {x, y, w, h, kat} jak kawałek tekstu (środek, szerokość wzdłuż wierszy), od energii po białko i od nazw po wybraną kolumnę. Do pokazania obok odczytanych liczb. */
export function gdzie(l){
  if(!l||!l.length)return null;const x=rozbij(l),n=x.naz.filter(q=>'efcp'.includes(q.z)),H=x.H;if(!n.length)return null;const o=tabela(x,zdanie(x)),L=o?[...o.tr.map(q=>q.x),o.e].filter(q=>q&&q.a!=null):[],
    g=Math.min(...n.map(q=>q.v))-2.6*H,d=Math.max(...n.map(q=>q.v))+1.6*H,a=Math.min(...n.map(q=>q.a))-H*.6,w=L.length>2?L:x.tekst.filter(q=>q.v>g&&q.v<d&&q.b>a),b=Math.max(...w.map(q=>q.b),Math.min(a+(d-g)*1.7,Math.max(...x.tekst.map(q=>q.b))))+H*.6,u=(a+b)/2,v=(g+d)/2,C=Math.cos(x.kat),S=Math.sin(x.kat);
  return{x:u*C-v*S,y:u*S+v*C,w:b-a,h:d-g,kat:x.kat}}
