# Dorpskerk (Berkel en Rodenrijs)

Dorpskerk met een brede kap, lager veelhoekig koor, westtoren met naaldspits en een kleine dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1621100000003578`. De terugvalhoogte voor het maaiveld is NAP -1,561 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dorpskerk-berkel-en-rodenrijs.mjs`.

## Bouwvorm en bronnen

AHN5 en AHN6 vullen de gaten in het schipdak aan. De westtoren en de lagere dakruiter zijn afzonderlijk gemodelleerd. Het kerkgebouw en de toren staan in één actueel BAG-pand. De hoogste gebruikte AHN-cel ligt op NAP +30,138 m. De modeltop ligt op NAP +30,480 m, 32,04 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1621100000003578)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/9346)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/9347)
- [Aanvullende gevelbeelden](https://commons.wikimedia.org/wiki/File:Exterieur_achter_-_Berkel_-_20033863_-_RCE.jpg)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 268 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Torenportaal en hoge spits aan het westfront.
- ZO — Lager koor, zijvensters en dakruiter.
- NO — Veelhoekige koorsluiting en scheiding tussen beide dakhoogten.
- NW — Doorlopend schipdak en galmgaten.
