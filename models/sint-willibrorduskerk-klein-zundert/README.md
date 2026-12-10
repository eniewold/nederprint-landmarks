# Sint-Willibrorduskerk (Klein Zundert)

Neoromaanse Sint-Willibrorduskerk in Klein Zundert, met asymmetrische zadeldaktoren, dwarskapjes boven de zijbeuken en een halfronde absis.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0879100000006895`. De terugvalhoogte voor het maaiveld is NAP +9,074 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-willibrorduskerk-klein-zundert.mjs`.

## Bouwvorm en bronnen

Het Rijksmonumentenregister beschrijft de bestaande kerk van Cuypers en Stuyt, waaronder de halfronde absis, dwarskappen en klokgevel. De halfronde muur en leien kap zijn overgenomen uit de huidige BAG- en PDOK-vorm; de restauratiefoto’s van de voorgevel geven de indeling van deuren en galmgaten. De precieze detaillering van de beperkt zichtbare absisvensters is vereenvoudigd. De hoogste lokale AHN5-meting op de toren ligt op NAP +30,53 m. De modeltop ligt op NAP +31,05 m, 21,98 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 519318](https://monumentenregister.cultureelerfgoed.nl/monumenten/519318)
- [Gevelbeelden van de huidige dorpskerk](https://www.kleinzundert.info/nieuwe-bestemming-voor-de-kerk-van-klein-zundert)
- [Brabants Historisch Informatie Centrum, kerkgeschiedenis](https://beta.bhic.nl/verhalen/de-h-willibrorduskerk-in-klein-zundert)
- [Parochie Christus Koning, kerk en begraafplaats](https://christuskoningzundert.nl/klein-zundert/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0879100000006895), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
