# Katholiek Apostolische Gemeente ('s-Gravenhage)

Zaalkerk aan de Eerste De Riemerstraat met klokkenlantaarn, vijfzijdig koor, kosterij en lage uitbouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0518100000240236`. De terugvalhoogte voor het maaiveld is NAP +0,616 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-katholiek-apostolische-gemeente-s-gravenhage.mjs`.

## Bouwvorm en bronnen

De voorgevel en de lantaarn volgen de restauratiefoto’s. Voor de afgeschermde zij- en achtergevels zijn de monumentbeschrijving, het orthobeeld en LoD2.2 gebruikt. De onzichtbare raamindeling van de lager aangebouwde delen is schematisch weergegeven. De hoogste gebruikte AHN-cel ligt op NAP +21,684 m. De modeltop ligt op NAP +21,770 m, 21,15 m boven het BAG-maaiveld.

Fijne roeden, geveldecoratie en het hekwerk zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000240236)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/452781)
- [Burgy, dak- en gevelrestauratie](https://www.burgy.nl/nieuws/kerk-apostolische-gemeente-straalt-weer)
- [Monumentenzorg Den Haag, kerk en kosterij](https://monumentenzorgdenhaag.nl/monumenten/eerste-de-riemerstraat-1)
- [Haags Orgel Kontakt, gevelbeelden](https://www.haagsorgelkontakt.nl/katholiek-apostolische-kerk/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 178 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — voorportaal met rondboogvensters en klokkenlantaarn.
- ZO — zijvensters en de overgang naar de koorkap.
- NO — vijfzijdige koorsluiting en de lagere achteruitbouwen.
- NW — kap en vensters van de kosterij, met de lantaarn daarachter.
