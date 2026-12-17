# Czyta zrzut CSV Open Food Facts ze stdin (TSV) i zostawia produkty sprzedawane w Polsce z pełnymi makro.
import sys, csv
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
n = kept = 0
for row in r:
    n += 1
    if len(row) < len(h):
        continue
    if 'en:poland' not in row[ix['countries_tags']]:
        continue
    name = row[ix['product_name']].strip()
    if not name:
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
