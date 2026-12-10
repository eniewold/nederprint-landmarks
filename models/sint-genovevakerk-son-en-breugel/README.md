# Sint-Genovevakerk (Breugel)

Sint-Genovevakerk in Breugel met gotisch schip en dwarsschip, westtoren met lage spits, veelhoekig koor en sacristie.

## Bestanden en plaatsing

- GLB in meters met één gesloten volume. De modelassen en oorsprong in RD staan in de catalogus-JSON.
- De catalogus vervangt BAG-pand `0848100000005260`. De terugvalhoogte voor het maaiveld is NAP +14,087 m.
- De STL op schaal 1:1000 heeft een vlakke onderkant.
- Reproduceer de catalogus, GLB en STL met `node scripts/generate-sint-genovevakerk-son-en-breugel.mjs`.

## Bouwvorm en bronnen

De westtoren met overhoekse steunberen en brede traptoren volgt het straatbeeld en de hoogtegegevens. Schip, dwarsschip en koor volgen de BAG-contour en de afzonderlijke dakvlakken. De sacristie bestaat uit een lage platte verbinding met daarachter een hoger deel met eigen kap. De kap is ook te zien op de foto bij de gemeentelijke monumentinformatie. De hoogste bruikbare AHN-cel bij de toren ligt rond NAP +48,94 m. De modeltop is afgeleid uit de hoogtemeting en het aanzicht. De modeltop ligt op NAP +49,57 m, 35,48 m boven de terugvalhoogte van het maaiveld.

- [Rijksmonumentenregister 34121](https://monumentenregister.cultureelerfgoed.nl/monumenten/34121)
- [Gemeente Son en Breugel, kerkgeschiedenis en koorzijde](https://www.sonenbreugel.nl/rooms-katholieke-sint-genovevakerk)
- [Erfgoed Brabant, kerk en toren](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/sint-genovevakerk/)
- [Wikimedia Commons, aanzicht van de kerk](https://commons.wikimedia.org/wiki/File:Breugel_RKK_St._Genovevakerk.jpg)
- [3D BAG-gebouwgegevens](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0848100000005260), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Controle

De generator meldt `NoError` en één gesloten deel met genus 0. De uitvoer is byte voor byte reproduceerbaar. De voetafdruk in RD overlapt afgerond 99,99% met het BAG-pand, gemeten als doorsnede gedeeld door vereniging. De kaarttest bevestigt de plaatsing, BAG-vervanging, het type `kerk` en de overhangcontrole bij 45°. Vier gerenderde aanzichten zijn gecontroleerd. PrusaSlicer 2.9.7 met Arachne genereert 298 lagen zonder steunmateriaal of printwaarschuwingen, bij een nozzle van 0,4 mm en een laaghoogte van 0,12 mm. Een fysieke proefprint is nog niet uitgevoerd.
