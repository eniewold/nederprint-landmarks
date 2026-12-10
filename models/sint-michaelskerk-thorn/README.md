# Sint-Michaëlskerk (Thorn)

Abdijkerk met een zware romaanse westbouw, twee ronde traptorens, een neogotische middentoren met vier hoektorentjes, dwarskappen en een vijfzijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1641100001084363`. De terugvalhoogte voor het maaiveld is NAP +29,398 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-michaelskerk-thorn.mjs`.

## Bouwvorm en bronnen

De romaanse westbouw met twee ronde traptorens en de neogotische bekroning van Cuypers zijn uit gevelbeelden gereconstrueerd. De 3D BAG geeft de hoofd- en dwarskappen tot NAP +53,13 m. De hoogste centrale AHN-cellen op de hoofdspits geven NAP +87,67 m. De laatste meter van het silhouet is uit die meting en de westgevel geschat. De geschatte modeltop ligt op NAP +88,62 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 35490](https://monumentenregister.cultureelerfgoed.nl/monumenten/35490)
- [Kerkgebouwen in Limburg, architectuur en buitenaanzichten](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/michael-abdijkerk)
- [Wikimedia Commons, westwerk en ronde traptorens](https://commons.wikimedia.org/wiki/Category:Abdijkerk_Thorn)
- [Hart van Limburg, vooraanzicht](https://www.hartvanlimburg.nl/nl/locatie/abdijkerk-thorn)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001084363), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
