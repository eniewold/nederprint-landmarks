# Onze Lieve Vrouw Hemelvaartkerk (Oude-Tonge)

Neogotische pseudobasiliek aan de Nieuwstraat met een rechtgesloten koor, dwarskappen, sacristie en zeskante dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0580100000243974`. De terugvalhoogte voor het maaiveld is NAP +0,193 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouw-hemelvaartkerk-oude-tonge.mjs`.

## Bouwvorm en bronnen

De hoogte van de slanke dakruiter boven het koor volgt AHN4 en AHN5. Het grote dakvlak en de dwarskappen volgen LoD2.2 en de luchtfoto. De lancetten, roosvensters en lagere uitbouwen volgen de monumentbeschrijving en gevelbeelden. De hoogste voor het model gebruikte AHN-cel ligt op NAP +32,243 m. De modeltop ligt op NAP +32,200 m, 32,01 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0580100000243974)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/521890)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Monumenten.nl, kerkgebouw](https://www.monumenten.nl/monument/521890)
- [Parochie, kerkgebouw](https://deheiligefamilie.nl/kerkwijken/o-l-v-hemelvaart/)
- [Wikimedia Commons, gevelbeelden](https://commons.wikimedia.org/wiki/Category:OLV_Hemelvaart_(Oude-Tonge))
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 269 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Hoge eindgevels en de zeskante spits boven het koor.
- ZO — Hoofdkap, dwarskap en lancetten.
- NO — Rechtgesloten koor, dakruiter en lagere uitbouwen.
- NW — Roosvenster, dwarskap en het lagere sacristiedak.
