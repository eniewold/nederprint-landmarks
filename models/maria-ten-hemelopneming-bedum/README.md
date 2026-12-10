# Maria ten Hemelopneming (Bedum)

Neogotische Tepekerk met pseudobasilicaal schip, topgevels van het transept, vijfzijdig koor, westtoren en een aangebouwd traptorentje.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0005100000001253`. De terugvalhoogte voor het maaiveld is NAP +0,117 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-maria-ten-hemelopneming-bedum.mjs`.

## Bouwvorm en bronnen

De lage zijbeuken, dwarskappen, koorsluiting en sacristie volgen de BAG en de luchtfoto. De westtoren heeft vier geledingen met een aangebouwde traptoren en een ingesnoerde naaldspits. De pastorie en het vrijstaande kerkhofgebouw zijn afzonderlijke bouwdelen van het monumentencomplex. De hoogste bruikbare AHN-DSM-meting rond de spits is NAP +40,38 m. De modeltop ligt op NAP +40,67 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 510651](https://monumentenregister.cultureelerfgoed.nl/monumenten/510651)
- [Monumenten.nl, gevelbeeld](https://www.monumenten.nl/monument/510651)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000001253), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
