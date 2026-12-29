# Jak off_filter.py, ale dla angielskiej wersji: produkty z krajów anglojęzycznych z pełnym makro. Czyta zrzut CSV ze stdin.
# curl -s https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/en.openfoodfacts.org.products.csv.gz | gzip -dc \
#   | grep -E 'code|en:(united-kingdom|united-states|ireland|australia|canada|new-zealand)' | python3 tools/off_filter_en.py > en.tsv
# (urwane pobieranie poznasz po braku kodów 50...: sprawdź, czy curl i gzip skończyły bez błędu)
# potem: python3 tools/off_clean.py en.tsv en-all.txt RRRR-MM-DD i python3 tools/off_top_en.py en-all.txt i18n/products-en.txt 40000
# Nazwa w obcym języku (np. francuska z Kanady) odpada.
import sys, csv, re
csv.field_size_limit(10**9)
r = csv.reader(sys.stdin, delimiter='\t', quoting=csv.QUOTE_NONE)
h = next(r)
ix = {k: i for i, k in enumerate(h)}
C = re.compile(r'en:(united-kingdom|united-states|ireland|australia|canada|new-zealand)\b')
FOREIGN = re.compile(r"[ąćęłńśźżàâèêëîïôûùüÿœæãõåøäößčřšžů\u0370-\u03ff\u0400-\u04ff\u0600-\u06ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]"
                     r"|\b(mit|und|ohne|milch|käse|nussmix|vollkorn\w*|schokolade|zartbitter\w*|hafer\w*|joghurt|magerquark|natur|bio|wasser|erdnuss\w*|haselnuss\w*|mandeln|butterkeks|brot|knusper\w*"
                     r"|avec|sans|aux?|des|les?|la|du|de|et|lait|fromage|jus|poulet|noix|eau|huile|beurre|noir|blanc|farine|pain|tartines?|flocons|petits?|chocolat|biscuits? au|yaourt|nature|pâtes|riz|sucre|miel|amandes?|noisettes?|cacahu\w+|jambon|thon|saumon|oeufs?|compote|confiture|moutarde|boisson|légumes?|pois|haricots|lentilles"
                     r"|con|sin|leche|queso|galletas|pollo|arroz|agua|aceite|atún|avena|harina|pan|huevos|cacahuete\w*|almendras?|tomate|frijoles|tostadas|sabor|natural de"
                     r"|senza|cioccolato|fondente|succo|formaggio|biscotti|integrale|fagioli|ceci|acqua|olio|farro|di|del|alla|met|zonder|melk|kaas|och|med|z|bez|smaku)\b", re.I)
E2 = re.compile(r'[éáíóúñç]', re.I)  # w angielskich nazwach tylko kilka słów ma takie litery
OKW = re.compile(r'cr[eè]me|jalape[nñ]o|pur[eé]e|caf[eé]|saut[eé]|a[cç]a[ií]|piment|p[aâ]t[eé]|ros[eé]|frapp[eé]|entr[eé]e|souffl[eé]|gruy[eè]re|nestl[eé]|brul[eé]e|brûl[eé]e|glac[eé]|flamb[eé]|fra[iî]che|pi[nñ]a|habanero|gourmet', re.I)
def foreign(n):
    n = OKW.sub('', n)
    return bool(FOREIGN.search(n) or E2.search(n))
out = csv.writer(sys.stdout, delimiter='\t', quoting=csv.QUOTE_NONE, escapechar='\\')
def f(v):
    try:
        x = float(v); return x if x == x else None
    except Exception:
        return None
n = kept = 0
for row in r:
    n += 1
    if len(row) < len(h) or not C.search(row[ix['countries_tags']]):
        continue
    name = row[ix['product_name']].strip()
    if not name or foreign(name):
        continue
    kcal = f(row[ix['energy-kcal_100g']])
    if kcal is None:
        kj = f(row[ix['energy_100g']]); kcal = kj / 4.184 if kj is not None else None
    p, fa, c = f(row[ix['proteins_100g']]), f(row[ix['fat_100g']]), f(row[ix['carbohydrates_100g']])
    if None in (kcal, p, fa, c):
        continue
    out.writerow([row[ix['code']], name.replace('\t', ' '), row[ix['brands']].replace('\t', ' '), row[ix['quantity']].replace('\t', ' '), row[ix['serving_quantity']],
                  round(kcal, 1), p, fa, c, row[ix['unique_scans_n']] or 0, row[ix['last_modified_t']], '',
                  row[ix['fiber_100g']], row[ix['alcohol_100g']], row[ix['polyols_100g']]])
    kept += 1
print(f'rows={n} kept={kept}', file=sys.stderr)
