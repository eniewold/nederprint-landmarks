# Nederlands Hervormde Kerk (Hoornaar)

Dorpskerk aan de Dorpsweg met westtoren met drie geledingen en hoekpilasters, eenbeukig schip en vijfzijdig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0689100000002257`. De terugvalhoogte voor het maaiveld is NAP +2,700 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-nederlands-hervormde-kerk-hoornaar.mjs`.

## Bouwvorm en bronnen

AHN5 en AHN6 vullen de ontbrekende meetpunten bij het schip aan. De torenkap volgt het hoogteprofiel boven de vlakke torenrand en de gevelbeelden. Voor de dunne bekroning is het laatste gemeten NAP-punt gebruikt als bovengrens. Kerk en toren delen één BAG-pand. De hoogste voor het model gebruikte AHN-cel ligt op NAP +35,304 m. De modeltop ligt op NAP +34,310 m, 31,61 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000002257)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/22623)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Hervormd Hoornaar, kerk en toren](https://www.hervormdhoornaar.nl/wordpress/verenigingen/kerk/)
- [Wikimedia Commons, fotocollectie](https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk,_Hoornaar)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 265 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westportaal en toren met hoekpilasters en galmgaten.
- ZO — Toren, lange zuidwand en aanzet van het koor.
- NO — Vijfzijdig koor en vensters in de lange wand.
- NW — Geleding van de toren en aansluiting op de schipkap.
