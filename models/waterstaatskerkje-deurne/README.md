# Waterstaatskerkje (Deurne)

Waterstaatskerkje in Deurne met twee afgeschuinde zaaluiteinden, een slanke dakruiter en lichte geblokte steunberen.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0762100000006515`. De terugvalhoogte voor het maaiveld is NAP +25,423 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-waterstaatskerkje-deurne.mjs`.

## Bouwvorm en bronnen

De oude zaal met driezijdige sluitingen en geblokte steunberen is beschreven door de RCE en zichtbaar op de gevelbeelden. De helling en bouwmassa van het lagere achtervolume komen uit de luchtfoto en LoD2.2; de kleine, deels verscholen geveldetails zijn vereenvoudigd. De hoogste lokale AHN5-meting ligt op NAP +45,34 m. De modeltop ligt op NAP +45,80 m. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 12369](https://monumentenregister.cultureelerfgoed.nl/monumenten/12369)
- [RCE-beeldbank, kerk aan de Helmondseweg](https://kennis.cultureelerfgoed.nl/index.php/Bestand:Deurne,_protestantse_kerk.jpg)
- [Gevelbeelden van de Helmondseweg](https://commons.wikimedia.org/wiki/Category:Helmondseweg,_Deurne)
- [Dwalen door Brabant, protestantse kerk](https://www.dwalendoorbrabant.nl/kies-een-levenspad/jules-de-corte/in-de-voetsporen-van-jules-de-corte/protestantse-kerk-deurne/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0762100000006515), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
