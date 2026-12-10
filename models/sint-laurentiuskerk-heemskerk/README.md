# Sint-Laurentiuskerk (Heemskerk)

Basilicale kruiskerk met houten vieringtoren, gotische voorgevel, traptorens en aangebouwde volumes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0396100000126969`. De terugvalhoogte voor het maaiveld is NAP +0,697 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-laurentiuskerk-heemskerk.mjs`.

## Bouwvorm en bronnen

De kerk dateert uit 1889–1891. Het register, de dakvlakken en actuele luchtfoto zijn gebruikt voor de vijfzijdige koorsluiting en de aanbouwen. Het AHN-profiel bepaalt de opeenvolgende geledingen van de houten toren; vensters rond de lage aanbouwen zijn vereenvoudigd. De hoogste gemeten AHN-cel ligt op NAP +51,722 m. De modeltop ligt op NAP +51,700 m. De modelhoogte boven het BAG-maaiveld bedraagt 51,00 m.

Kruis, kleine pinakels, fijne roeden en leien zijn voor de schaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0396100000126969)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/21204)
- [Historische Kring Heemskerk, bouwgeschiedenis](https://www.historischekringheemskerk.nl/laurentiuskerk/)
- [Haarlems Dagblad, vieringtoren en dakvorm](https://www.haarlemsdagblad.nl/regio/ijmond/vroeg-uit-de-veren-om-de-laurentiuskerk-in-heemskerk-in-het-wit-te-zien/33110507.html)
- [Gemeente Heemskerk, kerk en omgeving](https://www.heemskerk.nl/fileadmin/Heemskerk/PDF/Brochures_en_folders/wandelroute_rondje_heemskerk.pdf#page=4)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 427 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
