# Stationsplein 1 · Spoorgebouw oost (Amsterdam)

Spoorgebouw bij de oostelijke bushelling. De bovenverdieping steekt buiten de terugliggende voet en de twee dakvlakken lopen af naar een middengoot. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de goot naar de Oostertoegang.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012249652`. RD-oorsprong `[122059.77, 487940.27]`,
lokale X-as `[0.79225198, -0.61019407]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 0.96 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 43.96 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

De BAG-rechthoek meet 60,45 × 10,85 m. Het omgekeerde zadeldak volgt de 3DBAG en de AHN-dwarsdoorsneden tussen NAP 10,03 m in de kil en 11,11 m aan de randen. Het maaiveld verschilt per kant. De gesloten voet zakt tot het lage wegpeil. De noordwesthoek is afgeschuind om het bestaande busplatform vrij te houden.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012249652).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01499/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `stationsplein-1-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-stationsplein-1-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `stationsplein-1-amsterdam.glb` gebruikt meters. De losse print `stationsplein-1-amsterdam-1-1000.stl` is op schaal 1:1000,
meet 60.4 × 10.8 × 10.7 mm en telt 464 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
