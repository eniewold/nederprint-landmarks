# Stefanuskerk (Zoelen)

Kerkzaal met brede kap, versmald oostelijk bouwdeel en een laatgotische westtoren met drie geledingen en achtzijdige spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0214100000000256`. De terugvalhoogte voor het maaiveld is NAP +5,756 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-stefanuskerk-zoelen.mjs`.

## Bouwvorm en bronnen

Open Monumentendag noemt circa 36 m voor de toren. Het model plaatst de overgang naar de spits rond NAP +41,5 m, circa 35,7 m boven maaiveld. Daardoor past 36 m bij de gemetselde schacht, al vermeldt de bron niet expliciet waar de maat eindigt. Het DSM toont de aansluitende, centraal gelegen spits tot boven NAP +53 m. De hoogste bruikbare AHN-DSM-meting rond de spits is NAP +53,92 m. De modeltop ligt op NAP +54,21 m, een schatting uit de nabije meting en het dakprofiel. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 11431](https://monumentenregister.cultureelerfgoed.nl/monumenten/11431)
- [Open Monumentendag, torenbeschrijving](https://www.openmonumentendag.nl/monument/stefanuskerk-zoelen/)
- [De Betuwe, kerk en toren](https://www.dbnl.org/tekst/beau018betu01_01/beau018betu01_01_0020.php)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000000256), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
