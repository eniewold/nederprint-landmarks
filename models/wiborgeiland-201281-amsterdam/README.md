# Wiborgeiland 201–281 (Amsterdam)

De gevel aan de waterzijde is circa 11,96 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012253602`. De oorsprong is RD 120485.76 / 489805.86. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.679 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253602) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron.  De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00960/equirectangular/panorama_4000.jpg) van 2025-09-29. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-wiborgeiland-201281-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `wiborgeiland-201281-amsterdam.glb`, `wiborgeiland-201281-amsterdam.json` en `wiborgeiland-201281-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 63.1 × 57.6 × 20.4 mm en bevat 1120 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
