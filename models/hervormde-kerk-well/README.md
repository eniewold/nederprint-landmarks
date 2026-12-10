# Hervormde Kerk Well

Laatgotische pseudobasiliek met driebeukig schip, herbouwd driezijdig koor en ingebouwde tufstenen en bakstenen toren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0263100000010322`. De terugvalhoogte voor het maaiveld is NAP +4,227 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-hervormde-kerk-well.mjs`.

## Bouwvorm en bronnen

Het lage dak van de zijbeuken en de ingesnoerde torenspits zijn uit de dakvlakken van 3D BAG en het AHN afgeleid. De toren is ingebouwd in het schip. Het koor met driezijdige sluiting is bij de naoorlogse restauratie herbouwd. De hoogste bruikbare AHN-DSM-meting in de omgeving van de spits is NAP +29,33 m. De modeltop ligt op NAP +29,62 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 8109, kerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/8109)
- [Rijksmonumentenregister 8110, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/8110)
- [Kerkwell, bouwgeschiedenis](https://www.kerkwell.nl/go/informatie/adres-en-geschiedenis-kerk-well/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0263100000010322), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
