# Maria ten Hemelopnemingkerk (Veendam)

Waterstaatskerk met brede zaalkap, klassieke voorgevel met middenfronton, een slanke dakruiter en lagere aanbouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0047100000265410`. De terugvalhoogte voor het maaiveld is NAP +1,874 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-maria-ten-hemelopnemingkerk-veendam.mjs`.

## Bouwvorm en bronnen

De breedte en hoogte van de zaalkap volgen de 3D BAG. De voorgevel aan het Oosterdiep heeft een verhoogd midden met fronton en spitsboogvensters. Het AHN-profiel toont NAP +27,82 m aan de westelijke rand van het meetgat bij de dakruiter. De laatste meters van de naald zijn vormgegeven met het gevelbeeld van de parochie; de gemodelleerde top is een schatting. De geschatte modeltop ligt op NAP +28,72 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 36877](https://monumentenregister.cultureelerfgoed.nl/monumenten/36877)
- [Heilige Norbertusparochie, bouwgeschiedenis](https://www.heiligenorbertusparochie.nl/veendam/historie/)
- [Heilige Norbertusparochie, gevelbeeld](https://www.heiligenorbertusparochie.nl/veendam/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0047100000265410), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
