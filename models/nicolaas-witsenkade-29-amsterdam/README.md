# Nicolaas Witsenkade 29 (Amsterdam)

De gevel aan de waterzijde is circa 7,0 m breed met tuitgevel. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012180228`. De oorsprong is RD 121542.21 / 485720.13. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.614 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012180228) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 18.49 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00845/equirectangular/panorama_4000.jpg) van 2025-07-14. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-nicolaas-witsenkade-29-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `nicolaas-witsenkade-29-amsterdam.glb`, `nicolaas-witsenkade-29-amsterdam.json` en `nicolaas-witsenkade-29-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 8.6 × 17.6 × 19 mm en bevat 708 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
