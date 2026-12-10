# Protestantse Kerk (Blitterswijck)

Rechthoekige protestantse zaalkerk onder een zadeldak, met een klein dakruitertje, spitsboogvensters en een klassieke ingangsomlijsting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0984100001095011`. De terugvalhoogte voor het maaiveld is NAP +14,415 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-protestantse-kerk-blitterswijck.mjs`.

## Bouwvorm en bronnen

De nok volgt de 3D BAG op NAP +22,04 m. Op de nok ligt rond het midden van het schip een compact cluster tot NAP +23,52 m op de plek van de dakruiter in het gevelbeeld. De verspreide hogere punten bij het noordelijke uiteinde liggen onder boomkruinen. De top van de kleine dakruiter is uit het bruikbare cluster en het silhouet geschat. De geschatte modeltop ligt op NAP +24,48 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 28434](https://monumentenregister.cultureelerfgoed.nl/monumenten/28434)
- [PG Maas en Peel, bouwgeschiedenis](https://www.pgmaasenpeel.nl/kb_introductie/)
- [Wikimedia Commons, RCE-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Blitterswijk)
- [Venray Bloeit, zijgevel](https://www.venraybloeit.nl/ontdek-venray/dorpen-in-gemeente-venray/blitterswijck)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001095011), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
