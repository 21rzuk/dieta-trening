/* Niedojedzone i dokładka: „schabowy z ziemniakami, zostawiłem połowę ziemniaków”, „nie dojadłem zupy”, „rosół z dokładką”. Bez DOM.
   Taki kawałek zdania znika, zanim zdanie rozpozna produkty, a potem zmienia ilość tego, o czym mówi. Gdy nie nazywa rzeczy, chodzi o ostatnią, a przy dokładce o cały talerz.
   „Nie dojadłem” bez liczby to trzy czwarte, a dokładka pół porcji: to przyjęte, nie zmierzone, więc na liście jest dopisek i gramy do przesunięcia. */
import {nz} from './util.js?v=1.44.0';
import {stem} from './zdanie.js?v=1.44.0';
const P='(?:^|[\\s,;.]+)(?:(?:ale|a|i|oraz|tylko|no|bo|przy czym|z czego|jednak|niestety) )*',K='(?: (?:na talerzu|w misce|w miseczce|na pozniej|na jutro|psu))?(?=$|[\\s,;.])',
  ILE='(polow[aeky]|polowke|pol|cwiartk[eia]|cwierc|jedna trzecia|trzecia czesc|jedna czwarta|troche|troszke|troszeczke|kawalek|kawaleczek|odrobine|resztke|wiekszosc)',
  CO='((?!(?:ale|ani|bez|dla|oraz|potem|jednak|tylko|niestety|bylo|byla|byl|nie|polow|troch|reszt|zjad|dojad|zostaw|wszyst|jeszcze|talerz|misk)[a-z]*)[a-z]{3,}(?: [a-z]+(?:ej|ego|ych|ich)(?![a-z]))?)',
  ZOST='(?:zostawil[a-z]*|zostal[aoy]?(?: mi)?|nie (?:dojadl|dopil|zjadl|wypil|skonczyl|zmiescil|dal[a-z]* rady (?:zjesc|skonczyc))[a-z]*)',
  NIED='(?:nie (?:dojadl|dopil|skonczyl|domeczyl)[a-z]*|nie zjadl[a-z]* (?:do konca|calego|calej|calych)|nie dal[a-z]* rady(?: (?:zjesc|skonczyc|dojesc))?(?: do konca)?)',
  LUDZIE='po (?:dziecku|dzieciach|dzieciakach|synu|synku|corce|coreczce|mezu|zonie|malym|mlodym|malej|siostrze|bracie|wnuku|wnuczce)';
const zjedz=u=>/^(polow|pol)/.test(u)?.5:/^(cw|jedna czw)/.test(u)?.75:/trzeci/.test(u)?2/3:/^wieksz/.test(u)?.25:.8;
// [wzór, m => {co, k}]: k to część, która została zjedzona; 0 znaczy „w ogóle nie”
const W=[
  [`${P}${CO} ${ZOST} ${ILE}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${CO} ${ILE} ${ZOST}${K}`,m=>({k:zjedz(m[2]),co:m[1]})],
  [`${P}${ZOST} ${ILE}(?: ${CO})?${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}${ILE}(?: ${CO})? ${ZOST}${K}`,m=>({k:zjedz(m[1]),co:m[2]})],
  [`${P}(?:reszt[eya](?: ${CO})? (?:zostawil[a-z]*|zostal[ao]?)|zostawil[a-z]* reszt[eya](?: ${CO})?)${K}`,()=>({})],
  [`${P}${NIED} ${CO}${K}`,m=>({k:.75,co:m[1]})],
  [`${P}${CO} ${NIED}${K}`,m=>({k:.75,co:m[1]})],
  [`${P}${NIED}${K}`,()=>({k:.75})],
  [`${P}zostawil[a-z]* ${CO}${K}`,m=>({k:0,co:m[1]})],
  [`${P}${CO} zostawil[a-z]*${K}`,m=>({k:0,co:m[1]})],
  [`${P}(?:zjadl[a-z]* |wypil[a-z]* )?wiekszosc ${CO}${K}`,m=>({k:.75,co:m[1]})],
  [`(?:^|[\\s,;.]+)(?:(?:z|i|oraz|plus|a|potem|jeszcze|do tego|byla|wzial[a-z]*|wziel[a-z]*|zjadl[a-z]*|bral[a-z]*) )*(?:(dwie|dwiema|dwoma|trzy) )?dokladk[a-z]*(?: ${CO})?(?=$|[\\s,;.])`,m=>({n:m[1]?m[1]==='trzy'?3:2:1,co:m[2]})]].map(([w,f])=>[new RegExp(w),f]);
const PICIE=/^(kawa|herbat|sok|kompot|woda|cola|piwo|wino|mleko|napoj|kefir|maslanka)/;
const slowa=s=>nz(s).split(/[^a-z]+/).filter(w=>w.length>2),taSama=(a,b)=>{if(stem(a)===stem(b))return true;let p=0;while(p<a.length&&a[p]===b[p])p++;return p>2&&p>=Math.min(a.length,b.length)-2&&Math.max(a.length,b.length)-p<4}, // surówka i surówki, frytki i frytek
  ten=(x,co)=>slowa(x.txt+' '+x.name).some(w=>taSama(w,slowa(co)[0]))
/* tekst → {txt: bez tych kawałków, zmien(L): lista po odjęciu i dołożeniu} */
export function czastki(tekst){let t=String(tekst??''),op=[];
  const wytnij=(m,na='')=>{t=(t.slice(0,m.index)+(na&&m.index?', ':'')+na+t.slice(m.index+m[0].length)).trim()};
  for(const[a,b]of[[/(^|\s)(podw[óo]jn\p{L}+|podwojn\p{L}+) porcj\p{L}+/iu,'$1dwie porcje'],[/s[łl]odzon\p{L}+ (\p{L}+ [łl]y[żz]eczk\p{L}+)(?! cukru)/iu,'z $1 cukru'],[/(^|\s)potr[óo]jn\p{L}+ porcj\p{L}+/iu,'$1trzy porcje']])t=t.replace(a,b);
  {const m=new RegExp(`(^|[\\s,])${LUDZIE}(?=$|[\\s,.])`).exec(nz(t));if(m&&/(^|\s)(dojad|zjad|skonczyl|dokonczyl|podjad)/.test(nz(t)))wytnij({0:m[0],index:m.index})}
  for(let i=0;i<4;i++){let bylo=0;for(const[re,f]of W){const m=re.exec(nz(t));if(!m)continue;const o=f(m),przed=slowa(t.slice(0,m.index)),co=o.co&&t.slice(m.index,m.index+m[0].length),reszta=nz(t.slice(0,m.index)+' '+t.slice(m.index+m[0].length)),
      jest=o.co&&slowa(reszta).some(w=>taSama(w,slowa(o.co)[0])),nazwa=o.co&&co.slice(nz(co).lastIndexOf(o.co),nz(co).lastIndexOf(o.co)+o.co.length);
      if(!o.co&&!/[a-z]{3}/.test(reszta))continue; // samo „nie dojadłem”: nie ma czego odjąć
      if(o.n)o.k=o.co&&!jest?o.n:1+o.n/2; // „dokładka sałatki” po czymś innym to zwykła porcja sałatki
      wytnij(m,o.co&&!jest&&o.k?nazwa:'');if(o.k!==undefined)op.push({...o,przed});bylo=1;break}if(!bylo)break}
  return{txt:t.replace(/^[\s,;.]+|[\s,;]+$/g,''),zmien(L){const{siec,zest}=L;for(const{k,co,przed}of op){const ja=L.filter(x=>!x.brak&&!x.nic&&(co||!x.txt||slowa(x.txt).some(w=>przed.includes(w)))),c=co?ja.filter(x=>ten(x,co)).slice(-1):k>1?ja.filter(x=>!PICIE.test(nz(x.name))):ja.slice(-1);
    if(!c.length)continue;L=L.flatMap(x=>!c.includes(x)?[x]:!k?[]:[{...x,g:x.g*k<10?Math.round(x.g*k*10)/10:Math.round(x.g*k),n:1,jed:'',...k===1?{}:{cs:k<1?1:2}}])}L.siec=siec;L.zest=zest;return L}}} // sieć i zestaw jadą razem z listą (core/foods.js: nazwySieci)
