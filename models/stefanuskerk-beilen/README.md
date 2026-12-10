# Stefanuskerk (Beilen)

Gotische eenbeukige kerk met een smaller veelhoekig koor, een westtoren met hoge boognissen en een steile spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1731100000007846`. De terugvalhoogte voor het maaiveld is NAP +13,463 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-stefanuskerk-beilen.mjs`.

## Bouwvorm en bronnen

AHN6 levert de afmetingen van de spits die in LoD2.2 ontbreekt. De westtoren, de twee horizontale banden en de vensterindeling volgen de gevelbeelden. Aan de zuidkant is de aanbouw met zijn lagere kap opgenomen. De torenspits volgt de vorm na de restauratie en de metingen in AHN6. De hoogste voor het model gebruikte AHN-cel ligt op NAP +56,911 m. De modeltop ligt op NAP +57,020 m, 43,56 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1731100000007846)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/8890)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Protestantse Gemeente Beilen, buitenaanzicht](https://www.pgbeilen.nl/locaties/kerkgebouwen/stefanuskerk/)
- [Bouwhistorische verkenning Stefanuskerk](https://www.stefanuskerkbeilen.nl/wp-content/uploads/2019/07/190705-bouwhistorische-verkenning-Stefanuskerk-web.pdf)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 365 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met hoge boognissen en rechte schipkap.
- ZO — Lagere zuidelijke aanbouw en het veelhoekige koor.
- NO — Koorsluiting, steunberen en dakovergang.
- NW — Noordelijke rij vensters, horizontale banden in de toren en de steile spits.
