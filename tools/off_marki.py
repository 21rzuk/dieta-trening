#!/usr/bin/env python3
"""Skraca producentów w nawiasie na końcu nazwy do samej marki: „Snickers (Mars Wrigley Confectionery UK Limited)” -> „Snickers (Mars)”.
Nie rusza produktów z piekarni i sieci (9. pole) ani nazw, które po skróceniu byłyby takie same jak inny produkt o innych kaloriach (szukanie pokazuje jedną).
Przy okazji zamienia &quot; i &amp; na zwykłe znaki.
  python3 tools/off_marki.py produkty.txt             # co by się zmieniło
  python3 tools/off_marki.py produkty.txt --zapisz    # po off_sito.py; to samo dla i18n/products-en.txt; potem podbić DBV w core/foods.js"""
import html, re, sys

FORMA = re.compile(r'''[\s,.-]*\b(sp\.?\s*z\.?\s*o\.?\s*o\.?|spółka\sz\sograniczoną\sodpowiedzialnością|spółka\s(jawna|akcyjna)|sp\.?\s?j\b.*|s\.\s?a\.?(\s?u\.?)?|sa/nv|s\.?r\.?[lo]\b\.?|s\.?p\.?a\b\.?|b\.v\.?|
  gmbh(\s*&\s*co\.?(\s*kg)?)?|ag|a/s|ab|inc|llc|l\.l\.c|ltd|co\.?[,\s-]*ltd|corporation|corp|(?<!the\s)(public\s)?(limited\sliability\s)?company(\s+limited)?|limited|plc)\.?$''', re.I | re.X)
POCZ = re.compile(r'^(the (?=.+ compan)|(okręgowa |średzka |krajowa )?spółdzielnia mleczarska (w )?|zakład(y)? (mięsne|cukiernicz[eay]|drobiarskie) )', re.I)
MARKI = [(r'mars\b.*(wrigley|polska|uk|inc).*', 'Mars'), (r'coca[- ]cola\b.+|.*\bthe coca[- ]cola company.*', 'Coca-Cola'), (r'cereal partners.*', 'Nestlé'), (r'mondel[eē]z .+', 'Mondelez'),
         (r'ferrero (?!rocher).+', 'Ferrero'), (r'nestl[eé] .+', 'Nestlé'), (r'danone .+', 'Danone'), (r'pepsico .+', 'PepsiCo'), (r'unilever .+', 'Unilever'), (r'olimp (sport nutrition|laboratories).*', 'Olimp'),
         (r'(?=.{16}).*\bcarrefour\b.*', 'Carrefour'), (r'auchan .+', 'Auchan'), (r'maspex .+', 'Maspex'), (r'zott polska.*', 'Zott'), (r'oshee polska.*', 'Oshee'), (r'carlsberg .+', 'Carlsberg'),
         (r'trec nutrition.*', 'Trec'), (r'makłowicz i synowie', 'Makłowicz'), (r'monster energy company', 'Monster'), (r'jeronimo martins.*', 'Biedronka'), (r'(\S.*?)[ -]+biedronka', r'\1'), (r'bonduelle restauration', 'Bonduelle'),
         (r'connoisseur seafood collection', 'Connoisseur'), (r'kevin levrone signature series', 'Kevin Levrone'), (r'regionalne polskie (szlaki|smaki)( ?/? ?lidl)?', 'Lidl'),
         (r'.*\bsain?t?sbury[’\']?s\b.+|.+\bsainsbury[’\']?s', "Sainsbury's"), (r'(essential )?waitrose & partners( .+)?', 'Waitrose'), (r'nature valley marca exclusiva', 'Nature Valley'),
         (r'kashi .*solana beach.*', 'Kashi'), (r'pikok od krajana.*', 'Pikok'), (r'pasieki rodziny sadowskich|manufaktura rodziny sadowskich', 'Sadowscy')]

def marka(m):
    s = html.unescape(m + ';' if re.search(r'&\w+$', m) else m).replace('"', '').replace('„', '').replace('”', '').strip()
    for wz, na in MARKI:
        if re.fullmatch(wz, s, re.I): return re.sub(wz, na, s, flags=re.I)
    if re.match('the .*company$', s, re.I): return s
    t = s
    while True:
        u = FORMA.sub('', t).strip(' ,.-')
        if u == t or len(u) < 3: break
        t = u
    u = POCZ.sub('', t).strip()
    return (u[0].upper() + u[1:]) if len(u) >= 3 else t

def main():
    p = sys.argv[1]; L = open(p, encoding='utf-8').read().split('\n'); R = [l.split('|') for l in L]
    dobre = [not l.startswith('#') and len(a) >= 6 for l, a in zip(L, R)]
    sa = {}; n = 0
    for a, d in zip(R, dobre):
        if d: sa.setdefault(a[1].lower(), float(a[2]))
    for i, a in enumerate(R):
        if not dobre[i] or len(a) > 8: continue
        czysta = a[1]
        while html.unescape(czysta) != czysta: czysta = html.unescape(czysta) # „&quot;Halina&quot;”
        czysta = re.sub(r'&(quot|amp)$', '', czysta).replace('|', ' ')
        m = re.search(r' \(([^()]{4,})\)$', czysta)
        nowa = czysta[:m.start()] + f' ({marka(m[1])})' if m else czysta
        if nowa == a[1] or len(nowa) >= len(a[1]) or abs(sa.get(nowa.lower(), float(a[2])) - float(a[2])) > 5 + .05 * float(a[2]): continue
        if '--zapisz' not in sys.argv: print(a[1], '->', nowa)
        sa.setdefault(nowa.lower(), float(a[2])); a[1] = nowa; L[i] = '|'.join(a); n += 1
    print(n, 'nazw skróconych', file=sys.stderr)
    if '--zapisz' in sys.argv: open(p, 'w', encoding='utf-8').write('\n'.join(L))

main()
