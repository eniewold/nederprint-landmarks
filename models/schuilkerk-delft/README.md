# Schuilkerk H.H. Maria en Ursula (Delft)

Schuilkerk achter de gevelwand van het Bagijnhof, met een brede kap, lage toegang en lagere volumes langs het schip.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0503100000009481`. De terugvalhoogte voor het maaiveld is NAP -0,689 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-schuilkerk-delft.mjs`.

## Bouwvorm en bronnen

Perceel Delft C 3755 uit het Rijksmonumentenregister valt samen met de kerkzaal in BAG-pand 0503100000009481. De kosterswoning met de toegang aan het Bagijnhof is monument 525325 en blijft als apart pand zichtbaar. De buitenwanden achter de straatgevel zijn beperkt zichtbaar. Hun kapvlakken en lagere aansluitingen volgen de luchtfoto, AHN en LoD2.2; de vensterindeling is vereenvoudigd. De hoogste voor het model gebruikte AHN-cel ligt op NAP +14,463 m. De modeltop ligt op NAP +14,290 m, 14,98 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000009481)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/11709)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Parochie Delft, ligging en toegang](https://delft.oudkatholiek.nl/wie-zijn-wij/gebouw/)
- [Rijksmonumentenregister, kosterswoning en straatgevel](https://monumentenregister.cultureelerfgoed.nl/monumenten/525325)
- [Kadastrale kaart, perceel Delft C 3755](https://api.pdok.nl/kadaster/brk-kadastrale-kaart/ogc/v1/collections/perceel/items)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 127 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Kerkzaal en lage bebouwing langs de binnenplaats.
- ZO — Verlaagde zijvolumes en achterzijde van de kerkzaal.
- NO — Schipkap en toegang achter de gevelwand van het Bagijnhof.
- NW — Lage toegangsuitbouw en de hoek van de kerkzaal.
