# Dorpskerk (Zuidland)

Eenbeukige Bartholomeüskerk met een vijfzijdig koor, een hoge westtoren met boogfries en een slanke spits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0568100000100219`. De terugvalhoogte voor het maaiveld is NAP +0,014 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-dorpskerk-zuidland.mjs`.

## Bouwvorm en bronnen

AHN4 en LoD2.2 geven vooral de voet van de spits. AHN5 levert aanvullende punten op de naald tot vrijwel de top. De boogfries, de klokvlakken en de vijfzijdige koorsluiting volgen de monumentbeschrijving en gevelbeelden. De hoogste voor het model gebruikte AHN-cel ligt op NAP +35,948 m. De modeltop ligt op NAP +36,100 m, 36,09 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0568100000100219)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/9414)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [Protestantse Gemeente Zuidland, kerkgebouw](https://www.kerkeninzuidland.nl/gebouwen/dorpskerk/)
- [Wikimedia Commons, gevelbeelden](https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Zuidland)
- [Groot Nissewaard, bouwgeschiedenis](https://www.grootnissewaard.nl/nieuws/algemeen/174087/monument-van-de-maand-dorpskerk-zuidland)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 303 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, zonder steunmateriaal, brim of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westtoren met boogfries en de lange zuidzijde.
- ZO — Smaller vijfzijdig koor en het zuidelijke portaal.
- NO — Koorsluiting en de noordelijke reeks steunberen.
- NW — Westtoren en de aansluiting van de kap op de torenschacht.
