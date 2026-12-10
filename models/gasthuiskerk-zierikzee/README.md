# Gasthuiskerk (Zierikzee)

Gasthuiskerk aan het Havenplein met de Beursgalerij, acht bogen en twee zeskante daktorentjes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1676100000454171`. De terugvalhoogte voor het maaiveld is NAP +2,012 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-gasthuiskerk-zierikzee.mjs`.

## Bouwvorm en bronnen

De Beursgalerij en de kerk delen de BAG-contour. De galerijbogen zijn als diepe gesloten nissen uitgevoerd om de versie op 1:1000 steunvrij te houden. De kleinere achtervolumes volgen de luchtfoto en LoD2.2. Het AHN5-profiel geeft voor de centrale spits een hoogste cel van NAP +33,80 m. De hoogste gebruikte AHN-cel ligt op NAP +33,798 m. De modeltop ligt op NAP +33,720 m, 31,71 m boven het BAG-maaiveld.

De kleine decoraties tussen de bogen en details van uurwerk en windvaan zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000454171)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/40591)
- [Rijksmonumentenregister, Beurs](https://monumentenregister.cultureelerfgoed.nl/monumenten/40592)
- [Zierikzee Monumentenstad, Beursgevel en kerk](https://www.zierikzee-monumentenstad.nl/gasthuiskerk)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 266 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — rondbogen en vensters van de Beursgevel en de twee daktorentjes.
- ZO — overgang van Beursdak naar kerk en beide hoogtes van de torentjes.
- NO — lage achtervolumes met afzonderlijke dakvormen.
- NW — gevelvensters en de aansluiting van de achterbouw op het schip.
