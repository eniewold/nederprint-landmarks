# Heilige Johannes de Doperkerk (Gouda)

Oud-katholieke schuilkerk aan de Hoge Gouwe met een woonhuisachtige straatwand, rondboogvenster boven de kerkdeur en zaal achter de voorhuizen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0513100011120479`. De terugvalhoogte voor het maaiveld is NAP -0,210 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-johannes-de-doperkerk-gouda.mjs`.

## Bouwvorm en bronnen

De geschakelde kappen en lage volumes volgen de actuele luchtfoto, LoD2.2 en AHN. Het herkenbare venster en de geleding van de straatwand volgen de parochiefoto. De zijwanden en deels ingesloten achterbouw zijn vereenvoudigd. Het model omvat de volumes binnen het ene BAG-pand. De hoogste voor het model gebruikte AHN-cel ligt op NAP +14,441 m. De modeltop ligt op NAP +14,410 m, 14,62 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0513100011120479)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16761)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Oud-Katholieke Kerk, foto van de voorgevel](https://oudkatholiek.nl/kerkplek/gouda/)
- [Parochie Gouda, kerkzaal en straatbebouwing](https://gouda.oudkatholiek.nl/wie-zijn-wij/historie-gouda/groene-hart-archieven/)
- [Gouda Tijdmachine, registerbeschrijving](https://www.goudatijdmachine.nl/omeka/s/data/item/101762)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 124 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Achterbouw en afzonderlijke kappen van de kerkzaal.
- ZO — Dakovergangen en lagere volumes langs de zaal.
- NO — Straatwand met het rondboogvenster boven de kerkdeur.
- NW — Kap van de zaal en aansluiting op de straatbebouwing.
