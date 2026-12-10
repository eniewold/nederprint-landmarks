# Kapel van Saint-Louis (Oudenbosch)

Kapel van Saint-Louis in Oudenbosch met Romeins geïnspireerde voorgevel, zijgalerijen, grote koepel boven de kruising en halfronde koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1655100000488926`. De terugvalhoogte voor het maaiveld is NAP +1,816 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-kapel-van-saint-louis-oudenbosch.mjs`.

## Bouwvorm en bronnen

De koepel met lantaarn, het centrale fronton en de gevelkolommen zijn gebaseerd op foto’s van het gerestaureerde gebouw. De halfronde achterbouw en de lage galerijen naast de voorgevel volgen de BAG-contour en de dakvlakken uit 3D BAG. De ondergevels aan de vleugels zijn als vereenvoudigde gesloten volumes uitgevoerd. De galerijbogen en de openingen in de lantaarn zijn als ondiep reliëf gemodelleerd. De hoogste bruikbare AHN-cel bij de koepelbekroning ligt op NAP +46,57 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +47,38 m, 45,56 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 31937](https://monumentenregister.cultureelerfgoed.nl/monumenten/31937)
- [De Bonth Van Hulten, restauratie en voorgevel](https://www.debonthvanhulten.nl/nl/projecten/kapel-saint-louis)
- [Cultuur Oudenbosch, vooraanzicht](https://www.cultuuroudenbosch.nl/kapel-saint-louis)
- [Omroep Brabant, koepel en kruis](https://www.omroepbrabant.nl/nieuws/3282956/zo-wordt-het-kruis-op-de-koepel-van-de-kapel-van-saint-louis-gezet)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1655100000488926), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 382 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
