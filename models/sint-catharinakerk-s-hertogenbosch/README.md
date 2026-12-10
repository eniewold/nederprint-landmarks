# Sint-Catharinakerk ('s-Hertogenbosch)

Neobyzantijnse Sint-Cathrien van Jan Stuyt met brede koepel en lantaarn, twee voorste traptorens en een gotisch koor over de Kerkstroom.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume en een apart wateronderdeel `water:Kerkstroom`. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0796100000215469`. De terugvalhoogte voor het maaiveld is NAP +5,781 m. De plaatsing bemonstert het plein bij de ingang.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-catharinakerk-s-hertogenbosch.mjs`.

## Bouwvorm en bronnen

De koepel, lantaarn, kleine traptorens en het gotische koor volgen de 3D BAG en het gevelbeeld. De hoogste centrale AHN-meting is NAP +48,66 m. De modeltop is net boven die meting geschat. Onder het koor volgt de zelfdragend gemodelleerde overkluizing het BGT-waterdeel op relatieve hoogte −1. In de GLB zijn de drie lokale BGT-waterdelen samengevoegd op één aangenomen waterpeil van NAP +2,20 m. De losse STL bevat het kerkgebouw en de overkluizing. De geschatte modeltop ligt op NAP +49,02 m. De spitstop is afgevlakt op circa 1,0 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 21692](https://monumentenregister.cultureelerfgoed.nl/monumenten/21692)
- [Parochie Maria, gotisch koor en ontwerp Jan Stuyt](https://parochiemaria.nl/kerken/cathrien/)
- [Erfgoed ’s-Hertogenbosch, bouwgeschiedenis](https://www.erfgoedshertogenbosch.nl/verhalen/nooit-gebouwd-een-neogotische-sint-cathrien)
- [Beeldbank RCE, koor boven de Binnendieze](https://commons.wikimedia.org/wiki/File:Gedeelte_koor_dat_over_de_Binnendieze_is_gebouwd_-_%27s-Hertogenbosch_-_20109731_-_RCE.jpg)
- [PDOK BGT, waterdelen](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/waterdeel)
- [Vaarvisie ’s-Hertogenbosch, waterpeil](https://www.denboschpolitiek.nl/documentenonline/Vaarvisie_s-Hertogenbosch.pdf#page=19)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000215469), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 91,87% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De open bedding onder het koor verklaart het verschil met de bovengrondse BAG-contour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten van het gebouw zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm voor bedhechting. Een fysieke proefprint is nog niet uitgevoerd.

Met actuele PDOK-tegels is een 3MF gemaakt voor een uitsnede van 180 × 180 m op 1:1000. Het nieuwe wateronderdeel vervangt de twee zichtbare BGT-waterdelen en het onderliggende deel. Op 1.089 bemonsterde punten blijft het wateroppervlak op één niveau. Een 2 mm brede middenstrook houdt in de overkluizing minstens 2,1 mm vrije hoogte boven het water. De puntige bovenzijde van de doorgang benadert het historische gewelf voor deze schaal.
