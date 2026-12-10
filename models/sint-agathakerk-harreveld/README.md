# Sint-Agathakerk (Harreveld)

Neogotische pseudobasiliek met westtoren, zes traveeën, lage zijbeuken en vijfzijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1586100000003373`. De terugvalhoogte voor het maaiveld is NAP 19,845 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-agathakerk-harreveld.mjs`.

## Bouwvorm en bronnen

De westtoren is het oudste bouwdeel van de huidige kerk en telt vier geledingen. De dakvormen van schip, zijbeuken en koor volgen de 3D BAG. De DSM geeft NAP +52,53 m als waargenomen ondergrens. NAP +55,25 m voor het uiteinde van de ingesnoerde spits is een schatting uit het gevelsilhouet. Windvaan, kruis, fijn metselreliëf en raamtracering zijn vereenvoudigd of weggelaten.

- [Rijksmonumentenregister 516287](https://monumentenregister.cultureelerfgoed.nl/monumenten/516287)
- [Wikimedia Commons, gevelaanzichten](https://commons.wikimedia.org/wiki/Category:Sint_Agathakerk_(Harreveld))
- [Parochie, bouwhistorie](https://www.paulus-ludger.nl/index.php/harreveld-over-ons/96-historie-van-de-st-agathekerk)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1586100000003373), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is reproduceerbaar. De voetafdruk in RD heeft 99,79% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
