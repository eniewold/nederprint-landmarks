# Sint-Jacobus de Meerderekerk ('s-Gravenhage)

Neogotische kruisbasiliek aan de Parkstraat met hoge westtoren, lagere vieringtoren, zijkapellen en aangebouwde volumes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0518100000222425`. De terugvalhoogte voor het maaiveld is NAP +1,124 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-jacobus-de-meerderekerk-s-gravenhage.mjs`.

## Bouwvorm en bronnen

De westtoren staat op NAP +90,63 m in het model. AHN6 meet de spitse kern tot NAP +89,48 m en het Rijksmonumentenregister noemt een totale torenhoogte van 91 m boven maaiveld. De dunne bekroning is teruggebracht tot een printbare spits. De aangebouwde delen binnen de BAG-contour zijn afzonderlijk gemodelleerd. De hoogste gebruikte AHN-cel ligt op NAP +89,481 m. De modeltop ligt op NAP +90,630 m, 89,51 m boven het BAG-maaiveld.

Maaswerk, kleine pinakels, fijne ornamenten en het kruis zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000222425)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/17871)
- [Monumentenzorg Den Haag, luchtfoto’s en gevelbeelden](https://www.monumentenzorgdenhaag.nl/monumenten/parkstraat-65a)
- [Haags Orgel Kontakt, kerk en straatgevel](https://www.haagsorgelkontakt.nl/st-jacobuskerk/)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 748 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm en een brim van 3 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — hoofdportaal, westtoren met galmgaten en naaldspits.
- ZO — dwarskappen van de zijkapellen en de vieringtoren.
- NO — koorpartij, transeptgevel en aansluiting van lage delen op de kerk.
- NW — zijbeuk, hoge spitse torenkap en het volume van de aangebouwde vleugel.
