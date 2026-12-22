// Zadania z zegarkiem: ile stuknięć i wpisanych znaków kosztuje codzienna rzecz. Limit to cel, powyżej którego jest za wolno.
// Stuknięcie = każde dotknięcie, także pola przed pisaniem; znak = każdy wpisany znak.
module.exports=(D,czytaj)=>[
  {id:'start-skrot',nazwa:'Nowa osoba jest w aplikacji',osoba:'nowa',limit:1,rob:async m=>{await m.tap('#sheet [data-a=obGo][data-t=trening]')},ok:async p=>!(await p.locator('#shade.on').count())},
  {id:'produkt',nazwa:'Nowy produkt z wyszukiwania (skyr, porcja z podpowiedzi)',osoba:'nowa',limit:8,przygotuj:async p=>{await p.locator('#sheet [data-a=obGo][data-t=dieta]').first().click();await p.waitForTimeout(400);await p.locator('#sheet .top [data-a=close]').click();await p.waitForTimeout(400)},
    rob:async m=>{await m.tap('[data-a=add][data-m="0"]');await m.pisz('#q','skyr');await m.tap('#fl [data-a=pick]');await m.tap('[data-a=savePortion]')},ok:async p=>(await czytaj(p)).days[D(0)].items.length===1},
  {id:'jak-wczoraj',nazwa:'Śniadanie jak wczoraj',osoba:'dieta',limit:1,rob:async m=>m.tap('[data-a=prop][data-m="0"][data-j="0"]'),ok:async p=>(await czytaj(p)).days[D(0)].items.length===3},
  {id:'ostatnio',nazwa:'Jeden produkt z ostatnio jedzonych',osoba:'dieta',limit:3,rob:async m=>{await m.tap('[data-a=add][data-m="3"]');await m.tap('#fl [data-a=quick]')},ok:async p=>(await czytaj(p)).days[D(0)].items.length===1},
  {id:'waga',nazwa:'Waga dziś, 81,4 kg',osoba:'dieta',limit:7,rob:async m=>{await m.tap('[data-t=postep]');await m.pisz('#wt','81,4');await m.tap('[data-a=saveW]')},ok:async p=>(await czytaj(p)).days[D(0)].weight===81.4},
  {id:'seria',nazwa:'Start treningu i pierwsza seria według podpowiedzi',osoba:'trening',limit:3,rob:async m=>{await m.tap('[data-a=start][data-id=gora],[data-a=startT][data-id=gora]');await m.tap('[data-a=tick]')},ok:async p=>Object.values((await czytaj(p)).workouts).some(w=>!w.end&&w.ex[0].sets[0].done)},
  {id:'koniec',nazwa:'Zakończenie i zapis treningu',osoba:'trening',limit:1,przygotuj:async p=>{await p.locator('[data-a=start][data-id=gora],[data-a=startT][data-id=gora]').first().click();await p.locator('[data-a=tick]').first().click()},
    rob:async m=>m.tap('[data-a=finish]'),ok:async p=>!Object.values((await czytaj(p)).workouts).some(w=>!w.end)},
  {id:'kopia',nazwa:'Kopia zapasowa z ustawień',osoba:'dieta',limit:3,rob:async m=>{await m.tap('[data-a=settings]');await m.tap('[data-a=settings][data-s=dane]');await m.tap('#sheet [data-a=backup]')},ok:async p=>!!(await czytaj(p)).backupAt},
];
