# Sint-Lambertuskerk (Helmond)

Sint-Lambertuskerk in Helmond met laatgotische westtoren, neogotische kruisbasiliek en trapsgewijs aflopende kooromgang.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De oorsprong en modelassen staan in de catalogus-JSON in RD.
- De catalogus vervangt BAG-pand `0794100000387000`. De terugvalhoogte voor het maaiveld is NAP +18,084 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-lambertuskerk-helmond.mjs`.

## Bouwvorm en bronnen

Het Rijksmonumentenregister beschrijft de neogotische kooromgang en de ommantelde laatgotische toren met verhoogd achtkant. Het aanzicht vanaf de Lambertushof toont het hoge veelhoekige koor boven de lagere omgang met lancetvensters en deuren. De huidige BAG-dakvlakken en PDOK-luchtfoto bepalen de kappen en aansluitingen. Klein metselwerk en fijne venstertracering zijn vereenvoudigd voor schaal 1:1000. De hoogste lokale AHN5-meting op de toren ligt op NAP +78,36 m. De modeltop ligt op NAP +79,00 m, 60,92 m boven de terugvalhoogte van het maaiveld. De hoogste bekroningen zijn verbreed tot minimaal 0,9 mm op schaal 1:1000.

- [Rijksmonumentenregister 21448](https://monumentenregister.cultureelerfgoed.nl/monumenten/21448)
- [Open Monumentendag, Sint-Lambertuskerk](https://www.openmonumentendag.nl/monument/h-lambertuskerk-5/)
- [Visit Helmond, kerk en toren](https://www.visithelmond.nl/nl/locaties-overzicht/2795312411/lambertuskerk)
- [Erfgoed Brabant, torengeledingen en bouwgeschiedenis](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/toren-van-de-sint-lambertuskerk-6/)
- [Parochie H. Lambertus, achteraanzicht vanaf de Lambertushof](https://www.heiligelambertus.nl/p/kerken.html)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0794100000387000), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt 100,00% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert G-code zonder steunmateriaal of waarschuwingen bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
