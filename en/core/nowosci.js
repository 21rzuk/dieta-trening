/* „Co nowego”: co doszło do aplikacji i gdzie to jest. Po aktualizacji prowadzi do tego przycisk w komunikacie, potem kropka przy zębatce, a cała lista jest w Ustawieniach.
   Przy każdej wersji, w której ktoś zobaczy coś nowego, dopisz tu wiersz (same poprawki błędów go nie potrzebują).
   v: wersja, k: klucz (dokąd prowadzi „Pokaż”, mówi NWG w ui/app.js; bez wpisu w NWG nie ma przycisku), g: grupa na liście,
   t: nazwa, o: co to daje, w: gdzie to jest, b: komunikat, gdy na ekranie nie ma jeszcze czego pokazać. */
export const GRUPY=[['dieta','Diet'],['trening','Workout'],['postep','Calendar'],['ustaw','Settings']];
const WSPOLNE=[
  {v:'1.47.0',k:'rece',g:'trening',t:'Dumbbells: weight per hand',o:'Flyes, lateral raises and other dumbbell moves now say that the number is one dumbbell. Your old entries stay as they were.',w:'Training › an exercise with dumbbells',b:'Shows up on an exercise with dumbbells'},
  {v:'1.47.0',k:'superseria',g:'trening',t:'Supersets, if you want them',o:'Two exercises back to back, for example biceps and triceps, with a rest only after both.',w:'Training › an exercise in your plan, or ⋯ next to an exercise during a workout',b:'It shows up once you finish the current workout'},
  {v:'1.46.0',k:'dokoncz',g:'trening',t:'Finish a saved workout',o:'Missing sets are waiting in “Edit sets”, just tick them. You can also add a set, an exercise or “Too tired” there.',w:'Training › saved workout › Edit sets',b:'Shows up after your first saved workout'},
  {v:'1.46.0',k:'piec',g:'dieta',t:'Timer for a frozen pizza',o:'Add a frozen pizza, fries or fish fingers and a timer button appears next to “Undo”. It rings while Szlif stays on the screen.',w:'Add › Search',q:'frozen pizza'},
  {v:'1.41.0',k:'menu',g:'dieta',t:'Just the calories from a menu',o:'For pizza, burgers and kebabs, pick one of three numbers or type your own. No grams needed.',w:'Add › Search',q:'pizza'},
  {v:'1.41.0',k:'cel',g:'dieta',t:'Calorie goal behind the ring',o:'Tap the ring at the top of Diet and drag the number.',w:'Diet › the ring'},
  {v:'1.41.0',k:'sasiad',g:'trening',t:'The next number in one tap',o:'Tap the number above or below on the wheel to take it.',w:'During a workout › at the bottom'},
  {v:'1.40.0',k:'pulpit',g:'dieta',t:'One thing waits at the bottom of Diet',o:'Your next meal or your weight. The calendar and the weight chart are under the date at the top.',w:'Diet › at the bottom'},
  {v:'1.40.0',k:'proba',g:'trening',t:'A weight to try',o:'A new exercise gets a suggestion based on similar ones you already do. It is saved only when you tick it.',w:'In a workout › new exercise'},
  {v:'1.39.0',k:'karta',g:'dieta',t:'A meal in one tap',o:'An empty meal suggests two sets from your own log. Right after you add one, one tap swaps or removes something in it.',w:'Diet › at the bottom',b:'It will show up next to an empty meal once there is something to suggest'},
  {v:'1.39.0',k:'zwiniety',g:'trening',t:'Workouts without the ticking',o:'Only the exercise you are doing is open. Sets you didn\'t tick off can be added at the end in one tap.',w:'During a workout › Finish'},
  {v:'1.39.0',k:'wlasny',g:'dieta',t:'Your own food from just its name',o:'Calories and macros are suggested from similar foods. You pick the portion in one tap: ½, 1, 1½ or 2.',w:'Add › My own food'},
  {v:'1.39.0',k:'nauka',g:'trening',t:'Rest and weight step by themselves',o:'Szlif takes them from your workouts, so the Workout section is gone from Settings. You can change them next to an exercise.',w:'During a workout › ⋯ next to the exercise'},
  {v:'1.37.0',k:'sedzia',g:'trening',t:'The Ref: your camera counts reps',o:'Trial version, “Show” turns it on. Prop up your phone and do a set. It counts by itself, ignores half reps and logs the result.',w:'During a workout › ⋯ next to the exercise'},
  {v:'1.36.0',k:'kciuk',g:'trening',t:'Workout under your thumb',o:'Days and Start are at the bottom. During a workout so are weight, reps and the check, always in the same spot. Swipe the poster sideways to change the day.',w:'Workout › bar at the bottom',b:'It shows up once you finish the current workout'},
  {v:'1.35.0',k:'sila',g:'postep',t:'Strength now lives in Training',o:'Your results and the 12-week plan are in one place. The calendar and your weight are under the date at the top of Diet.',w:'Training › Progress',b:'This appears after your first workout from a plan'},
  {v:'1.34.0',k:'podaj',g:'trening',t:'Share a plan or a meal with a code',o:'You show a code, the other person points their camera at it and has the whole plan or the same lunch.',w:'Workout › ⋯ next to a plan › Share plan, and a meal: Add › Scan › Barcode'},
  {v:'1.33.0',k:'ruchomy',g:'trening',t:'Change your plan by touch',o:'Tap an exercise to change its sets, reps or weight. Drag it by the dots on the left to reorder it or move it to another day.',w:'Workout › an exercise in your plan',b:'It shows up once you finish the current workout'},
  {v:'1.31.0',k:'palec',g:'dieta',t:'Eat it with your finger',o:'Instead of typing a portion, eat it off the screen: a slice of pizza, half a glass of milk, three eggs.',w:'Add › any food'},
  {v:'1.30.0',k:'trening',g:'trening',t:'A new Training screen',o:'Your next workout with today\'s weights, progress starting from the main lifts, and a plain workout list.',w:'Workout',b:'It shows up once you finish the current workout'},
  {v:'1.28.0',k:'etykieta',g:'dieta',t:'Your own food from a label photo',o:'Take a photo of the nutrition table, and the calories and macros fill themselves in.',w:'Add › Scan › Label'},
  {v:'1.27.0',k:'historia',g:'ustaw',t:'History from Hevy, Strong and FitNotes',o:'Old workouts from a file, so your goals are based on them right away.',w:'Settings › Data'},
  {v:'1.26.0',k:'liczby',g:'postep',t:'Slide big numbers sideways',o:'Grams, weight, macros and minutes without the keyboard. Tap a number to type it instead.',w:'Diet › Weight, and every big number with − and +'},
  {v:'1.26.0',k:'wybor',g:'trening',t:'Exercise list with your last result',o:'When you swap, exercises you have already done for the same muscles come first.',w:'During a workout › ⋯ next to the exercise › Swap for another'},
  {v:'1.25.8',k:'porcje',g:'dieta',t:'Portions that fit the food',o:'A teaspoon of oil, a slice of cheese, a handful of nuts instead of 50–250 g everywhere.',w:'Add › any food'},
  {v:'1.25.5',k:'przerwa',g:'trening',t:'Fixing a weight keeps the rest timer going',o:'Change the kilograms in a finished set and tap the check mark. The countdown keeps going.',w:'During a workout › a finished set'},
  {v:'1.25.2',k:'mail',g:'dieta',t:'Delete or double with one swipe',o:'Swipe a food in the day\'s list: left deletes it, right doubles it.',w:'Diet › the day\'s list',b:'Add something to the day, then swipe it left or right'},
  {v:'1.25.2',k:'jezyk',g:'ustaw',t:'Szlif in English and in Polish',o:'The same app and the same entries.',w:'Settings › About'},
  {v:'1.25.1',k:'uwagi',g:'ustaw',t:'Send feedback',o:'Something broken or annoying? Tell us straight from the app.',w:'Settings › Send feedback'},
  {v:'1.25.0',k:'plyty',g:'trening',t:'An album after every workout',o:'A cover and a track made from your sets.',w:'Training › History › All workouts › Covers',b:'Your first album will show up after a workout'},
  {v:'1.23.2',k:'komplet',g:'trening',t:'The whole exercise at once',o:'“Log 4” logs all sets of the exercise. “Undo” brings back how it was.',w:'During a workout › at the bottom, above the kilograms'},
];
const nr=v=>String(v).split('.').reduce((a,x)=>a*1000+(+x||0),0);
export const NOWE=[...WSPOLNE].sort((a,b)=>nr(b.v)-nr(a.v)); // od najnowszych
export const nowsze=od=>NOWE.filter(x=>nr(x.v)>nr(od));
