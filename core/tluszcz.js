/* Tłuszcz: masło pod szynką i olej z patelni. Tak jak cukier do kawy (core/napoje.js) dochodzi tylko temu, kto sam raz powiedział „z masłem” albo „smażone na oleju”; komuś, kto nic nie mówił, Szlif niczego nie dopisuje.
   Dopisany stoi w osobnym wierszu, więc widać go na liście i schodzi krzyżykiem. Bez DOM.
   Zapis: S.settings.tl {m: g masła na kromkę, o: g oleju na 100 g, n: nazwa oleju}. Brak znaczy „nic o tym nie wiem”, a 0 „usunięte krzyżykiem, już nie dopisuj”.
   Gdy ktoś nie poda ilości: porcja masła na kromkę to 5 g (BDA), a warzywa i ryby z patelni wciągają ok. 5 g oleju na 100 g (MEXT, tabela 17). */
import {nz} from './util.js?v=1.45.0';
export const ILE={m:5,o:5};
const CHLEB=/^(chleb(?! (tostowy|chrupki))|bagietka|bulka( (kajzerka|grahamka|pszenna|razowa|zytnia|wieloziarnista|wroclawska))?$)/,
  // na to się smaruje; twarożek, pasta, dżem, pasztet albo majonez to już smarowidło
  NA=/^(szynka|ser (zolty|gouda|edam|cheddar|salami|morski)|poledwica|salami|baleron|kabanos|kielbasa|wedlina|losos wedz|schab pieczony|pieczen|jajko|pomidor|ogorek|salata|rzodkiew|szczypior|papryka)/,
  TLUSTE=/^(maslo|margaryna|mix|smalec|ghee|majonez|oliwa|olej|hummus|pasztet|pasta|serek|ser (topiony|plesniowy)|twaro|camembert|brie|mozzarella|krem|nutella|dzem|konfitur|powidl|miod|awokado|guacamole|tzatziki|pesto|sos)/,
  SMAZ='(?:u|pod|przy|ob)?smazon[a-z]*',PIECZ=/^(ziemniaki|bataty?|marchew|cukinia|baklazan|kalafior|brokul|burak|dynia|papryka)/,
  WAGA=/\d ?(g|gr|gram\w*|dag|dkg|dek\w*)(?![a-z])/;
const wiersz=(f,g,dop,x)=>({name:f.name,g,kcal:f.kcal,p:f.p,f:f.f,c:f.c,n:1,jed:'',txt:'',sure:true,inne:[],il:false,dop,...x.k?{k:x.k}:{},...x.meal===undefined?{}:{meal:x.meal},...x.q===undefined?{}:{q:x.q}});
// „ryba smażona cola zero”, bo dyktowanie nie stawia przecinków: „smażona” zgadza się z rybą, więc jest jej, a nie coli
const SMAZY=/^(ryb|kurcz|piers|filet|ud[kz]|skrzyd|zeberk|mies|schab(?!owy)|kark|bocz|kielbas|indyk|kacz|losos|dorsz|pstrag|morszczuk|mintaj|tilap|halibut|makrel|sledz|krewet|parowk|golonk|poledwic|stek|ser$|serem$|halloumi|tofu|ziemniak|batat|pieczark|grzyb|cebul|papryk|cukini|baklazan|kalafior|brokul|marchew|burak|warzyw|dyni|jabl)/,NIEPIECZ=/^(jaj|kotlet|pierog|nalesnik|plack|klusk|kopytk)/,
  zg=(p,a)=>(/mi$/.test(a)?/mi$/:/[yi]m$/.test(a)?/[eyi]m$/:/ej$/.test(a)?/[yi]$/:/a$/.test(a)?/a$|^piers$/:/e$/.test(a)?/[oeiy]$|^(jajk|jabl|warzyw|udk|skrzydel|zeberk)\w*a$/:/[yi]$/.test(a)?/[bcdfghjklmnprstwz]$/:/./).test(p),
  zgoda=(P,a)=>{const p=P.split(' ').find(w=>SMAZY.test(w)||/^smaz/.test(a)&&NIEPIECZ.test(w));return!!p&&zg(p,a)};
// czy ta rzecz była smażona (albo warzywa z piekarnika): słowo stoi tuż przy jej nazwie; przed: rzecz wymieniona wcześniej
function patelnia(x,t,przed){const n=nz(x.name),S=(nz(x.txt).match(/[a-z]+/g)||[]).filter(s=>!/smazon|pieczon|^(z|ze|na|patelni|piekarnika)$/.test(s)),w=`(?:${[...new Set([S.join(' '),S[0]])].join('|')})`;if(!S.length||x.f>=2&&/smaz|patel|panier|pieczon|frytk|plack|nalesn|racuch|omlet|jajeczn|jajk|kotlet/.test(n))return 0;
  if(/^(jajk|omlet|jajeczn|mielon|boczek|kielbas|kaszank|slonin)/.test(n)||x.kcal>250)return 0; // własny tłuszcz albo gotowe danie z przepisu
  const P=nz(przed?.txt||'').trim(),jest=(A,za,s=t)=>{const m=new RegExp(`(?:^|[^a-z])(?:(${A}) ${w}|(${w}) (?:(${A})|${za}))(?![a-z])`).exec(s);if(!m)return false;
    if(m[1]){const e=P.endsWith(' '+m[1]);return!P||!((e||s.includes(P+' '+m[1])&&!/(smazon|pieczon)[a-z]*$/.test(P))&&zgoda(P,m[1]))||jest(A,za,s.slice(m.index+m[0].indexOf(m[1])+m[1].length))}
    return!m[3]||m[2].split(' ').some(p=>zg(p,m[3]))};
  return jest(SMAZ,'(?:z|ze|na) patelni')||PIECZ.test(n)&&x.f<2&&!/mundurk|folii|ognisk/.test(t)&&jest('pieczon[a-z]*','(?:z piekarnika|z airfryera)')}
const kromki=x=>/^bulka/.test(nz(x.name))?Math.max(1,Math.round(x.g/30)):x.g<26?.5:Math.round(x.g/35), // bułka ma dwie połówki
  MASLO=/^maslo(?! (orzech|migdal|nerkow|kakao|shea|roslin|z ))/,OLEJ=/^(olej|oliwa)( |$)/;
/* L: rzeczy rozpoznane w zdaniu, baza: lista podstawowa, moje: S.settings.tl */
export function dopisz(L,zdanie,baza,moje){const t=nz(zdanie),ile={m:0,o:0,...moje},o=[],f=re=>baza.find(x=>re.test(nz(x.name)));
  if(/(^|[^a-z])(bez (masla|tluszczu|oleju|smarowania)|such(y|ego|a|ej|e) (chleb|bul|krom))/.test(t)||WAGA.test(t))return L; // kto waży, ten masło też poda
  for(let i=0;i<L.length;i++){const x=L[i]; // x.i: „jak wczoraj” i „jak zwykle” to dokładnie to, co już kiedyś zapisano
    o.push(x);if(x.brak||x.kc||x.gr||x.i)continue;const n=nz(x.name);
    if(CHLEB.test(n)&&ile.m>0&&!/czosn/.test(n+nz(x.txt))&&!/wegansk/.test(t)){let j=i+1,na=0,tl=0;for(;j<L.length&&!L[j].brak&&(L[j].ob==='z'||j>i+1);j++){const m=nz(L[j].name);if(TLUSTE.test(m))tl=1;else if(NA.test(m))na=na||!(/^kielbas/.test(m)&&/^bulka/.test(n));else break} // bułka z kiełbasą jest z grilla, z musztardą
      const kr=kromki(x);
      if(na&&!tl)o.push(wiersz(f(/^maslo$/),Math.round(ile.m*kr*10)/10,{r:'m',na:kr},x))}
    else if(ile.o>0&&patelnia(x,t,L[i-1])&&!L.some((y,j)=>j!==i&&!y.brak&&/^(olej|oliwa|maslo|smalec|margaryna|ghee)( |$)/.test(nz(y.name))&&(y.k===x.k&&y.meal===x.meal)))o.push(wiersz(ile.n&&baza.find(y=>y.name===ile.n)||f(/^olej rzepakowy$/),Math.max(ile.o<5?1:5,Math.round(ile.o*x.g/100)),{r:'o',na:x.g/100},x))}
  return o.length>L.length?o:L}
/* Po „Dodaj”: „kanapka z masłem i szynką” uczy masła, „cukinia smażona na oleju” oleju, a „bez masła” kończy. Krzyżyk (0) zostaje na zawsze. Zwraca ten sam obiekt, gdy nic nowego */
export function naucz(L,zdanie,moje){let o=moje;const t=nz(zdanie),bez=r=>{if(o?.[r]>0){o={...o};delete o[r]}},ma=(r,y,na,nazwa)=>{if(o?.[r]===0||y.i||y.dop)return;const g=y.il||y.gp?Math.round(Math.min(y.g/na,30)*10)/10:o?.[r]||ILE[r];if(g>0&&(g!==o?.[r]||nazwa&&nazwa!==o.n))o={...o,[r]:g,...nazwa?{n:nazwa}:{}}};
  if(/(^|[^a-z])bez masla(?![a-z])/.test(t))bez('m');if(/(^|[^a-z])bez (oleju|tluszczu)(?![a-z])/.test(t))bez('o');
  L.forEach((x,i)=>{if(x.brak||x.kc||x.gr||x.i)return;
    if(CHLEB.test(nz(x.name)))for(let j=i+1;j<L.length&&!L[j].brak&&L[j].k===x.k&&L[j].meal===x.meal;j++){const m=nz(L[j].name);if(MASLO.test(m)){ma('m',L[j],kromki(x));break}if(!NA.test(m)&&!TLUSTE.test(m))break}
    else if(/(^|[^a-z])na ([a-z]+ ){0,2}(oleju|oliw(ie|y))(?![a-z])/.test(t)&&patelnia(x,t,L[i-1])){const y=L.slice(i+1).find(y=>!y.brak&&OLEJ.test(nz(y.name)));if(y)ma('o',y,x.g/100,y.name)}});
  return o}
// po zmianie ilości palcem (g) albo krzyżyku (0)
export const naStale=(moje,dop,g)=>({...moje,[dop.r]:Math.round(Math.min(g/dop.na,30)*10)/10});
