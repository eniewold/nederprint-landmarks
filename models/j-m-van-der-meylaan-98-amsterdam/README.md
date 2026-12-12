# J.M. van der Meylaan 98 (Amsterdam)

De gevel aan de waterzijde is circa 2,4 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100100091432`. De oorsprong is RD 124933.17 / 486760.54. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.654 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [Panorama-vlakken](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_12-22-09_01218/equirectangular/panorama_4000.jpg) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Langwerpig nutsgebouw met vlak dak. Hoogte boven straat visueel geschat op 2.55 m met circa 0.30 m onzekerheid, aan de hand van de gevelprojectie en werkelijke BAG-breedte.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_12-22-09_01218/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-j-m-van-der-meylaan-98-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `j-m-van-der-meylaan-98-amsterdam.glb`, `j-m-van-der-meylaan-98-amsterdam.json` en `j-m-van-der-meylaan-98-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 4.1 × 8.3 × 3.1 mm en bevat 44 driehoeken. Manifold-status is `NoError`.

Gemeente Amsterdam, panoramabeeld 2025-06-16. Visuele maatcontrole op BAG-pandgrens en PDOK-maaiveld. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
