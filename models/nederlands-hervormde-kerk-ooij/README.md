# Voormalige Hervormde kerk (Ooij)

Middeleeuwse westtoren, tot pastorie verbouwd schip en het lage oostelijke zaalkerkje met driezijdige sluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0282100000008350`. De terugvalhoogte voor het maaiveld is NAP 12,206 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-nederlands-hervormde-kerk-ooij.mjs`.

## Bouwvorm en bronnen

Het model toont de huidige bouwvorm met pastorie en het afgescheiden zaalkerkje op de plek van het vroegere koor. De plattegrond, de hoge schildkap van de pastorie en de lagere oostkap volgen BAG, 3D BAG en luchtfoto. De hoogste DSM-meting bij de torenas bedraagt NAP +38,16 m. De spits eindigt op geschat NAP +38,38 m, exclusief windvaan en kruis.

- [Rijksmonumentenregister, kerk 35819](https://monumentenregister.cultureelerfgoed.nl/monumenten/35819)
- [Rijksmonumentenregister, toren 35820](https://monumentenregister.cultureelerfgoed.nl/monumenten/35820)
- [DBNL, bouwhistorische beschrijving](https://www.dbnl.org/tekst/schu211rijk01_01/schu211rijk01_01_0013.php)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0282100000008350), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is reproduceerbaar. De voetafdruk in RD heeft 100,00% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
