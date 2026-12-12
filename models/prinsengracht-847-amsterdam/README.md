# Prinsengracht 847 (Amsterdam)

De gevel aan de waterzijde is circa 5,02 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012175979`. De oorsprong is RD 121104.47 / 486210.73. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.775 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175979) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 14.03 m boven het gekozen maaiveld. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 9 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02600/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-prinsengracht-847-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `prinsengracht-847-amsterdam.glb`, `prinsengracht-847-amsterdam.json` en `prinsengracht-847-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 7.6 × 13 × 14.9 mm en bevat 328 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
