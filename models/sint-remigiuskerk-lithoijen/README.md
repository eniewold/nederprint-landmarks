# Sint-Remigiuskerk (Lithoijen)

Sint-Remigiuskerk in Lithoijen met neogotische westtoren, lang driebeukig schip, veelhoekig koor en de aangebouwde Koenraadtzaal.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0828100001488137`. De terugvalhoogte voor het maaiveld is NAP +6,367 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-remigiuskerk-lithoijen.mjs`.

## Bouwvorm en bronnen

De Koenraadtzaal is in 1990 aan de noordzijde toegevoegd. De huidige BAG-contour, het schilddak in LoD2.2 en de luchtfoto geven de positie van de zaal en de lage verbinding met de kerk. De foto bij Monumenten.nl toont de geleding van schip en koor en de vier topgevels onder de naaldspits. Beperkt zichtbare details aan de noordzijde zijn vereenvoudigd. De hoogste lokale AHN5-meting op de toren ligt op NAP +51,00 m. De modeltop ligt op NAP +51,62 m, 45,25 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 516570](https://monumentenregister.cultureelerfgoed.nl/monumenten/516570)
- [Monumenten.nl, zuidgevel en koorsluiting](https://www.monumenten.nl/monument/516570)
- [Stadsarchief Oss, bouwgeschiedenis van de Koenraadtzaal](https://www.stadsarchiefoss.nl/OssData/documents/openmonumentendag%20boekje%20A6%202013.pdf#page=28)
- [RCE, complex Sint-Remigiuskerk](https://kennis.cultureelerfgoed.nl/index.php/Complexen/516569)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001488137), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
