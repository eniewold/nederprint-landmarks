# Sint-Stefanuskerk (Wijnandsrade)

Eenbeukige Sint-Stefanuskerk aan de kasteelgracht, met een westtoren met klokspits, een lager vijfzijdig koor en de aangebouwde herenloge.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0951100000003488`. De terugvalhoogte voor het maaiveld is NAP +85,560 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-stefanuskerk-wijnandsrade.mjs`.

## Bouwvorm en bronnen

De huidige westtoren en het verlengde schip volgen de naoorlogse toestand. De 3D BAG houdt de nokken van schip en koor op respectievelijk NAP +103,61 m en +99,96 m. Op de spits liggen bruikbare AHN-cellen tot NAP +114,99 m naast open cellen; de laatste decimeters zijn uit de meting en het gevelsilhouet geschat. De geschatte modeltop ligt op NAP +115,62 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 30903](https://monumentenregister.cultureelerfgoed.nl/monumenten/30903)
- [Kerkgebouwen in Limburg, gevels en herenloge](https://www.kerkgebouwen-in-limburg.nl/kerken/wijnandsrade/stefanus)
- [Vrienden van Wijnandsrade, kerkgeschiedenis](https://vriendenvanwijnandsrade.nl/kerk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000003488), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten van het gebouw zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
