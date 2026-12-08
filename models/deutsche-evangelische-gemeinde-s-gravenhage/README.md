# Deutsche Evangelische Gemeinde (’s-Gravenhage)

De Deutsche Evangelische Kirche aan Bleijenburg 5 werd in 1860–1861 gebouwd naar ontwerp van H. Wentzel. De neogotische zaalkerk, de toren direct achter de trapgevel en de aangrenzende pastorie staan samen geregistreerd als rijksmonument 459703. De kerk is met haar voorgevel opgenomen in de straatwand. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/459703)

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 81.643, 455.283 |
| Lokale x-as | 25,76° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0518100000207240` |
| Maaiveldreferentie | +0,83 m NAP, mediaan rond kerk en pastorie uit AHN5 DTM |
| Hoofdnok | circa +18,60 m NAP |
| Torenspits | +42,56 m NAP, onder het ijzeren kruis. Hoogste AHN5-celwaarde +42,96 m |
| Begrenzing lokaal | x −19,60 tot +20,834 m, y −6,02 tot +8,28 m, z −0,72 tot +41,73 m |
| Print op 1:1000 | 40,43 × 14,30 × 42,45 mm |

## Bronnen en aannames

- BAG, 3DBAG en AHN5 bepalen de plaatsing, de hoofdvorm van het schilddak en de samengestelde pastorie. De schuine gemeentelijke luchtfoto verfijnt de achterkant en de aansluiting van pastorie en kerk. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000207240), [AHN Viewer](https://www.ahn.nl/ahn-viewer), [Monumentenzorg Den Haag](https://monumentenzorgdenhaag.nl/monumenten/bleijenburg-5?registerblad=1)
- De echte PDOK-toren is korter en eenvoudiger. De vierkante schacht, achthoekige klokgeleding en slanke spits volgen de straatfoto’s en AHN5. Het aantal en de vorm van de grotere pinakels volgen de foto's. De spitsmaten, het profiel van de lijsten, de boogdiepten en de vensterindeling van de pastorie zijn benaderd. [Torenfoto van Monumentenzorg Den Haag](https://monumentenzorgdenhaag.nl/uploads/b/bleijenburg-5/bleijenburg-03.jpg), [Open Monumentendag](https://www.openmonumentendag.nl/monument/duits-evangelische-kerk/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Deutsche_Evangelische_Kirche_(The_Hague))
- De drie hoge vensters, het roosvenster en de wimberg boven de ingang zijn als ondiep reliëf uitgevoerd. De pinakels en de steunpijlers van de galmgaten zijn versterkt voor de afdruk. Fijne hogels, gietijzeren maaswerk en het kruis boven op de spits blijven op printschaal achterwege. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/459703), [Portaalfoto van Monumentenzorg Den Haag](https://monumentenzorgdenhaag.nl/uploads/b/bleijenburg-5/bleijenburg-06.jpg)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie, schuine straatfoto’s en de gemeentelijke luchtfoto beoordeeld. Het model dekt 99,8% van de BAG-contour met een overlapscore (IoU) van 98,8%. De gemiddelde absolute hoogteafwijking is 0,35 m over 1.943 AHN5-dakcellen. 91,9% ligt binnen 1 m. Grotere verschillen liggen bij de smalle gevelpinakels en langs de scherpe overgangen in de toren.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 3.230 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 8,827 cm³. [Controlekaart](http://localhost:3000/kaart/52.08096/4.31703/200/1x1/0)

Opnieuw genereren met `node scripts/generate-deutsche-evangelische-gemeinde-s-gravenhage.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
