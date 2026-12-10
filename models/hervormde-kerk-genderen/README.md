# Hervormde Kerk (Genderen)

Hervormde Kerk in Genderen met tufstenen torenonderbouw, het in 1953 herbouwde schip en de aangesloten zaal De Regenboog.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0738100000008423`. De terugvalhoogte voor het maaiveld is NAP +2,015 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-genderen.mjs`.

## Bouwvorm en bronnen

Het gemeentelijke Kerkenpaspoort documenteert de tufstenen onderbouw, bakstenen bovenbouw en vensterverdeling. De foto’s van de torenvoet en De Regenboog bevestigen het traptorentje, de overdekte verbinding en de herkenbare puntgevel van de zaal. De afmetingen en daken van het huidige complex volgen 3D BAG en de PDOK-luchtfoto. Het uurwerk in de dakvoet is als verzonken detail weergegeven. De hoogste AHN5-meting op de spits ligt op NAP +27,66 m. De modeltop ligt op NAP +28,55 m, 26,54 m boven de terugvalhoogte van het maaiveld. De spits eindigt op minstens 0,9 mm breedte op schaal 1:1000.

- [Rijksmonumentenregister 6817](https://monumentenregister.cultureelerfgoed.nl/monumenten/6817)
- [Gemeente Altena, Kerkenpaspoort blz. 26](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=26)
- [Beeldarchief, torenvoet en zaal De Regenboog](https://breda-en-omgeving.nl/fotos-genderen.htm)
- [Hervormde Gemeente Genderen, geschiedenis](https://www.hervormdgenderen.nl/wie-zijn-wij/geschiedenis-van-onze-gemeente/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0738100000008423), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
