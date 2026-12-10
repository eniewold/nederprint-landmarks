# Oude Kerk (Voorburg)

Laatgotische Martinikerk met lange westspits, dwarskapellen en een veelhoekige koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1916100000099395`. De terugvalhoogte voor het maaiveld is NAP +1,917 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-oude-kerk-voorburg.mjs`.

## Bouwvorm en bronnen

De 3D BAG houdt bij de toren op rond NAP +27,7 m. AHN6 vult het gat van AHN5 bij de top aan en bevestigt de omhullende samen met AHN4. De overgang van de vierkante gemetselde schacht naar de smalle spits volgt gevelbeelden. De dwarskappen aan het schip zijn afzonderlijke dakvlakken. De hoogste voor het model gebruikte AHN-cel ligt op NAP +45,783 m. De modeltop ligt op NAP +45,830 m, 43,91 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000099395)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/37944)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Oude Kerk, geschiedenis en luchtfoto](https://oudekerkvoorburg.nl/historie-oude-kerk/)
- [Gemeente Leidschendam-Voorburg, kerkenpaspoort](https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=49)
- [Het Krantje, buitenaanzicht](https://www.hetkrantje-online.nl/nieuws/actueel/151292/klokken-martinuskerk-luiden-s-avonds-en-s-nachts-niet-meer)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 368 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Oplopende torenspits, portaal en dwarskapellen.
- ZO — Veelhoekig koor en de hoge dwarsgevel.
- NO — Koorsluiting en de herhaling van de dwarskappen aan het schip.
- NW — Aansluiting van de westtoren op het schip en de daken van de kapellen.
