# Jak off_filter.py, ale z pełnego zrzutu JSONL Open Food Facts, który ma polskie nazwy (product_name_pl).
# Bierze: produkty z polską nazwą (z każdego kraju, np. Lidl i Biedronka z obcymi kodami), sprzedawane w Polsce
# (countries_tags en:poland) i z polskim kodem 590 (nazwa w głównym języku, jeśli nie jest obca). Nazwa: polska, gdy jest.
# Pełny zrzut ma ok. 14 GB, więc najpierw zostawia się tylko linie z polską nazwą albo Polską (grep), potem ten skrypt:
# curl -s https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/openfoodfacts-products.jsonl.gz | gzip -dc \
#   | grep -E '"product_name_pl":"[^"]|"en:poland"' | python3 tools/off_jsonl.py > pl.tsv
# potem jak zwykle: python3 tools/off_clean.py pl.tsv produkty.txt RRRR-MM-DD
import sys, json, csv, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'off_filter.py'), encoding='utf-8').read()
ns = {}
exec(src[src.index('PL = re.compile'):src.index('n = kept = 0')], {'re': __import__('re')}, ns)  # te same wzorce PL i FOREIGN
PL, FOREIGN = ns['PL'], ns['FOREIGN']
def f(v):
    try:
        x = float(v); return x if x == x else None
    except Exception:
        return None
out = csv.writer(sys.stdout, delimiter='\t', quoting=csv.QUOTE_NONE, escapechar='\\')
n = kept = 0
for line in sys.stdin:
    n += 1
    try:
        d = json.loads(line)
    except Exception:
        continue
    code = str(d.get('code') or '')
    tagged = 'en:poland' in (d.get('countries_tags') or [])
    pl = (d.get('product_name_pl') or '').strip()
    name = pl
    if not name and (d.get('lang') == 'pl'):
        name = (d.get('product_name') or '').strip()
    if not name and (tagged or code.startswith('590')):
        name = (d.get('product_name') or '').strip()
        if name and not tagged and not PL.search(name) and FOREIGN.search(name):
            continue
    if not name:
        continue
    nu = d.get('nutriments') or {}
    if not nu.get('proteins_100g') and nu.get('proteins_100g') != 0:  # nowy układ zrzutu (2026): nutrition.aggregated_set na 100 g
        ag = ((d.get('nutrition') or {}).get('aggregated_set') or {})
        if ag.get('per', '100g') in ('100g', '100ml') and ag.get('preparation', 'as_sold') == 'as_sold':
            nu = {k + '_100g': v.get('value') for k, v in (ag.get('nutrients') or {}).items() if isinstance(v, dict)}
            if 'energy-kj_100g' in nu and 'energy_100g' not in nu: nu['energy_100g'] = nu['energy-kj_100g']
    kcal = f(nu.get('energy-kcal_100g'))
    if kcal is None:
        kj = f(nu.get('energy_100g')); kcal = kj / 4.184 if kj is not None else None
    p, fa, c = f(nu.get('proteins_100g')), f(nu.get('fat_100g')), f(nu.get('carbohydrates_100g'))
    if None in (kcal, p, fa, c):
        continue
    br = d.get('brands') or ''
    br = ','.join(br) if isinstance(br, list) else str(br)
    cl = lambda s: str(s or '').replace('\t', ' ').replace('\n', ' ')
    out.writerow([code, cl(name), cl(br), cl(d.get('quantity')), d.get('serving_quantity') or '', round(kcal, 1), p, fa, c,
                  d.get('unique_scans_n') or 0, d.get('last_modified_t') or '', ','.join(d.get('categories_tags') or [])[:300],
                  nu.get('fiber_100g', ''), nu.get('alcohol_100g', ''), nu.get('polyols_100g', '')])
    kept += 1
print(f'rows={n} kept={kept}', file=sys.stderr)
