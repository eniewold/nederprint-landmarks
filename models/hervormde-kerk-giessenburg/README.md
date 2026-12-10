# Hervormde Kerk (Giessenburg)

Eenbeukige kerk aan de Kerkweg met vijfzijdig koor, lage zijaanbouw, toegangsportaal en westtoren met ingesnoerde spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt de BAG-panden `0689100000005119`, `0689100000005023`, `0689100000005120`. De terugvalhoogte voor het maaiveld is NAP +0,096 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-giessenburg.mjs`.

## Bouwvorm en bronnen

De kerk, westtoren en het aangebouwde noordportaal staan als drie BAG-panden geregistreerd. De torenspits volgt AHN4 en AHN5 waar de 3D BAG-toren geen dakhoogte levert. De noordelijke deur en het lage portaal zijn ook zichtbaar op de gevelbeelden. De hoogste voor het model gebruikte AHN-cel ligt op NAP +27,160 m. De modeltop ligt op NAP +27,500 m, 27,40 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005119)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16108)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/16109)
- [Wikimedia Commons, gevelbeeld](https://commons.wikimedia.org/wiki/File:RM16108_-_Kerk_Giessenburg.jpg)
- [Streekgeschiedenis Alblasserwaard, kerk en noordportaal](https://geschiedenisalblasserwaard.wordpress.com/2022/03/19/oppassen-aan-de-kerkdeur/)
- [3D BAG-toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005023)
- [3D BAG-noordportaal](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000005120)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de gecombineerde BAG-broncontouren. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 230 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren, lange schipkap en lage zijaanbouw.
- ZO — Vijfzijdig koor, steunberen en dak van de aangebouwde ruimte.
- NO — Koorsluiting en aangebouwd noordportaal.
- NW — Noordelijke zijgevel, hoofdentree en torenspits.
