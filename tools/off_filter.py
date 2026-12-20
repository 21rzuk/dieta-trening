# Czyta zrzut CSV Open Food Facts ze stdin (TSV) i zostawia produkty z pełnymi makro: sprzedawane w Polsce
# (countries_tags zawiera en:poland) oraz z polskim kodem kreskowym GS1 (590...), które nikt nie oznaczył jako
# sprzedawane w Polsce, o ile nazwa nie jest w obcym języku. Zrzut CSV ma tylko nazwę w głównym języku produktu,
# a aplikacja online bierze polską nazwę (product_name_pl); obca nazwa w pliku przesłoniłaby ją przy skanowaniu.
import sys, csv, re
csv.field_size_limit(10**9)
r = csv.reader(sys.stdin, delimiter='\t', quoting=csv.QUOTE_NONE)
h = next(r)
ix = {k: i for i, k in enumerate(h)}
need = ['code','product_name','brands','quantity','serving_quantity','countries_tags','energy-kcal_100g','energy_100g','proteins_100g','fat_100g','carbohydrates_100g','unique_scans_n','last_modified_t','lang' if 'lang' in ix else 'code','categories_tags','fiber_100g','alcohol_100g','polyols_100g']
out = csv.writer(sys.stdout, delimiter='\t', quoting=csv.QUOTE_NONE, escapechar='\\')
def f(v):
    try:
        x = float(v)
        return x if x == x else None
    except Exception:
        return None
PL = re.compile(r'[ąćęłńśźżĄĆĘŁŃŚŹŻ]|\b(z|i|w|na|do|bez|ze|o|smaku|mleko|ser|serek|sok|chleb|jogurt|kawa|herbata|czekolada|baton|ciastka|wafel|wafle|makaron|kasza|cukier|olej|kefir|napoj|woda|piwo|szynka|kielbasa|parowki|pasztet|kabanosy?|filet|mieso|ryba|pomidor|ogorki|papryka|groszek|fasola|kukurydza|sos|zupa|krem|platki|musli|chrupki|chipsy|paluszki|cukierki|lody|orzechy|smak|naturalny|naturalne|klasyczny|klasyczne|pikantny|czekoladowy|truskawkowy|waniliowy|owocowy|owocowe|pelnoziarnisty|razowy|pszenny|krowki|pierniki|knedle|pierogi|kopytka|kluski|placki|bigos|barszcz|kiszone|kiszona|konserwowe|salatka|kapusta)\b', re.I)
FOREIGN = re.compile(r"[àâçèéêëîïôûùüÿœæñãõåøäöß]|\b(with|and|chocolate|milk|cheese|juice|bread|biscuits?|cookies?|cream|sauce|soup|beans|peas|tomato|cucumbers|pickled|sausages?|ham|chicken|pork|beef|fish|herring|salmon|tuna|sweet|flavou?r(ed)?|filled|wafers?|candies|jelly|honey|nuts|seeds|tea|coffee|water|drink|beer|salted|roasted|crunchy|snacks?|bars?|natural|banana|strawberry|vanilla|apple|orange|cherry|raspberry|blueberry|lemon|buttermilk|yog(h)?urt|cocoa|peanut|crisps|cake|caramel|plain|canned|mushrooms|style|pudding"
                     r"|mit|und|schokolade|milch|saft|brot|kekse|sahne|suppe|wurst|schinken|fisch|hering|lachs|waffeln|kaffee|bier"
                     r"|avec|et|au|aux|aigre|doux|de|du|des|la|le|les|lait|fromage|jus|pain|chocolat|soupe|poulet|porc|poisson|saumon|thon|bonbons|miel|noix|graines|eau|boisson"
                     r"|con|e|di|del|della|al|alla|omogeneizzat[oi]|insalata|prosciutto|vitello|latte|formaggio|succo|pane|biscotti|cioccolato|crema|zuppa|pollo|maiale|manzo|pesce|salmone|tonno|dolce|ripieno"
                     r"|y|leche|queso|zumo|pan|galletas|cerdo|pescado|relleno|en|met|melk|kaas|sap|brood|koekjes|room|soep|kip|vis|zalm|zoet|gevuld|maanden"
                     r"|cu|lapte|suc|supa|pui|s|se|sýr|chléb|sušenky|smetana|polévka|kuře|sladký|ir|su|pienas|duona|sriuba)\b", re.I)
n = kept = 0
for row in r:
    n += 1
    if len(row) < len(h):
        continue
    tagged = 'en:poland' in row[ix['countries_tags']]
    if not tagged and not row[ix['code']].startswith('590'):
        continue
    name = row[ix['product_name']].strip()
    if not name or (not tagged and not PL.search(name) and FOREIGN.search(name)):
        continue
    kcal = f(row[ix['energy-kcal_100g']])
    if kcal is None:
        kj = f(row[ix['energy_100g']])
        kcal = kj / 4.184 if kj is not None else None
    p, fa, c = f(row[ix['proteins_100g']]), f(row[ix['fat_100g']]), f(row[ix['carbohydrates_100g']])
    if None in (kcal, p, fa, c):
        continue
    out.writerow([row[ix['code']], name.replace('\t',' '), row[ix['brands']].replace('\t',' '), row[ix['quantity']].replace('\t',' '), row[ix['serving_quantity']],
                  round(kcal,1), p, fa, c, row[ix['unique_scans_n']] or 0, row[ix['last_modified_t']], row[ix['categories_tags']][:300],
                  row[ix['fiber_100g']], row[ix['alcohol_100g']], row[ix['polyols_100g']]])
    kept += 1
print(f'rows={n} kept={kept}', file=sys.stderr)
