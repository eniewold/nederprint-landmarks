# Kloosterkerk ('s-Gravenhage)

Voormalige dominicanerkerk met drie kapelgevels aan het Lange Voorhout, veelhoekig koor en slanke dakruiter.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0518100000282034`. De terugvalhoogte voor het maaiveld is NAP +2,739 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-kloosterkerk-s-gravenhage.mjs`.

## Bouwvorm en bronnen

De zuidelijke kapellen en het koor volgen de gevelbeelden en de gemeentelijke luchtfoto. AHN5 vult de meetgaten in de oudere dakvlakken aan. De dakruiter is afgeleid uit de overlappende AHN-profielen. De dunne bekroning is voor printschaal als spits vereenvoudigd. De hoogste gebruikte AHN-cel ligt op NAP +43,986 m. De modeltop ligt op NAP +42,000 m, 39,26 m boven het BAG-maaiveld.

Dunne bekroning, fijn raamtracé en kleine decoraties zijn vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000282034)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/17690)
- [Monumentenzorg Den Haag, luchtfoto’s en gevelbeelden](https://www.monumentenzorgdenhaag.nl/monumenten/lange-voorhout-2-0)
- [Monumenten.nl, bouwvorm](https://www.monumenten.nl/monument/17690)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 328 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — westelijke kopgevels, entree en de kappen van de zuidelijke zijbeuk.
- ZO — drie hoge kapelvensters en de lagere aansluitende volumes.
- NO — koorsluiting, steunberen en de dakruiter.
- NW — lagere noordbeuk met vensternissen en het doorgaande schip.
