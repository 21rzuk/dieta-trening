/* rysuj: widok to jeden napis HTML z całą zakładką, a na stronie wymieniają się tylko elementy, które się od niego różnią. Porównanie idzie z żywą stroną, więc ślady po innym kodzie też wracają do stanu z widoku.
   Element z innym atrybutem, własny (pas-n, prz-n) albo z data-cal wymienia się w całości, razem z wejściem na ekran. Liczby: docs/szybkosc.md, test: tests/rysuj.js */
const T=document.createElement('template');let Z=[]; // Z: gdzie coś się zmieniło
const skorupa=(a,b)=>{if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName)return false;if(a.nodeType!==1)return true;if(a.nodeName.includes('-')||a.hasAttribute('data-cal')||a.attributes.length!==b.attributes.length)return false;
  for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)return false;return true};
function zmien(a,b){if(a.nodeType!==1){a.nodeValue=b.nodeValue;Z.push(a.parentNode)}else dzieci(a,[...b.childNodes])}
function dzieci(a,B){
  const A=[...a.childNodes];let i=0,n=A.length,m=B.length;while(i<n&&i<m&&A[i].isEqualNode(B[i]))i++;while(n>i&&m>i&&A[n-1].isEqualNode(B[m-1])){n--;m--}
  if(i===n&&i===m)return;const po=A[n]||null;
  for(let j=i;j<m;j++){const b=B[j];let k=i;while(k<n&&!A[k].isEqualNode(b))k++; // stoi dalej: to, co przed nim, zniknęło
    if(k<n){while(i<k){A[i++].remove();Z.push(a)}i++;continue}
    if(i<n&&skorupa(A[i],b)&&(n-i>=m-j||!B.slice(j+1,m).some(x=>x.isEqualNode(A[i])))){zmien(A[i++],b);continue}
    if(i<n&&n-i>=m-j)A[i++].replaceWith(b);else a.insertBefore(b,A[i]&&i<n?A[i]:po);Z.push(a)}
  while(i<n){A[i++].remove();Z.push(a)}}
export const ruszone=e=>!e||Z.some(x=>e.contains(x)); // czy ostatnie rysowanie zmieniło coś w e
export function rysuj(v,html){
  const f=document.activeElement;if(f&&f.matches('input,textarea,select')&&v.contains(f))f.blur(); // nowy ekran zawsze chował klawiaturę
  Z=[];T.innerHTML=html;dzieci(v,[...T.content.childNodes]);T.textContent='';
  for(const e of v.querySelectorAll('input:not([type=checkbox]),textarea'))if(e.value!==e.defaultValue)e.value=e.defaultValue} // przełącznik z drgnięciem ma value „on” bez atrybutu: wpisany atrybut kazałby wymieniać cały wiersz przy każdym rysowaniu
