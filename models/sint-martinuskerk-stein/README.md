# Sint-Martinuskerk (Stein)

Driebeukige kruiskerk in Oud-Stein met ingebouwde mergelstenen westtoren, lange zijbeuken, dwarsschip en polygonale koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0971100000031060`. De terugvalhoogte voor het maaiveld is NAP +47,604 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-martinuskerk-stein.mjs`.

## Bouwvorm en bronnen

De huidige torenspits is na de brand van 2004 herbouwd. Een hoogtecluster boven de ingebouwde westtoren geeft NAP +85,95 m. De modeltop is iets boven dat cluster gelegd volgens het gevelsilhouet. De westtoren, de lagere zijbeuken en het dwarsschip zijn afzonderlijk opgebouwd. De lage aanbouwen bij de koorsluiting volgen de BAG-contour. De geschatte modeltop ligt op NAP +87,05 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 34834](https://monumentenregister.cultureelerfgoed.nl/monumenten/34834)
- [RCE, bouwhistorie](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34834)
- [Parochie Sint-Martinus, bouw en restauraties](https://rkkerkenstein.nl/stein/?page_id=2444)
- [Kerkgebouwen in Limburg, gevelbeelden](https://www.kerkgebouwen-in-limburg.nl/view.jsp?content=957)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000031060), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
