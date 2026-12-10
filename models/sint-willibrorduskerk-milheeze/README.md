# Sint-Willibrorduskerk (Milheeze)

Sint-Willibrorduskerk in Milheeze met de laatgotische westtoren, een laag pannendak boven het schip en de later toegevoegde lage aanbouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1652100000001107`. De terugvalhoogte voor het maaiveld is NAP +24,985 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-willibrorduskerk-milheeze.mjs`.

## Bouwvorm en bronnen

De historische toren staat aan de zijde van het Pastoor Simonisplein. De huidige zijfoto toont de lage gemetselde schil met rechthoekige ramen. De BAG-contour, LoD2.2 en PDOK-luchtfoto bepalen de lage aanbouwen en uiteinden van het schip. De hoogst bruikbare AHN5-cellen op de spits bereiken NAP +50,85 m. De verhoudingen op het vooraanzicht geven een geschatte punt van NAP +53,4 m. De hoogste lokale AHN5-meting op de toren ligt op NAP +50,85 m. De modeltop ligt op NAP +53,40 m, 28,41 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 8596](https://monumentenregister.cultureelerfgoed.nl/monumenten/8596)
- [Brabantse Orgelfederatie, zijaanzicht van het kerkgebouw](https://www.brabantorgel.nl/milheeze-sint-willibrorduskerk/)
- [Heemkundekring Bakel en Milheeze, bouwgeschiedenis](https://www.heemkundekringbakelenmilheeze.nl/historie-willibrorduskerk-06-bouwwerkzaamheden)
- [Schutsboom-route, vooraanzicht met torenspits](https://wandelingenmetwillem.jouwweb.nl/brabant/schutsboom-route-milheeze)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1652100000001107), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
