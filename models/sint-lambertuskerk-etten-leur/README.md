# Sint-Lambertuskerk (Etten-Leur)

Driebeukige Sint-Lambertuskerk in Etten met een hoge westtoren, spitse galmgaten, kruisdaken, veelhoekig koor en luchtbogen.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0777100000151051`. De terugvalhoogte voor het maaiveld is NAP +8,997 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-lambertuskerk-etten-leur.mjs`.

## Bouwvorm en bronnen

De gemeten AHN5-top bij de huidige torenspits is 86,89 m NAP. De lokale bouwgeschiedenis noemt 55 m voor oktober 1875, zonder overeenkomend referentievlak. De huidige fotoverhoudingen en 3D BAG-hoogte van de torenschacht passen bij de hogere actuele meting. De CAD-top van 87,45 m NAP omvat een vereenvoudigde spitsbekroning. De luchtbogen zijn als oplopende versterkingen gemodelleerd voor steunloos printen. De hoogste lokale AHN5-meting ligt op NAP +86,89 m. De modeltop ligt op NAP +87,45 m. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 15407](https://monumentenregister.cultureelerfgoed.nl/monumenten/15407)
- [Van Gogh Brabant, voorgevel en toren](https://www.vangoghbrabant.com/nl/home/locaties/2788221432/lambertuskerk-etten-leur)
- [Luchtfoto van de kerk, Etten-Leur City App](https://m.stappen-shoppen.nl/locaties/lambertuskerk-56abb75ff6bf5072258b48bf)
- [Heemkundekring Jan Uten Houte, historische hoogteopgave](https://hetwithof.nl/index.php/h-lambertuskerk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0777100000151051), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
