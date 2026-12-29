/* „Jak w planie, tylko ława ostatnia seria 7”, „ława 8 8 7, reszta jak w planie”: ćwiczenie nazwane w takim zdaniu bierze z planu wszystko, czego nikt nie powiedział. Bez DOM.
   core/trening-zdanie.js najpierw czyta zdanie zwyczajnie, a gdy znajdzie w nim „jak w planie” dla całego treningu, czyta je drugi raz przez roznice(). Bez tych słów nic się tu nie dzieje.
   roznice(T, cw): słowa o różnicy („jedna seria mniej”, „o 5 kilo więcej”, „bez ostatniej serii ławy”) jako znaki za nazwą ćwiczenia. cw(słowo): czy tak zaczyna się nazwa.
   zPlanu(x, B): serie ćwiczenia x na wierzchu serii z planu B. x.zm to zmiany: {i, w, r} seria o numerze i (-1 to ostatnia), {i, dr} tyle powtórzeń więcej, {i, x:1} nie weszła, {dw} tyle kilo więcej, {ile} tyle serii więcej. */
const LIC=/^(n|kg)$/,LAC=/^(i|oraz|a|ale|potem|pozniej|nastepnie|plus|tylko|jeszcze|dalej)$/,DOP=/^(lawy|lawki|\w+(nia|cia)|wiosla|przysiad(u|ow)|siad(u|ow)|biceps[au]|triceps[au]|martwego|bokow|barkow|wznosow|dipow|pompek|brzucha|brzuszkow|lydek|plecow|nog|wykrokow|bulgarow|suwnicy|drazka|planka|allahow|rozpietek|szrugsow)$/;
const MN=/^(mniej|krocej|lzej|nizej)$/,WI=/^(wiecej|ciezej|wyzej)$/,NRY=[/^pierwsz/,/^drug/,/^trzeci/,/^czwart/,/^piat[aeyi]/],DOL=/^(doloz|dorzuc|dodal|dodan|dodatkow|jeszcze|ekstra)/;
export function roznice(T,cw){
  T=T.map(t=>({...t}));const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',v=i=>T[i].v,ost=i=>k(i)==='ost'||k(i)==='nr',przy=i=>k(i)==='na'||k(i)==='w'&&/^(w|we|z|ze|przy|do)$/.test(r(i));
  // „pierwsza seria ławy 9”, „druga i trzecia seria po 9”: zwroty znają numer serii tylko wtedy, gdy zaraz za nim stoi liczba
  for(let i=0;i<T.length;i++){const t=T[i],n=t.k==='w'?NRY.findIndex(re=>re.test(t.r)):-1;if(n<0)continue;const ii=r(i+1)==='i'||r(i+1)==='oraz'||k(i+1)==='sep'?i+2:0,nr2=ii&&(ost(ii)||NRY.some(re=>re.test(r(ii))));
    if(k(i+1)==='ser'||nr2||przy(i+1)&&cw(r(i+2)))T[i]={...t,k:'nr',i:n}}
  for(let i=T.length-3;i>=0;i--)if(ost(i)&&ost(i+2)&&(r(i+1)==='i'||r(i+1)==='oraz'||k(i+1)==='sep')){let e=i+3;while(/^(ser|po|na|x|n|kg|pow)$/.test(k(e)))e++;if(e>i+3)T.splice(i+1,1,...T.slice(i+3,e).map(y=>({...y})),{...T[i+1],k:'sep',r:',',o:','})}
  const O=[];let bez=0;
  for(let i=0;i<T.length;i++){const t=T[i];let q=i;
    if(t.k==='n'&&/^procent/.test(r(i+1))){i++;continue} // „plan w stu procentach”
    // „bez wznosów i ostatniej serii tricepsa”
    if(t.k==='brak'||t.k==='brakp')bez=1;else if(LIC.test(t.k)||/^(plan|resz|jakost|kon)$/.test(t.k)||t.k==='w'&&/^(ale|tylko|za)$/.test(t.r))bez=0;
    if(t.k==='ost'&&bez&&(/^(i|oraz|ani|bez)$/.test(r(i-1))||/^i /.test(t.r))&&k(i+1)==='ser'&&cw(r(i+2))){O.push({...t,k:'ile',v:-1,b:T[i+1].b});i++;continue}
    // „trzy serie nie cztery”
    if(t.k==='nie'&&k(i-1)==='ser'&&k(i-2)==='n'&&k(i+1)==='n'&&!LIC.test(k(i+2))){i+=k(i+2)==='ser'?2:1;continue}
    // „dołożyłem jedną serię ławy”, „plus jedna dodatkowa seria”, „jeszcze jedna seria”
    if(t.k==='w'&&DOL.test(t.r)){q=i+1;while(k(q)==='w'&&DOL.test(r(q)))q++;const n=LIC.test(k(q))&&v(q)<6&&v(q)%1===0?v(q++):0;while(k(q)==='w'&&DOL.test(r(q)))q++;if(k(q)==='ser'&&(n||/^dodatkow(a|e)$/.test(t.r))){O.push({...t,k:'ile',v:n||1,b:T[q].b});i=q;continue}}
    if(LIC.test(t.k)&&t.v<6&&t.v%1===0&&k(i+1)==='w'&&DOL.test(r(i+1))&&k(i+2)==='ser'){O.push({...t,k:'ile',v:t.v,b:T[i+2].b});i+=2;continue}
    // „ciężej o 2,5 kilo”
    if(t.k==='w'&&(WI.test(t.r)||MN.test(t.r))&&r(i+1)==='o'&&LIC.test(k(i+2))&&!/^(ser|pow)$/.test(k(i+3))){O.push({...T[i+2],k:'plus',v:WI.test(t.r)?v(i+2):-v(i+2)});i+=2;continue}
    // „ostatnia na ławie nie weszła”
    if(ost(i)){q=i+1;if(k(q)==='ser')q++;if(przy(q))q++;let e=q;while(k(e)==='w'&&(e===q?cw(r(e)):!LAC.test(r(e))))e++;if(e>q&&k(e)==='brakp'){O.push(...T.slice(q,e),{...t,k:'min',i:t.k==='nr'?t.i:-1,v:1e3,ile:1,b:T[e].b});i=e;continue}}
    // „7 zamiast 8”: liczbę po „zamiast” zdjęły już zwroty, tu znika reszta „3x8”
    if(r(i)==='zamiast'&&t.k==='w'){let j=i+1;while(/^(x|razy|po|pow)$/.test(k(j))){j++;if(LIC.test(k(j)))j++}
      if(/^(ser|pow)$/.test(k(i+1))&&k(i+2)==='n'){O.push(T[i+2],T[i+1]);i+=2;continue} // „zamiast czterech serii trzy”
      if(j>i+1){i=j-1;continue}
      if(k(j)==='w'||k(j)==='na'){let a=j;while(k(a)==='w'&&!cw(r(a))&&a<j+3)a++;if(cw(r(a))){O.push({...t,k:'brak',zam:1});continue}}continue}
    // „bez ostatniej serii”, „oprócz dwóch ostatnich serii”, „bez jednej serii”
    if(t.k==='brak'||t.k==='w'&&/^brakuje$/.test(t.r)){q=i+1;let n=1;if(k(q)==='n'&&v(q)<9&&(k(q+1)==='ser'||k(q+1)==='ost'))n=v(q++);if(k(q)==='ost'){q++;if(k(q)==='n'&&v(q)<9)n=v(q++)}if(k(q)==='ser')q++;if(q>i+1&&(k(q-1)==='ser'||k(q-1)==='ost')&&!LIC.test(k(q))){O.push({...t,k:'ile',v:-n,b:T[q-1].b});i=q-1;continue}}
    // „ostatnia nie weszła”, „dwie ostatnie nie poszły”, „nie zrobiłem ostatniej serii”
    if(t.k==='ost'||t.k==='nr'){q=i+1;let n=1;if(k(q)==='n'&&v(q)<6&&k(q+1)==='ser')n=v(q++);else if(k(i-1)==='n'&&O.length&&O.at(-1).k==='n'&&v(i-1)<6&&/(e|ch)$/.test(t.r))n=-v(i-1);if(k(q)==='ser')q++;while(k(q)==='w'&&/^(juz|mi|niestety|w|ogole)$/.test(r(q)))q++;
      if(k(q)==='brakp'){if(n<0){O.pop();n=-n}O.push({...t,k:'min',i:t.k==='nr'?t.i:-1,v:1e3,ile:n,b:T[q].b});i=q;continue}
      // „w ostatniej jedno mniej”
      let j=i+1;if(k(j)==='ser')j++;while(k(j)==='w'&&/^(o|tylko|juz)$/.test(r(j)))j++;if(k(j)==='n'&&v(j)<9){let e=j+1;if(k(e)==='pow')e++;if(MN.test(r(e))||WI.test(r(e))){O.push({...t,k:'min',i:t.k==='nr'?t.i:-1,v:MN.test(r(e))?v(j):-v(j),ile:1,b:T[e].b});i=e;continue}}}
    if(t.k==='brakp'){q=i+1;while(k(q)==='w'&&/^(mi|juz|tylko|w)$/.test(r(q)))q++;let n=1;if(k(q)==='n'&&v(q)<6&&k(q+1)==='ost')n=v(q++);if(k(q)==='ost'){q++;if(k(q)==='n'&&v(q)<6)n=v(q++);if(k(q)==='ser')q++;if(!LIC.test(k(q))){O.push({...t,k:'min',i:-1,v:1e3,ile:n,b:T[q-1].b});i=q-1;continue}}
      if(k(q)==='n'&&k(q+1)==='ser'&&v(q)<6){O.push({...t,k:'ile',v:-v(q),b:T[q+1].b});i=q+1;continue}}
    // „jedna seria mniej”, „o dwie serie więcej”, „5 kilo więcej”, „2,5 mniej”, „jedna seria nie weszła”
    if(LIC.test(t.k)){q=i+1;const ser=k(q)==='ser',pow=k(q)==='pow';if(ser||pow)q++;while(k(q)==='w'&&/^(juz|mi)$/.test(r(q)))q++;const z=MN.test(r(q))?-1:WI.test(r(q))?1:ser&&k(q)==='brakp'?-1:0;
      if(z){if(O.length&&O.at(-1).k==='w'&&/^o$/.test(O.at(-1).r))O.pop();let g=q+1;if(pow&&przy(g))g++;if(pow&&ost(g)){O.push({...t,k:'min',v:-z*t.v,i:k(g)==='nr'?T[g].i:-1,ile:1,b:T[g].b});i=k(g+1)==='ser'?g+1:g;continue} // „jedno powtórzenie mniej w ostatniej”
        O.push({...t,k:ser?'ile':pow?'min':'plus',v:pow?-z*t.v:z*t.v,...(pow?{i:0,ile:99}:{}),b:T[q].b});i=q;continue}
      if(k(q)==='w'&&/^(dodatkow|dolozon|ekstra)/.test(r(q))&&ser){O.push({...t,k:'ile',v:t.v,b:T[q].b});i=q;continue}}
    if(t.k==='w'&&/^dodatkow(a|e)$/.test(t.r)&&k(i+1)==='ser'){O.push({...t,k:'ile',v:1,b:T[i+1].b});i++;continue}
    // „ława 7 w ostatniej serii”: jedna liczba przed „ostatnią” to jej powtórzenia
    if(t.k==='n'&&!/^(n|kg|x|razy|po|ser|na|nr|ost)$/.test(k(i-1))||t.k==='n'&&k(i-1)==='po'&&!/^(n|kg|ser)$/.test(k(i-2))){q=i+1;if(k(q)==='pow')q++;while(r(q)==='zamiast'||k(q)==='w'&&/^(w|na|tylko)$/.test(r(q)))q++;if(ost(q)){let e=q+1;if(k(e)==='n'&&k(e+1)==='ser')e++;if(k(e)==='ser')e++;if(!T[e]||!LIC.test(k(e))&&k(e)!=='po'&&k(e)!=='na'||przy(e)&&k(e+1)==='w'){if(O.length&&O.at(-1).k==='po')O.pop();O.push(...T.slice(q,e),t);i=e-1;continue}}}
    O.push(t)}
  return za(O,cw)}
/* Różnica powiedziana przed nazwą („w ostatniej serii na ławie 7”, „dorzuciłem piątkę na ławie”, „bez ostatniej serii ławy”) przechodzi za nazwę. */
function za(T,cw){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'',O=[];let byla=0;
  for(let i=0;i<T.length;i++){const t=T[i];
    if(t.k==='w'&&cw(t.r)){byla=1;O.push(t);continue}
    if(/^(plan|jakost)$/.test(t.k)&&!O.some(y=>y.k==='w'&&cw(y.r)))byla=0;
    const p=O.at(-1),pocz=!p||/^(sep|kon|plan|jakost|resz|brak)$/.test(p.k)||p.k==='w'&&!cw(p.r)&&!/^\d/.test(p.r)&&(LAC.test(p.r)||/^(w|ze|zrobil|dorzuc|doloz|dodal)/.test(p.r));
    if(pocz&&/^(ost|nr|min|ile|plus)$/.test(t.k)){let q=i+1;if(/^(ost|nr)$/.test(t.k)){if(k(q)==='n'&&k(q+1)==='ser')q++;if(k(q)==='ser')q++;while(k(q)==='sep'&&LIC.test(k(q+1))||k(q)==='w'&&r(q)==='tylko'||k(q)==='po'&&LIC.test(k(q+1)))q++;while(LIC.test(k(q)))q++}
      let j=q,na=0;while(k(j)==='na'||k(j)==='w'&&!cw(r(j))&&/^(na|w|we|przy|do|z|ze|serii|samej)$/.test(r(j))){na=1;j++}
      if(k(j)==='w'&&cw(r(j))&&(na||!byla||DOP.test(r(j)))){let e=j;while(k(e+1)==='w'&&!LAC.test(r(e+1))||/^(na|z)$/.test(k(e+1))&&k(e+2)==='w')e++;const d=T.slice(i,q);O.push(...T.slice(j,e+1),...d);byla=1;
        for(;;){let a=e+1;if(!/^(i|oraz)$/.test(r(a)))break;a++;if(k(a)==='na'||/^(w|we|z)$/.test(r(a)))a++;if(k(a)!=='w'||!cw(r(a)))break;let g=a;while(k(g+1)==='w'&&!LAC.test(r(g+1)))g++;if(T[g+1]&&!/^(sep|kon|plan|resz)$/.test(k(g+1))&&!/^(i|oraz)$/.test(r(g+1)))break;O.push({...T[e+1],k:'sep',r:',',o:','},...T.slice(a,g+1),...d.map(y=>({...y})));e=g} // „bez ostatniej serii na bicepsie i tricepsie”
        i=e;continue}}
    O.push(t)}
  return wspolne(O,cw)}
/* „ława i wiosło ostatnie serie po 6”: to samo przy obu. Ciężaru się tak nie dzieli, bo mało kto robi oba na tyle samo. */
function wspolne(T,cw){const k=i=>T[i]?T[i].k:'',r=i=>T[i]?T[i].r:'';
  for(let i=T.length-1;i>0;i--){if(!/^(i|oraz)$/.test(r(i))||k(i-1)!=='w')continue;let p=i-1;while(k(p)==='w'&&!LAC.test(r(p))&&!cw(r(p)))p--;if(k(p)!=='w'||!cw(r(p)))continue;
    let a=i+1;if(k(a)==='na'||/^(w|we)$/.test(r(a)))a++;if(k(a)!=='w'||!cw(r(a)))continue;while(k(a+1)==='w'&&!LAC.test(r(a+1)))a++;
    let e=a+1;while(T[e]&&!/^(kon|plan|resz|jakost|brak|brakp)$/.test(k(e))&&!(k(e)==='sep'&&!LIC.test(k(e+1)))&&k(e)!=='w')e++;const V=T.slice(a+1,e);
    if(!V.length||V.some(y=>y.k==='kg'||y.k==='n'&&(y.v>30||y.v%1))||V.length===1&&V[0].k==='n')continue;T.splice(i,1,...V.map(y=>({...y})),{...T[i],k:'sep',r:',',o:','})}
  return T}

const kop=(n,f)=>Array.from({length:n},(_,i)=>f(i));
/* Zwraca {sets, dop: co wzięło się z planu (podzbiór „ciężar”, „serie”, „powtórzenia”), alt: drugie odczytanie jednej liczby, która mogła być ciężarem albo powtórzeniami, nic: nie wiadomo, co było inaczej} */
export function zPlanu(x,B){const S=(x.sets||[]).map(s=>({...s})),zm=x.zm||[];if(!B||!B.length)return{sets:S,dop:[],alt:null,nic:false};
  const b=i=>B[i]||B.at(-1),D=new Set;let O=S;
  if(!S.length){O=B.map(()=>({w:null,r:null}));if(zm.length)['ciężar','serie','powtórzenia'].forEach(d=>D.add(d))}else if(S.length===1&&B.length>1&&!x.jedna){O=B.map(()=>({...S[0]}));D.add('serie')}
  const bylaW=S.some(s=>s.w!=null),bylyR=S.some(s=>s.r!=null);
  O=O.map((s,i)=>({...s,w:s.w??b(i).w,r:s.r??b(i).r}));if(S.length){if(S.some(s=>s.w==null)&&B.some(s=>s.w!=null))D.add('ciężar');if(S.some(s=>s.r==null)&&B.some(s=>s.r))D.add('powtórzenia')}
  const daj=i=>i<0?O.length+i:i;let us=new Set;
  for(const z of zm){if(z.dw){O.forEach(s=>{s.w=s.w==null&&z.dw<0?null:Math.max(0,(s.w||0)+z.dw)});continue}if(z.ile>0){O.push(...kop(Math.min(z.ile,9),()=>({...O.at(-1)})));continue}if(z.ile<0){for(let q=1;q<=-z.ile;q++)us.add(O.length-q);continue}
    const s=O[daj(z.i)];if(!s)continue;if(z.x)us.add(daj(z.i));if(z.dr)s.r=Math.max(1,(s.r||0)+z.dr);if(z.w!==undefined)s.w=z.w;if(z.r!==undefined)s.r=z.r}
  O=O.filter((_,i)=>!us.has(i));
  // „wznosy 10” przy 8 kg na 15: dziesięć kilo czy dziesięć powtórzeń
  const jed=S.length===1&&!x.jedna&&!zm.length&&!bylaW&&bylyR&&x.gola,n=jed?S[0].r:0,w0=b(0).w,alt=jed&&w0>0&&n!==w0&&Math.abs(n-w0)<=Math.max(2.5,w0*.3)?B.map(s=>({w:n,r:s.r})):null;
  return{sets:O,dop:[...D],alt,nic:!S.length&&!zm.length}}
