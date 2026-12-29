// Kilka scenariuszy po kolei na wersji z GAL. Wynik każdego zaczyna się od „#”.
const GAL='claude/zryw',LISTA=[['aparat-pamiec-minutnik','main',1]]; // [nazwa, gałąź, 1 gdy scenariusz sam wybiera gałęzie], gdy inna niż GAL
module.exports=async P=>{Object.assign(process.env,{KROKI:'150',RUNDY:'1'});
for(const x of LISTA){const[n,g=GAL,sam]=[].concat(x),Q={...P,serwuj:r=>P.serwuj(sam&&r||g)};const m=require.resolve('./stare/'+n);delete require.cache[m];delete require.cache[require.resolve('./stare/pomoc')];delete require.cache[require.resolve('./pomoc')];P.log('# '+n);
  try{await require(m)(Q)}catch(e){P.log(n+' PRZERWANY '+String(e&&e.message||e).slice(0,300));try{await P.shot('przerwany-'+n)}catch(_){}}}
if(P.sh&&P.OUT)try{P.sh(`tar czf '${P.OUT}/projekt.tgz' Pilot.xcodeproj Host/Info.plist UITests/Info.plist`,{cwd:__dirname});P.log('projekt zapisany')}catch(e){P.log('projekt: '+String(e).slice(0,200))}}; // gotowy projekt Xcode: następnym razem bez 20 minut budowania xcodegen
// próba 05:07:45
