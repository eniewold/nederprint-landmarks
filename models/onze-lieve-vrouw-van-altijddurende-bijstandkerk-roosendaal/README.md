# Onze-Lieve-Vrouw van Altijddurende Bijstandkerk (Roosendaal)

Onze-Lieve-Vrouw van Altijddurende Bijstandkerk aan de Kade in Roosendaal met twee fronttorens, octogonale vieringtoren, halfrond koor en het verbonden achterliggende bouwvolume.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `1674100000956136`. De terugvalhoogte voor het maaiveld is NAP +2,333 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-onze-lieve-vrouw-van-altijddurende-bijstandkerk-roosendaal.mjs`.

## Bouwvorm en bronnen

De voorgevel met twee spitsen en roosvenster en de achtkante vieringtoren volgen straatfoto’s en beeld vanaf de Paterstuin. De halfronde koorsluiting en de kleine kapellen zijn uit de BAG-contour en dakvlakken opgebouwd. De lage verbindingsvleugel en bouwmassa achter de kerk zijn gereconstrueerd uit LoD2.2 en de luchtfoto. Hun fijnere geveldetails zijn vereenvoudigd. De hoogste bruikbare AHN-cel bij de vieringtoren ligt op NAP +31,47 m. De modeltop is geschat op basis van de beschikbare hoogtemetingen en aanzichten. De modeltop ligt op NAP +32,57 m, 30,24 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 517267](https://monumentenregister.cultureelerfgoed.nl/monumenten/517267)
- [Open Monumentendag, bouwhistorie](https://www.openmonumentendag.nl/monument/o-l-vrouwekerk/)
- [InRoosendaal, kerk en Paterstuin](https://www.inroosendaal.nl/locaties/onze-lieve-vrouwekerk)
- [Erfgoed Brabant, vieringtoren](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/vieringtoren-van-de-onze-lieve-vrouw-van-altijddurende-bijstandkerk/)
- [Internetbode, aanzicht vanuit de Paterstuin](https://www.internetbode.nl/roosendaal/agenda/2024/10/19/lezing-paterskerk-150-jaar-427996)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100000956136), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 254 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
