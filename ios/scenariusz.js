// NIE SCALAĆ. Próba gestów w menu udostępniania.
module.exports=async P=>{const{dotyk,pilot,shot,log,sleep,sh,UDID,strona}=P;delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P);
  const menu=async()=>{sh(`xcrun simctl openurl ${UDID} http://localhost:8123/`);await sleep(5000);await G.tap(G.SAF,'MoreMenuButton');await sleep(1200);await G.tap(G.SAF,'Share.*');await sleep(5000)};
  const proby={suw:()=>dotyk([{x:200,y:530,t:0},{x:200,y:150,t:.5}]),ikona:()=>G.xy(333,772,120),dlugi:()=>G.xy(333,790,200),suwdol:()=>dotyk([{x:200,y:700,t:0},{x:200,y:300,t:.4}])};
  for(const[n,f]of Object.entries(proby))try{await menu();log(n+' przed',(await G.znajdz(G.SAF,'View More|Add to Home Screen',4)).map(e=>[e.t,e.typ,e.x,e.y]));await f();await sleep(2500);const l=await G.znajdz(G.SAF,'View More|Add to Home Screen|Find on Page',2);log(n+' po',l.map(e=>[e.t,e.typ,e.x,e.y]));await shot(n);if(l.some(e=>/Home/.test(e.t)))break}catch(e){log(n+' '+e);await shot(n+'-blad')}
};
