# Sint-Martinuskerk (Voorburg)

Neogotische kruisbasiliek aan het Oosteinde, met een hoge fronttoren, een roosvenster en een veelhoekig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1916100000100637`. De terugvalhoogte voor het maaiveld is NAP +0,675 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-martinuskerk-voorburg.mjs`.

## Bouwvorm en bronnen

AHN5 bepaalt de omtrek van de toren onder de spits. Voor het bovenste deel zijn AHN4, AHN5 en AHN6 vergeleken. De brede rechthoek in het AHN6-profiel kan door steigerwerk zijn veroorzaakt en is bij het modelleren buiten beschouwing gelaten. Het roosvenster, de topgevels en de flanktorens volgen de gevelbeelden. De aangrenzende pastorie is een zelfstandig BAG-pand. De hoogste voor het model gebruikte AHN-cel ligt op NAP +64,561 m. De modeltop ligt op NAP +64,720 m, 64,05 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1916100000100637)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/37965)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Gemeente Leidschendam-Voorburg, kerkenpaspoort](https://www.lv.nl/file/kerkenpaspoorten-leidschendam-voorburg#page=43)
- [Parochie, bouwgeschiedenis](https://www.mariajozef.nl/geschiedenis/st-martinuskerk/)
- [Wikimedia Commons, RCE-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Martinuskerk_(Voorburg))
- [Midvliet, restauratie van de toren](https://midvliet.nl/actueel/nieuws-uit-voorburg/32366-toren-sint-martinuskerk-ondanks-de-steigers-toch-in-kerstsfeer)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 536 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Zuidelijke zijbeuk, hoge schipkap en fronttoren.
- ZO — Veelhoekig koor met lagere kapellen aan weerszijden.
- NO — Noordelijke zijbeuk, transeptgevel en de overgang naar het koor.
- NW — Hoofdingang, roosvenster en de toren met flanktorentjes.
