# Jan van Zutphenstraat 51–227 (Amsterdam)

De gevel aan de waterzijde is circa 54,98 m breed met een uitstekende daklijst. Het model heeft 18 vensterassen en 12 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012122582`. De oorsprong is RD 115112.93 / 484886.97. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 42.271 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [PDOK-vlakken](https://data.overheid.nl/dataset/83442-3d-basisvoorziening--3d-tiles-gebouwen) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 2130 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_31_55_00248/equirectangular/panorama_4000.jpg) van 2025-09-23. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-jan-van-zutphenstraat-51227-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `jan-van-zutphenstraat-51227-amsterdam.glb`, `jan-van-zutphenstraat-51227-amsterdam.json` en `jan-van-zutphenstraat-51227-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 35 × 58 × 39.4 mm en bevat 3520 driehoeken. Manifold-status is `NoError`.

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
