# Protestantse kerk (Sint-Michielsgestel)

Protestantse kerk aan de Schijndelseweg in Sint-Michielsgestel met driezijdig gesloten zaal, spitsboogvensters en kleine dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0845100000002458`. De terugvalhoogte voor het maaiveld is NAP +6,281 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-gemeente-sint-michielsgestel-schijndel.mjs`.

## Bouwvorm en bronnen

De kerkzaal aan de Schijndelseweg is ruim 123 m² groot. De 3D BAG en luchtfoto tonen de driezijdige sluiting achter het schip, met het bijgebouw op een afzonderlijke contour. De dakruiter en spitsboogvensters volgen de foto’s van de kerk. De achtergevel is uitgewerkt als gesloten bouwvorm met ondiep raamreliëf. De hoogste bruikbare AHN-cel bij de dakruiter ligt rond NAP +20,39 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +20,91 m, 14,63 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 33636](https://monumentenregister.cultureelerfgoed.nl/monumenten/33636)
- [Protestantse Gemeente, kerkgebouw](https://pgsintmichielsgestel.nl/kerkgebouw/)
- [Open Monumentendag, kerkgeschiedenis](https://www.openmonumentendag.nl/monument/ned-hervormde-kerk-2/)
- [Henri Floor, straat- en zijaanzicht](https://www.henrifloor.nl/plaatjes/2013/03/19/foto01.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0845100000002458), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 124 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
