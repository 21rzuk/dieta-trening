/* „biceps z tricepsem w superserii 3x12”, „superseria: uginanie 25, prostowanie 30, 3 po 12”: dwa ćwiczenia na zmianę w jednym zdaniu. Bez DOM.
   Czyta je core/trening-zdanie.js w dwóch krokach: znaki(T) zdejmuje słowo „superseria” ze zdania i rozdziela „X z Y”, a pary(M, ex) po przeczytaniu liczb mówi, które dwa ćwiczenia to para,
   i oddaje wspólne serie temu, przy którym nikt ich nie powtórzył. Liczb, których nie było w zdaniu, tu się nie wymyśla. Bez słowa „superseria” nic się nie zmienia. */
import {WZ} from './wzor.js?v=1.68.0';
const SS=/^supers(er|et|ec)/,RUNDY=/^(rund\w*|obwod\w*|kolk[ao]|kolek|koleczk[ao])$/,SCHEMAT=T=>T.some((t,i)=>/^(x|razy|ser)$/.test(t.k)||t.k==='po'&&T[i-1]&&T[i-1].k==='n'&&T[i+1]&&T[i+1].k==='n'),LIC=/^(n|kg)$/,PART=/^(bic\w*|tric\w*|plec\w*|klat\w*|bark\w*)$/;
export const razem=t=>t.replace(WZ(/(^|[^a-zà-ỹ])super[\s-]+(?=seri|set|sec)/giu),'$1super'); // dyktowanie rozcina: „w super serii”
export const maSS=t=>/(^|[^a-zà-ỹ])super[\s-]?(seri|set|sec)/iu.test(t);

/* T: słowa i liczby zdania, cw(słowo): czy tak zaczyna się nazwa ćwiczenia. Zwraca {T, M}, M: [{a: miejsce w zdaniu, w: „w superserii”, z: „superseria z…”, pocz: zaczyna kawałek, nast: co stoi zaraz za}] */
export function znaki(T,cw){const M=[];if(!T.some(t=>t.k==='w'&&SS.test(t.r)))return{T,M};
  const O=[],kon=t=>!t||t.k==='kon'||t.k==='sep'&&!/^[-/]$/.test(t.r)||t.k==='w'&&/^(potem|pozniej|nastepnie|dalej|koniec|i|oraz|a|jeszcze)$/.test(t.r);
  for(let i=0;i<T.length;i++){const t=T[i];
    if(t.k==='w'&&SS.test(t.r)){let w=0,j=i+1;while(O.length&&O.at(-1).k==='w'&&/^(w|we|jako|robion\w+|jedna|to|byla|taka)$/.test(O.at(-1).r)){if(/^we?$/.test(O.at(-1).r))w=1;O.pop()}
      const z=!!T[j]&&T[j].k==='w'&&/^ze?$/.test(T[j].r);if(z)j++;while(T[j]&&T[j].k==='sep'&&T[j].r===':')j++;
      const p=O.at(-1),n=T[j];let q=j;while(T[q]&&T[q].k==='sep')q++;M.push({a:t.a,w:!!w||/(rii|ria|cie|tem)$/.test(t.r)&&t.r!=='superseria',z,pocz:kon(p),nast:T[q]?T[q].k==='w'?'w':LIC.test(T[q].k)?'n':'':'',n1:!!p&&LIC.test(p.k)});
      if(p&&!kon(p)&&n&&!(p.k==='w'&&LIC.test(n.k))&&!(LIC.test(p.k)&&LIC.test(n.k)))O.push({k:'sep',r:',',o:',',a:t.a,b:t.b});i=j-1;continue}
    if(t.k==='w'&&/^ze?$/.test(t.r)&&O.length&&T[i+1]&&T[i+1].k==='w'&&cw(T[i+1].r)){O.push({...t,k:'sep',r:',',o:','});continue} // „biceps z tricepsem” to dwa ćwiczenia, „uginanie z hantlami” jedno
    if(t.k==='z'&&O.length&&O.at(-1).k==='w'&&T[i+1]&&/^(dwojk|czwork)ami$/.test(T[i+1].r)){const y=T[++i],w=y.r.slice(0,-3);O.push({...t,k:'sep',r:',',o:','},{...y,k:'w',r:w+'i',o:y.o.slice(0,-3)+'i'});continue} // „dwójki z czwórkami” to uda, a nie cztery kilo
    if(t.k==='w'&&PART.test(t.r)&&O.length&&O.at(-1).k==='w'&&PART.test(O.at(-1).r))O.push({k:'sep',r:',',o:',',a:t.a,b:t.a}); // „superseria biceps triceps”
    O.push(t.k==='w'&&RUNDY.test(t.r)&&O.length&&O.at(-1).k==='n'?{...t,k:'ser'}:t)}
  return{T:O,M}}

/* ex: [{x: ćwiczenie z seriami, a, b: gdzie stoi jego nazwa, T: jego liczby}] w kolejności ze zdania. Dopisuje x.ss (numer pary) i wspólne serie. */
export function pary(M,ex){let nr=0;const L=ex.filter(e=>!e.x.brak);
  for(const m of M){const B=L.filter(e=>e.a<m.a),A=L.filter(e=>e.a>=m.a),b1=B.at(-1),b2=B.at(-2),z=e=>SCHEMAT(e.T.filter(t=>t.a<m.a))||e.T.filter(t=>t.a<m.a&&LIC.test(t.k)).length>2, // z: ma już swoje serie, zanim padło „superseria”
      przed=b2?[b2,b1]:null,po=A.length>1?[A[0],A[1]]:null,mie=b1&&A.length?[b1,A[0]]:null;let P;
    if(m.z)P=m.w||!m.pocz?mie||po:po||mie;
    else if(m.nast==='n')P=!b1||z(b1)&&(m.pocz||m.n1)?po||przed:przed||mie||po;
    else if(m.pocz)P=po||przed||mie;
    else if(m.nast==='w')P=b1&&!z(b1)&&(!b2||z(b2))?mie||przed:!m.w||!b2?po||przed||mie:przed;
    else P=przed||mie||po;
    if(!P||P[0].x===P[1].x||P.some(e=>e.x.ss))continue;
    const b3=P===przed&&B.at(-3);if(b3&&!b3.T.length&&!b2.T.length&&b3.x.sets&&!b3.x.sets.length){wspolne(b2,b1);wspolne(b3,b1);continue} // trzy naraz: serie wspólne, ale para to zawsze dwa, więc bez znacznika
    const id='s'+ ++nr;P[0].x.ss=P[1].x.ss=id;wspolne(P[0],P[1])}
  return nr}

const kop=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sch=e=>SCHEMAT(e.T),lic=e=>e.T.filter(t=>LIC.test(t.k));
function wspolne(p,q){const s=e=>e.x.sets;if(!s(p)||!s(q)||p.x.plan||p.x.ost||q.x.plan||q.x.ost)return;
  const[zr,do_]=sch(p)&&!sch(q)?[p,q]:sch(q)&&!sch(p)?[q,p]:!s(p).length?[q,p]:!s(q).length?[p,q]:[];if(!zr||!s(zr).length||s(do_).length>1)return;
  const Z=s(zr),d=s(do_)[0],N=lic(zr),x=do_.x;
  if(!d){ // przy jednym nie padła żadna liczba: „biceps z tricepsem 3x12”, „… 3x12 25 i 30 kilo”, a jeden ciężar na dwa trzeba sprawdzić
    const I=N.map(t=>zr.T.indexOf(t)),W=N.length===4?/^(x|razy|ser|po)$/.test((zr.T[I[0]+1]||{}).k)?[2,3]:/^(x|razy|ser|po)$/.test((zr.T[I[2]+1]||{}).k)?[0,1]:null:null;
    if(W&&W.some(i=>N[i].k==='kg'||N[i].v>15||N[i].v%1)&&zr.T.slice(I[W[0]]+1,I[W[1]]).every(t=>/^(sep|w)$/.test(t.k))){const S=N.filter((_,i)=>!W.includes(i)).map(t=>t.v),w=W.map(i=>N[i].v);if(S[0]<=10&&S[1]<=50){const[a,b]=zr===q?w:[w[1],w[0]];x.sets=kop(S[0],()=>({w:a,r:S[1]}));zr.x.sets=kop(S[0],()=>({w:b,r:S[1]}));for(const y of[x,zr.x]){delete y.dw;delete y.zg}return}}
    x.sets=Z.map(y=>({...y}));if(Z.some(y=>y.w!=null))x.dw=1;return}
  if(d.r==null){x.sets=Z.map(y=>({w:d.w,r:y.r}));return} // „biceps 25 kilo”
  if(d.w!=null){x.sets=Z.map(()=>({...d}));return} // „25 na 12”, a serie padły raz
  const tylkoSer=Z[0].w==null&&N.length===2&&N[0].v===Z[0].r&&zr.T[zr.T.indexOf(N[1])+1]?.k==='ser'; // „biceps 12, triceps 15, 3 serie”: to powtórzenia
  if(tylkoSer||Z[0].w==null&&d.r===Z[0].r)x.sets=Z.map(()=>({...d}));else{x.sets=Z.map(y=>({w:d.r,r:y.r}));delete x.dw}} // „biceps 25, triceps 30, 3x12”
