# Sarphatistraat 219 (Amsterdam)

De gevel aan de waterzijde is circa 3,45 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012571267`. De oorsprong is RD 122960.59 / 486245.99. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.167 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [Panorama-vlakken](https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000855/equirectangular/panorama_4000.jpg) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Laag huisje in het gras met een smalle vlakke dakrand. Hoogte boven straat visueel geschat op 2.72 m met circa 0.45 m onzekerheid, aan de hand van de gevelprojectie en werkelijke BAG-breedte.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2021/01/22/TMX7316010203-001975/pano_0000_000855/equirectangular/panorama_4000.jpg) van 2021-01-22. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-sarphatistraat-219-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `sarphatistraat-219-amsterdam.glb`, `sarphatistraat-219-amsterdam.json` en `sarphatistraat-219-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 4.1 × 3.4 × 3.3 mm en bevat 44 driehoeken. Manifold-status is `NoError`.

Gemeente Amsterdam, panoramabeeld 2021-01-22. Visuele maatcontrole op BAG-pandgrens en PDOK-maaiveld. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
