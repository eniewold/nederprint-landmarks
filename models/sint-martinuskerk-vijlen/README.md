# Sint-Martinuskerk (Vijlen)

Neogotische driebeukige kerk op de Vijlenberg, met een vijfzijdig koor, monumentale westtoren met drie geledingen en hoge ingesnoerde spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0981100000017501`. De terugvalhoogte voor het maaiveld is NAP +194,752 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-martinuskerk-vijlen.mjs`.

## Bouwvorm en bronnen

De kerk staat op de Vijlenberg. Het AHN-profiel loopt van de dakvoet rond NAP +231 m op naar NAP +250,09 m in de hoogste gevulde spitscellen. De door een torenbezoekbron vermelde 58 m, bij een hoogte van circa NAP +195,62 m ter plaatse, sluit aan bij de gemeten dakvlakken en het gevelsilhouet. De geschatte modeltop komt dicht bij die bronhoogte, met speling voor de hoge ligging en het precieze meetpunt. De geschatte modeltop ligt op NAP +253,46 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 36716](https://monumentenregister.cultureelerfgoed.nl/monumenten/36716)
- [Visit Zuid-Limburg, ligging en hoogte](https://www.toerismevaals.nl/te-doen-in-zuid-limburg/attracties-bezienswaardigheden/detail/sint-martinuskerk/59350/)
- [Heerlen Nieuws, hoogte bij torenbezoek](https://heerlen.nieuws.nl/nieuws/vanaf-pasen-vanuit-de-kerktoren-van-vijlen-het-heuvelland-bewonderen)
- [Monumenten in Nederland, bouwvorm](https://www.ensie.nl/monumenten-in-limburg/de-rk-st-martinuskerk-in-vijlen)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0981100000017501), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
