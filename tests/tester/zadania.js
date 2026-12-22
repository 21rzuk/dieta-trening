// Codzienne rzeczy z zegarkiem: ile ruchów palca i wpisanych znaków kosztuje każda z nich.
// Zadanie to cel (co ma być w zapisie) i drogi do niego; liczy się najtańsza, która działa, a limit to koszt, powyżej którego jest za wolno.
// Krok drogi: 'selektor' = stuknięcie, ['selektor','tekst'] = wpisanie, ['selektor',5] = liczba przesunięta o 5 kroków jednym ruchem; '?selektor' = stuknij, jeśli jest.
// godz: o której ktoś to zwykle robi (bez niej 18:00), bo aplikacja sama podsuwa to, na co jest pora.
// Zmienił się ekran? Dopisz nową drogę obok starej. Gdy nie działa żadna, tester sam szuka i wypisuje znalezioną, gotową do wklejenia (tekst i liczba: co wtedy wpisuje w pola).
module.exports=D=>{const dzis=s=>(s.days||{})[D(0)]||{},jedzenie=s=>dzis(s).items||[],trening=s=>Object.values(s.workouts||{}).filter(w=>w.date===D(0)),serie=w=>(w.ex||[]).flatMap(e=>e.sets||[]),SN='[data-a=tpl][data-m="0"],[data-a=prop][data-m="0"][data-j="0"]',WITAJ=['?#sheet [data-a=obEnd]','?#sheet [data-a=obGo][data-t=dieta]','?#sheet .top [data-a=close]'],START='[data-a=startT],[data-a=start][data-id]',RANO=['?[data-a=wSame]'];return[
  {id:'start-skrot',nazwa:'Nowa osoba omija pytania i jest w aplikacji',osoba:'nowa',limit:2,cel:async(s,p)=>!await p.evaluate(()=>document.querySelector('#shade').classList.contains('on')),drogi:[['#sheet [data-a=obEnd]'],['#sheet [data-a=obGo][data-t=trening]']]},
  {id:'produkt',nazwa:'Nowy produkt z wyszukiwania (skyr, porcja z podpowiedzi)',osoba:'nowa',limit:8,przygotuj:WITAJ,tekst:'skyr',cel:s=>jedzenie(s).some(i=>/skyr/i.test(i.name)&&i.g>0),
    drogi:[['[data-a=add]',['#q','skyr'],'#fl [data-a=quick]'],['[data-a=add]',['#q','skyr'],'#fl [data-a=pick]','[data-a=savePortion]']]},
  {id:'jak-wczoraj',nazwa:'Śniadanie jak wczoraj, po zważeniu się',osoba:'dieta',godz:8,limit:1,przygotuj:RANO,cel:s=>jedzenie(s).filter(i=>i.meal===0).length===3,drogi:[[SN]]},
  {id:'caly-dzien',nazwa:'Cały dzień jedzenia jak wczoraj',osoba:'dieta',limit:1,cel:s=>jedzenie(s).length>=10,drogi:[['[data-a=copyDay]'],['[data-a=prop][data-m="d"]']]},
  {id:'rano',nazwa:'Poranek: waga jak ostatnio i cały dzień jak wczoraj',osoba:'dieta',godz:8,limit:2,cel:s=>dzis(s).weight>0&&jedzenie(s).length>=10,drogi:[['[data-a=wSame]','[data-a=copyDay]'],['[data-a=wSame]','[data-a=prop][data-m="d"]']]},
  {id:'ostatnio',nazwa:'Jeden produkt z ostatnio jedzonych',osoba:'dieta',limit:3,cel:s=>jedzenie(s).length===1,drogi:[['[data-a=add]','#fl [data-a=quick]']]},
  {id:'zdanie',nazwa:'Cztery produkty jednym zdaniem',osoba:'dieta',limit:29,tekst:'jajko, banan, skyr i ryż',cel:s=>jedzenie(s).length>=4,drogi:[['[data-a=add]',['#q','jajko, banan, skyr i ryż'],'[data-a=zdAdd]']]},
  {id:'gramy',nazwa:'Poprawka gramów: skyr 200 g zamiast 150',osoba:'dieta',godz:8,limit:1,przygotuj:[...RANO,SN],liczba:'200',cel:s=>jedzenie(s).some(i=>/skyr/i.test(i.name)&&i.g===200),drogi:[[['pas-n[data-k=g]',5]],[['pas-n[data-k=g]',2]],['[data-a=editItem]',['#g','200'],'[data-a=savePortion]']]},
  {id:'waga-ta-sama',nazwa:'Rano waga taka jak ostatnio',osoba:'dieta',godz:8,limit:1,cel:s=>dzis(s).weight===s.days[D(-1)].weight,drogi:[['[data-a=wSame]']]},
  {id:'waga',nazwa:'Rano waga 81,4 kg',osoba:'dieta',godz:8,limit:1,liczba:'81,4',cel:s=>dzis(s).weight===81.4,drogi:[[['pas-n[data-k=wt]',9]],['#nav [data-t=postep]',['#wt','81,4'],'[data-a=saveW]'],['pas-n[data-k=wt]',['#wt','81,4'],'[data-a=saveW]']]},
  {id:'seria',nazwa:'Start treningu i pierwsza seria według podpowiedzi',osoba:'trening',limit:2,cel:s=>trening(s).some(w=>!w.end&&serie(w)[0].done),drogi:[[START,'[data-a=tick]']]},
  {id:'caly-trening',nazwa:'Cały trening według podpowiedzi (4 ćwiczenia, 12 serii)',osoba:'trening',limit:6,cel:s=>trening(s).some(w=>w.end&&serie(w).filter(x=>x.done).length>=12),drogi:[[START,...Array(4).fill('[data-a=tickAll]:not([aria-pressed=true])'),'[data-a=finish]']]},
  {id:'koniec',nazwa:'Zakończenie i zapis treningu',osoba:'trening',limit:1,przygotuj:[START,'[data-a=tick]'],cel:s=>trening(s).some(w=>w.end&&serie(w)[0].done),drogi:[['[data-a=finish]']]},
  {id:'plan',nazwa:'Nowy plan z dwóch ćwiczeń',osoba:'trening',limit:8,tekst:'przysiad 3x5, martwy ciąg 3x8',cel:s=>Object.values(s.routines||{}).some(r=>!/^(gora|dol)$/.test(r.id)&&(r.ex||[]).length===2&&r.ex.every(e=>+e.sets===3)),
    drogi:[['?[data-a=trPlus]','[data-a=zpNew]',['#zpt','przysiad 3x5, martwy ciąg 3x8'],'[data-a=zpSave]'],['?[data-a=trPlus]','[data-a=zpNew]','#zpl [data-a=editR]','#xl [data-a=klPick]','#xl [data-a=klPick]','[data-a=klKon]','#sheet .btns [data-a=close]']]},
  {id:'basen',nazwa:'Basen jak zwykle, 45 minut',osoba:'wszystko',limit:1,cel:s=>trening(s).some(w=>w.kind==='cardio'&&w.min===45),drogi:[['[data-a=cQuick]']]},
  {id:'zakupy',nazwa:'Pierwsza rzecz z listy zakupów kupiona',osoba:'dieta',limit:2,cel:s=>Object.values(s.lista||{}).some(x=>x.ok),drogi:[['?[data-a=dkSel][data-k=zak]','[data-a=zak]','[data-a=zkOk]']]},
  {id:'kopia',nazwa:'Kopia zapasowa z ustawień',osoba:'dieta',limit:3,cel:s=>!!s.backupAt,drogi:[['[data-a=settings]','[data-a=settings][data-s=dane]','#sheet [data-a=backup]']]},
]};
