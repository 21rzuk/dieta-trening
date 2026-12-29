# Dopisuje polskie słowa do szukania (8. pole w produkty.txt) przy produktach z obcą nazwą, np. „Red Kidney Beans (Freshona)”
# dostaje „fasola czerwona”, więc znajdzie się po wpisaniu „fasola”. Nazwa na ekranie się nie zmienia.
# python3 tools/off_slowa.py produkty.txt > nowy.txt
import sys, re, os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'off_filter.py'), encoding='utf-8').read()
ns = {}
exec(src[src.index('PL = re.compile'):src.index('n = kept = 0')], {'re': re}, ns)
PL, FOREIGN = ns['PL'], ns['FOREIGN']
G = {}
for row in '''protein,proteinowy,eiweiss,proteine:białko proteinowy
chocolate,chocolat,schokolade,choco,choc,cioccolato,chocolade,cacao,cocoa,kakao:czekolada czekoladowy
whey,wpc,wpi,isolate,iso:białko serwatkowe odżywka
strawberry,strawberries,fraise,erdbeere,fragola,fresa:truskawka truskawkowy
cream,crème,creme,sahne,crema,panna:śmietana krem
sauce,sosse,soße,salsa:sos
milk,lait,milch,latte,leche,melk,milkshake,müllermilch,mullermilch:mleko mleczny
vanilla,vanille,vaniglia,vainilla:wanilia waniliowy
bar,bars,riegel,barre,barretta:baton
drink,boisson,getränk,bevanda,bebida:napój
peanut,peanuts,cacahuète,cacahuete,erdnuss,arachidi:orzeszki ziemne arachidowe
cheese,fromage,käse,kaese,formaggio,queso,kaas,cheddar,gouda,mozzarella,ricotta:ser
caramel,carmel,karamell,caramello:karmel karmelowy
ice,glace,eis,gelato,helado:lody
chicken,poulet,hähnchen,huhn,pollo,kip,wings:kurczak
cookie,cookies,biscuit,biscuits,kekse,biscotti,galletas,koekjes,biscoff:ciastka herbatniki
spicy,hot,chili,chilli,piquant,scharf,piccante,picante:ostry pikantny
banana,banane,banaan:banan bananowy
tea,thé,tee,tè,matcha:herbata
brownie,cake,cakes,kuchen,gâteau,torta,pastel,cheesecake,muffin:ciasto
raspberry,framboise,himbeere,lampone,frambuesa:malina malinowy
snack,snacks:przekąska
coconut,coco,kokos,cocco:kokos kokosowy
energy:energetyk napój energetyczny
salted,salt,sel,salz,salty:solony sól
lemon,citron,zitrone,limone,limón,lemonade:cytryna cytrynowy lemoniada
crunchy,crispy,crisp,crunch,knusprig,croustillant:chrupiący
water,eau,wasser,acqua,agua:woda
apple,pomme,apfel,mela,manzana:jabłko jabłkowy
cherry,cerise,kirsche,ciliegia:wiśnia czereśnia
orange,arancia,naranja:pomarańcza pomarańczowy
white,blanc,weiss,weiß,bianco:biały
sweet,sucré,süß,dolce,dulce:słodki
tuna,thon,thunfisch,tonno,atún:tuńczyk
honey,miel,honig,miele:miód
dark,noir,zartbitter,fondente:gorzka ciemna
coffee,café,kaffee,caffè,caffe,latte,mocha,cappuccino,macchiato:kawa
beef,bœuf,rind,manzo,carne:wołowina mięso
mix,mixed,blend:mieszanka
chips,crisps,chip:chipsy
pizza,pinsa:pizza
jelly,gelee,gelatina:żelki galaretka
mango:mango
green,vert,grün,verde:zielony
sandwich,toast:kanapka tost
natural,natur,naturel,naturale:naturalny
powder,pulver,poudre:proszek
vegan,veggie,plant:wegański roślinny
tomato,tomatoes,tomate,tomaten,pomodoro:pomidor pomidorowy
juice,jus,saft,succo,zumo,sap:sok
rice,riz,reis,riso,arroz:ryż
bread,pain,brot,pane,pan,brood,baguette,brioche:chleb pieczywo
granola,muesli,müsli,porridge,oat,oats,flakes,cereal:musli płatki owsianka
shake:koktajl shake
sour:kwaśny
biscuits:ciastka
blueberry,myrtille,heidelbeere,mirtillo:borówka jagoda
fruit,fruits,fruity,frucht,frutta:owoce owocowy
hazelnut,hazelnuts,noisette,haselnuss,nocciola:orzech laskowy
kiwi:kiwi
yogurt,yoghurt,joghurt,yaourt,skyr,quark:jogurt twarożek
nuts,nut,noix,nüsse,noci:orzechy
almond,almonds,amande,mandel,mandorla,almendra:migdały
salmon,saumon,lachs,salmone,salmón,zalm:łosoś
prosciutto,ham,jambon,schinken,crudo:szynka
bbq,barbecue:barbecue grill
sugar,sucre,zucker,zucchero,azúcar:cukier
pudding:budyń
paprika,pepper,poivron:papryka
pork,porc,schwein,maiale,cerdo:wieprzowina
spread:pasta do smarowania krem
wafer,wafers,waffeln,gaufrette:wafel wafelki
corn,maïs,mais:kukurydza
pistachio,pistache,pistacchio:pistacja pistacjowy
jerky:suszone mięso
onion,oignon,zwiebel,cipolla:cebula
roasted,toasted,grilled,baked,oven,rôti,geröstet,arrosto:pieczony prażony
curry:curry
filling,filled,gefüllt,ripieno,relleno:nadzienie nadziewany
rolls,wrap,tortilla:wrap tortilla
greek,grec,griechisch:grecki
pasta,pâtes,nudeln,noodles,noodle,ramen,spaghetti,gnocchi:makaron
smoked,fumé,geräuchert,affumicato:wędzony
kombucha:kombucha
cola,coca:cola
garlic,ail,knoblauch,aglio:czosnek
salami,nduja,pastrami:salami wędlina
fish,poisson,fisch,pesce,pescado,vis:ryba
cranberry,canneberge,cranberries:żurawina
pesto:pesto
lime:limonka
burger:burger
cinnamon,cannelle,zimt:cynamon
potato,potatoes,patate,kartoffel,pomme de terre,papas:ziemniak ziemniaczany
konjac:konjac
isotonic,isotonique:izotonik
beer,bière,bier,birra,ale:piwo
cheesecake:sernik
dessert,desert:deser
soup,soupe,suppe,zuppa,sopa,soep:zupa
popcorn:popcorn
beans,haricots,bohnen,fagioli,frijoles:fasola
toffee,fudge:toffi krówka
hummus:hummus
seeds,graines,samen,semi:pestki nasiona
soy,soja:soja sojowy
jam,confiture,marmelade,marmellata,mermelada:dżem
mayo,mayonnaise:majonez
gingerbread,lebkuchen:piernik
sesame,sésame,sesam:sezam
sticks:paluszki
vegetables,légumes,gemüse,verdure,verduras,veggies:warzywa
mint,menthe,minze,menta:mięta
goat,chèvre,ziege,capra:kozi
salad,salade,salat,insalata,ensalada:sałatka
slices,sliced,scheiben:plastry
tofu:tofu
croissant:rogalik croissant
basil,basilic,basilikum,basilico:bazylia
cottage:serek wiejski
wheat,blé,weizen,grano:pszenny
olives,olive,oliven,olive,aceitunas:oliwki
olio,oil,huile,öl,aceite:olej oliwa
ginger,gingembre,ingwer,zenzero:imbir
ketchup:ketchup
bacon,speck:boczek
cashew,cajou:nerkowce
plum,prune,pflaume,prugna:śliwka
spinach,épinards,spinat,spinaci:szpinak
pickled,gurken:ogórki konserwowe marynowany
carrot,carotte,karotte,carota:marchew
pumpkin,citrouille,kürbis,zucca:dynia
fillet,filet,breast:filet pierś
sausage,sausages,saucisse,wurst,salsiccia:kiełbasa
grape,raisin,traube,uva:winogrono
crackers,cracker:krakersy
breakfast:śniadanie
syrup,sirop,sirup,sciroppo:syrop
steak:stek
nougat:nugat
watermelon,pastèque,wassermelone:arbuz
peach,pêche,pfirsich,pesca:brzoskwinia
pear,poire,birne,pera:gruszka
dates,dattes,datteln:daktyle
mousse:mus
herbs,herbes,kräuter:zioła
prawn,prawns,shrimp,crevettes,garnelen,gamberi:krewetki
butter,beurre,burro,mantequilla,boter:masło
egg,eggs,œuf,oeuf,ei,eier,uovo,huevo:jajko
flour,farine,mehl,farina,harina:mąka
lentil,lentils,lentilles,linsen,lenticchie:soczewica
chickpeas,pois chiches,kichererbsen,ceci:ciecierzyca
mushrooms,champignons,pilze,funghi:pieczarki grzyby
peas,pois,erbsen,piselli:groszek
cucumber,concombre,gurke,cetriolo:ogórek
cabbage,chou,kohl,cavolo:kapusta
broccoli,brocoli,brokkoli:brokuł
beetroot,betterave,rote bete:burak
turkey,dinde,pute,tacchino:indyk
duck,canard,ente,anatra:kaczka
cod,cabillaud,kabeljau,merluzzo:dorsz
herring,hareng,hering,aringa:śledź
mackerel,maquereau,makrele,sgombro:makrela
trout,truite,forelle,trota:pstrąg
sardines,sardinen:sardynki
oatmeal:owsianka płatki owsiane
ice tea,iced:mrożona
gum,kaugummi:guma do żucia
candy,candies,bonbons,sweets,caramelle:cukierki
lollipop:lizak
marshmallow,marshmallows:pianki
pretzel,pretzels,brezel:precel
pancake,pancakes,crêpes,pfannkuchen:naleśniki placki
waffle,waffles,gaufres:gofry
dumplings,gyoza:pierogi
red,rouge,rot,rosso,rojo:czerwony
black,noir,schwarz,nero,negro:czarny
yellow,jaune,gelb,giallo:żółty
chocolate chip,chocolate chips:czekolada kawałki
'''.strip().split('\n'):
    ws, pl = row.split(':')
    for w in ws.split(','): G[w.strip().lower()] = pl
n = hit = 0
for l in open(sys.argv[1], encoding='utf-8'):
    if l.startswith('#'): sys.stdout.write(l.replace('|porcja w g', '|porcja w g|polskie słowa do szukania (przy obcych nazwach)')); continue
    a = l.rstrip('\n').split('|')
    name = re.sub(r'\s*\([^)]*\)$', '', a[1])
    if FOREIGN.search(name) and not PL.search(name):
        n += 1
        low = name.lower()
        ws = []
        toks = re.findall(r'[^\W\d_]+', low)
        keys = toks + [a + ' ' + b for a, b in zip(toks, toks[1:])] + [a + ' ' + b + ' ' + c for a, b, c in zip(toks, toks[1:], toks[2:])]
        for k in keys:
            v = G.get(k)
            if v:
                for x in v.split():
                    if x not in ws: ws.append(x)
        if ws:
            hit += 1
            while len(a) < 7: a.append('' if len(a) < 6 else '100')
            a = a[:7] + [' '.join(ws)]
    sys.stdout.write('|'.join(a) + '\n')
print(f'obce nazwy {n}, z polskimi słowami {hit}', file=sys.stderr)
