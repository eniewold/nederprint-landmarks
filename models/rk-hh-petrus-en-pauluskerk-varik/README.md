# R.K. H.H. Petrus en Pauluskerk (Varik)

Tepekerk met driebeukig schip, dwarsbeuk, driezijdig koor, zijkapellen en een westtoren met ingesnoerde naaldspits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0304100000009170`. De terugvalhoogte voor het maaiveld is NAP +5,474 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-rk-hh-petrus-en-pauluskerk-varik.mjs`.

## Bouwvorm en bronnen

De westtoren met traptoren en hoge ingesnoerde spits is opgebouwd naast het driebeukige schip. De kruising, koorsluiting en kapellen volgen de plattegrond en dakvlakken uit 3D BAG en de luchtfoto. De hoogtemeting is van deze rooms-katholieke kerk aan de Grotestraat. De hoogste bruikbare AHN-DSM-meting in de omgeving van de spits is NAP +46,70 m. De modeltop ligt op NAP +47,20 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 522047](https://monumentenregister.cultureelerfgoed.nl/monumenten/522047)
- [Archimon, bouwvorm en gevelbeelden](https://archimon.nl/gelderland/varikpetrus.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000009170), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
