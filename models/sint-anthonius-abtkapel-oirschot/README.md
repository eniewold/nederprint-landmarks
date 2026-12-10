# Sint-Anthonius Abtkapel (Straten, Oirschot)

Sint-Anthonius Abtkapel in Straten bij Oirschot met driezijdige koorsluiting, een doorlopend zadeldak en een kleine klokkengevel boven de ingang.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0823100000009659`. De terugvalhoogte voor het maaiveld is NAP +14,377 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-anthonius-abtkapel-oirschot.mjs`.

## Bouwvorm en bronnen

De kapel in Straten heeft een BAG-oppervlakte van circa 46 m². De 3D BAG geeft een nokhoogte van NAP +20,48 m voor het zaalvolume met driezijdige sluiting. De positie en de verhouding van de klokkengevel boven de entree komen uit de vooraanzichten. De klokopening en de beeldnis zijn als ondiep reliëf uitgevoerd, zodat de geveldelen aaneengesloten blijven. Het hoogste bruikbare AHN-signaal bij de klokkengevel ligt rond NAP +20,88 m. De modeltop ligt op NAP +22,03 m, 7,65 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31354](https://monumentenregister.cultureelerfgoed.nl/monumenten/31354)
- [VisitBrabant, vooraanzicht van de kapel](https://www.visitbrabant.com/en/locations/2943310604/straten-and-de-sint-antoniuskapel)
- [Museum De Vier Quartieren, erfgoedplatform](https://www.museumdevierquartieren.nl/erfgoedplatform)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0823100000009659), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 65 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
