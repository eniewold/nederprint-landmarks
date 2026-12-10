# Protestantse Kerk (Witte Kerkje) (Benningbroek)

Het Witte Kerkje in Benningbroek met spitsboogramen, steunberen, klokkentoren op het schip en een lage consistorie aan de oostzijde.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0420100000006908`. De terugvalhoogte voor het maaiveld is NAP -0,628 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-benningbroek.mjs`.

## Bouwvorm en bronnen

Het eenbeukige schip, de steunberen en de klokkengeleding volgen de BAG, AHN en foto’s. De lagere consistoriekamer uit 1880–1881 heeft een eigen zadeldak en blijft gekoppeld aan het oosteinde van de kerk. De vorm van de achterbouw is gecontroleerd met de gemeten dakvlakken en historische en recente afbeeldingen. De hoogste bruikbare AHN-cel ligt op NAP +27,64 m. De modeltop ligt op NAP +27,78 m, 28,41 m boven de terugvalhoogte van het maaiveld.

Smalle raamroeden, galmlamellen en de windvaan zijn op schaal 1:1000 weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000006908)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister 30680](https://monumentenregister.cultureelerfgoed.nl/monumenten/30680)
- [Protestantse gemeente Het Vierkant, kerk en consistorie](https://www.pg-hetvierkant.nl/kerk_benningbroek_1/)
- [Westfries Genootschap, bouwvorm en geschiedenis](https://westfriesgenootschap.nl/het-witte-kerkje-van-benningbroek)
- [Historische Vereniging, foto van de consistorie](https://www.lijnendoordetijd.nl/wp-content/uploads/2022/06/kroniek2019.pdf#page=2)
- [NH Nieuws, recente gevelbeelden](https://www.nhnieuws.nl/nieuws/286163/weeff-spotlight-het-witte-kerkje-van-benningbroek)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 239 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. De slicertest gebruikt een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.
