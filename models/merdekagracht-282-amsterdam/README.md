# Merdekagracht 282 (Amsterdam)

De gevel aan de waterzijde is circa 13,93 m breed. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012255146`. De oorsprong is RD 129777.23 / 484909.68. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.821 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012255146) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron.  De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 7 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_10-33-35_00154/equirectangular/panorama_4000.jpg) van 2024-09-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print. De uitspringende onderdelen zijn beperkt vanwege de aansluiting op de gevel.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-merdekagracht-282-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `merdekagracht-282-amsterdam.glb`, `merdekagracht-282-amsterdam.json` en `merdekagracht-282-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 17.9 × 18 × 11.5 mm en bevat 312 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
