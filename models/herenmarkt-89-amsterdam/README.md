# Herenmarkt 89 (Amsterdam)

De gevel aan de waterzijde is circa 2,57 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012571025`. De oorsprong is RD 121267.75 / 488093.15. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.772 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [Panorama-vlakken](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02602/equirectangular/panorama_4000.jpg) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Gebogen metalen kap met de nok in de lengterichting van de kleine kiosk. Hoogte boven straat visueel geschat op 2.60 m met circa 0.35 m onzekerheid, aan de hand van de gevelprojectie en werkelijke BAG-breedte.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02602/equirectangular/panorama_4000.jpg) van 2025-06-16. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-herenmarkt-89-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `herenmarkt-89-amsterdam.glb`, `herenmarkt-89-amsterdam.json` en `herenmarkt-89-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 3.2 × 2.9 × 3.1 mm en bevat 48 driehoeken. Manifold-status is `NoError`.

Gemeente Amsterdam, panoramabeeld 2025-06-16. Visuele maatcontrole op BAG-pandgrens en PDOK-maaiveld. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
