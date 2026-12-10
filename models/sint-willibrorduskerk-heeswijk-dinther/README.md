# Sint-Willibrorduskerk (Heeswijk-Dinther)

Neogotische Sint-Willibrorduskerk in Heeswijk met westtoren, hoge vieringsspits, dwarsschip en kapellen rond het koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1721100000003722`. De terugvalhoogte voor het maaiveld is NAP +9,214 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-willibrorduskerk-heeswijk-dinther.mjs`.

## Bouwvorm en bronnen

AHN5 meet NAP +58,74 m bij de westelijke torenspits en circa NAP +35,9 m op de viering. De smalle bovenpunt van de vieringsspits is in de meetcellen onvolledig. De verhoudingen op de zij- en achterfoto’s zijn gebruikt om de vieringsspits te verlengen tot NAP +39,9 m. De plattegrond, transeptkappen en lage kooruitbouwen volgen LoD2.2 en de luchtfoto. De hoogste lokale AHN5-meting op de toren ligt op NAP +58,74 m. De modeltop ligt op NAP +59,35 m, 50,14 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 21277](https://monumentenregister.cultureelerfgoed.nl/monumenten/21277)
- [Bouwgeschiedenis en hoofdvorm, Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0079.php)
- [Zij- en achteraanzicht, Brabants Dagblad](https://www.bd.nl/uden-veghel-e-o/liever-een-biertje-dan-een-hostie-toekomst-kerk-heeswijk-boeit-niet-iedereen~a13381c5/)
- [Restauratiebeelden van de Sint-Willibrorduskerk](https://www.shaak.eu/onze-projecten/heeswijk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1721100000003722), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
