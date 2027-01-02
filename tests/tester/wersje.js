// Dawne wersje Szlifu, jakie były na serwerze (gałąź gh-pages), wyjęte do folderu tymczasowego. Używa ich stare-wersje.js i opcje testera, które chcą starszej wersji: --stara=1.65.0, --powrot=1.65.0
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync,execSync}=require('child_process'),R=path.resolve(__dirname,'../..'),git=(...a)=>execFileSync('git',['-C',R,...a],{encoding:'utf8',maxBuffer:1<<28});
const numer=t=>(/const VER='([\d.]+)'/.exec(t)||[])[1],wiek=v=>v.split('.').reduce((a,x)=>a*1000+ +x,0);
// [[numer, commit], …] od najstarszej; ostatni stan każdej wersji to commit tuż przed tym, który podniósł numer następnej
function wersje(){try{git('rev-parse','--verify','-q','origin/gh-pages')}catch(e){execFileSync('git',['-C',R,'fetch','-q','--no-tags','origin','+refs/heads/gh-pages:refs/remotes/origin/gh-pages'],{stdio:'inherit'})}
  const K=git('log','--first-parent',"-GVER *= *'[0-9.]+'",'--format=%H','origin/gh-pages','--','ui/app.js').trim().split('\n'),W=new Map;K.forEach((k,i)=>{const h=i?git('rev-parse',K[i-1]+'^1').trim():git('rev-parse','origin/gh-pages').trim();let v;try{v=numer(git('show',h+':ui/app.js'))}catch(e){return}if(v&&!W.has(v))W.set(v,h)});return[...W].sort((a,b)=>wiek(a[0])-wiek(b[0]))}
function wyjmij(v,h){const d=path.join(os.tmpdir(),'szlif-stare',v);if(!fs.existsSync(path.join(d,'ui/app.js'))){fs.mkdirSync(d,{recursive:true});execSync(`git -C "${R}" archive ${h} . ':(exclude)en' ':(exclude)lot' ':(exclude)tests' ':(exclude)docs' ':(exclude)tools' ':(exclude)i18n' | tar -x -C "${d}"`,{stdio:'pipe',shell:'/bin/bash'})}return d}
// „1.65.0” albo folder → folder
const folder=x=>{if(!/^\d+\.\d+\.\d+$/.test(x))return path.resolve(x);const w=wersje().find(([v])=>v===x);if(!w)throw new Error('Na serwerze nie było wersji '+x);return wyjmij(...w)};
module.exports={wersje,wyjmij,folder,numer,wiek};
