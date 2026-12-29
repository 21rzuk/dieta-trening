// NIE SCALAĆ. Krok 1: ikony „Szlif” i „Czysty” na ekranie początkowym przez Safari.
module.exports=async P=>{const{dotyk,pilot,shot,log,sleep,sh,UDID,strona}=P;delete require.cache[require.resolve('./pomoc')];const G=require('./pomoc')(P);
  try{log('serwer',sh(`curl -s -o /dev/null -w '%{http_code} %{remote_ip}' http://localhost:8123/`))}catch(e){log('curl '+e)}
  for(const port of[8123,8124]){try{if((await G.znajdz(G.SB,port===8123?'Szlif':'Czysty',2)).length)continue;
    sh(`xcrun simctl openurl ${UDID} http://localhost:${port}/`);await sleep(12000);
    log('strona',await strona(port,()=>[location.href,isSecureContext,!!navigator.share,!!(navigator.canShare&&navigator.canShare({files:[new File(['{}'],'a.json',{type:'application/json'})]})),'serviceWorker'in navigator,navigator.userAgent]));await shot('safari-'+port);
    const x=await G.znajdz(G.SAF,'Close|Dismiss|xmark.*',1);log('dymek',x);if(x.length)await G.xy(x[0].x,x[0].y);
    await G.tap(G.SAF,'MoreMenuButton');await sleep(1200);await shot('menu');if(port===8123)await G.drzewo(G.SAF,'menu');
    await G.tap(G.SAF,'Share.*');await sleep(2500);await shot('udostepnij');if(port===8123)await G.drzewo(G.SAF,'udostepnij');
    if(!(await G.znajdz(G.SAF,'Add to Home Screen',2)).length){await G.tap(G.SAF,'View More',{ms:12,po:2000});await shot('wiecej');if(!(await G.znajdz(G.SAF,'Add to Home Screen',2)).length){await dotyk([{x:200,y:700,t:0},{x:200,y:300,t:.3}]);await sleep(1200);await shot('wiecej-dol');await G.drzewo(G.SAF,'wiecej')}}
    await G.tap(G.SAF,'Add to Home Screen');await sleep(2500);await shot('dodaj');await G.drzewo(G.SAF,'dodaj-'+port);
    await G.tap(G.SAF,'Add');await sleep(3000);await shot('ikona')}catch(e){log('BŁĄD '+port+' '+e);await shot('blad');await G.drzewo(G.SAF,'blad-'+port)}}
  log('ikony',await G.znajdz(G.SB,'Szlif|Czysty',3));
  try{await G.tap(G.SB,'Szlif');await sleep(5000);await shot('z-ikony');log('z ikony',await strona(8123,()=>[navigator.standalone,location.href,innerHeight]));log('procesy',G.procesy().map(x=>x.slice(0,60)))}catch(e){log('ikona: '+e)}
};
const krok1=module.exports;module.exports=async P=>{const G=require('./pomoc')(P);await krok1(P);for(const n of['krok2','krok3'])try{delete require.cache[require.resolve('./'+n)];await require('./'+n)(P,G)}catch(e){P.log(n+' PRZERWANY '+String(e&&e.stack||e).slice(0,400));await P.shot('przerwany');await G.drzewo(G.WEB,'przerwany')}};
