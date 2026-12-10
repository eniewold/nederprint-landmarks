# Catharinakerk (Roden)

Romano-gotische kerk aan de Brink met lage zijbeuken, een driezijdig koor en de hoge spits van de ingebouwde westtoren.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1699100000027840`. De terugvalhoogte voor het maaiveld is NAP +3,482 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-catharinakerk-roden.mjs`.

## Bouwvorm en bronnen

AHN6 bevestigt de omhullende van de torenspits die onvolledig is in het oudere DSM en LoD2.2. Het koor, de lagere zijbeuken en de rondbogige toreningang volgen de kerkfoto's en het kerkenpaspoort. De omliggende keermuur en het verhoogde kerkhof vallen buiten het model. De hoogste voor het model gebruikte AHN-cel ligt op NAP +33,199 m. De modeltop ligt op NAP +33,340 m, 29,86 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1699100000027840)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/32534)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Wikimedia Commons, buitenaanzicht](https://commons.wikimedia.org/wiki/File:Catharinakerk_Roden.jpg)
- [Gerrit Veldman, schuin gevelbeeld](https://fotografie.gerritveldman.nl/image/880/catharinakerk-roden)
- [Gemeente Noordenveld, kerkenpaspoort](https://beleidsradar-backend-application-api-bkg7ffawdhcgepcj.westeurope-01.azurewebsites.net/proxy-pdf/181a1daa-5d1c-40b5-804f-5c71bd9f8974#page=6)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk van de kerk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 251 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met rondbogige ingang en lage zijbeuk.
- ZO — Driezijdig koor en de doorlopende hoofdkap.
- NO — Koorsluiting en de lagere noordelijke zijbeuk.
- NW — Aansluiting van westtoren, middenschip en zijbeuk.
