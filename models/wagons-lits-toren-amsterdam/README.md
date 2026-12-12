# Wagons-Litstoren · Stationsplein 51–71 (Amsterdam)

Ovale kantoortoren naast het Ibis-hotel met een open onderbouw op ronde kolommen, elf doorlopende galerijbanden, een hoge liftkern en een gewelfde dakopbouw. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst parallel aan het spoor naar de stationsentree.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012178503`. RD-oorsprong `[121580.18, 488103.37]`,
lokale X-as `[0.8559893, -0.51699354]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 0.81 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 43.81 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

De afgeronde koppen van de toren liggen 14,4 m uit elkaar. De rondlopende galerijen eindigen bij NAP 49,1 m. Boven het dak stijgt de liftopbouw tot 56,39 m. De ovale plattegrond en de positie van het technische dak zijn bepaald uit het AHN en de BAG. De onderkant loopt van de zeven pijlers schuin op naar de buik van de toren, zodat de doorgang op kleine schaal open kan blijven. Zonwering en glazenwasbalkons zijn samengenomen in één band per verdieping. Het afgeschuinde strookje boven de westelijke tunnelmond is aan het spoor gelaten.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178503).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02286/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `wagons-lits-toren-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-wagons-lits-toren-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `wagons-lits-toren-amsterdam.glb` gebruikt meters. De losse print `wagons-lits-toren-amsterdam-1-1000.stl` is op schaal 1:1000,
meet 22.3 × 31.1 × 56.1 mm en telt 11328 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 0.
