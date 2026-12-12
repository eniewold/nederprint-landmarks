# Pand bij Reguliersgracht (178563) (Amsterdam)

De gevel aan de waterzijde is circa 1,47 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012178563`. De oorsprong is RD 121570.34 / 486146.9. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.385 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121564,486142,121577,486152&WIDTH=26&HEIGHT=20&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Smalle lage aanbouw. AHN6 meet 2,32 tot 2,46 m op het dak, het 3DBAG-model ligt iets lager. Laag bijgebouw met een vereenvoudigde toegang.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02009/equirectangular/panorama_4000.jpg) van 2025-06-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-pand-bij-reguliersgracht-178563-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `pand-bij-reguliersgracht-178563-amsterdam.glb`, `pand-bij-reguliersgracht-178563-amsterdam.json` en `pand-bij-reguliersgracht-178563-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 5.6 × 3 × 3 mm en bevat 28 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
