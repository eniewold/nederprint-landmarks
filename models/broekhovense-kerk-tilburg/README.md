# Broekhovense Kerk (Tilburg)

Broekhovense Kerk in Tilburg met massale vieringkap en lantaarn, vrij oprijzende klokkentoren, halfronde apsis en tweelaagse sacristie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000282944`. De terugvalhoogte voor het maaiveld is NAP +13,876 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-broekhovense-kerk-tilburg.mjs`.

## Bouwvorm en bronnen

Het model volgt de neobyzantijnse centraalbouw met een achthoekige vieringkap en lantaarn, de zijtoren met twaalfzijdig tentdak, de halfronde apsis en afzonderlijke kapellen. De tweelaagse sacristie aan de zuidkant van het koor volgt de BAG-contour, de afzonderlijke dakvlakken en de luchtfoto. De minder goed zichtbare zuidgevel is voor schaal 1:1000 vereenvoudigd. De hoogste bruikbare AHN-cel bij de klokkentoren ligt rond NAP +60,83 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +61,51 m, 47,63 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 521033](https://monumentenregister.cultureelerfgoed.nl/monumenten/521033)
- [Heemkundekring Tilburg, bouwgeschiedenis](https://www.monumententilburg.nl/monumenten/broekhovense-kerk/)
- [Brabants Dagblad, straatbeeld van de kerk](https://www.bd.nl/tilburg/plan-voor-woningen-voor-jong-en-oud-in-tilburgse-kerk-een-vleugje-koningsoord-naar-broekhoven-halen~a047cbc2/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000282944), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 399 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
