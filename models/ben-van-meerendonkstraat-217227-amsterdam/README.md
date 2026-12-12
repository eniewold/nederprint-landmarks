# Ben van Meerendonkstraat 217–227 (Amsterdam)

De gevel aan de waterzijde is circa 38,8 m breed. Het model heeft 13 vensterassen en 4 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012241930`. De oorsprong is RD 129388.3 / 484718.33. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 45.25 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012241930) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 22.84 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-46-33_01841/equirectangular/panorama_4000.jpg) van 2025-09-25. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print. De uitspringende onderdelen zijn beperkt vanwege de aansluiting op de gevel.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-ben-van-meerendonkstraat-217227-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `ben-van-meerendonkstraat-217227-amsterdam.glb`, `ben-van-meerendonkstraat-217227-amsterdam.json` en `ben-van-meerendonkstraat-217227-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 65.8 × 77.6 × 23.9 mm en bevat 1676 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.

## Dubbele kaartgeometrie

PDOK toont onder `NL.IMBAG.Pand.0363100012237456` nogmaals bovengrondse delen van het bouwblok. Deze tweede identificatie onderdrukt die dubbele weergave. De bovengrondse panden houden elk hun eigen contour.
