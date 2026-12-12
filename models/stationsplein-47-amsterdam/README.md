# Stationsplein 47 · Westvleugel (Amsterdam)

De lage, langgerekte stationsvleugel tussen het hotel en het hoofdgebouw. De vensterband boven de plint loopt in treden af naar het oosten. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs het Stationsplein naar de stationsentree.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012170977`. RD-oorsprong `[121670.99, 488051.37]`,
lokale X-as `[0.8559893, -0.51699354]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 1.9 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 44.9 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

Lengte 53,3 m, breedte 8,42 m en dak NAP 8,53 m. Het zichtbare gevelritme is afgelezen op het gemeentebeeld van 2025. De verticale stroken in de donkere plint zijn samengevoegd tot brede blinde nissen. De daklichten en twee lage techniekblokken volgen de orthofoto.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170977).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02305/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `stationsplein-47-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-stationsplein-47-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `stationsplein-47-amsterdam.glb` gebruikt meters. De losse print `stationsplein-47-amsterdam-1-1000.stl` is op schaal 1:1000,
meet 53.3 × 8.6 × 7.9 mm en telt 1028 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
