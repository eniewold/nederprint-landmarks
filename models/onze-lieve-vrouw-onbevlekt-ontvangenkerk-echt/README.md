# Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk (Pey bij Echt)

Neogotische kruisbasiliek van Cuypers in Pey met drie beuken, zijkapellen, een vieringtorentje en een westtoren met vier hoektorentjes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1711100000009581`. De terugvalhoogte voor het maaiveld is NAP +30,624 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-onze-lieve-vrouw-onbevlekt-ontvangenkerk-echt.mjs`.

## Bouwvorm en bronnen

De hoofd- en dwarskappen volgen de 3D BAG. De neogotische westtoren is herkenbaar aan de vier hoekspitsen en de hoge ingesnoerde naaldspits die in 1986 is herbouwd. Het bruikbare AHN-profiel reikt in het midden tot NAP +76,59 m. De modeltop en de punt van de vieringruiter zijn geschat uit de gemeten punten en de gevelbeelden. De geschatte modeltop ligt op NAP +78,27 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 14264](https://monumentenregister.cultureelerfgoed.nl/monumenten/14264)
- [Kerkfotografie Nederland, gevelbeelden en bouwgeschiedenis](https://kerkfotografie.nl/onze-lieve-vrouwe-onbevlekt-ontvangen-pey/)
- [Archimon, bouwdelen en aanzichten](https://archimon.nl/limburg/peyolv.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1711100000009581), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
