# Sint-Gertrudiskerk (Maarheeze)

Neoromaanse Sint-Gertrudiskerk in Maarheeze met twee westtorens onder helmdaken, luchtbogen, breed transept en een veelhoekig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1706100000064953`. De terugvalhoogte voor het maaiveld is NAP +28,467 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-gertrudiskerk-maarheeze.mjs`.

## Bouwvorm en bronnen

De twee westtorens en de door de RCE beschreven helmdaken volgen recente gevelbeelden en de AHN-treffers rond hun toppen. Voor de huidige koorsluiting en de lagere ruimten aan weerszijden is de vorm uit BAG, LoD2.2 en de luchtfoto gebruikt. Het model behoudt de zichtbare luchtbogen als vanuit het muurwerk oplopende volumes. Kleine achtergeveldetails zijn vereenvoudigd. De hoogste lokale AHN5-meting op de toren ligt op NAP +58,74 m. De modeltop ligt op NAP +59,28 m, 30,81 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 518891](https://monumentenregister.cultureelerfgoed.nl/monumenten/518891)
- [VisitBrabant, gevelaanzicht huidige kerk](https://www.visitbrabant.com/nl/locaties/3196374909/kerk-h-gertrudis-maarheeze)
- [RCE Kennisbank, Sint-Gertrudiskerk](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/518891)
- [Bewoningsgeschiedenis Cranendonck, Kerkstraat 22](https://bewoningsgeschiedenis-cranendonck.nl/Maarheeze/Kerkstraat/Kerkstraat_22)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1706100000064953), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
