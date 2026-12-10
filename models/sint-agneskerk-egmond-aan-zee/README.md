# Sint-Agneskerk (Egmond aan Zee)

Oud-katholieke kerk met vijf traveeën, twee sacristieën, vijfzijdig koor en een achtzijdige torenspits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0373100000017406`. De terugvalhoogte voor het maaiveld is NAP +6,552 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-agneskerk-egmond-aan-zee.mjs`.

## Bouwvorm en bronnen

Register, luchtfoto en LoD2.2 geven samen de vorm van beide lage sacristieën en het koor. Hoogtes van de klokkengeleding en spits komen uit het AHN-profiel; raamdetails zijn geschematiseerd. De hoogste gemeten AHN-cel ligt op NAP +41,006 m. De modeltop ligt op NAP +41,200 m. De modelhoogte boven het BAG-maaiveld bedraagt 34,65 m.

Kruis, kleine pinakels, fijne traceringen en metselwerkfriezen zijn voor de schaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0373100000017406)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/515972)
- [RCE, bouwvorm](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/515972)
- [Streekstad Centraal, voorgevel en langsgevel](https://streekstadcentraal.nl/60152149-samen-zingen-in-de-oud-katholieke-kerk-van-egmond-aan-zee)
- [Schuin beeld vanaf de andere zijde](https://www.ab-in-den-urlaub.de/magazin/reisetipps/egmond-aan-zee/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 290 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
