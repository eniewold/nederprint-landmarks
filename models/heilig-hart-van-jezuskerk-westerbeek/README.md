# Heilig Hart van Jezuskerk (Westerbeek)

Eenbeukige neogotische kerk in Westerbeek met ronde traptoren, roosvenster, driezijdig koor en platte nevenruimten.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1702100000000104`. De terugvalhoogte voor het maaiveld is NAP +22,462 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilig-hart-van-jezuskerk-westerbeek.mjs`.

## Bouwvorm en bronnen

Het roosvenster, de dakkapellen aan de zichtbare zijde en de ronde traptoren met klokkengeleding volgen de straatfoto’s en het Rijksmonumentenregister. De achterzijde volgt het gemeten driezijdige koor en de twee lage nevenruimten uit de 3D BAG en het AHN. Het DSM mist een deel van het smalle torentje. De modeltop is hier geschat uit de 3D BAG en de verhouding tussen spits en nok op de vooraanzichten. De hoogste bruikbare AHN-cel ligt op NAP +37,65 m. De modeltop ligt op NAP +38,62 m, 16,16 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 519228](https://monumentenregister.cultureelerfgoed.nl/monumenten/519228)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:H._Hart_van_Jezuskerk_(Westerbeek))
- [RCE Kennisbank, zuidoostaanzicht](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/519228)
- [BHIC, voor- en zijgevel](https://bhic.nl/ontdekken/verhalen/de-h-hartparochie-in-westerbeek)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000000104), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 136 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
