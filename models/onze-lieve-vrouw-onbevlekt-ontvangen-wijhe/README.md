# Onze Lieve Vrouw Onbevlekt Ontvangen (Wijhe)

Neogotische kruiskerk met driehoekige topgevels, hoekspitsen, zijkapellen en de na 2011 herbouwde torenspits.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume, `building:kerk`. De modelassen en RD-oorsprong staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1773100000006287`. De terugvalhoogte voor het maaiveld is NAP +3,331 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouw-onbevlekt-ontvangen-wijhe.mjs`.

## Bouwvorm en bronnen

De huidige spits is na de brand van 2011 herbouwd. Het gebruikte PDOK AHN4-raster heeft een datagat in de spits, terwijl het AHN6-raster op die plek een samenhangend hoogteprofiel tot NAP +41,691 m laat zien. Vorm, verhouding en plaats van de vier hoekspitsen volgen de na de herbouw gemaakte foto’s. NAP +42,24 m is de geschatte modeltop. De modelhoogte boven het BAG-maaiveld bedraagt 38,91 m.

Siersmeedwerk, kruis, raamtracering en klein metselwerk zijn vereenvoudigd. Losstaande panden van het ensemble vallen buiten de kerkcontour.

- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1773100000006287)
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/521742)
- [AHN Dataroom, historische datasets](https://www.ahn.nl/dataroom)
- [AHN6-oppervlaktemodel](https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?request=getCapabilities&version=1.1.1)
- [RCE, geschiedenis en herbouw van de spits](https://kennis.cultureelerfgoed.nl/index.php/Complexen/521741)
- [Open Monumentendag, bouwvorm en vier hoekspitsen](https://www.openmonumentendag.nl/monument/onze-lieve-vrouw-onbevlekt-ontvangen/)
- [Verkoopdocumentatie, schuine luchtfoto](https://www.fundainbusiness.nl/religieus/wijhe/object-89551983-stationsweg-9/)
- [De Stentor, luchtfoto na herbouw](https://www.destentor.nl/olst-wijhe/stationsbuurt-wijhe-teleurgesteld-onzekerheid-groeit-na-mislopen-kerkkoop~a9614269/)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn vergeleken met de ruwe 3D BAG-reconstructie. PrusaSlicer 2.9.7 met Arachne genereert 325 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm, een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
