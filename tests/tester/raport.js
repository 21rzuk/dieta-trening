// Raport testera jako jedna strona HTML (zrzuty w środku), w stylu Szlifu.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const RODZ={blad:['Błędy','coś działa źle albo psuje dane',['błąd','błędy','błędów']],niewygoda:['Niewygody','działa, ale męczy albo myli',['niewygoda','niewygody','niewygód']],drobiazg:['Drobiazgi','do poprawienia przy okazji',['drobiazg','drobiazgi','drobiazgów']]};
const pl=(n,a,b,c)=>n+' '+(n===1?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c);
module.exports=(w,REGULY)=>{
  const g={};for(const z of w.lista)((g[z.rodzaj]=g[z.rodzaj]||{})[z.regula]=g[z.rodzaj][z.regula]||[]).push(z);
  const max=Math.max(1,...w.czasy.map(c=>Math.max(c.razem,c.limit)));
  const wpis=z=>`<article><div><h4>${esc(z.opis)}</h4><p>${esc(z.ekrany.slice(0,4).join(', '))}${z.ekrany.length>4?` i ${z.ekrany.length-4} więcej`:''}${z.nowe?' <mark>nowe</mark>':''}</p>${z.kroki.length?`<details><summary>Jak do tego doszło</summary><ol>${z.kroki.map(k=>`<li>${esc(k)}</li>`).join('')}</ol></details>`:''}</div>${z.zrzut?`<img loading="lazy" alt="Zrzut ekranu z zaznaczonym miejscem" src="data:image/jpeg;base64,${z.zrzut}">`:''}</article>`;
  const zmiany=w.zmiany?[['Ekrany, których już nie ma','ekranyZniknely'],['Nowe ekrany','ekranyDoszly'],['Przyciski, których już nie ma','przyciskiZniknely'],['Nowe przyciski','przyciskiDoszly']].map(([t,k])=>[t,w.zmiany[k]]).filter(x=>x[1].length):[];
  return`<!DOCTYPE html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tester Szlifu</title>
<meta name="claude:search" content="Raport automatycznego testera aplikacji: liczba błędów, niewygód i drobiazgów, czas codziennych zadań w stuknięciach i zrzuty ekranu z zaznaczonym miejscem każdego problemu. Czarno-biała strona z czerwonymi znacznikami.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;600&family=Barlow+Condensed:wght@700&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0d0d0d);--ink:light-dark(#0a0a0a,#f4f4f4);--mut:light-dark(#555,#aaa);--line:light-dark(#d9d9d9,#333);--red:light-dark(#d3201a,#ff5a50)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Barlow,system-ui,sans-serif;overflow-x:clip}
header{background:#000;color:#fff;padding:36px max(5vw,16px) 40px}main{padding:8px max(5vw,16px) 64px;max-width:1240px}
h1,h2,.n b{font-family:Anton,Impact,sans-serif;font-weight:400;line-height:1.08}h1{font-size:clamp(32px,6vw,52px);margin:0 0 8px;max-width:20ch}header p{max-width:62ch;margin:0;color:#ccc}
.n{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:28px}.n a{color:#fff;text-decoration:none;border-top:4px solid #fff;padding-top:10px}.n .zle{border-color:#ff4a40}.n b{display:block;font-size:clamp(56px,14vw,128px);line-height:1}.n .zle b{color:#ff4a40}
h2{font-size:32px;margin:48px 0 2px}h2+p{margin:0 0 12px;color:var(--mut)}h3{font:700 20px/1.2 "Barlow Condensed",sans-serif;margin:28px 0 0;padding-bottom:8px;border-bottom:2px solid var(--ink)}
article{display:grid;grid-template-columns:minmax(0,1fr) 132px;gap:20px;padding:16px 0;border-bottom:1px solid var(--line)}article:not(:has(img)){grid-template-columns:1fr}h4{margin:0 0 4px;font-size:16px;font-weight:600;overflow-wrap:anywhere}article p{margin:0;color:var(--mut);font-size:15px}
img{width:100%;border:1px solid var(--line);cursor:zoom-in}img.big{position:fixed;inset:0;margin:auto;width:auto;max-width:96vw;max-height:96vh;z-index:9;cursor:zoom-out;box-shadow:0 0 0 100vmax #000c}
summary{min-height:44px;display:flex;align-items:center;cursor:pointer;text-decoration:underline;text-underline-offset:3px;font-size:15px}ol{margin:0 0 8px;padding-left:22px;font-size:15px}mark{background:var(--red);color:var(--bg);padding:1px 7px;font-weight:600}
.t{padding:12px 0;border-bottom:1px solid var(--line)}.t div{display:flex;justify-content:space-between;gap:16px}.t b{white-space:nowrap;flex:none}h4::first-letter{text-transform:uppercase}.t .za{color:var(--red)}.t i{display:block;height:10px;background:var(--ink);margin-top:8px}.t .za+i,.t.za i{background:var(--red)}
.z{overflow-wrap:anywhere;color:var(--mut)}ul{padding-left:20px}:focus-visible{outline:3px solid var(--red);outline-offset:2px}@media(max-width:480px){article{grid-template-columns:minmax(0,1fr) 92px;gap:14px}.n{gap:10px}}
</style></head><body>
<header><h1>Szlif ${esc(w.wersja)}: ${pl(w.liczby.blad,...RODZ.blad[2])} i ${pl(w.liczby.niewygoda,...RODZ.niewygoda[2])}</h1>
<p>Tester obejrzał ${w.ekranow} ekranów i arkuszy i stuknął ${w.akcje} razy: najpierw każdy przycisk po kolei, potem na oślep.${w.baza?` Od wersji ${esc(w.baza.wersja)} doszło ${w.lista.filter(z=>z.nowe).length}, a ubyło ${w.zniklo.length}.`:''}</p>
<nav class="n">${Object.entries(RODZ).map(([k,[,,f]])=>`<a href="#${k}"${k==='blad'&&w.liczby[k]?' class="zle"':''}><b>${w.liczby[k]}</b>${pl(w.liczby[k],...f).split(' ')[1]}</a>`).join('')}</nav></header><main>
${w.czasy.length?`<h2>Codzienne rzeczy</h2><p>Stuknięcia i wpisane znaki. Czerwone jest dłuższe niż cel.</p>${w.czasy.map(c=>`<div class="t${!c.ok||c.razem>c.limit?' za':''}"><div><span>${esc(c.nazwa)}</span><b>${c.ok?c.razem+(c.bylo!=null&&c.bylo!==c.razem?', było '+c.bylo:'')+', cel do '+c.limit:'nie udało się'}</b></div><i style="width:${(c.razem/max*100).toFixed(1)}%"></i></div>`).join('')}`:''}
${Object.entries(RODZ).map(([k,[t,o]])=>`<section id="${k}"><h2>${t}</h2><p>${o[0].toUpperCase()+o.slice(1)}.</p>${Object.entries(g[k]||{}).map(([r,l])=>`<h3>${esc(REGULY[r][1])}</h3>${l.map(wpis).join('')}`).join('')||'<p>Nic.</p>'}</section>`).join('')}
${zmiany.length?`<h2>Co się zmieniło na ekranach</h2><p>Od wersji ${esc(w.baza.wersja)}. Coś, co zniknęło niechcący, widać tutaj.</p>${zmiany.map(([t,l])=>`<h3>${t}</h3><p class="z">${l.map(esc).join(' · ')}</p>`).join('')}`:''}
${w.ekranow&&(w.nieznane||[]).length&&w.akcje>500?`<h2>Czego tester nie dotknął</h2><p>Te przyciski są w kodzie (${w.nieznane.length} z ${w.istnieje}), ale żadna z wymyślonych osób do nich nie doszła. Nikt ich tu nie sprawdził.</p><p class="z">${w.nieznane.map(esc).join(' · ')}</p>`:''}
${w.osoby.length?`<h2>Kto klikał na oślep</h2><p>Wymyślone osoby, każda z innymi danymi i telefonem.</p><ul>${w.osoby.map(o=>`<li>${esc(o.opis)} (${o.ekran}, ${o.kroki} stuknięć)</li>`).join('')}</ul>`:''}
${(w.miesiac||[]).length?`<h2>Dzień po dniu</h2><p>Wymyślone osoby jedzą, ważą się i trenują codziennie, a po każdej rzeczy tester zagląda do zapisu.</p><ul>${w.miesiac.map(m=>`<li>${esc(m.opis)}: ${pl(m.dni,'dzień','dni','dni')}, ${pl(m.rzeczy,'wpisana rzecz','wpisane rzeczy','wpisanych rzeczy')}, ${pl(m.treningi,'trening','treningi','treningów')}, ${pl(m.stukniec,'stuknięcie','stuknięcia','stuknięć')}</li>`).join('')}</ul>`:''}
<p>Tester nie widzi tego, co jest tylko na prawdziwym iPhonie: klawiatury, aparatu i wcięcia ekranu. Nie powie też, czy coś jest ładne albo zrozumiałe.</p></main>
<script>{document.addEventListener('click',e=>{const b=document.querySelector('img.big');if(b)b.classList.remove('big');else if(e.target.tagName==='IMG')e.target.classList.add('big')})}</script></body></html>`};
