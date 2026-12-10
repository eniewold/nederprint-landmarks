# Sint-Martinuskerk (Wergea)

Neogotische kruiskerk met achtzijdige torenbekroning, driezijdig koor, verbindingslid en schilddakpastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De X-as wijst naar het oosten in RD.
- De catalogus vervangt BAG-pand `0055100000253099`. De terugvalhoogte voor het maaiveld is NAP 0,107 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-martinuskerk-wergea.mjs`.

## Bouwvorm en bronnen

De kerk, pastorie en lage verbinding staan in de huidige BAG als één pand. De koorsluiting, de kapellen en de pastorie volgen de RD-contour en de daklijnen op de luchtfoto. Het hoogste DSM-punt bij de spits is NAP +38,88 m, zodat de gemodelleerde spits zonder kruis op circa NAP +38,80 m eindigt. Het gevelreliëf aan de koorzijde is vereenvoudigd. De kleine steunbeerdetails, fijne raamtracering en het kruis zijn vereenvoudigd of weggelaten.

- [Rijksmonumentenregister 514864](https://monumentenregister.cultureelerfgoed.nl/monumenten/514864)
- [Tsjerkepaad, kerkgeschiedenis](https://www.tsjerkepaad.nl/overzicht-kerken/wergea-sint-martinus-kerk)
- [Wikimedia Commons, aanzicht vanuit het dorp](https://commons.wikimedia.org/wiki/File:Sint-Martinuskerk_Warga.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000253099), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitgeschreven bestanden zijn reproduceerbaar. De voetafdruk in RD heeft 99,89% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
