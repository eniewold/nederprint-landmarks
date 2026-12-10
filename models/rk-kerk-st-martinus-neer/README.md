# R.K. Kerk St. Martinus (Neer)

Driebeukige kruisbasiliek met toren naast de voorgevel, rond traptorentje, vieringruiter en driezijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1640100000029827`. De terugvalhoogte voor het maaiveld is NAP +23,955 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-rk-kerk-st-martinus-neer.mjs`.

## Bouwvorm en bronnen

Het model volgt de sobere toren die in 1954 is herbouwd. De door de heemkundevereniging vermelde 55 m beschrijft de in 1944 verwoeste voorganger. Voor de huidige spits toont het AHN een plaatselijk cluster tot NAP +69,19 m, net naast ontbrekende cellen. Het transept met zijbeuken, de torentjes en de latere aangrenzende bouwdelen volgen 3D BAG en foto’s. De geschatte modeltop ligt op NAP +70,12 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 522200](https://monumentenregister.cultureelerfgoed.nl/monumenten/522200)
- [Open Monumentendag, torengeschiedenis](https://www.openmonumentendag.nl/monument/sint-martinuskerk-neer/)
- [Oos Naer, hoogte van de voorganger](https://www.oosnaer.nl/media/heemkundeblad/oos-naer-21)
- [Monumenten.nl, gevelopbouw](https://www.monumenten.nl/monument/522200)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000029827), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
