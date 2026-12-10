# Lutherse Kerk (Delft)

Voormalige Sint-Joriskapel aan het Noordeinde, met drie hoge vensters in de straatgevel, een klokkentoren met slanke spits en een veelhoekig koor.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0503100000030646`. De terugvalhoogte voor het maaiveld is NAP +0,631 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-lutherse-kerk-delft.mjs`.

## Bouwvorm en bronnen

De straatgevel volgt de foto vanaf het Noordeinde. AHN5 en AHN6 vullen de gaten in het oudere oppervlaktemodel aan en meten de spits boven de in 3D BAG afgekapte toren. De achtergevel en de maatvoering van het koor volgen LoD2.2. De hoogste voor het model gebruikte AHN-cel ligt op NAP +37,816 m. De modeltop ligt op NAP +38,040 m, 37,41 m boven het BAG-maaiveld.

Fijne roeden en dunne torenbekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000030646)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/11951)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Open Monumentendag Delft](https://www.openmonumentendagdelft.nl/monumenten/lutherse-kerk)
- [Delft Chamber Music Festival, straatgevel](https://delftmusicfestival.nl/locatie/lutherse-kerk)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 314 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm met een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Straatgevel met drie hoge vensters, portaal en klokkentoren.
- ZO — Doorlopende schipkap en aanzet van het lagere koor.
- NO — Veelhoekige koorsluiting en vernieuwde spits.
- NW — Zijvensters en verspringing in de kap.
