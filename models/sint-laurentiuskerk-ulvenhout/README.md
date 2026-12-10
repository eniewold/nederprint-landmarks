# Sint-Laurentiuskerk (Ulvenhout)

Sint-Laurentiuskerk in Ulvenhout met hoge oosttoren, transept, vijfzijdig koor, verbindingsvleugel en pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0758100000077747`. De terugvalhoogte voor het maaiveld is NAP +4,514 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-laurentiuskerk-ulvenhout.mjs`.

## Bouwvorm en bronnen

De oosttoren, de vier kleine hoektorentjes, de vieringruiter en de kapverdeling volgen de monumentbeschrijving, foto's en hoogtemetingen. De vijfzijdige koorsluiting, de pastorie en de verbindingsvleugel volgen de BAG-contour, gemeten dakvlakken en luchtfoto. De laagste verbinding is als plat bouwvolume opgenomen binnen hetzelfde BAG-pand. De tuinzijde is vereenvoudigd waar de gevel op foto’s afgedekt is. De hoogste bruikbare AHN-cel ligt op NAP +68,44 m. De modeltop is afgeleid uit de meting en de aanzichten. De modeltop ligt op NAP +69,28 m, 64,77 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 519115](https://monumentenregister.cultureelerfgoed.nl/complexen/519115)
- [Rijksmonumentenregister 519116, kerkgebouw](https://monumentenregister.cultureelerfgoed.nl/monumenten/519116)
- [Kunst in Breda, kerk en pastorie](https://kunstinbreda.nl/religieus/kerken/ulvenhout/)
- [Kerkhof Ulvenhout, koorzijde](https://www.ww2cemeteries.com/nieuw-ginneken-ulvenhout-war-cemetery.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000077747), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 542 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
