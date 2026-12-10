# Sint-Medarduskerk (Wessem)

Driebeukige Sint-Medarduskerk met westtoren uit de wederopbouw, lagere zijbeuken en een vijfzijdig koor met aangrenzende kapellen.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1641100001084135`. De terugvalhoogte voor het maaiveld is NAP +24,205 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-medarduskerk-wessem.mjs`.

## Bouwvorm en bronnen

Rond de toren geeft het AHN een dakrand op circa NAP +45–46 m en een bruikbare meting van NAP +48,23 m op de onderste dakvlakken. Het hogere deel ligt in een meetgat. De hoogte van de huidige naaldspits is uit de verhouding tussen spits en torenbreedte op meerdere gevelbeelden geschat. Het schip en koor volgen de 3D BAG en de luchtfoto. De geschatte modeltop ligt op NAP +58,92 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 38678](https://monumentenregister.cultureelerfgoed.nl/monumenten/38678)
- [Kerkgebouwen in Limburg, gevels en bouwgeschiedenis](https://www.kerkgebouwen-in-limburg.nl/kerken/wessem/medardus)
- [Open Monumentendag, herbouw van de toren](https://www.openmonumentendag.nl/monument/rk-kerk-h-medardus/)
- [Wikimedia Commons, aanzichten van de herbouwde toren](https://commons.wikimedia.org/wiki/Category:Medarduskerk,_Wessem)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001084135), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten van het gebouw zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
