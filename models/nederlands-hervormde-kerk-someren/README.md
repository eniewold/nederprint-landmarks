# Nederlands Hervormde Kerk (Someren)

Nederlands Hervormde Kerk aan het Speelheuvelplein in Someren met tuitgevel, klokkentorentje, driezijdige sluiting en lage consistoriekamer.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0847100000002381`. De terugvalhoogte voor het maaiveld is NAP +25,472 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-someren.mjs`.

## Bouwvorm en bronnen

De zaal met driezijdige sluiting, het portaal, het vierkante klokkentorentje en het schilddak op de consistoriekamer volgen de monumentbeschrijving, straatfoto’s en 3D BAG. De lage consistoriekamer op dezelfde BAG-contour is mee gemodelleerd. De grotere ontmoetingsruimte staat als zelfstandig pand in de BAG. Boomkruinen bij de achterbouw verstoren daar het AHN; de lage kap volgt de afzonderlijke gemeten dakvlakken. De hoogste bruikbare AHN-cel bij het klokkentorentje ligt rond NAP +38,40 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +39,22 m, 13,75 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 512376](https://monumentenregister.cultureelerfgoed.nl/monumenten/512376)
- [Land van de Peel, kerk aan het Speelheuvelplein](https://www.landvandepeel.nl/nl/activiteiten/attracties/1915208099/nederlands-hervormde-kerk)
- [RCE-kennisbank, monumentgegevens](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/512376)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0847100000002381), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 116 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
