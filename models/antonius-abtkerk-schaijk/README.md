# Antonius Abtkerk (Schaijk)

Antonius Abtkerk in Schaijk met westtoren, een driebeukig schip, vier uitbouwkapellen, veelhoekig koor en lage aanbouwen naast de koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1685100000132075`. De terugvalhoogte voor het maaiveld is NAP +10,955 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-antonius-abtkerk-schaijk.mjs`.

## Bouwvorm en bronnen

De 3D BAG en de luchtfoto geven het hoge schip, de uitspringende kapellen, het veelhoekige koor en de kapvormen en aansluitingen van de lagere aanbouwen. De grote westtoren met steile spits volgt de AHN-hoogten en het aanzicht van de parochie. De lage gevels naast het koor zijn als gesloten bouwvolumes uitgewerkt. De hoogste bruikbare AHN-cel bij de torenspits ligt op NAP +56,12 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +57,02 m, 46,06 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 526211](https://monumentenregister.cultureelerfgoed.nl/monumenten/526211)
- [Parochie H. Johannes de Doper, aanzicht van de kerk](https://heiligejohannesdedoper.nl/locaties/locatie-schaijk/)
- [BHIC, geschiedenis van de westtoren](https://www.bhic.nl/ontdekken/verhalen/toren-in-een-toren)
- [Monumenten in Nederland, Antonius Abtkerk](https://www.ensie.nl/monumenten-in-noord-brabant/de-rk-kerk-st-antonius-abt-in-schaijk)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1685100000132075), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 386 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
