# Pelstergasthuiskerk (Groningen)

Middeleeuwse gasthuiskapel met lang pannendak, een ingesnoerde klokspits en lagere bouwdelen aan het binnenhof en de Pelsterstraat.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0014100010948912`. De terugvalhoogte voor het maaiveld is NAP +5,468 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-pelstergasthuiskerk-groningen.mjs`.

## Bouwvorm en bronnen

Het AHN toont NAP +24,24 m aan de rand van het meetgat rond de dakruiter. De torenspits steekt op de hofzijde duidelijk uit boven het hoogste gemeten dakdeel. De modeltop is geschat door de breedte van de klokkenkast in de hoffoto te ijken aan de voet van de dakruiter in het DSM en de verhouding tussen kast en spits af te lezen. De ongedocumenteerde hoogte van 20 m uit de oude taak is hierdoor niet als volledige spitseindhoogte gebruikt. De geschatte modeltop ligt op NAP +29,65 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 18653](https://monumentenregister.cultureelerfgoed.nl/monumenten/18653)
- [Monumentenportaal, hofgevel en klokspits](https://www.monumentenportaal.nl/locatieverhuur/pelstergasthuis)
- [Staat in Groningen, complex en gevels](https://staatingroningen.nl/collectie/pelstergasthuis)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010948912), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel, met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
