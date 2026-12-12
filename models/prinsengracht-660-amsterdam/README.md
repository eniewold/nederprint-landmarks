# Prinsengracht 660 (Amsterdam)

De gevel aan de waterzijde is circa 4,19 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012179987`. De oorsprong is RD 121301.35 / 486098.99. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.788 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179987) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 11.56 m boven het gekozen maaiveld. Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 8 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01291/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-prinsengracht-660-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `prinsengracht-660-amsterdam.glb`, `prinsengracht-660-amsterdam.json` en `prinsengracht-660-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 9.5 × 24.4 × 12.4 mm en bevat 392 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
