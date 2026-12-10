# Grote- of Onze Lieve Vrouwekerk (Tholen)

Brabants-gotische kruisbasiliek met westtoren, transept, lager koor en gelede zijbeuken.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0716100000247786`. De terugvalhoogte voor het maaiveld is NAP +0,236 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-grote-of-onze-lieve-vrouwekerk-tholen.mjs`.

## Bouwvorm en bronnen

De ontbrekende dakcellen van het oostkoor zijn aangevuld met de dakvlakken uit LoD2.2, de luchtfoto en afbeeldingen van het koor. De toren en bijruimten zijn onderdeel van hetzelfde BAG-pand. AHN5 vult het oudere meetgat aan en meet de torentop tot NAP +49,81 m. De hoogste gebruikte AHN-cel ligt op NAP +49,814 m. De modeltop ligt op NAP +49,800 m, 49,56 m boven het BAG-maaiveld.

Kruis, fijn raamtracé, kleine pinakels en de metselwerkdetails zijn voor de schaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000247786)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/35344)
- [Wikimedia Commons, koor, transept en gevels](https://commons.wikimedia.org/wiki/Category:Grote_of_Onze-Lieve-Vrouwekerk_(Tholen))
- [Allyourz, koorzijde](https://allyourz.nl/ontdek-zeeland/ontdek-tholen-historische-stad-aan-het-water)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 414 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — westtoren met galmgaten en gotische zijbeukvensters.
- ZO — zuidelijke dwarsarm, steunberen en het lagere zijkoor.
- NO — veelhoekige oostelijke koorsluiting met raamreliëf.
- NW — het dakverschil tussen schip en zijbeuk, inclusief noordelijke uitbouw.
