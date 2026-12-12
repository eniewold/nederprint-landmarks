# J.H. Hisgenpad 178–266 (Amsterdam)

De gevel aan de waterzijde is circa 23,48 m breed met een uitstekende daklijst. Het model heeft 8 vensterassen en 3 bouwlagen aan deze zijde. Ook de tweede zichtbare gevel heeft vensternissen.

## Positie en vorm

Het model vervangt `NL.IMBAG.Pand.0363100012250247`. De oorsprong is RD 123533.67 / 490351.41. De lokale X-as wijst oostwaarts, de Y-as noordwaarts. De straat ligt op 39.825 m in het PDOK-hoogtestelsel. De voet steekt 0,55 m in het terrein.

De bouwmassa bestaat uit bewerkte [3DBAG-vlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012250247) met 1 bouwdeel. De BAG-contour bepaalt de plaatsing. De hoogste vijf procent van het bemonsterde AHN-dak ligt vanaf 9.93 m boven het gekozen maaiveld.

## Gevel en aannames

De gevelverdeling is een benadering op basis van de gemeten gevelbreedte, het dakprofiel en een automatisch geprojecteerd [gemeentelijk panorama](https://t1.data.amsterdam.nl/panorama/2022/05/04/TMX7316010203-002562/pano_0004_002533/equirectangular/panorama_4000.jpg) van 2022-05-04. Onzekere aantallen zijn geschat uit de maatvoering. De diepte van de vensters, de positie van de deur en de lijstprofielen zijn vereenvoudigd voor de print.

## Weggelaten en controle

Fijne raamroeden, opschriften en losse stoepobjecten vallen weg op printschaal. Blinde en gedeelde muren blijven vlak. Onduidelijke details aan de achterzijde zijn niet afzonderlijk uitgewerkt. Bij de geometriecontrole zijn de voet, de gesloten randen en de overhang van de GLB en STL getoetst. De controle op herhaalbaarheid vergelijkt de bestanden byte voor byte.

## Genereren

`node scripts/generate-j-h-hisgenpad-178266-amsterdam.mjs` bouwt met `grachtenpand.mjs`, `rokin-zuid.mjs` en `efteling-kit.mjs` de bestanden `j-h-hisgenpad-178266-amsterdam.glb`, `j-h-hisgenpad-178266-amsterdam.json` en `j-h-hisgenpad-178266-amsterdam-1-1000.stl`. De STL op schaal 1:1000 meet 30 × 38.1 × 10.3 mm en bevat 708 driehoeken. Manifold-status is `NoError`.

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De overige bronnen zijn de BAG, de PDOK-luchtfoto, het AHN en de panoramabeelden van Amsterdam. De bronlinks staan in het catalogusbestand.

De panoramafoto toont de andere zijde van het pand. Alleen het aantal zichtbare bouwlagen is daaruit afgeleid. De verdeling van de vensters aan het water is geschat.
