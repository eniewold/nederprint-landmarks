# Petruskerk (Nijmegen-Hees)

Laatgotische dorpskerk in Hees met verhoogd koor, westtoren, lagere zijbeuken en aangebouwde consistorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0268100000024302`. De terugvalhoogte voor het maaiveld is NAP 10,093 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-nh-petruskerk-nijmegen.mjs`.

## Bouwvorm en bronnen

De Petruskerk staat met het hogere koor, de lagere zijbeuken en het verbonden bouwdeel aan de zuidkant in de catalogus. De DSM bevat nabij de spitsas een meting van NAP +38,63 m. De modeltop van NAP +38,88 m is een kleine extrapolatie. De verhouding van de spits tot de torenromp is gecontroleerd aan de hand van het gevelbeeld.

- [Rijksmonumentenregister 31202](https://monumentenregister.cultureelerfgoed.nl/monumenten/31202)
- [De Gelderlander, exterieurfoto](https://www.gelderlander.nl/nijmegen/bach-cantates-nijmegen-houdt-elke-maand-gratis-cantate-uitvoering-in-petruskerk-nijmegen-hees~ac55e8f4/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000024302), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is reproduceerbaar. De voetafdruk in RD heeft 99,78% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
