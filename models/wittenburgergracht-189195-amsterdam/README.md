# Wittenburgergracht 189–195 (Amsterdam)

De gevel aan de waterzijde is circa 4,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012180569`. De oorsprong is RD 123165.5 / 486977.81. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 45.089 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012180569) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 13.97 m boven het gekozen maaiveld. Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01562/equirectangular/panorama_4000.jpg) van 2025-06-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-wittenburgergracht-189195-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `wittenburgergracht-189195-amsterdam.glb`, `wittenburgergracht-189195-amsterdam.json` en `wittenburgergracht-189195-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 16.5 × 22.9 × 14.4 mm en bevat 280 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
