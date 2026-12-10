# Dorpskerk (Ouddorp)

Laatgotische dorpskerk met breed dwarsschip, veelhoekig koor en een westtoren met een achtkantige bovenbouw en spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-panden `0511100001944558` en `0511100001948125`. De terugvalhoogte voor het maaiveld is NAP +3,503 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dorpskerk-ouddorp.mjs`.

## Bouwvorm en bronnen

De kerk en de westtoren vallen onder twee BAG-panden. De originele LoD2.2 mist de achtkantige torenbekroning. AHN4 en AHN5, de luchtfoto en de gevelbeelden bepalen de toren, kruising, kapellen en kappen. Het koor en de hoge dwarsgevels zijn afzonderlijk gevormd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +32,958 m. De modeltop ligt op NAP +33,110 m, 29,61 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001944558)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16267)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, westtoren](https://monumentenregister.cultureelerfgoed.nl/monumenten/16268)
- [Eilanden-Nieuws, gevelbeeld](https://www.eilandennieuws.nl/algemeen/algemeen/24051/zomeravondzang-en-matineeconcerten-in-dorpskerk-ouddorp)
- [Wikimedia Commons, RCE-gevelbeeld](https://commons.wikimedia.org/wiki/File:Kerk_en_toren_zuidgevel_tussenbouw_-_Ouddorp_-_20178352_-_RCE.jpg)
- [3D BAG-gegevens van de westtoren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0511100001948125)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 99,78% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 249 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met achtkantige bovenbouw en de smalle verbinding naar het schip.
- ZO — Brede zuidelijke dwarsarm, kapellen en veelhoekige koorsluiting.
- NO — Koorsluiting en de noordelijke dwarsarm.
- NW — Westtoren, noordelijke dwarsarm en het hogere kruisingsdak.
