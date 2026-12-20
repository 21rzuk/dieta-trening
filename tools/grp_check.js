// Grupy podmiany składnika: wypisuje grupę (GRP/MIX) i stan (stt) każdego produktu z BASE oraz nazw podanych po średnikach.
// Użycie: node tools/grp_check.js ["Kurczak z ryżem;Śledź w sosie pomidorowym"]   Stan w nawiasie: 1 suchy, 2 ugotowany/pieczony, 3 surowy, 4 wędzony/z puszki/kiszony.
const fs=require('fs'),path=require('path'),os=require('os');
const L=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').split('\n');
const at=p=>L.findIndex(l=>l.startsWith(p)),nzL=at('const nz='),bS=at('const BASE=`'),bE=L.findIndex((l,i)=>i>bS&&l.includes('`.split')),gS=at('const GRP=['),gE=at('const sttOk=');
if([nzL,bS,bE,gS,gE].some(i=>i<0))throw new Error('Nie znalazłem nz, BASE, GRP albo sttOk w index.html');
const tmp=path.join(os.tmpdir(),'grp_check_mod.js');
fs.writeFileSync(tmp,[L[nzL],...L.slice(bS,bE+1),...L.slice(gS,gE+1),'module.exports={BASE,grp,stt};'].join('\n'));
const{BASE,grp,stt}=require(tmp),by={};
for(const n of[...BASE.map(f=>f.name),...(process.argv[2]||'').split(';').filter(Boolean)]){const g=grp(n)||'(bez grupy)';(by[g]=by[g]||[]).push(n+(stt(n)?' ['+stt(n)+']':''))}
for(const[g,l]of Object.entries(by).sort())console.log(g.padEnd(12),l.join(' | '));
