# Nederlands Hervormde Kerk Sint Anthoniepolder (Maasdam)

Laatgotische polderkerk aan de Polderdijk met eenbeukig schip, driezijdig koor en westtoren met hoge rondboognissen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0585100001328420`. De terugvalhoogte voor het maaiveld is NAP -0,248 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-maasdam.mjs`.

## Bouwvorm en bronnen

De locatie volgt Rijksmonument 26546 aan de Polderdijk. De dakvormen zijn afgeleid uit de 3D BAG-vlakken, luchtfoto en AHN5, dat de gaten in het oudere profiel aanvult. De rondboognissen en het lage koor volgen de gevelbeelden. De noordelijke vensterindeling is vereenvoudigd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +20,863 m. De modeltop ligt op NAP +21,030 m, 21,28 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001328420)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/26546)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Hervormde Gemeente Sint Anthoniepolder, gevelbeeld](https://www.hervormdsintanthoniepolder.nl/wie-zijn-wij/kerkenraad/)
- [Het Kompas, koor en zuidgevel](https://www.hetkompasonline.nl/nieuws/algemeen/155037/sint-anthoniepolder-overleefde-de-sint-elisabethsvloed)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 179 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westportaal en toren met drie hoge rondboognissen.
- ZO — Driezijdig koor en regelmatige zijvensters.
- NO — Koorsluiting en kap zonder onderbreking in de nok.
- NW — Westtoren en aansluiting van het schip op de toren.
