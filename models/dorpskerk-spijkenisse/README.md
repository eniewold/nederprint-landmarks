# Dorpskerk (Spijkenisse)

Laatgotische kruiskerk met brede westbeuk, vijfzijdig koor en de verzakte, met zware steunberen versterkte toren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0612100000031297`. De terugvalhoogte voor het maaiveld is NAP -0,378 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dorpskerk-spijkenisse.mjs`.

## Bouwvorm en bronnen

De samengestelde torenschacht heeft een lichte verschuiving in de onderste geleding, afgeleid uit de voetafdruk, foto’s en het gecombineerde AHN4- en AHN5-profiel. De oude steunberen, gepaarde galmgaten en vrij stompe spits blijven op printschaal herkenbaar. De hoogste voor het model gebruikte AHN-cel ligt op NAP +26,004 m. De modeltop ligt op NAP +26,180 m, 26,56 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0612100000031297)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/34140)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [Open Monumentendag, buitenaanzicht](https://www.openmonumentendag.nl/monument/dorpskerk-spijkenisse/)
- [Tijdschrift Holland, restauratie en toren](https://tijdschriftholland.nl/wp-content/uploads/1972-04-05.pdf#page=69)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 223 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met gepaarde galmgaten en zware steunberen.
- ZO — Lage brede westbeuk, hoge dwarsgevel en koor.
- NO — Veelhoekig koor en lagere consistorie.
- NW — Verspringende torenschacht en de aansluiting op het schip.
