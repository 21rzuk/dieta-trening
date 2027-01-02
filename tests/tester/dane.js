// Porównywanie i sprawdzanie zapisu aplikacji (fit.v1)
// do porównań: bez znaczników czasu, pustych dni i wyłączonych ulubionych (nic nie znaczą dla użytkownika), z domyślnymi ustawieniami tam, gdzie zapis ich nie ma
const sens=s=>{const kopia=JSON.parse(JSON.stringify(s||{})),g=kopia.settings;kopia.settings={kcal:0,p:0,f:0,c:0,rest:90,restM:150,awake:1,...g};delete kopia.settings.promo;if(kopia.settings.slad)kopia.settings.slad={h:{},...kopia.settings.slad}; // przełącznik gazetek z wersji do 1.47.0: nowsza kasuje go przy pierwszym zapisie, a wcześniejszy zapis jeszcze go ma
  for(const[k,f]of Object.entries(kopia.favs||{}))if(f.off)delete kopia.favs[k];delete kopia.savedAt;delete kopia.nagAt;delete kopia.backupAt;for(const[k,d]of Object.entries(kopia.days||{}))if(!(d.items||[]).length&&d.weight==null)delete kopia.days[k];
  for(const[k,v]of Object.entries(kopia))if(v&&typeof v==='object'&&!Object.keys(v).length)delete kopia[k];
  const pos=v=>Array.isArray(v)?v.map(pos):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).filter(k=>k!=='u').sort().map(k=>[k,pos(v[k])])):v;return JSON.stringify(pos(kopia))};
// miejsca, w których dwa zapisy się różnią, z wartościami: „workouts.z.ex.0.sets.1.w: "80" → brak”
const roznica=(a,b,ile=3)=>{const out=[],J=v=>v===undefined?'brak':JSON.stringify(v).slice(0,40),id=v=>!!v&&typeof v==='object';
  (function por(x,y,sc){if(out.length>=ile||JSON.stringify(x)===JSON.stringify(y))return;if(!id(x)||!id(y))return out.push(`${sc}: ${J(x)} → ${J(y)}`);for(const k of new Set([...Object.keys(x),...Object.keys(y)]))por(x[k],y[k],sc?sc+'.'+k:k)})(JSON.parse(a),JSON.parse(b),'');return out.join('; ')};
// zapis bez losowych identyfikatorów i godzin, które nowy wpis dostaje za każdym razem inne (o: kolejność planu; „Z etykiety, 21 gru 18:05”); nowy trening, plan i produkt nazywa się tu #1, #2…, superseria „para 1”, a kolejność rzeczy w posiłku i brak makro nic nie znaczą
const bezId=s=>{const o=JSON.parse(s),ids=new Set(),pary=new Map(),J=JSON.stringify,ob=v=>!!v&&typeof v==='object';(function szukaj(v){if(ob(v))for(const[k,x]of Object.entries(v)){if(ob(x)&&x.id===k&&/^[a-z0-9]{10,}$/.test(k))ids.add(k);if(k==='ss'&&!pary.has(x))pary.set(x,'para '+(pary.size+1));szukaj(x)}})(o);
  const f=v=>{if(Array.isArray(v))return v.map(f);if(!ob(v))return ids.has(v)?'#':pary.get(v)||(typeof v==='string'?v.replace(/\b\d\d:\d\d$/,'#'):v);if(Array.isArray(v.items))v.items=v.items.map(i=>({p:0,f:0,c:0,...i})).sort((a,b)=>J(f(a))<J(f(b))?-1:1);const L=Object.entries(v).filter(([k,x])=>!['id','t','start','end','at'].includes(k)&&!(k==='o'&&x>1e11));
    return Object.fromEntries([...L.filter(([k])=>!ids.has(k)).map(([k,x])=>[k,f(x)]),...L.filter(([k])=>ids.has(k)).map(([,x])=>f(x)).sort((a,b)=>J(a)<J(b)?-1:1).map((x,i)=>['#'+(i+1),x])])};return J(f(o))};

const NAZWY={g:'gramy',kcal:'kalorie',p:'białko',f:'tłuszcz',c:'węglowodany',rest:'przerwa',restM:'przerwa w dużych ćwiczeniach'};
function zleDane(s){const out=[],zla=v=>typeof v==='number'&&(!isFinite(v)||v<0);
  for(const[k,d]of Object.entries(s.days||{})){for(const i of d.items||[]){for(const f of['g','kcal','p','f','c']){if(i[f]===null||zla(i[f]))out.push(['zle-dane',`posiłek: ${NAZWY[f]} ${i[f]}`])}if(i.g>5000)out.push(['absurd',`posiłek: ${i.g} g jednego produktu`]);if(i.kcal>10000)out.push(['absurd',`posiłek: ${Math.round(i.kcal)} kcal w jednym produkcie`])}
    if(d.weight!=null&&(typeof d.weight!=='number'||!(d.weight>0)))out.push(['zle-dane',`waga: ${d.weight}`]);else if(d.weight>500)out.push(['absurd',`waga: ${d.weight} kg`])}
  for(const w of Object.values(s.workouts||{})){if(w.end===null||w.start===null||w.end<w.start)out.push(['zle-dane','trening: zła godzina końca']);if(w.min!=null&&!(w.min>=0))out.push(['zle-dane',`cardio: ${w.min} min`]);
    for(const e of w.ex||[])for(const x of e.sets||[])if(x.done){const kg=+String(x.w).replace(',','.'),r=+x.r;if(isNaN(kg)||isNaN(r)||kg<0)out.push(['zle-dane',`seria zapisana jako „${x.w}” × „${x.r}”`]);else if(kg>999)out.push(['absurd',`seria: ${kg} kg`]);else if(r>600)out.push(['absurd',`seria: ${r} powtórzeń`])}}
  for(const f of Object.values(s.foods||{}))for(const k of['kcal','p','f','c'])if(f[k]===null||zla(f[k]))out.push(['zle-dane',`własny produkt: ${NAZWY[k]} ${f[k]}`]);else if(f[k]>(k==='kcal'?950:100))out.push(['absurd',`własny produkt: ${NAZWY[k]} ${f[k]} na 100 g`]);
  for(const r of Object.values(s.routines||{}))for(const e of r.ex||[])if(+e.sets>30)out.push(['absurd',`plan: ${e.sets} serii jednego ćwiczenia`]);
  const g=s.settings||{};for(const k of['kcal','p','f','c','rest','restM'])if(g[k]===null||zla(g[k]))out.push(['zle-dane',`ustawienia: ${NAZWY[k]} ${g[k]}`]);if(g.kcal>10000)out.push(['absurd',`cel: ${g.kcal} kcal`]);if(g.rest>3600||g.restM>3600)out.push(['absurd','przerwa dłuższa niż godzina']);
  return out}
// zapis bez listy produktów: własny produkt i produkt z bazy online zostają na niej po „Cofnij”. Kto nie miał żadnego, ma tę listę na końcu zapisu, więc wycinanie po sąsiedniej nazwie nie wystarczało
const bezProduktow=x=>{const s=JSON.parse(x);delete s.foods;return JSON.stringify(s)};
module.exports={sens,roznica,bezId,zleDane,bezProduktow};
