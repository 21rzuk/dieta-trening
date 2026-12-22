// Kilka scenariuszy po kolei na wersji z GAL. Wynik każdego zaczyna się od „#”.
const GAL='claude/wersja-1270',LISTA=['plik-csv','porcje-126','wiekszy-tekst','liczby-126'];
module.exports=async P=>{const Q={...P,serwuj:()=>P.serwuj(GAL)};
for(const n of LISTA){const m=require.resolve('./stare/'+n);delete require.cache[m];delete require.cache[require.resolve('./stare/pomoc')];delete require.cache[require.resolve('./pomoc')];P.log('# '+n);
  try{await require(m)(Q)}catch(e){P.log(n+' PRZERWANY '+String(e&&e.message||e).slice(0,300));try{await P.shot('przerwany-'+n)}catch(_){}}}};
