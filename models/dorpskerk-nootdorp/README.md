# Dorpskerk (Nootdorp)

Zaalkerk aan de Dorpsstraat met vier venstertraveeën, lage achterbouw en een westtoren met korte vierzijdige spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1926100000484504`. De terugvalhoogte voor het maaiveld is NAP -1,389 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dorpskerk-nootdorp.mjs`.

## Bouwvorm en bronnen

De metingen van AHN6 vullen de gaten in AHN5 aan. Het metselwerk van de toren en de korte vierzijdige spits zijn afzonderlijk gevormd. De hoogste AHN-punten liggen bij de dunne bekroning. De kapvorm, dakkapellen, zijvensters en het achterste roosvenster volgen de monumentbeschrijving en gevelbeelden. De hoogste voor het model gebruikte AHN-cel ligt op NAP +25,185 m. De modeltop ligt op NAP +24,040 m, 25,43 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn vereenvoudigd of weggelaten voor de afdrukschaal.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1926100000484504)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/30777)
- [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- [Rijksmonumentenregister, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/30776)
- [Open Monumentendag Nootdorp](https://www.openmonumentendag.nl/monument/dorpskerk-nootdorp/)
- [Wikimedia Commons, gevelbeeld](https://commons.wikimedia.org/wiki/File:Nootdorp,_de_Dorpskerk_foto7_2012-05-13_12.05.JPG)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 214 lagen zonder steunmateriaal of printwaarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren en lage zijuitbouw.
- ZO — Vier zijvensters en beide dakkapellen aan de zuidzijde.
- NO — Lage achterbouw, roosvenster en doorgaande kap.
- NW — Noordelijke zijvensters, steunberen en vierzijdige spits.
