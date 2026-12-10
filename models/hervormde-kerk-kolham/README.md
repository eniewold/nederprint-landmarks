# Hervormde Kerk (Kolham)

Witgepleisterde zaalkerk met steunberen, driezijdig koor en een open dakruiter met vier stijlen op de westelijke kap.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0040100000009741`. De terugvalhoogte voor het maaiveld is NAP +0,771 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-hervormde-kerk-kolham.mjs`.

## Bouwvorm en bronnen

De bomen boven de westelijke dakvoet veroorzaken verspreide hogere DSM-punten. Boven het dak, rond de as van de dakruiter, ligt een aaneengesloten cluster tot NAP +19,48 m. De modeltop op NAP +20,15 m is geschat uit dat cluster en het silhouet op de restauratiefoto. Het open karakter van de gerestaureerde klokkenstoel is behouden met vier verdikte stijlen en zelfdragende spitsbogen. De geschatte modeltop ligt op NAP +20,15 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 33811](https://monumentenregister.cultureelerfgoed.nl/monumenten/33811)
- [Groninger Kerken, kerkgeschiedenis en plattegrond](https://www.groningerkerken.nl/downloads/kolham_kerkbeschrijving_tz_def_2021_herz.pdf)
- [Kerken.nl, restauratie en gevelbeeld](https://kerken.nl/news/zomerserie-rondje-groninger-kerken-kolham-asbest-op-dakruiter)
- [Kerk Kolham, gebouwbeschrijving](https://www.kerkkolham.nl/algemeen)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000009741), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel, met genus 3 door de doorgangen in de open klokkenstoel. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 98,27% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De steunberen steken iets buiten de BAG-contour uit. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
