// NIE SCALAĆ. Krok 1: ikona na ekranie początkowym przez Safari, rozpoznanie okien systemu.
module.exports=async P=>{const{pilot,shot,log,sleep,sh,UDID,strona}=P;delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P);
  sh(`xcrun simctl openurl ${UDID} http://localhost:8123/`);await sleep(9000);await shot('safari');await G.drzewo(G.SAF,'safari');
  try{log('strona',await strona(8123,()=>[location.href,isSecureContext,!!navigator.share,!!(navigator.canShare&&navigator.canShare({files:[new File(['{}'],'a.json',{type:'application/json'})]})),'serviceWorker'in navigator,navigator.userAgent]))}catch(e){log(String(e))}
  log('procesy',G.procesy());
  for(const r of['.*(More|Share|Page Menu).*'])log(r,await G.znajdz(G.SAF,r,3));
  try{const w=await G.znajdz(G.SAF,'Share|ShareButton',2);if(!w.length){await G.tap(G.SAF,'MoreMenuButton|More|.*More.*');await shot('menu');await G.drzewo(G.SAF,'menu')}
    await G.tap(G.SAF,'Share.*');await sleep(2500);await shot('udostepnij');await G.drzewo(G.SAF,'udostepnij')}catch(e){log(String(e));await shot('blad')}
};
