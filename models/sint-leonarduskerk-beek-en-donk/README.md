# Sint-Leonarduskerk (Beek en Donk)

Vijfbeukige neogotische Leonarduskerk met noordtoren met flankerspitsjes, dwarsbeuk en driezijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten kerkvolume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1659100000010415`. De terugvalhoogte voor het maaiveld is NAP +14,227 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-sint-leonarduskerk-beek-en-donk.mjs`.

## Bouwvorm en bronnen

De noordtoren met flankerspitsjes en de later toegevoegde buitenste zijbeuken volgen de monumentbeschrijving en luchtfoto. Het AHN-profiel toont enkele centrale spitscellen tot NAP +70,77 m. De modeltop is net boven die meting geschat. De lagere daken en aangebouwde nevenruimten zijn afzonderlijk opgebouwd. De geschatte modeltop ligt op NAP +71,45 m. De spitstop is afgevlakt op 0,9 mm op 1:1000. Fijne tracering en de windvaan of het kruis zijn weggelaten.

- [Rijksmonumentenregister 520151](https://monumentenregister.cultureelerfgoed.nl/monumenten/520151)
- [RCE, bouwhistorie en gevelbeeld](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/520151)
- [Parochie, bouw van de Leonarduskerk](https://eustachiusparochie.nl/kerken/beek-en-donk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1659100000010415), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten kerkdeel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten van het gebouw zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
