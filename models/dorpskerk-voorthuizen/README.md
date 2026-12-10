# Dorpskerk Voorthuizen

Dorpskerk met breed zadeldak, lagere aanbouwen en een vierkante klokkentoren met hoge ingesnoerde naaldspits. De toren is een rijksmonument.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0203100000335684`. De terugvalhoogte voor het maaiveld is NAP +14,409 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-dorpskerk-voorthuizen.mjs`.

## Bouwvorm en bronnen

Het zadeldak, de westelijke aanbouw en de oostelijke uitbouw volgen de 3D BAG. De inspringing van de BAG onder de doorlopende toren is voor de doorlopende, printbare massa vereenvoudigd. Het rijksmonument betreft de toren. De hoogste bruikbare AHN-DSM-meting in de omgeving van de spits is NAP +53,78 m. De modeltop ligt op NAP +54,05 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 8629, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/8629)
- [Reformatorisch Dagblad, gemeentelijk monument](https://www.rd.nl/a/dorpskerk-voorthuizen-gemeentelijk-monument-hervormde-kerk-zevenbergen-krijgt-bespeelbaar-carillon-en-ander-plaatselijk-kerknieuws)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0203100000335684), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 93,31% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
