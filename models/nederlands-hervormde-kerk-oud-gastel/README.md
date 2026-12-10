# Nederlands Hervormde Kerk (Oud Gastel)

Nederlands Hervormde Kerk aan Dorpsstraat 13 in Oud Gastel met rechthoekige kerkzaal, schilddak, dakruiter en lage zijaanbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1655100000506155`. De terugvalhoogte voor het maaiveld is NAP +2,256 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-oud-gastel.mjs`.

## Bouwvorm en bronnen

Het BAG-pand aan Dorpsstraat 13 omvat de kerkzaal, een lager tussenvolume met zadeldak en een platte achterbouw. Het schilddak en de lage volumes volgen de 3D BAG en luchtfoto. De foto van de straatgevel toont de centrale deur, twee hoge boogvensters, een klein venster boven de deur en een dakruiter met spits. Klokopeningen en geveldetails zijn als reliëf gemodelleerd. Het hoogste bruikbare AHN-signaal bij de dakruiter ligt rond NAP +16,38 m. De modeltop ligt op NAP +17,42 m, 15,16 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31941](https://monumentenregister.cultureelerfgoed.nl/monumenten/31941)
- [Wikimedia Commons, foto van de straatgevel](https://commons.wikimedia.org/wiki/File:Oud_Gastel_-_Dorpsstraat_13_-_Nederlands_Hervormde_kerk.JPG)
- [Kerkenvisie van Halderberge](https://zoek.officielebekendmakingen.nl/gmb-2024-416442.pdf)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000506155), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 128 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
