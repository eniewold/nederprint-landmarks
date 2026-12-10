# Heilige Luciakerk (Mierlo)

Heilige Luciakerk in Mierlo, een neogotische kruisbasiliek met westtoren, regelmatig herhaalde zijbeukkappen, vieringruiter en noordelijke sacristie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `1771100000016890`. De terugvalhoogte voor het maaiveld is NAP +21,881 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-heilige-luciakerk-mierlo.mjs`.

## Bouwvorm en bronnen

De RCE beschrijft de noordelijke sacristie, het driezijdige koor, de pinakels en de afzonderlijke kappen van de zijbeukvensters. Voor de sacristie en het koor zijn de actuele BAG-contour, LoD2.2 en de luchtfoto gecombineerd. Het straat- en zijaanzicht onderbouwen de torengeledingen en kapvormen. Klein reliëf in de beperkt zichtbare noordgevel is vereenvoudigd. De gebruikte AHN5-meting op de toren of dakruiter ligt op NAP +64,62 m. De modeltop ligt op NAP +65,52 m, 43,64 m boven de terugvalhoogte van het maaiveld. Fijne spitsbekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 513690](https://monumentenregister.cultureelerfgoed.nl/monumenten/513690)
- [BHIC, Luciakerk en toren](https://www.bhic.nl/ontdekken/verhalen/de-h-luciakerk-in-mierlo)
- [Monumenten Mierlo, zijaanzicht van de kerk](https://monumenten-mierlo6.webnode.nl/products/sint-luciakerk/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1771100000016890), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
