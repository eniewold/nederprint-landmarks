# Sint-Willibrorduskerk (Liessel)

Neogotische Sint-Willibrorduskerk in Liessel, met hoge oosttoren, vier flankeerspitsjes en een driezijdig gesloten transept en koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0762100000015164`. De terugvalhoogte voor het maaiveld is NAP +27,768 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-willibrorduskerk-liessel.mjs`.

## Bouwvorm en bronnen

Rond de top van de oosttoren geeft AHN5 meerdere centrale waarden rond NAP +83,1 m, ongeveer 55 m boven maaiveld. De hoogte van 73 m in de beschrijving van het kerkhof wijkt af van die waarnemingen. De RCE vermeldt dat de spits na de oorlog is vernieuwd. De noordzijde en aangebouwde ruimten zijn uitgewerkt uit de dakvlakken van 3D BAG, PDOK-luchtfoto en de RCE-beschrijving. Fijne venstertracering en pinakels zijn vereenvoudigd voor schaal 1:1000. De hoogste lokale AHN5-meting op de toren ligt op NAP +83,12 m. De modeltop ligt op NAP +83,70 m, 55,93 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 517785](https://monumentenregister.cultureelerfgoed.nl/monumenten/517785)
- [Kerk en gevelbeelden, Parochie Heilige Willibrord Deurne](https://www.heiligewillibrorddeurne.nl/parochie/locaties/)
- [Zij- en torenaanzicht, Städte-Fotos](https://www.staedte-fotos.de/1200/liessel-neugotische-st-willibrord-kirche-61345.jpg)
- [Hoogteopgave bij het kerkhof](https://www.online-begraafplaatsen.nl/begraafplaats/3873/Kerkhof-Sint-Willibrorduskerk-Liessel)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0762100000015164), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
