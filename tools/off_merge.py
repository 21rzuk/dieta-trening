# Łączy dotychczasowy produkty.txt (z CSV, off_filter.py + off_clean.py) z wyciągiem z pełnego zrzutu JSONL
# (off_jsonl.py + off_clean.py), który ma polskie nazwy. Nowe kody dochodzą; przy wspólnym kodzie wartości i polska nazwa
# z JSONL wygrywają, chyba że nowa nazwa jest obca albo to sama marka, a stara była dłuższa.
# python3 tools/off_merge.py produkty.txt jsonl.txt RRRR-MM-DD > nowy.txt
import sys, re, os
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'off_filter.py'), encoding='utf-8').read()
ns = {}
exec(src[src.index('PL = re.compile'):src.index('n = kept = 0')], {'re': re}, ns)
PL, FOREIGN = ns['PL'], ns['FOREIGN']
def rd(p):
    out = {}
    for l in open(p, encoding='utf-8'):
        if l.startswith('#') or not l.strip(): continue
        a = l.rstrip('\n').split('|'); out[a[0] or a[1].lower()] = a
    return out
old, new, stamp = rd(sys.argv[1]), rd(sys.argv[2]), sys.argv[3]
base = lambda n: re.sub(r'\s*\([^)]*\)$', '', n).strip()
keep = ren = 0
res = dict(old)
for k, a in new.items():
    if k in old:
        o = old[k]
        nb, ob = base(a[1]), base(o[1])
        worse = (FOREIGN.search(nb) and not PL.search(nb)) or (len(nb.split()) < 2 <= len(ob.split()))
        if worse:
            a = [a[0], o[1]] + a[2:]; keep += 1
        elif a[1] != o[1]: ren += 1
    res[k] = a
print(f'# Wyciąg z Open Food Facts (openfoodfacts.org), licencja ODbL 1.0. Stan na {stamp}. Format: kod|nazwa|kcal|białko|tłuszcz|węglowodany (na 100 g)|porcja w g')
for a in res.values(): print('|'.join(a))
print(f'stare {len(old)}, z JSONL {len(new)}, razem {len(res)}, nowych {len(res) - len(old)}, nowa nazwa {ren}, stara nazwa zostaje {keep}', file=sys.stderr)
