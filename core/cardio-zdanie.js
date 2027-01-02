/* Basen i cardio powiedziane jednym zdaniem: „ława 5x5 100, potem basen 40 minut”, „przebiegłem 5 km w 28 minut”, „pół godziny na rowerze”.
   Wyjmuje cardio ze zdania i oddaje resztę, więc czytnik ćwiczeń (trening-zdanie.js) dostaje same serie. Bez dostępu do DOM.
   cardioZ(tekst) -> {L: [{name, min, m, raw}], tekst}; min albo m równe 0: nie padło. Rozgrzewka na bieżni i „basen odpuściłem” to nie wpis. */
import {rowno,tokeny,zwroty} from './trening-zdanie.js?v=1.68.0';
import {WZ} from './wzor.js?v=1.68.0';
const NAZ=[[/^(basen\w*|plywan\w*|plywal\w*|przeplyn\w*)$/,'Basen'],[WZ(/^(bieg|biegi|biegu|biegiem|biegow|biegan\w*|biegal\w*|biezni\w*|pobieg\w*|przebieg\w*|bieglem|bieglam|marszobieg\w*|jogging\w*|trucht\w*)$/),'Bieganie'],[/^(rower\w*|spinning\w*)$/,'Rower'],[/^(spacer\w*|marsz(u|e|em)?|chodzeni[ea]|chodzilem|chodzilam|nordic)$/,'Spacer'],
  [WZ(/^(orbitrek\w*|eliptyk\w*|wioslarz\w*|ergometr\w*|steper\w*|stepper\w*|skakank\w*|cardio|kardio|aeroby|aerobow|aerobik\w*|pilk(a|e|i)|futbol\w*|tenis\w*|siatkowk\w*|koszykowk\w*|squash\w*|padel\w*|badminton\w*|rolk(i|ach)|lyzw(y|ach)|nart(y|ach)|wspinacz\w*|jog(a|i|e)|boks\w*|tan(iec|ca|ce))$/),'Inne cardio']];
const kat=t=>t&&t.k==='w'?(NAZ.find(([re])=>re.test(t.r))||[])[1]||'':'';
const FIL=/^(na|w|we|przez|po|i|ok|okolo|ponad|prawie|jakies|jakas|z|ze|do|tempem|spokojn\w*|lekk\w*|woln\w*|szybk\w*|stacjonarn\w*|stacjonarce|dworze|zewnatrz|silowni|kraulem|zabka|zrobil\w*|robil\w*|przejechal\w*|przeszedl\w*|przeszlam|bylo|byl|byla|mi|jeszcze|czas|czasu|dystans|trwal\w*|zajelo|zajal|zajela|razem|lacznie|sobie|psem|psami|pieskiem|wozkiem|dzieckiem|dziecmi|parku|lesie|miescie|pracy|nozn(a|ej)|reczn(a|ej)|tez|a|potem|pozniej|koniec|koncu)$/;
const USUN=/^(przez|tempem|spokojn\w*|lekk\w*|woln\w*|szybk\w*|stacjonarn\w*|stacjonarce|dworze|zewnatrz|kraulem|zabka|przejechal\w*|przeszedl\w*|przeszlam|czas|czasu|dystans|trwal\w*|zajelo|zajal|zajela|psem|psami|pieskiem|wozkiem|dzieckiem|dziecmi|parku|lesie|miescie|pracy|nozn\w*|reczn\w*)$/; // mówi o cardio, więc znika razem z nim, a nie zostaje w „Pominięte”
const GODZ=/^(h|godz|godzin\w*)$/,KM=/^(km|k|kilometr\w*)$/,M=/^(m|metr|metry|metrow)$/,wol=(T,j)=>T[j]&&T[j].k==='w'&&T[j].r==='i'?j+1:j;
// czas od miejsca i: [minuty, ile słów]
function czas(T,i,src){const t=T[i],y=T[i+1];if(!t)return null;const dalej=(v,j)=>{const q=wol(T,j),z=T[q];if(!z)return[v,j-i];if(z.k==='cz')return[v+Math.round(z.v/60),q+1-i];if(z.k==='w'&&/^pol$/.test(z.r)&&!(T[q+1]&&GODZ.test(T[q+1].r)))return[v+30,q+1-i];if(z.k==='w'&&/^kwadrans$/.test(z.r))return[v+15,q+1-i];
    if(z.k==='n'&&z.v<60&&z.v%1===0&&!(T[q+1]&&(T[q+1].k==='w'&&(KM.test(T[q+1].r)||M.test(T[q+1].r)||GODZ.test(T[q+1].r))||/^(x|razy|po|ser|kg)$/.test(T[q+1].k))))return[v+z.v,q+1-i];return[v,j-i]};
  if(t.k==='cz')return src.slice(t.a,t.b).includes(':')?[t.v,1]:t.v>=180?[Math.round(t.v/60),1]:null; // „1:15” przy bieganiu to godzina i kwadrans; „60 s” to plank obok
  if(t.k==='n'&&y&&y.r===':'&&T[i+2]&&T[i+2].k==='n'&&T[i+2].v<60)return[Math.round(t.v+T[i+2].v/60),3];
  if(t.k==='n'&&y&&y.k==='w'&&GODZ.test(y.r))return dalej(t.v*60,i+2);if(t.k==='n'&&y&&y.k==='w'&&/^kwadrans\w*$/.test(y.r))return[t.v*15,2];
  if(t.k==='w'){if(/^pol(torej|tora)?$/.test(t.r)&&y&&GODZ.test(y.r))return[t.r==='pol'?30:90,2];if(/^godzin(a|e|ke|ka|ny)$/.test(t.r))return dalej(60,i+1);if(t.r==='kwadrans')return[15,1]}
  return null}
function droga(T,i){const t=T[i],y=T[i+1];if(!t)return null;if(t.k==='n'&&y&&y.k==='w'){if(KM.test(y.r))return[Math.round(t.v*1000),2];if(M.test(y.r)&&t.v>=50)return[t.v,2]}if(t.k==='w'){if(t.r==='pol'&&y&&KM.test(y.r))return[500,2];if(t.r==='kilometr')return[1000,1]}return null}
export function cardioZ(tekst){const src=rowno(tekst);if(!WZ(/basen|p[lł]yw|p[lł]yn|bieg|bie[zż]|jogg|truch|rower|spin|spacer|marsz|chodz|nordic|orbit|elipt|wio[sś]larz|ergom|step|skakank|cardio|kardio|aerob|pi[lł]k|futbol|tenis|siatk|koszyk|squash|padel|badmin|rolk|[lł]y[zż]w|nart|wspinacz|jog|boks|ta[nń]/i).test(src))return{L:[],tekst};
  const T=zwroty(tokeny(src)),U=new Set,L=[],liczba=(j)=>czas(T,j,src)||droga(T,j);
  const cudze=(j,c)=>{while(T[j]&&T[j].k!=='sep'&&(T[j].k==='na'||T[j].k==='po'||T[j].k==='w'&&FIL.test(T[j].r)&&!/^(i|potem|pozniej|a)$/.test(T[j].r)))j++;const k=kat(T[j]);return k&&k!==c&&!(c==='Spacer'&&/^biezni/.test(T[j].r))}; // „bieganie 5 km, 30 minut roweru”: te minuty są już roweru
  for(let i=0;i<T.length;i++){const c=kat(T[i]);if(!c||U.has(i))continue;const p=T[i-1],pp=T.slice(Math.max(0,i-5),i);
    if(pp.some(x=>/^rozgrzewk/.test(x.r))||p&&(p.k==='brak'||p.k==='nie'||/^(nie|bez|zamiast|przed)$/.test(p.r)))continue;
    const w=new Set([i]);let min=0,m=0,j=i+1,q;
    for(;T[j];){if(!min&&(q=czas(T,j,src))&&!cudze(j+q[1],c)){min=q[0];for(let z=0;z<q[1];z++)w.add(j+z);j+=q[1];continue}
      if(!m&&(q=droga(T,j))&&!cudze(j+q[1],c)){m=q[0];w.add(j);if(q[1]>1)w.add(j+1);j+=q[1];continue}
      if(T[j].k==='na'||T[j].k==='po'||T[j].k==='w'&&(FIL.test(T[j].r)||kat(T[j])===c||c==='Spacer'&&/^biezni/.test(T[j].r))){if(kat(T[j])||USUN.test(T[j].r))w.add(j);j++;continue}
      if(T[j].k==='n'&&T[j+1]&&/^(kcal|kalori\w*)$/.test(T[j+1].r)){w.add(j);w.add(j+1);j+=2;continue} // „300 kalorii” z licznika na rowerku
      if(/^(sep|kon)$/.test(T[j].k)&&(!m&&droga(T,j+1)||!min&&czas(T,j+1,src))){j++;continue}break}
    if(T[j]&&/^(brak|brakp)$/.test(T[j].k)&&!min&&!m)continue;
    // po lewej tylko to, czego brakuje: „40 minut basenu”, „5 km biegu w 25 minut”
    const z=[];let d=-1;for(j=i-1;j>=0&&(!min||!m);j--){if(U.has(j))break;let ok=0;for(const n of[4,3,2,1]){const a=j-n+1;if(a<0||U.has(a))continue;if(!min&&(q=czas(T,a,src))&&q[1]===n&&!(T[a-1]&&/^(plank\w*|desk[aie]|deske)$/.test(T[a-1].r))){min=q[0];ok=n}else if(!m&&(q=droga(T,a))&&q[1]===n){m=q[0];ok=n}if(ok)break}
      if(ok){for(let x=0;x<ok;x++)w.add(j-x);j-=ok-1;d=j;continue}
      if(T[j].k==='na'||T[j].k==='po'||T[j].k==='w'&&FIL.test(T[j].r)){if(USUN.test(T[j].r))w.add(j);continue}if(T[j].k==='kon'&&T[j-1]&&T[j-1].k==='cz')continue;if(T[j].k==='sep'&&d>=0&&!m&&droga(T,j-2))continue;break}
    if(d>0&&/^(po|przed)$/.test(T[d-1].r))continue; // „po 30 minutach biegania banan”
    if(!min&&!m&&p&&/^(po|przy|obok|na)$/.test(p.r)&&p.r!=='na')continue;
    if(min>600||m>5e5)continue;for(const x of w)U.add(x);const S=[...w].sort((a,b)=>a-b);L.push({name:c,min,m,raw:src.slice(T[S[0]].a,T[S.at(-1)].b)})}
  if(!L.length)return{L,tekst};let o='',e=0;for(const i of[...U].sort((a,b)=>a-b)){if(T[i].a>e)o+=src.slice(e,T[i].a);if(!/,\s*$/.test(o))o+=', ';e=Math.max(e,T[i].b)}o+=src.slice(e);
  return{L,tekst:o.replace(/^[\s,]+|[\s,]+$/g,'')}}
