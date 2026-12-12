# Ibis Amsterdam Centre · Stationsplein 49 (Amsterdam)

Twee hotelvleugels naast de Wagons-Litstoren. De gevel aan het plein golft boven de glazen plint. Twee verbindingen steken de open tussenruimte over naar de vleugel boven het spoor. De oorsprong ligt bij het zwaartepunt van de BAG-contour. De lokale X-as wijst langs het spoor naar de stationsentree.

## Ligging

Het model vervangt `NL.IMBAG.Pand.0363100012178504`. RD-oorsprong `[121632.01, 488094.42]`,
lokale X-as `[0.8559893, -0.51699354]`. De andere as staat hier haaks links op.
Het modelpeil ligt op NAP 1.21 m, afgeleid van PDOK-punten rond het pand.
De basis steekt daar 0,55 m onder. De vaste terugvalhoogte is 44.21 m in het PDOK-stelsel.

## Bouw en vereenvoudiging

Voorbouw op NAP 25,33 m met twee hogere trappenhuizen tot 29,62 m. Het repeterende gevelprofiel is uitgevoerd als gekoppelde trapeziums. De noordvleugel met afgeronde koppen reikt tot NAP 30,78 m. Het spoorvak onder deze uitbouw is open gehouden met schuine ondersteuningen in de twee langswanden. De dwarsverbindingen op NAP 16,52 en 19,31 m zijn voor de print naar beneden toe dichtgezet. Het open binnenhof volgt het AHN in plaats van de brede doorlopende luifel uit de automatische reconstructie.

De BAG bepaalt de contour. De luchtfoto en het AHN-DSM geven de ligging, de hoofdvormen en de hoogten van de daken.
De dakvlakken zijn vergeleken met [3DBAG LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178504).
De gevelverdeling is geschat uit de [gemeentelijke straatbeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02295/equirectangular/panorama_2000.jpg).
Fijne roeden, belettering, losse objecten en leidingen zijn weggelaten.
Alle bronverwijzingen staan in `ibis-stationsplein-amsterdam.json`. Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## Uitvoer

Genereer met `node scripts/generate-ibis-stationsplein-amsterdam.mjs`. De generator gebruikt `scripts/stationseiland.mjs` en `scripts/efteling-kit.mjs`.
Het model `ibis-stationsplein-amsterdam.glb` gebruikt meters. De losse print `ibis-stationsplein-amsterdam-1-1000.stl` is op schaal 1:1000,
meet 59.3 × 40.2 × 31.7 mm en telt 8524 driehoeken.
De geometrie vormt één gesloten volume. Manifold-status `NoError`, genus 1.
