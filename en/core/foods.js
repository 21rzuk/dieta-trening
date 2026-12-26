/* Rdzeń: jedzenie. Baza wbudowana (BASE), grupy do podmiany składnika, sztuki, przygotowanie (PREP), ostatnio jedzone, ulubione,
   Open Food Facts (przeliczenie produktu) i dopasowanie promocji. Bez DOM. */
import {dshort,num,nz,pd,r,r1,same,shift,today} from './util.js?v=1.46.0';
import {plFood} from './jezyk.js?v=1.46.0';
import {S} from './state.js?v=1.46.0';
import {PODST,JEDN} from './podstawowe.js?v=1.46.0';
import {DANIA} from './dania.js?v=1.46.0';
/* ---------- baza produktów: nazwa|kcal|B|T|W na 100 g|typowa porcja g ---------- */
export const BASE=`Chicken breast, uncooked|110|23|1.5|0|150
Chicken breast, baked|165|31|3.6|0|150
Chicken thigh, skinless|150|20|8|0|150
Turkey breast fillet|105|24|1|0|150
Ground beef 10%|176|20|10|0|150
Ground beef 20%|254|17|20|0|150
Beef steak|200|26|10|0|200
Pork loin|150|22|7|0|150
Pork neck|270|16|23|0|150
Bacon|420|13|40|0.5|30
Chicken ham|100|19|2|1.5|30
Kabanos (thin dry sausage)|520|26|45|1|40
Ham frankfurters|260|13|22|2|50
Salmon|208|20|13.5|0|150
Cod|82|18|0.7|0|150
Tuna in brine|110|25|1|0|120
Smoked mackerel|300|20|24|0|100
Shrimp|85|18|1|0.5|100
Egg|143|12.5|9.7|0.7|56
Egg white|48|11|0.2|0.7|33
Milk 2%|51|3.4|2|4.9|250
Milk 3.2%|61|3.2|3.2|4.8|250
Oat milk|46|1|1.5|6.7|250
Plain yogurt|61|4.3|2|6.2|150
Greek yogurt|115|4|9|4.5|150
Plain skyr|64|12|0|4|150
Cottage cheese|97|11|5|2|200
Curd cheese (quark), low-fat|90|18|0.5|3.5|125
Curd cheese (quark), half-fat|130|18|4.5|3.7|125
Gouda cheese|356|25|27|2|30
Mozzarella|250|18|19|1|60
Feta cheese|264|14|21|4|50
Parmesan|392|33|28|0|10
Butter|735|0.7|82|0.7|10
Olive oil|884|0|100|0|10
Canola oil|884|0|100|0|10
Sour cream 18%|184|2.5|18|3.6|30
White rice, dry|350|7|0.7|78|80
White rice, cooked|130|2.7|0.3|28|200
Basmati rice, dry|350|8.5|0.8|77|80
Buckwheat groats, dry|343|13|3.4|62|80
Millet, dry|378|11|4.2|69|80
Bulgur wheat, dry|342|12|1.3|63|80
Pasta, dry|355|12.5|1.5|71|100
Pasta, cooked|150|5.5|0.9|30|250
Whole wheat pasta, dry|345|14|2.5|62|100
Potatoes|77|2|0.1|17|250
Sweet potatoes|86|1.6|0.1|20|200
Oven fries|250|3.5|11|33|150
Rolled oats|370|13|7|60|60
Muesli|380|10|8|64|50
Corn flakes|375|7|1|84|40
White bread|260|8.5|1.5|52|35
Rye bread|230|6|1.5|46|40
Whole grain bread|245|9|3|42|40
Kaiser roll|290|9|3|57|60
Flour tortilla|310|8|7|52|62
Rice cakes|385|8|3|81|9
Bagel|270|10|1.5|53|85
Banana|89|1.1|0.3|23|120
Apple|52|0.3|0.2|14|180
Pear|57|0.4|0.1|15|170
Orange|47|0.9|0.1|12|200
Tangerine|53|0.8|0.3|13|70
Grapes|69|0.7|0.2|18|150
Strawberries|32|0.7|0.3|7.7|150
Blueberries|57|0.7|0.3|14|100
Raspberries|52|1.2|0.7|12|100
Watermelon|30|0.6|0.2|7.6|300
Kiwi|61|1.1|0.5|15|75
Avocado|160|2|15|9|100
Dried dates|282|2.5|0.4|75|30
Raisins|299|3|0.5|79|30
Tomato|18|0.9|0.2|3.9|150
Cucumber|15|0.7|0.1|3.6|150
Red bell pepper|31|1|0.3|6|150
Broccoli|34|2.8|0.4|7|200
Cauliflower|25|1.9|0.3|5|200
Carrot|41|0.9|0.2|10|80
Spinach|23|2.9|0.4|3.6|100
Lettuce|15|1.4|0.2|2.9|50
Onion|40|1.1|0.1|9|60
Zucchini|17|1.2|0.3|3.1|200
Mushrooms|22|3.1|0.3|3.3|150
Green beans|31|1.8|0.2|7|200
Canned corn|86|3|1.2|16|80
Green peas|81|5.4|0.4|14|80
Canned chickpeas|130|7|2.5|18|120
Canned kidney beans|110|7.5|0.5|17|120
Red lentils, dry|350|25|1.5|55|70
Plain tofu|125|13|7.5|1.5|100
Hummus|250|7|18|12|50
Peanut butter|600|25|50|12|20
Walnuts|654|15|65|14|30
Almonds|579|21|50|22|30
Cashews|553|18|44|30|30
Peanuts|567|26|49|16|30
Chia seeds|486|17|31|42|15
Whey protein (WPC)|390|78|6|7|30
Protein bar|370|33|12|30|60
Dark chocolate 70%|580|8|42|35|20
Milk chocolate|535|7|30|59|20
Honey|320|0.3|0|80|15
Jam|250|0.4|0.1|60|20
Sugar|400|0|0|100|5
Ketchup|100|1.2|0.2|23|20
Mayonnaise|680|1|75|2|15
Mustard|100|5|5|6|10
Soy sauce|60|8|0|6|15
Pizza Margherita|250|11|9|31|300
Kebab wrap|215|11|10|20|400
Potato and cheese pierogi|190|6|5|30|300
Breaded pork cutlet|300|20|18|13|150
Hunter's stew (bigos)|110|6|7|5|400
Chicken noodle soup|45|3|1.5|5|400
Tomato soup|45|1.2|1.5|6.5|400
Maki sushi|150|5|2|28|200
Beef burger|260|13|13|22|220
Orange juice|45|0.7|0.2|10|250
Cola|42|0|0|10.6|330
Lager beer|43|0.5|0|3.6|500
Dry wine|70|0.1|0|0.6|150
Ground pork|263|17|21|0|150
Roast pork loin|200|28|9.5|0|150
Beef tenderloin|146|21|6.5|0|150
Chicken thigh with skin|215|17|16|0|150
Chicken wings|203|18|14|0|150
Chicken liver|119|17|5|0.7|100
Pollock|72|16|0.8|0|150
Tilapia|96|20|1.7|0|150
Trout|141|20|6.2|0|150
Carp|127|18|5.6|0|150
Fried carp|210|18|13|5|150
Herring in oil|270|14|23|1|60
Tuna in oil|198|29|8|0|80
Crab sticks|95|7|1.5|14|50
Ham (cold cut)|120|19|4.5|1|30
Cured pork loin (cold cut)|110|20|3|1|30
Pork sausage|290|14|25|1.5|100
Pâté|280|11|24|4|30
Kefir|51|3.4|2|4.7|250
Buttermilk|38|3.3|0.5|4.7|250
Milk 0.5%|37|3.4|0.5|4.9|250
Sour cream 12%|133|2.7|12|3.9|30
Camembert cheese|300|20|24|0.5|30
Mozzarella, light|165|20|9|1.5|60
Cottage cheese, light|72|11|2.5|2|200
Whey protein isolate (WPI)|370|88|1|2|30
Casein|360|80|1.5|5|30
Pearl barley, dry|330|9|1.6|68|60
Couscous grains, dry|376|12.8|0.6|77|60
Buckwheat groats, cooked|92|3.4|0.6|20|150
Millet, cooked|119|3.5|1|23.7|150
Quinoa, dry|368|14|6|64|60
Brown rice, dry|365|7.5|2.7|76|60
Graham roll|250|9|2.5|47|60
Toast bread|265|8|3.5|49|25
Crispbread|350|10|2|67|10
Wheat flour|340|10|1.2|72|30
Granola|450|10|17|62|50
Pickled cucumber (brined)|12|0.7|0.1|2.2|60
Sauerkraut|19|1.1|0.2|3.4|100
White cabbage|25|1.3|0.1|5.8|100
Beet|43|1.6|0.2|9.6|100
Radish|16|0.7|0.1|3.4|50
Garlic|149|6.4|0.5|33|5
Green bell pepper|20|0.9|0.2|4.6|150
Celery root|42|1.5|0.3|9.2|100
Leek|61|1.5|0.3|14|100
Brussels sprouts|43|3.4|0.3|9|100
Asparagus|20|2.2|0.1|3.9|100
Arugula|25|2.6|0.7|3.7|30
Frozen vegetable mix|45|2.5|0.4|7|200
Canned white beans|100|7|0.5|15|120
Canned tomatoes|22|1.1|0.2|3.7|200
Olives|145|1|15|4|30
Pineapple|50|0.5|0.1|13|150
Mango|60|0.8|0.4|15|150
Plums|46|0.7|0.3|11.4|100
Peach|39|0.9|0.3|9.5|150
Grapefruit|42|0.8|0.1|10.7|250
Lemon|29|1.1|0.3|9.3|60
Sour cherries|50|1|0.3|12|100
Pomegranate|83|1.7|1.2|18.7|150
Dried apricots|241|3.4|0.5|63|30
Prunes|240|2.2|0.4|64|30
Dried cranberries|325|0.1|1.4|82|20
Pumpkin seeds|559|30|49|11|20
Sunflower seeds|584|21|51|20|20
Flaxseed|534|18|42|29|10
Hazelnuts|628|15|61|17|30
Pistachios|560|20|45|28|30
Shredded coconut|660|7|65|24|10
Cabbage rolls in tomato sauce|120|6|6|10|300
Potato pancakes|220|4|12|25|250
Crepes with sweet cheese|190|8|6|26|200
Meat pierogi|210|10|7|27|300
Beet soup (borscht)|20|0.5|0.2|4|250
Sour rye soup with sausage and egg|75|3.5|4.5|5|400
Beef goulash|140|14|7|5|300
Spaghetti bolognese|150|7|5|19|350
Chicken with rice and vegetables|130|10|3|16|400
Vegetable salad with mayo|160|2.5|12|10|150
Fish in vegetable sauce (Greek style)|120|9|6|8|200
Scrambled eggs in butter|190|12|15|1|150
Oatmeal with milk|100|4|3|14|300
Deep-fried french fries|312|3.4|15|41|150
Chicken nuggets|296|15|18|16|110
Ice cream|207|3.5|11|24|100
Butter cookies|480|6|20|68|20
Potato chips|536|6.5|34|50|30
Gummy candy|340|6|0|79|25
Pretzel sticks|380|10|4|74|30
Soup puffs (choux)|530|15|32|43|10
Chocolate bar|488|8|24|59|50
Cheesecake|300|8|17|28|120
Poppy seed cake|380|7|15|52|80
Gingerbread cookies|400|5|8|72|30
Energy drink|45|0|0|11|250
Isotonic drink|25|0|0|6|500
Cola zero|0.3|0|0|0|330
Apple juice|46|0.1|0.1|11|250
Vodka|231|0|0|0|50
Black coffee|2|0.1|0|0|250
Coffee with milk|25|1.5|1|2.5|250
Multigrain roll|275|10|5.5|45|75
Seeded roll|300|11|9|42|80
Milk roll|310|8.5|7|53|50
Poznan-style wheat roll|265|8.5|1.5|54|80
Ciabatta|256|7.6|3.5|47|80
Garlic baguette|318|7.5|12|45|60
Gluten-free bread|230|4|4.5|42|35
Pita bread, plain|250|8.4|1|51|60
Sweet yeast bun|325|6.8|9.5|53|90
Poppy seed bun|330|7.5|11|50|100
Filled donut|370|6.5|16|50|70
Filled croissant|410|6.2|21|49|70
Cocoa-filled croissant roll|410|6.2|21|49|60
Pizza dough|265|7|5|48|100
Puff pastry dough|375|5.2|24|34|60
Pudding mix, dry|365|1|0.5|89|40
Kissel mix, dry|365|0|0|91|30
Gelatin dessert mix, dry|375|10|0|83|20
Kissel, prepared|57|0|0|14|200
Vanillin sugar|398|0|0|99|8
Erythritol|0|0|0|0|5
Xylitol|240|0|0|100|5
Fresh yeast|100|11|1.5|10|10
Dry yeast|325|40|7|24|7
Herbes de Provence|270|9|6|45|2
Jasmine rice, dry|349|7|0.7|78|50
Converted rice, dry|349|7.5|0.8|77|50
Fusilli pasta, dry|354|12|1.5|72|100
Gnocchi|157|4.2|0.5|34|250
Polish yeast pancakes (racuchy)|230|5.6|7.2|36|150
Salami pizza|238|10|8.5|30|300
Four cheese pizza|255|12|10|29|300
Hawaiian pizza|205|9|6|29|300
Zapiekanka (open-faced baguette)|220|9|7|30|200
Hot dog with sausage|260|9.5|13|26|150
Chicken sandwich (packaged)|240|11.5|10|26|150
Chicken wrap|215|10.3|9|23|200
Chicken salad with vegetables|145|6.5|9.5|8|300
Sushi set|150|5|3.5|24.5|250
Fish sticks|190|12|9|15|100
Silesian sausage|242|15|19.5|1.5|120
Podwawelska sausage|240|15|19|1.7|60
Krakowska sausage|185|26|8.5|1|30
Zywiecka sausage|215|23|13|1|30
White sausage|248|14.5|20.5|1|100
Poultry kabanos|435|26|35|4|30
Poultry hot dog sausages|205|14.5|15.5|1.8|100
Frankfurters|250|16.8|20|0.8|50
Black pudding (kaszanka)|190|9.3|11.5|12|150
Head cheese|200|15.5|15|1.5|40
Mortadella|240|13.5|19.5|2.2|30
Metka (raw spreadable sausage)|290|13.5|26|0.8|30
Luncheon meat|200|12|16|2.5|40
Ham|115|19|4|1|30
Canned-style ham|99|18.5|2|1.5|30
Prosciutto|230|27.5|13|0.5|20
Chicken breast cold cut|110|21.5|2|1.5|30
Turkey breast cold cut|105|20.5|2|1.5|30
Ground poultry|130|19.5|5.7|0.3|100
Smoked trout|190|20.5|12|0|75
Smoked sprats in oil|325|16.5|29|0|60
Vanilla fromage frais|121|7.2|4.5|13|150
Plain fromage frais|112|7.6|7.3|3.7|150
Cheese spread|250|7|23|4|25
Processed cheese spread|225|12|17|6|25
Mascarpone|394|4|40|4.5|30
Quark, full fat|150|16|8.5|3.5|100
Cheddar|390|25|32|0.5|25
Edam cheese|338|26|26|0|25
Krolewski cheese|350|26|27|0.5|25
Aged cheese|355|26|28|0|25
Salad cheese|205|12.5|16|2.5|50
Halloumi|317|21|25|2|50
Vanilla skyr|79|9|0.4|10|150
Fruit skyr|78|8.8|0.3|10|150
Drinkable skyr|66|7.5|0.4|8|330
Fruit drinking yogurt|68|3|1.6|10.3|250
Protein pudding|80|10|1.6|6.5|200
Lactose-free milk 2%|49|3.3|2|4.7|250
Heavy cream 30%|292|2.2|30|3.3|20
Garlic sauce|350|1|34|9|20
Sweet chili sauce|185|0.5|0.3|45|20
Tomato pasta sauce|52|1.6|1|8.4|125
Green pesto|400|4.6|39|7|30
Red pesto|390|4.6|37|10|30
Tomato concentrate|99|4.7|0.4|18.5|20
Tomato passata|30|1.5|0.2|5.5|100
Guacamole|150|1.9|14.5|3|30
Tzatziki|115|4.5|8.5|5|50
Beets with horseradish|55|1.6|0.1|11.6|50
Pickled gherkins|30|0.8|0.1|6.2|50
Pickled peppers|35|0.8|0.4|6.9|50
Salad mix|17|1.5|0.2|1.6|60
Cold beet soup|45|2|1.7|5|250
Fruit puree pouch|57|0.6|0.2|13|100
Hazelnut chocolate|563|8|37|49|20
Chocolate-covered marshmallow (ptasie mleczko)|443|3.2|22|58|30
Jaffa cakes|370|4.4|7.5|70|30
Chocolate-covered gingerbread|367|5.9|7.6|68|30
Chocolate-covered wafer|529|5.5|30.6|58|35
Sesame snaps|508|11|29|51|27
Coated peanuts|516|15|31|44|30
Fudge candies|400|3|8|79|15
Ice cream cone, filled|290|4|14.5|36|75
Ice cream bar|300|3.6|19|29|75
Smoked tofu|138|14|8|2|100
Soft drink|35|0|0|8.7|330
Sugar-free soft drink|1|0|0|0|330
Sugar-free sports drink|3|0|0|0.5|500
Protein drink|62|10|0.5|4.5|330
Iced latte|65|3|2|8.8|250
Iced tea (sweetened)|19|0|0|4.6|330
Prosecco|75|0.1|0|2|125
Cognac|235|0|0|0.1|40
Tequila|231|0|0|0|40
Herbal liqueur|250|0|0|13|40
Coconut liqueur|200|0|0|22|40
Cider|45|0|0|4|400
Still water|0|0|0|0|250
Sparkling water|0|0|0|0|250
Mineral water|0|0|0|0|250
Italian herbs|270|10|6|44|2
Hot paprika, ground|290|13|13|30|2
Cumin (ground)|375|17.8|22.3|33.7|2
Herbal pepper|300|12|8|45|1
Dried ginger, ground|335|9|4.2|67|2
St. Martin's croissant|400|6.5|18|53|150
Chicken soup bones|190|16|14|0|150
Chicken feet|215|19.4|14.6|0.2|100
Turkey shank|140|19.5|6.5|0|200
Whole duck|300|13|27.5|0|150
Chicken medallions|112|22|2.5|0.3|150
Turkey tenderloins|108|24|1.2|0|150
Ground meat mix (pork and beef)|260|15|22|0.5|100
Smoked halibut|190|18|13|0|75
Salmon roe|215|25|11.5|2.5|15
Guanciale|655|8|69|0|20
Ham and cheese toastie|250|13|11|25|120
Pumpkin seed roll|290|11|8|43|80
Corn roll|280|9|5|49|70
Potato roll|275|8.5|5|49|70
Hot dog buns|280|8.5|4.5|51|60
Half baguette|265|8.5|1.8|53|110
Onion flatbread (cebularz)|265|8|6.5|43|120
Chocolate croissant|420|7|23|46|80
Ham and cheese croissant|310|10|18|27|100
Mushroom pastry|260|6.5|12|31|100
Spinach burek|240|7|12|26|150
Mini pizza with chicken|235|11|8|30|130
Apple turnover|280|4|12|39|95
Cream puffs|300|5|19|27|50
Eclair with cream|280|5.5|15|31|70
Apple pastry|290|4|12|42|80
Date balls|390|6|14|58|15
Chocolate rings|520|6|29|58|20
Sour gummies|345|3|0.2|82|25
Chocolate-covered candies|500|5|26|61|12
Melon milk drink|60|2.8|1.2|9.5|250
Orangeade|28|0|0|7|330
Herbal cola|33|0|0|8|330
Flavored beer|45|0.2|0|7|500
Flavored vodka|200|0|0|12|40
Soft-serve ice cream twist|200|3.5|10|24|80
Wafer ice cream sandwich|250|4|10|36|60
Zakopane-style cheese|350|25|27.5|0|25
Bavarian cheese|370|24|30|0.5|25
Grilling cheese|320|21|26|1|80
Creamy hard cheese|362|23|30|0|25
Triple cream cheese|400|12|39|1|30
Goat cheese spread|230|13|19|2|25
Cream 30%|292|2.2|30|3.3|20
Milk 1.5%|44|3.3|1.5|4.8|250
Potato starch powder|343|0.5|0.1|85|10
Rice vinegar|30|0.2|0|5|10
Mirin|230|0.2|0|44|15
Soup vegetable mix|40|1.4|0.3|7.5|100
Green zucchini|17|1.2|0.3|3.1|150
Flavored grain coffee mix|380|3|3|85|10
Vegetable pasta, dry|350|13|1.5|70|100
Pinsa|250|7.5|4|46|150
Vegetable salad with egg|110|5|7.5|5|250
Kebab roll|230|10|11|22|300
Pepper|255|10.4|3.3|39|1
Sunflower seed bread|275|9.5|8|41|40
Fitness roll|275|10|5|46|70
Buckwheat roll|260|9|3|49|80
Fresh potted herbs|40|3|0.7|5|5
Nori sheets|300|38|3|30|3
Crisp lettuce|14|1.2|0.2|1.4|60
Poultry giblets|130|18|6|0.5|150
Half-and-half cream 12%|133|2.8|12|4|20
Pomelo|38|0.8|0|9.6|200
Kumquat|71|1.9|0.9|15.9|60
Physalis (cape gooseberry)|53|1.9|0.7|11.2|50
Garden cress|32|2.6|0.7|5.5|10
Salsify|82|3.3|0.2|18.6|150
Pattypan squash|18|1.2|0.2|3.8|150
Hokkaido squash|40|2|0.5|8.7|200
Marrow squash|17|1.2|0.3|3.1|200
Raspberry tomato|18|0.9|0.2|3.9|200
Cherry tomatoes on the vine|18|0.9|0.2|3.9|100
Red onion|40|1.1|0.1|9.3|60
Garden cucumber|15|0.7|0.1|3.6|80
Half-sour pickle|12|0.7|0.1|2.2|80
Damson plums|46|0.7|0.3|11.4|100
Spring cabbage|25|1.3|0.1|5.8|150
Soy cutlet, dry|321|49|1.4|20|25`.split('\n').map(l=>{const a=l.split('|');return{name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]}});
/* porcje domowe: [[etykieta, gramy], ...], np. [['szt.',118],['łyżka',15],['szklanka',250]]. Szukane po nazwie (nz), więc działają
   też przy ostatnio jedzonych i ulubionych. Polskie dania domowe z przepisów (core/dania.js) i podstawowe produkty z tabel USDA (core/podstawowe.js) dochodzą na koniec listy BASE. */
const units=s=>s?s.split(';').map(x=>{const i=x.lastIndexOf(':');return[x.slice(0,i),+x.slice(i+1)]}):[];
export const UNITS=new Map;
for(const l of JEDN.split('\n')){const i=l.indexOf('|');UNITS.set(nz(l.slice(0,i)),units(l.slice(i+1)))}
{const have=new Set(BASE.map(f=>nz(f.name)));
  for(const l of DANIA.split('\n')){const a=l.split('|'),k=nz(a[0]);if(have.has(k))continue;have.add(k);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]})}
  for(const l of PODST.split('\n')){const a=l.split('|'),k=nz(a[0]);if(have.has(k))continue;have.add(k);const u=units(a[6]);if(u.length)UNITS.set(k,u);BASE.push({name:a[0],kcal:+a[1],p:+a[2],f:+a[3],c:+a[4],g:+a[5]})}}
export const unitsOf=name=>UNITS.get(nz(name))||[];
/* te same produkty w posiłku: jeden wiersz ze sztukami; 2–4 sztuki jak stos kart, od 5 jeszcze liczba.
   W danych zostają osobne pozycje, więc sumy, kopie i „Jak wczoraj” działają jak dotąd. */
export const gkey=i=>i.meal+'|'+nz(i.name)+'|'+r(i.g)+'|'+r(i.kcal);
export const grpd=it=>{const m=new Map;for(const i of it){const k=gkey(i);m.has(k)?m.get(k).push(i):m.set(k,[i])}return[...m.values()]};
export const names=it=>{const m=new Map;for(const x of it){const s=short(x.name);m.set(s,(m.get(s)||0)+1)}return[...m].map(([s,n])=>(n>1?n+'× ':'')+s).join(' · ')};
/* Jedzenie z piekarni i sieci (tools/miejsca.txt) ma na końcu nazwy firmę w nawiasie. Nie kupuje się go w markecie,
   więc nie łączy się z gazetkami (bagietka z szynką to nie szynka w promocji), z listą zakupów ani z paragonem. */
export const SIECI=['Lubaszka',"McDonald's",'KFC','Stop Cafe Orlen','Green Caffè Nero','Piekarnia Putka','Gorąco Polecam','Caffe MOYA','MAX Premium Burgers','Berlin Döner Kebap','Biedronka wypieki','Good Lood','Thai Wok','Cukiernia Sowa','Taco Bell','Żabka Cafe'];
export const zSieci=name=>SIECI.some(s=>String(name).endsWith('('+s+')'));
/* Promocja na owoc nie dotyczy smaku: „banan” pasuje do banana i owsianki z bananem, ale nie do skyru bananowego, soku ani kisielu.
   Dlatego słowo zaczyna się od klucza i ma po nim najwyżej dwie litery (edam to nie edamame). Mięso i ryby zostają szeroko (schabowy, z łososiem). */
const MIES=/kurcz|indy|schab|szynk|karkow|losos|poledwic|sopock|wieprz|wolow|piers|filet|kielbas|ziemniacz/,PK=new Map,
  OWOC=/^(banan|jabl|mandaryn|pomaran|winogron|borowk|jagod|truskaw|malin|wisn|gruszk|sliwk|cytryn|brzoskw|ananas|mango|kiwi|arbuz|nektaryn)/,
  SMAK=/\b(skyr|jogurt|sere?k|kefir|maslank|napoj|nektar\b|sok|wod[ay] |herbat|kisiel|budyn|galaretk|deser|mus\b|lody|sorbet|dzem|konfitur|marmolad|powidl|baton|cukierk|zelk|czekolad|chips|guma|odzywk|izolat|bialko|shake)/;
const pkey=(k,n)=>{if(MIES.test(k))return n.includes(k);let q=PK.get(k);if(!q)PK.set(k,q=new RegExp('(^|[^a-z0-9])'+k+'[a-z]{0,2}(?![a-z])'));return q.test(n)&&!(OWOC.test(k)&&SMAK.test(n))};
export const pmatch=(x,name)=>{if(zSieci(name))return false;const n=nz(name).replace(/\([^)]*\)/g,' ');return(x.k||[]).some(k=>pkey(k,n))&&!(x.x||[]).some(k=>n.includes(k))};
export const ppro=x=>x.m&&x.g&&x.m[1]>=8?x.pr*1e4/(x.g*x.m[1]):0; // zł za 100 g białka
export const mineP=L=>L.filter(x=>x.fav||x.hits).sort((a,b)=>b.fav-a.fav||b.hits-a.hits); // Dla Ciebie: najpierw ulubione, potem to, co jesz najczęściej
export const when=x=>{const t=today();return x.from>t?(x.from===x.to?'only '+dshort(x.from):'from '+dshort(x.from)+' to '+dshort(x.to)):(x.to===t?'today only':'to '+dshort(x.to))};
export const offTxt=x=>typeof x.off==='number'?'−'+x.off+'%':x.off?String(x.off):'';

/* ---------- duża baza produktów ----------
   produkty.txt to wyciąg z Open Food Facts (licencja ODbL): produkty sprzedawane w Polsce i z polskim kodem kreskowym (590), z pełnymi wartościami.
   Ładuje się przy pierwszym otwarciu wyszukiwarki, potem działa bez internetu. Format linii: kod|nazwa|kcal|B|T|W|porcja|słowa do szukania|firma (1: porcja to cała sztuka, 0: bez wagi).
   Na początku pliku produkty z piekarni i sieci (tools/miejsca.txt), bez kodu. */
export const DBV='en-2026-12-21'; // zmień po podmianie pliku produkty.txt, żeby telefony pobrały nową wersję
/* ulubione: S.favs[id] = {name, kcal, p, f, c na 100 g, g porcja, code?, off?}. Id z nazwy, więc jeden produkt to zawsze jeden wpis.
   Odznaczenie zostawia wpis z off:1 i nowszym u, żeby wczytanie starszej kopii nie przywróciło gwiazdki. */
export const favId=name=>'f:'+nz(name).replace(/\s+/g,' ').trim();
export const favOn=()=>Object.values(S.favs).filter(x=>x&&x.name&&!x.off);
export const isFav=name=>{const x=S.favs[favId(name)];return!!(x&&!x.off)};
export function favList(rc){ // kolejność jak w ostatnio jedzonych (najczęstsze w tym posiłku na górze), porcja z ostatniego razu albo ta zapisana przy gwiazdce
  const ix=n=>{const i=rc.findIndex(y=>same(y.name,n));return i<0?1e9:i};
  return favOn().map(x=>{const y=rc.find(y=>same(y.name,x.name));return{...x,src:'favorites',fav:1,...(y?{g:y.g,rc:1}:{})}}).sort((a,b)=>ix(a.name)-ix(b.name)||a.name.localeCompare(b.name,'en'))}
/* ---------- posiłek jak ostatnio i podmiana składnika ----------
   Szablon posiłku: najnowszy wcześniejszy dzień, w którym ten posiłek coś miał, oraz najczęstszy inny skład z 14 dni (min. 2 razy).
   Podmiana: produkty z tej samej grupy (GRP, wzorce na nz(nazwa); wygrywa grupa, której słowo stoi w nazwie najwcześniej,
   przy remisie ta wyżej na liście), z tą samą gramaturą. Najpierw to, co jedzone w tym posiłku, potem ulubione i wbudowana baza.
   „do czegoś” w nazwie się pomija (sos do pizzy to sos). MIX: gotowe danie, nawet gdy nazwa zaczyna się od mięsa (kurczak z ryżem).
   Przyprawy i kostki rosołowe są bez grupy. Suszone owoce idą do suszonych, nie do świeżych.
   Stan produktu (stt): suchy (kasze, makaron) łączy się tylko z suchym, ugotowany z ugotowanym, wędzony, z puszki albo kiszony
   tylko z takim samym, surowy z nieopisanym. */
export const GRP=[
  ['pasty',/maslo orzech|krem.*orzech|pasta orzech|nutell/],
  ['dania',/pizza|pinsa|kebab|pierog|kotlet|klops|pulpet|bigos|(^| )zupa|^krem ze? |rosol|barszcz|zurek|sushi|burger|golabk|placki|nalesnik|gulasz|spaghetti|lazani|zapiekank|risotto|curry|salatka|krokiet|racuch/],
  ['napoje',/^(sok|woda|wino|kawa|piwo)( |$)|(^|[^a-z])cola([^a-z]|$)|^napoj(?! (owsian|sojow|migdal|ryzow|kokos))|lemoniad|^herbat(?!ni)|energetyk|izoton|wodka/],
  ['orzechy',/orzech|orzeszk|migdal|nerkow|pistacj|makadami|pekan/],
  ['pestki',/pestk|slonecznik|siemie|(^| )chia|sezam|nasiona/],
  ['suszone',/suszon|rodzynk|daktyl|zurawin/],
  ['owoce',/banan|jablk|grusz|pomarancz|mandaryn|winogron|truskaw|borowk|malin|arbuz|kiwi|ananas|mango|sliwk|brzoskwin|grejpfrut|cytryn|wisni|czeresn|nektaryn|morel|granat|jagod|porzeczk|melon|awokado/],
  ['mleko',/^mleko|napoj (owsian|sojow|migdal|ryzow|kokos)/],
  ['jogurty',/jogurt|skyr|kefir|maslank/],
  ['smietana',/^smietan|creme fraiche/],
  ['twarogi',/twarog|serek|cottage|ricotta|mascarpone/],
  ['sery',/(^| )ser( |$)|mozzarel|feta|parmezan|gouda|camembert|edam|cheddar|brie|halloumi|gorgonzol/],
  ['wedliny',/szynk|poledwica (sopock|drobiow|z )|kabanos|kielbas|parowk|salam|pasztet|wedlin|mortadel|frankfurter|salceson|(^| )metka( |$)|kaszank|baleron/],
  ['ryby',/losos|dorsz|mintaj|tunczyk|makrel|pstrag|(^| )karp( |$)|tilapi|sledz|krewetk|morszczuk|sandacz|halibut|panga|sardyn|szprot|(^| )ryba|krabow|paluszki ryb/],
  ['drob',/kurczak|indyk|drobiow|piers z|udk|udz|skrzydel/],
  ['mieso',/wolow|wieprz|schab|karkowk|(^| )stek|antrykot|rostbef|mielon|ciele|jagniec|boczek|watrob/],
  ['jajka',/(^| )jaj(k|a|o)|bialko jaj|jajeczn|omlet/],
  ['pieczywo',/chleb|bulk|bajgiel|tortill|grahamk|kajzerk|pieczyw|(^| )tost|wafle ryz|bagietk|rogal|(^| )pita|ciabatt|croissant|focacc/],
  ['platki',/platki|musli|granola|owsiank|otreby/],
  ['slone',/chips|paluszki(?! (krab|ryb))|krakers|precel|popcorn|nachos|prazynk|chrupk/],
  ['kasze',/kasz|(^| )ryz|makaron|kuskus|bulgur|komosa|quinoa|gnocchi|ziemniak|batat|frytk|kopytk|pyzy|kluski/],
  ['straczkowe',/ciecierzyc|fasola|soczewic|tofu|hummus|edamame/],
  ['warzywa',/pomidor|ogor|papryk|brokul|kalafior|marchew|szpinak|salat|cebul|cukini|pieczark|fasolk|rukol|kapust|burak|rzodkiew|seler|(^| )por( |$)|brukselk|szparag|groszek|kukurydz|warzyw|dyni|baklazan|jarmuz/],
  ['tluszcze',/oliwa|olej|(^| )maslo|ghee|smalec|margaryn/],
  ['slodycze',/czekolad|baton|ciast|wafel|wafle|zelk|(^| )lody|sernik|makowiec|piernik|cukierk|draze|pralin|mleczko|krowk|chalw|biszkopt|paczek|drozdzowk|deser|budyn/],
  ['dodatki',/dzem|miod|konfitur|syrop|powidl/],
  ['sosy',/ketchup|majonez|musztard|(^| )sos( |$)/],
  ['odzywki',/odzywk|wpc|wpi|kazein|izolat|protein/]];
export const MIX=/nugget|panier|po grecku|gyros|kanapk(?!ow)|(^| )wrap|hot ?dog|zapiekank|lunchbox|(^| )danie|curry|tikka|korma|teriyaki|slodko-kwasn|pad thai| z (ryzem|makaronem|ziemniak|warzyw|kasza|frytk|puree)| w sosie(?! (wlasn|pomidor))/;
export const NOGRP=/przypraw|bulion|kostk|(^| )sol( |$)|pieprz|ocet|^(cynamon|kurkum|majeranek|oregano|kmin)|^(imbir|papryka|czosnek|chili).*(mielon|granul)/;
export const grpAt=n=>{const s=nz(plFood(n)).replace(/(^|[ (])do \S+/g,' ');if(NOGRP.test(s))return['',1e9];if(MIX.test(s))return['dania',0]; // [grupa, miejsce w nazwie]
  let g='',bi=1e9;for(const[k,re]of GRP){const m=re.exec(s);if(m&&m.index<bi){bi=m.index;g=k}}return[g==='owoce'&&/suszon/.test(s)?'suszone':g,bi]};
export const grp=n=>grpAt(n)[0];
export const stt=n=>{const s=nz(plFood(n));return/such/.test(s)?1:/ugotow|gotowan|pieczon|smazon|grillow|duszon|owsiank|jajeczn|omlet/.test(s)?2:/surow/.test(s)?3
  :/wedzon|w oleju|w sosie (wlasn|pomidor)|z puszki|w puszce|konserw|w zalewie|marynow|kiszon/.test(s)?4:0};
export const sttOk=(a,b)=>{const x=stt(a),y=stt(b);return x===y||x*y===0&&x+y===3};
export const short=n=>String(n).replace(/\s*\([^)]*\)\s*$/,'').trim()||String(n);
export const WLOC=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const jak=k=>k===shift(today(),-1)?'same as yesterday':k===shift(today(),-2)?'same as two days ago':k<today()&&k>=shift(today(),-6)?'same as '+WLOC[pd(k).getDay()]:'same as '+dshort(k);
/* Rodzaj dania: zamiast zupy proponujemy zupę, a nie pizzę. Liczy się wzorzec stojący w nazwie najwcześniej. */
const DANIE=[/\b(zup\w*|rosol|barszcz|zurek|krupnik|kapusniak|flaki|chlodnik|krem z|grochowka|fasolowka|ogorkowa|pomidorowa)\b/,/\b(kotlet\w*|schabow\w*|pulpet\w*|klops\w*|zrazy|pieczen|golonka|zeberka|karkowka|gulasz|strogonow)\b/,
  /\b(pierog\w*|uszka|kopytka|kluski|pyzy|knedle|gnocchi|nalesnik\w*|racuch\w*|placki|krokiet\w*)\b/,/\b(pizz\w*|kebab|burger|hamburger|cheeseburger|hot dog|zapiekanka|tost|kanapka|wrap|tortilla|rollo)\b/,
  /\b(spaghetti|lasagne|makaron|risotto|ryz|chili|curry)\b/,/\b(salatka|surowka|mizeria)\b/,/\b(jajecznica|omlet|szakszuka|owsianka|jajka)\b/];
const danie=n=>{const s=nz(plFood(n));let b=1e9,k=-1;DANIE.forEach((re,j)=>{const m=re.exec(s);if(m&&m.index<b){b=m.index;k=j}});return k};
/* „Makaron carbonara”, „Ryż z jabłkami”, „Fasolka po bretońsku” to danie, choć nazwa zaczyna się od kaszy albo warzywa: zamiast niego inny makaron, a nie ziemniaki. */
const potrawa=n=>{const s=nz(plFood(n));return/^(makaron|ryz) (ze?|na|carbonara) |^makaron carbonara$|^(lasagn|leczo|fasolka po )/.test(s)},pol=n=>potrawa(n)?'dania':grp(n);
const slodkie=n=>{const s=nz(plFood(n));return/ (z|na) .*(cukr|slodk|truskaw|jablk|jagod|dzem)|deser/.test(s)}; // zamiast makaronu ze szpinakiem najpierw inny obiadowy, a potem ten z truskawkami
export function foodAlts(i){ // do 6 produktów z tej samej grupy co pozycja i, na 100 g; przy daniach najpierw to samo słowo na początku, potem ten sam rodzaj
  const k=pol(i.name);if(!k)return[];const seen=new Set([nz(i.name)]),out=[];
  const add=f=>{const n=nz(f.name);if(seen.has(n)||!(f.kcal>=0)||pol(f.name)!==k||k!=='dania'&&!sttOk(f.name,i.name))return;seen.add(n);out.push({name:f.name,kcal:f.kcal,p:f.p,f:f.f,c:f.c})};
  recents(i.meal).forEach(add);favOn().forEach(add);BASE.forEach(add);
  const d=danie(i.name),w=nz(i.name).split(' ')[0];if(k!=='dania'&&(d<0||d===4))return out.slice(0,6); // suchy ryż i makaron to składnik, a nie danie: tam zostają też kasze
  const st=f=>(nz(f.name).split(' ')[0]===w?0:d>=0&&danie(f.name)===d?1:2)+(slodkie(f.name)!==slodkie(i.name)?1.2:0);return out.map((f,j)=>[st(f),j,f]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6).map(x=>x[2])}
/* ---------- przygotowanie: typowy czas i temperatura (orientacyjnie, na opakowaniu może być inaczej) ----------
   Wzorce sprawdzane na nazwie bez polskich znaków (nz), pierwszy pasujący wygrywa. Sposób to 'Rodzaj|ustawienie|czas'.
   Własny sposób przepisany z opakowania: settings.prep[nz(nazwa)] = {m, s, d, x}; ma pierwszeństwo przed tabelą. */
export const NOPREP=/wedzon|w puszce|z puszki|konserw|w oleju|w sosie wlasnym|w zalewie|galaret|wedzarn|morlinsk|tinned|losos ustka|stripsy|bagietka z|(^| )wrap|salat|marynow|kiszon|^szynk|wedlin|sopock|poledwica (drobiow|z (piersi )?(indyka|kurczaka)|lososiow)|pasztet|kabanos|salam|krabow|chips|chrup|wafl|preparowan|baton|ciastk|salatk|lunchbox|napoj|^mleko|jogurt|skyr|serek|^ser( |$)|twarog|kefir|surowe?k|drozdz|^kawa|herbat|kakao|ogork|musli|granola|kebab|sushi|curry|po grecku| z ryzem i|przypraw|bulion|kostk|^sos|(^| )pasta |^maka|ketchup|nachos|(^| )rolls|bake rolls|cheetos|flavou?r|o smaku|prazynk|krakers|kanapk|sandwich|kawior|paprykarz|w tluszczu|wlasnym|oselk|^pure |(losos|sledz|makrel|szprot|tunczyk|sardyn|filety? z|ryba).*w (sosie|pomidor)/;
export const COOKED=/pieczon|gotowan|z grilla|grillowan|sous vide|suszon|w plastrach|plastry|krojon|parzon|dojrzewaj/; // gotowe wyroby z marką w nawiasie, np. pieczona pierś z indyka w plastrach
export const PO='Center at least 74°C, no pink.',MI='Center at least 71°C.',WP='Center at least 63°C, rest for 3 min.',RY='Center 63°C, the flesh flakes easily.',MZ='Straight from the freezer.';
export const PREP=[
  [/^zupka|zupa.*(instant|blyskawiczn|chinsk|w kubku)|nudle|noodle|ramen|(zupa|makaron|danie).*instant|instant.*(zupa|nudel|nudle|noodle)/,['Pour boiling water over||3–5 min covered']],
  [/^(zupa|krem ze? (pomidor|dyni|brokul|marchew|pieczar|ziemniak|warzyw|bialych warzyw|cukini|kalafior|soczew|grosz|zielonego grosz|papryk|burak|seler|por|szpinak|szparag|kukuryd|batat)|barszcz|zurek|rosol|pomidorowa|ogorkowa|grochowka|kapusniak|flaki)/,['Pot|medium heat|5–8 min, stirring','Microwave|800 W|3–4 min, stir halfway through']],
  [/^(bigos|golabk|gulasz|klopsik|pulpet|fasolka po bretonsku|leczo)/,['Pot|low heat|8–10 min, stirring','Microwave|800 W|3–5 min, stir halfway through']],
  [/lasagn/,['Oven|180°C|35–45 min from frozen, 25–30 min from the fridge','Microwave|800 W|5–7 min, pierce the film']],
  [/^(danie|dania)|(gotowe|mrozone) danie|danie gotowe/,['Microwave|800 W|4–6 min, pierce the film, stir halfway through','Oven|180°C|25–35 min'],'It should be hot in the center.'],
  [/mieszanka (warzyw|chinsk|meksyk|wlosk|orient|azjat|jarzyn|kompot)|warzywa (na patelni|mrozon)|mrozon.*warzyw|bukiet warzyw/,['Pan|medium heat|8–10 min, no thawing','Boiling|salted boiling water|6–8 min','Microwave|800 W|5–6 min, cover']],
  [/kurczakiem|indykiem|korma|pad thai|tikka|teriyaki|gyros|w sosie|potrawk|w bulce|hot ?dog|^lazanki z|sweet chili|slodko-kwasn|po (chinsku|tajsku|meksykansku|azjatycku)| z (puree|pure|ziemniak|ryzem|kasza|makaronem|warzywami|buraczk|frytkami)/,['Microwave|800 W|3–4 min, stir halfway through','Pan|medium heat|5–7 min, stirring'],'Ready meal: it should be hot in the center.'],
  [/nugget/,['Oven|200°C|15–20 min, turn halfway through','Airfryer|200°C|10–12 min'],MZ],
  [/paluszki rybne|fish ?finger/,['Oven|220°C|15–18 min','Pan|medium heat|3–4 min per side','Airfryer|200°C|10 min'],MZ],
  [/frytki smazone/,['Deep fryer|175°C|3–4 min']],
  [/frytk|fries/,['Oven|220°C|15–20 min, turn halfway through','Airfryer|200°C|12–15 min'],MZ],
  [/pizz/,['Oven|220°C|12–15 min, preheated, middle rack'],'Frozen: straight from the freezer; thick crust usually takes longer.'],
  [/zapiekank|bagietk.*(czosn|zapiek)/,['Oven|220°C|10–14 min']],
  [/gnocchi/,['Boiling|salted boiling water|2–3 min, until they float','Pan|medium heat|5–6 min']],
  [/pierog|pierozk|(^| )uszka|kopytk|pyzy|kluski (slaskie|leniwe)|knedl|kolduny|tortellini|ravioli/,['Boiling|salted boiling water|3–5 min after they float, frozen 5–7 min','Pan|medium heat|3–4 min, to brown boiled ones']],
  [/^placki|placki ziemniacz/,['Pan|medium heat|3–4 min per side','Oven|200°C|12–15 min, from frozen']],
  [/krokiet/,['Pan|medium heat|4–5 min per side','Oven|200°C|20 min']],
  [/nalesnik/,['Pan|medium heat|2–3 min per side','Microwave|800 W|1–2 min']],
  [/popcorn.*mikrofal|mikrofal.*popcorn/,['Microwave|800 W|2–3 min, stop when pops are 2 s apart']],
  [/kotlety? sojow/,['Boiling|salted boiling water or stock|10–15 min, then squeeze out']],
  [/^(platki owsiane|owsianka)/,['Boiling|in milk or water|3–5 min, instant 1–2 min','Microwave|800 W|2–3 min, stir halfway through']],
  [/^kasza manna/,['Boiling|in milk|2–3 min, stirring']],
  [/^ryz (brazow|dziki|pelnoziarn|czerwon|czarn)/,['Boiling|1:2 with water|30–35 min covered']],
  [/^(ryz|basmati)/,['Boiling|1:2 with water|12–15 min covered, in a bag 12–15 min','Microwave|800 W|2 min, ready rice in a pouch']],
  [/^kasza gryczana/,['Boiling|1:2 with water|15–18 min, in a bag 15–20 min']],
  [/^kasza jaglana/,['Boiling|1:2.5 with water|15–20 min, rinse with boiling water first']],
  [/^(kasza )?bulgur/,['Boiling|1:2 with water|10–15 min']],
  [/^(kasza )?(kuskus|couscous)/,['Pour boiling water over|1 : 1.5|5 min covered, then fluff with a fork']],
  [/^(kasza )?(jeczmienna|peczak)/,['Boiling|1:2.5 with water|20–30 min, pearl barley takes longest']],
  [/^(komosa|quinoa)/,['Boiling|1:2 with water|15 min, rinse first']],
  [/^makaron (pelnoziarn|razow)/,['Boiling|salted boiling water|10–12 min']],
  [/^(makaron|spaghetti|penne|fusilli|tagliatelle|farfalle|rigatoni|swiderki|kolanka|nitki|muszelki|lazanki|kokardki)/,['Boiling|salted boiling water|8–11 min al dente, fresh 2–4 min']],
  [/^soczewica (czerwon|zolt)/,['Boiling|1:2 with water|15–20 min']],
  [/^soczewica/,['Boiling|1:3 with water|25–30 min']],
  [/^ziemniak.*(z pieca|pieczon|opiekan|cwiartk|w ziol|mrozon)/,['Oven|220°C|20–25 min, turn halfway through','Airfryer|200°C|15–18 min'],MZ],
  [/^ziemniak/,['Boiling|salted water|20–25 min whole, 15 min in pieces','Oven|200°C|35–45 min in wedges','Microwave|800 W|6–8 min whole, pierced']],
  [/^batat/,['Oven|200°C|25–30 min diced, whole 45–60 min','Boiling|salted water|15–20 min in pieces']],
  [/jajeczni/,['Pan|low heat|3–4 min, stirring']],
  [/^jaj(ko|ka|a|o)\b/,['Boiling|from the boil|soft-boiled 4–5 min, hard-boiled 9–10 min','Pan|medium heat|fried 3–4 min']],
  [/krewet/,['Pan|high heat|2–3 min, until pink','Boiling|boiling water|2–3 min'],'Cooked frozen ones only need 1–2 min to warm up.'],
  [/(ryba|rybn|dorsz|mintaj|(^| )karp|pstrag).*smazon|smazon.*(ryba|karp|dorsz|mintaj)/,['Pan|oil, medium heat|3–4 min per side'],RY],
  [/losos/,['Oven|200°C|12–15 min','Pan|medium heat|4 min skin side down, 2–3 min on the other','Airfryer|200°C|8–10 min'],RY],
  [/dorsz|mintaj|morszczuk|tilapia|pstrag|(^| )karp( |$)|halibut|panga|miruna|filet rybn|^ryba/,['Oven|200°C|12–15 min','Pan|medium heat|3–4 min per side','Steam||8–10 min'],RY],
  [/parowk|frankfurter|serdel|winerk|wiener|newyorker/,['Boiling|hot water, not boiling|3–4 min','Microwave|800 W|1 min, pierced']],
  [/kielbasa biala|kielbas.*(surow|na grill)|kielbaski na grill/,['Boiling|hot water, not boiling|15–20 min','Grill|medium heat|10–12 min'],MI],
  [/kotlet mielony|na kotlety|(mieso|wolowina|wieprzowina|indyk|kurczak|drob).*mielon|mielon.*(mieso|wolow|wieprz|drob|indyk|kurcz)/,['Pan|medium heat|8–10 min, until no longer pink'],MI],
  [/^(ham)?burger|burger (wolow|wieprz|drob|z kurczaka|z indyka|wegan|roslin)/,['Pan|high heat|4–5 min per side','Grill|high heat|4–5 min per side'],MI],
  [/boczek|bekon/,['Pan|medium heat|6–8 min','Oven|200°C|15–20 min, slices']],
  [/watrob/,['Pan|medium heat|3–4 min per side'],'No pink in the center.'],
  [/skrzyd.*(kurcz|indyk|drob)|(kurcz|indyk).*skrzyd/,['Oven|200°C|35–40 min','Airfryer|190°C|20–25 min'],PO],
  [/(udk|udek|(^| )uda |podudz|cwiartk).*(kurcz|indyk|drob)|(kurcz|indyk).*(udk|udek|podudz)/,['Oven|200°C|35–45 min','Airfryer|190°C|22–25 min','Pan|medium heat|boneless 6–7 min per side'],PO],
  [/indyk/,['Oven|190°C|25–30 min','Pan|medium heat|7–8 min per side, slices 3–4 min'],PO],
  [/kurcz|drobiow/,['Oven|200°C|20–25 min','Pan|medium heat|6–8 min per side, slices 3–4 min','Airfryer|190°C|15–18 min'],PO],
  [/(^| )stek|antrykot|rostbef wolow|poledwica wolow|ribeye|entrecote/,['Pan|very hot|2–4 min per side, 2.5 cm thick'],'Center: rare 52°C, medium 57–60°C, well done 70°C. Rest for 5 min.'],
  [/schabowy|schab.*panier/,['Pan|oil, medium heat|3–4 min per side'],WP],
  [/schab|poledwiczk.*wieprz/,['Oven|180°C|60–75 min per 1 kg','Pan|medium heat|chops 4–5 min per side'],WP],
  [/karkow/,['Grill|medium heat|5–6 min per side, 1.5 cm slices','Oven|180°C|about 90 min per 1 kg'],WP],
  [/zeberk/,['Oven|160°C|1.5–2 h covered, then 15 min at 200°C'],WP],
  [/^(brokul|kalafior|bukiet|rozyczki)/,['Boiling|salted boiling water|5–7 min','Steam||6–8 min','Microwave|800 W|4–5 min, a spoonful of water, cover']],
  [/^fasolka/,['Boiling|salted boiling water|6–8 min, frozen 8–10 min','Steam||8–10 min']],
  [/^szpinak.*mrozon|mrozon.*szpinak|^szpinak (rozdrobn|w brykiet|liscie mrozon)/,['Pan|medium heat|5–7 min, no thawing','Pot|a spoonful of water|5–7 min']],
  [/^brukselk/,['Boiling|salted boiling water|8–10 min']],
  [/^szparag/,['Boiling|salted boiling water|green 4–6 min, white 10–12 min','Oven|200°C|10–12 min, green']],
  [/^groszek/,['Boiling|boiling water|3–4 min']],
  [/^burak/,['Boiling|water|40–60 min whole','Oven|200°C|50–60 min in foil']],
  [/^kukurydza.*kolb/,['Boiling|salted water|15–20 min']],
  [/do (pieczenia|odpiekania)|bulk.*mrozon|mrozon.*(bulk|bagiet|croissant|rogal)/,['Oven|200°C|8–12 min']],
  [/^tortill/,['Pan|dry|20–30 s per side','Microwave|800 W|15–20 s']],
];
export const PMETH=['Oven','Airfryer','Pan','Boiling','Microwave','Steam','Grill'];
export function prepFor(n){const o=(S.settings.prep||{})[nz(n)];if(o&&o.m)return{own:1,ls:[o]};n=plFood(n);const s=nz(n);if(NOPREP.test(s)||(n.includes('(')&&COOKED.test(s)))return null;
  for(const[re,ls,x]of PREP)if(re.test(s))return{ls:ls.map(l=>{const[m,st,d]=l.split('|');return{m,s:st,d}}),x};return null}
export const prepLine=l=>[l.m,l.s,l.d,l.x].filter(Boolean).join(' · ');
export const prepShort=l=>l.m+(/°C|W$/.test(l.s||'')?' '+l.s:'')+(l.d?' · '+String(l.d).split(', ')[0]:'');
/* ile waży cała sztuka, gdy to rzecz na sztuki: z miar domowych i ze zwykłej porcji na liście (bułka 57 i 60 g) */
let porcje=null;const calaSzt=name=>{const s=unitsOf(name).find(u=>u[0]==='pc');if(!s)return[];porcje=porcje||new Map(BASE.map(f=>[nz(f.name),f.g]));return[s[1],porcje.get(nz(name))].filter(s=>s>=40&&s<=300)};
/* Ostatnio jedzone: najpierw to, co zwykle trafia do tego posiłku, potem reszta. Porcja z ostatniego razu, także gdy była w sztukach: trzy jajka, osiem pierogów
   i dwie kromki leżą w dniu jako osobne pozycje, a g to wszystkie razem (gs: jedna, raz: ile), jeśli weszły naraz. Trzy kawy w ciągu dnia to trzy porcje, a nie jedna duża. Pół jabłka zjedzone raz nie robi z jabłka połówki; zjedzone tak drugi raz jest już zwyczajem. */
const NAPOJ=/^(kawa|herbata|woda|wodka|piwo|wino|cola|sok|napoj|mleko|kefir|maslanka|kakao|koktajl|shake|lemoniada|oranzada|kompot|ice tea|espresso|cydr|yerba)( |$)/,naraz=(a,b)=>!(Math.abs(parseInt(String(a).slice(0,8),36)-parseInt(String(b).slice(0,8),36))>12e4); // id zaczyna się od chwili wpisu (uid)
export function recents(meal,nie){ // nie(pozycja): czego nie brać pod uwagę
  const m=new Map,ks=Object.keys(S.days).sort().reverse().slice(0,45);
  ks.forEach((k,di)=>{const dz=new Map;for(const i of S.days[k].items){if(!(i.g>0)||nie&&nie(i))continue;const n=i.name.toLowerCase(),kl=n+'|'+i.meal,y=dz.get(kl);let x=m.get(n);
    if(y&&Math.abs(y.g-i.g)<.5&&!NAPOJ.test(nz(n))&&naraz(y.id,i.id)){y.n++;y.id=i.id;continue}
    if(!x)m.set(n,x={name:i.name,kcal:i.kcal/i.g*100,p:i.p/i.g*100,f:i.f/i.g*100,c:i.c/i.g*100,g:i.g,src:'recent',rc:1,cnt:0,cm:0,last:di,P:[]});
    const tu=i.meal===meal,p={g:i.g,n:1,di,tu,id:i.id};dz.set(kl,p);if(y){x.P[x.P.indexOf(y)]=p;continue} // dwa razy jednego dnia: liczy się ta późniejsza
    x.P.push(p);x.cnt++;if(tu)x.cm++}});
  for(const x of m.values()){const L=x.cm?x.P.filter(p=>p.tu):x.P,ost=L.filter(p=>p.di===L[0].di).pop(),W=calaSzt(x.name),
      czesc=p=>p.n<2&&W.find(s=>[.25,1/3,.5,.75].some(u=>Math.abs(p.g-u*s)<=.6)),cala=czesc(ost),p=cala&&L.filter(p=>Math.abs(p.g-ost.g)<=.6).length<2?L.find(p=>!czesc(p))||{g:cala,n:1}:ost;
    x.gs=p.g;x.raz=p.n;x.g=p.n>1?r1(p.g*p.n):p.g;delete x.P}
  return[...m.values()].sort((a,b)=>b.cm-a.cm||b.cnt-a.cnt||a.last-b.last)}

/* ---------- baza online: Open Food Facts (darmowa, bez klucza) ----------
   Limit serwera: około 10 wyszukiwań na minutę, dlatego szukamy dopiero po kliknięciu.
   Uwaga: szukanie po nazwie (cgi/search.pl) serwer czasem udostępnia tylko zalogowanym; odczyt po kodzie kreskowym (api/v2/product) jest otwarty. */
export const OFF_FIELDS='code,product_name,product_name_en,brands,quantity,serving_quantity,nutriments';
export function offFood(p){
  const n=p.nutriments||{},name=String(p.product_name_en||p.product_name||'').trim(),pr=num(n.proteins_100g),ft=num(n.fat_100g),cb=num(n.carbohydrates_100g);
  const kcal=num(n['energy-kcal_100g'])||num(n.energy_100g)/4.184||pr*4+cb*4+ft*9;
  if(!name||!kcal)return null;
  const brand=String(Array.isArray(p.brands)?p.brands[0]||'':p.brands||'').split(',')[0].trim();
  return{name:(name+(brand&&!name.toLowerCase().includes(brand.toLowerCase())?' ('+brand+')':'')).slice(0,90),kcal,p:pr,f:ft,c:cb,g:num(p.serving_quantity)||100,code:String(p.code||''),src:'online'};
}
export const FORMATS=['ean_13','ean_8','upc_a','upc_e','qr_code'];

/* ---------- literówki w szukaniu: działa dopiero, gdy zwykłe szukanie nic nie znajdzie ----------
   near(w, v): czy w to początek słowa v z najwyżej jedną pomyłką (zła, brakująca, zbędna albo przestawiona litera). 2 = całe słowo (do 2 liter końcówki), 1 = sam początek, 0 = nie. */
export function near(w,v){
  let i=0;while(i<w.length&&w[i]===v[i])i++;
  const n=w.length,end=i===n?n
    :v.startsWith(w.slice(i+1),i+1)&&v.length>i?n
    :v.startsWith(w.slice(i),i+1)?n+1
    :v.startsWith(w.slice(i+1),i)?n-1
    :w[i]===v[i+1]&&w[i+1]===v[i]&&v.startsWith(w.slice(i+2),i+2)?n:0;
  return!end?0:v.length-end<=2?2:1;
}
export const vocab=names=>{const s=new Set;for(const n of names)for(const w of n.split(/[^a-z]+/))if(w.length>3)s.add(w);return[...s]};
export function typoAlts(w,words){ // słowa, o które mogło chodzić; krótkich (do 3 liter) i liczb nie zgadujemy
  if(w.length<4||!/^[a-z]+$/.test(w))return[];
  const a=[],b=[];for(const v of words){const k=near(w,v);if(k===2)a.push(v);else if(k)b.push(v)}
  return a.length?a:b;
}
