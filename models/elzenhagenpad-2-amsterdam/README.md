# Elzenhagenpad 2 (Amsterdam)

De gevel aan de waterzijde is circa 45,92 m breed met een uitstekende daklijst. Het model heeft 16 vensterassen en 4 bouwlagen aan deze zijde. Ook de tweede zichtbare gevel heeft vensternissen.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012570775`. De oorsprong is RD 123608.81 / 490268.84. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 39.314 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=123560,490230,123654,490308&WIDTH=188&HEIGHT=156&FORMAT=GeoTIFF) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 14.53 m boven het gekozen maaiveld. Dakvlakken op basis van de hoogtezones van het AHN6-oppervlaktemodel binnen het huidige BAG-pand. De hoogten zijn per zone benaderd. Kleine installaties en losse meetpieken zijn weggelaten.

## Gevel en aannames

Er is geen recente opname met voldoende vrij zicht op deze gevel gevonden. De PDOK-luchtfoto geeft een indicatie van de bouwmassa. Langgerekt geknikt nieuwbouwvolume met platte daken en zonnepanelen. De AHN-meting dateert van vóór de oplevering. De gevelopbouw en alle raamassen zijn geschat uit de maatvoering van het pand.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-elzenhagenpad-2-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `elzenhagenpad-2-amsterdam.glb`, `elzenhagenpad-2-amsterdam.json` en `elzenhagenpad-2-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 87.8 × 71.1 × 12.7 mm en bevat 1304 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN. De bronlinks staan in het catalogusbestand.
