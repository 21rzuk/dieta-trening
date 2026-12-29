// Kilka scenariuszy po kolei na wersji z GAL. Wynik każdego zaczyna się od „#”.
const GAL='claude/zryw',LISTA=[['pusty-1530','']]; // [nazwa, gałąź], gdy inna niż GAL; '' = scenariusz sam wybiera
module.exports=async P=>{Object.assign(process.env,{KROKI:'150',RUNDY:'1',TRYBY:'ciemny',TYLKO:'dzien,dodaj-dalej,nowa-dodaj,nowa-klawiatura,powiedz-inaczej,zdanie,skanuj-paragon,porcja,trening,tydzien,tydzien-dol,waga-arkusz,serie-partie,progres-cwiczenie,w-treningu-ostatnio,w-treningu-plank,w-treningu-stoper,cwiczenie-z-listy,co-nowego'});
for(const x of LISTA){const[n,g=GAL]=[].concat(x),Q={...P,serwuj:r=>P.serwuj(g||r)};const m=require.resolve('./stare/'+n);delete require.cache[m];delete require.cache[require.resolve('./stare/pomoc')];delete require.cache[require.resolve('./pomoc')];P.log('# '+n);
  try{await require(m)(Q)}catch(e){P.log(n+' PRZERWANY '+String(e&&e.message||e).slice(0,300));try{await P.shot('przerwany-'+n)}catch(_){}}}
if(P.sh&&P.OUT)try{P.sh(`tar czf '${P.OUT}/projekt.tgz' Pilot.xcodeproj Host/Info.plist UITests/Info.plist`,{cwd:__dirname});P.log('projekt zapisany')}catch(e){P.log('projekt: '+String(e).slice(0,200))}}; // gotowy projekt Xcode: następnym razem bez 20 minut budowania xcodegen
// próba 19:30 czy obraz pojawia się od razu po otwarciu
