# Merdekagracht 284–288 (Amsterdam)

De gevel aan de waterzijde is circa 21,07 m breed. Het model heeft 7 vensterassen en 5 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100100091242`. De oorsprong is RD 129774.03 / 484886.48. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.948 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129743,484864,129801,484910&WIDTH=116&HEIGHT=92&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 15.39 m boven het gekozen maaiveld. De lange dakvlakken op 15,19 en 12,07 m lopen om de binnenhof. Aan de waterzijde liggen kortere terrassen op 8,47 en 3,96 m. De opgaande wanden sluiten zonder dubbele naden aan volgens de AHN6-dwarsprofielen.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_10-33-35_00151/equirectangular/panorama_4000.jpg) van 2024-09-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print. De uitspringende onderdelen zijn beperkt vanwege de aansluiting op de gevel.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-merdekagracht-284288-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `merdekagracht-284288-amsterdam.glb`, `merdekagracht-284288-amsterdam.json` en `merdekagracht-284288-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 50.4 × 39.4 × 15.7 mm en bevat 632 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
