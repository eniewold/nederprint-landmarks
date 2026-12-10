# Lambertikerk (Zelhem)

Laatgotische dorpskerk met pseudobasilicaal schip, driezijdig koor, dwarskappen en een vierkante klokkentoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1876100000018742`. De terugvalhoogte voor het maaiveld is NAP +18,417 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-lambertikerk-zelhem.mjs`.

## Bouwvorm en bronnen

De hoofdkap, lage zijkappen, twee dwarskappen en het lagere zuidelijke portaal volgen de luchtfoto en de 3D BAG. De westtoren heeft gekoppelde galmgaten en een ingesnoerde spits. De restauratiefoto’s laten de afzonderlijke kappen en de geledingen van de toren zien. De hoogste bruikbare AHN-DSM-meting rond de spits is NAP +52,66 m. De modeltop ligt op NAP +53,23 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Oud Zelhem, foto’s en restauratie](https://oudzelhem.eu/index.php/begraafplaatsen/39-lambertikerk)
- [Tot Slot in Bronckhorst, gevelbeeld](https://totslotinbronckhorst.nl/lambertikerk-zelhem)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000018742), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
