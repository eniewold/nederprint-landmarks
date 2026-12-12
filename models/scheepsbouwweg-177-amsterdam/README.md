# Scheepsbouwweg 177 (Amsterdam)

De gevel aan de waterzijde is circa 4,4 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde. De top is geïnterpreteerd uit het dakprofiel en de gevelprojectie.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012249194`. De oorsprong is RD 121831.84 / 491196.85. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 44.219 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121821,491189,121842,491204&WIDTH=42&HEIGHT=30&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 7.06 m boven het gekozen maaiveld. De voorrand op 6,97 m ligt voor een terugliggende bovenste bouwlaag, met het hoofddak op 9.44 m volgens de AHN6-dwarsdoorsneden. De lage uitbouw aan de achterzijde ligt op 3,54 m.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00380/equirectangular/panorama_4000.jpg) van 2024-10-03. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-scheepsbouwweg-177-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `scheepsbouwweg-177-amsterdam.glb`, `scheepsbouwweg-177-amsterdam.json` en `scheepsbouwweg-177-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 14.5 × 7.9 × 10 mm en bevat 188 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
