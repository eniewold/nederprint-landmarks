# Heilige Martha Kerk ('s-Gravenhage)

Neogotische hallenkerk met steekkappen, 5/8-koor, zadeldaktoren, een slanke dakruiter en aangebouwde volumes.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0518100000354852`. De terugvalhoogte voor het maaiveld is NAP +0,498 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-martha-kerk-s-gravenhage.mjs`.

## Bouwvorm en bronnen

De steekkappen, lage achterbouw en aanbouwen zijn uit de luchtfoto en de bruikbare dakvlakken gereconstrueerd. De toren heeft de lage bekroning die op de exterieurfoto’s te zien is. Aangrenzende volumes in hetzelfde BAG-pand behouden hun eigen dakhoogte. AHN6 meet de hoge dakruiter tot NAP +38,79 m en vult het meetgat in een deel van het schip aan. De hoogste gebruikte AHN-cel ligt op NAP +38,789 m. De modeltop ligt op NAP +38,820 m, 38,32 m boven het BAG-maaiveld.

Kruisen, de open balustrade, metselwerkfriezen en fijne raamdelen zijn voor de schaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000354852)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/459793)
- [Monumenten.nl, bouwvorm](https://www.monumenten.nl/monument/459793)
- [Gerrit van Geffen, kerk en geschiedkundige beschrijving](https://gvgeffen.nl/den-haag-st-martha/)
- [Wikimedia Commons, beelden van de Marthakerk](https://commons.wikimedia.org/wiki/Category:Marthakerk_(The_Hague))
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de 3D BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 320 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.

Ten opzichte van de ruwe 3D BAG-reconstructie bevat het landmark per aanzicht de volgende details.

- ZW — reeks steekkappen en zichtbare dakruiter.
- ZO — portaal met roosvenster, zadeldaktoren en lage zijingangen.
- NO — ritme van de zijgevel en verspringende kapvlakken van de aanbouw.
- NW — 5/8-koor en de lage aansluitende dienstvolumes.
