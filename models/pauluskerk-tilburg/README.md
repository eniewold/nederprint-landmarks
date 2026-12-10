# Pauluskerk (Tilburg)

Pauluskerk aan de Heuvelstraat in Tilburg met langwerpig achtkante zaal, gekroonde dakruiter en lage, platte achterbouw.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0855100000369049`. De terugvalhoogte voor het maaiveld is NAP +14,533 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-pauluskerk-tilburg.mjs`.

## Bouwvorm en bronnen

De langwerpig achtkante zaal en de kleine kloklantaarn volgen de monumentbeschrijving, straatfoto’s en gemeten dakvlakken. Het lage bouwdeel aan de noordzijde ligt binnen hetzelfde BAG-pand. 3D BAG meet daar een plat dak rond NAP +18,1 m en op de PDOK-luchtfoto is de overgang naar de kerkzaal zichtbaar. De noordelijke geveldetails zijn vereenvoudigd. De hoogste bruikbare AHN-cel ligt op NAP +36,56 m. De modeltop is afgeleid uit de meting en de aanzichten. De modeltop ligt op NAP +37,26 m, 22,73 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 35712](https://monumentenregister.cultureelerfgoed.nl/monumenten/35712)
- [Heemkundekring Tilburg, Pauluskerk en dakruiter](https://www.monumententilburg.nl/monumenten/pauluskerk/)
- [Open Monumentendag, vooraanzicht](https://www.openmonumentendag.nl/monument/pauluskerk-5/)
- [Open Monumentendag Tilburg, kerk en gevel](https://kesselsmuseum.nl/wp-content/uploads/25-286-RUI-Open-Monumentendag-BoekjeA5-v4.pdf)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000369049), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 100,00% met het BAG-pand. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 191 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
