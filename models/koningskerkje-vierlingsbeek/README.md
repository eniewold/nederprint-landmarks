# Koningskerkje (Vierlingsbeek)

Waterstaatskerkje in Vierlingsbeek met gezwenkte straatgevel, zeskantige dakruiter en blinde driezijdige sluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0756100000003597`. De terugvalhoogte voor het maaiveld is NAP +14,546 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-koningskerkje-vierlingsbeek.mjs`.

## Bouwvorm en bronnen

Het opgaande front met de zeskantige dakruiter volgt de foto’s van het Koningskerkje. De drie traveeën hebben spitsboogvensters. De driezijdige sluiting volgt de 3D BAG en is blind uitgevoerd, zoals beschreven in het monumentenregister. De lantaarn is gemodelleerd met verdiept reliëf op schaal 1:1000. De hoogste bruikbare AHN-cel ligt op NAP +31,34 m. De modeltop ligt op NAP +31,88 m, 17,33 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 518582](https://monumentenregister.cultureelerfgoed.nl/monumenten/518582)
- [Wikimedia Commons, historische en recente aanzichten](https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk_(Vierlingsbeek))
- [Monumenten.nl, kerk en blinde koorsluiting](https://www.monumenten.nl/monument/518582)
- [VisitBrabant, straatgevel](https://www.visitbrabant.com/en/locations/95173695/koningskerkje-in-vierlingsbeek)
- [Online Begraafplaatsen, lisenen en kerkhofzijde](https://www.online-begraafplaatsen.nl/begraafplaats/3073/Kerkhof-Koningskerkje-Vierlingsbeek)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0756100000003597), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 146 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
