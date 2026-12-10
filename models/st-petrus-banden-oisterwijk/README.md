# St-Petrus' Banden (Oisterwijk)

St-Petrus’ Banden in Oisterwijk met een hoge vieringtoren, vier hoektorentjes, dubbele transeptarmen, koor en aangebouwde pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0824100000020973`. De terugvalhoogte voor het maaiveld is NAP +10,060 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-st-petrus-banden-oisterwijk.mjs`.

## Bouwvorm en bronnen

De actuele 3D BAG en de luchtfoto geven de contour van kerk, verbindingsbouw en pastorie in één pand. De pastorie is als afzonderlijk herkenbaar bouwvolume met schilddak en twee schoorstenen opgenomen. Foto’s geven de spits van de hoge vieringtoren, de vier hoektorentjes en de twee kleinere torentjes aan het westfront. Het voorportaal, raamreliëf en de dakranden van de lage vleugels zijn vereenvoudigd voor schaal 1:1000. Het hoogste bruikbare AHN-signaal bij de toren ligt rond NAP +75,66 m. De modeltop ligt op NAP +76,35 m, 66,29 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31362](https://monumentenregister.cultureelerfgoed.nl/monumenten/31362)
- [BHIC, koor en vieringtoren](https://www.bhic.nl/ontdekken/verhalen/de-h-petruskerk-in-oisterwijk)
- [Breda en omgeving, historisch aanzicht met pastorie](https://breda-en-omgeving.nl/binnen-half-uur-krakte-de-toren.htm)
- [Oisterwijk.org, bouwhistorie](https://oisterwijk.org/nl/geschiedenis/sint-petruskerk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0824100000020973), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 554 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
