# Goede Herderkerk (Ulrum)

Gereformeerde kerk van L. Reitsma met samengesteld zadel-wolfsdak, dwarsschip met tuitgevel, uitgebouwde zuidtoren en latere aanbouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1663100000006492`. De terugvalhoogte voor het maaiveld is NAP +0,787 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-goede-herderkerk-ulrum.mjs`.

## Bouwvorm en bronnen

De oorspronkelijke kerkzaal ligt op een noord-zuidas. De forse dwarsbeuk uit circa 1926 loopt naar het oosten. De spits op de uitgebouwde ingang gaat vanaf een vierkante voet over in een achtkant. Het AHN-profiel onderscheidt de zuidtoren van het hoofddak. De noordelijke aanbouwen zijn opgenomen voor de aansluiting op de BAG-voetafdruk. De geschatte modeltop ligt op NAP +25,89 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 509489](https://monumentenregister.cultureelerfgoed.nl/monumenten/509489)
- [Monumenten.nl, kerk en architectuur](https://www.monumenten.nl/monument/509489)
- [Reliwiki, beeldmateriaal](https://reliwiki.nl/index.php/Ulrum,_Leensterweg_1_-_Goede_Herderkerk)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000006492), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel, met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
