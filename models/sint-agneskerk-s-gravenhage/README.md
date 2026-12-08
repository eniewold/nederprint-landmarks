# Sint Agneskerk, Den Haag

De neogotische kruisbasiliek aan de Beeklaan 186 en 188 is in 1902–1903 gebouwd door de architecten A.A.J. Margry en J.M. Snickers. Kerk en pastorie zijn gemeentelijk monument WN717. Na de brand van 1983 zijn de daken, torenspits en een groot deel van het interieur hersteld. Het model toont de herstelde toestand.

## Bronnen en maten

- [Monumentenzorg Den Haag, Beeklaan 186 en 188](https://monumentenzorgdenhaag.nl/monumenten/beeklaan-186-en-188) beschrijft de achtkante toren, zijkapellen, schoorbogen, het vijfzijdige portaal en de doopkapel. Gebruikte schuine foto’s in volgorde van het vergelijkblad zijn `beeklaan-188-4.jpg`, `01192011320.jpg`, `beeklaan-188-21.jpg` en `beeklaan-188-18.jpg`.
- [BAG en 3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100001764160) leveren de contour van kerk en verbonden pastorie in één pand van circa 1.819 m² en de helling van de afzonderlijke kappen.
- [AHN](https://www.ahn.nl/ahn-viewer) geeft een nok van circa +23,65 m NAP voor het schip. De hoogste rastertreffer op de naaldspits is +52,22 m NAP in AHN5, tegen +49,78 m NAP in AHN4. De referentiegrond rond kerk en pastorie is +1,24 m NAP.
- De RD-oorsprong ligt op (79155, 454519). Lokaal +X staat dwars op het schip met een hoek van −50,25° ten opzichte van RD-oost.

## Model en print

Schip, dwarsschip, koor, zijbeuken, voorportaal, doopkapel, toren en pastorie hebben afzonderlijke bouwvolumes en analytische dakvlakken. De geschoorde zijde heeft drie openingen onder de schuine schoorbogen. Op 1:1000 meet de binaire STL 45,10 × 61,58 × 51,88 mm. Hij telt 2.608 driehoeken in één gesloten component, met precies twee driehoeken per rand, nul ontaarde driehoeken en geen vlakken waarvoor steun nodig is.

De vier modelaanzichten zijn naast dezelfde PDOK 3D Basisvoorziening als op de kaart en schuine gemeentefoto’s gelegd. De doorgaande hoge nok, dwarsgevels, het koor en de lagere pastorie volgen de reconstructie. Voor de hoge slanke toren aan de Beeklaan, die in PDOK sterk is afgetopt, volgen romp en spits AHN en foto’s. De spits eindigt op +52,40 m NAP op basis van de hoogste AHN5-treffer en de foto’s. De wimbergen, galmnissen, spitsboogramen, dakaansluitingen en schoorbogen zijn vereenvoudigd. Haan en raamroeden zijn weggelaten.

`node scripts/generate-sint-agneskerk-s-gravenhage.mjs`

[Kaartcontrole](http://localhost:3000/kaart/52.07375/4.28090/200/1x1/0)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
