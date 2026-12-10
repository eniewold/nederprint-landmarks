# Kerkje van Persingen (Persingen)

Laatgotische zaalkerk met twee traveeën, hoger vijfzijdig koor, zuidportaal en afzonderlijk uitgelijnde westtoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0282100000001189`. De terugvalhoogte voor het maaiveld is NAP 13,428 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-kerkje-van-persingen.mjs`.

## Bouwvorm en bronnen

Het schip, het hogere vijfzijdige koor en het zuidportaal volgen de gemeten dakvlakken. De rechthoekige toren heeft zijn eigen stand ten opzichte van het schip. De sterkste DSM-meting op de as bedraagt NAP +38,51 m. De spits is afgerond op een geschatte top van NAP +38,72 m en de windvaan is weggelaten.

- [Rijksmonumentenregister, kerk 35825](https://monumentenregister.cultureelerfgoed.nl/monumenten/35825)
- [Rijksmonumentenregister, toren 35826](https://monumentenregister.cultureelerfgoed.nl/monumenten/35826)
- [Stichting Het Kerkje van Persingen, bouwhistorie](https://kerkjepersingen.nl/het-kerkje/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0282100000001189), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is reproduceerbaar. De voetafdruk in RD heeft 99,94% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
