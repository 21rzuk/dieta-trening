/* Serie na partię w ostatnich 7 dniach (góra arkusza „Progres”) i zdanie w podsumowaniu. Tylko rysowanie, liczenie: core/miesnie.js. */
import {tydzien,lezy} from '../core/miesnie.js?v=1.51.1';
const pol=x=>String(Math.round(x*2)/2).replace('.',',');
export function partieH(){ // pełny pasek: ostatnie 7 dni, kreska: zwykle (średnia z 4 wcześniejszych tygodni)
  const L=tydzien().map(x=>({...x,z:x.zw==null?0:Math.round(x.zw)})).filter(x=>x.ile>0||x.z>0);if(!L.length)return'';
  const mx=Math.max(...L.map(x=>Math.max(x.ile,x.z))),pr=x=>(x/mx*100).toFixed(1)+'%';
  return`<h3 class="fh">Serie, ostatnie 7 dni</h3><div class="card ptg">${L.map(x=>`<div class="row"><span>${x.n}</span><i class="pgb" aria-hidden="true"><u style="width:${pr(x.ile)}"></u>${x.z?`<em style="left:${pr(x.z)}"></em>`:''}</i><b>${pol(x.ile)}</b><small>${x.z?'zwykle '+x.z:''}</small></div>`).join('')}</div>`}
export const lezyT=w=>{const z=lezy(w);return z?` ${z.n}: ostatnio ${z.ile} dni temu, zwykle co ${z.zw}.`:''};
