# Buduje core/z-polki.js: nazwy tak, jak stoją na opakowaniach w polskich sklepach („Filet wędzony z kurczaka”, „Krakowska sucha”, „Ser salami”),
# z medianą wartości z etykiet w produkty.txt (Open Food Facts, licencja ODbL).
# Wybór nazw, porcji i wzorców: tools/polka-wybor.txt
# python3 tools/polka.py > core/z-polki.js   (podsumowanie idzie na stderr: ile etykiet, widełki, przykłady)
import os, re, statistics as st, sys, unicodedata

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')


def nz(s):
    s = s.lower().replace('ł', 'l')
    return ''.join(c for c in unicodedata.normalize('NFD', s) if unicodedata.category(c) != 'Mn')


def etykiety():
    L = []
    for l in open(os.path.join(ROOT, 'produkty.txt'), encoding='utf8'):
        c = l.rstrip('\n').split('|')
        if len(c) < 6 or not c[0].isdigit():  # bez kodu: piekarnie i sieci
            continue
        L.append((nz(re.sub(r'\s*\([^)]*\)?\s*$', '', c[1])).strip(), *(float(x) for x in c[2:6])))
    return L


def liczba(x):
    return f'{x:.1f}'.rstrip('0').rstrip('.')


def main():
    P = etykiety()
    o, zle = [], 0
    for l in open(os.path.join(ROOT, 'tools', 'polka-wybor.txt'), encoding='utf8'):
        l = l.rstrip('\n')
        if not l or l[0] == '#':
            continue
        nazwa, porcja, wzor = l.split('|', 2)
        tak, _, nie = wzor.partition('~~')
        R = [p for p in P if re.search(tak, p[0]) and not (nie and re.search(nie, p[0]))]
        if len(R) < 3:  # z dwóch etykiet nie ma mediany
            print(f'ZA MAŁO ETYKIET ({len(R)}): {nazwa}', file=sys.stderr)
            zle = 1
            continue
        m = st.median(p[1] for p in R)
        S = [p for p in R if .5 * m <= p[1] <= 2 * m]  # proszek obok gotowego, literówka w kaloriach
        k, b, t, w = (st.median(p[i] for p in S) for i in range(1, 5))
        kc = sorted(p[1] for p in S)
        makro = 4 * b + 9 * t + 4 * w
        uwaga = '' if abs(makro - k) <= max(.15 * k, 12) else '  MAKRO NIE PASUJE DO KALORII'
        print(f'{nazwa}: {len(R)} etykiet, {k:g} kcal ({kc[len(kc) // 4]:g}–{kc[3 * len(kc) // 4]:g}), {b:g}/{t:g}/{w:g}, z makra {makro:.0f}{uwaga}; '
              + '; '.join(sorted({p[0][:32] for p in S})[:3]), file=sys.stderr)
        o.append('|'.join([nazwa, str(round(k)), liczba(b), liczba(t), liczba(w), porcja]))
    print('''/* Nazwy tak, jak stoją na opakowaniach w polskich sklepach. Kalorie i makro to mediana etykiet z produkty.txt (Open Food Facts, licencja ODbL).
   Plik generuje tools/polka.py z wyboru w tools/polka-wybor.txt; nie poprawiaj go ręcznie. POLKA: nazwa|kcal|B|T|W na 100 g|typowa porcja g.
   Stoi przed core/podstawowe.js, więc tę samą nazwę bierze z polskich etykiet, a nie z amerykańskich tabel; domowe miary zostają stamtąd. */
export const POLKA=`''' + '\n'.join(o) + '`;')
    sys.exit(zle)


main()
