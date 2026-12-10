# H.H. Engelbewaarderskerk (Hazerswoude-Dorp)

Eenbeukige neoromaanse kerk met een half-ingebouwde toren, ingesnoerde spits, driezijdig koor en aangrenzende pastorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De X-as wijst naar het oosten in RD.
- De catalogus vervangt BAG-pand `1672100000000252`. De terugvalhoogte voor het maaiveld is NAP -1,802 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-hh-engelbewaarderskerk-hazerswoude-dorp.mjs`.

## Bouwvorm en bronnen

Het DSM legt de torenromp en de kerknok vast. De tijdens de restauratie gepubliceerde hoogte van 45 m onderbouwt de spits. Het model eindigt op 44,65 m boven maaiveld met de haan weggelaten. De vorm van de spits is gereconstrueerd uit gevelbeelden. De pastorie, het verbindingslid en de lage aanbouwen zijn in hetzelfde BAG-pand meegenomen. Fijne dakdetails, leireliëf, kruis en motieven van het metselwerk zijn vereenvoudigd of weggelaten.

- [Stramien, restauratieproject](https://stramien.nl/projecten/groot-onderhoud-engelbewaarderskerk-hazerswoude-dorp/)
- [AD, terugplaatsing van de windhaan](https://www.ad.nl/alphen/lekgeschoten-haan-keert-terug-op-torenspits-hazerswoudse-kerk~a446d185/)
- [Gemeente Alphen aan den Rijn, monumentbeschrijving](https://alphenaandenrijn.bestuurlijkeinformatie.nl/Document/View/dd4894bf-4b52-4cbf-b0ef-3d5c009767a5)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000252), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitgeschreven bestanden zijn reproduceerbaar. De voetafdruk in RD heeft 99,92% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
