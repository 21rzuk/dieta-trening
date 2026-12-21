# Angielska baza do wyszukiwarki: z wyniku off_clean.py bierze N najczęściej skanowanych produktów (plik jest już tak ułożony),
# po jednym na parę nazwa + makro. python3 tools/off_top_en.py en-all.txt i18n/products-en.txt 40000
import sys
src, dst, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
seen, out = set(), []
for l in open(src, encoding='utf-8'):
    if l.startswith('#'):
        date = l.split('Stan na ')[1][:10]; continue
    a = l.rstrip('\n').split('|')
    k = (a[1].lower(), a[2], a[3])
    if k in seen: continue
    seen.add(k); out.append(l)
    if len(out) >= n: break
with open(dst, 'w', encoding='utf-8') as f:
    f.write(f'# Extract from Open Food Facts (openfoodfacts.org), ODbL 1.0. As of {date}. Format: code|name|kcal|protein|fat|carbs (per 100 g)|portion in g\n')
    f.writelines(out)
print(len(out), 'products', file=sys.stderr)
