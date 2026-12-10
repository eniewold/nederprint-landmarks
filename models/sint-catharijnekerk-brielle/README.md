# Sint-Catharijnekerk (Brielle)

Brielse Dom met monumentale westtoren, vlakke torenrand rond het lage kapdak, hoge middenbeuk en twee lage zijbeuken.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0501100001987956`. De terugvalhoogte voor het maaiveld is NAP +1,490 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-catharijnekerk-brielle.mjs`.

## Bouwvorm en bronnen

AHN6 onderscheidt het hoge schipdak, de vlakke torenrand en de lage achthoekige kap. De polygonale hoekdammen, steunberen en zuidelijke aanbouw volgen de BAG-contour en luchtfoto. De rechte oostgevel sluit het schip af. De hoogste gebruikte AHN-cel ligt op NAP +65,764 m. De modeltop ligt op NAP +65,760 m, 64,27 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0501100001987956)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/10646)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Gevelbeelden en aanvullende bouwbeschrijving](https://www.brielsedom.nl/)
- [Aanvullende gevelbeelden](https://commons.wikimedia.org/wiki/Category:Sint-Catharijnekerk_(Brielle))
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 537 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Hoog westfront en zuidelijke steunberen.
- ZO — Samenhang tussen zijbeuk, hoge middenbeuk en zuidelijke aanbouwen.
- NO — Rechte oostgevel met groot spitsboogvenster.
- NW — Noordelijke zijbeuk en torenkap binnen de vlakke rand.
