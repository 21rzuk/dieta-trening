/* Rdzeń: stoper do ćwiczeń na sekundy (plank, zwis). Czas liczy się z zegara (t0), a nie z liczby odświeżeń, więc uśpiony telefon niczego nie gubi. Bez DOM. Test: tests/stoper.js.
   Stoper st: {id treningu, n nazwa, e i s: numer ćwiczenia i serii, t0: kiedy rusza licznik (3 s po stuknięciu), cel w sekundach, z: sygnał już był}. */
export const PRZYG=3,MAX=600; // sekundy na ułożenie się; po 10 minutach to zapomniany stoper, a nie plank
export const faza=(st,t)=>t<st.t0?{odl:Math.ceil((st.t0-t)/1000)}:{sek:Math.floor((t-st.t0)/1000)};
export const wazny=(st,w,t)=>{const e=st&&w&&w.id===st.id&&w.ex[st.e],s=e&&e.name===st.n&&e.sets[st.s];return!!s&&!s.done&&t-st.t0<=MAX*1000&&st.t0-t<=PRZYG*1000}; // trening zmieniony pod ręką, seria już zrobiona albo przestawiony zegar: stoper znika
export const sygnal=(st,t)=>{const{sek}=faza(st,t);return!st.z&&st.cel>0&&sek>=st.cel?sek-st.cel<3?'teraz':'po':''}; // 'po': cel minął, gdy aplikacja była w tle, więc nie dzwoni spóźniona
