# Sint-Lambertuskerk (Lith)

Sint-Lambertuskerk in Lith met vierdelige westtoren, polygonale Piëtakapel, transept met dakruiter en vijfzijdige koorsluiting.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0828100001498473`. De terugvalhoogte voor het maaiveld is NAP +6,195 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-lambertuskerk-lith.mjs`.

## Bouwvorm en bronnen

De huidige parochiefoto en het BHIC-aanzicht tonen de westelijke torengevel met hoge spits, en de RCE legt de Piëtakapel en traptoren aan weerszijden van het front vast. De achterkant en minder goed zichtbare langsgevel zijn opgebouwd met het vijfzijdige koor, de BAG-contour, de dakvlakken in LoD2.2 en de actuele luchtfoto. De fijne tracering aan de beperkte zichtzijden is vereenvoudigd. De hoogste lokale AHN5-meting op de toren ligt op NAP +61,74 m. De modeltop ligt op NAP +62,42 m, 56,23 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 516542](https://monumentenregister.cultureelerfgoed.nl/monumenten/516542)
- [Parochie H. Lambertus Lith, gevelaanzicht huidige kerk](https://www.rkparochie-lith.nl/)
- [BHIC, bouwgeschiedenis en foto van kerk en torens](https://www.bhic.nl/ontdekken/verhalen/rk-kerken-in-lith)
- [Open Monumentendag, Sint-Lambertuskerk](https://www.openmonumentendag.nl/monument/sint-lambertuskerk-6/)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001498473), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
