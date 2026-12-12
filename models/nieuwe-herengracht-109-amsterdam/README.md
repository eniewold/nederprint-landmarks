# Nieuwe Herengracht 109 (Amsterdam)

De gevel aan de waterzijde is circa 9,92 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012571637`. De oorsprong is RD 122348.76 / 486816.34. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.631 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [AHN-vlakken](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCapabilities) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 17.14 m boven het gekozen maaiveld. BAG-contour met aan AHN gemeten vlak dak. Dakvlak gereconstrueerd uit DSM-monsters binnen de pandgrens.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02028/equirectangular/panorama_4000.jpg) van 2025-06-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-nieuwe-herengracht-109-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `nieuwe-herengracht-109-amsterdam.glb`, `nieuwe-herengracht-109-amsterdam.json` en `nieuwe-herengracht-109-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 18.2 × 17.8 × 17.6 mm en bevat 346 driehoeken. Manifold-status is `NoError`.

AHN via PDOK, DSM 0,5 m. Hoogten bewerkt en gecombineerd met BAG-pandgrens. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.
