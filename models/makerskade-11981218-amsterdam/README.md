# Makerskade 1198–1218 (Amsterdam)

De gevel aan de waterzijde is circa 11,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100100092256`. De oorsprong is RD 129916.57 / 485054.24. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 45.559 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=129905,485043,129928,485066&WIDTH=46&HEIGHT=46&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 9.74 m boven het gekozen maaiveld. Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.

## Gevel en aannames

Nieuwbouw aan de Makerskade staat op de luchtfoto. De gemeentelijke grondopnamen tonen het opgeleverde complex nog niet. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Vrijwel vierkant deel van een nieuwbouwcomplex met plat dak en zonnepanelen. De lage AHN-waarden stammen van vóór oplevering. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-makerskade-11981218-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `makerskade-11981218-amsterdam.glb`, `makerskade-11981218-amsterdam.json` en `makerskade-11981218-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 16.2 × 15.8 × 10.1 mm en bevat 236 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
