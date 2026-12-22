#!/usr/bin/env python3
"""Wkłada produkty z tools/miejsca.txt (piekarnie, kawiarnie, sieci) na początek produkty.txt, bez kodu kreskowego.
Na początku, bo wyszukiwarka bierze z pliku pierwsze 40 trafień. Można puszczać wielokrotnie: poprzedni blok jest podmieniany.
Dziewiąte pole mówi aplikacji, że to produkt firmy: „1” z wagą całej sztuki (podpowiadaną bez poprawek), „0” bez wagi.
  python3 tools/miejsca.py produkty.txt            # tylko sprawdza listę
  python3 tools/miejsca.py produkty.txt --zapisz   # po każdym odświeżeniu pliku, na końcu; potem zmienić DBV"""
import os, sys

NAGL = '# Bez kodu: produkty z piekarni i sieci, ze stron tych firm (adresy w tools/miejsca.txt), nie z Open Food Facts.'
zrodlo = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'miejsca.txt')
marka, slowa, out, zle, nazwy = '', '', [], [], set()
for nr, l in enumerate(open(zrodlo, encoding='utf-8'), 1):
    l = l.strip()
    if not l or l[0] == '#': continue
    if l[0] == '=': marka, _, slowa = (x.strip() for x in l[1:].split('|')[0].partition(';')); continue
    a = l.split('|')
    try:
        if len(a) != 6 or not marka: raise ValueError('zła liczba pól albo brak marki')
        kcal, b, t, w = map(float, a[1:5])
        g = float(a[5]) if a[5] else 0
    except ValueError as e:
        zle.append(f'{nr}: {l} ({e})'); continue
    # błonnik i polialkohole mają mniej kalorii niż węglowodany, dlatego odchyłka nie może być zerowa
    licz = 4 * b + 9 * t + 4 * w
    if abs(licz - kcal) > max(15, .12 * kcal): zle.append(f'{nr}: {l} (z makro wychodzi {licz:.0f} kcal)')
    if b + t + w > 101 or kcal > 900 or a[5] and not 5 <= g <= 3000: zle.append(f'{nr}: {l} (wartości poza zakresem)')
    n = f'{a[0]} ({marka})'
    if n.lower() in nazwy: zle.append(f'{nr}: {n} drugi raz')
    nazwy.add(n.lower())
    out.append('|'.join(['', n, *a[1:5]] + [a[5], slowa, '1' if a[5] else '0']))
if zle: sys.exit('Do poprawy w tools/miejsca.txt:\n' + '\n'.join(zle))
if '--zapisz' in sys.argv:
    plik = sys.argv[1]
    L = open(plik, encoding='utf-8').read().split('\n')
    if NAGL in L:  # poprzedni blok: nagłówek i wiersze bez kodu tuż pod nim (dalej w pliku bywają też produkty z OFF bez kodu)
        i = j = L.index(NAGL); j += 1
        while L[j].startswith('|'): j += 1
        del L[i:j]
    open(plik, 'w', encoding='utf-8').write('\n'.join([L[0], NAGL, *out, *L[1:]]))
print(f'{len(out)} produktów z miejsc')
