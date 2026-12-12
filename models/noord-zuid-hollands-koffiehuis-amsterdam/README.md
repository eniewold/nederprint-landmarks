# Noord-Zuid Hollands Koffiehuis · Stationsplein (Amsterdam)

Het koffiehuis aan de havenkom met zijn verhoogde middenpaviljoen, geknikte vleugels, schilddaken, galerij en een afzonderlijk topgeveltje aan de stationszijde. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de voorgevel aan de haven naar het oosten.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012182895`. RD-oorsprong `[121856.16, 487856.6]`,
lokale X-as `[0.97573805, -0.21894122]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 0.03 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 43.03 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

De brede steiger vormt één sokkel vanaf het waterpeil. De hoofdgoot ligt op circa NAP 7,63 m, de centrale piramide reikt tot NAP 13,93 m en de naald daarboven is geschat naar foto. De gedraaide oostvleugel en de lage platte uitbouw volgen hun eigen gevelrichting. De kolommen aan de haven, de glaspartijen, de gevelkrullen en dakkapellen zijn vereenvoudigd voor de print. De uitbouw met schoorsteen aan het plein staat op de gezamenlijke vloerplaat. Terrasmeubilair en boten zijn weggelaten.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012182895).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02696/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `noord-zuid-hollands-koffiehuis-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-noord-zuid-hollands-koffiehuis-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `noord-zuid-hollands-koffiehuis-amsterdam.glb` gebruikt meters. De losse print `noord-zuid-hollands-koffiehuis-amsterdam-1-1000.stl` is op schaal 1:1000,
meet 64.8 × 30.7 × 15.9 mm en telt 2018 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
