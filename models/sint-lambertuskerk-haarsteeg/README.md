# Sint-Lambertuskerk (Haarsteeg)

De neogotische kerk aan de Haarsteegsestraat 10 is ontworpen door H.C. Dobbe. De eerste steen werd gelegd in 1870 en de kerk werd in januari 1873 in gebruik genomen. BAG registreert bouwjaar 1871. Het is gemeentelijk monument 0797/WN044 en de parochie Heilige Augustinus houdt er vieringen.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (141985, 413555). De lokale X-as loopt van het zuidelijke straatfront naar het koor, 103,08° tegen de klok in vanaf RD-oost.
- De binaire STL meet 48,06 × 24,93 × 29,52 mm op schaal 1:1000.

De kerk met voorportaal, sacristie, biechtstoeluitbouwen en koffiekamer valt binnen BAG-pand `0797100000027650`. Het naastgelegen pand heeft een eigen BAG-contour. Zes grondmonsters liggen langs en vóór de kerk. De voet ligt 0,70 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-sint-lambertuskerk-haarsteeg.mjs`.

## Bouwvorm en maten

Het middenschip en het transept dragen zadeldaken. De zijbeuken hebben lessenaarsdaken en de koffiekamer een tentdak. De meerhoekige koorsluiting heeft afgeschuinde dakvlakken. In het leien hoofddak staan vier kleine dakkapellen. Boven de viering staat een vierkante dakruiter met een ingesnoerde spits. De voorgevel en de transeptkoppen hebben blinde spitsboog- en roosvensters.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN en de LoD2.2-kapvlakken geven de kerknok rond NAP +24,06 m, het lage maaiveld rond +2,65 m en de dakruiterpunt rond +31,47 m. Fotoverhoudingen bepalen de vorm van de spits en dakkapellen, de afzaten van steunberen en de maatvoering van de blinde gevelnissen. Fijne verbindingen van de achteraanbouwen zijn voor de schaal vereenvoudigd. De dakruiter heeft blinde openingen en een dragende kern vanwege de printmaat. Uurwijzers, glasroeden, los maaswerk en ijzeren nokkruisen zijn weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 2468 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Erfgoed Brabant](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-lambertuskerk-27/) en [monumentbeschrijving van Ad Hartjes](https://heusden.nieuws.nl/nieuws/monumenten-in-heusden-de-h-lambertuskerk-van-haarsteeg) voor bouwgeschiedenis, bouwdelen en achtergevel. [Parochieberichten](https://heusden.nieuws.nl/nieuws/wekelijkse-kerkberichten-parochie-heilige-augustinus-34016) voor huidig gebruik.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000027650), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk_(Haarsteeg)) voor het straatfront, inclusief een foto uit maart 2026.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.71061/5.19888/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2468 driehoeken zonder steungroepen. Vier aanzichten zijn vergeleken met de PDOK-apptegels, schuine foto's en voor het noordwestaanzicht een actuele luchtfoto.
