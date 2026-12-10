# Grote- of Laurentiuskerk (Varsseveld)

Laatgotische pseudobasiliek met zware westtoren, lagere zijbeuken, zuidportaal en driezijdig gesloten koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1509100000192606`. De terugvalhoogte voor het maaiveld is NAP +19,839 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-grote-of-laurentiuskerk-varsseveld.mjs`.

## Bouwvorm en bronnen

De zware vierkante toren, driebeukige opzet en koorsluiting volgen de kerkplattegrond. Dakvlakken en goothoogtes zijn afgeleid uit de 3D BAG. De steunberen en het zuidportaal zijn behouden in de printgeometrie. De hoogste bruikbare AHN-DSM-meting in de omgeving van de spits is NAP +57,02 m. De modeltop ligt op NAP +57,30 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Protestantse Gemeente Varsseveld, kerkgeschiedenis](https://pgvarsseveld.nl/grote-of-laurentiuskerk/)
- [ADW Historie, rijksmonumenten](https://adwhistorie.nl/rijksmonumenten-in-varsseveld/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1509100000192606), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
