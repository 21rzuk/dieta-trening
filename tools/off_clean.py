# Zamienia pl.tsv (wyciąg z Open Food Facts) na zwarty plik produkty.txt dla aplikacji.
import csv, sys, re, unicodedata
csv.field_size_limit(10**9)
src, dst, stamp = sys.argv[1], sys.argv[2], sys.argv[3]
def f(v):
    try:
        x = float(v); return x if x == x else None
    except Exception:
        return None
def fmt(x):
    x = round(x, 1)
    return str(int(x)) if x == int(x) else str(x)
def nice(s):
    s = re.sub(r'\s+', ' ', s.replace('|', '/')).strip(' -,.;')
    letters = [c for c in s if c.isalpha()]
    if len(letters) > 3 and sum(c.isupper() for c in letters) / len(letters) > 0.8:
        s = s.lower()
        s = s[0].upper() + s[1:]
    elif s and s[0].islower():
        s = s[0].upper() + s[1:]
    return s
best = {}
bad = {'macro': 0, 'energy': 0, 'name': 0}
for row in csv.reader(open(src, encoding='utf-8'), delimiter='\t', quoting=csv.QUOTE_NONE, escapechar='\\'):
    code, name, brands, qty, serv, kcal, p, fa, c, scans, lm, cats, fib, alc, pol = row[:15]
    code = re.sub(r'\D', '', code)
    if not (8 <= len(code) <= 14):
        code = ''
    kcal, p, fa, c = f(kcal), f(p), f(fa), f(c)
    fib, alc, pol = f(fib) or 0, f(alc) or 0, f(pol) or 0
    if None in (kcal, p, fa, c) or min(kcal, p, fa, c) < 0 or max(p, fa, c) > 100 or p + fa + c > 101 or kcal > 900:
        bad['macro'] += 1; continue
    est = 4 * p + 9 * fa + 4 * max(0, c - pol) + 2.4 * pol + 2 * fib + 5.5 * alc
    if abs(kcal - est) > max(25, 0.2 * max(kcal, est)):
        bad['energy'] += 1; continue
    name = nice(name)
    if len(re.sub(r'[^\w]', '', name)) < 3 or re.fullmatch(r'[\d\W_]+', name):
        bad['name'] += 1; continue
    brand = nice(re.sub(r'\s*\(.*?\)', '', brands.split(',')[0])) if brands else ''
    full = name if (not brand or brand.lower() in name.lower()) else f'{name} ({brand})'
    full = full[:90]
    g = f(serv)
    g = g if g and 1 <= g <= 1500 else 100
    key = code or full.lower()
    sc = int(f(scans) or 0)
    rec = (sc, int(f(lm) or 0), code, full, kcal, p, fa, c, g)
    if key not in best or rec[:2] > best[key][:2]:
        best[key] = rec
# ta sama nazwa i te same makro pod różnymi kodami zostają, bo kody się przydają do skanera
recs = sorted(best.values(), key=lambda r: (-r[0], -r[1]))
with open(dst, 'w', encoding='utf-8') as out:
    out.write(f'# Wyciąg z Open Food Facts (openfoodfacts.org), licencja ODbL 1.0. Stan na {stamp}. Format: kod|nazwa|kcal|białko|tłuszcz|węglowodany (na 100 g)|porcja w g\n')
    for sc, lm, code, full, kcal, p, fa, c, g in recs:
        out.write('|'.join([code, full, fmt(kcal), fmt(p), fmt(fa), fmt(c)] + ([fmt(g)] if g != 100 else [])) + '\n')
print(len(recs), 'products', bad, file=sys.stderr)
