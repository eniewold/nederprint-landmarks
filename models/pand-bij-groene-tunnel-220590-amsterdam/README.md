# Pand bij Groene Tunnel (220590) (Amsterdam)

De gevel aan de waterzijde is circa 4,34 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012220590`. De oorsprong is RD 128504.98 / 485090.23. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 46.641 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012220590) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 2.66 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000450/equirectangular/panorama_4000.jpg) van 2021-02-04. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print. De uitspringende onderdelen zijn beperkt vanwege de aansluiting op de gevel.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-pand-bij-groene-tunnel-220590-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `pand-bij-groene-tunnel-220590-amsterdam.glb`, `pand-bij-groene-tunnel-220590-amsterdam.json` en `pand-bij-groene-tunnel-220590-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 4.4 × 4.7 × 3.2 mm en bevat 28 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
