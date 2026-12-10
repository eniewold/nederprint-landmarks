# Fredericus en Odulfuskerk (Leiden)

Oud-katholieke zaalkerk uit 1925 met een dakruiter met helmdak, aangebouwd noordportaal en vijf rondboogvensters aan de westzijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0546100000061104`. De terugvalhoogte voor het maaiveld is NAP +0,722 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-fredericus-en-odulfuskerk-leiden.mjs`.

## Bouwvorm en bronnen

De dakruiter ontbreekt in het LoD2.2-dakvlak. De nokpositie en top zijn afgeleid uit AHN6 en de parochiefoto. De westgevel heeft vijf rondbogen. De oostgevel is volgens de monumentbeschrijving blind. Villa De Hoekstee heeft een eigen BAG-pand en blijft zelfstandig zichtbaar. De hoogste voor het model gebruikte AHN-cel ligt op NAP +16,263 m. De modeltop ligt op NAP +16,260 m, 15,54 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000061104)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/515053)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Monumenten.nl, dakruiter en gevelopeningen](https://www.monumenten.nl/monument/515053)
- [Oud-Katholieke Kerk, foto van kerk en portaal](https://oudkatholiek.nl/nieuws/2026/02/parochie-in-the-picture-leiden/)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 131 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westelijke rondboogvensters en lagere uitbouw aan de achterzijde.
- ZO — Blinde oostgevel, dakkapel en het lage tussenlid.
- NO — Noordportaal, drie topgevelvensters en dakruiter.
- NW — Westelijke vensterreeks en zijingang van het portaal.
