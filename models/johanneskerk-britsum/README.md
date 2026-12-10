# Johanneskerk (Britsum)

Middeleeuwse terpkerk met een brede westpartij, een slanke spits en een veelhoekig koor.

## Bestanden en plaatsing

- De GLB is in meters opgebouwd als één gesloten volume met de naam `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0081100000002021`. De terugvalhoogte voor het maaiveld is NAP +4,545 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-johanneskerk-britsum.mjs`.

## Bouwvorm en bronnen

AHN6 controleert de omhullende van de naar boven toe versmallende spits. De hoogste behouden AHN4-cel en het gevelbeeld begrenzen de geschatte top. De westpartij met de gedecoreerde torengevel, boogvensters en het koor volgt de bronnen. De terp zit in het terrein van de kaart. De hoogste voor het model gebruikte AHN-meting ligt op NAP +33,918 m. De modeltop ligt op NAP +34,210 m, 29,66 m boven het BAG-maaiveld.

Fijne glasroeden en dunne bekroningen zijn voor de afdrukschaal vereenvoudigd of weggelaten.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000002021)
- [PDOK AHN4](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/24525)
- [AHN5-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928)
- [Stichting Alde Fryske Tsjerken, kerk en bouwgeschiedenis](https://aldefrysketsjerken.nl/britsum)
- [Wikimedia Commons, beeldbank](https://commons.wikimedia.org/wiki/Category:Johanneskerk_(Britsum))
- [Fstoppers, foto westgevel](https://fstoppers.com/media/810603)

## Controle

De generator meldt `NoError` en genus 0 voor het gesloten volume. De catalogus, GLB en STL zijn byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met de BAG-broncontour. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met 3D BAG LoD2.2.

PrusaSlicer 2.9.7 met Arachne genereert 249 lagen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm, met een brim van 3 mm. De slicer meldt geen waarschuwingen en genereert geen steunmateriaal. Een fysieke proefprint staat nog open.

- ZW — Westtoren en zuidgevel.
- ZO — Veelhoekig koor en zuidgevel.
- NO — Koor en noordgevel.
- NW — Westtoren en noordgevel.
