# Heilige Antonius Abtkerk (Sint Anthonis)

Heilige Antonius Abtkerk aan de Brink in Sint Anthonis met middeleeuwse westtoren, lang schip, samengestelde transeptkappen, vieringruiter en veelhoekige koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1702100000002385`. De terugvalhoogte voor het maaiveld is NAP +17,865 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-antonius-abtkerk-sint-anthonis.mjs`.

## Bouwvorm en bronnen

De middeleeuwse westtoren, het langgerekte schip en de vieringruiter volgen het dorpsaanzicht. De flankerende kapellen en het koor volgen de gemeten plattegrond, LoD2.2 en de luchtfoto. Het AHN geeft NAP +47,55 m bij de vieringruiter en meet bruikbare waarden tot NAP +45,37 m rond de voet van de westtorenspits. Boven het torenmidden zijn de rastercellen onvolledig. De hoogte van de westtorenspits is uit de verhoudingen op foto’s geschat. De modeltop ligt op NAP +59,32 m, 41,45 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31774](https://monumentenregister.cultureelerfgoed.nl/monumenten/31774)
- [Wikipedia, kerk en dorpsaanzicht](https://nl.wikipedia.org/wiki/Kerk_van_Antonius_Abt_(Sint_Anthonis))
- [Heemkunde Sint Tunnis, dorpsgeschiedenis](https://heemkundesinttunnis.nl/wp-content/uploads/2023/04/Deel-30-VVV-en-Facetten-van-van-een-Brbantse-Gemeente.pdf)
- [Wandelzoekpagina, foto van westtoren, schip en vieringruiter](https://www.wandelzoekpagina.nl/wandeling/groene-wissel-sint-anthonis/17372/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1702100000002385), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 347 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
