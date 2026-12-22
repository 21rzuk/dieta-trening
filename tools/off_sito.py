#!/usr/bin/env python3
"""Sito na błędne wpisy w produkty.txt: produkty z Open Food Facts, których kalorie nie pasują do nazwy (np. „Jabłko” 20 kcal,
„Bułka z ziarnami” 527, „Emmentaler” 0). Zwykle ktoś wpisał wartości na porcję zamiast na 100 g. Zgodność kalorii z makro sprawdza już
off_clean.py, więc tu liczy się nazwa. Reguły tylko podpowiadają, bo „Mango” z 324 kcal to suszone mango, a nie błąd:
decyzje są w off_zle.txt (usunięcie albo jaśniejsza nazwa). Kod kreskowy usuniętego produktu aplikacja sprawdzi w sieci.
  python3 tools/off_sito.py produkty.txt            # podejrzane wpisy, o których off_zle.txt jeszcze nic nie mówi
  python3 tools/off_sito.py produkty.txt --zapisz   # stosuje off_zle.txt (po każdym odświeżeniu pliku, na końcu)"""
import os, re, sys, unicodedata

def nz(s):
    s = unicodedata.normalize('NFD', s.lower().replace('ł', 'l'))
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9%, ]', ' ', ''.join(c for c in s if not unicodedata.combining(c)))).strip()

# słowa, po których goły owoc albo warzywo przestaje być gołe
INNE = (r'\b(sok\w*|nektar\w*|nap\w*|susz\w*|liofil\w*|chips\w*|chrup\w*|dzem\w*|konfit\w*|powid\w*|mus\w*|sos\w*|salat\w*|zup\w*|krem\w*|ciast\w*|'
        r'baton\w*|jogurt\w*|ser\w*|lod\w*|herbat\w*|syrop\w*|syrup\w*|czekol\w*|czeko\w*|karmel\w*|cukier\w*|zel\w*|galaret\w*|prazon\w*|smaz\w*|pieczon\w*|'
        r'panier\w*|nadzie\w*|faszer\w*|olej\w*|oliw\w*|przecier\w*|koncentr\w*|puree|pure|proszk\w*|proszek|przypraw\w*|ziol\w*|kandyz\w*|syrop\w*|'
        r'smak\w*|aromat\w*|baby|kasz\w*|ryz\w*|owsian\w*|platk\w*|musli|granol\w*|bial\w*k\w*|protein\w*|whey|shake|smoothie|drink\w*|energy|piw\w*|'
        r'lech|wino|wodk\w*|likier\w*|kawa|kompot\w*|pasta|pasty|hummus|pesto|dressing|marynow\w*|konserw\w*|kiszon\w*|octow\w*|zalew\w*|'
        r'mieszan\w*|mix|chleb\w*|bulk\w*|makaron\w*|pierog\w*|placek|placki|nalesn\w*|kotlet\w*|mies\w*|kurcz\w*|ind\w*k\w*|losos\w*|tunczyk\w*|szynk\w*|'
        r'smiet\w*|mlek\w*|mlecz\w*|kakao\w*|orzech\w*|orzesz\w*|migdal\w*|kokos\w*|miod\w*|granulow\w*|mielon\w*|platki|pestk\w*|nasion\w*|'
        r'fruit\w*|snack\w*|crisp\w*|dried|juice|tea|gum\w*|cukierk\w*|landryn\w*|vitamin\w*|witamin\w*|zero|izo\w*|iso\w*|wafl\w*|w|z|ze|i|na|a la|po)\b')

def goly(slowo, lo, hi):  # sama nazwa owocu lub warzywa (z marką, odmianą, wagą)
    return (re.compile(r'^' + slowo + r'\b'), re.compile(INNE), lo, hi, 5)

def od(slowo, nie, lo, hi):
    return (re.compile(slowo), re.compile(nie) if nie else None, lo, hi, 99)

REG = [
    goly(r'jablk\w*', 35, 75), goly(r'gruszk\w*', 35, 75), goly(r'banan\w*', 70, 125), goly(r'pomaranc\w*', 30, 65), goly(r'mandaryn\w*', 30, 65),
    goly(r'cytryn[ay]\w*', 12, 50), goly(r'limonk\w*', 12, 50), goly(r'grejpfrut\w*', 25, 60), goly(r'truskawk\w*', 20, 50), goly(r'malin[ay]\b', 25, 70),
    goly(r'borowk\w*', 35, 80), goly(r'jezyn\w*', 25, 70), goly(r'wisni\w*', 35, 80), goly(r'czeresni\w*', 45, 90), goly(r'sliwk\w*', 35, 70),
    goly(r'brzoskwin\w*', 25, 90), goly(r'nektaryn\w*', 30, 65), goly(r'morel[ae]\b', 30, 70), goly(r'winogron\w*', 50, 90), goly(r'arbuz\w*', 18, 45),
    goly(r'melon\w*', 18, 50), goly(r'kiwi', 40, 80), goly(r'ananas\w*', 35, 90), goly(r'mango', 45, 90), goly(r'awokado|avocado', 110, 260),
    goly(r'pomidor(y|ki|)\b', 10, 45), goly(r'ogor(ek|ki)', 7, 40), goly(r'papryka (czerwona|zolta|zielona|slodka|ostra|swieza)', 14, 60),
    goly(r'marchew\w*', 20, 55), goly(r'ziemniak\w*', 55, 110), goly(r'cebul[ay]\b', 20, 60), goly(r'brokul\w*', 15, 50), goly(r'kalafior\w*', 12, 45),
    goly(r'pieczark\w*', 10, 45), goly(r'salat[ay] (lodowa|rzymska|maslowa)', 8, 30), goly(r'szpinak\w*', 10, 45), goly(r'cukini\w*', 10, 35), goly(r'burak\w*', 25, 75),
    # pieczywo: goła bułka albo chleb, bez nadzienia
    od(r'^(bulka|bulki|kajzerk\w*|bagietk\w*|chleb|chlebek|ciabatt\w*|grahamk\w*)\b', r'tart|chrup|maka|mieszank|mix|na bulk|proszk|zakwas w|czosnk|serow|nadzie|ser\b|serem|kielbas|szynk|pierni|koncentrat|bananow|protein|bialkow|niskow|keto|low carb|syrop|jajk|czip|chips|wypiek|przypraw|do chleba|maslem', 170, 460),
    # sery, tłuszcze, orzechy, słodycze: poniżej dolnej granicy to wartości na porcję
    od(r'^(ser )?(gouda|edamski|emm?ent[ah]*ler|cheddar|parmezan|grana padano|maasdam\w*|morski|podlaski|krolewski|tylzycki|salami ser|radamer|mimolette)\b', r'sos|zup|chips|snack|smak|topion|light|protein|bialk|vegan|roslin|alternat|chlodnik|krem|plastry topione|tostow', 220, 500),
    od(r'^mozz?arell\w*\b', r'pizz|sos|panier|salat|light|protein|bialk|wegan|vegan|roslin|caprese|pomidor|chips|stick|palusz', 130, 380),
    od(r'^(maslo|butter)( ekstra| extra| polskie| osselk\w*| smietankowe| naturalne)*( \d+ ?%?| \d+ ?g)*$', None, 600, 780),
    od(r'^(olej|oliwa)\b', r'spray|sos|w olej|sardyn|tunczyk|przypraw|ziolow w', 700, 905),
    od(r'^(migdal\w*|orzech\w*|pistacj\w*|orzeszk\w*|nerkowc\w*|slonecznik|pestki dyni)\b', r'mlek|napoj|mleko|jogurt|deser|smak|baton|ciast|maka|\bmak[ai]\b|zielon|kokos\w* swiez|woda|krem|syrop|czekol|lod|panier|mieszan|mix|odtluszcz|bial|karmel|miod|wasabi|rodzynk|zurawin|owoc|serek|cukier|kasza|w soli|chleb|pieczon\w* z', 480, 760),
    od(r'^(miod\b(?!ow)|miod (wielokwiat\w*|lipowy|gryczany|akacjowy|rzepakowy|spadziowy|nektarowy))', r'smak|pitn|napoj|piw|musztard|sos|herbat|orzech|wodk|likier|trojniak|dwojniak|poltorak', 250, 360),
    od(r'^czekolada\b(?! (do picia|na goraco|pitna))', r'napoj|mlek\w* z|pudding|deser|jogurt|kubk|goraca|pici|pitn|drink|proszk|smak|bez cukru|lod|shake|\binstant\b|naturaln\w* smak', 380, 680),
    # mięso i ryby: goła nazwa
    od(r'^(schab|karkowk\w*|losos|filet z (kurczaka|indyka|pstraga|dorsza)|piers z (kurczaka|indyka)|boczek|kielbas\w*|kabanos\w*|parowk\w*|szynka)\b', r'wegan|wegetar|roslin|zup|sos|bigos|fasol|salat|smak|danie|z ryz|makaron|warzyw|konjac|vege|przypraw|tofu', 55, 650),
    od(r'^(kabanos\w*)\b', r'wegan|wegetar|roslin|vege|zup', 200, 650), od(r'^boczek\b', r'roslin|vege|wegan|smak', 130, 700),
    # nabiał
    od(r'^mleko\b( \d+([,.]\d+)? ?%| uht| swieze| pelne| polskie| ekologiczne| bez laktozy| laktoz\w*| wiejskie| zageszczone nie)*( \(.*)?$', None, 30, 75),
    od(r'^(kefir|maslanka)( naturaln\w*)?$', None, 28, 75), od(r'^smietan(a|ka) (12|18|30|36) ?%$', None, 100, 370),
    # suche przyprawy i zioła mają kalorie
    od(r'(papryk\w* (wedzona|ostra|slodka)|czosnek granulowany|imbir mielony|pi?e?prz czarny|rozmaryn|ziele angielskie|cynamon|kurkuma|ziola prowansalskie|oregano|majeranek|curry mielone)$', r'sos|herbat|swiez|chips|kielbas|olej|napoj|ser\b', 100, 480),
    od(r'^kamis papryka', None, 100, 480),
]
# zero kalorii przy czymś, co kalorie na pewno ma
ZERO = re.compile(r'\b(panini|filet\w*|pierog\w*|frytk\w*|pasta|brownie|hummus|fasol\w*|papryk\w*|czosnek|grzyb\w*|emm\w*ler|mozz?arell\w*|gouda|misie|curry beef|'
                  r'morwa|pomaranc\w*|raw sauerkraut|nori|yeast|drozdze|piprz|pieprz|ziola prow\w*|zolza|kielbas\w*|szynk\w*|chleb\w*|bulk\w*|ciast\w*|jogurt\w*|serek|skyr|twarog\w*|mleko|orzech\w*|czekolad\w*)\b')
ZERO_NIE = re.compile(r'\b(nap\w*|drink\w*|energy|woda|wody|water|herbat\w*|tea|melisa|zero|elektrolit\w*|smak\w*|sirup|syrop\w*|slodzik\w*|konjac|spray|kwas|aromat\w*|protein\w*|extreme|shot|loyd|vitax|lipton|mineral\w*)\b')
SPREJ = re.compile(r'\b(cooking )?spray\b')

def zle(nazwa, kcal):
    """powód usunięcia albo ''"""
    n = nz(re.sub(r'\([^)]*\)', ' ', nazwa)); pelna = nz(nazwa)
    if kcal == 0 and ZERO.search(n) and not ZERO_NIE.search(pelna): return 'zero kcal'
    for re_tak, re_nie, lo, hi, slow in REG:
        if re_tak.search(n) and len(n.split()) <= slow and not (re_nie and re_nie.search(re_tak.sub(' ', n, count=1) if slow == 5 else n)):
            if not lo <= kcal <= hi: return f'poza {lo}–{hi}'
    return ''

if __name__ == '__main__':
    plik, zapis = sys.argv[1], '--zapisz' in sys.argv
    lista = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'off_zle.txt')
    zmiany = dict(l.rstrip('\n').split('|', 1) for l in open(lista, encoding='utf-8') if l.strip() and l[0] != '#')
    out, usun, nazwy, nowe = [], 0, 0, 0
    for l in open(plik, encoding='utf-8').read().split('\n'):
        a = l.split('|')
        if l.startswith('#') or len(a) < 6: out.append(l); continue
        z = zmiany.get(a[0])
        if z == '-': usun += 1; continue
        if z: nazwy += a[1] != z; a[1] = z; l = '|'.join(a)
        elif not zapis:
            p = zle(a[1], float(a[2]))
            if p: nowe += 1; print(f'{a[2]:>6}  {p:<16} {a[1]}  [{a[0]}]')
        out.append(l)
    if zapis: open(plik, 'w', encoding='utf-8').write('\n'.join(out)); print(f'usunięte: {usun}, zmienione nazwy: {nazwy}')
    else: print(f'podejrzane: {nowe}', file=sys.stderr)
