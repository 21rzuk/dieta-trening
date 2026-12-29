# Buduje core/podstawowe.js: podstawowe produkty po polsku z tabel USDA FoodData Central (SR Legacy, kwiecień 2018,
# domena publiczna CC0) razem z porcjami domowymi (sztuka, kromka, łyżka, łyżeczka, szklanka 250 ml).
# Polskie nazwy i wybór produktów są w tools/usda-wybor.txt (fdc_id|nazwa). Dane:
#   https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip
# python3 tools/usda.py <rozpakowany folder z food.csv> > core/podstawowe.js
# Poprawki porcji są w tools/usda-porcje.txt. Same poprawki, bez tabel: python3 tools/usda.py --porcje (zmienia core/podstawowe.js na miejscu)
import csv, sys, re, os, unicodedata
D = sys.argv[1]
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
POPR = {}
for l in open(os.path.join(root, 'tools', 'usda-porcje.txt'), encoding='utf-8'):
    if l.strip() and l[0] != '#':
        n, g, u = l.rstrip('\n').split('|')
        assert n not in POPR, n
        POPR[n] = (g, u)
uzyte = set()
def popraw(l, gi):  # l: wiersz PODST (gi=5) albo JEDN (gi=0); „-” znaczy bez porcji domowych
    a = l.split('|')
    if a[0] in POPR:
        uzyte.add(a[0])
        g, u = POPR[a[0]]
        if g and gi: a[gi] = g
        if u: a[-1] = '' if u == '-' else u
    return '|'.join(a)
def niezuzyte():
    zle = [n for n in POPR if n not in uzyte and POPR[n] != ('', '-')]  # usunięte porcje z JEDN przy drugim przebiegu już nie istnieją
    if zle: sys.exit('usda-porcje.txt: nie ma takich produktów: ' + ', '.join(zle))
if D == '--porcje':
    p = os.path.join(root, 'core', 'podstawowe.js')
    s = open(p, encoding='utf-8').read()
    for nazwa, gi in (('PODST', 5), ('JEDN', 0)):
        i = s.index('export const ' + nazwa + '=`') + len('export const ' + nazwa + '=`')
        j = s.index('`;', i)
        w = [popraw(l, gi) for l in s[i:j].split('\n')]
        s = s[:i] + '\n'.join(l for l in w if gi or l.split('|')[1]) + s[j:]
    niezuzyte()
    open(p, 'w', encoding='utf-8').write(s)
    sys.exit()
def rd(n): return csv.DictReader(open(os.path.join(D, n), encoding='utf-8'))
def nz(s): return unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode().replace('ł', 'l') if False else ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('ł', 'l')) if unicodedata.category(c) != 'Mn')

pick = [l.rstrip('\n').split('|') for l in open(os.path.join(root, 'tools', 'usda-wybor.txt'), encoding='utf-8') if l.strip()]
ids = {i for i, _ in pick}
food = {r['fdc_id']: r for r in rd('food.csv') if r['fdc_id'] in ids}
cat = {r['id']: r['description'] for r in rd('food_category.csv')}
NUT = {'1008': 'kcal', '1003': 'p', '1004': 'f', '1005': 'c', '1062': 'kj'}
nut = {i: {} for i in ids}
for r in rd('food_nutrient.csv'):
    k = NUT.get(r['nutrient_id'])
    if k and r['fdc_id'] in ids: nut[r['fdc_id']][k] = float(r['amount'])
por = {i: [] for i in ids}
for r in rd('food_portion.csv'):
    if r['fdc_id'] in ids and float(r['gram_weight'] or 0) > 0:
        por[r['fdc_id']].append((float(r['amount'] or 1) or 1, (r['modifier'] or '').strip().lower(), float(r['gram_weight'])))

CUP = 250 / 236.6  # szklanka 250 ml zamiast amerykańskiej 236,6 ml
FLOZ = 29.57
SZT = 'szt.'
# kolejność = pierwszeństwo przy wyborze typowej porcji; (etykieta, wzorzec modyfikatora USDA)
RULES = [
    (SZT, r'^(medium|potato medium|piece|unit|fruit|each|whole|link|frankfurter|sausage|cookie|cracker|doughnut|croissant|roll|bagel|muffin|tortilla|pita|bar|cake|egg|large egg|patty|spear|ear|pepper|artichoke|mushroom|beet|radish|leek|carrot|tomato|apple|banana|orange|peach|pear|plum|kiwi|nectarine|fig|date|clementine|tangerine|wafer|crispbread|pretzel|biscuit|bun|pie|strudel|frankfurter|wiener|nugget|cheesecake|brownie|egg roll|wrapper|cherry|cube|serving 1 cube|nut|olive|shrimp|scallop|meatball|stick)\b'),
    ('mała szt.', r'^(small|potato small|extra small)\b'),
    ('duża szt.', r'^(large|potato large|extra large|jumbo)\b'),
    ('filet', r'^fillet'), ('pierś', r'^(breast|1/2 breast)'), ('udko', r'^thigh'), ('podudzie', r'^drumstick'),
    ('skrzydełko', r'^wing'), ('noga', r'^leg\b'), ('stek', r'^steak'), ('kotlet', r'^chop'),
    ('kromka', r'^slice'), ('plaster', r'^(slice|strip)'),
    ('ząbek', r'^clove'), ('liść', r'^leaf'), ('główka', r'^head'), ('łodyga', r'^stalk'), ('cząstka', r'^wedge'),
    ('gałka', r'^scoop'), ('łyżka', r'^(tbsp|tablespoon)'), ('łyżeczka', r'^(tsp|teaspoon)'), ('szklanka', r'^cup'),
]
EGG = re.compile(r'^(Jajko|Jajecznica|Omlet|Białko jaja|Żółtko)')
BREAD = re.compile(r'^(Bread|Rolls|Bagels|Muffins, English|English muffins|Cake|Pie|Cheesecake|Crackers, crispbread|Focaccia)', re.I)
ALIAS = {}  # nazwa w BASE -> fdc_id, gdy nazwa z tabeli jest inna
for l in '''Ogórek|168409
Chleb pszenny|167532
Bułka kajzerka|175031
Papryka czerwona|170108
Marchew|170393
Cebula|170000
Cukinia|169291
Ziemniaki|170026
Brokuł|170379
Kalafior|169986
Burak|169145
Papryka zielona|170427
Por|169246
Sos sojowy|174277
Mleko 0,5%|173432
Mozzarella|170845
Ser feta|173420
Ser żółty gouda|171241
Ser camembert|172178
Piwo jasne|168746
Wino wytrawne|173185
Orzeszki ziemne|173806
Masło orzechowe|172470
Borówki|171711
Śliwki|169949
Twaróg chudy|172181
Ryż basmati suchy|168877
Ryż basmati ugotowany|168878
Ryż jaśminowy ugotowany|168878
Ryż paraboliczny ugotowany|169708
Kasza bulgur ugotowana|170287
Kasza jęczmienna pęczak ugotowana|170285
Kasza kuskus ugotowana|169700
Kasza bulgur sucha|170688
Kasza kuskus sucha|169699
Komosa ryżowa sucha|168874
Ryż biały suchy|168877
Ryż biały ugotowany|168878
Kasza jęczmienna pęczak sucha|170284
Chleb pełnoziarnisty|172688
Pieczywo chrupkie|172739
Kukurydza konserwowa|169214
Groszek zielony|170419
Fasolka szparagowa|169961
Sałata|169249
Pieczarki|169251
Szpinak|168462
Kapusta biała|169975
Seler korzeniowy|170400
Oliwki|169096
Śliwki suszone|168162
Morele suszone|173941
Kurczak z ryżem i warzywami|0
Tofu naturalne|172448
Fasola biała z puszki|175204
Ciecierzyca z puszki|173800
Fasola czerwona z puszki|174285
Soczewica czerwona sucha|174284
Mięso mielone wieprzowe|167902
Szynka wieprzowa (wędlina)|173864
Szynka drobiowa|168092
Parówki z szynki|172968
Karkówka|167849
Schab wieprzowy|168230
Łosoś|175167
Dorsz|171955
Mintaj|175129
Tilapia|175176
Pstrąg|173717
Karp|171952
Krewetki|175179
Paluszki krabowe|173702
Tuńczyk w oleju|173708
Udko z kurczaka bez skóry|173627
Udko z kurczaka ze skórą|172385
Skrzydełka z kurczaka|172390
Wątróbka drobiowa|171060
Wołowina mielona 10%|174030
Wołowina mielona 20%|174036
Polędwica wołowa|171767
Filet z indyka|171098
Kiełbasa wieprzowa|174584
Pasztet|172930
Ser żółty|171241
Lody śmietankowe|167575
Ciastka maślane|174950
Chipsy ziemniaczane|169677
Żelki|167989
Sernik|172711
Pierniki|174956
Bajgiel|174899
Tortilla pszenna|175037
Chleb tostowy|174924
Granola|171646
Musli|171646
Paluszki słone|167555'''.split('\n'):
    n, i = l.split('|'); ALIAS[n] = i

def units(fid, name):
    out = {}
    for a, m, g in por[fid]:
        gm = g / a
        for lab, rx in RULES:
            if re.search(rx, m):
                if lab == 'kromka' and not BREAD.search(food[fid]['description']): continue
                if lab == 'plaster' and BREAD.search(food[fid]['description']): continue
                if lab == 'szklanka':
                    if 'mashed' in m or 'pureed' in m: continue
                    gm *= CUP
                if lab == SZT and re.search(r'serving|package|container|\bcan\b|\bbag\b|\bbox\b|loaf|recipe|whole (cake|pie)|cake \(|pie \(', m): continue
                if gm > 400 or lab == 'filet' and gm > 250: continue
                if lab == 'kromka' and gm > 80: continue
                if EGG.search(name):  # jajko: duże (L) jako zwykła sztuka, średnie jako mała
                    if lab == 'szklanka': continue
                    lab = {'duża szt.': SZT, SZT: 'mała szt.'}.get(lab, lab)
                    if m.startswith(('extra large', 'jumbo')): lab = 'duża szt.'
                    if m.startswith('small'): continue
                if lab not in out: out[lab] = gm
                break
    fl = next((g / a for a, m, g in por[fid] if m.startswith('fl oz')), None)
    if fl:
        dens = fl / FLOZ
        if 'szklanka' not in out and not re.search(r'Wódka|Rum|Whisky|Gin|Likier', name): out['szklanka'] = 250 * dens
        if re.search(r'^Piwo', name): out = {'butelka 0,5 l': 500 * dens, **out}
        if re.search(r'Wódka|Rum|Whisky|Gin|Likier', name): out = {'kieliszek 50 ml': 50 * dens}
        if re.search(r'^Wino(?! do)', name): out = {'kieliszek 150 ml': 150 * dens, **out}
    order = [SZT, 'mała szt.', 'duża szt.', 'filet', 'pierś', 'udko', 'podudzie', 'skrzydełko', 'noga', 'stek', 'kotlet', 'butelka 0,5 l', 'kieliszek 50 ml', 'kieliszek 150 ml', 'kromka', 'plaster', 'ząbek', 'liść', 'główka', 'łodyga', 'cząstka', 'gałka', 'łyżka', 'łyżeczka', 'szklanka']
    res = [(k, out[k]) for k in order if k in out]
    # mała i duża sztuka tylko obok zwykłej, żeby było z czego wybierać
    if SZT not in out: res = [(('szt.' if k in ('mała szt.', 'duża szt.') and not any(x == SZT for x, _ in res) and i == 0 else k), v) for i, (k, v) in enumerate(res)]
    return res[:4]

LIQ = re.compile(r'^(Mleko|Kefir|Maślanka|Sok|Napój|Kawa|Herbata|Piwo|Wino|Woda|Cola|Oranżada|Lemoniada|Tonik|Ginger|Kakao na|Zupa|Bulion|Krupnik|Minestrone|Krem z|Shake|Ice tea|Espresso|Ajerkoniak|Piña|Sake|Mleko)')
MEAT = {'Beef Products', 'Pork Products', 'Poultry Products', 'Lamb, Veal, and Game Products', 'Finfish and Shellfish Products'}
def gtyp(name, u, c):
    d = dict(u)
    for k in u:
        if k[1] > 300 and not k[0].startswith('butelka') or k[1] < 20 and k[0] in (SZT, 'mała szt.', 'duża szt.') and not EGG.search(name): continue
        if k[0] in (SZT, 'filet', 'pierś', 'udko', 'podudzie', 'skrzydełko', 'noga', 'stek', 'kotlet', 'butelka 0,5 l', 'kieliszek 50 ml', 'kieliszek 150 ml', 'kromka', 'plaster') or k[0] == 'szt.': return k[1]
    if LIQ.search(name) and 'szklanka' in d: return d['szklanka']
    if c == 'Spices and Herbs' and 'łyżeczka' in d: return d['łyżeczka']
    if re.search(r'^(Olej|Oliwa|Masło|Smalec|Margaryna|Miód|Dżem|Syrop|Sos|Majonez|Ketchup|Musztarda|Ocet|Cukier|Masło orzech|Tahini|Krem czek)', name) and 'łyżka' in d: return d['łyżka']
    for k in (SZT, 'mała szt.'):
        if (20 <= d.get(k, 0) or EGG.search(name) and d.get(k)) and d.get(k, 0) <= 300: return d[k]
    if c in MEAT: return 150
    if re.search(r'ugotowan|gotowan', name) and c in ('Cereal Grains and Pasta', 'Legumes and Legume Products'): return 150
    if re.search(r'such[ay]$|Płatki owsiane|Mąka', name): return 60
    if re.search(r'^(Jogurt|Serek wiejski|Twarożek|Skyr|Kefir)', name): return 150
    if c == 'Nut and Seed Products': return 30
    if re.search(r'^(Ser |Parmezan|Mozzarella|Gouda|Edam|Feta|Brie|Camembert|Cheddar|Roquefort|Ricotta)', name): return 30
    return 100

def fmt(x): return str(round(x)) if x >= 10 else ('%.1f' % x).rstrip('0').rstrip('.')
def num(x): return ('%.1f' % x).rstrip('0').rstrip('.') if abs(x) < 100 else str(round(x))
def ustr(u): return ';'.join(k + ':' + fmt(v) for k, v in u)

base = re.search(r'BASE=`(.*?)`', open(os.path.join(root, 'core', 'foods.js'), encoding='utf-8').read(), re.S).group(1)
bnames = [l.split('|')[0] for l in base.split('\n')]
bn = {nz(n): n for n in bnames}
byname = {nz(n): i for i, n in pick}
lines, jedn, seen = [], [], set()
for fid, name in pick:
    k = nz(name)
    if k in bn or k in seen: continue
    seen.add(k)
    n = nut[fid]
    if 'kcal' not in n and 'kj' in n: n['kcal'] = n['kj'] / 4.184
    u = units(fid, name)
    c = cat[food[fid]['food_category_id']]
    lines.append('|'.join([name, str(round(n['kcal'])), num(n.get('p', 0)), num(n.get('f', 0)), num(n.get('c', 0)), fmt(gtyp(name, u, c)), ustr(u)]))
for b in bnames:
    fid = ALIAS.get(b) or byname.get(nz(b))
    if fid and fid in por:
        u = units(fid, b)
        if u: jedn.append(b + '|' + ustr(u))
lines = [popraw(l, 5) for l in lines]
jedn = [l for l in (popraw(l, 0) for l in jedn) if l.split('|')[1]]
niezuzyte()
lines.sort(key=lambda l: nz(l.split('|')[0]))
q = lambda s: s.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
print('''/* Podstawowe produkty po polsku z tabel USDA FoodData Central (SR Legacy, 2018; domena publiczna, CC0).
   Plik generuje tools/usda.py z wyboru i polskich nazw w tools/usda-wybor.txt; nie poprawiaj go ręcznie.
   PODST: nazwa|kcal|B|T|W na 100 g|typowa porcja g|porcje domowe (etykieta:gramy;...). Szklanka = 250 ml.
   JEDN: porcje domowe dla produktów z wbudowanej listy BASE (core/foods.js). */''')
print('export const PODST=`' + q('\n'.join(lines)) + '`;')
print('export const JEDN=`' + q('\n'.join(jedn)) + '`;')
print('%d produktów, %d porcji dla BASE' % (len(lines), len(jedn)), file=sys.stderr)
