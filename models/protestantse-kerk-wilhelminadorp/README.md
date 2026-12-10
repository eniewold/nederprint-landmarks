# Protestantse Kerk (Wilhelminadorp)

Dorpskerk aan de Brugstraat met een brede zaalkerk, klokkenopbouw en een lagere achteraanbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0664100000009887`. De terugvalhoogte voor het maaiveld is NAP +0,820 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-protestantse-kerk-wilhelminadorp.mjs`.

## Bouwvorm en bronnen

De voorgevel volgt de foto van de Dorpskerk. De twee zijgevels en de achteraanbouw volgen de BAG-contour, gemeten kapvlakken en actuele luchtfoto. De indeling van de weinig zichtbare vensters is vereenvoudigd. De hoogste gebruikte AHN-cel ligt op NAP +19,371 m. De modeltop ligt op NAP +19,240 m, 18,42 m boven het BAG-maaiveld.

Roeden, fijne houten lijsten en de windvaan zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0664100000009887)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/16409)
- [Dorpskerk Wilhelminadorp, straatgevel](https://www.dorpskerkwilhelminadorp.nl/)
- [Wikimedia Commons, fotocollectie](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Wilhelminadorp))
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [Open Monumentendag, neoclassicistische voorgevel en lantaarn](https://www.openmonumentendag.nl/monument/protestantse-kerk-19/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 155 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — rondboogvensters en de afzonderlijke achteraanbouw.
- ZO — voorgevel met ingang, rondvenster en houten lantaarn.
- NO — lange zijwand, lantaarn en kap.
- NW — achteraanbouw en doorgaande kap met vensters in de zijwand.
