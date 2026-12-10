# Petruskerk (Leens)

Romaanse eenbeukige kruiskerk met lage dwarskappen, halfronde koorsluiting en een latere westtoren met hoekpenanten.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1663100000003037`. De terugvalhoogte voor het maaiveld is NAP +4,654 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-petruskerk-leens.mjs`.

## Bouwvorm en bronnen

De huidige toren verving de oudere toren in 1863. Het AHN-profiel toont de dakvoet rond NAP +24–26 m en de naaldspits tot NAP +45,31 m. De nokken van het schip en de dwarsarmen volgen 3D BAG; de ronde koorsluiting is met meerdere vlakken weergegeven. De geschatte modeltop ligt op NAP +45,74 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 24000](https://monumentenregister.cultureelerfgoed.nl/monumenten/24000)
- [Monumenten in Nederland, Petruskerk in Leens](https://www.dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0057.php)
- [Wikimedia Commons, buitenaanzichten](https://commons.wikimedia.org/wiki/Category:Petruskerk,_Leens)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000003037), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel, met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
