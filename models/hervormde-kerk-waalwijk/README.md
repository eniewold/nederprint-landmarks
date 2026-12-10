# Hervormde Kerk (Waalwijk)

Hervormde kerk aan de Loeffstraat in Baardwijk met langgerekte achtkante zaal, vierzijdige dakruiter en lage consistoriekamer.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0867100000022659`. De terugvalhoogte voor het maaiveld is NAP +2,032 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-waalwijk.mjs`.

## Bouwvorm en bronnen

Het betreft de kerk aan de Loeffstraat 113 in Baardwijk. Het omlopende schilddak, de posities van de steunberen en plattegrond komen uit 3D BAG en AHN. Aan de achterzijde bevestigen de luchtfoto en het vlak rond NAP +7,1 m de lage plat gedekte consistoriekamer. De detaillering aan de tuinzijde is vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +17,30 m. De modeltop ligt op NAP +17,89 m, 15,86 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521861](https://monumentenregister.cultureelerfgoed.nl/monumenten/521861)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk%2C_Waalwijk)
- [Gemeente Waalwijk, beschrijving van kerk en consistoriekamer](https://www.waalwijk.nl/_flysystem/media/Actualisering%20erfgoedkaart%202011%20-%20Toelichting%20cultuurhistorische_Erfgoedkaart_2011-Toelichting_cultuurhistorische_themakaart.pdf#page=126)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0867100000022659), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 134 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
