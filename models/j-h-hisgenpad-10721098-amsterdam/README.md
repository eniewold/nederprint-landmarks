# J.H. Hisgenpad 1072–1098 (Amsterdam)

De gevel aan de waterzijde is circa 16,98 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 6 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012571954`. De oorsprong is RD 123685.16 / 490466.71. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 39.736 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123666,490448,123704,490486&WIDTH=76&HEIGHT=76&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 18.0 m boven het gekozen maaiveld. Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2021/12/23/TMX7316010203-002332/pano_0000_000931/equirectangular/panorama_4000.jpg) van 2021-12-23. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-j-h-hisgenpad-10721098-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `j-h-hisgenpad-10721098-amsterdam.glb`, `j-h-hisgenpad-10721098-amsterdam.json` en `j-h-hisgenpad-10721098-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 31.2 × 31.1 × 18 mm en bevat 776 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
