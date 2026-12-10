# Hervormde Kerk (Sint-Odulphuskerk) (Yerseke)

Gotische kerk met dwarsarmen, veelhoekig koor, sacristie en een bekroonde dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0703100000030883`. De terugvalhoogte voor het maaiveld is NAP +2,278 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-hervormde-kerk-yerseke.mjs`.

## Bouwvorm en bronnen

De doorlopende nokken volgen de zichtbare AHN-profielen, BAG en luchtfoto. De witte lantaarn met bolvormige bekroning is opgebouwd uit afzonderlijke geledingen. De historische westtoren is in 1821 gesloopt. Voor het dakprofiel zijn de AHN5-cellen over de oudere meetstrook gebruikt. De hoogste gebruikte AHN-cel ligt op NAP +31,037 m. De modeltop ligt op NAP +31,150 m, 28,87 m boven het BAG-maaiveld.

De windvaan en de fijne tracering van de spitsboogvensters zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000030883)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/32427)
- [Wikimedia Commons, koor, dakruiter en sacristie](https://commons.wikimedia.org/wiki/Category:Odulphuskerk_(Yerseke))
- [Monumenten.nl, bouwvorm](https://www.monumenten.nl/monument/32427)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 242 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — lage westelijke aanbouw, steunberen en de dakruiter.
- ZO — zuidelijke arm met spitsboogvensters en lagere uitbouw.
- NO — koorsluiting en uitwerking van de traveeën.
- NW — noordelijke arm, westportaal en kloklantaarn.
