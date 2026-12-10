# Laurentiuskerk (Mijnsheerenland)

Laatgotische kerk met een hoge westtoren en slanke naaldspits, eenbeukig schip, smaller driezijdig koor en lage consistorie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0585100001327908`. De terugvalhoogte voor het maaiveld is NAP -0,382 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-laurentiuskerk-mijnsheerenland.mjs`.

## Bouwvorm en bronnen

De oorspronkelijke LoD2.2 stopt halverwege de toren. AHN5 geeft de flanken van de spits en AHN4 het hoogste punt. De galerij van galmgaten, steunberen en overgang naar het lagere koor volgen de gevelbeelden. De afzonderlijk beschermde kerk en toren staan in hetzelfde BAG-pand. De hoogste voor het model gebruikte AHN-cel ligt op NAP +45,843 m. De modeltop ligt op NAP +46,000 m, 46,38 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001327908)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/30147)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/30148)
- [Wikimedia Commons, fotocollectie](https://commons.wikimedia.org/wiki/Category:Laurentiuskerk,_Mijnsheerenland)
- [Het Kompas, zijgevel](https://www.hetkompasonline.nl/nieuws/algemeen/169518/kerkproeverij-laurentiuskerk-mijnsheerenland)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 388 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met galmgaten, steunberen en slanke spits.
- ZO — Overgang van het schip naar het lagere koor.
- NO — Koorsluiting en lager aangebouwde consistorie.
- NW — Ritme van de zijvensters, steunberen en westtoren.
