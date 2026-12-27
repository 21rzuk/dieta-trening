# Dźwig nad miastem

Osobna gra offline: pytania z finansowania nieruchomości i minigry. Nie korzysta z kodu Szlifu.

`sw.js` trzyma stronę w IndexedDB, a nie w Cache, bo `sw.js` Szlifu kasuje cudze pamięci podręczne z tej samej domeny.
