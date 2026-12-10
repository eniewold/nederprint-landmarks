# Heilige Nicolaas (Heythuysen)

Driebeukige hallenkerk met een rij dwarskappen op beide zijbeuken, een vijfzijdig koor en een half ingebouwde westtoren met naaldspits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1640100000009754`. De terugvalhoogte voor het maaiveld is NAP +28,608 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-heilige-nicolaas-heythuysen.mjs`.

## Bouwvorm en bronnen

De luchtfoto en 3D BAG tonen op beide zijbeuken een reeks dwarskappen. Rondom de torenas eindigen de bruikbare AHN-cellen bij NAP +53,27 m en bedekt een meetgat de spits. Voor de modeltop is de verhouding tussen de breedte van de klokkenverdieping en de lengte van de spits in twee gevelbeelden gebruikt. Het betreft een schatting met meer onzekerheid dan bij een gemeten spitstop. De geschatte modeltop ligt op NAP +63,93 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 22127](https://monumentenregister.cultureelerfgoed.nl/monumenten/22127)
- [RCE, bouwgeschiedenis](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/22127)
- [Kerkgebouwen in Limburg, gevel en bouwvorm](https://www.kerkgebouwen-in-limburg.nl/kerken/heythuysen/nicolaas)
- [Sociaal Domein Limburg-Noord, westtoren](https://www.sociaaldomein-limburgnoord.nl/contactgegevens-gemeente/Gemeente%20Leudal)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000009754), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
