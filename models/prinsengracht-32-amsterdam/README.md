# Prinsengracht 32 (Amsterdam)

De gevel aan de waterzijde is circa 4,65 m breed met halsgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012176689`. De oorsprong is RD 120884.1 / 487974.36. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.588 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [PDOK-vlakken](https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 12.41 m boven het gekozen maaiveld. Bovengronds dak van het kadepand volgens de PDOK-gebouwtegel, gecontroleerd op AHN en luchtfoto. De ruimere BAG-grens loopt over het achtererf. Buiten het aangetoonde gebouwvolume is geen dak aangevuld. Voor ontbrekende dakdelen is de BAG-omtrek aangevuld met een prisma per uitbouw op de lokale mediane AHN-hoogte.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01879/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-prinsengracht-32-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `prinsengracht-32-amsterdam.glb`, `prinsengracht-32-amsterdam.json` en `prinsengracht-32-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 15.6 × 9.1 × 14.8 mm en bevat 430 driehoeken. Manifold-status is `NoError`.

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
