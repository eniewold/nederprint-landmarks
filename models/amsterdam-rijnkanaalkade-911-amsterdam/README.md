# Amsterdam Rijnkanaalkade 9–11 (Amsterdam)

De gevel aan de waterzijde is circa 9,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012252474`. De oorsprong is RD 125600.21 / 486828.92. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.191 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012252474) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 2.76 m boven het gekozen maaiveld. Een smalle hoge meetstrook bij de gevel is bijgesteld aan de hand van de lokale AHN-punten.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2022/12/28/TMX7316010203-002900/pano_0000_000334/equirectangular/panorama_4000.jpg) van 2022-12-28. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-amsterdam-rijnkanaalkade-911-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `amsterdam-rijnkanaalkade-911-amsterdam.glb`, `amsterdam-rijnkanaalkade-911-amsterdam.json` en `amsterdam-rijnkanaalkade-911-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 10.3 × 9.9 × 13.2 mm en bevat 228 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
