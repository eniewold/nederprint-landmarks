# Protestantse Kerk (Horssen)

Protestants zaalkerkje met vijfhoekige dakaansluiting, laag portaal en kleine dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0225100000001766`. De terugvalhoogte voor het maaiveld is NAP 7,231 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-protestantse-kerk-horssen.mjs`.

## Bouwvorm en bronnen

De achteraanbouw is lager en heeft een vlak dak. Het zadeldak van de zaal sluit er met schildvlakken op aan. Het houten klokkentorentje boven de voorgevel is zeskantig. De bruikbare DSM-meting bij de dakruiter is NAP +21,42 m. Voor de spits is NAP +22,85 m als geschatte modeltop gekozen op basis van de fotoreeks van de gemeente. De open lantaarn is op printschaal als gesloten volume uitgewerkt.

- [Protestantse Gemeente, exterieurfoto’s](https://www.pkn-bergharen-horssen.nl/media)
- [RCE, gemeentelijke kerk en torentje](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/22633)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000001766), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is reproduceerbaar. De voetafdruk in RD heeft 99,97% overlap met BAG, gemeten als doorsnede gedeeld door vereniging. De kaartcontrole bevestigt plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
