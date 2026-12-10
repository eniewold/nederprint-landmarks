# Sint-Stephanuskerk (Lage Mierde)

Sint-Stephanuskerk in Lage Mierde met middeleeuwse westtoren, markant dwarsschip, koordakruiter en aangebouwde sacristie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1667100000000604`. De terugvalhoogte voor het maaiveld is NAP +26,097 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-stephanuskerk-lage-mierde.mjs`.

## Bouwvorm en bronnen

De foto vanaf het kerkhof laat de dwarskap en zuidelijke sacristie zien. De uiterste oostzijde, koorsluiting en aansluitende lage daken volgen de actuele luchtfoto en LoD2.2. Zoekvensters rond de westtoren plaatsen de dakvoet rond NAP +49,5 m. De vorm van de kleinere dakruiter en de geschatte spits ervan volgen het zichtbare profiel in de kerkhofopname. De hoogste lokale AHN5-meting op de toren ligt op NAP +68,59 m. De modeltop ligt op NAP +69,15 m, 43,05 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 22236](https://monumentenregister.cultureelerfgoed.nl/monumenten/22236)
- [Kerkhofaanzicht met sacristie, Verhalen uit de Kempen](https://www.verhalenuitdekempen.nl/nl/al-350-handtekeningen-als-steun-voor-koor)
- [Heemkundekring De Mierden, bouwgeschiedenis](https://hkgdemierden.nl/2021/04/06/parochiekerk-lage-mierde/)
- [Visit Reusel-De Mierden, westelijke torengevel](https://www.visitreuseldemierden.nl/nl/locaties-overzicht/3421803851/heilige-stephanuskerk)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1667100000000604), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
