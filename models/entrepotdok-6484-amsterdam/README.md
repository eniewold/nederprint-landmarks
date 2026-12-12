# Entrepotdok 64–84 (Amsterdam)

De gevel aan de waterzijde is circa 121,57 m breed met een uitstekende daklijst. Het model heeft 30 vensterassen en 5 bouwlagen aan deze zijde. Ook de tweede zichtbare gevel heeft vensternissen.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012170282`. De oorsprong is RD 122991.26 / 486780.98. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 43.853 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170282) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 17.41 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01759/equirectangular/panorama_4000.jpg) van 2025-06-19. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-entrepotdok-6484-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `entrepotdok-6484-amsterdam.glb`, `entrepotdok-6484-amsterdam.json` en `entrepotdok-6484-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 121.8 × 97.9 × 19.6 mm en bevat 4930 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.

## Dubbele kaartgeometrie

PDOK toont onder `NL.IMBAG.Pand.0363100012241781` nogmaals bovengrondse delen van het bouwblok. Deze tweede identificatie onderdrukt die dubbele weergave. De bovengrondse panden houden elk hun eigen contour.
