# Oude Kerktoren Gulpen (Gulpen)

Romaanse toren (11e tot 13e eeuw) van de in 1924 gesloopte Sint-Petruskerk, op de heuvel met het kerkhof aan de Kiewegracht. In 1732 is de pastorie tegen twee zijden van de toren gebouwd. Toren en pastorie vormen samen één BAG-pand. Het model is één gesloten solid (genus 0), steunvrij printbaar op 1:1000.

## Bestanden en plaatsing

- `oude-kerktoren-gulpen.glb` en `.json`: kaartmodel (node `building:kerktoren`) en catalogusplaatsing. Het model vervangt BAG-pand `1729100001039932`.
- `oude-kerktoren-gulpen-1-100.stl` en `oude-kerktoren-gulpen-1-1000.stl`: printbestanden in millimeters, Z omhoog.
- Generator: `scripts/generate-oude-kerktoren-gulpen.mjs`.

De oorsprong ligt in het hart van de toren, RD `[190480.04, 314244.02]`. De X-as `[0.8508, 0.5255]` (31,7 graden) loopt langs de oostmuur van de toren naar het noordoosten. z = 0 komt overeen met NAP +105,3 m, het maaiveld aan de tuinkant in het zuidoosten. Het terrein loopt rond het gebouw op tot NAP +108,5 m op het kerkhof aan de noordwestkant. Twaalf `groundSamplePoints` liggen 0,7 m buiten de muren en het laagste daarvan bepaalt de hoogte, zodat de voet aan de lage tuinkant op het maaiveld staat en aan de kerkhofkant in de heuvel steekt.

## Onderdelen

- **Toren**: 8,0 × 8,4 m, goot op NAP +122,0 m, top van het tentdak op NAP +126,7 m (21,4 m boven de voet). De dakvoet steekt 0,4 m uit op een kraag van 45 graden. In elke gevel zitten twee galmgaten als blinde nis. Daaronder vensternissen en in de oostgevel de deur.
- **Steunbeer**: schuin, 1,4 m breed, in het verlengde van de westmuur naar het kerkhof. Hij loopt van NAP +115,8 naar +110,0 m.
- **Lessenaarsaanbouw** tegen de westmuur van de toren: pannendak van NAP +115,5 naar +110,8 m, met een deur in de westmuur.
- **Pastorie (1732)**:
  - westvleugel met schilddak, nok op NAP +117,5 m;
  - dwarsvleugel met de nok tegen de zuidmuur van de toren (NAP +117,85 m) en een topgevel aan de oostkant;
  - lager zuidoostdeel met schilddak, nok op NAP +114,9 m;
  - plat dakterras op NAP +110,3 m;
  - vensters op twee verdiepingen als blinde nissen van 0,35 m.

## Geschat en weggelaten

De dakvlakken komen uit de 3D BAG (LoD2.2, puntenwolk AHN5 2024) en zijn gecontroleerd tegen het AHN-DSM van 0,5 m. Uit foto's geschat zijn:

- de plaats en maat van galmgaten, vensters en deuren;
- de uitkraging van de torendakvoet;
- de lengte en het eindpunt van de steunbeer.

Weggelaten zijn het kruis met windvaan (dunner dan 0,9 m), dakramen, goten en het verschil tussen het breuksteen onder en de mergel boven aan de toren. Ook het schuurtje uit 2021 aan de kerkhofkant is weggelaten: dat is een eigen BAG-pand en blijft als PDOK-gebouw staan.

## Controle en bronnen

Controlekaart: http://localhost:3000/kaart/50.81692/5.89064/200/1x1/0. Kijk vooral naar de aansluiting op het hellende maaiveld (kerkhof hoger dan de tuin) en naar de steunbeer aan de kerkhofkant.

- [Wikipedia, Kerktoren van Gulpen](https://nl.wikipedia.org/wiki/Kerktoren_van_Gulpen): geschiedenis en de pastorie van 1732.
- [Rijksmonument 18826](https://monumentenregister.cultureelerfgoed.nl/monumenten/18826).
- [3D BAG, pand 1729100001039932](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001039932): voetafdruk en dakvlakken.
- [AHN via PDOK WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): DSM en DTM van 0,5 m.
- [Wikimedia Commons, Kerktoren van Gulpen](https://commons.wikimedia.org/wiki/Category:Kerktoren_van_Gulpen): foto's van alle kanten, ook van de RCE.
