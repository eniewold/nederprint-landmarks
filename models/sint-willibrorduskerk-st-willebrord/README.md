# Sint-Willibrorduskerk (St. Willebrord)

Sint-Willibrorduskerk in St. Willebrord met klaverbladvormige plattegrond, hoge vieringtoren, vier hoektorens, vijftien kranskapellen en sacristie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0840100000288880`. De terugvalhoogte voor het maaiveld is NAP +8,475 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-willibrorduskerk-st-willebrord.mjs`.

## Bouwvorm en bronnen

De 3D BAG en luchtfoto geven de klaverbladvormige plattegrond, de drie omgangen en de afzonderlijke kranskapellen. De hoofdspits, de vier hoektorens en de dubbele entree volgen de monumentbeschrijving en foto’s. De sacristie is opgenomen met haar samengestelde schilddak en ronde schoorsteen. De aansluiting volgt het gemeten dak en de BAG-contour. De geveldetails aan de beperkt zichtbare sacristiezijde zijn vereenvoudigd. De hoogste bruikbare AHN-cel bij de grote vieringtoren ligt rond NAP +62,50 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +63,35 m, 54,88 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 517059](https://monumentenregister.cultureelerfgoed.nl/monumenten/517059)
- [De Bonth Van Hulten, restauratie en aanzicht](https://www.debonthvanhulten.nl/nl/projecten/st-willebrordkerk)
- [Erfgoed Roosendaal, kerk en sacristie](https://www.erfgoedroosendaal.nl/htmlpag/glaskunst/diversenfranciscusparochie5kerken.pdf)
- [Wikimedia Commons, aanzicht van de kerk](https://commons.wikimedia.org/wiki/File:P1040660O.L.V.van_Lourdeskerk.JPG)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0840100000288880), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 459 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
