# Hervormde Kerk van Nieuwpoort (Nieuwpoort)

Driebeukige kerk aan de Binnenhaven met doorlopende hoge kap, vijfzijdig koor, steunberen en achtzijdige koepellantaarn.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0694100000002283`. De terugvalhoogte voor het maaiveld is NAP +0,755 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-van-nieuwpoort.mjs`.

## Bouwvorm en bronnen

AHN6 levert aanvullende cellen op de kap en boven de onvolledige oude torenmeting. Het westfront en de achtzijdige dakruiter volgen het fotoarchief van de parochie. De open lantaarn is aan vier zijden als rondboognis weergegeven voor een gesloten, steunvrij model. De hoogste voor het model gebruikte AHN-cel ligt op NAP +26,568 m. De modeltop ligt op NAP +26,390 m, 25,64 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000002283)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/30569)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Kerk van Nieuwpoort, fotoarchief](https://www.kerkvannieuwpoort.nl/fotos/de-kerk-door-de-jaren-heen/)
- [Monumenten in Nederland, westgevel en dakruiter](https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0114.php)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 215 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westgevel met portaal, hoge rondboogvensters en koepellantaarn.
- ZO — Vijfzijdige afsluiting, steunberen en kapvlakken.
- NO — Doorlopende kap over de omgang rond het koor.
- NW — Noordelijke venstertraveeën en de gereconstrueerde dakruiter.
