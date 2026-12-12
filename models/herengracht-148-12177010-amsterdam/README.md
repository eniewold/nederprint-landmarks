# Herengracht 148 · pand 177010 (Amsterdam)

De gevel aan de waterzijde is circa 4,36 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012177010`. De oorsprong is RD 120984.19 / 487586.23. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.624 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177010) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 12.78 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241203_0939_Track01_Sphere_00668/equirectangular/panorama_4000.jpg) van 2024-12-03. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-herengracht-148-12177010-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `herengracht-148-12177010-amsterdam.glb`, `herengracht-148-12177010-amsterdam.json` en `herengracht-148-12177010-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 19.4 × 13.6 × 15.6 mm en bevat 474 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
