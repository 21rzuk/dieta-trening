// Czy do listy zakupów da się dojść w każdy dzień i o każdej porze. Na dole Diety stoi tylko jedna rzecz z kolejki (basen, kopia, cel, zakupy…), więc jedna może na cały dzień zasłonić drugą.
// node tests/tester/proby/kolejka.js /folder/wersji [osoby] [en/]      DNI=2026-12-24,2026-12-25  GODZ=09:00,15:00  inne dni i pory
const telefon=require('../telefon'),osoby=require('../osoby'),SZUKAJ='[data-a=zak],[data-a=dkSel][data-k=zak]';
(async()=>{const[,,folder,kto='wszystko,zakupy',start='']=process.argv,tel=await telefon({folder,start}),zle=[],gdzie={};let n=0;
  for(const id of kto.split(','))for(const dz of(process.env.DNI||'2026-12-14,2026-12-15,2026-12-16,2026-12-17,2026-12-18,2026-12-19,2026-12-20').split(','))for(const g of(process.env.GODZ||'09:00,13:00,15:00,20:00').split(',')){
    const p=await tel.otworz(osoby(+new Date(`${dz}T${g}:00`)).find(o=>o.id===id));
    const jest=()=>p.evaluate(s=>[...document.querySelectorAll(s)].some(x=>x.getClientRects().length),SZUKAJ),stuk=async s=>{const r=await p.evaluate(s=>{const b=document.querySelector(s);if(!b)return'';b.click();return b.getAttribute('aria-label')||b.textContent.trim()},s);await tel.krok(p,200);return r};
    const kolejka=await p.evaluate(()=>[...document.querySelectorAll('.plb [data-a=dkSel]')].map(b=>b.dataset.k).join(' '));let droga=await jest()?'na dole Diety':'';
    for(const[s,t]of[['[data-a=kal]','w Kalendarzu'],['[data-a=add]','w „Dodaj”'],['[data-a=settings]','w Ustawieniach']])if(!droga&&await stuk(s)){if(await jest())droga=t;await stuk('#sheet [data-a=close]')}
    // na końcu przez „Pomiń” przy rzeczach, które stoją przed nią
    for(let i=0,L=[];i<4&&!droga;i++){if(!await stuk('.plb [data-k=stol],.plb [data-k=basen],.plb [data-k=kopia],.plb [data-k=cel]'))break;const x=await stuk('.dk .pls .ib');if(!x)break;L.push(x);if(await jest())droga='po „'+L.join('”, „')+'”'}
    n++;gdzie[droga||'NIE MA']=(gdzie[droga||'NIE MA']||0)+1;if(!droga)zle.push(`${id} ${dz} ${g} (na dole: ${kolejka})`);if(p.bledy.length)zle.push(`${id} ${dz} ${g}: błąd w kodzie ${p.bledy[0]}`);await p.close()}
  await tel.stop();console.log(zle.join('\n'));console.log(`${n} pór: `+Object.entries(gdzie).map(([k,v])=>`${k} ${v}`).join(', '));process.exit(zle.length?1:0)})();
