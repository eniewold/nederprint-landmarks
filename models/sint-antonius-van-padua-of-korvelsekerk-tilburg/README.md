# Sint-Antonius van Padua of Korvelsekerk (Tilburg)

Sint-Antonius van Padua of Korvelsekerk in Tilburg met ingebouwde toren met meloenspits, brede kruisarmen, recht gesloten koor en dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000119104`. De terugvalhoogte voor het maaiveld is NAP +14,900 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-antonius-van-padua-of-korvelsekerk-tilburg.mjs`.

## Bouwvorm en bronnen

De ingebouwde klokkentoren met achtzijdige meloenspits, de lagere dakruiter en de voorgevel volgen de foto’s en monumentbeschrijving. De brede dwarsarmen, lage zijkapellen en het recht gesloten koor volgen de BAG-contour, gemeten dakvlakken en luchtfoto. Fijne geveldetails aan de koorzijde zijn vereenvoudigd voor schaal 1:1000. De hoogste bruikbare AHN-cel ligt op NAP +58,69 m. De modeltop is afgeleid uit de meting en de aanzichten. De modeltop ligt op NAP +59,63 m, 44,73 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521072](https://monumentenregister.cultureelerfgoed.nl/monumenten/521072)
- [Heemkundekring Tilburg, kerkgeschiedenis](https://www.monumententilburg.nl/monumenten/korvelse-kerk/)
- [Buro Kade, project en buitenaanzicht](https://www.burokade.nl/projecten/korvelse-kerk-tilburg/)
- [Erfgoed Brabant, Korvelsekerk](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-dionysius-en-antonius-van-paduakerk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000119104), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 375 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
