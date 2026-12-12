# Da Costakade 136–140 (Amsterdam)

De gevel aan de waterzijde is circa 24,46 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 5 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100100094217`. De oorsprong is RD 119945.41 / 486837.8. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.903 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012236799) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 25.75 m boven het gekozen maaiveld. Dakvlakken van BAG-pand 0363100012236799 volgens de oudere pandindeling, afgesneden langs de actuele BAG-pandgrens. AHN gebruikt voor hoogtecontrole.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-53-44_00653/equirectangular/panorama_4000.jpg) van 2025-07-31. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-da-costakade-136140-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `da-costakade-136140-amsterdam.glb`, `da-costakade-136140-amsterdam.json` en `da-costakade-136140-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 23.2 × 28.3 × 29.9 mm en bevat 1544 driehoeken. Manifold-status is `NoError`.

© 3DBAG door tudelft3d en 3DGI, https://docs.3dbag.nl/nl/copyright/, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
