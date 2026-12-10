# Sint-Johannes de Doper (Arnhem)

Neogotische driebeukige hallenkerk met uitspringende westelijke tuitgevel, zuidelijke traptoren, sacristie en dagkapel.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De X-as volgt de lengte van het gebouw.
- De catalogus vervangt BAG-pand `0202100000225903`. De terugvalhoogte voor het maaiveld is NAP 27,620 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-johannes-de-doper-arnhem.mjs`.

## Bouwvorm en bronnen

De registerbeschrijving identificeert de spits als die van de zuidelijke achtzijdige traptoren. De DSM levert op die plek een hoogste meting van NAP +59,30 m. De modeltop van NAP +59,51 m is geschat en het kruis en de haan zijn weggelaten. De hallenkerk met drie parallelle daken, sacristie en dagkapel is van BAG en de dakvlakken afgeleid. Fijn traceerwerk, kleine dakkapellen, kruis en windvaan zijn vereenvoudigd of weggelaten.

- [Rijksmonumentenregister 516735](https://monumentenregister.cultureelerfgoed.nl/monumenten/516735)
- [Rijksdienst voor het Cultureel Erfgoed, gevelbeeld](https://commons.wikimedia.org/wiki/File:Exterieur_-_Arnhem_-_20308216_-_RCE.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000225903), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitgeschreven bestanden zijn reproduceerbaar. De voetafdruk in RD heeft 99,96% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
