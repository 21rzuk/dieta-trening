/* Podstawowe produkty po polsku z tabel USDA FoodData Central (SR Legacy, 2018; domena publiczna, CC0).
   Plik generuje tools/usda.py z wyboru i polskich nazw w tools/usda-wybor.txt; nie poprawiaj go ręcznie.
   PODST: nazwa|kcal|B|T|W na 100 g|typowa porcja g|porcje domowe (etykieta:gramy;...). Szklanka = 250 ml.
   JEDN: porcje domowe dla produktów z wbudowanej listy BASE (core/foods.js). */
export const PODST=`Gooseberries|44|0.9|0.6|10.2|100|cup:158
Eggnog|88|4.5|4.2|8.1|268|cup:268
Amaranth, dry|371|13.6|7|65.2|60|cup:204
Amaranth, cooked|102|3.8|1.6|18.7|150|cup:260
Pineapple, canned in juice|60|0.5|0.1|15.6|26|pc:26;cup:191
Pineapple, canned in syrup|78|0.3|0.1|20.2|49|slice:49;cup:268
Anchovies in oil|210|28.9|9.7|0|150|
Ribeye steak, lean, grilled|206|28.1|10.4|0|150|
Ribeye steak, lean, raw|154|21.9|7.4|0|150|
Ribeye steak with fat, grilled|271|24.9|19|0|251|steak:251
Ribeye steak with fat, raw|228|19.3|16.7|0.1|150|steak:326
Anise seed|337|17.6|15.9|50|2.1|tbsp:6.7;tsp:2.1
Pound cake|389|5.2|17.9|52.5|30|pc:30
Baguette|272|10.8|2.4|51.9|100|
Cinnamon raisin bagel|274|9.8|1.7|55.2|105|pc:105;small pc:69;large pc:131
Plain bagel|250|10.2|1.5|48.9|98|pc:98
Eggplant, cooked|35|0.8|0.2|8.7|100|cup:105
Eggplant, raw|25|1|0.2|5.9|100|cup:87
Sweet potato, boiled|76|1.4|0.1|17.7|151|pc:151
Sweet potato, baked|90|2|0.1|20.7|114|pc:114;small pc:60;large pc:180;cup:211
Crispy peanut butter bar|542|9.5|31.3|55.5|100|
Chocolate bar with caramel and nuts|470|9.5|21|60.7|100|pc:14
Coconut candy bar|481|2.1|27.6|55.9|47|pc:47
Soft granola bar with raisins|448|7.6|17.8|66.4|43|pc:43
Hard granola bar|471|10.1|19.8|64.4|21|pc:21
Chocolate-coated granola bar|466|5.8|24.9|63.8|35|pc:35
Peanut bar|522|15.5|33.7|47.4|40|pc:40
Basil, dried|233|23|4.1|47.8|0.7|tbsp:2.1;tsp:0.7
Basil, fresh|23|3.1|0.6|2.6|100|tbsp:2.6;cup:25
Bratwurst, cooked|333|13.7|29.2|2.9|85|pc:85
Sponge cake|290|5.4|2.7|61|38|pc:38
Ladyfingers|365|10.6|9.1|59.7|100|
Whipped cream, spray can|257|3.2|22.2|12.5|100|tbsp:3;cup:63
Fava beans, fresh, cooked|62|4.8|0.5|10.1|100|
Fava beans, dry|341|26.1|1.5|58.3|60|tbsp:9.4;cup:158
Fava beans, dried, cooked|110|7.6|0.4|19.6|150|cup:180
Fava beans, raw|72|5.6|0.6|11.7|100|cup:115
Fava beans in pods|88|7.9|0.7|17.6|100|cup:133
Swiss chard, cooked|20|1.9|0.1|4.1|100|cup:185
Swiss chard, raw|19|1.8|0.2|3.7|100|leaf:48;cup:38
Pork belly, raw|518|9.3|53|0|150|
Bacon, baked|548|35.7|43.3|1.4|8.1|slice:8.1
Bacon, fried|468|33.9|35.1|1.7|12|slice:12
Bacon, raw|393|13.7|37.1|0|28|slice:28
Turkey bacon|226|15.9|16.9|1.9|16|slice:16
Oyster mushrooms, raw|33|3.3|0.4|6.1|100|pc:15;large pc:148;cup:91
Blueberries, cultivated|57|0.7|0.3|14.5|100|cup:156
Blueberries, frozen|51|0.4|0.6|12.2|100|cup:164
Beet greens, cooked|27|2.6|0.2|5.5|100|cup:152
Brie|334|20.8|27.7|0.5|30|cup:152
Broccoli, cooked|35|2.4|0.4|7.2|37|pc:37;stalk:280;cup:165
Broccoli, frozen, cooked|28|3.1|0.1|5.3|100|cup:194
Broccoli, raw|34|2.8|0.4|6.6|31|pc:31;stalk:151;cup:96
Brownie|405|4.8|16.3|63.9|100|
Rutabaga, raw|37|1.1|0.2|8.6|192|pc:386;small pc:192;cup:148
Brussels sprouts, cooked|36|2.5|0.5|7.1|100|cup:165
Brussels sprouts, frozen, cooked|42|3.6|0.4|8.3|100|cup:164
Brussels sprouts, raw|43|3.4|0.3|8.9|100|cup:93
Peaches, dried|239|3.6|0.8|61.3|100|cup:169
Peaches, canned in juice|44|0.6|0|11.6|100|cup:264
Peaches, canned in syrup|72|0.5|0.2|18.4|13|slice:13;cup:235
Chocolate pudding, ready to eat|142|2.1|4.6|23|100|
Chocolate pudding made with 2% milk|111|3.3|2.1|19.8|100|cup:270
Vanilla pudding, ready to eat|130|1.4|3.8|22.6|100|
Vanilla pudding made with 2% milk|101|2.9|1.7|18.5|100|cup:270
Bulgur, dry|342|12.3|1.3|75.9|60|cup:148
Bulgur, cooked|83|3.1|0.2|18.6|150|tbsp:8.4;cup:192
Chicken broth|6|0.6|0.2|0.4|263|cup:263
Chicken broth powder|267|16.7|13.9|18|100|pc:4;tsp:2
Vegetable broth|5|0.2|0.1|0.9|234|cup:234
Beef broth|7|1.1|0.2|0|254|cup:254
Beef broth powder|213|16|8.9|17.4|100|pc:3.6
Cinnamon roll with icing|452|4.5|26.6|48.6|65|pc:65
Hamburger bun|279|9.8|3.9|50.1|100|
French roll|277|8.6|4.3|50.2|38|pc:38
Butter roll|307|9.5|6.4|52|35|pc:35
Whole wheat roll|266|8.7|4.7|51.1|28|pc:28
White bread roll|310|10.9|6.5|52|28|pc:28
Pumpernickel roll|276|10.8|2.8|51.9|36|pc:36
Breadcrumbs|395|13.3|5.3|72|100|cup:114
Rye roll|286|10.3|3.4|53.1|36|pc:36;small pc:28;large pc:43
Beets, cooked|44|1.7|0.2|10|100|cup:180
Beets, raw|43|1.6|0.2|9.6|82|pc:82;cup:144
Beets, canned|31|0.9|0.1|7.2|24|pc:24;slice:8;cup:166
Veggie burger|177|15.7|6.3|14.3|100|
Camembert|300|19.8|24.3|0.5|30|wedge:38;cup:260
Onion, boiled|44|1.4|0.2|10.2|94|pc:94;small pc:60;large pc:128;slice:32
Sweet onion|32|0.8|0.1|7.5|100|
Onion, fried|123|0.9|10.8|7.9|100|cup:92
Onion, raw|40|1.1|0.1|9.3|110|pc:110;small pc:70;large pc:150;slice:38
Onion powder|341|10.4|1|79.1|2.4|tbsp:6.9;tsp:2.4
Challah|287|9.5|6|47.8|40|slice:40
Halva|469|12.5|21.5|60.5|100|
Cheddar, sliced|410|24.2|33.8|2.1|19|slice:19
Chili con carne, canned|103|6.1|3.8|13.2|100|tbsp:16;cup:270
Chili powder|282|13.5|14.3|49.7|2.7|tbsp:8;tsp:2.7
Banana chips|519|2.3|33.6|58.4|100|
Banana chips, dried|346|3.9|1.8|88.3|100|tbsp:6.2;cup:106
Shrimp crackers|426|7.1|17.9|59.1|100|
Potato chips, lightly salted|560|6.7|35.4|53.5|100|
Barbecue potato chips|487|6.5|31.1|55.9|100|
Rice chips|384|8.2|2.8|81.5|100|pc:9
Cheese potato chips|496|8.5|27.2|57.7|100|
Sour cream and onion chips|531|8.1|33.9|51.5|100|
Vegetable chips|473|5.3|23.3|60.4|100|
Bagel chips|451|12.3|15.1|66.4|100|pc:4.7
Sweet potato chips|532|2.9|32.4|56.8|100|
Pita chips|457|11.8|15.2|68.3|100|
Potato chips, salted|532|6.4|34|53.8|100|
Boston brown bread, canned|195|5.2|1.5|43.3|45|slice:45
Cinnamon bread|253|7|5.3|44.4|28|slice:28
Wheat bread|274|10.7|4.5|47.5|29|slice:29
White bread, soft|238|10.7|2.1|43.9|28|slice:28
Whole wheat bread|252|12.4|3.5|42.7|32|slice:32
Multigrain bread|265|13.4|4.2|43.3|26|slice:26
Italian bread (ciabatta)|259|9.5|2.7|48.1|29|slice:29
Raisin bread|274|7.9|4.4|52.3|32|slice:32
Potato bread|266|12.5|3.1|47.1|32|slice:32
Chorizo|296|13.6|25.1|3.8|60|pc:60
Corn puffs|539|6.2|33.4|57.3|100|
Cheese puffs|567|5.5|36.5|54.5|100|
Horseradish, prepared|48|1.2|0.7|11.3|5|tbsp:15;tsp:5
Chocolate cookies|433|6.6|14.2|72.7|100|pc:6;cup:118
Oatmeal cookies|450|6.2|18.1|68.7|25|pc:25;large pc:18
Oatmeal raisin cookies|441|5.9|15.8|69|24|pc:24
Chocolate chip cookies|492|5.1|24.7|65.4|100|pc:13
Peanut butter cookies|473|8.9|23.8|58.1|31|pc:31
Sugar cookies|464|5.3|19.6|67.3|100|pc:17
Chocolate sandwich cookies (Oreo type)|464|5.2|19.1|71|100|pc:12
Butter cookies with chocolate|503|4.1|23.5|68.8|100|
Vanilla sandwich cookies|483|4.5|20|72.1|100|pc:15
Fig bars|348|3.7|7.3|70.9|100|pc:16
Chocolate marshmallow cookies|421|4|16.9|67.7|39|pc:39
Angel food cake|258|5.9|0.8|57.8|28|pc:28
Pumpkin pie|243|3.9|9.8|34.8|100|
Phyllo dough|299|7.1|6|52.6|100|
Pie crust, raw|445|3|25.5|51.1|229|pc:229
Pie crust, baked|506|3.4|28.7|58.5|198|pc:198
Wonton wrappers|291|9.8|1.5|57.9|32|pc:32
Blueberry pie|232|1.8|10|34.9|125|pc:125
Cherry pie|260|2|11|39.8|125|pc:125
Chickpeas, dry|378|20.5|6|63|60|tbsp:12;cup:211
Chickpeas, cooked|164|8.9|2.6|27.4|150|cup:173
Ground veal, cooked|172|24.4|7.6|0|299|pc:299
Ground veal, raw|197|18.6|13.1|0|150|
Lamb loin, grilled|216|30|9.7|0|46|chop:46
Lamb loin, raw|143|20.9|5.9|0|65|chop:65
Croissant|406|8.2|21|45.8|28|pc:28
Apple croissant|254|7.4|8.7|37.1|57|pc:57
Cheese croissant|414|9.2|20.9|47|42|pc:42
Brown sugar|380|0.1|0|98.1|100|tsp:3;cup:232
Powdered sugar|389|0|0|99.8|8|tbsp:8;tsp:2.5;cup:127
Turbinado sugar|399|0|0|99.8|100|tsp:4.6;cup:213
Hard candy|394|0|0.2|98|100|pc:6
Zucchini, cooked|15|1.1|0.4|2.7|100|cup:190
Zucchini, raw|17|1.2|0.3|3.1|196|pc:196;small pc:118;large pc:323;slice:9.9
Curry powder|325|14.3|14|55.8|2|tbsp:6.3;tsp:2
Belgian endive|17|0.9|0.1|4|100|head:53;cup:95
Cinnamon|247|4|1.2|80.6|2.6|tbsp:7.8;tsp:2.6
Chapati|297|11.2|7.5|46.4|68|pc:68
Blackcurrants|63|1.4|0.4|15.4|100|cup:118
White chocolate|539|5.9|32.1|59.2|85|pc:85;tbsp:14;cup:180
Semisweet chocolate|480|4.2|30|63.9|100|cup:192
Baking chocolate, dark|642|14.3|52.3|28.4|100|cup:139
Baking chocolate, unsweetened 100%|472|12.1|47.7|36.2|100|
Dark chocolate 45-59%|546|4.9|31.3|61.2|162|pc:162
Dark chocolate 60-69%|579|6.1|38.3|52.4|112|pc:112
Dark chocolate 70-85%|598|7.8|42.6|45.9|101|pc:101
Milk chocolate with almonds|526|9|34.4|53.4|41|pc:41
Milk chocolate with crisped rice|511|7.6|29.4|59.7|40|pc:40
Sweet cherries|63|1.1|0.2|16|100|pc:8.2;cup:146
Red currants|56|1.4|0.2|13.8|100|cup:118
Garlic powder|331|16.6|0.7|72.7|3.1|tbsp:9.7;tsp:3.1
Medjool dates|277|1.8|0.1|75|24|pc:24
Tapioca pudding|130|1.9|3.9|21.7|100|
Chocolate-glazed donut|452|4.9|25.2|51.3|43|pc:43
Glazed cake donut|426|5.2|22.9|50.8|45|pc:45
Cod, baked|105|22.8|0.9|0|180|fillet:180
Cod, raw|82|17.8|0.7|0|231|fillet:231
Cod, dried and salted|290|62.8|2.4|0|80|pc:80
Cinnamon raisin sweet roll|372|6.2|16.4|50.9|60|pc:60;large pc:83
Cheese danish|360|7.1|18.3|43.7|66|pc:66
Green onions|32|1.8|0.2|7.3|100|pc:15;small pc:5;large pc:25;tbsp:6
Pumpkin, cooked|20|0.7|0.1|4.9|100|
Spaghetti squash, raw|31|0.6|0.6|6.9|100|cup:107
Butternut squash, baked|40|0.9|0.1|10.5|100|cup:217
Butternut squash, raw|45|1|0.1|11.7|100|cup:148
Pumpkin, raw|26|1|0.1|6.5|100|cup:123
Apricot jam|242|0.7|0.2|64.4|20|tbsp:20
Jam, reduced sugar|151|0|0.1|37.6|17|tbsp:17
Jam, sweetened with fruit juice|212|0|0|52.9|19|tbsp:19
Ground game meat, raw|157|21.8|7.1|0|85|pc:85
Wild boar, roasted|160|28.3|4.4|0|150|pc:340
Wild boar, raw|122|21.5|3.3|0|150|
Edam|357|25|28.6|1.4|30|
Edamame, raw|147|12.9|6.8|11.1|30|cup:270
Edamame, cooked|141|12.3|6.4|11.1|30|cup:190
Vanilla extract|288|0.1|0.1|12.7|4.2|tbsp:13;tsp:4.2;cup:220
Endive|17|1.2|0.2|3.4|100|cup:53
Espresso|9|0.1|0.2|1.7|250|cup:250
Tarragon|295|22.8|7.2|50.2|0.6|tbsp:1.8;tsp:0.6
Falafel|333|13.3|17.8|31.8|100|pc:17
White beans, dry|333|23.4|0.8|60.3|60|tbsp:13;cup:213
White beans, cooked|139|9.7|0.3|25.1|150|tbsp:11;cup:189
Black beans, dry|341|21.6|1.4|62.4|60|tbsp:12;cup:205
Black beans, cooked|132|8.9|0.5|23.7|150|cup:182
Black beans, canned|91|6|0.3|16.6|100|cup:254
Kidney beans, dry|337|22.5|1.1|61.3|60|tbsp:12;cup:194
Kidney beans, cooked|127|8.7|0.5|22.8|150|tbsp:11;cup:187
Lima beans, dry|336|21.1|1.2|62.2|60|cup:227
Navy beans, dry|337|22.3|1.5|60.8|60|cup:220
Navy beans, cooked|140|8.2|0.6|26.1|150|cup:192
Mung beans, dry|347|23.9|1.1|62.6|60|tbsp:13;cup:219
Mung beans, cooked|105|7|0.4|19.1|150|cup:213
Pinto beans, cooked|143|9|0.7|26.2|150|tbsp:11;cup:181
Baked beans in tomato sauce|94|4.8|0.4|21.1|100|cup:268
Beans and pork in tomato sauce|94|5.2|0.9|18.7|100|cup:260
Baked beans, homemade|155|5.5|5.2|21.6|100|cup:267
Green beans, canned|21|1.1|0.4|4.2|100|cup:143
Green beans, cooked|35|1.9|0.3|7.9|100|cup:132
Green beans, raw|31|1.8|0.2|7|100|cup:106
Yellow wax beans, cooked|35|1.9|0.3|7.9|100|cup:132
Yellow wax beans, raw|31|1.8|0.1|7.1|100|cup:106
Feta|265|14.2|21.5|3.9|30|wedge:38;cup:158
Figs, dried|249|3.3|0.9|63.9|100|pc:8.4;cup:157
Figs, fresh|74|0.8|0.3|19.2|50|pc:50;small pc:40;large pc:64
Flounder (sole), baked|86|15.2|2.4|0|127|fillet:127
Flounder (sole), raw|70|12.4|1.9|0|163|fillet:163
Beef tripe, raw|85|12.1|3.7|0|150|
Flan (crème caramel)|145|4.5|4|22.8|100|cup:323
Focaccia|249|8.8|7.9|35.8|57|pc:57
Hash browns, frozen|82|2.1|0.6|17.7|100|cup:222
French fries, frozen|147|2.2|4.7|24.8|6.5|slice:6.5
French fries, oven-baked|168|2.7|5.2|28.7|7.4|slice:7.4
Fruit jelly|266|0.1|0|70|100|
Nutmeg|525|5.8|36.3|49.3|2.2|tbsp:7;tsp:2.2
Goose without skin, roasted|238|29|12.7|0|143|pc:143
Goose without skin, raw|161|22.8|7.1|0|185|pc:185
Goose with skin, roasted|305|25.2|21.9|0|188|pc:188;cup:148
Goose with skin, raw|371|15.9|33.6|0|150|pc:320
Gin|250|0|0|0.1|47|50 ml shot:47
Ginger ale|34|0|0|8.8|52|50 ml shot:52
Wheat gluten|370|75.2|1.9|13.8|100|
Mustard powder|508|26.1|36.2|28.1|2|tbsp:6.3;tsp:2
Gouda|356|24.9|27.4|2.2|30|
Cloves|274|6|13|65.5|2.1|tbsp:6.5;tsp:2.1
Granola, homemade|489|13.7|24.3|53.9|100|cup:129
Split peas, dry|364|23.1|3.9|61.6|60|cup:207
Split peas, cooked|118|8.3|0.4|21.1|150|tbsp:12;cup:207
Snow peas, raw|42|2.8|0.2|7.5|100|cup:104
Green peas, frozen, cooked|78|5.2|0.3|14.3|100|cup:169
Peas and carrots, frozen, cooked|48|3.1|0.4|10.1|100|cup:169
Green peas, cooked|84|5.4|0.2|15.6|100|cup:169
Green peas, raw|81|5.4|0.4|14.4|100|cup:153
Asian pear (nashi)|42|0.5|0.2|10.7|122|pc:122
Pears, dried|262|1.9|0.6|69.7|100|cup:190
Pears, canned in syrup|74|0.2|0.2|19.1|100|cup:212
Gruyère|413|29.8|32.3|0.4|28|slice:28;cup:139
Buckwheat (grain)|343|13.2|3.4|71.5|100|cup:180
Croutons|407|11.9|6.6|73.5|100|cup:32
Melba toast|390|12.1|3.2|76.6|100|pc:5;cup:32
Enoki mushrooms|37|2.7|0.3|7.8|100|pc:3;large pc:5;cup:68
Maitake mushrooms|31|1.9|0.2|7|100|pc:1.1;cup:74
Portobello mushrooms|22|2.1|0.3|3.9|84|pc:84;cup:91
Shiitake mushrooms, raw|34|2.2|0.5|6.8|100|pc:19
Shiitake mushrooms, dried|296|9.6|1|75.4|100|pc:3.6
Guava|68|2.5|0.9|14.3|55|pc:55;cup:174
Chewing gum|360|0|0.3|96.7|100|pc:3
Chewing gum, sugar-free|268|0|0.4|94.8|100|pc:2
Guar gum|332|4.6|0.5|77.3|100|
Greenland halibut, raw|186|14.4|13.8|0|150|
Halibut, baked|111|22.5|1.6|0|150|
Halibut, raw|91|18.6|1.3|0|150|
Beef burger patty, grilled|270|25.8|17.8|0|150|
Black tea|1|0|0|0.3|250|cup:250
Hibiscus tea|0|0|0|0|250|cup:250
Iced tea|0|0|0|0|250|cup:250
Oolong tea|1|0|0|0.1|100|
Chamomile tea|1|0|0|0.2|250|cup:250
Green tea|1|0.2|0|0|259|cup:259
Iced green tea, unsweetened|0|0|0|0|250|cup:250
Herbal tea|1|0|0|0.2|250|cup:250
Animal crackers|446|6.9|13.8|74.1|100|pc:2.5
Marie biscuits|406|7|10.6|70.5|100|pc:5.6
Milk biscuits|446|7.6|13.8|71.7|100|pc:11
Lobster, cooked|89|19|0.9|0|150|cup:153
Lobster, raw|77|16.5|0.8|0|150|
Hummus, homemade|177|4.9|8.6|20.1|100|tbsp:15;cup:260
Lemon iced tea|45|0|0.2|10.8|286|cup:286
Fish roe, raw|143|22.3|6.4|1.5|150|tbsp:14
Ground ginger|335|9|4.2|71.6|1.8|tbsp:5.2;tsp:1.8
Ginger root, fresh|80|1.8|0.8|17.8|2.2|slice:2.2;tsp:2;cup:101
Turkey, canned|169|23.7|6.9|1.5|150|cup:143
Apples, dried|243|0.9|0.3|65.9|100|cup:91
Golden Delicious apple|57|0.3|0.1|13.6|169|pc:169;small pc:129;large pc:215;cup:115
Apple, cooked|53|0.3|0.4|13.6|100|cup:181
Apple, peeled|48|0.3|0.1|12.8|161|pc:161;small pc:132;large pc:216;cup:116
Ground lamb, grilled|283|24.8|19.6|0|150|pc:313
Ground lamb, raw|282|16.6|23.4|0|150|
Goji berries, dried|349|14.3|0.4|77.1|100|tbsp:5.6
Scrambled eggs|149|10|11|1.6|61|pc:61;tbsp:14
Duck egg|185|12.8|13.8|1.4|70|pc:70
Hard-boiled egg|155|12.6|10.6|1.1|50|pc:50;tbsp:8.5
Quail egg|158|13.1|11.1|0.4|9|pc:9
Fried egg|196|13.6|14.8|0.8|46|pc:46
Poached egg|143|12.5|9.5|0.7|50|pc:50
Kale, cooked|36|2.9|1.2|5.3|100|cup:125
Kale, raw|35|2.9|1.5|4.4|100|cup:22
Barley|354|12.5|2.3|73.5|100|cup:194
Blackberries|43|1.4|0.5|9.6|100|cup:152
Greek yogurt 2%|73|9.9|1.9|3.9|150|
Greek yogurt with fruit|106|7.3|3|12.3|150|
Strawberry Greek yogurt 0%|82|8.1|0.1|12.1|150|
Frozen yogurt|127|3|3.6|21.6|150|cup:184
Plain yogurt 0%|56|5.7|0.2|7.7|150|cup:259
Plain yogurt, low-fat|63|5.2|1.6|7|150|cup:259
Fruit yogurt|99|4|1.1|18.6|150|cup:259
Vanilla yogurt|85|4.9|1.2|13.8|150|cup:259
Smoked beef sticks|550|21.5|49.6|5.4|20|pc:20
Duck without skin, roasted|201|23.5|11.2|0|100|pc:100;cup:148
Duck without skin, raw|135|18.3|6|0.9|137|pc:137
Duck with skin, roasted|337|19|28.4|0|173|pc:173;cup:148
Duck with skin, raw|404|11.5|39.3|0|287|pc:287
Dulce de leche|315|6.8|7.3|55.4|100|tbsp:19
Kaiser roll, plain|293|9.9|4.3|52.7|57|pc:57
Cocoa powder|228|19.6|13.7|57.9|100|tbsp:5.4;cup:91
Hot cocoa with milk|77|3.5|2.3|10.7|264|cup:264
Instant cocoa mix|398|6.7|4|83.7|100|
Cauliflower, cooked|23|1.8|0.5|4.1|100|cup:131
Cauliflower, frozen, cooked|19|1.6|0.2|3.8|100|cup:190
Cauliflower, raw|25|1.9|0.3|5|100|head:265;cup:113
Green cauliflower (romanesco)|31|3|0.3|6.1|100|head:325;cup:68
Kohlrabi, cooked|29|1.8|0.1|6.7|100|cup:174
Kohlrabi, raw|27|1.7|0.1|6.2|16|slice:16;cup:143
Squid, fried|175|17.9|7.5|7.8|150|
Squid, raw|92|15.6|1.4|3.1|150|
Capers|23|2.4|0.9|4.9|100|tbsp:8.6
Cabbage, cooked|23|1.3|0.1|5.5|100|cup:158
Cabbage, raw|25|1.3|0.1|5.8|100|leaf:33;cup:94
Red cabbage, cooked|29|1.5|0.1|6.9|100|leaf:22;cup:158
Red cabbage, raw|31|1.4|0.2|7.4|100|leaf:23;cup:94
Napa cabbage, raw|16|1.2|0.2|3.2|100|cup:80
Savoy cabbage, raw|27|2|0.1|6.1|100|cup:74
Starfruit|31|1|0.3|6.7|91|pc:91;small pc:70;large pc:124;cup:139
Artichoke, cooked|53|2.9|0.3|11.9|120|pc:120;cup:178
Artichoke, raw|47|3.3|0.1|10.5|128|pc:128
Cardamom|311|10.8|6.7|68.5|2|tbsp:5.8;tsp:2
Pork shoulder blade, lean, raw|132|18.7|5.7|0|258|steak:258
Pork shoulder blade, braised|267|25.1|17.7|0|185|steak:185
Pork shoulder blade, grilled|259|25.6|16.6|0|169|steak:169
Pork shoulder blade, raw|186|17.4|12.4|0|288|steak:288
Carp, baked|162|22.9|7.2|0|170|fillet:170
Carp, raw|127|17.8|5.6|0|218|fillet:218
Barley groats (pearl barley), dry|352|9.9|1.2|77.7|60|cup:211
Pearl barley, cooked|123|2.3|0.4|28.2|150|cup:166
Cornmeal|370|7.1|1.8|79.5|100|cup:166
Whole-grain cornmeal|362|8.1|3.6|76.9|100|cup:129
Semolina (farina), dry|369|10.6|0.5|78|60|tbsp:11;cup:186
Corn grits, cooked with water|71|1.7|0.5|14.8|100|tbsp:16;cup:272
Chestnuts, roasted|245|3.2|2.2|53|30|cup:151
Chestnuts, raw|196|1.6|1.2|44.2|30|
Decaf coffee|0|0.1|0|0|250|cup:250
Iced coffee with milk (drink)|71|2|1.4|12.6|277|cup:277
Grain coffee substitute|6|0.1|0|1.3|254|cup:254
Grain coffee substitute, powder|360|6|2.5|78.4|100|tsp:3
Caviar|264|24.6|17.9|4|150|tbsp:16
Fruitcake slice|324|2.9|9.1|61.6|43|pc:43
Fruitcake|311|5.2|10.2|51.5|50|pc:50
Sausage, grilled|337|12.4|29.7|5|100|pc:367
Sausage, fried|333|12.4|29.4|4.8|100|pc:370
Smoked pork sausage|309|12|28.2|0.9|68|pc:68
Smoked pork and beef sausage|301|12.1|26.6|2|100|
Vegetarian sausage|255|20.3|18.2|8.1|25|pc:25;slice:28
Pork sausage, fried|325|18.5|27.2|1.4|27|pc:27
Pork sausage, raw|288|15.4|24.8|0.9|25|pc:25
Italian sausage, cooked|324|18.4|26.4|1.9|87|pc:87
Italian sausage, raw|290|13.9|24.3|3|101|pc:101
Smoked turkey and beef sausage|226|13.1|17.6|3.9|100|
Turkey sausage, fried|196|23.9|10.4|0|100|
Turkey sausage, raw|155|18.8|8.1|0.5|100|
Vienna sausages, canned|230|10.5|19.4|2.6|100|pc:16
Mung bean sprouts|30|3|0.2|5.9|100|cup:110
Alfalfa sprouts|23|4|0.7|2.1|100|tbsp:3;cup:35
Lentil sprouts|106|9|0.6|22.1|100|cup:81
Soybean sprouts|122|13.1|6.7|9.6|100|cup:74
Kimchi|15|1.1|0.5|2.4|100|cup:158
Clementines|47|0.8|0.1|12|74|pc:74
Meatballs, frozen|286|14.4|22.2|8.1|100|
Vegetarian meatballs|197|21|9|8|100|cup:152
Caraway seeds|333|19.8|14.6|49.9|2.1|tbsp:6.7;tsp:2.1
Fresh coconut|354|3.3|33.5|15.2|30|pc:397;cup:85
Coconut macaroons|460|3|22.6|61.2|100|
Fruit cocktail, canned|70|0.5|0.1|18.8|100|cup:226
Cilantro (leaves)|23|2.1|0.5|3.7|100|cup:17
Coriander seeds|298|12.4|17.8|55|1.8|tbsp:5;tsp:1.8
Quinoa, uncooked|368|14.1|6.1|64.2|60|cup:180
Quinoa, cooked|120|4.4|1.9|21.3|150|cup:195
Hemp hearts|553|31.6|48.8|8.7|30|tbsp:10
Corned beef, canned|250|27.1|14.9|0|21|slice:21
Fennel bulb|31|1.2|0.2|7.3|100|cup:92
Fennel seeds|345|15.8|14.9|52.3|2|tbsp:5.8;tsp:2
Dill, fresh|43|3.5|1.1|7|100|cup:9.4
Dill, dried|253|20|4.4|55.8|1|tbsp:3.1;tsp:1
Bouillon cube|198|14.6|4.7|23.5|100|pc:4.8
Veal chop, grilled|159|29.8|4.4|0.1|153|chop:153
Pork chop, fried (no breading)|238|27.6|13.3|0|172|chop:172
Bone-in pork chop, raw (meat only)|127|22|3.7|0|178|chop:178
Crab cakes|155|20.2|7.5|0.5|60|pc:60
Crab, cooked|83|17.9|0.7|0|150|cup:125
Crab, raw|87|18.1|1.1|0|150|
Butter crackers (Ritz type)|510|6.6|26.4|61.3|100|pc:3.2;cup:55
Graham crackers|430|6.7|10.6|77.7|100|pc:15;large pc:14;cup:89
Whole wheat crackers|398|7.1|10.7|68.2|100|
Wheat crackers|455|7.3|16.4|70.7|100|
Rye crackers|427|10.6|14.1|69.5|100|pc:4.6;cup:99
Rice crackers|416|10|5|82.6|100|
Cheese crackers|489|10.9|22.7|59.4|100|pc:1;cup:66
Saltine crackers|418|9.5|8.6|74|100|pc:3;cup:74
Multigrain crackers|482|7.1|20.4|67.6|100|
Water crackers|384|7.1|7.1|72.8|100|
Chocolate hazelnut spread|539|5.4|29.7|62.4|100|
Baked custard|104|5|4.6|11|100|cup:298
Cream of mushroom soup, canned|39|0.7|2.6|3.3|262|cup:262
Shrimp, cooked|119|22.8|1.7|1.5|150|pc:5.5
Breaded shrimp, fried|242|21.4|12.3|11.5|150|pc:7.5
Shrimp, raw|85|20.1|0.5|0|150|
Shrimp, canned|100|20.4|1.4|0|150|pc:3.2;cup:135
Peanut brittle|486|7.6|19|71.2|100|
Rabbit, stewed|206|30.4|8.4|0|299|pc:299
Rabbit, roasted|197|29.1|8.1|0|150|pc:313
Rabbit, raw|136|20.1|5.5|0|150|
Caramels|382|4.6|8.1|77|100|pc:10
Shortbread cookies|514|5.4|26.2|63.8|100|pc:12
Beef barley soup|52|2.8|1|7.9|220|cup:220
Apple crisp|161|1.8|3.4|30.8|100|cup:298
Corn, frozen, cooked|81|2.5|0.7|19.3|100|cup:174
Sweet corn, cooked|96|3.4|1.5|21|89|pc:89;cup:157
Sweet corn, raw|86|3.3|1.4|18.7|143|pc:143;cup:153
Corn with peppers, canned|75|2.3|0.6|18.2|100|cup:240
Corn, canned|67|2.3|1.2|14.3|100|cup:173
Cumin|375|17.8|22.3|44.2|2.1|tbsp:6;tsp:2.1
Chicken meat without skin, stewed|177|27.3|6.7|0|157|pc:157;tbsp:8.7;cup:148
Chicken meat without skin, roasted|190|28.9|7.4|0|146|pc:146;tbsp:8.7;cup:148
Chicken meat without skin, fried|219|30.6|9.1|1.7|155|pc:155;cup:148
Chicken meat without skin, raw|119|21.4|3.1|0|197|pc:197
Breaded chicken, fried|289|22.5|17.4|9.4|280|pc:280
Chicken, canned|165|21.8|8|0|150|
Chicken with skin, stewed|219|24.7|12.6|0|200|pc:200;cup:148
Chicken with skin, roasted|239|27.3|13.6|0|150|pc:356;cup:148
Chicken with skin, raw|215|18.6|15.1|0|276|pc:276
Chanterelles, raw|32|1.5|0.5|6.9|100|pc:5.4;cup:57
Turmeric|312|9.7|3.2|67.1|3|tbsp:9.4;tsp:3
Couscous, dry|376|12.8|0.6|77.4|60|cup:183
Couscous, cooked|112|3.8|0.2|23.2|150|cup:166
Sea bass, raw|97|17.7|2.3|0|159|fillet:159
Lemonade|40|0.1|0|10.4|261|cup:261
Lychee|66|0.8|0.4|16.5|100|pc:9.6;cup:201
Eye of round, roasted|163|29.9|3.9|0|150|pc:330
Eye of round, raw|121|23.4|3|0|140|steak:140
Coffee liqueur|308|0.1|0.3|32.2|59|50 ml shot:59
Coffee cream liqueur|327|2.8|15.7|20.9|53|50 ml shot:53
Lime|30|0.7|0.2|10.5|67|pc:67
Bay leaf|313|7.6|8.4|75|0.6|tbsp:1.8;tsp:0.6
Beet greens, raw|22|2.2|0.1|4.3|100|leaf:32;cup:40
Grape leaves|93|5.6|2.1|17.3|100|leaf:3;cup:15
Chocolate ice cream|216|3.8|11|28.2|100|cup:139
Chocolate soft serve|222|4.1|13|22.2|100|cup:182
Ice cream sandwich|237|4.3|8.6|37.1|100|
Chocolate-coated ice cream bar|331|4.1|24.1|24.5|50|pc:50
Ice cream bar with nuts|303|5.6|25.8|11.9|100|
Strawberry ice cream|192|3.2|8.4|27.6|100|cup:139
Vanilla ice cream|207|3.5|11|23.6|100|
Vanilla ice cream, light|180|4.8|4.8|29.5|100|
Ice pops|79|0|0.2|19.2|100|
Beef tallow|854|1.5|94|0|150|
Pork shoulder, lean, raw|148|19.6|7.1|0|150|
Pork shoulder, roasted|292|23.3|21.4|0|150|cup:143
Pork shoulder, raw|236|17.2|18|0|150|
Beef chuck roast, braised|214|34.7|7.4|0|150|
Beef chuck, braised|253|31.1|13.3|0|191|pc:191
Beef chuck, raw|132|22.1|4.2|0|150|
Beef chuck with fat, braised|334|27.2|24.1|0|235|pc:235
Sockeye salmon, baked|156|26.5|5.6|0|150|
Sockeye salmon, raw|131|22.2|4.7|0|150|
Wild salmon, baked|182|25.4|8.1|0|150|
Wild salmon, raw|142|19.8|6.3|0|150|
Farmed salmon, baked|206|22.1|12.3|0|150|
Farmed salmon, raw|208|20.4|13.4|0|150|
Smoked salmon|117|18.3|4.3|0|150|cup:144
Smoked salmon (lox)|117|18.3|4.3|0|150|
Salmon, canned|138|23.1|5|0|150|
Matzo|395|10|1.4|83.7|100|
Mahi-mahi, raw|85|18.5|0.7|0|204|fillet:204
Marjoram|271|12.7|7|60.6|0.6|tbsp:1.7;tsp:0.6
Mayonnaise, reduced fat|238|0.4|22.2|9.2|15|tbsp:15
Mayonnaise, light|158|0.7|10|16.4|100|
Poppy seeds|525|18|41.6|28.1|2.8|tbsp:8.8;tsp:2.8
Carob flour|222|4.6|0.7|88.9|60|tbsp:6;cup:109
Bread flour|361|12|1.7|72.5|60|cup:145
Buckwheat flour|335|12.6|3.1|70.6|60|cup:127
Millet flour|382|10.8|4.2|75.1|60|cup:126
Corn flour|361|6.9|3.9|76.8|60|cup:124
Corn flour (masa)|363|8.5|3.7|76.6|60|cup:120
Oat flour|404|14.7|9.1|65.7|60|cup:110
Whole wheat flour|332|9.6|1.9|74.5|60|
Brown rice flour|363|7.2|2.8|76.5|60|cup:167
Cake flour|362|8.2|0.9|78|60|cup:145
Chickpea flour|387|22.4|6.7|57.8|60|cup:97
Potato flour|357|6.9|0.3|83.1|60|cup:169
Light rye flour|357|9.8|1.3|76.7|60|cup:108
Dark rye flour|325|15.9|2.2|68.6|60|cup:135
Medium rye flour|349|10.9|1.5|75.4|60|cup:108
Gluten-free pasta, cooked|179|3.2|1|38|150|cup:149
Chow mein noodles|471|10.9|21.2|63.6|100|cup:59
Homemade egg pasta, cooked|130|5.3|1.7|23.5|150|
Egg noodles, dry|384|14.2|4.4|71.3|60|cup:40
Egg noodles, cooked|138|4.5|2.1|25.2|150|cup:169
Gluten-free corn pasta, dry|357|7.5|2.1|79.3|60|cup:111
Gluten-free corn pasta, cooked|126|2.6|0.7|27.9|150|cup:148
Whole wheat pasta, cooked|149|6|1.7|30.1|150|cup:124
Rice noodles, dry|364|6|0.6|80.2|60|
Rice noodles, cooked|108|1.8|0.2|24|150|cup:186
Soba noodles, dry|336|14.4|0.7|74.6|60|
Soba noodles, cooked|99|5.1|0.1|21.4|150|cup:120
Glass noodles (mung bean)|351|0.2|0.1|86.1|100|cup:148
Somen noodles, cooked|131|4|0.2|27.5|150|cup:186
Fresh pasta|288|11.3|2.3|54.7|100|
Fresh pasta, cooked|131|5.2|1.1|24.9|150|
Spinach pasta, dry|372|13.3|1.6|74.8|60|
Atlantic mackerel, baked|262|23.9|17.8|0|88|fillet:88
Mackerel, baked|201|25.7|10.1|0|176|fillet:176
Mackerel, salted|305|18.5|25.1|0|80|pc:80;cup:144
Mackerel, raw|205|18.6|13.9|0|112|fillet:112
Mackerel, canned|156|23.2|6.3|0|150|cup:201
Raspberries, frozen|56|1.1|0.8|12.6|100|cup:148
Clams, cooked|148|25.6|1.9|5.1|150|pc:9.5
Clams, raw|86|14.7|1|3.6|150|pc:14;small pc:9;large pc:20;cup:240
Mussels, cooked|172|23.8|4.5|7.4|150|
Mussels, raw|86|11.9|2.2|3.7|150|pc:16;small pc:10;large pc:20;cup:158
Mandarin oranges, canned|38|0.8|0|9.4|100|cup:200
Mango, dried|319|2.5|1.2|78.6|100|
Passion fruit|97|2.2|0.7|23.4|100|pc:18;cup:249
Carrots, cooked|35|0.8|0.2|8.2|46|pc:46;tbsp:9.7;cup:165
Carrots, frozen, cooked|37|0.6|0.7|7.7|100|cup:154
Carrots, raw|41|0.9|0.2|9.6|61|pc:61;small pc:50;large pc:72;slice:3
Carrots, canned|25|0.6|0.2|5.5|2.8|slice:2.8;cup:154
Baby carrots|35|0.6|0.1|8.2|100|pc:10;large pc:15
Margarine 40% fat|401|0.3|44.5|0|100|
Soft margarine spread|606|0.1|68.3|0.6|14|tbsp:14
Margarine, light|349|0.2|38|1.5|100|tsp:4.8;cup:245
Stick margarine|717|0.2|80.7|0.7|14|tbsp:14
Orange marmalade|246|0.3|0|66.3|100|tbsp:20;cup:338
Almond paste (marzipan)|458|9|27.7|47.8|30|cup:240
Buttermilk, whole|62|3.2|3.3|4.9|259|cup:259
Clarified butter (ghee)|900|0|100|0|100|
Butter, light|499|3.3|55.1|0|14|tbsp:14
Almond butter|614|21|55.5|18.8|16|tbsp:16;cup:264
Butter, unsalted|717|0.8|81.1|0.1|113|pc:113;tbsp:14;cup:240
Peanut butter, smooth|598|22.2|51.4|22.3|16|tbsp:16;cup:273
Peanut butter, reduced fat|520|25.9|34|35.6|18|tbsp:18
Peanut butter, chunky|589|24.1|49.9|21.6|16|tbsp:16;cup:273
Sunflower seed butter|617|17.3|55.2|23.3|16|tbsp:16
Cashew butter|587|17.6|49.4|27.6|16|tbsp:16
Molasses|290|0|0.1|74.7|100|cup:356
Cantaloupe|34|0.8|0.2|8.2|100|wedge:102;cup:187
Honeydew melon|36|0.5|0.1|9.1|100|wedge:125;cup:180
Ground pork, cooked|297|25.7|20.8|0|150|
Ground pork, raw|263|16.9|21.2|0|150|
Ground turkey, cooked|203|27.4|10.4|0|82|pc:82
Ground turkey, raw|148|19.7|7.7|0|114|pc:114
Ground chicken, cooked|189|23.3|10.9|0|150|
Ground chicken, raw|143|17.4|8.1|0|150|
Mixed nuts, roasted|607|19.5|53.5|22.4|30|cup:138
Trail mix|462|13.8|29.4|44.9|100|cup:158
Trail mix with chocolate|484|14.2|31.9|44.9|100|cup:154
Mixed vegetables, frozen, cooked|65|2.9|0.1|13.1|100|cup:192
Mixed vegetables, canned|49|2.6|0.2|9.3|100|cup:172
Mint, dried|285|19.9|6|52|0.5|tbsp:1.6;tsp:0.5
Mint, fresh|70|3.8|0.9|14.9|100|tbsp:1.6
Almonds, blanched|590|21.4|52.5|18.7|30|tbsp:9.1;cup:153
Almonds, roasted|598|21|52.5|21|30|cup:146
Sugar-coated almonds|465|10|17.9|68.3|100|pc:3.5
Honey roasted almonds|594|18.2|49.9|27.9|30|cup:152
Minestrone, canned|34|1.8|1|4.7|255|cup:255
Pollock, baked|118|24.9|1.3|0|150|
Pollock, raw|92|19.4|1|0|150|
Miso|198|12.8|6|25.4|100|tbsp:17;cup:291
Milk 1%|42|3.4|1|5|258|cup:258
Chocolate milk|83|3.2|3.4|10.3|264|cup:264
Coconut milk, fresh|230|2.3|23.8|5.5|254|tbsp:15;cup:254
Coconut milk, canned|197|2|21.3|2.8|239|tbsp:15;cup:239
Goat milk|69|3.6|4.1|4.5|258|cup:258
Skim milk|35|3.4|0.2|4.9|259|cup:259
Skim milk powder|362|36.2|0.8|52|127|cup:127
Whole milk powder|496|26.3|26.7|38.4|135|cup:135
Dandelion greens|45|2.7|0.7|9.2|100|cup:58
Apricot|48|1.4|0.4|11.1|100|cup:164
Mulberries|43|1.4|0.4|9.8|100|pc:1.5;cup:148
Beef brisket, braised|218|29.8|10.1|0|264|pc:264
Beef brisket, raw|157|20.7|7.4|0.6|150|
Fresh mozzarella|299|22.2|22.1|2.4|28|slice:28;cup:118
Shredded mozzarella|295|23.8|19.8|5.6|28|slice:28;cup:139
Low-moisture mozzarella (for pizza)|318|21.6|24.6|2.5|30|
English muffin|223|8.7|2|44.8|57|pc:57
Blueberry muffin|375|4.5|16.1|53|113|pc:113;small pc:66;large pc:139
Chocolate mousse|225|4.1|16|16.1|100|
Applesauce, unsweetened|42|0.2|0.1|11.3|100|cup:258
Applesauce, sweetened|68|0.2|0.2|17.5|100|cup:260
Naan|291|9.6|5.7|50.4|90|pc:90
Whole wheat naan|286|10.2|6.7|46.2|106|pc:106
Tortilla chips|472|7.1|20.7|67.8|100|
Nacho cheese tortilla chips|519|7.4|27.4|60.8|100|
Apple pie filling|100|0.1|0.1|26.1|100|
Cherry pie filling|115|0.4|0.1|28|100|
Energy drink, sugar-free|4|0.4|0|0.4|254|cup:254
Lemon-lime soda|41|0.1|0|10.4|260|cup:260
Almond milk, unsweetened|15|0.4|1|1.3|277|cup:277
Almond milk, sweetened|38|0.4|1|6.6|254|cup:254
Fruit punch|48|0|0|12|262|cup:262
Rice milk|47|0.3|1|9.2|254|cup:254
Soy milk|45|2.9|2|3.5|257|cup:257
Cranberry juice drink|52|0|0.3|12.2|286|cup:286
Parsley, fresh|36|3|0.8|6.3|100|tbsp:3.8;cup:63
Nectarine|44|1.1|0.3|10.6|142|pc:142;small pc:129;large pc:156;cup:151
Pork kidneys, raw|100|16.5|3.2|0|150|
Beef kidneys, raw|99|17.4|3.1|0.3|150|
Chicken leg with skin, stewed|220|24.2|12.9|0|75|pc:75;leg:125;cup:148
Chicken leg with skin, roasted|184|24|9|0|133|thigh:133;drumstick:91;leg:258
Chicken leg with skin, raw|214|16.4|15.9|0.2|185|thigh:185;drumstick:111;leg:344
Nori (seaweed)|35|5.8|0.3|5.1|100|tbsp:5
Pig's feet, cooked|238|21.9|16.1|0|150|
Pig's feet, raw|212|23.2|12.6|0|150|
Nougat with almonds|398|3.3|1.7|92.4|100|pc:14
Balsamic vinegar|88|0.5|0|17|5.3|tbsp:16;tsp:5.3;cup:269
Apple cider vinegar|21|0|0|0.9|5|tbsp:15;tsp:5;cup:253
Distilled vinegar|18|0|0|0|5|tbsp:15;tsp:5;cup:251
Wine vinegar|19|0|0|0.3|5|tbsp:15;tsp:5;cup:253
Whey protein powder|352|78.1|1.6|6.2|100|cup:102
Whey protein isolate powder|359|58.1|1.2|29.1|100|scoop:29
Soy protein powder|388|55.6|5.6|28.9|100|scoop:45
Dill pickles|12|0.5|0.3|2.4|35|pc:35;large pc:135;slice:7;cup:151
Cucumber, peeled|10|0.6|0.2|2.2|201|pc:201;small pc:158;large pc:280;slice:7
Cucumber with peel|15|0.7|0.1|3.6|100|cup:110
Ocean perch, baked|117|24.9|1.2|0|46|fillet:46
Freshwater perch, baked|146|24.2|4.7|0|62|fillet:62
Freshwater perch, raw|114|18.9|3.7|0|79|fillet:79
Ocean perch, raw|91|19.4|0.9|0|60|fillet:60
Okra, raw|33|1.9|0.2|7.5|100|cup:106
Peanut oil|884|0|100|0|14|tbsp:14;tsp:4.5;cup:228
Coconut oil|892|0|99.1|0|14|tbsp:14;tsp:4.5;cup:230
Corn oil|900|0|100|0|14|tbsp:14;tsp:4.5;cup:230
Flaxseed oil|884|0.1|100|0|14|tbsp:14;cup:230
Sesame oil|884|0|100|0|14|tbsp:14;tsp:4.5;cup:230
Sunflower oil|884|0|100|0|14|tbsp:14;tsp:4.5;cup:230
Avocado oil|884|0|100|0|14|tbsp:14;tsp:4.5;cup:230
Black olives|116|0.8|10.9|6|100|pc:3.2;large pc:4.4;tbsp:8.4
Green olives|145|1|15.3|3.8|100|pc:2.7
Omelet|154|10.6|11.7|0.6|61|pc:61;tbsp:15
Orange soda|48|0|0|12.3|262|cup:262
Grape soda|43|0|0|11.2|262|cup:262
Oregano|265|9|4.3|68.9|1|tsp:1
Spelt, dry|338|14.6|2.4|70.2|60|cup:184
Spelt, cooked|127|5.5|0.8|26.4|150|cup:205
Brazil nuts|659|14.3|67.1|11.7|30|cup:141
Hazelnuts, roasted|646|15|62.4|17.6|30|
Macadamia nuts|718|7.9|75.8|13.8|30|cup:142
Cashews, roasted|574|15.3|46.4|32.7|30|tbsp:8.6;cup:145
Pecans|691|9.2|72|13.9|30|cup:115
Black walnuts|619|24.1|59.3|9.6|30|tbsp:7.8;cup:132
Pine nuts|673|13.7|68.4|13.1|30|cup:143
Chocolate-covered peanuts|519|13.1|33.5|49.7|100|cup:157
Peanuts, dry roasted|587|24.4|49.7|21.3|100|cup:154
Peanuts, oil roasted|599|28|52.5|15.3|100|cup:152
Peanuts, raw|567|25.8|49.2|16.1|100|cup:154
Octopus, cooked|164|29.8|2.1|4.4|150|
Octopus, raw|82|14.9|1|2.2|150|
Oysters, raw|51|5.7|1.7|2.7|150|pc:14;cup:262
Oat bran|246|17.3|7|66.2|100|cup:99
Wheat bran|216|15.6|4.2|64.5|100|cup:61
Oats|389|16.9|6.9|66.3|100|cup:165
Elderberries|73|0.7|0.5|18.4|100|cup:153
Candied fruit|322|0.3|0.1|82.7|100|
Oatmeal made with water|71|2.5|1.5|12|100|tbsp:15;cup:247
Pork tongue, braised|271|24.1|18.6|0|231|pc:231
Pork tongue, raw|225|16.3|17.2|0|150|
Beef tongue, cooked|284|19.3|22.3|0|150|
Beef tongue, raw|224|14.9|16.1|3.7|150|
Plain cake donut|434|5.3|24.9|47.1|52|pc:52
Glazed yeast donut|421|6.1|22.7|47.9|100|pc:13;large pc:122
French cruller|412|3.1|18.3|59.5|100|
Cream-filled donut|361|6.4|24.5|30|85|pc:85
Jelly donut|340|5.9|18.7|39|85|pc:85
Bok choy, cooked|12|1.6|0.2|1.8|100|cup:180
Bok choy, raw|13|1.5|0.2|2.2|100|leaf:14;cup:74
Breadsticks (grissini)|412|12|9.5|68.4|100|pc:5;cup:49
Chocolate-dipped biscuit sticks|447|10|22.5|51.1|100|
Papaya|43|0.5|0.3|10.8|157|pc:157;cup:153
Red chili pepper|40|1.9|0.4|8.8|45|pc:45;cup:158
Green chili pepper|40|2|0.2|9.5|45|pc:45;cup:158
Jalapeño pepper|29|0.9|0.4|6.5|100|pc:14;cup:95
Red bell pepper, cooked|28|0.9|0.2|6.7|100|tbsp:12;cup:143
Red bell pepper, sautéed|133|1|12.8|6.6|100|cup:112
Red bell pepper, raw|26|1|0.3|6|119|pc:119;small pc:74;large pc:164;tbsp:9.3
Paprika|282|14.1|12.9|54|2.3|tbsp:6.8;tsp:2.3
Green bell pepper, cooked|28|0.9|0.2|6.7|100|tbsp:12;cup:143
Green bell pepper, sautéed|116|0.8|11.8|4.2|100|cup:122
Green bell pepper, raw|20|0.9|0.2|4.6|119|pc:119;small pc:74;large pc:164;slice:2.7
Yellow bell pepper|27|1|0.2|6.3|186|pc:186;slice:5.2
Grated Parmesan|420|28.4|27.8|13.9|30|tbsp:5;cup:106
Hot dog sausages|290|10.3|25.8|4.2|100|
Hot dog sausages, boiled|298|10.3|26.3|5|50|pc:50
Vegetarian hot dogs|233|19.6|13.7|7.7|70|pc:70;cup:148
Pork hot dogs|269|12.8|23.7|0.3|76|pc:76
Turkey hot dogs|223|12.2|17.3|3.8|45|pc:45
Chicken hot dogs|223|15.5|16.2|2.7|45|pc:45
Parsnip, cooked|71|1.3|0.3|17|100|cup:165
Parsnip, raw|75|1.2|0.3|18|100|cup:141
Beef pastrami|147|21.8|5.8|0.4|28|slice:28
Turkey pastrami|139|16.3|6.2|3.3|28|slice:28
Goose liver pâté|462|11.4|43.8|4.7|100|tbsp:13
Pâté, canned|319|14.2|28|1.5|100|tbsp:13
Chicken liver pâté|201|13.4|13.1|6.5|100|tbsp:13
Liverwurst|326|14.1|28.5|2.2|18|slice:18
Pecorino Romano|387|31.8|26.9|3.6|100|
Bamboo shoots, raw|27|2.6|0.3|5.2|100|cup:160
Bamboo shoots, canned|19|1.7|0.4|3.2|100|cup:138
Persimmon|70|0.6|0.2|18.6|168|pc:168
Pumpkin seeds, roasted|574|29.8|49|14.7|30|cup:125
Pumpkin seeds in shell, roasted|446|18.6|19.4|53.8|30|cup:68
Pesto|418|9.8|37.6|10.1|100|cup:266
Marshmallows|318|1.8|0.2|81.3|100|cup:53
Cremini mushrooms, raw|22|2.5|0.1|4.3|20|pc:20;cup:92
White mushrooms, cooked|28|2.2|0.5|5.3|100|pc:12;tbsp:9.8;cup:165
White mushrooms, fried|26|3.6|0.3|4|100|cup:114
White mushrooms, raw|22|3.1|0.3|3.3|6|pc:18;small pc:10;large pc:23;slice:6
White mushrooms, canned|25|1.9|0.3|5.1|4|pc:12;small pc:7;large pc:16;slice:4
Rye crispbread|366|7.9|1.3|82.2|100|pc:10;cup:58
White pepper|296|10.4|2.1|68.6|2.4|tbsp:7.1;tsp:2.4
Cayenne pepper|318|12|17.3|56.6|1.8|tbsp:5.3;tsp:1.8
Black pepper|251|10.4|3.3|64|2.3|tbsp:6.9;tsp:2.3
Gingersnaps|416|5.6|9.8|76.9|100|pc:7;large pc:32
Rotisserie turkey breast|112|13.5|3|7.7|100|
Turkey breast, roasted|147|30.1|2.1|0|150|
Turkey breast, raw|114|23.7|1.5|0.1|150|
Duck breast without skin|140|27.6|2.5|0|44|pc:44;breast:190;cup:184
Duck breast with skin, roasted|202|24.5|10.8|0|56|pc:56;breast:240
Chicken breast, braised|157|32.1|3.2|0|181|pc:181
Chicken breast, boiled|151|29|3|0|57|pc:57;breast:190;cup:148
Chicken breast, grilled|151|30.5|3.2|0|196|pc:196
Chicken breast, fried|187|33.4|4.7|0.5|52|pc:52;breast:172
Breaded chicken breast, fried|260|24.8|13.2|9|168|pc:168;breast:140
Chicken breast with skin, roasted|197|29.8|7.8|0|58|pc:58;breast:196;cup:148
Chicken breast with skin, raw|172|20.9|9.2|0|174|breast:174
Parsley, dried|292|26.6|5.5|50.6|0.5|tbsp:1.6;tsp:0.5
Quince|57|0.4|0.1|15.3|92|pc:92
Piña colada|174|0.4|1.9|22.7|265|cup:265
Pistachios, roasted|572|21.1|45.8|28.3|30|cup:130
Pita bread|275|9.1|1.2|55.7|60|pc:60
Whole wheat pita|262|9.8|1.7|55.9|64|pc:64
Beer|43|0.5|0|3.5|502|0.5 l bottle:502;cup:251
Non-alcoholic beer|37|0.2|0.1|8.1|501|0.5 l bottle:501;cup:250
Light beer|29|0.2|0|1.6|499|0.5 l bottle:499;cup:249
Strong beer|58|0.9|0|0.3|517|0.5 l bottle:517;cup:259
Hash browns, fried|265|3|12.5|35.1|100|cup:165
Haddock, raw|74|16.3|0.5|0|193|fillet:193
Haddock, baked|90|20|0.6|0|150|fillet:150
Instant oats|362|11.9|6.9|69.5|60|
Pork jowl|655|6.4|69.6|0|150|
Smoked turkey drumstick|200|27.9|9.8|0|150|
Turkey drumstick, roasted|139|30.1|2.1|0|206|drumstick:206
Turkey drumstick, raw|109|23.7|1.5|0.1|150|drumstick:337
Chicken drumstick without skin, stewed|169|27.5|5.7|0|28|pc:28;drumstick:46;cup:169
Chicken drumstick without skin, roasted|155|24.2|5.7|0|96|drumstick:96
Chicken drumstick without skin, fried|195|28.6|8.1|0|25|pc:25;drumstick:42
Chicken drumstick without skin, raw|116|19.4|3.7|0|130|drumstick:130
Breaded chicken drumstick|268|21.9|15.8|8.3|43|pc:43;drumstick:72
Chicken drumstick with skin, roasted|191|23.4|10.2|0|105|drumstick:105
Beef tenderloin steak, grilled|198|30.7|8.3|0|119|steak:119
Beef tenderloin, roasted|177|27.5|7.5|0|150|
Beef tenderloin, raw|139|21.9|5.7|0|170|steak:170
Turkey breast, sliced|106|14.8|3.8|2.2|16|slice:16
Oven-roasted chicken breast slices|79|16.8|0.4|2.2|100|
Rotisserie chicken breast slices|98|17.4|1.9|2.9|12|slice:12
Pork tenderloin, roasted|143|26.2|3.5|0|150|pc:333
Pork tenderloin, raw|109|20.9|2.2|0|150|
Chocolate topping|350|4.6|8.9|62.9|100|tbsp:19;cup:321
Tomato, stewed|18|0.9|0.1|4|123|pc:123;cup:254
Green tomato|23|1.2|0.2|5.1|123|pc:123;small pc:91;large pc:182;slice:20
Yellow tomato|15|1|0.3|3|212|pc:212;cup:147
Homemade stewed tomatoes|79|2|2.7|13.1|100|cup:107
Diced tomatoes, canned|32|1.6|0.3|7.3|100|cup:256
Sun-dried tomatoes|258|14.1|3|55.8|100|pc:2;cup:57
Sun-dried tomatoes in oil|213|5.1|14.1|23.3|100|pc:3;cup:116
Stewed tomatoes, canned|26|0.9|0.2|6.2|100|cup:269
Air-popped popcorn|387|12.9|4.5|77.8|100|cup:8.5
Homemade popcorn popped in oil|500|9|28.1|58.1|100|cup:8.5
Caramel popcorn|431|3.8|12.8|79.1|100|
Salted popcorn|500|9|28.1|57.2|100|cup:12
Microwave popcorn, butter|535|8.4|30.2|57.3|100|cup:8.3
Leek, cooked|31|0.8|0.2|7.6|124|pc:124;cup:110
Leek, raw|61|1.5|0.3|14.2|89|pc:89;slice:6;cup:94
Portobello mushrooms, grilled|29|3.3|0.6|4.4|100|cup:128
Dried currants|290|3.4|0.2|77|100|cup:152
Apple butter|173|0.4|0.3|42.5|100|tbsp:17;cup:298
Soft pretzel|338|8.2|3.1|69.4|115|pc:115;small pc:62;large pc:143
Hard pretzels, salted|384|10|2.9|80.4|100|
Beef shank, cooked|201|33.7|6.4|0|170|pc:170
Beef shank, raw|128|21.8|3.9|0|150|
Tomato puree|38|1.6|0.2|9|100|cup:264
Scallops, cooked|111|20.5|0.8|5.4|150|
Scallops, raw|69|12.1|0.5|3.2|30|pc:30
Fruit leather|359|1|2.7|82.8|100|
Quail, cooked|227|25.1|14.1|0|150|
Quail, raw|192|19.6|12.1|0|150|
Taco seasoning|322|4.5|0|58|2.9|tsp:2.9
Farmed trout, baked|168|23.8|7.4|0|71|fillet:71
Farmed trout, raw|141|19.9|6.2|0|79|fillet:79
Trout, baked|190|26.6|8.5|0|62|fillet:62
Trout, raw|148|20.8|6.6|0|79|fillet:79
Pumpernickel bread|250|8.7|3.1|47.5|26|slice:26
Pumpkin puree, canned|34|1.1|0.3|8.1|100|cup:259
Mashed potatoes with milk and butter|113|1.9|4.2|16.8|100|cup:222
Rhubarb|21|0.9|0.2|4.5|100|stalk:51;cup:129
Radicchio|23|1.4|0.2|4.5|100|leaf:8;cup:42
Ricotta|150|7.5|10.2|7.3|30|cup:262
Ricotta, light|138|11.4|7.9|5.1|30|cup:262
Chocolate-covered raisins|390|4.1|14.8|68.4|100|cup:190
Golden raisins|301|3.3|0.2|80|100|cup:174
Roquefort|369|21.5|30.6|2|30|
Beef top loin, raw|163|22.4|8.2|0|267|steak:267
Roast beef, sliced|115|18.6|3.7|0.6|9.3|slice:9.3
Lamb's lettuce (corn salad)|21|2|0.4|3.6|100|cup:59
Ice cream cone, sugar|254|3|14|28.9|100|
Rosemary, dried|331|4.9|15.2|64.1|1.2|tbsp:3.3;tsp:1.2
Rosemary, fresh|131|3.3|5.9|20.7|0.7|tbsp:1.7;tsp:0.7
Watercress|11|2.3|0.1|1.3|100|cup:36
Rum|231|0|0|0|47|50 ml shot:47
Long-grain white rice, dry|365|7.1|0.7|80|60|cup:195
Long-grain white rice, cooked|130|2.7|0.3|28.2|150|cup:167
Medium-grain white rice, dry|360|6.6|0.6|79.3|60|cup:206
Medium-grain white rice, cooked|130|2.4|0.2|28.6|150|cup:197
Instant rice, dry|380|7.8|0.9|82.3|60|cup:100
Long-grain brown rice, cooked|123|2.7|1|25.6|150|cup:213
Brown rice, cooked|112|2.3|0.8|23.5|150|cup:206
Sushi rice (short-grain), dry|358|6.5|0.5|79.2|60|cup:211
Sushi rice (short-grain), cooked|130|2.4|0.2|28.7|150|cup:197
Wild rice, dry|357|14.7|1.1|74.9|60|cup:169
Wild rice, cooked|101|4|0.3|21.3|150|cup:173
Sticky rice, dry|370|6.8|0.6|81.7|60|cup:195
Sticky rice, cooked|97|2|0.2|21.1|150|cup:184
Rice pudding|108|3.2|2.1|18.4|100|cup:182
Parboiled rice, dry|374|7.5|1|80.9|60|cup:195
Parboiled rice, cooked|123|2.9|0.4|26.1|150|cup:167
Puffed rice|402|6.3|0.5|89.8|100|cup:15
Turnip, cooked|22|0.7|0.1|5.1|100|cup:165
Turnip, raw|28|0.9|0.1|6.4|122|pc:122;small pc:61;large pc:183;slice:15
Daikon radish|18|0.6|0.1|4.1|100|pc:338;cup:123
Icicle radish|14|1.1|0.1|2.6|100|pc:17;cup:106
Sake|134|0.5|0|5|246|cup:246
Hard salami|407|22.6|33.7|1.6|10|slice:10
Italian salami|425|21.7|37|1.2|100|
Beef salami|261|12.6|22.2|1.9|26|slice:26
Red leaf lettuce|13|1.3|0.2|2.3|100|leaf:2.6;head:309;cup:30
Iceberg lettuce|14|0.9|0.1|3|100|leaf:15;head:324;cup:76
Butterhead lettuce|13|1.4|0.2|2.2|100|leaf:15;head:163;cup:58
Romaine lettuce|17|1.2|0.3|3.3|100|leaf:6;cup:50
Green leaf lettuce|15|1.4|0.1|2.9|100|leaf:4.8;head:360;cup:38
Tuna salad|187|16|9.3|9.4|150|cup:217
Potato salad|143|2.7|8.2|11.2|100|cup:264
Salsa|29|1.5|0.2|6.6|100|tbsp:18;cup:275
Pike-perch, baked|119|24.5|1.6|0|124|fillet:124
Pike-perch, raw|93|19.1|1.2|0|159|fillet:159
Anchovy, raw|131|20.4|4.8|0|150|
Sardines in oil|208|24.6|11.4|0|150|pc:12;cup:157
Sardines in tomato sauce|185|20.9|10.4|0.5|150|cup:94
Venison, raw|120|23|2.4|0|150|
Venison, roasted|158|30.2|3.2|0|150|pc:340
Boneless pork loin chops, raw|127|22.4|3.4|0|185|chop:185
Boneless pork loin, fried|172|30.5|4.6|0|142|chop:142
Pork loin, braised|204|28.6|9.1|0|80|chop:80
Pork loin, raw|143|21.4|5.7|0|106|chop:106
Pork loin with fat, roasted|248|27.1|14.7|0|89|chop:89
Pork loin with fat, raw|198|19.7|12.6|0|117|chop:117
Celeriac, cooked|27|1|0.2|5.9|100|cup:164
Celeriac, raw|42|1.5|0.3|9.2|100|cup:165
Celery, cooked|18|0.8|0.2|4|100|stalk:38;cup:158
Celery, raw|14|0.7|0.2|3|4|slice:4;stalk:64;tbsp:7.5;cup:107
Semolina (durum wheat)|360|12.7|1.1|72.8|100|cup:176
Queso fresco|299|18.1|23.8|3|30|cup:129
Colby cheese|394|23.8|32.1|2.6|28|slice:28;cup:139
Fontina cheese|389|25.6|31.1|1.6|28|slice:28;cup:139
Goat cheese, soft|264|18.5|21.1|0|30|
Goat cheese, hard|452|30.5|35.6|2.2|30|
Munster cheese|368|23.4|30|1.1|28|slice:28;cup:139
Blue cheese|353|21.4|28.7|2.3|30|cup:143
Provolone cheese|351|25.6|26.6|2.1|28|slice:28;cup:139
Swiss cheese (Emmental)|393|27|31|1.4|28|slice:28;cup:139
Processed cheese slices|371|18.1|31.8|3.7|21|slice:21;cup:148
Caraway cheese|376|25.2|29.2|3.1|30|
Hard cheese, light|173|24.4|7|1.9|28|slice:28;cup:139
Chicken hearts, cooked|185|26.4|7.9|0.1|150|pc:1;cup:153
Chicken hearts, raw|153|15.6|9.3|0.7|150|pc:1.8
Pork heart, raw|118|17.3|4.4|1.3|150|
Beef heart, cooked|165|28.5|4.7|0.1|150|
Beef heart, raw|112|17.7|3.9|0.1|150|
Cream cheese|350|6.2|34.4|5.5|100|tbsp:14;cup:245
Cream cheese, light|208|7.8|16.7|6.7|100|tbsp:15;cup:254
Cottage cheese, low-fat|81|10.4|2.3|4.8|150|cup:239
Sesame seeds|573|17.7|49.7|23.4|30|tbsp:9;cup:152
Sesame seeds, toasted|565|17|48|25.7|30|
Chocolate milkshake|119|3|2.7|21.1|240|cup:240
Vanilla milkshake|112|3.9|3|17.8|240|cup:240
Smoked whitefish|108|23.4|0.9|0|150|cup:144
Whitefish, raw|134|19.1|5.9|0|198|fillet:198
Chicken skin, roasted|462|16.6|44|0|150|
Chicken skin, raw|440|9.6|44.2|0.8|150|
Cornstarch|381|0.3|0.1|91.3|100|cup:135
Barbecue chicken wings, frozen|211|19.7|12.7|3.3|29|pc:29
Chicken wings, roasted|254|23.8|16.9|0|85|pc:85
Chicken wings, raw|191|17.5|12.8|0|107|pc:107
Breaded chicken wings|324|19.9|21.8|10.9|29|pc:29;wing:49
Turkey wing, roasted|147|30.1|2.1|0|213|wing:213
Turkey wing, raw|115|23.7|1.5|0.1|150|wing:346
Smoked turkey wing|221|27.4|12.4|0|150|
Pork rinds|544|61.3|31.3|0|100|
Pickled herring|262|14.2|18|9.6|150|pc:15;cup:148
Herring, baked|203|23|11.6|0|143|fillet:143
Herring, raw|158|18|9|0|184|fillet:184
Smoked herring (kipper)|217|24.6|12.4|0|65|fillet:65
Plum|46|0.7|0.3|11.4|66|pc:66;cup:174
Shoestring potatoes|522|6.7|34.4|53.3|100|cup:38
Sunflower seeds, roasted|619|17.2|56.8|20.6|30|cup:142
Pork back fat|857|1.8|94.2|0|150|
Lard|902|0|100|0|13|tbsp:13;cup:217
Bacon grease|897|0|99.5|0|100|tsp:4.3
Morels, raw|31|3.1|0.6|5.1|100|pc:13;cup:70
Sour cream, light|136|3.5|10.6|7.1|100|tbsp:12;cup:243
Half and half 10%|131|3.1|11.5|4.3|100|tbsp:15;cup:256
Heavy cream 36%|340|2.8|36.1|2.8|100|tbsp:15;cup:127
Coffee cream 12%|195|3|19.1|3.7|100|tbsp:15;cup:254
Coconut cream|330|3.6|34.7|6.7|30|tbsp:15;cup:254
Whipping cream 30%|292|2.2|30.9|3|100|tbsp:15;cup:127
Lentils, dry|352|24.6|1.1|63.4|60|tbsp:12;cup:203
Lentils, cooked|116|9|0.4|20.1|150|tbsp:12;cup:209
Soybeans, roasted|449|43.3|21.6|29|100|cup:98
Soybeans, dry|446|36.5|19.9|30.2|60|cup:197
Soybeans, cooked|172|18.2|9|8.4|150|tbsp:11;cup:182
Pineapple juice|53|0.4|0.1|12.9|264|cup:264
Grapefruit juice|39|0.5|0.1|9.2|196|pc:196;cup:261
Orange juice, light|21|0.2|0|5.4|254|cup:254
Tomato juice|17|0.8|0.3|3.5|257|cup:257
Grape juice|60|0.4|0.1|14.8|267|cup:267
Lemon juice|22|0.3|0.2|6.9|258|wedge:5.9;cup:258
Pomegranate juice|54|0.1|0.3|13.1|263|cup:263
Lime juice|25|0.4|0.1|8.4|256|cup:256
Cranberry juice|46|0.4|0.1|12.2|267|cup:267
Salt|0|0|0|0|6|tbsp:18;tsp:6;cup:309
Orange sherbet|144|1.1|2|30.4|66|pc:66;cup:156
Barbecue sauce|172|0.8|0.6|40.8|17|tbsp:17;cup:302
White sauce (béchamel)|72|4|2.6|8.3|100|
Caesar dressing|542|2.2|57.9|3.3|15|tbsp:15;cup:248
Horseradish sauce|503|1.1|50.9|10.1|100|tsp:5.6
Pizza sauce|54|2.2|1.1|8.7|100|cup:266
Spaghetti sauce (marinara)|50|1.4|1.6|7.4|100|
Hoisin sauce|220|3.3|3.4|44.1|16|tbsp:16
Cocktail sauce|128|1.4|1.1|28.2|100|cup:254
Honey mustard sauce|464|0.9|40.8|23.3|15|tbsp:15
Peanut sauce (satay)|257|6.3|16|22|18|tbsp:18
Oyster sauce|51|1.4|0.2|10.9|18|tbsp:18
Tomato sauce, canned|24|1.2|0.3|5.3|100|cup:259
Ranch dressing|430|1.3|44.5|5.9|15|tbsp:15
Fish sauce|35|5.1|0|3.6|18|tbsp:18
Cheese sauce|197|10.3|14.9|5.5|15|tbsp:15;cup:257
Cheese sauce, ready to eat|174|6.7|13.3|6.8|100|cup:266
Sweet and sour sauce|154|0.3|0|38.2|18|tbsp:18
Tamari soy sauce|60|10.5|0.1|5.6|18|tbsp:18;tsp:6
Sriracha|93|1.9|0.9|19.2|100|tsp:6.5
Tartar sauce|211|1|16.7|13.3|15|tbsp:15
Teriyaki sauce|89|5.9|0|15.6|18|tbsp:18;cup:304
Thousand Island dressing|379|1.1|35.1|14.6|16|tbsp:16;cup:264
Vinaigrette (oil and vinegar)|449|0|50.1|2.5|16|tbsp:16;cup:264
Italian dressing|240|0.4|21.1|12.1|15|tbsp:15;cup:248
Worcestershire sauce|77|0|0|19.2|17|tbsp:17;cup:291
Cranberry sauce|159|0.9|0.1|40.4|57|slice:57;cup:293
Spirulina|26|5.9|0.4|2.4|100|
Sirloin steak, grilled|188|30.3|6.5|0|150|steak:393
Strip steak, grilled|202|29.5|8.4|0|150|steak:150
Stevia|0|0|0|100|100|
Apple strudel|274|3.3|11.2|41.1|71|pc:71
Smelt, raw|97|17.6|2.4|0|150|
Rusks|407|13.5|7.2|72.3|100|
Breaded catfish, fried|229|18.1|13.3|8|87|fillet:87
Catfish, baked|105|18.5|2.9|0|143|fillet:143
Catfish, raw|95|16.4|2.8|0|159|fillet:159
Surimi (imitation crab)|99|15.2|0.9|6.8|150|
Beef jerky|410|33.2|25.6|11|20|pc:20
Dried prunes|240|2.2|0.4|63.9|100|cup:184
Stewed prunes|107|1|0.2|28.1|100|cup:262
Chocolate syrup|279|2.1|1.1|65.1|100|cup:317
Maple syrup|260|0|0.1|67|20|tbsp:20;cup:333
Fruit syrup|341|0|0|85.1|100|cup:353
Cane syrup|269|0|0|73.1|100|
Agave syrup|310|0.1|0.5|76.4|100|tsp:6.9;cup:232
Shallot|72|2.5|0.1|16.8|100|tbsp:10
Sage|315|10.6|12.8|60.7|0.7|tbsp:2;tsp:0.7
Apple pie|237|1.9|11|34|125|pc:125
Pike, baked|113|24.7|0.9|0|150|
Pike, raw|88|19.3|0.7|0|150|
Chives|30|3.3|0.7|4.3|100|tbsp:3;tsp:1
Veal cutlet, raw|107|22.1|2.1|0|150|
Asparagus, frozen, cooked|18|3|0.4|1.9|100|cup:190
Asparagus, raw|20|2.2|0.1|3.9|100|pc:12;cup:142
Asparagus, canned|19|2.1|0.7|2.5|100|pc:18;cup:256
Spinach, cooked|23|3|0.3|3.8|100|cup:190
Spinach, frozen, cooked|34|4|0.9|4.8|100|cup:201
Spinach, raw|23|2.9|0.4|3.6|100|leaf:10;cup:32
Ham, whole, cured|246|18.5|18.5|0.1|150|cup:148
Lean ham slices|107|16.9|4|0.7|13|slice:13
Ham, cooked|178|22.6|9|0|150|cup:148
Lean ham, cooked|145|20.9|5.5|1.5|150|cup:148
Chopped ham, canned|263|16.3|20.7|1.8|21|slice:21
Smoked honey ham|122|17.9|2.4|7.3|100|
Ham slices|164|16.6|8.8|3.6|28|slice:28
Fresh ham, lean, roasted|211|29.4|9.4|0|150|cup:143
Fresh ham, lean, raw|136|20.5|5.4|0|150|
Fresh ham (pork leg), roasted|273|26.8|17.6|0|150|cup:143
Fresh ham (pork leg), raw|245|17.4|18.9|0|150|
Lean turkey ham|134|19.6|5.8|0.9|100|cup:146
Tahini (sesame paste)|592|17.4|53|21.5|15|tbsp:15
Tapioca pearls|358|0.2|0|88.7|100|cup:161
Lemon meringue pie|268|1.5|8.7|47.2|113|pc:113
Pecan pie|407|4.5|16.7|59.6|100|
Tempeh|192|20.3|10.8|7.6|100|cup:175
Tempeh, cooked|195|19.9|11.4|7.6|150|
Tilapia, baked|128|26.1|2.6|0|87|fillet:87
Tilapia, raw|96|20.1|1.7|0|116|fillet:116
Toffee|560|1.1|32.8|64.7|100|pc:12
Soft tofu|61|7.2|3.7|1.2|120|pc:120;cup:262
Fried tofu|270|18.8|20.2|8.9|100|pc:13
Firm tofu|78|9|4.2|2.9|100|cup:266
Tomatillo|32|1|1|5.8|34|pc:34;cup:139
Tonic water|34|0|0|8.8|258|cup:258
Jerusalem artichoke|73|2|0|17.4|100|cup:158
Chocolate cake|389|3.5|20.1|52.8|138|pc:138
Corn tortilla|218|5.7|2.9|44.6|24|pc:24
Whole wheat tortilla|310|9.8|9.8|45.9|100|
Tostada shell|474|6.2|23.4|64.4|100|pc:12
Chocolate truffles|510|6.2|33.8|44.9|100|pc:12
Strawberries, frozen|35|0.4|0.1|9.1|100|cup:234
White tuna in oil|186|26.5|8.1|0|150|
White tuna in water|128|23.6|3|0|150|
Fresh tuna, baked|130|29.1|0.6|0|150|
Fresh tuna, raw|103|22|1|0|150|
Turbot, raw|95|16.1|3|0|150|
Dry curd cottage cheese, low-fat|72|10.3|0.3|6.7|150|cup:153
Thyme, dried|276|9.1|7.4|63.9|1|tbsp:2.7;tsp:1
Thyme, fresh|101|5.6|1.7|24.4|0.8|tsp:0.8
Duck leg, roasted|217|26.8|11.4|0|43|pc:43;leg:92
Chicken thigh without skin, stewed|195|25|9.8|0|33|pc:33;thigh:55;cup:148
Chicken thigh without skin, roasted|179|24.8|8.2|0|116|thigh:116
Chicken thigh without skin, fried|218|28.2|10.3|1.2|31|pc:31;thigh:52
Chicken thigh without skin, raw|121|19.7|4.1|0|149|thigh:149
Breaded chicken thigh|277|21.6|16.5|9.1|52|pc:52;thigh:86
Chicken thigh with skin, roasted|232|23.3|14.7|0|137|thigh:137
Chicken thigh with skin, raw|221|16.5|16.6|0.2|193|thigh:193
Turkey thigh, roasted|165|27.7|6|0|150|thigh:319
Turkey thigh, raw|108|21.3|2.5|0.1|150|thigh:367
Leg of lamb, roasted|191|28.3|7.7|0|218|pc:218
Leg of lamb, raw|128|20.6|4.5|0|150|
Beef round roast, raw|129|19.6|5|0|150|
Beef round, roasted|172|26.8|6.3|0|150|
Ice cream wafer cone|417|8.1|6.9|79|29|pc:29
Chocolate-coated wafers|526|3.5|27.6|66|100|pc:9.7
Cream-filled wafers|502|3.8|23.2|70.6|100|pc:10
Corn cakes|387|8.1|2.4|83.4|100|pc:9
Mini rice cakes|392|7.1|4.3|81.1|100|
Rice cakes with sesame|392|7.6|3.8|81.5|100|pc:9
Rice cakes with sesame, unsalted|392|7.6|3.8|81.5|100|pc:9
Vanilla wafers|455|4.9|16.4|72.6|100|
Wakame (seaweed)|45|3|0.6|9.1|100|tbsp:5
Wasabi|292|2.2|10.9|46.1|100|tbsp:20;tsp:6.5
Veal liver, braised|192|28.4|6.3|3.8|80|slice:80
Veal liver, raw|140|19.9|4.8|2.9|150|
Chicken liver, cooked|167|24.5|6.5|0.9|150|
Chicken liver, fried|172|25.8|6.4|1.1|150|
Chicken liver, raw|119|16.9|4.8|0.7|150|
Goose liver|133|16.4|4.3|6.3|150|pc:11
Duck liver|136|18.7|4.6|3.5|150|pc:10
Pork liver, braised|165|26|4.4|3.8|150|
Pork liver, raw|134|21.4|3.6|2.5|150|
Beef liver, braised|191|29.1|5.3|5.1|68|slice:68
Beef liver, fried|175|26.5|4.7|5.2|81|slice:81
Beef liver, raw|135|20.4|3.6|3.9|150|
Vegan breaded chicken|234|21.3|12.8|8.5|36|pc:36;cup:137
Eel, baked|236|23.6|14.9|0|159|fillet:159
Eel, raw|184|18.4|11.7|0|204|fillet:204
Whiskey|250|0|0|0.1|47|50 ml shot:47
Wine|83|0.1|0|2.7|150|150 ml glass:150;cup:249
Non-alcoholic wine|6|0.5|0|1.1|147|150 ml glass:147;cup:245
Dry white wine|82|0.1|0|2.6|149|150 ml glass:149;cup:249
Dry red wine|85|0.1|0|2.6|149|150 ml glass:149;cup:249
Sweet dessert wine|160|0.2|0|13.7|150|150 ml glass:150;cup:249
Cooking wine|50|0.5|0|6.3|245|tsp:4.9;cup:245
Rosé wine|83|0.4|0|3.8|154|150 ml glass:154;cup:256
Sweetened shredded coconut|501|2.9|35.5|47.7|30|cup:98
Sour cherries, canned in syrup|91|0.7|0.1|23.3|100|cup:270
Water|0|0|0|0|250|cup:250
Coconut water|19|0.7|0.2|3.7|254|tbsp:15;cup:254
Coconut water, carton|18|0.2|0|4.2|259|cup:259
Club soda|0|0|0|0|250|cup:250
Ground beef 10% fat, cooked|230|28.4|12|0|150|
Ground beef 10% fat, raw|176|20|10|0|150|
Ground beef 15% fat, raw|215|18.6|15|0|150|
Ground beef 20% fat, cooked|272|27|17.4|0|150|
Ground beef 20% fat, raw|254|17.2|20|0|150|
Ground beef 25% fat, raw|293|15.8|25|0|150|
Ground beef 3% fat, raw|121|22|3|0|150|
Ground beef 30% fat, raw|332|14.3|30|0|150|
Ground beef 5% fat, cooked|164|25.8|5.9|0|150|
Ground beef 5% fat, raw|137|21.4|5|0|150|
Ground beef 7% fat, raw|152|20.9|7|0|150|
Ground beef, cooked|240|25.1|14.5|0.6|150|
Dried beef|153|31.1|1.9|2.8|2.8|slice:2.8
Flank steak, grilled|194|27.8|8.3|0|150|steak:387
Flank steak, raw|149|21.7|6.3|0|202|steak:202
Monkfish, raw|76|14.5|1.5|0|150|
Wheat germ|360|23.1|9.7|51.8|100|cup:122
Pork ribs, braised|397|29.1|30.3|0|177|pc:177
Pork ribs, roasted|361|20.9|30.9|0|150|
Pork ribs, raw|277|15.5|23.4|0|150|
Gelatin|335|85.6|0.1|0|100|
Jelly beans|375|0|0.1|93.5|100|pc:1.1;large pc:2.8
Chocolate-covered coffee beans|540|7.5|30|60|100|
Allspice|263|6.1|8.7|72.1|1.9|tbsp:6;tsp:1.9
Baked potato without skin|93|2|0.1|21.6|100|cup:129
Potatoes, boiled|86|1.7|0.1|20|167|pc:167;small pc:125;large pc:300;cup:165
Potatoes, boiled in skin|87|1.9|0.1|20.1|100|cup:165
Potatoes, baked in skin|95|2.6|0.1|21.4|173|pc:173;small pc:138;large pc:299
Baked potatoes with skin|93|2.5|0.1|21.1|173|pc:173;small pc:138;large pc:299
Potatoes, raw|77|2|0.1|17.5|213|pc:213;small pc:170;large pc:369;cup:158
Potatoes, canned|60|1.4|0.2|13.6|100|cup:190
Chicken gizzards, cooked|154|30.4|2.7|0|150|cup:153
Chicken gizzards, raw|94|17.7|2.1|0|150|
Egg yolk|322|15.9|26.5|3.6|17|pc:17
Top round steak, grilled|162|30.1|3.8|0|277|steak:277
Top round, braised|207|36.1|5.8|0|261|pc:261
Top round, raw|121|23.6|2.9|0|150|steak:344
Onion soup mix, dry|293|7.5|0.3|65.1|100|
Pea soup, canned|61|3.2|1.1|9.9|274|cup:274
Vegetarian vegetable soup, canned|28|0.9|0.8|4.9|255|cup:255
Vegetable soup, canned|33|1.2|0.8|5.3|255|cup:255
Tomato soup, canned|32|0.7|0.2|7.5|262|cup:262
Lentil soup with ham|56|3.7|1.1|8.2|262|cup:262
Chicken noodle soup, canned|24|1.2|0.8|3|100|
Instant noodles, dry|440|10.2|17.6|60.3|100|
Cranberries, fresh|46|0.5|0.1|12|100|cup:116
Rye (grain)|338|10.3|1.6|75.9|100|cup:179`;
export const JEDN=`Chicken thigh, skinless|thigh:149
Pork loin|chop:106
Pork neck|steak:288
Chicken ham|cup:146
Cod|fillet:231
Egg|pc:50;small pc:44;large pc:56
Egg white|pc:33
Milk 2%|cup:260
Milk 3.2%|tbsp:15;cup:258
Plain yogurt|cup:259
Cottage cheese|cup:222
Curd cheese (quark), low-fat|cup:153
Mozzarella|slice:28;cup:118
Feta cheese|wedge:38;cup:158
Butter|pc:113;tbsp:14;cup:240
Olive oil|tbsp:14;tsp:4.5;cup:228
Canola oil|tbsp:14;tsp:4.5;cup:230
Sour cream 18%|tbsp:12;cup:243
White rice, dry|cup:195
White rice, cooked|cup:167
Basmati rice, dry|cup:195
Buckwheat groats, dry|cup:173
Millet, dry|cup:211
Bulgur wheat, dry|cup:148
Pasta, dry|cup:96
Pasta, cooked|cup:131
Whole wheat pasta, dry|cup:96
Potatoes|pc:213;small pc:170;large pc:369;cup:158
Rolled oats|cup:86
Muesli|cup:129
White bread|slice:28
Rye bread|slice:32
Whole grain bread|slice:32
Kaiser roll|pc:57
Flour tortilla|pc:48
Rice cakes|pc:9
Bagel|pc:99;small pc:69;large pc:131
Banana|pc:118;small pc:81;large pc:136;cup:158
Apple|pc:182;small pc:149;large pc:223;cup:132
Pear|pc:178;small pc:148;large pc:230;cup:148
Orange|pc:131;small pc:96;large pc:184;cup:190
Tangerine|pc:88;small pc:76;large pc:120;cup:206
Grapes|cup:160
Strawberries|pc:12;small pc:7;large pc:27;cup:161
Blueberries|cup:156
Raspberries|cup:130
Watermelon|wedge:286;cup:163
Kiwi|pc:69;cup:190
Avocado|cup:158
Dried dates|pc:7.1;cup:155
Raisins|pc:43;cup:174
Tomato|pc:17;small pc:91;large pc:182;slice:20
Cucumber|cup:110
Red bell pepper|pc:119;small pc:74;large pc:164;tbsp:9.3
Broccoli|pc:31;stalk:151;cup:96
Cauliflower|head:265;cup:113
Carrot|pc:61;small pc:50;large pc:72;slice:3
Spinach|leaf:10;cup:32
Lettuce|leaf:4.8;head:360;cup:38
Onion|pc:110;small pc:70;large pc:150;slice:38
Zucchini|pc:196;small pc:118;large pc:323;slice:9.9
Mushrooms|pc:18;small pc:10;large pc:23;slice:6
Green beans|cup:106
Canned corn|cup:173
Green peas|cup:153
Red lentils, dry|cup:203
Plain tofu|cup:266
Hummus|tbsp:15;cup:260
Peanut butter|tbsp:16;cup:273
Walnuts|cup:124
Almonds|cup:151
Peanuts|cup:154
Milk chocolate|pc:7;cup:178
Honey|tbsp:21;cup:358
Jam|tbsp:20
Sugar|tsp:4.2;cup:211
Ketchup|tbsp:17;cup:254
Mayonnaise|tbsp:14;cup:232
Mustard|tsp:5;cup:263
Soy sauce|tbsp:16;tsp:5.3;cup:269
Orange juice|cup:263
Cola|cup:260
Lager beer|0.5 l bottle:502;cup:251
Dry wine|150 ml glass:150;cup:249
Roast pork loin|chop:81
Beef tenderloin|steak:170
Chicken thigh with skin|thigh:193
Chicken wings|pc:107
Tilapia|fillet:116
Trout|fillet:79
Carp|fillet:218
Tuna in oil|cup:154
Ham (cold cut)|slice:28
Pork sausage|pc:68
Pâté|tbsp:13
Kefir|cup:257
Buttermilk|cup:259
Milk 0.5%|cup:259
Sour cream 12%|tbsp:15;cup:256
Camembert cheese|wedge:38;cup:260
Pearl barley, dry|cup:211
Couscous grains, dry|cup:183
Buckwheat groats, cooked|cup:178
Millet, cooked|cup:184
Quinoa, dry|cup:180
Brown rice, dry|cup:195
Toast bread|slice:29;cup:48
Crispbread|pc:10;cup:58
Wheat flour|cup:132
Granola|cup:129
Pickled cucumber (brined)|pc:65;small pc:37;large pc:135;slice:7
Sauerkraut|cup:150
White cabbage|leaf:33;cup:94
Beet|pc:82;cup:144
Radish|pc:4.5;small pc:2;large pc:9;slice:1
Garlic|clove:3;tsp:2.8;cup:144
Green bell pepper|pc:119;small pc:74;large pc:164;slice:2.7
Celery root|cup:165
Leek|pc:89;slice:6;cup:94
Arugula|leaf:2;cup:21
Canned white beans|cup:277
Canned tomatoes|pc:111;small pc:82;large pc:164;tbsp:15
Olives|pc:2.7
Pineapple|slice:175;cup:174
Mango|pc:336;cup:174
Plums|pc:66;cup:174
Peach|pc:150;small pc:130;large pc:175;cup:163
Grapefruit|pc:256;small pc:200;large pc:332;cup:243
Lemon|pc:58;wedge:7;cup:224
Sour cherries|cup:164
Pomegranate|cup:184
Dried apricots|cup:137
Prunes|cup:184
Dried cranberries|cup:169
Pumpkin seeds|cup:136
Sunflower seeds|cup:49
Flaxseed|tbsp:10;tsp:3.4;cup:178
Hazelnuts|cup:122
Pistachios|cup:130
Potato pancakes|pc:37;small pc:22
Butter cookies|pc:5
Gummy candy|cup:192
Cheesecake|pc:80
Gingerbread cookies|pc:7;large pc:32
Energy drink|cup:254
Cola zero|cup:250
Apple juice|cup:262
Vodka|50 ml shot:47
Black coffee|cup:262`;
