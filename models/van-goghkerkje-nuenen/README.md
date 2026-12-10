# Van Goghkerkje (Nuenen)

Van Goghkerkje in Nuenen met een lage zaalkerk, twee driezijdige sluitingen, een kleine dakruiter en de consistorie uit 1928.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0820100000003606`. De terugvalhoogte voor het maaiveld is NAP +16,391 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-van-goghkerkje-nuenen.mjs`.

## Bouwvorm en bronnen

De stichting van het Van Goghkerkje beschrijft de twee driezijdige uiteinden, twee gotische vensters per langsgevel en de later aangebouwde consistorie. De achterste bouwmassa, aansluiting en lagere kap zijn afgeleid uit de BAG en de dakvlakken in LoD2.2. Op de AHN-cellen rond het kerkje zijn boomtreffers zichtbaar. De centrale treffer bij de dakruiter op NAP +29,77 m en de fotoverhouding bepalen de geschatte modeltop. Het open torentje heeft verzonken galmgaten voor schaal 1:1000. De gebruikte AHN5-meting op de toren of dakruiter ligt op NAP +29,77 m. De modeltop ligt op NAP +31,30 m, 14,91 m boven de terugvalhoogte van het maaiveld. Fijne spitsbekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 30821](https://monumentenregister.cultureelerfgoed.nl/monumenten/30821)
- [Stichting Van Goghkerkje, architectuur en consistorie](https://www.vangoghkerkje.nl/over-ons/historie/architectuur/)
- [VisitBrabant, voor- en zijaanzicht](https://www.visitbrabant.com/en/locations/2618265820/van-gogh-church-nuenen)
- [Gemeente Nuenen, structuurvisie en bestaande situatie](https://www.nuenen.nl/_flysystem/media/structuurvisie-wereld-van-van-gogh-definitief-maart-2020-webversie.pdf#page=51)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0820100000003606), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
