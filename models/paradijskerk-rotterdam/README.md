# Paradijskerk (Rotterdam)

Neobarokke kerk aan de Nieuwe Binnenweg met twee torens met lantaarns en helmdaken rond een centrale portiek.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0599100000655422`. De terugvalhoogte voor het maaiveld is NAP -1,205 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-paradijskerk-rotterdam.mjs`.

## Bouwvorm en bronnen

De beide torens zijn apart afgeleid uit de AHN4-, AHN5- en AHN6-profielen. De foto van de parochie geeft de geleding van de portiek, het grote middenvenster en de helmdaken. De lagere zijgebouwen en het basilicale schip volgen de luchtfoto en LoD2.2. Zuilen en lantaarnopeningen zijn afgestemd op de afdrukschaal. De hoogste voor het model gebruikte AHN-cel ligt op NAP +40,159 m. De modeltop ligt op NAP +40,310 m, 41,52 m boven het BAG-maaiveld. De tweede toren is gemodelleerd op NAP +40,250 m, bij een gemeten top van NAP +40,086 m.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000655422)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/32801)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Oud-Katholieke Kerk, kerkgebouw](https://oudkatholiek.nl/kerkplek/rotterdam/)
- [Oud-Katholieke Parochie Rotterdam, gevelbeeld](https://paradijskerk.oudkatholiek.nl/2023/06/05/welkom-in-de-paradijskerk/)
- [Architectuurgids, kerkgebouw](https://www.architectuurgids.nl/project/list_projects_of_city/cit_id/242/prj_id/1465)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 348 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Portiek en beide torens met afzonderlijke helmdaken.
- ZO — Zuidzijde van het basilicale schip en de lagere aanbouw.
- NO — Lagere zijgebouwen en het hoog opgaande schip.
- NW — Noordelijke toren, portiek en de kap van het schip.
