# Hervormde Adriaen Janszkerk (Rotterdam)

Kerk in Oud-IJsselmonde met een slanke westtorenspits, breed dwarsschip en een lager koor met veelhoekige afsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0599100000640838`. De terugvalhoogte voor het maaiveld is NAP +0,215 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-adriaen-janszkerk-rotterdam.mjs`.

## Bouwvorm en bronnen

De huidige vorm met vergrote dwarsarmen volgt de kerkgeschiedenis en de LoD2.2-dakvlakken. AHN6 vult de gaten bij het schip en de afgeknotte torenspitspunten aan. De gevelbeelden volgen de westtoren, zijvensters en steunberen rond het koor. De hoogste voor het model gebruikte AHN-cel ligt op NAP +39,581 m. De modeltop ligt op NAP +39,730 m, 39,52 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0599100000640838)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/32943)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Hervormde Gemeente, geschiedenis en verbouwingen](https://www.adriaenjanszkerk.nl/kerkgebouw/historie)
- [Open Monumentendag, kerkgebouw](https://www.openmonumentendag.nl/monument/adriaen-janszkerk/)
- [De Havenloods, gevelbeeld](https://www.dehavenloods.nl/nieuws/algemeen/53254/prachtige-adriaen-janszkerk-in-ijsselmonde-viert-zijn-575-jar)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 331 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren en hoge gevel van de zuidelijke dwarsarm.
- ZO — Veelhoekig koor en verbrede zuidelijke dwarsarm.
- NO — Steunberen en de lagere kap van het koor.
- NW — Westtoren en verbrede noordelijke dwarsarm.
