# Rooms-Katholieke kerkhofkapel (Harlingen)

Neogotische begraafplaatskapel bij de Paul Krugerstraat, met spitsboogvensters, hoekpinakels en een gedraaide dakruiter.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0072100000291844`. De terugvalhoogte voor het maaiveld is NAP +0,229 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-rk-kapel-harlingen.mjs`.

## Bouwvorm en bronnen

De gemeentelijke kerkenvisie toont de voorgevel en de dakruiter die 45 graden ten opzichte van de kap is gedraaid. De basis en ramen van de dakruiter volgen het gecombineerde DSM-profiel en de foto. De hoogste behouden AHN4-cel begrenst de geschatte top. Het natuurstenen venster en de pinakels zijn teruggebracht tot steunvrije reliëfvormen. De hoogste voor het model gebruikte AHN-meting ligt op NAP +18,318 m. De modeltop ligt op NAP +18,400 m, 18,17 m boven het BAG-maaiveld.

Fijne glasroeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0072100000291844)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Gemeente Harlingen, kerkenvisie en foto van de kapel](https://cuatro.sim-cdn.nl/harlingen/uploads/kerkenvisie_gemeente_harlingen_3_0.pdf?cb=xBTf9UAD#page=68)
- [Gemeente Harlingen, monumentenkaart](https://www.harlingen.nl/monumentenkaart)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met 3D BAG LoD2.2.

PrusaSlicer 2.9.7 met Arachne genereert 153 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicer meldt geen waarschuwingen en genereert geen steunmateriaal. Een fysieke proefprint staat nog open.

- ZW — Voorgevel met pinakels.
- ZO — Koor en steunberen.
- NO — Dakruiter boven het schip.
- NW — Voorgevel en gedraaide dakruiter.
