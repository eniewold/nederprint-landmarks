# Prins Hendrikkade 37 · Rondvaartsteiger (Amsterdam)

Laag steigerhuis van de rondvaart bij het Stationsplein met een flauw zadeldak, een reeks kleine vensters en brede loketten aan de waterkant. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de nok naar het oosten.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012252703`. RD-oorsprong `[121815.74, 487788.14]`,
lokale X-as `[0.99014853, 0.140021]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP -0.06 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 42.94 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

De 23,43 m lange en 5,88 m brede opbouw volgt de aangemeerde steiger. De dakgoot ligt op NAP 3,22 m, de nok op 4,28 m. De voet volgt het wateroppervlak. De kleine vensters aan de Prins Hendrikkade en de bredere vakken aan de overkant zijn vereenvoudigd. Steiger, vaartuigen en hekwerk vallen buiten het model.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012252703).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02757/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `prins-hendrikkade-37-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-prins-hendrikkade-37-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `prins-hendrikkade-37-amsterdam.glb` gebruikt meters. De losse print `prins-hendrikkade-37-amsterdam-1-100.stl` is op schaal 1:100,
meet 234.3 × 64.2 × 48.9 mm en telt 480 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
