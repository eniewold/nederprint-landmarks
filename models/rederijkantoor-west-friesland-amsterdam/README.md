# Rederijkantoor West-Friesland · De Ruijterkade 35 (Amsterdam)

Het kleine rederijkantoor aan de IJboulevard heeft een lage rechthoekige vleugel en een hogere, halfronde glazen kop. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs de kade-uitbouw naar de ronde kop aan het IJ.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012177894`. RD-oorsprong `[121829.33, 488187.65]`,
lokale X-as `[0.51508397, 0.85713973]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 0.81 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 43.81 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

Twee verschoven rechthoeken volgen het zuidelijke deel van de BAG. Het hogere deel heeft een cirkelboog met een straal van 2,51 m. De twee daken liggen op NAP 3,96 en 4,81 m. Het ronde glas is als een reeks terugliggende vakken gemodelleerd. De fijnste stijlen zijn samengenomen. De platte luifel heeft een schuine onderkant. Het monumentenregister beschrijft het kantoor als nummer 518410.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177894).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_09-10-34_02680/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `rederijkantoor-west-friesland-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-rederijkantoor-west-friesland-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `rederijkantoor-west-friesland-amsterdam.glb` gebruikt meters. De losse print `rederijkantoor-west-friesland-amsterdam-1-100.stl` is op schaal 1:100,
meet 166.6 × 68.8 × 45.5 mm en telt 712 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
