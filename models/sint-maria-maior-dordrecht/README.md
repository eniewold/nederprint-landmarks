# Sint Maria Maior (Dordrecht)

Oud-katholieke zaalkerk achter de Voorstraat, met een neoclassicistische gevel, halfrond bovenlicht en lagere bijgebouwen.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0505100000017972`. De terugvalhoogte voor het maaiveld is NAP +2,033 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-maria-maior-dordrecht.mjs`.

## Bouwvorm en bronnen

De hoge hoofdkap, het fronton en de lagere bijgebouwen volgen AHN5, LoD2.2 en de actuele luchtfoto. De parochiefoto toont het bovenlicht, de entree en de hoeklisenen. De achtergevel en vensters in de smalle doorgangen zijn vereenvoudigd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +14,279 m. De modeltop ligt op NAP +14,310 m, 12,28 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000017972)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/13866)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [In Dordrecht, ligging en voorgevel](https://indordrecht.nl/locaties/oud-katholieke-kerk-maria-maior/)
- [Parochie Dordrecht, foto van de voorgevel](https://dordrecht.oudkatholiek.nl/wie-zijn-wij/)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 104 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Zijvensters, steunberen en aansluiting op de lage bijgebouwen.
- ZO — Langgerekte aanbouw en hoofdkap.
- NO — Lagere zijvolumes langs de kerkzaal.
- NW — Voorgevel met fronton, halfrond bovenlicht en hoofdingang.
