# IJ-Boysstraat 2–104 (Amsterdam)

De gevel aan de waterzijde is circa 31,68 m breed met een uitstekende daklijst. Het model heeft 11 vensterassen en 6 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012572082`. De oorsprong is RD 123819.33 / 490593.93. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 41.139 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123777,490552,123860,490638&WIDTH=166&HEIGHT=172&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 42.61 m boven het gekozen maaiveld. Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten. De open binnenhof is uitgespaard en de hogere toren kwam afzonderlijk in de meting naar voren. Delen binnen de BAG-omtrek zonder bevestigd dak zijn opengelaten. Dit betreft circa 966 m².

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2022/05/04/TMX7316010203-002562/pano_0004_002207/equirectangular/panorama_4000.jpg) van 2022-05-04. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-ij-boysstraat-2104-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `ij-boysstraat-2104-amsterdam.glb`, `ij-boysstraat-2104-amsterdam.json` en `ij-boysstraat-2104-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 75.6 × 77.2 × 42.7 mm en bevat 1264 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
