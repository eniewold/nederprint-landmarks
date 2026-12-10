# Stefanuskerk (Noorddijk, Groningen)

Stefanuskerk in Noorddijk met eenbeukig schip, lager veelhoekig koor en een vierkante westtoren met piramidedak.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0014100010958192`. De terugvalhoogte voor het maaiveld is NAP +0,601 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-stefanuskerk-groningen.mjs`.

## Bouwvorm en bronnen

In het westelijke bouwdeel loopt het AHN-hoogteprofiel vanaf circa NAP +20–22 m bij de randen geleidelijk op naar NAP +26,66 m op het midden van het torendak. Ook de vier dakvlakken in 3D BAG lopen naar dat punt. De bron die ‘bijna twintig meter’ noemt geeft geen meetpunt; voor het model is de gemeten dakvorm gevolgd. De geschatte modeltop ligt op NAP +26,93 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 18760](https://monumentenregister.cultureelerfgoed.nl/monumenten/18760)
- [Gemeente Damsterboord, informatiebrochure](https://damsterboord.nl/wp-content/uploads/2024/04/Infobrochure-Stefanuskerk.pdf)
- [Wikimedia Commons, historische buitenaanzichten](https://commons.wikimedia.org/wiki/Category:Stephanuskerk_(Noorddijk))
- [Kerkvaan, bronhoogte en gevel](https://www.kerkvaan.nl/groningen/911-noorddijk.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010958192), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel, met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm voor bedhechting. Een fysieke proefprint is nog niet uitgevoerd.
