# Lutherse Kerk (Groningen)

Zeventiende-eeuwse Lutherse schuilkerk met lang zadeldak achter het negentiende-eeuwse voorhuis aan de Haddingestraat.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0014100010909231`. De terugvalhoogte voor het maaiveld is NAP +5,333 m.
- De STL is op 1:1000, met een vlakke onderkant.
- Reproduceer de bestanden met `node scripts/generate-lutherse-kerk-groningen.mjs`.

## Bouwvorm en bronnen

De gesloten zaalkerk, lage achterbouwen en het voorhuis zijn afzonderlijk gemodelleerd op basis van de 3D BAG. Aan de straatzijde loopt de nok van het voorhuis dwars op de as van de kerk. Het bouwhistorische boekje beschrijft vijf raamvakken in de lange gevels en roosvensters in de korte gevels. De gevelindeling aan het binnenterrein is vereenvoudigd op basis van die beschrijving en de luchtfoto. De hoofdgebouwkap ligt op NAP +19,72 m, overeenkomstig de 3D BAG en het AHN-dakvlak. De voorgevel heeft een doorgaande lijst, een gebogen middenbekroning en twee rijen vensters. Het reliëf met de zwaan en de vensterroeden vallen buiten het detailniveau van de STL.

- [RCE, bouwhistorie en voorgevel](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/18483)
- [Stichting Vrienden Lutherse Kerk, bouwgeschiedenis](https://www.svlk.nl/Informatieboekje%20Lutherse%20kerk%20Groningen%2C%20Haddingestraat%2023%2C%20voor%20website.pdf)
- [Staat in Groningen, gerestaureerde straatgevel](https://staatingroningen.nl/collectie/lutherse-kerk-lutherzaal)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010909231), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError`, één deel en genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
