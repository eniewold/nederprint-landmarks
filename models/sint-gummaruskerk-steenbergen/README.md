# Sint-Gummaruskerk (Steenbergen)

Sint-Gummaruskerk in Steenbergen met hoge vieringtoren, vier hoektorentjes, westfront met roosvenster, kruisarmen en samengestelde koorzijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0851100000009439`. De terugvalhoogte voor het maaiveld is NAP +1,848 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-gummaruskerk-steenbergen.mjs`.

## Bouwvorm en bronnen

Het westfront met roosvenster, de kruisarmen en de veelhoekige koorsluiting volgen de BAG-contour en de afzonderlijke dakvlakken. De foto’s, bouwbeschrijving en AHN ondersteunen de vorm van de ronde vieringtoren, spits en vier kleinere torentjes. De modelhoogte volgt de gepubliceerde hoogte van ongeveer 78,5 m boven maaiveld. De lage kapellen en aanbouwen zijn uit LoD2.2 en de luchtfoto gereconstrueerd. De minder zichtbare ondergevels zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +76,08 m. De modeltop ligt op NAP +80,34 m, 78,49 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 34519](https://monumentenregister.cultureelerfgoed.nl/monumenten/34519)
- [Stichting Stadsherauten, vieringtoren en hoogte](https://www.stadsherautensteenbergen.nl/weetjes/sint-gummaruskerk-1900-1902)
- [RCE-kennisbank, monumentgegevens](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34519)
- [Gemeente Steenbergen, bouwhistorie en plattegronden](https://raad.gemeente-steenbergen.nl/Vergaderingen/Oordeelvormende-vergadering/2020/13-mei/19%3A30/32B-Bijlage-rapport-toekomst-Gummaruskerk-Steenbergen-BBM2000153.pdf)
- [KijkopSteenbergen, buitenaanzicht](https://www.kijkopsteenbergen.nl/nieuws/algemeen/30388/gummaruskerk-ontving-meer-dan-12000-bezoekers-in-2023)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0851100000009439), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 656 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
