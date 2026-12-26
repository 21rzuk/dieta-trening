# Dźwig nad miastem

Osobna gra offline: stawianie pięter i pytania z finansowania nieruchomości. Nie korzysta z kodu Szlifu.

`sw.js` trzyma stronę w IndexedDB, a nie w Cache, bo `sw.js` Szlifu kasuje cudze pamięci podręczne z tej samej domeny.
