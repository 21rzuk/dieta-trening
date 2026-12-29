# Buduje core/swiat.js: dania świata (curry, pad thai, paella, samosa...) z tabel USDA FNDDS 2021-2023, domena publiczna (CC0).
# Polskie nazwy i wybór są w tools/fndds-wybor.txt (fdc_id|nazwa|porcja). Dane:
#   https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_csv_2024-10-31.zip
# Przyprawy, soki i mięsa, których tam nie ma, z USDA SR Legacy (link w tools/usda.py), numery fdc_id się nie powtarzają.
# python3 tools/fndds.py <folder FNDDS z food.csv> <folder SR Legacy z food.csv> > core/swiat.js
import csv, os, sys
def rd(n):
    for d in sys.argv[1:3]: yield from csv.DictReader(open(os.path.join(d, n), encoding='utf-8'))
pick = [l.rstrip('\n').split('|') for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fndds-wybor.txt'), encoding='utf-8') if l.strip() and l[0] != '#']
ids = {p[0] for p in pick}
assert len(ids) == len(pick), 'powtórzony numer'
NUT = {'208': 0, '203': 1, '204': 2, '205': 3, '1008': 0, '1003': 1, '1004': 2, '1005': 3}  # ten zbiór używa starych numerów składników
nut = {i: [None] * 4 for i in ids}
for r in rd('food_nutrient.csv'):
    if r['fdc_id'] in ids and r['nutrient_id'] in NUT: nut[r['fdc_id']][NUT[r['nutrient_id']]] = float(r['amount'])
por = {r['fdc_id']: float(r['gram_weight']) for r in rd('food_portion.csv') if r['fdc_id'] in ids and r.get('portion_description') == 'Quantity not specified'}
r1 = lambda x: ('%.1f' % x).rstrip('0').rstrip('.')
out = []
for i, name, g in pick:
    k, p, f, c = nut[i]  # brak wartości zatrzymuje skrypt
    if abs(4 * p + 9 * f + 4 * c - k) > max(12, .12 * k): print('Kalorie nie z samego makro (alkohol?): ' + name, file=sys.stderr)
    out.append('|'.join([name, '%.0f' % k, r1(p), r1(f), r1(c), g or '%.0f' % por[i]]))
print('''/* Dania świata i rzadsze produkty z tabel USDA FNDDS 2021-2023 i SR Legacy (CC0), polskie nazwy w tools/fndds-wybor.txt. Format jak core/dania.js.
   Plik generowany: python3 tools/fndds.py. */
export const SWIAT=`%s`;''' % '\n'.join(out))
print(len(out), 'dań', file=sys.stderr)
