# Antonius Abtkerk (Reek)

Antonius Abtkerk in Reek met asymmetrische hoektoren, breed schip, veelhoekig koor en de door een lage vleugel verbonden pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1685100000136359`. De terugvalhoogte voor het maaiveld is NAP +9,657 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-antonius-abtkerk-reek.mjs`.

## Bouwvorm en bronnen

De hoofdvorm volgt 3D BAG en de monumentbeschrijving van de driebeukige kerk met asymmetrische hoektoren, lessenaarskappen, zijkapellen en veelhoekige apsis. De galmgaten en toegang zijn als reliëf uitgevoerd. De achterzijde van de pastorie en het lage verbindingsvolume volgen de BAG-contour, gemeten dakvlakken en de luchtfoto. Het model omvat kerk en pastorie in het aaneengesloten BAG-pand. De hoogste bruikbare AHN-cel bij de torenspits ligt op NAP +42,93 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +43,72 m, 34,06 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 519141](https://monumentenregister.cultureelerfgoed.nl/monumenten/519141)
- [Explore Maashorst, koor en toren](https://www.exploremaashorst.nl/locaties-overzicht/57375013/antonius-abtkerk-reek)
- [BHIC, kerk en pastorie](https://wierookwijwaterenworstenbrood.nl/ontdekken/verhalen/de-st-antonius-abt-kerk-in-reek)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1685100000136359), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 286 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
