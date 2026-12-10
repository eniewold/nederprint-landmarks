# Sint-Lambertuskerk (’s-Gravenzande (Heenweg))

Neogotisch kerkje aan de Maasdijk met een achtzijdige dakruiter, roosvenster en lage consistorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1783100000005681`. De terugvalhoogte voor het maaiveld is NAP +0,564 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-lambertuskerk-s-gravenzande.mjs`.

## Bouwvorm en bronnen

De AHN6-punten op de dakruiter reiken tot 14,81 m NAP. De smallere top volgt uit het vooraanzicht. Hoge punten langs de zijgevel liggen in boomkronen. Het front, de vier venstertraveeën en de consistorie volgen de monumentbeschrijving. De hoogste gebruikte AHN-cel ligt op NAP +14,810 m. De modeltop ligt op NAP +16,300 m, 15,74 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000005681)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/527866)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Gevelbeelden en aanvullende bouwbeschrijving](https://commons.wikimedia.org/wiki/File%3ALambertus_Kerk%2C_%27s-Gravenzande_%282%29.JPG)
- [Aanvullende gevelbeelden](https://www.openmonumentendag.nl/monument/sint-lambertuskerk-10/)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 132 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Ingang, roosvenster en dakruiter boven de voordeur.
- ZO — Vier zijvensters en lagere consistorie.
- NO — Schilddak en achtergevel van de consistorie.
- NW — Doorgaand schip met lagere uitbouw tegen de achterwand.
