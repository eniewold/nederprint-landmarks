# Sint-Matthiaskerk (Oploo)

Sint-Matthiaskerk in Oploo met een westtoren, twee transepten, traptorens en lage kapellen naast het koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1702100000004500`. De terugvalhoogte voor het maaiveld is NAP +18,436 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-matthiaskerk-oploo.mjs`.

## Bouwvorm en bronnen

De twee dwarsschepen met driezijdige uiteinden, het koor en de lage sacristie volgen de BAG-contour en de hoogten van de afzonderlijke kappen uit LoD2.2 en AHN. Het straatbeeld geeft de drie torengeledingen, de galmgaten, overhoekse steunberen en het kegeldak van de traptoren. Kleine pinakels en de bekroning van de toren zijn vereenvoudigd voor schaal 1:1000. Het hoogste bruikbare AHN-signaal bij de toren ligt rond NAP +58,92 m. De modeltop ligt op NAP +59,52 m, 41,08 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 519226](https://monumentenregister.cultureelerfgoed.nl/monumenten/519226)
- [Kerkhof Oploo, aanzicht van de kerk](https://www.ww2cemeteries.com/oploo-st-anthonis-roman-catholic-churchyard.html)
- [BHIC, geschiedenis van de Sint-Matthiaskerk](https://bhic.nl/ontdekken/verhalen/matthias-patroon-van-oploo)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000004500), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 341 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
