# Sint-Lambertuskerk (Helden)

Driebeukige Sint-Lambertuskerk met westtoren uit de wederopbouw, dwarsschip, driezijdig koor en een klein angelustorentje.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1894100000283562`. De terugvalhoogte voor het maaiveld is NAP +34,222 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-lambertuskerk-helden.mjs`.

## Bouwvorm en bronnen

Het huidige torenprofiel volgt de naoorlogse toestand. De 3D BAG legt de dakvoet vast rond NAP +73–75 m. In de centrale meetcel zit NAP +92,20 m; de as ligt verder grotendeels in het meetgat. De modeltop is geschat uit de centrale meting en de verhouding tussen spits en torenschacht. Het afzonderlijke angelustorentje volgt het plaatselijke hoogtecluster op de hoofdkap. De geschatte modeltop ligt op NAP +93,12 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 21381](https://monumentenregister.cultureelerfgoed.nl/monumenten/21381)
- [Kerkgebouwen in Limburg, bouwgeschiedenis en buitenaanzichten](https://www.kerkgebouwen-in-limburg.nl/kerken/helden/lambertus?back=1)
- [Omroep P&M, huidige kap en restauratie](https://www.omroeppenm.nl/nieuws/nieuw-dak-voor-heldense-kerk)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1894100000283562), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
