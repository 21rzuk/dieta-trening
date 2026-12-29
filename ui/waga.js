/* Wykres w arkuszu „Waga” (core/trend.js): gruba linia to wygładzona waga, blade kropki to ważenia, oś czasu według dat. Pod nim najwyżej dwie liczby. */
import {d1,dshort,shift,today,yr} from '../core/util.js?v=1.51.1';
import {dayNo} from '../core/cele.js?v=1.51.1';
import {gladka,spala,tempo,wazenia} from '../core/trend.js?v=1.51.1';
export function zakresW(){const P=wazenia('',today()).slice(-60),od=shift(today(),-182),N=P.filter(p=>p.k>=od);return N.length>1?N:P} // 60 ostatnich ważeń z pół roku; kto waży się rzadziej, widzi wszystkie
export function wykW(){const P=zakresW();if(P.length<2)return'';
  const od=P[0].k,G=gladka(wazenia(shift(od,-35),today())).filter(p=>p.d>=P[0].d),W=Math.min(innerWidth,560)-32,H=170,L=38,R=12,T=12,B=24;
  const ys=[...P,...G].map(p=>p.w),mn=Math.min(...ys),mx=Math.max(...ys),sp=(mx-mn)||1,lo=mn-sp*.1,hi=mx+sp*.1,d0=P[0].d,dn=P[P.length-1].d;
  const X=d=>(L+(W-L-R)*(d-d0)/(dn-d0)).toFixed(1),Y=v=>(T+(H-T-B)*(1-(v-lo)/(hi-lo))).toFixed(1),os=yr([{k:od,x:dshort(od)},{k:P[P.length-1].k,x:dshort(P[P.length-1].k)}]),g=G[G.length-1];
  const kr=v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="4" y="${+Y(v)+4}">${d1(v)}</text>`,t=tempo(wazenia(shift(today(),-42),today()),dayNo(today())),s=spala();
  const zd=[t&&`<b>${t.k<0?'−':'+'}${d1(Math.abs(t.k))}\u00a0kg</b> na tydzień`,s&&`Naprawdę spalasz ok. <b>${s}\u00a0kcal</b> dziennie`].filter(Boolean);
  return`<svg class="ch chw" viewBox="0 0 ${W} ${H}" role="img" aria-label="Wykres wagi, ${os[0].x} do ${os[1].x}. Wygładzona: ${d1(g.w)} kg">${kr(mx)}${mx-mn>.05?kr(mn):''}<g fill="var(--mut)" opacity=".45">${P.map(p=>`<circle cx="${X(p.d)}" cy="${Y(p.w)}" r="2.5"/>`).join('')}</g><polyline fill="none" stroke="var(--accink)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" points="${G.map(p=>X(p.d)+','+Y(p.w)).join(' ')}"/><text x="${L}" y="${H-6}">${os[0].x}</text><text x="${W-R}" y="${H-6}" text-anchor="end">${os[1].x}</text></svg>`+
    (zd.length?`<div class="wtr">${zd.map(x=>`<p>${x}</p>`).join('')}</div>`:'')}
