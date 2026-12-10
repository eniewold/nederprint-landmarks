# Barbarakerk (Nijeveen)

Laatmiddeleeuwse dorpskerk met een brede kap, een deels ingebouwde slanke toren en een veelhoekige koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0119100000001629`. De terugvalhoogte voor het maaiveld is NAP +1,162 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-barbarakerk-nijeveen.mjs`.

## Bouwvorm en bronnen

De slanke spits is zichtbaar tot bijna aan de top in AHN6. De gemetselde schacht, de overgang naar de spits en de kerkvensters volgen de schuine foto's. Het naastgelegen monumentale jeugdgebouw valt buiten deze BAG-contour. De hoogste voor het model gebruikte AHN-cel ligt op NAP +26,596 m. De modeltop ligt op NAP +26,740 m, 25,58 m boven het BAG-maaiveld.

Fijne roeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0119100000001629)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/30959)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Open Monumentendag, gevel- en luchtfoto’s](https://www.openmonumentendag.nl/wp-content/uploads/2019/01/Fietsroute-11-september-Monumentendag.indd-3de-opmaak.indd-11-aug.-12.30-1-.pdf#page=11)
- [Protestantse Gemeente, kerkgebouw en adres](https://pgnkd.nl/algemeen/over-ons/)
- [Wikimedia Commons, RCE-gevelbeelden](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nijeveen)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk van de kerk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met LoD2.2. PrusaSlicer 2.9.7 met Arachne genereert 215 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm, zonder steunmateriaal of printwaarschuwingen. Een fysieke proefprint is nog niet uitgevoerd.

- ZW — Westgevel met de in de hoofdkap opgenomen torenschacht.
- ZO — Koorsluiting, gootlijn en vensters in de lange gevel.
- NO — Veelhoekig koor en overgang naar het hogere schip.
- NW — Westgevel, galmgaten en de naaldspits.
