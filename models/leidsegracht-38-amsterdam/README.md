# Leidsegracht 38 (Amsterdam)

De gevel aan de waterzijde is circa 11,91 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100100093755`. De oorsprong is RD 120723.27 / 486667.14. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.959 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012174768) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 17.16 m boven het gekozen maaiveld. Dakvlakken van BAG-pand 0363100012174768 volgens de oudere pandindeling, afgesneden langs de actuele BAG-pandgrens. AHN gebruikt voor hoogtecontrole.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02127/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-leidsegracht-38-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `leidsegracht-38-amsterdam.glb`, `leidsegracht-38-amsterdam.json` en `leidsegracht-38-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 16.8 × 17.9 × 17.7 mm en bevat 1110 driehoeken. Manifold-status is `NoError`.

© 3DBAG door tudelft3d en 3DGI, https://docs.3dbag.nl/nl/copyright/, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. LoD 2.2-dakvlakken op huidige BAG-contour geknipt. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
