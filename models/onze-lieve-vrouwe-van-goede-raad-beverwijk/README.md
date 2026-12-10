# Onze Lieve Vrouwe van Goede Raad (Beverwijk)

Klompenkerk van Kropholler met brede zadeldaktoren, zware steunberen, ondiep koor en de in 2026 toegevoegde oranjerie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0375100000017831`. De terugvalhoogte voor het maaiveld is NAP +3,180 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouwe-van-goede-raad-beverwijk.mjs`.

## Bouwvorm en bronnen

De oranjerie staat op de PDOK-orthofoto van 2026. De uitbreiding is op die foto ingetekend buiten de oudere BAG-contour, met dakhoogte en de indeling van de raampartijen als benadering. De oudere bouwmassa houdt de BAG-voetafdruk aan. De torenkap, vijf smalle traveeën, drie verbrede traveeën en lage koorruimten volgen het register en LoD2.2. De hoogste AHN-cel binnen de BAG-contour ligt op NAP +35,004 m. De modeltop ligt op NAP +34,790 m, 31,61 m boven de terugvalhoogte van het maaiveld.

Kruis, glasverdeling, muurankers en fijn metselwerk zijn vereenvoudigd of weggelaten voor de schaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000017831)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/515946)
- [Gemeente Beverwijk, herbestemming en oranjerie](https://www.beverwijk.nl/monumentenprijs-voor-herbestemming-goede-raadkerk)
- [IJmuider Courant, bouw van de oranjerie](https://www.ijmuidercourant.nl/regio/ijmond/nieuwe-oranjerie-in-voormalige-goede-raadkerk-in-beverwijk-krijgt-vorm/115286194.html)
- [Wikimedia Commons, historische gevelbeelden](https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_van_Goede_Raad_(Beverwijk))

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk komt afgerond overeen met de ingetekende contour inclusief oranjerie. De IoU ten opzichte van de actuele BAG-contour is 83,27%. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 265 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
