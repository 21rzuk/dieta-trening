// Kilka scenariuszy po kolei na wersji z GAL. Wynik każdego zaczyna się od „#”.
const GAL='claude/zryw',LISTA=[['ekrany-1520','claude/poprawki-1521']]; // [nazwa, gałąź], gdy inna niż GAL
module.exports=async P=>{Object.assign(process.env,{KROKI:'150',RUNDY:'1',TRYBY:'duzy,jasny',TYLKO:'dzien,pusty-dzien,po-propozycji,zdanie,skanuj-kod,skanuj-paragon,wlasny-produkt,cel,zakupy,trening,trening-klocek,plan-zdaniem,powiedz-trening-lista,paragon-tekst,dieta-w-treningu,nowa-dieta,nowa-trening,wczytaj-kopie,uwagi,ust-info'});
for(const x of LISTA){const[n,g=GAL]=[].concat(x),Q={...P,serwuj:()=>P.serwuj(g)};const m=require.resolve('./stare/'+n);delete require.cache[m];delete require.cache[require.resolve('./stare/pomoc')];delete require.cache[require.resolve('./pomoc')];P.log('# '+n);
  try{await require(m)(Q)}catch(e){P.log(n+' PRZERWANY '+String(e&&e.message||e).slice(0,300));try{await P.shot('przerwany-'+n)}catch(_){}}}
if(P.sh&&P.OUT)try{P.sh(`tar czf '${P.OUT}/projekt.tgz' Pilot.xcodeproj Host/Info.plist UITests/Info.plist`,{cwd:__dirname});P.log('projekt zapisany')}catch(e){P.log('projekt: '+String(e).slice(0,200))}}; // gotowy projekt Xcode: następnym razem bez 20 minut budowania xcodegen
// próba 11:35 poprawki 1.52.1
