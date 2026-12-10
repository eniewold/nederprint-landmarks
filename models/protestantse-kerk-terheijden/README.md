# Protestantse Kerk (Terheijden)

Protestantse Kerk in Terheijden, het Witte Kerkje, met classicistische kerkzaal, fronttorentje en de lage tuinzaal achter de kerk.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1719100000002540`. De terugvalhoogte voor het maaiveld is NAP +1,577 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-terheijden.mjs`.

## Bouwvorm en bronnen

De classicistische voorgevel, de vensterverdeling en de vorm van het klokkentorentje komen uit voor- en zijaanzichten. De luchtfoto en LoD2.2 geven aan de achterzijde de overgang van de kerkzaal naar een kleiner volume onder kap, een lage verbinding en de platte tuinzaal. Deze aanbouwen zijn meegenomen binnen de contour van het kerkgebouw. De open klokkengeleding is als reliëf uitgevoerd. De hoogste bruikbare AHN-cel bij het klokkentorentje ligt rond NAP +21,79 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +22,37 m, 20,79 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 34993](https://monumentenregister.cultureelerfgoed.nl/monumenten/34993)
- [Witte Kerkje, bouwgeschiedenis](https://wittekerkjeterheijden.nl/over-ons/)
- [Witte Kerkje, tuinzaal en uitbreiding uit 2018](https://wittekerkjeterheijden.nl/mogelijkheden/)
- [BHIC, voor- en zijaanzichten](https://www.bhic.nl/ontdekken/verhalen/het-witte-kerkje-van-terheijden-en-de-eeuwen-die-daaraan-vooraf-gingen)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000002540), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 175 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
