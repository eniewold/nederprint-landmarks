# Oudezijds Voorburgwal 225 (Amsterdam)

De gevel aan de waterzijde is circa 10,33 m breed met tuitgevel. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012179863`. De oorsprong is RD 121476.6 / 487026.73. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.701 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179863) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 15.25 m boven het gekozen maaiveld. Dakvlakken van BAG-pand 0363100012179863 volgens de oudere pandindeling, afgesneden langs de actuele BAG-pandgrens. AHN gebruikt voor hoogtecontrole.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02204/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-oudezijds-voorburgwal-225-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `oudezijds-voorburgwal-225-amsterdam.glb`, `oudezijds-voorburgwal-225-amsterdam.json` en `oudezijds-voorburgwal-225-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 21.9 × 13.3 × 15.8 mm en bevat 748 driehoeken. Manifold-status is `NoError`.

© 3DBAG door tudelft3d en 3DGI, https://docs.3dbag.nl/nl/copyright/, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
