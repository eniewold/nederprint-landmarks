# Sint-Joachimkerk (De Moer)

Neogotische Sint-Joachimkerk met westtoren, polygonaal traptorentje, vieringruiter en driezijdig gesloten transeptarmen en koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0809100000007661`. De terugvalhoogte voor het maaiveld is NAP +6,244 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-joachimkerk-de-moer.mjs`.

## Bouwvorm en bronnen

De RCE-beschrijving benoemt de opbouw van de noordzijde, de sacristie, het traptorentje, de vieringruiter en de dakvormen. Die onderdelen zijn geplaatst aan de hand van de BAG-contour en PDOK-luchtfoto. Voor de spits boven de AHN-treffers is de verhouding tot de torengeledingen op de straatfoto gebruikt. Terugliggende galmgaten verbeelden het open houtwerk op printschaal. De hoogste lokale AHN5-meting ligt op NAP +33,76 m. De modeltop ligt op NAP +43,10 m. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 524407](https://monumentenregister.cultureelerfgoed.nl/monumenten/524407)
- [VisitBrabant, foto van westtoren en vieringruiter](https://www.visitbrabant.com/nl/reisidee/wandelen-tussen-schotse-hooglanders-in-huis-ter-heide)
- [Gevelbeelden van de Sint-Joachimkerk](https://commons.wikimedia.org/wiki/Category:Sint_Joachimkerk_(De_Moer))
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0809100000007661), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
