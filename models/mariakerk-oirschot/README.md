# Mariakerk (Boterkerkje, Oirschot)

Mariakerk (Boterkerkje) in Oirschot met lang romaans schip, bakstenen koorsluiting, steunberen en houten kloktorentje boven de westgevel.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0823100000002360`. De terugvalhoogte voor het maaiveld is NAP +16,840 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-mariakerk-oirschot.mjs`.

## Bouwvorm en bronnen

De 3D BAG en luchtfoto geven het doorlopende zadeldak, de ingekorte koortravee en vier steunberen. Het westelijke houten kloktorentje is gereconstrueerd uit foto’s. Boomkruinen verstoren de AHN-metingen rond het dak. De hoogte van het kloktorentje is daarom een schatting op basis van het zijaanzicht. Het grote venster in de oostelijke sluitgevel en de openingen in het kloktorentje zijn als ondiep reliëf uitgevoerd. De ruwe AHN-piek boven het pand is door boomkruinen niet bruikbaar. De modeltop ligt op NAP +34,38 m, 17,54 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31337](https://monumentenregister.cultureelerfgoed.nl/monumenten/31337)
- [Brabantse Orgelfederatie, voor- en zijaanzicht](https://www.brabantorgel.nl/oirschot-boterkerkje/)
- [Achteraanzicht van het Boterkerkje](https://www.tripadvisor.com/Attraction_Review-g652286-d5567101-Reviews-Mariakerk-Oirschot_North_Brabant_Province.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0823100000002360), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 148 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
