# Protestantse Kerk (Cuijk)

Bakstenen zaalkerk in Cuijk met driezijdige sluiting, lage aanbouw en een slanke dakruiter boven het ingangsportaal.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1684100000004457`. De terugvalhoogte voor het maaiveld is NAP +12,027 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-cuijk.mjs`.

## Bouwvorm en bronnen

De kopgevel met fronton, rond gevellicht en twee hoge ramen is gebaseerd op het straatbeeld. De luchtfoto en LoD2.2 bepalen de driezijdige sluiting en de aparte kap van de aanbouw. De dakruiter is aangevuld vanaf de hoogste AHN-treffer en de zichtbare spits op de gevelbeelden. De hoogste lokale AHN5-meting ligt op NAP +25,05 m. De modeltop ligt op NAP +27,35 m. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 11620](https://monumentenregister.cultureelerfgoed.nl/monumenten/11620)
- [Foto’s van de kerk, inclusief de noordwestgevel](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Cuijk)
- [RCE-beeldbank, oostaanzicht](https://kennis.cultureelerfgoed.nl/index.php/Bestand:Cuijk,_Protestantse_Kerk.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1684100000004457), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm voor bedhechting. Een fysieke proefprint is nog niet uitgevoerd.
