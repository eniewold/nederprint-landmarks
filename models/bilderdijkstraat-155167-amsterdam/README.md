# Bilderdijkstraat 155–167 (Amsterdam)

De gevel aan de waterzijde is circa 51,5 m breed met een uitstekende daklijst. Het model heeft 17 vensterassen en 9 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012236799`. De oorsprong is RD 119937.28 / 486795.04. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.986 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012236799) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 29.29 m boven het gekozen maaiveld. Dakvlakken van BAG-pand 0363100012236799 volgens de oudere pandindeling, afgesneden langs de actuele BAG-pandgrens. AHN gebruikt voor hoogtecontrole. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 328 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00660/equirectangular/panorama_4000.jpg) van 2025-07-31. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-bilderdijkstraat-155167-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `bilderdijkstraat-155167-amsterdam.glb`, `bilderdijkstraat-155167-amsterdam.json` en `bilderdijkstraat-155167-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 82.4 × 71.7 × 35 mm en bevat 4108 driehoeken. Manifold-status is `NoError`.

© 3DBAG door tudelft3d en 3DGI, https://docs.3dbag.nl/nl/copyright/, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
