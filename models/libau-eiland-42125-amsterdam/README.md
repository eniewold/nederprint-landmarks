# Libau-eiland 42–125 (Amsterdam)

De gevel aan de waterzijde is circa 142,02 m breed met een uitstekende daklijst. Het model heeft 30 vensterassen en 4 bouwlagen aan deze zijde. Ook de tweede zichtbare gevel heeft vensternissen.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012254563`. De oorsprong is RD 120747.76 / 489557.66. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.721 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120677,489494,120814,489623&WIDTH=274&HEIGHT=258&FORMAT=GeoTIFF) met 4 bouwdelen. De BAG-contour bepaalt de plaatsing. De hoogte is ontleend aan de vermelde bron. Vier zelfstandige woonblokken met twee verschillende kaphoogten. De dwarskappen op 4,51 en 28,54 m uit de gevellijn volgen het AHN6-profiel per bouwdeel. Het kruisvormige middengebied is open. De omtrekken volgen de vier bovengrondse delen van de BGT. Bron: https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand/items?bbox=120679.17%2C489496.04%2C120811.44%2C489620.75&bbox-crs=http%3A%2F%2Fwww.opengis.net%2Fdef%2Fcrs%2FEPSG%2F0%2F28992&crs=http%3A%2F%2Fwww.opengis.net%2Fdef%2Fcrs%2FEPSG%2F0%2F28992&f=json&limit=1000 De actuele dakvorm is getoetst aan AHN6 en de BGT. Bij oudere panorama’s is de gevelverdeling geschat.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2020/01/29/TMX7316010203-001596/pano_0000_000309/equirectangular/panorama_4000.jpg) van 2020-01-29. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-libau-eiland-42125-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `libau-eiland-42125-amsterdam.glb`, `libau-eiland-42125-amsterdam.json` en `libau-eiland-42125-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 130.3 × 122.7 × 14.4 mm en bevat 3506 driehoeken. Manifold-status is `NoError`.

AHN6, Actueel Hoogtebestand Nederland, DSM 0,5 m, via https://www.ahn.nl/dataroom, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Meetpunten bewerkt tot dakvlakken op de BAG-contour. Contouren uit Basisregistratie Grootschalige Topografie, bronhouder gemeente Amsterdam, via PDOK. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
