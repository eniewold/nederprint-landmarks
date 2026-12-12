# Poeldijkstraat 255–317 (Amsterdam)

De gevel aan de waterzijde is circa 23,67 m breed met een uitstekende daklijst. Het model heeft 9 vensterassen en 8 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012247464`. De oorsprong is RD 118045.55 / 484807.59. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.942 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012247464) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 29.54 m boven het gekozen maaiveld. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 150 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2020/05/06/TMX7316010203-001691/pano_0001_002967/equirectangular/panorama_4000.jpg) van 2020-05-06. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-poeldijkstraat-255317-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `poeldijkstraat-255317-amsterdam.glb`, `poeldijkstraat-255317-amsterdam.json` en `poeldijkstraat-255317-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 24.1 × 23.7 × 30.5 mm en bevat 1478 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
