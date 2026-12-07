# Heilige Jozefkerk (Nieuw Namen)

De neogotische kerk aan de Hulsterloostraat 76 werd in 1860 in gebruik genomen. De huidige vierkante voortoren uit 1912 staat tegen de noordgevel. Het schip heeft twee rijen dwarskappen, een dakruiter en een veelhoekig koor aan de begraafplaats.

## Bronnen en maten

- [Zeeland](https://www.zeeland.com/nl-nl/visit/725_nl/h-joseph-rooms-katholieke-kerk) documenteert de ingebruikname en de aangebouwde toren. Het BAG registreert 1865 als bouwjaar.
- [Kerkfotografie](https://kerkfotografie.nl/sint-joseph-nieuw-namen/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nieuw-Namen_-_Heilige_Jozefkerk_1.jpg) en [Online Begraafplaatsen](https://www.online-begraafplaatsen.nl/begraafplaats.asp?bgp=4216&command=showbg) tonen de torengevel, dakruiter, zijkappen en het koor met flankerende topgevels.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0677100000607358) geeft een contour van 893,5 m², een nokhoogte van circa +20,53 m NAP en een koormassa met lage aanbouwen. De contour en dakritmiek zijn gecontroleerd tegen de [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities).
- [AHN5](https://www.ahn.nl/ahn-viewer) geeft een maaiveld rond +4,94 m NAP. Het 0,5 m-raster bevat 3.564 bruikbare waarden in 3.564 cellen binnen het BAG-pand. De hoogste rastertreffers bij de hoofdspits en dakruiter zijn +44,595 en +29,228 m NAP. In de PDOK-reconstructie is de hoofdspits te laag en ontbreekt de dakruiter.

## Model en print

Het model volgt de dakvlakken van het schip, de twee dubbele dwarsarmen, de koorsluiting en de lagere aanbouwen. De hoge voortoren bestaat uit een vierkante schacht met galmgaten, uurwerknissen en een ingesnoerde spits met vier dakkapjes. De hoogste punten zijn geëxtrapoleerd tot +44,87 m NAP voor de hoofdspits en +29,54 m NAP voor de dakruiter. De afmetingen van de torenkapjes, vensternissen, lijsten en het portaal zijn geschat uit de foto's. De roeden, horizontale galmlamellen, windwijzer en het kruis zijn vereenvoudigd of weggelaten op printschaal.

De STL meet 26,29 × 48,62 × 40,47 mm op 1:1000, inclusief 0,54 mm voet onder straatniveau. De binaire STL telt 2.094 driehoeken in één gesloten volume. Aan elke rand liggen precies twee driehoeken en er zijn geen steunvlakken boven de voet.

- Opnieuw genereren met `node scripts/generate-heilige-jozefkerk-nieuw-namen.mjs`.
- [Kaartcontrole](http://localhost:3000/kaart/51.29265/4.16124/200/1x1/0).

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
