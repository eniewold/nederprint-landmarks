# Protestantse Kerk (Heeswijk-Dinther)

Protestantse zaalkerk in Dinther met schilddak, dakruiter met naaldspits en de aangebouwde verbinding aan de pastoriezijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1721100000006121`. De terugvalhoogte voor het maaiveld is NAP +8,505 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-heeswijk-dinther.mjs`.

## Bouwvorm en bronnen

De 3D BAG-voetafdruk en luchtfoto onderscheiden het kerkgebouw van de zelfstandige pastorie (pand 1721100000006120). Alleen de kerk wordt vervangen. De dichte onderbouw en open galmkast van de dakruiter staan op het RCE-zijaanzicht. De spits boven de AHN-treffers is geschat uit de lengteverhouding op die foto. De massa aan de pastoriezijde volgt LoD2.2; de aansluiting en beschutte geveldetails zijn vereenvoudigd. De hoogste AHN5-meting op de spits ligt op NAP +21,16 m. De modeltop ligt op NAP +24,48 m, 15,97 m boven de terugvalhoogte van het maaiveld. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 21283](https://monumentenregister.cultureelerfgoed.nl/monumenten/21283)
- [RCE Kennisbank, zijaanzicht van de Protestantse Kerk](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/21283)
- [Beeldbank, kerk en pastorie](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_Dinther)
- [Brabants Historisch Informatie Centrum, monumenten in Dinther](https://www.bhic.nl/ontdekken/verhalen/monumenten)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000006121), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
